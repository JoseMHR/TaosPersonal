// Caja Fuerte
registerAsset({
    type: 'safe_box',
    label: 'Caja Fuerte',
    size: [35, 30, 25], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1730,
    match: [
        [/caja (fuerte|de seguridad)/, 5]
    ],
    catalog: [
        { tplId: 'safe_box_1', name: 'Caja Fuerte', category: 'Entrada', order: 1730, color: '#41454d', price: 79 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, screenMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.01);
        box(w - 0.04, h - 0.04, 0.008, 0, h / 2, d / 2 + 0.003, mainMat, 0.003);
        box(w * 0.22, h * 0.34, 0.008, -w * 0.18, h / 2, d / 2 + 0.008, screenMat);
        cyl(0.028, 0.028, 0.025, w * 0.18, h / 2, d / 2 + 0.014, chromeMat).rotation.x = Math.PI / 2;
    }
});
