// Impresora Multifunción
registerAsset({
    type: 'printer',
    label: 'Impresora Multifunción',
    size: [44, 34, 20], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 75,
    order: 1360,
    match: [
        [/impresora (multifuncion|laser|de tinta)|\bmultifuncion\b|escaner/, 5]
    ],
    catalog: [
        { tplId: 'printer_1', name: 'Impresora Multifunción', category: 'Tecnología', order: 1360, color: '#1f2329', price: 89 }
    ],
    build({ w, d, h, box, mainMat, whiteMat, screenMat }) {
        box(w, h * 0.78, d, 0, h * 0.39, 0, mainMat, 0.015);
        box(w * 0.96, h * 0.2, d * 0.9, 0, h * 0.88, -d * 0.03, mainMat, 0.012);
        box(w * 0.55, 0.008, d * 0.3, 0, h * 0.3, d * 0.42, whiteMat);
        box(w * 0.22, h * 0.2, 0.006, -w * 0.25, h * 0.6, d / 2, screenMat);
    }
});
