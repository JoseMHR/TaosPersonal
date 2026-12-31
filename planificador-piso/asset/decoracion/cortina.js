// Cortina (par)
registerAsset({
    type: 'curtain',
    label: 'Cortina (par)',
    size: [200, 12, 240], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1440,
    ignoreCollision: true,
    upholstered: true,
    match: [
        [/\bcortinas?\b|\bvisillo\b/, 5]
    ],
    catalog: [
        { tplId: 'curtain_1', name: 'Cortina (par)', category: 'Decoración', order: 1440, color: '#e6ddcd', price: 49 }
    ],
    build({ w, d, h, box, cyl, mainMat, accentMat, chromeMat }) {
        cyl(0.012, 0.012, w, 0, h - 0.012, 0, chromeMat).rotation.z = Math.PI / 2;
        [-1, 1].forEach((s) => {
            for (let i = 0; i < 5; i++) {
                box(w * 0.052, h - 0.05, d * 0.55, s * (w / 2 - w * 0.03 - i * w * 0.048), (h - 0.05) / 2, (i % 2 ? 1 : -1) * d * 0.18, i % 2 ? mainMat : accentMat, 0.025);
            }
        });
    }
});
