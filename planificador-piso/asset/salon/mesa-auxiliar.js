// Mesa Auxiliar Redonda
registerAsset({
    type: 'side_table',
    label: 'Mesa Auxiliar Redonda',
    size: [45, 45, 55], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1550,
    isTable: true,
    match: [
        [/mesa (auxiliar|nido|lateral|de apoyo)/, 5]
    ],
    catalog: [
        { tplId: 'side_table_1', name: 'Mesa Auxiliar Redonda', category: 'Salón', order: 1550, color: '#b98d5c', price: 35 }
    ],
    build({ w, h, cyl, mainMat, legMat }) {
        cyl(w / 2, w / 2, 0.03, 0, h - 0.015, 0, mainMat);
        cyl(0.022, 0.022, h - 0.05, 0, (h - 0.03) / 2, 0, legMat);
        cyl(w * 0.34, w * 0.36, 0.02, 0, 0.01, 0, legMat);
    }
});
