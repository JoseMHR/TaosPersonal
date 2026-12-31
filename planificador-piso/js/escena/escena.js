'use strict';
// Escena Three.js, sol, etiquetas y bucle de dibujo

function initScene() {
    const container = document.getElementById('viewport-container');
    const w = container.clientWidth;
    const h = container.clientHeight;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0d131f);

    perspCamera = new THREE.PerspectiveCamera(44, w / h, 0.08, 160);
    perspCamera.position.set(5.2, 10.6, 13.5);

    orthoCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 80);
    orthoCamera.position.set(5.2, 22, 3.1);
    orthoCamera.up.set(0, 0, -1);
    orthoCamera.lookAt(5.2, 0, 3.1);

    activeCamera = perspCamera;

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    controls = new OrbitControls(activeCamera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(5.2, 0.5, 3.1);
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minDistance = 0.8;
    controls.maxDistance = 45;

    hemiLight = new THREE.HemisphereLight(0xf0f7ff, 0x3b352e, 1.08);
    scene.add(hemiLight);

    sunLight = new THREE.DirectionalLight(0xfff6e5, 2.2);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 60;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight, sunLight.target);

    baseBoard = new THREE.Mesh(
        new THREE.BoxGeometry(1, 0.16, 1),
        new THREE.MeshStandardMaterial({ color: 0x151d2e, roughness: 0.95 })
    );
    baseBoard.receiveShadow = true;
    scene.add(baseBoard);

    gridHelper = new THREE.GridHelper(40, 40, 0x334155, 0x1e293b);
    scene.add(gridHelper);

    initMaterials();
    scene.add(
        groups.architecture,
        groups.wardrobes,
        groups.bathrooms,
        groups.kitchen,
        groups.doors,
        groups.planDimensions,
        groups.furniture,
        groups.selectionHelper
    );

    buildPlan(STATE.plan);

    window.addEventListener('resize', onWindowResize);
    new ResizeObserver(onWindowResize).observe(container);
    setupPointerAndFirstPerson();
}

// Sol real de Málaga (36,7° N). northDeg = dirección del Norte en el plano, en sentido horario desde "arriba"
function updateSunHour(hour) {
    STATE.sunHour = hour;
    const rad = THREE.MathUtils.degToRad;
    const lat = rad(36.72);
    const dec = rad(10);
    const hourAngle = rad((hour - 1.3 - 12) * 15);
    const sinElev = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(hourAngle);
    const elevation = Math.asin(sinElev);
    const azimuth = Math.PI + Math.atan2(Math.sin(hourAngle), Math.cos(hourAngle) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat));
    const northDeg = STATE.plan.type === 'a12h' ? 75 : Number(STATE.plan.data?.northDeg) || 0;
    const planAngle = azimuth + rad(northDeg);
    const elev = Math.max(rad(9), elevation);
    const cx = (PLAN_BOUNDS.minX + PLAN_BOUNDS.maxX) / 2;
    const cz = (PLAN_BOUNDS.minZ + PLAN_BOUNDS.maxZ) / 2;
    const radius = 22;
    sunLight.position.set(cx + Math.sin(planAngle) * Math.cos(elev) * radius, Math.sin(elev) * radius, cz - Math.cos(planAngle) * Math.cos(elev) * radius);
    sunLight.target.position.set(cx, 0, cz);

    const warmFactor = 1 - Math.max(0, Math.min(1, sinElev * 1.15));
    sunLight.color.lerpColors(new THREE.Color(0xfffaf0), new THREE.Color(0xffb26b), warmFactor * 0.75);
    sunLight.intensity = 0.9 + Math.max(0, sinElev) * 1.7;

    const hh = Math.floor(hour);
    const mm = Math.round((hour - hh) * 60);
    const lbl = document.getElementById('sun-label');
    if (lbl) lbl.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

// ============================================================================
// 7. ESCENA THREE.JS, MODOS 3D / 2D / PRIMERA PERSONA (P) Y ARRASTRE
// ============================================================================
let roomLabelElements = [];

function buildRoomOverlayTags() {
    const layer = document.getElementById('overlay-labels');
    layer.innerHTML = '';
    roomLabelElements = [];
    Object.values(ROOMS).forEach((r) => {
        const el = document.createElement('div');
        el.className = 'room-tag absolute px-2 py-0.5 rounded-lg bg-slate-950/75 border border-white/15 text-center backdrop-blur-sm shadow';
        el.innerHTML = `<div class="text-[10px] font-bold text-white leading-tight whitespace-nowrap">${esc(r.name)}</div>
                        <div class="text-[9px] font-mono text-emerald-300 leading-tight">${esc(r.area)}</div>`;
        layer.appendChild(el);
        roomLabelElements.push({ el, pos: new THREE.Vector3(r.cx, 0.22, r.cz) });
    });
}

function updateHTMLOverlays() {
    const container = document.getElementById('viewport-container');
    const w = container.clientWidth;
    const h = container.clientHeight;

    roomLabelElements.forEach(({ el, pos }) => {
        if (!STATE.showRoomLabels || STATE.viewMode === 'person') {
            el.style.display = 'none';
            return;
        }
        const p = pos.clone().project(activeCamera);
        if (p.z > 1) { el.style.display = 'none'; return; }
        el.style.display = 'block';
        el.style.left = `${(p.x * 0.5 + 0.5) * w}px`;
        el.style.top = `${(-p.y * 0.5 + 0.5) * h}px`;
    });

    activeClearanceLabels.forEach(({ el, pos }) => {
        const p = pos.clone().project(activeCamera);
        if (p.z > 1) { el.style.display = 'none'; return; }
        el.style.display = 'block';
        el.style.left = `${(p.x * 0.5 + 0.5) * w}px`;
        el.style.top = `${(-p.y * 0.5 + 0.5) * h}px`;
    });
}

function updateOrthoFrustum(aspect) {
    const b = PLAN_BOUNDS;
    const frustum = Math.max(b.maxZ - b.minZ + 3.3, (b.maxX - b.minX + 1.2) / aspect);
    orthoCamera.left = (-frustum * aspect) / 2;
    orthoCamera.right = (frustum * aspect) / 2;
    orthoCamera.top = frustum / 2;
    orthoCamera.bottom = -frustum / 2;
    orthoCamera.updateProjectionMatrix();
}

function onWindowResize() {
    const container = document.getElementById('viewport-container');
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === 0 || h === 0) return;

    perspCamera.aspect = w / h;
    perspCamera.updateProjectionMatrix();
    updateOrthoFrustum(w / h);
    renderer.setSize(w, h);
}

// ============================================================================
// 10. BUCLE PRINCIPAL DE RENDERIZADO
// ============================================================================
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);

    if (STATE.viewMode === 'person') {
        updateFirstPersonMovement(dt);
    } else {
        if (camAnim) {
            camAnim.t = Math.min(1, camAnim.t + 0.06);
            const ease = 1 - Math.pow(1 - camAnim.t, 3);
            perspCamera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
            controls.target.lerpVectors(camAnim.startLook, camAnim.endLook, ease);
            if (camAnim.t >= 1) camAnim = null;
        }
        controls.update();
    }

    groups.furniture.children.forEach((mesh) => mesh.userData.update?.());
    updateHTMLOverlays();
    renderer.render(scene, activeCamera);
    renderPreview(performance.now());
}
