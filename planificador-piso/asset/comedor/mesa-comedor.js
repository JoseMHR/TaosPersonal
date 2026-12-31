// Mesa de Comedor
registerAsset({
    type: 'dining_table',
    label: 'Mesa de Comedor',
    size: [140, 85, 75], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 230,
    isTable: true,
    match: [
        [/mesa (de )?(comedor|cocina)|mesa extensible/, 220]
    ],
    catalog: [
        { tplId: 'dining_140', name: 'Mesa de Comedor 140×85', category: 'Comedor', order: 3060, color: '#b98d5c', price: 199 }
    ],
    build: ({ w, d, h, features, box, cyl, addLegs, mainMat }) => {
        if (features.round) {
            const r = Math.min(w, d) / 2;
            cyl(r, r, 0.04, 0, h - 0.02, 0);
            cyl(0.05, 0.05, h - 0.06, 0, (h - 0.06) / 2, 0);
            cyl(r * 0.5, r * 0.55, 0.03, 0, 0.015, 0);
            return;
        }
        box(w, 0.045, d, 0, h - 0.022, 0, mainMat, 0.008);
        addLegs(h - 0.045, 0.08, 0.032);
    }
});
