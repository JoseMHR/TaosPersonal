// Bicicleta Estática
registerAsset({
    type: 'exercise_bike',
    label: 'Bicicleta Estática',
    size: [55, 105, 120], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 1640,
    match: [
        [/bici(cleta)? (estatica|de spinning)|spinning/, 5]
    ],
    catalog: [
        { tplId: 'exercise_bike_1', name: 'Bicicleta Estática', category: 'Deporte', order: 1640, color: '#1f2329', price: 199 }
    ],
    build({ g, w, d, h, box, cyl, mainMat, legMat, chromeMat, screenMat }) {
        [-1, 1].forEach((s) => box(w, 0.05, 0.07, 0, 0.025, s * (d / 2 - 0.035), legMat, 0.015));
        box(0.06, 0.06, d - 0.1, 0, 0.09, 0, mainMat, 0.02);
        cyl(0.23, 0.23, 0.06, 0, 0.32, d * 0.24, mainMat).rotation.z = Math.PI / 2;
        cyl(0.028, 0.028, 0.6, 0, 0.42, -d * 0.2, chromeMat).rotation.x = -0.25;
        box(0.16, 0.06, 0.28, 0, 0.75, -d * 0.3, screenMat, 0.028);
        cyl(0.028, 0.028, h * 0.65, 0, h * 0.5, d * 0.2, chromeMat).rotation.x = 0.2;
        box(w * 0.82, 0.035, 0.035, 0, h - 0.16, d * 0.28, legMat, 0.012);
        box(0.2, 0.13, 0.025, 0, h - 0.065, d * 0.27, screenMat, 0.006);
    }
});
