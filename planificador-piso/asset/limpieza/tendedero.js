// Tendedero Plegable
registerAsset({
    type: 'drying_rack',
    label: 'Tendedero Plegable',
    size: [170, 55, 100], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1090,
    match: [
        [/tendedero/, 5]
    ],
    catalog: [
        { tplId: 'drying_rack_1', name: 'Tendedero Plegable', category: 'Limpieza', order: 1090, color: '#c4cad0', price: 29 }
    ],
    build({ w, d, h, box, mainMat, chromeMat, accentMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => {
            const leg = box(0.02, h * 1.08, 0.02, sx * w * 0.3, h / 2, 0, chromeMat);
            leg.rotation.x = sz * Math.atan2(d * 0.8, h);
        }));
        for (let i = 0; i < 7; i++) box(w, 0.012, 0.012, 0, h - 0.006, -d / 2 + 0.006 + (i * (d - 0.012)) / 6, mainMat);
        [-1, 1].forEach((s) => box(0.016, 0.016, d, s * (w / 2 - 0.008), h - 0.008, 0, chromeMat));
        box(w * 0.3, 0.3, 0.015, -w * 0.18, h - 0.16, 0.02, accentMat);
    }
});
