'use strict';
// Huellas, colisiones y aperturas bloqueadas

// ============================================================================
// 5. GESTIÓN DE MUEBLES, COLISIONES, COTAS Y PRESUPUESTO EN EUROS
// ============================================================================
function getItemAABB2D(item) {
    const rad = THREE.MathUtils.degToRad(item.rotDeg || 0);
    const cos = Math.abs(Math.cos(rad));
    const sin = Math.abs(Math.sin(rad));
    const halfW = (item.w * cos + item.d * sin) / 2;
    const halfD = (item.w * sin + item.d * cos) / 2;
    return {
        minX: item.x - halfW,
        maxX: item.x + halfW,
        minZ: item.z - halfD,
        maxZ: item.z + halfD
    };
}

function boxesOverlap(a, b, margin = 0.02) {
    return (
        a.minX + margin < b.maxX &&
        a.maxX - margin > b.minX &&
        a.minZ + margin < b.maxZ &&
        a.maxZ - margin > b.minZ
    );
}

function checkItemCollision(item) {
    if (item.ignoreCollision) return false;
    const boxes = getItemBoxes(item);
    const itemY = Number(item.y) || 0;

    for (const wb of wallBoxes2D) {
        // Si el objeto está elevado sobre encimera (Y >= 0.88 m), no choca con encimeras/isla
        if (wb.isCounter && itemY >= 0.86) continue;
        if (itemsOverlap(boxes, [wb], 0.015)) return true;
    }

    for (const other of STATE.placedItems) {
        if (other.id === item.id || !other.visible || other.ignoreCollision) continue;
        // Comprobar solape vertical en altura Y
        const oY = Number(other.y) || 0;
        const vertOverlap = itemY < oY + other.h - 0.03 && itemY + item.h > oY + 0.03;
        if (!vertOverlap) continue;

        const mine = getAsset(item.archetype), theirs = getAsset(other.archetype);
        if ((mine.tucksUnder && theirs.isTable) || (theirs.tucksUnder && mine.isTable)) continue;

        if (itemsOverlap(boxes, getItemBoxes(other), 0.02)) return true;
    }
    return false;
}

function detectRoomNameForCoord(x, z) {
    for (const r of Object.values(ROOMS)) {
        const [x1, x2, z1, z2] = r.bounds;
        if (x >= x1 && x <= x2 && z >= z1 && z <= z2) return r.id;
    }
    return ROOMS.salon ? 'salon' : Object.keys(ROOMS)[0];
}

function getBlockedOpening(item) {
    if (item.ignoreCollision || (item.y || 0) > 0.5 || item.h < 0.08) return null;
    const boxes = getItemBoxes(item);
    return openingZones.find((zone) => itemsOverlap(boxes, [zone], 0.04)) || null;
}

// Huella real en planta: algunos muebles (sofá chaise) no son un rectángulo completo
function getItemBoxes(item) {
    const asset = getAsset(item.archetype);
    if (!asset.footprint || item.parts) return [getItemAABB2D(item)];
    const rad = THREE.MathUtils.degToRad(item.rotDeg || 0);
    return asset.footprint(item).map(([lx, lz, w, d]) => getItemAABB2D({
        x: item.x + lx * Math.cos(rad) + lz * Math.sin(rad),
        z: item.z - lx * Math.sin(rad) + lz * Math.cos(rad),
        w, d, rotDeg: item.rotDeg
    }));
}

function itemsOverlap(boxes, others, margin) {
    return boxes.some((a) => others.some((b) => boxesOverlap(a, b, margin)));
}
