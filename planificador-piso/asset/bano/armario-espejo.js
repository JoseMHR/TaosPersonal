// Armario Espejo de Baño
registerAsset({
    type: 'mirror_cabinet',
    label: 'Armario Espejo de Baño',
    size: [60, 15, 65], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 120,
    order: 1020,
    match: [
        [/armario espejo|armario (con )?espejo (de |para )?(el )?bano|espejo (camerino|con armario)/, 5]
    ],
    catalog: [
        { tplId: 'mirror_cabinet_1', name: 'Armario Espejo de Baño', category: 'Baño', order: 1020, color: '#f5f5f2', price: 79 }
    ],
    build({ w, d, h, box, mainMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.006);
        [-1, 1].forEach((s) => box(w / 2 - 0.012, h - 0.03, 0.008, s * w / 4, h / 2, d / 2 + 0.004, MATS.mirror));
        box(0.006, h - 0.03, 0.012, 0, h / 2, d / 2 + 0.006, chromeMat);
    }
});
