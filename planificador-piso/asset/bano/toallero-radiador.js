// Radiador Toallero
registerAsset({
    type: 'towel_radiator',
    label: 'Radiador Toallero',
    size: [50, 10, 110], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 50,
    order: 1000,
    match: [
        [/radiador toallero|toallero/, 5]
    ],
    catalog: [
        { tplId: 'towel_radiator_1', name: 'Radiador Toallero', category: 'Baño', order: 1000, color: '#f5f5f2', price: 119 }
    ],
    build({ w, d, h, box, cyl, mainMat, accentMat, chromeMat }) {
        [-1, 1].forEach((s) => cyl(0.016, 0.016, h, s * (w / 2 - 0.016), h / 2, 0, chromeMat));
        for (let i = 0; i < 9; i++) box(w - 0.04, 0.022, 0.022, 0, 0.06 + (i * (h - 0.12)) / 8, 0, mainMat, 0.008);
        box(w * 0.7, h * 0.28, d * 0.8, 0, h * 0.62, 0.01, accentMat, 0.015);
    }
});
