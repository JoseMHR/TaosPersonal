// Armario Ropero
registerAsset({
    type: 'wardrobe',
    label: 'Armario Ropero',
    size: [150, 55, 200], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 100,
    canHaveMirror: true,
    tall: true,
    match: [
        [/armario|ropero/, 110]
    ],
    catalog: [
        { tplId: 'wardrobe3', name: 'Armario 3 Puertas 150', category: 'Dormitorio', order: 270, color: '#f5f5f2', price: 249 }
    ],
    build: (ctx) => {
        const { w, d, h, features, box, mainMat } = ctx;
        const doors = features.doors || Math.max(2, Math.round(w / 0.5));
        box(w, h, d, 0, h / 2, 0, mainMat, 0.006);
        if (features.drawers) {
            addFronts(ctx, 0.07, 0.45, features.drawers, 0);
            addFronts(ctx, 0.46, h - 0.03, 0, doors);
        } else {
            addFronts(ctx, 0.07, h - 0.03, 0, doors);
        }
    }
});
