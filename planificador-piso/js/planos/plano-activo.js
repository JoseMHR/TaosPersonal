'use strict';
// Cambiar la vivienda que se está viendo

function clearPlan() {
    [groups.architecture, groups.wardrobes, groups.bathrooms, groups.kitchen, groups.doors, groups.planDimensions].forEach((group) => {
        group.traverse((ch) => ch.geometry?.dispose());
        group.clear();
    });
    if (vrZoneGroup) scene.remove(vrZoneGroup);
    vrZoneGroup = null;
    wallBoxes2D.length = 0;
    wallRecords.length = 0;
    openingZones.length = 0;
    groups.dynamicWalls.length = 0;
}

function buildPlan(plan) {
    clearPlan();
    STATE.plan = plan;
    let badge = '73,02 m² + 9,92 m² Terraza';

    if (plan.type === 'custom') {
        const data = plan.data;
        const area = (list) => list.reduce((s, r) => s + r.w * r.d, 0).toFixed(2).replace('.', ',');
        ROOMS = Object.fromEntries(data.rooms.map((r) => [r.id, {
            id: r.id, name: r.name, area: `${area([r])} m²`, cx: r.x + r.w / 2, cz: r.z + r.d / 2, bounds: [r.x, r.x + r.w, r.z, r.z + r.d]
        }]));
        PAINT_ZONES = data.rooms.filter((r) => r.type !== 'terrace').map((r) => ({ key: r.id, name: r.name, rects: [[r.x, r.x + r.w, r.z, r.z + r.d]] }));
        PLAN_BOUNDS = {
            minX: Math.min(...data.rooms.map((r) => r.x)) - 0.3, maxX: Math.max(...data.rooms.map((r) => r.x + r.w)) + 0.3,
            minZ: Math.min(...data.rooms.map((r) => r.z)) - 0.3, maxZ: Math.max(...data.rooms.map((r) => r.z + r.d)) + 0.3
        };
        const main = data.rooms.find((r) => /salon|comedor|estar/.test(normalizeText(r.name))) || [...data.rooms].sort((a, b) => b.w * b.d - a.w * a.d)[0];
        Object.assign(VR_ZONE, { cx: main.x + main.w / 2, cz: main.z + main.d / 2 });
        const terrace = data.rooms.filter((r) => r.type === 'terrace');
        badge = `${area(data.rooms.filter((r) => r.type !== 'terrace'))} m²${terrace.length ? ` + ${area(terrace)} m² Terraza` : ''}`;
        buildCustomPlan(data);
    } else {
        ROOMS = A12H_ROOMS;
        PAINT_ZONES = A12H_PAINT_ZONES;
        PLAN_BOUNDS = A12H_BOUNDS;
        Object.assign(VR_ZONE, { cx: 1.56, cz: 2.15 });
        buildApartmentA12H();
    }

    buildPaintSkins();
    applyPaint();
    updateDynamicWallHeights(STATE.wallHeight);
    groups.planDimensions.visible = STATE.showPlanDims;

    const b = PLAN_BOUNDS;
    const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
    baseBoard.scale.set(b.maxX - b.minX + 3.5, 1, b.maxZ - b.minZ + 3.5);
    baseBoard.position.set(cx, -0.15, cz);
    gridHelper.position.set(Math.round(cx), -0.065, Math.round(cz));
    const sd = Math.max(11.5, (b.maxX - b.minX) * 0.8, (b.maxZ - b.minZ) * 0.8);
    Object.assign(sunLight.shadow.camera, { left: -sd, right: sd, top: sd, bottom: -sd });
    sunLight.shadow.camera.updateProjectionMatrix();
    updateSunHour(STATE.sunHour);

    document.getElementById('plan-title').textContent = plan.type === 'a12h' ? 'Zeta Avenue · A-1-2-H' : plan.data.name;
    document.getElementById('plan-area-badge').textContent = badge;
    document.getElementById('summary-title').textContent = `🛒 Lista Final de Muebles Elegidos — ${planName()}`;
    buildRoomOverlayTags();
    renderRoomControls();
    updateOrthoFrustum(perspCamera.aspect);
    switchCameraMode(STATE.viewMode === 'person' ? 'orbit' : STATE.viewMode);
}

function renderRoomControls() {
    const a12h = STATE.plan.type === 'a12h';
    const focus = a12h
        ? [['all', 'Todo'], ['salon', 'Salón + VR'], ['cocina', 'Cocina / Isla'], ['terraza', 'Terraza'], ['dorm1', 'Dorm. 1 Suite'], ['dorm2', 'Despacho 2'], ['dorm3', 'Despacho 1'], ['vestibulo', 'Entrada'], ['bano1', 'Baño 1 Suite'], ['bano2', 'Baño 2']]
        : [['all', 'Todo'], ...Object.values(ROOMS).map((r) => [r.id, r.name])];
    const bar = document.getElementById('room-focus-bar');
    bar.innerHTML = focus.map(([key, label], i) => `<button data-focus="${esc(key)}" class="room-focus-btn px-2 py-0.5 rounded-lg text-[11px] ${i ? 'font-semibold text-slate-300 hover:bg-white/10' : 'font-bold bg-white/15 text-white'} transition whitespace-nowrap">${esc(label)}</button>`).join('');
    bar.querySelectorAll('.room-focus-btn').forEach((btn) => btn.addEventListener('click', () => focusOnRoom(btn.dataset.focus)));

    const options = Object.values(ROOMS).map((r) => `<option value="${esc(r.id)}">${esc(r.name)}</option>`).join('');
    document.getElementById('new-room').innerHTML = options;
    document.getElementById('spawn-room-select').innerHTML = `<option value="auto">Automático (según mueble)</option>${options}`;

    document.getElementById('paint-room-select').innerHTML = PAINT_ZONES.map((z) => `<option value="${esc(z.key)}">${esc(z.name)}</option>`).join('');
    setPaintRoom(PAINT_ZONES.some((z) => z.key === STATE.paintRoom) ? STATE.paintRoom : PAINT_ZONES[0]?.key);
}

function resolveRoom(key) {
    if (ROOMS[key]) return ROOMS[key];
    const hint = { salon: /salon|estar|comedor/, cocina: /cocina/, terraza: /terraza|balcon/, vestibulo: /vestib|entrada|recibidor/ }[key] || /dorm|habit|despacho/;
    return Object.values(ROOMS).find((r) => hint.test(normalizeText(r.name))) || ROOMS.salon || Object.values(ROOMS)[0];
}
