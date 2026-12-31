// Papelera de Baño / Oficina
registerAsset({
    type: 'waste_bin',
    label: 'Papelera de Baño / Oficina',
    size: [22, 22, 30], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 0,
    order: 1070,
    match: [
        [/papelera/, 5]
    ],
    catalog: [
        { tplId: 'waste_bin_1', name: 'Papelera de Baño / Oficina', category: 'Baño', order: 1070, color: '#c4cad0', price: 14 }
    ],
    build({ w, h, cyl, mainMat, chromeMat }) {
        cyl(w / 2, w * 0.45, h - 0.02, 0, (h - 0.02) / 2, 0, mainMat);
        cyl(w / 2 + 0.005, w / 2 + 0.005, 0.02, 0, h - 0.01, 0, chromeMat);
    }
});
