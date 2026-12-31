// Trona
registerAsset({
    type: 'high_chair',
    label: 'Trona',
    size: [55, 70, 95], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1600,
    tucksUnder: true,
    match: [
        [/\btrona\b/, 5]
    ],
    catalog: [
        { tplId: 'high_chair_1', name: 'Trona', category: 'Infantil', order: 1600, color: '#d2b48c', price: 59 }
    ],
    build({ w, d, h, box, mainMat, accentMat, legMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => {
            const leg = box(0.035, h * 0.6, 0.035, sx * w * 0.34, h * 0.29, sz * d * 0.33, legMat);
            leg.rotation.set(-sz * 0.14, 0, sx * 0.14);
        }));
        box(w * 0.62, 0.06, d * 0.45, 0, h * 0.58, 0, mainMat, 0.025);
        box(w * 0.6, h * 0.36, 0.06, 0, h * 0.8, -d * 0.2, mainMat, 0.04);
        box(w * 0.78, 0.03, d * 0.28, 0, h * 0.72, d * 0.24, accentMat, 0.012);
    }
});
