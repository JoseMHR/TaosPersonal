// Escobillero WC
registerAsset({
    type: 'toilet_brush',
    label: 'Escobillero WC',
    size: [12, 12, 40], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 0,
    order: 1060,
    match: [
        [/escobill(a|ero)/, 5]
    ],
    catalog: [
        { tplId: 'toilet_brush_1', name: 'Escobillero WC', category: 'Baño', order: 1060, color: '#f5f5f2', price: 12 }
    ],
    build({ w, h, cyl, mainMat, chromeMat }) {
        cyl(w / 2, w * 0.45, h * 0.45, 0, h * 0.225, 0, mainMat);
        cyl(0.008, 0.008, h * 0.55, 0, h * 0.72, 0, chromeMat);
        cyl(0.018, 0.018, 0.03, 0, h - 0.015, 0, chromeMat);
    }
});
