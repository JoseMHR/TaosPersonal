// Zapatero
registerAsset({
    type: 'shoe_cabinet',
    label: 'Zapatero',
    size: [75, 25, 100], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 200,
    canHaveMirror: true,
    tall: true,
    match: [
        [/zapatero/, 200]
    ],
    catalog: [
        { tplId: 'shoes_75', name: 'Zapatero 3 Puertas', category: 'Entrada', order: 3100, color: '#f5f5f2', price: 69 }
    ],
    build: cabinetBuilder(0, 3, 0.05)
});
