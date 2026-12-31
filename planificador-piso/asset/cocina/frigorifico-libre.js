// Frigorífico Combi (exento)
registerAsset({
    type: 'fridge',
    label: 'Frigorífico Combi (exento)',
    size: [60, 66, 186], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1240,
    match: [
        [/frigorifico|nevera|combi no frost/, 5]
    ],
    catalog: [
        { tplId: 'fridge_1', name: 'Frigorífico Combi (exento)', category: 'Cocina', order: 1240, color: '#c4cad0', price: 549 }
    ],
    build({ w, d, h, box, mainMat, legMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.015);
        box(w, 0.008, 0.008, 0, h * 0.37, d / 2, legMat);
        box(0.018, h * 0.28, 0.025, -w * 0.38, h * 0.6, d / 2 + 0.015, chromeMat);
        box(0.018, h * 0.18, 0.025, -w * 0.38, h * 0.22, d / 2 + 0.015, chromeMat);
    }
});
