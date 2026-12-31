// Mesa Rectangular
registerAsset({
    type: 'table_rect',
    label: 'Mesa Rectangular',
    size: [120, 70, 75], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 240,
    isTable: true,
    match: [
        [/\bmesa\b|\bmesita\b|consola/, 240]
    ],
    catalog: [
        { tplId: 'out_table', name: 'Mesita Baja Terraza', category: 'Terraza', order: 180, size: [65, 45, 42], room: 'terraza', color: '#b98d5c', price: 69 },
        { tplId: 'din_table', name: 'Mesa Comedor Cristal 150×85 (Opcional)', category: 'Comedor', order: 190, size: [150, 85, 75], color: '#dff3f8', price: 299, isGlass: true }
    ],
    build({ g, w, d, h, isGlass, mainMat, addLegs }) {
        const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), mainMat);
        top.position.y = h - 0.02;
        top.castShadow = !isGlass;
        g.add(top);
        addLegs(h - 0.04, Math.min(0.07, w * 0.1), 0.022);
    }
});
