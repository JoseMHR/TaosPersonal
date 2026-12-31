// Jarrón con Flores Secas
registerAsset({
    type: 'vase',
    label: 'Jarrón con Flores Secas',
    size: [28, 28, 65], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1470,
    match: [
        [/\bjarron\b|florero/, 5]
    ],
    catalog: [
        { tplId: 'vase_1', name: 'Jarrón con Flores Secas', category: 'Decoración', order: 1470, color: '#bd6f50', price: 29 }
    ],
    build({ g, w, h, cyl, mainMat }) {
        cyl(w * 0.18, w * 0.34, h * 0.5, 0, h * 0.25, 0, mainMat);
        const dry = new THREE.MeshStandardMaterial({ color: 0xd2b48c, roughness: 0.9 });
        for (let i = 0; i < 7; i++) {
            const a = (i / 7) * Math.PI * 2;
            const stem = cyl(0.004, 0.004, h * 0.45, Math.cos(a) * w * 0.14, h * 0.7, Math.sin(a) * w * 0.14, dry);
            stem.rotation.set(Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3);
            const tip = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), dry);
            tip.position.set(Math.cos(a) * w * 0.3, h * 0.92, Math.sin(a) * w * 0.3);
            g.add(tip);
        }
    }
});
