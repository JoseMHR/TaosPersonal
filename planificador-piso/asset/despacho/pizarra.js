// Pizarra Blanca
registerAsset({
    type: 'whiteboard',
    label: 'Pizarra Blanca',
    size: [90, 4, 60], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 110,
    order: 1580,
    match: [
        [/pizarra|panel (de corcho|perforado)|corcho/, 5]
    ],
    catalog: [
        { tplId: 'whiteboard_1', name: 'Pizarra Blanca', category: 'Despacho', order: 1580, color: '#c4cad0', price: 29 }
    ],
    build({ w, d, h, box, cyl, mainMat, whiteMat }) {
        box(w, h, d * 0.6, 0, h / 2, -d * 0.2, mainMat, 0.004);
        box(w - 0.04, h - 0.04, 0.004, 0, h / 2, d * 0.12, whiteMat);
        box(w * 0.5, 0.018, d, 0, 0.02, 0, mainMat);
        ['#a93a36', '#3f6488', '#1f2329'].forEach((tone, i) => cyl(0.008, 0.008, 0.11, -0.13 + i * 0.13, 0.038, 0.008, new THREE.MeshStandardMaterial({ color: tone })).rotation.z = Math.PI / 2);
    }
});
