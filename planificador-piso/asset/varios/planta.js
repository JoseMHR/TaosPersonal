// Planta / Maceta
registerAsset({
    type: 'plant',
    label: 'Planta / Maceta',
    size: [50, 50, 130], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 340,
    match: [
        [/planta|maceta|macetero/, 330]
    ],
    catalog: [
        { tplId: 'plant_big', name: 'Planta de Interior Grande', category: 'Decoración', order: 3120, color: '#2e7d32', price: 35 }
    ],
    build({ g, w, h, color, legMat }) {
        const potH = Math.min(0.42, h * 0.35);
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.34, w * 0.26, potH, 16), legMat);
        pot.position.y = potH / 2;
        const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(Math.min(w, h) * 0.38, 1), new THREE.MeshStandardMaterial({ color: new THREE.Color(color || '#2e7d32'), roughness: 0.7 }));
        foliage.position.y = potH + (h - potH) * 0.52;
        foliage.castShadow = true;
        g.add(pot, foliage);
    }
});
