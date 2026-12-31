// Aspiradora Escoba
registerAsset({
    type: 'stick_vacuum',
    label: 'Aspiradora Escoba',
    size: [26, 24, 115], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1110,
    match: [
        [/aspirador(a)? (escoba|vertical|sin cable)|\bdyson\b/, 5]
    ],
    catalog: [
        { tplId: 'stick_vacuum_1', name: 'Aspiradora Escoba', category: 'Limpieza', order: 1110, color: '#3f6488', price: 179 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, screenMat }) {
        box(w, 0.06, d, 0, 0.03, 0, screenMat, 0.02);
        cyl(0.018, 0.018, h * 0.68, 0, 0.06 + h * 0.34, -d * 0.15, chromeMat);
        cyl(0.055, 0.055, 0.24, 0, h * 0.82, -d * 0.1, mainMat);
        box(0.05, 0.2, 0.09, 0, h - 0.1, -d * 0.02, screenMat, 0.02);
    }
});
