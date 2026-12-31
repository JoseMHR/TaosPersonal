// Aire Acondicionado Split (pared)
registerAsset({
    type: 'air_conditioner',
    label: 'Aire Acondicionado Split (pared)',
    size: [85, 22, 30], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 210,
    order: 1300,
    match: [
        [/aire acondicionado|\bsplit\b/, 5]
    ],
    catalog: [
        { tplId: 'air_conditioner_1', name: 'Aire Acondicionado Split (pared)', category: 'Clima', order: 1300, color: '#f3f3ef', price: 699 }
    ],
    build({ w, d, h, box, mainMat, legMat, screenMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.06);
        box(w * 0.86, 0.022, 0.03, 0, h * 0.2, d / 2 - 0.005, legMat);
        box(0.06, 0.025, 0.006, w * 0.34, h * 0.55, d / 2, screenMat);
    }
});
