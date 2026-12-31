// Columna de Baño
registerAsset({
    type: 'bathroom_column',
    label: 'Columna de Baño',
    size: [35, 30, 170], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 0,
    order: 1010,
    match: [
        [/(columna|mueble|armario) (auxiliar )?(de |para )?(el )?bano/, 5]
    ],
    catalog: [
        { tplId: 'bathroom_column_1', name: 'Columna de Baño', category: 'Baño', order: 1010, color: '#f5f5f2', price: 89 }
    ],
    build({ w, d, h, box, mainMat, legMat, chromeMat }) {
        box(w, h - 0.05, d, 0, 0.05 + (h - 0.05) / 2, 0, mainMat, 0.006);
        box(w - 0.04, 0.05, d - 0.04, 0, 0.025, 0, legMat);
        [0.36, 0.70].forEach((k) => box(w - 0.02, 0.008, 0.008, 0, h * k, d / 2, legMat));
        [0.20, 0.53, 0.85].forEach((k) => box(0.012, 0.09, 0.018, w * 0.34, h * k, d / 2 + 0.01, chromeMat));
    }
});
