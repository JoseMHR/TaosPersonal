// Caballete (trípode) para Pintar
registerAsset({
    type: 'easel',
    label: 'Caballete para Pintar',
    size: [70, 70, 170], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1910,
    keywords: ['caballete', 'tripode para pintar', 'tripode de pintura'],
    catalog: [
        { tplId: 'easel_1', name: 'Caballete para Pintar + Lienzo', category: 'Decoración', order: 1910, color: '#b98d5c', price: 35 }
    ],
    build({ w, d, h, box, cyl, mainMat, whiteMat }) {
        // Dos patas delanteras abiertas, una trasera, bandeja y lienzo inclinado (mira hacia +Z)
        const leg = (x1, z1, x2, z2, top) => {
            const from = new THREE.Vector3(x1, 0.01, z1), to = new THREE.Vector3(x2, top, z2);
            const mesh = cyl(0.014, 0.018, from.distanceTo(to), 0, 0, 0, mainMat);
            mesh.position.copy(from).add(to).multiplyScalar(0.5);
            mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.sub(from).normalize());
        };
        leg(-w / 2 + 0.02, d * 0.2, -0.03, -0.03, h - 0.01);
        leg(w / 2 - 0.02, d * 0.2, 0.03, -0.03, h - 0.01);
        leg(0, -d / 2 + 0.02, 0, -0.05, h * 0.92);
        box(w * 0.78, 0.035, 0.08, 0, h * 0.46, d * 0.13, mainMat, 0.006);

        const tilt = -0.11;
        const canvas = box(w * 0.82, h * 0.36, 0.025, 0, h * 0.66, d * 0.09, whiteMat, 0.003);
        canvas.rotation.x = tilt;
        [['#2f5d66', -0.1, 0.6, 0.3, 0.1], ['#bd6f50', 0.09, 0.67, 0.2, 0.13], ['#c9a03c', -0.05, 0.73, 0.14, 0.06]].forEach(([tone, x, y, pw, ph]) => {
            const paint = box(pw, ph, 0.004, x, h * y, d * 0.09 + 0.015 - (h * y - h * 0.66) * 0.11, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.7 }));
            paint.rotation.x = tilt;
        });
    }
});
