// Escritorio + Monitor + Portátil
registerAsset({
    type: 'office_desk',
    label: 'Escritorio + Monitor + Portátil',
    size: [140, 70, 75], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 120,
    isTable: true,
    catalog: [
        { tplId: 'desk_setup', name: 'Escritorio + Monitor + Portátil', category: 'Despacho', order: 50, color: '#b98d5c', price: 259 }
    ],
    build(ctx) {
        const { g, w, d, h, mainMat, legMat } = ctx;
        const deskH = h;
        const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.036, d), mainMat);
        top.position.y = deskH - 0.018;
        top.castShadow = true;
        top.receiveShadow = true;
        g.add(top);

        // Patas metálicas en U modernas
        [-w / 2 + 0.06, w / 2 - 0.06].forEach((lx) => {
            const legU = new THREE.Mesh(new THREE.BoxGeometry(0.04, deskH - 0.036, d - 0.08), legMat);
            legU.position.set(lx, (deskH - 0.036) / 2, 0);
            legU.castShadow = true;
            g.add(legU);
        });

        addDeskGear(ctx, deskH);
    }
});
