// Taburete Isla / Barra
registerAsset({
    type: 'stool',
    label: 'Taburete Isla / Barra',
    size: [40, 40, 66], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 280,
    tucksUnder: true,
    match: [
        [/taburete/, 250]
    ],
    catalog: [
        { tplId: 'stool_isl', name: 'Taburete Isla Breakfast', category: 'Cocina', order: 140, color: '#cbd2d9', price: 79 }
    ],
    build: (ctx) => {
        simpleSeat(ctx, true);
    }
});
