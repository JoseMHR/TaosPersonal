// Alfombra
registerAsset({
    type: 'rug',
    label: 'Alfombra',
    size: [200, 150, 2], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 330,
    upholstered: true,
    ignoreCollision: true,
    match: [
        [/alfombra/, 310]
    ],
    catalog: [
        { tplId: 'rug_vr', name: 'Alfombra Salón Suave', category: 'Salón', order: 40, size: [200, 160, 1.5], color: '#dfd9ce', price: 129 }
    ],
    adjustSize(size) {
        if (size.h > 10) size.h = 2;
    },
    build({ g, w, d, color }) {
        const rug = new THREE.Mesh(new THREE.BoxGeometry(w, 0.014, d), new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.95 }));
        rug.position.y = 0.008;
        rug.receiveShadow = true;
        g.add(rug);
    }
});
