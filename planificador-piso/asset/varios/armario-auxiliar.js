// Armario Auxiliar / Almacenaje
registerAsset({
    type: 'storage_cabinet',
    label: 'Armario Auxiliar / Almacenaje',
    size: [85, 45, 170], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 210,
    canHaveMirror: true,
    tall: true,
    match: [
        [/arcon|baul|mueble auxiliar|almacenaje/, 380]
    ],
    catalog: [
        { tplId: 'out_cab', name: 'Armario Almacenaje Terraza', category: 'Terraza', order: 160, size: [85, 45, 168], room: 'terraza', color: '#cbd5e1', price: 149 }
    ],
    build: plainUnlessDetailed(cabinetBuilder(0, 2, 0.06))
});
