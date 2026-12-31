// Silla Auxiliar
registerAsset({
    type: 'chair',
    label: 'Silla Auxiliar',
    size: [46, 48, 82], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 270,
    tucksUnder: true,
    catalog: [
        { tplId: 'din_chair', name: 'Silla Comedor Tapizada (Opcional)', category: 'Comedor', order: 200, color: '#b8bec6', price: 59 }
    ],
    build: (ctx) => {
        simpleSeat(ctx, ctx.h < 0.74);
    }
});
