'use strict';
// Panel del mueble seleccionado y cotas de paso

let activeClearanceLabels = [];

function updateSelectionVisuals() {
    groups.selectionHelper.clear();
    const clearLayer = document.getElementById('overlay-clearances');
    clearLayer.innerHTML = '';
    activeClearanceLabels = [];
    evaluateVRZoneClear();

    const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
    const panel = document.getElementById('inspector-panel');

    if (!item || !item.visible) {
        panel.classList.add('hidden');
        return;
    }

    panel.classList.remove('hidden');
    const colliding = checkItemCollision(item);
    const haloColor = colliding ? 0xf43f5e : 0x6366f1;

    // Mostrar botón de variante (cambiar lado Chaise Longue o desplegar/plegar cama)
    const chaiseRow = document.getElementById('insp-chaise-row');
    const { flipTo, sideLabel, flipActionLabel, mirrorTo } = getAsset(item.archetype);
    document.getElementById('btn-mirror-side').classList.toggle('hidden', !mirrorTo);
    if (flipTo) {
        chaiseRow.classList.remove('hidden');
        const actionSpan = document.querySelector('#btn-flip-chaise > span:first-child');
        if (actionSpan) actionSpan.textContent = flipActionLabel || '↔ Cambiar lado del Chaise Longue';
        document.getElementById('chaise-side-label').textContent = sideLabel || '';
    } else {
        chaiseRow.classList.add('hidden');
    }

    const statusEl = document.getElementById('insp-status');
    const blocked = getBlockedOpening(item);
    if (colliding) {
        statusEl.textContent = '⚠️ Aviso: Choca con pared u otro mueble';
        statusEl.className = 'text-[11px] text-rose-400 font-semibold mt-0.5';
    } else if (blocked) {
        statusEl.textContent = `⚠️ Invade el espacio de apertura de ${blocked.label}`;
        statusEl.className = 'text-[11px] text-amber-300 font-semibold mt-0.5';
    } else {
        const rName = ROOMS[detectRoomNameForCoord(item.x, item.z)]?.name || 'Vivienda';
        statusEl.textContent = `✓ En ${rName} · Medidas OK`;
        statusEl.className = 'text-[11px] text-emerald-400 font-medium mt-0.5';
    }

    const ringGroup = new THREE.Group();
    ringGroup.position.set(item.x, item.y + 0.01, item.z);
    ringGroup.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);

    const pad = new THREE.Mesh(
        new THREE.PlaneGeometry(item.w + 0.06, item.d + 0.06),
        new THREE.MeshBasicMaterial({ color: haloColor, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
    );
    pad.rotation.x = -Math.PI / 2;
    ringGroup.add(pad);

    const boxWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(item.w + 0.03, item.h + 0.02, item.d + 0.03)),
        new THREE.LineBasicMaterial({ color: haloColor })
    );
    boxWire.position.y = item.h / 2;
    ringGroup.add(boxWire);
    groups.selectionHelper.add(ringGroup);

    // Cotas dinámicas de distancia a paredes/obstáculos en los 4 ejes
    const box = getItemAABB2D(item);
    const obstacles = [
        ...wallBoxes2D.filter((wb) => !(wb.isCounter && item.y >= 0.86)),
        ...STATE.placedItems
            .filter((o) => o.id !== item.id && o.visible && !o.ignoreCollision && Math.abs((o.y || 0) - item.y) < 0.5)
            .flatMap((o) => getItemBoxes(o))
    ];

    const dirs = [
        { startX: box.minX, startZ: item.z, dx: -1, dz: 0 },
        { startX: box.maxX, startZ: item.z, dx: 1, dz: 0 },
        { startX: item.x, startZ: box.minZ, dx: 0, dz: -1 },
        { startX: item.x, startZ: box.maxZ, dx: 0, dz: 1 }
    ];

    const lineMat = new THREE.LineDashedMaterial({ color: 0x38bdf8, dashSize: 0.08, gapSize: 0.05 });

    for (const d of dirs) {
        let bestDist = 4.5;
        for (const ob of obstacles) {
            if (d.dx !== 0) {
                if (item.z >= ob.minZ - 0.05 && item.z <= ob.maxZ + 0.05) {
                    const dist = d.dx < 0 ? d.startX - ob.maxX : ob.minX - d.startX;
                    if (dist >= 0 && dist < bestDist) bestDist = dist;
                }
            } else {
                if (item.x >= ob.minX - 0.05 && item.x <= ob.maxX + 0.05) {
                    const dist = d.dz < 0 ? d.startZ - ob.maxZ : ob.minZ - d.startZ;
                    if (dist >= 0 && dist < bestDist) bestDist = dist;
                }
            }
        }

        if (bestDist > 0.04 && bestDist < 3.9) {
            const endX = d.startX + d.dx * bestDist;
            const endZ = d.startZ + d.dz * bestDist;
            const lGeo = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(d.startX, item.y + 0.04, d.startZ),
                new THREE.Vector3(endX, item.y + 0.04, endZ)
            ]);
            const line = new THREE.Line(lGeo, lineMat);
            line.computeLineDistances();
            groups.selectionHelper.add(line);

            const tag = document.createElement('div');
            tag.className = `clearance-tag absolute px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold shadow border ${bestDist < 0.58
                    ? 'bg-amber-950/90 text-amber-300 border-amber-500/50'
                    : 'bg-sky-950/90 text-sky-200 border-sky-400/40'
                }`;
            tag.textContent = `${bestDist.toFixed(2).replace('.', ',')} m`;
            clearLayer.appendChild(tag);
            activeClearanceLabels.push({
                el: tag,
                pos: new THREE.Vector3((d.startX + endX) / 2, item.y + 0.08, (d.startZ + endZ) / 2)
            });
        }
    }
}

function selectFurniture(id) {
    STATE.selectedId = id;
    const item = STATE.placedItems.find((i) => i.id === id);
    if (item) {
        document.getElementById('insp-name-input').value = item.name;
        document.getElementById('insp-rot-slider').value = ((item.rotDeg % 360) + 360) % 360;
        document.getElementById('insp-rot-val').textContent = `${Math.round(((item.rotDeg % 360) + 360) % 360)}°`;
        document.getElementById('insp-w').value = Math.round(item.w * 100);
        document.getElementById('insp-d').value = Math.round(item.d * 100);
        document.getElementById('insp-h').value = Math.round(item.h * 100);
        document.getElementById('insp-y').value = Math.round((item.y || 0) * 100);
        document.getElementById('insp-price').value = item.price || '';
        document.getElementById('insp-url').value = item.url || '';
        document.getElementById('insp-color').value = item.color.startsWith('#') ? item.color : '#cfc8bc';

        const linkBtn = document.getElementById('insp-open-url');
        if (item.url && item.url.trim().startsWith('http')) {
            linkBtn.href = item.url.trim();
            linkBtn.classList.remove('hidden');
        } else {
            linkBtn.classList.add('hidden');
        }
    }
    updateSelectionVisuals();
    renderActiveFurnitureList();
}