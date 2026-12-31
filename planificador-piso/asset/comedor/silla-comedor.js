// Silla de Comedor
registerAsset({
    type: 'dining_chair',
    label: 'Silla de Comedor',
    size: [46, 52, 86], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 260,
    upholstered: true,
    tucksUnder: true,
    match: [
        [/silla/, 260]
    ],
    catalog: [
        { tplId: 'chair_dining', name: 'Silla de Comedor con Respaldo', category: 'Comedor', order: 3080, color: '#8b7d72', price: 49 }
    ],
    build: ({ w, d, h, features, box, addLegs, mainMat, accentMat }) => {
        const seatY = Math.min(0.46, h * 0.55);
        addLegs(seatY - 0.02, 0.04, 0.016);
        box(w * 0.92, 0.06, d * 0.88, 0, seatY, 0.02, accentMat, 0.022);
        [-1, 1].forEach((s) => box(0.03, h - seatY, 0.03, s * (w * 0.4), seatY + (h - seatY) / 2, -d * 0.42, mainMat));
        const backH = (h - seatY) * 0.55;
        box(w * 0.82, backH, 0.04, 0, h - backH / 2, -d * 0.42, mainMat, 0.018);
        if (features.armrests) [-1, 1].forEach((s) => box(0.045, 0.03, d * 0.7, s * w * 0.47, seatY + 0.19, -0.02, mainMat, 0.012));
    }
});
