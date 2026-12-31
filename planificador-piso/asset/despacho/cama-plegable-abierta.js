// Cama Individual Plegable (Abierta)
registerAsset({
    type: 'folding_bed_open',
    label: 'Cama Individual Plegable (Abierta)',
    size: [200, 108, 108], // ancho, fondo desplegada, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 76,
    hidden: true,
    foldsOnLoad: true,
    upholstered: true,
    flipTo: 'folding_bed',
    sideLabel: 'Abierta (108 cm)',
    flipActionLabel: '↕ Desplegar / Plegar cama',
    flipToast: '🛏️ Cama plegada contra la pared (38 cm)',
    pinBackOnFlip: true,
    build({ w, d, h, box, cyl, mainMat, accentMat, legMat, whiteMat, chromeMat }) {
        const cabD = Math.min(0.38, d * 0.36);
        const cabZ = -d / 2 + cabD / 2;

        // Armazón mural abierto pegado a la pared trasera (-Z)
        box(w, h - 0.026, 0.03, 0, (h - 0.026) / 2, -d / 2 + 0.015, mainMat);
        [-1, 1].forEach((s) => {
            box(0.04, h - 0.026, cabD, s * (w / 2 - 0.02), (h - 0.026) / 2, cabZ, mainMat);
        });
        box(w - 0.08, 0.06, cabD - 0.03, 0, 0.03, cabZ + 0.01, legMat);
        box(w + 0.012, 0.026, cabD + 0.016, 0, h - 0.013, cabZ + 0.004, MATS.oakWood, 0.005);

        // Pistones hidráulicos laterales
        [-1, 1].forEach((s) => {
            const strut = cyl(0.010, 0.012, 0.42, s * (w / 2 - 0.055), 0.46, cabZ + 0.08, chromeMat);
            strut.rotation.x = 0.52;
        });

        // Tablero abatido, patas metálicas desplegadas y colchón de 90×190 cm
        const bedD = Math.max(0.60, d - 0.14);
        const bedZ = d / 2 - bedD / 2 - 0.01;
        const boardY = 0.28;
        box(w - 0.08, 0.036, bedD, 0, boardY, bedZ, mainMat, 0.006);

        [-1, 1].forEach((s) => {
            const lx = s * (w / 2 - 0.16);
            const lz = d / 2 - 0.08;
            box(0.022, boardY - 0.02, 0.022, lx, (boardY - 0.02) / 2, lz, chromeMat);
        });

        const mattW = Math.max(0.50, w - 0.10);
        const mattD = Math.max(0.50, bedD - 0.04);
        const mattH = 0.18;
        box(mattW, mattH, mattD, 0, boardY + 0.018 + mattH / 2, bedZ, whiteMat, 0.045);

        // Almohada individual en un extremo y edredón
        box(0.36, 0.10, mattD * 0.68, -mattW / 2 + 0.25, boardY + mattH + 0.04, bedZ, whiteMat, 0.04);
        const duvetW = mattW * 0.64;
        box(duvetW, 0.04, mattD + 0.015, mattW / 2 - duvetW / 2 - 0.02, boardY + mattH + 0.015, bedZ, accentMat, 0.02);
    }
});