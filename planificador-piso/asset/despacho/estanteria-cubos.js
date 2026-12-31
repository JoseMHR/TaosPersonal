// Estantería de Cubos
registerAsset({
    type: 'cube_shelf',
    label: 'Estantería de Cubos',
    size: [147, 39, 77], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 160,
    tall: true,
    match: [
        [/(estanteria|mueble|libreria)[^.\n]{0,20}cubos|kallax|\bexpedit\b/, 150]
    ],
    catalog: [
        { tplId: 'kallax', name: 'Estantería Cubos 4×2', category: 'Despacho', order: 280, color: '#f5f5f2', price: 79 }
    ],
    // "4x2" -> columnas y filas
    features(text, found) {
        const cubes = /\b([1-6])\s*x\s*([1-6])\b(?!\s*(cm|m\b|x))/.exec(text);
        if (cubes) { found.cols = Number(cubes[1]); found.rows = Number(cubes[2]); }
    },
    build: ({ w, d, h, features, box, mainMat }) => {
        const cols = features.cols || Math.max(1, Math.round(w / 0.37));
        const rows = features.rows || Math.max(1, Math.round(h / 0.37));
        for (let i = 0; i <= cols; i++) box(0.022, h, d, -w / 2 + 0.011 + ((w - 0.022) * i) / cols, h / 2, 0, mainMat);
        for (let j = 0; j <= rows; j++) box(w, 0.022, d, 0, 0.011 + ((h - 0.022) * j) / rows, 0, mainMat);
    }
});
