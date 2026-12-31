'use strict';
// Autoguardado, deshacer y ficheros .json

// ============================================================================
// 9. PERSISTENCIA Y EVENTOS UI
// ============================================================================
function planName() {
    return STATE.plan.type === 'a12h' ? 'Zeta Avenue A-1-2-H' : STATE.plan.data.name;
}

function serializeCurrentState() {
    return {
        version: 3,
        apartment: planName(),
        plan: STATE.plan,
        paint: STATE.paint,
        settings: {
            wallHeight: STATE.wallHeight, showVRZone: STATE.showVRZone, showPlanDims: STATE.showPlanDims,
            showRoomLabels: STATE.showRoomLabels, snapGrid: STATE.snapGrid, sunHour: STATE.sunHour
        },
        items: STATE.placedItems.map((i) => ({
            tplId: i.tplId, name: i.name, room: i.room, archetype: i.archetype,
            w: i.w, d: i.d, h: i.h, y: i.y || 0,
            color: i.color, legColor: i.legColor, subdivisions: i.subdivisions,
            isGlass: i.isGlass, ignoreCollision: i.ignoreCollision,
            customParts: i.customParts, features: i.features, parts: i.parts, partsBase: i.partsBase, home: i.home,
            price: i.price || 0, url: i.url || '',
            x: Number(i.x.toFixed(3)), z: Number(i.z.toFixed(3)), rotDeg: i.rotDeg, visible: i.visible
        })),
        customCatalog
    };
}

const historyStack = [];

let lastSnapshot = '';

let historyTimer = null;

let storageWarned = false;

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {
        if (!storageWarned) showToast('⚠️ El navegador no permite autoguardar: usa 💾 Guardar');
        storageWarned = true;
    }
}

function commitHistory() {
    clearTimeout(historyTimer);
    historyTimer = null;
    const snapshot = JSON.stringify(serializeCurrentState());
    if (snapshot === lastSnapshot) return;
    if (lastSnapshot) historyStack.push(lastSnapshot);
    if (historyStack.length > 60) historyStack.shift();
    lastSnapshot = snapshot;
}

function saveLayoutToStorage() {
    if (STATE.loading) return;
    writeStorage(STORAGE_KEY, JSON.stringify(serializeCurrentState()));
    clearTimeout(historyTimer);
    historyTimer = setTimeout(commitHistory, 350);
}

function undoLastChange() {
    commitHistory();
    const previous = historyStack.pop();
    if (!previous) { showToast('No hay más cambios que deshacer'); return; }
    loadLayoutData(JSON.parse(previous), { fromHistory: true });
    lastSnapshot = JSON.stringify(serializeCurrentState());
    writeStorage(STORAGE_KEY, lastSnapshot);
    showToast('↶ Cambio deshecho');
}

function mergeCustomCatalog(list) {
    if (!Array.isArray(list)) return;
    list.forEach((tpl) => {
        if (tpl?.tplId && !customCatalog.some((c) => c.tplId === tpl.tplId)) customCatalog.push(tpl);
    });
    writeStorage(CUSTOM_CAT_KEY, JSON.stringify(customCatalog));
    renderCatalogGrid();
}

function loadLayoutData(data, { fromHistory = false } = {}) {
    const plan = data.plan || { type: 'a12h' };
    if (!['a12h', 'custom'].includes(plan.type)) throw new Error('Tipo de plano desconocido');
    // Validar antes de tocar el proyecto actual
    if (plan.type === 'custom') plan.data = normalizePlanData(plan.data);
    const samePlan = JSON.stringify(plan) === JSON.stringify(STATE.plan);

    STATE.loading = true;
    STATE.placedItems.forEach((i) => { if (i.mesh) groups.furniture.remove(i.mesh); });
    STATE.placedItems = [];
    STATE.selectedId = null;

    STATE.paint = { ...(data.paint || {}) };
    if (!samePlan) buildPlan(plan);
    applyPaint();

    const s = data.settings;
    if (s) {
        STATE.showVRZone = s.showVRZone !== false;
        STATE.showPlanDims = s.showPlanDims !== false;
        STATE.showRoomLabels = s.showRoomLabels !== false;
        STATE.snapGrid = s.snapGrid !== false;
        STATE.sunHour = Number(s.sunHour) || STATE.sunHour;
        if (!fromHistory) STATE.wallHeight = Number(s.wallHeight) || STATE.wallHeight;
        syncSettingsUI();
    }
    if (fromHistory) customCatalog = [];
    mergeCustomCatalog(data.customCatalog);
    (data.items || []).forEach((it) => addFurnitureToScene(it, false));
    STATE.loading = false;

    selectFurniture(null);
    evaluateVRZoneClear();
    renderActiveFurnitureList();
    updateTotalBudgetUI();
    if (!fromHistory) saveLayoutToStorage();
}

function syncSettingsUI() {
    updateDynamicWallHeights(STATE.wallHeight);
    markWallButton(STATE.wallHeight);
    updateSunHour(STATE.sunHour);
    groups.planDimensions.visible = STATE.showPlanDims;
    document.getElementById('sun-slider').value = STATE.sunHour;
    document.getElementById('chk-snap').checked = STATE.snapGrid;
    document.getElementById('chk-labels').checked = STATE.showRoomLabels;
    document.getElementById('btn-toggle-dims').classList.toggle('opacity-50', !STATE.showPlanDims);
    document.getElementById('btn-toggle-vr').classList.toggle('opacity-50', !STATE.showVRZone);
}

function downloadFile(name, content, type = 'application/json') {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function fileSlug() {
    return normalizeText(planName()).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function saveProjectFile() {
    const stamp = new Date().toISOString().slice(0, 16).replace(/[T:]/g, '-');
    downloadFile(`proyecto-${fileSlug()}-${stamp}.json`, JSON.stringify(serializeCurrentState(), null, 2));
    showToast('💾 Proyecto guardado en .json');
}

function loadProjectText(text) {
    try {
        const data = JSON.parse(text);
        if (data.format === 'planner3d-plan') startNewProject(data);
        else if (Array.isArray(data.items)) loadLayoutData(data);
        else throw new Error('No es un proyecto ni un plano');
        return true;
    } catch (err) {
        STATE.loading = false;
        showToast(`⚠️ Archivo no válido: ${err.message}`);
        return false;
    }
}
