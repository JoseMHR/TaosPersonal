// Mesa con Teclado / Órgano de 61 teclas (tipo Yamaha) encima
registerAsset({
    type: 'console_organ',
    label: 'Mesa con Órgano 61 teclas',
    size: [130, 55, 86], // ancho, fondo, alto total (mesa + teclado) en cm
    room: 'dorm3',
    baseY: 0,
    order: 125,
    isTable: true,
    keywords: ['organo', 'electone', 'liturgico', 'teclado 61 teclas'],
    match: [
        [/organo|armonio|teclado (doble|musical)[^.\n]{0,20}pedal/, 125]
    ],
    catalog: [
        { tplId: 'organ_console', name: 'Mesa con Órgano 61 teclas', category: 'Despacho', order: 55, color: '#b98d5c', price: 249 }
    ],
    build({ w, d, h, box, cyl, mainMat, legMat, whiteMat }) {
        const tableH = 0.74;
        box(w, 0.04, d, 0, tableH - 0.02, 0, mainMat, 0.006);
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => {
            box(0.045, tableH - 0.04, 0.045, sx * (w / 2 - 0.05), (tableH - 0.04) / 2, sz * (d / 2 - 0.05), legMat, 0.006);
        }));

        // Carcasa negra de 95 × 37 cm, una sola tira de 61 teclas (36 blancas + 25 negras)
        const black = new THREE.MeshStandardMaterial({ color: 0x111316, roughness: 0.45 });
        const keyW = Math.min(0.95, w - 0.04), keyD = Math.min(0.37, d - 0.04), keyH = Math.max(0.08, h - tableH);
        box(keyW, keyH * 0.55, keyD, 0, tableH + keyH * 0.275, 0, black, 0.012);
        box(keyW, keyH * 0.45, keyD * 0.5, 0, tableH + keyH * 0.775, -keyD * 0.25, black, 0.012);
        const bed = keyW - 0.07, white = bed / 36, front = keyD / 2 - 0.085;
        const top = tableH + keyH * 0.55;
        for (let i = 0; i < 36; i++) {
            const x = -bed / 2 + white * (i + 0.5);
            box(white - 0.0015, 0.014, 0.145, x, top + 0.007, front, whiteMat, 0.001);
            // Sin tecla negra entre mi-fa y si-do
            if (i < 35 && i % 7 !== 2 && i % 7 !== 6) box(white * 0.55, 0.016, 0.09, x + white / 2, top + 0.02, front - 0.027, black, 0.001);
        }
        // Altavoces, pantalla y botones
        [-1, 1].forEach((s) => cyl(0.042, 0.042, 0.004, s * keyW * 0.38, tableH + keyH + 0.002, -keyD * 0.25, legMat));
        box(0.14, 0.004, 0.06, 0, tableH + keyH + 0.002, -keyD * 0.27, new THREE.MeshBasicMaterial({ color: 0x7dd3fc }));
        for (let i = 0; i < 6; i++) box(0.022, 0.008, 0.016, (i < 3 ? -0.2 : 0.11) + (i % 3) * 0.035, tableH + keyH + 0.004, -keyD * 0.25, whiteMat);
    }
});
