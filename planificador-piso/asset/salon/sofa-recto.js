// Sofá Recto
registerAsset({
    type: 'sofa',
    label: 'Sofá Recto',
    size: [210, 92, 84], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 30,
    upholstered: true,
    hasSeats: true,
    match: [
        [/sofa|tresillo|futon/, 40]
    ],
    catalog: [
        { tplId: 'sofa_2', name: 'Sofá Recto 3 Plazas', category: 'Salón', order: 3000, color: '#94a3b8', price: 499 }
    ],
    refine: (all, title) => (/chaise|cheslong|chaiselongue|shelong|rinconera/.test(title) ? 'chaise_right' : null),
    // Ancho por defecto según el número de plazas
    widthFor: (features) => [0, 100, 165, 215, 270, 320, 360][features.seats],
    build: (ctx) => sofaBuilder(ctx)
});
