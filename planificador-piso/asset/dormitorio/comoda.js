// Cómoda / Cajonera
registerAsset({
    type: 'drawer_chest',
    label: 'Cómoda / Cajonera',
    size: [80, 45, 95], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 90,
    tall: true,
    match: [
        [/comoda|cajonera|sinfonier|chifonier/, 100]
    ],
    catalog: [
        { tplId: 'chest', name: 'Cómoda 4 Cajones', category: 'Dormitorio', order: 260, color: '#f5f5f2', price: 119 }
    ],
    build: cabinetBuilder(4, 0, 0.07)
});
