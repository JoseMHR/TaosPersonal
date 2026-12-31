'use strict';
// Viviendas propias: validar JSON y levantar muros

// ============================================================================
// 11. PLANOS: CONSTRUCCIÓN GENÉRICA DE CUALQUIER VIVIENDA
// ============================================================================
const PLAN_TEMPLATE = {
    format: 'planner3d-plan',
    version: 1,
    name: 'Piso de ejemplo',
    northDeg: 0,
    rooms: [
        { id: 'salon', name: 'Salón', type: 'interior', x: 0, z: 0, w: 4.2, d: 5.0 },
        { id: 'dorm', name: 'Dormitorio', type: 'interior', x: 4.3, z: 0, w: 3.0, d: 3.2 },
        { id: 'bano', name: 'Baño', type: 'bath', x: 4.3, z: 3.3, w: 3.0, d: 1.7 },
        { id: 'terraza', name: 'Terraza', type: 'terrace', x: 0, z: 5.1, w: 4.2, d: 1.5 }
    ],
    walls: [],
    openings: [
        { type: 'door', x: 1.0, z: 0, width: 0.9, opensTo: 'salon' },
        { type: 'window', x: 3.0, z: 0, width: 1.4 },
        { type: 'window', x: 5.8, z: 0, width: 1.2 },
        { type: 'door', x: 4.25, z: 2.4, width: 0.8, opensTo: 'dorm' },
        { type: 'door', x: 4.25, z: 4.1, width: 0.72, opensTo: 'bano' },
        { type: 'window', x: 2.1, z: 5.05, width: 2.4, sill: 0.02 }
    ]
};

function normalizePlanData(raw) {
    const num = (v, label) => {
        const n = Number(v);
        if (!Number.isFinite(n) || Math.abs(n) > 200) throw new Error(`Valor numérico inválido en ${label}`);
        return n;
    };
    const ids = new Set();
    const rooms = (Array.isArray(raw?.rooms) ? raw.rooms : []).map((r, i) => {
        let id = String(r.id || `estancia${i + 1}`).replace(/[^\w-]/g, '_');
        while (ids.has(id) || id in {}) id += '_';
        ids.add(id);
        const room = {
            id, name: String(r.name || `Estancia ${i + 1}`).slice(0, 40),
            type: ['bath', 'terrace'].includes(r.type) ? r.type : 'interior',
            x: num(r.x, 'rooms.x'), z: num(r.z, 'rooms.z'), w: num(r.w, 'rooms.w'), d: num(r.d, 'rooms.d')
        };
        if (room.w <= 0.2 || room.d <= 0.2) throw new Error(`La estancia "${room.name}" es demasiado pequeña`);
        return room;
    });
    const walls = (Array.isArray(raw?.walls) ? raw.walls : []).map((w) => ({
        x1: num(w.x1, 'walls'), z1: num(w.z1, 'walls'), x2: num(w.x2, 'walls'), z2: num(w.z2, 'walls'),
        t: Math.min(0.6, Math.max(0.04, Number(w.t) || 0.10))
    })).filter((w) => Math.hypot(w.x2 - w.x1, w.z2 - w.z1) > 0.05);
    if (!rooms.length) throw new Error('El plano necesita al menos una estancia en "rooms"');
    const openings = (Array.isArray(raw.openings) ? raw.openings : []).map((o) => {
        const type = o.type === 'window' ? 'window' : 'door';
        return {
            type, x: num(o.x, 'openings.x'), z: num(o.z, 'openings.z'),
            width: Math.min(6, Math.max(0.4, Number(o.width) || (type === 'door' ? 0.8 : 1.2))),
            sill: type === 'window' ? Math.max(0.02, Number(o.sill ?? 0.9)) : null,
            head: Math.min(2.45, Number(o.head) || (type === 'door' ? 2.08 : 2.15)),
            opensTo: o.opensTo ? String(o.opensTo) : '',
            hinge: o.hinge === 'end' ? 'end' : 'start'
        };
    });
    return { format: 'planner3d-plan', version: 1, name: String(raw.name || 'Nueva vivienda').slice(0, 50), northDeg: Number(raw.northDeg) || 0, rooms, walls, openings };
}

function roomAtPoint(rooms, x, z) {
    return rooms.find((r) => x >= r.x && x <= r.x + r.w && z >= r.z && z <= r.z + r.d);
}

// Genera los muros a partir de los bordes de las estancias, fusionando los compartidos
function autoWallsFromRooms(rooms) {
    const t = 0.10;
    const edges = [];
    rooms.filter((r) => r.type !== 'terrace').forEach((r) => {
        edges.push(
            { axis: 'h', c: r.z - t / 2, a: r.x - t, b: r.x + r.w + t },
            { axis: 'h', c: r.z + r.d + t / 2, a: r.x - t, b: r.x + r.w + t },
            { axis: 'v', c: r.x - t / 2, a: r.z - t, b: r.z + r.d + t },
            { axis: 'v', c: r.x + r.w + t / 2, a: r.z - t, b: r.z + r.d + t }
        );
    });
    const walls = [];
    ['h', 'v'].forEach((axis) => {
        const list = edges.filter((e) => e.axis === axis).sort((p, q) => p.c - q.c);
        const clusters = [];
        list.forEach((e) => {
            const last = clusters[clusters.length - 1];
            if (last && e.c - last[0].c <= 0.22) last.push(e);
            else clusters.push([e]);
        });
        clusters.forEach((cluster) => {
            const c = cluster.reduce((s, e) => s + e.c, 0) / cluster.length;
            const spread = cluster[cluster.length - 1].c - cluster[0].c;
            const merged = [];
            cluster.sort((p, q) => p.a - q.a).forEach((e) => {
                const last = merged[merged.length - 1];
                if (last && e.a <= last.b + 0.02) last.b = Math.max(last.b, e.b);
                else merged.push({ a: e.a, b: e.b });
            });
            merged.forEach(({ a, b }) => {
                const th = t + Math.min(0.12, spread);
                walls.push(axis === 'h' ? { x1: a, z1: c, x2: b, z2: c, t: th } : { x1: c, z1: a, x2: c, z2: b, t: th });
            });
        });
    });
    return walls;
}

// Asigna cada puerta/ventana a su muro más cercano
function assignOpenings(walls, openings) {
    const result = walls.map((w) => ({ ...w, openings: [] }));
    openings.forEach((o) => {
        let best = null;
        result.forEach((w) => {
            const len = Math.hypot(w.x2 - w.x1, w.z2 - w.z1);
            if (len < 0.2) return;
            const ux = (w.x2 - w.x1) / len, uz = (w.z2 - w.z1) / len;
            const s = Math.max(0, Math.min(len, (o.x - w.x1) * ux + (o.z - w.z1) * uz));
            const dist = Math.hypot(o.x - w.x1 - ux * s, o.z - w.z1 - uz * s);
            if (dist < 0.6 && (!best || dist < best.dist)) best = { w, s, dist, len };
        });
        if (!best) return;
        const width = Math.min(o.width, best.len - 0.04);
        const s = Math.max(width / 2, Math.min(best.len - width / 2, best.s));
        best.w.openings.push({ ...o, from: s - width / 2, to: s + width / 2 });
    });
    return result;
}

function buildCustomPlan(data) {
    const inner = data.rooms.filter((r) => r.type !== 'terrace');
    data.rooms.forEach((r) => {
        const floor = r.type === 'bath' ? MATS.floorBath : r.type === 'terrace' ? MATS.floorTerrace : MATS.floorInterior;
        const pad = r.type === 'terrace' ? 0 : 0.08;
        addFloorPatch(r.x - pad, r.z - pad, r.x + r.w + pad, r.z + r.d + pad, floor, r.type === 'terrace' ? -0.015 : r.type === 'bath' ? 0.002 : 0);
        if (r.type !== 'terrace') return;
        [[r.x + r.w / 2, r.z, r.w, 0.03], [r.x + r.w / 2, r.z + r.d, r.w, 0.03], [r.x, r.z + r.d / 2, 0.03, r.d], [r.x + r.w, r.z + r.d / 2, 0.03, r.d]].forEach(([x, z, w, d]) => {
            if (roomAtPoint(inner, x, z - 0.2) || roomAtPoint(inner, x, z + 0.2) || roomAtPoint(inner, x - 0.2, z) || roomAtPoint(inner, x + 0.2, z)) return;
            const glass = new THREE.Mesh(new THREE.BoxGeometry(w, 1.0, d), MATS.glassRailing);
            glass.position.set(x, 0.5, z);
            groups.architecture.add(glass);
            wallBoxes2D.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, isWall: true });
        });
    });

    const walls = data.walls.length ? data.walls : autoWallsFromRooms(data.rooms);
    assignOpenings(walls, data.openings).forEach((w) => {
        const len = Math.hypot(w.x2 - w.x1, w.z2 - w.z1);
        const ux = (w.x2 - w.x1) / len, uz = (w.z2 - w.z1) / len;
        const nx = uz, nz = -ux;
        const at = (s) => [w.x1 + ux * s, w.z1 + uz * s];
        const [mx, mz] = at(len / 2);
        const exterior = [1, -1].some((s) => !roomAtPoint(inner, mx + nx * s * (w.t / 2 + 0.08), mz + nz * s * (w.t / 2 + 0.08)));
        const segment = (a, b, opts) => {
            if (b - a > 0.02) addWallSegment(...at(a), ...at(b), w.t, { isExterior: exterior, ...opts });
        };
        let cursor = 0;
        w.openings.sort((p, q) => p.from - q.from).forEach((o) => {
            const from = Math.max(cursor, o.from);
            segment(cursor, from);
            segment(from, o.to, o.type === 'door' ? { isDoorOpening: true, head: o.head } : { sill: o.sill, head: o.head });
            if (o.type === 'door') addPlanDoor(data, w, o, at, nx, nz, ux, uz);
            cursor = Math.max(cursor, o.to);
        });
        segment(cursor, len);
    });

    data.rooms.forEach((r) => {
        addDimensionLine3D(r.x, r.z + 0.35, r.x + r.w, r.z + 0.35, `${r.w.toFixed(2).replace('.', ',')} m`);
        addDimensionLine3D(r.x + 0.35, r.z, r.x + 0.35, r.z + r.d, `${r.d.toFixed(2).replace('.', ',')} m`);
    });
    buildVRZoneMesh();
}

function addPlanDoor(data, wall, o, at, nx, nz, ux, uz) {
    const mid = at((o.from + o.to) / 2);
    const probe = (s) => roomAtPoint(data.rooms.filter((r) => r.type !== 'terrace'), mid[0] + nx * s * (wall.t / 2 + 0.2), mid[1] + nz * s * (wall.t / 2 + 0.2));
    const plus = probe(1), minus = probe(-1);
    let side = plus ? 1 : -1;
    if (o.opensTo && (plus?.id === o.opensTo || minus?.id === o.opensTo)) side = plus?.id === o.opensTo ? 1 : -1;
    else if (plus && minus) side = plus.w * plus.d <= minus.w * minus.d ? 1 : -1;

    const [hx, hz] = at(o.hinge === 'end' ? o.to : o.from);
    const sign = o.hinge === 'end' ? -1 : 1;
    const angle = Math.atan2(-uz * sign, ux * sign);
    const swing = -(Math.sin(angle) * nx * side + Math.cos(angle) * nz * side) >= 0 ? 1 : -1;
    addInteriorDoor(hx + nx * side * (wall.t / 2 - 0.02), hz + nz * side * (wall.t / 2 - 0.02), o.to - o.from - 0.02, angle, swing);
}
