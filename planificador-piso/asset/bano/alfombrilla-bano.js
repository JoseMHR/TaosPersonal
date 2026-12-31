// Alfombrilla de Baño
registerAsset({
    type: 'bath_mat',
    label: 'Alfombrilla de Baño',
    size: [70, 45, 2], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 0,
    order: 1050,
    ignoreCollision: true,
    match: [
        [/alfombr(a|illa) (de |para )?(el )?(bano|ducha)/, 5]
    ],
    catalog: [
        { tplId: 'bath_mat_1', name: 'Alfombrilla de Baño', category: 'Baño', order: 1050, color: '#9caf94', price: 15 }
    ],
    build({ w, d, h, box, mainMat, accentMat }) {
        box(w, h, d, 0, h / 2, 0, accentMat, 0.008);
        box(w - 0.08, 0.004, d - 0.08, 0, h + 0.002, 0, mainMat);
    }
});
