// Lavadora / Secadora
registerAsset({
    type: 'washing_machine',
    label: 'Lavadora / Secadora',
    size: [60, 60, 85], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 370,
    match: [
        [/lavadora|secadora|lavavajillas/, 340]
    ],
    catalog: [
        { tplId: 'washer', name: 'Lavadora 8 kg', category: 'Limpieza', order: 3090, color: '#f5f5f2', price: 349 }
    ],
    build: ({ w, d, h, box, whiteMat, chromeMat, screenMat, g }) => {
        box(w, h, d, 0, h / 2, 0, whiteMat, 0.015);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(w * 0.28, 0.022, 12, 36), chromeMat);
        ring.position.set(0, h * 0.44, d / 2 + 0.012);
        const glass = new THREE.Mesh(new THREE.CircleGeometry(w * 0.27, 36), screenMat);
        glass.position.set(0, h * 0.44, d / 2 + 0.008);
        g.add(ring, glass);
        box(w * 0.3, 0.06, 0.012, w * 0.2, h * 0.88, d / 2 + 0.005, screenMat);
    }
});
