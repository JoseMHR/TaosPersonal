// Lámpara de Mesa
registerAsset({
    type: 'table_lamp',
    label: 'Lámpara de Mesa',
    size: [28, 28, 45], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 75,
    order: 310,
    match: [
        [/lampara (de )?(mesa|sobremesa|mesilla)|flexo/, 280]
    ],
    catalog: [
        { tplId: 'lamp_table', name: 'Lámpara de Mesilla', category: 'Dormitorio', order: 3040, color: '#f1e9d8', price: 25 }
    ],
    build: lampBuilder
});
