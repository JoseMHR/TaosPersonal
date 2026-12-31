// Proyector de Techo (apagado; el encendido está en proyector-encendido.js)
registerAsset({
    type: 'projector',
    label: 'Proyector de Techo',
    size: [30, 25, 45], // ancho, fondo, alto (con soporte al techo) en cm
    room: 'dorm1',
    baseY: 205,
    order: 1920,
    ignoreCollision: true,
    flipTo: 'projector_on',
    sideLabel: 'Apagado',
    flipActionLabel: '▶ Encender / apagar proyector',
    flipToast: '📽️ Proyector encendido (con muros en «Todo» se ve sobre la pared)',
    keywords: ['proyector', 'videoproyector'],
    catalog: [
        { tplId: 'projector_1', name: 'Proyector de Techo', category: 'Tecnología', order: 1920, color: '#f3f3ef', price: 299 }
    ],
    build: buildProjector
});
