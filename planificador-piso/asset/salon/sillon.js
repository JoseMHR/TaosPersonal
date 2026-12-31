// Sillón / Butaca
registerAsset({
    type: 'armchair',
    label: 'Sillón / Butaca',
    size: [82, 82, 92], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 40,
    upholstered: true,
    tucksUnder: true,
    match: [
        [/sillon|butaca/, 50]
    ],
    catalog: [
        { tplId: 'armchair', name: 'Butaca Relax', category: 'Salón', order: 220, color: '#8fa394', price: 199 }
    ],
    build: (ctx) => sofaBuilder(ctx, true)
});
