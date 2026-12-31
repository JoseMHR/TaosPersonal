// Hervidor de Agua
registerAsset({
    type: 'kettle',
    label: 'Hervidor de Agua',
    size: [22, 16, 26], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1180,
    match: [
        [/hervidor|calentador de agua electrico|\btetera\b/, 5]
    ],
    catalog: [
        { tplId: 'kettle_1', name: 'Hervidor de Agua', category: 'Cocina', order: 1180, color: '#c4cad0', price: 34 }
    ],
    build({ w, d, h, box, cyl, mainMat, legMat }) {
        cyl(d / 2, d / 2, 0.03, -0.02, 0.015, 0, legMat);
        cyl(d * 0.36, d * 0.47, h - 0.07, -0.02, 0.03 + (h - 0.07) / 2, 0, mainMat);
        cyl(d * 0.24, d * 0.34, 0.03, -0.02, h - 0.025, 0, legMat);
        box(0.025, h * 0.6, 0.03, w / 2 - 0.015, h * 0.55, 0, legMat, 0.008);
        box(0.06, 0.02, 0.025, w / 2 - 0.045, h * 0.83, 0, legMat);
    }
});
