// Cama Individual / Doble
registerAsset({
    type: 'bed',
    label: 'Cama Individual / Doble',
    size: [156, 198, 100], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 70,
    upholstered: true,
    lengthIsDepth: true,
    match: [
        [/\bcama\b|\bcanape\b|\blitera\b/, 80]
    ],
    catalog: [
        { tplId: 'bed_150', name: 'Cama de Matrimonio 150×190', category: 'Dormitorio', order: 3020, color: '#738290', price: 299 }
    ],
    // "Cama de 135" -> ancho 135 + estructura
    adjustSize(size, dims, all) {
        const match = /cama[^.;\n\d]{0,30}\b(80|90|105|120|135|140|150|160|180|200)\b(?!\s*(?:€|eur))/.exec(all);
        if (!dims.w && match) size.w = Number(match[1]) + 6;
    },
    build: ({ w, d, h, features, box, mainMat, accentMat, whiteMat }) => {
        const baseH = features.storage ? 0.36 : 0.28;
        const mattH = 0.22;
        box(w, h, 0.09, 0, h / 2, -d / 2 + 0.045, mainMat, 0.035);
        box(w, baseH, d - 0.09, 0, baseH / 2, 0.045, features.storage ? mainMat : MATS.oakWood, 0.015);
        box(w - 0.04, mattH, d - 0.13, 0, baseH + mattH / 2, 0.045, whiteMat, 0.06);
        const coverD = (d - 0.14) * 0.62;
        box(w - 0.025, 0.05, coverD, 0, baseH + mattH + 0.005, d / 2 - coverD / 2 - 0.03, accentMat, 0.02);
        const pillows = w >= 1.3 ? 2 : 1;
        for (let i = 0; i < pillows; i++) {
            const pw = (w - 0.12) / pillows;
            box(pw - 0.08, 0.12, 0.36, -(w - 0.12) / 2 + pw * i + pw / 2, baseH + mattH + 0.04, -d / 2 + 0.32, whiteMat, 0.055);
        }
    }
});
