// Mesa Redonda
registerAsset({
    type: 'table_round',
    label: 'Mesa Redonda',
    size: [90, 90, 75], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 250,
    isTable: true,
    match: [
        [/mesa redonda/, 230]
    ],
    catalog: [
        { tplId: 'round_90', name: 'Mesa Redonda 90 cm', category: 'Comedor', order: 3070, color: '#f5f5f2', price: 129 }
    ],
    build({ g, w, d, h, mainMat, addLegs }) {
        const r = Math.min(w, d) / 2;
        const top = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.036, 26), mainMat);
        top.position.y = h - 0.018;
        g.add(top);
        addLegs(h - 0.036, r * 0.35, 0.018);
    }
});
