// Balda de Pared
registerAsset({
    type: 'wall_shelf',
    label: 'Balda de Pared',
    size: [80, 22, 25], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 150,
    order: 1460,
    match: [
        [/balda (de pared|flotante)|estante (de pared|flotante)|repisa/, 5]
    ],
    catalog: [
        { tplId: 'wall_shelf_1', name: 'Balda de Pared', category: 'Decoración', order: 1460, color: '#b98d5c', price: 19 }
    ],
    build({ w, d, h, box, cyl, mainMat, accentMat, legMat }) {
        box(w, 0.035, d, 0, 0.018, 0, mainMat, 0.004);
        ['#a93a36', '#3f6488', '#c9a03c', '#5f8a6a'].forEach((tone, i) => box(0.035, h * 0.8 - (i % 2) * 0.03, d * 0.7, -w * 0.38 + i * 0.042, 0.035 + (h * 0.8 - (i % 2) * 0.03) / 2, 0, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.8 })));
        cyl(0.045, 0.035, 0.09, w * 0.3, 0.08, 0, legMat);
        cyl(0.001, 0.055, 0.1, w * 0.3, 0.175, 0, accentMat);
    }
});
