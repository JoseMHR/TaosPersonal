// Paragüero
registerAsset({
    type: 'umbrella_stand',
    label: 'Paragüero',
    size: [24, 24, 75], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1410,
    match: [
        [/paraguero/, 5]
    ],
    catalog: [
        { tplId: 'umbrella_stand_1', name: 'Paragüero', category: 'Entrada', order: 1410, color: '#1f2329', price: 19 }
    ],
    build({ w, h, box, cyl, mainMat, legMat }) {
        cyl(w / 2, w / 2, h * 0.65, 0, h * 0.325, 0, mainMat);
        ['#a93a36', '#3f6488'].forEach((tone, i) => {
            const x = (i ? 1 : -1) * 0.04;
            cyl(0.028, 0.008, h * 0.3, x, h * 0.78, 0, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.7 }));
            cyl(0.008, 0.008, h * 0.07, x, h * 0.965, 0, legMat);
        });
    }
});
