// Robot de Cocina
registerAsset({
    type: 'food_processor',
    label: 'Robot de Cocina',
    size: [30, 30, 38], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1190,
    match: [
        [/robot de cocina|thermomix|mambo|monsieur cuisine/, 5]
    ],
    catalog: [
        { tplId: 'food_processor_1', name: 'Robot de Cocina', category: 'Cocina', order: 1190, color: '#f3f3ef', price: 449 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, screenMat }) {
        box(w, h * 0.42, d, 0, h * 0.21, 0, mainMat, 0.05);
        cyl(w * 0.3, w * 0.24, h * 0.42, 0, h * 0.63, -d * 0.1, chromeMat);
        cyl(w * 0.31, w * 0.31, h * 0.08, 0, h * 0.88, -d * 0.1, screenMat);
        cyl(w * 0.08, w * 0.08, h * 0.08, 0, h * 0.96, -d * 0.1, mainMat);
        box(w * 0.55, h * 0.16, 0.012, 0, h * 0.22, d / 2 + 0.004, screenMat);
    }
});
