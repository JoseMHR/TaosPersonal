// Tabla de Cortar
registerAsset({
    type: 'cutting_board',
    label: 'Tabla de Cortar',
    size: [45, 30, 3], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1800,
    match: [
        [/tabla (de )?(cortar|cocina|picar)/, 5]
    ],
    catalog: [
        { tplId: 'cutting_board_1', name: 'Tabla de Cortar', category: 'Cocina', order: 1800, color: '#c9a06c', price: 15 }
    ],
    build({ w, d, h, box, mainMat, accentMat, legMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.008);
        box(w - 0.09, 0.002, d - 0.06, -0.015, h + 0.001, 0, accentMat);
        box(0.025, 0.003, d * 0.3, w / 2 - 0.025, h + 0.0015, 0, legMat);
    }
});
