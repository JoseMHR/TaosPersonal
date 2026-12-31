// Tumbona
registerAsset({
    type: 'lounger',
    label: 'Tumbona',
    size: [65, 185, 75], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1680,
    upholstered: true,
    match: [
        [/tumbona|hamaca/, 5]
    ],
    catalog: [
        { tplId: 'lounger_1', name: 'Tumbona', category: 'Terraza', order: 1680, color: '#e6ddcd', price: 89 }
    ],
    build({ w, d, h, box, mainMat, accentMat }) {
        [-1, 1].forEach((s) => {
            box(0.045, 0.06, d, s * (w / 2 - 0.0225), 0.3, 0, MATS.oakWood, 0.01);
            [-1, 1].forEach((k) => box(0.05, 0.3, 0.05, s * (w / 2 - 0.025), 0.15, k * d * 0.4, MATS.oakWood));
        });
        box(w - 0.09, 0.08, d * 0.64, 0, 0.36, d * 0.17, mainMat, 0.035);
        const back = box(w - 0.09, 0.08, d * 0.4, 0, 0.53, -d * 0.31, mainMat, 0.035);
        back.rotation.x = 0.62;
        box(w * 0.5, 0.09, 0.2, 0, h - 0.07, -d * 0.43, accentMat, 0.04).rotation.x = 0.62;
    }
});
