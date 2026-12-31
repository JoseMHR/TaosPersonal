// Altavoz de Suelo (torre)
registerAsset({
    type: 'speakers',
    label: 'Altavoz de Suelo (torre)',
    size: [22, 26, 95], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1340,
    match: [
        [/altavo(z|ces)|home cinema|subwoofer/, 5]
    ],
    catalog: [
        { tplId: 'speakers_1', name: 'Altavoz de Suelo (torre)', category: 'Tecnología', order: 1340, color: '#6b4a32', price: 129 }
    ],
    build({ w, d, h, box, cyl, mainMat, screenMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        [[0.84, 0.035], [0.62, 0.075], [0.38, 0.075]].forEach(([k, r]) => {
            cyl(r, r, 0.012, 0, h * k, d / 2, screenMat).rotation.x = Math.PI / 2;
            cyl(r * 0.3, r * 0.3, 0.018, 0, h * k, d / 2 + 0.002, chromeMat).rotation.x = Math.PI / 2;
        });
    }
});
