// Ventilador de Techo con Luz
registerAsset({
    type: 'ceiling_fan',
    label: 'Ventilador de Techo con Luz',
    size: [120, 120, 35], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 210,
    order: 1280,
    ignoreCollision: true,
    match: [
        [/ventilador de techo/, 4]
    ],
    catalog: [
        { tplId: 'ceiling_fan_1', name: 'Ventilador de Techo con Luz', category: 'Clima', order: 1280, color: '#b98d5c', price: 129 }
    ],
    build({ w, h, box, cyl, mainMat, chromeMat, whiteMat }) {
        cyl(0.02, 0.02, h * 0.55, 0, h * 0.72, 0, chromeMat);
        cyl(0.11, 0.11, 0.09, 0, h * 0.42, 0, chromeMat);
        cyl(0.13, 0.09, 0.07, 0, 0.06, 0, whiteMat);
        for (let i = 0; i < 4; i++) {
            const blade = box(w / 2 - 0.09, 0.012, 0.13, 0, h * 0.42, 0, mainMat, 0.005);
            blade.geometry.translate((w / 2 - 0.09) / 2 + 0.09, 0, 0);
            blade.rotation.y = (i * Math.PI) / 2;
        }
    }
});
