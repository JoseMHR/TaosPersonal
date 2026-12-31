// Tacoma de Cuchillos
registerAsset({
    type: 'knife_block',
    label: 'Tacoma de Cuchillos',
    size: [14, 22, 34], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1210,
    match: [
        [/tacoma|juego de cuchillos|soporte (de )?cuchillos/, 5]
    ],
    catalog: [
        { tplId: 'knife_block_1', name: 'Tacoma de Cuchillos', category: 'Cocina', order: 1210, color: '#b98d5c', price: 29 }
    ],
    build({ w, d, h, box, mainMat, legMat, chromeMat }) {
        box(w, h * 0.6, d * 0.6, 0, h * 0.3, -d * 0.1, mainMat, 0.012);
        for (let i = 0; i < 4; i++) {
            const x = -w * 0.33 + (i * w * 0.66) / 3;
            box(0.012, h * 0.1, 0.025, x, h * 0.65, -d * 0.1, chromeMat);
            box(0.018, h * 0.3, 0.03, x, h * 0.85, -d * 0.1, legMat, 0.006);
        }
    }
});
