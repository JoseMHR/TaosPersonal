// Puf
registerAsset({
    type: 'pouf',
    label: 'Puf',
    size: [50, 50, 42], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 50,
    upholstered: true,
    match: [
        [/\bpuff?\b|\bpouf\b|reposapies/, 60]
    ],
    catalog: [
        { tplId: 'pouf_1', name: 'Puf Redondo', category: 'Salón', order: 3010, color: '#c9a03c', price: 35 }
    ],
    build: ({ w, d, h, features, box, cyl, accentMat }) => {
        if (features.round === false) box(w, h, d, 0, h / 2, 0, accentMat, 0.08);
        else {
            const r = Math.min(w, d) / 2;
            cyl(r, r * 0.96, h - 0.05, 0, (h - 0.05) / 2, 0, accentMat);
            cyl(r * 0.88, r, 0.05, 0, h - 0.025, 0, accentMat);
        }
    }
});
