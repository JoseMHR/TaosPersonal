// Sofá Chaise (derecha, visto de frente)
registerAsset({
    type: 'chaise_right',
    label: 'Sofá Chaise (derecha, visto de frente)',
    size: [255, 158, 86], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 10,
    upholstered: true,
    hasSeats: true,
    flipTo: 'chaise_left',
    sideLabel: 'Derecha',
    aliases: ['chaise'],
    match: [
        [/chaise|cheslong|chaiselongue|shelong|rinconera|sofa (en )?l\b/, 20]
    ],
    catalog: [
        { tplId: 'chaise_r', name: 'Sofá Chaise Longue 255 cm', category: 'Salón', order: 10, color: '#cfc8bc', price: 1199 }
    ],
    // Huella en planta en forma de L: [x, z, ancho, fondo] relativos al centro
    footprint: ({ w, d }) => chaiseFootprint(w, d, 1),
    // Si la ficha dice que la chaise va a la izquierda, se usa la otra variante
    refine: (all) => (/(chaise|cheslong|longue|rinconera)[^.;\n]{0,30}izquierd|izquierd[^.;\n]{0,15}(chaise|cheslong)/.test(all) ? 'chaise_left' : null),
    build: chaiseBuilder(1)
});
