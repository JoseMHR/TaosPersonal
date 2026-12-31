// Proyector de Techo encendido: proyecta un cielo estrellado sobre el mar en la pared que tenga delante
registerAsset({
    type: 'projector_on',
    label: 'Proyector de Techo (encendido)',
    size: [30, 25, 45], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 205,
    order: 1921,
    hidden: true,
    foldsOnLoad: true,
    ignoreCollision: true,
    flipTo: 'projector',
    sideLabel: 'Encendido',
    flipActionLabel: '▶ Encender / apagar proyector',
    flipToast: '📽️ Proyector apagado',
    build(ctx) {
        buildProjector(ctx);
        addProjection(ctx.g, ctx.d);
    }
});
