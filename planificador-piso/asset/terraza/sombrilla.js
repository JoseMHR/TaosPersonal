// Sombrilla con Base
registerAsset({
    type: 'parasol',
    label: 'Sombrilla con Base',
    size: [180, 180, 230], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1690,
    ignoreCollision: true,
    match: [
        [/sombrilla|parasol/, 5]
    ],
    catalog: [
        { tplId: 'parasol_1', name: 'Sombrilla con Base', category: 'Terraza', order: 1690, color: '#bd6f50', price: 59 }
    ],
    build({ w, h, cyl, mainMat, chromeMat, legMat }) {
        cyl(0.24, 0.26, 0.07, 0, 0.035, 0, legMat);
        cyl(0.022, 0.022, h - 0.07, 0, h / 2, 0, chromeMat);
        cyl(0.03, w / 2, 0.34, 0, h - 0.2, 0, mainMat);
        cyl(0.02, 0.03, 0.04, 0, h - 0.02, 0, chromeMat);
    }
});
