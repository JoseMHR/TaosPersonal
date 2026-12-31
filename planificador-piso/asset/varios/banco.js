// Banco
registerAsset({
    type: 'bench',
    label: 'Banco',
    size: [110, 38, 46], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 290,
    upholstered: true,
    match: [
        [/\bbanco\b|banqueta/, 270]
    ],
    catalog: [
        { tplId: 'bench_hall', name: 'Banco de Entrada', category: 'Entrada', order: 3110, color: '#b98d5c', price: 59 }
    ],
    build: ({ w, d, h, box, addLegs, accentMat, mainMat }) => {
        addLegs(h - 0.09, 0.05, 0.02);
        box(w, 0.04, d, 0, h - 0.07, 0, mainMat);
        box(w, 0.06, d, 0, h - 0.025, 0, accentMat, 0.025);
    }
});
