'use strict';
// Arrastre, selección y atajos de teclado

function updatePointerNDC(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
}

function getPlaneIntersection(planeY = 0) {
    dragPlane.constant = -planeY;
    raycaster.setFromCamera(pointerNDC, activeCamera);
    const hit = new THREE.Vector3();
    return raycaster.ray.intersectPlane(dragPlane, hit) ? hit : null;
}

function setupPointerAndFirstPerson() {
    const canvas = renderer.domElement;
    let downPos = { x: 0, y: 0 };
    let lastLook = { x: 0, y: 0 };

    canvas.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        downPos = { x: e.clientX, y: e.clientY };
        lastLook = { x: e.clientX, y: e.clientY };
        updatePointerNDC(e.clientX, e.clientY);

        raycaster.setFromCamera(pointerNDC, activeCamera);
        const hits = raycaster.intersectObjects(groups.furniture.children, true);

        if (hits.length > 0) {
            const hitId = hits[0].object.userData.furnitureId;
            const item = STATE.placedItems.find((i) => i.id === hitId);
            if (item && item.visible) {
                selectFurniture(hitId);
                STATE.dragPlaneY = item.y || 0;
                const planeHit = getPlaneIntersection(STATE.dragPlaneY);
                if (planeHit) {
                    STATE.isDragging = true;
                    controls.enabled = false;
                    STATE.dragOffset.set(item.x - planeHit.x, 0, item.z - planeHit.z);
                    canvas.style.cursor = 'grabbing';
                }
                return;
            }
        }

        if (STATE.viewMode === 'person') {
            STATE.fpLooking = true;
        }
    });

    window.addEventListener('pointermove', (e) => {
        updatePointerNDC(e.clientX, e.clientY);

        if (STATE.isDragging && STATE.selectedId) {
            const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
            const planeHit = getPlaneIntersection(STATE.dragPlaneY);
            if (item && planeHit) {
                let nx = planeHit.x + STATE.dragOffset.x;
                let nz = planeHit.z + STATE.dragOffset.z;
                if (STATE.snapGrid) {
                    nx = Math.round(nx * 20) / 20;
                    nz = Math.round(nz * 20) / 20;
                }
                nx = Math.max(PLAN_BOUNDS.minX + 0.10, Math.min(PLAN_BOUNDS.maxX - 0.20, nx));
                nz = Math.max(PLAN_BOUNDS.minZ + 0.13, Math.min(PLAN_BOUNDS.maxZ - 0.25, nz));

                item.x = nx;
                item.z = nz;
                item.room = detectRoomNameForCoord(nx, nz);
                item.mesh.position.set(nx, item.y || 0, nz);
                updateSelectionVisuals();
            }
            return;
        }

        if (STATE.viewMode === 'person' && STATE.fpLooking) {
            const dx = e.clientX - lastLook.x;
            const dy = e.clientY - lastLook.y;
            lastLook = { x: e.clientX, y: e.clientY };
            STATE.fpYaw -= dx * 0.0045;
            STATE.fpPitch = Math.max(-1.1, Math.min(1.1, STATE.fpPitch - dy * 0.0045));
            return;
        }

        if (e.target === canvas) {
            raycaster.setFromCamera(pointerNDC, activeCamera);
            const hits = raycaster.intersectObjects(groups.furniture.children, true);
            canvas.style.cursor = hits.length > 0 ? 'grab' : 'default';
        }
    });

    window.addEventListener('pointerup', (e) => {
        STATE.fpLooking = false;
        if (STATE.isDragging) {
            STATE.isDragging = false;
            if (STATE.viewMode !== 'person') controls.enabled = true;
            canvas.style.cursor = 'grab';
            renderActiveFurnitureList();
            saveLayoutToStorage();
            return;
        }
        const distMoved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
        if (e.target === canvas && distMoved < 5) {
            updatePointerNDC(e.clientX, e.clientY);
            raycaster.setFromCamera(pointerNDC, activeCamera);
            if (raycaster.intersectObjects(groups.furniture.children, true).length === 0) {
                selectFurniture(null);
                pickRoomForPaint();
            }
        }
    });

    window.addEventListener('keydown', (e) => {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (!document.getElementById('editor-modal').classList.contains('hidden')) return;

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
            e.preventDefault();
            undoLastChange();
            return;
        }

        STATE.fpKeys[e.code] = true;

        if (!STATE.selectedId) return;
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;

        const step = e.shiftKey ? 0.01 : 0.05;
        const nudge = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
        if (e.key === 'r' || e.key === 'R') {
            item.rotDeg = (item.rotDeg + 45) % 360;
            item.mesh.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);
            selectFurniture(item.id);
            saveLayoutToStorage();
        } else if (e.key === 'Delete' || e.key === 'Backspace') {
            e.preventDefault();
            removeFurnitureById(item.id);
        } else if (e.key === 'Escape') {
            selectFurniture(null);
        } else if (nudge && STATE.viewMode !== 'person') {
            e.preventDefault();
            item.x += nudge[0];
            item.z += nudge[1];
            item.room = detectRoomNameForCoord(item.x, item.z);
            item.mesh.position.set(item.x, item.y || 0, item.z);
            updateSelectionVisuals();
            saveLayoutToStorage();
        }
    });

    window.addEventListener('keyup', (e) => {
        STATE.fpKeys[e.code] = false;
    });
}
