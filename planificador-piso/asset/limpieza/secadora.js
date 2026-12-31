// Secadora
registerAsset({
    type: 'dryer',
    label: 'Secadora',
    size: [60, 60, 85], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1160,
    match: [
        [/secadora/, 5]
    ],
    catalog: [
        { tplId: 'dryer_1', name: 'Secadora', category: 'Limpieza', order: 1160, color: '#f5f5f2', price: 399 }
    ],
    build({ g, w, d, h, box, whiteMat, chromeMat, screenMat, mainMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.015);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(w * 0.28, 0.035, 12, 36), whiteMat);
        ring.position.set(0, h * 0.44, d / 2 + 0.012);
        const door = new THREE.Mesh(new THREE.CircleGeometry(w * 0.26, 36), screenMat);
        door.position.set(0, h * 0.44, d / 2 + 0.01);
        g.add(ring, door);
        box(w * 0.3, 0.06, 0.012, w * 0.2, h * 0.88, d / 2 + 0.005, screenMat);
        for (let i = 0; i < 5; i++) box(w * 0.5, 0.006, 0.006, 0, 0.04 + i * 0.016, d / 2 + 0.003, chromeMat);
    }
});
