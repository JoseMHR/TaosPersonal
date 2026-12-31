'use strict';
// Zeta A-1-2-H: distribución del botón Ejemplo

// ============================================================================
// 4. DISTRIBUCIÓN POR DEFECTO ("Ejemplo") PERSONALIZADA AL DETALLE
// ============================================================================
// Colores de pared del Ejemplo (el resto de estancias conserva el color que tengan)
const EXAMPLE_PAINT = { salon: '#b5d5ee', dorm2: '#cfe8c9' };

function getPersonalizedExampleLayout() {
    return [
        // 1. SALÓN (Sin mesa de comedor, chaise longue pegada al lado de la ventana, TV 75" a ~3,20 m y espacio VR 2×2 m libre)
        {
            name: 'Sofá Cama Chaise Longue (chaise junto ventana)',
            room: 'salon',
            archetype: 'sofabed_left', // Con rotDeg 270 (mirando a la TV), el lado -X local queda junto a la ventana (-Z)
            w: 2.55, d: 1.58, h: 0.86, y: 0,
            x: 2.92, z: 1.35, rotDeg: 270,
            color: '#8b9099', legColor: '#1e293b',
            price: 1199, url: 'https://www.ikea.com/es/es/cat/sofas-chaise-longue-ka005/'
        },
        {
            name: 'Mueble Bajo TV Minimalista 180 cm',
            room: 'salon',
            archetype: 'tv_unit',
            w: 1.80, d: 0.36, h: 0.44, y: 0,
            x: 0.22, z: 1.42, rotDeg: 90,
            color: '#f5f5f2', legColor: '#1e293b',
            price: 229, url: 'https://www.ikea.com/es/es/cat/muebles-tv-10475/'
        },
        {
            name: 'Smart TV 75" 4K QLED/OLED (Óptima a 3,2 m)',
            room: 'salon',
            archetype: 'tv_wall',
            w: 1.67, d: 0.07, h: 0.96, y: 0.65,
            x: 0.07, z: 1.45, rotDeg: 90,
            color: '#111827', legColor: '#111827',
            price: 1099, url: 'https://www.pccomponentes.com/televisores/75-pulgadas'
        },

        // 2. COCINA + ISLA BREAKFAST + ESCURRIDOR Y FREIDORA SIN ACEITE
        {
            name: 'Cafetera Espresso Barista (Zona Breakfast)',
            room: 'cocina',
            archetype: 'barista_machine',
            w: 0.34, d: 0.32, h: 0.38, y: 0.90,
            x: 1.44, z: 5.16, rotDeg: 90,
            color: '#cbd5e1', legColor: '#1e293b',
            price: 549, url: 'https://www.amazon.es/s?k=sage+barista+express'
        },
        {
            name: 'Tostadora Compacta Desayuno',
            room: 'cocina',
            archetype: 'toaster',
            w: 0.28, d: 0.19, h: 0.20, y: 0.90,
            x: 1.37, z: 5.49, rotDeg: 90,
            color: '#e2e8f0', legColor: '#1e293b',
            price: 49, url: 'https://www.amazon.es/s?k=tostadora+acero'
        },
        {
            name: 'Taburete Isla Breakfast 1',
            room: 'cocina',
            archetype: 'stool',
            w: 0.40, d: 0.40, h: 0.66, y: 0,
            x: 1.58, z: 4.76, rotDeg: 180,
            color: '#cbd2d9', legColor: '#1e293b',
            price: 79, url: 'https://www.sklum.com/es/comprar-taburetes-altos'
        },
        {
            name: 'Taburete Isla Breakfast 2',
            room: 'cocina',
            archetype: 'stool',
            w: 0.40, d: 0.40, h: 0.66, y: 0,
            x: 2.36, z: 4.76, rotDeg: 180,
            color: '#cbd2d9', legColor: '#1e293b',
            price: 79, url: 'https://www.sklum.com/es/comprar-taburetes-altos'
        },
        {
            name: 'Escurridor de Platos (junto al fregadero)',
            room: 'cocina',
            archetype: 'dish_rack',
            w: 0.42, d: 0.32, h: 0.28, y: 0.90,
            x: 1.54, z: 6.86, rotDeg: 180,
            color: '#475569', legColor: '#cbd5e1',
            price: 29, url: 'https://www.amazon.es/s?k=escurridor+platos+cocina'
        },
        {
            name: 'Tabla de Cortar',
            room: 'cocina',
            archetype: 'cutting_board',
            w: 0.45, d: 0.30, h: 0.03, y: 0.90,
            x: 2.53, z: 6.86, rotDeg: 180,
            color: '#c9a06c', legColor: '#1e293b',
            price: 15, url: 'https://www.amazon.es/s?k=tabla+de+cortar+madera'
        },
        {
            name: 'Freidora sin Aceite Airfryer XXL 6,5L',
            room: 'cocina',
            archetype: 'airfryer',
            w: 0.32, d: 0.32, h: 0.34, y: 0.90,
            x: 1.17, z: 6.86, rotDeg: 180,
            color: '#111827', legColor: '#cbd5e1',
            price: 139, url: 'https://www.amazon.es/s?k=freidora+sin+aceite+cosori'
        },

        // 3. TERRAZA CUBIERTA (Huerto vertical + Mueble almacenaje + Sofá terraza + Mesita)
        {
            name: 'Huerto Vertical Madera 4 Niveles',
            room: 'terraza',
            archetype: 'vertical_garden',
            w: 0.85, d: 0.36, h: 1.55, y: 0,
            x: -0.45, z: 1.82, rotDeg: 270,
            color: '#2e7d32', legColor: '#b98d5c',
            price: 115, url: 'https://www.leroymerlin.es/productos/jardin-y-terraza/huertos-urbanos/'
        },
        {
            name: 'Armario Exterior Almacenaje Terraza',
            room: 'terraza',
            archetype: 'storage_cabinet',
            w: 0.85, d: 0.45, h: 1.68, y: 0,
            x: -0.69, z: 4.93, rotDeg: 180,
            color: '#cbd5e1', legColor: '#334155',
            price: 149, url: 'https://www.leroymerlin.es/productos/jardin-y-terraza/casetas-y-armarios-de-exterior/'
        },
        {
            name: 'Sofá Exterior Terraza 2 Plazas',
            room: 'terraza',
            archetype: 'outdoor_sofa',
            w: 1.28, d: 0.68, h: 0.76, y: 0,
            x: -0.62, z: 0.55, rotDeg: 270,
            color: '#e2dcd3', legColor: '#b98d5c',
            price: 299, url: 'https://www.ikea.com/es/es/cat/sofas-jardin-21960/'
        },
        {
            name: 'Mesita Baja Terraza',
            room: 'terraza',
            archetype: 'table_rect',
            w: 0.65, d: 0.45, h: 0.42, y: 0,
            x: -1.42, z: 0.55, rotDeg: 90,
            color: '#b98d5c', legColor: '#1e293b',
            price: 69, url: 'https://www.ikea.com/es/es/cat/mesas-jardin-21964/'
        },

        // 4. DORMITORIO 1 PRINCIPAL (Dos camas de 90 cm juntas = 180 cm + mesita + Tocador maquillaje esposa)
        {
            name: '2 Camas de 90 cm Juntas (180×195 + Cabecero)',
            room: 'dorm1',
            archetype: 'twin_beds_joined',
            w: 1.80, d: 1.98, h: 0.98, y: 0,
            x: 11.01, z: 1.44, rotDeg: 270,
            color: '#738290', legColor: '#b98d5c',
            price: 890, url: 'https://www.ikea.com/es/es/cat/camas-dobles-16284/'
        },
        {
            name: 'Mesita de Noche Suite Ventana',
            room: 'dorm1',
            archetype: 'cabinet',
            w: 0.40, d: 0.35, h: 0.50, y: 0,
            x: 11.80, z: 0.34, rotDeg: 270,
            color: '#caa577', legColor: '#8c6840',
            price: 69, url: 'https://www.ikea.com/es/es/cat/mesitas-noche-20656/'
        },
        {
            name: 'Tocador Maquillaje con Espejo LED y Puf',
            room: 'dorm1',
            archetype: 'vanity_desk',
            w: 0.82, d: 0.40, h: 1.35, y: 0,
            x: 11.82, z: 2.76, rotDeg: 270,
            color: '#f8fafc', legColor: '#caa577',
            price: 179, url: 'https://www.ikea.com/es/es/cat/tocadores-20657/'
        },

        // 5. DORMITORIO 3 — DESPACHO TELETRABAJO 1 (Escritorio + Mesa con órgano en pared Este; Recreativa + Estantería + Armario en pared Oeste)
        {
            name: 'Escritorio Elevable 1 (160×75) + Monitor + Portátil',
            room: 'dorm3',
            archetype: 'standing_desk',
            w: 1.60, d: 0.75, h: 0.75, y: 0,
            x: 6.10, z: 0.82, rotDeg: 270,
            color: '#b98d5c', legColor: '#1e293b',
            price: 259, url: 'https://www.ikea.com/es/es/cat/escritorios-mesas-ordenador-20649/'
        },
        {
            name: 'Silla Ergonómica Despacho 1',
            room: 'dorm3',
            archetype: 'office_chair',
            w: 0.77, d: 0.70, h: 1.18, y: 0,
            x: 5.33, z: 0.82, rotDeg: 90,
            color: '#334155', legColor: '#0f172a',
            price: 199, url: 'https://www.ikea.com/es/es/cat/sillas-escritorio-20652/'
        },
        {
            name: 'Mesa con Órgano 61 teclas',
            room: 'dorm3',
            archetype: 'console_organ',
            w: 1.30, d: 0.55, h: 0.86, y: 0,
            x: 6.20, z: 2.29, rotDeg: 270,
            color: '#b98d5c', legColor: '#1e293b',
            price: 249, url: 'https://www.amazon.es/s?k=yamaha+61+teclas'
        },
        {
            name: 'Máquina Recreativa Arcade',
            room: 'dorm3',
            archetype: 'arcade_machine',
            w: 0.65, d: 0.75, h: 1.72, y: 0,
            x: 4.215, z: 0.345, rotDeg: 90,
            color: '#1f2329', legColor: '#1e293b',
            price: 399, url: ''
        },
        {
            name: 'Estantería Despacho 1 (negra)',
            room: 'dorm3',
            archetype: 'bookshelf',
            w: 0.60, d: 0.34, h: 1.55, y: 0,
            x: 4.01, z: 0.99, rotDeg: 90,
            color: '#1f2329', legColor: '#1e293b', subdivisions: 4,
            price: 79, url: 'https://www.ikea.com/es/es/cat/librerias-10382/'
        },

        // 6. DORMITORIO 2 — DESPACHO TELETRABAJO 2 (Escritorio PC + Escritorio Impresora 3D/Manualidades en pared Este; Cama plegable + Estantería entre pilares Oeste)
        {
            name: 'Escritorio Elevable 2 (160×75) + Monitor + Portátil',
            room: 'dorm2',
            archetype: 'standing_desk',
            w: 1.60, d: 0.75, h: 0.75, y: 0,
            x: 8.85, z: 0.82, rotDeg: 270,
            color: '#b98d5c', legColor: '#1e293b',
            price: 259, url: 'https://www.ikea.com/es/es/cat/escritorios-mesas-ordenador-20649/'
        },
        {
            name: 'Silla Ergonómica Despacho 2',
            room: 'dorm2',
            archetype: 'office_chair',
            w: 0.77, d: 0.70, h: 1.18, y: 0,
            x: 8.08, z: 0.82, rotDeg: 90,
            color: '#475569', legColor: '#0f172a',
            price: 199, url: 'https://www.ikea.com/es/es/cat/sillas-escritorio-20652/'
        },
        {
            name: 'Mesa Bambu Lab A1 + Manualidades',
            room: 'dorm2',
            archetype: 'craft_3d_desk',
            w: 1.36, d: 0.70, h: 0.75, y: 0,
            x: 8.875, z: 2.33, rotDeg: 270,
            color: '#e2dcd3', legColor: '#1e293b',
            price: 229, url: 'https://www.ikea.com/es/es/cat/escritorios-mesas-ordenador-20649/'
        },
        {
            name: 'Cama Nido Despacho 2 (220,7×110,5)',
            room: 'dorm2',
            archetype: 'trundle_bed',
            w: 2.207, d: 1.105, h: 0.86, y: 0,
            x: 7.14, z: 1.47, rotDeg: 90,
            color: '#c4714f', legColor: '#334155',
            price: 299, url: 'https://www.amazon.es/s?k=cama+nido'
        },

        // 7. BÁSICOS PROPUESTOS (salen del catálogo; llevan "(básico)" para localizarlos y quitarlos)
        // Salón
        fromCatalog('router_1', 'salon', 0.22, 2.15, 90, { y: 0.44 }),
        fromCatalog('curtain_1', 'salon', 1.46, 0.09, 0),
        fromCatalog('curtain_1', 'salon', 0.09, 3.34, 90),
        // Dormitorios
        fromCatalog('lamp_table', 'dorm1', 11.80, 0.34, 270, { y: 0.50 }),
        fromCatalog('roller_blind_1', 'dorm1', 10.35, 0.05, 0),
        fromCatalog('roller_blind_1', 'dorm2', 7.82, 0.05, 0, { w: 1.06 }),
        fromCatalog('roller_blind_1', 'dorm3', 5.02, 0.05, 0),
        // Entrada
        fromCatalog('shoe_bench_1', 'vestibulo', 4.95, 5.26, 90),
        fromCatalog('umbrella_stand_1', 'vestibulo', 4.89, 5.69, 90, { w: 0.20, d: 0.20 }),
        fromCatalog('wall_hooks_1', 'vestibulo', 4.84, 5.22, 90),
        // Baño 1 (suite)
        fromCatalog('towel_radiator_1', 'bano1', 9.75, 4.99, 0),
        fromCatalog('bath_mat_1', 'bano1', 10.95, 5.55, 90),
        fromCatalog('toilet_brush_1', 'bano1', 9.40, 5.98, 0),
        fromCatalog('bathroom_column_1', 'bano1', 9.49, 5.48, 90),
        // Baño 2
        fromCatalog('towel_radiator_1', 'bano2', 8.75, 4.99, 0),
        fromCatalog('bath_mat_1', 'bano2', 7.70, 5.55, 90),
        fromCatalog('toilet_brush_1', 'bano2', 8.37, 5.80, 0),
        fromCatalog('laundry_basket_1', 'bano2', 8.88, 5.32, 0),
        fromCatalog('waste_bin_1', 'bano2', 8.98, 5.75, 0),
        // Terraza cubierta (lavadora, fregona y aspiradora van dentro de muebles)
        fromCatalog('drying_rack_1', 'terraza', -1.51, 3.75, 90, { w: 1.60 }),
        // Cocina: cubos de basura bajo la ventana
        fromCatalog('recycling_bin_1', 'cocina', 1.19, 6.12, 90),
        // Rincón de pintura y proyector
        fromCatalog('easel_1', 'terraza', -0.61, -0.55, 270, { name: 'Caballete para Pintar + Lienzo' }),
        fromCatalog('projector_1', 'dorm1', 11.55, 1.44, 270, { name: 'Proyector sobre la cama' }),
        // Entradita: lo primero que se ve al abrir la puerta
        fromCatalog('console_table_1', 'vestibulo', 5.00, 4.01, 0, { name: 'Consola de la entradita', w: 1.10, d: 0.25, color: '#b98d5c' }),
        fromCatalog('round_mirror_1', 'vestibulo', 5.00, 3.905, 0, { name: 'Espejo redondo de la entradita' }),
        fromCatalog('fountain_1', 'vestibulo', 4.72, 4.01, 0, { name: 'Fuente de agua decorativa', y: 0.80 }),
        fromCatalog('vase_1', 'vestibulo', 5.37, 4.01, 0, { name: 'Jarrón de la entradita', w: 0.18, d: 0.18, h: 0.42, y: 0.80 }),
        // Almacenaje de los despachos
        fromCatalog('wardrobe3', 'dorm3', 4.04, 2.01, 90, { name: 'Armario de almacenaje Despacho 1', w: 1.38, d: 0.40, h: 2.00, price: 229 }),
        fromCatalog('book_80', 'dorm2', 7.13, 0.185, 90, { name: 'Mini estantería alta junto a la ventana', w: 0.35, d: 0.28, h: 2.00, subdivisions: 6, price: 45 }),
        // Cómoda baja y estrecha frente a la cama (queda por debajo de la imagen del proyector)
        fromCatalog('chest', 'dorm1', 9.46, 1.44, 90, { name: 'Cómoda baja frente a la cama', w: 1.00, d: 0.25, h: 0.60, price: 79 }),
        // 8. ALMACENAJE
        fromCatalog('living_cabinet_1', 'salon', 3.52, 3.24, 270, { name: 'Mueble Alto de Salón junto al sofá' }),
        fromCatalog('wall_cabinet_1', 'salon', 0.18, 1.42, 90, { name: 'Altillo sobre la TV', w: 1.80, h: 0.50, y: 1.75, price: 119 }),
        fromCatalog('storage_trunk_1', 'terraza', -1.57, 1.75, 90, { name: 'Arcón de almacenaje terraza' }),
        fromCatalog('toilet_shelf_1', 'bano1', 9.78, 6.28, 180, { name: 'Estantería sobre inodoro (suite)' }),
        fromCatalog('toilet_shelf_1', 'bano2', 8.67, 6.28, 180, { name: 'Estantería sobre inodoro (baño 2)' })
    ];
}

// Mueble del catálogo colocado en el plano; "changes" sustituye cualquier dato
function fromCatalog(tplId, room, x, z, rotDeg, changes = {}) {
    const { defaultRoom, category, order, ...item } = DEFAULT_CATALOG.find((c) => c.tplId === tplId);
    return { ...item, name: `${item.name} (básico)`, room, x, z, rotDeg, ...changes };
}
