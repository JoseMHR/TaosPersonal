'use strict';
// Botones y campos del panel del mueble seleccionado

function setupInspectorEvents() {
    // Inspector flotante del mueble seleccionado
    document.getElementById('btn-insp-close').addEventListener('click', () => selectFurniture(null));

    document.getElementById('insp-name-input').addEventListener('change', (e) => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        item.name = e.target.value.trim() || item.name;
        renderActiveFurnitureList();
        saveLayoutToStorage();
    });

    document.getElementById('btn-mirror-side').addEventListener('click', () => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        const mirrorTo = item && getAsset(item.archetype).mirrorTo;
        if (!mirrorTo) return;
        item.archetype = mirrorTo;
        rebuildFurnitureMesh(item);
        selectFurniture(item.id);
        saveLayoutToStorage();
        showToast('↔ Lado del Chaise Longue invertido');
    });

    document.getElementById('btn-flip-chaise').addEventListener('click', () => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        const currentAsset = item && getAsset(item.archetype);
        if (!currentAsset?.flipTo) return;
        flipFurnitureData(item);
        rebuildFurnitureMesh(item);
        parkChairs(item, STATE.placedItems);
        selectFurniture(item.id);
        saveLayoutToStorage();
        showToast(currentAsset.flipToast || '↔ Lado del Chaise Longue invertido');
    });

    const applyRot = (deg) => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        item.rotDeg = ((deg % 360) + 360) % 360;
        item.mesh.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);
        document.getElementById('insp-rot-slider').value = Math.round(item.rotDeg);
        document.getElementById('insp-rot-val').textContent = `${Math.round(item.rotDeg)}°`;
        updateSelectionVisuals();
        saveLayoutToStorage();
    };

    document.getElementById('insp-rot-slider').addEventListener('input', (e) => applyRot(parseFloat(e.target.value)));
    document.getElementById('btn-rot-m45').addEventListener('click', () => {
        const it = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (it) applyRot(it.rotDeg - 45);
    });
    document.getElementById('btn-rot-p45').addEventListener('click', () => {
        const it = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (it) applyRot(it.rotDeg + 45);
    });
    document.getElementById('btn-rot-p90').addEventListener('click', () => {
        const it = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (it) applyRot(it.rotDeg + 90);
    });

    ['insp-w', 'insp-d', 'insp-h', 'insp-y'].forEach((id) => {
        document.getElementById(id).addEventListener('change', () => {
            const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
            if (!item) return;
            item.w = clampInt(parseInt(document.getElementById('insp-w').value, 10), 10, 600) / 100;
            item.d = clampInt(parseInt(document.getElementById('insp-d').value, 10), 5, 600) / 100;
            item.h = clampInt(parseInt(document.getElementById('insp-h').value, 10), 2, 250) / 100;
            item.y = clampInt(parseInt(document.getElementById('insp-y').value, 10), 0, 210) / 100;
            rebuildFurnitureMesh(item);
            updateSelectionVisuals();
            renderActiveFurnitureList();
            saveLayoutToStorage();
        });
    });

    document.getElementById('insp-price').addEventListener('input', (e) => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        item.price = parseFloat(e.target.value) || 0;
        renderActiveFurnitureList();
        updateTotalBudgetUI();
        saveLayoutToStorage();
    });

    document.getElementById('insp-url').addEventListener('change', (e) => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        item.url = e.target.value.trim();
        selectFurniture(item.id);
        saveLayoutToStorage();
    });

    document.getElementById('insp-color').addEventListener('input', (e) => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        item.color = e.target.value;
        item.isGlass = false;
        rebuildFurnitureMesh(item);
        renderActiveFurnitureList();
        saveLayoutToStorage();
    });

    document.getElementById('btn-insp-dup').addEventListener('click', () => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        addFurnitureToScene({ ...item, id: undefined, x: item.x + 0.30, z: item.z + 0.30 }, true);
        showToast(`📋 "${item.name}" duplicado`);
    });

    document.getElementById('btn-insp-del').addEventListener('click', () => {
        if (STATE.selectedId) removeFurnitureById(STATE.selectedId);
    });
}