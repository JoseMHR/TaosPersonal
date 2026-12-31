// Zapatero Banco con Asiento
registerAsset({
    type: 'shoe_bench',
    label: 'Zapatero Banco con Asiento',
    size: [60, 30, 48], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1900,
    keywords: ['zapatero banco', 'banco zapatero', 'zapatero con asiento'],
    catalog: [
        { tplId: 'shoe_bench_1', name: 'Zapatero Banco con Asiento', category: 'Entrada', order: 1900, color: '#f5f5f2', price: 59 }
    ],
    build({ w, d, h, box, mainMat, accentMat, legMat, chromeMat }) {
        const cushion = 0.06;
        box(w - 0.04, 0.04, d - 0.04, 0, 0.02, 0, legMat);
        box(w, h - cushion - 0.04, d, 0, 0.04 + (h - cushion - 0.04) / 2, 0, mainMat, 0.006);
        box(w - 0.01, cushion, d - 0.01, 0, h - cushion / 2, 0, new THREE.MeshStandardMaterial({ color: 0x8b7d72, roughness: 0.95 }), 0.025);
        [-1, 1].forEach((s) => {
            box(w / 2 - 0.015, h - cushion - 0.07, 0.012, s * w / 4, 0.04 + (h - cushion - 0.04) / 2, d / 2 + 0.004, accentMat, 0.003);
            box(0.012, 0.09, 0.016, s * 0.035, 0.04 + (h - cushion - 0.04) / 2, d / 2 + 0.016, chromeMat);
        });
    }
});
