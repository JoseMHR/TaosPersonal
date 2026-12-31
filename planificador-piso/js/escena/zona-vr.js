'use strict';
// Zona de realidad virtual

// --- ZONA DE JUEGO REALIDAD VIRTUAL (GUARDIAN 2,00 x 2,00 m EN SALÓN) ---
function buildVRZoneMesh() {
    vrZoneGroup = new THREE.Group();
    vrZoneGroup.position.set(VR_ZONE.cx, 0.014, VR_ZONE.cz);

    vrPadMat = new THREE.MeshBasicMaterial({
        color: 0x10b981, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false
    });
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(VR_ZONE.w, VR_ZONE.d), vrPadMat);
    pad.rotation.x = -Math.PI / 2;
    vrZoneGroup.add(pad);

    // Rejilla Guardian VR
    const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(VR_ZONE.w, 0.02, VR_ZONE.d));
    vrBorderMat = new THREE.LineBasicMaterial({ color: 0x34d399 });
    const border = new THREE.LineSegments(borderGeo, vrBorderMat);
    vrZoneGroup.add(border);

    const sp = createTextSprite('🥽 Zona VR 2,00 × 2,00 m', 'rgba(6, 78, 59, 0.88)', '#6ee7b7');
    sp.position.set(0, 0.08, 0);
    sp.scale.set(1.15, 0.28, 1);
    vrZoneGroup.add(sp);

    scene.add(vrZoneGroup);
}

function evaluateVRZoneClear() {
    if (!vrZoneGroup) return true;
    vrZoneGroup.visible = STATE.showVRZone;
    const vrBox = {
        minX: VR_ZONE.cx - VR_ZONE.w / 2,
        maxX: VR_ZONE.cx + VR_ZONE.w / 2,
        minZ: VR_ZONE.cz - VR_ZONE.d / 2,
        maxZ: VR_ZONE.cz + VR_ZONE.d / 2
    };

    let invaded = false;
    for (const it of STATE.placedItems) {
        if (!it.visible || it.ignoreCollision || (it.y || 0) > 1.8) continue;
        if (itemsOverlap([vrBox], getItemBoxes(it), 0.02)) {
            invaded = true;
            break;
        }
    }

    const col = invaded ? 0xf43f5e : 0x10b981;
    vrPadMat.color.setHex(col);
    vrBorderMat.color.setHex(invaded ? 0xfb7185 : 0x34d399);

    const dot = document.getElementById('vr-status-dot');
    if (dot) {
        dot.className = invaded ? 'h-2 w-2 rounded-full bg-rose-500 animate-pulse' : 'h-2 w-2 rounded-full bg-emerald-400';
    }
    return !invaded;
}
