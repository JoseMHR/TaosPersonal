// Escalera Plegable 4 Peldaños
registerAsset({
    type: 'step_ladder',
    label: 'Escalera Plegable 4 Peldaños',
    size: [48, 80, 130], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1150,
    match: [
        [/escalera (plegable|de tijera|de mano|domestica)|taburete escalera/, 5]
    ],
    catalog: [
        { tplId: 'step_ladder_1', name: 'Escalera Plegable 4 Peldaños', category: 'Limpieza', order: 1150, color: '#c4cad0', price: 39 }
    ],
    build({ w, d, h, box, mainMat, chromeMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => {
            const rail = box(0.028, Math.hypot(h, d / 2), 0.028, sx * (w / 2 - 0.014), h / 2, sz * d / 4, chromeMat);
            rail.rotation.x = -sz * Math.atan2(d / 2, h);
        }));
        for (let i = 1; i <= 4; i++) box(w - 0.05, 0.028, 0.1, 0, (h * i) / 4.4, (d / 2) * (1 - i / 4.4), mainMat, 0.006);
    }
});
