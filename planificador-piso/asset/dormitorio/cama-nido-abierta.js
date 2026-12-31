// Cama Nido (abierta): 220,7 × 110,5 cm cerrada; al abrir crece 94 cm
registerAsset({
    type: 'trundle_bed_open',
    label: 'Cama Nido (abierta)',
    size: [220.7, 204.5, 86], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 79.5,
    upholstered: true,
    pinBackOnFlip: true,
    flipActionLabel: '↕ Abrir / cerrar cama nido',
    hidden: true,
    foldsOnLoad: true,
    tucksUnder: true,
    flipTo: 'trundle_bed',
    sideLabel: 'Abierta (204,5 cm)',
    flipToast: '🛋️ Cama nido recogida: la silla vuelve a su sitio',
    // Huella: el diván completo y, delante, la cama de abajo (200 cm, centrada)
    footprint: ({ w, d }) => [[0, -d / 2 + 0.5525, w, 1.105], [0, d / 2 - 0.47, 2.0, 0.94]],
    // Dónde se aparta la silla: [a lo largo desde el centro, distancia desde el respaldo] en metros
    chairSpot: [-1.374, 1.475],
    build(ctx) {
        buildTrundleBed({ ...ctx, d: 1.105, offsetZ: -(ctx.d - 1.105) / 2 });
        const { d, box, accentMat, whiteMat, legMat } = ctx;
        const z = d / 2 - 0.47;
        box(2.0, 0.08, 0.93, 0, 0.14, z, legMat, 0.01);
        box(1.96, 0.16, 0.9, 0, 0.26, z, whiteMat, 0.05);
        box(1.3, 0.03, 0.92, 0.32, 0.35, z, accentMat, 0.012);
        [-0.95, 0.95].forEach((x) => box(0.04, 0.1, 0.04, x, 0.05, d / 2 - 0.05, legMat));
    }
});
