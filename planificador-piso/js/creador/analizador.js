'use strict';
// Lee la ficha de producto (texto + URL)

// El orden importa: primero los tonos compuestos
const COLOR_RULES = [
    ['verde salvia|salvia', '#9caf94', 'verde salvia'], ['verde botella|verde oscuro', '#2f4f3e', 'verde botella'],
    ['verde oliva|oliva', '#7a7f4f', 'verde oliva'], ['verde menta|menta', '#b5d8c4', 'menta'], ['verde', '#5f8a6a', 'verde'],
    ['azul marino|azul oscuro|navy', '#243355', 'azul marino'], ['azul petroleo|petroleo', '#2f5d66', 'azul petróleo'],
    ['azul claro|celeste', '#a9c6dd', 'azul claro'], ['azul', '#3f6488', 'azul'],
    ['gris claro|gris perla', '#c9ccd1', 'gris claro'], ['gris oscuro|grafito|antracita', '#41454d', 'antracita'], ['gris cemento|cemento|hormigon', '#9a9a95', 'cemento'], ['gris', '#8e949c', 'gris'],
    ['roble sonoma|sonoma', '#c6a878', 'roble sonoma'], ['roble (claro|natural)|haya|abedul|bambu|pino', '#c9a06c', 'roble claro'],
    ['roble (oscuro|ahumado)', '#7d5a3c', 'roble oscuro'], ['roble', '#b98d5c', 'roble'], ['nogal', '#6b4a32', 'nogal'], ['wengue', '#3d2b22', 'wengué'],
    ['greige', '#c4bbad', 'greige'], ['taupe|vison|topo', '#8b7d72', 'taupe'], ['beige|arena|lino|cashmere|crudo', '#d8cab3', 'beige'], ['crema|marfil|hueso|vainilla', '#eee6d3', 'crema'],
    ['terracota|teja|coral', '#bd6f50', 'terracota'], ['mostaza', '#c9a03c', 'mostaza'], ['amarillo', '#e5c04a', 'amarillo'], ['naranja', '#d9803a', 'naranja'],
    ['rosa', '#dba9ae', 'rosa'], ['burdeos|granate', '#6e2738', 'burdeos'], ['rojo|roja', '#a93a36', 'rojo'], ['lila|morado|violeta', '#7c648f', 'morado'],
    ['chocolate|marron', '#6a4a36', 'marrón'], ['camel|cuero|conac', '#a9713f', 'camel'],
    ['dorado|oro|laton', '#c2a25a', 'dorado'], ['plata|plateado|cromad\\w*|inox\\w*', '#c4cad0', 'cromado'],
    ['blanc[oa]', '#f3f3ef', 'blanco'], ['negr[oa]', '#1f2329', 'negro'], ['madera', '#b98d5c', 'madera'], ['natural', '#d2b48c', 'natural']
].map(([pattern, hex, name]) => ({ regex: new RegExp(`\\b(${pattern})s?\\b`), hex, name }));

const toNumber = (s) => (/^\d{1,3}(\.\d{3})+$/.test(s) ? Number(s.replace(/\./g, '')) : Number(s.replace(/\.(?=\d{3},)/g, '').replace(',', '.')));

function toCm(value, unit, fallbackUnit) {
    const u = unit || fallbackUnit;
    if (u === 'mm') return value / 10;
    if (u === 'm' || u === 'metros' || u === 'metro') return value * 100;
    if (u) return value;
    return value < 6 ? value * 100 : value > 650 ? value / 10 : value;
}

function slugFromUrl(url) {
    try {
        const u = new URL(url);
        return decodeURIComponent(`${u.pathname} ${u.searchParams.get('k') || ''}`)
            .replace(/\.(html?|aspx|php)\b/gi, ' ')
            .replace(/\b[A-Z0-9]{9,}\b|\b\d{6,}\b|\b(dp|ref|es|cat|product[os]?|p)\b/g, ' ')
            .replace(/[-_/+]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    } catch (e) {
        return '';
    }
}

// Reglas "match" de todos los muebles de asset/; a igual posición en el texto gana la prioridad menor
let typeRulesCache = null;
function typeRules() {
    if (!typeRulesCache) {
        typeRulesCache = assetList()
            .flatMap((a) => a.match.map(([regex, priority]) => ({ regex, priority, type: a.type })))
            .sort((p, q) => p.priority - q.priority);
    }
    return typeRulesCache;
}

function earliestType(text) {
    // Las "keywords" de un asset son específicas y ganan a las reglas generales ("mesa de billar" no es una mesa)
    const specific = assetList().find((a) => a.keywords.some((word) => new RegExp(`\\b${normalizeText(word)}`).test(text)));
    if (specific) return specific.type;
    let best = null;
    typeRules().forEach(({ regex, type }) => {
        const m = regex.exec(text);
        if (m && (!best || m.index < best.index)) best = { type, index: m.index };
    });
    return best?.type || null;
}

function matchColor(text) {
    let best = null;
    COLOR_RULES.forEach((rule) => {
        const m = rule.regex.exec(text);
        if (m && (!best || m.index < best.index)) best = { ...rule, index: m.index };
    });
    return best;
}

function parsePrice(raw) {
    const num = '(\\d{1,3}(?:[.\\s]\\d{3})+(?:,\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)';
    const regex = new RegExp(`(?:€\\s*${num})|(?:${num}\\s*(?:€|eur\\b|euros?\\b))`, 'gi');
    const found = [];
    let m;
    let previousEnd = 0;
    while ((m = regex.exec(raw))) {
        // Solo el texto desde el precio anterior, para que "antes" no descarte también el precio actual
        const before = normalizeText(raw.slice(Math.max(previousEnd, m.index - 24), m.index));
        previousEnd = m.index + m[0].length;
        const after = normalizeText(raw.slice(m.index + m[0].length, m.index + m[0].length + 8));
        found.push({ value: toNumber((m[1] || m[2]).replace(/\s/g, '')), bad: /antes|pvpr|recomendado|ahorr|envio|cuota|desde \d+ x|financ/.test(before) || /^\s*\/\s*mes|^\s*al mes/.test(after) });
    }
    return (found.find((p) => !p.bad) || found[0])?.value || 0;
}

// Devuelve { w, d, h, source } en cm (solo lo que aparece en el texto)
function parseDimensions(text, type) {
    const t = normalizeText(text).replace(/[\u200e\u200f]/g, '').replace(/centimetros?/g, 'cm').replace(/milimetros?/g, 'mm');
    const out = {};
    const N = '(\\d+(?:[.,]\\d+)?)';
    const U = '(?:(mm|cm|metros?|m)(?![a-z]))?';

    // 1) Etiquetadas: "Ancho: 180 cm", "90 cm de fondo"
    const labels = { w: 'anchura|ancho|width', l: 'longitud|largo', d: 'profundidad|profundo|fondo|depth', h: 'altura|alto|height', o: 'diametro' };
    Object.entries(labels).forEach(([key, names]) => {
        const skip = '(?!\\s*(?:del?\\s+)?(?:asiento|respaldo|patas?|brazos?|reposabrazos|cajon|interior|embalaje|paquete))';
        const after = new RegExp(`\\b(?:${names})\\b${skip}(?:\\s*(?:total|maxim[oa]|del producto|del mueble))?\\s*(?:\\([^)]*\\))?\\s*[:=]?\\s*${N}\\s*${U}`);
        const before = new RegExp(`${N}\\s*${U}\\s*(?:de\\s+)?(?:${names})\\b${skip}`);
        const m = after.exec(t) || before.exec(t);
        if (m) out[key] = toCm(toNumber(m[1]), m[2]);
    });
    if (out.o) { out.w = out.w || out.o; out.d = out.d || out.o; }
    if (out.l) {
        if (getAsset(type).lengthIsDepth) out.d = out.d || out.l;
        else if (out.w && !out.d) { out.d = out.w; out.w = out.l; }
        else out.w = out.w || out.l;
    }
    delete out.l;
    delete out.o;
    if (Object.keys(out).length >= 2) return { ...out, source: 'medidas etiquetadas' };

    // 2) Con letras (Amazon): "95P x 240An x 85Al cm"
    const letters = { p: 'd', prof: 'd', f: 'd', an: 'w', a: 'w', l: 'w', al: 'h', h: 'h' };
    const lettered = new RegExp(`${N}\\s*(prof|an|al|p|f|a|l|h)\\s*[x×*]\\s*${N}\\s*(prof|an|al|p|f|a|l|h)(?:\\s*[x×*]\\s*${N}\\s*(prof|an|al|p|f|a|l|h))?\\s*${U}`).exec(t);
    if (lettered) {
        const unit = lettered[7];
        const res = {};
        for (let i = 1; i < 6; i += 2) if (lettered[i]) res[letters[lettered[i + 1]]] = toCm(toNumber(lettered[i]), unit);
        return { ...res, source: 'formato P × An × Al' };
    }

    // 3) Triples o pares: "240x95x85 cm", "1,60 x 0,90 m"
    // Se descartan combinaciones como "4x2" (cubos) que no son medidas
    const multi = [...t.matchAll(new RegExp(`${N}\\s*${U}\\s*[x×*]\\s*${N}\\s*${U}(?:\\s*[x×*]\\s*${N}\\s*${U})?`, 'g'))]
        .find((m) => m[2] || m[4] || m[6] || [m[1], m[3], m[5]].some((v) => v && (v.length > 1 || /[.,]/.test(m[1]))));
    if (multi) {
        const unit = multi[6] || multi[4] || multi[2];
        const values = [multi[1], multi[3], multi[5]].filter(Boolean).map((v) => toNumber(v));
        const fallback = unit || (values.every((v) => v < 6) ? 'm' : values.some((v) => v > 650) ? 'mm' : 'cm');
        // Orden indicado en la ficha, p. ej. "(alto x ancho x fondo)"
        const hint = /\(?\b(alto|altura|al|h|ancho|an|largo|l|fondo|prof\w*|p|f)\s*[x×*]\s*(alto|altura|al|h|ancho|an|largo|l|fondo|prof\w*|p|f|a)\s*(?:[x×*]\s*(alto|altura|al|h|ancho|an|largo|l|fondo|prof\w*|p|f|a))?/.exec(t);
        const kind = (s) => (/^(al|alto|altura|h)$/.test(s) ? 'h' : /^(f|p|fondo|prof\w*)$/.test(s) ? 'd' : 'w');
        let order = hint ? [hint[1], hint[2], hint[3]].filter(Boolean).map(kind) : ['w', 'd', 'h'];
        if (new Set(order).size !== order.length) order = ['w', 'd', 'h'];
        const res = {};
        values.forEach((v, i) => { res[order[i] || 'h'] = toCm(v, null, fallback); });
        // En muebles verticales un par sin fondo suele ser ancho × alto (p. ej. cómoda 160x78)
        if (!hint && values.length === 2 && getAsset(type).tall && res.d > getAsset(type).size[1] * 1.4) {
            res.h = res.d;
            delete res.d;
        }
        return { ...res, ...out, source: hint ? 'medidas según el orden de la ficha' : 'medidas A × F × Alto' };
    }

    // 4) Una sola medida: "sofá 240 cm", "de 1,60 m"
    if (!Object.keys(out).length) {
        const single = new RegExp(`${N}\\s*(cm|mm|metros?|m)(?![a-z0-9²])`).exec(t);
        if (single) out.w = toCm(toNumber(single[1]), single[2]);
    }
    return Object.keys(out).length ? { ...out, source: 'medida suelta' } : {};
}

function parseFeatures(t, type) {
    const f = {};
    const words = { un: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6 };
    const count = (names) => {
        const m = new RegExp(`\\b(\\d{1,2}|un|una|dos|tres|cuatro|cinco|seis)\\s+(?:amplios?\\s+|grandes\\s+)?(?:${names})\\b`).exec(t);
        return m ? words[m[1]] || Number(m[1]) : undefined;
    };
    const drawers = count('cajon|cajones');
    const doors = count('puertas?');
    const shelves = count('baldas?|estantes?|niveles|repisas');
    const seats = count('plazas?');
    if (drawers) f.drawers = drawers;
    if (doors) f.doors = doors;
    if (shelves) f.shelves = shelves;
    const asset = getAsset(type);
    if (seats && asset.hasSeats) f.seats = seats;
    if (/correder/.test(t)) f.sliding = true;
    if (asset.canHaveMirror && /espejo/.test(t)) f.mirrorDoor = true;
    if (/redond|circular/.test(t)) f.round = true;
    if (/reposabrazos|con brazos/.test(t)) f.armrests = true;
    if (/canape|arcon|abatible|con almacenaje/.test(t)) f.storage = true;
    if (/sin patas/.test(t)) f.legs = 'none';
    else if (/patas?[^.;\n/]{0,30}(madera|roble|haya|pino|nogal)/.test(t)) f.legs = 'wood';
    else if (/patas?[^.;\n/]{0,30}(metal|acero|hierro|negr|cromad|dorad)/.test(t)) f.legs = 'metal';
    asset.features?.(t, f);

    if (asset.upholstered && /terciopelo|tela|tapizad|lino|chenilla|microfibra|bucle|boucle/.test(t)) f.material = 'fabric';
    else if (/polipiel|piel|cuero|symil/.test(t) && asset.upholstered) f.material = 'leather';
    else if (/(mesa|tablero|sobre|encimera)[^.;\n]{0,20}(cristal|vidrio)|(cristal|vidrio) templado/.test(t) && asset.isTable) f.material = 'glass';
    else if (!asset.upholstered && /madera|roble|nogal|pino|haya|bambu|acacia|mango/.test(t)) f.material = 'wood';
    else if (/(estructura|cuerpo|fabricad[oa] en)[^.;\n]{0,20}(metal|acero|hierro)/.test(t)) f.material = 'metal';
    return f;
}

function parseFurnitureDescription(rawText) {
    const raw = (rawText || '').trim();
    if (!raw) return null;
    const urls = raw.match(/https?:\/\/[^\s<>"']+/gi) || [];
    const url = urls[0] || '';
    const body = raw.replace(/https?:\/\/[^\s<>"']+/gi, ' ').trim();
    const slug = urls.map(slugFromUrl).join(' ');
    const firstLine = body.split('\n').map((l) => l.trim()).find((l) => l.length > 3) || '';
    const title = normalizeText(`${firstLine} ${slug}`);
    const all = normalizeText(`${body}\n${slug}`);
    const assumed = [];

    let type = earliestType(title) || earliestType(all);
    if (!type) { type = 'appliance'; assumed.push('tipo de mueble'); }
    // Cada mueble puede derivar a una variante (p. ej. sofá -> chaise izquierda)
    for (let i = 0; i < 3; i++) type = getAsset(type).refine?.(all, title) || type;
    const asset = getAsset(type);
    const [defW, defD, defH] = asset.size;
    const features = parseFeatures(all, type);

    let dims = parseDimensions(body, type);
    if (!dims.w && !dims.d && !dims.h) dims = parseDimensions(slug, type);
    const size = { w: (features.seats && asset.widthFor?.(features)) || defW, d: defD, h: defH };
    const special = asset.sizeFromText?.(all);
    if (special) {
        Object.assign(size, { w: special.w, d: special.d, h: special.h });
    } else {
        ['w', 'd', 'h'].forEach((k) => { if (dims[k]) size[k] = dims[k]; });
        asset.adjustSize?.(size, dims, all);
        ['w', 'd', 'h'].forEach((k) => {
            if (!dims[k]) assumed.push({ w: 'ancho', d: 'fondo', h: 'alto' }[k]);
        });
    }

    const noLegs = all.replace(/(patas?|estructura|tirador(es)?)[^.;,\n/]{0,30}/g, ' ');
    const explicit = /\b(?:color|acabado|tono)\b\s*[:\-]?\s*([^\n.;,/]{2,30})/.exec(noLegs);
    const colorHit = (explicit && matchColor(explicit[1])) || matchColor(noLegs.split('\n')[0]) || matchColor(noLegs);
    if (!colorHit) assumed.push('color');
    const legPhrase = /(?:patas?|estructura)[^.;,\n/]{0,30}/.exec(all)?.[0] || '';
    const legHit = matchColor(legPhrase);

    let room = asset.room;
    if (/terraza|exterior|jardin/.test(all)) room = 'terraza';
    else if (/dormitorio 1\b|principal|suite/.test(all)) room = 'dorm1';
    else if (/dormitorio 2\b|despacho 2\b/.test(all)) room = 'dorm2';
    else if (/dormitorio 3\b|despacho 1\b/.test(all)) room = 'dorm3';

    let name = (firstLine || slug).replace(/\s*(\d[\d.,]*\s*€|€\s*\d[\d.,]*).*$/, '').replace(/\s{2,}/g, ' ').trim().slice(0, 60);
    name = name ? name.charAt(0).toUpperCase() + name.slice(1) : asset.label;

    return {
        name,
        archetype: type,
        room,
        wCm: clampInt(size.w, 10, 600),
        dCm: clampInt(size.d, 2, 600),
        hCm: clampInt(size.h, 1, 250),
        yCm: asset.baseY,
        color: colorHit?.hex || '#cfc8bc',
        colorName: colorHit?.name || null,
        legColor: legHit?.hex || (features.legs === 'wood' ? '#b98d5c' : '#1e293b'),
        price: parsePrice(body),
        url,
        features,
        dimsSource: special?.source || dims.source || 'estándar del tipo',
        assumed,
        parts: null
    };
}
