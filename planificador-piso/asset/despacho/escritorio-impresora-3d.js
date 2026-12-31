// Mesa Bambu Lab A1 + Manualidades
registerAsset({
    type: 'craft_3d_desk',
    label: 'Mesa Bambu Lab A1 + Manualidades',
    size: [136, 70, 75], // ancho, fondo, alto de mesa en cm
    room: 'dorm2',
    baseY: 0,
    order: 122,
    isTable: true,
    keywords: ['impresora 3d', 'manualidades', 'bambu'],
    match: [
        [/impresora 3d|mesa (de )?(manualidades|taller|maker)/, 122]
    ],
    catalog: [
        { tplId: 'desk_3d_craft', name: 'Mesa Bambu Lab A1 + Manualidades', category: 'Despacho', order: 52, color: '#e2dcd3', price: 229 }
    ],
    build({ g, w, d, h, box, cyl, mainMat, legMat, whiteMat, chromeMat }) {
        const deskH = h;

        // Tablero principal de trabajo
        box(w, 0.038, d, 0, deskH - 0.019, 0, mainMat, 0.006);

        // Pata metálica en U abierta en la zona de manualidades (-X) y cajonera de taller en (+X)
        box(0.04, deskH - 0.038, d - 0.08, -w / 2 + 0.06, (deskH - 0.038) / 2, 0, legMat);

        const unitW = Math.min(0.36, w * 0.27);
        const ux = w / 2 - unitW / 2 - 0.03;
        box(unitW, deskH - 0.038, d - 0.06, ux, (deskH - 0.038) / 2, 0, mainMat, 0.004);
        for (let i = 0; i < 3; i++) {
            const rh = (deskH - 0.11) / 3;
            const dy = 0.05 + rh * i + rh / 2;
            box(unitW - 0.026, rh - 0.014, 0.014, ux, dy, (d - 0.06) / 2 + 0.008, whiteMat, 0.004);
            box(0.10, 0.012, 0.018, ux, dy, (d - 0.06) / 2 + 0.020, chromeMat);
        }

        // --- ZONA 1 (+X): BAMBU LAB A1 (465 × 410 × 430 mm) ---
        // Su cama se desplaza en fondo: 198 mm libres detrás y 90 mm delante (≈70 cm en total)
        const px = w / 2 - 0.465 / 2 - 0.03;
        const back = -d / 2 + 0.198;
        const pz = back + 0.205;
        const shell = new THREE.MeshStandardMaterial({ color: 0xd8dadd, roughness: 0.5, metalness: 0.15 });
        const dark = new THREE.MeshStandardMaterial({ color: 0x1f2329, roughness: 0.45, metalness: 0.3 });
        box(0.30, 0.07, 0.41, px, deskH + 0.035, pz, shell, 0.012);
        [-0.19, 0.19].forEach((x) => box(0.04, 0.39, 0.055, px + x, deskH + 0.195, pz - 0.06, shell, 0.008));
        box(0.15, 0.04, 0.09, px - 0.155, deskH + 0.02, pz - 0.06, shell, 0.006);
        box(0.15, 0.04, 0.09, px + 0.155, deskH + 0.02, pz - 0.06, shell, 0.006);
        box(0.42, 0.04, 0.055, px, deskH + 0.41, pz - 0.06, shell, 0.01);
        box(0.42, 0.035, 0.03, px, deskH + 0.21, pz - 0.035, dark, 0.006);
        box(0.075, 0.095, 0.065, px - 0.02, deskH + 0.21, pz + 0.01, shell, 0.012);
        cyl(0.008, 0.002, 0.025, px - 0.02, deskH + 0.152, pz + 0.01, chromeMat);
        // Cama PEI de 256 mm y pieza imprimiéndose
        box(0.27, 0.012, 0.27, px, deskH + 0.09, pz + 0.02, new THREE.MeshStandardMaterial({ color: 0xc9a03c, roughness: 0.4, metalness: 0.6 }), 0.004);
        const printMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 });
        cyl(0.032, 0.042, 0.05, px - 0.02, deskH + 0.121, pz + 0.01, printMat);
        // Pantalla frontal derecha y bobina en el soporte lateral
        box(0.09, 0.055, 0.02, px + 0.17, deskH + 0.045, pz + 0.19, dark, 0.006);
        const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.04), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        lcd.position.set(px + 0.17, deskH + 0.046, pz + 0.201);
        g.add(lcd);
        cyl(0.1, 0.1, 0.065, px + 0.2, deskH + 0.33, pz - 0.12, printMat).rotation.z = Math.PI / 2;

        // Contorno del fondo libre que ocupa la cama al moverse
        const zone = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([[-0.23, back - 0.195], [-0.23, back + 0.498], [0.23, back + 0.498], [0.23, back - 0.195], [-0.23, back - 0.195]]
                .map(([x, z]) => new THREE.Vector3(px + x, deskH + 0.004, z))),
            new THREE.LineBasicMaterial({ color: 0x38bdf8 })
        );
        zone.raycast = () => { };
        g.add(zone);

        // --- ZONA 2 (-X): ESPACIO DESPEJADO DE MANUALIDADES Y TAPETE DE CORTE ---
        const matW = Math.min(0.56, w * 0.42);
        const matD = Math.min(0.36, d * 0.56);
        const cx = -w * 0.16;
        const cz = d * 0.10;
        const cutMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });
        const gridLineMat = new THREE.MeshStandardMaterial({ color: 0x86efac, roughness: 0.8 });

        box(matW, 0.004, matD, cx, deskH + 0.003, cz, cutMat);
        box(matW - 0.04, 0.0045, matD - 0.04, cx, deskH + 0.0032, cz, gridLineMat);
        box(matW - 0.048, 0.005, matD - 0.048, cx, deskH + 0.0035, cz, cutMat);
        // Regla metálica sobre el tapete
        const ruler = box(matW * 0.72, 0.003, 0.032, cx - 0.03, deskH + 0.007, cz - matD * 0.26, chromeMat);
        ruler.rotation.y = 0.08;

        // Organizador de herramientas, pinceles y botes al fondo
        const orgX = -w / 2 + 0.13;
        const orgZ = -d / 2 + 0.11;
        box(0.16, 0.085, 0.10, orgX, deskH + 0.043, orgZ, MATS.oakWood, 0.008);
        const toolColors = [0xf59e0b, 0xef4444, 0x38bdf8, 0xa855f7];
        toolColors.forEach((hex, idx) => {
            const toolMat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.5 });
            const tool = cyl(0.005, 0.005, 0.13, orgX - 0.045 + idx * 0.03, deskH + 0.085, orgZ, toolMat);
            tool.rotation.z = (idx - 1.5) * 0.08;
        });
        cyl(0.024, 0.024, 0.055, orgX + 0.14, deskH + 0.028, orgZ + 0.01, whiteMat);

        // Flexo LED articulado de taller
        const lampX = -w * 0.05;
        const lampZ = -d / 2 + 0.07;
        cyl(0.045, 0.05, 0.016, lampX, deskH + 0.008, lampZ, legMat);
        const arm1 = box(0.014, 0.28, 0.014, lampX, deskH + 0.14, lampZ - 0.01, legMat);
        arm1.rotation.x = -0.18;
        const arm2 = box(0.014, 0.26, 0.014, lampX, deskH + 0.31, lampZ + 0.08, legMat);
        arm2.rotation.x = 1.05;
        box(0.24, 0.014, 0.028, lampX, deskH + 0.37, lampZ + 0.20, legMat, 0.004);
        const ledBar = new THREE.Mesh(
            new THREE.BoxGeometry(0.22, 0.006, 0.018),
            new THREE.MeshBasicMaterial({ color: 0xfff4d2 })
        );
        ledBar.position.set(lampX, deskH + 0.362, lampZ + 0.20);
        g.add(ledBar);
    }
});