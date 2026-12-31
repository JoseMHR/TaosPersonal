'use strict';
// Modelado con IA (Gemini o chat externo)

function buildAiPrompt(description) {
    return `Eres un modelador 3D de muebles. Con la ficha de producto de abajo y la foto adjunta (si la hay), reproduce el mueble lo más fiel posible con piezas simples.
Devuelve SOLO un objeto JSON válido, sin texto ni markdown:
{"name": "nombre corto en español",
 "archetype": uno de ${JSON.stringify(visibleAssets().map((a) => a.type))},
 "wCm": ancho total, "dCm": fondo total, "hCm": alto total (enteros en cm, usa las medidas de la ficha),
 "yCm": altura de apoyo sobre el suelo (0 suelo, 90 encimera, 65 TV colgada),
 "color": "#RRGGBB principal", "price": euros o 0, "url": "" ,
 "parts": [{"shape": "box" | "cylinder" | "cone" | "sphere" | "torus", "size": [ancho, alto, fondo], "pos": [x, y, z], "rot": [gx, gy, gz], "radius": radio de cantos en cm, "color": "#RRGGBB", "material": "wood" | "metal" | "fabric" | "leather" | "glass" | "gloss" | "mirror" | "light" | "matte", "main": true si usa el color principal}]}
Sistema de coordenadas en cm: x=0 en el centro del ancho (+x derecha mirando el mueble de frente), y=altura del CENTRO de la pieza desde la base, z=0 en el centro del fondo (+z hacia el frente). rot en grados.
Usa entre 8 y 60 piezas: patas, cuerpo, cojines, respaldo, brazos, frentes de cajón, puertas, tiradores, baldas, etc. Todas dentro del volumen wCm × hCm × dCm.

FICHA:
${description || '(solo foto)'}`;
}

function sanitizeParts(list) {
    if (!Array.isArray(list)) return null;
    const vec = (v, min, max, fallback) => [0, 1, 2].map((i) => {
        const n = Number(v?.[i]);
        return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
    });
    const parts = list.slice(0, 120).filter((p) => p && Array.isArray(p.size) && Array.isArray(p.pos)).map((p) => ({
        shape: String(p.shape || 'box'),
        size: vec(p.size, 0.3, 600, 5),
        pos: vec(p.pos, -600, 600, 0),
        rot: vec(p.rot, -360, 360, 0),
        radius: Math.max(0, Math.min(40, Number(p.radius) || 0)),
        color: /^#[0-9a-f]{6}$/i.test(p.color || '') ? p.color : null,
        material: String(p.material || 'matte'),
        main: Boolean(p.main)
    }));
    return parts.length ? parts : null;
}

// Combina la respuesta de la IA con lo leído localmente (la IA manda en forma; el texto rellena huecos)
function mergeAiResult(jsonText, rawText) {
    const start = jsonText.indexOf('{');
    const end = jsonText.lastIndexOf('}');
    if (start < 0 || end <= start) throw new Error('La respuesta no contiene un JSON');
    const ai = JSON.parse(jsonText.slice(start, end + 1));
    const local = parseFurnitureDescription(rawText) || parseFurnitureDescription(ai.name || 'mueble');
    const archetype = ASSETS[ai.archetype] ? ai.archetype : local.archetype;
    const pick = (value, fallback, min, max) => (Number(value) > 0 ? clampInt(Number(value), min, max) : fallback);
    const parts = sanitizeParts(ai.parts);
    return {
        ...local,
        name: String(ai.name || local.name).slice(0, 70),
        archetype,
        room: rawText ? local.room : getAsset(archetype).room,
        wCm: pick(ai.wCm, local.wCm, 10, 600),
        dCm: pick(ai.dCm, local.dCm, 2, 600),
        hCm: pick(ai.hCm, local.hCm, 1, 250),
        yCm: clampInt(Number(ai.yCm ?? local.yCm), 0, 200),
        color: /^#[0-9a-f]{6}$/i.test(ai.color || '') ? ai.color : local.color,
        price: local.price || Number(ai.price) || 0,
        url: local.url || (/^https?:\/\//.test(ai.url || '') ? ai.url : ''),
        dimsSource: 'IA + ficha',
        assumed: [],
        parts
    };
}

async function askGemini(rawText, imageDataUrl) {
    let userKey = '';
    let userModel = '';
    try {
        userKey = localStorage.getItem(AI_KEY_STORAGE) || '';
        userModel = localStorage.getItem(AI_MODEL_STORAGE) || '';
    } catch (e) {}

    const contentParts = [{ text: buildAiPrompt(rawText) }];
    if (imageDataUrl) contentParts.push({ inlineData: { mimeType: 'image/jpeg', data: imageDataUrl.split(',')[1] } });
    const models = [...new Set([userModel, 'gemini-3.8-flash', 'gemini-flash-latest', 'gemini-2.5-flash'].filter(Boolean))];
    let lastStatus = 0;
    for (const model of models) {
        // Sin clave propia se deja ?key= vacío para que el entorno Canvas inyecte la suya
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent${userKey ? '' : '?key='}`;
        const resp = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...(userKey ? { 'x-goog-api-key': userKey } : {}) },
            body: JSON.stringify({ contents: [{ role: 'user', parts: contentParts }], generationConfig: { responseMimeType: 'application/json', temperature: 0.2 } })
        });
        lastStatus = resp.status;
        if (resp.status === 404) continue;
        if (!resp.ok) break;
        const data = await resp.json();
        const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('');
        if (!text) throw new Error('La IA no devolvió contenido');
        return text;
    }
    throw new Error(!userKey && [400, 401, 403].includes(lastStatus) ? 'Falta la clave API (ábrela en «Configurar IA directa»)' : `La IA respondió HTTP ${lastStatus}`);
}
