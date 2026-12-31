// Estor Enrollable (recogido)
registerAsset({
    type: 'roller_blind',
    label: 'Estor Enrollable',
    size: [120, 7, 140], // ancho, fondo, alto (bajado) en cm
    room: 'dorm3',
    baseY: 85,
    order: 1450,
    ignoreCollision: true,
    flipTo: 'roller_blind_down',
    sideLabel: 'Recogido',
    flipActionLabel: '↕ Bajar / Recoger estor',
    flipToast: '🪟 Estor bajado',
    match: [
        [/\bestor(es)?\b|persiana (enrollable|veneciana)/, 5]
    ],
    catalog: [
        { tplId: 'roller_blind_1', name: 'Estor Enrollable', category: 'Decoración', order: 1450, color: '#dccab0', price: 29 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat }) {
        cyl(d / 2, d / 2, w, 0, h - d / 2, 0, chromeMat).rotation.z = Math.PI / 2;
        cyl(d * 0.46, d * 0.46, w - 0.04, 0, h - d * 0.95, 0.004, mainMat).rotation.z = Math.PI / 2;
        box(w - 0.02, 0.028, 0.022, 0, h - d * 1.6, 0.01, chromeMat);
    }
});
