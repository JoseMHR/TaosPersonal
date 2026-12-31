// Aplique de Pared
registerAsset({
    type: 'wall_lamp',
    label: 'Aplique de Pared',
    size: [16, 18, 24], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 140,
    order: 1500,
    match: [
        [/\baplique\b|lampara de pared/, 5]
    ],
    catalog: [
        { tplId: 'wall_lamp_1', name: 'Aplique de Pared', category: 'Decoración', order: 1500, color: '#c2a25a', price: 29 }
    ],
    build({ w, d, h, box, cyl, mainMat, whiteMat }) {
        box(0.07, h * 0.6, 0.02, 0, h * 0.4, -d / 2 + 0.01, mainMat, 0.005);
        box(0.016, 0.016, d * 0.6, 0, h * 0.45, -d * 0.15, mainMat);
        const glow = whiteMat.clone();
        glow.emissive = new THREE.Color(0xffe2a0);
        glow.emissiveIntensity = 0.6;
        cyl(w * 0.3, w / 2, h * 0.5, 0, h * 0.72, d / 2 - w / 2, glow);
    }
});
