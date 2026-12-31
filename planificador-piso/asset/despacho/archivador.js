// Archivador / Cajonera con Ruedas
registerAsset({
    type: 'filing_cabinet',
    label: 'Archivador / Cajonera con Ruedas',
    size: [40, 50, 62], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 1570,
    match: [
        [/archivador|cajonera (con ruedas|de oficina)|\bbuck\b/, 5]
    ],
    catalog: [
        { tplId: 'filing_cabinet_1', name: 'Archivador / Cajonera con Ruedas', category: 'Despacho', order: 1570, color: '#c9ccd1', price: 69 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, legMat }) {
        box(w, h - 0.06, d, 0, 0.06 + (h - 0.06) / 2, 0, mainMat, 0.008);
        for (let i = 0; i < 3; i++) {
            const y = 0.06 + (i + 0.5) * (h - 0.06) / 3;
            box(w - 0.025, (h - 0.06) / 3 - 0.012, 0.012, 0, y, d / 2 + 0.004, mainMat, 0.003);
            box(w * 0.34, 0.014, 0.018, 0, y + 0.04, d / 2 + 0.018, chromeMat);
        }
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => cyl(0.028, 0.028, 0.025, sx * w * 0.38, 0.028, sz * d * 0.38, legMat).rotation.z = Math.PI / 2));
    }
});
