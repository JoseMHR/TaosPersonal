// Extintor
registerAsset({
    type: 'extinguisher',
    label: 'Extintor',
    size: [18, 16, 48], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1710,
    match: [
        [/extintor/, 5]
    ],
    catalog: [
        { tplId: 'extinguisher_1', name: 'Extintor', category: 'Entrada', order: 1710, color: '#a93a36', price: 25 }
    ],
    build({ w, d, h, box, cyl, mainMat, screenMat }) {
        cyl(d / 2, d / 2, h * 0.75, 0, h * 0.375, 0, mainMat);
        cyl(d * 0.2, d / 2, h * 0.1, 0, h * 0.8, 0, mainMat);
        box(w * 0.6, h * 0.07, 0.03, 0.01, h * 0.93, 0, screenMat, 0.008);
        cyl(0.01, 0.01, h * 0.45, w / 2 - 0.015, h * 0.62, 0, screenMat);
    }
});
