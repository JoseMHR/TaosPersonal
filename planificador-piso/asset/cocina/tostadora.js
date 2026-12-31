// Tostadora
registerAsset({
    type: 'toaster',
    label: 'Tostadora',
    size: [28, 19, 20], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 400,
    match: [
        [/tostadora|tostador\b/, 370]
    ],
    catalog: [
        { tplId: 'toaster', name: 'Tostadora Desayuno', category: 'Cocina', order: 120, color: '#e2e8f0', price: 49 }
    ],
    build({ g, w, d, h, mainMat, legMat }) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.88, d), mainMat);
        body.position.y = (h * 0.88) / 2;
        body.castShadow = true;
        [-d * 0.18, d * 0.18].forEach((sz) => {
            const slot = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.015, 0.028), legMat);
            slot.position.set(0, h * 0.89, sz);
            const toast = new THREE.Mesh(new THREE.BoxGeometry(w * 0.58, 0.045, 0.018), new THREE.MeshStandardMaterial({ color: 0xd99b52 }));
            toast.position.set(0, h * 0.94, sz);
            g.add(slot, toast);
        });
        g.add(body);
    }
});
