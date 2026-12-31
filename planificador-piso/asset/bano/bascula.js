// Báscula de Baño
registerAsset({
    type: 'bath_scale',
    label: 'Báscula de Baño',
    size: [30, 30, 4], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 0,
    order: 1080,
    match: [
        [/bascula/, 5]
    ],
    catalog: [
        { tplId: 'bath_scale_1', name: 'Báscula de Baño', category: 'Baño', order: 1080, color: '#1f2329', price: 19 }
    ],
    build({ w, d, h, box, mainMat, screenMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        box(w * 0.3, 0.004, d * 0.16, 0, h + 0.001, -d * 0.24, screenMat);
        [-1, 1].forEach((s) => box(w * 0.22, 0.003, d * 0.5, s * w * 0.26, h + 0.001, d * 0.12, chromeMat));
    }
});
