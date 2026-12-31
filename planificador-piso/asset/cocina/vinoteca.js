// Vinoteca
registerAsset({
    type: 'wine_cooler',
    label: 'Vinoteca',
    size: [30, 57, 82], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1250,
    match: [
        [/vinoteca|enfriador de vino/, 5]
    ],
    catalog: [
        { tplId: 'wine_cooler_1', name: 'Vinoteca', category: 'Cocina', order: 1250, color: '#1f2329', price: 199 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, screenMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        box(w - 0.06, h - 0.14, 0.008, 0, h / 2, d / 2 + 0.004, screenMat);
        for (let i = 0; i < 5; i++) {
            box(w - 0.07, 0.008, 0.008, 0, 0.14 + i * (h - 0.26) / 4, d / 2 + 0.01, chromeMat);
            [-0.06, 0.06].forEach((x) => cyl(0.028, 0.028, 0.008, x, 0.17 + i * (h - 0.26) / 4, d / 2 + 0.01, chromeMat).rotation.x = Math.PI / 2);
        }
    }
});
