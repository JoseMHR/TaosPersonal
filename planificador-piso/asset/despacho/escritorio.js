// Escritorio (solo mesa)
registerAsset({
    type: 'desk',
    label: 'Escritorio (solo mesa)',
    size: [120, 60, 75], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 130,
    isTable: true,
    match: [
        [/escritorio|mesa (de )?(estudio|oficina|ordenador|despacho|gaming|teletrabajo)/, 140]
    ],
    catalog: [
        { tplId: 'desk_plain', name: 'Escritorio Sencillo 120×60', category: 'Despacho', order: 3050, color: '#f5f5f2', price: 79 }
    ],
    build: deskBuilder
});
