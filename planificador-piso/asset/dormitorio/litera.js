// Litera 90×190
registerAsset({
    type: 'bunk_bed',
    label: 'Litera 90×190',
    size: [198, 100, 160], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 1540,
    match: [
        [/\blitera\b|cama (alta|nido doble)/, 5]
    ],
    catalog: [
        { tplId: 'bunk_bed_1', name: 'Litera 90×190', category: 'Dormitorio', order: 1540, color: '#f5f5f2', price: 299 }
    ],
    build({ w, d, h, box, mainMat, accentMat, whiteMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.055, h, 0.055, sx * (w / 2 - 0.0275), h / 2, sz * (d / 2 - 0.0275), mainMat, 0.008)));
        [0.22, 0.98].forEach((y) => {
            box(w - 0.05, 0.12, d - 0.04, 0, y, 0, mainMat, 0.008);
            box(w - 0.11, 0.14, d - 0.1, 0, y + 0.12, 0, whiteMat, 0.05);
            box(w * 0.55, 0.025, d - 0.08, w * 0.19, y + 0.2, 0, accentMat, 0.01);
            box(0.34, 0.1, d - 0.28, -w * 0.34, y + 0.23, 0, whiteMat, 0.045);
        });
        box(w * 0.62, 0.05, 0.028, -w * 0.18, h - 0.16, d / 2 - 0.014, mainMat);
        [0.28, 0.42].forEach((x) => box(0.035, h - 0.1, 0.028, w * x, (h - 0.1) / 2, d / 2 + 0.004, mainMat));
        for (let i = 1; i <= 4; i++) box(w * 0.14, 0.03, 0.035, w * 0.35, i * 0.24, d / 2 + 0.006, mainMat);
    }
});
