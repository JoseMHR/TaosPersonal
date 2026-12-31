'use strict';
// Pestaña + Mueble: foto, vista previa y alta

// ============================================================================
// 15. CREADOR DE MUEBLES: FOTO, VISTA PREVIA Y ALTA EN EL PLANO
// ============================================================================
const DRAFT = { image: null, imageColor: null, parts: null, partsBase: null, legColor: '#1e293b', features: {} };

let preview = null;

const field = (id) => document.getElementById(id);

function readDraftSpec() {
    const cm = (id, min, max) => clampInt(parseInt(field(id).value, 10), min, max) / 100;
    const features = { ...DRAFT.features };
    ['drawers', 'doors', 'shelves', 'seats'].forEach((k) => {
        const n = parseInt(field(`new-${k}`).value, 10);
        if (n >= 0) features[k] = n;
        else delete features[k];
    });
    if (field('new-legs').value) features.legs = field('new-legs').value;
    else delete features.legs;
    const useParts = Boolean(DRAFT.parts) && field('chk-use-parts').checked;
    return {
        name: field('new-name').value.trim() || 'Mueble Elegido',
        archetype: field('new-archetype').value,
        w: cm('new-w', 10, 600), d: cm('new-d', 2, 600), h: cm('new-h', 1, 250), y: cm('new-y', 0, 210),
        color: field('new-color').value,
        legColor: DRAFT.legColor,
        subdivisions: features.shelves || 4,
        features,
        parts: useParts ? DRAFT.parts : null,
        partsBase: useParts ? DRAFT.partsBase : null,
        price: parseFloat(field('new-price').value) || 0,
        url: field('new-url').value.trim()
    };
}

function updatePreview() {
    if (!preview) return;
    if (preview.mesh) {
        preview.scene.remove(preview.mesh);
        const shared = new Set(Object.values(MATS));
        preview.mesh.traverse((ch) => {
            ch.geometry?.dispose();
            if (ch.material && !shared.has(ch.material)) ch.material.dispose();
        });
    }
    const spec = readDraftSpec();
    preview.mesh = buildParametricFurnitureMesh(spec);
    preview.scene.add(preview.mesh);
    const size = Math.max(spec.w, spec.d, spec.h, 0.25);
    preview.distance = size * 2.1;
    preview.targetY = spec.h / 2;
}

function renderPreview(time) {
    if (!preview || field('tab-creator').classList.contains('hidden')) return;
    const canvas = preview.renderer.domElement;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    preview.renderer.setSize(w, h, false);
    preview.camera.aspect = w / h;
    preview.camera.updateProjectionMatrix();
    const angle = preview.angle + (preview.dragging ? 0 : Math.sin(time / 1600) * 0.5);
    preview.camera.position.set(Math.sin(angle) * preview.distance, preview.targetY + preview.distance * 0.45, Math.cos(angle) * preview.distance);
    preview.camera.lookAt(0, preview.targetY, 0);
    preview.renderer.render(preview.scene, preview.camera);
}

function initPreview() {
    const canvas = field('preview-canvas');
    const previewRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const previewScene = new THREE.Scene();
    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(2, 4, 3);
    previewScene.add(new THREE.HemisphereLight(0xffffff, 0x4b4438, 1.5), key);
    preview = { renderer: previewRenderer, scene: previewScene, camera: new THREE.PerspectiveCamera(36, 1.8, 0.02, 60), angle: 0.6, distance: 4, targetY: 0.4, mesh: null, dragging: false };
    let lastX = 0;
    canvas.addEventListener('pointerdown', (e) => { preview.dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => {
        if (!preview.dragging) return;
        preview.angle -= (e.clientX - lastX) * 0.012;
        lastX = e.clientX;
    });
    canvas.addEventListener('pointerup', () => { preview.dragging = false; });
    canvas.addEventListener('pointercancel', () => { preview.dragging = false; });
}

function showSummaryChips(res) {
    const chips = [
        ['Tipo', ASSETS[res.archetype]?.label || res.archetype],
        ['Medidas', `${res.wCm}×${res.dCm}×${res.hCm} cm (${res.dimsSource})`],
        res.colorName && ['Color', res.colorName],
        res.price && ['Precio', formatEuro(res.price)],
        res.features?.drawers && ['Cajones', res.features.drawers],
        res.features?.doors && ['Puertas', res.features.doors],
        res.features?.seats && ['Plazas', res.features.seats],
        res.features?.material && ['Material', res.features.material],
        res.parts && ['Modelo IA', `${res.parts.length} piezas`]
    ].filter(Boolean);
    const warn = res.assumed?.length ? `<span class="px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-200 border border-amber-500/40">⚠️ Supuesto (revísalo): ${esc(res.assumed.join(', '))}</span>` : '';
    field('interpret-summary').innerHTML = chips.map(([k, v]) => `<span class="px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-200"><b>${esc(k)}:</b> ${esc(v)}</span>`).join('') + warn;
}

// La lista de alturas solo trae las habituales: se añade la que pida el mueble (pared o techo)
function setBaseY(cm) {
    const select = field('new-y');
    if (![...select.options].some((o) => o.value === String(cm))) select.add(new Option(`${cm} (Pared/Techo)`, cm));
    select.value = String(cm);
}

function fillCreatorFields(res) {
    DRAFT.features = res.features || {};
    DRAFT.legColor = res.legColor || '#1e293b';
    DRAFT.parts = res.parts;
    DRAFT.partsBase = res.parts ? { w: res.wCm / 100, h: res.hCm / 100, d: res.dCm / 100 } : null;
    field('parts-toggle-row').classList.toggle('hidden', !res.parts);
    field('parts-toggle-row').classList.toggle('flex', Boolean(res.parts));
    field('chk-use-parts').checked = true;
    field('new-name').value = res.name;
    field('new-archetype').value = res.archetype;
    field('new-room').value = resolveRoom(res.room).id;
    field('new-w').value = res.wCm;
    field('new-d').value = res.dCm;
    field('new-h').value = res.hCm;
    setBaseY(res.yCm);
    field('new-color').value = res.color;
    field('new-price').value = res.price || '';
    field('new-url').value = res.url || '';
    ['drawers', 'doors', 'shelves', 'seats'].forEach((k) => { field(`new-${k}`).value = res.features?.[k] ?? ''; });
    field('new-legs').value = res.features?.legs || '';
    showSummaryChips(res);
    updatePreview();
}

function spawnFromCreatorForm() {
    const spec = readDraftSpec();
    const room = field('new-room').value;
    const rInfo = resolveRoom(room);
    const onPeninsula = STATE.plan.type === 'a12h' && rInfo.id === 'cocina' && spec.y >= 0.85;
    const tpl = {
        ...spec,
        tplId: `user_${Date.now()}`,
        isCustom: true,
        category: 'Salón',
        defaultRoom: rInfo.id
    };
    customCatalog.unshift(tpl);
    writeStorage(CUSTOM_CAT_KEY, JSON.stringify(customCatalog));
    renderCatalogGrid();

    addFurnitureToScene({ ...tpl, room: rInfo.id, x: onPeninsula ? 1.80 : rInfo.cx, z: onPeninsula ? 5.32 : rInfo.cz, rotDeg: 0 }, true);
    focusOnRoom(rInfo.id);
    showToast(`✨ "${spec.name}" incorporado al plano y sumado a tu lista (${formatEuro(spec.price)})`);
}

// Color dominante de la foto, ignorando el fondo blanco de catálogo
function dominantColor(img) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0, 64, 64);
    const data = ctx.getImageData(8, 8, 48, 48).data;
    const buckets = new Map();
    for (let i = 0; i < data.length; i += 4) {
        const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
        if (a < 200 || (r > 232 && g > 232 && b > 232)) continue;
        const key = `${r >> 5}-${g >> 5}-${b >> 5}`;
        const bucket = buckets.get(key) || [0, 0, 0, 0];
        bucket[0] += r; bucket[1] += g; bucket[2] += b; bucket[3]++;
        buckets.set(key, bucket);
    }
    const top = [...buckets.values()].sort((p, q) => q[3] - p[3])[0];
    return top ? `#${top.slice(0, 3).map((v) => Math.round(v / top[3]).toString(16).padStart(2, '0')).join('')}` : null;
}

function setDraftImage(file) {
    if (!file?.type.startsWith('image/')) return;
    const img = new Image();
    img.onload = () => {
        const k = Math.min(1, 1024 / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k);
        c.height = Math.round(img.height * k);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        DRAFT.image = c.toDataURL('image/jpeg', 0.86);
        DRAFT.imageColor = dominantColor(img);
        URL.revokeObjectURL(img.src);
        field('smart-image-preview').src = DRAFT.image;
        field('smart-image-preview').classList.remove('hidden');
        field('btn-image-clear').classList.remove('hidden');
        if (DRAFT.imageColor) field('new-color').value = DRAFT.imageColor;
        updatePreview();
        showToast('📷 Foto añadida: analiza la ficha o modela con IA');
    };
    img.onerror = () => showToast('⚠️ No se pudo leer la imagen');
    img.src = URL.createObjectURL(file);
}

function analyzeLocally() {
    const res = parseFurnitureDescription(field('smart-prompt').value);
    if (!res) { showToast('✍️ Pega primero la descripción o el enlace del mueble'); return; }
    if (!res.colorName && DRAFT.imageColor) {
        res.color = DRAFT.imageColor;
        res.colorName = 'tomado de la foto';
        res.assumed = res.assumed.filter((a) => a !== 'color');
    }
    fillCreatorFields(res);
    showToast('🔍 Revisa la vista previa y pulsa «Incorporar al Plano»');
}

function refreshAiBadge() {
    let hasKey = false;
    try { hasKey = Boolean(localStorage.getItem(AI_KEY_STORAGE)); } catch (e) {}
    field('ai-mode-badge').textContent = hasKey ? 'IA Gemini conectada' : 'Analizador local';
}

function setupCreator() {
    field('new-archetype').innerHTML = visibleAssets().map((a) => `<option value="${esc(a.type)}">${esc(a.label)}</option>`).join('');
    field('new-archetype').value = 'chaise_right';
    initPreview();
    updatePreview();
    refreshAiBadge();

    field('btn-local-parse').addEventListener('click', analyzeLocally);
    field('btn-ai-parse').addEventListener('click', async () => {
        const raw = field('smart-prompt').value.trim();
        if (!raw && !DRAFT.image) { showToast('✍️ Pega la ficha o añade una foto'); return; }
        const btn = field('btn-ai-parse');
        btn.disabled = true;
        btn.textContent = '⏳ Modelando…';
        try {
            fillCreatorFields(mergeAiResult(await askGemini(raw, DRAFT.image), raw));
            showToast('✨ Modelo de la IA listo: revisa la vista previa');
        } catch (err) {
            if (raw) analyzeLocally();
            showToast(`⚠️ ${err.message}${raw ? ' · uso el analizador local' : ''}`);
        }
        btn.disabled = false;
        btn.textContent = '✨ Modelar con IA (foto)';
    });

    field('btn-copy-ai-prompt').addEventListener('click', () => {
        copyText(buildAiPrompt(field('smart-prompt').value.trim()));
        showToast('📋 Encargo copiado: pégalo en tu chat de IA junto a la foto');
    });
    field('btn-load-ai-json').addEventListener('click', () => {
        try {
            fillCreatorFields(mergeAiResult(field('ai-json').value, field('smart-prompt').value.trim()));
            showToast('✅ Respuesta cargada en la vista previa');
        } catch (err) {
            showToast(`⚠️ JSON no válido: ${err.message}`);
        }
    });

    field('btn-ai-key-save').addEventListener('click', () => {
        const key = field('ai-key').value.trim();
        if (key) writeStorage(AI_KEY_STORAGE, key);
        writeStorage(AI_MODEL_STORAGE, field('ai-model').value.trim());
        field('ai-key').value = '';
        refreshAiBadge();
        showToast('🔑 Configuración de IA guardada en este navegador');
    });
    field('btn-ai-key-clear').addEventListener('click', () => {
        try { localStorage.removeItem(AI_KEY_STORAGE); } catch (e) {}
        refreshAiBadge();
        showToast('🔑 Clave borrada');
    });

    const drop = field('photo-drop');
    const fileInput = field('smart-image');
    drop.addEventListener('click', (e) => { if (e.target !== fileInput && !e.target.closest('button')) fileInput.click(); });
    fileInput.addEventListener('change', () => { setDraftImage(fileInput.files[0]); fileInput.value = ''; });
    drop.addEventListener('dragover', (e) => e.preventDefault());
    drop.addEventListener('drop', (e) => { e.preventDefault(); setDraftImage(e.dataTransfer.files[0]); });
    document.addEventListener('paste', (e) => {
        if (field('tab-creator').classList.contains('hidden')) return;
        const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith('image/'));
        if (!item) return;
        e.preventDefault();
        setDraftImage(item.getAsFile());
    });
    field('btn-image-clear').addEventListener('click', () => {
        DRAFT.image = DRAFT.imageColor = null;
        field('smart-image-preview').classList.add('hidden');
        field('btn-image-clear').classList.add('hidden');
    });

    // La vista previa se actualiza al editar la ficha; al cambiar de tipo se usan sus medidas estándar
    field('new-archetype').addEventListener('change', (e) => {
        DRAFT.parts = DRAFT.partsBase = null;
        field('parts-toggle-row').classList.add('hidden');
        const { size: [w, d, h], baseY: y } = getAsset(e.target.value);
        field('new-w').value = w;
        field('new-d').value = d;
        field('new-h').value = h;
        setBaseY(y);
        updatePreview();
    });
    ['new-w', 'new-d', 'new-h', 'new-y', 'new-color', 'new-drawers', 'new-doors', 'new-shelves', 'new-seats', 'new-legs', 'chk-use-parts'].forEach((id) => {
        field(id).addEventListener('input', updatePreview);
        field(id).addEventListener('change', updatePreview);
    });

    field('btn-manual-create-place').addEventListener('click', spawnFromCreatorForm);
}
