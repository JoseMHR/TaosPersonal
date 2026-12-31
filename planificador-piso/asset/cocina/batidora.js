// Batidora de Vaso
registerAsset({
    type: 'blender',
    label: 'Batidora de Vaso',
    size: [18, 18, 42], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1200,
    match: [
        [/batidora/, 5]
    ],
    catalog: [
        { tplId: 'blender_1', name: 'Batidora de Vaso', category: 'Cocina', order: 1200, color: '#1f2329', price: 49 }
    ],
    build({ w, h, box, cyl, mainMat, screenMat }) {
        box(w, h * 0.34, w, 0, h * 0.17, 0, mainMat, 0.035);
        cyl(w * 0.4, w * 0.27, h * 0.58, 0, h * 0.63, 0, MATS.glassWindow);
        cyl(w * 0.41, w * 0.41, h * 0.07, 0, h * 0.955, 0, screenMat);
    }
});
