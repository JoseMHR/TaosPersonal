// Rascador para Gato
registerAsset({
    type: 'cat_tree',
    label: 'Rascador para Gato',
    size: [50, 50, 120], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1630,
    match: [
        [/rascador/, 5]
    ],
    catalog: [
        { tplId: 'cat_tree_1', name: 'Rascador para Gato', category: 'Mascotas', order: 1630, color: '#d8cab3', price: 49 }
    ],
    build({ w, d, h, box, cyl, mainMat, accentMat }) {
        const rope = new THREE.MeshStandardMaterial({ color: 0xc9a06c, roughness: 1 });
        box(w, 0.05, d, 0, 0.025, 0, mainMat, 0.015);
        cyl(0.05, 0.05, h - 0.05, -w * 0.2, h / 2, -d * 0.2, rope);
        cyl(0.05, 0.05, h * 0.5, w * 0.22, h * 0.27, d * 0.2, rope);
        box(w * 0.55, 0.04, d * 0.55, w * 0.18, h * 0.54, d * 0.16, accentMat, 0.015);
        box(w * 0.6, 0.08, d * 0.6, -w * 0.18, h - 0.04, -d * 0.18, mainMat, 0.035);
    }
});
