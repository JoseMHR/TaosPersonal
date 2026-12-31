// Cama Nido (diván): 220,7 × 110,5 cm cerrada; al abrir crece 94 cm
registerAsset({
    type: 'trundle_bed',
    label: 'Cama Nido (diván)',
    size: [220.7, 110.5, 86], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 79,
    upholstered: true,
    pinBackOnFlip: true,
    flipActionLabel: '↕ Abrir / cerrar cama nido',
    flipTo: 'trundle_bed_open',
    sideLabel: 'Cerrada (110,5 cm)',
    flipToast: '🛏️ Cama nido abierta: la silla se aparta junto al armario',
    returnsChairs: true,
    keywords: ['cama nido', 'divan nido', 'divan cama'],
    catalog: [
        { tplId: 'trundle_bed_1', name: 'Cama Nido (diván)', category: 'Dormitorio', order: 87, color: '#f5f5f2', price: 299 }
    ],
    build: buildTrundleBed
});
