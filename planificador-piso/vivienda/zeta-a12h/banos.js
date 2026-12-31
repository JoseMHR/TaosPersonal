'use strict';
// Zeta A-1-2-H: baños (obra)

function buildBathrooms() {
    const g = groups.bathrooms;
    // Baño 2 (X 6.71..9.11 = 2,40 m; Z 4.93..6.43 = 1,50 m): Bañera izquierda, lavabo e inodoro
    const tub = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.54, 1.46), MATS.ceramicWhite);
    tub.position.set(7.07, 0.27, 5.68);
    const tubIn = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.04, 1.28), new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.2 }));
    tubIn.position.set(7.07, 0.53, 5.68);
    g.add(tub, tubIn);
    addVanityAndMirror(g, 7.88, 6.18, 0.72);
    addToilet(g, 8.66, 6.12, Math.PI);

    // Baño 1 Suite (X 9.31..12.02 = 2,71 m; Z 4.93..6.43 = 1,50 m): Ducha derecha con mampara, lavabo e inodoro
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.035, 1.46), MATS.ceramicWhite);
    tray.position.set(11.62, 0.018, 5.68);
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.95, 0.96), MATS.glassRailing);
    screen.position.set(11.24, 0.98, 5.93);
    g.add(tray, screen);
    addVanityAndMirror(g, 10.62, 6.18, 0.82);
    addToilet(g, 9.78, 6.12, Math.PI);
}
