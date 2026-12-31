// Aparador / Buffet
registerAsset({
    type: 'sideboard',
    label: 'Aparador / Buffet',
    size: [160, 40, 75], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 190,
    tall: true,
    match: [
        [/aparador|buffet|vitrina|alacena/, 190]
    ],
    catalog: [
        { tplId: 'sideboard', name: 'Aparador 3 Puertas 160', category: 'Salón', order: 240, color: '#b98d5c', price: 219 }
    ],
    build: cabinetBuilder(2, 3, 0.14)
});
