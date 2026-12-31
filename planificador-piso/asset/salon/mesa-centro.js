// Mesa de Centro
registerAsset({
    type: 'coffee_table',
    label: 'Mesa de Centro',
    size: [100, 60, 42], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 220,
    isTable: true,
    match: [
        [/mesa (de )?centro|mesa (de )?cafe|mesa baja|mesita (baja|de centro|auxiliar)/, 210]
    ],
    catalog: [
        { tplId: 'coffee', name: 'Mesa de Centro 100×60', category: 'Salón', order: 230, color: '#b98d5c', price: 99 }
    ],
    build: ({ w, d, h, features, box, cyl, addLegs, mainMat }) => {
        if (features.round) {
            const r = Math.min(w, d) / 2;
            cyl(r, r, 0.035, 0, h - 0.018, 0);
            cyl(0.03, 0.03, h - 0.05, 0, (h - 0.05) / 2, 0);
            cyl(r * 0.6, r * 0.65, 0.02, 0, 0.01, 0);
            return;
        }
        box(w, 0.04, d, 0, h - 0.02, 0, mainMat, 0.008);
        box(w - 0.10, 0.022, d - 0.10, 0, h * 0.35, 0, mainMat);
        addLegs(h - 0.04, 0.045, 0.022);
    }
});
