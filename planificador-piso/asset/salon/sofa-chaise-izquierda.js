// Sofá Chaise (izquierda, visto de frente)
registerAsset({
    type: 'chaise_left',
    label: 'Sofá Chaise (izquierda, visto de frente)',
    size: [255, 158, 86], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 20,
    upholstered: true,
    hasSeats: true,
    flipTo: 'chaise_right',
    sideLabel: 'Izquierda',
    footprint: ({ w, d }) => chaiseFootprint(w, d, -1),
    build: chaiseBuilder(-1)
});
