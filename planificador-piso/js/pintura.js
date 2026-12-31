'use strict';
// Pintura de paredes por estancia

// ============================================================================
// 12. PINTURA DE PAREDES POR ESTANCIA
// ============================================================================
const PAINT_PALETTE = [
    ['Blanco roto', WHITE_PAINT], ['Blanco puro', '#ffffff'], ['Marfil', '#f1ead8'], ['Lino', '#e6ddcd'], ['Arena', '#dccab0'], ['Greige', '#c4bbad'],
    ['Gris perla', '#d9dbdc'], ['Gris piedra', '#a9a59d'], ['Antracita', '#4a4e55'], ['Verde claro', '#cfe8c9'], ['Verde salvia', '#a3b29a'], ['Verde oliva', '#7f8561'], ['Verde bosque', '#3f5b4a'],
    ['Azul niebla', '#b7c7d1'], ['Azul claro', '#b5d5ee'], ['Azul petróleo', '#2f5d66'], ['Azul noche', '#2c3a55'], ['Terracota', '#bd6f50'], ['Rosa empolvado', '#dbb9b0'], ['Mostaza', '#c9a14a']
];

const paintMats = {};

function paintColor(key) {
    return STATE.paint[key] || WHITE_PAINT;
}

function paintMaterial(key) {
    if (!paintMats[key]) paintMats[key] = new THREE.MeshStandardMaterial({ color: paintColor(key), roughness: 0.88 });
    return paintMats[key];
}

function paintZoneAt(x, z) {
    return PAINT_ZONES.find((zone) => zone.rects.some(([x1, x2, z1, z2]) => x >= x1 && x <= x2 && z >= z1 && z <= z2))?.key || null;
}

function addFaceSkins(px, pz, ax, az, len, nx, nz, spans) {
    const count = Math.max(1, Math.round(len / 0.02));
    const step = len / count;
    let runKey = null;
    let runStart = 0;
    for (let i = 0; i <= count; i++) {
        const u = -len / 2 + (i + 0.5) * step;
        const key = i < count ? paintZoneAt(px + ax * u + nx * 0.04, pz + az * u + nz * 0.04) : null;
        if (key === runKey) continue;
        if (runKey) {
            const mid = -len / 2 + ((runStart + i) / 2) * step;
            spans.forEach(([from, to]) => {
                const mesh = new THREE.Mesh(new THREE.PlaneGeometry((i - runStart) * step, 1), paintMaterial(runKey));
                mesh.position.set(px + ax * mid + nx * 0.003, 0, pz + az * mid + nz * 0.003);
                mesh.rotation.y = Math.atan2(nx, nz);
                mesh.receiveShadow = true;
                mesh.userData.paintKey = runKey;
                groups.architecture.add(mesh);
                groups.dynamicWalls.push({ type: 'skin', mesh, from, to });
            });
        }
        runKey = key;
        runStart = i;
    }
}

function buildPaintSkins() {
    wallRecords.forEach(({ x1, z1, x2, z2, thickness, sill, head, isDoorOpening }) => {
        const len = Math.hypot(x2 - x1, z2 - z1);
        const ux = (x2 - x1) / len, uz = (z2 - z1) / len;
        const nx = uz, nz = -ux;
        const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
        const spans = isDoorOpening ? [[head, 2.5]] : sill === null ? [[0, 2.5]] : [[0, sill], [head, 2.5]].filter(([a, b]) => b - a > 0.05);
        [1, -1].forEach((s) => {
            addFaceSkins(cx + nx * s * thickness / 2, cz + nz * s * thickness / 2, ux, uz, len, nx * s, nz * s, spans);
            addFaceSkins(cx + ux * s * len / 2, cz + uz * s * len / 2, nx, nz, thickness, ux * s, uz * s, spans);
        });
    });
}

function applyPaint() {
    PAINT_ZONES.forEach(({ key }) => paintMaterial(key).color.set(paintColor(key)));
    updatePaintSwatch();
}

function updatePaintSwatch() {
    const color = paintColor(STATE.paintRoom);
    document.getElementById('paint-swatch-dot').style.background = color;
    document.getElementById('paint-swatch-name').textContent = PAINT_PALETTE.find(([, hex]) => hex === color.toLowerCase())?.[0] || color.toUpperCase();
    document.getElementById('paint-custom').value = color;
}

function setPaintRoom(key) {
    if (!key) return;
    STATE.paintRoom = key;
    document.getElementById('paint-room-select').value = key;
    updatePaintSwatch();
}

function setRoomColor(color, allRooms = false) {
    (allRooms ? PAINT_ZONES.map((z) => z.key) : [STATE.paintRoom]).forEach((key) => {
        if (color === WHITE_PAINT) delete STATE.paint[key];
        else STATE.paint[key] = color;
    });
    applyPaint();
    saveLayoutToStorage();
}

function pickRoomForPaint() {
    const hit = raycaster.intersectObjects(groups.architecture.children, true).find((h) => h.object.visible);
    let key = hit?.object.userData.paintKey;
    if (!key) {
        const point = hit ? hit.point : getPlaneIntersection(0);
        if (point) key = paintZoneAt(point.x, point.z);
    }
    if (key) setPaintRoom(key);
}

function setupPaintUI() {
    const popover = document.getElementById('paint-popover');
    const palette = document.getElementById('paint-palette');
    palette.innerHTML = PAINT_PALETTE.map(([name, hex]) => `<button data-color="${hex}" title="${name}" style="background:${hex}" class="h-8 rounded-lg border border-white/25 hover:scale-110 transition"></button>`).join('');
    palette.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => setRoomColor(b.dataset.color)));
    document.getElementById('paint-room-select').addEventListener('change', (e) => setPaintRoom(e.target.value));
    document.getElementById('btn-paint-swatch').addEventListener('click', () => popover.classList.toggle('hidden'));
    document.getElementById('paint-custom').addEventListener('input', (e) => setRoomColor(e.target.value));
    document.getElementById('btn-paint-reset').addEventListener('click', () => setRoomColor(WHITE_PAINT));
    document.getElementById('btn-paint-all').addEventListener('click', () => {
        setRoomColor(paintColor(STATE.paintRoom), true);
        showToast('🎨 Color aplicado a toda la casa');
    });
}
