// PLANTILLA DE MUEBLE NUEVO
// 1) Copia este fichero en la carpeta que toque, sin el "_" (p. ej. asset/salon/mesa-billar.js)
// 2) Cambia los datos
// 3) Ejecuta: python3 herramientas/actualizar-assets.py
registerAsset({
    type: 'mesa_billar',              // identificador único, no lo cambies una vez usado
    label: 'Mesa de Billar',          // nombre en el desplegable "Forma / Tipo 3D"
    size: [220, 120, 80],             // ancho, fondo, alto en cm
    room: 'salon',                    // salon, cocina, terraza, dorm1, dorm2, dorm3, vestibulo
    baseY: 0,                         // 0 = suelo, 90 = sobre encimera
    keywords: ['billar'],             // palabras de la ficha de tienda que lo identifican
    catalog: [
        { tplId: 'billar_1', name: 'Mesa de Billar 220', category: 'Salón', color: '#1f6f4a', price: 499 }
    ],

    // Opción A: forma programada. Unidades en METROS, centro de la huella en x=0,z=0 y suelo en y=0.
    //   box(ancho, alto, fondo, x, y, z, material, radioCantos)
    //   cyl(radioArriba, radioAbajo, alto, x, y, z, material)
    //   Materiales: mainMat (color elegido), accentMat, legMat, whiteMat, chromeMat, screenMat
    build({ w, d, h, box, addLegs, legMat }) {
        addLegs(h - 0.18, 0.12, 0.05);
        box(w, 0.18, d, 0, h - 0.09, 0, legMat, 0.02);
        box(w - 0.16, 0.02, d - 0.16, 0, h + 0.005, 0);
    }

    // Opción B: quita "build" y pega las piezas que devuelve la IA ("Copiar encargo"), en CM:
    // parts: [
    //     { shape: 'box', size: [220, 18, 120], pos: [0, 71, 0], material: 'wood', main: true }
    // ]

    // Otras opciones: tucksUnder (cabe bajo una mesa), isTable, upholstered, tall, hidden, ignoreCollision
});
