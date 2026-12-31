// Cama Individual Plegable (90×190)
registerAsset({
    type: 'folding_bed',
    label: 'Cama Individual Plegable (90×190)',
    size: [200, 38, 108], // ancho, fondo cerrada, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 75,
    flipTo: 'folding_bed_open',
    sideLabel: 'Plegada (38 cm)',
    flipActionLabel: '↕ Desplegar / Plegar cama',
    flipToast: '🛏️ Cama desplegada (108 cm): comprobando margen real de paso',
    pinBackOnFlip: true,
    keywords: ['cama plegable', 'cama abatible'],
    match: [
        [/cama[^.\n]{0,25}(plegable|abatible|pared|murphy)/, 75]
    ],
    catalog: [
        { tplId: 'bed_fold_90', name: 'Cama Individual Plegable 90×190 (Cerrada)', category: 'Dormitorio', order: 85, color: '#f5f5f2', price: 549 }
    ],
    build({ g, w, d, h, box, cyl, mainMat, accentMat, legMat, chromeMat }) {
        const frontMat = mainMat.clone();
        frontMat.color.offsetHSL(0, 0, 0.03);

        // Mueble mural cerrado de 38 cm de fondo con encimera/repisa superior en madera roble
        box(w - 0.04, 0.05, d - 0.04, 0, 0.025, -0.01, legMat);
        box(w, h - 0.074, d, 0, 0.05 + (h - 0.074) / 2, 0, mainMat, 0.006);
        box(w + 0.012, 0.026, d + 0.016, 0, h - 0.013, 0.004, MATS.oakWood, 0.005);

        // Frente abatible con entrecalle decorativa y barra tirador / pata plegada
        const panelH = h - 0.13;
        box(w - 0.08, panelH, 0.018, 0, 0.06 + panelH / 2, d / 2 + 0.006, frontMat, 0.005);
        box(w - 0.14, 0.008, 0.008, 0, 0.06 + panelH * 0.52, d / 2 + 0.016, legMat);
        box(Math.min(0.46, w * 0.26), 0.018, 0.028, 0, h * 0.77, d / 2 + 0.024, chromeMat, 0.006);

        // Detalle sutil sobre la repisa superior (libros y macetita) para escala visual
        box(0.032, 0.17, 0.14, -w * 0.34, h + 0.085, -0.02, accentMat, 0.003);
        box(0.028, 0.15, 0.13, -w * 0.34 + 0.034, h + 0.075, -0.02, legMat, 0.003);
        cyl(0.042, 0.034, 0.07, w * 0.34, h + 0.035, -0.01, legMat);
        const plant = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.055, 1),
            new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.75 })
        );
        plant.position.set(w * 0.34, h + 0.095, -0.01);
        g.add(plant);

        // Huella de proyección en el suelo cuando se despliega (+70 cm hacia delante -> 108 cm totales)
        const openExtra = 0.70;
        const gw = Math.max(0.40, w - 0.08);
        const z0 = d / 2 + 0.008;
        const z1 = d / 2 + openExtra;
        const yFloor = 0.007;

        const pad = new THREE.Mesh(
            new THREE.PlaneGeometry(gw, openExtra),
            new THREE.MeshBasicMaterial({
                color: 0x38bdf8, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false
            })
        );
        pad.rotation.x = -Math.PI / 2;
        pad.position.set(0, yFloor, (z0 + z1) / 2);
        pad.raycast = () => { };
        g.add(pad);

        const outlineGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-gw / 2, yFloor + 0.002, z0),
            new THREE.Vector3(-gw / 2, yFloor + 0.002, z1),
            new THREE.Vector3(gw / 2, yFloor + 0.002, z1),
            new THREE.Vector3(gw / 2, yFloor + 0.002, z0)
        ]);
        const outline = new THREE.Line(
            outlineGeo,
            new THREE.LineDashedMaterial({ color: 0x38bdf8, dashSize: 0.07, gapSize: 0.05 })
        );
        outline.computeLineDistances();
        outline.raycast = () => { };
        g.add(outline);
    }
});