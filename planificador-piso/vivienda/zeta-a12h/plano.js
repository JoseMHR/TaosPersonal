'use strict';
// Zeta A-1-2-H: muros, puertas, armarios, terraza y cotas

function buildApartmentA12H() {
    // 1. PAVIMENTOS EXACTOS POR ESTANCIA
    // Terraza cubierta: X = -1.85 a -0.25 (1,60 m exactos) × Z = -1.00 a 5.21 (6,21 m exactos -> 9,93 m²)
    addFloorPatch(-1.85, -1.00, -0.25, 5.21, MATS.floorTerrace, -0.015);
    // Salón-Comedor: X = 0.00 a 3.73 (3,73 m exactos), Z = 0.00 a 4.98
    addFloorPatch(-0.25, 0.00, 3.83, 5.05, MATS.floorInterior, 0.0);
    // Cocina con retranqueo: X = 1.00 a 4.00 (3,00 m exactos), Z total salón+cocina = 7,19 m (0.00 a 7.19)
    addFloorPatch(0.92, 4.95, 4.73, 7.25, MATS.floorInterior, 0.001);
    // Dormitorio 3 (2,65 x 3,78), Dormitorio 2 (2,65 x 3,78), Dormitorio 1 Suite (2,69 x 4,83) y Distribuidor
    addFloorPatch(3.83, 0.00, 12.08, 4.93, MATS.floorInterior, 0.0);
    // Vestíbulo
    addFloorPatch(4.73, 4.93, 6.71, 6.48, MATS.floorInterior, 0.0);
    // Baño 2 (2,40 x 1,50 m -> X 6.71..9.11, Z 4.93..6.43) y Baño 1 (2,71 x 1,50 m -> X 9.31..12.02, Z 4.93..6.43)
    addFloorPatch(6.71, 4.93, 12.08, 6.48, MATS.floorBath, 0.002);

    // 2. TERRAZA CUBIERTA: BARANDILLA DE VIDRIO, LAMAS SUR Y PÉRGOLA NORTE
    const railH = 1.05;
    const lowCurbW = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.18, 6.25), MATS.wallExterior);
    lowCurbW.position.set(-1.85, 0.09, 2.105);
    const lowCurbN = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.18, 0.10), MATS.wallExterior);
    lowCurbN.position.set(-1.04, 0.09, -1.00);
    const lowCurbS = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.18, 0.10), MATS.wallExterior);
    lowCurbS.position.set(-1.04, 0.09, 5.21);
    groups.architecture.add(lowCurbW, lowCurbN, lowCurbS);

    const glassW = new THREE.Mesh(new THREE.BoxGeometry(0.02, railH - 0.22, 6.18), MATS.glassRailing);
    glassW.position.set(-1.85, 0.18 + (railH - 0.22) / 2, 2.105);
    const glassN = new THREE.Mesh(new THREE.BoxGeometry(1.58, railH - 0.22, 0.02), MATS.glassRailing);
    glassN.position.set(-1.05, 0.18 + (railH - 0.22) / 2, -1.00);
    groups.architecture.add(glassW, glassN);

    const handrailW = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 6.26), MATS.carpentryExt);
    handrailW.position.set(-1.85, railH, 2.105);
    const handrailN = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.04, 0.05), MATS.carpentryExt);
    handrailN.position.set(-1.05, railH, -1.00);
    groups.architecture.add(handrailW, handrailN);

    for (let lx = -1.80; lx <= -0.32; lx += 0.14) {
        const louver = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.48, 0.08), MATS.carpentryExt);
        louver.position.set(lx, 1.24, 5.21);
        groups.architecture.add(louver);
    }
    // Pérgola decorativa (Z = -1.00 a 0.00 delante del salón)
    for (let px = -0.15; px <= 3.55; px += 0.24) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.95), MATS.wallExterior);
        slat.position.set(px, 2.42, -0.50);
        groups.architecture.add(slat);
    }
    wallBoxes2D.push(
        { minX: -1.92, maxX: -1.80, minZ: -1.05, maxZ: 5.26, isWall: true },
        { minX: -1.92, maxX: -0.22, minZ: -1.05, maxZ: -0.95, isWall: true },
        { minX: -1.92, maxX: -0.22, minZ: 5.16,  maxZ: 5.26, isWall: true }
    );

    // 3. FACHADA DE VENTANAS (cara interior exacta en Z = 0.00, espesor 0,25 m -> centro en Z = -0.125)
    const extT = 0.25;
    const win = { isExterior: true, sill: 0.88, head: 2.20 };
    addWallSegment(-0.25, -0.125, 0.46, -0.125, extT, { isExterior: true });
    addWallSegment(0.46, -0.125, 2.46, -0.125, extT, win); // Ventanal Salón
    addWallSegment(2.46, -0.125, 4.52, -0.125, extT, { isExterior: true });
    addWallSegment(4.52, -0.125, 5.52, -0.125, extT, win); // Ventana Dorm 3
    addWallSegment(5.52, -0.125, 7.28, -0.125, extT, { isExterior: true });
    addWallSegment(7.28, -0.125, 8.28, -0.125, extT, win); // Ventana Dorm 2
    addWallSegment(8.28, -0.125, 9.85, -0.125, extT, { isExterior: true });
    addWallSegment(9.85, -0.125, 10.85, -0.125, extT, win); // Ventana Dorm 1
    addWallSegment(10.85, -0.125, 12.14, -0.125, extT, { isExterior: true });

    // Mochetón esquina Salón y pilar esquina Dormitorio 2 según plano
    addWallSegment(0.20, 0.00, 0.20, 0.36, 0.40);
    addWallSegment(6.78, 0.00, 6.78, 0.36, 0.40);

    // 4. FACHADA TERRAZA (cara interior X = 0.00) + RETRANQUEO COCINA (cara interior X = 1.00)
    addWallSegment(-0.125, 0.00, -0.125, 2.34, extT, { isExterior: true }); // Pared ciega TV
    addWallSegment(-0.125, 2.34, -0.125, 4.34, extT, { isExterior: true, sill: 0.02, head: 2.20 }); // Corredera Terraza
    addWallSegment(-0.125, 4.34, -0.125, 5.10, extT, { isExterior: true });
    addWallSegment(-0.25, 5.08, 1.00, 5.08, extT, { isExterior: true });
    addWallSegment(0.875, 5.08, 0.875, 5.72, extT, { isExterior: true });
    addWallSegment(0.875, 5.72, 0.875, 6.52, extT, { isExterior: true, sill: 0.95, head: 2.15 });
    addWallSegment(0.875, 6.52, 0.875, 7.31, extT, { isExterior: true });
    addWallSegment(1.13, 4.955, 1.13, 5.55, 0.26); // Pilar de arranque de la península

    // 5. MURO SUR COCINA (cara interior Z = 7.19), HUECO FRIGORÍFICO Y VESTÍBULO
    addWallSegment(0.75, 7.315, 4.12, 7.315, extT, { isExterior: false });
    addWallSegment(4.06, 6.38, 4.06, 7.31, 0.12);
    addWallSegment(4.00, 6.38, 4.73, 6.38, 0.12);
    addWallSegment(4.00, 5.58, 4.73, 5.58, 0.12);
    addWallSegment(4.06, 4.89, 4.06, 5.58, 0.12);
    addWallSegment(4.00, 4.89, 4.79, 4.89, 0.10);
    addWallSegment(4.73, 4.89, 4.73, 6.48, 0.12);

    // Cerramiento Sur Vestíbulo (puerta de entrada blindada) y Baños (Z = 6.43 interior)
    addWallSegment(4.73, 6.53, 4.95, 6.53, 0.20);
    addWallSegment(4.95, 6.53, 5.81, 6.53, 0.20, { isDoorOpening: true, head: 2.10 });
    addWallSegment(5.81, 6.53, 12.14, 6.53, 0.20);
    addInteriorDoor(4.97, 6.45, 0.82, 0, 1, true);

    // Cerramiento Este (cara interior exacta X = 12.02 -> centro X = 12.12)
    addWallSegment(12.12, -0.12, 12.12, 6.60, 0.20);

    // 6. TABIQUES INTERIORES (0,10 m exactos)
    const intT = 0.10;
    // Salón (X 0..3.73) | Tabique X = 3.73..3.83 (centro 3.78) | Dorm 3 (X 3.83..6.48 = 2,65 m)
    addWallSegment(3.78, 0.00, 3.78, 3.83, intT);
    // Dorm 3 | Tabique X = 6.48..6.58 (centro 6.53) | Dorm 2 (X 6.58..9.23 = 2,65 m)
    addWallSegment(6.53, 0.00, 6.53, 3.83, intT);
    // Dorm 2 | Tabique X = 9.23..9.33 (centro 9.28) | Dorm 1 Suite (X 9.33..12.02 = 2,69 m)
    addWallSegment(9.28, 0.00, 9.28, 3.96, intT);
    addWallSegment(9.28, 3.96, 9.28, 4.76, intT, { isDoorOpening: true, head: 2.08 }); // Puerta Dorm 1
    addWallSegment(9.28, 4.76, 9.28, 6.43, intT); // Tabique entre Baño 2 (X..9.21) y Baño 1 (X 9.31..12.02 = 2,71 m)
    addInteriorDoor(9.32, 4.74, 0.78, Math.PI / 2, -1);

    // Tabique Sur Dormitorios 3 y 2 (Z = 3.78..3.88 -> centro Z = 3.83)
    addWallSegment(3.78, 3.83, 5.58, 3.83, intT);
    addWallSegment(5.58, 3.83, 6.38, 3.83, intT, { isDoorOpening: true, head: 2.08 }); // Puerta Dorm 3
    addWallSegment(6.38, 3.83, 8.35, 3.83, intT);
    addWallSegment(8.35, 3.83, 9.15, 3.83, intT, { isDoorOpening: true, head: 2.08 }); // Puerta Dorm 2
    addWallSegment(9.15, 3.83, 9.28, 3.83, intT);
    addInteriorDoor(6.36, 3.80, 0.76, Math.PI, -1);
    addInteriorDoor(9.13, 3.80, 0.76, Math.PI, -1);

    // Tabique divisorio Armario Vestíbulo y Baño 2 (Baño 2 ancho exacto 2,40 m: X = 6.71 a 9.11, fondo 1,50 m: Z = 4.93 a 6.43)
    addWallSegment(5.94, 4.88, 7.52, 4.88, intT);
    addWallSegment(6.66, 4.88, 6.66, 6.43, intT);
    addWallSegment(9.21, 4.93, 9.21, 6.43, 0.20); // Trasdosado entre baños
    addWallSegment(6.275, 5.90, 6.275, 6.43, 0.67); // Patinillo junto al armario del vestíbulo // Cierre armario vestíbulo / Baño 2
    addWallSegment(7.52, 4.88, 8.30, 4.88, intT, { isDoorOpening: true, head: 2.08 }); // Puerta Baño 2
    addWallSegment(8.30, 4.88, 9.28, 4.88, intT);
    addInteriorDoor(7.54, 4.92, 0.74, 0, -1);

    // Tabique Norte Baño 1 en Suite (Z = 4.83..4.93 -> centro 4.88; fondo libre Baño 1 = 4.93..6.43 = 1,50 m)
    addWallSegment(9.28, 4.88, 10.25, 4.88, intT);
    addWallSegment(10.25, 4.88, 11.03, 4.88, intT, { isDoorOpening: true, head: 2.08 }); // Puerta Baño 1 desde Suite
    addWallSegment(11.03, 4.88, 12.08, 4.88, intT);
    addInteriorDoor(11.01, 4.92, 0.74, Math.PI, 1);

    // 7. ARMARIOS EMPOTRADOS DE OBRA
    buildBuiltInWardrobe(3.88, 3.18, 5.50, 3.78, 'north'); // Dorm 3
    addWallSegment(6.78, 3.18, 6.78, 3.78, 0.40); // Pilar junto al armario del Dorm 2
    buildBuiltInWardrobe(6.98, 3.18, 8.30, 3.78, 'north'); // Dorm 2
    buildBuiltInWardrobe(5.96, 4.95, 6.60, 5.90, 'west');  // Vestíbulo
    // Armario en L de Dormitorio 1 Suite (deja pared izquierda libre para el Tocador y 2,69 m arriba para cama 180 + mesitas)
    addWallSegment(10.28, 3.22, 12.02, 3.22, 0.08);
    addWallSegment(10.34, 3.22, 10.34, 3.86, 0.12);
    buildBuiltInWardrobe(10.40, 3.26, 12.00, 3.84, 'south');
    buildBuiltInWardrobe(11.42, 3.84, 12.00, 4.82, 'west');

    // 8. BAÑOS Y COCINA DE OBRA + ZONA VR + COTAS
    buildBathrooms();
    buildKitchen();
    buildVRZoneMesh();
    buildArchitecturalDimensions();
}

function buildArchitecturalDimensions() {
    addDimensionLine3D(-1.85, 2.50, -0.25, 2.50, '1,60 m');
    addDimensionLine3D(-0.55, -1.00, -0.55, 5.21, '6,21 m');
    addDimensionLine3D(0.00, 0.45, 3.73, 0.45, '3,73 m');
    addDimensionLine3D(2.70, 0.00, 2.70, 7.19, '7,19 m');
    addDimensionLine3D(0.73, 6.20, 3.73, 6.20, '3,00 m');
    addDimensionLine3D(3.83, 0.45, 6.48, 0.45, '2,65 m');
    addDimensionLine3D(5.15, 0.00, 5.15, 3.78, '3,78 m');
    addDimensionLine3D(6.58, 0.45, 9.23, 0.45, '2,65 m');
    addDimensionLine3D(7.90, 0.00, 7.90, 3.78, '3,78 m');
    addDimensionLine3D(9.33, 0.45, 12.02, 0.45, '2,69 m');
    addDimensionLine3D(10.25, 0.00, 10.25, 4.83, '4,83 m');
    addDimensionLine3D(6.71, 5.50, 9.11, 5.50, '2,40 × 1,50');
    addDimensionLine3D(9.31, 5.50, 12.02, 5.50, '2,71 × 1,50');
}
