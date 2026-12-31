// Consola de Recibidor
registerAsset({
    type: 'console_table',
    label: 'Consola de Recibidor',
    size: [90, 30, 80], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1400,
    match: [
        [/(consola|mueble) (de |para )?(el )?(recibidor|entrada)|\brecibidor\b/, 5]
    ],
    catalog: [
        { tplId: 'console_table_1', name: 'Consola de Recibidor', category: 'Entrada', order: 1400, color: '#b98d5c', price: 89 }
    ],
    build({ w, d, h, box, addLegs, mainMat, chromeMat }) {
        addLegs(h - 0.14, 0.04, 0.018);
        box(w, 0.12, d, 0, h - 0.08, 0, mainMat, 0.006);
        box(w + 0.02, 0.022, d + 0.01, 0, h - 0.011, 0, MATS.oakWood, 0.004);
        [-1, 1].forEach((s) => box(0.1, 0.012, 0.018, s * w * 0.24, h - 0.08, d / 2 + 0.01, chromeMat));
    }
});
