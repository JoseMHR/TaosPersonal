// Sofá Cama Chaise Longue (derecha, abierto)
registerAsset({
    type: 'sofabed_right_open',
    label: 'Sofá Cama Chaise Longue (derecha, abierto)',
    size: [255, 180, 86], // ancho, fondo abierto, alto en cm
    room: 'salon',
    baseY: 0,
    order: 26,
    upholstered: true,
    pinBackOnFlip: true,
    flipTo: 'sofabed_right',
    mirrorTo: 'sofabed_left_open',
    sideLabel: 'Cama · chaise derecha',
    flipActionLabel: '↕ Abrir como cama / cerrar',
    flipToast: '🛋️ Recogido como sofá',
    hidden: true,
    foldsOnLoad: true,
    build: buildSofaBedOpen
});
