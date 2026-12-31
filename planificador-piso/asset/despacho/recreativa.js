// Máquina Recreativa Arcade
registerAsset({
    type: 'arcade_machine',
    label: 'Máquina Recreativa Arcade',
    size: [65, 75, 172], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 1940,
    tall: true,
    keywords: ['recreativa', 'arcade', 'maquina de juegos'],
    catalog: [
        { tplId: 'arcade_1', name: 'Máquina Recreativa Arcade', category: 'Tecnología', order: 1940, color: '#1f2329', price: 399 }
    ],
    build({ g, w, d, h, box, cyl, mainMat, screenMat, chromeMat }) {
        const neon = (color) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.6 });
        const back = -d / 2;
        // Laterales, mueble inferior con monedero y trasera
        [-1, 1].forEach((s) => {
            box(0.03, h, d * 0.62, s * (w / 2 - 0.015), h / 2, back + d * 0.31, mainMat, 0.008);
            box(0.03, 0.9, d * 0.38, s * (w / 2 - 0.015), 0.45, back + d * 0.81, mainMat, 0.008);
            box(0.004, h * 0.55, 0.035, s * (w / 2 + 0.001), h * 0.5, back + d * 0.3, neon(0xe11d74));
        });
        box(w - 0.06, 0.86, d * 0.82, 0, 0.43, back + d * 0.41, mainMat);
        box(w - 0.06, h - 0.86, 0.03, 0, 0.86 + (h - 0.86) / 2, back + 0.015, mainMat);
        box(0.18, 0.24, 0.008, 0, 0.42, back + d * 0.82 + 0.004, chromeMat, 0.003);
        [-0.04, 0.04].forEach((x) => box(0.012, 0.05, 0.004, x, 0.47, back + d * 0.82 + 0.01, neon(0xf97316)));

        // Mandos: dos joysticks y sus botones
        const panel = box(w - 0.06, 0.05, d * 0.34, 0, 0.9, back + d * 0.77, screenMat, 0.01);
        panel.rotation.x = 0.12;
        [-1, 1].forEach((s) => {
            cyl(0.008, 0.008, 0.07, s * w * 0.27, 0.955, back + d * 0.77, chromeMat);
            cyl(0.022, 0.022, 0.035, s * w * 0.27, 1.0, back + d * 0.77, neon(s < 0 ? 0xef4444 : 0x3b82f6));
            for (let i = 0; i < 3; i++) cyl(0.014, 0.014, 0.014, s * (w * 0.15 - i * 0.04), 0.93, back + d * 0.8, neon(0xfacc15));
        });

        // Pantalla inclinada con juego y rótulo luminoso
        const screen = new THREE.Group();
        screen.position.set(0, 1.23, back + d * 0.4);
        screen.rotation.x = -0.2;
        const glass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.08, 0.48, 0.03), screenMat);
        screen.add(glass);
        [[-0.14, 0.1, 0x22c55e], [-0.05, 0.1, 0x22c55e], [0.04, 0.1, 0x22c55e], [0.13, 0.1, 0x22c55e], [-0.09, 0.02, 0xa855f7], [0.0, 0.02, 0xa855f7], [0.09, 0.02, 0xa855f7], [0.01, -0.07, 0xfacc15], [0.0, -0.16, 0x38bdf8]].forEach(([x, y, color]) => {
            const sprite = new THREE.Mesh(new THREE.PlaneGeometry(0.045, 0.035), new THREE.MeshBasicMaterial({ color }));
            sprite.position.set(x, y, 0.017);
            screen.add(sprite);
        });
        g.add(screen);
        box(w - 0.06, 0.17, 0.05, 0, h - 0.095, back + d * 0.56, neon(0x7c3aed), 0.006);
        box(w * 0.55, 0.05, 0.006, 0, h - 0.095, back + d * 0.56 + 0.028, neon(0xfacc15));
        box(w, 0.025, d * 0.66, 0, h - 0.0125, back + d * 0.33, mainMat, 0.006);
    }
});
