// Cubo de Reciclaje (3 compartimentos)
registerAsset({
    type: 'recycling_bin',
    label: 'Cubo de Reciclaje (3 compartimentos)',
    size: [70, 35, 60], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1130,
    match: [
        [/(cubo|contenedor) (de )?(basura|reciclaje)|cubo de reciclar/, 5]
    ],
    catalog: [
        { tplId: 'recycling_bin_1', name: 'Cubo de Reciclaje (3 compartimentos)', category: 'Limpieza', order: 1130, color: '#c4cad0', price: 59 }
    ],
    build({ w, d, h, box, mainMat, chromeMat }) {
        ['#e5c04a', '#3f6488', '#6b4a32'].forEach((tone, i) => {
            const x = -w / 3 + (i * w) / 3;
            box(w / 3 - 0.012, h - 0.05, d, x, (h - 0.05) / 2, 0, mainMat, 0.02);
            box(w / 3 - 0.012, 0.045, d, x, h - 0.022, 0, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.5 }), 0.012);
            box(0.09, 0.02, 0.05, x, 0.03, d / 2 + 0.01, chromeMat);
        });
    }
});
