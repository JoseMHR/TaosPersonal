// Barra de Sonido
registerAsset({
    type: 'soundbar',
    label: 'Barra de Sonido',
    size: [90, 10, 7], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 45,
    order: 1330,
    match: [
        [/barra de sonido|soundbar/, 5]
    ],
    catalog: [
        { tplId: 'soundbar_1', name: 'Barra de Sonido', category: 'Tecnología', order: 1330, color: '#1f2329', price: 149 }
    ],
    build({ w, d, h, box, mainMat, screenMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.025);
        box(w * 0.92, h * 0.6, 0.004, 0, h / 2, d / 2, screenMat);
        box(0.03, 0.006, 0.004, 0, h / 2, d / 2 + 0.003, chromeMat);
    }
});
