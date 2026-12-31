'use strict';
// Añadir, reconstruir y quitar muebles

function addFurnitureToScene(itemData, selectAfter = true) {
    const id = itemData.id || `item_${STATE.nextUid++}`;
    const item = {
        id,
        tplId: itemData.tplId || 'custom',
        name: itemData.name || 'Mueble',
        archetype: itemData.archetype || 'cabinet',
        w: Number(itemData.w) || 1.0,
        d: Number(itemData.d) || 0.6,
        h: Number(itemData.h) || 0.8,
        y: Number(itemData.y ?? 0),
        color: itemData.color || '#cfc8bc',
        legColor: itemData.legColor || '#1e293b',
        subdivisions: itemData.subdivisions || 3,
        isGlass: Boolean(itemData.isGlass),
        ignoreCollision: Boolean(itemData.ignoreCollision || getAsset(itemData.archetype).ignoreCollision),
        customParts: itemData.customParts || null,
        features: itemData.features || null,
        parts: itemData.parts || null,
        partsBase: itemData.partsBase || null,
        home: itemData.home || null,
        price: Number(itemData.price ?? 0),
        url: itemData.url || '',
        x: Number(itemData.x ?? 1.8),
        z: Number(itemData.z ?? 2.1),
        rotDeg: Number(itemData.rotDeg ?? 0),
        room: itemData.room || detectRoomNameForCoord(itemData.x ?? 1.8, itemData.z ?? 2.1),
        visible: itemData.visible !== false,
        mesh: null
    };

    const mesh = buildParametricFurnitureMesh(item);
    mesh.position.set(item.x, item.y, item.z);
    mesh.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);
    mesh.visible = item.visible;
    mesh.userData.furnitureId = id;
    mesh.traverse((ch) => { ch.userData.furnitureId = id; });

    item.mesh = mesh;
    groups.furniture.add(mesh);
    STATE.placedItems.push(item);

    evaluateVRZoneClear();
    if (selectAfter) selectFurniture(id);
    renderActiveFurnitureList();
    updateTotalBudgetUI();
    saveLayoutToStorage();
    return item;
}

// Pasa un mueble a su otra variante (chaise izquierda/derecha, cama abierta/cerrada) sin moverlo de la pared
function flipFurnitureData(item) {
    const current = getAsset(item.archetype);
    if (current.pinBackOnFlip) {
        const depth = getAsset(current.flipTo).size[1] / 100;
        const delta = (depth - item.d) / 2;
        const rad = THREE.MathUtils.degToRad(item.rotDeg || 0);
        item.x += Math.sin(rad) * delta;
        item.z += Math.cos(rad) * delta;
        item.d = depth;
    }
    if (current.heightOnFlip) item.h = getAsset(current.flipTo).size[2] / 100;
    item.archetype = current.flipTo;
}

// Tras abrir o cerrar un mueble con chairSpot/returnsChairs, aparta o devuelve las sillas de oficina
function parkChairs(bed, items) {
    const asset = getAsset(bed.archetype);
    if (!asset.chairSpot && !asset.returnsChairs) return;
    const boxes = getItemBoxes(bed);
    items.filter((i) => i.archetype === 'office_chair').forEach((chair) => {
        if (asset.chairSpot && !chair.home && itemsOverlap(boxes, [getItemAABB2D(chair)], 0.02)) {
            const [along, fromBack] = asset.chairSpot;
            const rad = THREE.MathUtils.degToRad(bed.rotDeg || 0);
            const z = fromBack - bed.d / 2;
            chair.home = { x: chair.x, z: chair.z, rotDeg: chair.rotDeg };
            chair.x = bed.x + along * Math.cos(rad) + z * Math.sin(rad);
            chair.z = bed.z - along * Math.sin(rad) + z * Math.cos(rad);
            chair.rotDeg = 0;
        } else if (asset.returnsChairs && chair.home) {
            Object.assign(chair, chair.home);
            chair.home = null;
        }
        chair.mesh?.position.set(chair.x, chair.y || 0, chair.z);
        if (chair.mesh) chair.mesh.rotation.y = THREE.MathUtils.degToRad(chair.rotDeg);
    });
}

function rebuildFurnitureMesh(item) {
    if (item.mesh) groups.furniture.remove(item.mesh);
    const mesh = buildParametricFurnitureMesh(item);
    mesh.position.set(item.x, item.y, item.z);
    mesh.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);
    mesh.visible = item.visible;
    mesh.userData.furnitureId = item.id;
    mesh.traverse((ch) => { ch.userData.furnitureId = item.id; });
    item.mesh = mesh;
    groups.furniture.add(mesh);
    evaluateVRZoneClear();
}

function removeFurnitureById(id) {
    const idx = STATE.placedItems.findIndex((i) => i.id === id);
    if (idx === -1) return;
    const item = STATE.placedItems[idx];
    if (item.mesh) groups.furniture.remove(item.mesh);
    STATE.placedItems.splice(idx, 1);
    if (STATE.selectedId === id) selectFurniture(null);
    evaluateVRZoneClear();
    renderActiveFurnitureList();
    updateTotalBudgetUI();
    saveLayoutToStorage();
    showToast(`🗑️ "${item.name}" quitado del plano`);
}
