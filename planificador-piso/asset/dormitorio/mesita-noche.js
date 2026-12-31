// Mesita de Noche
registerAsset({
    type: 'nightstand',
    label: 'Mesita de Noche',
    size: [45, 38, 52], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 80,
    match: [
        [/mesita (de )?noche|mesa (de )?noche|mesilla/, 90]
    ],
    build: cabinetBuilder(2, 0, 0.12)
});
