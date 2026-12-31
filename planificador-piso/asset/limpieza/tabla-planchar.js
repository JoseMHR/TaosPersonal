// Tabla de Planchar
registerAsset({
    type: 'ironing_board',
    label: 'Tabla de Planchar',
    size: [125, 38, 92], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1100,
    match: [
        [/(tabla|mesa) (de )?planchar/, 5]
    ],
    catalog: [
        { tplId: 'ironing_board_1', name: 'Tabla de Planchar', category: 'Limpieza', order: 1100, color: '#9caf94', price: 35 }
    ],
    build({ w, d, h, box, mainMat, chromeMat, screenMat }) {
        [-1, 1].forEach((s) => {
            const leg = box(0.03, h * 1.2, 0.03, 0, h / 2 - 0.02, 0, chromeMat);
            leg.rotation.z = s * Math.atan2(w * 0.5, h);
        });
        box(w * 0.86, 0.035, d, -w * 0.07, h - 0.02, 0, mainMat, 0.015);
        box(w * 0.14, 0.035, d * 0.6, w * 0.43, h - 0.02, 0, mainMat, 0.015);
        box(0.2, 0.08, 0.11, -w * 0.3, h + 0.04, 0, screenMat, 0.03);
    }
});
