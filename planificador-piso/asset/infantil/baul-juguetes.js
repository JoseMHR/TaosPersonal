// Baúl de Juguetes
registerAsset({
    type: 'toy_box',
    label: 'Baúl de Juguetes',
    size: [70, 40, 45], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 1610,
    match: [
        [/(baul|caja|arcon|cesto) (de |para )?(los )?juguetes|juguetero/, 5]
    ],
    catalog: [
        { tplId: 'toy_box_1', name: 'Baúl de Juguetes', category: 'Infantil', order: 1610, color: '#a9c6dd', price: 39 }
    ],
    build({ g, w, d, h, box, mainMat, accentMat }) {
        box(w, h * 0.78, d, 0, h * 0.39, 0, mainMat, 0.04);
        ['#a93a36', '#e5c04a', '#5f8a6a'].forEach((tone, i) => {
            const toy = new THREE.Mesh(new THREE.SphereGeometry(h * 0.16, 14, 10), new THREE.MeshStandardMaterial({ color: tone, roughness: 0.5 }));
            toy.position.set(-w * 0.25 + i * w * 0.25, h * 0.84, 0);
            g.add(toy);
        });
        box(w * 0.3, 0.04, 0.012, 0, h * 0.6, d / 2, accentMat);
    }
});
