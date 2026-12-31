// Estor Enrollable (bajado)
registerAsset({
    type: 'roller_blind_down',
    label: 'Estor Enrollable (bajado)',
    size: [120, 7, 140], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 85,
    order: 1451,
    hidden: true,
    foldsOnLoad: true,
    ignoreCollision: true,
    flipTo: 'roller_blind',
    sideLabel: 'Bajado',
    flipActionLabel: '↕ Bajar / Recoger estor',
    flipToast: '🪟 Estor recogido',
    build({ w, d, h, box, cyl, mainMat, chromeMat }) {
        cyl(d / 2, d / 2, w, 0, h - d / 2, 0, chromeMat).rotation.z = Math.PI / 2;
        box(w - 0.03, h - 0.1, 0.008, 0, (h - 0.1) / 2 + 0.03, 0.01, mainMat);
        box(w - 0.02, 0.028, 0.022, 0, 0.022, 0.01, chromeMat);
    }
});
