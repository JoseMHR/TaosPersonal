// Cuna de Bebé
registerAsset({
    type: 'crib',
    label: 'Cuna de Bebé',
    size: [124, 66, 92], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1590,
    match: [
        [/\bcuna\b|minicuna/, 5]
    ],
    catalog: [
        { tplId: 'crib_1', name: 'Cuna de Bebé', category: 'Infantil', order: 1590, color: '#f5f5f2', price: 149 }
    ],
    build({ w, d, h, box, mainMat, whiteMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.04, h, 0.04, sx * (w / 2 - 0.02), h / 2, sz * (d / 2 - 0.02), mainMat, 0.012)));
        box(w - 0.06, 0.06, d - 0.06, 0, 0.3, 0, mainMat);
        box(w - 0.1, 0.1, d - 0.1, 0, 0.38, 0, whiteMat, 0.035);
        [-1, 1].forEach((s) => {
            box(w - 0.04, 0.045, 0.028, 0, h - 0.03, s * (d / 2 - 0.02), mainMat, 0.01);
            for (let i = 1; i < 12; i++) box(0.018, h - 0.34, 0.018, -w / 2 + (i * w) / 12, 0.3 + (h - 0.34) / 2, s * (d / 2 - 0.02), mainMat);
            box(0.022, h - 0.34, d - 0.06, s * (w / 2 - 0.02), 0.3 + (h - 0.34) / 2, 0, mainMat, 0.006);
        });
    }
});
