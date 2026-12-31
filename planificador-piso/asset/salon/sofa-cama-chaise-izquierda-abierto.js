// Sofá Cama Chaise Longue (izquierda, abierto)
registerAsset({
    type: 'sofabed_left_open',
    label: 'Sofá Cama Chaise Longue (izquierda, abierto)',
    size: [255, 180, 86], // ancho, fondo abierto, alto en cm
    room: 'salon',
    baseY: 0,
    order: 28,
    upholstered: true,
    pinBackOnFlip: true,
    flipTo: 'sofabed_left',
    mirrorTo: 'sofabed_right_open',
    sideLabel: 'Cama · chaise izquierda',
    flipActionLabel: '↕ Abrir como cama / cerrar',
    flipToast: '🛋️ Recogido como sofá',
    hidden: true,
    foldsOnLoad: true,
    build: buildSofaBedOpen
});
