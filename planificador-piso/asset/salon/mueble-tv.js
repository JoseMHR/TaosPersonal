// Mueble Bajo TV
registerAsset({
    type: 'tv_unit',
    label: 'Mueble Bajo TV',
    size: [180, 40, 45], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 180,
    match: [
        [/mueble (de |para )?(la )?(tv|television|tele)|mesa (de )?(tv|television)/, 170]
    ],
    catalog: [
        { tplId: 'tv_low', name: 'Mueble Bajo TV 180 cm', category: 'Salón', order: 30, size: [180, 36, 44], color: '#f5f5f2', price: 229 }
    ],
    build: plainUnlessDetailed(cabinetBuilder(0, 3, 0.10))
});
