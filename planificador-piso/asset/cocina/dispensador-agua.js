// Dispensador de Agua
registerAsset({
    type: 'water_dispenser',
    label: 'Dispensador de Agua',
    size: [32, 34, 100], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1260,
    match: [
        [/dispensador (de )?agua|fuente de agua/, 5]
    ],
    catalog: [
        { tplId: 'water_dispenser_1', name: 'Dispensador de Agua', category: 'Cocina', order: 1260, color: '#f3f3ef', price: 119 }
    ],
    build({ w, d, h, box, cyl, mainMat, screenMat }) {
        box(w, h * 0.68, d, 0, h * 0.34, 0, mainMat, 0.02);
        box(w * 0.6, h * 0.14, 0.012, 0, h * 0.54, d / 2, screenMat);
        cyl(w * 0.4, w * 0.4, h * 0.28, 0, h * 0.83, 0, MATS.glassWindow);
        cyl(w * 0.14, w * 0.3, h * 0.04, 0, h * 0.98, 0, MATS.glassWindow);
    }
});
