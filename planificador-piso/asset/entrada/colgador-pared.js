// Colgador de Pared
registerAsset({
    type: 'wall_hooks',
    label: 'Colgador de Pared',
    size: [70, 8, 18], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 165,
    order: 1390,
    match: [
        [/colgador|percha de pared/, 5]
    ],
    catalog: [
        { tplId: 'wall_hooks_1', name: 'Colgador de Pared', category: 'Entrada', order: 1390, color: '#b98d5c', price: 22 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat }) {
        box(w, h * 0.45, 0.022, 0, h * 0.7, -d / 2 + 0.011, mainMat, 0.004);
        for (let i = 0; i < 5; i++) {
            const x = -w * 0.4 + (i * w * 0.8) / 4;
            cyl(0.01, 0.01, d - 0.02, x, h * 0.6, 0.008, chromeMat).rotation.x = Math.PI / 2;
            cyl(0.016, 0.016, 0.014, x, h * 0.6, d / 2 - 0.008, chromeMat).rotation.x = Math.PI / 2;
        }
    }
});
