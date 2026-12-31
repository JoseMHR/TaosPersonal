// Radiador / Calefactor de Aceite
registerAsset({
    type: 'electric_radiator',
    label: 'Radiador / Calefactor de Aceite',
    size: [50, 24, 65], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1290,
    match: [
        [/radiador|calefactor|estufa (electrica|de aceite)|emisor termico/, 5]
    ],
    catalog: [
        { tplId: 'electric_radiator_1', name: 'Radiador / Calefactor de Aceite', category: 'Clima', order: 1290, color: '#f3f3ef', price: 69 }
    ],
    build({ w, d, h, box, cyl, mainMat, legMat }) {
        for (let i = 0; i < 7; i++) box(w / 7 - 0.012, h - 0.08, d * 0.7, -w / 2 + w / 14 + (i * w) / 7, 0.07 + (h - 0.08) / 2, 0, mainMat, 0.02);
        [-1, 1].forEach((s) => box(0.05, 0.035, d, s * w * 0.36, 0.05, 0, legMat));
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => cyl(0.018, 0.018, 0.025, sx * w * 0.36, 0.018, sz * d * 0.4, legMat).rotation.z = Math.PI / 2));
    }
});
