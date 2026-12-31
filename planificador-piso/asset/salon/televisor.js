// Televisor Smart TV
registerAsset({
    type: 'tv_wall',
    label: 'Televisor Smart TV',
    size: [167, 7, 96], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 65,
    order: 170,
    match: [
        [/televisor|smart ?tv|\btv\b|television/, 180]
    ],
    catalog: [
        { tplId: 'tv_75', name: 'Smart TV 75" Pared/Mueble', category: 'Salón', order: 20, color: '#111827', price: 1099 }
    ],
    // Las teles se miden por pulgadas de diagonal
    sizeFromText(all) {
        const inches = /\b(\d{2,3})\s*(?:pulgadas|"|”|''|inch)/.exec(all);
        if (!inches) return null;
        return { w: Math.round(Number(inches[1]) * 2.22), d: 7, h: Math.round(Number(inches[1]) * 1.28), source: `${inches[1]} pulgadas` };
    },
    build({ g, w, d, h, screenMat }) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(w, h, Math.max(0.035, d * 0.5)), screenMat);
        panel.position.y = h / 2;
        panel.castShadow = true;
        const bezel = new THREE.Mesh(
            new THREE.BoxGeometry(w - 0.03, h - 0.03, 0.005),
            new THREE.MeshStandardMaterial({ color: 0x162238, roughness: 0.18, metalness: 0.4 })
        );
        bezel.position.set(0, h / 2, Math.max(0.02, d * 0.26));
        g.add(panel, bezel);
    }
});
