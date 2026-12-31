// Lámpara de Techo Colgante
registerAsset({
    type: 'ceiling_lamp',
    label: 'Lámpara de Techo Colgante',
    size: [45, 45, 45], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 205,
    order: 1490,
    ignoreCollision: true,
    match: [
        [/lampara (de )?(techo|colgante)|plafon/, 5]
    ],
    catalog: [
        { tplId: 'ceiling_lamp_1', name: 'Lámpara de Techo Colgante', category: 'Decoración', order: 1490, color: '#f1e9d8', price: 49 }
    ],
    build({ w, h, cyl, mainMat, legMat }) {
        const glow = mainMat.clone();
        glow.emissive = new THREE.Color(0xffe2a0);
        glow.emissiveIntensity = 0.45;
        cyl(0.005, 0.005, h * 0.6, 0, h * 0.7, 0, legMat);
        cyl(0.05, 0.05, 0.02, 0, h - 0.01, 0, legMat);
        cyl(w * 0.18, w / 2, h * 0.4, 0, h * 0.2, 0, glow);
    }
});
