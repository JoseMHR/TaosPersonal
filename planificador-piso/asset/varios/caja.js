// Otro Módulo / Caja
registerAsset({
    type: 'appliance',
    label: 'Otro Módulo / Caja',
    size: [60, 40, 60], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 420,
    build: (ctx) => {
        plainBox(ctx);
    }
});
