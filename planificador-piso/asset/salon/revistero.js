// Revistero
registerAsset({
    type: 'magazine_rack',
    label: 'Revistero',
    size: [35, 20, 38], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1560,
    match: [
        [/revistero/, 5]
    ],
    catalog: [
        { tplId: 'magazine_rack_1', name: 'Revistero', category: 'Salón', order: 1560, color: '#1f2329', price: 19 }
    ],
    build({ w, d, h, box, mainMat, whiteMat, accentMat }) {
        box(w, 0.02, d, 0, 0.01, 0, mainMat);
        [-1, 1].forEach((s) => {
            const side = box(w, h * 0.85, 0.012, 0, h * 0.42, s * d * 0.38, mainMat);
            side.rotation.x = s * 0.18;
        });
        box(w * 0.82, h * 0.9, 0.012, 0.01, h * 0.47, -0.02, whiteMat);
        box(w * 0.76, h * 0.8, 0.012, -0.02, h * 0.42, 0.025, accentMat);
    }
});
