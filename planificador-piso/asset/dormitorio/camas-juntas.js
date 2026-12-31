// 2 Camas de 90 Juntas (180)
registerAsset({
    type: 'twin_beds_joined',
    label: '2 Camas de 90 Juntas (180)',
    size: [180, 198, 98], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 60,
    upholstered: true,
    lengthIsDepth: true,
    match: [
        [/(dos|2) camas/, 70]
    ],
    catalog: [
        { tplId: 'twin_180', name: '2 Camas de 90 Juntas (180 cm)', category: 'Dormitorio', order: 80, color: '#738290', price: 890 }
    ],
    build({ g, w, d, h, mainMat, whiteMat }) {
        const halfW = w / 2;
        const baseH = 0.28;
        const mattH = 0.22;
        // Cabecero corrido tapizado
        const headboard = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.09), mainMat);
        headboard.position.set(0, h / 2, -d / 2 + 0.045);
        headboard.castShadow = true;
        g.add(headboard);

        // Dos bases gemelas de 90 cm y dos colchones individuales visibles unidos
        [-1, 1].forEach((s) => {
            const cx = s * (halfW / 2);
            const base = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.012, baseH, d - 0.09), MATS.oakWood);
            base.position.set(cx, baseH / 2, 0.045);
            base.castShadow = true;

            const matt = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.025, mattH, d - 0.13), whiteMat);
            matt.position.set(cx, baseH + mattH / 2, 0.045);
            matt.castShadow = true;
            matt.receiveShadow = true;

            const plaid = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.018, mattH + 0.018, (d - 0.14) * 0.48), mainMat);
            plaid.position.set(cx, baseH + mattH / 2 + 0.005, d / 2 - ((d - 0.14) * 0.48) / 2 - 0.015);

            const pil = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.14, 0.11, 0.34), whiteMat);
            pil.position.set(cx, baseH + mattH + 0.045, -d / 2 + 0.28);
            pil.rotation.x = 0.14;
            g.add(base, matt, plaid, pil);
        });
    }
});
