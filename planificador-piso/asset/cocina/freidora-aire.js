// Freidora sin Aceite (Airfryer)
registerAsset({
    type: 'airfryer',
    label: 'Freidora sin Aceite (Airfryer)',
    size: [32, 32, 34], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 410,
    match: [
        [/freidora|air ?fryer/, 350]
    ],
    catalog: [
        { tplId: 'airfryer', name: 'Freidora sin Aceite (Airfryer)', category: 'Cocina', order: 130, color: '#111827', price: 139 }
    ],
    build({ g, w, d, h, box, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, MATS.applianceDark, 0.035);
        box(w * 0.86, 0.006, 0.006, 0, h * 0.56, d / 2 + 0.002, chromeMat);
        box(w * 0.36, 0.035, 0.05, 0, h * 0.42, d / 2 + 0.022, chromeMat, 0.012);
        const ledDisp = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.45, h * 0.14), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        ledDisp.position.set(0, h * 0.75, d / 2 + 0.002);
        g.add(ledDisp);
    }
});
