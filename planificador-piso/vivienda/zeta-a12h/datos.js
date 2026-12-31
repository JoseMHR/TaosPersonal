'use strict';
// Zeta A-1-2-H: estancias, zonas de pintura y límites

// Estancias verificadas al centímetro según Planos-casa.pdf
const A12H_ROOMS = {
    terraza:   { id: 'terraza',   name: 'Terraza Cubierta',      area: '9,92 m²',  cx: -1.05, cz: 2.10, bounds: [-1.85, -0.25, -1.00, 5.21] },
    salon:     { id: 'salon',     name: 'Salón (Zona Estar/VR)', area: '26,21 m²', cx: 1.86,  cz: 2.15, bounds: [0.00, 3.73, 0.00, 4.95] },
    cocina:    { id: 'cocina',    name: 'Cocina + Isla Breakfast', area: 'Incluida', cx: 2.45, cz: 6.10, bounds: [1.00, 4.00, 4.95, 7.19] },
    vestibulo: { id: 'vestibulo', name: 'Vestíbulo',             area: '3,76 m²',  cx: 5.36,  cz: 5.45, bounds: [4.79, 5.94, 3.88, 6.43] },
    distrib:   { id: 'distrib',   name: 'Distribuidor',          area: '3,14 m²',  cx: 7.25,  cz: 4.35, bounds: [3.83, 9.23, 3.88, 4.83] },
    dorm3:     { id: 'dorm3',     name: 'Dorm. 3 (Despacho 1)',  area: '9,96 m²',  cx: 5.15,  cz: 1.65, bounds: [3.83, 6.48, 0.00, 3.78] },
    dorm2:     { id: 'dorm2',     name: 'Dorm. 2 (Despacho 2)',  area: '9,65 m²',  cx: 7.90,  cz: 1.65, bounds: [6.58, 9.23, 0.00, 3.78] },
    dorm1:     { id: 'dorm1',     name: 'Dorm. 1 Suite',         area: '12,78 m²', cx: 10.67, cz: 1.85, bounds: [9.33, 12.02, 0.00, 4.83] },
    bano2:     { id: 'bano2',     name: 'Baño 2',                area: '3,46 m²',  cx: 7.91,  cz: 5.68, bounds: [6.71, 9.11, 4.93, 6.43] },
    bano1:     { id: 'bano1',     name: 'Baño 1 Suite',          area: '4,06 m²',  cx: 10.66, cz: 5.68, bounds: [9.31, 12.02, 4.93, 6.43] }
};

// Zonas de pintura [x1, x2, z1, z2]
const A12H_PAINT_ZONES = [
    { key: 'salon',     name: 'Salón-Cocina',            rects: [[0, 3.76, 0, 4.955], [1.00, 4.00, 4.955, 7.19]] },
    { key: 'dorm1',     name: 'Dormitorio 1',            rects: [[9.33, 12.02, 0, 4.83]] },
    { key: 'dorm2',     name: 'Dormitorio 2',            rects: [[6.58, 9.23, 0, 3.78]] },
    { key: 'dorm3',     name: 'Dormitorio 3',            rects: [[3.83, 6.48, 0, 3.78]] },
    { key: 'bano1',     name: 'Baño 1',                  rects: [[9.33, 12.02, 4.93, 6.43]] },
    { key: 'bano2',     name: 'Baño 2',                  rects: [[6.71, 9.11, 4.93, 6.43]] },
    { key: 'vestibulo', name: 'Vestíbulo / Distribuidor', rects: [[3.76, 9.23, 3.88, 4.83], [4.79, 5.94, 4.83, 6.43]] }
];

const A12H_BOUNDS = { minX: -1.85, maxX: 12.25, minZ: -1.05, maxZ: 7.40 };
