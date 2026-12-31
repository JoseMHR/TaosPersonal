// Consola de Videojuegos + Mandos
registerAsset({
    type: 'game_console',
    label: 'Consola de Videojuegos + Mandos',
    size: [42, 28, 40], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 45,
    order: 1350,
    match: [
        [/videoconsola|consola (ps\d|xbox|nintendo|switch)|consola (de )?(video)?juegos|playstation|\bps5\b|xbox|nintendo/, 5]
    ],
    catalog: [
        { tplId: 'game_console_1', name: 'Consola de Videojuegos + Mandos', category: 'Tecnología', order: 1350, color: '#f3f3ef', price: 549 }
    ],
    build({ w, d, h, box, mainMat, screenMat }) {
        box(0.09, h, d * 0.8, -w * 0.3, h / 2, -d * 0.1, mainMat, 0.02);
        box(0.012, h * 0.94, d * 0.82, -w * 0.3, h / 2, -d * 0.1, screenMat);
        [0.04, 0.3].forEach((x) => box(0.15, 0.04, 0.1, w * x, 0.02, d * 0.3, mainMat, 0.018));
    }
});
