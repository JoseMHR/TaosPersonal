// Sofá Cama Chaise Longue (izquierda)
registerAsset({
    type: 'sofabed_left',
    label: 'Sofá Cama Chaise Longue (izquierda)',
    size: [255, 158, 86], // ancho, fondo cerrado, alto en cm
    room: 'salon',
    baseY: 0,
    order: 27,
    upholstered: true,
    pinBackOnFlip: true,
    flipTo: 'sofabed_left_open',
    mirrorTo: 'sofabed_right',
    sideLabel: 'Sofá · chaise izquierda',
    flipActionLabel: '↕ Abrir como cama / cerrar',
    flipToast: '🛏️ Abierto como cama de matrimonio (227 × 160 cm)',
    footprint: ({ w, d }) => chaiseFootprint(w, d, -1),
    build: chaiseBuilder(-1)
});
