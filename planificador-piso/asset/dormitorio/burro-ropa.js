// Burro / Perchero de Ropa
registerAsset({
    type: 'clothes_rail',
    label: 'Burro / Perchero de Ropa',
    size: [100, 45, 160], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1520,
    match: [
        [/burro (de )?ropa|perchero (de )?ropa|colgador de ropa con ruedas/, 5]
    ],
    catalog: [
        { tplId: 'clothes_rail_1', name: 'Burro / Perchero de Ropa', category: 'Dormitorio', order: 1520, color: '#1f2329', price: 29 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat }) {
        [-1, 1].forEach((s) => {
            box(0.028, h, 0.028, s * (w / 2 - 0.014), h / 2, 0, mainMat);
            box(0.028, 0.028, d, s * (w / 2 - 0.014), 0.045, 0, mainMat);
        });
        cyl(0.014, 0.014, w, 0, h - 0.02, 0, chromeMat).rotation.z = Math.PI / 2;
        box(w - 0.04, 0.022, d * 0.7, 0, 0.16, 0, mainMat);
        ['#3f6488', '#f3f3ef', '#bd6f50', '#5f8a6a', '#41454d', '#d8cab3'].forEach((tone, i) => box(0.05, 0.75 - (i % 2) * 0.12, d * 0.85, -w * 0.36 + i * w * 0.14, h - 0.45 + (i % 2) * 0.06, 0, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.95 }), 0.02));
    }
});
