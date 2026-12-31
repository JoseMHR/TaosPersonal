// Cuadro / Lámina
registerAsset({
    type: 'picture_frame',
    label: 'Cuadro / Lámina',
    size: [80, 3, 60], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 130,
    order: 1420,
    match: [
        [/\bcuadros?\b|\blamina\b|\bposter\b|\blienzo\b/, 5]
    ],
    catalog: [
        { tplId: 'picture_frame_1', name: 'Cuadro / Lámina', category: 'Decoración', order: 1420, color: '#1f2329', price: 35 }
    ],
    build({ w, d, h, box, mainMat, whiteMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.004);
        box(w - 0.05, h - 0.05, 0.004, 0, h / 2, d / 2, whiteMat);
        box(w * 0.45, h * 0.3, 0.004, -w * 0.12, h * 0.42, d / 2 + 0.003, new THREE.MeshStandardMaterial({ color: 0xbd6f50, roughness: 0.8 }));
        box(w * 0.34, h * 0.42, 0.004, w * 0.16, h * 0.56, d / 2 + 0.005, new THREE.MeshStandardMaterial({ color: 0x2f5d66, roughness: 0.8 }));
    }
});
