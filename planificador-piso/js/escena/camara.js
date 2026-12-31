'use strict';
// Vistas 3D / 2D / persona

let camAnim = null;

function defaultCameraView() {
    const b = PLAN_BOUNDS;
    const custom = STATE.plan.type !== 'a12h';
    const cx = custom ? (b.minX + b.maxX) / 2 : 5.2;
    const cz = custom ? (b.minZ + b.maxZ) / 2 : 3.1;
    const k = custom ? Math.max(0.8, Math.max(b.maxX - b.minX, (b.maxZ - b.minZ) * 1.6) / 14) : 1;
    return { pos: new THREE.Vector3(cx, 10.6 * k, cz + 10.4 * k), tgt: new THREE.Vector3(cx, 0.5, cz) };
}

function switchCameraMode(mode) {
    STATE.viewMode = mode;
    document.querySelectorAll('.view-btn').forEach((b) => {
        const active = b.dataset.view === mode;
        b.className = active
            ? 'view-btn px-2 py-1 rounded-lg text-[11px] font-extrabold bg-indigo-600 text-white transition'
            : 'view-btn px-2 py-1 rounded-lg text-[11px] font-bold text-slate-300 hover:text-white transition';
    });

    const personHud = document.getElementById('person-hud');
    const view = defaultCameraView();

    if (mode === 'top2d') {
        camAnim = null;
        personHud.classList.add('hidden');
        activeCamera = orthoCamera;
        controls.object = orthoCamera;
        controls.enabled = true;
        orthoCamera.position.set(view.tgt.x, 22, view.tgt.z);
        orthoCamera.zoom = 1.0;
        updateOrthoFrustum(perspCamera.aspect);
        controls.target.set(view.tgt.x, 0, view.tgt.z);
        controls.enableRotate = false;
        controls.update();
    } else if (mode === 'person') {
        camAnim = null;
        personHud.classList.remove('hidden');
        activeCamera = perspCamera;
        controls.enabled = false;
        updateDynamicWallHeights(2.50);
        markWallButton(2.50);
        // Colocar a la persona en el salón/entrada mirando hacia zona VR, sofá y TV 75"
        if (STATE.plan.type === 'a12h') perspCamera.position.set(2.45, 1.68, 4.35);
        else perspCamera.position.set(VR_ZONE.cx, 1.68, VR_ZONE.cz);
        STATE.fpYaw = 0.35;
        STATE.fpPitch = -0.04;
    } else {
        personHud.classList.add('hidden');
        activeCamera = perspCamera;
        controls.object = perspCamera;
        controls.enabled = true;
        controls.enableRotate = true;
        animateCameraTo(view.pos, view.tgt);
    }
    groups.planDimensions.visible = STATE.showPlanDims && mode !== 'person';
    updateUpperCabinets();
}

function updateFirstPersonMovement(dt) {
    if (STATE.viewMode !== 'person') return;
    const speed = 2.6 * dt;
    const forward = new THREE.Vector3(-Math.sin(STATE.fpYaw), 0, -Math.cos(STATE.fpYaw));
    const right = new THREE.Vector3(Math.cos(STATE.fpYaw), 0, -Math.sin(STATE.fpYaw));

    if (STATE.fpKeys['KeyW'] || STATE.fpKeys['ArrowUp']) perspCamera.position.addScaledVector(forward, speed);
    if (STATE.fpKeys['KeyS'] || STATE.fpKeys['ArrowDown']) perspCamera.position.addScaledVector(forward, -speed);
    if (STATE.fpKeys['KeyD'] || STATE.fpKeys['ArrowRight']) perspCamera.position.addScaledVector(right, speed);
    if (STATE.fpKeys['KeyA'] || STATE.fpKeys['ArrowLeft']) perspCamera.position.addScaledVector(right, -speed);

    perspCamera.position.y = 1.68;
    perspCamera.position.x = Math.max(PLAN_BOUNDS.minX + 0.10, Math.min(PLAN_BOUNDS.maxX - 0.25, perspCamera.position.x));
    perspCamera.position.z = Math.max(PLAN_BOUNDS.minZ + 0.15, Math.min(PLAN_BOUNDS.maxZ - 0.30, perspCamera.position.z));

    const lookTarget = new THREE.Vector3(
        perspCamera.position.x - Math.sin(STATE.fpYaw) * Math.cos(STATE.fpPitch),
        perspCamera.position.y + Math.sin(STATE.fpPitch),
        perspCamera.position.z - Math.cos(STATE.fpYaw) * Math.cos(STATE.fpPitch)
    );
    perspCamera.lookAt(lookTarget);
}

function focusOnRoom(focusKey) {
    if (STATE.viewMode !== 'orbit') switchCameraMode('orbit');
    const presets = {
        salon:   { pos: [1.9, 5.5, 7.6],   tgt: [1.7, 0.6, 2.0] },
        cocina:  { pos: [2.5, 4.4, 2.4],   tgt: [2.4, 0.85, 6.0] },
        terraza: { pos: [-4.0, 4.0, 5.4],  tgt: [-1.0, 0.6, 1.2] },
        dorm1:   { pos: [10.6, 5.2, 7.2],  tgt: [10.7, 0.5, 2.0] },
        dorm2:   { pos: [7.9, 5.0, 6.5],   tgt: [7.9, 0.5, 1.6] },
        dorm3:   { pos: [5.1, 5.0, 6.5],   tgt: [5.1, 0.5, 1.6] },
        vestibulo: { pos: [5.38, 2.9, 7.3], tgt: [5.1, 0.9, 4.0] },
        bano1:   { pos: [10.66, 5.4, 7.0], tgt: [10.66, 0.2, 5.6] },
        bano2:   { pos: [7.91, 5.4, 7.0],  tgt: [7.91, 0.2, 5.6] }
    };
    const r = ROOMS[focusKey];
    let view = defaultCameraView();
    const p = STATE.plan.type === 'a12h' && presets[focusKey];
    if (p) view = { pos: new THREE.Vector3(...p.pos), tgt: new THREE.Vector3(...p.tgt) };
    else if (r) view = { pos: new THREE.Vector3(r.cx, 5.2, r.cz + 4.8), tgt: new THREE.Vector3(r.cx, 0.5, r.cz) };
    animateCameraTo(view.pos, view.tgt);

    document.querySelectorAll('.room-focus-btn').forEach((b) => {
        const active = b.dataset.focus === focusKey;
        b.className = active
            ? 'room-focus-btn px-2 py-0.5 rounded-lg text-[11px] font-bold bg-white/20 text-white transition whitespace-nowrap'
            : 'room-focus-btn px-2 py-0.5 rounded-lg text-[11px] font-semibold text-slate-300 hover:bg-white/10 transition whitespace-nowrap';
    });
}

function animateCameraTo(targetPos, targetLook) {
    camAnim = {
        startPos: perspCamera.position.clone(),
        startLook: controls.target.clone(),
        endPos: targetPos,
        endLook: targetLook,
        t: 0
    };
}
