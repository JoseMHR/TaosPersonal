// PC Sobremesa (Torre)
registerAsset({
    type: 'pc_tower',
    label: 'PC Sobremesa (Torre)',
    size: [22, 45, 46], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 1370,
    match: [
        [/\bpc\b|torre (gaming|de ordenador)|ordenador (de )?sobremesa/, 5]
    ],
    catalog: [
        { tplId: 'pc_tower_1', name: 'PC Sobremesa (Torre)', category: 'Tecnología', order: 1370, color: '#1f2329', price: 899 }
    ],
    build({ w, d, h, box, mainMat, screenMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        box(0.006, h * 0.82, d * 0.78, w / 2, h / 2, 0, screenMat);
        box(0.012, h * 0.7, 0.006, 0, h * 0.45, d / 2 + 0.002, new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    }
});
