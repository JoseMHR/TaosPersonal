// Espejo
registerAsset({
    type: 'mirror',
    label: 'Espejo',
    size: [60, 4, 160], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 320,
    tall: true,
    match: [
        [/espejo/, 300]
    ],
    catalog: [
        { tplId: 'mirror_1', name: 'Espejo de Cuerpo Entero', category: 'Dormitorio', order: 3030, color: '#b98d5c', price: 49 }
    ],
    build: ({ w, d, h, box, mainMat }) => {
        box(w, h, Math.max(0.025, d), 0, h / 2, 0, mainMat, 0.01);
        box(w - 0.07, h - 0.07, 0.008, 0, h / 2, Math.max(0.025, d) / 2 + 0.003, MATS.mirror);
    }
});
