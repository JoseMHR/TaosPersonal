// Barbacoa
registerAsset({
    type: 'barbecue',
    label: 'Barbacoa',
    size: [105, 50, 105], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1670,
    match: [
        [/barbacoa|parrilla/, 5]
    ],
    catalog: [
        { tplId: 'barbecue_1', name: 'Barbacoa', category: 'Terraza', order: 1670, color: '#1f2329', price: 149 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.03, h * 0.66, 0.03, sx * w * 0.25, h * 0.33, sz * d * 0.34, chromeMat)));
        box(w * 0.6, h * 0.17, d * 0.85, 0, h * 0.74, 0, mainMat, 0.05);
        box(w * 0.6, h * 0.15, d * 0.78, 0, h * 0.91, -d * 0.03, mainMat, 0.11);
        cyl(0.012, 0.012, w * 0.34, 0, h * 0.89, d * 0.42, chromeMat).rotation.z = Math.PI / 2;
        [-1, 1].forEach((s) => box(w * 0.2, 0.025, d * 0.8, s * w * 0.4, h * 0.79, 0, MATS.oakWood, 0.005));
    }
});
