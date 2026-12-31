// Carrito Auxiliar de Cocina
registerAsset({
    type: 'kitchen_cart',
    label: 'Carrito Auxiliar de Cocina',
    size: [65, 40, 88], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1230,
    match: [
        [/carrito|camarera (de )?cocina/, 5]
    ],
    catalog: [
        { tplId: 'kitchen_cart_1', name: 'Carrito Auxiliar de Cocina', category: 'Cocina', order: 1230, color: '#f5f5f2', price: 69 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, legMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => {
            box(0.028, h - 0.07, 0.028, sx * (w / 2 - 0.02), 0.07 + (h - 0.07) / 2, sz * (d / 2 - 0.02), chromeMat);
            cyl(0.033, 0.033, 0.03, sx * (w / 2 - 0.02), 0.033, sz * (d / 2 - 0.02), legMat).rotation.z = Math.PI / 2;
        }));
        [0.2, 0.55].forEach((k) => box(w, 0.025, d, 0, h * k, 0, mainMat, 0.005));
        box(w, 0.035, d, 0, h - 0.018, 0, MATS.oakWood, 0.006);
    }
});
