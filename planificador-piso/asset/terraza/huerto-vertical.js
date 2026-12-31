// Huerto Vertical
registerAsset({
    type: 'vertical_garden',
    label: 'Huerto Vertical',
    size: [85, 36, 155], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 350,
    match: [
        [/huerto|jardin vertical/, 320]
    ],
    catalog: [
        { tplId: 'v_garden', name: 'Huerto Vertical 4 Niveles', category: 'Terraza', order: 150, color: '#2e7d32', price: 115 }
    ],
    build({ g, w, d, h }) {
        const woodMat = MATS.oakWood;
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.7 });
        const leafLightMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.7 });

        [-w / 2 + 0.025, w / 2 - 0.025].forEach((px) => {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.045, h, 0.05), woodMat);
            post.position.set(px, h / 2, -d / 2 + 0.04);
            post.castShadow = true;
            g.add(post);
        });

        const tiers = 4;
        for (let t = 0; t < tiers; t++) {
            const ty = 0.24 + (t * (h - 0.36)) / (tiers - 1);
            const trough = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.14, d * 0.78), woodMat);
            trough.position.set(0, ty, 0.02);
            trough.castShadow = true;
            g.add(trough);

            for (let b = 0; b < 4; b++) {
                const bx = -w * 0.33 + (b * w * 0.66) / 3;
                const herb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.095, 1), (b + t) % 2 === 0 ? leafMat : leafLightMat);
                herb.position.set(bx, ty + 0.11, 0.03);
                herb.castShadow = true;
                g.add(herb);
            }
        }
    }
});
