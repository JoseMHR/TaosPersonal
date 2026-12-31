// Reloj de Pared
registerAsset({
    type: 'wall_clock',
    label: 'Reloj de Pared',
    size: [40, 5, 40], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 170,
    order: 1430,
    match: [
        [/reloj (de )?pared/, 5]
    ],
    catalog: [
        { tplId: 'wall_clock_1', name: 'Reloj de Pared', category: 'Decoración', order: 1430, color: '#1f2329', price: 22 }
    ],
    build({ w, d, h, box, cyl, mainMat, whiteMat, screenMat }) {
        cyl(w / 2, w / 2, d, 0, h / 2, 0, mainMat).rotation.x = Math.PI / 2;
        cyl(w / 2 - 0.025, w / 2 - 0.025, 0.006, 0, h / 2, d / 2, whiteMat).rotation.x = Math.PI / 2;
        box(0.012, h * 0.28, 0.006, 0, h * 0.62, d / 2 + 0.006, screenMat);
        box(w * 0.2, 0.014, 0.006, w * 0.09, h / 2, d / 2 + 0.008, screenMat);
    }
});
