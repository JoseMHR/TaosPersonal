// Mesita de Noche (básica)
registerAsset({
    type: 'cabinet',
    label: 'Mesita de Noche (básica)',
    size: [40, 35, 50], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 430,
    hidden: true,
    catalog: [
        { tplId: 'nightstand', name: 'Mesita de Noche 40 cm', category: 'Dormitorio', order: 100, color: '#caa577', price: 69 }
    ],
    build: plainUnlessDetailed(cabinetBuilder(1, 0, 0.06))
});
