// Escurridor de Platos
registerAsset({
    type: 'dish_rack',
    label: 'Escurridor de Platos',
    size: [42, 32, 28], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 380,
    match: [
        [/escurr(e|idor)/, 10]
    ],
    catalog: [
        { tplId: 'dishrack', name: 'Escurridor de Platos (junto al fregadero)', category: 'Cocina', order: 210, color: '#475569', price: 29 }
    ],
    build: ({ w, d, h, box, cyl, chromeMat, whiteMat, mainMat }) => {
        box(w, 0.03, d, 0, 0.015, 0, mainMat, 0.012);
        const topY = h * 0.55;
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => cyl(0.006, 0.006, topY, sx * (w / 2 - 0.015), 0.03 + topY / 2, sz * (d / 2 - 0.015), chromeMat)));
        [-1, 1].forEach((sz) => {
            box(w - 0.03, 0.01, 0.01, 0, 0.03 + topY, sz * (d / 2 - 0.015), chromeMat);
            box(w - 0.03, 0.008, 0.008, 0, 0.05, sz * d * 0.18, chromeMat);
        });
        [-1, 1].forEach((sx) => box(0.01, 0.01, d - 0.03, sx * (w / 2 - 0.015), 0.03 + topY, 0, chromeMat));
        const plateR = Math.min(d * 0.40, (h - 0.05) / 2);
        for (let i = 0; i < 5; i++) {
            const plate = cyl(plateR, plateR, 0.008, -w / 2 + 0.06 + i * w * 0.11, 0.045 + plateR, 0, whiteMat);
            plate.rotation.z = Math.PI / 2 - 0.12;
        }
        box(0.08, h * 0.45, 0.08, w / 2 - 0.07, 0.03 + h * 0.225, d / 2 - 0.07, chromeMat, 0.012);
        [-0.02, 0, 0.02].forEach((o) => cyl(0.004, 0.004, h * 0.45, w / 2 - 0.07 + o, h * 0.62, d / 2 - 0.07 + o, chromeMat));
        cyl(0.03, 0.026, 0.09, w / 2 - 0.08, 0.075, -d / 2 + 0.07, MATS.glassWindow);
    }
});
