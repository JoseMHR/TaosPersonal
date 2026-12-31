// Baúl / Arcón Pie de Cama
registerAsset({
    type: 'storage_trunk',
    label: 'Baúl / Arcón Pie de Cama',
    size: [120, 42, 45], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1530,
    match: [
        [/\bbaul\b|arcon (pie de cama|interior)|pie de cama/, 5]
    ],
    catalog: [
        { tplId: 'storage_trunk_1', name: 'Baúl / Arcón Pie de Cama', category: 'Dormitorio', order: 1530, color: '#c4bbad', price: 89 }
    ],
    build({ w, d, h, box, addLegs, mainMat, accentMat, chromeMat }) {
        addLegs(0.06, 0.04, 0.022);
        box(w, h - 0.14, d, 0, 0.06 + (h - 0.14) / 2, 0, mainMat, 0.02);
        box(w, 0.08, d, 0, h - 0.04, 0, accentMat, 0.035);
        box(0.09, 0.012, 0.018, 0, h - 0.11, d / 2 + 0.008, chromeMat);
    }
});
