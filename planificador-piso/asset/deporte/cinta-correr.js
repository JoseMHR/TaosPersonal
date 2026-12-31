// Cinta de Correr
registerAsset({
    type: 'treadmill',
    label: 'Cinta de Correr',
    size: [75, 160, 125], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 1650,
    match: [
        [/cinta (de )?(correr|andar)|treadmill|cinta de caminar/, 5]
    ],
    catalog: [
        { tplId: 'treadmill_1', name: 'Cinta de Correr', category: 'Deporte', order: 1650, color: '#41454d', price: 349 }
    ],
    build({ w, d, h, box, mainMat, screenMat, chromeMat }) {
        box(w, 0.13, d, 0, 0.065, 0, mainMat, 0.03);
        box(w - 0.22, 0.012, d - 0.25, 0, 0.136, -0.06, screenMat);
        [-1, 1].forEach((s) => {
            box(0.05, h - 0.2, 0.06, s * (w / 2 - 0.05), 0.13 + (h - 0.2) / 2, d / 2 - 0.12, chromeMat, 0.015).rotation.x = 0.06;
            box(0.045, 0.045, d * 0.3, s * (w / 2 - 0.05), h * 0.72, d / 2 - 0.34, mainMat, 0.018);
        });
        box(w - 0.06, 0.2, 0.06, 0, h - 0.1, d / 2 - 0.07, mainMat, 0.02);
        box(w * 0.45, 0.12, 0.01, 0, h - 0.09, d / 2 - 0.105, screenMat);
    }
});
