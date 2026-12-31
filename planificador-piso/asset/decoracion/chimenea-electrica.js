// Chimenea Eléctrica
registerAsset({
    type: 'electric_fireplace',
    label: 'Chimenea Eléctrica',
    size: [110, 24, 75], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1480,
    match: [
        [/chimenea/, 5]
    ],
    catalog: [
        { tplId: 'electric_fireplace_1', name: 'Chimenea Eléctrica', category: 'Decoración', order: 1480, color: '#f5f5f2', price: 249 }
    ],
    build({ g, w, d, h, box, mainMat, screenMat }) {
        box(w, h - 0.05, d - 0.03, 0, (h - 0.05) / 2, -0.015, mainMat, 0.008);
        box(w + 0.04, 0.05, d, 0, h - 0.025, 0, MATS.oakWood, 0.006);
        box(w * 0.62, h * 0.5, 0.012, 0, h * 0.4, d / 2 - 0.03, screenMat);
        for (let i = 0; i < 7; i++) {
            const flame = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.09 + (i % 3) * 0.045, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffb020 : 0xff6a1a }));
            flame.position.set(-w * 0.22 + i * w * 0.073, h * 0.22 + (i % 3) * 0.02, d / 2 - 0.02);
            g.add(flame);
        }
    }
});
