// Ventilador de Pie
registerAsset({
    type: 'standing_fan',
    label: 'Ventilador de Pie',
    size: [42, 40, 130], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1270,
    match: [
        [/ventilador/, 5]
    ],
    catalog: [
        { tplId: 'standing_fan_1', name: 'Ventilador de Pie', category: 'Clima', order: 1270, color: '#f3f3ef', price: 45 }
    ],
    build({ g, w, d, h, box, cyl, mainMat, chromeMat }) {
        const r = w / 2 - 0.012;
        cyl(d / 2, d / 2, 0.035, 0, 0.018, 0, mainMat);
        cyl(0.018, 0.018, h - w / 2, 0, (h - w / 2) / 2, -0.02, chromeMat);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 36), mainMat);
        ring.position.set(0, h - w / 2, 0.05);
        g.add(ring);
        for (let i = 0; i < 3; i++) {
            const blade = box(r * 0.9, 0.09, 0.012, 0, h - w / 2, 0.04, mainMat, 0.005);
            blade.geometry.translate(r * 0.45, 0, 0);
            blade.rotation.z = (i * Math.PI * 2) / 3;
        }
        cyl(0.055, 0.055, 0.09, 0, h - w / 2, 0.035, chromeMat).rotation.x = Math.PI / 2;
    }
});
