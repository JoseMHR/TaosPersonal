// Frutero
registerAsset({
    type: 'fruit_bowl',
    label: 'Frutero',
    size: [30, 30, 16], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1220,
    match: [
        [/frutero/, 5]
    ],
    catalog: [
        { tplId: 'fruit_bowl_1', name: 'Frutero', category: 'Cocina', order: 1220, color: '#f1e9d8', price: 18 }
    ],
    build({ g, w, h, cyl, mainMat }) {
        cyl(w / 2, w * 0.28, h * 0.45, 0, h * 0.225, 0, mainMat);
        [['#d9803a', -0.06, -0.03], ['#a93a36', 0.05, -0.05], ['#e5c04a', 0.02, 0.06], ['#5f8a6a', -0.04, 0.05], ['#d9803a', 0.07, 0.03]].forEach(([tone, x, z], i) => {
            const fruit = new THREE.Mesh(new THREE.SphereGeometry(h * 0.27, 14, 10), new THREE.MeshStandardMaterial({ color: tone, roughness: 0.6 }));
            fruit.position.set(x * w / 0.3, h * (i < 4 ? 0.58 : 0.72), z * w / 0.3);
            fruit.castShadow = true;
            g.add(fruit);
        });
    }
});
