// Mesa y 2 Sillas Plegables
registerAsset({
    type: 'bistro_set',
    label: 'Mesa y 2 Sillas Plegables',
    size: [130, 62, 80], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1700,
    match: [
        [/conjunto (bistro|balcon)|set de balcon|sillas plegables/, 5]
    ],
    catalog: [
        { tplId: 'bistro_set_1', name: 'Mesa y 2 Sillas Plegables', category: 'Terraza', order: 1700, color: '#41454d', price: 99 }
    ],
    build({ w, d, h, box, cyl, mainMat, legMat }) {
        cyl(0.3, 0.3, 0.025, 0, 0.71, 0, mainMat);
        cyl(0.022, 0.022, 0.68, 0, 0.36, 0, legMat);
        cyl(0.2, 0.22, 0.025, 0, 0.012, 0, legMat);
        [-1, 1].forEach((s) => {
            const x = s * (w / 2 - 0.2);
            box(0.36, 0.025, 0.36, x, 0.45, 0, mainMat, 0.008);
            [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.022, 0.45, 0.022, x + sx * 0.16, 0.225, sz * 0.16, legMat)));
            box(0.025, 0.24, 0.34, s * (w / 2 - 0.02), h - 0.12, 0, mainMat, 0.008);
            [-1, 1].forEach((sz) => box(0.022, h - 0.45, 0.022, s * (w / 2 - 0.02), 0.45 + (h - 0.45) / 2, sz * 0.16, legMat));
        });
    }
});
