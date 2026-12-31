// Botiquín de Pared
registerAsset({
    type: 'first_aid_kit',
    label: 'Botiquín de Pared',
    size: [32, 12, 32], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 140,
    order: 1720,
    match: [
        [/botiquin/, 5]
    ],
    catalog: [
        { tplId: 'first_aid_kit_1', name: 'Botiquín de Pared', category: 'Baño', order: 1720, color: '#f3f3ef', price: 19 }
    ],
    build({ w, d, h, box, mainMat, chromeMat }) {
        const red = new THREE.MeshStandardMaterial({ color: 0xa93a36, roughness: 0.6 });
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        box(w * 0.46, h * 0.14, 0.006, 0, h / 2, d / 2 + 0.003, red);
        box(w * 0.14, h * 0.46, 0.006, 0, h / 2, d / 2 + 0.004, red);
        box(0.012, h * 0.2, 0.012, w * 0.42, h / 2, d / 2 + 0.006, chromeMat);
    }
});
