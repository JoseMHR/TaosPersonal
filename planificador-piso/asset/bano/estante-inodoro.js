// Estantería sobre Inodoro
registerAsset({
    type: 'toilet_shelf',
    label: 'Estantería sobre Inodoro',
    size: [65, 26, 170], // ancho, fondo, alto en cm
    room: 'bano2',
    baseY: 0,
    order: 1030,
    match: [
        [/(estanteria|mueble)[^.\n]{0,15}(inodoro|wc|vater|lavadora)/, 5]
    ],
    catalog: [
        { tplId: 'toilet_shelf_1', name: 'Estantería sobre Inodoro', category: 'Baño', order: 1030, color: '#d8b98a', price: 45 }
    ],
    build({ w, d, h, box, mainMat, chromeMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.022, h, 0.022, sx * (w / 2 - 0.011), h / 2, sz * (d / 2 - 0.011), chromeMat)));
        [0.55, 0.75, 0.98].forEach((k) => box(w, 0.022, d, 0, h * k, 0, mainMat, 0.004));
    }
});
