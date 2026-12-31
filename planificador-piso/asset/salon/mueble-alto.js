// Mueble Alto de Salón (puertas abajo y baldas arriba)
registerAsset({
    type: 'living_cabinet',
    label: 'Mueble Alto de Salón',
    size: [110, 40, 200], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1930,
    tall: true,
    keywords: ['mueble alto de salon', 'aparador alto', 'mueble libreria con puertas'],
    catalog: [
        { tplId: 'living_cabinet_1', name: 'Mueble Alto de Salón (puertas + baldas)', category: 'Salón', order: 1930, color: '#f5f5f2', price: 229 }
    ],
    build(ctx) {
        const { w, d, h, box, mainMat } = ctx;
        const lowH = h * 0.45;
        box(w, lowH - 0.06, d, 0, 0.06 + (lowH - 0.06) / 2, 0, mainMat, 0.006);
        box(w - 0.04, 0.06, d - 0.04, 0, 0.03, -0.01, ctx.legMat);
        addFronts(ctx, 0.075, lowH - 0.015, 0, 2);
        box(w + 0.01, 0.028, d + 0.008, 0, lowH + 0.014, 0.002, MATS.oakWood, 0.004);
        [-1, 0, 1].forEach((s) => box(0.025, h - lowH, d * 0.82, s * (w / 2 - 0.0125), lowH + (h - lowH) / 2, -d * 0.09, mainMat));
        box(w, h - lowH, 0.012, 0, lowH + (h - lowH) / 2, -d / 2 + 0.006, mainMat);
        [0.34, 0.67, 1].forEach((k) => box(w, 0.025, d * 0.82, 0, lowH + (h - lowH) * k - 0.0125, -d * 0.09, mainMat));
        // Libros y cajas para hacerse idea de lo que cabe
        const tones = ['#2f5d66', '#bd6f50', '#c9a03c', '#41454d', '#9caf94'].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.85 }));
        [0, 0.34, 0.67].forEach((level, row) => {
            const y = lowH + (h - lowH) * level + 0.025;
            const side = row % 2 ? 1 : -1;
            for (let i = 0; i < 6; i++) box(0.035, 0.2 - (i % 3) * 0.02, d * 0.5, side * (w * 0.4 - i * 0.042), y + (0.2 - (i % 3) * 0.02) / 2, -d * 0.1, tones[(i + row) % 5]);
            box(w * 0.3, 0.16, d * 0.6, -side * w * 0.25, y + 0.08, -d * 0.1, tones[(row + 2) % 5], 0.012);
        });
    }
});
