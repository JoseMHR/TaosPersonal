'use strict';
// Formas y piezas compartidas por los muebles de asset/

function makeFurnitureMaterial(colorOrPreset, roughness = 0.65, kind = '') {
    if (colorOrPreset === 'glass' || kind === 'glass') {
        return new THREE.MeshPhysicalMaterial({
            color: 0xdff3f8, transparent: true, opacity: 0.48, roughness: 0.06, clearcoat: 0.9
        });
    }
    const params = { color: new THREE.Color(colorOrPreset || '#cfc8bc'), roughness };
    if (kind && PART_MATERIALS[kind]) Object.assign(params, PART_MATERIALS[kind]);
    if (kind === 'wood') {
        params.map = MATS.oakWood.map;
        params.color.lerp(new THREE.Color(0xffffff), 0.3);
    }
    return new THREE.MeshStandardMaterial(params);
}

function roundedGeometry(w, h, d, r = 0) {
    const rr = Math.min(r, w / 2.05, h / 2.05, d / 2.05);
    return rr > 0.002 ? new RoundedBoxGeometry(w, h, d, 3, rr) : new THREE.BoxGeometry(w, h, d);
}

const PART_MATERIALS = {
    wood:   { roughness: 0.6 },
    metal:  { roughness: 0.3, metalness: 0.8 },
    fabric: { roughness: 0.95 },
    leather:{ roughness: 0.45 },
    glass:  { roughness: 0.06, transparent: true, opacity: 0.42 },
    gloss:  { roughness: 0.15, metalness: 0.05 },
    mirror: { roughness: 0.04, metalness: 0.95 },
    light:  { roughness: 0.5, emissive: 0xffe9b0, emissiveIntensity: 0.6 },
    matte:  { roughness: 0.75 }
};

function buildPartsGroup(parts, mainColor) {
    const group = new THREE.Group();
    parts.forEach((p) => {
        const [pw, ph, pd] = p.size.map((v) => v / 100);
        const params = { ...(PART_MATERIALS[p.material] || PART_MATERIALS.matte) };
        params.color = new THREE.Color(p.main ? mainColor : p.color || mainColor);
        if (p.material === 'wood') params.map = MATS.oakWood.map;
        if (p.material === 'wood' && !p.main) params.color.lerp(new THREE.Color(0xffffff), 0.35);
        let geo;
        if (p.shape === 'cylinder' || p.shape === 'cone') {
            geo = new THREE.CylinderGeometry(p.shape === 'cone' ? pw * 0.3 : pw / 2, pw / 2, ph, 28);
            geo.scale(1, 1, pd / pw);
        } else if (p.shape === 'sphere') {
            geo = new THREE.SphereGeometry(0.5, 24, 16);
            geo.scale(pw, ph, pd);
        } else if (p.shape === 'torus') {
            geo = new THREE.TorusGeometry(Math.max(0.01, pw / 2 - pd / 2), pd / 2, 12, 36);
        } else {
            geo = roundedGeometry(pw, ph, pd, (p.radius || 0) / 100);
        }
        const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(params));
        mesh.position.set(p.pos[0] / 100, p.pos[1] / 100, p.pos[2] / 100);
        mesh.rotation.set(...(p.rot || [0, 0, 0]).map((v) => THREE.MathUtils.degToRad(v)));
        mesh.castShadow = p.material !== 'glass';
        mesh.receiveShadow = true;
        group.add(mesh);
    });
    return group;
}

// Frente con cajones y/o puertas sobre un cuerpo (cajones arriba, puertas abajo)
function addFronts({ w, d, box, mainMat, legMat, chromeMat, features }, y0, y1, drawers, doors) {
    const frontMat = mainMat.clone();
    frontMat.color.offsetHSL(0, 0, 0.035);
    const usable = y1 - y0;
    const doorH = doors ? (drawers ? usable * 0.62 : usable) : 0;
    const drawerH = usable - doorH;
    const z = d / 2 + 0.006;
    if (drawers) {
        // Hasta 3 cajones van en una fila si hay puertas; el resto se reparte en filas
        const cols = doors ? Math.min(drawers, 3) : w > 1.0 && drawers > 3 ? 2 : 1;
        const rows = Math.ceil(drawers / cols);
        for (let i = 0; i < drawers; i++) {
            const cw = w / cols;
            const rh = drawerH / rows;
            const x = -w / 2 + cw * (i % cols) + cw / 2;
            const y = y1 - rh * Math.floor(i / cols) - rh / 2;
            box(cw - 0.015, rh - 0.015, 0.016, x, y, z, frontMat, 0.004);
            box(Math.min(0.14, cw * 0.3), 0.014, 0.018, x, y, z + 0.018, chromeMat);
        }
    }
    for (let i = 0; i < doors; i++) {
        const cw = w / doors;
        const x = -w / 2 + cw * i + cw / 2;
        const slide = features.sliding ? (i % 2) * 0.018 : 0;
        box(cw - (features.sliding ? 0 : 0.012), doorH - 0.015, 0.016, x, y0 + doorH / 2, z + slide, features.mirrorDoor && i === Math.floor(doors / 2) ? MATS.mirror : frontMat, 0.004);
        const hx = features.sliding ? x - cw * 0.42 : x + (i % 2 ? -1 : 1) * cw * 0.38;
        box(0.014, Math.min(0.28, doorH * 0.3), 0.018, hx, y0 + doorH / 2, z + slide + 0.018, legMat);
    }
}

function cabinetBuilder(defaultDrawers, defaultDoors, legHeight) {
    return (ctx) => {
        const { w, d, h, features, box, addLegs } = ctx;
        const legH = features.legs === 'none' ? 0.02 : features.legs ? Math.max(legHeight, 0.12) : legHeight;
        const explicit = features.drawers || features.doors;
        const drawers = explicit ? features.drawers || 0 : defaultDrawers;
        const doors = explicit ? features.doors || 0 : defaultDoors;
        addLegs(legH, 0.05, 0.018);
        box(w, h - legH, d, 0, legH + (h - legH) / 2, 0, ctx.mainMat, 0.006);
        box(w + 0.012, 0.022, d + 0.012, 0, h - 0.011, 0, ctx.mainMat, 0.004);
        addFronts(ctx, legH + 0.015, h - 0.03, drawers, doors);
    };
}

function sofaBuilder({ w, d, h, features, box, addLegs, mainMat, accentMat }, single = false) {
    const legH = features.legs === 'none' ? 0.03 : 0.10;
    addLegs(legH, 0.07, 0.022);
    const armW = Math.min(0.18, w * (single ? 0.17 : 0.09));
    const seatW = w - armW * 2;
    const seats = single ? 1 : features.seats || Math.max(2, Math.min(4, Math.round(seatW / 0.68)));
    const baseH = 0.22;
    const backD = Math.min(0.22, d * 0.25);
    box(w, baseH, d, 0, legH + baseH / 2, 0, mainMat, 0.04);
    box(w, h - legH - baseH, backD, 0, legH + baseH + (h - legH - baseH) / 2, -d / 2 + backD / 2, mainMat, 0.07);
    [-1, 1].forEach((s) => box(armW, 0.30, d - 0.02, s * (w / 2 - armW / 2), legH + baseH + 0.11, 0.005, mainMat, 0.06));
    const cw = seatW / seats;
    for (let i = 0; i < seats; i++) {
        const x = -seatW / 2 + cw * i + cw / 2;
        box(cw - 0.012, 0.14, d - backD - 0.02, x, legH + baseH + 0.07, backD / 2, accentMat, 0.055);
        const cushion = box(cw - 0.03, Math.max(0.18, h - legH - baseH - 0.16), 0.15, x, legH + baseH + 0.14 + Math.max(0.18, h - legH - baseH - 0.16) / 2, -d / 2 + backD + 0.04, accentMat, 0.065);
        cushion.rotation.x = -0.12;
    }
}

function deskBuilder({ w, d, h, features, box, mainMat, legMat }) {
    box(w, 0.036, d, 0, h - 0.018, 0, mainMat, 0.006);
    const drawers = features.drawers || 0;
    const unitW = drawers ? Math.min(0.42, w * 0.32) : 0;
    [[-w / 2 + 0.05, d / 2 - 0.05], [-w / 2 + 0.05, -d / 2 + 0.05], [w / 2 - 0.05, d / 2 - 0.05], [w / 2 - 0.05, -d / 2 + 0.05]].forEach(([x, z]) => {
        if (!(drawers && x > 0)) box(0.04, h - 0.036, 0.04, x, (h - 0.036) / 2, z, legMat);
    });
    if (!drawers) return;
    const ux = w / 2 - unitW / 2 - 0.02;
    box(unitW, h - 0.036, d - 0.04, ux, (h - 0.036) / 2, 0, mainMat);
    for (let i = 0; i < drawers; i++) {
        const rh = (h - 0.10) / drawers;
        const y = 0.05 + rh * i + rh / 2;
        box(unitW - 0.03, rh - 0.014, 0.012, ux, y, d / 2 - 0.014, mainMat);
        box(0.10, 0.012, 0.016, ux, y, d / 2 + 0.002, legMat);
    }
}

function lampBuilder({ w, h, cyl, mainMat, legMat }) {
    cyl(w * 0.3, w * 0.32, 0.025, 0, 0.0125, 0, legMat);
    cyl(0.012, 0.012, h * 0.82, 0, h * 0.41, 0, legMat);
    const shade = mainMat.clone();
    shade.emissive = new THREE.Color(0xffe2a0);
    shade.emissiveIntensity = 0.45;
    cyl(w * 0.34, w * 0.5, h * 0.22, 0, h - h * 0.11, 0, shade);
}

// Sofá chaise longue: sideSign -1 = chaise en -X, +1 = chaise en +X
function chaiseBuilder(sideSign) {
    return ({ g, w, d, h, mainMat, accentMat, legMat, box }) => {
        const isLeft = sideSign < 0;
        const legH = 0.09;
        const mainD = Math.min(d * 0.58, 0.94);
        const chaiseW = w * 0.37;
        const sofaW = w - chaiseW;

        const baseMain = new THREE.Mesh(new THREE.BoxGeometry(sofaW, 0.26, mainD), mainMat);
        baseMain.position.set(-sideSign * (chaiseW / 2), legH + 0.13, -d / 2 + mainD / 2);
        baseMain.castShadow = true;

        const baseChaise = new THREE.Mesh(new THREE.BoxGeometry(chaiseW, 0.26, d), mainMat);
        baseChaise.position.set(sideSign * (w / 2 - chaiseW / 2), legH + 0.13, 0);
        baseChaise.castShadow = true;

        const back = new THREE.Mesh(new THREE.BoxGeometry(w, h - legH - 0.24, 0.20), mainMat);
        back.position.set(0, legH + 0.24 + (h - legH - 0.24) / 2, -d / 2 + 0.10);
        back.castShadow = true;

        const armL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, isLeft ? mainD * 0.85 : mainD), mainMat);
        armL.position.set(-w / 2 + 0.07, legH + 0.24, -d / 2 + (isLeft ? mainD * 0.85 : mainD) / 2);
        const armR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, !isLeft ? mainD * 0.85 : mainD), mainMat);
        armR.position.set(w / 2 - 0.07, legH + 0.24, -d / 2 + (!isLeft ? mainD * 0.85 : mainD) / 2);

        const cushChaise = new THREE.Mesh(new THREE.BoxGeometry(chaiseW - 0.15, 0.13, d - 0.24), accentMat);
        cushChaise.position.set(sideSign * (w / 2 - chaiseW / 2 - 0.03), legH + 0.31, 0.08);
        cushChaise.castShadow = true;

        const cushSofa = new THREE.Mesh(new THREE.BoxGeometry(sofaW - 0.16, 0.13, mainD - 0.24), accentMat);
        cushSofa.position.set(-sideSign * (chaiseW / 2 - 0.04), legH + 0.31, -d / 2 + mainD / 2 + 0.08);
        cushSofa.castShadow = true;

        // Patas solo bajo la huella en L
        const inner = sideSign * (w / 2 - chaiseW + 0.06);
        const outer = sideSign * (w / 2 - 0.10);
        [[-sideSign * (w / 2 - 0.10), -d / 2 + 0.10], [-sideSign * (w / 2 - 0.10), -d / 2 + mainD - 0.10], [outer, -d / 2 + 0.10], [outer, d / 2 - 0.10], [inner, d / 2 - 0.10]].forEach(([lx, lz]) => {
            box(0.04, legH, 0.04, lx, legH / 2, lz, legMat);
        });
        g.add(baseMain, baseChaise, back, armL, armR, cushChaise, cushSofa);
    };
}

function chaiseFootprint(w, d, sideSign) {
    const mainD = Math.min(d * 0.58, 0.94);
    const chaiseW = w * 0.37;
    return [[0, -d / 2 + mainD / 2, w, mainD], [sideSign * (w - chaiseW) / 2, 0, chaiseW, d]];
}

// Mueble liso con una entrecalle, salvo que la ficha indique cajones o puertas
function plainUnlessDetailed(detailedBuilder) {
    return (ctx) => {
        const { g, w, d, h, features, mainMat, legMat, addLegs } = ctx;
        if (features.drawers || features.doors) return detailedBuilder(ctx);
        const legH = 0.06;
        addLegs(legH, 0.05, 0.016);
        const body = new THREE.Mesh(new THREE.BoxGeometry(w, h - legH, d), mainMat);
        body.position.y = legH + (h - legH) / 2;
        body.castShadow = true;
        body.receiveShadow = true;
        // Entrecalles de puertas
        const seam = new THREE.Mesh(new THREE.BoxGeometry(0.008, h - legH - 0.06, 0.012), legMat);
        seam.position.set(0, legH + (h - legH) / 2, d / 2 + 0.004);
        g.add(body, seam);
    };
}

function simpleSeat({ g, w, d, h, mainMat, addLegs }, isStool) {
    const seatY = isStool ? h * 0.90 : h * 0.52;
    addLegs(seatY, Math.min(0.05, w * 0.15), 0.014);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(w, 0.055, d), mainMat);
    seat.position.y = seatY;
    seat.castShadow = true;
    g.add(seat);
    if (!isStool && h - seatY > 0.1) {
        const back = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, h - seatY, 0.04), mainMat);
        back.position.set(0, seatY + (h - seatY) / 2, -d / 2 + 0.02);
        g.add(back);
    }
}

function plainBox({ g, w, d, h, mainMat }) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mainMat);
    box.position.y = h / 2;
    box.castShadow = true;
    g.add(box);
}

// Cuerpo del proyector: carcasa abajo, soporte hasta el techo y lente hacia delante (+Z)
function buildProjector({ w, d, h, box, cyl, mainMat, legMat }) {
    box(w, 0.11, d, 0, 0.055, 0, mainMat, 0.025);
    cyl(0.018, 0.018, h - 0.12, 0, 0.11 + (h - 0.12) / 2, -d * 0.15, legMat);
    box(0.12, 0.012, 0.12, 0, h - 0.006, -d * 0.15, legMat);
    cyl(0.036, 0.036, 0.03, w * 0.2, 0.055, d / 2 + 0.008, legMat).rotation.x = Math.PI / 2;
}

let starrySeaTexture = null;
function getStarrySeaTexture() {
    if (starrySeaTexture) return starrySeaTexture;
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 576;
    const ctx = c.getContext('2d');
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const horizon = 370;
    const fill = (y0, y1, stops) => {
        const gradient = ctx.createLinearGradient(0, y0, 0, y1);
        stops.forEach((color, i) => gradient.addColorStop(i / (stops.length - 1), color));
        ctx.fillStyle = gradient;
        ctx.fillRect(0, y0, c.width, y1 - y0);
    };
    const dot = (x, y, r, color) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    };
    fill(0, horizon, ['#050a1f', '#0d1b45', '#2a3f73']);
    for (let i = 0; i < 420; i++) dot(random() * c.width, random() * (horizon - 25), random() * (i % 40 ? 1.4 : 3), `rgba(255,255,${200 + Math.floor(random() * 55)},${0.45 + random() * 0.55})`);
    [[95, 'rgba(255,244,205,0.10)'], [62, 'rgba(255,244,205,0.18)'], [42, '#fdf3cf']].forEach(([r, color]) => dot(760, 110, r, color));
    fill(horizon, c.height, ['#1d3560', '#0a1736', '#030817']);
    ctx.lineCap = 'round';
    const stroke = (x, y, length, color) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - length / 2, y);
        ctx.quadraticCurveTo(x, y - 4, x + length / 2, y);
        ctx.stroke();
    };
    for (let i = 0; i < 260; i++) stroke(random() * c.width, horizon + 6 + random() * (c.height - horizon - 8), 14 + random() * 50, `rgba(130,170,225,${0.08 + random() * 0.18})`);
    for (let y = horizon + 5; y < c.height; y += 6) stroke(760 + (random() - 0.5) * (y - horizon) * 0.7, y, 20 + random() * (30 + (y - horizon) * 0.5), `rgba(255,236,180,${0.3 + random() * 0.45})`);
    starrySeaTexture = new THREE.CanvasTexture(c);
    starrySeaTexture.colorSpace = THREE.SRGBColorSpace;
    return starrySeaTexture;
}

// Distancia horizontal hasta la primera pared u obra que hay delante
function distanceToWall(x, z, dirX, dirZ, max = 4) {
    return wallBoxes2D.reduce((best, wall) => {
        if (!wall.isWall) return best;
        let near = 0, far = best;
        for (const [origin, dir, lo, hi] of [[x, dirX, wall.minX, wall.maxX], [z, dirZ, wall.minZ, wall.maxZ]]) {
            if (Math.abs(dir) < 1e-6) {
                if (origin < lo || origin > hi) return best;
                continue;
            }
            const t1 = (lo - origin) / dir, t2 = (hi - origin) / dir;
            near = Math.max(near, Math.min(t1, t2));
            far = Math.min(far, Math.max(t1, t2));
        }
        return near <= far && near > 0.05 ? Math.min(best, near) : best;
    }, max);
}

// Imagen y haz de luz; se recolocan solos si se mueve o gira el proyector
function addProjection(g, d) {
    const image = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: getStarrySeaTexture(), side: THREE.DoubleSide, toneMapped: false }));
    const beam = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0x9fc4ff, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    image.raycast = beam.raycast = () => { };
    g.add(image, beam);
    let previous = '';
    g.userData.update = () => {
        const { x, y, z } = g.position;
        const angle = g.rotation.y;
        const distance = distanceToWall(x, z, Math.sin(angle), Math.cos(angle));
        const key = `${distance.toFixed(3)}|${y.toFixed(2)}`;
        if (key === previous) return;
        previous = key;
        const width = Math.min(2.2, distance * 0.85), height = width * 9 / 16;
        const centerY = 1.45 - y, end = distance - 0.012;
        image.position.set(0, centerY, end);
        image.scale.set(width, height, 1);
        const lens = [0.06, 0.055, d / 2];
        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => [sx * width / 2, centerY + sy * height / 2, end]);
        const points = corners.flatMap((corner, i) => [lens, corner, corners[(i + 1) % 4]]).flat();
        beam.geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
        beam.geometry.computeBoundingSphere();
    };
    g.userData.update();
}

// Equipo de un puesto de trabajo sobre un tablero a la altura deskH
function addDeskGear({ g, w, d, legMat, whiteMat, screenMat, chromeMat }, deskH) {
    // Monitor Ultrawide 32" en brazo/soporte (mirando hacia +Z donde se sienta el usuario)
    const monStand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.18, 10), legMat);
    monStand.position.set(-w * 0.10, deskH + 0.09, -d * 0.26);
    const monScreen = new THREE.Mesh(new THREE.BoxGeometry(Math.min(0.72, w * 0.54), 0.34, 0.022), screenMat);
    monScreen.position.set(-w * 0.10, deskH + 0.27, -d * 0.22);
    monScreen.castShadow = true;
    g.add(monStand, monScreen);

    // Portátil abierto en soporte lateral (+X)
    const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.014, 0.22), chromeMat);
    lapBase.position.set(w * 0.28, deskH + 0.01, -d * 0.08);
    lapBase.rotation.y = -0.22;
    const lapScreen = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.21, 0.01), screenMat);
    lapScreen.position.set(w * 0.295, deskH + 0.11, -d * 0.18);
    lapScreen.rotation.y = -0.22;
    lapScreen.rotation.x = -0.22;
    g.add(lapBase, lapScreen);

    // Alfombrilla, teclado y ratón
    const matPad = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.004, 0.26), legMat);
    matPad.position.set(-w * 0.08, deskH + 0.003, d * 0.14);
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.012, 0.12), whiteMat);
    kb.position.set(-w * 0.13, deskH + 0.01, d * 0.15);
    const mouse = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 10), whiteMat);
    mouse.scale.set(0.8, 0.45, 1.3);
    mouse.position.set(w * 0.12, deskH + 0.01, d * 0.15);
    g.add(matPad, kb, mouse);
}

// Escritorio elevable eléctrico: pies en T, dos columnas telescópicas y mando frontal
function buildStandingDesk(ctx) {
    const { w, d, h, box, mainMat, legMat, chromeMat, screenMat } = ctx;
    const top = h - 0.025;
    [-1, 1].forEach((s) => {
        const x = s * (w / 2 - 0.14);
        box(0.08, 0.03, d - 0.08, x, 0.015, 0, legMat, 0.01);
        box(0.085, 0.45, 0.06, x, 0.255, -d * 0.08, legMat, 0.008);
        box(0.062, top - 0.48, 0.042, x, 0.48 + (top - 0.48) / 2, -d * 0.08, chromeMat, 0.006);
        box(0.06, 0.03, d - 0.16, x, top - 0.015, 0, legMat);
    });
    box(w - 0.34, 0.05, 0.035, 0, top - 0.055, -d * 0.08, legMat);
    box(w, 0.025, d, 0, h - 0.0125, 0, mainMat, 0.006);
    box(0.12, 0.022, 0.045, w * 0.34, top - 0.011, d / 2 - 0.03, screenMat, 0.006);
    addDeskGear(ctx, h);
}

// Diván de la cama nido: respaldo y laterales, colchón y cajón inferior. offsetZ lo pega a la pared cuando está abierto
function buildTrundleBed({ w, d, h, box, mainMat, accentMat, legMat, whiteMat, offsetZ = 0 }) {
    const back = -d / 2 + offsetZ;
    box(w, h, 0.05, 0, h / 2, back + 0.025, mainMat, 0.012);
    [-1, 1].forEach((s) => box(0.06, h * 0.72, d, s * (w / 2 - 0.03), h * 0.36, offsetZ, mainMat, 0.012));
    box(w - 0.12, 0.14, d - 0.07, 0, 0.32, offsetZ + 0.015, mainMat, 0.008);
    box(w - 0.14, 0.14, d - 0.12, 0, 0.45, offsetZ + 0.02, accentMat, 0.05);
    box(w - 0.14, 0.21, d - 0.06, 0, 0.13, offsetZ + 0.01, mainMat, 0.008);
    [-1, 1].forEach((s) => box(0.14, 0.016, 0.02, s * w * 0.22, 0.14, offsetZ + d / 2 - 0.01, legMat));
    [-1, 0, 1].forEach((s) => box(w * 0.22, 0.3, 0.14, s * w * 0.27, 0.66, back + 0.15, accentMat, 0.06));
}

// Sofá cama abierto: el arrastre rellena la L y queda una cama de 227 × 160 cm con la cabecera en un lateral
function buildSofaBedOpen({ w, d, h, box, mainMat, accentMat, legMat, whiteMat }) {
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.05, 0.09, 0.05, sx * (w / 2 - 0.09), 0.045, sz * (d / 2 - 0.09), legMat)));
    box(w, 0.26, d, 0, 0.22, 0, mainMat, 0.03);
    box(w, h - 0.33, 0.2, 0, 0.33 + (h - 0.33) / 2, -d / 2 + 0.1, mainMat, 0.07);
    [-1, 1].forEach((s) => box(0.14, 0.24, 0.75, s * (w / 2 - 0.07), 0.45, -d / 2 + 0.375, mainMat, 0.05));
    box(w - 0.3, 0.12, d - 0.22, 0, 0.41, 0.1, accentMat, 0.05);
    [-0.25, 0.45].forEach((z) => box(0.38, 0.11, 0.6, -w / 2 + 0.38, 0.51, z, whiteMat, 0.05));
    box(w * 0.5, 0.035, d - 0.24, w * 0.17, 0.48, 0.1, mainMat, 0.015);
}
