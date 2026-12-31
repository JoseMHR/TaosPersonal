// Sofá Cama Chaise Longue (derecha)
registerAsset({
    type: 'sofabed_right',
    label: 'Sofá Cama Chaise Longue (derecha)',
    size: [255, 158, 86], // ancho, fondo cerrado, alto en cm
    room: 'salon',
    baseY: 0,
    order: 25,
    upholstered: true,
    pinBackOnFlip: true,
    flipTo: 'sofabed_right_open',
    mirrorTo: 'sofabed_left',
    sideLabel: 'Sofá · chaise derecha',
    flipActionLabel: '↕ Abrir como cama / cerrar',
    flipToast: '🛏️ Abierto como cama de matrimonio (227 × 160 cm)',
    footprint: ({ w, d }) => chaiseFootprint(w, d, 1),
    keywords: ['sofa cama chaise', 'chaise longue cama', 'sofa cama rinconera'],
    catalog: [
        { tplId: 'sofabed_1', name: 'Sofá Cama Chaise Longue 255 cm', category: 'Salón', order: 11, color: '#8b9099', price: 1199 }
    ],
    build: chaiseBuilder(1)
});
