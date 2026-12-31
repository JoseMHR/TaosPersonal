// Estantería con Baldas
registerAsset({
    type: 'bookshelf',
    label: 'Estantería con Baldas',
    size: [80, 34, 160], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 150,
    tall: true,
    match: [
        [/estanteria|libreria|librero/, 160]
    ],
    catalog: [
        { tplId: 'book_80', name: 'Estantería Despacho 80 cm', category: 'Despacho', order: 70, size: [80, 34, 155], color: '#f4f4f0', price: 89, subdivisions: 4 }
    ],
    build({ g, w, d, h, subdivisions, mainMat }) {
        [-1, 1].forEach((s) => {
            const side = new THREE.Mesh(new THREE.BoxGeometry(0.03, h, d), mainMat);
            side.position.set(s * (w / 2 - 0.015), h / 2, 0);
            side.castShadow = true;
            g.add(side);
        });
        const shelves = Math.max(2, subdivisions || 4);
        for (let i = 0; i <= shelves; i++) {
            const sy = 0.04 + ((h - 0.08) * i) / shelves;
            const sh = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.026, d), mainMat);
            sh.position.y = sy;
            sh.castShadow = true;
            g.add(sh);
        }
    }
});
