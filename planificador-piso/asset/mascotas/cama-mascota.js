// Cama para Mascota
registerAsset({
    type: 'pet_bed',
    label: 'Cama para Mascota',
    size: [60, 50, 18], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1620,
    match: [
        [/cama (de |para )?(el )?(perro|gato|mascota)/, 5]
    ],
    catalog: [
        { tplId: 'pet_bed_1', name: 'Cama para Mascota', category: 'Mascotas', order: 1620, color: '#8b7d72', price: 29 }
    ],
    build({ w, d, h, box, mainMat, accentMat }) {
        box(w, h * 0.45, d, 0, h * 0.225, 0, mainMat, 0.04);
        box(w, h * 0.7, 0.1, 0, h * 0.65, -d / 2 + 0.05, mainMat, 0.048);
        [-1, 1].forEach((s) => box(0.1, h * 0.6, d - 0.08, s * (w / 2 - 0.05), h * 0.6, 0.02, mainMat, 0.048));
        box(w - 0.2, h * 0.2, d - 0.18, 0, h * 0.52, 0.03, accentMat, 0.02);
    }
});
