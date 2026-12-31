// Lámpara de Pie
registerAsset({
    type: 'floor_lamp',
    label: 'Lámpara de Pie',
    size: [40, 40, 160], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 300,
    match: [
        [/lampara/, 290]
    ],
    catalog: [
        { tplId: 'lamp', name: 'Lámpara de Pie', category: 'Salón', order: 250, color: '#f1e9d8', price: 49 }
    ],
    build: lampBuilder
});
