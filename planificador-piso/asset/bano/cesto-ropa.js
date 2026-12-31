// Cesto de Ropa Sucia
registerAsset({
    type: 'laundry_basket',
    label: 'Cesto de Ropa Sucia',
    size: [40, 40, 60], // ancho, fondo, alto en cm
    room: 'bano2',
    baseY: 0,
    order: 1040,
    match: [
        [/(cesto|canasto|cubo) (de |para )?(la )?(ropa|colada)|ropa sucia/, 5]
    ],
    catalog: [
        { tplId: 'laundry_basket_1', name: 'Cesto de Ropa Sucia', category: 'Baño', order: 1040, color: '#c9a06c', price: 25 }
    ],
    build({ w, d, h, cyl, mainMat, accentMat }) {
        const r = Math.min(w, d) / 2;
        cyl(r, r * 0.86, h - 0.04, 0, (h - 0.04) / 2, 0, mainMat);
        cyl(r * 1.02, r * 1.02, 0.04, 0, h - 0.02, 0, accentMat);
        [0.3, 0.6].forEach((k) => cyl(r * 0.97, r * 0.96, 0.02, 0, h * k, 0, accentMat));
    }
});
