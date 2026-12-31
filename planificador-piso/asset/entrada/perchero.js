// Perchero de Pie
registerAsset({
    type: 'coat_rack',
    label: 'Perchero de Pie',
    size: [45, 45, 175], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1380,
    match: [
        [/perchero/, 5]
    ],
    catalog: [
        { tplId: 'coat_rack_1', name: 'Perchero de Pie', category: 'Entrada', order: 1380, color: '#b98d5c', price: 35 }
    ],
    build({ w, h, box, cyl, mainMat, accentMat }) {
        cyl(w * 0.4, w * 0.44, 0.03, 0, 0.015, 0, mainMat);
        cyl(0.022, 0.022, h - 0.03, 0, h / 2, 0, mainMat);
        for (let i = 0; i < 4; i++) {
            const peg = box(0.16, 0.022, 0.022, 0, h - 0.1 - (i % 2) * 0.14, 0, mainMat, 0.008);
            peg.geometry.translate(0.08, 0, 0);
            peg.rotation.set(0, (i * Math.PI) / 2, 0.45);
        }
        box(0.22, 0.6, 0.08, 0.11, h - 0.52, 0.02, accentMat, 0.04);
    }
});
