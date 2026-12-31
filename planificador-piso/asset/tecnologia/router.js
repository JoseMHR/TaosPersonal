// Router Wi-Fi
registerAsset({
    type: 'router',
    label: 'Router Wi-Fi',
    size: [24, 16, 20], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 75,
    order: 1320,
    match: [
        [/\brouter\b|repetidor wifi|punto de acceso/, 5]
    ],
    catalog: [
        { tplId: 'router_1', name: 'Router Wi-Fi', category: 'Tecnología', order: 1320, color: '#1f2329', price: 59 }
    ],
    build({ w, d, h, box, cyl, mainMat }) {
        box(w, 0.035, d, 0, 0.018, 0, mainMat, 0.01);
        [-1, 1].forEach((s) => cyl(0.006, 0.007, h - 0.035, s * w * 0.38, 0.035 + (h - 0.035) / 2, -d * 0.34, mainMat));
        for (let i = 0; i < 4; i++) box(0.008, 0.008, 0.004, -0.04 + i * 0.027, 0.02, d / 2, new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
    }
});
