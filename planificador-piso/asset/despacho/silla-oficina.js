// Silla Oficina Ergonómica
registerAsset({
    type: 'office_chair',
    label: 'Silla Oficina Ergonómica',
    size: [64, 64, 118], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 140,
    upholstered: true,
    tucksUnder: true,
    match: [
        [/silla (de )?(escritorio|oficina|gaming|gamer|ergonomica|despacho|estudio)|silla\b[^.\n]{0,40}(ergonomic|giratoria|con ruedas)/, 130]
    ],
    catalog: [
        { tplId: 'chair_ergo', name: 'Silla Oficina Ergonómica', category: 'Despacho', order: 60, size: [64, 64, 112], color: '#334155', price: 199 }
    ],
    build({ w, d, h, mainMat, accentMat, chromeMat, box, cyl }) {
        const seatY = 0.48;
        const dark = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55, metalness: 0.25 });
        const radius = Math.min(w, d) * 0.46;

        // Estrella de 5 radios con ruedas dobles
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const spoke = box(0.05, 0.028, radius, Math.sin(ang) * radius / 2, 0.085, Math.cos(ang) * radius / 2, chromeMat, 0.01);
            spoke.rotation.y = ang;
            [-0.018, 0.018].forEach((off) => {
                const wheel = cyl(0.033, 0.033, 0.022,
                    Math.sin(ang) * radius + Math.cos(ang) * off, 0.033,
                    Math.cos(ang) * radius - Math.sin(ang) * off, dark);
                wheel.rotation.set(0, ang, Math.PI / 2);
            });
        }
        cyl(0.045, 0.055, 0.06, 0, 0.11, 0, dark);
        cyl(0.026, 0.026, seatY - 0.14, 0, 0.11 + (seatY - 0.14) / 2, 0, chromeMat);
        box(0.20, 0.05, 0.22, 0, seatY - 0.06, 0, dark, 0.012);

        // Asiento acolchado
        box(w * 0.78, 0.08, d * 0.76, 0, seatY, 0.02, mainMat, 0.032);

        // Respaldo de malla con marco, apoyo lumbar y reposacabezas
        const backBottom = seatY + 0.10;
        const backH = Math.max(0.30, h - backBottom - 0.16);
        box(0.06, backH * 0.75, 0.04, 0, seatY + backH * 0.34, -d * 0.37, dark, 0.012);
        const back = box(w * 0.66, backH, 0.05, 0, backBottom + backH / 2, -d * 0.34, mainMat, 0.024);
        back.rotation.x = -0.09;
        box(w * 0.46, 0.08, 0.035, 0, backBottom + backH * 0.28, -d * 0.29, accentMat, 0.016);
        box(0.035, 0.12, 0.03, 0, backBottom + backH + 0.02, -d * 0.40, dark);
        box(w * 0.38, 0.11, 0.07, 0, h - 0.06, -d * 0.39, mainMat, 0.03);

        // Reposabrazos
        [-1, 1].forEach((s) => {
            box(0.035, 0.20, 0.04, s * w * 0.42, seatY + 0.08, -0.02, dark, 0.01);
            box(0.075, 0.035, d * 0.42, s * w * 0.42, seatY + 0.195, 0.01, dark, 0.016);
        });
    }
});
