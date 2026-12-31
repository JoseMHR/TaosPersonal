// Escritorio Elevable Eléctrico: recorrido real 71-117 cm
registerAsset({
    type: 'standing_desk',
    label: 'Escritorio Elevable Eléctrico',
    size: [160, 75, 75], // ancho, fondo, altura del tablero en cm
    room: 'dorm3',
    baseY: 0,
    order: 121,
    isTable: true,
    heightOnFlip: true,
    flipActionLabel: '↕ Subir / bajar escritorio',
    flipTo: 'standing_desk_up',
    sideLabel: 'Sentado (75 cm)',
    flipToast: '⬆️ Escritorio subido a 117 cm',
    keywords: ['elevable', 'regulable en altura', 'sit stand', 'standing desk'],
    catalog: [
        { tplId: 'standing_desk_1', name: 'Escritorio Elevable Eléctrico 160×75', category: 'Despacho', order: 51, color: '#b98d5c', price: 259 }
    ],
    build: buildStandingDesk
});
