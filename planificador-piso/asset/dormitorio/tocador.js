// Tocador Maquillaje + Espejo
registerAsset({
    type: 'vanity_desk',
    label: 'Tocador Maquillaje + Espejo',
    size: [82, 40, 135], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 110,
    isTable: true,
    match: [
        [/tocador|maquilla/, 120]
    ],
    catalog: [
        { tplId: 'vanity_led', name: 'Tocador Maquillaje + Espejo LED', category: 'Dormitorio', order: 90, color: '#f8fafc', price: 179 }
    ],
    build({ g, w, d, h, mainMat, accentMat, addLegs }) {
        const tableH = 0.76;
        addLegs(tableH - 0.14, 0.05, 0.016);
        const drawerBox = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), mainMat);
        drawerBox.position.y = tableH - 0.07;
        drawerBox.castShadow = true;
        g.add(drawerBox);

        // Espejo circular Hollywood / LED iluminado
        const mirR = Math.min(w * 0.34, (h - tableH) * 0.46);
        const ledRing = new THREE.Mesh(
            new THREE.TorusGeometry(mirR, 0.016, 12, 28),
            new THREE.MeshBasicMaterial({ color: 0xfff4d2 })
        );
        ledRing.position.set(0, tableH + mirR + 0.05, -d / 2 + 0.05);
        const mirGlass = new THREE.Mesh(new THREE.CylinderGeometry(mirR - 0.01, mirR - 0.01, 0.02, 26), MATS.mirror);
        mirGlass.rotation.x = Math.PI / 2;
        mirGlass.position.copy(ledRing.position);
        g.add(ledRing, mirGlass);

        // Puf / Taburete aterciopelado semi-guardado debajo
        const pouf = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.44, 20), accentMat);
        pouf.position.set(0, 0.22, d / 2 + 0.12);
        pouf.castShadow = true;
        g.add(pouf);
    }
});
