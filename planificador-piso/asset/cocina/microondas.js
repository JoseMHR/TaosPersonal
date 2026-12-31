// Microondas Sobremesa
registerAsset({
    type: 'microwave',
    label: 'Microondas Sobremesa',
    size: [48, 36, 28], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1170,
    match: [
        [/microondas/, 5]
    ],
    catalog: [
        { tplId: 'microwave_1', name: 'Microondas Sobremesa', category: 'Cocina', order: 1170, color: '#1f2329', price: 99 }
    ],
    build({ w, d, h, box, mainMat, screenMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        box(w * 0.66, h * 0.7, 0.008, -w * 0.13, h / 2, d / 2 + 0.004, screenMat);
        box(0.012, h * 0.66, 0.02, w * 0.23, h / 2, d / 2 + 0.012, chromeMat);
        box(w * 0.18, h * 0.18, 0.008, w * 0.36, h * 0.72, d / 2 + 0.004, screenMat);
    }
});
