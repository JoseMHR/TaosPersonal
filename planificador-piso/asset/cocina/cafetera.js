// Cafetera Barista
registerAsset({
    type: 'barista_machine',
    label: 'Cafetera Barista',
    size: [34, 32, 38], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 390,
    match: [
        [/cafetera|espresso|barista/, 360]
    ],
    catalog: [
        { tplId: 'barista', name: 'Cafetera Barista (Encimera/Isla)', category: 'Cocina', order: 110, color: '#cbd5e1', price: 549 }
    ],
    build({ g, w, d, h, legMat, whiteMat, chromeMat }) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.82, d * 0.78), chromeMat);
        body.position.set(0, (h * 0.82) / 2, -d * 0.08);
        body.castShadow = true;
        const tray = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, 0.035, d * 0.35), legMat);
        tray.position.set(0, 0.018, d * 0.30);
        const hopper = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.24, w * 0.16, h * 0.22, 16), MATS.glassWindow);
        hopper.position.set(0, h * 0.90, -d * 0.08);
        const groupHead = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 14), legMat);
        groupHead.position.set(0, h * 0.52, d * 0.26);
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.11, 8), legMat);
        handle.rotation.x = Math.PI / 2;
        handle.position.set(0.03, h * 0.50, d * 0.36);
        // Dos tacitas espresso blancas
        [-0.045, 0.045].forEach((cx) => {
            const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.018, 0.045, 12), whiteMat);
            cup.position.set(cx, 0.058, d * 0.28);
            g.add(cup);
        });
        g.add(body, tray, hopper, groupHead, handle);
    }
});
