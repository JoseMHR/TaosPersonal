// Fuente de Agua Decorativa (sobremesa)
registerAsset({
    type: 'tabletop_fountain',
    label: 'Fuente de Agua Decorativa',
    size: [30, 20, 34], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 80,
    order: 1950,
    keywords: ['fuente decorativa', 'fuente zen', 'fuente feng shui', 'fuente de sobremesa', 'fuente de interior'],
    catalog: [
        { tplId: 'fountain_1', name: 'Fuente de Agua Decorativa', category: 'Decoración', order: 1950, color: '#8a8580', price: 39 }
    ],
    build({ g, w, d, h, box, cyl, mainMat }) {
        const water = new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.7, roughness: 0.05 });
        box(w, h * 0.18, d, 0, h * 0.09, 0, mainMat, 0.018);
        box(w - 0.035, 0.006, d - 0.035, 0, h * 0.18, 0, water);
        box(w * 0.62, h * 0.82, 0.03, 0, h * 0.59, -d / 2 + 0.025, mainMat, 0.012);
        // Lámina de agua, tres cuencos en cascada y piedras
        box(w * 0.4, h * 0.6, 0.004, 0, h * 0.5, -d / 2 + 0.043, water);
        [[-0.05, 0.72], [0.045, 0.52], [-0.02, 0.33]].forEach(([x, k]) => {
            cyl(w * 0.14, w * 0.08, h * 0.07, x, h * k, 0, mainMat);
            cyl(w * 0.12, w * 0.12, 0.004, x, h * k + h * 0.036, 0, water);
        });
        [-0.09, -0.04, 0.07, 0.1].forEach((x, i) => {
            const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.014 + (i % 2) * 0.006), mainMat);
            stone.position.set(x * w / 0.3, h * 0.19, d * 0.25);
            g.add(stone);
        });
    }
});
