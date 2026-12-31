// Galán de Noche
registerAsset({
    type: 'valet_stand',
    label: 'Galán de Noche',
    size: [45, 35, 110], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1510,
    match: [
        [/galan (de noche)?/, 5]
    ],
    catalog: [
        { tplId: 'valet_stand_1', name: 'Galán de Noche', category: 'Dormitorio', order: 1510, color: '#6b4a32', price: 45 }
    ],
    build({ w, d, h, box, mainMat, accentMat }) {
        [-1, 1].forEach((s) => {
            box(0.028, h - 0.06, 0.028, s * w * 0.32, (h - 0.06) / 2, 0, mainMat, 0.006);
            box(0.035, 0.03, d, s * w * 0.32, 0.015, 0, mainMat, 0.006);
        });
        box(w, 0.07, 0.07, 0, h - 0.035, 0, mainMat, 0.03);
        box(w * 0.7, 0.025, 0.04, 0, h * 0.7, 0.02, mainMat);
        box(w * 0.7, 0.022, d * 0.5, 0, h * 0.45, 0.02, accentMat, 0.006);
    }
});
