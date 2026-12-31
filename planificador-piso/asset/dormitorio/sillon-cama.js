// Sofá Cama 1 Plaza
registerAsset({
    type: 'chair_bed',
    label: 'Sofá Cama 1 Plaza',
    size: [90, 90, 85], // ancho, fondo cerrado, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 77,
    upholstered: true,
    flipTo: 'chair_bed_open',
    sideLabel: 'Sofá (90 cm)',
    flipActionLabel: '↕ Convertir en cama / sofá',
    flipToast: '🛏️ Abierto como cama (200 cm): revisa el paso',
    pinBackOnFlip: true,
    match: [
        [/(sofa|sillon|butaca)[ -]cama[^.\n]{0,20}(1 plaza|una plaza|individual)|(sillon|butaca)[ -]cama/, 5]
    ],
    catalog: [
        { tplId: 'chair_bed_1', name: 'Sofá Cama 1 Plaza', category: 'Dormitorio', order: 86, color: '#8fa394', price: 249 }
    ],
    build({ g, w, d, h, box, mainMat, accentMat, legMat }) {
        const armW = 0.12;
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.04, 0.07, 0.04, sx * (w / 2 - 0.06), 0.035, sz * (d / 2 - 0.06), legMat)));
        box(w, 0.22, d, 0, 0.18, 0, mainMat, 0.04);
        box(w, h - 0.29, 0.2, 0, 0.29 + (h - 0.29) / 2, -d / 2 + 0.1, mainMat, 0.07);
        [-1, 1].forEach((s) => box(armW, 0.3, d - 0.02, s * (w / 2 - armW / 2), 0.4, 0.005, mainMat, 0.05));
        box(w - armW * 2 - 0.01, 0.14, d - 0.22, 0, 0.36, 0.1, accentMat, 0.055);

        // Huella en el suelo de lo que ocupa abierto como cama (200 cm desde el respaldo)
        const z0 = d / 2;
        const z1 = -d / 2 + 2.0;
        const outline = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([[-w / 2, z0], [-w / 2, z1], [w / 2, z1], [w / 2, z0]].map(([x, z]) => new THREE.Vector3(x, 0.009, z))),
            new THREE.LineDashedMaterial({ color: 0x38bdf8, dashSize: 0.07, gapSize: 0.05 })
        );
        outline.computeLineDistances();
        outline.raycast = () => { };
        g.add(outline);
    }
});
