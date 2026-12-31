// Deshumidificador / Purificador
registerAsset({
    type: 'dehumidifier',
    label: 'Deshumidificador / Purificador',
    size: [34, 24, 55], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1310,
    match: [
        [/deshumidificador|purificador|humidificador/, 5]
    ],
    catalog: [
        { tplId: 'dehumidifier_1', name: 'Deshumidificador / Purificador', category: 'Clima', order: 1310, color: '#f3f3ef', price: 149 }
    ],
    build({ w, d, h, box, mainMat, legMat, screenMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.05);
        for (let i = 0; i < 8; i++) box(w * 0.72, 0.008, 0.008, 0, h * 0.18 + i * 0.035, d / 2, legMat);
        box(w * 0.5, 0.006, d * 0.3, 0, h + 0.001, 0, screenMat);
    }
});
