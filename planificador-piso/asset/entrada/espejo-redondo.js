// Espejo Redondo de Pared
registerAsset({
    type: 'round_mirror',
    label: 'Espejo Redondo de Pared',
    size: [70, 4, 70], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 125,
    order: 1951,
    keywords: ['espejo redondo', 'espejo circular'],
    catalog: [
        { tplId: 'round_mirror_1', name: 'Espejo Redondo 70 cm', category: 'Decoración', order: 1951, color: '#c2a25a', price: 45 }
    ],
    build({ w, d, h, cyl, mainMat }) {
        const r = Math.min(w, h) / 2;
        cyl(r, r, d, 0, h / 2, 0, mainMat).rotation.x = Math.PI / 2;
        const glass = new THREE.MeshStandardMaterial({ color: 0xcfdde6, roughness: 0.12, metalness: 0.25, emissive: 0x3a4650 });
        cyl(r - 0.022, r - 0.022, 0.004, 0, h / 2, d / 2 + 0.002, glass).rotation.x = Math.PI / 2;
    }
});
