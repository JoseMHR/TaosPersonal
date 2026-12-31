// Sofá Cama 1 Plaza (abierto)
registerAsset({
    type: 'chair_bed_open',
    label: 'Sofá Cama 1 Plaza (abierto)',
    size: [90, 200, 85], // ancho, fondo abierto, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 78,
    hidden: true,
    foldsOnLoad: true,
    upholstered: true,
    flipTo: 'chair_bed',
    sideLabel: 'Cama (200 cm)',
    flipActionLabel: '↕ Convertir en cama / sofá',
    flipToast: '🛋️ Recogido como sofá (90 cm)',
    pinBackOnFlip: true,
    build({ w, d, h, box, mainMat, accentMat, legMat, whiteMat }) {
        const bedD = d - 0.2;
        const bedZ = -d / 2 + 0.2 + bedD / 2;
        box(w, h - 0.29, 0.2, 0, 0.29 + (h - 0.29) / 2, -d / 2 + 0.1, mainMat, 0.07);
        box(w, 0.22, d, 0, 0.18, 0, mainMat, 0.04);
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.04, 0.07, 0.04, sx * (w / 2 - 0.06), 0.035, sz * (d / 2 - 0.06), legMat)));
        box(w - 0.04, 0.14, bedD - 0.02, 0, 0.36, bedZ, accentMat, 0.055);
        box(w * 0.7, 0.1, 0.32, 0, 0.47, -d / 2 + 0.4, whiteMat, 0.045);
        box(w - 0.02, 0.035, bedD * 0.62, 0, 0.445, d / 2 - (bedD * 0.62) / 2 - 0.02, whiteMat, 0.015);
    }
});
