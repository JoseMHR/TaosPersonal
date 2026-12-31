// Robot Aspirador + Base
registerAsset({
    type: 'robot_vacuum',
    label: 'Robot Aspirador + Base',
    size: [36, 45, 45], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1120,
    match: [
        [/robot (aspirador|limpiador)|roomba|conga/, 5]
    ],
    catalog: [
        { tplId: 'robot_vacuum_1', name: 'Robot Aspirador + Base', category: 'Limpieza', order: 1120, color: '#1f2329', price: 299 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, screenMat }) {
        box(w * 0.8, h, 0.12, 0, h / 2, -d / 2 + 0.06, mainMat, 0.03);
        cyl(w / 2, w / 2, 0.08, 0, 0.045, d / 2 - w / 2, mainMat);
        cyl(0.045, 0.045, 0.025, 0, 0.097, d / 2 - w / 2, chromeMat);
        box(0.06, 0.008, 0.02, 0, 0.09, d / 2 - 0.06, screenMat);
    }
});
