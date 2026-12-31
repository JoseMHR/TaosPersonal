// Armario de Pared (altillo)
registerAsset({
    type: 'wall_cabinet',
    label: 'Armario de Pared (altillo)',
    size: [120, 35, 60], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 170,
    order: 1931,
    keywords: ['armario de pared', 'mueble de pared', 'armario colgante', 'altillo', 'modulo colgante'],
    catalog: [
        { tplId: 'wall_cabinet_1', name: 'Armario de Pared (altillo)', category: 'Salón', order: 1931, color: '#f5f5f2', price: 79 }
    ],
    build(ctx) {
        const { w, d, h, box, mainMat } = ctx;
        box(w, h, d, 0, h / 2, 0, mainMat, 0.006);
        addFronts(ctx, 0.015, h - 0.015, 0, Math.max(1, Math.round(w / 0.55)));
    }
});
