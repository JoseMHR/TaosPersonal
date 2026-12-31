'use strict';
// Zeta A-1-2-H: cocina Urban (obra)

function buildKitchen() {
    const g = groups.kitchen;
    // Cocina ancho libre exacto 3,00 m: X de 1.00 a 4.00 (5 módulos de 60 cm en pared Sur Z = 6.59..7.19)
    // Marcamos isCounter: true para permitir que electrodomésticos con base Y >= 0.88 m apoyen encima sin colisión falsa
    wallBoxes2D.push(
        { minX: 1.00, maxX: 4.00, minZ: 6.57, maxZ: 7.19, isCounter: true }, // Encimera Sur
        { minX: 4.00, maxX: 4.67, minZ: 5.64, maxZ: 6.32, isWall: true },    // Hueco Frigorífico
        { minX: 1.26, maxX: 2.76, minZ: 4.98, maxZ: 5.66, isCounter: true }  // Península / Isla Breakfast
    );

    const x0 = 1.00;
    const runW = 3.00;
    const runCenterX = x0 + runW / 2;
    const add = (w, h, d, x, y, z, mat) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        g.add(mesh);
        return mesh;
    };

    add(runW, 0.86, 0.60, runCenterX, 0.43, 6.89, MATS.kitchenLow);
    // Encimera a Y = 0.90 m exactos y frente en el mismo material
    add(runW, 0.04, 0.62, runCenterX, 0.88, 6.88, MATS.kitchenTop);
    add(runW, 0.58, 0.02, runCenterX, 1.19, 7.18, MATS.kitchenTop);
    // Entrecalles y tiradores de los módulos de 60 cm
    for (let i = 0; i < 5; i++) {
        if (i) add(0.008, 0.82, 0.012, x0 + i * 0.6, 0.43, 6.586, MATS.wallCap);
        // Los módulos con lavavajillas (3), horno (4) y lavadora (5) llevan su propio frente
        if (i < 2) add(0.20, 0.014, 0.022, x0 + 0.3 + i * 0.6, 0.79, 6.578, MATS.handleMetal);
    }

    // Fregadero (módulo 2) y placa + horno (módulo 4)
    add(0.50, 0.02, 0.40, 2.00, 0.895, 6.88, MATS.applianceInox);
    const faucet = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 10, 20, Math.PI), MATS.handleMetal);
    faucet.position.set(2.00, 1.02, 7.05);
    faucet.rotation.y = Math.PI / 2;
    g.add(faucet);
    add(0.58, 0.015, 0.50, 3.10, 0.902, 6.88, MATS.applianceDark);
    add(0.56, 0.56, 0.03, 3.10, 0.45, 6.58, MATS.applianceDark);
    add(0.44, 0.022, 0.035, 3.10, 0.67, 6.55, MATS.handleMetal);
    add(0.40, 0.26, 0.006, 3.10, 0.42, 6.562, MATS.glassWindow);
    // Lavavajillas junto al fregadero (módulo 3)
    add(0.57, 0.80, 0.025, 2.50, 0.44, 6.578, MATS.applianceInox);
    add(0.57, 0.09, 0.008, 2.50, 0.795, 6.562, MATS.applianceDark);
    add(0.40, 0.022, 0.035, 2.50, 0.70, 6.55, MATS.handleMetal);
    // Lavadora (módulo 5)
    add(0.57, 0.82, 0.025, 3.70, 0.43, 6.578, MATS.carpentryInt);
    add(0.57, 0.11, 0.008, 3.70, 0.775, 6.562, MATS.applianceInox);
    add(0.14, 0.05, 0.004, 3.84, 0.775, 6.556, MATS.applianceDark);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 12, 36), MATS.applianceInox);
    ring.position.set(3.70, 0.40, 6.555);
    const porthole = new THREE.Mesh(new THREE.CircleGeometry(0.155, 36), MATS.applianceDark);
    porthole.position.set(3.70, 0.40, 6.562);
    porthole.rotation.y = Math.PI;
    g.add(ring, porthole);

    // Muebles altos + Microondas (se vuelven translúcidos con muros recortados para ver la encimera)
    add(runW, 0.88, 0.37, runCenterX, 1.92, 7.00, MATS.kitchenHigh).castShadow = false;
    add(0.56, 0.36, 0.03, 3.70, 1.68, 6.80, MATS.upperDark).castShadow = false;

    // Frigorífico Balay 203 cm en su nicho derecho mirando a -X
    add(0.64, 2.03, 0.62, 4.34, 1.015, 5.96, MATS.applianceInox);
    add(0.02, 0.60, 0.02, 4.01, 1.30, 5.72, MATS.handleMetal);

    // Península / Isla Breakfast (1,50 m largo × 0,68 m fondo, altura superior Y = 0.90 m) con costado en cascada
    const penX = 1.26;
    const penW = 1.50;
    add(penW - 0.04, 0.86, 0.46, penX + (penW - 0.04) / 2, 0.43, 5.40, MATS.kitchenLow);
    add(penW, 0.04, 0.68, penX + penW / 2, 0.88, 5.32, MATS.kitchenTop);
    add(0.045, 0.90, 0.68, penX + penW - 0.022, 0.45, 5.32, MATS.kitchenTop);
}

function updateUpperCabinets() {
    const seeThrough = STATE.viewMode === 'top2d' || STATE.wallHeight < 2.3;
    [MATS.kitchenHigh, MATS.upperDark].forEach((m) => {
        m.opacity = seeThrough ? 0.18 : 1;
        m.depthWrite = !seeThrough;
    });
}
