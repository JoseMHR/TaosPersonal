// Sofá Exterior Terraza
registerAsset({
    type: 'outdoor_sofa',
    label: 'Sofá Exterior Terraza',
    size: [130, 70, 78], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 360,
    upholstered: true,
    hasSeats: true,
    match: [
        [/sofa (de )?(jardin|exterior|terraza)|conjunto (de )?(jardin|terraza)/, 30]
    ],
    catalog: [
        { tplId: 'out_sofa', name: 'Sofá Exterior 2 Plazas', category: 'Terraza', order: 170, size: [128, 68, 76], color: '#e2dcd3', price: 299 }
    ],
    build({ g, w, d, h, mainMat, addLegs }) {
        const frameMat = MATS.oakWood;
        addLegs(0.16, 0.05, 0.02);
        const slatBase = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), frameMat);
        slatBase.position.y = 0.19;
        const backFrame = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.20, 0.06), frameMat);
        backFrame.position.set(0, 0.20 + (h - 0.20) / 2, -d / 2 + 0.03);
        const seatCush = new THREE.Mesh(new THREE.BoxGeometry(w - 0.10, 0.13, d - 0.12), mainMat);
        seatCush.position.set(0, 0.28, 0.03);
        seatCush.castShadow = true;
        [-w * 0.23, w * 0.23].forEach((cx) => {
            const bc = new THREE.Mesh(new THREE.BoxGeometry(w * 0.44, h - 0.36, 0.13), mainMat);
            bc.position.set(cx, 0.34 + (h - 0.36) / 2, -d / 2 + 0.12);
            bc.rotation.x = -0.12;
            g.add(bc);
        });
        g.add(slatBase, backFrame, seatCush);
    }
});
