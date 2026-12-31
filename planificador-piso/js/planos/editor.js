'use strict';
// Editor / calco de plano 2D

// ============================================================================
// 14. EDITOR / CALCO DE PLANO 2D
// ============================================================================
const ED = { img: null, mpp: 0.01, opacity: 0.5, zoom: 70, panX: 60, panY: 60, tool: 'room', rooms: [], walls: [], openings: [], start: null, cursor: null, panning: null, editing: false };

function openEditor(data = null) {
    ED.editing = Boolean(data);
    ED.img = null;
    ED.start = null;
    ED.rooms = data ? data.rooms.map((r) => ({ ...r })) : [];
    ED.walls = data ? data.walls.map((w) => ({ ...w })) : [];
    ED.openings = data ? data.openings.map((o) => ({ ...o })) : [];
    ED.northDeg = data?.northDeg || 0;
    document.getElementById('ed-name').value = data?.name || 'Nueva vivienda';
    document.getElementById('editor-modal').classList.remove('hidden');
    ED.zoom = 70;
    ED.panX = 60 - Math.min(0, ...ED.rooms.map((r) => r.x)) * ED.zoom;
    ED.panY = 60 - Math.min(0, ...ED.rooms.map((r) => r.z)) * ED.zoom;
    setEditorTool('room');
}

function setEditorTool(tool) {
    ED.tool = tool;
    ED.start = null;
    document.querySelectorAll('.ed-tool').forEach((b) => {
        b.classList.toggle('ring-2', b.dataset.tool === tool);
        b.classList.toggle('ring-emerald-400', b.dataset.tool === tool);
    });
    if (tool === 'door') document.getElementById('ed-open-w').value = 0.8;
    if (tool === 'window') document.getElementById('ed-open-w').value = 1.2;
    document.getElementById('ed-status').textContent = {
        pan: 'Arrastra para mover la vista; rueda para zoom.',
        calib: 'Escribe los metros reales y arrastra una línea sobre una cota conocida del plano.',
        room: 'Escribe el nombre y arrastra el rectángulo interior de la estancia.',
        wall: 'Arrastra para dibujar un muro suelto. Si no dibujas ninguno, se generan solos desde las estancias.',
        door: 'Haz clic sobre una pared donde va la puerta.',
        window: 'Haz clic sobre una pared donde va la ventana.',
        erase: 'Haz clic sobre una puerta, ventana, muro o estancia para borrarlo.'
    }[tool];
    drawEditor();
}

function drawEditor() {
    const canvas = document.getElementById('ed-canvas');
    if (!canvas.clientWidth) return;
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    const c = canvas.getContext('2d');
    c.fillStyle = '#0b1220';
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.setTransform(ED.zoom, 0, 0, ED.zoom, ED.panX, ED.panY);
    const px = 1 / ED.zoom;
    if (ED.img) {
        c.globalAlpha = ED.opacity;
        c.drawImage(ED.img, 0, 0, ED.img.width * ED.mpp, ED.img.height * ED.mpp);
        c.globalAlpha = 1;
    }
    c.lineWidth = px;
    c.strokeStyle = 'rgba(148,163,184,0.18)';
    const x0 = Math.floor(-ED.panX / ED.zoom), x1 = x0 + canvas.width / ED.zoom + 2;
    const z0 = Math.floor(-ED.panY / ED.zoom), z1 = z0 + canvas.height / ED.zoom + 2;
    c.beginPath();
    for (let x = x0; x <= x1; x++) { c.moveTo(x, z0); c.lineTo(x, z1); }
    for (let z = z0; z <= z1; z++) { c.moveTo(x0, z); c.lineTo(x1, z); }
    c.stroke();

    const fills = { interior: 'rgba(52,211,153,0.18)', bath: 'rgba(56,189,248,0.22)', terrace: 'rgba(251,191,36,0.18)' };
    c.font = `${12 * px}px Inter, sans-serif`;
    c.textAlign = 'center';
    ED.rooms.forEach((r) => {
        c.fillStyle = fills[r.type];
        c.fillRect(r.x, r.z, r.w, r.d);
        c.lineWidth = 2 * px;
        c.strokeStyle = '#94a3b8';
        c.strokeRect(r.x, r.z, r.w, r.d);
        c.fillStyle = '#f8fafc';
        c.fillText(r.name, r.x + r.w / 2, r.z + r.d / 2);
        c.fillText(`${r.w.toFixed(2)} × ${r.d.toFixed(2)} m`, r.x + r.w / 2, r.z + r.d / 2 + 15 * px);
    });
    c.strokeStyle = '#e2e8f0';
    ED.walls.forEach((w) => {
        c.lineWidth = w.t;
        c.beginPath();
        c.moveTo(w.x1, w.z1);
        c.lineTo(w.x2, w.z2);
        c.stroke();
    });
    const walls = ED.walls.length ? ED.walls : autoWallsFromRooms(ED.rooms);
    assignOpenings(walls, ED.openings).forEach((w) => {
        const len = Math.hypot(w.x2 - w.x1, w.z2 - w.z1);
        const ux = (w.x2 - w.x1) / len, uz = (w.z2 - w.z1) / len;
        w.openings.forEach((o) => {
            c.lineWidth = 7 * px;
            c.strokeStyle = o.type === 'door' ? '#f97316' : '#38bdf8';
            c.beginPath();
            c.moveTo(w.x1 + ux * o.from, w.z1 + uz * o.from);
            c.lineTo(w.x1 + ux * o.to, w.z1 + uz * o.to);
            c.stroke();
        });
    });
    if (ED.start && ED.cursor) {
        c.lineWidth = 2 * px;
        c.strokeStyle = ED.tool === 'calib' ? '#fbbf24' : '#34d399';
        if (ED.tool === 'room') c.strokeRect(ED.start.x, ED.start.z, ED.cursor.x - ED.start.x, ED.cursor.z - ED.start.z);
        else {
            c.beginPath();
            c.moveTo(ED.start.x, ED.start.z);
            c.lineTo(ED.cursor.x, ED.cursor.z);
            c.stroke();
        }
        c.fillStyle = '#fde68a';
        const dx = Math.abs(ED.cursor.x - ED.start.x), dz = Math.abs(ED.cursor.z - ED.start.z);
        c.fillText(ED.tool === 'room' ? `${dx.toFixed(2)} × ${dz.toFixed(2)} m` : `${Math.hypot(dx, dz).toFixed(2)} m`, ED.cursor.x, ED.cursor.z - 8 * px);
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
}

function editorPoint(e, snap = true) {
    const rect = e.target.getBoundingClientRect();
    let x = (e.clientX - rect.left - ED.panX) / ED.zoom;
    let z = (e.clientY - rect.top - ED.panY) / ED.zoom;
    if (snap) { x = Math.round(x * 20) / 20; z = Math.round(z * 20) / 20; }
    return { x, z };
}

function eraseAt(p) {
    const near = (a, b) => Math.hypot(a - p.x, b - p.z);
    const opening = ED.openings.findIndex((o) => near(o.x, o.z) < Math.max(0.3, o.width / 2));
    if (opening >= 0) return ED.openings.splice(opening, 1);
    const wall = ED.walls.findIndex((w) => {
        const len2 = (w.x2 - w.x1) ** 2 + (w.z2 - w.z1) ** 2;
        const s = Math.max(0, Math.min(1, ((p.x - w.x1) * (w.x2 - w.x1) + (p.z - w.z1) * (w.z2 - w.z1)) / len2));
        return near(w.x1 + (w.x2 - w.x1) * s, w.z1 + (w.z2 - w.z1) * s) < 0.15;
    });
    if (wall >= 0) return ED.walls.splice(wall, 1);
    const room = ED.rooms.findIndex((r) => r === roomAtPoint(ED.rooms, p.x, p.z));
    if (room >= 0) ED.rooms.splice(room, 1);
}

function editorData() {
    const all = [...ED.rooms, ...ED.walls.flatMap((w) => [{ x: w.x1, z: w.z1 }, { x: w.x2, z: w.z2 }])];
    // Al editar se mantienen las coordenadas para que los muebles sigan en su sitio
    const ox = ED.editing || !all.length ? 0 : Math.min(...all.map((p) => p.x));
    const oz = ED.editing || !all.length ? 0 : Math.min(...all.map((p) => p.z));
    const move = (v, o) => Number((v - o).toFixed(3));
    return {
        format: 'planner3d-plan', version: 1, name: document.getElementById('ed-name').value.trim() || 'Nueva vivienda', northDeg: ED.northDeg,
        rooms: ED.rooms.map((r) => ({ ...r, x: move(r.x, ox), z: move(r.z, oz) })),
        walls: ED.walls.map((w) => ({ ...w, x1: move(w.x1, ox), z1: move(w.z1, oz), x2: move(w.x2, ox), z2: move(w.z2, oz) })),
        openings: ED.openings.map((o) => ({ ...o, x: move(o.x, ox), z: move(o.z, oz) }))
    };
}

function setupEditor() {
    const canvas = document.getElementById('ed-canvas');
    const close = () => document.getElementById('editor-modal').classList.add('hidden');
    document.querySelectorAll('.ed-tool').forEach((b) => b.addEventListener('click', () => setEditorTool(b.dataset.tool)));
    window.addEventListener('resize', drawEditor);

    const imageInput = document.getElementById('ed-image');
    document.getElementById('ed-btn-image').addEventListener('click', () => imageInput.click());
    imageInput.addEventListener('change', () => {
        const file = imageInput.files[0];
        if (!file) return;
        const img = new Image();
        img.onload = () => {
            ED.img = img;
            ED.mpp = 12 / img.width;
            URL.revokeObjectURL(img.src);
            setEditorTool('calib');
        };
        img.onerror = () => showToast('⚠️ No se pudo abrir la imagen (si es un PDF, haz una captura)');
        img.src = URL.createObjectURL(file);
        imageInput.value = '';
    });
    document.getElementById('ed-opacity').addEventListener('input', (e) => { ED.opacity = Number(e.target.value); drawEditor(); });

    canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        if (ED.tool === 'pan' || e.button === 1 || e.button === 2) {
            ED.panning = { x: e.clientX - ED.panX, y: e.clientY - ED.panY };
            return;
        }
        const p = editorPoint(e, ED.tool !== 'calib');
        if (ED.tool === 'door' || ED.tool === 'window') {
            const width = Number(document.getElementById('ed-open-w').value) || 0.8;
            ED.openings.push(ED.tool === 'door' ? { type: 'door', ...p, width } : { type: 'window', ...p, width, sill: 0.9, head: 2.15 });
        } else if (ED.tool === 'erase') {
            eraseAt(editorPoint(e, false));
        } else {
            ED.start = p;
            ED.cursor = p;
        }
        drawEditor();
    });
    canvas.addEventListener('pointermove', (e) => {
        if (ED.panning) {
            ED.panX = e.clientX - ED.panning.x;
            ED.panY = e.clientY - ED.panning.y;
        } else if (ED.start) {
            ED.cursor = editorPoint(e, ED.tool !== 'calib');
            if (ED.tool === 'wall') {
                if (Math.abs(ED.cursor.x - ED.start.x) > Math.abs(ED.cursor.z - ED.start.z)) ED.cursor.z = ED.start.z;
                else ED.cursor.x = ED.start.x;
            }
        } else return;
        drawEditor();
    });
    canvas.addEventListener('pointerup', () => {
        ED.panning = null;
        const a = ED.start, b = ED.cursor;
        ED.start = null;
        if (a && b) {
            const len = Math.hypot(b.x - a.x, b.z - a.z);
            if (ED.tool === 'calib' && len > 0.01) {
                const meters = Number(document.getElementById('ed-calib-m').value);
                if (meters > 0) {
                    const k = meters / len;
                    ED.mpp *= k;
                    ED.rooms.forEach((r) => ['x', 'z', 'w', 'd'].forEach((key) => { r[key] *= k; }));
                    ED.walls.forEach((w) => ['x1', 'z1', 'x2', 'z2'].forEach((key) => { w[key] *= k; }));
                    ED.openings.forEach((o) => { o.x *= k; o.z *= k; });
                    ED.panX += a.x * ED.zoom * (1 - k);
                    ED.panY += a.z * ED.zoom * (1 - k);
                    setEditorTool('room');
                    showToast(`📐 Escala calibrada: la línea mide ${meters} m`);
                }
            } else if (ED.tool === 'room' && Math.abs(b.x - a.x) >= 0.5 && Math.abs(b.z - a.z) >= 0.5) {
                const nameInput = document.getElementById('ed-room-name');
                ED.rooms.push({
                    id: `estancia${Date.now().toString(36)}`, name: nameInput.value.trim() || `Estancia ${ED.rooms.length + 1}`,
                    type: document.getElementById('ed-room-type').value,
                    x: Math.min(a.x, b.x), z: Math.min(a.z, b.z), w: Math.abs(b.x - a.x), d: Math.abs(b.z - a.z)
                });
                nameInput.value = '';
            } else if (ED.tool === 'wall' && len >= 0.2) {
                ED.walls.push({ x1: a.x, z1: a.z, x2: b.x, z2: b.z, t: 0.10 });
            }
        }
        drawEditor();
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        const zoom = Math.max(8, Math.min(400, ED.zoom * Math.exp(-e.deltaY * 0.0015)));
        ED.panX = mx - ((mx - ED.panX) * zoom) / ED.zoom;
        ED.panY = my - ((my - ED.panY) * zoom) / ED.zoom;
        ED.zoom = zoom;
        drawEditor();
    }, { passive: false });

    document.getElementById('ed-cancel').addEventListener('click', close);
    document.getElementById('ed-download').addEventListener('click', () => downloadFile('plano-calcado.json', JSON.stringify(editorData(), null, 2)));
    document.getElementById('ed-generate').addEventListener('click', () => {
        if (!ED.rooms.length) { showToast('Dibuja al menos una habitación'); return; }
        try {
            const data = editorData();
            if (ED.editing) {
                commitHistory();
                loadLayoutData({ ...serializeCurrentState(), plan: { type: 'custom', data } });
                showToast('🛠️ Plano actualizado');
            } else startNewProject(data);
            close();
        } catch (err) {
            showToast(`⚠️ ${err.message}`);
        }
    });
}
