// Escritorio Elevable Eléctrico (de pie): recorrido real 71-117 cm
registerAsset({
    type: 'standing_desk_up',
    label: 'Escritorio Elevable Eléctrico (de pie)',
    size: [160, 75, 117], // ancho, fondo, altura del tablero en cm
    room: 'dorm3',
    baseY: 0,
    order: 122,
    isTable: true,
    heightOnFlip: true,
    flipActionLabel: '↕ Subir / bajar escritorio',
    hidden: true,
    foldsOnLoad: true,
    flipTo: 'standing_desk',
    sideLabel: 'De pie (117 cm)',
    flipToast: '⬇️ Escritorio bajado a 75 cm',
    build: buildStandingDesk
});
