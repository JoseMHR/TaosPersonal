// Esterilla y Mancuernas
registerAsset({
    type: 'yoga_mat',
    label: 'Esterilla y Mancuernas',
    size: [180, 80, 16], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 1660,
    ignoreCollision: true,
    match: [
        [/esterilla|colchoneta|mancuernas|pesas/, 5]
    ],
    catalog: [
        { tplId: 'yoga_mat_1', name: 'Esterilla y Mancuernas', category: 'Deporte', order: 1660, color: '#7c648f', price: 39 }
    ],
    build({ w, d, h, box, cyl, mainMat, legMat, chromeMat }) {
        box(w, 0.012, d, 0, 0.006, 0, mainMat, 0.004);
        [-1, 1].forEach((s) => {
            const z = s * d * 0.16;
            cyl(0.016, 0.016, 0.18, w * 0.36, h / 2 + 0.012, z, chromeMat).rotation.z = Math.PI / 2;
            [-1, 1].forEach((k) => cyl(h / 2, h / 2, 0.055, w * 0.36 + k * 0.09, h / 2 + 0.012, z, legMat).rotation.z = Math.PI / 2);
        });
    }
});
