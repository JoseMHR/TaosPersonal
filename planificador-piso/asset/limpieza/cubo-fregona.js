// Cubo y Fregona
registerAsset({
    type: 'mop_bucket',
    label: 'Cubo y Fregona',
    size: [40, 32, 130], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1140,
    match: [
        [/fregona|mocho/, 5]
    ],
    catalog: [
        { tplId: 'mop_bucket_1', name: 'Cubo y Fregona', category: 'Limpieza', order: 1140, color: '#3f6488', price: 18 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, accentMat }) {
        box(w, 0.28, d, 0, 0.14, 0, mainMat, 0.06);
        cyl(0.09, 0.07, 0.07, w * 0.22, 0.31, 0, accentMat);
        cyl(0.011, 0.011, h - 0.2, -w * 0.18, 0.2 + (h - 0.2) / 2, 0, chromeMat);
    }
});
