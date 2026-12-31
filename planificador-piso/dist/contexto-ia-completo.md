# Contexto del proyecto: Planificador 3D
Generado el 2026-12-30 por herramientas/contexto-ia.py.

**Este fichero incluye el código completo. Al proponer cambios indica la ruta y el bloque exacto que se sustituye.**

## Reglas y mapa (AGENTS.md)

Web estática con Three.js, sin compilación ni dependencias instaladas. Se abre con doble clic en `index.html`.
Esta carpeta es la fuente. `../Archivo/*.html` es la versión antigua de un solo fichero: no se edita.

### Dónde tocar

| Quiero cambiar… | Fichero |
|---|---|
| Un mueble (forma, medidas, precio, palabras clave, catálogo) | `asset/<categoría>/<mueble>.js` |
| Añadir un mueble | copiar `asset/_plantilla.js` + `python3 herramientas/actualizar-assets.py` |
| Formas comunes (cajones, sofás, chaise, patas) | `js/muebles/formas.js` |
| Puerta, armario empotrado, inodoro, lavabo | `asset/obra/` |
| Distribución del botón Ejemplo | `vivienda/zeta-a12h/ejemplo.js` |
| Muros, ventanas, puertas, terraza del piso | `vivienda/zeta-a12h/plano.js` |
| Cocina / baños de obra | `vivienda/zeta-a12h/cocina.js`, `banos.js` |
| Estancias, superficies, zonas de pintura | `vivienda/zeta-a12h/datos.js` |
| Botones, paneles, modales (marcado) | `index.html` |
| Estilos propios | `css/estilos.css` (el resto son clases Tailwind en el HTML) |
| Analizador de fichas de tienda | `js/creador/analizador.js` |
| IA (encargo, Gemini) | `js/creador/ia.js` |
| Pestaña + Mueble y vista previa | `js/creador/formulario.js` |
| Pintura | `js/pintura.js` |
| Guardar, cargar, deshacer | `js/proyecto/guardado.js` |
| Nuevo proyecto, editor de planos, JSON de vivienda | `js/planos/` |
| Cámara, ratón, teclado, sol | `js/escena/` |
| Colisiones, inspector, catálogo | `js/muebles/` |
| Lista de compra, CSV | `js/compra/` |

### Reglas
- Scripts clásicos, no módulos (`import`/`export` rompen el doble clic). Todo es global; el orden está en `js/indice.js`.
- Fichero nuevo en `js/` o `vivienda/`: añadirlo a `js/indice.js`. `asset/indice.js` se genera, no se edita.
- Unidades: la escena en metros (`1 = 1 m`); `size` de los assets en cm. +X derecha del plano, +Z abajo, +Y altura.
- No renombrar el `type` de un asset ni las claves de `localStorage`: los proyectos guardados dependen de ellos.
- Muebles con dos estados (abrir/cerrar, encender/apagar): dos assets enlazados con `flipTo`; el no habitual lleva `hidden` y `foldsOnLoad`. Si algo depende de dónde esté colocado, `build` asigna `g.userData.update` (se llama en cada fotograma).
- El parser trabaja con texto sin acentos y en minúsculas (`keywords` y `match`).
- La `category` de una ficha de catálogo debe ser una de las pestañas (`data-cat`) de `index.html`; en `asset/<carpeta>/` puede haber las carpetas que hagan falta.

### Comprobar después de cada cambio
```bash
node herramientas/probar.js              # carga en Chrome, dibuja todos los muebles y revisa el Ejemplo
node herramientas/probar.js captura.png  # además guarda una captura
python3 herramientas/empaquetar.py       # siempre al final: regenera dist/planificador.html
python3 herramientas/contexto-ia.py      # dist/contexto-ia-completo.md: todo el proyecto en un fichero para otra IA
```

### Móvil y tablet
El usuario pasa al móvil o la tablet **solo** `dist/planificador.html`: allí `index.html` suelto no arranca porque no encuentra sus carpetas. Necesita internet (Three.js y Tailwind).

## Ficheros
asset/: un mueble por fichero (ver tabla), asset/obra/: elementos de obra, asset/_plantilla.js: modelo para uno nuevo.

- AGENTS.md (48 líneas): Reglas y mapa del proyecto
- css/estilos.css (43 líneas): Estilos propios
- herramientas/actualizar-assets.py (17 líneas): Regenera asset/indice.js con todos los .js de asset/ (los que empiezan por _ se ignoran).
- herramientas/contexto-ia.py (207 líneas): Genera un único fichero con el contexto del proyecto (mapa + código) para pasárselo a una IA.
- herramientas/empaquetar.py (41 líneas): Genera dist/planificador.html: todo en un solo fichero (para Canvas o para enviarlo).
- herramientas/probar.js (77 líneas): Abre la web en Chrome sin ventana y comprueba que nada se ha roto. Uso: node herramientas/probar.js [captura.png]
- index.html (849 líneas): Marcado de la pantalla y arranque de Three.js
- js/arranque.js (41 líneas): Arranque de la aplicación (lo llama el cargador cuando todos los ficheros están listos)
- js/cargador.js (27 líneas): Carga los ficheros en orden. Son scripts clásicos para que la web funcione con doble clic, sin servidor.
- js/compra/exportar.js (43 líneas): Resumen final, copiar lista y CSV
- js/compra/lista.js (147 líneas): Lista de compra y presupuesto
- js/creador/analizador.js (262 líneas): Lee la ficha de producto (texto + URL)
- js/creador/formulario.js (311 líneas): Pestaña + Mueble: foto, vista previa y alta
- js/creador/ia.js (96 líneas): Modelado con IA (Gemini o chat externo)
- js/escena/camara.js (122 líneas): Vistas 3D / 2D / persona
- js/escena/cotas.js (38 líneas): Rótulos y líneas de cota
- js/escena/escena.js (202 líneas): Escena Three.js, sol, etiquetas y bucle de dibujo
- js/escena/muros.js (160 líneas): Suelos, muros y altura de corte
- js/escena/raton-teclado.js (158 líneas): Arrastre, selección y atajos de teclado
- js/escena/zona-vr.js (58 líneas): Zona de realidad virtual
- js/indice.js (47 líneas): Orden de carga. Un fichero nuevo en js/ o vivienda/ se añade aquí (los de asset/ van en asset/indice.js).
- js/muebles/catalogo.js (56 líneas): Pestaña Catálogo (las fichas salen de asset/)
- js/muebles/colisiones.js (84 líneas): Huellas, colisiones y aperturas bloqueadas
- js/muebles/construir.js (80 líneas): Construye el modelo 3D de un mueble a partir de su ficha en asset/
- js/muebles/formas.js (410 líneas): Formas y piezas compartidas por los muebles de asset/
- js/muebles/gestion.js (117 líneas): Añadir, reconstruir y quitar muebles
- js/muebles/inspector-eventos.js (116 líneas): Botones y campos del panel del mueble seleccionado
- js/muebles/inspector.js (156 líneas): Panel del mueble seleccionado y cotas de paso
- js/muebles/registro.js (39 líneas): Registro de muebles: cada fichero de asset/ llama a registerAsset (ver asset/_plantilla.js)
- js/nucleo/estado.js (96 líneas): Estado global de la aplicación
- js/nucleo/materiales.js (101 líneas): Materiales y texturas
- js/nucleo/util.js (17 líneas): Utilidades generales
- js/pintura.js (119 líneas): Pintura de paredes por estancia
- js/planos/editor.js (273 líneas): Editor / calco de plano 2D
- js/planos/nuevo-proyecto.js (62 líneas): Modal Nuevo proyecto
- js/planos/personalizado.js (189 líneas): Viviendas propias: validar JSON y levantar muros
- js/planos/plano-activo.js (91 líneas): Cambiar la vivienda que se está viendo
- js/proyecto/botones-archivo.js (22 líneas): Botones Guardar, Cargar y Deshacer
- js/proyecto/guardado.js (168 líneas): Autoguardado, deshacer y ficheros .json
- js/ui/avisos.js (38 líneas): Avisos, portapapeles y botones de muros
- js/ui/barra.js (86 líneas): Pestañas, vistas, muros, VR, cotas, Ejemplo y Vacío
- js/ui/eventos.js (30 líneas): Conecta todos los eventos de la interfaz
- vivienda/zeta-a12h/banos.js (23 líneas): Zeta A-1-2-H: baños (obra)
- vivienda/zeta-a12h/cocina.js (84 líneas): Zeta A-1-2-H: cocina Urban (obra)
- vivienda/zeta-a12h/datos.js (29 líneas): Zeta A-1-2-H: estancias, zonas de pintura y límites
- vivienda/zeta-a12h/ejemplo.js (313 líneas): Zeta A-1-2-H: distribución del botón Ejemplo
- vivienda/zeta-a12h/plano.js (171 líneas): Zeta A-1-2-H: muros, puertas, armarios, terraza y cotas

## Muebles
"Forma" indica la función de js/muebles/formas.js que reutiliza; "propia" = dibujada en su fichero. cabinetBuilder(cajones, puertas, alto de patas en m).

| Fichero (asset/) | type | Nombre | An×Fo×Al cm | Estancia | Forma | Catálogo (precio €) |
|---|---|---|---|---|---|---|
| bano/alfombrilla-bano.js | bath_mat | Alfombrilla de Baño | 70×45×2 | bano1 | propia | Alfombrilla de Baño (15) |
| bano/armario-espejo.js | mirror_cabinet | Armario Espejo de Baño | 60×15×65 | bano1 | propia | Armario Espejo de Baño (79) |
| bano/bascula.js | bath_scale | Báscula de Baño | 30×30×4 | bano1 | propia | Báscula de Baño (19) |
| bano/cesto-ropa.js | laundry_basket | Cesto de Ropa Sucia | 40×40×60 | bano2 | propia | Cesto de Ropa Sucia (25) |
| bano/columna-bano.js | bathroom_column | Columna de Baño | 35×30×170 | bano1 | propia | Columna de Baño (89) |
| bano/escobilla.js | toilet_brush | Escobillero WC | 12×12×40 | bano1 | propia | Escobillero WC (12) |
| bano/estante-inodoro.js | toilet_shelf | Estantería sobre Inodoro | 65×26×170 | bano2 | propia | Estantería sobre Inodoro (45) |
| bano/papelera.js | waste_bin | Papelera de Baño / Oficina | 22×22×30 | bano1 | propia | Papelera de Baño / Oficina (14) |
| bano/toallero-radiador.js | towel_radiator | Radiador Toallero | 50×10×110 | bano1 | propia | Radiador Toallero (119) |
| clima/aire-split.js | air_conditioner | Aire Acondicionado Split (pared) | 85×22×30 | salon | propia | Aire Acondicionado Split (pared) (699) |
| clima/deshumidificador.js | dehumidifier | Deshumidificador / Purificador | 34×24×55 | dorm1 | propia | Deshumidificador / Purificador (149) |
| clima/radiador-electrico.js | electric_radiator | Radiador / Calefactor de Aceite | 50×24×65 | dorm1 | propia | Radiador / Calefactor de Aceite (69) |
| clima/ventilador-pie.js | standing_fan | Ventilador de Pie | 42×40×130 | salon | propia | Ventilador de Pie (45) |
| clima/ventilador-techo.js | ceiling_fan | Ventilador de Techo con Luz | 120×120×35 | salon | propia | Ventilador de Techo con Luz (129) |
| cocina/batidora.js | blender | Batidora de Vaso | 18×18×42 | cocina | propia | Batidora de Vaso (49) |
| cocina/cafetera.js | barista_machine | Cafetera Barista | 34×32×38 | cocina | propia | Cafetera Barista (Encimera/Isla) (549) |
| cocina/carrito-cocina.js | kitchen_cart | Carrito Auxiliar de Cocina | 65×40×88 | cocina | propia | Carrito Auxiliar de Cocina (69) |
| cocina/dispensador-agua.js | water_dispenser | Dispensador de Agua | 32×34×100 | cocina | propia | Dispensador de Agua (119) |
| cocina/escurridor.js | dish_rack | Escurridor de Platos | 42×32×28 | cocina | propia | Escurridor de Platos (junto al fregadero) (29) |
| cocina/freidora-aire.js | airfryer | Freidora sin Aceite (Airfryer) | 32×32×34 | cocina | propia | Freidora sin Aceite (Airfryer) (139) |
| cocina/frigorifico-libre.js | fridge | Frigorífico Combi (exento) | 60×66×186 | cocina | propia | Frigorífico Combi (exento) (549) |
| cocina/frutero.js | fruit_bowl | Frutero | 30×30×16 | cocina | propia | Frutero (18) |
| cocina/hervidor.js | kettle | Hervidor de Agua | 22×16×26 | cocina | propia | Hervidor de Agua (34) |
| cocina/lavadora.js | washing_machine | Lavadora / Secadora | 60×60×85 | cocina | propia | Lavadora 8 kg (349) |
| cocina/microondas.js | microwave | Microondas Sobremesa | 48×36×28 | cocina | propia | Microondas Sobremesa (99) |
| cocina/robot-cocina.js | food_processor | Robot de Cocina | 30×30×38 | cocina | propia | Robot de Cocina (449) |
| cocina/tabla-cortar.js | cutting_board | Tabla de Cortar | 45×30×3 | cocina | propia | Tabla de Cortar (15) |
| cocina/taburete.js | stool | Taburete Isla / Barra | 40×40×66 | cocina | simpleSeat | Taburete Isla Breakfast (79) |
| cocina/tacoma-cuchillos.js | knife_block | Tacoma de Cuchillos | 14×22×34 | cocina | propia | Tacoma de Cuchillos (29) |
| cocina/tostadora.js | toaster | Tostadora | 28×19×20 | cocina | propia | Tostadora Desayuno (49) |
| cocina/vinoteca.js | wine_cooler | Vinoteca | 30×57×82 | cocina | propia | Vinoteca (199) |
| comedor/mesa-comedor.js | dining_table | Mesa de Comedor | 140×85×75 | salon | propia | Mesa de Comedor 140×85 (199) |
| comedor/mesa-rectangular.js | table_rect | Mesa Rectangular | 120×70×75 | salon | propia | Mesita Baja Terraza (69); Mesa Comedor Cristal 150×85 (Opcional) (299) |
| comedor/mesa-redonda.js | table_round | Mesa Redonda | 90×90×75 | salon | propia | Mesa Redonda 90 cm (129) |
| comedor/silla-auxiliar.js | chair | Silla Auxiliar | 46×48×82 | salon | simpleSeat | Silla Comedor Tapizada (Opcional) (59) |
| comedor/silla-comedor.js | dining_chair | Silla de Comedor | 46×52×86 | salon | propia | Silla de Comedor con Respaldo (49) |
| decoracion/aplique.js | wall_lamp | Aplique de Pared | 16×18×24 | dorm1 | propia | Aplique de Pared (29) |
| decoracion/balda-pared.js | wall_shelf | Balda de Pared | 80×22×25 | salon | propia | Balda de Pared (19) |
| decoracion/caballete.js | easel | Caballete para Pintar | 70×70×170 | terraza | propia | Caballete para Pintar + Lienzo (35) |
| decoracion/chimenea-electrica.js | electric_fireplace | Chimenea Eléctrica | 110×24×75 | salon | propia | Chimenea Eléctrica (249) |
| decoracion/cortina.js | curtain | Cortina (par) | 200×12×240 | salon | propia | Cortina (par) (49) |
| decoracion/cuadro.js | picture_frame | Cuadro / Lámina | 80×3×60 | salon | propia | Cuadro / Lámina (35) |
| decoracion/estor-bajado.js | roller_blind_down | Estor Enrollable (bajado) | 120×7×140 | dorm3 | propia |  |
| decoracion/estor.js | roller_blind | Estor Enrollable | 120×7×140 | dorm3 | propia | Estor Enrollable (29) |
| decoracion/jarron.js | vase | Jarrón con Flores Secas | 28×28×65 | salon | propia | Jarrón con Flores Secas (29) |
| decoracion/lampara-techo.js | ceiling_lamp | Lámpara de Techo Colgante | 45×45×45 | salon | propia | Lámpara de Techo Colgante (49) |
| decoracion/reloj-pared.js | wall_clock | Reloj de Pared | 40×5×40 | cocina | propia | Reloj de Pared (22) |
| deporte/bici-estatica.js | exercise_bike | Bicicleta Estática | 55×105×120 | dorm2 | propia | Bicicleta Estática (199) |
| deporte/cinta-correr.js | treadmill | Cinta de Correr | 75×160×125 | dorm2 | propia | Cinta de Correr (349) |
| deporte/esterilla-pesas.js | yoga_mat | Esterilla y Mancuernas | 180×80×16 | dorm2 | propia | Esterilla y Mancuernas (39) |
| despacho/archivador.js | filing_cabinet | Archivador / Cajonera con Ruedas | 40×50×62 | dorm3 | propia | Archivador / Cajonera con Ruedas (69) |
| despacho/cama-plegable-abierta.js | folding_bed_open | Cama Individual Plegable (Abierta) | 200×108×108 | dorm3 | propia |  |
| despacho/cama-plegable.js | folding_bed | Cama Individual Plegable (90×190) | 200×38×108 | dorm3 | propia | Cama Individual Plegable 90×190 (Cerrada) (549) |
| despacho/escritorio-elevable-subido.js | standing_desk_up | Escritorio Elevable Eléctrico (de pie) | 160×75×117 | dorm3 | buildStandingDesk |  |
| despacho/escritorio-elevable.js | standing_desk | Escritorio Elevable Eléctrico | 160×75×75 | dorm3 | buildStandingDesk | Escritorio Elevable Eléctrico 160×75 (259) |
| despacho/escritorio-equipado.js | office_desk | Escritorio + Monitor + Portátil | 140×70×75 | dorm3 | addDeskGear | Escritorio + Monitor + Portátil (259) |
| despacho/escritorio-impresora-3d.js | craft_3d_desk | Mesa Bambu Lab A1 + Manualidades | 136×70×75 | dorm2 | propia | Mesa Bambu Lab A1 + Manualidades (229) |
| despacho/escritorio.js | desk | Escritorio (solo mesa) | 120×60×75 | dorm3 | deskBuilder | Escritorio Sencillo 120×60 (79) |
| despacho/estanteria-cubos.js | cube_shelf | Estantería de Cubos | 147×39×77 | dorm3 | propia | Estantería Cubos 4×2 (79) |
| despacho/estanteria.js | bookshelf | Estantería con Baldas | 80×34×160 | dorm3 | propia | Estantería Despacho 80 cm (89) |
| despacho/organo.js | console_organ | Mesa con Órgano 61 teclas | 130×55×86 | dorm3 | propia | Mesa con Órgano 61 teclas (249) |
| despacho/pizarra.js | whiteboard | Pizarra Blanca | 90×4×60 | dorm3 | propia | Pizarra Blanca (29) |
| despacho/recreativa.js | arcade_machine | Máquina Recreativa Arcade | 65×75×172 | dorm3 | propia | Máquina Recreativa Arcade (399) |
| despacho/silla-oficina.js | office_chair | Silla Oficina Ergonómica | 64×64×118 | dorm3 | propia | Silla Oficina Ergonómica (199) |
| dormitorio/armario-ropero.js | wardrobe | Armario Ropero | 150×55×200 | dorm1 | addFronts | Armario 3 Puertas 150 (249) |
| dormitorio/baul-pie-cama.js | storage_trunk | Baúl / Arcón Pie de Cama | 120×42×45 | dorm1 | propia | Baúl / Arcón Pie de Cama (89) |
| dormitorio/burro-ropa.js | clothes_rail | Burro / Perchero de Ropa | 100×45×160 | dorm1 | propia | Burro / Perchero de Ropa (29) |
| dormitorio/cama-nido-abierta.js | trundle_bed_open | Cama Nido (abierta) | 220.7×204.5×86 | dorm2 | buildTrundleBed |  |
| dormitorio/cama-nido.js | trundle_bed | Cama Nido (diván) | 220.7×110.5×86 | dorm2 | buildTrundleBed | Cama Nido (diván) (299) |
| dormitorio/cama.js | bed | Cama Individual / Doble | 156×198×100 | dorm1 | propia | Cama de Matrimonio 150×190 (299) |
| dormitorio/camas-juntas.js | twin_beds_joined | 2 Camas de 90 Juntas (180) | 180×198×98 | dorm1 | propia | 2 Camas de 90 Juntas (180 cm) (890) |
| dormitorio/comoda.js | drawer_chest | Cómoda / Cajonera | 80×45×95 | dorm1 | `cabinetBuilder(4, 0, 0.07)` | Cómoda 4 Cajones (119) |
| dormitorio/espejo.js | mirror | Espejo | 60×4×160 | dorm1 | propia | Espejo de Cuerpo Entero (49) |
| dormitorio/galan-noche.js | valet_stand | Galán de Noche | 45×35×110 | dorm1 | propia | Galán de Noche (45) |
| dormitorio/lampara-mesa.js | table_lamp | Lámpara de Mesa | 28×28×45 | dorm1 | lampBuilder | Lámpara de Mesilla (25) |
| dormitorio/litera.js | bunk_bed | Litera 90×190 | 198×100×160 | dorm2 | propia | Litera 90×190 (299) |
| dormitorio/mesita-noche-basica.js | cabinet | Mesita de Noche (básica) | 40×35×50 | dorm1 | `plainUnlessDetailed(cabinetBuilder(1, 0, 0.06))` | Mesita de Noche 40 cm (69) |
| dormitorio/mesita-noche.js | nightstand | Mesita de Noche | 45×38×52 | dorm1 | `cabinetBuilder(2, 0, 0.12)` |  |
| dormitorio/sillon-cama-abierto.js | chair_bed_open | Sofá Cama 1 Plaza (abierto) | 90×200×85 | dorm3 | propia |  |
| dormitorio/sillon-cama.js | chair_bed | Sofá Cama 1 Plaza | 90×90×85 | dorm3 | propia | Sofá Cama 1 Plaza (249) |
| dormitorio/tocador.js | vanity_desk | Tocador Maquillaje + Espejo | 82×40×135 | dorm1 | propia | Tocador Maquillaje + Espejo LED (179) |
| entrada/colgador-pared.js | wall_hooks | Colgador de Pared | 70×8×18 | vestibulo | propia | Colgador de Pared (22) |
| entrada/espejo-redondo.js | round_mirror | Espejo Redondo de Pared | 70×4×70 | vestibulo | propia | Espejo Redondo 70 cm (45) |
| entrada/fuente-decorativa.js | tabletop_fountain | Fuente de Agua Decorativa | 30×20×34 | vestibulo | propia | Fuente de Agua Decorativa (39) |
| entrada/mueble-recibidor.js | console_table | Consola de Recibidor | 90×30×80 | vestibulo | propia | Consola de Recibidor (89) |
| entrada/paraguero.js | umbrella_stand | Paragüero | 24×24×75 | vestibulo | propia | Paragüero (19) |
| entrada/perchero.js | coat_rack | Perchero de Pie | 45×45×175 | vestibulo | propia | Perchero de Pie (35) |
| entrada/zapatero-banco.js | shoe_bench | Zapatero Banco con Asiento | 60×30×48 | vestibulo | propia | Zapatero Banco con Asiento (59) |
| infantil/baul-juguetes.js | toy_box | Baúl de Juguetes | 70×40×45 | dorm2 | propia | Baúl de Juguetes (39) |
| infantil/cuna.js | crib | Cuna de Bebé | 124×66×92 | dorm1 | propia | Cuna de Bebé (149) |
| infantil/trona.js | high_chair | Trona | 55×70×95 | salon | propia | Trona (59) |
| limpieza/aspiradora-escoba.js | stick_vacuum | Aspiradora Escoba | 26×24×115 | vestibulo | propia | Aspiradora Escoba (179) |
| limpieza/cubo-fregona.js | mop_bucket | Cubo y Fregona | 40×32×130 | cocina | propia | Cubo y Fregona (18) |
| limpieza/cubo-reciclaje.js | recycling_bin | Cubo de Reciclaje (3 compartimentos) | 70×35×60 | cocina | propia | Cubo de Reciclaje (3 compartimentos) (59) |
| limpieza/escalera-plegable.js | step_ladder | Escalera Plegable 4 Peldaños | 48×80×130 | vestibulo | propia | Escalera Plegable 4 Peldaños (39) |
| limpieza/robot-aspirador.js | robot_vacuum | Robot Aspirador + Base | 36×45×45 | vestibulo | propia | Robot Aspirador + Base (299) |
| limpieza/secadora.js | dryer | Secadora | 60×60×85 | cocina | propia | Secadora (399) |
| limpieza/tabla-planchar.js | ironing_board | Tabla de Planchar | 125×38×92 | dorm1 | propia | Tabla de Planchar (35) |
| limpieza/tendedero.js | drying_rack | Tendedero Plegable | 170×55×100 | terraza | propia | Tendedero Plegable (29) |
| mascotas/cama-mascota.js | pet_bed | Cama para Mascota | 60×50×18 | salon | propia | Cama para Mascota (29) |
| mascotas/rascador.js | cat_tree | Rascador para Gato | 50×50×120 | salon | propia | Rascador para Gato (49) |
| salon/alfombra.js | rug | Alfombra | 200×150×2 | salon | propia | Alfombra Salón Suave (129) |
| salon/altillo-pared.js | wall_cabinet | Armario de Pared (altillo) | 120×35×60 | salon | addFronts | Armario de Pared (altillo) (79) |
| salon/aparador.js | sideboard | Aparador / Buffet | 160×40×75 | salon | `cabinetBuilder(2, 3, 0.14)` | Aparador 3 Puertas 160 (219) |
| salon/lampara-pie.js | floor_lamp | Lámpara de Pie | 40×40×160 | salon | lampBuilder | Lámpara de Pie (49) |
| salon/mesa-auxiliar.js | side_table | Mesa Auxiliar Redonda | 45×45×55 | salon | propia | Mesa Auxiliar Redonda (35) |
| salon/mesa-centro.js | coffee_table | Mesa de Centro | 100×60×42 | salon | propia | Mesa de Centro 100×60 (99) |
| salon/mueble-alto.js | living_cabinet | Mueble Alto de Salón | 110×40×200 | salon | addFronts | Mueble Alto de Salón (puertas + baldas) (229) |
| salon/mueble-tv.js | tv_unit | Mueble Bajo TV | 180×40×45 | salon | `plainUnlessDetailed(cabinetBuilder(0, 3, 0.10))` | Mueble Bajo TV 180 cm (229) |
| salon/puf.js | pouf | Puf | 50×50×42 | salon | propia | Puf Redondo (35) |
| salon/revistero.js | magazine_rack | Revistero | 35×20×38 | salon | propia | Revistero (19) |
| salon/sillon.js | armchair | Sillón / Butaca | 82×82×92 | salon | sofaBuilder | Butaca Relax (199) |
| salon/sofa-cama-chaise-derecha-abierto.js | sofabed_right_open | Sofá Cama Chaise Longue (derecha, abierto) | 255×180×86 | salon | buildSofaBedOpen |  |
| salon/sofa-cama-chaise-derecha.js | sofabed_right | Sofá Cama Chaise Longue (derecha) | 255×158×86 | salon | `chaiseBuilder(1)` | Sofá Cama Chaise Longue 255 cm (1199) |
| salon/sofa-cama-chaise-izquierda-abierto.js | sofabed_left_open | Sofá Cama Chaise Longue (izquierda, abierto) | 255×180×86 | salon | buildSofaBedOpen |  |
| salon/sofa-cama-chaise-izquierda.js | sofabed_left | Sofá Cama Chaise Longue (izquierda) | 255×158×86 | salon | `chaiseBuilder(-1)` |  |
| salon/sofa-chaise-derecha.js | chaise_right | Sofá Chaise (derecha, visto de frente) | 255×158×86 | salon | `chaiseBuilder(1)` | Sofá Chaise Longue 255 cm (1199) |
| salon/sofa-chaise-izquierda.js | chaise_left | Sofá Chaise (izquierda, visto de frente) | 255×158×86 | salon | `chaiseBuilder(-1)` |  |
| salon/sofa-recto.js | sofa | Sofá Recto | 210×92×84 | salon | sofaBuilder | Sofá Recto 3 Plazas (499) |
| salon/televisor.js | tv_wall | Televisor Smart TV | 167×7×96 | salon | propia | Smart TV 75" Pared/Mueble (1099) |
| tecnologia/altavoces.js | speakers | Altavoz de Suelo (torre) | 22×26×95 | salon | propia | Altavoz de Suelo (torre) (129) |
| tecnologia/barra-sonido.js | soundbar | Barra de Sonido | 90×10×7 | salon | propia | Barra de Sonido (149) |
| tecnologia/consola-videojuegos.js | game_console | Consola de Videojuegos + Mandos | 42×28×40 | salon | propia | Consola de Videojuegos + Mandos (549) |
| tecnologia/impresora.js | printer | Impresora Multifunción | 44×34×20 | dorm3 | propia | Impresora Multifunción (89) |
| tecnologia/pc-torre.js | pc_tower | PC Sobremesa (Torre) | 22×45×46 | dorm3 | propia | PC Sobremesa (Torre) (899) |
| tecnologia/proyector-encendido.js | projector_on | Proyector de Techo (encendido) | 30×25×45 | dorm1 | buildProjector, addProjection |  |
| tecnologia/proyector.js | projector | Proyector de Techo | 30×25×45 | dorm1 | buildProjector | Proyector de Techo (299) |
| tecnologia/router.js | router | Router Wi-Fi | 24×16×20 | vestibulo | propia | Router Wi-Fi (59) |
| terraza/barbacoa.js | barbecue | Barbacoa | 105×50×105 | terraza | propia | Barbacoa (149) |
| terraza/conjunto-bistro.js | bistro_set | Mesa y 2 Sillas Plegables | 130×62×80 | terraza | propia | Mesa y 2 Sillas Plegables (99) |
| terraza/huerto-vertical.js | vertical_garden | Huerto Vertical | 85×36×155 | terraza | propia | Huerto Vertical 4 Niveles (115) |
| terraza/sofa-exterior.js | outdoor_sofa | Sofá Exterior Terraza | 130×70×78 | terraza | propia | Sofá Exterior 2 Plazas (299) |
| terraza/sombrilla.js | parasol | Sombrilla con Base | 180×180×230 | terraza | propia | Sombrilla con Base (59) |
| terraza/tumbona.js | lounger | Tumbona | 65×185×75 | terraza | propia | Tumbona (89) |
| varios/armario-auxiliar.js | storage_cabinet | Armario Auxiliar / Almacenaje | 85×45×170 | salon | `plainUnlessDetailed(cabinetBuilder(0, 2, 0.06))` | Armario Almacenaje Terraza (149) |
| varios/banco.js | bench | Banco | 110×38×46 | vestibulo | propia | Banco de Entrada (59) |
| varios/botiquin.js | first_aid_kit | Botiquín de Pared | 32×12×32 | bano1 | propia | Botiquín de Pared (19) |
| varios/caja-fuerte.js | safe_box | Caja Fuerte | 35×30×25 | dorm1 | propia | Caja Fuerte (79) |
| varios/caja.js | appliance | Otro Módulo / Caja | 60×40×60 | salon | plainBox |  |
| varios/extintor.js | extinguisher | Extintor | 18×16×48 | vestibulo | propia | Extintor (25) |
| varios/planta.js | plant | Planta / Maceta | 50×50×130 | salon | propia | Planta de Interior Grande (35) |
| varios/zapatero.js | shoe_cabinet | Zapatero | 75×25×100 | vestibulo | `cabinetBuilder(0, 3, 0.05)` | Zapatero 3 Puertas (69) |

## Código (en orden de carga)
Scripts clásicos: todo es global. "L12" es la línea dentro del fichero.

### js/nucleo/util.js
Utilidades generales
- L4 `esc(value)`
- L8 `normalizeText(s)`
- L10 `clampInt(v, min, max)`
- L14 `formatEuro(val)`

### vivienda/zeta-a12h/datos.js
Zeta A-1-2-H: estancias, zonas de pintura y límites
datos: A12H_ROOMS, A12H_PAINT_ZONES, A12H_BOUNDS

### js/nucleo/estado.js
Estado global de la aplicación
usa: zeta-a12h/datos
datos: STORAGE_KEY, LEGACY_STORAGE_KEY, CUSTOM_CAT_KEY, AI_KEY_STORAGE, AI_MODEL_STORAGE, WHITE_PAINT, ROOMS, PAINT_ZONES, PLAN_BOUNDS, VR_ZONE, STATE, scene, sunLight, vrZoneGroup, raycaster, pointerNDC, dragPlane, groups, wallBoxes2D, wallRecords, openingZones, MATS

### js/nucleo/materiales.js
Materiales y texturas
usa: nucleo/estado
- L7 `createPorcelainTileTexture(bgHex, lineHex, tilesPerMeter = 1.65)`
- L29 `createWoodTexture(baseHex = '#b88b58')`
- L50 `initMaterials()`
- L85 `createStoneTexture(baseHex)`

### js/muebles/registro.js
Registro de muebles: cada fichero de asset/ llama a registerAsset (ver asset/_plantilla.js)
usa: muebles/formas
datos: ASSETS, ASSET_ALIASES, REGISTERED_FILES
- L8 `registerAsset(definition)`
- L29 `getAsset(type)` — Un tipo desconocido (p. ej. de un proyecto antiguo) se dibuja como caja
- L33 `assetList()`
- L37 `visibleAssets()`

### js/muebles/formas.js
Formas y piezas compartidas por los muebles de asset/
usa: nucleo/estado
datos: PART_MATERIALS, starrySeaTexture
- L4 `makeFurnitureMaterial(colorOrPreset, roughness = 0.65, kind = '')`
- L19 `roundedGeometry(w, h, d, r = 0)`
- L36 `buildPartsGroup(parts, mainColor)`
- L67 `addFronts({ w, d, box, mainMat, legMat, chromeMat, features }, y0, y1, drawers, doors)` — Frente con cajones y/o puertas sobre un cuerpo (cajones arriba, puertas abajo)
- L97 `cabinetBuilder(defaultDrawers, defaultDoors, legHeight)`
- L111 `sofaBuilder({ w, d, h, features, box, addLegs, mainMat, accentMat }, single = false)`
- L131 `deskBuilder({ w, d, h, features, box, mainMat, legMat })`
- L149 `lampBuilder({ w, h, cyl, mainMat, legMat })`
- L159 `chaiseBuilder(sideSign)` — Sofá chaise longue: sideSign -1 = chaise en -X, +1 = chaise en +X
- L202 `chaiseFootprint(w, d, sideSign)`
- L209 `plainUnlessDetailed(detailedBuilder)` — Mueble liso con una entrecalle, salvo que la ficha indique cajones o puertas
- L226 `simpleSeat({ g, w, d, h, mainMat, addLegs }, isStool)`
- L240 `plainBox({ g, w, d, h, mainMat })`
- L248 `buildProjector({ w, d, h, box, cyl, mainMat, legMat })` — Cuerpo del proyector: carcasa abajo, soporte hasta el techo y lente hacia delante (+Z)
- L256 `getStarrySeaTexture()`
- L297 `distanceToWall(x, z, dirX, dirZ, max = 4)` — Distancia horizontal hasta la primera pared u obra que hay delante
- L315 `addProjection(g, d)` — Imagen y haz de luz; se recolocan solos si se mueve o gira el proyector
- L342 `addDeskGear({ g, w, d, legMat, whiteMat, screenMat, chromeMat }, deskH)` — Equipo de un puesto de trabajo sobre un tablero a la altura deskH
- L373 `buildStandingDesk(ctx)` — Escritorio elevable eléctrico: pies en T, dos columnas telescópicas y mando frontal
- L390 `buildTrundleBed({ w, d, h, box, mainMat, accentMat, legMat, whiteMat, offsetZ = 0 })` — Diván de la cama nido: respaldo y laterales, colchón y cajón inferior. offsetZ lo pega a la pared cuando está abierto
- L402 `buildSofaBedOpen({ w, d, h, box, mainMat, accentMat, legMat, whiteMat })` — Sofá cama abierto: el arrastre rellena la L y queda una cama de 227 × 160 cm con la cabecera en un lateral

### vivienda/zeta-a12h/plano.js
Zeta A-1-2-H: muros, puertas, armarios, terraza y cotas
usa: asset/obra/armario-empotrado, asset/obra/puerta, escena/cotas, escena/muros, escena/zona-vr, nucleo/estado, zeta-a12h/banos, zeta-a12h/cocina
- L4 `buildApartmentA12H()`
- L157 `buildArchitecturalDimensions()`

### vivienda/zeta-a12h/cocina.js
Zeta A-1-2-H: cocina Urban (obra)
usa: nucleo/estado
- L4 `buildKitchen()`
- L78 `updateUpperCabinets()`

### vivienda/zeta-a12h/banos.js
Zeta A-1-2-H: baños (obra)
usa: asset/obra/inodoro, asset/obra/lavabo-espejo, nucleo/estado
- L4 `buildBathrooms()`

### vivienda/zeta-a12h/ejemplo.js
Zeta A-1-2-H: distribución del botón Ejemplo
usa: muebles/catalogo
datos: EXAMPLE_PAINT
- L10 `getPersonalizedExampleLayout()`
- L310 `fromCatalog(tplId, room, x, z, rotDeg, changes = {})` — Mueble del catálogo colocado en el plano; "changes" sustituye cualquier dato

### js/escena/escena.js
Escena Three.js, sol, etiquetas y bucle de dibujo
usa: creador/formulario, escena/camara, escena/raton-teclado, muebles/inspector, nucleo/estado, nucleo/materiales, nucleo/util, planos/plano-activo
datos: roomLabelElements, clock
- L4 `initScene()`
- L81 `updateSunHour(hour)` — Sol real de Málaga (36,7° N). northDeg = dirección del Norte en el plano, en sentido horario desde "arriba"
- L114 `buildRoomOverlayTags()`
- L128 `updateHTMLOverlays()`
- L154 `updateOrthoFrustum(aspect)`
- L164 `onWindowResize()`
- L181 `animate()`

### js/escena/camara.js
Vistas 3D / 2D / persona
usa: escena/escena, escena/muros, nucleo/estado, ui/avisos, zeta-a12h/cocina
datos: camAnim
- L6 `defaultCameraView()`
- L15 `switchCameraMode(mode)`
- L63 `updateFirstPersonMovement(dt)`
- L86 `focusOnRoom(focusKey)`
- L114 `animateCameraTo(targetPos, targetLook)`

### js/escena/raton-teclado.js
Arrastre, selección y atajos de teclado
usa: compra/lista, muebles/colisiones, muebles/gestion, muebles/inspector, nucleo/estado, pintura, proyecto/guardado
- L4 `updatePointerNDC(clientX, clientY)`
- L10 `getPlaneIntersection(planeY = 0)`
- L17 `setupPointerAndFirstPerson()`

### js/escena/muros.js
Suelos, muros y altura de corte
usa: nucleo/estado, zeta-a12h/cocina
- L7 `addFloorPatch(x1, z1, x2, z2, mat, y = 0.0)`
- L16 `addWallSegment(x1, z1, x2, z2, thickness, options = {})`
- L126 `updateDynamicWallHeights(h)`
- L157 `cutTallElements(h)` — Armarios y puertas se recortan junto con los muros para ver el interior

### js/escena/zona-vr.js
Zona de realidad virtual
usa: escena/cotas, muebles/colisiones, nucleo/estado
- L5 `buildVRZoneMesh()` — --- ZONA DE JUEGO REALIDAD VIRTUAL (GUARDIAN 2,00 x 2,00 m EN SALÓN) ---
- L30 `evaluateVRZoneClear()`

### js/escena/cotas.js
Rótulos y líneas de cota
usa: nucleo/estado
- L4 `createTextSprite(text, bgColor = 'rgba(15,23,42,0.86)', textColor = '#fbbf24')`
- L30 `addDimensionLine3D(x1, z1, x2, z2, labelText)`

### js/muebles/construir.js
Construye el modelo 3D de un mueble a partir de su ficha en asset/
usa: muebles/formas, muebles/registro, nucleo/estado
- L4 `buildParametricFurnitureMesh(spec)`

### js/muebles/colisiones.js
Huellas, colisiones y aperturas bloqueadas
usa: muebles/registro, nucleo/estado
- L7 `getItemAABB2D(item)`
- L21 `boxesOverlap(a, b, margin = 0.02)`
- L30 `checkItemCollision(item)`
- L56 `detectRoomNameForCoord(x, z)`
- L64 `getBlockedOpening(item)`
- L71 `getItemBoxes(item)` — Huella real en planta: algunos muebles (sofá chaise) no son un rectángulo completo
- L82 `itemsOverlap(boxes, others, margin)`

### js/muebles/gestion.js
Añadir, reconstruir y quitar muebles
usa: compra/lista, escena/zona-vr, muebles/colisiones, muebles/construir, muebles/inspector, muebles/registro, nucleo/estado, proyecto/guardado, ui/avisos
- L4 `addFurnitureToScene(itemData, selectAfter = true)`
- L55 `flipFurnitureData(item)` — Pasa un mueble a su otra variante (chaise izquierda/derecha, cama abierta/cerrada) sin moverlo de la pared
- L70 `parkChairs(bed, items)` — Tras abrir o cerrar un mueble con chairSpot/returnsChairs, aparta o devuelve las sillas de oficina
- L92 `rebuildFurnitureMesh(item)`
- L105 `removeFurnitureById(id)`

### js/muebles/inspector.js
Panel del mueble seleccionado y cotas de paso
usa: compra/lista, escena/zona-vr, muebles/colisiones, muebles/registro, nucleo/estado
datos: activeClearanceLabels
- L6 `updateSelectionVisuals()`
- L131 `selectFurniture(id)`

### js/muebles/inspector-eventos.js
Botones y campos del panel del mueble seleccionado
usa: compra/lista, muebles/gestion, muebles/inspector, muebles/registro, nucleo/estado, nucleo/util, proyecto/guardado, ui/avisos
- L4 `setupInspectorEvents()`

### js/muebles/catalogo.js
Pestaña Catálogo (las fichas salen de asset/)
usa: muebles/gestion, muebles/registro, nucleo/estado, nucleo/util, planos/plano-activo, ui/avisos
datos: customCatalog, DEFAULT_CATALOG
- L6 `renderCatalogGrid()`

### js/compra/lista.js
Lista de compra y presupuesto
usa: creador/formulario, escena/camara, muebles/gestion, muebles/inspector, nucleo/estado, nucleo/util, proyecto/guardado
- L4 `updateTotalBudgetUI()`
- L28 `renderActiveFurnitureList()`
- L120 `openShoppingSummaryModal()`

### js/compra/exportar.js
Resumen final, copiar lista y CSV
usa: compra/lista, nucleo/estado, nucleo/util, proyecto/guardado, ui/avisos
- L4 `setupShoppingEvents()`

### js/creador/analizador.js
Lee la ficha de producto (texto + URL)
usa: muebles/registro, nucleo/util
datos: COLOR_RULES, typeRulesCache
- L21 `toNumber(s)`
- L23 `toCm(value, unit, fallbackUnit)`
- L31 `slugFromUrl(url)`
- L47 `typeRules()`
- L56 `earliestType(text)`
- L68 `matchColor(text)`
- L77 `parsePrice(raw)`
- L94 `parseDimensions(text, type)` — Devuelve { w, d, h, source } en cm (solo lo que aparece en el texto)
- L160 `parseFeatures(t, type)`
- L194 `parseFurnitureDescription(rawText)`

### js/creador/ia.js
Modelado con IA (Gemini o chat externo)
usa: creador/analizador, muebles/registro, nucleo/estado, nucleo/util
- L4 `buildAiPrompt(description)`
- L20 `sanitizeParts(list)`
- L40 `mergeAiResult(jsonText, rawText)` — Combina la respuesta de la IA con lo leído localmente (la IA manda en forma; el texto rellena huecos)
- L67 `async askGemini(rawText, imageDataUrl)`

### js/creador/formulario.js
Pestaña + Mueble: foto, vista previa y alta
usa: creador/analizador, creador/ia, escena/camara, muebles/catalogo, muebles/construir, muebles/gestion, muebles/registro, nucleo/estado, nucleo/util, planos/plano-activo, proyecto/guardado, ui/avisos
datos: DRAFT, preview
- L11 `field(id)`
- L13 `readDraftSpec()`
- L39 `updatePreview()`
- L57 `renderPreview(time)`
- L71 `initPreview()`
- L91 `showSummaryChips(res)`
- L108 `setBaseY(cm)` — La lista de alturas solo trae las habituales: se añade la que pida el mueble (pared o techo)
- L114 `fillCreatorFields(res)`
- L138 `spawnFromCreatorForm()`
- L160 `dominantColor(img)` — Color dominante de la foto, ignorando el fondo blanco de catálogo
- L179 `setDraftImage(file)`
- L205 `analyzeLocally()`
- L217 `refreshAiBadge()`
- L223 `setupCreator()`

### js/planos/personalizado.js
Viviendas propias: validar JSON y levantar muros
usa: asset/obra/puerta, escena/cotas, escena/muros, escena/zona-vr, nucleo/estado
datos: PLAN_TEMPLATE
- L29 `normalizePlanData(raw)`
- L67 `roomAtPoint(rooms, x, z)`
- L72 `autoWallsFromRooms(rooms)` — Genera los muros a partir de los bordes de las estancias, fusionando los compartidos
- L111 `assignOpenings(walls, openings)` — Asigna cada puerta/ventana a su muro más cercano
- L131 `buildCustomPlan(data)`
- L176 `addPlanDoor(data, wall, o, at, nx, nz, ux, uz)`

### js/planos/plano-activo.js
Cambiar la vivienda que se está viendo
usa: escena/camara, escena/escena, escena/muros, nucleo/estado, nucleo/util, pintura, planos/personalizado, proyecto/guardado, zeta-a12h/datos, zeta-a12h/plano
- L4 `clearPlan()`
- L17 `buildPlan(plan)`
- L70 `renderRoomControls()`
- L87 `resolveRoom(key)`

### js/planos/editor.js
Editor / calco de plano 2D
usa: planos/nuevo-proyecto, planos/personalizado, proyecto/guardado, ui/avisos
datos: ED
- L9 `openEditor(data = null)`
- L25 `setEditorTool(tool)`
- L46 `drawEditor()`
- L121 `editorPoint(e, snap = true)`
- L129 `eraseAt(p)`
- L143 `editorData()`
- L157 `setupEditor()`

### js/planos/nuevo-proyecto.js
Modal Nuevo proyecto
usa: nucleo/estado, planos/editor, planos/personalizado, proyecto/guardado, ui/avisos
- L7 `startNewProject(rawData)`
- L16 `setupProjectUI()`

### js/pintura.js
Pintura de paredes por estancia
usa: escena/raton-teclado, nucleo/estado, proyecto/guardado, ui/avisos
datos: PAINT_PALETTE, paintMats
- L15 `paintColor(key)`
- L19 `paintMaterial(key)`
- L24 `paintZoneAt(x, z)`
- L28 `addFaceSkins(px, pz, ax, az, len, nx, nz, spans)`
- L54 `buildPaintSkins()`
- L68 `applyPaint()`
- L73 `updatePaintSwatch()`
- L80 `setPaintRoom(key)`
- L87 `setRoomColor(color, allRooms = false)`
- L96 `pickRoomForPaint()`
- L106 `setupPaintUI()`

### js/proyecto/guardado.js
Autoguardado, deshacer y ficheros .json
usa: compra/lista, escena/escena, escena/muros, escena/zona-vr, muebles/catalogo, muebles/gestion, muebles/inspector, nucleo/estado, nucleo/util, pintura, planos/nuevo-proyecto, planos/personalizado, planos/plano-activo, ui/avisos
datos: historyStack, lastSnapshot, historyTimer, storageWarned
- L7 `planName()`
- L11 `serializeCurrentState()`
- L42 `writeStorage(key, value)`
- L51 `commitHistory()`
- L61 `saveLayoutToStorage()`
- L68 `undoLastChange()`
- L78 `mergeCustomCatalog(list)`
- L87 `loadLayoutData(data, { fromHistory = false } = {})`
- L125 `syncSettingsUI()`
- L137 `downloadFile(name, content, type = 'application/json')`
- L146 `fileSlug()`
- L150 `saveProjectFile()`
- L156 `loadProjectText(text)`

### js/proyecto/botones-archivo.js
Botones Guardar, Cargar y Deshacer
usa: proyecto/guardado, ui/avisos
- L4 `setupProjectFileEvents()`

### js/ui/avisos.js
Avisos, portapapeles y botones de muros
datos: toastTimer
- L6 `showToast(msg)`
- L18 `copyText(text)`
- L31 `markWallButton(val)`

### js/ui/barra.js
Pestañas, vistas, muros, VR, cotas, Ejemplo y Vacío
usa: escena/camara, escena/escena, escena/muros, escena/zona-vr, nucleo/estado, proyecto/guardado, ui/avisos, zeta-a12h/ejemplo
- L4 `setupToolbarEvents()`

### js/ui/eventos.js
Conecta todos los eventos de la interfaz
usa: compra/exportar, creador/formulario, muebles/catalogo, muebles/inspector-eventos, nucleo/estado, pintura, planos/editor, planos/nuevo-proyecto, proyecto/botones-archivo, ui/barra
- L4 `setupUIEvents()`

### js/arranque.js
Arranque de la aplicación (lo llama el cargador cuando todos los ficheros están listos)
usa: escena/escena, muebles/catalogo, muebles/gestion, muebles/registro, nucleo/estado, planos/plano-activo, proyecto/guardado, ui/eventos, zeta-a12h/ejemplo
- L4 `startApp()`

### asset/obra/armario-empotrado.js
buildBuiltInWardrobe
usa: nucleo/estado
- L2 `buildBuiltInWardrobe(x1, z1, x2, z2, frontDir)`

### asset/obra/inodoro.js
addToilet
usa: nucleo/estado
- L2 `addToilet(parent, x, z, rotY)`

### asset/obra/lavabo-espejo.js
addVanityAndMirror
usa: nucleo/estado
- L2 `addVanityAndMirror(parent, x, z, width)`

### asset/obra/puerta.js
addInteriorDoor
usa: nucleo/estado
- L2 `addInteriorDoor(hingeX, hingeZ, width, dirAngleRad, swingSign = 1, isEntrance = false)`

## Pantalla (ids de index.html)
- Marca e info oficial del piso: plan-title, plan-area-badge
- Botón Zona VR 2,00 x 2,00 m: btn-toggle-vr, vr-status-dot
- Botón Cotas: btn-toggle-dims
- Luz solar Málaga compacta: sun-slider, sun-label
- Proyecto, Ejemplo, Vacío y Resumen Compra: btn-undo, btn-save-project, btn-load-project, input-load-project, btn-new-project, btn-preset-example, btn-clear-furniture, btn-open-summary-top, header-total-badge
- ÁREA DEL LIENZO 3D: viewport-container
- Barra flotante superior: Saltos rápidos por estancia: room-focus-bar, chk-snap, chk-labels
- Pintura por estancia: paint-room-select, btn-paint-swatch, paint-swatch-dot, paint-swatch-name, paint-popover, paint-palette, paint-custom, btn-paint-reset, btn-paint-all, legacy-banner, btn-legacy-restore, btn-legacy-dismiss
- Banner de ayuda en Modo Primera Persona (P): person-hud
- Capas HTML para etiquetas de estancias y cotas de paso: overlay-labels, overlay-clearances
- INSPECTOR FLOTANTE DEL MUEBLE SELECCIONADO (CON PRECIO, LINK, LADO CHAISE Y ALTURA Y): inspector-panel, insp-name-input, insp-status, btn-insp-close
- Botón especial para invertir lado Chaise Longue (solo visible si es chaise): insp-chaise-row, btn-flip-chaise, chaise-side-label, btn-mirror-side
- Rotación rápida: insp-rot-val, btn-rot-m45, insp-rot-slider, btn-rot-p45, btn-rot-p90
- Dimensiones editables (Ancho, Fondo, Alto, Elevación Suelo/Encimera) en cm: insp-w, insp-d, insp-h, insp-y
- Precio (€) y Enlace de Compra: insp-price, insp-url, insp-open-url
- Color y Acciones: insp-color, btn-insp-dup, btn-insp-del
- Botón flotante para contraer / expandir el panel lateral derecho: btn-toggle-panel, panel-toggle-icon, panel-toggle-text
- Toast notificación: toast
- PANEL LATERAL DERECHO: LISTA/€, +MUEBLE IA, CATÁLOGO Y OBRA: side-panel
- Pestañas de Navegación: active-count-badge
- PESTAÑA 1: LISTA DE COMPRA EN EL PLANO, LINKS Y PRESUPUESTO TOTAL: tab-active, priced-count-label, active-furniture-list
- Pie fijo con SUMA TOTAL DEL PRESUPUESTO y botón de Resumen Final: links-ready-label, total-budget-display, btn-open-summary
- PESTAÑA 2: CREADOR INTELIGENTE DE MUEBLES (IA GEMINI + MANUAL CON PRECIO Y LINK): tab-creator, ai-mode-badge, smart-prompt, photo-drop, smart-image-preview, btn-image-clear, smart-image, btn-local-parse, btn-ai-parse, btn-copy-ai-prompt, ai-json, btn-load-ai-json, ai-key, ai-model, btn-ai-key-save, btn-ai-key-clear
- Vista previa de lo interpretado: parts-toggle-row, chk-use-parts, preview-canvas, interpret-summary
- Campos detallados editables para ajustar o crear directamente: new-name, new-archetype, new-room
- Medidas en cm + Altura base: new-w, new-d, new-h, new-y
- Detalles de forma: new-drawers, new-doors, new-shelves, new-seats, new-legs
- Precio, Enlace y Color: new-price, new-url, new-color, btn-manual-create-place
- PESTAÑA 3: CATÁLOGO DE MUEBLES RÁPIDOS: tab-catalog, spawn-room-select, catalog-search, catalog-grid
- MODAL RESUMEN FINAL DE COMPRA, ENLACES, CSV Y COPIA DE SEGURIDAD: summary-modal, summary-title, btn-close-summary, summary-table-body, summary-modal-total, btn-backup-json, input-restore-json, btn-restore-json, btn-copy-shopping-list, btn-download-csv
- MODAL NUEVO PROYECTO: new-project-modal, btn-close-new, btn-new-trace, btn-new-edit, btn-new-a12h, plan-json, btn-plan-import, btn-plan-file, btn-plan-template, btn-plan-template-show, input-plan-file
- EDITOR / CALCO DE PLANO 2D: editor-modal, ed-name, ed-btn-image, ed-image, ed-opacity, ed-calib-m, ed-room-name, ed-room-type, ed-open-w, ed-canvas, ed-status, ed-download, ed-cancel, ed-generate

## Contratos y datos

### Alta de un mueble (asset/_plantilla.js)
~~~js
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
~~~

### Registro (js/muebles/registro.js)
~~~js
function registerAsset(definition) {
    const { type, label, size } = definition;
    if (!type || !label || !Array.isArray(size) || size.length !== 3) throw new Error(`Asset incompleto (type, label, size): ${type || label}`);
    if (ASSETS[type]) throw new Error(`Asset repetido: ${type}`);
    const asset = { room: 'salon', baseY: 0, order: 10000, match: [], keywords: [], catalog: [], ...definition };
    if (!asset.build && asset.parts) {
        // Mueble definido solo con piezas (como las que devuelve la IA): se escala a las medidas pedidas
        asset.build = ({ g, w, d, h, color }) => {
            const model = buildPartsGroup(asset.parts, color);
            model.scale.set(w / (size[0] / 100), h / (size[2] / 100), d / (size[1] / 100));
            g.add(model);
        };
    }
    if (!asset.build) throw new Error(`Asset sin build ni parts: ${type}`);
    ASSETS[type] = asset;
    (asset.aliases || []).forEach((alias) => { ASSET_ALIASES[alias] = type; });
    const source = document.currentScript?.getAttribute('src');
    if (source) REGISTERED_FILES.add(source);
}
~~~

### Proyecto guardado (.json y localStorage)
~~~js
function serializeCurrentState() {
    return {
        version: 3,
        apartment: planName(),
        plan: STATE.plan,
        paint: STATE.paint,
        settings: {
            wallHeight: STATE.wallHeight, showVRZone: STATE.showVRZone, showPlanDims: STATE.showPlanDims,
            showRoomLabels: STATE.showRoomLabels, snapGrid: STATE.snapGrid, sunHour: STATE.sunHour
        },
        items: STATE.placedItems.map((i) => ({
            tplId: i.tplId, name: i.name, room: i.room, archetype: i.archetype,
            w: i.w, d: i.d, h: i.h, y: i.y || 0,
            color: i.color, legColor: i.legColor, subdivisions: i.subdivisions,
            isGlass: i.isGlass, ignoreCollision: i.ignoreCollision,
            customParts: i.customParts, features: i.features, parts: i.parts, partsBase: i.partsBase, home: i.home,
            price: i.price || 0, url: i.url || '',
            x: Number(i.x.toFixed(3)), z: Number(i.z.toFixed(3)), rotDeg: i.rotDeg, visible: i.visible
        })),
        customCatalog
    };
}
~~~

### Plano de otra vivienda (JSON)
~~~js
const PLAN_TEMPLATE = {
    format: 'planner3d-plan',
    version: 1,
    name: 'Piso de ejemplo',
    northDeg: 0,
    rooms: [
        { id: 'salon', name: 'Salón', type: 'interior', x: 0, z: 0, w: 4.2, d: 5.0 },
        { id: 'dorm', name: 'Dormitorio', type: 'interior', x: 4.3, z: 0, w: 3.0, d: 3.2 },
        { id: 'bano', name: 'Baño', type: 'bath', x: 4.3, z: 3.3, w: 3.0, d: 1.7 },
        { id: 'terraza', name: 'Terraza', type: 'terrace', x: 0, z: 5.1, w: 4.2, d: 1.5 }
    ],
    walls: [],
    openings: [
        { type: 'door', x: 1.0, z: 0, width: 0.9, opensTo: 'salon' },
        { type: 'window', x: 3.0, z: 0, width: 1.4 },
        { type: 'window', x: 5.8, z: 0, width: 1.2 },
        { type: 'door', x: 4.25, z: 2.4, width: 0.8, opensTo: 'dorm' },
        { type: 'door', x: 4.25, z: 4.1, width: 0.72, opensTo: 'bano' },
        { type: 'window', x: 2.1, z: 5.05, width: 2.4, sill: 0.02 }
    ]
};
~~~

### Estancias de la vivienda A-1-2-H (metros; bounds = x1, x2, z1, z2)
~~~js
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
~~~

### Paleta de pintura (js/pintura.js)
~~~js
const PAINT_PALETTE = [
    ['Blanco roto', WHITE_PAINT], ['Blanco puro', '#ffffff'], ['Marfil', '#f1ead8'], ['Lino', '#e6ddcd'], ['Arena', '#dccab0'], ['Greige', '#c4bbad'],
    ['Gris perla', '#d9dbdc'], ['Gris piedra', '#a9a59d'], ['Antracita', '#4a4e55'], ['Verde claro', '#cfe8c9'], ['Verde salvia', '#a3b29a'], ['Verde oliva', '#7f8561'], ['Verde bosque', '#3f5b4a'],
    ['Azul niebla', '#b7c7d1'], ['Azul claro', '#b5d5ee'], ['Azul petróleo', '#2f5d66'], ['Azul noche', '#2c3a55'], ['Terracota', '#bd6f50'], ['Rosa empolvado', '#dbb9b0'], ['Mostaza', '#c9a14a']
];
~~~

### Distribución del botón Ejemplo
- salon: Sofá Cama Chaise Longue (chaise junto ventana) [sofabed_left] x=2.92 z=1.35 giro=270
- salon: Mueble Bajo TV Minimalista 180 cm [tv_unit] x=0.22 z=1.42 giro=90
- salon: Smart TV 75" 4K QLED/OLED (Óptima a 3,2 m) [tv_wall] x=0.07 z=1.45 giro=90
- cocina: Cafetera Espresso Barista (Zona Breakfast) [barista_machine] x=1.44 z=5.16 giro=90
- cocina: Tostadora Compacta Desayuno [toaster] x=1.37 z=5.49 giro=90
- cocina: Taburete Isla Breakfast 1 [stool] x=1.58 z=4.76 giro=180
- cocina: Taburete Isla Breakfast 2 [stool] x=2.36 z=4.76 giro=180
- cocina: Escurridor de Platos (junto al fregadero) [dish_rack] x=1.54 z=6.86 giro=180
- cocina: Tabla de Cortar [cutting_board] x=2.53 z=6.86 giro=180
- cocina: Freidora sin Aceite Airfryer XXL 6,5L [airfryer] x=1.17 z=6.86 giro=180
- terraza: Huerto Vertical Madera 4 Niveles [vertical_garden] x=-0.45 z=1.82 giro=270
- terraza: Armario Exterior Almacenaje Terraza [storage_cabinet] x=-0.69 z=4.93 giro=180
- terraza: Sofá Exterior Terraza 2 Plazas [outdoor_sofa] x=-0.62 z=0.55 giro=270
- terraza: Mesita Baja Terraza [table_rect] x=-1.42 z=0.55 giro=90
- dorm1: 2 Camas de 90 cm Juntas (180×195 + Cabecero) [twin_beds_joined] x=11.01 z=1.44 giro=270
- dorm1: Mesita de Noche Suite Ventana [cabinet] x=11.80 z=0.34 giro=270
- dorm1: Tocador Maquillaje con Espejo LED y Puf [vanity_desk] x=11.82 z=2.76 giro=270
- dorm3: Escritorio Elevable 1 (160×75) + Monitor + Portátil [standing_desk] x=6.10 z=0.82 giro=270
- dorm3: Silla Ergonómica Despacho 1 [office_chair] x=5.33 z=0.82 giro=90
- dorm3: Mesa con Órgano 61 teclas [console_organ] x=6.20 z=2.29 giro=270
- dorm3: Máquina Recreativa Arcade [arcade_machine] x=4.215 z=0.345 giro=90
- dorm3: Estantería Despacho 1 (negra) [bookshelf] x=4.01 z=0.99 giro=90
- dorm2: Escritorio Elevable 2 (160×75) + Monitor + Portátil [standing_desk] x=8.85 z=0.82 giro=270
- dorm2: Silla Ergonómica Despacho 2 [office_chair] x=8.08 z=0.82 giro=90
- dorm2: Mesa Bambu Lab A1 + Manualidades [craft_3d_desk] x=8.875 z=2.33 giro=270
- dorm2: Cama Nido Despacho 2 (220,7×110,5) [trundle_bed] x=7.14 z=1.47 giro=90

## Código fuente completo

### asset/_plantilla.js
~~~js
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
~~~

### asset/bano/alfombrilla-bano.js
~~~js
// Alfombrilla de Baño
registerAsset({
    type: 'bath_mat',
    label: 'Alfombrilla de Baño',
    size: [70, 45, 2], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 0,
    order: 1050,
    ignoreCollision: true,
    match: [
        [/alfombr(a|illa) (de |para )?(el )?(bano|ducha)/, 5]
    ],
    catalog: [
        { tplId: 'bath_mat_1', name: 'Alfombrilla de Baño', category: 'Baño', order: 1050, color: '#9caf94', price: 15 }
    ],
    build({ w, d, h, box, mainMat, accentMat }) {
        box(w, h, d, 0, h / 2, 0, accentMat, 0.008);
        box(w - 0.08, 0.004, d - 0.08, 0, h + 0.002, 0, mainMat);
    }
});
~~~

### asset/bano/armario-espejo.js
~~~js
// Armario Espejo de Baño
registerAsset({
    type: 'mirror_cabinet',
    label: 'Armario Espejo de Baño',
    size: [60, 15, 65], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 120,
    order: 1020,
    match: [
        [/armario espejo|armario (con )?espejo (de |para )?(el )?bano|espejo (camerino|con armario)/, 5]
    ],
    catalog: [
        { tplId: 'mirror_cabinet_1', name: 'Armario Espejo de Baño', category: 'Baño', order: 1020, color: '#f5f5f2', price: 79 }
    ],
    build({ w, d, h, box, mainMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.006);
        [-1, 1].forEach((s) => box(w / 2 - 0.012, h - 0.03, 0.008, s * w / 4, h / 2, d / 2 + 0.004, MATS.mirror));
        box(0.006, h - 0.03, 0.012, 0, h / 2, d / 2 + 0.006, chromeMat);
    }
});
~~~

### asset/bano/bascula.js
~~~js
// Báscula de Baño
registerAsset({
    type: 'bath_scale',
    label: 'Báscula de Baño',
    size: [30, 30, 4], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 0,
    order: 1080,
    match: [
        [/bascula/, 5]
    ],
    catalog: [
        { tplId: 'bath_scale_1', name: 'Báscula de Baño', category: 'Baño', order: 1080, color: '#1f2329', price: 19 }
    ],
    build({ w, d, h, box, mainMat, screenMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        box(w * 0.3, 0.004, d * 0.16, 0, h + 0.001, -d * 0.24, screenMat);
        [-1, 1].forEach((s) => box(w * 0.22, 0.003, d * 0.5, s * w * 0.26, h + 0.001, d * 0.12, chromeMat));
    }
});
~~~

### asset/bano/cesto-ropa.js
~~~js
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
~~~

### asset/bano/columna-bano.js
~~~js
// Columna de Baño
registerAsset({
    type: 'bathroom_column',
    label: 'Columna de Baño',
    size: [35, 30, 170], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 0,
    order: 1010,
    match: [
        [/(columna|mueble|armario) (auxiliar )?(de |para )?(el )?bano/, 5]
    ],
    catalog: [
        { tplId: 'bathroom_column_1', name: 'Columna de Baño', category: 'Baño', order: 1010, color: '#f5f5f2', price: 89 }
    ],
    build({ w, d, h, box, mainMat, legMat, chromeMat }) {
        box(w, h - 0.05, d, 0, 0.05 + (h - 0.05) / 2, 0, mainMat, 0.006);
        box(w - 0.04, 0.05, d - 0.04, 0, 0.025, 0, legMat);
        [0.36, 0.70].forEach((k) => box(w - 0.02, 0.008, 0.008, 0, h * k, d / 2, legMat));
        [0.20, 0.53, 0.85].forEach((k) => box(0.012, 0.09, 0.018, w * 0.34, h * k, d / 2 + 0.01, chromeMat));
    }
});
~~~

### asset/bano/escobilla.js
~~~js
// Escobillero WC
registerAsset({
    type: 'toilet_brush',
    label: 'Escobillero WC',
    size: [12, 12, 40], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 0,
    order: 1060,
    match: [
        [/escobill(a|ero)/, 5]
    ],
    catalog: [
        { tplId: 'toilet_brush_1', name: 'Escobillero WC', category: 'Baño', order: 1060, color: '#f5f5f2', price: 12 }
    ],
    build({ w, h, cyl, mainMat, chromeMat }) {
        cyl(w / 2, w * 0.45, h * 0.45, 0, h * 0.225, 0, mainMat);
        cyl(0.008, 0.008, h * 0.55, 0, h * 0.72, 0, chromeMat);
        cyl(0.018, 0.018, 0.03, 0, h - 0.015, 0, chromeMat);
    }
});
~~~

### asset/bano/estante-inodoro.js
~~~js
// Estantería sobre Inodoro
registerAsset({
    type: 'toilet_shelf',
    label: 'Estantería sobre Inodoro',
    size: [65, 26, 170], // ancho, fondo, alto en cm
    room: 'bano2',
    baseY: 0,
    order: 1030,
    match: [
        [/(estanteria|mueble)[^.\n]{0,15}(inodoro|wc|vater|lavadora)/, 5]
    ],
    catalog: [
        { tplId: 'toilet_shelf_1', name: 'Estantería sobre Inodoro', category: 'Baño', order: 1030, color: '#d8b98a', price: 45 }
    ],
    build({ w, d, h, box, mainMat, chromeMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.022, h, 0.022, sx * (w / 2 - 0.011), h / 2, sz * (d / 2 - 0.011), chromeMat)));
        [0.55, 0.75, 0.98].forEach((k) => box(w, 0.022, d, 0, h * k, 0, mainMat, 0.004));
    }
});
~~~

### asset/bano/papelera.js
~~~js
// Papelera de Baño / Oficina
registerAsset({
    type: 'waste_bin',
    label: 'Papelera de Baño / Oficina',
    size: [22, 22, 30], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 0,
    order: 1070,
    match: [
        [/papelera/, 5]
    ],
    catalog: [
        { tplId: 'waste_bin_1', name: 'Papelera de Baño / Oficina', category: 'Baño', order: 1070, color: '#c4cad0', price: 14 }
    ],
    build({ w, h, cyl, mainMat, chromeMat }) {
        cyl(w / 2, w * 0.45, h - 0.02, 0, (h - 0.02) / 2, 0, mainMat);
        cyl(w / 2 + 0.005, w / 2 + 0.005, 0.02, 0, h - 0.01, 0, chromeMat);
    }
});
~~~

### asset/bano/toallero-radiador.js
~~~js
// Radiador Toallero
registerAsset({
    type: 'towel_radiator',
    label: 'Radiador Toallero',
    size: [50, 10, 110], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 50,
    order: 1000,
    match: [
        [/radiador toallero|toallero/, 5]
    ],
    catalog: [
        { tplId: 'towel_radiator_1', name: 'Radiador Toallero', category: 'Baño', order: 1000, color: '#f5f5f2', price: 119 }
    ],
    build({ w, d, h, box, cyl, mainMat, accentMat, chromeMat }) {
        [-1, 1].forEach((s) => cyl(0.016, 0.016, h, s * (w / 2 - 0.016), h / 2, 0, chromeMat));
        for (let i = 0; i < 9; i++) box(w - 0.04, 0.022, 0.022, 0, 0.06 + (i * (h - 0.12)) / 8, 0, mainMat, 0.008);
        box(w * 0.7, h * 0.28, d * 0.8, 0, h * 0.62, 0.01, accentMat, 0.015);
    }
});
~~~

### asset/clima/aire-split.js
~~~js
// Aire Acondicionado Split (pared)
registerAsset({
    type: 'air_conditioner',
    label: 'Aire Acondicionado Split (pared)',
    size: [85, 22, 30], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 210,
    order: 1300,
    match: [
        [/aire acondicionado|\bsplit\b/, 5]
    ],
    catalog: [
        { tplId: 'air_conditioner_1', name: 'Aire Acondicionado Split (pared)', category: 'Clima', order: 1300, color: '#f3f3ef', price: 699 }
    ],
    build({ w, d, h, box, mainMat, legMat, screenMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.06);
        box(w * 0.86, 0.022, 0.03, 0, h * 0.2, d / 2 - 0.005, legMat);
        box(0.06, 0.025, 0.006, w * 0.34, h * 0.55, d / 2, screenMat);
    }
});
~~~

### asset/clima/deshumidificador.js
~~~js
// Deshumidificador / Purificador
registerAsset({
    type: 'dehumidifier',
    label: 'Deshumidificador / Purificador',
    size: [34, 24, 55], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1310,
    match: [
        [/deshumidificador|purificador|humidificador/, 5]
    ],
    catalog: [
        { tplId: 'dehumidifier_1', name: 'Deshumidificador / Purificador', category: 'Clima', order: 1310, color: '#f3f3ef', price: 149 }
    ],
    build({ w, d, h, box, mainMat, legMat, screenMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.05);
        for (let i = 0; i < 8; i++) box(w * 0.72, 0.008, 0.008, 0, h * 0.18 + i * 0.035, d / 2, legMat);
        box(w * 0.5, 0.006, d * 0.3, 0, h + 0.001, 0, screenMat);
    }
});
~~~

### asset/clima/radiador-electrico.js
~~~js
// Radiador / Calefactor de Aceite
registerAsset({
    type: 'electric_radiator',
    label: 'Radiador / Calefactor de Aceite',
    size: [50, 24, 65], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1290,
    match: [
        [/radiador|calefactor|estufa (electrica|de aceite)|emisor termico/, 5]
    ],
    catalog: [
        { tplId: 'electric_radiator_1', name: 'Radiador / Calefactor de Aceite', category: 'Clima', order: 1290, color: '#f3f3ef', price: 69 }
    ],
    build({ w, d, h, box, cyl, mainMat, legMat }) {
        for (let i = 0; i < 7; i++) box(w / 7 - 0.012, h - 0.08, d * 0.7, -w / 2 + w / 14 + (i * w) / 7, 0.07 + (h - 0.08) / 2, 0, mainMat, 0.02);
        [-1, 1].forEach((s) => box(0.05, 0.035, d, s * w * 0.36, 0.05, 0, legMat));
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => cyl(0.018, 0.018, 0.025, sx * w * 0.36, 0.018, sz * d * 0.4, legMat).rotation.z = Math.PI / 2));
    }
});
~~~

### asset/clima/ventilador-pie.js
~~~js
// Ventilador de Pie
registerAsset({
    type: 'standing_fan',
    label: 'Ventilador de Pie',
    size: [42, 40, 130], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1270,
    match: [
        [/ventilador/, 5]
    ],
    catalog: [
        { tplId: 'standing_fan_1', name: 'Ventilador de Pie', category: 'Clima', order: 1270, color: '#f3f3ef', price: 45 }
    ],
    build({ g, w, d, h, box, cyl, mainMat, chromeMat }) {
        const r = w / 2 - 0.012;
        cyl(d / 2, d / 2, 0.035, 0, 0.018, 0, mainMat);
        cyl(0.018, 0.018, h - w / 2, 0, (h - w / 2) / 2, -0.02, chromeMat);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 36), mainMat);
        ring.position.set(0, h - w / 2, 0.05);
        g.add(ring);
        for (let i = 0; i < 3; i++) {
            const blade = box(r * 0.9, 0.09, 0.012, 0, h - w / 2, 0.04, mainMat, 0.005);
            blade.geometry.translate(r * 0.45, 0, 0);
            blade.rotation.z = (i * Math.PI * 2) / 3;
        }
        cyl(0.055, 0.055, 0.09, 0, h - w / 2, 0.035, chromeMat).rotation.x = Math.PI / 2;
    }
});
~~~

### asset/clima/ventilador-techo.js
~~~js
// Ventilador de Techo con Luz
registerAsset({
    type: 'ceiling_fan',
    label: 'Ventilador de Techo con Luz',
    size: [120, 120, 35], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 210,
    order: 1280,
    ignoreCollision: true,
    match: [
        [/ventilador de techo/, 4]
    ],
    catalog: [
        { tplId: 'ceiling_fan_1', name: 'Ventilador de Techo con Luz', category: 'Clima', order: 1280, color: '#b98d5c', price: 129 }
    ],
    build({ w, h, box, cyl, mainMat, chromeMat, whiteMat }) {
        cyl(0.02, 0.02, h * 0.55, 0, h * 0.72, 0, chromeMat);
        cyl(0.11, 0.11, 0.09, 0, h * 0.42, 0, chromeMat);
        cyl(0.13, 0.09, 0.07, 0, 0.06, 0, whiteMat);
        for (let i = 0; i < 4; i++) {
            const blade = box(w / 2 - 0.09, 0.012, 0.13, 0, h * 0.42, 0, mainMat, 0.005);
            blade.geometry.translate((w / 2 - 0.09) / 2 + 0.09, 0, 0);
            blade.rotation.y = (i * Math.PI) / 2;
        }
    }
});
~~~

### asset/cocina/batidora.js
~~~js
// Batidora de Vaso
registerAsset({
    type: 'blender',
    label: 'Batidora de Vaso',
    size: [18, 18, 42], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1200,
    match: [
        [/batidora/, 5]
    ],
    catalog: [
        { tplId: 'blender_1', name: 'Batidora de Vaso', category: 'Cocina', order: 1200, color: '#1f2329', price: 49 }
    ],
    build({ w, h, box, cyl, mainMat, screenMat }) {
        box(w, h * 0.34, w, 0, h * 0.17, 0, mainMat, 0.035);
        cyl(w * 0.4, w * 0.27, h * 0.58, 0, h * 0.63, 0, MATS.glassWindow);
        cyl(w * 0.41, w * 0.41, h * 0.07, 0, h * 0.955, 0, screenMat);
    }
});
~~~

### asset/cocina/cafetera.js
~~~js
// Cafetera Barista
registerAsset({
    type: 'barista_machine',
    label: 'Cafetera Barista',
    size: [34, 32, 38], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 390,
    match: [
        [/cafetera|espresso|barista/, 360]
    ],
    catalog: [
        { tplId: 'barista', name: 'Cafetera Barista (Encimera/Isla)', category: 'Cocina', order: 110, color: '#cbd5e1', price: 549 }
    ],
    build({ g, w, d, h, legMat, whiteMat, chromeMat }) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.82, d * 0.78), chromeMat);
        body.position.set(0, (h * 0.82) / 2, -d * 0.08);
        body.castShadow = true;
        const tray = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, 0.035, d * 0.35), legMat);
        tray.position.set(0, 0.018, d * 0.30);
        const hopper = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.24, w * 0.16, h * 0.22, 16), MATS.glassWindow);
        hopper.position.set(0, h * 0.90, -d * 0.08);
        const groupHead = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 14), legMat);
        groupHead.position.set(0, h * 0.52, d * 0.26);
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.11, 8), legMat);
        handle.rotation.x = Math.PI / 2;
        handle.position.set(0.03, h * 0.50, d * 0.36);
        // Dos tacitas espresso blancas
        [-0.045, 0.045].forEach((cx) => {
            const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.018, 0.045, 12), whiteMat);
            cup.position.set(cx, 0.058, d * 0.28);
            g.add(cup);
        });
        g.add(body, tray, hopper, groupHead, handle);
    }
});
~~~

### asset/cocina/carrito-cocina.js
~~~js
// Carrito Auxiliar de Cocina
registerAsset({
    type: 'kitchen_cart',
    label: 'Carrito Auxiliar de Cocina',
    size: [65, 40, 88], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1230,
    match: [
        [/carrito|camarera (de )?cocina/, 5]
    ],
    catalog: [
        { tplId: 'kitchen_cart_1', name: 'Carrito Auxiliar de Cocina', category: 'Cocina', order: 1230, color: '#f5f5f2', price: 69 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, legMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => {
            box(0.028, h - 0.07, 0.028, sx * (w / 2 - 0.02), 0.07 + (h - 0.07) / 2, sz * (d / 2 - 0.02), chromeMat);
            cyl(0.033, 0.033, 0.03, sx * (w / 2 - 0.02), 0.033, sz * (d / 2 - 0.02), legMat).rotation.z = Math.PI / 2;
        }));
        [0.2, 0.55].forEach((k) => box(w, 0.025, d, 0, h * k, 0, mainMat, 0.005));
        box(w, 0.035, d, 0, h - 0.018, 0, MATS.oakWood, 0.006);
    }
});
~~~

### asset/cocina/dispensador-agua.js
~~~js
// Dispensador de Agua
registerAsset({
    type: 'water_dispenser',
    label: 'Dispensador de Agua',
    size: [32, 34, 100], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1260,
    match: [
        [/dispensador (de )?agua|fuente de agua/, 5]
    ],
    catalog: [
        { tplId: 'water_dispenser_1', name: 'Dispensador de Agua', category: 'Cocina', order: 1260, color: '#f3f3ef', price: 119 }
    ],
    build({ w, d, h, box, cyl, mainMat, screenMat }) {
        box(w, h * 0.68, d, 0, h * 0.34, 0, mainMat, 0.02);
        box(w * 0.6, h * 0.14, 0.012, 0, h * 0.54, d / 2, screenMat);
        cyl(w * 0.4, w * 0.4, h * 0.28, 0, h * 0.83, 0, MATS.glassWindow);
        cyl(w * 0.14, w * 0.3, h * 0.04, 0, h * 0.98, 0, MATS.glassWindow);
    }
});
~~~

### asset/cocina/escurridor.js
~~~js
// Escurridor de Platos
registerAsset({
    type: 'dish_rack',
    label: 'Escurridor de Platos',
    size: [42, 32, 28], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 380,
    match: [
        [/escurr(e|idor)/, 10]
    ],
    catalog: [
        { tplId: 'dishrack', name: 'Escurridor de Platos (junto al fregadero)', category: 'Cocina', order: 210, color: '#475569', price: 29 }
    ],
    build: ({ w, d, h, box, cyl, chromeMat, whiteMat, mainMat }) => {
        box(w, 0.03, d, 0, 0.015, 0, mainMat, 0.012);
        const topY = h * 0.55;
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => cyl(0.006, 0.006, topY, sx * (w / 2 - 0.015), 0.03 + topY / 2, sz * (d / 2 - 0.015), chromeMat)));
        [-1, 1].forEach((sz) => {
            box(w - 0.03, 0.01, 0.01, 0, 0.03 + topY, sz * (d / 2 - 0.015), chromeMat);
            box(w - 0.03, 0.008, 0.008, 0, 0.05, sz * d * 0.18, chromeMat);
        });
        [-1, 1].forEach((sx) => box(0.01, 0.01, d - 0.03, sx * (w / 2 - 0.015), 0.03 + topY, 0, chromeMat));
        const plateR = Math.min(d * 0.40, (h - 0.05) / 2);
        for (let i = 0; i < 5; i++) {
            const plate = cyl(plateR, plateR, 0.008, -w / 2 + 0.06 + i * w * 0.11, 0.045 + plateR, 0, whiteMat);
            plate.rotation.z = Math.PI / 2 - 0.12;
        }
        box(0.08, h * 0.45, 0.08, w / 2 - 0.07, 0.03 + h * 0.225, d / 2 - 0.07, chromeMat, 0.012);
        [-0.02, 0, 0.02].forEach((o) => cyl(0.004, 0.004, h * 0.45, w / 2 - 0.07 + o, h * 0.62, d / 2 - 0.07 + o, chromeMat));
        cyl(0.03, 0.026, 0.09, w / 2 - 0.08, 0.075, -d / 2 + 0.07, MATS.glassWindow);
    }
});
~~~

### asset/cocina/freidora-aire.js
~~~js
// Freidora sin Aceite (Airfryer)
registerAsset({
    type: 'airfryer',
    label: 'Freidora sin Aceite (Airfryer)',
    size: [32, 32, 34], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 410,
    match: [
        [/freidora|air ?fryer/, 350]
    ],
    catalog: [
        { tplId: 'airfryer', name: 'Freidora sin Aceite (Airfryer)', category: 'Cocina', order: 130, color: '#111827', price: 139 }
    ],
    build({ g, w, d, h, box, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, MATS.applianceDark, 0.035);
        box(w * 0.86, 0.006, 0.006, 0, h * 0.56, d / 2 + 0.002, chromeMat);
        box(w * 0.36, 0.035, 0.05, 0, h * 0.42, d / 2 + 0.022, chromeMat, 0.012);
        const ledDisp = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.45, h * 0.14), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        ledDisp.position.set(0, h * 0.75, d / 2 + 0.002);
        g.add(ledDisp);
    }
});
~~~

### asset/cocina/frigorifico-libre.js
~~~js
// Frigorífico Combi (exento)
registerAsset({
    type: 'fridge',
    label: 'Frigorífico Combi (exento)',
    size: [60, 66, 186], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1240,
    match: [
        [/frigorifico|nevera|combi no frost/, 5]
    ],
    catalog: [
        { tplId: 'fridge_1', name: 'Frigorífico Combi (exento)', category: 'Cocina', order: 1240, color: '#c4cad0', price: 549 }
    ],
    build({ w, d, h, box, mainMat, legMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.015);
        box(w, 0.008, 0.008, 0, h * 0.37, d / 2, legMat);
        box(0.018, h * 0.28, 0.025, -w * 0.38, h * 0.6, d / 2 + 0.015, chromeMat);
        box(0.018, h * 0.18, 0.025, -w * 0.38, h * 0.22, d / 2 + 0.015, chromeMat);
    }
});
~~~

### asset/cocina/frutero.js
~~~js
// Frutero
registerAsset({
    type: 'fruit_bowl',
    label: 'Frutero',
    size: [30, 30, 16], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1220,
    match: [
        [/frutero/, 5]
    ],
    catalog: [
        { tplId: 'fruit_bowl_1', name: 'Frutero', category: 'Cocina', order: 1220, color: '#f1e9d8', price: 18 }
    ],
    build({ g, w, h, cyl, mainMat }) {
        cyl(w / 2, w * 0.28, h * 0.45, 0, h * 0.225, 0, mainMat);
        [['#d9803a', -0.06, -0.03], ['#a93a36', 0.05, -0.05], ['#e5c04a', 0.02, 0.06], ['#5f8a6a', -0.04, 0.05], ['#d9803a', 0.07, 0.03]].forEach(([tone, x, z], i) => {
            const fruit = new THREE.Mesh(new THREE.SphereGeometry(h * 0.27, 14, 10), new THREE.MeshStandardMaterial({ color: tone, roughness: 0.6 }));
            fruit.position.set(x * w / 0.3, h * (i < 4 ? 0.58 : 0.72), z * w / 0.3);
            fruit.castShadow = true;
            g.add(fruit);
        });
    }
});
~~~

### asset/cocina/hervidor.js
~~~js
// Hervidor de Agua
registerAsset({
    type: 'kettle',
    label: 'Hervidor de Agua',
    size: [22, 16, 26], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1180,
    match: [
        [/hervidor|calentador de agua electrico|\btetera\b/, 5]
    ],
    catalog: [
        { tplId: 'kettle_1', name: 'Hervidor de Agua', category: 'Cocina', order: 1180, color: '#c4cad0', price: 34 }
    ],
    build({ w, d, h, box, cyl, mainMat, legMat }) {
        cyl(d / 2, d / 2, 0.03, -0.02, 0.015, 0, legMat);
        cyl(d * 0.36, d * 0.47, h - 0.07, -0.02, 0.03 + (h - 0.07) / 2, 0, mainMat);
        cyl(d * 0.24, d * 0.34, 0.03, -0.02, h - 0.025, 0, legMat);
        box(0.025, h * 0.6, 0.03, w / 2 - 0.015, h * 0.55, 0, legMat, 0.008);
        box(0.06, 0.02, 0.025, w / 2 - 0.045, h * 0.83, 0, legMat);
    }
});
~~~

### asset/cocina/lavadora.js
~~~js
// Lavadora / Secadora
registerAsset({
    type: 'washing_machine',
    label: 'Lavadora / Secadora',
    size: [60, 60, 85], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 370,
    match: [
        [/lavadora|secadora|lavavajillas/, 340]
    ],
    catalog: [
        { tplId: 'washer', name: 'Lavadora 8 kg', category: 'Limpieza', order: 3090, color: '#f5f5f2', price: 349 }
    ],
    build: ({ w, d, h, box, whiteMat, chromeMat, screenMat, g }) => {
        box(w, h, d, 0, h / 2, 0, whiteMat, 0.015);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(w * 0.28, 0.022, 12, 36), chromeMat);
        ring.position.set(0, h * 0.44, d / 2 + 0.012);
        const glass = new THREE.Mesh(new THREE.CircleGeometry(w * 0.27, 36), screenMat);
        glass.position.set(0, h * 0.44, d / 2 + 0.008);
        g.add(ring, glass);
        box(w * 0.3, 0.06, 0.012, w * 0.2, h * 0.88, d / 2 + 0.005, screenMat);
    }
});
~~~

### asset/cocina/microondas.js
~~~js
// Microondas Sobremesa
registerAsset({
    type: 'microwave',
    label: 'Microondas Sobremesa',
    size: [48, 36, 28], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1170,
    match: [
        [/microondas/, 5]
    ],
    catalog: [
        { tplId: 'microwave_1', name: 'Microondas Sobremesa', category: 'Cocina', order: 1170, color: '#1f2329', price: 99 }
    ],
    build({ w, d, h, box, mainMat, screenMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        box(w * 0.66, h * 0.7, 0.008, -w * 0.13, h / 2, d / 2 + 0.004, screenMat);
        box(0.012, h * 0.66, 0.02, w * 0.23, h / 2, d / 2 + 0.012, chromeMat);
        box(w * 0.18, h * 0.18, 0.008, w * 0.36, h * 0.72, d / 2 + 0.004, screenMat);
    }
});
~~~

### asset/cocina/robot-cocina.js
~~~js
// Robot de Cocina
registerAsset({
    type: 'food_processor',
    label: 'Robot de Cocina',
    size: [30, 30, 38], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1190,
    match: [
        [/robot de cocina|thermomix|mambo|monsieur cuisine/, 5]
    ],
    catalog: [
        { tplId: 'food_processor_1', name: 'Robot de Cocina', category: 'Cocina', order: 1190, color: '#f3f3ef', price: 449 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, screenMat }) {
        box(w, h * 0.42, d, 0, h * 0.21, 0, mainMat, 0.05);
        cyl(w * 0.3, w * 0.24, h * 0.42, 0, h * 0.63, -d * 0.1, chromeMat);
        cyl(w * 0.31, w * 0.31, h * 0.08, 0, h * 0.88, -d * 0.1, screenMat);
        cyl(w * 0.08, w * 0.08, h * 0.08, 0, h * 0.96, -d * 0.1, mainMat);
        box(w * 0.55, h * 0.16, 0.012, 0, h * 0.22, d / 2 + 0.004, screenMat);
    }
});
~~~

### asset/cocina/tabla-cortar.js
~~~js
// Tabla de Cortar
registerAsset({
    type: 'cutting_board',
    label: 'Tabla de Cortar',
    size: [45, 30, 3], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1800,
    match: [
        [/tabla (de )?(cortar|cocina|picar)/, 5]
    ],
    catalog: [
        { tplId: 'cutting_board_1', name: 'Tabla de Cortar', category: 'Cocina', order: 1800, color: '#c9a06c', price: 15 }
    ],
    build({ w, d, h, box, mainMat, accentMat, legMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.008);
        box(w - 0.09, 0.002, d - 0.06, -0.015, h + 0.001, 0, accentMat);
        box(0.025, 0.003, d * 0.3, w / 2 - 0.025, h + 0.0015, 0, legMat);
    }
});
~~~

### asset/cocina/taburete.js
~~~js
// Taburete Isla / Barra
registerAsset({
    type: 'stool',
    label: 'Taburete Isla / Barra',
    size: [40, 40, 66], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 280,
    tucksUnder: true,
    match: [
        [/taburete/, 250]
    ],
    catalog: [
        { tplId: 'stool_isl', name: 'Taburete Isla Breakfast', category: 'Cocina', order: 140, color: '#cbd2d9', price: 79 }
    ],
    build: (ctx) => {
        simpleSeat(ctx, true);
    }
});
~~~

### asset/cocina/tacoma-cuchillos.js
~~~js
// Tacoma de Cuchillos
registerAsset({
    type: 'knife_block',
    label: 'Tacoma de Cuchillos',
    size: [14, 22, 34], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 1210,
    match: [
        [/tacoma|juego de cuchillos|soporte (de )?cuchillos/, 5]
    ],
    catalog: [
        { tplId: 'knife_block_1', name: 'Tacoma de Cuchillos', category: 'Cocina', order: 1210, color: '#b98d5c', price: 29 }
    ],
    build({ w, d, h, box, mainMat, legMat, chromeMat }) {
        box(w, h * 0.6, d * 0.6, 0, h * 0.3, -d * 0.1, mainMat, 0.012);
        for (let i = 0; i < 4; i++) {
            const x = -w * 0.33 + (i * w * 0.66) / 3;
            box(0.012, h * 0.1, 0.025, x, h * 0.65, -d * 0.1, chromeMat);
            box(0.018, h * 0.3, 0.03, x, h * 0.85, -d * 0.1, legMat, 0.006);
        }
    }
});
~~~

### asset/cocina/tostadora.js
~~~js
// Tostadora
registerAsset({
    type: 'toaster',
    label: 'Tostadora',
    size: [28, 19, 20], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 90,
    order: 400,
    match: [
        [/tostadora|tostador\b/, 370]
    ],
    catalog: [
        { tplId: 'toaster', name: 'Tostadora Desayuno', category: 'Cocina', order: 120, color: '#e2e8f0', price: 49 }
    ],
    build({ g, w, d, h, mainMat, legMat }) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.88, d), mainMat);
        body.position.y = (h * 0.88) / 2;
        body.castShadow = true;
        [-d * 0.18, d * 0.18].forEach((sz) => {
            const slot = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.015, 0.028), legMat);
            slot.position.set(0, h * 0.89, sz);
            const toast = new THREE.Mesh(new THREE.BoxGeometry(w * 0.58, 0.045, 0.018), new THREE.MeshStandardMaterial({ color: 0xd99b52 }));
            toast.position.set(0, h * 0.94, sz);
            g.add(slot, toast);
        });
        g.add(body);
    }
});
~~~

### asset/cocina/vinoteca.js
~~~js
// Vinoteca
registerAsset({
    type: 'wine_cooler',
    label: 'Vinoteca',
    size: [30, 57, 82], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1250,
    match: [
        [/vinoteca|enfriador de vino/, 5]
    ],
    catalog: [
        { tplId: 'wine_cooler_1', name: 'Vinoteca', category: 'Cocina', order: 1250, color: '#1f2329', price: 199 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, screenMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        box(w - 0.06, h - 0.14, 0.008, 0, h / 2, d / 2 + 0.004, screenMat);
        for (let i = 0; i < 5; i++) {
            box(w - 0.07, 0.008, 0.008, 0, 0.14 + i * (h - 0.26) / 4, d / 2 + 0.01, chromeMat);
            [-0.06, 0.06].forEach((x) => cyl(0.028, 0.028, 0.008, x, 0.17 + i * (h - 0.26) / 4, d / 2 + 0.01, chromeMat).rotation.x = Math.PI / 2);
        }
    }
});
~~~

### asset/comedor/mesa-comedor.js
~~~js
// Mesa de Comedor
registerAsset({
    type: 'dining_table',
    label: 'Mesa de Comedor',
    size: [140, 85, 75], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 230,
    isTable: true,
    match: [
        [/mesa (de )?(comedor|cocina)|mesa extensible/, 220]
    ],
    catalog: [
        { tplId: 'dining_140', name: 'Mesa de Comedor 140×85', category: 'Comedor', order: 3060, color: '#b98d5c', price: 199 }
    ],
    build: ({ w, d, h, features, box, cyl, addLegs, mainMat }) => {
        if (features.round) {
            const r = Math.min(w, d) / 2;
            cyl(r, r, 0.04, 0, h - 0.02, 0);
            cyl(0.05, 0.05, h - 0.06, 0, (h - 0.06) / 2, 0);
            cyl(r * 0.5, r * 0.55, 0.03, 0, 0.015, 0);
            return;
        }
        box(w, 0.045, d, 0, h - 0.022, 0, mainMat, 0.008);
        addLegs(h - 0.045, 0.08, 0.032);
    }
});
~~~

### asset/comedor/mesa-rectangular.js
~~~js
// Mesa Rectangular
registerAsset({
    type: 'table_rect',
    label: 'Mesa Rectangular',
    size: [120, 70, 75], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 240,
    isTable: true,
    match: [
        [/\bmesa\b|\bmesita\b|consola/, 240]
    ],
    catalog: [
        { tplId: 'out_table', name: 'Mesita Baja Terraza', category: 'Terraza', order: 180, size: [65, 45, 42], room: 'terraza', color: '#b98d5c', price: 69 },
        { tplId: 'din_table', name: 'Mesa Comedor Cristal 150×85 (Opcional)', category: 'Comedor', order: 190, size: [150, 85, 75], color: '#dff3f8', price: 299, isGlass: true }
    ],
    build({ g, w, d, h, isGlass, mainMat, addLegs }) {
        const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), mainMat);
        top.position.y = h - 0.02;
        top.castShadow = !isGlass;
        g.add(top);
        addLegs(h - 0.04, Math.min(0.07, w * 0.1), 0.022);
    }
});
~~~

### asset/comedor/mesa-redonda.js
~~~js
// Mesa Redonda
registerAsset({
    type: 'table_round',
    label: 'Mesa Redonda',
    size: [90, 90, 75], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 250,
    isTable: true,
    match: [
        [/mesa redonda/, 230]
    ],
    catalog: [
        { tplId: 'round_90', name: 'Mesa Redonda 90 cm', category: 'Comedor', order: 3070, color: '#f5f5f2', price: 129 }
    ],
    build({ g, w, d, h, mainMat, addLegs }) {
        const r = Math.min(w, d) / 2;
        const top = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.036, 26), mainMat);
        top.position.y = h - 0.018;
        g.add(top);
        addLegs(h - 0.036, r * 0.35, 0.018);
    }
});
~~~

### asset/comedor/silla-auxiliar.js
~~~js
// Silla Auxiliar
registerAsset({
    type: 'chair',
    label: 'Silla Auxiliar',
    size: [46, 48, 82], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 270,
    tucksUnder: true,
    catalog: [
        { tplId: 'din_chair', name: 'Silla Comedor Tapizada (Opcional)', category: 'Comedor', order: 200, color: '#b8bec6', price: 59 }
    ],
    build: (ctx) => {
        simpleSeat(ctx, ctx.h < 0.74);
    }
});
~~~

### asset/comedor/silla-comedor.js
~~~js
// Silla de Comedor
registerAsset({
    type: 'dining_chair',
    label: 'Silla de Comedor',
    size: [46, 52, 86], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 260,
    upholstered: true,
    tucksUnder: true,
    match: [
        [/silla/, 260]
    ],
    catalog: [
        { tplId: 'chair_dining', name: 'Silla de Comedor con Respaldo', category: 'Comedor', order: 3080, color: '#8b7d72', price: 49 }
    ],
    build: ({ w, d, h, features, box, addLegs, mainMat, accentMat }) => {
        const seatY = Math.min(0.46, h * 0.55);
        addLegs(seatY - 0.02, 0.04, 0.016);
        box(w * 0.92, 0.06, d * 0.88, 0, seatY, 0.02, accentMat, 0.022);
        [-1, 1].forEach((s) => box(0.03, h - seatY, 0.03, s * (w * 0.4), seatY + (h - seatY) / 2, -d * 0.42, mainMat));
        const backH = (h - seatY) * 0.55;
        box(w * 0.82, backH, 0.04, 0, h - backH / 2, -d * 0.42, mainMat, 0.018);
        if (features.armrests) [-1, 1].forEach((s) => box(0.045, 0.03, d * 0.7, s * w * 0.47, seatY + 0.19, -0.02, mainMat, 0.012));
    }
});
~~~

### asset/decoracion/aplique.js
~~~js
// Aplique de Pared
registerAsset({
    type: 'wall_lamp',
    label: 'Aplique de Pared',
    size: [16, 18, 24], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 140,
    order: 1500,
    match: [
        [/\baplique\b|lampara de pared/, 5]
    ],
    catalog: [
        { tplId: 'wall_lamp_1', name: 'Aplique de Pared', category: 'Decoración', order: 1500, color: '#c2a25a', price: 29 }
    ],
    build({ w, d, h, box, cyl, mainMat, whiteMat }) {
        box(0.07, h * 0.6, 0.02, 0, h * 0.4, -d / 2 + 0.01, mainMat, 0.005);
        box(0.016, 0.016, d * 0.6, 0, h * 0.45, -d * 0.15, mainMat);
        const glow = whiteMat.clone();
        glow.emissive = new THREE.Color(0xffe2a0);
        glow.emissiveIntensity = 0.6;
        cyl(w * 0.3, w / 2, h * 0.5, 0, h * 0.72, d / 2 - w / 2, glow);
    }
});
~~~

### asset/decoracion/balda-pared.js
~~~js
// Balda de Pared
registerAsset({
    type: 'wall_shelf',
    label: 'Balda de Pared',
    size: [80, 22, 25], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 150,
    order: 1460,
    match: [
        [/balda (de pared|flotante)|estante (de pared|flotante)|repisa/, 5]
    ],
    catalog: [
        { tplId: 'wall_shelf_1', name: 'Balda de Pared', category: 'Decoración', order: 1460, color: '#b98d5c', price: 19 }
    ],
    build({ w, d, h, box, cyl, mainMat, accentMat, legMat }) {
        box(w, 0.035, d, 0, 0.018, 0, mainMat, 0.004);
        ['#a93a36', '#3f6488', '#c9a03c', '#5f8a6a'].forEach((tone, i) => box(0.035, h * 0.8 - (i % 2) * 0.03, d * 0.7, -w * 0.38 + i * 0.042, 0.035 + (h * 0.8 - (i % 2) * 0.03) / 2, 0, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.8 })));
        cyl(0.045, 0.035, 0.09, w * 0.3, 0.08, 0, legMat);
        cyl(0.001, 0.055, 0.1, w * 0.3, 0.175, 0, accentMat);
    }
});
~~~

### asset/decoracion/caballete.js
~~~js
// Caballete (trípode) para Pintar
registerAsset({
    type: 'easel',
    label: 'Caballete para Pintar',
    size: [70, 70, 170], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1910,
    keywords: ['caballete', 'tripode para pintar', 'tripode de pintura'],
    catalog: [
        { tplId: 'easel_1', name: 'Caballete para Pintar + Lienzo', category: 'Decoración', order: 1910, color: '#b98d5c', price: 35 }
    ],
    build({ w, d, h, box, cyl, mainMat, whiteMat }) {
        // Dos patas delanteras abiertas, una trasera, bandeja y lienzo inclinado (mira hacia +Z)
        const leg = (x1, z1, x2, z2, top) => {
            const from = new THREE.Vector3(x1, 0.01, z1), to = new THREE.Vector3(x2, top, z2);
            const mesh = cyl(0.014, 0.018, from.distanceTo(to), 0, 0, 0, mainMat);
            mesh.position.copy(from).add(to).multiplyScalar(0.5);
            mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.sub(from).normalize());
        };
        leg(-w / 2 + 0.02, d * 0.2, -0.03, -0.03, h - 0.01);
        leg(w / 2 - 0.02, d * 0.2, 0.03, -0.03, h - 0.01);
        leg(0, -d / 2 + 0.02, 0, -0.05, h * 0.92);
        box(w * 0.78, 0.035, 0.08, 0, h * 0.46, d * 0.13, mainMat, 0.006);

        const tilt = -0.11;
        const canvas = box(w * 0.82, h * 0.36, 0.025, 0, h * 0.66, d * 0.09, whiteMat, 0.003);
        canvas.rotation.x = tilt;
        [['#2f5d66', -0.1, 0.6, 0.3, 0.1], ['#bd6f50', 0.09, 0.67, 0.2, 0.13], ['#c9a03c', -0.05, 0.73, 0.14, 0.06]].forEach(([tone, x, y, pw, ph]) => {
            const paint = box(pw, ph, 0.004, x, h * y, d * 0.09 + 0.015 - (h * y - h * 0.66) * 0.11, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.7 }));
            paint.rotation.x = tilt;
        });
    }
});
~~~

### asset/decoracion/chimenea-electrica.js
~~~js
// Chimenea Eléctrica
registerAsset({
    type: 'electric_fireplace',
    label: 'Chimenea Eléctrica',
    size: [110, 24, 75], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1480,
    match: [
        [/chimenea/, 5]
    ],
    catalog: [
        { tplId: 'electric_fireplace_1', name: 'Chimenea Eléctrica', category: 'Decoración', order: 1480, color: '#f5f5f2', price: 249 }
    ],
    build({ g, w, d, h, box, mainMat, screenMat }) {
        box(w, h - 0.05, d - 0.03, 0, (h - 0.05) / 2, -0.015, mainMat, 0.008);
        box(w + 0.04, 0.05, d, 0, h - 0.025, 0, MATS.oakWood, 0.006);
        box(w * 0.62, h * 0.5, 0.012, 0, h * 0.4, d / 2 - 0.03, screenMat);
        for (let i = 0; i < 7; i++) {
            const flame = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.09 + (i % 3) * 0.045, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffb020 : 0xff6a1a }));
            flame.position.set(-w * 0.22 + i * w * 0.073, h * 0.22 + (i % 3) * 0.02, d / 2 - 0.02);
            g.add(flame);
        }
    }
});
~~~

### asset/decoracion/cortina.js
~~~js
// Cortina (par)
registerAsset({
    type: 'curtain',
    label: 'Cortina (par)',
    size: [200, 12, 240], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1440,
    ignoreCollision: true,
    upholstered: true,
    match: [
        [/\bcortinas?\b|\bvisillo\b/, 5]
    ],
    catalog: [
        { tplId: 'curtain_1', name: 'Cortina (par)', category: 'Decoración', order: 1440, color: '#e6ddcd', price: 49 }
    ],
    build({ w, d, h, box, cyl, mainMat, accentMat, chromeMat }) {
        cyl(0.012, 0.012, w, 0, h - 0.012, 0, chromeMat).rotation.z = Math.PI / 2;
        [-1, 1].forEach((s) => {
            for (let i = 0; i < 5; i++) {
                box(w * 0.052, h - 0.05, d * 0.55, s * (w / 2 - w * 0.03 - i * w * 0.048), (h - 0.05) / 2, (i % 2 ? 1 : -1) * d * 0.18, i % 2 ? mainMat : accentMat, 0.025);
            }
        });
    }
});
~~~

### asset/decoracion/cuadro.js
~~~js
// Cuadro / Lámina
registerAsset({
    type: 'picture_frame',
    label: 'Cuadro / Lámina',
    size: [80, 3, 60], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 130,
    order: 1420,
    match: [
        [/\bcuadros?\b|\blamina\b|\bposter\b|\blienzo\b/, 5]
    ],
    catalog: [
        { tplId: 'picture_frame_1', name: 'Cuadro / Lámina', category: 'Decoración', order: 1420, color: '#1f2329', price: 35 }
    ],
    build({ w, d, h, box, mainMat, whiteMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.004);
        box(w - 0.05, h - 0.05, 0.004, 0, h / 2, d / 2, whiteMat);
        box(w * 0.45, h * 0.3, 0.004, -w * 0.12, h * 0.42, d / 2 + 0.003, new THREE.MeshStandardMaterial({ color: 0xbd6f50, roughness: 0.8 }));
        box(w * 0.34, h * 0.42, 0.004, w * 0.16, h * 0.56, d / 2 + 0.005, new THREE.MeshStandardMaterial({ color: 0x2f5d66, roughness: 0.8 }));
    }
});
~~~

### asset/decoracion/estor-bajado.js
~~~js
// Estor Enrollable (bajado)
registerAsset({
    type: 'roller_blind_down',
    label: 'Estor Enrollable (bajado)',
    size: [120, 7, 140], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 85,
    order: 1451,
    hidden: true,
    foldsOnLoad: true,
    ignoreCollision: true,
    flipTo: 'roller_blind',
    sideLabel: 'Bajado',
    flipActionLabel: '↕ Bajar / Recoger estor',
    flipToast: '🪟 Estor recogido',
    build({ w, d, h, box, cyl, mainMat, chromeMat }) {
        cyl(d / 2, d / 2, w, 0, h - d / 2, 0, chromeMat).rotation.z = Math.PI / 2;
        box(w - 0.03, h - 0.1, 0.008, 0, (h - 0.1) / 2 + 0.03, 0.01, mainMat);
        box(w - 0.02, 0.028, 0.022, 0, 0.022, 0.01, chromeMat);
    }
});
~~~

### asset/decoracion/estor.js
~~~js
// Estor Enrollable (recogido)
registerAsset({
    type: 'roller_blind',
    label: 'Estor Enrollable',
    size: [120, 7, 140], // ancho, fondo, alto (bajado) en cm
    room: 'dorm3',
    baseY: 85,
    order: 1450,
    ignoreCollision: true,
    flipTo: 'roller_blind_down',
    sideLabel: 'Recogido',
    flipActionLabel: '↕ Bajar / Recoger estor',
    flipToast: '🪟 Estor bajado',
    match: [
        [/\bestor(es)?\b|persiana (enrollable|veneciana)/, 5]
    ],
    catalog: [
        { tplId: 'roller_blind_1', name: 'Estor Enrollable', category: 'Decoración', order: 1450, color: '#dccab0', price: 29 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat }) {
        cyl(d / 2, d / 2, w, 0, h - d / 2, 0, chromeMat).rotation.z = Math.PI / 2;
        cyl(d * 0.46, d * 0.46, w - 0.04, 0, h - d * 0.95, 0.004, mainMat).rotation.z = Math.PI / 2;
        box(w - 0.02, 0.028, 0.022, 0, h - d * 1.6, 0.01, chromeMat);
    }
});
~~~

### asset/decoracion/jarron.js
~~~js
// Jarrón con Flores Secas
registerAsset({
    type: 'vase',
    label: 'Jarrón con Flores Secas',
    size: [28, 28, 65], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1470,
    match: [
        [/\bjarron\b|florero/, 5]
    ],
    catalog: [
        { tplId: 'vase_1', name: 'Jarrón con Flores Secas', category: 'Decoración', order: 1470, color: '#bd6f50', price: 29 }
    ],
    build({ g, w, h, cyl, mainMat }) {
        cyl(w * 0.18, w * 0.34, h * 0.5, 0, h * 0.25, 0, mainMat);
        const dry = new THREE.MeshStandardMaterial({ color: 0xd2b48c, roughness: 0.9 });
        for (let i = 0; i < 7; i++) {
            const a = (i / 7) * Math.PI * 2;
            const stem = cyl(0.004, 0.004, h * 0.45, Math.cos(a) * w * 0.14, h * 0.7, Math.sin(a) * w * 0.14, dry);
            stem.rotation.set(Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3);
            const tip = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), dry);
            tip.position.set(Math.cos(a) * w * 0.3, h * 0.92, Math.sin(a) * w * 0.3);
            g.add(tip);
        }
    }
});
~~~

### asset/decoracion/lampara-techo.js
~~~js
// Lámpara de Techo Colgante
registerAsset({
    type: 'ceiling_lamp',
    label: 'Lámpara de Techo Colgante',
    size: [45, 45, 45], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 205,
    order: 1490,
    ignoreCollision: true,
    match: [
        [/lampara (de )?(techo|colgante)|plafon/, 5]
    ],
    catalog: [
        { tplId: 'ceiling_lamp_1', name: 'Lámpara de Techo Colgante', category: 'Decoración', order: 1490, color: '#f1e9d8', price: 49 }
    ],
    build({ w, h, cyl, mainMat, legMat }) {
        const glow = mainMat.clone();
        glow.emissive = new THREE.Color(0xffe2a0);
        glow.emissiveIntensity = 0.45;
        cyl(0.005, 0.005, h * 0.6, 0, h * 0.7, 0, legMat);
        cyl(0.05, 0.05, 0.02, 0, h - 0.01, 0, legMat);
        cyl(w * 0.18, w / 2, h * 0.4, 0, h * 0.2, 0, glow);
    }
});
~~~

### asset/decoracion/reloj-pared.js
~~~js
// Reloj de Pared
registerAsset({
    type: 'wall_clock',
    label: 'Reloj de Pared',
    size: [40, 5, 40], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 170,
    order: 1430,
    match: [
        [/reloj (de )?pared/, 5]
    ],
    catalog: [
        { tplId: 'wall_clock_1', name: 'Reloj de Pared', category: 'Decoración', order: 1430, color: '#1f2329', price: 22 }
    ],
    build({ w, d, h, box, cyl, mainMat, whiteMat, screenMat }) {
        cyl(w / 2, w / 2, d, 0, h / 2, 0, mainMat).rotation.x = Math.PI / 2;
        cyl(w / 2 - 0.025, w / 2 - 0.025, 0.006, 0, h / 2, d / 2, whiteMat).rotation.x = Math.PI / 2;
        box(0.012, h * 0.28, 0.006, 0, h * 0.62, d / 2 + 0.006, screenMat);
        box(w * 0.2, 0.014, 0.006, w * 0.09, h / 2, d / 2 + 0.008, screenMat);
    }
});
~~~

### asset/deporte/bici-estatica.js
~~~js
// Bicicleta Estática
registerAsset({
    type: 'exercise_bike',
    label: 'Bicicleta Estática',
    size: [55, 105, 120], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 1640,
    match: [
        [/bici(cleta)? (estatica|de spinning)|spinning/, 5]
    ],
    catalog: [
        { tplId: 'exercise_bike_1', name: 'Bicicleta Estática', category: 'Deporte', order: 1640, color: '#1f2329', price: 199 }
    ],
    build({ g, w, d, h, box, cyl, mainMat, legMat, chromeMat, screenMat }) {
        [-1, 1].forEach((s) => box(w, 0.05, 0.07, 0, 0.025, s * (d / 2 - 0.035), legMat, 0.015));
        box(0.06, 0.06, d - 0.1, 0, 0.09, 0, mainMat, 0.02);
        cyl(0.23, 0.23, 0.06, 0, 0.32, d * 0.24, mainMat).rotation.z = Math.PI / 2;
        cyl(0.028, 0.028, 0.6, 0, 0.42, -d * 0.2, chromeMat).rotation.x = -0.25;
        box(0.16, 0.06, 0.28, 0, 0.75, -d * 0.3, screenMat, 0.028);
        cyl(0.028, 0.028, h * 0.65, 0, h * 0.5, d * 0.2, chromeMat).rotation.x = 0.2;
        box(w * 0.82, 0.035, 0.035, 0, h - 0.16, d * 0.28, legMat, 0.012);
        box(0.2, 0.13, 0.025, 0, h - 0.065, d * 0.27, screenMat, 0.006);
    }
});
~~~

### asset/deporte/cinta-correr.js
~~~js
// Cinta de Correr
registerAsset({
    type: 'treadmill',
    label: 'Cinta de Correr',
    size: [75, 160, 125], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 1650,
    match: [
        [/cinta (de )?(correr|andar)|treadmill|cinta de caminar/, 5]
    ],
    catalog: [
        { tplId: 'treadmill_1', name: 'Cinta de Correr', category: 'Deporte', order: 1650, color: '#41454d', price: 349 }
    ],
    build({ w, d, h, box, mainMat, screenMat, chromeMat }) {
        box(w, 0.13, d, 0, 0.065, 0, mainMat, 0.03);
        box(w - 0.22, 0.012, d - 0.25, 0, 0.136, -0.06, screenMat);
        [-1, 1].forEach((s) => {
            box(0.05, h - 0.2, 0.06, s * (w / 2 - 0.05), 0.13 + (h - 0.2) / 2, d / 2 - 0.12, chromeMat, 0.015).rotation.x = 0.06;
            box(0.045, 0.045, d * 0.3, s * (w / 2 - 0.05), h * 0.72, d / 2 - 0.34, mainMat, 0.018);
        });
        box(w - 0.06, 0.2, 0.06, 0, h - 0.1, d / 2 - 0.07, mainMat, 0.02);
        box(w * 0.45, 0.12, 0.01, 0, h - 0.09, d / 2 - 0.105, screenMat);
    }
});
~~~

### asset/deporte/esterilla-pesas.js
~~~js
// Esterilla y Mancuernas
registerAsset({
    type: 'yoga_mat',
    label: 'Esterilla y Mancuernas',
    size: [180, 80, 16], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 1660,
    ignoreCollision: true,
    match: [
        [/esterilla|colchoneta|mancuernas|pesas/, 5]
    ],
    catalog: [
        { tplId: 'yoga_mat_1', name: 'Esterilla y Mancuernas', category: 'Deporte', order: 1660, color: '#7c648f', price: 39 }
    ],
    build({ w, d, h, box, cyl, mainMat, legMat, chromeMat }) {
        box(w, 0.012, d, 0, 0.006, 0, mainMat, 0.004);
        [-1, 1].forEach((s) => {
            const z = s * d * 0.16;
            cyl(0.016, 0.016, 0.18, w * 0.36, h / 2 + 0.012, z, chromeMat).rotation.z = Math.PI / 2;
            [-1, 1].forEach((k) => cyl(h / 2, h / 2, 0.055, w * 0.36 + k * 0.09, h / 2 + 0.012, z, legMat).rotation.z = Math.PI / 2);
        });
    }
});
~~~

### asset/despacho/archivador.js
~~~js
// Archivador / Cajonera con Ruedas
registerAsset({
    type: 'filing_cabinet',
    label: 'Archivador / Cajonera con Ruedas',
    size: [40, 50, 62], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 1570,
    match: [
        [/archivador|cajonera (con ruedas|de oficina)|\bbuck\b/, 5]
    ],
    catalog: [
        { tplId: 'filing_cabinet_1', name: 'Archivador / Cajonera con Ruedas', category: 'Despacho', order: 1570, color: '#c9ccd1', price: 69 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, legMat }) {
        box(w, h - 0.06, d, 0, 0.06 + (h - 0.06) / 2, 0, mainMat, 0.008);
        for (let i = 0; i < 3; i++) {
            const y = 0.06 + (i + 0.5) * (h - 0.06) / 3;
            box(w - 0.025, (h - 0.06) / 3 - 0.012, 0.012, 0, y, d / 2 + 0.004, mainMat, 0.003);
            box(w * 0.34, 0.014, 0.018, 0, y + 0.04, d / 2 + 0.018, chromeMat);
        }
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => cyl(0.028, 0.028, 0.025, sx * w * 0.38, 0.028, sz * d * 0.38, legMat).rotation.z = Math.PI / 2));
    }
});
~~~

### asset/despacho/cama-plegable-abierta.js
~~~js
// Cama Individual Plegable (Abierta)
registerAsset({
    type: 'folding_bed_open',
    label: 'Cama Individual Plegable (Abierta)',
    size: [200, 108, 108], // ancho, fondo desplegada, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 76,
    hidden: true,
    foldsOnLoad: true,
    upholstered: true,
    flipTo: 'folding_bed',
    sideLabel: 'Abierta (108 cm)',
    flipActionLabel: '↕ Desplegar / Plegar cama',
    flipToast: '🛏️ Cama plegada contra la pared (38 cm)',
    pinBackOnFlip: true,
    build({ w, d, h, box, cyl, mainMat, accentMat, legMat, whiteMat, chromeMat }) {
        const cabD = Math.min(0.38, d * 0.36);
        const cabZ = -d / 2 + cabD / 2;

        // Armazón mural abierto pegado a la pared trasera (-Z)
        box(w, h - 0.026, 0.03, 0, (h - 0.026) / 2, -d / 2 + 0.015, mainMat);
        [-1, 1].forEach((s) => {
            box(0.04, h - 0.026, cabD, s * (w / 2 - 0.02), (h - 0.026) / 2, cabZ, mainMat);
        });
        box(w - 0.08, 0.06, cabD - 0.03, 0, 0.03, cabZ + 0.01, legMat);
        box(w + 0.012, 0.026, cabD + 0.016, 0, h - 0.013, cabZ + 0.004, MATS.oakWood, 0.005);

        // Pistones hidráulicos laterales
        [-1, 1].forEach((s) => {
            const strut = cyl(0.010, 0.012, 0.42, s * (w / 2 - 0.055), 0.46, cabZ + 0.08, chromeMat);
            strut.rotation.x = 0.52;
        });

        // Tablero abatido, patas metálicas desplegadas y colchón de 90×190 cm
        const bedD = Math.max(0.60, d - 0.14);
        const bedZ = d / 2 - bedD / 2 - 0.01;
        const boardY = 0.28;
        box(w - 0.08, 0.036, bedD, 0, boardY, bedZ, mainMat, 0.006);

        [-1, 1].forEach((s) => {
            const lx = s * (w / 2 - 0.16);
            const lz = d / 2 - 0.08;
            box(0.022, boardY - 0.02, 0.022, lx, (boardY - 0.02) / 2, lz, chromeMat);
        });

        const mattW = Math.max(0.50, w - 0.10);
        const mattD = Math.max(0.50, bedD - 0.04);
        const mattH = 0.18;
        box(mattW, mattH, mattD, 0, boardY + 0.018 + mattH / 2, bedZ, whiteMat, 0.045);

        // Almohada individual en un extremo y edredón
        box(0.36, 0.10, mattD * 0.68, -mattW / 2 + 0.25, boardY + mattH + 0.04, bedZ, whiteMat, 0.04);
        const duvetW = mattW * 0.64;
        box(duvetW, 0.04, mattD + 0.015, mattW / 2 - duvetW / 2 - 0.02, boardY + mattH + 0.015, bedZ, accentMat, 0.02);
    }
});
~~~

### asset/despacho/cama-plegable.js
~~~js
// Cama Individual Plegable (90×190)
registerAsset({
    type: 'folding_bed',
    label: 'Cama Individual Plegable (90×190)',
    size: [200, 38, 108], // ancho, fondo cerrada, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 75,
    flipTo: 'folding_bed_open',
    sideLabel: 'Plegada (38 cm)',
    flipActionLabel: '↕ Desplegar / Plegar cama',
    flipToast: '🛏️ Cama desplegada (108 cm): comprobando margen real de paso',
    pinBackOnFlip: true,
    keywords: ['cama plegable', 'cama abatible'],
    match: [
        [/cama[^.\n]{0,25}(plegable|abatible|pared|murphy)/, 75]
    ],
    catalog: [
        { tplId: 'bed_fold_90', name: 'Cama Individual Plegable 90×190 (Cerrada)', category: 'Dormitorio', order: 85, color: '#f5f5f2', price: 549 }
    ],
    build({ g, w, d, h, box, cyl, mainMat, accentMat, legMat, chromeMat }) {
        const frontMat = mainMat.clone();
        frontMat.color.offsetHSL(0, 0, 0.03);

        // Mueble mural cerrado de 38 cm de fondo con encimera/repisa superior en madera roble
        box(w - 0.04, 0.05, d - 0.04, 0, 0.025, -0.01, legMat);
        box(w, h - 0.074, d, 0, 0.05 + (h - 0.074) / 2, 0, mainMat, 0.006);
        box(w + 0.012, 0.026, d + 0.016, 0, h - 0.013, 0.004, MATS.oakWood, 0.005);

        // Frente abatible con entrecalle decorativa y barra tirador / pata plegada
        const panelH = h - 0.13;
        box(w - 0.08, panelH, 0.018, 0, 0.06 + panelH / 2, d / 2 + 0.006, frontMat, 0.005);
        box(w - 0.14, 0.008, 0.008, 0, 0.06 + panelH * 0.52, d / 2 + 0.016, legMat);
        box(Math.min(0.46, w * 0.26), 0.018, 0.028, 0, h * 0.77, d / 2 + 0.024, chromeMat, 0.006);

        // Detalle sutil sobre la repisa superior (libros y macetita) para escala visual
        box(0.032, 0.17, 0.14, -w * 0.34, h + 0.085, -0.02, accentMat, 0.003);
        box(0.028, 0.15, 0.13, -w * 0.34 + 0.034, h + 0.075, -0.02, legMat, 0.003);
        cyl(0.042, 0.034, 0.07, w * 0.34, h + 0.035, -0.01, legMat);
        const plant = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.055, 1),
            new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.75 })
        );
        plant.position.set(w * 0.34, h + 0.095, -0.01);
        g.add(plant);

        // Huella de proyección en el suelo cuando se despliega (+70 cm hacia delante -> 108 cm totales)
        const openExtra = 0.70;
        const gw = Math.max(0.40, w - 0.08);
        const z0 = d / 2 + 0.008;
        const z1 = d / 2 + openExtra;
        const yFloor = 0.007;

        const pad = new THREE.Mesh(
            new THREE.PlaneGeometry(gw, openExtra),
            new THREE.MeshBasicMaterial({
                color: 0x38bdf8, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false
            })
        );
        pad.rotation.x = -Math.PI / 2;
        pad.position.set(0, yFloor, (z0 + z1) / 2);
        pad.raycast = () => { };
        g.add(pad);

        const outlineGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-gw / 2, yFloor + 0.002, z0),
            new THREE.Vector3(-gw / 2, yFloor + 0.002, z1),
            new THREE.Vector3(gw / 2, yFloor + 0.002, z1),
            new THREE.Vector3(gw / 2, yFloor + 0.002, z0)
        ]);
        const outline = new THREE.Line(
            outlineGeo,
            new THREE.LineDashedMaterial({ color: 0x38bdf8, dashSize: 0.07, gapSize: 0.05 })
        );
        outline.computeLineDistances();
        outline.raycast = () => { };
        g.add(outline);
    }
});
~~~

### asset/despacho/escritorio-elevable-subido.js
~~~js
// Escritorio Elevable Eléctrico (de pie): recorrido real 71-117 cm
registerAsset({
    type: 'standing_desk_up',
    label: 'Escritorio Elevable Eléctrico (de pie)',
    size: [160, 75, 117], // ancho, fondo, altura del tablero en cm
    room: 'dorm3',
    baseY: 0,
    order: 122,
    isTable: true,
    heightOnFlip: true,
    flipActionLabel: '↕ Subir / bajar escritorio',
    hidden: true,
    foldsOnLoad: true,
    flipTo: 'standing_desk',
    sideLabel: 'De pie (117 cm)',
    flipToast: '⬇️ Escritorio bajado a 75 cm',
    build: buildStandingDesk
});
~~~

### asset/despacho/escritorio-elevable.js
~~~js
// Escritorio Elevable Eléctrico: recorrido real 71-117 cm
registerAsset({
    type: 'standing_desk',
    label: 'Escritorio Elevable Eléctrico',
    size: [160, 75, 75], // ancho, fondo, altura del tablero en cm
    room: 'dorm3',
    baseY: 0,
    order: 121,
    isTable: true,
    heightOnFlip: true,
    flipActionLabel: '↕ Subir / bajar escritorio',
    flipTo: 'standing_desk_up',
    sideLabel: 'Sentado (75 cm)',
    flipToast: '⬆️ Escritorio subido a 117 cm',
    keywords: ['elevable', 'regulable en altura', 'sit stand', 'standing desk'],
    catalog: [
        { tplId: 'standing_desk_1', name: 'Escritorio Elevable Eléctrico 160×75', category: 'Despacho', order: 51, color: '#b98d5c', price: 259 }
    ],
    build: buildStandingDesk
});
~~~

### asset/despacho/escritorio-equipado.js
~~~js
// Escritorio + Monitor + Portátil
registerAsset({
    type: 'office_desk',
    label: 'Escritorio + Monitor + Portátil',
    size: [140, 70, 75], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 120,
    isTable: true,
    catalog: [
        { tplId: 'desk_setup', name: 'Escritorio + Monitor + Portátil', category: 'Despacho', order: 50, color: '#b98d5c', price: 259 }
    ],
    build(ctx) {
        const { g, w, d, h, mainMat, legMat } = ctx;
        const deskH = h;
        const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.036, d), mainMat);
        top.position.y = deskH - 0.018;
        top.castShadow = true;
        top.receiveShadow = true;
        g.add(top);

        // Patas metálicas en U modernas
        [-w / 2 + 0.06, w / 2 - 0.06].forEach((lx) => {
            const legU = new THREE.Mesh(new THREE.BoxGeometry(0.04, deskH - 0.036, d - 0.08), legMat);
            legU.position.set(lx, (deskH - 0.036) / 2, 0);
            legU.castShadow = true;
            g.add(legU);
        });

        addDeskGear(ctx, deskH);
    }
});
~~~

### asset/despacho/escritorio-impresora-3d.js
~~~js
// Mesa Bambu Lab A1 + Manualidades
registerAsset({
    type: 'craft_3d_desk',
    label: 'Mesa Bambu Lab A1 + Manualidades',
    size: [136, 70, 75], // ancho, fondo, alto de mesa en cm
    room: 'dorm2',
    baseY: 0,
    order: 122,
    isTable: true,
    keywords: ['impresora 3d', 'manualidades', 'bambu'],
    match: [
        [/impresora 3d|mesa (de )?(manualidades|taller|maker)/, 122]
    ],
    catalog: [
        { tplId: 'desk_3d_craft', name: 'Mesa Bambu Lab A1 + Manualidades', category: 'Despacho', order: 52, color: '#e2dcd3', price: 229 }
    ],
    build({ g, w, d, h, box, cyl, mainMat, legMat, whiteMat, chromeMat }) {
        const deskH = h;

        // Tablero principal de trabajo
        box(w, 0.038, d, 0, deskH - 0.019, 0, mainMat, 0.006);

        // Pata metálica en U abierta en la zona de manualidades (-X) y cajonera de taller en (+X)
        box(0.04, deskH - 0.038, d - 0.08, -w / 2 + 0.06, (deskH - 0.038) / 2, 0, legMat);

        const unitW = Math.min(0.36, w * 0.27);
        const ux = w / 2 - unitW / 2 - 0.03;
        box(unitW, deskH - 0.038, d - 0.06, ux, (deskH - 0.038) / 2, 0, mainMat, 0.004);
        for (let i = 0; i < 3; i++) {
            const rh = (deskH - 0.11) / 3;
            const dy = 0.05 + rh * i + rh / 2;
            box(unitW - 0.026, rh - 0.014, 0.014, ux, dy, (d - 0.06) / 2 + 0.008, whiteMat, 0.004);
            box(0.10, 0.012, 0.018, ux, dy, (d - 0.06) / 2 + 0.020, chromeMat);
        }

        // --- ZONA 1 (+X): BAMBU LAB A1 (465 × 410 × 430 mm) ---
        // Su cama se desplaza en fondo: 198 mm libres detrás y 90 mm delante (≈70 cm en total)
        const px = w / 2 - 0.465 / 2 - 0.03;
        const back = -d / 2 + 0.198;
        const pz = back + 0.205;
        const shell = new THREE.MeshStandardMaterial({ color: 0xd8dadd, roughness: 0.5, metalness: 0.15 });
        const dark = new THREE.MeshStandardMaterial({ color: 0x1f2329, roughness: 0.45, metalness: 0.3 });
        box(0.30, 0.07, 0.41, px, deskH + 0.035, pz, shell, 0.012);
        [-0.19, 0.19].forEach((x) => box(0.04, 0.39, 0.055, px + x, deskH + 0.195, pz - 0.06, shell, 0.008));
        box(0.15, 0.04, 0.09, px - 0.155, deskH + 0.02, pz - 0.06, shell, 0.006);
        box(0.15, 0.04, 0.09, px + 0.155, deskH + 0.02, pz - 0.06, shell, 0.006);
        box(0.42, 0.04, 0.055, px, deskH + 0.41, pz - 0.06, shell, 0.01);
        box(0.42, 0.035, 0.03, px, deskH + 0.21, pz - 0.035, dark, 0.006);
        box(0.075, 0.095, 0.065, px - 0.02, deskH + 0.21, pz + 0.01, shell, 0.012);
        cyl(0.008, 0.002, 0.025, px - 0.02, deskH + 0.152, pz + 0.01, chromeMat);
        // Cama PEI de 256 mm y pieza imprimiéndose
        box(0.27, 0.012, 0.27, px, deskH + 0.09, pz + 0.02, new THREE.MeshStandardMaterial({ color: 0xc9a03c, roughness: 0.4, metalness: 0.6 }), 0.004);
        const printMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 });
        cyl(0.032, 0.042, 0.05, px - 0.02, deskH + 0.121, pz + 0.01, printMat);
        // Pantalla frontal derecha y bobina en el soporte lateral
        box(0.09, 0.055, 0.02, px + 0.17, deskH + 0.045, pz + 0.19, dark, 0.006);
        const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.04), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        lcd.position.set(px + 0.17, deskH + 0.046, pz + 0.201);
        g.add(lcd);
        cyl(0.1, 0.1, 0.065, px + 0.2, deskH + 0.33, pz - 0.12, printMat).rotation.z = Math.PI / 2;

        // Contorno del fondo libre que ocupa la cama al moverse
        const zone = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([[-0.23, back - 0.195], [-0.23, back + 0.498], [0.23, back + 0.498], [0.23, back - 0.195], [-0.23, back - 0.195]]
                .map(([x, z]) => new THREE.Vector3(px + x, deskH + 0.004, z))),
            new THREE.LineBasicMaterial({ color: 0x38bdf8 })
        );
        zone.raycast = () => { };
        g.add(zone);

        // --- ZONA 2 (-X): ESPACIO DESPEJADO DE MANUALIDADES Y TAPETE DE CORTE ---
        const matW = Math.min(0.56, w * 0.42);
        const matD = Math.min(0.36, d * 0.56);
        const cx = -w * 0.16;
        const cz = d * 0.10;
        const cutMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });
        const gridLineMat = new THREE.MeshStandardMaterial({ color: 0x86efac, roughness: 0.8 });

        box(matW, 0.004, matD, cx, deskH + 0.003, cz, cutMat);
        box(matW - 0.04, 0.0045, matD - 0.04, cx, deskH + 0.0032, cz, gridLineMat);
        box(matW - 0.048, 0.005, matD - 0.048, cx, deskH + 0.0035, cz, cutMat);
        // Regla metálica sobre el tapete
        const ruler = box(matW * 0.72, 0.003, 0.032, cx - 0.03, deskH + 0.007, cz - matD * 0.26, chromeMat);
        ruler.rotation.y = 0.08;

        // Organizador de herramientas, pinceles y botes al fondo
        const orgX = -w / 2 + 0.13;
        const orgZ = -d / 2 + 0.11;
        box(0.16, 0.085, 0.10, orgX, deskH + 0.043, orgZ, MATS.oakWood, 0.008);
        const toolColors = [0xf59e0b, 0xef4444, 0x38bdf8, 0xa855f7];
        toolColors.forEach((hex, idx) => {
            const toolMat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.5 });
            const tool = cyl(0.005, 0.005, 0.13, orgX - 0.045 + idx * 0.03, deskH + 0.085, orgZ, toolMat);
            tool.rotation.z = (idx - 1.5) * 0.08;
        });
        cyl(0.024, 0.024, 0.055, orgX + 0.14, deskH + 0.028, orgZ + 0.01, whiteMat);

        // Flexo LED articulado de taller
        const lampX = -w * 0.05;
        const lampZ = -d / 2 + 0.07;
        cyl(0.045, 0.05, 0.016, lampX, deskH + 0.008, lampZ, legMat);
        const arm1 = box(0.014, 0.28, 0.014, lampX, deskH + 0.14, lampZ - 0.01, legMat);
        arm1.rotation.x = -0.18;
        const arm2 = box(0.014, 0.26, 0.014, lampX, deskH + 0.31, lampZ + 0.08, legMat);
        arm2.rotation.x = 1.05;
        box(0.24, 0.014, 0.028, lampX, deskH + 0.37, lampZ + 0.20, legMat, 0.004);
        const ledBar = new THREE.Mesh(
            new THREE.BoxGeometry(0.22, 0.006, 0.018),
            new THREE.MeshBasicMaterial({ color: 0xfff4d2 })
        );
        ledBar.position.set(lampX, deskH + 0.362, lampZ + 0.20);
        g.add(ledBar);
    }
});
~~~

### asset/despacho/escritorio.js
~~~js
// Escritorio (solo mesa)
registerAsset({
    type: 'desk',
    label: 'Escritorio (solo mesa)',
    size: [120, 60, 75], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 130,
    isTable: true,
    match: [
        [/escritorio|mesa (de )?(estudio|oficina|ordenador|despacho|gaming|teletrabajo)/, 140]
    ],
    catalog: [
        { tplId: 'desk_plain', name: 'Escritorio Sencillo 120×60', category: 'Despacho', order: 3050, color: '#f5f5f2', price: 79 }
    ],
    build: deskBuilder
});
~~~

### asset/despacho/estanteria-cubos.js
~~~js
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
~~~

### asset/despacho/estanteria.js
~~~js
// Estantería con Baldas
registerAsset({
    type: 'bookshelf',
    label: 'Estantería con Baldas',
    size: [80, 34, 160], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 150,
    tall: true,
    match: [
        [/estanteria|libreria|librero/, 160]
    ],
    catalog: [
        { tplId: 'book_80', name: 'Estantería Despacho 80 cm', category: 'Despacho', order: 70, size: [80, 34, 155], color: '#f4f4f0', price: 89, subdivisions: 4 }
    ],
    build({ g, w, d, h, subdivisions, mainMat }) {
        [-1, 1].forEach((s) => {
            const side = new THREE.Mesh(new THREE.BoxGeometry(0.03, h, d), mainMat);
            side.position.set(s * (w / 2 - 0.015), h / 2, 0);
            side.castShadow = true;
            g.add(side);
        });
        const shelves = Math.max(2, subdivisions || 4);
        for (let i = 0; i <= shelves; i++) {
            const sy = 0.04 + ((h - 0.08) * i) / shelves;
            const sh = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.026, d), mainMat);
            sh.position.y = sy;
            sh.castShadow = true;
            g.add(sh);
        }
    }
});
~~~

### asset/despacho/organo.js
~~~js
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
~~~

### asset/despacho/pizarra.js
~~~js
// Pizarra Blanca
registerAsset({
    type: 'whiteboard',
    label: 'Pizarra Blanca',
    size: [90, 4, 60], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 110,
    order: 1580,
    match: [
        [/pizarra|panel (de corcho|perforado)|corcho/, 5]
    ],
    catalog: [
        { tplId: 'whiteboard_1', name: 'Pizarra Blanca', category: 'Despacho', order: 1580, color: '#c4cad0', price: 29 }
    ],
    build({ w, d, h, box, cyl, mainMat, whiteMat }) {
        box(w, h, d * 0.6, 0, h / 2, -d * 0.2, mainMat, 0.004);
        box(w - 0.04, h - 0.04, 0.004, 0, h / 2, d * 0.12, whiteMat);
        box(w * 0.5, 0.018, d, 0, 0.02, 0, mainMat);
        ['#a93a36', '#3f6488', '#1f2329'].forEach((tone, i) => cyl(0.008, 0.008, 0.11, -0.13 + i * 0.13, 0.038, 0.008, new THREE.MeshStandardMaterial({ color: tone })).rotation.z = Math.PI / 2);
    }
});
~~~

### asset/despacho/recreativa.js
~~~js
// Máquina Recreativa Arcade
registerAsset({
    type: 'arcade_machine',
    label: 'Máquina Recreativa Arcade',
    size: [65, 75, 172], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 1940,
    tall: true,
    keywords: ['recreativa', 'arcade', 'maquina de juegos'],
    catalog: [
        { tplId: 'arcade_1', name: 'Máquina Recreativa Arcade', category: 'Tecnología', order: 1940, color: '#1f2329', price: 399 }
    ],
    build({ g, w, d, h, box, cyl, mainMat, screenMat, chromeMat }) {
        const neon = (color) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.6 });
        const back = -d / 2;
        // Laterales, mueble inferior con monedero y trasera
        [-1, 1].forEach((s) => {
            box(0.03, h, d * 0.62, s * (w / 2 - 0.015), h / 2, back + d * 0.31, mainMat, 0.008);
            box(0.03, 0.9, d * 0.38, s * (w / 2 - 0.015), 0.45, back + d * 0.81, mainMat, 0.008);
            box(0.004, h * 0.55, 0.035, s * (w / 2 + 0.001), h * 0.5, back + d * 0.3, neon(0xe11d74));
        });
        box(w - 0.06, 0.86, d * 0.82, 0, 0.43, back + d * 0.41, mainMat);
        box(w - 0.06, h - 0.86, 0.03, 0, 0.86 + (h - 0.86) / 2, back + 0.015, mainMat);
        box(0.18, 0.24, 0.008, 0, 0.42, back + d * 0.82 + 0.004, chromeMat, 0.003);
        [-0.04, 0.04].forEach((x) => box(0.012, 0.05, 0.004, x, 0.47, back + d * 0.82 + 0.01, neon(0xf97316)));

        // Mandos: dos joysticks y sus botones
        const panel = box(w - 0.06, 0.05, d * 0.34, 0, 0.9, back + d * 0.77, screenMat, 0.01);
        panel.rotation.x = 0.12;
        [-1, 1].forEach((s) => {
            cyl(0.008, 0.008, 0.07, s * w * 0.27, 0.955, back + d * 0.77, chromeMat);
            cyl(0.022, 0.022, 0.035, s * w * 0.27, 1.0, back + d * 0.77, neon(s < 0 ? 0xef4444 : 0x3b82f6));
            for (let i = 0; i < 3; i++) cyl(0.014, 0.014, 0.014, s * (w * 0.15 - i * 0.04), 0.93, back + d * 0.8, neon(0xfacc15));
        });

        // Pantalla inclinada con juego y rótulo luminoso
        const screen = new THREE.Group();
        screen.position.set(0, 1.23, back + d * 0.4);
        screen.rotation.x = -0.2;
        const glass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.08, 0.48, 0.03), screenMat);
        screen.add(glass);
        [[-0.14, 0.1, 0x22c55e], [-0.05, 0.1, 0x22c55e], [0.04, 0.1, 0x22c55e], [0.13, 0.1, 0x22c55e], [-0.09, 0.02, 0xa855f7], [0.0, 0.02, 0xa855f7], [0.09, 0.02, 0xa855f7], [0.01, -0.07, 0xfacc15], [0.0, -0.16, 0x38bdf8]].forEach(([x, y, color]) => {
            const sprite = new THREE.Mesh(new THREE.PlaneGeometry(0.045, 0.035), new THREE.MeshBasicMaterial({ color }));
            sprite.position.set(x, y, 0.017);
            screen.add(sprite);
        });
        g.add(screen);
        box(w - 0.06, 0.17, 0.05, 0, h - 0.095, back + d * 0.56, neon(0x7c3aed), 0.006);
        box(w * 0.55, 0.05, 0.006, 0, h - 0.095, back + d * 0.56 + 0.028, neon(0xfacc15));
        box(w, 0.025, d * 0.66, 0, h - 0.0125, back + d * 0.33, mainMat, 0.006);
    }
});
~~~

### asset/despacho/silla-oficina.js
~~~js
// Silla Oficina Ergonómica
registerAsset({
    type: 'office_chair',
    label: 'Silla Oficina Ergonómica',
    size: [64, 64, 118], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 140,
    upholstered: true,
    tucksUnder: true,
    match: [
        [/silla (de )?(escritorio|oficina|gaming|gamer|ergonomica|despacho|estudio)|silla\b[^.\n]{0,40}(ergonomic|giratoria|con ruedas)/, 130]
    ],
    catalog: [
        { tplId: 'chair_ergo', name: 'Silla Oficina Ergonómica', category: 'Despacho', order: 60, size: [64, 64, 112], color: '#334155', price: 199 }
    ],
    build({ w, d, h, mainMat, accentMat, chromeMat, box, cyl }) {
        const seatY = 0.48;
        const dark = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55, metalness: 0.25 });
        const radius = Math.min(w, d) * 0.46;

        // Estrella de 5 radios con ruedas dobles
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const spoke = box(0.05, 0.028, radius, Math.sin(ang) * radius / 2, 0.085, Math.cos(ang) * radius / 2, chromeMat, 0.01);
            spoke.rotation.y = ang;
            [-0.018, 0.018].forEach((off) => {
                const wheel = cyl(0.033, 0.033, 0.022,
                    Math.sin(ang) * radius + Math.cos(ang) * off, 0.033,
                    Math.cos(ang) * radius - Math.sin(ang) * off, dark);
                wheel.rotation.set(0, ang, Math.PI / 2);
            });
        }
        cyl(0.045, 0.055, 0.06, 0, 0.11, 0, dark);
        cyl(0.026, 0.026, seatY - 0.14, 0, 0.11 + (seatY - 0.14) / 2, 0, chromeMat);
        box(0.20, 0.05, 0.22, 0, seatY - 0.06, 0, dark, 0.012);

        // Asiento acolchado
        box(w * 0.78, 0.08, d * 0.76, 0, seatY, 0.02, mainMat, 0.032);

        // Respaldo de malla con marco, apoyo lumbar y reposacabezas
        const backBottom = seatY + 0.10;
        const backH = Math.max(0.30, h - backBottom - 0.16);
        box(0.06, backH * 0.75, 0.04, 0, seatY + backH * 0.34, -d * 0.37, dark, 0.012);
        const back = box(w * 0.66, backH, 0.05, 0, backBottom + backH / 2, -d * 0.34, mainMat, 0.024);
        back.rotation.x = -0.09;
        box(w * 0.46, 0.08, 0.035, 0, backBottom + backH * 0.28, -d * 0.29, accentMat, 0.016);
        box(0.035, 0.12, 0.03, 0, backBottom + backH + 0.02, -d * 0.40, dark);
        box(w * 0.38, 0.11, 0.07, 0, h - 0.06, -d * 0.39, mainMat, 0.03);

        // Reposabrazos
        [-1, 1].forEach((s) => {
            box(0.035, 0.20, 0.04, s * w * 0.42, seatY + 0.08, -0.02, dark, 0.01);
            box(0.075, 0.035, d * 0.42, s * w * 0.42, seatY + 0.195, 0.01, dark, 0.016);
        });
    }
});
~~~

### asset/dormitorio/armario-ropero.js
~~~js
// Armario Ropero
registerAsset({
    type: 'wardrobe',
    label: 'Armario Ropero',
    size: [150, 55, 200], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 100,
    canHaveMirror: true,
    tall: true,
    match: [
        [/armario|ropero/, 110]
    ],
    catalog: [
        { tplId: 'wardrobe3', name: 'Armario 3 Puertas 150', category: 'Dormitorio', order: 270, color: '#f5f5f2', price: 249 }
    ],
    build: (ctx) => {
        const { w, d, h, features, box, mainMat } = ctx;
        const doors = features.doors || Math.max(2, Math.round(w / 0.5));
        box(w, h, d, 0, h / 2, 0, mainMat, 0.006);
        if (features.drawers) {
            addFronts(ctx, 0.07, 0.45, features.drawers, 0);
            addFronts(ctx, 0.46, h - 0.03, 0, doors);
        } else {
            addFronts(ctx, 0.07, h - 0.03, 0, doors);
        }
    }
});
~~~

### asset/dormitorio/baul-pie-cama.js
~~~js
// Baúl / Arcón Pie de Cama
registerAsset({
    type: 'storage_trunk',
    label: 'Baúl / Arcón Pie de Cama',
    size: [120, 42, 45], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1530,
    match: [
        [/\bbaul\b|arcon (pie de cama|interior)|pie de cama/, 5]
    ],
    catalog: [
        { tplId: 'storage_trunk_1', name: 'Baúl / Arcón Pie de Cama', category: 'Dormitorio', order: 1530, color: '#c4bbad', price: 89 }
    ],
    build({ w, d, h, box, addLegs, mainMat, accentMat, chromeMat }) {
        addLegs(0.06, 0.04, 0.022);
        box(w, h - 0.14, d, 0, 0.06 + (h - 0.14) / 2, 0, mainMat, 0.02);
        box(w, 0.08, d, 0, h - 0.04, 0, accentMat, 0.035);
        box(0.09, 0.012, 0.018, 0, h - 0.11, d / 2 + 0.008, chromeMat);
    }
});
~~~

### asset/dormitorio/burro-ropa.js
~~~js
// Burro / Perchero de Ropa
registerAsset({
    type: 'clothes_rail',
    label: 'Burro / Perchero de Ropa',
    size: [100, 45, 160], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1520,
    match: [
        [/burro (de )?ropa|perchero (de )?ropa|colgador de ropa con ruedas/, 5]
    ],
    catalog: [
        { tplId: 'clothes_rail_1', name: 'Burro / Perchero de Ropa', category: 'Dormitorio', order: 1520, color: '#1f2329', price: 29 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat }) {
        [-1, 1].forEach((s) => {
            box(0.028, h, 0.028, s * (w / 2 - 0.014), h / 2, 0, mainMat);
            box(0.028, 0.028, d, s * (w / 2 - 0.014), 0.045, 0, mainMat);
        });
        cyl(0.014, 0.014, w, 0, h - 0.02, 0, chromeMat).rotation.z = Math.PI / 2;
        box(w - 0.04, 0.022, d * 0.7, 0, 0.16, 0, mainMat);
        ['#3f6488', '#f3f3ef', '#bd6f50', '#5f8a6a', '#41454d', '#d8cab3'].forEach((tone, i) => box(0.05, 0.75 - (i % 2) * 0.12, d * 0.85, -w * 0.36 + i * w * 0.14, h - 0.45 + (i % 2) * 0.06, 0, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.95 }), 0.02));
    }
});
~~~

### asset/dormitorio/cama-nido-abierta.js
~~~js
// Cama Nido (abierta): 220,7 × 110,5 cm cerrada; al abrir crece 94 cm
registerAsset({
    type: 'trundle_bed_open',
    label: 'Cama Nido (abierta)',
    size: [220.7, 204.5, 86], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 79.5,
    upholstered: true,
    pinBackOnFlip: true,
    flipActionLabel: '↕ Abrir / cerrar cama nido',
    hidden: true,
    foldsOnLoad: true,
    tucksUnder: true,
    flipTo: 'trundle_bed',
    sideLabel: 'Abierta (204,5 cm)',
    flipToast: '🛋️ Cama nido recogida: la silla vuelve a su sitio',
    // Huella: el diván completo y, delante, la cama de abajo (200 cm, centrada)
    footprint: ({ w, d }) => [[0, -d / 2 + 0.5525, w, 1.105], [0, d / 2 - 0.47, 2.0, 0.94]],
    // Dónde se aparta la silla: [a lo largo desde el centro, distancia desde el respaldo] en metros
    chairSpot: [-1.374, 1.475],
    build(ctx) {
        buildTrundleBed({ ...ctx, d: 1.105, offsetZ: -(ctx.d - 1.105) / 2 });
        const { d, box, accentMat, whiteMat, legMat } = ctx;
        const z = d / 2 - 0.47;
        box(2.0, 0.08, 0.93, 0, 0.14, z, legMat, 0.01);
        box(1.96, 0.16, 0.9, 0, 0.26, z, whiteMat, 0.05);
        box(1.3, 0.03, 0.92, 0.32, 0.35, z, accentMat, 0.012);
        [-0.95, 0.95].forEach((x) => box(0.04, 0.1, 0.04, x, 0.05, d / 2 - 0.05, legMat));
    }
});
~~~

### asset/dormitorio/cama-nido.js
~~~js
// Cama Nido (diván): 220,7 × 110,5 cm cerrada; al abrir crece 94 cm
registerAsset({
    type: 'trundle_bed',
    label: 'Cama Nido (diván)',
    size: [220.7, 110.5, 86], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 79,
    upholstered: true,
    pinBackOnFlip: true,
    flipActionLabel: '↕ Abrir / cerrar cama nido',
    flipTo: 'trundle_bed_open',
    sideLabel: 'Cerrada (110,5 cm)',
    flipToast: '🛏️ Cama nido abierta: la silla se aparta junto al armario',
    returnsChairs: true,
    keywords: ['cama nido', 'divan nido', 'divan cama'],
    catalog: [
        { tplId: 'trundle_bed_1', name: 'Cama Nido (diván)', category: 'Dormitorio', order: 87, color: '#f5f5f2', price: 299 }
    ],
    build: buildTrundleBed
});
~~~

### asset/dormitorio/cama.js
~~~js
// Cama Individual / Doble
registerAsset({
    type: 'bed',
    label: 'Cama Individual / Doble',
    size: [156, 198, 100], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 70,
    upholstered: true,
    lengthIsDepth: true,
    match: [
        [/\bcama\b|\bcanape\b|\blitera\b/, 80]
    ],
    catalog: [
        { tplId: 'bed_150', name: 'Cama de Matrimonio 150×190', category: 'Dormitorio', order: 3020, color: '#738290', price: 299 }
    ],
    // "Cama de 135" -> ancho 135 + estructura
    adjustSize(size, dims, all) {
        const match = /cama[^.;\n\d]{0,30}\b(80|90|105|120|135|140|150|160|180|200)\b(?!\s*(?:€|eur))/.exec(all);
        if (!dims.w && match) size.w = Number(match[1]) + 6;
    },
    build: ({ w, d, h, features, box, mainMat, accentMat, whiteMat }) => {
        const baseH = features.storage ? 0.36 : 0.28;
        const mattH = 0.22;
        box(w, h, 0.09, 0, h / 2, -d / 2 + 0.045, mainMat, 0.035);
        box(w, baseH, d - 0.09, 0, baseH / 2, 0.045, features.storage ? mainMat : MATS.oakWood, 0.015);
        box(w - 0.04, mattH, d - 0.13, 0, baseH + mattH / 2, 0.045, whiteMat, 0.06);
        const coverD = (d - 0.14) * 0.62;
        box(w - 0.025, 0.05, coverD, 0, baseH + mattH + 0.005, d / 2 - coverD / 2 - 0.03, accentMat, 0.02);
        const pillows = w >= 1.3 ? 2 : 1;
        for (let i = 0; i < pillows; i++) {
            const pw = (w - 0.12) / pillows;
            box(pw - 0.08, 0.12, 0.36, -(w - 0.12) / 2 + pw * i + pw / 2, baseH + mattH + 0.04, -d / 2 + 0.32, whiteMat, 0.055);
        }
    }
});
~~~

### asset/dormitorio/camas-juntas.js
~~~js
// 2 Camas de 90 Juntas (180)
registerAsset({
    type: 'twin_beds_joined',
    label: '2 Camas de 90 Juntas (180)',
    size: [180, 198, 98], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 60,
    upholstered: true,
    lengthIsDepth: true,
    match: [
        [/(dos|2) camas/, 70]
    ],
    catalog: [
        { tplId: 'twin_180', name: '2 Camas de 90 Juntas (180 cm)', category: 'Dormitorio', order: 80, color: '#738290', price: 890 }
    ],
    build({ g, w, d, h, mainMat, whiteMat }) {
        const halfW = w / 2;
        const baseH = 0.28;
        const mattH = 0.22;
        // Cabecero corrido tapizado
        const headboard = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.09), mainMat);
        headboard.position.set(0, h / 2, -d / 2 + 0.045);
        headboard.castShadow = true;
        g.add(headboard);

        // Dos bases gemelas de 90 cm y dos colchones individuales visibles unidos
        [-1, 1].forEach((s) => {
            const cx = s * (halfW / 2);
            const base = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.012, baseH, d - 0.09), MATS.oakWood);
            base.position.set(cx, baseH / 2, 0.045);
            base.castShadow = true;

            const matt = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.025, mattH, d - 0.13), whiteMat);
            matt.position.set(cx, baseH + mattH / 2, 0.045);
            matt.castShadow = true;
            matt.receiveShadow = true;

            const plaid = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.018, mattH + 0.018, (d - 0.14) * 0.48), mainMat);
            plaid.position.set(cx, baseH + mattH / 2 + 0.005, d / 2 - ((d - 0.14) * 0.48) / 2 - 0.015);

            const pil = new THREE.Mesh(new THREE.BoxGeometry(halfW - 0.14, 0.11, 0.34), whiteMat);
            pil.position.set(cx, baseH + mattH + 0.045, -d / 2 + 0.28);
            pil.rotation.x = 0.14;
            g.add(base, matt, plaid, pil);
        });
    }
});
~~~

### asset/dormitorio/comoda.js
~~~js
// Cómoda / Cajonera
registerAsset({
    type: 'drawer_chest',
    label: 'Cómoda / Cajonera',
    size: [80, 45, 95], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 90,
    tall: true,
    match: [
        [/comoda|cajonera|sinfonier|chifonier/, 100]
    ],
    catalog: [
        { tplId: 'chest', name: 'Cómoda 4 Cajones', category: 'Dormitorio', order: 260, color: '#f5f5f2', price: 119 }
    ],
    build: cabinetBuilder(4, 0, 0.07)
});
~~~

### asset/dormitorio/espejo.js
~~~js
// Espejo
registerAsset({
    type: 'mirror',
    label: 'Espejo',
    size: [60, 4, 160], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 320,
    tall: true,
    match: [
        [/espejo/, 300]
    ],
    catalog: [
        { tplId: 'mirror_1', name: 'Espejo de Cuerpo Entero', category: 'Dormitorio', order: 3030, color: '#b98d5c', price: 49 }
    ],
    build: ({ w, d, h, box, mainMat }) => {
        box(w, h, Math.max(0.025, d), 0, h / 2, 0, mainMat, 0.01);
        box(w - 0.07, h - 0.07, 0.008, 0, h / 2, Math.max(0.025, d) / 2 + 0.003, MATS.mirror);
    }
});
~~~

### asset/dormitorio/galan-noche.js
~~~js
// Galán de Noche
registerAsset({
    type: 'valet_stand',
    label: 'Galán de Noche',
    size: [45, 35, 110], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1510,
    match: [
        [/galan (de noche)?/, 5]
    ],
    catalog: [
        { tplId: 'valet_stand_1', name: 'Galán de Noche', category: 'Dormitorio', order: 1510, color: '#6b4a32', price: 45 }
    ],
    build({ w, d, h, box, mainMat, accentMat }) {
        [-1, 1].forEach((s) => {
            box(0.028, h - 0.06, 0.028, s * w * 0.32, (h - 0.06) / 2, 0, mainMat, 0.006);
            box(0.035, 0.03, d, s * w * 0.32, 0.015, 0, mainMat, 0.006);
        });
        box(w, 0.07, 0.07, 0, h - 0.035, 0, mainMat, 0.03);
        box(w * 0.7, 0.025, 0.04, 0, h * 0.7, 0.02, mainMat);
        box(w * 0.7, 0.022, d * 0.5, 0, h * 0.45, 0.02, accentMat, 0.006);
    }
});
~~~

### asset/dormitorio/lampara-mesa.js
~~~js
// Lámpara de Mesa
registerAsset({
    type: 'table_lamp',
    label: 'Lámpara de Mesa',
    size: [28, 28, 45], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 75,
    order: 310,
    match: [
        [/lampara (de )?(mesa|sobremesa|mesilla)|flexo/, 280]
    ],
    catalog: [
        { tplId: 'lamp_table', name: 'Lámpara de Mesilla', category: 'Dormitorio', order: 3040, color: '#f1e9d8', price: 25 }
    ],
    build: lampBuilder
});
~~~

### asset/dormitorio/litera.js
~~~js
// Litera 90×190
registerAsset({
    type: 'bunk_bed',
    label: 'Litera 90×190',
    size: [198, 100, 160], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 1540,
    match: [
        [/\blitera\b|cama (alta|nido doble)/, 5]
    ],
    catalog: [
        { tplId: 'bunk_bed_1', name: 'Litera 90×190', category: 'Dormitorio', order: 1540, color: '#f5f5f2', price: 299 }
    ],
    build({ w, d, h, box, mainMat, accentMat, whiteMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.055, h, 0.055, sx * (w / 2 - 0.0275), h / 2, sz * (d / 2 - 0.0275), mainMat, 0.008)));
        [0.22, 0.98].forEach((y) => {
            box(w - 0.05, 0.12, d - 0.04, 0, y, 0, mainMat, 0.008);
            box(w - 0.11, 0.14, d - 0.1, 0, y + 0.12, 0, whiteMat, 0.05);
            box(w * 0.55, 0.025, d - 0.08, w * 0.19, y + 0.2, 0, accentMat, 0.01);
            box(0.34, 0.1, d - 0.28, -w * 0.34, y + 0.23, 0, whiteMat, 0.045);
        });
        box(w * 0.62, 0.05, 0.028, -w * 0.18, h - 0.16, d / 2 - 0.014, mainMat);
        [0.28, 0.42].forEach((x) => box(0.035, h - 0.1, 0.028, w * x, (h - 0.1) / 2, d / 2 + 0.004, mainMat));
        for (let i = 1; i <= 4; i++) box(w * 0.14, 0.03, 0.035, w * 0.35, i * 0.24, d / 2 + 0.006, mainMat);
    }
});
~~~

### asset/dormitorio/mesita-noche-basica.js
~~~js
// Mesita de Noche (básica)
registerAsset({
    type: 'cabinet',
    label: 'Mesita de Noche (básica)',
    size: [40, 35, 50], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 430,
    hidden: true,
    catalog: [
        { tplId: 'nightstand', name: 'Mesita de Noche 40 cm', category: 'Dormitorio', order: 100, color: '#caa577', price: 69 }
    ],
    build: plainUnlessDetailed(cabinetBuilder(1, 0, 0.06))
});
~~~

### asset/dormitorio/mesita-noche.js
~~~js
// Mesita de Noche
registerAsset({
    type: 'nightstand',
    label: 'Mesita de Noche',
    size: [45, 38, 52], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 80,
    match: [
        [/mesita (de )?noche|mesa (de )?noche|mesilla/, 90]
    ],
    build: cabinetBuilder(2, 0, 0.12)
});
~~~

### asset/dormitorio/sillon-cama-abierto.js
~~~js
// Sofá Cama 1 Plaza (abierto)
registerAsset({
    type: 'chair_bed_open',
    label: 'Sofá Cama 1 Plaza (abierto)',
    size: [90, 200, 85], // ancho, fondo abierto, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 78,
    hidden: true,
    foldsOnLoad: true,
    upholstered: true,
    flipTo: 'chair_bed',
    sideLabel: 'Cama (200 cm)',
    flipActionLabel: '↕ Convertir en cama / sofá',
    flipToast: '🛋️ Recogido como sofá (90 cm)',
    pinBackOnFlip: true,
    build({ w, d, h, box, mainMat, accentMat, legMat, whiteMat }) {
        const bedD = d - 0.2;
        const bedZ = -d / 2 + 0.2 + bedD / 2;
        box(w, h - 0.29, 0.2, 0, 0.29 + (h - 0.29) / 2, -d / 2 + 0.1, mainMat, 0.07);
        box(w, 0.22, d, 0, 0.18, 0, mainMat, 0.04);
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.04, 0.07, 0.04, sx * (w / 2 - 0.06), 0.035, sz * (d / 2 - 0.06), legMat)));
        box(w - 0.04, 0.14, bedD - 0.02, 0, 0.36, bedZ, accentMat, 0.055);
        box(w * 0.7, 0.1, 0.32, 0, 0.47, -d / 2 + 0.4, whiteMat, 0.045);
        box(w - 0.02, 0.035, bedD * 0.62, 0, 0.445, d / 2 - (bedD * 0.62) / 2 - 0.02, whiteMat, 0.015);
    }
});
~~~

### asset/dormitorio/sillon-cama.js
~~~js
// Sofá Cama 1 Plaza
registerAsset({
    type: 'chair_bed',
    label: 'Sofá Cama 1 Plaza',
    size: [90, 90, 85], // ancho, fondo cerrado, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 77,
    upholstered: true,
    flipTo: 'chair_bed_open',
    sideLabel: 'Sofá (90 cm)',
    flipActionLabel: '↕ Convertir en cama / sofá',
    flipToast: '🛏️ Abierto como cama (200 cm): revisa el paso',
    pinBackOnFlip: true,
    match: [
        [/(sofa|sillon|butaca)[ -]cama[^.\n]{0,20}(1 plaza|una plaza|individual)|(sillon|butaca)[ -]cama/, 5]
    ],
    catalog: [
        { tplId: 'chair_bed_1', name: 'Sofá Cama 1 Plaza', category: 'Dormitorio', order: 86, color: '#8fa394', price: 249 }
    ],
    build({ g, w, d, h, box, mainMat, accentMat, legMat }) {
        const armW = 0.12;
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.04, 0.07, 0.04, sx * (w / 2 - 0.06), 0.035, sz * (d / 2 - 0.06), legMat)));
        box(w, 0.22, d, 0, 0.18, 0, mainMat, 0.04);
        box(w, h - 0.29, 0.2, 0, 0.29 + (h - 0.29) / 2, -d / 2 + 0.1, mainMat, 0.07);
        [-1, 1].forEach((s) => box(armW, 0.3, d - 0.02, s * (w / 2 - armW / 2), 0.4, 0.005, mainMat, 0.05));
        box(w - armW * 2 - 0.01, 0.14, d - 0.22, 0, 0.36, 0.1, accentMat, 0.055);

        // Huella en el suelo de lo que ocupa abierto como cama (200 cm desde el respaldo)
        const z0 = d / 2;
        const z1 = -d / 2 + 2.0;
        const outline = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([[-w / 2, z0], [-w / 2, z1], [w / 2, z1], [w / 2, z0]].map(([x, z]) => new THREE.Vector3(x, 0.009, z))),
            new THREE.LineDashedMaterial({ color: 0x38bdf8, dashSize: 0.07, gapSize: 0.05 })
        );
        outline.computeLineDistances();
        outline.raycast = () => { };
        g.add(outline);
    }
});
~~~

### asset/dormitorio/tocador.js
~~~js
// Tocador Maquillaje + Espejo
registerAsset({
    type: 'vanity_desk',
    label: 'Tocador Maquillaje + Espejo',
    size: [82, 40, 135], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 110,
    isTable: true,
    match: [
        [/tocador|maquilla/, 120]
    ],
    catalog: [
        { tplId: 'vanity_led', name: 'Tocador Maquillaje + Espejo LED', category: 'Dormitorio', order: 90, color: '#f8fafc', price: 179 }
    ],
    build({ g, w, d, h, mainMat, accentMat, addLegs }) {
        const tableH = 0.76;
        addLegs(tableH - 0.14, 0.05, 0.016);
        const drawerBox = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), mainMat);
        drawerBox.position.y = tableH - 0.07;
        drawerBox.castShadow = true;
        g.add(drawerBox);

        // Espejo circular Hollywood / LED iluminado
        const mirR = Math.min(w * 0.34, (h - tableH) * 0.46);
        const ledRing = new THREE.Mesh(
            new THREE.TorusGeometry(mirR, 0.016, 12, 28),
            new THREE.MeshBasicMaterial({ color: 0xfff4d2 })
        );
        ledRing.position.set(0, tableH + mirR + 0.05, -d / 2 + 0.05);
        const mirGlass = new THREE.Mesh(new THREE.CylinderGeometry(mirR - 0.01, mirR - 0.01, 0.02, 26), MATS.mirror);
        mirGlass.rotation.x = Math.PI / 2;
        mirGlass.position.copy(ledRing.position);
        g.add(ledRing, mirGlass);

        // Puf / Taburete aterciopelado semi-guardado debajo
        const pouf = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.44, 20), accentMat);
        pouf.position.set(0, 0.22, d / 2 + 0.12);
        pouf.castShadow = true;
        g.add(pouf);
    }
});
~~~

### asset/entrada/colgador-pared.js
~~~js
// Colgador de Pared
registerAsset({
    type: 'wall_hooks',
    label: 'Colgador de Pared',
    size: [70, 8, 18], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 165,
    order: 1390,
    match: [
        [/colgador|percha de pared/, 5]
    ],
    catalog: [
        { tplId: 'wall_hooks_1', name: 'Colgador de Pared', category: 'Entrada', order: 1390, color: '#b98d5c', price: 22 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat }) {
        box(w, h * 0.45, 0.022, 0, h * 0.7, -d / 2 + 0.011, mainMat, 0.004);
        for (let i = 0; i < 5; i++) {
            const x = -w * 0.4 + (i * w * 0.8) / 4;
            cyl(0.01, 0.01, d - 0.02, x, h * 0.6, 0.008, chromeMat).rotation.x = Math.PI / 2;
            cyl(0.016, 0.016, 0.014, x, h * 0.6, d / 2 - 0.008, chromeMat).rotation.x = Math.PI / 2;
        }
    }
});
~~~

### asset/entrada/espejo-redondo.js
~~~js
// Espejo Redondo de Pared
registerAsset({
    type: 'round_mirror',
    label: 'Espejo Redondo de Pared',
    size: [70, 4, 70], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 125,
    order: 1951,
    keywords: ['espejo redondo', 'espejo circular'],
    catalog: [
        { tplId: 'round_mirror_1', name: 'Espejo Redondo 70 cm', category: 'Decoración', order: 1951, color: '#c2a25a', price: 45 }
    ],
    build({ w, d, h, cyl, mainMat }) {
        const r = Math.min(w, h) / 2;
        cyl(r, r, d, 0, h / 2, 0, mainMat).rotation.x = Math.PI / 2;
        const glass = new THREE.MeshStandardMaterial({ color: 0xcfdde6, roughness: 0.12, metalness: 0.25, emissive: 0x3a4650 });
        cyl(r - 0.022, r - 0.022, 0.004, 0, h / 2, d / 2 + 0.002, glass).rotation.x = Math.PI / 2;
    }
});
~~~

### asset/entrada/fuente-decorativa.js
~~~js
// Fuente de Agua Decorativa (sobremesa)
registerAsset({
    type: 'tabletop_fountain',
    label: 'Fuente de Agua Decorativa',
    size: [30, 20, 34], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 80,
    order: 1950,
    keywords: ['fuente decorativa', 'fuente zen', 'fuente feng shui', 'fuente de sobremesa', 'fuente de interior'],
    catalog: [
        { tplId: 'fountain_1', name: 'Fuente de Agua Decorativa', category: 'Decoración', order: 1950, color: '#8a8580', price: 39 }
    ],
    build({ g, w, d, h, box, cyl, mainMat }) {
        const water = new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.7, roughness: 0.05 });
        box(w, h * 0.18, d, 0, h * 0.09, 0, mainMat, 0.018);
        box(w - 0.035, 0.006, d - 0.035, 0, h * 0.18, 0, water);
        box(w * 0.62, h * 0.82, 0.03, 0, h * 0.59, -d / 2 + 0.025, mainMat, 0.012);
        // Lámina de agua, tres cuencos en cascada y piedras
        box(w * 0.4, h * 0.6, 0.004, 0, h * 0.5, -d / 2 + 0.043, water);
        [[-0.05, 0.72], [0.045, 0.52], [-0.02, 0.33]].forEach(([x, k]) => {
            cyl(w * 0.14, w * 0.08, h * 0.07, x, h * k, 0, mainMat);
            cyl(w * 0.12, w * 0.12, 0.004, x, h * k + h * 0.036, 0, water);
        });
        [-0.09, -0.04, 0.07, 0.1].forEach((x, i) => {
            const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.014 + (i % 2) * 0.006), mainMat);
            stone.position.set(x * w / 0.3, h * 0.19, d * 0.25);
            g.add(stone);
        });
    }
});
~~~

### asset/entrada/mueble-recibidor.js
~~~js
// Consola de Recibidor
registerAsset({
    type: 'console_table',
    label: 'Consola de Recibidor',
    size: [90, 30, 80], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1400,
    match: [
        [/(consola|mueble) (de |para )?(el )?(recibidor|entrada)|\brecibidor\b/, 5]
    ],
    catalog: [
        { tplId: 'console_table_1', name: 'Consola de Recibidor', category: 'Entrada', order: 1400, color: '#b98d5c', price: 89 }
    ],
    build({ w, d, h, box, addLegs, mainMat, chromeMat }) {
        addLegs(h - 0.14, 0.04, 0.018);
        box(w, 0.12, d, 0, h - 0.08, 0, mainMat, 0.006);
        box(w + 0.02, 0.022, d + 0.01, 0, h - 0.011, 0, MATS.oakWood, 0.004);
        [-1, 1].forEach((s) => box(0.1, 0.012, 0.018, s * w * 0.24, h - 0.08, d / 2 + 0.01, chromeMat));
    }
});
~~~

### asset/entrada/paraguero.js
~~~js
// Paragüero
registerAsset({
    type: 'umbrella_stand',
    label: 'Paragüero',
    size: [24, 24, 75], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1410,
    match: [
        [/paraguero/, 5]
    ],
    catalog: [
        { tplId: 'umbrella_stand_1', name: 'Paragüero', category: 'Entrada', order: 1410, color: '#1f2329', price: 19 }
    ],
    build({ w, h, box, cyl, mainMat, legMat }) {
        cyl(w / 2, w / 2, h * 0.65, 0, h * 0.325, 0, mainMat);
        ['#a93a36', '#3f6488'].forEach((tone, i) => {
            const x = (i ? 1 : -1) * 0.04;
            cyl(0.028, 0.008, h * 0.3, x, h * 0.78, 0, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.7 }));
            cyl(0.008, 0.008, h * 0.07, x, h * 0.965, 0, legMat);
        });
    }
});
~~~

### asset/entrada/perchero.js
~~~js
// Perchero de Pie
registerAsset({
    type: 'coat_rack',
    label: 'Perchero de Pie',
    size: [45, 45, 175], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1380,
    match: [
        [/perchero/, 5]
    ],
    catalog: [
        { tplId: 'coat_rack_1', name: 'Perchero de Pie', category: 'Entrada', order: 1380, color: '#b98d5c', price: 35 }
    ],
    build({ w, h, box, cyl, mainMat, accentMat }) {
        cyl(w * 0.4, w * 0.44, 0.03, 0, 0.015, 0, mainMat);
        cyl(0.022, 0.022, h - 0.03, 0, h / 2, 0, mainMat);
        for (let i = 0; i < 4; i++) {
            const peg = box(0.16, 0.022, 0.022, 0, h - 0.1 - (i % 2) * 0.14, 0, mainMat, 0.008);
            peg.geometry.translate(0.08, 0, 0);
            peg.rotation.set(0, (i * Math.PI) / 2, 0.45);
        }
        box(0.22, 0.6, 0.08, 0.11, h - 0.52, 0.02, accentMat, 0.04);
    }
});
~~~

### asset/entrada/zapatero-banco.js
~~~js
// Zapatero Banco con Asiento
registerAsset({
    type: 'shoe_bench',
    label: 'Zapatero Banco con Asiento',
    size: [60, 30, 48], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1900,
    keywords: ['zapatero banco', 'banco zapatero', 'zapatero con asiento'],
    catalog: [
        { tplId: 'shoe_bench_1', name: 'Zapatero Banco con Asiento', category: 'Entrada', order: 1900, color: '#f5f5f2', price: 59 }
    ],
    build({ w, d, h, box, mainMat, accentMat, legMat, chromeMat }) {
        const cushion = 0.06;
        box(w - 0.04, 0.04, d - 0.04, 0, 0.02, 0, legMat);
        box(w, h - cushion - 0.04, d, 0, 0.04 + (h - cushion - 0.04) / 2, 0, mainMat, 0.006);
        box(w - 0.01, cushion, d - 0.01, 0, h - cushion / 2, 0, new THREE.MeshStandardMaterial({ color: 0x8b7d72, roughness: 0.95 }), 0.025);
        [-1, 1].forEach((s) => {
            box(w / 2 - 0.015, h - cushion - 0.07, 0.012, s * w / 4, 0.04 + (h - cushion - 0.04) / 2, d / 2 + 0.004, accentMat, 0.003);
            box(0.012, 0.09, 0.016, s * 0.035, 0.04 + (h - cushion - 0.04) / 2, d / 2 + 0.016, chromeMat);
        });
    }
});
~~~

### asset/infantil/baul-juguetes.js
~~~js
// Baúl de Juguetes
registerAsset({
    type: 'toy_box',
    label: 'Baúl de Juguetes',
    size: [70, 40, 45], // ancho, fondo, alto en cm
    room: 'dorm2',
    baseY: 0,
    order: 1610,
    match: [
        [/(baul|caja|arcon|cesto) (de |para )?(los )?juguetes|juguetero/, 5]
    ],
    catalog: [
        { tplId: 'toy_box_1', name: 'Baúl de Juguetes', category: 'Infantil', order: 1610, color: '#a9c6dd', price: 39 }
    ],
    build({ g, w, d, h, box, mainMat, accentMat }) {
        box(w, h * 0.78, d, 0, h * 0.39, 0, mainMat, 0.04);
        ['#a93a36', '#e5c04a', '#5f8a6a'].forEach((tone, i) => {
            const toy = new THREE.Mesh(new THREE.SphereGeometry(h * 0.16, 14, 10), new THREE.MeshStandardMaterial({ color: tone, roughness: 0.5 }));
            toy.position.set(-w * 0.25 + i * w * 0.25, h * 0.84, 0);
            g.add(toy);
        });
        box(w * 0.3, 0.04, 0.012, 0, h * 0.6, d / 2, accentMat);
    }
});
~~~

### asset/infantil/cuna.js
~~~js
// Cuna de Bebé
registerAsset({
    type: 'crib',
    label: 'Cuna de Bebé',
    size: [124, 66, 92], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1590,
    match: [
        [/\bcuna\b|minicuna/, 5]
    ],
    catalog: [
        { tplId: 'crib_1', name: 'Cuna de Bebé', category: 'Infantil', order: 1590, color: '#f5f5f2', price: 149 }
    ],
    build({ w, d, h, box, mainMat, whiteMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.04, h, 0.04, sx * (w / 2 - 0.02), h / 2, sz * (d / 2 - 0.02), mainMat, 0.012)));
        box(w - 0.06, 0.06, d - 0.06, 0, 0.3, 0, mainMat);
        box(w - 0.1, 0.1, d - 0.1, 0, 0.38, 0, whiteMat, 0.035);
        [-1, 1].forEach((s) => {
            box(w - 0.04, 0.045, 0.028, 0, h - 0.03, s * (d / 2 - 0.02), mainMat, 0.01);
            for (let i = 1; i < 12; i++) box(0.018, h - 0.34, 0.018, -w / 2 + (i * w) / 12, 0.3 + (h - 0.34) / 2, s * (d / 2 - 0.02), mainMat);
            box(0.022, h - 0.34, d - 0.06, s * (w / 2 - 0.02), 0.3 + (h - 0.34) / 2, 0, mainMat, 0.006);
        });
    }
});
~~~

### asset/infantil/trona.js
~~~js
// Trona
registerAsset({
    type: 'high_chair',
    label: 'Trona',
    size: [55, 70, 95], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1600,
    tucksUnder: true,
    match: [
        [/\btrona\b/, 5]
    ],
    catalog: [
        { tplId: 'high_chair_1', name: 'Trona', category: 'Infantil', order: 1600, color: '#d2b48c', price: 59 }
    ],
    build({ w, d, h, box, mainMat, accentMat, legMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => {
            const leg = box(0.035, h * 0.6, 0.035, sx * w * 0.34, h * 0.29, sz * d * 0.33, legMat);
            leg.rotation.set(-sz * 0.14, 0, sx * 0.14);
        }));
        box(w * 0.62, 0.06, d * 0.45, 0, h * 0.58, 0, mainMat, 0.025);
        box(w * 0.6, h * 0.36, 0.06, 0, h * 0.8, -d * 0.2, mainMat, 0.04);
        box(w * 0.78, 0.03, d * 0.28, 0, h * 0.72, d * 0.24, accentMat, 0.012);
    }
});
~~~

### asset/limpieza/aspiradora-escoba.js
~~~js
// Aspiradora Escoba
registerAsset({
    type: 'stick_vacuum',
    label: 'Aspiradora Escoba',
    size: [26, 24, 115], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1110,
    match: [
        [/aspirador(a)? (escoba|vertical|sin cable)|\bdyson\b/, 5]
    ],
    catalog: [
        { tplId: 'stick_vacuum_1', name: 'Aspiradora Escoba', category: 'Limpieza', order: 1110, color: '#3f6488', price: 179 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, screenMat }) {
        box(w, 0.06, d, 0, 0.03, 0, screenMat, 0.02);
        cyl(0.018, 0.018, h * 0.68, 0, 0.06 + h * 0.34, -d * 0.15, chromeMat);
        cyl(0.055, 0.055, 0.24, 0, h * 0.82, -d * 0.1, mainMat);
        box(0.05, 0.2, 0.09, 0, h - 0.1, -d * 0.02, screenMat, 0.02);
    }
});
~~~

### asset/limpieza/cubo-fregona.js
~~~js
// Cubo y Fregona
registerAsset({
    type: 'mop_bucket',
    label: 'Cubo y Fregona',
    size: [40, 32, 130], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1140,
    match: [
        [/fregona|mocho/, 5]
    ],
    catalog: [
        { tplId: 'mop_bucket_1', name: 'Cubo y Fregona', category: 'Limpieza', order: 1140, color: '#3f6488', price: 18 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, accentMat }) {
        box(w, 0.28, d, 0, 0.14, 0, mainMat, 0.06);
        cyl(0.09, 0.07, 0.07, w * 0.22, 0.31, 0, accentMat);
        cyl(0.011, 0.011, h - 0.2, -w * 0.18, 0.2 + (h - 0.2) / 2, 0, chromeMat);
    }
});
~~~

### asset/limpieza/cubo-reciclaje.js
~~~js
// Cubo de Reciclaje (3 compartimentos)
registerAsset({
    type: 'recycling_bin',
    label: 'Cubo de Reciclaje (3 compartimentos)',
    size: [70, 35, 60], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1130,
    match: [
        [/(cubo|contenedor) (de )?(basura|reciclaje)|cubo de reciclar/, 5]
    ],
    catalog: [
        { tplId: 'recycling_bin_1', name: 'Cubo de Reciclaje (3 compartimentos)', category: 'Limpieza', order: 1130, color: '#c4cad0', price: 59 }
    ],
    build({ w, d, h, box, mainMat, chromeMat }) {
        ['#e5c04a', '#3f6488', '#6b4a32'].forEach((tone, i) => {
            const x = -w / 3 + (i * w) / 3;
            box(w / 3 - 0.012, h - 0.05, d, x, (h - 0.05) / 2, 0, mainMat, 0.02);
            box(w / 3 - 0.012, 0.045, d, x, h - 0.022, 0, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.5 }), 0.012);
            box(0.09, 0.02, 0.05, x, 0.03, d / 2 + 0.01, chromeMat);
        });
    }
});
~~~

### asset/limpieza/escalera-plegable.js
~~~js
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
~~~

### asset/limpieza/robot-aspirador.js
~~~js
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
~~~

### asset/limpieza/secadora.js
~~~js
// Secadora
registerAsset({
    type: 'dryer',
    label: 'Secadora',
    size: [60, 60, 85], // ancho, fondo, alto en cm
    room: 'cocina',
    baseY: 0,
    order: 1160,
    match: [
        [/secadora/, 5]
    ],
    catalog: [
        { tplId: 'dryer_1', name: 'Secadora', category: 'Limpieza', order: 1160, color: '#f5f5f2', price: 399 }
    ],
    build({ g, w, d, h, box, whiteMat, chromeMat, screenMat, mainMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.015);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(w * 0.28, 0.035, 12, 36), whiteMat);
        ring.position.set(0, h * 0.44, d / 2 + 0.012);
        const door = new THREE.Mesh(new THREE.CircleGeometry(w * 0.26, 36), screenMat);
        door.position.set(0, h * 0.44, d / 2 + 0.01);
        g.add(ring, door);
        box(w * 0.3, 0.06, 0.012, w * 0.2, h * 0.88, d / 2 + 0.005, screenMat);
        for (let i = 0; i < 5; i++) box(w * 0.5, 0.006, 0.006, 0, 0.04 + i * 0.016, d / 2 + 0.003, chromeMat);
    }
});
~~~

### asset/limpieza/tabla-planchar.js
~~~js
// Tabla de Planchar
registerAsset({
    type: 'ironing_board',
    label: 'Tabla de Planchar',
    size: [125, 38, 92], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1100,
    match: [
        [/(tabla|mesa) (de )?planchar/, 5]
    ],
    catalog: [
        { tplId: 'ironing_board_1', name: 'Tabla de Planchar', category: 'Limpieza', order: 1100, color: '#9caf94', price: 35 }
    ],
    build({ w, d, h, box, mainMat, chromeMat, screenMat }) {
        [-1, 1].forEach((s) => {
            const leg = box(0.03, h * 1.2, 0.03, 0, h / 2 - 0.02, 0, chromeMat);
            leg.rotation.z = s * Math.atan2(w * 0.5, h);
        });
        box(w * 0.86, 0.035, d, -w * 0.07, h - 0.02, 0, mainMat, 0.015);
        box(w * 0.14, 0.035, d * 0.6, w * 0.43, h - 0.02, 0, mainMat, 0.015);
        box(0.2, 0.08, 0.11, -w * 0.3, h + 0.04, 0, screenMat, 0.03);
    }
});
~~~

### asset/limpieza/tendedero.js
~~~js
// Tendedero Plegable
registerAsset({
    type: 'drying_rack',
    label: 'Tendedero Plegable',
    size: [170, 55, 100], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1090,
    match: [
        [/tendedero/, 5]
    ],
    catalog: [
        { tplId: 'drying_rack_1', name: 'Tendedero Plegable', category: 'Limpieza', order: 1090, color: '#c4cad0', price: 29 }
    ],
    build({ w, d, h, box, mainMat, chromeMat, accentMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => {
            const leg = box(0.02, h * 1.08, 0.02, sx * w * 0.3, h / 2, 0, chromeMat);
            leg.rotation.x = sz * Math.atan2(d * 0.8, h);
        }));
        for (let i = 0; i < 7; i++) box(w, 0.012, 0.012, 0, h - 0.006, -d / 2 + 0.006 + (i * (d - 0.012)) / 6, mainMat);
        [-1, 1].forEach((s) => box(0.016, 0.016, d, s * (w / 2 - 0.008), h - 0.008, 0, chromeMat));
        box(w * 0.3, 0.3, 0.015, -w * 0.18, h - 0.16, 0.02, accentMat);
    }
});
~~~

### asset/mascotas/cama-mascota.js
~~~js
// Cama para Mascota
registerAsset({
    type: 'pet_bed',
    label: 'Cama para Mascota',
    size: [60, 50, 18], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1620,
    match: [
        [/cama (de |para )?(el )?(perro|gato|mascota)/, 5]
    ],
    catalog: [
        { tplId: 'pet_bed_1', name: 'Cama para Mascota', category: 'Mascotas', order: 1620, color: '#8b7d72', price: 29 }
    ],
    build({ w, d, h, box, mainMat, accentMat }) {
        box(w, h * 0.45, d, 0, h * 0.225, 0, mainMat, 0.04);
        box(w, h * 0.7, 0.1, 0, h * 0.65, -d / 2 + 0.05, mainMat, 0.048);
        [-1, 1].forEach((s) => box(0.1, h * 0.6, d - 0.08, s * (w / 2 - 0.05), h * 0.6, 0.02, mainMat, 0.048));
        box(w - 0.2, h * 0.2, d - 0.18, 0, h * 0.52, 0.03, accentMat, 0.02);
    }
});
~~~

### asset/mascotas/rascador.js
~~~js
// Rascador para Gato
registerAsset({
    type: 'cat_tree',
    label: 'Rascador para Gato',
    size: [50, 50, 120], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1630,
    match: [
        [/rascador/, 5]
    ],
    catalog: [
        { tplId: 'cat_tree_1', name: 'Rascador para Gato', category: 'Mascotas', order: 1630, color: '#d8cab3', price: 49 }
    ],
    build({ w, d, h, box, cyl, mainMat, accentMat }) {
        const rope = new THREE.MeshStandardMaterial({ color: 0xc9a06c, roughness: 1 });
        box(w, 0.05, d, 0, 0.025, 0, mainMat, 0.015);
        cyl(0.05, 0.05, h - 0.05, -w * 0.2, h / 2, -d * 0.2, rope);
        cyl(0.05, 0.05, h * 0.5, w * 0.22, h * 0.27, d * 0.2, rope);
        box(w * 0.55, 0.04, d * 0.55, w * 0.18, h * 0.54, d * 0.16, accentMat, 0.015);
        box(w * 0.6, 0.08, d * 0.6, -w * 0.18, h - 0.04, -d * 0.18, mainMat, 0.035);
    }
});
~~~

### asset/obra/armario-empotrado.js
~~~js

function buildBuiltInWardrobe(x1, z1, x2, z2, frontDir) {
    const w = x2 - x1;
    const d = z2 - z1;
    const h = 2.38;
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    wallBoxes2D.push({ minX: x1, maxX: x2, minZ: z1, maxZ: z2, isWall: true });
    const reach = 0.45;
    openingZones.push({
        label: 'un armario',
        minX: frontDir === 'west' ? x1 - reach : frontDir === 'east' ? x2 : x1,
        maxX: frontDir === 'west' ? x1 : frontDir === 'east' ? x2 + reach : x2,
        minZ: frontDir === 'north' ? z1 - reach : frontDir === 'south' ? z2 : z1,
        maxZ: frontDir === 'north' ? z1 : frontDir === 'south' ? z2 + reach : z2
    });

    const g = new THREE.Group();
    const carcass = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MATS.carpentryInt);
    carcass.position.set(cx, h / 2, cz);
    carcass.castShadow = true;
    carcass.receiveShadow = true;
    g.add(carcass);

    const doorsCount = Math.max(2, Math.round((frontDir === 'north' || frontDir === 'south' ? w : d) / 0.52));
    for (let i = 1; i < doorsCount; i++) {
        const ratio = i / doorsCount;
        const seam = new THREE.Mesh(new THREE.BoxGeometry(0.008, h - 0.06, 0.012), MATS.wallCap);
        if (frontDir === 'north' || frontDir === 'south') {
            const sx = x1 + w * ratio;
            const sz = frontDir === 'north' ? z1 - 0.003 : z2 + 0.003;
            seam.position.set(sx, h / 2, sz);
            g.add(seam);
        } else {
            const sz = z1 + d * ratio;
            const sx = frontDir === 'west' ? x1 - 0.003 : x2 + 0.003;
            seam.position.set(sx, h / 2, sz);
            g.add(seam);
        }
    }
    groups.wardrobes.add(g);
}
~~~

### asset/obra/inodoro.js
~~~js

function addToilet(parent, x, z, rotY) {
    const tg = new THREE.Group();
    tg.position.set(x, 0, z);
    tg.rotation.y = rotY;
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.40, 18), MATS.ceramicWhite);
    bowl.scale.set(1, 1, 1.32);
    bowl.position.set(0, 0.20, 0.08);
    const tank = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.38, 0.16), MATS.ceramicWhite);
    tank.position.set(0, 0.58, -0.15);
    tg.add(bowl, tank);
    parent.add(tg);
}
~~~

### asset/obra/lavabo-espejo.js
~~~js

function addVanityAndMirror(parent, x, z, width) {
    const cab = new THREE.Mesh(new THREE.BoxGeometry(width, 0.52, 0.45), MATS.carpentryInt);
    cab.position.set(x, 0.58, z);
    const sink = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, 0.04, 0.47), MATS.ceramicWhite);
    sink.position.set(x, 0.86, z);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(width, 0.90, 0.02), MATS.mirror);
    mirror.position.set(x, 1.46, z + 0.22);
    parent.add(cab, sink, mirror);
}
~~~

### asset/obra/puerta.js
~~~js

function addInteriorDoor(hingeX, hingeZ, width, dirAngleRad, swingSign = 1, isEntrance = false) {
    const doorGroup = new THREE.Group();
    doorGroup.position.set(hingeX, 0, hingeZ);
    doorGroup.rotation.y = dirAngleRad;

    const leafH = 2.08;
    const leafThick = isEntrance ? 0.055 : 0.04;
    const pivot = new THREE.Group();
    pivot.rotation.y = swingSign * (isEntrance ? 0.32 : 0.45);

    const leaf = new THREE.Mesh(new THREE.BoxGeometry(width, leafH, leafThick), MATS.carpentryInt);
    leaf.position.set(width / 2, leafH / 2, 0);
    leaf.castShadow = true;
    pivot.add(leaf);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.02, 0.09), MATS.handleMetal);
    handle.position.set(width - 0.09, 1.00, 0);
    pivot.add(handle);

    doorGroup.add(pivot);
    groups.doors.add(doorGroup);

    // Barrido de la puerta (para avisar si un mueble impide abrirla)
    const closedX = hingeX + Math.cos(dirAngleRad) * width;
    const closedZ = hingeZ - Math.sin(dirAngleRad) * width;
    const openX = hingeX - swingSign * Math.sin(dirAngleRad) * width;
    const openZ = hingeZ - swingSign * Math.cos(dirAngleRad) * width;
    openingZones.push({
        label: 'una puerta',
        minX: Math.min(hingeX, closedX, openX), maxX: Math.max(hingeX, closedX, openX),
        minZ: Math.min(hingeZ, closedZ, openZ), maxZ: Math.max(hingeZ, closedZ, openZ)
    });
}
~~~

### asset/salon/alfombra.js
~~~js
// Alfombra
registerAsset({
    type: 'rug',
    label: 'Alfombra',
    size: [200, 150, 2], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 330,
    upholstered: true,
    ignoreCollision: true,
    match: [
        [/alfombra/, 310]
    ],
    catalog: [
        { tplId: 'rug_vr', name: 'Alfombra Salón Suave', category: 'Salón', order: 40, size: [200, 160, 1.5], color: '#dfd9ce', price: 129 }
    ],
    adjustSize(size) {
        if (size.h > 10) size.h = 2;
    },
    build({ g, w, d, color }) {
        const rug = new THREE.Mesh(new THREE.BoxGeometry(w, 0.014, d), new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.95 }));
        rug.position.y = 0.008;
        rug.receiveShadow = true;
        g.add(rug);
    }
});
~~~

### asset/salon/altillo-pared.js
~~~js
// Armario de Pared (altillo)
registerAsset({
    type: 'wall_cabinet',
    label: 'Armario de Pared (altillo)',
    size: [120, 35, 60], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 170,
    order: 1931,
    keywords: ['armario de pared', 'mueble de pared', 'armario colgante', 'altillo', 'modulo colgante'],
    catalog: [
        { tplId: 'wall_cabinet_1', name: 'Armario de Pared (altillo)', category: 'Salón', order: 1931, color: '#f5f5f2', price: 79 }
    ],
    build(ctx) {
        const { w, d, h, box, mainMat } = ctx;
        box(w, h, d, 0, h / 2, 0, mainMat, 0.006);
        addFronts(ctx, 0.015, h - 0.015, 0, Math.max(1, Math.round(w / 0.55)));
    }
});
~~~

### asset/salon/aparador.js
~~~js
// Aparador / Buffet
registerAsset({
    type: 'sideboard',
    label: 'Aparador / Buffet',
    size: [160, 40, 75], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 190,
    tall: true,
    match: [
        [/aparador|buffet|vitrina|alacena/, 190]
    ],
    catalog: [
        { tplId: 'sideboard', name: 'Aparador 3 Puertas 160', category: 'Salón', order: 240, color: '#b98d5c', price: 219 }
    ],
    build: cabinetBuilder(2, 3, 0.14)
});
~~~

### asset/salon/lampara-pie.js
~~~js
// Lámpara de Pie
registerAsset({
    type: 'floor_lamp',
    label: 'Lámpara de Pie',
    size: [40, 40, 160], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 300,
    match: [
        [/lampara/, 290]
    ],
    catalog: [
        { tplId: 'lamp', name: 'Lámpara de Pie', category: 'Salón', order: 250, color: '#f1e9d8', price: 49 }
    ],
    build: lampBuilder
});
~~~

### asset/salon/mesa-auxiliar.js
~~~js
// Mesa Auxiliar Redonda
registerAsset({
    type: 'side_table',
    label: 'Mesa Auxiliar Redonda',
    size: [45, 45, 55], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1550,
    isTable: true,
    match: [
        [/mesa (auxiliar|nido|lateral|de apoyo)/, 5]
    ],
    catalog: [
        { tplId: 'side_table_1', name: 'Mesa Auxiliar Redonda', category: 'Salón', order: 1550, color: '#b98d5c', price: 35 }
    ],
    build({ w, h, cyl, mainMat, legMat }) {
        cyl(w / 2, w / 2, 0.03, 0, h - 0.015, 0, mainMat);
        cyl(0.022, 0.022, h - 0.05, 0, (h - 0.03) / 2, 0, legMat);
        cyl(w * 0.34, w * 0.36, 0.02, 0, 0.01, 0, legMat);
    }
});
~~~

### asset/salon/mesa-centro.js
~~~js
// Mesa de Centro
registerAsset({
    type: 'coffee_table',
    label: 'Mesa de Centro',
    size: [100, 60, 42], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 220,
    isTable: true,
    match: [
        [/mesa (de )?centro|mesa (de )?cafe|mesa baja|mesita (baja|de centro|auxiliar)/, 210]
    ],
    catalog: [
        { tplId: 'coffee', name: 'Mesa de Centro 100×60', category: 'Salón', order: 230, color: '#b98d5c', price: 99 }
    ],
    build: ({ w, d, h, features, box, cyl, addLegs, mainMat }) => {
        if (features.round) {
            const r = Math.min(w, d) / 2;
            cyl(r, r, 0.035, 0, h - 0.018, 0);
            cyl(0.03, 0.03, h - 0.05, 0, (h - 0.05) / 2, 0);
            cyl(r * 0.6, r * 0.65, 0.02, 0, 0.01, 0);
            return;
        }
        box(w, 0.04, d, 0, h - 0.02, 0, mainMat, 0.008);
        box(w - 0.10, 0.022, d - 0.10, 0, h * 0.35, 0, mainMat);
        addLegs(h - 0.04, 0.045, 0.022);
    }
});
~~~

### asset/salon/mueble-alto.js
~~~js
// Mueble Alto de Salón (puertas abajo y baldas arriba)
registerAsset({
    type: 'living_cabinet',
    label: 'Mueble Alto de Salón',
    size: [110, 40, 200], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1930,
    tall: true,
    keywords: ['mueble alto de salon', 'aparador alto', 'mueble libreria con puertas'],
    catalog: [
        { tplId: 'living_cabinet_1', name: 'Mueble Alto de Salón (puertas + baldas)', category: 'Salón', order: 1930, color: '#f5f5f2', price: 229 }
    ],
    build(ctx) {
        const { w, d, h, box, mainMat } = ctx;
        const lowH = h * 0.45;
        box(w, lowH - 0.06, d, 0, 0.06 + (lowH - 0.06) / 2, 0, mainMat, 0.006);
        box(w - 0.04, 0.06, d - 0.04, 0, 0.03, -0.01, ctx.legMat);
        addFronts(ctx, 0.075, lowH - 0.015, 0, 2);
        box(w + 0.01, 0.028, d + 0.008, 0, lowH + 0.014, 0.002, MATS.oakWood, 0.004);
        [-1, 0, 1].forEach((s) => box(0.025, h - lowH, d * 0.82, s * (w / 2 - 0.0125), lowH + (h - lowH) / 2, -d * 0.09, mainMat));
        box(w, h - lowH, 0.012, 0, lowH + (h - lowH) / 2, -d / 2 + 0.006, mainMat);
        [0.34, 0.67, 1].forEach((k) => box(w, 0.025, d * 0.82, 0, lowH + (h - lowH) * k - 0.0125, -d * 0.09, mainMat));
        // Libros y cajas para hacerse idea de lo que cabe
        const tones = ['#2f5d66', '#bd6f50', '#c9a03c', '#41454d', '#9caf94'].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.85 }));
        [0, 0.34, 0.67].forEach((level, row) => {
            const y = lowH + (h - lowH) * level + 0.025;
            const side = row % 2 ? 1 : -1;
            for (let i = 0; i < 6; i++) box(0.035, 0.2 - (i % 3) * 0.02, d * 0.5, side * (w * 0.4 - i * 0.042), y + (0.2 - (i % 3) * 0.02) / 2, -d * 0.1, tones[(i + row) % 5]);
            box(w * 0.3, 0.16, d * 0.6, -side * w * 0.25, y + 0.08, -d * 0.1, tones[(row + 2) % 5], 0.012);
        });
    }
});
~~~

### asset/salon/mueble-tv.js
~~~js
// Mueble Bajo TV
registerAsset({
    type: 'tv_unit',
    label: 'Mueble Bajo TV',
    size: [180, 40, 45], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 180,
    match: [
        [/mueble (de |para )?(la )?(tv|television|tele)|mesa (de )?(tv|television)/, 170]
    ],
    catalog: [
        { tplId: 'tv_low', name: 'Mueble Bajo TV 180 cm', category: 'Salón', order: 30, size: [180, 36, 44], color: '#f5f5f2', price: 229 }
    ],
    build: plainUnlessDetailed(cabinetBuilder(0, 3, 0.10))
});
~~~

### asset/salon/puf.js
~~~js
// Puf
registerAsset({
    type: 'pouf',
    label: 'Puf',
    size: [50, 50, 42], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 50,
    upholstered: true,
    match: [
        [/\bpuff?\b|\bpouf\b|reposapies/, 60]
    ],
    catalog: [
        { tplId: 'pouf_1', name: 'Puf Redondo', category: 'Salón', order: 3010, color: '#c9a03c', price: 35 }
    ],
    build: ({ w, d, h, features, box, cyl, accentMat }) => {
        if (features.round === false) box(w, h, d, 0, h / 2, 0, accentMat, 0.08);
        else {
            const r = Math.min(w, d) / 2;
            cyl(r, r * 0.96, h - 0.05, 0, (h - 0.05) / 2, 0, accentMat);
            cyl(r * 0.88, r, 0.05, 0, h - 0.025, 0, accentMat);
        }
    }
});
~~~

### asset/salon/revistero.js
~~~js
// Revistero
registerAsset({
    type: 'magazine_rack',
    label: 'Revistero',
    size: [35, 20, 38], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1560,
    match: [
        [/revistero/, 5]
    ],
    catalog: [
        { tplId: 'magazine_rack_1', name: 'Revistero', category: 'Salón', order: 1560, color: '#1f2329', price: 19 }
    ],
    build({ w, d, h, box, mainMat, whiteMat, accentMat }) {
        box(w, 0.02, d, 0, 0.01, 0, mainMat);
        [-1, 1].forEach((s) => {
            const side = box(w, h * 0.85, 0.012, 0, h * 0.42, s * d * 0.38, mainMat);
            side.rotation.x = s * 0.18;
        });
        box(w * 0.82, h * 0.9, 0.012, 0.01, h * 0.47, -0.02, whiteMat);
        box(w * 0.76, h * 0.8, 0.012, -0.02, h * 0.42, 0.025, accentMat);
    }
});
~~~

### asset/salon/sillon.js
~~~js
// Sillón / Butaca
registerAsset({
    type: 'armchair',
    label: 'Sillón / Butaca',
    size: [82, 82, 92], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 40,
    upholstered: true,
    tucksUnder: true,
    match: [
        [/sillon|butaca/, 50]
    ],
    catalog: [
        { tplId: 'armchair', name: 'Butaca Relax', category: 'Salón', order: 220, color: '#8fa394', price: 199 }
    ],
    build: (ctx) => sofaBuilder(ctx, true)
});
~~~

### asset/salon/sofa-cama-chaise-derecha-abierto.js
~~~js
// Sofá Cama Chaise Longue (derecha, abierto)
registerAsset({
    type: 'sofabed_right_open',
    label: 'Sofá Cama Chaise Longue (derecha, abierto)',
    size: [255, 180, 86], // ancho, fondo abierto, alto en cm
    room: 'salon',
    baseY: 0,
    order: 26,
    upholstered: true,
    pinBackOnFlip: true,
    flipTo: 'sofabed_right',
    mirrorTo: 'sofabed_left_open',
    sideLabel: 'Cama · chaise derecha',
    flipActionLabel: '↕ Abrir como cama / cerrar',
    flipToast: '🛋️ Recogido como sofá',
    hidden: true,
    foldsOnLoad: true,
    build: buildSofaBedOpen
});
~~~

### asset/salon/sofa-cama-chaise-derecha.js
~~~js
// Sofá Cama Chaise Longue (derecha)
registerAsset({
    type: 'sofabed_right',
    label: 'Sofá Cama Chaise Longue (derecha)',
    size: [255, 158, 86], // ancho, fondo cerrado, alto en cm
    room: 'salon',
    baseY: 0,
    order: 25,
    upholstered: true,
    pinBackOnFlip: true,
    flipTo: 'sofabed_right_open',
    mirrorTo: 'sofabed_left',
    sideLabel: 'Sofá · chaise derecha',
    flipActionLabel: '↕ Abrir como cama / cerrar',
    flipToast: '🛏️ Abierto como cama de matrimonio (227 × 160 cm)',
    footprint: ({ w, d }) => chaiseFootprint(w, d, 1),
    keywords: ['sofa cama chaise', 'chaise longue cama', 'sofa cama rinconera'],
    catalog: [
        { tplId: 'sofabed_1', name: 'Sofá Cama Chaise Longue 255 cm', category: 'Salón', order: 11, color: '#8b9099', price: 1199 }
    ],
    build: chaiseBuilder(1)
});
~~~

### asset/salon/sofa-cama-chaise-izquierda-abierto.js
~~~js
// Sofá Cama Chaise Longue (izquierda, abierto)
registerAsset({
    type: 'sofabed_left_open',
    label: 'Sofá Cama Chaise Longue (izquierda, abierto)',
    size: [255, 180, 86], // ancho, fondo abierto, alto en cm
    room: 'salon',
    baseY: 0,
    order: 28,
    upholstered: true,
    pinBackOnFlip: true,
    flipTo: 'sofabed_left',
    mirrorTo: 'sofabed_right_open',
    sideLabel: 'Cama · chaise izquierda',
    flipActionLabel: '↕ Abrir como cama / cerrar',
    flipToast: '🛋️ Recogido como sofá',
    hidden: true,
    foldsOnLoad: true,
    build: buildSofaBedOpen
});
~~~

### asset/salon/sofa-cama-chaise-izquierda.js
~~~js
// Sofá Cama Chaise Longue (izquierda)
registerAsset({
    type: 'sofabed_left',
    label: 'Sofá Cama Chaise Longue (izquierda)',
    size: [255, 158, 86], // ancho, fondo cerrado, alto en cm
    room: 'salon',
    baseY: 0,
    order: 27,
    upholstered: true,
    pinBackOnFlip: true,
    flipTo: 'sofabed_left_open',
    mirrorTo: 'sofabed_right',
    sideLabel: 'Sofá · chaise izquierda',
    flipActionLabel: '↕ Abrir como cama / cerrar',
    flipToast: '🛏️ Abierto como cama de matrimonio (227 × 160 cm)',
    footprint: ({ w, d }) => chaiseFootprint(w, d, -1),
    build: chaiseBuilder(-1)
});
~~~

### asset/salon/sofa-chaise-derecha.js
~~~js
// Sofá Chaise (derecha, visto de frente)
registerAsset({
    type: 'chaise_right',
    label: 'Sofá Chaise (derecha, visto de frente)',
    size: [255, 158, 86], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 10,
    upholstered: true,
    hasSeats: true,
    flipTo: 'chaise_left',
    sideLabel: 'Derecha',
    aliases: ['chaise'],
    match: [
        [/chaise|cheslong|chaiselongue|shelong|rinconera|sofa (en )?l\b/, 20]
    ],
    catalog: [
        { tplId: 'chaise_r', name: 'Sofá Chaise Longue 255 cm', category: 'Salón', order: 10, color: '#cfc8bc', price: 1199 }
    ],
    // Huella en planta en forma de L: [x, z, ancho, fondo] relativos al centro
    footprint: ({ w, d }) => chaiseFootprint(w, d, 1),
    // Si la ficha dice que la chaise va a la izquierda, se usa la otra variante
    refine: (all) => (/(chaise|cheslong|longue|rinconera)[^.;\n]{0,30}izquierd|izquierd[^.;\n]{0,15}(chaise|cheslong)/.test(all) ? 'chaise_left' : null),
    build: chaiseBuilder(1)
});
~~~

### asset/salon/sofa-chaise-izquierda.js
~~~js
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
~~~

### asset/salon/sofa-recto.js
~~~js
// Sofá Recto
registerAsset({
    type: 'sofa',
    label: 'Sofá Recto',
    size: [210, 92, 84], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 30,
    upholstered: true,
    hasSeats: true,
    match: [
        [/sofa|tresillo|futon/, 40]
    ],
    catalog: [
        { tplId: 'sofa_2', name: 'Sofá Recto 3 Plazas', category: 'Salón', order: 3000, color: '#94a3b8', price: 499 }
    ],
    refine: (all, title) => (/chaise|cheslong|chaiselongue|shelong|rinconera/.test(title) ? 'chaise_right' : null),
    // Ancho por defecto según el número de plazas
    widthFor: (features) => [0, 100, 165, 215, 270, 320, 360][features.seats],
    build: (ctx) => sofaBuilder(ctx)
});
~~~

### asset/salon/televisor.js
~~~js
// Televisor Smart TV
registerAsset({
    type: 'tv_wall',
    label: 'Televisor Smart TV',
    size: [167, 7, 96], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 65,
    order: 170,
    match: [
        [/televisor|smart ?tv|\btv\b|television/, 180]
    ],
    catalog: [
        { tplId: 'tv_75', name: 'Smart TV 75" Pared/Mueble', category: 'Salón', order: 20, color: '#111827', price: 1099 }
    ],
    // Las teles se miden por pulgadas de diagonal
    sizeFromText(all) {
        const inches = /\b(\d{2,3})\s*(?:pulgadas|"|”|''|inch)/.exec(all);
        if (!inches) return null;
        return { w: Math.round(Number(inches[1]) * 2.22), d: 7, h: Math.round(Number(inches[1]) * 1.28), source: `${inches[1]} pulgadas` };
    },
    build({ g, w, d, h, screenMat }) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(w, h, Math.max(0.035, d * 0.5)), screenMat);
        panel.position.y = h / 2;
        panel.castShadow = true;
        const bezel = new THREE.Mesh(
            new THREE.BoxGeometry(w - 0.03, h - 0.03, 0.005),
            new THREE.MeshStandardMaterial({ color: 0x162238, roughness: 0.18, metalness: 0.4 })
        );
        bezel.position.set(0, h / 2, Math.max(0.02, d * 0.26));
        g.add(panel, bezel);
    }
});
~~~

### asset/tecnologia/altavoces.js
~~~js
// Altavoz de Suelo (torre)
registerAsset({
    type: 'speakers',
    label: 'Altavoz de Suelo (torre)',
    size: [22, 26, 95], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 1340,
    match: [
        [/altavo(z|ces)|home cinema|subwoofer/, 5]
    ],
    catalog: [
        { tplId: 'speakers_1', name: 'Altavoz de Suelo (torre)', category: 'Tecnología', order: 1340, color: '#6b4a32', price: 129 }
    ],
    build({ w, d, h, box, cyl, mainMat, screenMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        [[0.84, 0.035], [0.62, 0.075], [0.38, 0.075]].forEach(([k, r]) => {
            cyl(r, r, 0.012, 0, h * k, d / 2, screenMat).rotation.x = Math.PI / 2;
            cyl(r * 0.3, r * 0.3, 0.018, 0, h * k, d / 2 + 0.002, chromeMat).rotation.x = Math.PI / 2;
        });
    }
});
~~~

### asset/tecnologia/barra-sonido.js
~~~js
// Barra de Sonido
registerAsset({
    type: 'soundbar',
    label: 'Barra de Sonido',
    size: [90, 10, 7], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 45,
    order: 1330,
    match: [
        [/barra de sonido|soundbar/, 5]
    ],
    catalog: [
        { tplId: 'soundbar_1', name: 'Barra de Sonido', category: 'Tecnología', order: 1330, color: '#1f2329', price: 149 }
    ],
    build({ w, d, h, box, mainMat, screenMat, chromeMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.025);
        box(w * 0.92, h * 0.6, 0.004, 0, h / 2, d / 2, screenMat);
        box(0.03, 0.006, 0.004, 0, h / 2, d / 2 + 0.003, chromeMat);
    }
});
~~~

### asset/tecnologia/consola-videojuegos.js
~~~js
// Consola de Videojuegos + Mandos
registerAsset({
    type: 'game_console',
    label: 'Consola de Videojuegos + Mandos',
    size: [42, 28, 40], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 45,
    order: 1350,
    match: [
        [/videoconsola|consola (ps\d|xbox|nintendo|switch)|consola (de )?(video)?juegos|playstation|\bps5\b|xbox|nintendo/, 5]
    ],
    catalog: [
        { tplId: 'game_console_1', name: 'Consola de Videojuegos + Mandos', category: 'Tecnología', order: 1350, color: '#f3f3ef', price: 549 }
    ],
    build({ w, d, h, box, mainMat, screenMat }) {
        box(0.09, h, d * 0.8, -w * 0.3, h / 2, -d * 0.1, mainMat, 0.02);
        box(0.012, h * 0.94, d * 0.82, -w * 0.3, h / 2, -d * 0.1, screenMat);
        [0.04, 0.3].forEach((x) => box(0.15, 0.04, 0.1, w * x, 0.02, d * 0.3, mainMat, 0.018));
    }
});
~~~

### asset/tecnologia/impresora.js
~~~js
// Impresora Multifunción
registerAsset({
    type: 'printer',
    label: 'Impresora Multifunción',
    size: [44, 34, 20], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 75,
    order: 1360,
    match: [
        [/impresora (multifuncion|laser|de tinta)|\bmultifuncion\b|escaner/, 5]
    ],
    catalog: [
        { tplId: 'printer_1', name: 'Impresora Multifunción', category: 'Tecnología', order: 1360, color: '#1f2329', price: 89 }
    ],
    build({ w, d, h, box, mainMat, whiteMat, screenMat }) {
        box(w, h * 0.78, d, 0, h * 0.39, 0, mainMat, 0.015);
        box(w * 0.96, h * 0.2, d * 0.9, 0, h * 0.88, -d * 0.03, mainMat, 0.012);
        box(w * 0.55, 0.008, d * 0.3, 0, h * 0.3, d * 0.42, whiteMat);
        box(w * 0.22, h * 0.2, 0.006, -w * 0.25, h * 0.6, d / 2, screenMat);
    }
});
~~~

### asset/tecnologia/pc-torre.js
~~~js
// PC Sobremesa (Torre)
registerAsset({
    type: 'pc_tower',
    label: 'PC Sobremesa (Torre)',
    size: [22, 45, 46], // ancho, fondo, alto en cm
    room: 'dorm3',
    baseY: 0,
    order: 1370,
    match: [
        [/\bpc\b|torre (gaming|de ordenador)|ordenador (de )?sobremesa/, 5]
    ],
    catalog: [
        { tplId: 'pc_tower_1', name: 'PC Sobremesa (Torre)', category: 'Tecnología', order: 1370, color: '#1f2329', price: 899 }
    ],
    build({ w, d, h, box, mainMat, screenMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        box(0.006, h * 0.82, d * 0.78, w / 2, h / 2, 0, screenMat);
        box(0.012, h * 0.7, 0.006, 0, h * 0.45, d / 2 + 0.002, new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    }
});
~~~

### asset/tecnologia/proyector-encendido.js
~~~js
// Proyector de Techo encendido: proyecta un cielo estrellado sobre el mar en la pared que tenga delante
registerAsset({
    type: 'projector_on',
    label: 'Proyector de Techo (encendido)',
    size: [30, 25, 45], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 205,
    order: 1921,
    hidden: true,
    foldsOnLoad: true,
    ignoreCollision: true,
    flipTo: 'projector',
    sideLabel: 'Encendido',
    flipActionLabel: '▶ Encender / apagar proyector',
    flipToast: '📽️ Proyector apagado',
    build(ctx) {
        buildProjector(ctx);
        addProjection(ctx.g, ctx.d);
    }
});
~~~

### asset/tecnologia/proyector.js
~~~js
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
~~~

### asset/tecnologia/router.js
~~~js
// Router Wi-Fi
registerAsset({
    type: 'router',
    label: 'Router Wi-Fi',
    size: [24, 16, 20], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 75,
    order: 1320,
    match: [
        [/\brouter\b|repetidor wifi|punto de acceso/, 5]
    ],
    catalog: [
        { tplId: 'router_1', name: 'Router Wi-Fi', category: 'Tecnología', order: 1320, color: '#1f2329', price: 59 }
    ],
    build({ w, d, h, box, cyl, mainMat }) {
        box(w, 0.035, d, 0, 0.018, 0, mainMat, 0.01);
        [-1, 1].forEach((s) => cyl(0.006, 0.007, h - 0.035, s * w * 0.38, 0.035 + (h - 0.035) / 2, -d * 0.34, mainMat));
        for (let i = 0; i < 4; i++) box(0.008, 0.008, 0.004, -0.04 + i * 0.027, 0.02, d / 2, new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
    }
});
~~~

### asset/terraza/barbacoa.js
~~~js
// Barbacoa
registerAsset({
    type: 'barbecue',
    label: 'Barbacoa',
    size: [105, 50, 105], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1670,
    match: [
        [/barbacoa|parrilla/, 5]
    ],
    catalog: [
        { tplId: 'barbecue_1', name: 'Barbacoa', category: 'Terraza', order: 1670, color: '#1f2329', price: 149 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat }) {
        [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.03, h * 0.66, 0.03, sx * w * 0.25, h * 0.33, sz * d * 0.34, chromeMat)));
        box(w * 0.6, h * 0.17, d * 0.85, 0, h * 0.74, 0, mainMat, 0.05);
        box(w * 0.6, h * 0.15, d * 0.78, 0, h * 0.91, -d * 0.03, mainMat, 0.11);
        cyl(0.012, 0.012, w * 0.34, 0, h * 0.89, d * 0.42, chromeMat).rotation.z = Math.PI / 2;
        [-1, 1].forEach((s) => box(w * 0.2, 0.025, d * 0.8, s * w * 0.4, h * 0.79, 0, MATS.oakWood, 0.005));
    }
});
~~~

### asset/terraza/conjunto-bistro.js
~~~js
// Mesa y 2 Sillas Plegables
registerAsset({
    type: 'bistro_set',
    label: 'Mesa y 2 Sillas Plegables',
    size: [130, 62, 80], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1700,
    match: [
        [/conjunto (bistro|balcon)|set de balcon|sillas plegables/, 5]
    ],
    catalog: [
        { tplId: 'bistro_set_1', name: 'Mesa y 2 Sillas Plegables', category: 'Terraza', order: 1700, color: '#41454d', price: 99 }
    ],
    build({ w, d, h, box, cyl, mainMat, legMat }) {
        cyl(0.3, 0.3, 0.025, 0, 0.71, 0, mainMat);
        cyl(0.022, 0.022, 0.68, 0, 0.36, 0, legMat);
        cyl(0.2, 0.22, 0.025, 0, 0.012, 0, legMat);
        [-1, 1].forEach((s) => {
            const x = s * (w / 2 - 0.2);
            box(0.36, 0.025, 0.36, x, 0.45, 0, mainMat, 0.008);
            [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.022, 0.45, 0.022, x + sx * 0.16, 0.225, sz * 0.16, legMat)));
            box(0.025, 0.24, 0.34, s * (w / 2 - 0.02), h - 0.12, 0, mainMat, 0.008);
            [-1, 1].forEach((sz) => box(0.022, h - 0.45, 0.022, s * (w / 2 - 0.02), 0.45 + (h - 0.45) / 2, sz * 0.16, legMat));
        });
    }
});
~~~

### asset/terraza/huerto-vertical.js
~~~js
// Huerto Vertical
registerAsset({
    type: 'vertical_garden',
    label: 'Huerto Vertical',
    size: [85, 36, 155], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 350,
    match: [
        [/huerto|jardin vertical/, 320]
    ],
    catalog: [
        { tplId: 'v_garden', name: 'Huerto Vertical 4 Niveles', category: 'Terraza', order: 150, color: '#2e7d32', price: 115 }
    ],
    build({ g, w, d, h }) {
        const woodMat = MATS.oakWood;
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.7 });
        const leafLightMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.7 });

        [-w / 2 + 0.025, w / 2 - 0.025].forEach((px) => {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.045, h, 0.05), woodMat);
            post.position.set(px, h / 2, -d / 2 + 0.04);
            post.castShadow = true;
            g.add(post);
        });

        const tiers = 4;
        for (let t = 0; t < tiers; t++) {
            const ty = 0.24 + (t * (h - 0.36)) / (tiers - 1);
            const trough = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.14, d * 0.78), woodMat);
            trough.position.set(0, ty, 0.02);
            trough.castShadow = true;
            g.add(trough);

            for (let b = 0; b < 4; b++) {
                const bx = -w * 0.33 + (b * w * 0.66) / 3;
                const herb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.095, 1), (b + t) % 2 === 0 ? leafMat : leafLightMat);
                herb.position.set(bx, ty + 0.11, 0.03);
                herb.castShadow = true;
                g.add(herb);
            }
        }
    }
});
~~~

### asset/terraza/sofa-exterior.js
~~~js
// Sofá Exterior Terraza
registerAsset({
    type: 'outdoor_sofa',
    label: 'Sofá Exterior Terraza',
    size: [130, 70, 78], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 360,
    upholstered: true,
    hasSeats: true,
    match: [
        [/sofa (de )?(jardin|exterior|terraza)|conjunto (de )?(jardin|terraza)/, 30]
    ],
    catalog: [
        { tplId: 'out_sofa', name: 'Sofá Exterior 2 Plazas', category: 'Terraza', order: 170, size: [128, 68, 76], color: '#e2dcd3', price: 299 }
    ],
    build({ g, w, d, h, mainMat, addLegs }) {
        const frameMat = MATS.oakWood;
        addLegs(0.16, 0.05, 0.02);
        const slatBase = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), frameMat);
        slatBase.position.y = 0.19;
        const backFrame = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.20, 0.06), frameMat);
        backFrame.position.set(0, 0.20 + (h - 0.20) / 2, -d / 2 + 0.03);
        const seatCush = new THREE.Mesh(new THREE.BoxGeometry(w - 0.10, 0.13, d - 0.12), mainMat);
        seatCush.position.set(0, 0.28, 0.03);
        seatCush.castShadow = true;
        [-w * 0.23, w * 0.23].forEach((cx) => {
            const bc = new THREE.Mesh(new THREE.BoxGeometry(w * 0.44, h - 0.36, 0.13), mainMat);
            bc.position.set(cx, 0.34 + (h - 0.36) / 2, -d / 2 + 0.12);
            bc.rotation.x = -0.12;
            g.add(bc);
        });
        g.add(slatBase, backFrame, seatCush);
    }
});
~~~

### asset/terraza/sombrilla.js
~~~js
// Sombrilla con Base
registerAsset({
    type: 'parasol',
    label: 'Sombrilla con Base',
    size: [180, 180, 230], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1690,
    ignoreCollision: true,
    match: [
        [/sombrilla|parasol/, 5]
    ],
    catalog: [
        { tplId: 'parasol_1', name: 'Sombrilla con Base', category: 'Terraza', order: 1690, color: '#bd6f50', price: 59 }
    ],
    build({ w, h, cyl, mainMat, chromeMat, legMat }) {
        cyl(0.24, 0.26, 0.07, 0, 0.035, 0, legMat);
        cyl(0.022, 0.022, h - 0.07, 0, h / 2, 0, chromeMat);
        cyl(0.03, w / 2, 0.34, 0, h - 0.2, 0, mainMat);
        cyl(0.02, 0.03, 0.04, 0, h - 0.02, 0, chromeMat);
    }
});
~~~

### asset/terraza/tumbona.js
~~~js
// Tumbona
registerAsset({
    type: 'lounger',
    label: 'Tumbona',
    size: [65, 185, 75], // ancho, fondo, alto en cm
    room: 'terraza',
    baseY: 0,
    order: 1680,
    upholstered: true,
    match: [
        [/tumbona|hamaca/, 5]
    ],
    catalog: [
        { tplId: 'lounger_1', name: 'Tumbona', category: 'Terraza', order: 1680, color: '#e6ddcd', price: 89 }
    ],
    build({ w, d, h, box, mainMat, accentMat }) {
        [-1, 1].forEach((s) => {
            box(0.045, 0.06, d, s * (w / 2 - 0.0225), 0.3, 0, MATS.oakWood, 0.01);
            [-1, 1].forEach((k) => box(0.05, 0.3, 0.05, s * (w / 2 - 0.025), 0.15, k * d * 0.4, MATS.oakWood));
        });
        box(w - 0.09, 0.08, d * 0.64, 0, 0.36, d * 0.17, mainMat, 0.035);
        const back = box(w - 0.09, 0.08, d * 0.4, 0, 0.53, -d * 0.31, mainMat, 0.035);
        back.rotation.x = 0.62;
        box(w * 0.5, 0.09, 0.2, 0, h - 0.07, -d * 0.43, accentMat, 0.04).rotation.x = 0.62;
    }
});
~~~

### asset/varios/armario-auxiliar.js
~~~js
// Armario Auxiliar / Almacenaje
registerAsset({
    type: 'storage_cabinet',
    label: 'Armario Auxiliar / Almacenaje',
    size: [85, 45, 170], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 210,
    canHaveMirror: true,
    tall: true,
    match: [
        [/arcon|baul|mueble auxiliar|almacenaje/, 380]
    ],
    catalog: [
        { tplId: 'out_cab', name: 'Armario Almacenaje Terraza', category: 'Terraza', order: 160, size: [85, 45, 168], room: 'terraza', color: '#cbd5e1', price: 149 }
    ],
    build: plainUnlessDetailed(cabinetBuilder(0, 2, 0.06))
});
~~~

### asset/varios/banco.js
~~~js
// Banco
registerAsset({
    type: 'bench',
    label: 'Banco',
    size: [110, 38, 46], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 290,
    upholstered: true,
    match: [
        [/\bbanco\b|banqueta/, 270]
    ],
    catalog: [
        { tplId: 'bench_hall', name: 'Banco de Entrada', category: 'Entrada', order: 3110, color: '#b98d5c', price: 59 }
    ],
    build: ({ w, d, h, box, addLegs, accentMat, mainMat }) => {
        addLegs(h - 0.09, 0.05, 0.02);
        box(w, 0.04, d, 0, h - 0.07, 0, mainMat);
        box(w, 0.06, d, 0, h - 0.025, 0, accentMat, 0.025);
    }
});
~~~

### asset/varios/botiquin.js
~~~js
// Botiquín de Pared
registerAsset({
    type: 'first_aid_kit',
    label: 'Botiquín de Pared',
    size: [32, 12, 32], // ancho, fondo, alto en cm
    room: 'bano1',
    baseY: 140,
    order: 1720,
    match: [
        [/botiquin/, 5]
    ],
    catalog: [
        { tplId: 'first_aid_kit_1', name: 'Botiquín de Pared', category: 'Baño', order: 1720, color: '#f3f3ef', price: 19 }
    ],
    build({ w, d, h, box, mainMat, chromeMat }) {
        const red = new THREE.MeshStandardMaterial({ color: 0xa93a36, roughness: 0.6 });
        box(w, h, d, 0, h / 2, 0, mainMat, 0.012);
        box(w * 0.46, h * 0.14, 0.006, 0, h / 2, d / 2 + 0.003, red);
        box(w * 0.14, h * 0.46, 0.006, 0, h / 2, d / 2 + 0.004, red);
        box(0.012, h * 0.2, 0.012, w * 0.42, h / 2, d / 2 + 0.006, chromeMat);
    }
});
~~~

### asset/varios/caja-fuerte.js
~~~js
// Caja Fuerte
registerAsset({
    type: 'safe_box',
    label: 'Caja Fuerte',
    size: [35, 30, 25], // ancho, fondo, alto en cm
    room: 'dorm1',
    baseY: 0,
    order: 1730,
    match: [
        [/caja (fuerte|de seguridad)/, 5]
    ],
    catalog: [
        { tplId: 'safe_box_1', name: 'Caja Fuerte', category: 'Entrada', order: 1730, color: '#41454d', price: 79 }
    ],
    build({ w, d, h, box, cyl, mainMat, chromeMat, screenMat }) {
        box(w, h, d, 0, h / 2, 0, mainMat, 0.01);
        box(w - 0.04, h - 0.04, 0.008, 0, h / 2, d / 2 + 0.003, mainMat, 0.003);
        box(w * 0.22, h * 0.34, 0.008, -w * 0.18, h / 2, d / 2 + 0.008, screenMat);
        cyl(0.028, 0.028, 0.025, w * 0.18, h / 2, d / 2 + 0.014, chromeMat).rotation.x = Math.PI / 2;
    }
});
~~~

### asset/varios/caja.js
~~~js
// Otro Módulo / Caja
registerAsset({
    type: 'appliance',
    label: 'Otro Módulo / Caja',
    size: [60, 40, 60], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 420,
    build: (ctx) => {
        plainBox(ctx);
    }
});
~~~

### asset/varios/extintor.js
~~~js
// Extintor
registerAsset({
    type: 'extinguisher',
    label: 'Extintor',
    size: [18, 16, 48], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 1710,
    match: [
        [/extintor/, 5]
    ],
    catalog: [
        { tplId: 'extinguisher_1', name: 'Extintor', category: 'Entrada', order: 1710, color: '#a93a36', price: 25 }
    ],
    build({ w, d, h, box, cyl, mainMat, screenMat }) {
        cyl(d / 2, d / 2, h * 0.75, 0, h * 0.375, 0, mainMat);
        cyl(d * 0.2, d / 2, h * 0.1, 0, h * 0.8, 0, mainMat);
        box(w * 0.6, h * 0.07, 0.03, 0.01, h * 0.93, 0, screenMat, 0.008);
        cyl(0.01, 0.01, h * 0.45, w / 2 - 0.015, h * 0.62, 0, screenMat);
    }
});
~~~

### asset/varios/planta.js
~~~js
// Planta / Maceta
registerAsset({
    type: 'plant',
    label: 'Planta / Maceta',
    size: [50, 50, 130], // ancho, fondo, alto en cm
    room: 'salon',
    baseY: 0,
    order: 340,
    match: [
        [/planta|maceta|macetero/, 330]
    ],
    catalog: [
        { tplId: 'plant_big', name: 'Planta de Interior Grande', category: 'Decoración', order: 3120, color: '#2e7d32', price: 35 }
    ],
    build({ g, w, h, color, legMat }) {
        const potH = Math.min(0.42, h * 0.35);
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.34, w * 0.26, potH, 16), legMat);
        pot.position.y = potH / 2;
        const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(Math.min(w, h) * 0.38, 1), new THREE.MeshStandardMaterial({ color: new THREE.Color(color || '#2e7d32'), roughness: 0.7 }));
        foliage.position.y = potH + (h - potH) * 0.52;
        foliage.castShadow = true;
        g.add(pot, foliage);
    }
});
~~~

### asset/varios/zapatero.js
~~~js
// Zapatero
registerAsset({
    type: 'shoe_cabinet',
    label: 'Zapatero',
    size: [75, 25, 100], // ancho, fondo, alto en cm
    room: 'vestibulo',
    baseY: 0,
    order: 200,
    canHaveMirror: true,
    tall: true,
    match: [
        [/zapatero/, 200]
    ],
    catalog: [
        { tplId: 'shoes_75', name: 'Zapatero 3 Puertas', category: 'Entrada', order: 3100, color: '#f5f5f2', price: 69 }
    ],
    build: cabinetBuilder(0, 3, 0.05)
});
~~~

### css/estilos.css
~~~css
* { box-sizing: border-box; }
body {
    font-family: 'Inter', sans-serif;
    overflow: hidden;
    user-select: none;
    -webkit-user-select: none;
}
input, textarea, select {
    user-select: text;
    -webkit-user-select: text;
}
canvas {
    display: block;
    width: 100%;
    height: 100%;
    touch-action: none;
}
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: rgba(15, 23, 42, 0.4); }
::-webkit-scrollbar-thumb { background: rgba(100, 116, 139, 0.5); border-radius: 9999px; }
::-webkit-scrollbar-thumb:hover { background: rgba(99, 102, 241, 0.7); }
.room-tag {
    pointer-events: none;
    transform: translate(-50%, -50%);
    transition: opacity 0.2s ease;
}
.clearance-tag {
    pointer-events: none;
    transform: translate(-50%, -50%);
}

/* Aviso si algún fichero no carga (ver js/cargador.js) */
#load-error {
    position: fixed;
    left: 8px;
    bottom: 8px;
    z-index: 100;
    padding: 8px 12px;
    border-radius: 8px;
    background: #7f1d1d;
    color: #fff;
    font-size: 12px;
}
~~~

### herramientas/actualizar-assets.py
~~~python
#!/usr/bin/env python3
"""Regenera asset/indice.js con todos los .js de asset/ (los que empiezan por _ se ignoran)."""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
files = sorted(
    path.relative_to(root).as_posix()
    for path in (root / 'asset').rglob('*.js')
    if path.name != 'indice.js' and not path.name.startswith('_')
)
lines = ''.join(f"    '{name}',\n" for name in files)
(root / 'asset' / 'indice.js').write_text(
    '// Generado por herramientas/actualizar-assets.py (un fichero por línea)\n'
    f'window.ASSET_FILES = [\n{lines}];\n',
    encoding='utf-8',
)
print(f'asset/indice.js: {len(files)} ficheros')
~~~

### herramientas/contexto-ia.py
~~~python
#!/usr/bin/env python3
"""Genera un único fichero con el contexto del proyecto (mapa + código) para pasárselo a una IA.

    python3 herramientas/contexto-ia.py   -> dist/contexto-ia-completo.md
"""
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOP_LEVEL = re.compile(r'^(?:(?:async )?function (?P<function>[\w$]+)|(?:const|let) (?P<data>[\w$]+))')
ARROW = re.compile(r'^const [\w$]+ = (?:async )?(?:\([^)]*\)|[\w$]+) =>')


def read(path):
    return (ROOT / path).read_text(encoding='utf-8')

def project_files():
    ignored = ('dist', '__pycache__', '.DS_Store', '.git', 'node_modules')
    allowed = {'.js', '.html', '.css', '.py', '.md', '.json'}
    return sorted(
        path.relative_to(ROOT).as_posix()
        for path in ROOT.rglob('*')
        if path.is_file()
        and path.suffix.lower() in allowed
        and not any(part in ignored or part.startswith('.') for part in path.relative_to(ROOT).parts)
    )

def without_comments(source):
    return re.sub(r'(?<![:\'"\\/])//.*', '', source)


def description(path):
    text = read(path)
    if path.endswith('.py'):
        match = re.search(r'"""(.*?)(\n|""")', text)
        return match.group(1) if match else ''
    fixed = {'index.html': 'Marcado de la pantalla y arranque de Three.js', 'css/estilos.css': 'Estilos propios', 'AGENTS.md': 'Reglas y mapa del proyecto'}
    if path in fixed:
        return fixed[path]
    lines = []
    for line in text.split('\n'):
        if line.startswith(('#!', "'use strict'")):
            continue
        if not line.startswith('//') or '====' in line:
            break
        lines.append(line.lstrip('/ '))
    if lines:
        return ' '.join(lines)
    return ', '.join(m.group('function') for m in map(TOP_LEVEL.match, text.split('\n')) if m and m.group('function'))


def symbols(path):
    """Declaraciones de primer nivel: (línea, firma, comentario) de funciones y nombres de datos."""
    lines = read(path).split('\n')
    functions, data = [], []
    for number, line in enumerate(lines):
        match = TOP_LEVEL.match(line)
        if not match:
            continue
        arrow = ARROW.match(line)
        if match.group('data') and not arrow:
            data.append(match.group('data'))
            continue
        comment, index = [], number - 1
        # La cabecera del fichero (primeras líneas) no es el comentario de la función
        while index > 2 and lines[index].startswith('//') and '====' not in lines[index]:
            comment.insert(0, lines[index].lstrip('/ '))
            index -= 1
        signature = re.sub(r'\s*\{\s*$', '', line).replace('async function ', 'async ').replace('function ', '')
        if arrow:
            signature = re.sub(r'^const ([\w$]+) = (?:async )?\(?([^)=]*?)\)? =>.*', r'\1(\2)', line)
        functions.append((number + 1, signature, ' '.join(comment)))
    return functions, data


def dependencies(code_files):
    """Para cada fichero, de qué otros ficheros usa funciones o datos (todo es global)."""
    owners = {}
    for path in code_files:
        functions, data = symbols(path)
        for name in [signature.split('(')[0] for _, signature, _ in functions] + data:
            owners[name] = path
    result = {}
    for path in code_files:
        code = re.sub(r"'(?:\\.|[^'\\\n])*'", "''", without_comments(read(path)))
        used = {owner for name, owner in owners.items() if owner != path and re.search(r'(?<![.\w$])' + re.escape(name) + r'(?![\w$]|\s*:)', code)}
        result[path] = sorted(short(owner) for owner in used)
    return result


def short(path):
    return re.sub(r'^js/|^vivienda/|\.js$', '', path)


def load_order():
    base, app = read('js/indice.js').split('app: [')
    quoted = re.compile(r"'([^']+\.js)'")
    return quoted.findall(base), quoted.findall(app)


def asset_table(files):
    shared = [signature.split('(')[0] for _, signature, _ in symbols('js/muebles/formas.js')[0]]
    rows = ['| Fichero (asset/) | type | Nombre | An×Fo×Al cm | Estancia | Forma | Catálogo (precio €) |', '|---|---|---|---|---|---|---|']
    for path in files:
        if not path.startswith('asset/') or path.startswith(('asset/obra/', 'asset/_')) or path == 'asset/indice.js':
            continue
        code = without_comments(read(path))

        def field(pattern):
            match = re.search(pattern, code)
            return match.group(1) if match else ''

        used = [name for name in shared if re.search(r'\b' + name + r'\b', code)]
        call = field(r'build: (\w+\(.*\))')
        shape = 'piezas (parts)' if re.search(r'\bparts:', code) else f'`{call}`' if call else ', '.join(used) or 'propia'
        catalog = '; '.join(f'{name} ({price})' for name, price in re.findall(r"name: '((?:\\'|[^'])*)'[^}]*?price: ([\d.]+)", code))
        size = field(r'size: \[([^\]]+)\]').replace(', ', '×')
        rows.append(f"| {path[len('asset/'):]} | {field(r'type: .([^,]+).,')} | {field(r'label: .(.+).,')} | {size} | {field(r'room: .([^,]+).,')} | {shape} | {catalog} |")
    return '\n'.join(rows)


def code_index(base, app):
    ordered = base + app
    uses = dependencies(ordered + sorted(path for path in project_files() if path.startswith('asset/obra/')))
    blocks = []
    for path in ordered + [p for p in uses if p.startswith('asset/obra/')]:
        functions, data = symbols(path)
        block = [f'### {path}', description(path)]
        if uses[path]:
            block.append(f'usa: {", ".join(uses[path])}')
        if data:
            block.append(f'datos: {", ".join(data)}')
        block += [f'- L{line} `{signature}`' + (f' — {comment}' if comment else '') for line, signature, comment in functions]
        blocks.append('\n'.join(block))
    return '\n\n'.join(blocks)


def screen_map():
    sections, current = {}, 'General'
    for line in read('index.html').split('\n'):
        comment = re.search(r'<!--\s*(.*?)\s*-->', line)
        if comment and comment.group(1).strip('= '):
            current = comment.group(1)
        sections.setdefault(current, []).extend(re.findall(r'\bid="([^"]+)"', line))
    return '\n'.join(f'- {name}: {", ".join(ids)}' for name, ids in sections.items() if ids)


def block_of(path, start):
    """Bloque de primer nivel que empieza por `start`, hasta su llave de cierre."""
    lines = read(path).split('\n')
    first = next((i for i, line in enumerate(lines) if line.startswith(start)), None)
    if first is None:
        sys.exit(f'contexto-ia.py: no encuentro "{start}" en {path}')
    last = next(i for i in range(first, len(lines)) if lines[i] in ('}', '};', '];'))
    return '\n'.join(lines[first:last + 1])


def example_layout():
    source = read('vivienda/zeta-a12h/ejemplo.js')
    items = re.findall(r"name: '([^\n]*)',\s+room: '(\w+)',\s+archetype: '(\w+)',.*?x: ([-\d.]+), z: ([-\d.]+), rotDeg: (\d+)", source, re.S)
    return '\n'.join(f'- {room}: {name} [{kind}] x={x} z={z} giro={turn}' for name, room, kind, x, z, turn in items)


def fenced(text, language='js'):
    return f'~~~{language}\n{text.rstrip()}\n~~~'


def build():
    files = project_files()
    base, app = load_order()
    tree = '\n'.join(
        f'- {path} ({len(read(path).splitlines())} líneas): {description(path)}'
        for path in files if not path.startswith('asset/')
    )
    warning = 'Este fichero incluye el código completo. Al proponer cambios indica la ruta y el bloque exacto que se sustituye.'
    sections = [
        f'# Contexto del proyecto: Planificador 3D\nGenerado el {date.today()} por herramientas/contexto-ia.py.\n\n**{warning}**',
        read('AGENTS.md').replace('# Planificador 3D (Zeta Avenue A-1-2-H)', '## Reglas y mapa (AGENTS.md)').replace('\n## ', '\n### '),
        f'## Ficheros\nasset/: un mueble por fichero (ver tabla), asset/obra/: elementos de obra, asset/_plantilla.js: modelo para uno nuevo.\n\n{tree}',
        f'## Muebles\n"Forma" indica la función de js/muebles/formas.js que reutiliza; "propia" = dibujada en su fichero. cabinetBuilder(cajones, puertas, alto de patas en m).\n\n{asset_table(files)}',
        f'## Código (en orden de carga)\nScripts clásicos: todo es global. "L12" es la línea dentro del fichero.\n\n{code_index(base, app)}',
        f'## Pantalla (ids de index.html)\n{screen_map()}',
        '## Contratos y datos',
        f'### Alta de un mueble (asset/_plantilla.js)\n{fenced(read("asset/_plantilla.js"))}',
        f'### Registro (js/muebles/registro.js)\n{fenced(block_of("js/muebles/registro.js", "function registerAsset"))}',
        f'### Proyecto guardado (.json y localStorage)\n{fenced(block_of("js/proyecto/guardado.js", "function serializeCurrentState"))}',
        f'### Plano de otra vivienda (JSON)\n{fenced(block_of("js/planos/personalizado.js", "const PLAN_TEMPLATE"))}',
        f'### Estancias de la vivienda A-1-2-H (metros; bounds = x1, x2, z1, z2)\n{fenced(block_of("vivienda/zeta-a12h/datos.js", "const A12H_ROOMS"))}',
        f'### Paleta de pintura (js/pintura.js)\n{fenced(block_of("js/pintura.js", "const PAINT_PALETTE"))}',
        f'### Distribución del botón Ejemplo\n{example_layout()}',
    ]
    languages = {'.js': 'js', '.html': 'html', '.css': 'css', '.py': 'python', '.md': 'markdown'}
    sections.append('## Código fuente completo')
    sections += [
        f'### {path}\n{fenced(read(path), languages.get(Path(path).suffix, ""))}'
        for path in files if path not in ('AGENTS.md', 'asset/indice.js')
    ]
    return '\n\n'.join(section.strip() for section in sections) + '\n'


output = ROOT / 'dist' / 'contexto-ia-completo.md'
output.parent.mkdir(exist_ok=True)
text = build()
output.write_text(text, encoding='utf-8')
print(f'{output.relative_to(ROOT)}: {len(text) // 1000} mil caracteres (~{len(text) // 4000} mil tokens)')
~~~

### herramientas/empaquetar.py
~~~python
#!/usr/bin/env python3
"""Genera dist/planificador.html: todo en un solo fichero (para Canvas o para enviarlo)."""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent


def read(name):
    return (root / name).read_text(encoding='utf-8')


def quoted_scripts(text):
    return re.findall(r"'([^']+\.js)'", text)


index = read('js/indice.js')
base, app = index.split('app: [')
files = quoted_scripts(base) + quoted_scripts(read('asset/indice.js')) + quoted_scripts(app)

html = read('index.html')
html = html.replace('<link href="css/estilos.css" rel="stylesheet">', f'<style>\n{read("css/estilos.css")}</style>')
html = html.replace(
    '<script src="js/indice.js"></script>\n<script src="asset/indice.js"></script>\n<script src="js/cargador.js"></script>\n<script type="module">',
    '<script type="module">',
)
# Los scripts clásicos necesitan THREE, así que se ejecutan dentro del módulo, después de publicarlo
payload = json.dumps([read(name) for name in files]).replace('</', '<\\/')
html = html.replace(
    '    loadApp();\n',
    f'    for (const source of {payload}) {{\n'
    "        const script = document.createElement('script');\n"
    '        script.textContent = source;\n'
    '        document.body.appendChild(script);\n'
    '    }\n'
    '    startApp();\n',
)
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist' / 'planificador.html').write_text(html, encoding='utf-8')
print(f'dist/planificador.html: {len(files)} ficheros incrustados')
~~~

### herramientas/probar.js
~~~js
#!/usr/bin/env node
// Abre la web en Chrome sin ventana y comprueba que nada se ha roto. Uso: node herramientas/probar.js [captura.png]
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const CHECK = `(() => {
    const problems = [];
    const banner = document.getElementById('load-error');
    if (banner) problems.push(banner.textContent.trim());
    assetList().forEach((a) => {
        const [w, d, h] = a.size.map((v) => v / 100);
        try {
            if (!buildParametricFurnitureMesh({ archetype: a.type, w, d, h }).children.length) problems.push(a.type + ': no dibuja nada');
        } catch (e) { problems.push(a.type + ': ' + e.message); }
    });
    const ids = DEFAULT_CATALOG.map((c) => c.tplId);
    ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => problems.push('tplId repetido en catálogo: ' + id));
    loadLayoutData({ plan: { type: 'a12h' }, items: getPersonalizedExampleLayout() });
    STATE.placedItems.forEach((i) => {
        if (checkItemCollision(i)) problems.push('Ejemplo: choca "' + i.name + '"');
        if (getBlockedOpening(i)) problems.push('Ejemplo: "' + i.name + '" bloquea ' + getBlockedOpening(i).label);
    });
    return { muebles: assetList().length, catalogo: ids.length, ejemplo: STATE.placedItems.length, problems };
})()`;

(async () => {
    const port = 9300 + Math.floor(Math.random() * 500);
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'planificador-'));
    const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--window-size=1600,950', '--no-first-run', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
    let failed = true;
    try {
        let target;
        for (let i = 0; i < 80 && !target; i++) {
            await sleep(250);
            try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch (e) {}
        }
        const ws = new WebSocket(target.webSocketDebuggerUrl);
        await new Promise((r) => ws.addEventListener('open', r));
        let id = 0;
        const pending = new Map();
        const errors = [];
        ws.addEventListener('message', (event) => {
            const m = JSON.parse(event.data);
            if (m.id) return pending.get(m.id)(m.result);
            if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
            if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value || a.description).join(' '));
        });
        const send = (method, params = {}) => new Promise((resolve) => { pending.set(++id, resolve); ws.send(JSON.stringify({ id, method, params })); });
        await send('Runtime.enable');
        await send('Page.enable');
        await send('Page.navigate', { url: pathToFileURL(path.join(__dirname, '..', 'index.html')).href });
        // Espera a que la app arranque (Three.js llega de internet y puede tardar)
        const ready = "typeof STATE !== 'undefined' && !STATE.loading && STATE.placedItems.length > 0";
        for (let i = 0; i < 160 && !(await send('Runtime.evaluate', { expression: ready, returnByValue: true })).result?.value; i++) await sleep(250);
        await sleep(500);
        const { result, exceptionDetails } = await send('Runtime.evaluate', { expression: CHECK, returnByValue: true });
        if (exceptionDetails) errors.push(exceptionDetails.exception?.description || exceptionDetails.text);
        if (process.argv[2]) {
            await sleep(800);
            fs.writeFileSync(process.argv[2], Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));
        }
        const report = result?.value || { problems: [] };
        const problems = [...errors, ...report.problems];
        console.log(`Muebles: ${report.muebles} · Catálogo: ${report.catalogo} · Ejemplo: ${report.ejemplo}`);
        console.log(problems.length ? `FALLOS:\n- ${problems.join('\n- ')}` : 'TODO CORRECTO');
        failed = problems.length > 0;
    } finally {
        chrome.kill();
    }
    process.exit(failed ? 1 : 0);
})();
~~~

### index.html
~~~html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Zeta Avenue A-1-2-H — Planificador 3D + Presupuesto (AEDAS Homes)</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Fuente Inter -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <!-- Importmap para Three.js r164 + OrbitControls -->
    <script type="importmap">
        {
            "imports": {
                "three": "https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js",
                "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/"
            }
        }
    </script>
    <link href="css/estilos.css" rel="stylesheet">
</head>

<body class="bg-slate-950 text-slate-100 h-screen w-screen flex flex-col">

    <!-- =================================================================== -->
    <!-- BARRA SUPERIOR ULTRA-COMPACTA                                       -->
    <!-- =================================================================== -->
    <header
        class="z-30 bg-slate-900/95 border-b border-slate-800 px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2 backdrop-blur-md">
        <!-- Marca e info oficial del piso -->
        <div class="flex items-center gap-2">
            <div
                class="h-8 w-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center font-black text-white text-sm shadow-lg shadow-emerald-600/20">
                Z
            </div>
            <div>
                <div class="flex items-center gap-1.5">
                    <h1 id="plan-title" class="text-xs sm:text-sm font-extrabold tracking-tight text-white">Zeta Avenue
                        · A-1-2-H</h1>
                    <span id="plan-area-badge"
                        class="hidden md:inline-block text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        73,02 m² + 9,92 m² Terraza
                    </span>
                </div>
            </div>
        </div>

        <!-- Controles Compactos: Vistas (3D | 2D | P), Muros (Auto | ½ | Todo), VR, Cotas y Sol -->
        <div class="flex items-center gap-1.5 flex-wrap">
            <!-- Selector Vista Ultra-Compacto -->
            <div class="flex items-center bg-slate-950/90 p-0.5 rounded-xl border border-slate-800">
                <button data-view="orbit" title="Vista orbital 3D libre"
                    class="view-btn px-2 py-1 rounded-lg text-[11px] font-extrabold bg-indigo-600 text-white transition">
                    3D
                </button>
                <button data-view="top2d" title="Plano cenital 2D exacto"
                    class="view-btn px-2 py-1 rounded-lg text-[11px] font-bold text-slate-300 hover:text-white transition">
                    2D
                </button>
                <button data-view="person"
                    title="Paseo en primera persona (1,68 m - usa WASD / Flechas y arrastra para mirar)"
                    class="view-btn px-2 py-1 rounded-lg text-[11px] font-bold text-slate-300 hover:text-white transition">
                    P
                </button>
            </div>

            <!-- Selector Compacto de Corte de Muros -->
            <div class="flex items-center bg-slate-950/90 p-0.5 rounded-xl border border-slate-800"
                title="Altura de visualización de paredes">
                <span class="text-[10px] text-slate-400 pl-1.5 pr-1 hidden sm:inline">Muros:</span>
                <button data-wall="0.90" title="Corte bajo (0,90 m) para máxima visibilidad"
                    class="wall-btn px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-300 hover:text-white transition">
                    Auto
                </button>
                <button data-wall="1.40" title="Media altura (1,40 m)"
                    class="wall-btn px-2 py-1 rounded-lg text-[11px] font-bold bg-emerald-600 text-white transition">
                    ½
                </button>
                <button data-wall="2.50" title="Altura completa hasta techo (2,50 m)"
                    class="wall-btn px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-300 hover:text-white transition">
                    Todo
                </button>
            </div>

            <!-- Botón Zona VR 2,00 x 2,00 m -->
            <button id="btn-toggle-vr"
                title="Mostrar/ocultar área de juego Realidad Virtual (2,00 × 2,00 m) en el salón"
                class="px-2 py-1 rounded-xl text-[11px] font-bold bg-emerald-600/25 text-emerald-200 border border-emerald-500/40 hover:bg-emerald-600/40 transition flex items-center gap-1">
                <span>🥽 VR</span>
                <span id="vr-status-dot" class="h-2 w-2 rounded-full bg-emerald-400"></span>
            </button>

            <!-- Botón Cotas -->
            <button id="btn-toggle-dims" title="Mostrar/ocultar cotas oficiales del plano"
                class="px-2 py-1 rounded-xl text-[11px] font-semibold bg-indigo-600/25 text-indigo-200 border border-indigo-500/40 hover:bg-indigo-600/40 transition">
                📏
            </button>

            <!-- Luz solar Málaga compacta -->
            <div class="hidden xl:flex items-center gap-1 bg-slate-950/80 px-2 py-1 rounded-xl border border-slate-800"
                title="Hora solar en Málaga (orientación real según la brújula del plano)">
                <span class="text-[11px]">☀️</span>
                <input id="sun-slider" type="range" min="8" max="20" step="0.25" value="13.5"
                    class="w-16 accent-amber-400 cursor-pointer">
                <span id="sun-label" class="text-[10px] font-mono text-amber-300 w-9">13:30</span>
            </div>
        </div>

        <!-- Proyecto, Ejemplo, Vacío y Resumen Compra -->
        <div class="flex items-center gap-1.5 flex-wrap">
            <button id="btn-undo" title="Deshacer (Ctrl/Cmd + Z)"
                class="px-2 py-1.5 rounded-xl text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition">↶</button>
            <button id="btn-save-project" title="Guardar proyecto completo (.json)"
                class="px-2 py-1.5 rounded-xl text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition">💾
                Guardar</button>
            <button id="btn-load-project" title="Cargar proyecto (.json)"
                class="px-2 py-1.5 rounded-xl text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition">📂
                Cargar</button>
            <input type="file" id="input-load-project" accept=".json,application/json" class="hidden">
            <button id="btn-new-project" title="Empezar otra vivienda desde cero (calcar plano o importar JSON)"
                class="px-2 py-1.5 rounded-xl text-[11px] font-bold bg-amber-600/80 hover:bg-amber-500 text-white transition">Nuevo
                proyecto</button>
            <button id="btn-preset-example"
                title="Cargar vuestra distribución personalizada por defecto (2 despachos, cama 180+tocador, chaise ventana+TV 75+VR, breakfast+airfryer+escurridor y terraza con huerto)"
                class="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow transition">
                Ejemplo
            </button>
            <button id="btn-clear-furniture"
                title="Dejar el piso vacío (solo cocina, baños y armarios empotrados incluidos en obra)"
                class="px-3 py-1.5 rounded-xl text-[11px] font-semibold bg-slate-800 hover:bg-rose-900/70 text-slate-200 hover:text-rose-200 border border-slate-700 transition">
                Vacío
            </button>
            <button id="btn-open-summary-top" title="Ver lista final de compra, enlaces y suma total (€)"
                class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow transition flex items-center gap-1">
                <span>🛒</span>
                <span id="header-total-badge" class="font-mono">0 €</span>
            </button>
        </div>
    </header>

    <!-- =================================================================== -->
    <!-- CONTENEDOR PRINCIPAL: VISOR 3D + PANEL LATERAL                      -->
    <!-- =================================================================== -->
    <div class="flex-1 flex flex-col lg:flex-row overflow-hidden relative">

        <!-- ÁREA DEL LIENZO 3D -->
        <main id="viewport-container"
            class="relative flex-1 min-w-0 min-h-0 h-[54vh] lg:h-full bg-slate-900 overflow-hidden">
            <!-- Barra flotante superior: Saltos rápidos por estancia -->
            <div
                class="absolute top-2 left-2 right-2 z-20 flex items-center justify-between gap-2 pointer-events-none flex-wrap">
                <div id="room-focus-bar"
                    class="pointer-events-auto flex items-center gap-1 bg-slate-950/75 backdrop-blur-md p-1 rounded-xl border border-white/10 overflow-x-auto max-w-full">
                </div>

                <div
                    class="pointer-events-auto flex items-center gap-1.5 bg-slate-950/75 backdrop-blur-md px-2 py-1 rounded-xl border border-white/10 text-[10px]">
                    <label class="flex items-center gap-1 cursor-pointer text-slate-200 font-medium">
                        <input id="chk-snap" type="checkbox" checked class="accent-emerald-500 rounded">
                        <span>Imán 5cm</span>
                    </label>
                    <span class="text-slate-600">|</span>
                    <label class="flex items-center gap-1 cursor-pointer text-slate-200 font-medium">
                        <input id="chk-labels" type="checkbox" checked class="accent-indigo-500 rounded">
                        <span>Etiquetas</span>
                    </label>
                </div>

                <!-- Pintura por estancia -->
                <div class="w-full flex">
                    <div
                        class="pointer-events-auto relative flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded-xl border border-white/10 text-[11px]">
                        <span title="Pintar paredes (elige estancia o haz clic sobre ella)">🎨</span>
                        <select id="paint-room-select"
                            class="bg-slate-900 border border-slate-700 rounded-lg px-1.5 py-0.5 text-slate-100 focus:outline-none"></select>
                        <button id="btn-paint-swatch" title="Color actual de las paredes: pulsa para cambiarlo"
                            class="flex items-center gap-1.5 px-1.5 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700">
                            <span id="paint-swatch-dot" class="h-4 w-4 rounded-md border border-white/40"></span>
                            <span id="paint-swatch-name" class="text-slate-200 font-semibold">Blanco roto</span>
                        </button>
                        <div id="paint-popover"
                            class="hidden absolute top-full left-0 mt-1 w-64 rounded-2xl bg-slate-950/95 border border-indigo-500/50 shadow-2xl p-2.5 space-y-2">
                            <div id="paint-palette" class="grid grid-cols-6 gap-1.5"></div>
                            <label
                                class="flex items-center justify-between gap-2 bg-slate-900 rounded-lg px-2 py-1 border border-slate-800">
                                <span class="text-slate-300">Color libre</span>
                                <input id="paint-custom" type="color" value="#f7f5f0"
                                    class="h-6 w-10 bg-transparent border-0 cursor-pointer">
                            </label>
                            <div class="grid grid-cols-2 gap-1.5">
                                <button id="btn-paint-reset"
                                    class="py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold">Restablecer
                                    blanco</button>
                                <button id="btn-paint-all"
                                    class="py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold">Toda
                                    la casa</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="legacy-banner"
                class="hidden absolute bottom-3 right-3 z-20 max-w-xs rounded-2xl bg-slate-950/95 border border-amber-500/50 p-3 text-[11px] text-slate-200 shadow-2xl space-y-2">
                <p>Tienes una distribución guardada de la versión anterior.</p>
                <div class="flex gap-1.5">
                    <button id="btn-legacy-restore"
                        class="px-2 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold">Recuperarla</button>
                    <button id="btn-legacy-dismiss" class="px-2 py-1 rounded-lg bg-slate-800 text-slate-300">Quedarme
                        con la nueva</button>
                </div>
            </div>

            <!-- Banner de ayuda en Modo Primera Persona (P) -->
            <div id="person-hud"
                class="hidden pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 rounded-xl bg-indigo-950/90 border border-indigo-400/40 text-[11px] text-indigo-100 font-semibold shadow-lg">
                🚶 Modo Persona (1,68 m): Usa <kbd class="px-1 bg-indigo-800 rounded">WASD</kbd> o <kbd
                    class="px-1 bg-indigo-800 rounded">Flechas</kbd> para caminar y arrastra el ratón para mirar
            </div>

            <!-- Capas HTML para etiquetas de estancias y cotas de paso -->
            <div id="overlay-labels" class="pointer-events-none absolute inset-0 overflow-hidden z-10"></div>
            <div id="overlay-clearances" class="pointer-events-none absolute inset-0 overflow-hidden z-10"></div>

            <!-- INSPECTOR FLOTANTE DEL MUEBLE SELECCIONADO (CON PRECIO, LINK, LADO CHAISE Y ALTURA Y) -->
            <div id="inspector-panel"
                class="hidden absolute bottom-3 left-3 z-20 w-80 sm:w-96 max-w-[calc(100%-1.5rem)] rounded-2xl bg-slate-950/95 backdrop-blur-xl border border-indigo-500/50 shadow-2xl p-3 text-xs">
                <div class="flex items-start justify-between gap-2 mb-2">
                    <div class="min-w-0 flex-1">
                        <input id="insp-name-input" type="text"
                            class="w-full bg-transparent font-bold text-white text-sm leading-tight border-b border-transparent focus:border-indigo-400 focus:outline-none truncate"
                            value="Mueble">
                        <p id="insp-status" class="text-[11px] text-emerald-400 font-medium mt-0.5">✓ Ubicación libre
                        </p>
                    </div>
                    <button id="btn-insp-close"
                        class="h-6 w-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold shrink-0">✕</button>
                </div>

                <!-- Botón especial para invertir lado Chaise Longue (solo visible si es chaise) -->
                <div id="insp-chaise-row" class="hidden mb-2">
                    <button id="btn-flip-chaise"
                        class="w-full py-1.5 px-2.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-400/40 text-indigo-200 font-bold text-[11px] transition flex items-center justify-center gap-1.5">
                        <span>↔ Cambiar lado del Chaise Longue</span>
                        <span id="chaise-side-label"
                            class="px-1.5 py-0.2 rounded bg-indigo-500/30 text-[10px]">Derecha</span>
                    </button>
                    <button id="btn-mirror-side"
                        class="hidden w-full mt-1 py-1.5 px-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-[11px] transition">↔
                        Cambiar lado del Chaise Longue</button>
                </div>

                <!-- Rotación rápida -->
                <div class="mb-2 bg-slate-900/80 rounded-xl p-1.5 border border-slate-800">
                    <div class="flex items-center justify-between mb-1 px-1">
                        <span class="text-[10px] text-slate-400 font-medium">Rotación (tecla <kbd
                                class="text-indigo-300">R</kbd>)</span>
                        <span id="insp-rot-val" class="font-mono font-bold text-indigo-300">0°</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <button id="btn-rot-m45"
                            class="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold">-45°</button>
                        <input id="insp-rot-slider" type="range" min="0" max="359" step="1" value="0"
                            class="flex-1 accent-indigo-500 cursor-pointer">
                        <button id="btn-rot-p45"
                            class="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold">+45°</button>
                        <button id="btn-rot-p90"
                            class="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold">+90°</button>
                    </div>
                </div>

                <!-- Dimensiones editables (Ancho, Fondo, Alto, Elevación Suelo/Encimera) en cm -->
                <div class="grid grid-cols-4 gap-1.5 mb-2">
                    <div class="bg-slate-900/80 rounded-xl p-1.5 border border-slate-800">
                        <label class="block text-[9px] text-slate-400">Ancho cm</label>
                        <input id="insp-w" type="number" min="10" max="600" step="1"
                            class="w-full bg-transparent font-mono font-bold text-white focus:outline-none">
                    </div>
                    <div class="bg-slate-900/80 rounded-xl p-1.5 border border-slate-800">
                        <label class="block text-[9px] text-slate-400">Fondo cm</label>
                        <input id="insp-d" type="number" min="5" max="600" step="1"
                            class="w-full bg-transparent font-mono font-bold text-white focus:outline-none">
                    </div>
                    <div class="bg-slate-900/80 rounded-xl p-1.5 border border-slate-800">
                        <label class="block text-[9px] text-slate-400">Alto cm</label>
                        <input id="insp-h" type="number" min="2" max="250" step="1"
                            class="w-full bg-transparent font-mono font-bold text-white focus:outline-none">
                    </div>
                    <div class="bg-slate-900/80 rounded-xl p-1.5 border border-slate-800"
                        title="0 cm = suelo | 90 cm = sobre encimera/isla">
                        <label class="block text-[9px] text-amber-300">Base Y cm</label>
                        <input id="insp-y" type="number" min="0" max="210" step="5"
                            class="w-full bg-transparent font-mono font-bold text-amber-200 focus:outline-none">
                    </div>
                </div>

                <!-- Precio (€) y Enlace de Compra -->
                <div class="grid grid-cols-3 gap-1.5 mb-2">
                    <div class="bg-slate-900/80 rounded-xl p-1.5 border border-slate-800">
                        <label class="block text-[9px] text-emerald-400 font-semibold">Precio (€)</label>
                        <input id="insp-price" type="number" min="0" step="0.01" placeholder="0"
                            class="w-full bg-transparent font-mono font-bold text-emerald-300 focus:outline-none">
                    </div>
                    <div
                        class="col-span-2 bg-slate-900/80 rounded-xl p-1.5 border border-slate-800 flex items-center gap-1">
                        <div class="flex-1 min-w-0">
                            <label class="block text-[9px] text-sky-400 font-semibold">Link tienda (URL)</label>
                            <input id="insp-url" type="url" placeholder="https://..."
                                class="w-full bg-transparent text-[11px] text-sky-200 focus:outline-none truncate">
                        </div>
                        <a id="insp-open-url" href="#" target="_blank" rel="noopener noreferrer"
                            title="Abrir enlace de tienda"
                            class="hidden px-2 py-1 rounded-lg bg-sky-600/30 hover:bg-sky-600 text-sky-200 hover:text-white text-[10px] font-bold">🔗</a>
                    </div>
                </div>

                <!-- Color y Acciones -->
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5 bg-slate-900/80 px-2 py-1 rounded-xl border border-slate-800">
                        <label for="insp-color" class="text-[10px] text-slate-300">Color:</label>
                        <input id="insp-color" type="color"
                            class="h-5 w-6 rounded cursor-pointer bg-transparent border-0">
                    </div>

                    <div class="flex items-center gap-1.5">
                        <button id="btn-insp-dup"
                            class="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold border border-slate-700 transition">
                            Duplicar
                        </button>
                        <button id="btn-insp-del"
                            class="px-2.5 py-1 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold shadow transition">
                            Quitar
                        </button>
                    </div>
                </div>
            </div>

            <!-- Botón flotante para contraer / expandir el panel lateral derecho -->
            <button id="btn-toggle-panel" title="Ocultar panel lateral"
                class="absolute z-20 bottom-2 right-2 lg:bottom-auto lg:right-0 lg:top-1/2 lg:-translate-y-1/2 px-2.5 py-1.5 lg:px-1.5 lg:py-5 rounded-xl lg:rounded-r-none lg:rounded-l-xl bg-slate-950/90 hover:bg-indigo-600 text-slate-200 hover:text-white border border-slate-700 lg:border-r-0 shadow-xl backdrop-blur-md text-xs font-bold transition flex items-center gap-1">
                <span id="panel-toggle-icon">❯</span>
                <span id="panel-toggle-text" class="lg:hidden text-[11px]">Ocultar panel</span>
            </button>

            <!-- Toast notificación -->
            <div id="toast"
                class="pointer-events-none fixed top-14 left-1/2 -translate-x-1/2 z-50 opacity-0 -translate-y-2 transition-all duration-300 px-4 py-2 rounded-xl bg-slate-900/95 border border-emerald-400/40 text-white text-xs font-semibold shadow-2xl">
                Listo
            </div>
        </main>

        <!-- =============================================================== -->
        <!-- PANEL LATERAL DERECHO: LISTA/€, +MUEBLE IA, CATÁLOGO Y OBRA     -->
        <!-- =============================================================== -->

        <aside id="side-panel"
            class="w-full lg:w-[420px] xl:w-[450px] h-[46vh] lg:h-full bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col z-20">

            <!-- Pestañas de Navegación -->
            <div class="grid grid-cols-3 gap-1 p-1.5 bg-slate-950/90 border-b border-slate-800">
                <button data-tab="active"
                    class="side-tab py-2 px-1 rounded-xl text-[11px] font-bold bg-indigo-600 text-white transition text-center">
                    🛒 Lista / € <span id="active-count-badge"
                        class="ml-0.5 px-1.5 py-0.2 rounded-full bg-white/20 text-[10px]">0</span>
                </button>
                <button data-tab="creator"
                    class="side-tab py-2 px-1 rounded-xl text-[11px] font-semibold text-emerald-300 hover:bg-slate-800 transition text-center">
                    ✨ + Mueble
                </button>
                <button data-tab="catalog"
                    class="side-tab py-2 px-1 rounded-xl text-[11px] font-semibold text-slate-300 hover:bg-slate-800 transition text-center">
                    📚 Catálogo
                </button>
            </div>

            <!-- PESTAÑA 1: LISTA DE COMPRA EN EL PLANO, LINKS Y PRESUPUESTO TOTAL -->
            <div id="tab-active" class="tab-pane flex-1 flex flex-col overflow-hidden">
                <div
                    class="px-3 py-2 bg-slate-950/50 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Muebles colocados (edita precio € y link)</span>
                    <span id="priced-count-label" class="text-emerald-300 font-medium">0 con precio</span>
                </div>

                <div id="active-furniture-list" class="flex-1 overflow-y-auto p-2.5 space-y-2"></div>

                <!-- Pie fijo con SUMA TOTAL DEL PRESUPUESTO y botón de Resumen Final -->
                <div class="p-3 bg-slate-950 border-t border-slate-800 space-y-2">
                    <div class="flex items-center justify-between">
                        <div>
                            <div class="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Presupuesto Total
                                Sumado</div>
                            <div id="links-ready-label" class="text-[10px] text-sky-400">0 enlaces guardados</div>
                        </div>
                        <div id="total-budget-display"
                            class="text-lg sm:text-xl font-extrabold font-mono text-emerald-400">
                            0,00 €
                        </div>
                    </div>
                    <button id="btn-open-summary"
                        class="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/20 transition flex items-center justify-center gap-1.5">
                        <span>📋</span>
                        <span>Ver Tabla Final de Compra / Exportar</span>
                    </button>
                </div>
            </div>

            <!-- PESTAÑA 2: CREADOR INTELIGENTE DE MUEBLES (IA GEMINI + MANUAL CON PRECIO Y LINK) -->
            <div id="tab-creator" class="tab-pane hidden flex-1 overflow-y-auto p-3 space-y-3 text-xs">
                <div
                    class="rounded-2xl bg-gradient-to-br from-emerald-950/80 to-slate-950 border border-emerald-500/40 p-3 space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="font-bold text-emerald-300 flex items-center gap-1.5">🧠 Creador inteligente de
                            muebles</span>
                        <span id="ai-mode-badge"
                            class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-200">Analizador
                            local</span>
                    </div>
                    <p class="text-[11px] text-slate-300 leading-snug">
                        Pega la ficha del producto (Conforama, Amazon, IKEA…) con su enlace y, si puedes, añade la foto.
                    </p>
                    <textarea id="smart-prompt" rows="4"
                        placeholder="Ej: Aparador Oslo roble, 3 puertas y 2 cajones, patas negras&#10;Ancho: 180 cm / Fondo: 40 cm / Alto: 75 cm&#10;199,99 €&#10;https://..."
                        class="w-full rounded-xl bg-slate-950/95 border border-slate-700 p-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"></textarea>
                    <div id="photo-drop"
                        class="flex items-center gap-2 rounded-xl border border-dashed border-slate-600 bg-slate-950/70 p-2 cursor-pointer">
                        <img id="smart-image-preview" alt="Foto del mueble"
                            class="hidden h-14 w-14 object-contain rounded-lg bg-white">
                        <span class="flex-1 text-[11px] text-slate-400">📷 Foto del mueble: clic, arrastra o pega
                            (Ctrl/Cmd + V)</span>
                        <button id="btn-image-clear"
                            class="hidden px-2 py-1 rounded-lg bg-slate-800 text-slate-300">✕</button>
                        <input id="smart-image" type="file" accept="image/*" class="hidden">
                    </div>
                    <div class="grid grid-cols-2 gap-1.5">
                        <button id="btn-local-parse"
                            class="py-1.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition">
                            🔍 Analizar y previsualizar
                        </button>
                        <button id="btn-ai-parse"
                            class="py-1.5 px-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition">
                            ✨ Modelar con IA (foto)
                        </button>
                    </div>
                    <details class="rounded-xl bg-slate-950/70 border border-slate-800 p-2">
                        <summary class="cursor-pointer text-[11px] font-semibold text-sky-300">Sin clave API: usar
                            cualquier chat de IA (gratis)</summary>
                        <div class="space-y-1.5 pt-2 text-[11px] text-slate-300">
                            <p>1) Copia el encargo. 2) Pégalo en Gemini / ChatGPT / Claude junto con la foto. 3) Pega
                                aquí el JSON que te devuelva.</p>
                            <button id="btn-copy-ai-prompt"
                                class="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold">📋
                                Copiar encargo para la IA</button>
                            <textarea id="ai-json" rows="3" placeholder='{"name": "...", "parts": [...]}'
                                class="w-full rounded-lg bg-slate-900 border border-slate-700 p-1.5 font-mono text-[10px] text-white"></textarea>
                            <button id="btn-load-ai-json"
                                class="w-full py-1.5 rounded-lg bg-sky-700 hover:bg-sky-600 text-white font-bold">Cargar
                                respuesta en la vista previa</button>
                        </div>
                    </details>
                    <details class="rounded-xl bg-slate-950/70 border border-slate-800 p-2">
                        <summary class="cursor-pointer text-[11px] font-semibold text-slate-300">Configurar IA directa
                            (opcional, clave Gemini)</summary>
                        <div class="space-y-1.5 pt-2 text-[11px] text-slate-400">
                            <input id="ai-key" type="password" autocomplete="off"
                                placeholder="Pega tu clave de Google AI Studio"
                                class="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1 text-white">
                            <input id="ai-model" type="text" placeholder="Modelo (por defecto gemini-3.8-flash)"
                                class="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1 text-white">
                            <div class="grid grid-cols-2 gap-1.5">
                                <button id="btn-ai-key-save"
                                    class="py-1 rounded-lg bg-emerald-700 text-white font-semibold">Guardar
                                    clave</button>
                                <button id="btn-ai-key-clear" class="py-1 rounded-lg bg-slate-800 text-slate-300">Borrar
                                    clave</button>
                            </div>
                            <p>La clave se queda solo en este navegador; no se incluye en el proyecto .json.</p>
                        </div>
                    </details>
                </div>

                <!-- Vista previa de lo interpretado -->
                <div class="rounded-2xl bg-slate-950/80 border border-slate-800 p-2 space-y-1.5">
                    <div class="flex items-center justify-between px-1">
                        <h3 class="font-bold text-white text-xs">Vista previa 3D (así se añadirá)</h3>
                        <label id="parts-toggle-row"
                            class="hidden items-center gap-1 text-[10px] text-indigo-200 cursor-pointer">
                            <input id="chk-use-parts" type="checkbox" checked class="accent-indigo-500"> Modelo por
                            piezas de la IA
                        </label>
                    </div>
                    <canvas id="preview-canvas" style="height:190px" class="w-full rounded-xl bg-slate-900"></canvas>
                    <div id="interpret-summary" class="flex flex-wrap gap-1 px-1 text-[10px]"></div>
                </div>

                <!-- Campos detallados editables para ajustar o crear directamente -->
                <div class="rounded-2xl bg-slate-950/80 border border-slate-800 p-3 space-y-2.5">
                    <h3 class="font-bold text-white text-xs">Ficha del Mueble (Medidas, Forma, Link y €)</h3>

                    <div class="grid grid-cols-2 gap-2">
                        <div class="col-span-2">
                            <label class="block text-[10px] text-slate-400 mb-0.5">Nombre / Modelo</label>
                            <input id="new-name" type="text" placeholder="Ej: Sofá Chaise Longue Kave"
                                value="Mueble Personalizado"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-medium focus:outline-none focus:border-indigo-500">
                        </div>

                        <div>
                            <label class="block text-[10px] text-slate-400 mb-0.5">Forma / Tipo 3D</label>
                            <select id="new-archetype"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-white focus:outline-none"></select>
                        </div>

                        <div>
                            <label class="block text-[10px] text-slate-400 mb-0.5">Estancia destino</label>
                            <select id="new-room"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-white focus:outline-none"></select>
                        </div>
                    </div>

                    <!-- Medidas en cm + Altura base -->
                    <div class="grid grid-cols-4 gap-1.5">
                        <div>
                            <label class="block text-[10px] text-slate-400 mb-0.5">Ancho cm</label>
                            <input id="new-w" type="number" min="10" max="600" value="255"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 font-mono text-white">
                        </div>
                        <div>
                            <label class="block text-[10px] text-slate-400 mb-0.5">Fondo cm</label>
                            <input id="new-d" type="number" min="2" max="600" value="155"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 font-mono text-white">
                        </div>
                        <div>
                            <label class="block text-[10px] text-slate-400 mb-0.5">Alto cm</label>
                            <input id="new-h" type="number" min="1" max="250" value="86"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 font-mono text-white">
                        </div>
                        <div>
                            <label class="block text-[10px] text-amber-300 mb-0.5">Base Y cm</label>
                            <select id="new-y"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-1 py-1.5 font-mono text-amber-200">
                                <option value="0">0 (Suelo)</option>
                                <option value="90">90 (Isla/Enc.)</option>
                                <option value="75">75 (Mesa)</option>
                                <option value="65">65 (Pared TV)</option>
                                <option value="85">85 (Pared)</option>
                            </select>
                        </div>
                    </div>

                    <!-- Detalles de forma -->
                    <div class="grid grid-cols-5 gap-1.5">
                        <div><label class="block text-[10px] text-slate-400 mb-0.5">Cajones</label><input
                                id="new-drawers" type="number" min="0" max="12" placeholder="-"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-1.5 py-1 font-mono text-white">
                        </div>
                        <div><label class="block text-[10px] text-slate-400 mb-0.5">Puertas</label><input id="new-doors"
                                type="number" min="0" max="8" placeholder="-"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-1.5 py-1 font-mono text-white">
                        </div>
                        <div><label class="block text-[10px] text-slate-400 mb-0.5">Baldas</label><input
                                id="new-shelves" type="number" min="0" max="10" placeholder="-"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-1.5 py-1 font-mono text-white">
                        </div>
                        <div><label class="block text-[10px] text-slate-400 mb-0.5">Plazas</label><input id="new-seats"
                                type="number" min="0" max="6" placeholder="-"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-1.5 py-1 font-mono text-white">
                        </div>
                        <div><label class="block text-[10px] text-slate-400 mb-0.5">Patas</label><select id="new-legs"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-1 py-1 text-white">
                                <option value="">Auto</option>
                                <option value="wood">Madera</option>
                                <option value="metal">Metal</option>
                                <option value="none">Sin patas</option>
                            </select></div>
                    </div>

                    <!-- Precio, Enlace y Color -->
                    <div class="grid grid-cols-3 gap-2">
                        <div>
                            <label class="block text-[10px] text-emerald-400 font-semibold mb-0.5">Precio (€)</label>
                            <input id="new-price" type="number" min="0" step="0.01" placeholder="Ej: 899"
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 font-mono text-emerald-300">
                        </div>
                        <div class="col-span-2">
                            <label class="block text-[10px] text-sky-400 font-semibold mb-0.5">Enlace donde
                                comprarlo</label>
                            <input id="new-url" type="url" placeholder="https://www.ikea.com/..."
                                class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-sky-200">
                        </div>
                    </div>

                    <div class="flex items-center justify-between gap-2 pt-1">
                        <div
                            class="flex items-center gap-2 bg-slate-900 px-2.5 py-1.5 rounded-xl border border-slate-800">
                            <label class="text-[11px] text-slate-300">Color:</label>
                            <input id="new-color" type="color" value="#cfc8bc"
                                class="h-6 w-8 rounded cursor-pointer bg-transparent border-0">
                        </div>
                        <button id="btn-manual-create-place"
                            class="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow transition">
                            ➕ Incorporar al Plano Ahora
                        </button>
                    </div>
                </div>
            </div>

            <!-- PESTAÑA 3: CATÁLOGO DE MUEBLES RÁPIDOS -->
            <div id="tab-catalog" class="tab-pane hidden flex-1 overflow-y-auto p-3 space-y-2.5">
                <div class="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800 space-y-2">
                    <div class="flex items-center justify-between gap-2">
                        <label class="text-[11px] font-semibold text-slate-300 whitespace-nowrap">Meter en:</label>
                        <select id="spawn-room-select"
                            class="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-emerald-300 font-semibold focus:outline-none"></select>
                    </div>
                    <input id="catalog-search" type="search" placeholder="Buscar mueble (ej: lámpara, baño, cuna…)"
                        class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500">
                    <div class="flex flex-wrap items-center gap-1">
                        <button data-cat="Todos"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-bold bg-indigo-600 text-white whitespace-nowrap">Todos</button>
                        <button data-cat="Salón"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Salón/TV</button>
                        <button data-cat="Dormitorio"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Dormitorio</button>
                        <button data-cat="Cocina"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Breakfast/Cocina</button>
                        <button data-cat="Baño"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Baño</button>
                        <button data-cat="Despacho"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Teletrabajo</button>
                        <button data-cat="Comedor"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Comedor
                            (Opc.)</button>
                        <button data-cat="Terraza"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Terraza/Huerto</button>
                        <button data-cat="Entrada"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Entrada</button>
                        <button data-cat="Limpieza"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Limpieza</button>
                        <button data-cat="Clima"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Clima</button>
                        <button data-cat="Tecnología"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Tecnología</button>
                        <button data-cat="Decoración"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Decoración/Luz</button>
                        <button data-cat="Infantil"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Infantil</button>
                        <button data-cat="Mascotas"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Mascotas</button>
                        <button data-cat="Deporte"
                            class="cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">Deporte</button>
                    </div>
                </div>
                <div id="catalog-grid" class="space-y-1.5"></div>
            </div>

        </aside>
    </div>

    <!-- =================================================================== -->
    <!-- MODAL RESUMEN FINAL DE COMPRA, ENLACES, CSV Y COPIA DE SEGURIDAD    -->
    <!-- =================================================================== -->
    <div id="summary-modal"
        class="hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
        <div
            class="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden">
            <div class="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <div>
                    <h2 id="summary-title" class="text-base font-extrabold text-white">🛒 Lista Final de Muebles
                        Elegidos — Zeta Avenue A-1-2-H</h2>
                    <p class="text-xs text-slate-400">Resumen con medidas verificadas en el plano, enlaces de compra y
                        presupuesto total</p>
                </div>
                <button id="btn-close-summary"
                    class="h-8 w-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold">✕</button>
            </div>

            <div class="flex-1 overflow-y-auto p-4">
                <div class="overflow-x-auto rounded-xl border border-slate-800">
                    <table class="w-full text-left text-xs">
                        <thead class="bg-slate-950 text-slate-300 uppercase text-[10px]">
                            <tr>
                                <th class="py-2.5 px-3">Mueble</th>
                                <th class="py-2.5 px-3">Estancia</th>
                                <th class="py-2.5 px-3">Medidas (cm)</th>
                                <th class="py-2.5 px-3">Enlace de Compra</th>
                                <th class="py-2.5 px-3 text-right">Precio (€)</th>
                            </tr>
                        </thead>
                        <tbody id="summary-table-body" class="divide-y divide-slate-800 bg-slate-900/60"></tbody>
                        <tfoot class="bg-slate-950 font-bold text-sm">
                            <tr>
                                <td colspan="4" class="py-3 px-3 text-right text-slate-300">TOTAL PRESUPUESTO MUEBLES:
                                </td>
                                <td id="summary-modal-total"
                                    class="py-3 px-3 text-right font-mono text-emerald-400 text-base">0,00 €</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>

            <div
                class="px-5 py-3 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-2">
                    <button id="btn-backup-json"
                        class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold transition">
                        💾 Guardar Proyecto (.json)
                    </button>
                    <input type="file" id="input-restore-json" accept=".json" class="hidden">
                    <button id="btn-restore-json"
                        class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold transition">
                        📂 Cargar Proyecto (.json)
                    </button>
                </div>
                <div class="flex items-center gap-2">
                    <button id="btn-copy-shopping-list"
                        class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition">
                        📋 Copiar Lista
                    </button>
                    <button id="btn-download-csv"
                        class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition">
                        📊 Descargar Excel (.CSV)
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- =================================================================== -->
    <!-- MODAL NUEVO PROYECTO                                                -->
    <!-- =================================================================== -->
    <div id="new-project-modal"
        class="hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3">
        <div
            class="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-4 space-y-3 text-xs">
            <div class="flex items-center justify-between">
                <h2 class="text-base font-extrabold text-white">Nuevo proyecto (vivienda vacía)</h2>
                <button id="btn-close-new"
                    class="h-8 w-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold">✕</button>
            </div>
            <p class="text-slate-400">Se conservan catálogo, creador de muebles, pintura y presupuesto. Guarda antes tu
                proyecto actual (💾) si quieres archivarlo; el botón ↶ también lo recupera.</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button id="btn-new-trace"
                    class="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-left">✏️ Calcar un
                    plano 2D<div class="font-normal text-[11px] text-indigo-100">Sube la imagen, calibra y dibuja
                        estancias</div></button>
                <button id="btn-new-edit"
                    class="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-left">🛠️ Editar
                    plano actual<div class="font-normal text-[11px] text-slate-400">Solo proyectos propios</div>
                </button>
                <button id="btn-new-a12h"
                    class="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-left">🏠 Zeta
                    A-1-2-H vacía<div class="font-normal text-[11px] text-slate-400">Vuelve a vuestro piso sin muebles
                    </div></button>
            </div>
            <div class="rounded-xl bg-slate-950/70 border border-slate-800 p-3 space-y-2">
                <h3 class="font-bold text-white">📄 Importar plano JSON</h3>
                <p class="text-slate-400">Pídeme en el chat: «convierte este PDF al formato de la plantilla» y pega aquí
                    el resultado.</p>
                <textarea id="plan-json" rows="6"
                    placeholder='{"format":"planner3d-plan","rooms":[...],"openings":[...]}'
                    class="w-full rounded-lg bg-slate-900 border border-slate-700 p-2 font-mono text-[10px] text-white"></textarea>
                <div class="flex flex-wrap gap-1.5">
                    <button id="btn-plan-import"
                        class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold">Crear
                        desde este JSON</button>
                    <button id="btn-plan-file"
                        class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-semibold">📂 Elegir archivo
                        .json</button>
                    <button id="btn-plan-template"
                        class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-semibold">⬇️ Descargar
                        plantilla</button>
                    <button id="btn-plan-template-show"
                        class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-semibold">Ver ejemplo
                        aquí</button>
                    <input type="file" id="input-plan-file" accept=".json,application/json" class="hidden">
                </div>
            </div>
        </div>
    </div>

    <!-- =================================================================== -->
    <!-- EDITOR / CALCO DE PLANO 2D                                          -->
    <!-- =================================================================== -->
    <div id="editor-modal" class="hidden fixed inset-0 z-50 bg-slate-950 flex flex-col text-xs">
        <div class="flex flex-wrap items-center gap-1.5 p-2 border-b border-slate-800 bg-slate-900">
            <input id="ed-name" type="text" value="Nueva vivienda"
                class="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-white w-40">
            <button id="ed-btn-image" class="px-2 py-1 rounded-lg bg-slate-800 text-slate-200 font-semibold">🖼️ Imagen
                del plano</button>
            <input type="file" id="ed-image" accept="image/*" class="hidden">
            <label class="flex items-center gap-1 text-slate-400">Opacidad <input id="ed-opacity" type="range" min="0.1"
                    max="1" step="0.05" value="0.5" class="w-20"></label>
            <span class="text-slate-600">|</span>
            <button data-tool="pan" class="ed-tool px-2 py-1 rounded-lg bg-slate-800 text-slate-200">✋ Mover</button>
            <button data-tool="calib" class="ed-tool px-2 py-1 rounded-lg bg-slate-800 text-slate-200">📐
                Calibrar</button>
            <input id="ed-calib-m" type="number" min="0.1" step="0.01" value="3"
                title="Longitud real de la línea de referencia (m)"
                class="w-16 bg-slate-950 border border-slate-700 rounded-lg px-1.5 py-1 text-amber-200">
            <span class="text-slate-400">m</span>
            <button data-tool="room" class="ed-tool px-2 py-1 rounded-lg bg-slate-800 text-slate-200">⬛
                Habitación</button>
            <input id="ed-room-name" type="text" placeholder="Nombre (Salón…)"
                class="w-32 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-white">
            <select id="ed-room-type" class="bg-slate-950 border border-slate-700 rounded-lg px-1 py-1 text-white">
                <option value="interior">Interior</option>
                <option value="bath">Baño</option>
                <option value="terrace">Terraza</option>
            </select>
            <button data-tool="wall" class="ed-tool px-2 py-1 rounded-lg bg-slate-800 text-slate-200">▬ Muro</button>
            <button data-tool="door" class="ed-tool px-2 py-1 rounded-lg bg-slate-800 text-slate-200">🚪 Puerta</button>
            <button data-tool="window" class="ed-tool px-2 py-1 rounded-lg bg-slate-800 text-slate-200">🪟
                Ventana</button>
            <label class="flex items-center gap-1 text-slate-400">ancho <input id="ed-open-w" type="number" min="0.4"
                    step="0.05" value="0.8"
                    class="w-16 bg-slate-950 border border-slate-700 rounded-lg px-1.5 py-1 text-white"> m</label>
            <button data-tool="erase" class="ed-tool px-2 py-1 rounded-lg bg-slate-800 text-rose-300">🧽 Borrar</button>
        </div>
        <canvas id="ed-canvas" class="flex-1" style="min-height:0"></canvas>
        <div class="flex flex-wrap items-center justify-between gap-2 p-2 border-t border-slate-800 bg-slate-900">
            <span id="ed-status" class="text-slate-400"></span>
            <div class="flex gap-1.5">
                <button id="ed-download" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-semibold">⬇️
                    Plano .json</button>
                <button id="ed-cancel" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200">Cancelar</button>
                <button id="ed-generate"
                    class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold">Generar
                    3D</button>
            </div>
        </div>
    </div>

    <!-- Carga: primero Three.js, después los ficheros de js/indice.js y asset/indice.js -->
    <script src="js/indice.js"></script>
    <script src="asset/indice.js"></script>
    <script src="js/cargador.js"></script>
    <script type="module">
        import * as THREE from 'three';
        import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
        import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
        Object.assign(window, { THREE, OrbitControls, RoundedBoxGeometry });
        loadApp();
    </script>
</body>

</html>
~~~

### js/arranque.js
~~~js
'use strict';
// Arranque de la aplicación (lo llama el cargador cuando todos los ficheros están listos)

function startApp() {
    try {
        const savedCustom = localStorage.getItem(CUSTOM_CAT_KEY);
        if (savedCustom) customCatalog = JSON.parse(savedCustom);
    } catch (e) {}

    initScene();
    setupUIEvents();
    renderRoomControls();
    renderCatalogGrid();

    let loaded = false;
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed && Array.isArray(parsed.items)) {
                parsed.items.filter((i) => getAsset(i.archetype).foldsOnLoad).forEach((i) => {
                    flipFurnitureData(i);
                    parkChairs(i, parsed.items);
                });
                loadLayoutData(parsed);
                loaded = true;
            }
        }
    } catch (e) {
        STATE.loading = false;
    }

    if (!loaded) {
        loadLayoutData({ plan: { type: 'a12h' }, paint: { ...EXAMPLE_PAINT }, items: getPersonalizedExampleLayout() });
        try {
            if (localStorage.getItem(LEGACY_STORAGE_KEY)) document.getElementById('legacy-banner').classList.remove('hidden');
        } catch (e) {}
    }

    animate();
}
~~~

### js/cargador.js
~~~js
// Carga los ficheros en orden. Son scripts clásicos para que la web funcione con doble clic, sin servidor.
function showLoadError(message) {
    let box = document.getElementById('load-error');
    if (!box) {
        box = document.body.appendChild(document.createElement('pre'));
        box.id = 'load-error';
    }
    box.textContent += `${message}\n`;
}

async function loadApp() {
    const { base, app } = window.APP_SCRIPTS;
    const files = [...base, ...window.ASSET_FILES, ...app];
    // async = false: se descargan en paralelo pero se ejecutan en el orden de la lista
    await Promise.all(files.map((src) => new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = src;
        script.async = false;
        script.onload = resolve;
        script.onerror = () => { showLoadError(`No existe el fichero ${src}`); resolve(); };
        document.body.appendChild(script);
    })));
    // Un asset que no se registra tiene un error (ver la consola del navegador)
    window.ASSET_FILES.filter((src) => !src.startsWith('asset/obra/') && !REGISTERED_FILES.has(src))
        .forEach((src) => showLoadError(`Error en ${src}: revisa la consola (F12)`));
    startApp();
}
~~~

### js/compra/exportar.js
~~~js
'use strict';
// Resumen final, copiar lista y CSV

function setupShoppingEvents() {
    // Modal Resumen Lista de Compra
    document.getElementById('btn-open-summary').addEventListener('click', openShoppingSummaryModal);
    document.getElementById('btn-open-summary-top').addEventListener('click', openShoppingSummaryModal);
    document.getElementById('btn-close-summary').addEventListener('click', () => {
        document.getElementById('summary-modal').classList.add('hidden');
    });

    document.getElementById('btn-copy-shopping-list').addEventListener('click', () => {
        let sum = 0;
        const lines = [`LISTA DE MUEBLES — ${planName().toUpperCase()}`, '----------------------------------------'];
        STATE.placedItems.filter((i) => i.visible).forEach((it) => {
            const p = Number(it.price) || 0;
            sum += p;
            const dims = `${Math.round(it.w * 100)}x${Math.round(it.d * 100)}x${Math.round(it.h * 100)}cm`;
            lines.push(`• ${it.name} [${ROOMS[it.room]?.name || ''}] (${dims}) — ${formatEuro(p)}${it.url ? ' -> ' + it.url : ''}`);
        });
        lines.push('----------------------------------------', `TOTAL PRESUPUESTO: ${formatEuro(sum)}`);
        copyText(lines.join('\n'));
        showToast('📋 Lista de compra copiada al portapapeles');
    });

    document.getElementById('btn-download-csv').addEventListener('click', () => {
        const cell = (v) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
        const rows = [['Mueble', 'Estancia', 'Ancho_cm', 'Fondo_cm', 'Alto_cm', 'Precio_EUR', 'Enlace']];
        STATE.placedItems.filter((i) => i.visible).forEach((it) => {
            rows.push([
                cell(it.name),
                cell(ROOMS[it.room]?.name || ''),
                Math.round(it.w * 100),
                Math.round(it.d * 100),
                Math.round(it.h * 100),
                (Number(it.price) || 0).toFixed(2).replace('.', ','),
                cell(it.url || '')
            ]);
        });
        downloadFile(`presupuesto-muebles-${fileSlug()}.csv`, '\uFEFF' + rows.map((r) => r.join(';')).join('\n'), 'text/csv;charset=utf-8;');
        showToast('📊 Tabla Excel (.CSV) descargada');
    });
}
~~~

### js/compra/lista.js
~~~js
'use strict';
// Lista de compra y presupuesto

function updateTotalBudgetUI() {
    let sum = 0;
    let pricedCount = 0;
    let linksCount = 0;

    STATE.placedItems.forEach((it) => {
        if (!it.visible) return;
        const p = Number(it.price) || 0;
        if (p > 0) {
            sum += p;
            pricedCount++;
        }
        if (it.url && it.url.trim().length > 4) linksCount++;
    });

    document.getElementById('total-budget-display').textContent = formatEuro(sum);
    document.getElementById('header-total-badge').textContent = `${Math.round(sum).toLocaleString('es-ES')} €`;
    document.getElementById('priced-count-label').textContent = `${pricedCount}/${STATE.placedItems.length} con precio`;
    document.getElementById('links-ready-label').textContent = `${linksCount} enlace(s) de compra`;
}

// ============================================================================
// 8. INTERFAZ DE LISTA DE COMPRA CON PRECIO + LINK INLINE Y TABLA RESUMEN
// ============================================================================
function renderActiveFurnitureList() {
    const list = document.getElementById('active-furniture-list');
    document.getElementById('active-count-badge').textContent = STATE.placedItems.length;
    updateTotalBudgetUI();

    if (STATE.placedItems.length === 0) {
        list.innerHTML = `
            <div class="rounded-2xl bg-slate-950/60 border border-slate-800 p-6 text-center space-y-2">
                <div class="text-2xl">🏠</div>
                <div class="text-xs font-bold text-slate-200">El piso está vacío (solo elementos de obra)</div>
                <p class="text-[11px] text-slate-400">Pulsa <strong>Ejemplo</strong> arriba para cargar vuestra configuración personalizada o usa <strong>✨ + Mueble</strong> para ir metiendo los que encontréis.</p>
            </div>`;
        return;
    }

    list.innerHTML = '';
    STATE.placedItems.forEach((item) => {
        const isSel = item.id === STATE.selectedId;
        const roomLabel = ROOMS[item.room]?.name || 'Vivienda';
        const dimsCm = `${Math.round(item.w * 100)}×${Math.round(item.d * 100)}×${Math.round(item.h * 100)} cm`;

        const card = document.createElement('div');
        card.className = `p-2.5 rounded-xl border transition space-y-1.5 ${
            isSel ? 'bg-indigo-950/60 border-indigo-400 shadow-md' : 'bg-slate-950/75 border-slate-800 hover:border-slate-700'
        }`;

        card.innerHTML = `
            <div class="flex items-center justify-between gap-2 cursor-pointer card-header">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="h-3.5 w-3.5 rounded border border-white/20 shrink-0" style="background:${esc(item.color)}"></span>
                    <div class="min-w-0">
                        <div class="text-xs font-bold text-white truncate">${esc(item.name)}</div>
                        <div class="text-[10px] text-slate-400 truncate">${esc(roomLabel)} · <span class="font-mono text-slate-300">${dimsCm}</span></div>
                    </div>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                    <button data-act="rot" title="Rotar 90°" class="px-1.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-200 font-bold">↻</button>
                    <button data-act="del" title="Quitar del plano" class="px-2 py-1 rounded-lg bg-rose-950/80 hover:bg-rose-600 text-rose-200 hover:text-white text-[10px] font-bold transition">✕</button>
                </div>
            </div>
            <div class="grid grid-cols-12 gap-1.5 items-center pt-0.5">
                <div class="col-span-4 flex items-center bg-slate-900 rounded-lg px-2 py-1 border border-slate-800">
                    <input data-field="price" type="number" min="0" step="0.01" placeholder="0" value="${item.price || ''}" class="w-full bg-transparent font-mono text-[11px] font-bold text-emerald-300 focus:outline-none">
                    <span class="text-[10px] text-emerald-500 font-bold ml-0.5">€</span>
                </div>
                <div class="col-span-8 flex items-center gap-1 bg-slate-900 rounded-lg px-2 py-1 border border-slate-800">
                    <input data-field="url" type="url" placeholder="Pegar link de compra..." value="${esc(item.url)}" class="w-full bg-transparent text-[11px] text-sky-200 placeholder-slate-500 focus:outline-none truncate">
                    ${item.url && item.url.startsWith('http') ? `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" title="Abrir tienda" class="text-[11px] text-sky-300 hover:text-white shrink-0">🔗</a>` : ''}
                </div>
            </div>
        `;

        card.querySelector('.card-header').addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (btn?.dataset.act === 'rot') {
                item.rotDeg = (item.rotDeg + 90) % 360;
                item.mesh.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);
                selectFurniture(item.id);
                saveLayoutToStorage();
                return;
            }
            if (btn?.dataset.act === 'del') {
                removeFurnitureById(item.id);
                return;
            }
            selectFurniture(item.id);
            if (STATE.viewMode === 'orbit') {
                animateCameraTo(
                    new THREE.Vector3(item.x + 1.8, Math.max(3.6, (item.y || 0) + item.h + 2.3), item.z + 3.2),
                    new THREE.Vector3(item.x, (item.y || 0) + item.h * 0.4, item.z)
                );
            }
        });

        card.querySelector('[data-field="price"]').addEventListener('input', (e) => {
            item.price = parseFloat(e.target.value) || 0;
            if (STATE.selectedId === item.id) document.getElementById('insp-price').value = item.price || '';
            updateTotalBudgetUI();
            saveLayoutToStorage();
        });

        card.querySelector('[data-field="url"]').addEventListener('change', (e) => {
            item.url = e.target.value.trim();
            if (STATE.selectedId === item.id) selectFurniture(item.id);
            else renderActiveFurnitureList();
            saveLayoutToStorage();
        });

        list.appendChild(card);
    });
}

function openShoppingSummaryModal() {
    const tbody = document.getElementById('summary-table-body');
    tbody.innerHTML = '';
    let sum = 0;

    STATE.placedItems.filter((i) => i.visible).forEach((it) => {
        const p = Number(it.price) || 0;
        sum += p;
        const rName = ROOMS[it.room]?.name || 'Vivienda';
        const dims = `${Math.round(it.w * 100)} × ${Math.round(it.d * 100)} × ${Math.round(it.h * 100)} cm`;
        const linkHtml = it.url && it.url.startsWith('http')
            ? `<a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:underline break-all">${esc(it.url)}</a>`
            : `<span class="text-slate-500 italic">Sin enlace aún</span>`;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="py-2.5 px-3 font-semibold text-white">${esc(it.name)}</td>
            <td class="py-2.5 px-3 text-slate-300">${esc(rName)}</td>
            <td class="py-2.5 px-3 font-mono text-slate-300 whitespace-nowrap">${dims}</td>
            <td class="py-2.5 px-3 max-w-xs truncate">${linkHtml}</td>
            <td class="py-2.5 px-3 text-right font-mono font-bold text-emerald-300 whitespace-nowrap">${formatEuro(p)}</td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById('summary-modal-total').textContent = formatEuro(sum);
    document.getElementById('summary-modal').classList.remove('hidden');
}
~~~

### js/creador/analizador.js
~~~js
'use strict';
// Lee la ficha de producto (texto + URL)

// El orden importa: primero los tonos compuestos
const COLOR_RULES = [
    ['verde salvia|salvia', '#9caf94', 'verde salvia'], ['verde botella|verde oscuro', '#2f4f3e', 'verde botella'],
    ['verde oliva|oliva', '#7a7f4f', 'verde oliva'], ['verde menta|menta', '#b5d8c4', 'menta'], ['verde', '#5f8a6a', 'verde'],
    ['azul marino|azul oscuro|navy', '#243355', 'azul marino'], ['azul petroleo|petroleo', '#2f5d66', 'azul petróleo'],
    ['azul claro|celeste', '#a9c6dd', 'azul claro'], ['azul', '#3f6488', 'azul'],
    ['gris claro|gris perla', '#c9ccd1', 'gris claro'], ['gris oscuro|grafito|antracita', '#41454d', 'antracita'], ['gris cemento|cemento|hormigon', '#9a9a95', 'cemento'], ['gris', '#8e949c', 'gris'],
    ['roble sonoma|sonoma', '#c6a878', 'roble sonoma'], ['roble (claro|natural)|haya|abedul|bambu|pino', '#c9a06c', 'roble claro'],
    ['roble (oscuro|ahumado)', '#7d5a3c', 'roble oscuro'], ['roble', '#b98d5c', 'roble'], ['nogal', '#6b4a32', 'nogal'], ['wengue', '#3d2b22', 'wengué'],
    ['greige', '#c4bbad', 'greige'], ['taupe|vison|topo', '#8b7d72', 'taupe'], ['beige|arena|lino|cashmere|crudo', '#d8cab3', 'beige'], ['crema|marfil|hueso|vainilla', '#eee6d3', 'crema'],
    ['terracota|teja|coral', '#bd6f50', 'terracota'], ['mostaza', '#c9a03c', 'mostaza'], ['amarillo', '#e5c04a', 'amarillo'], ['naranja', '#d9803a', 'naranja'],
    ['rosa', '#dba9ae', 'rosa'], ['burdeos|granate', '#6e2738', 'burdeos'], ['rojo|roja', '#a93a36', 'rojo'], ['lila|morado|violeta', '#7c648f', 'morado'],
    ['chocolate|marron', '#6a4a36', 'marrón'], ['camel|cuero|conac', '#a9713f', 'camel'],
    ['dorado|oro|laton', '#c2a25a', 'dorado'], ['plata|plateado|cromad\\w*|inox\\w*', '#c4cad0', 'cromado'],
    ['blanc[oa]', '#f3f3ef', 'blanco'], ['negr[oa]', '#1f2329', 'negro'], ['madera', '#b98d5c', 'madera'], ['natural', '#d2b48c', 'natural']
].map(([pattern, hex, name]) => ({ regex: new RegExp(`\\b(${pattern})s?\\b`), hex, name }));

const toNumber = (s) => (/^\d{1,3}(\.\d{3})+$/.test(s) ? Number(s.replace(/\./g, '')) : Number(s.replace(/\.(?=\d{3},)/g, '').replace(',', '.')));

function toCm(value, unit, fallbackUnit) {
    const u = unit || fallbackUnit;
    if (u === 'mm') return value / 10;
    if (u === 'm' || u === 'metros' || u === 'metro') return value * 100;
    if (u) return value;
    return value < 6 ? value * 100 : value > 650 ? value / 10 : value;
}

function slugFromUrl(url) {
    try {
        const u = new URL(url);
        return decodeURIComponent(`${u.pathname} ${u.searchParams.get('k') || ''}`)
            .replace(/\.(html?|aspx|php)\b/gi, ' ')
            .replace(/\b[A-Z0-9]{9,}\b|\b\d{6,}\b|\b(dp|ref|es|cat|product[os]?|p)\b/g, ' ')
            .replace(/[-_/+]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    } catch (e) {
        return '';
    }
}

// Reglas "match" de todos los muebles de asset/; a igual posición en el texto gana la prioridad menor
let typeRulesCache = null;
function typeRules() {
    if (!typeRulesCache) {
        typeRulesCache = assetList()
            .flatMap((a) => a.match.map(([regex, priority]) => ({ regex, priority, type: a.type })))
            .sort((p, q) => p.priority - q.priority);
    }
    return typeRulesCache;
}

function earliestType(text) {
    // Las "keywords" de un asset son específicas y ganan a las reglas generales ("mesa de billar" no es una mesa)
    const specific = assetList().find((a) => a.keywords.some((word) => new RegExp(`\\b${normalizeText(word)}`).test(text)));
    if (specific) return specific.type;
    let best = null;
    typeRules().forEach(({ regex, type }) => {
        const m = regex.exec(text);
        if (m && (!best || m.index < best.index)) best = { type, index: m.index };
    });
    return best?.type || null;
}

function matchColor(text) {
    let best = null;
    COLOR_RULES.forEach((rule) => {
        const m = rule.regex.exec(text);
        if (m && (!best || m.index < best.index)) best = { ...rule, index: m.index };
    });
    return best;
}

function parsePrice(raw) {
    const num = '(\\d{1,3}(?:[.\\s]\\d{3})+(?:,\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)';
    const regex = new RegExp(`(?:€\\s*${num})|(?:${num}\\s*(?:€|eur\\b|euros?\\b))`, 'gi');
    const found = [];
    let m;
    let previousEnd = 0;
    while ((m = regex.exec(raw))) {
        // Solo el texto desde el precio anterior, para que "antes" no descarte también el precio actual
        const before = normalizeText(raw.slice(Math.max(previousEnd, m.index - 24), m.index));
        previousEnd = m.index + m[0].length;
        const after = normalizeText(raw.slice(m.index + m[0].length, m.index + m[0].length + 8));
        found.push({ value: toNumber((m[1] || m[2]).replace(/\s/g, '')), bad: /antes|pvpr|recomendado|ahorr|envio|cuota|desde \d+ x|financ/.test(before) || /^\s*\/\s*mes|^\s*al mes/.test(after) });
    }
    return (found.find((p) => !p.bad) || found[0])?.value || 0;
}

// Devuelve { w, d, h, source } en cm (solo lo que aparece en el texto)
function parseDimensions(text, type) {
    const t = normalizeText(text).replace(/[\u200e\u200f]/g, '').replace(/centimetros?/g, 'cm').replace(/milimetros?/g, 'mm');
    const out = {};
    const N = '(\\d+(?:[.,]\\d+)?)';
    const U = '(?:(mm|cm|metros?|m)(?![a-z]))?';

    // 1) Etiquetadas: "Ancho: 180 cm", "90 cm de fondo"
    const labels = { w: 'anchura|ancho|width', l: 'longitud|largo', d: 'profundidad|profundo|fondo|depth', h: 'altura|alto|height', o: 'diametro' };
    Object.entries(labels).forEach(([key, names]) => {
        const skip = '(?!\\s*(?:del?\\s+)?(?:asiento|respaldo|patas?|brazos?|reposabrazos|cajon|interior|embalaje|paquete))';
        const after = new RegExp(`\\b(?:${names})\\b${skip}(?:\\s*(?:total|maxim[oa]|del producto|del mueble))?\\s*(?:\\([^)]*\\))?\\s*[:=]?\\s*${N}\\s*${U}`);
        const before = new RegExp(`${N}\\s*${U}\\s*(?:de\\s+)?(?:${names})\\b${skip}`);
        const m = after.exec(t) || before.exec(t);
        if (m) out[key] = toCm(toNumber(m[1]), m[2]);
    });
    if (out.o) { out.w = out.w || out.o; out.d = out.d || out.o; }
    if (out.l) {
        if (getAsset(type).lengthIsDepth) out.d = out.d || out.l;
        else if (out.w && !out.d) { out.d = out.w; out.w = out.l; }
        else out.w = out.w || out.l;
    }
    delete out.l;
    delete out.o;
    if (Object.keys(out).length >= 2) return { ...out, source: 'medidas etiquetadas' };

    // 2) Con letras (Amazon): "95P x 240An x 85Al cm"
    const letters = { p: 'd', prof: 'd', f: 'd', an: 'w', a: 'w', l: 'w', al: 'h', h: 'h' };
    const lettered = new RegExp(`${N}\\s*(prof|an|al|p|f|a|l|h)\\s*[x×*]\\s*${N}\\s*(prof|an|al|p|f|a|l|h)(?:\\s*[x×*]\\s*${N}\\s*(prof|an|al|p|f|a|l|h))?\\s*${U}`).exec(t);
    if (lettered) {
        const unit = lettered[7];
        const res = {};
        for (let i = 1; i < 6; i += 2) if (lettered[i]) res[letters[lettered[i + 1]]] = toCm(toNumber(lettered[i]), unit);
        return { ...res, source: 'formato P × An × Al' };
    }

    // 3) Triples o pares: "240x95x85 cm", "1,60 x 0,90 m"
    // Se descartan combinaciones como "4x2" (cubos) que no son medidas
    const multi = [...t.matchAll(new RegExp(`${N}\\s*${U}\\s*[x×*]\\s*${N}\\s*${U}(?:\\s*[x×*]\\s*${N}\\s*${U})?`, 'g'))]
        .find((m) => m[2] || m[4] || m[6] || [m[1], m[3], m[5]].some((v) => v && (v.length > 1 || /[.,]/.test(m[1]))));
    if (multi) {
        const unit = multi[6] || multi[4] || multi[2];
        const values = [multi[1], multi[3], multi[5]].filter(Boolean).map((v) => toNumber(v));
        const fallback = unit || (values.every((v) => v < 6) ? 'm' : values.some((v) => v > 650) ? 'mm' : 'cm');
        // Orden indicado en la ficha, p. ej. "(alto x ancho x fondo)"
        const hint = /\(?\b(alto|altura|al|h|ancho|an|largo|l|fondo|prof\w*|p|f)\s*[x×*]\s*(alto|altura|al|h|ancho|an|largo|l|fondo|prof\w*|p|f|a)\s*(?:[x×*]\s*(alto|altura|al|h|ancho|an|largo|l|fondo|prof\w*|p|f|a))?/.exec(t);
        const kind = (s) => (/^(al|alto|altura|h)$/.test(s) ? 'h' : /^(f|p|fondo|prof\w*)$/.test(s) ? 'd' : 'w');
        let order = hint ? [hint[1], hint[2], hint[3]].filter(Boolean).map(kind) : ['w', 'd', 'h'];
        if (new Set(order).size !== order.length) order = ['w', 'd', 'h'];
        const res = {};
        values.forEach((v, i) => { res[order[i] || 'h'] = toCm(v, null, fallback); });
        // En muebles verticales un par sin fondo suele ser ancho × alto (p. ej. cómoda 160x78)
        if (!hint && values.length === 2 && getAsset(type).tall && res.d > getAsset(type).size[1] * 1.4) {
            res.h = res.d;
            delete res.d;
        }
        return { ...res, ...out, source: hint ? 'medidas según el orden de la ficha' : 'medidas A × F × Alto' };
    }

    // 4) Una sola medida: "sofá 240 cm", "de 1,60 m"
    if (!Object.keys(out).length) {
        const single = new RegExp(`${N}\\s*(cm|mm|metros?|m)(?![a-z0-9²])`).exec(t);
        if (single) out.w = toCm(toNumber(single[1]), single[2]);
    }
    return Object.keys(out).length ? { ...out, source: 'medida suelta' } : {};
}

function parseFeatures(t, type) {
    const f = {};
    const words = { un: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6 };
    const count = (names) => {
        const m = new RegExp(`\\b(\\d{1,2}|un|una|dos|tres|cuatro|cinco|seis)\\s+(?:amplios?\\s+|grandes\\s+)?(?:${names})\\b`).exec(t);
        return m ? words[m[1]] || Number(m[1]) : undefined;
    };
    const drawers = count('cajon|cajones');
    const doors = count('puertas?');
    const shelves = count('baldas?|estantes?|niveles|repisas');
    const seats = count('plazas?');
    if (drawers) f.drawers = drawers;
    if (doors) f.doors = doors;
    if (shelves) f.shelves = shelves;
    const asset = getAsset(type);
    if (seats && asset.hasSeats) f.seats = seats;
    if (/correder/.test(t)) f.sliding = true;
    if (asset.canHaveMirror && /espejo/.test(t)) f.mirrorDoor = true;
    if (/redond|circular/.test(t)) f.round = true;
    if (/reposabrazos|con brazos/.test(t)) f.armrests = true;
    if (/canape|arcon|abatible|con almacenaje/.test(t)) f.storage = true;
    if (/sin patas/.test(t)) f.legs = 'none';
    else if (/patas?[^.;\n/]{0,30}(madera|roble|haya|pino|nogal)/.test(t)) f.legs = 'wood';
    else if (/patas?[^.;\n/]{0,30}(metal|acero|hierro|negr|cromad|dorad)/.test(t)) f.legs = 'metal';
    asset.features?.(t, f);

    if (asset.upholstered && /terciopelo|tela|tapizad|lino|chenilla|microfibra|bucle|boucle/.test(t)) f.material = 'fabric';
    else if (/polipiel|piel|cuero|symil/.test(t) && asset.upholstered) f.material = 'leather';
    else if (/(mesa|tablero|sobre|encimera)[^.;\n]{0,20}(cristal|vidrio)|(cristal|vidrio) templado/.test(t) && asset.isTable) f.material = 'glass';
    else if (!asset.upholstered && /madera|roble|nogal|pino|haya|bambu|acacia|mango/.test(t)) f.material = 'wood';
    else if (/(estructura|cuerpo|fabricad[oa] en)[^.;\n]{0,20}(metal|acero|hierro)/.test(t)) f.material = 'metal';
    return f;
}

function parseFurnitureDescription(rawText) {
    const raw = (rawText || '').trim();
    if (!raw) return null;
    const urls = raw.match(/https?:\/\/[^\s<>"']+/gi) || [];
    const url = urls[0] || '';
    const body = raw.replace(/https?:\/\/[^\s<>"']+/gi, ' ').trim();
    const slug = urls.map(slugFromUrl).join(' ');
    const firstLine = body.split('\n').map((l) => l.trim()).find((l) => l.length > 3) || '';
    const title = normalizeText(`${firstLine} ${slug}`);
    const all = normalizeText(`${body}\n${slug}`);
    const assumed = [];

    let type = earliestType(title) || earliestType(all);
    if (!type) { type = 'appliance'; assumed.push('tipo de mueble'); }
    // Cada mueble puede derivar a una variante (p. ej. sofá -> chaise izquierda)
    for (let i = 0; i < 3; i++) type = getAsset(type).refine?.(all, title) || type;
    const asset = getAsset(type);
    const [defW, defD, defH] = asset.size;
    const features = parseFeatures(all, type);

    let dims = parseDimensions(body, type);
    if (!dims.w && !dims.d && !dims.h) dims = parseDimensions(slug, type);
    const size = { w: (features.seats && asset.widthFor?.(features)) || defW, d: defD, h: defH };
    const special = asset.sizeFromText?.(all);
    if (special) {
        Object.assign(size, { w: special.w, d: special.d, h: special.h });
    } else {
        ['w', 'd', 'h'].forEach((k) => { if (dims[k]) size[k] = dims[k]; });
        asset.adjustSize?.(size, dims, all);
        ['w', 'd', 'h'].forEach((k) => {
            if (!dims[k]) assumed.push({ w: 'ancho', d: 'fondo', h: 'alto' }[k]);
        });
    }

    const noLegs = all.replace(/(patas?|estructura|tirador(es)?)[^.;,\n/]{0,30}/g, ' ');
    const explicit = /\b(?:color|acabado|tono)\b\s*[:\-]?\s*([^\n.;,/]{2,30})/.exec(noLegs);
    const colorHit = (explicit && matchColor(explicit[1])) || matchColor(noLegs.split('\n')[0]) || matchColor(noLegs);
    if (!colorHit) assumed.push('color');
    const legPhrase = /(?:patas?|estructura)[^.;,\n/]{0,30}/.exec(all)?.[0] || '';
    const legHit = matchColor(legPhrase);

    let room = asset.room;
    if (/terraza|exterior|jardin/.test(all)) room = 'terraza';
    else if (/dormitorio 1\b|principal|suite/.test(all)) room = 'dorm1';
    else if (/dormitorio 2\b|despacho 2\b/.test(all)) room = 'dorm2';
    else if (/dormitorio 3\b|despacho 1\b/.test(all)) room = 'dorm3';

    let name = (firstLine || slug).replace(/\s*(\d[\d.,]*\s*€|€\s*\d[\d.,]*).*$/, '').replace(/\s{2,}/g, ' ').trim().slice(0, 60);
    name = name ? name.charAt(0).toUpperCase() + name.slice(1) : asset.label;

    return {
        name,
        archetype: type,
        room,
        wCm: clampInt(size.w, 10, 600),
        dCm: clampInt(size.d, 2, 600),
        hCm: clampInt(size.h, 1, 250),
        yCm: asset.baseY,
        color: colorHit?.hex || '#cfc8bc',
        colorName: colorHit?.name || null,
        legColor: legHit?.hex || (features.legs === 'wood' ? '#b98d5c' : '#1e293b'),
        price: parsePrice(body),
        url,
        features,
        dimsSource: special?.source || dims.source || 'estándar del tipo',
        assumed,
        parts: null
    };
}
~~~

### js/creador/formulario.js
~~~js
'use strict';
// Pestaña + Mueble: foto, vista previa y alta

// ============================================================================
// 15. CREADOR DE MUEBLES: FOTO, VISTA PREVIA Y ALTA EN EL PLANO
// ============================================================================
const DRAFT = { image: null, imageColor: null, parts: null, partsBase: null, legColor: '#1e293b', features: {} };

let preview = null;

const field = (id) => document.getElementById(id);

function readDraftSpec() {
    const cm = (id, min, max) => clampInt(parseInt(field(id).value, 10), min, max) / 100;
    const features = { ...DRAFT.features };
    ['drawers', 'doors', 'shelves', 'seats'].forEach((k) => {
        const n = parseInt(field(`new-${k}`).value, 10);
        if (n >= 0) features[k] = n;
        else delete features[k];
    });
    if (field('new-legs').value) features.legs = field('new-legs').value;
    else delete features.legs;
    const useParts = Boolean(DRAFT.parts) && field('chk-use-parts').checked;
    return {
        name: field('new-name').value.trim() || 'Mueble Elegido',
        archetype: field('new-archetype').value,
        w: cm('new-w', 10, 600), d: cm('new-d', 2, 600), h: cm('new-h', 1, 250), y: cm('new-y', 0, 210),
        color: field('new-color').value,
        legColor: DRAFT.legColor,
        subdivisions: features.shelves || 4,
        features,
        parts: useParts ? DRAFT.parts : null,
        partsBase: useParts ? DRAFT.partsBase : null,
        price: parseFloat(field('new-price').value) || 0,
        url: field('new-url').value.trim()
    };
}

function updatePreview() {
    if (!preview) return;
    if (preview.mesh) {
        preview.scene.remove(preview.mesh);
        const shared = new Set(Object.values(MATS));
        preview.mesh.traverse((ch) => {
            ch.geometry?.dispose();
            if (ch.material && !shared.has(ch.material)) ch.material.dispose();
        });
    }
    const spec = readDraftSpec();
    preview.mesh = buildParametricFurnitureMesh(spec);
    preview.scene.add(preview.mesh);
    const size = Math.max(spec.w, spec.d, spec.h, 0.25);
    preview.distance = size * 2.1;
    preview.targetY = spec.h / 2;
}

function renderPreview(time) {
    if (!preview || field('tab-creator').classList.contains('hidden')) return;
    const canvas = preview.renderer.domElement;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    preview.renderer.setSize(w, h, false);
    preview.camera.aspect = w / h;
    preview.camera.updateProjectionMatrix();
    const angle = preview.angle + (preview.dragging ? 0 : Math.sin(time / 1600) * 0.5);
    preview.camera.position.set(Math.sin(angle) * preview.distance, preview.targetY + preview.distance * 0.45, Math.cos(angle) * preview.distance);
    preview.camera.lookAt(0, preview.targetY, 0);
    preview.renderer.render(preview.scene, preview.camera);
}

function initPreview() {
    const canvas = field('preview-canvas');
    const previewRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const previewScene = new THREE.Scene();
    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(2, 4, 3);
    previewScene.add(new THREE.HemisphereLight(0xffffff, 0x4b4438, 1.5), key);
    preview = { renderer: previewRenderer, scene: previewScene, camera: new THREE.PerspectiveCamera(36, 1.8, 0.02, 60), angle: 0.6, distance: 4, targetY: 0.4, mesh: null, dragging: false };
    let lastX = 0;
    canvas.addEventListener('pointerdown', (e) => { preview.dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => {
        if (!preview.dragging) return;
        preview.angle -= (e.clientX - lastX) * 0.012;
        lastX = e.clientX;
    });
    canvas.addEventListener('pointerup', () => { preview.dragging = false; });
    canvas.addEventListener('pointercancel', () => { preview.dragging = false; });
}

function showSummaryChips(res) {
    const chips = [
        ['Tipo', ASSETS[res.archetype]?.label || res.archetype],
        ['Medidas', `${res.wCm}×${res.dCm}×${res.hCm} cm (${res.dimsSource})`],
        res.colorName && ['Color', res.colorName],
        res.price && ['Precio', formatEuro(res.price)],
        res.features?.drawers && ['Cajones', res.features.drawers],
        res.features?.doors && ['Puertas', res.features.doors],
        res.features?.seats && ['Plazas', res.features.seats],
        res.features?.material && ['Material', res.features.material],
        res.parts && ['Modelo IA', `${res.parts.length} piezas`]
    ].filter(Boolean);
    const warn = res.assumed?.length ? `<span class="px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-200 border border-amber-500/40">⚠️ Supuesto (revísalo): ${esc(res.assumed.join(', '))}</span>` : '';
    field('interpret-summary').innerHTML = chips.map(([k, v]) => `<span class="px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-200"><b>${esc(k)}:</b> ${esc(v)}</span>`).join('') + warn;
}

// La lista de alturas solo trae las habituales: se añade la que pida el mueble (pared o techo)
function setBaseY(cm) {
    const select = field('new-y');
    if (![...select.options].some((o) => o.value === String(cm))) select.add(new Option(`${cm} (Pared/Techo)`, cm));
    select.value = String(cm);
}

function fillCreatorFields(res) {
    DRAFT.features = res.features || {};
    DRAFT.legColor = res.legColor || '#1e293b';
    DRAFT.parts = res.parts;
    DRAFT.partsBase = res.parts ? { w: res.wCm / 100, h: res.hCm / 100, d: res.dCm / 100 } : null;
    field('parts-toggle-row').classList.toggle('hidden', !res.parts);
    field('parts-toggle-row').classList.toggle('flex', Boolean(res.parts));
    field('chk-use-parts').checked = true;
    field('new-name').value = res.name;
    field('new-archetype').value = res.archetype;
    field('new-room').value = resolveRoom(res.room).id;
    field('new-w').value = res.wCm;
    field('new-d').value = res.dCm;
    field('new-h').value = res.hCm;
    setBaseY(res.yCm);
    field('new-color').value = res.color;
    field('new-price').value = res.price || '';
    field('new-url').value = res.url || '';
    ['drawers', 'doors', 'shelves', 'seats'].forEach((k) => { field(`new-${k}`).value = res.features?.[k] ?? ''; });
    field('new-legs').value = res.features?.legs || '';
    showSummaryChips(res);
    updatePreview();
}

function spawnFromCreatorForm() {
    const spec = readDraftSpec();
    const room = field('new-room').value;
    const rInfo = resolveRoom(room);
    const onPeninsula = STATE.plan.type === 'a12h' && rInfo.id === 'cocina' && spec.y >= 0.85;
    const tpl = {
        ...spec,
        tplId: `user_${Date.now()}`,
        isCustom: true,
        category: 'Salón',
        defaultRoom: rInfo.id
    };
    customCatalog.unshift(tpl);
    writeStorage(CUSTOM_CAT_KEY, JSON.stringify(customCatalog));
    renderCatalogGrid();

    addFurnitureToScene({ ...tpl, room: rInfo.id, x: onPeninsula ? 1.80 : rInfo.cx, z: onPeninsula ? 5.32 : rInfo.cz, rotDeg: 0 }, true);
    focusOnRoom(rInfo.id);
    showToast(`✨ "${spec.name}" incorporado al plano y sumado a tu lista (${formatEuro(spec.price)})`);
}

// Color dominante de la foto, ignorando el fondo blanco de catálogo
function dominantColor(img) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0, 64, 64);
    const data = ctx.getImageData(8, 8, 48, 48).data;
    const buckets = new Map();
    for (let i = 0; i < data.length; i += 4) {
        const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
        if (a < 200 || (r > 232 && g > 232 && b > 232)) continue;
        const key = `${r >> 5}-${g >> 5}-${b >> 5}`;
        const bucket = buckets.get(key) || [0, 0, 0, 0];
        bucket[0] += r; bucket[1] += g; bucket[2] += b; bucket[3]++;
        buckets.set(key, bucket);
    }
    const top = [...buckets.values()].sort((p, q) => q[3] - p[3])[0];
    return top ? `#${top.slice(0, 3).map((v) => Math.round(v / top[3]).toString(16).padStart(2, '0')).join('')}` : null;
}

function setDraftImage(file) {
    if (!file?.type.startsWith('image/')) return;
    const img = new Image();
    img.onload = () => {
        const k = Math.min(1, 1024 / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k);
        c.height = Math.round(img.height * k);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        DRAFT.image = c.toDataURL('image/jpeg', 0.86);
        DRAFT.imageColor = dominantColor(img);
        URL.revokeObjectURL(img.src);
        field('smart-image-preview').src = DRAFT.image;
        field('smart-image-preview').classList.remove('hidden');
        field('btn-image-clear').classList.remove('hidden');
        if (DRAFT.imageColor) field('new-color').value = DRAFT.imageColor;
        updatePreview();
        showToast('📷 Foto añadida: analiza la ficha o modela con IA');
    };
    img.onerror = () => showToast('⚠️ No se pudo leer la imagen');
    img.src = URL.createObjectURL(file);
}

function analyzeLocally() {
    const res = parseFurnitureDescription(field('smart-prompt').value);
    if (!res) { showToast('✍️ Pega primero la descripción o el enlace del mueble'); return; }
    if (!res.colorName && DRAFT.imageColor) {
        res.color = DRAFT.imageColor;
        res.colorName = 'tomado de la foto';
        res.assumed = res.assumed.filter((a) => a !== 'color');
    }
    fillCreatorFields(res);
    showToast('🔍 Revisa la vista previa y pulsa «Incorporar al Plano»');
}

function refreshAiBadge() {
    let hasKey = false;
    try { hasKey = Boolean(localStorage.getItem(AI_KEY_STORAGE)); } catch (e) {}
    field('ai-mode-badge').textContent = hasKey ? 'IA Gemini conectada' : 'Analizador local';
}

function setupCreator() {
    field('new-archetype').innerHTML = visibleAssets().map((a) => `<option value="${esc(a.type)}">${esc(a.label)}</option>`).join('');
    field('new-archetype').value = 'chaise_right';
    initPreview();
    updatePreview();
    refreshAiBadge();

    field('btn-local-parse').addEventListener('click', analyzeLocally);
    field('btn-ai-parse').addEventListener('click', async () => {
        const raw = field('smart-prompt').value.trim();
        if (!raw && !DRAFT.image) { showToast('✍️ Pega la ficha o añade una foto'); return; }
        const btn = field('btn-ai-parse');
        btn.disabled = true;
        btn.textContent = '⏳ Modelando…';
        try {
            fillCreatorFields(mergeAiResult(await askGemini(raw, DRAFT.image), raw));
            showToast('✨ Modelo de la IA listo: revisa la vista previa');
        } catch (err) {
            if (raw) analyzeLocally();
            showToast(`⚠️ ${err.message}${raw ? ' · uso el analizador local' : ''}`);
        }
        btn.disabled = false;
        btn.textContent = '✨ Modelar con IA (foto)';
    });

    field('btn-copy-ai-prompt').addEventListener('click', () => {
        copyText(buildAiPrompt(field('smart-prompt').value.trim()));
        showToast('📋 Encargo copiado: pégalo en tu chat de IA junto a la foto');
    });
    field('btn-load-ai-json').addEventListener('click', () => {
        try {
            fillCreatorFields(mergeAiResult(field('ai-json').value, field('smart-prompt').value.trim()));
            showToast('✅ Respuesta cargada en la vista previa');
        } catch (err) {
            showToast(`⚠️ JSON no válido: ${err.message}`);
        }
    });

    field('btn-ai-key-save').addEventListener('click', () => {
        const key = field('ai-key').value.trim();
        if (key) writeStorage(AI_KEY_STORAGE, key);
        writeStorage(AI_MODEL_STORAGE, field('ai-model').value.trim());
        field('ai-key').value = '';
        refreshAiBadge();
        showToast('🔑 Configuración de IA guardada en este navegador');
    });
    field('btn-ai-key-clear').addEventListener('click', () => {
        try { localStorage.removeItem(AI_KEY_STORAGE); } catch (e) {}
        refreshAiBadge();
        showToast('🔑 Clave borrada');
    });

    const drop = field('photo-drop');
    const fileInput = field('smart-image');
    drop.addEventListener('click', (e) => { if (e.target !== fileInput && !e.target.closest('button')) fileInput.click(); });
    fileInput.addEventListener('change', () => { setDraftImage(fileInput.files[0]); fileInput.value = ''; });
    drop.addEventListener('dragover', (e) => e.preventDefault());
    drop.addEventListener('drop', (e) => { e.preventDefault(); setDraftImage(e.dataTransfer.files[0]); });
    document.addEventListener('paste', (e) => {
        if (field('tab-creator').classList.contains('hidden')) return;
        const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith('image/'));
        if (!item) return;
        e.preventDefault();
        setDraftImage(item.getAsFile());
    });
    field('btn-image-clear').addEventListener('click', () => {
        DRAFT.image = DRAFT.imageColor = null;
        field('smart-image-preview').classList.add('hidden');
        field('btn-image-clear').classList.add('hidden');
    });

    // La vista previa se actualiza al editar la ficha; al cambiar de tipo se usan sus medidas estándar
    field('new-archetype').addEventListener('change', (e) => {
        DRAFT.parts = DRAFT.partsBase = null;
        field('parts-toggle-row').classList.add('hidden');
        const { size: [w, d, h], baseY: y } = getAsset(e.target.value);
        field('new-w').value = w;
        field('new-d').value = d;
        field('new-h').value = h;
        setBaseY(y);
        updatePreview();
    });
    ['new-w', 'new-d', 'new-h', 'new-y', 'new-color', 'new-drawers', 'new-doors', 'new-shelves', 'new-seats', 'new-legs', 'chk-use-parts'].forEach((id) => {
        field(id).addEventListener('input', updatePreview);
        field(id).addEventListener('change', updatePreview);
    });

    field('btn-manual-create-place').addEventListener('click', spawnFromCreatorForm);
}
~~~

### js/creador/ia.js
~~~js
'use strict';
// Modelado con IA (Gemini o chat externo)

function buildAiPrompt(description) {
    return `Eres un modelador 3D de muebles. Con la ficha de producto de abajo y la foto adjunta (si la hay), reproduce el mueble lo más fiel posible con piezas simples.
Devuelve SOLO un objeto JSON válido, sin texto ni markdown:
{"name": "nombre corto en español",
 "archetype": uno de ${JSON.stringify(visibleAssets().map((a) => a.type))},
 "wCm": ancho total, "dCm": fondo total, "hCm": alto total (enteros en cm, usa las medidas de la ficha),
 "yCm": altura de apoyo sobre el suelo (0 suelo, 90 encimera, 65 TV colgada),
 "color": "#RRGGBB principal", "price": euros o 0, "url": "" ,
 "parts": [{"shape": "box" | "cylinder" | "cone" | "sphere" | "torus", "size": [ancho, alto, fondo], "pos": [x, y, z], "rot": [gx, gy, gz], "radius": radio de cantos en cm, "color": "#RRGGBB", "material": "wood" | "metal" | "fabric" | "leather" | "glass" | "gloss" | "mirror" | "light" | "matte", "main": true si usa el color principal}]}
Sistema de coordenadas en cm: x=0 en el centro del ancho (+x derecha mirando el mueble de frente), y=altura del CENTRO de la pieza desde la base, z=0 en el centro del fondo (+z hacia el frente). rot en grados.
Usa entre 8 y 60 piezas: patas, cuerpo, cojines, respaldo, brazos, frentes de cajón, puertas, tiradores, baldas, etc. Todas dentro del volumen wCm × hCm × dCm.

FICHA:
${description || '(solo foto)'}`;
}

function sanitizeParts(list) {
    if (!Array.isArray(list)) return null;
    const vec = (v, min, max, fallback) => [0, 1, 2].map((i) => {
        const n = Number(v?.[i]);
        return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
    });
    const parts = list.slice(0, 120).filter((p) => p && Array.isArray(p.size) && Array.isArray(p.pos)).map((p) => ({
        shape: String(p.shape || 'box'),
        size: vec(p.size, 0.3, 600, 5),
        pos: vec(p.pos, -600, 600, 0),
        rot: vec(p.rot, -360, 360, 0),
        radius: Math.max(0, Math.min(40, Number(p.radius) || 0)),
        color: /^#[0-9a-f]{6}$/i.test(p.color || '') ? p.color : null,
        material: String(p.material || 'matte'),
        main: Boolean(p.main)
    }));
    return parts.length ? parts : null;
}

// Combina la respuesta de la IA con lo leído localmente (la IA manda en forma; el texto rellena huecos)
function mergeAiResult(jsonText, rawText) {
    const start = jsonText.indexOf('{');
    const end = jsonText.lastIndexOf('}');
    if (start < 0 || end <= start) throw new Error('La respuesta no contiene un JSON');
    const ai = JSON.parse(jsonText.slice(start, end + 1));
    const local = parseFurnitureDescription(rawText) || parseFurnitureDescription(ai.name || 'mueble');
    const archetype = ASSETS[ai.archetype] ? ai.archetype : local.archetype;
    const pick = (value, fallback, min, max) => (Number(value) > 0 ? clampInt(Number(value), min, max) : fallback);
    const parts = sanitizeParts(ai.parts);
    return {
        ...local,
        name: String(ai.name || local.name).slice(0, 70),
        archetype,
        room: rawText ? local.room : getAsset(archetype).room,
        wCm: pick(ai.wCm, local.wCm, 10, 600),
        dCm: pick(ai.dCm, local.dCm, 2, 600),
        hCm: pick(ai.hCm, local.hCm, 1, 250),
        yCm: clampInt(Number(ai.yCm ?? local.yCm), 0, 200),
        color: /^#[0-9a-f]{6}$/i.test(ai.color || '') ? ai.color : local.color,
        price: local.price || Number(ai.price) || 0,
        url: local.url || (/^https?:\/\//.test(ai.url || '') ? ai.url : ''),
        dimsSource: 'IA + ficha',
        assumed: [],
        parts
    };
}

async function askGemini(rawText, imageDataUrl) {
    let userKey = '';
    let userModel = '';
    try {
        userKey = localStorage.getItem(AI_KEY_STORAGE) || '';
        userModel = localStorage.getItem(AI_MODEL_STORAGE) || '';
    } catch (e) {}

    const contentParts = [{ text: buildAiPrompt(rawText) }];
    if (imageDataUrl) contentParts.push({ inlineData: { mimeType: 'image/jpeg', data: imageDataUrl.split(',')[1] } });
    const models = [...new Set([userModel, 'gemini-3.8-flash', 'gemini-flash-latest', 'gemini-2.5-flash'].filter(Boolean))];
    let lastStatus = 0;
    for (const model of models) {
        // Sin clave propia se deja ?key= vacío para que el entorno Canvas inyecte la suya
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent${userKey ? '' : '?key='}`;
        const resp = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...(userKey ? { 'x-goog-api-key': userKey } : {}) },
            body: JSON.stringify({ contents: [{ role: 'user', parts: contentParts }], generationConfig: { responseMimeType: 'application/json', temperature: 0.2 } })
        });
        lastStatus = resp.status;
        if (resp.status === 404) continue;
        if (!resp.ok) break;
        const data = await resp.json();
        const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('');
        if (!text) throw new Error('La IA no devolvió contenido');
        return text;
    }
    throw new Error(!userKey && [400, 401, 403].includes(lastStatus) ? 'Falta la clave API (ábrela en «Configurar IA directa»)' : `La IA respondió HTTP ${lastStatus}`);
}
~~~

### js/escena/camara.js
~~~js
'use strict';
// Vistas 3D / 2D / persona

let camAnim = null;

function defaultCameraView() {
    const b = PLAN_BOUNDS;
    const custom = STATE.plan.type !== 'a12h';
    const cx = custom ? (b.minX + b.maxX) / 2 : 5.2;
    const cz = custom ? (b.minZ + b.maxZ) / 2 : 3.1;
    const k = custom ? Math.max(0.8, Math.max(b.maxX - b.minX, (b.maxZ - b.minZ) * 1.6) / 14) : 1;
    return { pos: new THREE.Vector3(cx, 10.6 * k, cz + 10.4 * k), tgt: new THREE.Vector3(cx, 0.5, cz) };
}

function switchCameraMode(mode) {
    STATE.viewMode = mode;
    document.querySelectorAll('.view-btn').forEach((b) => {
        const active = b.dataset.view === mode;
        b.className = active
            ? 'view-btn px-2 py-1 rounded-lg text-[11px] font-extrabold bg-indigo-600 text-white transition'
            : 'view-btn px-2 py-1 rounded-lg text-[11px] font-bold text-slate-300 hover:text-white transition';
    });

    const personHud = document.getElementById('person-hud');
    const view = defaultCameraView();

    if (mode === 'top2d') {
        camAnim = null;
        personHud.classList.add('hidden');
        activeCamera = orthoCamera;
        controls.object = orthoCamera;
        controls.enabled = true;
        orthoCamera.position.set(view.tgt.x, 22, view.tgt.z);
        orthoCamera.zoom = 1.0;
        updateOrthoFrustum(perspCamera.aspect);
        controls.target.set(view.tgt.x, 0, view.tgt.z);
        controls.enableRotate = false;
        controls.update();
    } else if (mode === 'person') {
        camAnim = null;
        personHud.classList.remove('hidden');
        activeCamera = perspCamera;
        controls.enabled = false;
        updateDynamicWallHeights(2.50);
        markWallButton(2.50);
        // Colocar a la persona en el salón/entrada mirando hacia zona VR, sofá y TV 75"
        if (STATE.plan.type === 'a12h') perspCamera.position.set(2.45, 1.68, 4.35);
        else perspCamera.position.set(VR_ZONE.cx, 1.68, VR_ZONE.cz);
        STATE.fpYaw = 0.35;
        STATE.fpPitch = -0.04;
    } else {
        personHud.classList.add('hidden');
        activeCamera = perspCamera;
        controls.object = perspCamera;
        controls.enabled = true;
        controls.enableRotate = true;
        animateCameraTo(view.pos, view.tgt);
    }
    groups.planDimensions.visible = STATE.showPlanDims && mode !== 'person';
    updateUpperCabinets();
}

function updateFirstPersonMovement(dt) {
    if (STATE.viewMode !== 'person') return;
    const speed = 2.6 * dt;
    const forward = new THREE.Vector3(-Math.sin(STATE.fpYaw), 0, -Math.cos(STATE.fpYaw));
    const right = new THREE.Vector3(Math.cos(STATE.fpYaw), 0, -Math.sin(STATE.fpYaw));

    if (STATE.fpKeys['KeyW'] || STATE.fpKeys['ArrowUp']) perspCamera.position.addScaledVector(forward, speed);
    if (STATE.fpKeys['KeyS'] || STATE.fpKeys['ArrowDown']) perspCamera.position.addScaledVector(forward, -speed);
    if (STATE.fpKeys['KeyD'] || STATE.fpKeys['ArrowRight']) perspCamera.position.addScaledVector(right, speed);
    if (STATE.fpKeys['KeyA'] || STATE.fpKeys['ArrowLeft']) perspCamera.position.addScaledVector(right, -speed);

    perspCamera.position.y = 1.68;
    perspCamera.position.x = Math.max(PLAN_BOUNDS.minX + 0.10, Math.min(PLAN_BOUNDS.maxX - 0.25, perspCamera.position.x));
    perspCamera.position.z = Math.max(PLAN_BOUNDS.minZ + 0.15, Math.min(PLAN_BOUNDS.maxZ - 0.30, perspCamera.position.z));

    const lookTarget = new THREE.Vector3(
        perspCamera.position.x - Math.sin(STATE.fpYaw) * Math.cos(STATE.fpPitch),
        perspCamera.position.y + Math.sin(STATE.fpPitch),
        perspCamera.position.z - Math.cos(STATE.fpYaw) * Math.cos(STATE.fpPitch)
    );
    perspCamera.lookAt(lookTarget);
}

function focusOnRoom(focusKey) {
    if (STATE.viewMode !== 'orbit') switchCameraMode('orbit');
    const presets = {
        salon:   { pos: [1.9, 5.5, 7.6],   tgt: [1.7, 0.6, 2.0] },
        cocina:  { pos: [2.5, 4.4, 2.4],   tgt: [2.4, 0.85, 6.0] },
        terraza: { pos: [-4.0, 4.0, 5.4],  tgt: [-1.0, 0.6, 1.2] },
        dorm1:   { pos: [10.6, 5.2, 7.2],  tgt: [10.7, 0.5, 2.0] },
        dorm2:   { pos: [7.9, 5.0, 6.5],   tgt: [7.9, 0.5, 1.6] },
        dorm3:   { pos: [5.1, 5.0, 6.5],   tgt: [5.1, 0.5, 1.6] },
        vestibulo: { pos: [5.38, 2.9, 7.3], tgt: [5.1, 0.9, 4.0] },
        bano1:   { pos: [10.66, 5.4, 7.0], tgt: [10.66, 0.2, 5.6] },
        bano2:   { pos: [7.91, 5.4, 7.0],  tgt: [7.91, 0.2, 5.6] }
    };
    const r = ROOMS[focusKey];
    let view = defaultCameraView();
    const p = STATE.plan.type === 'a12h' && presets[focusKey];
    if (p) view = { pos: new THREE.Vector3(...p.pos), tgt: new THREE.Vector3(...p.tgt) };
    else if (r) view = { pos: new THREE.Vector3(r.cx, 5.2, r.cz + 4.8), tgt: new THREE.Vector3(r.cx, 0.5, r.cz) };
    animateCameraTo(view.pos, view.tgt);

    document.querySelectorAll('.room-focus-btn').forEach((b) => {
        const active = b.dataset.focus === focusKey;
        b.className = active
            ? 'room-focus-btn px-2 py-0.5 rounded-lg text-[11px] font-bold bg-white/20 text-white transition whitespace-nowrap'
            : 'room-focus-btn px-2 py-0.5 rounded-lg text-[11px] font-semibold text-slate-300 hover:bg-white/10 transition whitespace-nowrap';
    });
}

function animateCameraTo(targetPos, targetLook) {
    camAnim = {
        startPos: perspCamera.position.clone(),
        startLook: controls.target.clone(),
        endPos: targetPos,
        endLook: targetLook,
        t: 0
    };
}
~~~

### js/escena/cotas.js
~~~js
'use strict';
// Rótulos y líneas de cota

function createTextSprite(text, bgColor = 'rgba(15,23,42,0.86)', textColor = '#fbbf24') {
    const canvas = document.createElement('canvas');
    canvas.width = 320; canvas.height = 76;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.roundRect(10, 10, 300, 56, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 160, 39);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
    sprite.scale.set(0.92, 0.23, 1);
    sprite.renderOrder = 999;
    return sprite;
}

function addDimensionLine3D(x1, z1, x2, z2, labelText) {
    const y = 0.035;
    const mat = new THREE.LineBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.72 });
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1, y, z1), new THREE.Vector3(x2, y, z2)]), mat);
    groups.planDimensions.add(line);
    const sp = createTextSprite(labelText, 'rgba(30, 27, 75, 0.88)', '#c7d2fe');
    sp.position.set((x1 + x2) / 2, 0.11, (z1 + z2) / 2);
    groups.planDimensions.add(sp);
}
~~~

### js/escena/escena.js
~~~js
'use strict';
// Escena Three.js, sol, etiquetas y bucle de dibujo

function initScene() {
    const container = document.getElementById('viewport-container');
    const w = container.clientWidth;
    const h = container.clientHeight;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0d131f);

    perspCamera = new THREE.PerspectiveCamera(44, w / h, 0.08, 160);
    perspCamera.position.set(5.2, 10.6, 13.5);

    orthoCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 80);
    orthoCamera.position.set(5.2, 22, 3.1);
    orthoCamera.up.set(0, 0, -1);
    orthoCamera.lookAt(5.2, 0, 3.1);

    activeCamera = perspCamera;

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    controls = new OrbitControls(activeCamera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(5.2, 0.5, 3.1);
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minDistance = 0.8;
    controls.maxDistance = 45;

    hemiLight = new THREE.HemisphereLight(0xf0f7ff, 0x3b352e, 1.08);
    scene.add(hemiLight);

    sunLight = new THREE.DirectionalLight(0xfff6e5, 2.2);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 60;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight, sunLight.target);

    baseBoard = new THREE.Mesh(
        new THREE.BoxGeometry(1, 0.16, 1),
        new THREE.MeshStandardMaterial({ color: 0x151d2e, roughness: 0.95 })
    );
    baseBoard.receiveShadow = true;
    scene.add(baseBoard);

    gridHelper = new THREE.GridHelper(40, 40, 0x334155, 0x1e293b);
    scene.add(gridHelper);

    initMaterials();
    scene.add(
        groups.architecture,
        groups.wardrobes,
        groups.bathrooms,
        groups.kitchen,
        groups.doors,
        groups.planDimensions,
        groups.furniture,
        groups.selectionHelper
    );

    buildPlan(STATE.plan);

    window.addEventListener('resize', onWindowResize);
    new ResizeObserver(onWindowResize).observe(container);
    setupPointerAndFirstPerson();
}

// Sol real de Málaga (36,7° N). northDeg = dirección del Norte en el plano, en sentido horario desde "arriba"
function updateSunHour(hour) {
    STATE.sunHour = hour;
    const rad = THREE.MathUtils.degToRad;
    const lat = rad(36.72);
    const dec = rad(10);
    const hourAngle = rad((hour - 1.3 - 12) * 15);
    const sinElev = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(hourAngle);
    const elevation = Math.asin(sinElev);
    const azimuth = Math.PI + Math.atan2(Math.sin(hourAngle), Math.cos(hourAngle) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat));
    const northDeg = STATE.plan.type === 'a12h' ? 75 : Number(STATE.plan.data?.northDeg) || 0;
    const planAngle = azimuth + rad(northDeg);
    const elev = Math.max(rad(9), elevation);
    const cx = (PLAN_BOUNDS.minX + PLAN_BOUNDS.maxX) / 2;
    const cz = (PLAN_BOUNDS.minZ + PLAN_BOUNDS.maxZ) / 2;
    const radius = 22;
    sunLight.position.set(cx + Math.sin(planAngle) * Math.cos(elev) * radius, Math.sin(elev) * radius, cz - Math.cos(planAngle) * Math.cos(elev) * radius);
    sunLight.target.position.set(cx, 0, cz);

    const warmFactor = 1 - Math.max(0, Math.min(1, sinElev * 1.15));
    sunLight.color.lerpColors(new THREE.Color(0xfffaf0), new THREE.Color(0xffb26b), warmFactor * 0.75);
    sunLight.intensity = 0.9 + Math.max(0, sinElev) * 1.7;

    const hh = Math.floor(hour);
    const mm = Math.round((hour - hh) * 60);
    const lbl = document.getElementById('sun-label');
    if (lbl) lbl.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

// ============================================================================
// 7. ESCENA THREE.JS, MODOS 3D / 2D / PRIMERA PERSONA (P) Y ARRASTRE
// ============================================================================
let roomLabelElements = [];

function buildRoomOverlayTags() {
    const layer = document.getElementById('overlay-labels');
    layer.innerHTML = '';
    roomLabelElements = [];
    Object.values(ROOMS).forEach((r) => {
        const el = document.createElement('div');
        el.className = 'room-tag absolute px-2 py-0.5 rounded-lg bg-slate-950/75 border border-white/15 text-center backdrop-blur-sm shadow';
        el.innerHTML = `<div class="text-[10px] font-bold text-white leading-tight whitespace-nowrap">${esc(r.name)}</div>
                        <div class="text-[9px] font-mono text-emerald-300 leading-tight">${esc(r.area)}</div>`;
        layer.appendChild(el);
        roomLabelElements.push({ el, pos: new THREE.Vector3(r.cx, 0.22, r.cz) });
    });
}

function updateHTMLOverlays() {
    const container = document.getElementById('viewport-container');
    const w = container.clientWidth;
    const h = container.clientHeight;

    roomLabelElements.forEach(({ el, pos }) => {
        if (!STATE.showRoomLabels || STATE.viewMode === 'person') {
            el.style.display = 'none';
            return;
        }
        const p = pos.clone().project(activeCamera);
        if (p.z > 1) { el.style.display = 'none'; return; }
        el.style.display = 'block';
        el.style.left = `${(p.x * 0.5 + 0.5) * w}px`;
        el.style.top = `${(-p.y * 0.5 + 0.5) * h}px`;
    });

    activeClearanceLabels.forEach(({ el, pos }) => {
        const p = pos.clone().project(activeCamera);
        if (p.z > 1) { el.style.display = 'none'; return; }
        el.style.display = 'block';
        el.style.left = `${(p.x * 0.5 + 0.5) * w}px`;
        el.style.top = `${(-p.y * 0.5 + 0.5) * h}px`;
    });
}

function updateOrthoFrustum(aspect) {
    const b = PLAN_BOUNDS;
    const frustum = Math.max(b.maxZ - b.minZ + 3.3, (b.maxX - b.minX + 1.2) / aspect);
    orthoCamera.left = (-frustum * aspect) / 2;
    orthoCamera.right = (frustum * aspect) / 2;
    orthoCamera.top = frustum / 2;
    orthoCamera.bottom = -frustum / 2;
    orthoCamera.updateProjectionMatrix();
}

function onWindowResize() {
    const container = document.getElementById('viewport-container');
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === 0 || h === 0) return;

    perspCamera.aspect = w / h;
    perspCamera.updateProjectionMatrix();
    updateOrthoFrustum(w / h);
    renderer.setSize(w, h);
}

// ============================================================================
// 10. BUCLE PRINCIPAL DE RENDERIZADO
// ============================================================================
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);

    if (STATE.viewMode === 'person') {
        updateFirstPersonMovement(dt);
    } else {
        if (camAnim) {
            camAnim.t = Math.min(1, camAnim.t + 0.06);
            const ease = 1 - Math.pow(1 - camAnim.t, 3);
            perspCamera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
            controls.target.lerpVectors(camAnim.startLook, camAnim.endLook, ease);
            if (camAnim.t >= 1) camAnim = null;
        }
        controls.update();
    }

    groups.furniture.children.forEach((mesh) => mesh.userData.update?.());
    updateHTMLOverlays();
    renderer.render(scene, activeCamera);
    renderPreview(performance.now());
}
~~~

### js/escena/muros.js
~~~js
'use strict';
// Suelos, muros y altura de corte

// ============================================================================
// 2. ARQUITECTURA EXACTA VERIFICADA DEL PLANO OFICIAL A-1-2-H
// ============================================================================
function addFloorPatch(x1, z1, x2, z2, mat, y = 0.0) {
    const w = x2 - x1;
    const d = z2 - z1;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, d), mat);
    mesh.position.set((x1 + x2) / 2, y - 0.06, (z1 + z2) / 2);
    mesh.receiveShadow = true;
    groups.architecture.add(mesh);
}

function addWallSegment(x1, z1, x2, z2, thickness, options = {}) {
    const {
        isExterior = false,
        sill = null,
        head = 2.15,
        isDoorOpening = false,
        registerCollision = true
    } = options;

    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) return;
    wallRecords.push({ x1, z1, x2, z2, thickness, sill, head, isDoorOpening });

    const angle = Math.atan2(dx, dz);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;

    if (registerCollision && !isDoorOpening) {
        const halfW = Math.abs(dx) > Math.abs(dz) ? len / 2 : thickness / 2;
        const halfD = Math.abs(dx) > Math.abs(dz) ? thickness / 2 : len / 2;
        wallBoxes2D.push({
            minX: cx - halfW,
            maxX: cx + halfW,
            minZ: cz - halfD,
            maxZ: cz + halfD,
            isWall: true
        });
    }

    const matWall = isExterior ? MATS.wallExterior : MATS.wallInterior;

    if (sill === null && !isDoorOpening) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(thickness, 1, len), matWall);
        body.castShadow = true;
        body.receiveShadow = true;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(thickness + 0.004, 0.018, len + 0.004), MATS.wallCap);

        const skirt = new THREE.Mesh(new THREE.BoxGeometry(thickness + 0.014, 0.07, len + 0.004), MATS.skirting);
        skirt.position.set(cx, 0.035, cz);
        skirt.rotation.y = angle;
        groups.architecture.add(skirt);

        const holder = new THREE.Group();
        holder.position.set(cx, 0, cz);
        holder.rotation.y = angle;
        holder.add(body, cap);
        groups.architecture.add(holder);

        groups.dynamicWalls.push({ type: 'solid', body, cap, maxH: 2.50 });
    } else if (sill !== null) {
        const holder = new THREE.Group();
        holder.position.set(cx, 0, cz);
        holder.rotation.y = angle;

        let lowWall = null;
        if (sill > 0.03) {
            lowWall = new THREE.Mesh(new THREE.BoxGeometry(thickness, 1, len), matWall);
            lowWall.castShadow = true;
            lowWall.receiveShadow = true;
            holder.add(lowWall);
            const skirt = new THREE.Mesh(new THREE.BoxGeometry(thickness + 0.014, 0.07, len), MATS.skirting);
            skirt.position.y = 0.035;
            holder.add(skirt);
        }

        const winGroup = new THREE.Group();
        const winH = head - sill;
        const frameDepth = Math.min(thickness * 0.65, 0.11);

        const topBar = new THREE.Mesh(new THREE.BoxGeometry(frameDepth, 0.05, len), MATS.carpentryExt);
        topBar.position.y = head - 0.025;
        const botBar = new THREE.Mesh(new THREE.BoxGeometry(frameDepth + 0.02, 0.05, len), MATS.carpentryExt);
        botBar.position.y = sill + 0.025;
        const leftBar = new THREE.Mesh(new THREE.BoxGeometry(frameDepth, winH, 0.05), MATS.carpentryExt);
        leftBar.position.set(0, sill + winH / 2, -len / 2 + 0.025);
        const rightBar = new THREE.Mesh(new THREE.BoxGeometry(frameDepth, winH, 0.05), MATS.carpentryExt);
        rightBar.position.set(0, sill + winH / 2, len / 2 - 0.025);
        winGroup.add(topBar, botBar, leftBar, rightBar);

        if (len > 1.25) {
            const midBar = new THREE.Mesh(new THREE.BoxGeometry(frameDepth * 0.9, winH, 0.045), MATS.carpentryExt);
            midBar.position.set(0, sill + winH / 2, 0);
            winGroup.add(midBar);
        }

        const glass = new THREE.Mesh(new THREE.BoxGeometry(0.02, winH - 0.08, len - 0.08), MATS.glassWindow);
        glass.position.y = sill + winH / 2;
        winGroup.add(glass);
        holder.add(winGroup);

        const lintel = new THREE.Mesh(new THREE.BoxGeometry(thickness, 2.50 - head, len), matWall);
        lintel.position.y = head + (2.50 - head) / 2;
        holder.add(lintel);

        groups.architecture.add(holder);
        groups.dynamicWalls.push({ type: 'window', lowWall, sill, head, winGroup, lintel });
    } else if (isDoorOpening) {
        const holder = new THREE.Group();
        holder.position.set(cx, 0, cz);
        holder.rotation.y = angle;
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(thickness, 2.50 - head, len), matWall);
        lintel.position.y = head + (2.50 - head) / 2;
        holder.add(lintel);
        groups.architecture.add(holder);
        groups.dynamicWalls.push({ type: 'lintel', head, lintel });
    }
}

function updateDynamicWallHeights(h) {
    STATE.wallHeight = h;
    for (const item of groups.dynamicWalls) {
        if (item.type === 'solid') {
            const curH = Math.min(h, item.maxH);
            item.body.scale.y = curH;
            item.body.position.y = curH / 2;
            item.cap.position.y = curH + 0.009;
            item.cap.visible = curH < 2.48;
        } else if (item.type === 'window') {
            if (item.lowWall) {
                const lwH = Math.min(h, item.sill);
                item.lowWall.scale.y = Math.max(0.01, lwH);
                item.lowWall.position.y = lwH / 2;
            }
            item.winGroup.visible = h > item.sill + 0.12;
            item.lintel.visible = h >= 2.45;
        } else if (item.type === 'lintel') {
            item.lintel.visible = h >= 2.45;
        } else if (item.type === 'skin') {
            const top = Math.min(h, item.to);
            item.mesh.visible = top - item.from > 0.01 && (item.from < 1.5 || h >= 2.45);
            item.mesh.scale.y = Math.max(0.01, top - item.from);
            item.mesh.position.y = (item.from + top) / 2;
        }
    }
    cutTallElements(h);
    updateUpperCabinets();
}

// Armarios y puertas se recortan junto con los muros para ver el interior
function cutTallElements(h) {
    groups.wardrobes.scale.y = Math.min(1, h / 2.38);
    groups.doors.scale.y = Math.min(1, h / 2.08);
}
~~~

### js/escena/raton-teclado.js
~~~js
'use strict';
// Arrastre, selección y atajos de teclado

function updatePointerNDC(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
}

function getPlaneIntersection(planeY = 0) {
    dragPlane.constant = -planeY;
    raycaster.setFromCamera(pointerNDC, activeCamera);
    const hit = new THREE.Vector3();
    return raycaster.ray.intersectPlane(dragPlane, hit) ? hit : null;
}

function setupPointerAndFirstPerson() {
    const canvas = renderer.domElement;
    let downPos = { x: 0, y: 0 };
    let lastLook = { x: 0, y: 0 };

    canvas.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        downPos = { x: e.clientX, y: e.clientY };
        lastLook = { x: e.clientX, y: e.clientY };
        updatePointerNDC(e.clientX, e.clientY);

        raycaster.setFromCamera(pointerNDC, activeCamera);
        const hits = raycaster.intersectObjects(groups.furniture.children, true);

        if (hits.length > 0) {
            const hitId = hits[0].object.userData.furnitureId;
            const item = STATE.placedItems.find((i) => i.id === hitId);
            if (item && item.visible) {
                selectFurniture(hitId);
                STATE.dragPlaneY = item.y || 0;
                const planeHit = getPlaneIntersection(STATE.dragPlaneY);
                if (planeHit) {
                    STATE.isDragging = true;
                    controls.enabled = false;
                    STATE.dragOffset.set(item.x - planeHit.x, 0, item.z - planeHit.z);
                    canvas.style.cursor = 'grabbing';
                }
                return;
            }
        }

        if (STATE.viewMode === 'person') {
            STATE.fpLooking = true;
        }
    });

    window.addEventListener('pointermove', (e) => {
        updatePointerNDC(e.clientX, e.clientY);

        if (STATE.isDragging && STATE.selectedId) {
            const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
            const planeHit = getPlaneIntersection(STATE.dragPlaneY);
            if (item && planeHit) {
                let nx = planeHit.x + STATE.dragOffset.x;
                let nz = planeHit.z + STATE.dragOffset.z;
                if (STATE.snapGrid) {
                    nx = Math.round(nx * 20) / 20;
                    nz = Math.round(nz * 20) / 20;
                }
                nx = Math.max(PLAN_BOUNDS.minX + 0.10, Math.min(PLAN_BOUNDS.maxX - 0.20, nx));
                nz = Math.max(PLAN_BOUNDS.minZ + 0.13, Math.min(PLAN_BOUNDS.maxZ - 0.25, nz));

                item.x = nx;
                item.z = nz;
                item.room = detectRoomNameForCoord(nx, nz);
                item.mesh.position.set(nx, item.y || 0, nz);
                updateSelectionVisuals();
            }
            return;
        }

        if (STATE.viewMode === 'person' && STATE.fpLooking) {
            const dx = e.clientX - lastLook.x;
            const dy = e.clientY - lastLook.y;
            lastLook = { x: e.clientX, y: e.clientY };
            STATE.fpYaw -= dx * 0.0045;
            STATE.fpPitch = Math.max(-1.1, Math.min(1.1, STATE.fpPitch - dy * 0.0045));
            return;
        }

        if (e.target === canvas) {
            raycaster.setFromCamera(pointerNDC, activeCamera);
            const hits = raycaster.intersectObjects(groups.furniture.children, true);
            canvas.style.cursor = hits.length > 0 ? 'grab' : 'default';
        }
    });

    window.addEventListener('pointerup', (e) => {
        STATE.fpLooking = false;
        if (STATE.isDragging) {
            STATE.isDragging = false;
            if (STATE.viewMode !== 'person') controls.enabled = true;
            canvas.style.cursor = 'grab';
            renderActiveFurnitureList();
            saveLayoutToStorage();
            return;
        }
        const distMoved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
        if (e.target === canvas && distMoved < 5) {
            updatePointerNDC(e.clientX, e.clientY);
            raycaster.setFromCamera(pointerNDC, activeCamera);
            if (raycaster.intersectObjects(groups.furniture.children, true).length === 0) {
                selectFurniture(null);
                pickRoomForPaint();
            }
        }
    });

    window.addEventListener('keydown', (e) => {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (!document.getElementById('editor-modal').classList.contains('hidden')) return;

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
            e.preventDefault();
            undoLastChange();
            return;
        }

        STATE.fpKeys[e.code] = true;

        if (!STATE.selectedId) return;
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;

        const step = e.shiftKey ? 0.01 : 0.05;
        const nudge = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
        if (e.key === 'r' || e.key === 'R') {
            item.rotDeg = (item.rotDeg + 45) % 360;
            item.mesh.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);
            selectFurniture(item.id);
            saveLayoutToStorage();
        } else if (e.key === 'Delete' || e.key === 'Backspace') {
            e.preventDefault();
            removeFurnitureById(item.id);
        } else if (e.key === 'Escape') {
            selectFurniture(null);
        } else if (nudge && STATE.viewMode !== 'person') {
            e.preventDefault();
            item.x += nudge[0];
            item.z += nudge[1];
            item.room = detectRoomNameForCoord(item.x, item.z);
            item.mesh.position.set(item.x, item.y || 0, item.z);
            updateSelectionVisuals();
            saveLayoutToStorage();
        }
    });

    window.addEventListener('keyup', (e) => {
        STATE.fpKeys[e.code] = false;
    });
}
~~~

### js/escena/zona-vr.js
~~~js
'use strict';
// Zona de realidad virtual

// --- ZONA DE JUEGO REALIDAD VIRTUAL (GUARDIAN 2,00 x 2,00 m EN SALÓN) ---
function buildVRZoneMesh() {
    vrZoneGroup = new THREE.Group();
    vrZoneGroup.position.set(VR_ZONE.cx, 0.014, VR_ZONE.cz);

    vrPadMat = new THREE.MeshBasicMaterial({
        color: 0x10b981, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false
    });
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(VR_ZONE.w, VR_ZONE.d), vrPadMat);
    pad.rotation.x = -Math.PI / 2;
    vrZoneGroup.add(pad);

    // Rejilla Guardian VR
    const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(VR_ZONE.w, 0.02, VR_ZONE.d));
    vrBorderMat = new THREE.LineBasicMaterial({ color: 0x34d399 });
    const border = new THREE.LineSegments(borderGeo, vrBorderMat);
    vrZoneGroup.add(border);

    const sp = createTextSprite('🥽 Zona VR 2,00 × 2,00 m', 'rgba(6, 78, 59, 0.88)', '#6ee7b7');
    sp.position.set(0, 0.08, 0);
    sp.scale.set(1.15, 0.28, 1);
    vrZoneGroup.add(sp);

    scene.add(vrZoneGroup);
}

function evaluateVRZoneClear() {
    if (!vrZoneGroup) return true;
    vrZoneGroup.visible = STATE.showVRZone;
    const vrBox = {
        minX: VR_ZONE.cx - VR_ZONE.w / 2,
        maxX: VR_ZONE.cx + VR_ZONE.w / 2,
        minZ: VR_ZONE.cz - VR_ZONE.d / 2,
        maxZ: VR_ZONE.cz + VR_ZONE.d / 2
    };

    let invaded = false;
    for (const it of STATE.placedItems) {
        if (!it.visible || it.ignoreCollision || (it.y || 0) > 1.8) continue;
        if (itemsOverlap([vrBox], getItemBoxes(it), 0.02)) {
            invaded = true;
            break;
        }
    }

    const col = invaded ? 0xf43f5e : 0x10b981;
    vrPadMat.color.setHex(col);
    vrBorderMat.color.setHex(invaded ? 0xfb7185 : 0x34d399);

    const dot = document.getElementById('vr-status-dot');
    if (dot) {
        dot.className = invaded ? 'h-2 w-2 rounded-full bg-rose-500 animate-pulse' : 'h-2 w-2 rounded-full bg-emerald-400';
    }
    return !invaded;
}
~~~

### js/indice.js
~~~js
// Orden de carga. Un fichero nuevo en js/ o vivienda/ se añade aquí (los de asset/ van en asset/indice.js).
window.APP_SCRIPTS = {
    // Se cargan antes que los muebles
    base: [
        'js/nucleo/util.js',
        'vivienda/zeta-a12h/datos.js',
        'js/nucleo/estado.js',
        'js/nucleo/materiales.js',
        'js/muebles/registro.js',
        'js/muebles/formas.js'
    ],
    // Se cargan después de los muebles
    app: [
        'vivienda/zeta-a12h/plano.js',
        'vivienda/zeta-a12h/cocina.js',
        'vivienda/zeta-a12h/banos.js',
        'vivienda/zeta-a12h/ejemplo.js',
        'js/escena/escena.js',
        'js/escena/camara.js',
        'js/escena/raton-teclado.js',
        'js/escena/muros.js',
        'js/escena/zona-vr.js',
        'js/escena/cotas.js',
        'js/muebles/construir.js',
        'js/muebles/colisiones.js',
        'js/muebles/gestion.js',
        'js/muebles/inspector.js',
        'js/muebles/inspector-eventos.js',
        'js/muebles/catalogo.js',
        'js/compra/lista.js',
        'js/compra/exportar.js',
        'js/creador/analizador.js',
        'js/creador/ia.js',
        'js/creador/formulario.js',
        'js/planos/personalizado.js',
        'js/planos/plano-activo.js',
        'js/planos/editor.js',
        'js/planos/nuevo-proyecto.js',
        'js/pintura.js',
        'js/proyecto/guardado.js',
        'js/proyecto/botones-archivo.js',
        'js/ui/avisos.js',
        'js/ui/barra.js',
        'js/ui/eventos.js',
        'js/arranque.js'
    ]
};
~~~

### js/muebles/catalogo.js
~~~js
'use strict';
// Pestaña Catálogo (las fichas salen de asset/)

let customCatalog = [];

function renderCatalogGrid() {
    const grid = document.getElementById('catalog-grid');
    grid.innerHTML = '';
    const search = normalizeText(document.getElementById('catalog-search').value.trim());
    const all = [...customCatalog, ...DEFAULT_CATALOG].filter(
        (c) => (STATE.selectedCategory === 'Todos' || c.category === STATE.selectedCategory)
            && (!search || normalizeText(`${c.name} ${c.category}`).includes(search))
    );
    if (!all.length) grid.innerHTML = '<p class="text-[11px] text-slate-400 text-center p-3">No hay muebles con ese nombre en esta categoría.</p>';

    all.forEach((tpl) => {
        const dimsCm = `${Math.round(tpl.w * 100)}×${Math.round(tpl.d * 100)}×${Math.round(tpl.h * 100)} cm`;
        const el = document.createElement('div');
        el.className = 'flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/50 transition';
        el.innerHTML = `
            <div class="flex items-center gap-2 min-w-0">
                <span class="h-6 w-6 rounded-lg border border-white/15 shrink-0" style="background:${esc(tpl.color)}"></span>
                <div class="min-w-0">
                    <div class="text-xs font-bold text-white truncate">${esc(tpl.name)}</div>
                    <div class="text-[10px] text-slate-400">${dimsCm} · <span class="text-emerald-300 font-mono">${tpl.price ? esc(tpl.price) + ' €' : ''}</span></div>
                </div>
            </div>
            <button class="btn-spawn px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold shadow transition shrink-0">
                + Meter
            </button>
        `;
        el.querySelector('.btn-spawn').addEventListener('click', () => {
            const selRoom = document.getElementById('spawn-room-select').value;
            const roomKey = selRoom === 'auto' ? (tpl.defaultRoom || 'salon') : selRoom;
            const rInfo = resolveRoom(roomKey);
            const jitter = (STATE.placedItems.filter((i) => i.room === rInfo.id).length % 4) * 0.16;
            const added = addFurnitureToScene({
                ...tpl,
                id: undefined,
                room: rInfo.id,
                x: rInfo.cx + jitter * 0.4,
                z: rInfo.cz + jitter * 0.4,
                rotDeg: 0
            }, true);
            showToast(`➕ "${added.name}" añadido en ${rInfo.name}`);
        });
        grid.appendChild(el);
    });
}

// Fichas de catálogo definidas en cada asset
const DEFAULT_CATALOG = assetList().flatMap((a) => a.catalog.map((c) => {
    const [w, d, h] = (c.size || a.size).map((v) => v / 100);
    const { size, baseY, room, order = 9999, ...rest } = c;
    return { ...rest, order, defaultRoom: room || a.room, archetype: a.type, w, d, h, y: (baseY ?? a.baseY) / 100 };
})).sort((p, q) => p.order - q.order);
~~~

### js/muebles/colisiones.js
~~~js
'use strict';
// Huellas, colisiones y aperturas bloqueadas

// ============================================================================
// 5. GESTIÓN DE MUEBLES, COLISIONES, COTAS Y PRESUPUESTO EN EUROS
// ============================================================================
function getItemAABB2D(item) {
    const rad = THREE.MathUtils.degToRad(item.rotDeg || 0);
    const cos = Math.abs(Math.cos(rad));
    const sin = Math.abs(Math.sin(rad));
    const halfW = (item.w * cos + item.d * sin) / 2;
    const halfD = (item.w * sin + item.d * cos) / 2;
    return {
        minX: item.x - halfW,
        maxX: item.x + halfW,
        minZ: item.z - halfD,
        maxZ: item.z + halfD
    };
}

function boxesOverlap(a, b, margin = 0.02) {
    return (
        a.minX + margin < b.maxX &&
        a.maxX - margin > b.minX &&
        a.minZ + margin < b.maxZ &&
        a.maxZ - margin > b.minZ
    );
}

function checkItemCollision(item) {
    if (item.ignoreCollision) return false;
    const boxes = getItemBoxes(item);
    const itemY = Number(item.y) || 0;

    for (const wb of wallBoxes2D) {
        // Si el objeto está elevado sobre encimera (Y >= 0.88 m), no choca con encimeras/isla
        if (wb.isCounter && itemY >= 0.86) continue;
        if (itemsOverlap(boxes, [wb], 0.015)) return true;
    }

    for (const other of STATE.placedItems) {
        if (other.id === item.id || !other.visible || other.ignoreCollision) continue;
        // Comprobar solape vertical en altura Y
        const oY = Number(other.y) || 0;
        const vertOverlap = itemY < oY + other.h - 0.03 && itemY + item.h > oY + 0.03;
        if (!vertOverlap) continue;

        const mine = getAsset(item.archetype), theirs = getAsset(other.archetype);
        if ((mine.tucksUnder && theirs.isTable) || (theirs.tucksUnder && mine.isTable)) continue;

        if (itemsOverlap(boxes, getItemBoxes(other), 0.02)) return true;
    }
    return false;
}

function detectRoomNameForCoord(x, z) {
    for (const r of Object.values(ROOMS)) {
        const [x1, x2, z1, z2] = r.bounds;
        if (x >= x1 && x <= x2 && z >= z1 && z <= z2) return r.id;
    }
    return ROOMS.salon ? 'salon' : Object.keys(ROOMS)[0];
}

function getBlockedOpening(item) {
    if (item.ignoreCollision || (item.y || 0) > 0.5 || item.h < 0.08) return null;
    const boxes = getItemBoxes(item);
    return openingZones.find((zone) => itemsOverlap(boxes, [zone], 0.04)) || null;
}

// Huella real en planta: algunos muebles (sofá chaise) no son un rectángulo completo
function getItemBoxes(item) {
    const asset = getAsset(item.archetype);
    if (!asset.footprint || item.parts) return [getItemAABB2D(item)];
    const rad = THREE.MathUtils.degToRad(item.rotDeg || 0);
    return asset.footprint(item).map(([lx, lz, w, d]) => getItemAABB2D({
        x: item.x + lx * Math.cos(rad) + lz * Math.sin(rad),
        z: item.z - lx * Math.sin(rad) + lz * Math.cos(rad),
        w, d, rotDeg: item.rotDeg
    }));
}

function itemsOverlap(boxes, others, margin) {
    return boxes.some((a) => others.some((b) => boxesOverlap(a, b, margin)));
}
~~~

### js/muebles/construir.js
~~~js
'use strict';
// Construye el modelo 3D de un mueble a partir de su ficha en asset/

function buildParametricFurnitureMesh(spec) {
    const g = new THREE.Group();
    const {
        archetype = 'sofa',
        w = 2.0,
        d = 0.9,
        h = 0.82,
        color = '#d8cfc2',
        legColor = '#2c323b',
        subdivisions = 3,
        isGlass = false,
        customParts = null,
        parts = null,
        partsBase = null
    } = spec;
    const features = spec.features || {};

    const mainMat = makeFurnitureMaterial(isGlass ? 'glass' : color, 0.68, features.material);
    const legMat = features.legs === 'wood'
        ? new THREE.MeshStandardMaterial({ map: MATS.oakWood.map, color: new THREE.Color(legColor || '#ffffff').lerp(new THREE.Color(0xffffff), 0.6), roughness: 0.55 })
        : new THREE.MeshStandardMaterial({ color: new THREE.Color(legColor || '#1e293b'), roughness: 0.42, metalness: 0.4 });
    const accentMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(color || '#d8cfc2').offsetHSL(0.01, -0.04, 0.08), roughness: 0.8 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.75 });
    const screenMat = new THREE.MeshPhysicalMaterial({ color: 0x0b1120, roughness: 0.12, clearcoat: 0.95 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.2, metalness: 0.88 });

    const addLegs = (legH, inset = 0.06, radius = 0.018) => {
        if (features.legs === 'none') return;
        [[-w / 2 + inset, -d / 2 + inset], [w / 2 - inset, -d / 2 + inset], [-w / 2 + inset, d / 2 - inset], [w / 2 - inset, d / 2 - inset]].forEach(([lx, lz]) => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.75, legH, 10), legMat);
            leg.position.set(lx, legH / 2, lz);
            leg.castShadow = true;
            g.add(leg);
        });
    };

    const shadowed = (mesh, x, y, z) => {
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        g.add(mesh);
        return mesh;
    };
    const box = (bw, bh, bd, x, y, z, mat = mainMat, r = 0) => shadowed(new THREE.Mesh(roundedGeometry(bw, bh, bd, r), mat), x, y, z);
    const cyl = (rTop, rBot, ch, x, y, z, mat = mainMat) => shadowed(new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, ch, 24), mat), x, y, z);
    const ctx = { g, type: archetype, isGlass, w, d, h, color, features, subdivisions, mainMat, legMat, accentMat, whiteMat, screenMat, chromeMat, addLegs, box, cyl };

    // Modelo por piezas (IA a partir de la ficha/foto): cm relativos al centro de la huella y al suelo
    if (Array.isArray(parts) && parts.length > 0) {
        const base = partsBase || { w, h, d };
        const model = buildPartsGroup(parts, color);
        model.scale.set(w / base.w, h / base.h, d / base.d);
        g.add(model);
        return g;
    }

    // Si Gemini IA generó una composición 3D a medida por sub-piezas
    if (Array.isArray(customParts) && customParts.length > 0) {
        customParts.forEach((pt) => {
            const pw = (pt.rw || 0.5) * w;
            const ph = (pt.rh || 0.5) * h;
            const pd = (pt.rd || 0.5) * d;
            const pMat = makeFurnitureMaterial(pt.color || color, 0.55);
            const mesh = pt.shape === 'cylinder'
                ? new THREE.Mesh(new THREE.CylinderGeometry(pw / 2, pw / 2, ph, 20), pMat)
                : new THREE.Mesh(new THREE.BoxGeometry(pw, ph, pd), pMat);
            mesh.position.set((pt.rx || 0) * w, (pt.ry ?? 0.5) * h, (pt.rz || 0) * d);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            g.add(mesh);
        });
        return g;
    }

    getAsset(archetype).build(ctx);
    return g;
}
~~~

### js/muebles/formas.js
~~~js
'use strict';
// Formas y piezas compartidas por los muebles de asset/

function makeFurnitureMaterial(colorOrPreset, roughness = 0.65, kind = '') {
    if (colorOrPreset === 'glass' || kind === 'glass') {
        return new THREE.MeshPhysicalMaterial({
            color: 0xdff3f8, transparent: true, opacity: 0.48, roughness: 0.06, clearcoat: 0.9
        });
    }
    const params = { color: new THREE.Color(colorOrPreset || '#cfc8bc'), roughness };
    if (kind && PART_MATERIALS[kind]) Object.assign(params, PART_MATERIALS[kind]);
    if (kind === 'wood') {
        params.map = MATS.oakWood.map;
        params.color.lerp(new THREE.Color(0xffffff), 0.3);
    }
    return new THREE.MeshStandardMaterial(params);
}

function roundedGeometry(w, h, d, r = 0) {
    const rr = Math.min(r, w / 2.05, h / 2.05, d / 2.05);
    return rr > 0.002 ? new RoundedBoxGeometry(w, h, d, 3, rr) : new THREE.BoxGeometry(w, h, d);
}

const PART_MATERIALS = {
    wood:   { roughness: 0.6 },
    metal:  { roughness: 0.3, metalness: 0.8 },
    fabric: { roughness: 0.95 },
    leather:{ roughness: 0.45 },
    glass:  { roughness: 0.06, transparent: true, opacity: 0.42 },
    gloss:  { roughness: 0.15, metalness: 0.05 },
    mirror: { roughness: 0.04, metalness: 0.95 },
    light:  { roughness: 0.5, emissive: 0xffe9b0, emissiveIntensity: 0.6 },
    matte:  { roughness: 0.75 }
};

function buildPartsGroup(parts, mainColor) {
    const group = new THREE.Group();
    parts.forEach((p) => {
        const [pw, ph, pd] = p.size.map((v) => v / 100);
        const params = { ...(PART_MATERIALS[p.material] || PART_MATERIALS.matte) };
        params.color = new THREE.Color(p.main ? mainColor : p.color || mainColor);
        if (p.material === 'wood') params.map = MATS.oakWood.map;
        if (p.material === 'wood' && !p.main) params.color.lerp(new THREE.Color(0xffffff), 0.35);
        let geo;
        if (p.shape === 'cylinder' || p.shape === 'cone') {
            geo = new THREE.CylinderGeometry(p.shape === 'cone' ? pw * 0.3 : pw / 2, pw / 2, ph, 28);
            geo.scale(1, 1, pd / pw);
        } else if (p.shape === 'sphere') {
            geo = new THREE.SphereGeometry(0.5, 24, 16);
            geo.scale(pw, ph, pd);
        } else if (p.shape === 'torus') {
            geo = new THREE.TorusGeometry(Math.max(0.01, pw / 2 - pd / 2), pd / 2, 12, 36);
        } else {
            geo = roundedGeometry(pw, ph, pd, (p.radius || 0) / 100);
        }
        const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(params));
        mesh.position.set(p.pos[0] / 100, p.pos[1] / 100, p.pos[2] / 100);
        mesh.rotation.set(...(p.rot || [0, 0, 0]).map((v) => THREE.MathUtils.degToRad(v)));
        mesh.castShadow = p.material !== 'glass';
        mesh.receiveShadow = true;
        group.add(mesh);
    });
    return group;
}

// Frente con cajones y/o puertas sobre un cuerpo (cajones arriba, puertas abajo)
function addFronts({ w, d, box, mainMat, legMat, chromeMat, features }, y0, y1, drawers, doors) {
    const frontMat = mainMat.clone();
    frontMat.color.offsetHSL(0, 0, 0.035);
    const usable = y1 - y0;
    const doorH = doors ? (drawers ? usable * 0.62 : usable) : 0;
    const drawerH = usable - doorH;
    const z = d / 2 + 0.006;
    if (drawers) {
        // Hasta 3 cajones van en una fila si hay puertas; el resto se reparte en filas
        const cols = doors ? Math.min(drawers, 3) : w > 1.0 && drawers > 3 ? 2 : 1;
        const rows = Math.ceil(drawers / cols);
        for (let i = 0; i < drawers; i++) {
            const cw = w / cols;
            const rh = drawerH / rows;
            const x = -w / 2 + cw * (i % cols) + cw / 2;
            const y = y1 - rh * Math.floor(i / cols) - rh / 2;
            box(cw - 0.015, rh - 0.015, 0.016, x, y, z, frontMat, 0.004);
            box(Math.min(0.14, cw * 0.3), 0.014, 0.018, x, y, z + 0.018, chromeMat);
        }
    }
    for (let i = 0; i < doors; i++) {
        const cw = w / doors;
        const x = -w / 2 + cw * i + cw / 2;
        const slide = features.sliding ? (i % 2) * 0.018 : 0;
        box(cw - (features.sliding ? 0 : 0.012), doorH - 0.015, 0.016, x, y0 + doorH / 2, z + slide, features.mirrorDoor && i === Math.floor(doors / 2) ? MATS.mirror : frontMat, 0.004);
        const hx = features.sliding ? x - cw * 0.42 : x + (i % 2 ? -1 : 1) * cw * 0.38;
        box(0.014, Math.min(0.28, doorH * 0.3), 0.018, hx, y0 + doorH / 2, z + slide + 0.018, legMat);
    }
}

function cabinetBuilder(defaultDrawers, defaultDoors, legHeight) {
    return (ctx) => {
        const { w, d, h, features, box, addLegs } = ctx;
        const legH = features.legs === 'none' ? 0.02 : features.legs ? Math.max(legHeight, 0.12) : legHeight;
        const explicit = features.drawers || features.doors;
        const drawers = explicit ? features.drawers || 0 : defaultDrawers;
        const doors = explicit ? features.doors || 0 : defaultDoors;
        addLegs(legH, 0.05, 0.018);
        box(w, h - legH, d, 0, legH + (h - legH) / 2, 0, ctx.mainMat, 0.006);
        box(w + 0.012, 0.022, d + 0.012, 0, h - 0.011, 0, ctx.mainMat, 0.004);
        addFronts(ctx, legH + 0.015, h - 0.03, drawers, doors);
    };
}

function sofaBuilder({ w, d, h, features, box, addLegs, mainMat, accentMat }, single = false) {
    const legH = features.legs === 'none' ? 0.03 : 0.10;
    addLegs(legH, 0.07, 0.022);
    const armW = Math.min(0.18, w * (single ? 0.17 : 0.09));
    const seatW = w - armW * 2;
    const seats = single ? 1 : features.seats || Math.max(2, Math.min(4, Math.round(seatW / 0.68)));
    const baseH = 0.22;
    const backD = Math.min(0.22, d * 0.25);
    box(w, baseH, d, 0, legH + baseH / 2, 0, mainMat, 0.04);
    box(w, h - legH - baseH, backD, 0, legH + baseH + (h - legH - baseH) / 2, -d / 2 + backD / 2, mainMat, 0.07);
    [-1, 1].forEach((s) => box(armW, 0.30, d - 0.02, s * (w / 2 - armW / 2), legH + baseH + 0.11, 0.005, mainMat, 0.06));
    const cw = seatW / seats;
    for (let i = 0; i < seats; i++) {
        const x = -seatW / 2 + cw * i + cw / 2;
        box(cw - 0.012, 0.14, d - backD - 0.02, x, legH + baseH + 0.07, backD / 2, accentMat, 0.055);
        const cushion = box(cw - 0.03, Math.max(0.18, h - legH - baseH - 0.16), 0.15, x, legH + baseH + 0.14 + Math.max(0.18, h - legH - baseH - 0.16) / 2, -d / 2 + backD + 0.04, accentMat, 0.065);
        cushion.rotation.x = -0.12;
    }
}

function deskBuilder({ w, d, h, features, box, mainMat, legMat }) {
    box(w, 0.036, d, 0, h - 0.018, 0, mainMat, 0.006);
    const drawers = features.drawers || 0;
    const unitW = drawers ? Math.min(0.42, w * 0.32) : 0;
    [[-w / 2 + 0.05, d / 2 - 0.05], [-w / 2 + 0.05, -d / 2 + 0.05], [w / 2 - 0.05, d / 2 - 0.05], [w / 2 - 0.05, -d / 2 + 0.05]].forEach(([x, z]) => {
        if (!(drawers && x > 0)) box(0.04, h - 0.036, 0.04, x, (h - 0.036) / 2, z, legMat);
    });
    if (!drawers) return;
    const ux = w / 2 - unitW / 2 - 0.02;
    box(unitW, h - 0.036, d - 0.04, ux, (h - 0.036) / 2, 0, mainMat);
    for (let i = 0; i < drawers; i++) {
        const rh = (h - 0.10) / drawers;
        const y = 0.05 + rh * i + rh / 2;
        box(unitW - 0.03, rh - 0.014, 0.012, ux, y, d / 2 - 0.014, mainMat);
        box(0.10, 0.012, 0.016, ux, y, d / 2 + 0.002, legMat);
    }
}

function lampBuilder({ w, h, cyl, mainMat, legMat }) {
    cyl(w * 0.3, w * 0.32, 0.025, 0, 0.0125, 0, legMat);
    cyl(0.012, 0.012, h * 0.82, 0, h * 0.41, 0, legMat);
    const shade = mainMat.clone();
    shade.emissive = new THREE.Color(0xffe2a0);
    shade.emissiveIntensity = 0.45;
    cyl(w * 0.34, w * 0.5, h * 0.22, 0, h - h * 0.11, 0, shade);
}

// Sofá chaise longue: sideSign -1 = chaise en -X, +1 = chaise en +X
function chaiseBuilder(sideSign) {
    return ({ g, w, d, h, mainMat, accentMat, legMat, box }) => {
        const isLeft = sideSign < 0;
        const legH = 0.09;
        const mainD = Math.min(d * 0.58, 0.94);
        const chaiseW = w * 0.37;
        const sofaW = w - chaiseW;

        const baseMain = new THREE.Mesh(new THREE.BoxGeometry(sofaW, 0.26, mainD), mainMat);
        baseMain.position.set(-sideSign * (chaiseW / 2), legH + 0.13, -d / 2 + mainD / 2);
        baseMain.castShadow = true;

        const baseChaise = new THREE.Mesh(new THREE.BoxGeometry(chaiseW, 0.26, d), mainMat);
        baseChaise.position.set(sideSign * (w / 2 - chaiseW / 2), legH + 0.13, 0);
        baseChaise.castShadow = true;

        const back = new THREE.Mesh(new THREE.BoxGeometry(w, h - legH - 0.24, 0.20), mainMat);
        back.position.set(0, legH + 0.24 + (h - legH - 0.24) / 2, -d / 2 + 0.10);
        back.castShadow = true;

        const armL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, isLeft ? mainD * 0.85 : mainD), mainMat);
        armL.position.set(-w / 2 + 0.07, legH + 0.24, -d / 2 + (isLeft ? mainD * 0.85 : mainD) / 2);
        const armR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, !isLeft ? mainD * 0.85 : mainD), mainMat);
        armR.position.set(w / 2 - 0.07, legH + 0.24, -d / 2 + (!isLeft ? mainD * 0.85 : mainD) / 2);

        const cushChaise = new THREE.Mesh(new THREE.BoxGeometry(chaiseW - 0.15, 0.13, d - 0.24), accentMat);
        cushChaise.position.set(sideSign * (w / 2 - chaiseW / 2 - 0.03), legH + 0.31, 0.08);
        cushChaise.castShadow = true;

        const cushSofa = new THREE.Mesh(new THREE.BoxGeometry(sofaW - 0.16, 0.13, mainD - 0.24), accentMat);
        cushSofa.position.set(-sideSign * (chaiseW / 2 - 0.04), legH + 0.31, -d / 2 + mainD / 2 + 0.08);
        cushSofa.castShadow = true;

        // Patas solo bajo la huella en L
        const inner = sideSign * (w / 2 - chaiseW + 0.06);
        const outer = sideSign * (w / 2 - 0.10);
        [[-sideSign * (w / 2 - 0.10), -d / 2 + 0.10], [-sideSign * (w / 2 - 0.10), -d / 2 + mainD - 0.10], [outer, -d / 2 + 0.10], [outer, d / 2 - 0.10], [inner, d / 2 - 0.10]].forEach(([lx, lz]) => {
            box(0.04, legH, 0.04, lx, legH / 2, lz, legMat);
        });
        g.add(baseMain, baseChaise, back, armL, armR, cushChaise, cushSofa);
    };
}

function chaiseFootprint(w, d, sideSign) {
    const mainD = Math.min(d * 0.58, 0.94);
    const chaiseW = w * 0.37;
    return [[0, -d / 2 + mainD / 2, w, mainD], [sideSign * (w - chaiseW) / 2, 0, chaiseW, d]];
}

// Mueble liso con una entrecalle, salvo que la ficha indique cajones o puertas
function plainUnlessDetailed(detailedBuilder) {
    return (ctx) => {
        const { g, w, d, h, features, mainMat, legMat, addLegs } = ctx;
        if (features.drawers || features.doors) return detailedBuilder(ctx);
        const legH = 0.06;
        addLegs(legH, 0.05, 0.016);
        const body = new THREE.Mesh(new THREE.BoxGeometry(w, h - legH, d), mainMat);
        body.position.y = legH + (h - legH) / 2;
        body.castShadow = true;
        body.receiveShadow = true;
        // Entrecalles de puertas
        const seam = new THREE.Mesh(new THREE.BoxGeometry(0.008, h - legH - 0.06, 0.012), legMat);
        seam.position.set(0, legH + (h - legH) / 2, d / 2 + 0.004);
        g.add(body, seam);
    };
}

function simpleSeat({ g, w, d, h, mainMat, addLegs }, isStool) {
    const seatY = isStool ? h * 0.90 : h * 0.52;
    addLegs(seatY, Math.min(0.05, w * 0.15), 0.014);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(w, 0.055, d), mainMat);
    seat.position.y = seatY;
    seat.castShadow = true;
    g.add(seat);
    if (!isStool && h - seatY > 0.1) {
        const back = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, h - seatY, 0.04), mainMat);
        back.position.set(0, seatY + (h - seatY) / 2, -d / 2 + 0.02);
        g.add(back);
    }
}

function plainBox({ g, w, d, h, mainMat }) {
    const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mainMat);
    box.position.y = h / 2;
    box.castShadow = true;
    g.add(box);
}

// Cuerpo del proyector: carcasa abajo, soporte hasta el techo y lente hacia delante (+Z)
function buildProjector({ w, d, h, box, cyl, mainMat, legMat }) {
    box(w, 0.11, d, 0, 0.055, 0, mainMat, 0.025);
    cyl(0.018, 0.018, h - 0.12, 0, 0.11 + (h - 0.12) / 2, -d * 0.15, legMat);
    box(0.12, 0.012, 0.12, 0, h - 0.006, -d * 0.15, legMat);
    cyl(0.036, 0.036, 0.03, w * 0.2, 0.055, d / 2 + 0.008, legMat).rotation.x = Math.PI / 2;
}

let starrySeaTexture = null;
function getStarrySeaTexture() {
    if (starrySeaTexture) return starrySeaTexture;
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 576;
    const ctx = c.getContext('2d');
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const horizon = 370;
    const fill = (y0, y1, stops) => {
        const gradient = ctx.createLinearGradient(0, y0, 0, y1);
        stops.forEach((color, i) => gradient.addColorStop(i / (stops.length - 1), color));
        ctx.fillStyle = gradient;
        ctx.fillRect(0, y0, c.width, y1 - y0);
    };
    const dot = (x, y, r, color) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    };
    fill(0, horizon, ['#050a1f', '#0d1b45', '#2a3f73']);
    for (let i = 0; i < 420; i++) dot(random() * c.width, random() * (horizon - 25), random() * (i % 40 ? 1.4 : 3), `rgba(255,255,${200 + Math.floor(random() * 55)},${0.45 + random() * 0.55})`);
    [[95, 'rgba(255,244,205,0.10)'], [62, 'rgba(255,244,205,0.18)'], [42, '#fdf3cf']].forEach(([r, color]) => dot(760, 110, r, color));
    fill(horizon, c.height, ['#1d3560', '#0a1736', '#030817']);
    ctx.lineCap = 'round';
    const stroke = (x, y, length, color) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - length / 2, y);
        ctx.quadraticCurveTo(x, y - 4, x + length / 2, y);
        ctx.stroke();
    };
    for (let i = 0; i < 260; i++) stroke(random() * c.width, horizon + 6 + random() * (c.height - horizon - 8), 14 + random() * 50, `rgba(130,170,225,${0.08 + random() * 0.18})`);
    for (let y = horizon + 5; y < c.height; y += 6) stroke(760 + (random() - 0.5) * (y - horizon) * 0.7, y, 20 + random() * (30 + (y - horizon) * 0.5), `rgba(255,236,180,${0.3 + random() * 0.45})`);
    starrySeaTexture = new THREE.CanvasTexture(c);
    starrySeaTexture.colorSpace = THREE.SRGBColorSpace;
    return starrySeaTexture;
}

// Distancia horizontal hasta la primera pared u obra que hay delante
function distanceToWall(x, z, dirX, dirZ, max = 4) {
    return wallBoxes2D.reduce((best, wall) => {
        if (!wall.isWall) return best;
        let near = 0, far = best;
        for (const [origin, dir, lo, hi] of [[x, dirX, wall.minX, wall.maxX], [z, dirZ, wall.minZ, wall.maxZ]]) {
            if (Math.abs(dir) < 1e-6) {
                if (origin < lo || origin > hi) return best;
                continue;
            }
            const t1 = (lo - origin) / dir, t2 = (hi - origin) / dir;
            near = Math.max(near, Math.min(t1, t2));
            far = Math.min(far, Math.max(t1, t2));
        }
        return near <= far && near > 0.05 ? Math.min(best, near) : best;
    }, max);
}

// Imagen y haz de luz; se recolocan solos si se mueve o gira el proyector
function addProjection(g, d) {
    const image = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: getStarrySeaTexture(), side: THREE.DoubleSide, toneMapped: false }));
    const beam = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0x9fc4ff, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    image.raycast = beam.raycast = () => { };
    g.add(image, beam);
    let previous = '';
    g.userData.update = () => {
        const { x, y, z } = g.position;
        const angle = g.rotation.y;
        const distance = distanceToWall(x, z, Math.sin(angle), Math.cos(angle));
        const key = `${distance.toFixed(3)}|${y.toFixed(2)}`;
        if (key === previous) return;
        previous = key;
        const width = Math.min(2.2, distance * 0.85), height = width * 9 / 16;
        const centerY = 1.45 - y, end = distance - 0.012;
        image.position.set(0, centerY, end);
        image.scale.set(width, height, 1);
        const lens = [0.06, 0.055, d / 2];
        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => [sx * width / 2, centerY + sy * height / 2, end]);
        const points = corners.flatMap((corner, i) => [lens, corner, corners[(i + 1) % 4]]).flat();
        beam.geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
        beam.geometry.computeBoundingSphere();
    };
    g.userData.update();
}

// Equipo de un puesto de trabajo sobre un tablero a la altura deskH
function addDeskGear({ g, w, d, legMat, whiteMat, screenMat, chromeMat }, deskH) {
    // Monitor Ultrawide 32" en brazo/soporte (mirando hacia +Z donde se sienta el usuario)
    const monStand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.18, 10), legMat);
    monStand.position.set(-w * 0.10, deskH + 0.09, -d * 0.26);
    const monScreen = new THREE.Mesh(new THREE.BoxGeometry(Math.min(0.72, w * 0.54), 0.34, 0.022), screenMat);
    monScreen.position.set(-w * 0.10, deskH + 0.27, -d * 0.22);
    monScreen.castShadow = true;
    g.add(monStand, monScreen);

    // Portátil abierto en soporte lateral (+X)
    const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.014, 0.22), chromeMat);
    lapBase.position.set(w * 0.28, deskH + 0.01, -d * 0.08);
    lapBase.rotation.y = -0.22;
    const lapScreen = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.21, 0.01), screenMat);
    lapScreen.position.set(w * 0.295, deskH + 0.11, -d * 0.18);
    lapScreen.rotation.y = -0.22;
    lapScreen.rotation.x = -0.22;
    g.add(lapBase, lapScreen);

    // Alfombrilla, teclado y ratón
    const matPad = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.004, 0.26), legMat);
    matPad.position.set(-w * 0.08, deskH + 0.003, d * 0.14);
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.012, 0.12), whiteMat);
    kb.position.set(-w * 0.13, deskH + 0.01, d * 0.15);
    const mouse = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 10), whiteMat);
    mouse.scale.set(0.8, 0.45, 1.3);
    mouse.position.set(w * 0.12, deskH + 0.01, d * 0.15);
    g.add(matPad, kb, mouse);
}

// Escritorio elevable eléctrico: pies en T, dos columnas telescópicas y mando frontal
function buildStandingDesk(ctx) {
    const { w, d, h, box, mainMat, legMat, chromeMat, screenMat } = ctx;
    const top = h - 0.025;
    [-1, 1].forEach((s) => {
        const x = s * (w / 2 - 0.14);
        box(0.08, 0.03, d - 0.08, x, 0.015, 0, legMat, 0.01);
        box(0.085, 0.45, 0.06, x, 0.255, -d * 0.08, legMat, 0.008);
        box(0.062, top - 0.48, 0.042, x, 0.48 + (top - 0.48) / 2, -d * 0.08, chromeMat, 0.006);
        box(0.06, 0.03, d - 0.16, x, top - 0.015, 0, legMat);
    });
    box(w - 0.34, 0.05, 0.035, 0, top - 0.055, -d * 0.08, legMat);
    box(w, 0.025, d, 0, h - 0.0125, 0, mainMat, 0.006);
    box(0.12, 0.022, 0.045, w * 0.34, top - 0.011, d / 2 - 0.03, screenMat, 0.006);
    addDeskGear(ctx, h);
}

// Diván de la cama nido: respaldo y laterales, colchón y cajón inferior. offsetZ lo pega a la pared cuando está abierto
function buildTrundleBed({ w, d, h, box, mainMat, accentMat, legMat, whiteMat, offsetZ = 0 }) {
    const back = -d / 2 + offsetZ;
    box(w, h, 0.05, 0, h / 2, back + 0.025, mainMat, 0.012);
    [-1, 1].forEach((s) => box(0.06, h * 0.72, d, s * (w / 2 - 0.03), h * 0.36, offsetZ, mainMat, 0.012));
    box(w - 0.12, 0.14, d - 0.07, 0, 0.32, offsetZ + 0.015, mainMat, 0.008);
    box(w - 0.14, 0.14, d - 0.12, 0, 0.45, offsetZ + 0.02, accentMat, 0.05);
    box(w - 0.14, 0.21, d - 0.06, 0, 0.13, offsetZ + 0.01, mainMat, 0.008);
    [-1, 1].forEach((s) => box(0.14, 0.016, 0.02, s * w * 0.22, 0.14, offsetZ + d / 2 - 0.01, legMat));
    [-1, 0, 1].forEach((s) => box(w * 0.22, 0.3, 0.14, s * w * 0.27, 0.66, back + 0.15, accentMat, 0.06));
}

// Sofá cama abierto: el arrastre rellena la L y queda una cama de 227 × 160 cm con la cabecera en un lateral
function buildSofaBedOpen({ w, d, h, box, mainMat, accentMat, legMat, whiteMat }) {
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(0.05, 0.09, 0.05, sx * (w / 2 - 0.09), 0.045, sz * (d / 2 - 0.09), legMat)));
    box(w, 0.26, d, 0, 0.22, 0, mainMat, 0.03);
    box(w, h - 0.33, 0.2, 0, 0.33 + (h - 0.33) / 2, -d / 2 + 0.1, mainMat, 0.07);
    [-1, 1].forEach((s) => box(0.14, 0.24, 0.75, s * (w / 2 - 0.07), 0.45, -d / 2 + 0.375, mainMat, 0.05));
    box(w - 0.3, 0.12, d - 0.22, 0, 0.41, 0.1, accentMat, 0.05);
    [-0.25, 0.45].forEach((z) => box(0.38, 0.11, 0.6, -w / 2 + 0.38, 0.51, z, whiteMat, 0.05));
    box(w * 0.5, 0.035, d - 0.24, w * 0.17, 0.48, 0.1, mainMat, 0.015);
}
~~~

### js/muebles/gestion.js
~~~js
'use strict';
// Añadir, reconstruir y quitar muebles

function addFurnitureToScene(itemData, selectAfter = true) {
    const id = itemData.id || `item_${STATE.nextUid++}`;
    const item = {
        id,
        tplId: itemData.tplId || 'custom',
        name: itemData.name || 'Mueble',
        archetype: itemData.archetype || 'cabinet',
        w: Number(itemData.w) || 1.0,
        d: Number(itemData.d) || 0.6,
        h: Number(itemData.h) || 0.8,
        y: Number(itemData.y ?? 0),
        color: itemData.color || '#cfc8bc',
        legColor: itemData.legColor || '#1e293b',
        subdivisions: itemData.subdivisions || 3,
        isGlass: Boolean(itemData.isGlass),
        ignoreCollision: Boolean(itemData.ignoreCollision || getAsset(itemData.archetype).ignoreCollision),
        customParts: itemData.customParts || null,
        features: itemData.features || null,
        parts: itemData.parts || null,
        partsBase: itemData.partsBase || null,
        home: itemData.home || null,
        price: Number(itemData.price ?? 0),
        url: itemData.url || '',
        x: Number(itemData.x ?? 1.8),
        z: Number(itemData.z ?? 2.1),
        rotDeg: Number(itemData.rotDeg ?? 0),
        room: itemData.room || detectRoomNameForCoord(itemData.x ?? 1.8, itemData.z ?? 2.1),
        visible: itemData.visible !== false,
        mesh: null
    };

    const mesh = buildParametricFurnitureMesh(item);
    mesh.position.set(item.x, item.y, item.z);
    mesh.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);
    mesh.visible = item.visible;
    mesh.userData.furnitureId = id;
    mesh.traverse((ch) => { ch.userData.furnitureId = id; });

    item.mesh = mesh;
    groups.furniture.add(mesh);
    STATE.placedItems.push(item);

    evaluateVRZoneClear();
    if (selectAfter) selectFurniture(id);
    renderActiveFurnitureList();
    updateTotalBudgetUI();
    saveLayoutToStorage();
    return item;
}

// Pasa un mueble a su otra variante (chaise izquierda/derecha, cama abierta/cerrada) sin moverlo de la pared
function flipFurnitureData(item) {
    const current = getAsset(item.archetype);
    if (current.pinBackOnFlip) {
        const depth = getAsset(current.flipTo).size[1] / 100;
        const delta = (depth - item.d) / 2;
        const rad = THREE.MathUtils.degToRad(item.rotDeg || 0);
        item.x += Math.sin(rad) * delta;
        item.z += Math.cos(rad) * delta;
        item.d = depth;
    }
    if (current.heightOnFlip) item.h = getAsset(current.flipTo).size[2] / 100;
    item.archetype = current.flipTo;
}

// Tras abrir o cerrar un mueble con chairSpot/returnsChairs, aparta o devuelve las sillas de oficina
function parkChairs(bed, items) {
    const asset = getAsset(bed.archetype);
    if (!asset.chairSpot && !asset.returnsChairs) return;
    const boxes = getItemBoxes(bed);
    items.filter((i) => i.archetype === 'office_chair').forEach((chair) => {
        if (asset.chairSpot && !chair.home && itemsOverlap(boxes, [getItemAABB2D(chair)], 0.02)) {
            const [along, fromBack] = asset.chairSpot;
            const rad = THREE.MathUtils.degToRad(bed.rotDeg || 0);
            const z = fromBack - bed.d / 2;
            chair.home = { x: chair.x, z: chair.z, rotDeg: chair.rotDeg };
            chair.x = bed.x + along * Math.cos(rad) + z * Math.sin(rad);
            chair.z = bed.z - along * Math.sin(rad) + z * Math.cos(rad);
            chair.rotDeg = 0;
        } else if (asset.returnsChairs && chair.home) {
            Object.assign(chair, chair.home);
            chair.home = null;
        }
        chair.mesh?.position.set(chair.x, chair.y || 0, chair.z);
        if (chair.mesh) chair.mesh.rotation.y = THREE.MathUtils.degToRad(chair.rotDeg);
    });
}

function rebuildFurnitureMesh(item) {
    if (item.mesh) groups.furniture.remove(item.mesh);
    const mesh = buildParametricFurnitureMesh(item);
    mesh.position.set(item.x, item.y, item.z);
    mesh.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);
    mesh.visible = item.visible;
    mesh.userData.furnitureId = item.id;
    mesh.traverse((ch) => { ch.userData.furnitureId = item.id; });
    item.mesh = mesh;
    groups.furniture.add(mesh);
    evaluateVRZoneClear();
}

function removeFurnitureById(id) {
    const idx = STATE.placedItems.findIndex((i) => i.id === id);
    if (idx === -1) return;
    const item = STATE.placedItems[idx];
    if (item.mesh) groups.furniture.remove(item.mesh);
    STATE.placedItems.splice(idx, 1);
    if (STATE.selectedId === id) selectFurniture(null);
    evaluateVRZoneClear();
    renderActiveFurnitureList();
    updateTotalBudgetUI();
    saveLayoutToStorage();
    showToast(`🗑️ "${item.name}" quitado del plano`);
}
~~~

### js/muebles/inspector-eventos.js
~~~js
'use strict';
// Botones y campos del panel del mueble seleccionado

function setupInspectorEvents() {
    // Inspector flotante del mueble seleccionado
    document.getElementById('btn-insp-close').addEventListener('click', () => selectFurniture(null));

    document.getElementById('insp-name-input').addEventListener('change', (e) => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        item.name = e.target.value.trim() || item.name;
        renderActiveFurnitureList();
        saveLayoutToStorage();
    });

    document.getElementById('btn-mirror-side').addEventListener('click', () => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        const mirrorTo = item && getAsset(item.archetype).mirrorTo;
        if (!mirrorTo) return;
        item.archetype = mirrorTo;
        rebuildFurnitureMesh(item);
        selectFurniture(item.id);
        saveLayoutToStorage();
        showToast('↔ Lado del Chaise Longue invertido');
    });

    document.getElementById('btn-flip-chaise').addEventListener('click', () => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        const currentAsset = item && getAsset(item.archetype);
        if (!currentAsset?.flipTo) return;
        flipFurnitureData(item);
        rebuildFurnitureMesh(item);
        parkChairs(item, STATE.placedItems);
        selectFurniture(item.id);
        saveLayoutToStorage();
        showToast(currentAsset.flipToast || '↔ Lado del Chaise Longue invertido');
    });

    const applyRot = (deg) => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        item.rotDeg = ((deg % 360) + 360) % 360;
        item.mesh.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);
        document.getElementById('insp-rot-slider').value = Math.round(item.rotDeg);
        document.getElementById('insp-rot-val').textContent = `${Math.round(item.rotDeg)}°`;
        updateSelectionVisuals();
        saveLayoutToStorage();
    };

    document.getElementById('insp-rot-slider').addEventListener('input', (e) => applyRot(parseFloat(e.target.value)));
    document.getElementById('btn-rot-m45').addEventListener('click', () => {
        const it = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (it) applyRot(it.rotDeg - 45);
    });
    document.getElementById('btn-rot-p45').addEventListener('click', () => {
        const it = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (it) applyRot(it.rotDeg + 45);
    });
    document.getElementById('btn-rot-p90').addEventListener('click', () => {
        const it = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (it) applyRot(it.rotDeg + 90);
    });

    ['insp-w', 'insp-d', 'insp-h', 'insp-y'].forEach((id) => {
        document.getElementById(id).addEventListener('change', () => {
            const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
            if (!item) return;
            item.w = clampInt(parseInt(document.getElementById('insp-w').value, 10), 10, 600) / 100;
            item.d = clampInt(parseInt(document.getElementById('insp-d').value, 10), 5, 600) / 100;
            item.h = clampInt(parseInt(document.getElementById('insp-h').value, 10), 2, 250) / 100;
            item.y = clampInt(parseInt(document.getElementById('insp-y').value, 10), 0, 210) / 100;
            rebuildFurnitureMesh(item);
            updateSelectionVisuals();
            renderActiveFurnitureList();
            saveLayoutToStorage();
        });
    });

    document.getElementById('insp-price').addEventListener('input', (e) => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        item.price = parseFloat(e.target.value) || 0;
        renderActiveFurnitureList();
        updateTotalBudgetUI();
        saveLayoutToStorage();
    });

    document.getElementById('insp-url').addEventListener('change', (e) => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        item.url = e.target.value.trim();
        selectFurniture(item.id);
        saveLayoutToStorage();
    });

    document.getElementById('insp-color').addEventListener('input', (e) => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        item.color = e.target.value;
        item.isGlass = false;
        rebuildFurnitureMesh(item);
        renderActiveFurnitureList();
        saveLayoutToStorage();
    });

    document.getElementById('btn-insp-dup').addEventListener('click', () => {
        const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
        if (!item) return;
        addFurnitureToScene({ ...item, id: undefined, x: item.x + 0.30, z: item.z + 0.30 }, true);
        showToast(`📋 "${item.name}" duplicado`);
    });

    document.getElementById('btn-insp-del').addEventListener('click', () => {
        if (STATE.selectedId) removeFurnitureById(STATE.selectedId);
    });
}
~~~

### js/muebles/inspector.js
~~~js
'use strict';
// Panel del mueble seleccionado y cotas de paso

let activeClearanceLabels = [];

function updateSelectionVisuals() {
    groups.selectionHelper.clear();
    const clearLayer = document.getElementById('overlay-clearances');
    clearLayer.innerHTML = '';
    activeClearanceLabels = [];
    evaluateVRZoneClear();

    const item = STATE.placedItems.find((i) => i.id === STATE.selectedId);
    const panel = document.getElementById('inspector-panel');

    if (!item || !item.visible) {
        panel.classList.add('hidden');
        return;
    }

    panel.classList.remove('hidden');
    const colliding = checkItemCollision(item);
    const haloColor = colliding ? 0xf43f5e : 0x6366f1;

    // Mostrar botón de variante (cambiar lado Chaise Longue o desplegar/plegar cama)
    const chaiseRow = document.getElementById('insp-chaise-row');
    const { flipTo, sideLabel, flipActionLabel, mirrorTo } = getAsset(item.archetype);
    document.getElementById('btn-mirror-side').classList.toggle('hidden', !mirrorTo);
    if (flipTo) {
        chaiseRow.classList.remove('hidden');
        const actionSpan = document.querySelector('#btn-flip-chaise > span:first-child');
        if (actionSpan) actionSpan.textContent = flipActionLabel || '↔ Cambiar lado del Chaise Longue';
        document.getElementById('chaise-side-label').textContent = sideLabel || '';
    } else {
        chaiseRow.classList.add('hidden');
    }

    const statusEl = document.getElementById('insp-status');
    const blocked = getBlockedOpening(item);
    if (colliding) {
        statusEl.textContent = '⚠️ Aviso: Choca con pared u otro mueble';
        statusEl.className = 'text-[11px] text-rose-400 font-semibold mt-0.5';
    } else if (blocked) {
        statusEl.textContent = `⚠️ Invade el espacio de apertura de ${blocked.label}`;
        statusEl.className = 'text-[11px] text-amber-300 font-semibold mt-0.5';
    } else {
        const rName = ROOMS[detectRoomNameForCoord(item.x, item.z)]?.name || 'Vivienda';
        statusEl.textContent = `✓ En ${rName} · Medidas OK`;
        statusEl.className = 'text-[11px] text-emerald-400 font-medium mt-0.5';
    }

    const ringGroup = new THREE.Group();
    ringGroup.position.set(item.x, item.y + 0.01, item.z);
    ringGroup.rotation.y = THREE.MathUtils.degToRad(item.rotDeg);

    const pad = new THREE.Mesh(
        new THREE.PlaneGeometry(item.w + 0.06, item.d + 0.06),
        new THREE.MeshBasicMaterial({ color: haloColor, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
    );
    pad.rotation.x = -Math.PI / 2;
    ringGroup.add(pad);

    const boxWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(item.w + 0.03, item.h + 0.02, item.d + 0.03)),
        new THREE.LineBasicMaterial({ color: haloColor })
    );
    boxWire.position.y = item.h / 2;
    ringGroup.add(boxWire);
    groups.selectionHelper.add(ringGroup);

    // Cotas dinámicas de distancia a paredes/obstáculos en los 4 ejes
    const box = getItemAABB2D(item);
    const obstacles = [
        ...wallBoxes2D.filter((wb) => !(wb.isCounter && item.y >= 0.86)),
        ...STATE.placedItems
            .filter((o) => o.id !== item.id && o.visible && !o.ignoreCollision && Math.abs((o.y || 0) - item.y) < 0.5)
            .flatMap((o) => getItemBoxes(o))
    ];

    const dirs = [
        { startX: box.minX, startZ: item.z, dx: -1, dz: 0 },
        { startX: box.maxX, startZ: item.z, dx: 1, dz: 0 },
        { startX: item.x, startZ: box.minZ, dx: 0, dz: -1 },
        { startX: item.x, startZ: box.maxZ, dx: 0, dz: 1 }
    ];

    const lineMat = new THREE.LineDashedMaterial({ color: 0x38bdf8, dashSize: 0.08, gapSize: 0.05 });

    for (const d of dirs) {
        let bestDist = 4.5;
        for (const ob of obstacles) {
            if (d.dx !== 0) {
                if (item.z >= ob.minZ - 0.05 && item.z <= ob.maxZ + 0.05) {
                    const dist = d.dx < 0 ? d.startX - ob.maxX : ob.minX - d.startX;
                    if (dist >= 0 && dist < bestDist) bestDist = dist;
                }
            } else {
                if (item.x >= ob.minX - 0.05 && item.x <= ob.maxX + 0.05) {
                    const dist = d.dz < 0 ? d.startZ - ob.maxZ : ob.minZ - d.startZ;
                    if (dist >= 0 && dist < bestDist) bestDist = dist;
                }
            }
        }

        if (bestDist > 0.04 && bestDist < 3.9) {
            const endX = d.startX + d.dx * bestDist;
            const endZ = d.startZ + d.dz * bestDist;
            const lGeo = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(d.startX, item.y + 0.04, d.startZ),
                new THREE.Vector3(endX, item.y + 0.04, endZ)
            ]);
            const line = new THREE.Line(lGeo, lineMat);
            line.computeLineDistances();
            groups.selectionHelper.add(line);

            const tag = document.createElement('div');
            tag.className = `clearance-tag absolute px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold shadow border ${bestDist < 0.58
                    ? 'bg-amber-950/90 text-amber-300 border-amber-500/50'
                    : 'bg-sky-950/90 text-sky-200 border-sky-400/40'
                }`;
            tag.textContent = `${bestDist.toFixed(2).replace('.', ',')} m`;
            clearLayer.appendChild(tag);
            activeClearanceLabels.push({
                el: tag,
                pos: new THREE.Vector3((d.startX + endX) / 2, item.y + 0.08, (d.startZ + endZ) / 2)
            });
        }
    }
}

function selectFurniture(id) {
    STATE.selectedId = id;
    const item = STATE.placedItems.find((i) => i.id === id);
    if (item) {
        document.getElementById('insp-name-input').value = item.name;
        document.getElementById('insp-rot-slider').value = ((item.rotDeg % 360) + 360) % 360;
        document.getElementById('insp-rot-val').textContent = `${Math.round(((item.rotDeg % 360) + 360) % 360)}°`;
        document.getElementById('insp-w').value = Math.round(item.w * 100);
        document.getElementById('insp-d').value = Math.round(item.d * 100);
        document.getElementById('insp-h').value = Math.round(item.h * 100);
        document.getElementById('insp-y').value = Math.round((item.y || 0) * 100);
        document.getElementById('insp-price').value = item.price || '';
        document.getElementById('insp-url').value = item.url || '';
        document.getElementById('insp-color').value = item.color.startsWith('#') ? item.color : '#cfc8bc';

        const linkBtn = document.getElementById('insp-open-url');
        if (item.url && item.url.trim().startsWith('http')) {
            linkBtn.href = item.url.trim();
            linkBtn.classList.remove('hidden');
        } else {
            linkBtn.classList.add('hidden');
        }
    }
    updateSelectionVisuals();
    renderActiveFurnitureList();
}
~~~

### js/muebles/registro.js
~~~js
'use strict';
// Registro de muebles: cada fichero de asset/ llama a registerAsset (ver asset/_plantilla.js)

const ASSETS = {};
const ASSET_ALIASES = {};
const REGISTERED_FILES = new Set();

function registerAsset(definition) {
    const { type, label, size } = definition;
    if (!type || !label || !Array.isArray(size) || size.length !== 3) throw new Error(`Asset incompleto (type, label, size): ${type || label}`);
    if (ASSETS[type]) throw new Error(`Asset repetido: ${type}`);
    const asset = { room: 'salon', baseY: 0, order: 10000, match: [], keywords: [], catalog: [], ...definition };
    if (!asset.build && asset.parts) {
        // Mueble definido solo con piezas (como las que devuelve la IA): se escala a las medidas pedidas
        asset.build = ({ g, w, d, h, color }) => {
            const model = buildPartsGroup(asset.parts, color);
            model.scale.set(w / (size[0] / 100), h / (size[2] / 100), d / (size[1] / 100));
            g.add(model);
        };
    }
    if (!asset.build) throw new Error(`Asset sin build ni parts: ${type}`);
    ASSETS[type] = asset;
    (asset.aliases || []).forEach((alias) => { ASSET_ALIASES[alias] = type; });
    const source = document.currentScript?.getAttribute('src');
    if (source) REGISTERED_FILES.add(source);
}

// Un tipo desconocido (p. ej. de un proyecto antiguo) se dibuja como caja
function getAsset(type) {
    return ASSETS[type] || ASSETS[ASSET_ALIASES[type]] || ASSETS.appliance;
}

function assetList() {
    return Object.values(ASSETS).sort((a, b) => a.order - b.order);
}

function visibleAssets() {
    return assetList().filter((a) => !a.hidden);
}
~~~

### js/nucleo/estado.js
~~~js
'use strict';
// Estado global de la aplicación

/**
 * ============================================================================
 * PLANIFICADOR 3D + PRESUPUESTO — ZETA AVENUE VIVIENDA A-1-2-H (MÁLAGA)
 * Escala métrica estricta verificada con Planos-casa.pdf y COM-065 - A-1-2-H.pdf:
 *   1,00 unidad Three.js = 1,00 metro real.
 *   Origen (0, 0) = Esquina interior Norte-Oeste del Salón.
 *   +X = Este (derecha del plano) | +Z = Sur (abajo del plano) | +Y = Altura.
 * ============================================================================
 */

const STORAGE_KEY = 'zeta_planner_v3_project';

const LEGACY_STORAGE_KEY = 'zeta_avenue_a12h_v2_custom_plan';

const CUSTOM_CAT_KEY = 'zeta_avenue_a12h_v2_user_catalog';

const AI_KEY_STORAGE = 'zeta_planner_gemini_key';

const AI_MODEL_STORAGE = 'zeta_planner_gemini_model';

const WHITE_PAINT = '#f7f5f0';

let ROOMS = A12H_ROOMS;

let PAINT_ZONES = A12H_PAINT_ZONES;

let PLAN_BOUNDS = A12H_BOUNDS;

// Zona de Juego Realidad Virtual (2,00 × 2,00 m en el centro del salón entre sofá y TV 75")
const VR_ZONE = {
    cx: 1.56,
    cz: 2.15,
    w: 2.00,
    d: 2.00
};

const STATE = {
    wallHeight: 1.40,
    viewMode: 'orbit', // 'orbit' | 'top2d' | 'person'
    showPlanDims: true,
    showRoomLabels: true,
    showVRZone: true,
    snapGrid: true,
    sunHour: 13.5,
    plan: { type: 'a12h' },
    paint: {},
    paintRoom: 'salon',
    loading: false,
    selectedCategory: 'Todos',
    placedItems: [],
    selectedId: null,
    isDragging: false,
    dragPlaneY: 0,
    dragOffset: new THREE.Vector3(),
    nextUid: 1,
    // Estado modo Primera Persona (P)
    fpYaw: 1.2,
    fpPitch: -0.05,
    fpKeys: {},
    fpLooking: false
};

let scene, renderer, perspCamera, orthoCamera, activeCamera, controls;

let sunLight, hemiLight, baseBoard, gridHelper;

let vrZoneGroup, vrPadMat, vrBorderMat;

const raycaster = new THREE.Raycaster();

const pointerNDC = new THREE.Vector2();

const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

const groups = {
    architecture: new THREE.Group(),
    dynamicWalls: [],
    doors: new THREE.Group(),
    wardrobes: new THREE.Group(),
    bathrooms: new THREE.Group(),
    kitchen: new THREE.Group(),
    planDimensions: new THREE.Group(),
    furniture: new THREE.Group(),
    selectionHelper: new THREE.Group()
};

const wallBoxes2D = [];

const wallRecords = [];

const openingZones = [];

const MATS = {};
~~~

### js/nucleo/materiales.js
~~~js
'use strict';
// Materiales y texturas

// ============================================================================
// 1. TEXTURAS PBR PROCEDURALES
// ============================================================================
function createPorcelainTileTexture(bgHex, lineHex, tilesPerMeter = 1.65) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 400; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(120,108,94,0.03)';
        ctx.beginPath();
        ctx.arc(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 16, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.strokeStyle = lineHex;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 254, 254);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(tilesPerMeter, tilesPerMeter);
    return tex;
}

function createWoodTexture(baseHex = '#b88b58') {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(75,45,20,0.16)';
    for (let i = 0; i < 65; i++) {
        ctx.lineWidth = 1 + Math.random() * 2;
        const y = Math.random() * 256;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(85, y + (Math.random() - 0.5) * 12, 170, y + (Math.random() - 0.5) * 12, 256, y);
        ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
}

function initMaterials() {
    const interiorTile = createPorcelainTileTexture('#ebe5dc', '#d6cec2', 1.6);
    interiorTile.repeat.set(20, 14);
    const terraceTile = createPorcelainTileTexture('#cbd0d6', '#b2b8c0', 2.0);
    terraceTile.repeat.set(4, 12);
    const bathTile = createPorcelainTileTexture('#dfd9cf', '#cbc3b7', 2.2);
    bathTile.repeat.set(6, 4);

    MATS.floorInterior = new THREE.MeshStandardMaterial({ map: interiorTile, roughness: 0.45, metalness: 0.04 });
    MATS.floorTerrace  = new THREE.MeshStandardMaterial({ map: terraceTile, roughness: 0.78, metalness: 0.02 });
    MATS.floorBath     = new THREE.MeshStandardMaterial({ map: bathTile, roughness: 0.38, metalness: 0.05 });

    MATS.wallInterior  = new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.85 });
    MATS.wallCap       = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 });
    MATS.wallExterior  = new THREE.MeshStandardMaterial({ color: 0xe2e4e7, roughness: 0.82 });
    MATS.skirting      = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });

    MATS.carpentryExt  = new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.42, metalness: 0.55 });
    MATS.carpentryInt  = new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.32, metalness: 0.04 });
    MATS.handleMetal   = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 });
    MATS.glassWindow   = new THREE.MeshPhysicalMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.34, roughness: 0.08, transmission: 0.45 });
    MATS.glassRailing  = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42, roughness: 0.06, side: THREE.DoubleSide });
    MATS.mirror        = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.04, metalness: 0.92 });
    MATS.ceramicWhite  = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.14, clearcoat: 0.7 });
    MATS.oakWood       = new THREE.MeshStandardMaterial({ map: createWoodTexture('#b98d5c'), roughness: 0.58 });

    // Acabado fijo AEDAS "Urban": muebles Cashmere + encimera y frente Coral Clay
    MATS.kitchenLow    = new THREE.MeshStandardMaterial({ color: 0xd6ccbd, roughness: 0.42 });
    MATS.kitchenHigh   = new THREE.MeshStandardMaterial({ color: 0xd6ccbd, roughness: 0.42, transparent: true });
    MATS.kitchenTop    = new THREE.MeshPhysicalMaterial({ map: createStoneTexture('#9d8a73'), roughness: 0.32, clearcoat: 0.3 });
    MATS.applianceInox = new THREE.MeshStandardMaterial({ color: 0xc4cad0, roughness: 0.28, metalness: 0.78 });
    MATS.applianceDark = new THREE.MeshPhysicalMaterial({ color: 0x11151c, roughness: 0.15, clearcoat: 0.8 });
    MATS.upperDark     = new THREE.MeshPhysicalMaterial({ color: 0x11151c, roughness: 0.15, clearcoat: 0.8, transparent: true });
}

function createStoneTexture(baseHex) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1400; i++) {
        ctx.fillStyle = i % 9 === 0 ? 'rgba(240,232,218,0.55)' : i % 2 ? 'rgba(255,245,230,0.09)' : 'rgba(70,52,36,0.09)';
        ctx.beginPath();
        ctx.arc(Math.random() * 256, Math.random() * 256, 0.5 + Math.random() * (i % 9 === 0 ? 1.4 : 3), 0, Math.PI * 2);
        ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
}
~~~

### js/nucleo/util.js
~~~js
'use strict';
// Utilidades generales

function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const normalizeText = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function clampInt(v, min, max) {
    return Math.max(min, Math.min(max, isNaN(v) ? min : Math.round(v)));
}

function formatEuro(val) {
    const n = Number(val) || 0;
    return n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}
~~~

### js/pintura.js
~~~js
'use strict';
// Pintura de paredes por estancia

// ============================================================================
// 12. PINTURA DE PAREDES POR ESTANCIA
// ============================================================================
const PAINT_PALETTE = [
    ['Blanco roto', WHITE_PAINT], ['Blanco puro', '#ffffff'], ['Marfil', '#f1ead8'], ['Lino', '#e6ddcd'], ['Arena', '#dccab0'], ['Greige', '#c4bbad'],
    ['Gris perla', '#d9dbdc'], ['Gris piedra', '#a9a59d'], ['Antracita', '#4a4e55'], ['Verde claro', '#cfe8c9'], ['Verde salvia', '#a3b29a'], ['Verde oliva', '#7f8561'], ['Verde bosque', '#3f5b4a'],
    ['Azul niebla', '#b7c7d1'], ['Azul claro', '#b5d5ee'], ['Azul petróleo', '#2f5d66'], ['Azul noche', '#2c3a55'], ['Terracota', '#bd6f50'], ['Rosa empolvado', '#dbb9b0'], ['Mostaza', '#c9a14a']
];

const paintMats = {};

function paintColor(key) {
    return STATE.paint[key] || WHITE_PAINT;
}

function paintMaterial(key) {
    if (!paintMats[key]) paintMats[key] = new THREE.MeshStandardMaterial({ color: paintColor(key), roughness: 0.88 });
    return paintMats[key];
}

function paintZoneAt(x, z) {
    return PAINT_ZONES.find((zone) => zone.rects.some(([x1, x2, z1, z2]) => x >= x1 && x <= x2 && z >= z1 && z <= z2))?.key || null;
}

function addFaceSkins(px, pz, ax, az, len, nx, nz, spans) {
    const count = Math.max(1, Math.round(len / 0.02));
    const step = len / count;
    let runKey = null;
    let runStart = 0;
    for (let i = 0; i <= count; i++) {
        const u = -len / 2 + (i + 0.5) * step;
        const key = i < count ? paintZoneAt(px + ax * u + nx * 0.04, pz + az * u + nz * 0.04) : null;
        if (key === runKey) continue;
        if (runKey) {
            const mid = -len / 2 + ((runStart + i) / 2) * step;
            spans.forEach(([from, to]) => {
                const mesh = new THREE.Mesh(new THREE.PlaneGeometry((i - runStart) * step, 1), paintMaterial(runKey));
                mesh.position.set(px + ax * mid + nx * 0.003, 0, pz + az * mid + nz * 0.003);
                mesh.rotation.y = Math.atan2(nx, nz);
                mesh.receiveShadow = true;
                mesh.userData.paintKey = runKey;
                groups.architecture.add(mesh);
                groups.dynamicWalls.push({ type: 'skin', mesh, from, to });
            });
        }
        runKey = key;
        runStart = i;
    }
}

function buildPaintSkins() {
    wallRecords.forEach(({ x1, z1, x2, z2, thickness, sill, head, isDoorOpening }) => {
        const len = Math.hypot(x2 - x1, z2 - z1);
        const ux = (x2 - x1) / len, uz = (z2 - z1) / len;
        const nx = uz, nz = -ux;
        const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
        const spans = isDoorOpening ? [[head, 2.5]] : sill === null ? [[0, 2.5]] : [[0, sill], [head, 2.5]].filter(([a, b]) => b - a > 0.05);
        [1, -1].forEach((s) => {
            addFaceSkins(cx + nx * s * thickness / 2, cz + nz * s * thickness / 2, ux, uz, len, nx * s, nz * s, spans);
            addFaceSkins(cx + ux * s * len / 2, cz + uz * s * len / 2, nx, nz, thickness, ux * s, uz * s, spans);
        });
    });
}

function applyPaint() {
    PAINT_ZONES.forEach(({ key }) => paintMaterial(key).color.set(paintColor(key)));
    updatePaintSwatch();
}

function updatePaintSwatch() {
    const color = paintColor(STATE.paintRoom);
    document.getElementById('paint-swatch-dot').style.background = color;
    document.getElementById('paint-swatch-name').textContent = PAINT_PALETTE.find(([, hex]) => hex === color.toLowerCase())?.[0] || color.toUpperCase();
    document.getElementById('paint-custom').value = color;
}

function setPaintRoom(key) {
    if (!key) return;
    STATE.paintRoom = key;
    document.getElementById('paint-room-select').value = key;
    updatePaintSwatch();
}

function setRoomColor(color, allRooms = false) {
    (allRooms ? PAINT_ZONES.map((z) => z.key) : [STATE.paintRoom]).forEach((key) => {
        if (color === WHITE_PAINT) delete STATE.paint[key];
        else STATE.paint[key] = color;
    });
    applyPaint();
    saveLayoutToStorage();
}

function pickRoomForPaint() {
    const hit = raycaster.intersectObjects(groups.architecture.children, true).find((h) => h.object.visible);
    let key = hit?.object.userData.paintKey;
    if (!key) {
        const point = hit ? hit.point : getPlaneIntersection(0);
        if (point) key = paintZoneAt(point.x, point.z);
    }
    if (key) setPaintRoom(key);
}

function setupPaintUI() {
    const popover = document.getElementById('paint-popover');
    const palette = document.getElementById('paint-palette');
    palette.innerHTML = PAINT_PALETTE.map(([name, hex]) => `<button data-color="${hex}" title="${name}" style="background:${hex}" class="h-8 rounded-lg border border-white/25 hover:scale-110 transition"></button>`).join('');
    palette.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => setRoomColor(b.dataset.color)));
    document.getElementById('paint-room-select').addEventListener('change', (e) => setPaintRoom(e.target.value));
    document.getElementById('btn-paint-swatch').addEventListener('click', () => popover.classList.toggle('hidden'));
    document.getElementById('paint-custom').addEventListener('input', (e) => setRoomColor(e.target.value));
    document.getElementById('btn-paint-reset').addEventListener('click', () => setRoomColor(WHITE_PAINT));
    document.getElementById('btn-paint-all').addEventListener('click', () => {
        setRoomColor(paintColor(STATE.paintRoom), true);
        showToast('🎨 Color aplicado a toda la casa');
    });
}
~~~

### js/planos/editor.js
~~~js
'use strict';
// Editor / calco de plano 2D

// ============================================================================
// 14. EDITOR / CALCO DE PLANO 2D
// ============================================================================
const ED = { img: null, mpp: 0.01, opacity: 0.5, zoom: 70, panX: 60, panY: 60, tool: 'room', rooms: [], walls: [], openings: [], start: null, cursor: null, panning: null, editing: false };

function openEditor(data = null) {
    ED.editing = Boolean(data);
    ED.img = null;
    ED.start = null;
    ED.rooms = data ? data.rooms.map((r) => ({ ...r })) : [];
    ED.walls = data ? data.walls.map((w) => ({ ...w })) : [];
    ED.openings = data ? data.openings.map((o) => ({ ...o })) : [];
    ED.northDeg = data?.northDeg || 0;
    document.getElementById('ed-name').value = data?.name || 'Nueva vivienda';
    document.getElementById('editor-modal').classList.remove('hidden');
    ED.zoom = 70;
    ED.panX = 60 - Math.min(0, ...ED.rooms.map((r) => r.x)) * ED.zoom;
    ED.panY = 60 - Math.min(0, ...ED.rooms.map((r) => r.z)) * ED.zoom;
    setEditorTool('room');
}

function setEditorTool(tool) {
    ED.tool = tool;
    ED.start = null;
    document.querySelectorAll('.ed-tool').forEach((b) => {
        b.classList.toggle('ring-2', b.dataset.tool === tool);
        b.classList.toggle('ring-emerald-400', b.dataset.tool === tool);
    });
    if (tool === 'door') document.getElementById('ed-open-w').value = 0.8;
    if (tool === 'window') document.getElementById('ed-open-w').value = 1.2;
    document.getElementById('ed-status').textContent = {
        pan: 'Arrastra para mover la vista; rueda para zoom.',
        calib: 'Escribe los metros reales y arrastra una línea sobre una cota conocida del plano.',
        room: 'Escribe el nombre y arrastra el rectángulo interior de la estancia.',
        wall: 'Arrastra para dibujar un muro suelto. Si no dibujas ninguno, se generan solos desde las estancias.',
        door: 'Haz clic sobre una pared donde va la puerta.',
        window: 'Haz clic sobre una pared donde va la ventana.',
        erase: 'Haz clic sobre una puerta, ventana, muro o estancia para borrarlo.'
    }[tool];
    drawEditor();
}

function drawEditor() {
    const canvas = document.getElementById('ed-canvas');
    if (!canvas.clientWidth) return;
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    const c = canvas.getContext('2d');
    c.fillStyle = '#0b1220';
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.setTransform(ED.zoom, 0, 0, ED.zoom, ED.panX, ED.panY);
    const px = 1 / ED.zoom;
    if (ED.img) {
        c.globalAlpha = ED.opacity;
        c.drawImage(ED.img, 0, 0, ED.img.width * ED.mpp, ED.img.height * ED.mpp);
        c.globalAlpha = 1;
    }
    c.lineWidth = px;
    c.strokeStyle = 'rgba(148,163,184,0.18)';
    const x0 = Math.floor(-ED.panX / ED.zoom), x1 = x0 + canvas.width / ED.zoom + 2;
    const z0 = Math.floor(-ED.panY / ED.zoom), z1 = z0 + canvas.height / ED.zoom + 2;
    c.beginPath();
    for (let x = x0; x <= x1; x++) { c.moveTo(x, z0); c.lineTo(x, z1); }
    for (let z = z0; z <= z1; z++) { c.moveTo(x0, z); c.lineTo(x1, z); }
    c.stroke();

    const fills = { interior: 'rgba(52,211,153,0.18)', bath: 'rgba(56,189,248,0.22)', terrace: 'rgba(251,191,36,0.18)' };
    c.font = `${12 * px}px Inter, sans-serif`;
    c.textAlign = 'center';
    ED.rooms.forEach((r) => {
        c.fillStyle = fills[r.type];
        c.fillRect(r.x, r.z, r.w, r.d);
        c.lineWidth = 2 * px;
        c.strokeStyle = '#94a3b8';
        c.strokeRect(r.x, r.z, r.w, r.d);
        c.fillStyle = '#f8fafc';
        c.fillText(r.name, r.x + r.w / 2, r.z + r.d / 2);
        c.fillText(`${r.w.toFixed(2)} × ${r.d.toFixed(2)} m`, r.x + r.w / 2, r.z + r.d / 2 + 15 * px);
    });
    c.strokeStyle = '#e2e8f0';
    ED.walls.forEach((w) => {
        c.lineWidth = w.t;
        c.beginPath();
        c.moveTo(w.x1, w.z1);
        c.lineTo(w.x2, w.z2);
        c.stroke();
    });
    const walls = ED.walls.length ? ED.walls : autoWallsFromRooms(ED.rooms);
    assignOpenings(walls, ED.openings).forEach((w) => {
        const len = Math.hypot(w.x2 - w.x1, w.z2 - w.z1);
        const ux = (w.x2 - w.x1) / len, uz = (w.z2 - w.z1) / len;
        w.openings.forEach((o) => {
            c.lineWidth = 7 * px;
            c.strokeStyle = o.type === 'door' ? '#f97316' : '#38bdf8';
            c.beginPath();
            c.moveTo(w.x1 + ux * o.from, w.z1 + uz * o.from);
            c.lineTo(w.x1 + ux * o.to, w.z1 + uz * o.to);
            c.stroke();
        });
    });
    if (ED.start && ED.cursor) {
        c.lineWidth = 2 * px;
        c.strokeStyle = ED.tool === 'calib' ? '#fbbf24' : '#34d399';
        if (ED.tool === 'room') c.strokeRect(ED.start.x, ED.start.z, ED.cursor.x - ED.start.x, ED.cursor.z - ED.start.z);
        else {
            c.beginPath();
            c.moveTo(ED.start.x, ED.start.z);
            c.lineTo(ED.cursor.x, ED.cursor.z);
            c.stroke();
        }
        c.fillStyle = '#fde68a';
        const dx = Math.abs(ED.cursor.x - ED.start.x), dz = Math.abs(ED.cursor.z - ED.start.z);
        c.fillText(ED.tool === 'room' ? `${dx.toFixed(2)} × ${dz.toFixed(2)} m` : `${Math.hypot(dx, dz).toFixed(2)} m`, ED.cursor.x, ED.cursor.z - 8 * px);
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
}

function editorPoint(e, snap = true) {
    const rect = e.target.getBoundingClientRect();
    let x = (e.clientX - rect.left - ED.panX) / ED.zoom;
    let z = (e.clientY - rect.top - ED.panY) / ED.zoom;
    if (snap) { x = Math.round(x * 20) / 20; z = Math.round(z * 20) / 20; }
    return { x, z };
}

function eraseAt(p) {
    const near = (a, b) => Math.hypot(a - p.x, b - p.z);
    const opening = ED.openings.findIndex((o) => near(o.x, o.z) < Math.max(0.3, o.width / 2));
    if (opening >= 0) return ED.openings.splice(opening, 1);
    const wall = ED.walls.findIndex((w) => {
        const len2 = (w.x2 - w.x1) ** 2 + (w.z2 - w.z1) ** 2;
        const s = Math.max(0, Math.min(1, ((p.x - w.x1) * (w.x2 - w.x1) + (p.z - w.z1) * (w.z2 - w.z1)) / len2));
        return near(w.x1 + (w.x2 - w.x1) * s, w.z1 + (w.z2 - w.z1) * s) < 0.15;
    });
    if (wall >= 0) return ED.walls.splice(wall, 1);
    const room = ED.rooms.findIndex((r) => r === roomAtPoint(ED.rooms, p.x, p.z));
    if (room >= 0) ED.rooms.splice(room, 1);
}

function editorData() {
    const all = [...ED.rooms, ...ED.walls.flatMap((w) => [{ x: w.x1, z: w.z1 }, { x: w.x2, z: w.z2 }])];
    // Al editar se mantienen las coordenadas para que los muebles sigan en su sitio
    const ox = ED.editing || !all.length ? 0 : Math.min(...all.map((p) => p.x));
    const oz = ED.editing || !all.length ? 0 : Math.min(...all.map((p) => p.z));
    const move = (v, o) => Number((v - o).toFixed(3));
    return {
        format: 'planner3d-plan', version: 1, name: document.getElementById('ed-name').value.trim() || 'Nueva vivienda', northDeg: ED.northDeg,
        rooms: ED.rooms.map((r) => ({ ...r, x: move(r.x, ox), z: move(r.z, oz) })),
        walls: ED.walls.map((w) => ({ ...w, x1: move(w.x1, ox), z1: move(w.z1, oz), x2: move(w.x2, ox), z2: move(w.z2, oz) })),
        openings: ED.openings.map((o) => ({ ...o, x: move(o.x, ox), z: move(o.z, oz) }))
    };
}

function setupEditor() {
    const canvas = document.getElementById('ed-canvas');
    const close = () => document.getElementById('editor-modal').classList.add('hidden');
    document.querySelectorAll('.ed-tool').forEach((b) => b.addEventListener('click', () => setEditorTool(b.dataset.tool)));
    window.addEventListener('resize', drawEditor);

    const imageInput = document.getElementById('ed-image');
    document.getElementById('ed-btn-image').addEventListener('click', () => imageInput.click());
    imageInput.addEventListener('change', () => {
        const file = imageInput.files[0];
        if (!file) return;
        const img = new Image();
        img.onload = () => {
            ED.img = img;
            ED.mpp = 12 / img.width;
            URL.revokeObjectURL(img.src);
            setEditorTool('calib');
        };
        img.onerror = () => showToast('⚠️ No se pudo abrir la imagen (si es un PDF, haz una captura)');
        img.src = URL.createObjectURL(file);
        imageInput.value = '';
    });
    document.getElementById('ed-opacity').addEventListener('input', (e) => { ED.opacity = Number(e.target.value); drawEditor(); });

    canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        if (ED.tool === 'pan' || e.button === 1 || e.button === 2) {
            ED.panning = { x: e.clientX - ED.panX, y: e.clientY - ED.panY };
            return;
        }
        const p = editorPoint(e, ED.tool !== 'calib');
        if (ED.tool === 'door' || ED.tool === 'window') {
            const width = Number(document.getElementById('ed-open-w').value) || 0.8;
            ED.openings.push(ED.tool === 'door' ? { type: 'door', ...p, width } : { type: 'window', ...p, width, sill: 0.9, head: 2.15 });
        } else if (ED.tool === 'erase') {
            eraseAt(editorPoint(e, false));
        } else {
            ED.start = p;
            ED.cursor = p;
        }
        drawEditor();
    });
    canvas.addEventListener('pointermove', (e) => {
        if (ED.panning) {
            ED.panX = e.clientX - ED.panning.x;
            ED.panY = e.clientY - ED.panning.y;
        } else if (ED.start) {
            ED.cursor = editorPoint(e, ED.tool !== 'calib');
            if (ED.tool === 'wall') {
                if (Math.abs(ED.cursor.x - ED.start.x) > Math.abs(ED.cursor.z - ED.start.z)) ED.cursor.z = ED.start.z;
                else ED.cursor.x = ED.start.x;
            }
        } else return;
        drawEditor();
    });
    canvas.addEventListener('pointerup', () => {
        ED.panning = null;
        const a = ED.start, b = ED.cursor;
        ED.start = null;
        if (a && b) {
            const len = Math.hypot(b.x - a.x, b.z - a.z);
            if (ED.tool === 'calib' && len > 0.01) {
                const meters = Number(document.getElementById('ed-calib-m').value);
                if (meters > 0) {
                    const k = meters / len;
                    ED.mpp *= k;
                    ED.rooms.forEach((r) => ['x', 'z', 'w', 'd'].forEach((key) => { r[key] *= k; }));
                    ED.walls.forEach((w) => ['x1', 'z1', 'x2', 'z2'].forEach((key) => { w[key] *= k; }));
                    ED.openings.forEach((o) => { o.x *= k; o.z *= k; });
                    ED.panX += a.x * ED.zoom * (1 - k);
                    ED.panY += a.z * ED.zoom * (1 - k);
                    setEditorTool('room');
                    showToast(`📐 Escala calibrada: la línea mide ${meters} m`);
                }
            } else if (ED.tool === 'room' && Math.abs(b.x - a.x) >= 0.5 && Math.abs(b.z - a.z) >= 0.5) {
                const nameInput = document.getElementById('ed-room-name');
                ED.rooms.push({
                    id: `estancia${Date.now().toString(36)}`, name: nameInput.value.trim() || `Estancia ${ED.rooms.length + 1}`,
                    type: document.getElementById('ed-room-type').value,
                    x: Math.min(a.x, b.x), z: Math.min(a.z, b.z), w: Math.abs(b.x - a.x), d: Math.abs(b.z - a.z)
                });
                nameInput.value = '';
            } else if (ED.tool === 'wall' && len >= 0.2) {
                ED.walls.push({ x1: a.x, z1: a.z, x2: b.x, z2: b.z, t: 0.10 });
            }
        }
        drawEditor();
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        const zoom = Math.max(8, Math.min(400, ED.zoom * Math.exp(-e.deltaY * 0.0015)));
        ED.panX = mx - ((mx - ED.panX) * zoom) / ED.zoom;
        ED.panY = my - ((my - ED.panY) * zoom) / ED.zoom;
        ED.zoom = zoom;
        drawEditor();
    }, { passive: false });

    document.getElementById('ed-cancel').addEventListener('click', close);
    document.getElementById('ed-download').addEventListener('click', () => downloadFile('plano-calcado.json', JSON.stringify(editorData(), null, 2)));
    document.getElementById('ed-generate').addEventListener('click', () => {
        if (!ED.rooms.length) { showToast('Dibuja al menos una habitación'); return; }
        try {
            const data = editorData();
            if (ED.editing) {
                commitHistory();
                loadLayoutData({ ...serializeCurrentState(), plan: { type: 'custom', data } });
                showToast('🛠️ Plano actualizado');
            } else startNewProject(data);
            close();
        } catch (err) {
            showToast(`⚠️ ${err.message}`);
        }
    });
}
~~~

### js/planos/nuevo-proyecto.js
~~~js
'use strict';
// Modal Nuevo proyecto

// ============================================================================
// 13. NUEVO PROYECTO
// ============================================================================
function startNewProject(rawData) {
    const data = normalizePlanData(rawData);
    commitHistory();
    STATE.viewMode = 'orbit';
    loadLayoutData({ plan: { type: 'custom', data }, paint: {}, items: [] });
    document.getElementById('new-project-modal').classList.add('hidden');
    showToast(`🏗️ "${data.name}" creado vacío (↶ recupera el anterior)`);
}

function setupProjectUI() {
    const modal = document.getElementById('new-project-modal');
    const close = () => modal.classList.add('hidden');
    const textarea = document.getElementById('plan-json');
    document.getElementById('btn-new-project').addEventListener('click', () => {
        const editBtn = document.getElementById('btn-new-edit');
        editBtn.disabled = STATE.plan.type !== 'custom';
        editBtn.classList.toggle('opacity-40', editBtn.disabled);
        modal.classList.remove('hidden');
    });
    document.getElementById('btn-close-new').addEventListener('click', close);
    document.getElementById('btn-new-trace').addEventListener('click', () => { close(); openEditor(); });
    document.getElementById('btn-new-edit').addEventListener('click', () => { close(); openEditor(STATE.plan.data); });
    document.getElementById('btn-new-a12h').addEventListener('click', () => {
        commitHistory();
        loadLayoutData({ plan: { type: 'a12h' }, paint: {}, items: [] });
        close();
        showToast('🏠 Zeta A-1-2-H vacía (↶ recupera el anterior)');
    });
    document.getElementById('btn-plan-import').addEventListener('click', () => {
        if (loadProjectText(textarea.value)) close();
    });
    const fileInput = document.getElementById('input-plan-file');
    document.getElementById('btn-plan-file').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => {
        fileInput.files[0]?.text().then((text) => { if (loadProjectText(text)) close(); });
        fileInput.value = '';
    });
    document.getElementById('btn-plan-template').addEventListener('click', () => downloadFile('plantilla-plano.json', JSON.stringify(PLAN_TEMPLATE, null, 2)));
    document.getElementById('btn-plan-template-show').addEventListener('click', () => { textarea.value = JSON.stringify(PLAN_TEMPLATE, null, 2); });

    const banner = document.getElementById('legacy-banner');
    document.getElementById('btn-legacy-dismiss').addEventListener('click', () => banner.classList.add('hidden'));
    document.getElementById('btn-legacy-restore').addEventListener('click', () => {
        try {
            const old = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY));
            commitHistory();
            // Según el plano, la península se ha movido 53 cm y la encimera 27 cm
            const items = old.items.map((it) => (it.room === 'cocina' ? { ...it, x: it.x + (it.z < 5.8 ? 0.53 : 0.27) } : it));
            loadLayoutData({ plan: { type: 'a12h' }, paint: {}, items });
            showToast('✅ Distribución anterior recuperada');
        } catch (e) {
            showToast('⚠️ No se pudo recuperar la distribución anterior');
        }
        banner.classList.add('hidden');
    });
}
~~~

### js/planos/personalizado.js
~~~js
'use strict';
// Viviendas propias: validar JSON y levantar muros

// ============================================================================
// 11. PLANOS: CONSTRUCCIÓN GENÉRICA DE CUALQUIER VIVIENDA
// ============================================================================
const PLAN_TEMPLATE = {
    format: 'planner3d-plan',
    version: 1,
    name: 'Piso de ejemplo',
    northDeg: 0,
    rooms: [
        { id: 'salon', name: 'Salón', type: 'interior', x: 0, z: 0, w: 4.2, d: 5.0 },
        { id: 'dorm', name: 'Dormitorio', type: 'interior', x: 4.3, z: 0, w: 3.0, d: 3.2 },
        { id: 'bano', name: 'Baño', type: 'bath', x: 4.3, z: 3.3, w: 3.0, d: 1.7 },
        { id: 'terraza', name: 'Terraza', type: 'terrace', x: 0, z: 5.1, w: 4.2, d: 1.5 }
    ],
    walls: [],
    openings: [
        { type: 'door', x: 1.0, z: 0, width: 0.9, opensTo: 'salon' },
        { type: 'window', x: 3.0, z: 0, width: 1.4 },
        { type: 'window', x: 5.8, z: 0, width: 1.2 },
        { type: 'door', x: 4.25, z: 2.4, width: 0.8, opensTo: 'dorm' },
        { type: 'door', x: 4.25, z: 4.1, width: 0.72, opensTo: 'bano' },
        { type: 'window', x: 2.1, z: 5.05, width: 2.4, sill: 0.02 }
    ]
};

function normalizePlanData(raw) {
    const num = (v, label) => {
        const n = Number(v);
        if (!Number.isFinite(n) || Math.abs(n) > 200) throw new Error(`Valor numérico inválido en ${label}`);
        return n;
    };
    const ids = new Set();
    const rooms = (Array.isArray(raw?.rooms) ? raw.rooms : []).map((r, i) => {
        let id = String(r.id || `estancia${i + 1}`).replace(/[^\w-]/g, '_');
        while (ids.has(id) || id in {}) id += '_';
        ids.add(id);
        const room = {
            id, name: String(r.name || `Estancia ${i + 1}`).slice(0, 40),
            type: ['bath', 'terrace'].includes(r.type) ? r.type : 'interior',
            x: num(r.x, 'rooms.x'), z: num(r.z, 'rooms.z'), w: num(r.w, 'rooms.w'), d: num(r.d, 'rooms.d')
        };
        if (room.w <= 0.2 || room.d <= 0.2) throw new Error(`La estancia "${room.name}" es demasiado pequeña`);
        return room;
    });
    const walls = (Array.isArray(raw?.walls) ? raw.walls : []).map((w) => ({
        x1: num(w.x1, 'walls'), z1: num(w.z1, 'walls'), x2: num(w.x2, 'walls'), z2: num(w.z2, 'walls'),
        t: Math.min(0.6, Math.max(0.04, Number(w.t) || 0.10))
    })).filter((w) => Math.hypot(w.x2 - w.x1, w.z2 - w.z1) > 0.05);
    if (!rooms.length) throw new Error('El plano necesita al menos una estancia en "rooms"');
    const openings = (Array.isArray(raw.openings) ? raw.openings : []).map((o) => {
        const type = o.type === 'window' ? 'window' : 'door';
        return {
            type, x: num(o.x, 'openings.x'), z: num(o.z, 'openings.z'),
            width: Math.min(6, Math.max(0.4, Number(o.width) || (type === 'door' ? 0.8 : 1.2))),
            sill: type === 'window' ? Math.max(0.02, Number(o.sill ?? 0.9)) : null,
            head: Math.min(2.45, Number(o.head) || (type === 'door' ? 2.08 : 2.15)),
            opensTo: o.opensTo ? String(o.opensTo) : '',
            hinge: o.hinge === 'end' ? 'end' : 'start'
        };
    });
    return { format: 'planner3d-plan', version: 1, name: String(raw.name || 'Nueva vivienda').slice(0, 50), northDeg: Number(raw.northDeg) || 0, rooms, walls, openings };
}

function roomAtPoint(rooms, x, z) {
    return rooms.find((r) => x >= r.x && x <= r.x + r.w && z >= r.z && z <= r.z + r.d);
}

// Genera los muros a partir de los bordes de las estancias, fusionando los compartidos
function autoWallsFromRooms(rooms) {
    const t = 0.10;
    const edges = [];
    rooms.filter((r) => r.type !== 'terrace').forEach((r) => {
        edges.push(
            { axis: 'h', c: r.z - t / 2, a: r.x - t, b: r.x + r.w + t },
            { axis: 'h', c: r.z + r.d + t / 2, a: r.x - t, b: r.x + r.w + t },
            { axis: 'v', c: r.x - t / 2, a: r.z - t, b: r.z + r.d + t },
            { axis: 'v', c: r.x + r.w + t / 2, a: r.z - t, b: r.z + r.d + t }
        );
    });
    const walls = [];
    ['h', 'v'].forEach((axis) => {
        const list = edges.filter((e) => e.axis === axis).sort((p, q) => p.c - q.c);
        const clusters = [];
        list.forEach((e) => {
            const last = clusters[clusters.length - 1];
            if (last && e.c - last[0].c <= 0.22) last.push(e);
            else clusters.push([e]);
        });
        clusters.forEach((cluster) => {
            const c = cluster.reduce((s, e) => s + e.c, 0) / cluster.length;
            const spread = cluster[cluster.length - 1].c - cluster[0].c;
            const merged = [];
            cluster.sort((p, q) => p.a - q.a).forEach((e) => {
                const last = merged[merged.length - 1];
                if (last && e.a <= last.b + 0.02) last.b = Math.max(last.b, e.b);
                else merged.push({ a: e.a, b: e.b });
            });
            merged.forEach(({ a, b }) => {
                const th = t + Math.min(0.12, spread);
                walls.push(axis === 'h' ? { x1: a, z1: c, x2: b, z2: c, t: th } : { x1: c, z1: a, x2: c, z2: b, t: th });
            });
        });
    });
    return walls;
}

// Asigna cada puerta/ventana a su muro más cercano
function assignOpenings(walls, openings) {
    const result = walls.map((w) => ({ ...w, openings: [] }));
    openings.forEach((o) => {
        let best = null;
        result.forEach((w) => {
            const len = Math.hypot(w.x2 - w.x1, w.z2 - w.z1);
            if (len < 0.2) return;
            const ux = (w.x2 - w.x1) / len, uz = (w.z2 - w.z1) / len;
            const s = Math.max(0, Math.min(len, (o.x - w.x1) * ux + (o.z - w.z1) * uz));
            const dist = Math.hypot(o.x - w.x1 - ux * s, o.z - w.z1 - uz * s);
            if (dist < 0.6 && (!best || dist < best.dist)) best = { w, s, dist, len };
        });
        if (!best) return;
        const width = Math.min(o.width, best.len - 0.04);
        const s = Math.max(width / 2, Math.min(best.len - width / 2, best.s));
        best.w.openings.push({ ...o, from: s - width / 2, to: s + width / 2 });
    });
    return result;
}

function buildCustomPlan(data) {
    const inner = data.rooms.filter((r) => r.type !== 'terrace');
    data.rooms.forEach((r) => {
        const floor = r.type === 'bath' ? MATS.floorBath : r.type === 'terrace' ? MATS.floorTerrace : MATS.floorInterior;
        const pad = r.type === 'terrace' ? 0 : 0.08;
        addFloorPatch(r.x - pad, r.z - pad, r.x + r.w + pad, r.z + r.d + pad, floor, r.type === 'terrace' ? -0.015 : r.type === 'bath' ? 0.002 : 0);
        if (r.type !== 'terrace') return;
        [[r.x + r.w / 2, r.z, r.w, 0.03], [r.x + r.w / 2, r.z + r.d, r.w, 0.03], [r.x, r.z + r.d / 2, 0.03, r.d], [r.x + r.w, r.z + r.d / 2, 0.03, r.d]].forEach(([x, z, w, d]) => {
            if (roomAtPoint(inner, x, z - 0.2) || roomAtPoint(inner, x, z + 0.2) || roomAtPoint(inner, x - 0.2, z) || roomAtPoint(inner, x + 0.2, z)) return;
            const glass = new THREE.Mesh(new THREE.BoxGeometry(w, 1.0, d), MATS.glassRailing);
            glass.position.set(x, 0.5, z);
            groups.architecture.add(glass);
            wallBoxes2D.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, isWall: true });
        });
    });

    const walls = data.walls.length ? data.walls : autoWallsFromRooms(data.rooms);
    assignOpenings(walls, data.openings).forEach((w) => {
        const len = Math.hypot(w.x2 - w.x1, w.z2 - w.z1);
        const ux = (w.x2 - w.x1) / len, uz = (w.z2 - w.z1) / len;
        const nx = uz, nz = -ux;
        const at = (s) => [w.x1 + ux * s, w.z1 + uz * s];
        const [mx, mz] = at(len / 2);
        const exterior = [1, -1].some((s) => !roomAtPoint(inner, mx + nx * s * (w.t / 2 + 0.08), mz + nz * s * (w.t / 2 + 0.08)));
        const segment = (a, b, opts) => {
            if (b - a > 0.02) addWallSegment(...at(a), ...at(b), w.t, { isExterior: exterior, ...opts });
        };
        let cursor = 0;
        w.openings.sort((p, q) => p.from - q.from).forEach((o) => {
            const from = Math.max(cursor, o.from);
            segment(cursor, from);
            segment(from, o.to, o.type === 'door' ? { isDoorOpening: true, head: o.head } : { sill: o.sill, head: o.head });
            if (o.type === 'door') addPlanDoor(data, w, o, at, nx, nz, ux, uz);
            cursor = Math.max(cursor, o.to);
        });
        segment(cursor, len);
    });

    data.rooms.forEach((r) => {
        addDimensionLine3D(r.x, r.z + 0.35, r.x + r.w, r.z + 0.35, `${r.w.toFixed(2).replace('.', ',')} m`);
        addDimensionLine3D(r.x + 0.35, r.z, r.x + 0.35, r.z + r.d, `${r.d.toFixed(2).replace('.', ',')} m`);
    });
    buildVRZoneMesh();
}

function addPlanDoor(data, wall, o, at, nx, nz, ux, uz) {
    const mid = at((o.from + o.to) / 2);
    const probe = (s) => roomAtPoint(data.rooms.filter((r) => r.type !== 'terrace'), mid[0] + nx * s * (wall.t / 2 + 0.2), mid[1] + nz * s * (wall.t / 2 + 0.2));
    const plus = probe(1), minus = probe(-1);
    let side = plus ? 1 : -1;
    if (o.opensTo && (plus?.id === o.opensTo || minus?.id === o.opensTo)) side = plus?.id === o.opensTo ? 1 : -1;
    else if (plus && minus) side = plus.w * plus.d <= minus.w * minus.d ? 1 : -1;

    const [hx, hz] = at(o.hinge === 'end' ? o.to : o.from);
    const sign = o.hinge === 'end' ? -1 : 1;
    const angle = Math.atan2(-uz * sign, ux * sign);
    const swing = -(Math.sin(angle) * nx * side + Math.cos(angle) * nz * side) >= 0 ? 1 : -1;
    addInteriorDoor(hx + nx * side * (wall.t / 2 - 0.02), hz + nz * side * (wall.t / 2 - 0.02), o.to - o.from - 0.02, angle, swing);
}
~~~

### js/planos/plano-activo.js
~~~js
'use strict';
// Cambiar la vivienda que se está viendo

function clearPlan() {
    [groups.architecture, groups.wardrobes, groups.bathrooms, groups.kitchen, groups.doors, groups.planDimensions].forEach((group) => {
        group.traverse((ch) => ch.geometry?.dispose());
        group.clear();
    });
    if (vrZoneGroup) scene.remove(vrZoneGroup);
    vrZoneGroup = null;
    wallBoxes2D.length = 0;
    wallRecords.length = 0;
    openingZones.length = 0;
    groups.dynamicWalls.length = 0;
}

function buildPlan(plan) {
    clearPlan();
    STATE.plan = plan;
    let badge = '73,02 m² + 9,92 m² Terraza';

    if (plan.type === 'custom') {
        const data = plan.data;
        const area = (list) => list.reduce((s, r) => s + r.w * r.d, 0).toFixed(2).replace('.', ',');
        ROOMS = Object.fromEntries(data.rooms.map((r) => [r.id, {
            id: r.id, name: r.name, area: `${area([r])} m²`, cx: r.x + r.w / 2, cz: r.z + r.d / 2, bounds: [r.x, r.x + r.w, r.z, r.z + r.d]
        }]));
        PAINT_ZONES = data.rooms.filter((r) => r.type !== 'terrace').map((r) => ({ key: r.id, name: r.name, rects: [[r.x, r.x + r.w, r.z, r.z + r.d]] }));
        PLAN_BOUNDS = {
            minX: Math.min(...data.rooms.map((r) => r.x)) - 0.3, maxX: Math.max(...data.rooms.map((r) => r.x + r.w)) + 0.3,
            minZ: Math.min(...data.rooms.map((r) => r.z)) - 0.3, maxZ: Math.max(...data.rooms.map((r) => r.z + r.d)) + 0.3
        };
        const main = data.rooms.find((r) => /salon|comedor|estar/.test(normalizeText(r.name))) || [...data.rooms].sort((a, b) => b.w * b.d - a.w * a.d)[0];
        Object.assign(VR_ZONE, { cx: main.x + main.w / 2, cz: main.z + main.d / 2 });
        const terrace = data.rooms.filter((r) => r.type === 'terrace');
        badge = `${area(data.rooms.filter((r) => r.type !== 'terrace'))} m²${terrace.length ? ` + ${area(terrace)} m² Terraza` : ''}`;
        buildCustomPlan(data);
    } else {
        ROOMS = A12H_ROOMS;
        PAINT_ZONES = A12H_PAINT_ZONES;
        PLAN_BOUNDS = A12H_BOUNDS;
        Object.assign(VR_ZONE, { cx: 1.56, cz: 2.15 });
        buildApartmentA12H();
    }

    buildPaintSkins();
    applyPaint();
    updateDynamicWallHeights(STATE.wallHeight);
    groups.planDimensions.visible = STATE.showPlanDims;

    const b = PLAN_BOUNDS;
    const cx = (b.minX + b.maxX) / 2, cz = (b.minZ + b.maxZ) / 2;
    baseBoard.scale.set(b.maxX - b.minX + 3.5, 1, b.maxZ - b.minZ + 3.5);
    baseBoard.position.set(cx, -0.15, cz);
    gridHelper.position.set(Math.round(cx), -0.065, Math.round(cz));
    const sd = Math.max(11.5, (b.maxX - b.minX) * 0.8, (b.maxZ - b.minZ) * 0.8);
    Object.assign(sunLight.shadow.camera, { left: -sd, right: sd, top: sd, bottom: -sd });
    sunLight.shadow.camera.updateProjectionMatrix();
    updateSunHour(STATE.sunHour);

    document.getElementById('plan-title').textContent = plan.type === 'a12h' ? 'Zeta Avenue · A-1-2-H' : plan.data.name;
    document.getElementById('plan-area-badge').textContent = badge;
    document.getElementById('summary-title').textContent = `🛒 Lista Final de Muebles Elegidos — ${planName()}`;
    buildRoomOverlayTags();
    renderRoomControls();
    updateOrthoFrustum(perspCamera.aspect);
    switchCameraMode(STATE.viewMode === 'person' ? 'orbit' : STATE.viewMode);
}

function renderRoomControls() {
    const a12h = STATE.plan.type === 'a12h';
    const focus = a12h
        ? [['all', 'Todo'], ['salon', 'Salón + VR'], ['cocina', 'Cocina / Isla'], ['terraza', 'Terraza'], ['dorm1', 'Dorm. 1 Suite'], ['dorm2', 'Despacho 2'], ['dorm3', 'Despacho 1'], ['vestibulo', 'Entrada'], ['bano1', 'Baño 1 Suite'], ['bano2', 'Baño 2']]
        : [['all', 'Todo'], ...Object.values(ROOMS).map((r) => [r.id, r.name])];
    const bar = document.getElementById('room-focus-bar');
    bar.innerHTML = focus.map(([key, label], i) => `<button data-focus="${esc(key)}" class="room-focus-btn px-2 py-0.5 rounded-lg text-[11px] ${i ? 'font-semibold text-slate-300 hover:bg-white/10' : 'font-bold bg-white/15 text-white'} transition whitespace-nowrap">${esc(label)}</button>`).join('');
    bar.querySelectorAll('.room-focus-btn').forEach((btn) => btn.addEventListener('click', () => focusOnRoom(btn.dataset.focus)));

    const options = Object.values(ROOMS).map((r) => `<option value="${esc(r.id)}">${esc(r.name)}</option>`).join('');
    document.getElementById('new-room').innerHTML = options;
    document.getElementById('spawn-room-select').innerHTML = `<option value="auto">Automático (según mueble)</option>${options}`;

    document.getElementById('paint-room-select').innerHTML = PAINT_ZONES.map((z) => `<option value="${esc(z.key)}">${esc(z.name)}</option>`).join('');
    setPaintRoom(PAINT_ZONES.some((z) => z.key === STATE.paintRoom) ? STATE.paintRoom : PAINT_ZONES[0]?.key);
}

function resolveRoom(key) {
    if (ROOMS[key]) return ROOMS[key];
    const hint = { salon: /salon|estar|comedor/, cocina: /cocina/, terraza: /terraza|balcon/, vestibulo: /vestib|entrada|recibidor/ }[key] || /dorm|habit|despacho/;
    return Object.values(ROOMS).find((r) => hint.test(normalizeText(r.name))) || ROOMS.salon || Object.values(ROOMS)[0];
}
~~~

### js/proyecto/botones-archivo.js
~~~js
'use strict';
// Botones Guardar, Cargar y Deshacer

function setupProjectFileEvents() {
    document.getElementById('btn-backup-json').addEventListener('click', saveProjectFile);
    document.getElementById('btn-save-project').addEventListener('click', saveProjectFile);
    document.getElementById('btn-undo').addEventListener('click', undoLastChange);

    const restoreInp = document.getElementById('input-load-project');
    document.getElementById('btn-restore-json').addEventListener('click', () => restoreInp.click());
    document.getElementById('btn-load-project').addEventListener('click', () => restoreInp.click());
    restoreInp.addEventListener('change', (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        f.text().then((text) => {
            if (!loadProjectText(text)) return;
            document.getElementById('summary-modal').classList.add('hidden');
            showToast('✅ Proyecto cargado correctamente');
        });
        restoreInp.value = '';
    });
}
~~~

### js/proyecto/guardado.js
~~~js
'use strict';
// Autoguardado, deshacer y ficheros .json

// ============================================================================
// 9. PERSISTENCIA Y EVENTOS UI
// ============================================================================
function planName() {
    return STATE.plan.type === 'a12h' ? 'Zeta Avenue A-1-2-H' : STATE.plan.data.name;
}

function serializeCurrentState() {
    return {
        version: 3,
        apartment: planName(),
        plan: STATE.plan,
        paint: STATE.paint,
        settings: {
            wallHeight: STATE.wallHeight, showVRZone: STATE.showVRZone, showPlanDims: STATE.showPlanDims,
            showRoomLabels: STATE.showRoomLabels, snapGrid: STATE.snapGrid, sunHour: STATE.sunHour
        },
        items: STATE.placedItems.map((i) => ({
            tplId: i.tplId, name: i.name, room: i.room, archetype: i.archetype,
            w: i.w, d: i.d, h: i.h, y: i.y || 0,
            color: i.color, legColor: i.legColor, subdivisions: i.subdivisions,
            isGlass: i.isGlass, ignoreCollision: i.ignoreCollision,
            customParts: i.customParts, features: i.features, parts: i.parts, partsBase: i.partsBase, home: i.home,
            price: i.price || 0, url: i.url || '',
            x: Number(i.x.toFixed(3)), z: Number(i.z.toFixed(3)), rotDeg: i.rotDeg, visible: i.visible
        })),
        customCatalog
    };
}

const historyStack = [];

let lastSnapshot = '';

let historyTimer = null;

let storageWarned = false;

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {
        if (!storageWarned) showToast('⚠️ El navegador no permite autoguardar: usa 💾 Guardar');
        storageWarned = true;
    }
}

function commitHistory() {
    clearTimeout(historyTimer);
    historyTimer = null;
    const snapshot = JSON.stringify(serializeCurrentState());
    if (snapshot === lastSnapshot) return;
    if (lastSnapshot) historyStack.push(lastSnapshot);
    if (historyStack.length > 60) historyStack.shift();
    lastSnapshot = snapshot;
}

function saveLayoutToStorage() {
    if (STATE.loading) return;
    writeStorage(STORAGE_KEY, JSON.stringify(serializeCurrentState()));
    clearTimeout(historyTimer);
    historyTimer = setTimeout(commitHistory, 350);
}

function undoLastChange() {
    commitHistory();
    const previous = historyStack.pop();
    if (!previous) { showToast('No hay más cambios que deshacer'); return; }
    loadLayoutData(JSON.parse(previous), { fromHistory: true });
    lastSnapshot = JSON.stringify(serializeCurrentState());
    writeStorage(STORAGE_KEY, lastSnapshot);
    showToast('↶ Cambio deshecho');
}

function mergeCustomCatalog(list) {
    if (!Array.isArray(list)) return;
    list.forEach((tpl) => {
        if (tpl?.tplId && !customCatalog.some((c) => c.tplId === tpl.tplId)) customCatalog.push(tpl);
    });
    writeStorage(CUSTOM_CAT_KEY, JSON.stringify(customCatalog));
    renderCatalogGrid();
}

function loadLayoutData(data, { fromHistory = false } = {}) {
    const plan = data.plan || { type: 'a12h' };
    if (!['a12h', 'custom'].includes(plan.type)) throw new Error('Tipo de plano desconocido');
    // Validar antes de tocar el proyecto actual
    if (plan.type === 'custom') plan.data = normalizePlanData(plan.data);
    const samePlan = JSON.stringify(plan) === JSON.stringify(STATE.plan);

    STATE.loading = true;
    STATE.placedItems.forEach((i) => { if (i.mesh) groups.furniture.remove(i.mesh); });
    STATE.placedItems = [];
    STATE.selectedId = null;

    STATE.paint = { ...(data.paint || {}) };
    if (!samePlan) buildPlan(plan);
    applyPaint();

    const s = data.settings;
    if (s) {
        STATE.showVRZone = s.showVRZone !== false;
        STATE.showPlanDims = s.showPlanDims !== false;
        STATE.showRoomLabels = s.showRoomLabels !== false;
        STATE.snapGrid = s.snapGrid !== false;
        STATE.sunHour = Number(s.sunHour) || STATE.sunHour;
        if (!fromHistory) STATE.wallHeight = Number(s.wallHeight) || STATE.wallHeight;
        syncSettingsUI();
    }
    if (fromHistory) customCatalog = [];
    mergeCustomCatalog(data.customCatalog);
    (data.items || []).forEach((it) => addFurnitureToScene(it, false));
    STATE.loading = false;

    selectFurniture(null);
    evaluateVRZoneClear();
    renderActiveFurnitureList();
    updateTotalBudgetUI();
    if (!fromHistory) saveLayoutToStorage();
}

function syncSettingsUI() {
    updateDynamicWallHeights(STATE.wallHeight);
    markWallButton(STATE.wallHeight);
    updateSunHour(STATE.sunHour);
    groups.planDimensions.visible = STATE.showPlanDims;
    document.getElementById('sun-slider').value = STATE.sunHour;
    document.getElementById('chk-snap').checked = STATE.snapGrid;
    document.getElementById('chk-labels').checked = STATE.showRoomLabels;
    document.getElementById('btn-toggle-dims').classList.toggle('opacity-50', !STATE.showPlanDims);
    document.getElementById('btn-toggle-vr').classList.toggle('opacity-50', !STATE.showVRZone);
}

function downloadFile(name, content, type = 'application/json') {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function fileSlug() {
    return normalizeText(planName()).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function saveProjectFile() {
    const stamp = new Date().toISOString().slice(0, 16).replace(/[T:]/g, '-');
    downloadFile(`proyecto-${fileSlug()}-${stamp}.json`, JSON.stringify(serializeCurrentState(), null, 2));
    showToast('💾 Proyecto guardado en .json');
}

function loadProjectText(text) {
    try {
        const data = JSON.parse(text);
        if (data.format === 'planner3d-plan') startNewProject(data);
        else if (Array.isArray(data.items)) loadLayoutData(data);
        else throw new Error('No es un proyecto ni un plano');
        return true;
    } catch (err) {
        STATE.loading = false;
        showToast(`⚠️ Archivo no válido: ${err.message}`);
        return false;
    }
}
~~~

### js/ui/avisos.js
~~~js
'use strict';
// Avisos, portapapeles y botones de muros

let toastTimer = null;

function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('opacity-0', '-translate-y-2');
    el.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        el.classList.add('opacity-0', '-translate-y-2');
        el.classList.remove('opacity-100', 'translate-y-0');
    }, 3000);
}

function copyText(text) {
    const fallback = () => {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).catch(fallback);
    else fallback();
}

function markWallButton(val) {
    document.querySelectorAll('.wall-btn').forEach((b) => {
        const active = Math.abs(parseFloat(b.dataset.wall) - val) < 0.05;
        b.className = active
            ? 'wall-btn px-2 py-1 rounded-lg text-[11px] font-bold bg-emerald-600 text-white transition'
            : 'wall-btn px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-300 hover:text-white transition';
    });
}
~~~

### js/ui/barra.js
~~~js
'use strict';
// Pestañas, vistas, muros, VR, cotas, Ejemplo y Vacío

function setupToolbarEvents() {
    // Pestañas laterales
    document.querySelectorAll('.side-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            document.querySelectorAll('.tab-pane').forEach((p) => p.classList.add('hidden'));
            document.getElementById(`tab-${tab}`).classList.remove('hidden');
            document.querySelectorAll('.side-tab').forEach((b) => {
                b.className = b === btn
                    ? 'side-tab py-2 px-1 rounded-xl text-[11px] font-bold bg-indigo-600 text-white transition text-center'
                    : 'side-tab py-2 px-1 rounded-xl text-[11px] font-semibold text-slate-300 hover:bg-slate-800 transition text-center';
            });
        });
    });

    // Vistas 3D | 2D | P
    document.querySelectorAll('.view-btn').forEach((btn) => {
        btn.addEventListener('click', () => switchCameraMode(btn.dataset.view));
    });

    // Muros Auto | ½ | Todo
    document.querySelectorAll('.wall-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const h = parseFloat(btn.dataset.wall);
            updateDynamicWallHeights(h);
            markWallButton(h);
            saveLayoutToStorage();
        });
    });

    // Zona VR y Cotas
    document.getElementById('btn-toggle-vr').addEventListener('click', (e) => {
        STATE.showVRZone = !STATE.showVRZone;
        const ok = evaluateVRZoneClear();
        saveLayoutToStorage();
        e.currentTarget.classList.toggle('opacity-50', !STATE.showVRZone);
        if (STATE.showVRZone) {
            showToast(ok ? '🥽 Zona VR 2×2 m libre para jugar en el salón' : '⚠️ Hay un mueble invadiendo la Zona VR 2×2 m');
        }
    });

    document.getElementById('btn-toggle-dims').addEventListener('click', (e) => {
        STATE.showPlanDims = !STATE.showPlanDims;
        groups.planDimensions.visible = STATE.showPlanDims;
        saveLayoutToStorage();
        e.currentTarget.classList.toggle('opacity-50', !STATE.showPlanDims);
    });

    document.getElementById('chk-snap').addEventListener('change', (e) => { STATE.snapGrid = e.target.checked; saveLayoutToStorage(); });
    document.getElementById('chk-labels').addEventListener('change', (e) => { STATE.showRoomLabels = e.target.checked; saveLayoutToStorage(); });
    document.getElementById('sun-slider').addEventListener('input', (e) => updateSunHour(parseFloat(e.target.value)));
    document.getElementById('sun-slider').addEventListener('change', saveLayoutToStorage);

    // Botones principales: Ejemplo y Vacío
    document.getElementById('btn-preset-example').addEventListener('click', () => {
        const wasCustom = STATE.plan.type !== 'a12h';
        loadLayoutData({ plan: { type: 'a12h' }, paint: { ...(wasCustom ? {} : STATE.paint), ...EXAMPLE_PAINT }, items: getPersonalizedExampleLayout() });
        showToast(wasCustom ? '✅ Ejemplo A-1-2-H cargado (↶ recupera tu otro proyecto)' : '✅ Cargado Ejemplo personalizado (2 despachos, cama 180+tocador, chaise ventana+TV 75"+VR, breakfast+airfryer+escurridor y terraza)');
    });

    document.getElementById('btn-clear-furniture').addEventListener('click', () => {
        loadLayoutData({ plan: STATE.plan, paint: STATE.paint, items: [] });
        showToast('🧹 Piso vacío: listo para empezar desde cero');
    });

    // Contraer / expandir el panel lateral derecho para ver el plano 3D completo
    const sidePanel = document.getElementById('side-panel');
    const togglePanelBtn = document.getElementById('btn-toggle-panel');
    if (sidePanel && togglePanelBtn) {
        const setPanelCollapsed = (collapsed) => {
            sidePanel.classList.toggle('hidden', collapsed);
            const icon = document.getElementById('panel-toggle-icon');
            const text = document.getElementById('panel-toggle-text');
            if (icon) icon.textContent = collapsed ? '❮' : '❯';
            if (text) text.textContent = collapsed ? 'Panel' : 'Ocultar panel';
            togglePanelBtn.title = collapsed ? 'Mostrar panel lateral' : 'Ocultar panel lateral';
            requestAnimationFrame(onWindowResize);
        };
        togglePanelBtn.addEventListener('click', () => {
            setPanelCollapsed(!sidePanel.classList.contains('hidden'));
        });
    }
}
~~~

### js/ui/eventos.js
~~~js
'use strict';
// Conecta todos los eventos de la interfaz

function setupUIEvents() {
    setupToolbarEvents();
    setupShoppingEvents();
    setupProjectFileEvents();
    document.getElementById('catalog-search').addEventListener('input', renderCatalogGrid);
    setupInspectorEvents();

    // --- CREADOR INTELIGENTE DE MUEBLES (ANALIZADOR + IA + MANUAL) ---
    setupCreator();

    // Filtros Catálogo
    document.querySelectorAll('.cat-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
            STATE.selectedCategory = pill.dataset.cat;
            document.querySelectorAll('.cat-pill').forEach((p) => {
                p.className = p === pill
                    ? 'cat-pill px-2 py-1 rounded-lg text-[10px] font-bold bg-indigo-600 text-white whitespace-nowrap'
                    : 'cat-pill px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap';
            });
            renderCatalogGrid();
        });
    });

    setupPaintUI();
    setupProjectUI();
    setupEditor();
}
~~~

### vivienda/zeta-a12h/banos.js
~~~js
'use strict';
// Zeta A-1-2-H: baños (obra)

function buildBathrooms() {
    const g = groups.bathrooms;
    // Baño 2 (X 6.71..9.11 = 2,40 m; Z 4.93..6.43 = 1,50 m): Bañera izquierda, lavabo e inodoro
    const tub = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.54, 1.46), MATS.ceramicWhite);
    tub.position.set(7.07, 0.27, 5.68);
    const tubIn = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.04, 1.28), new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.2 }));
    tubIn.position.set(7.07, 0.53, 5.68);
    g.add(tub, tubIn);
    addVanityAndMirror(g, 7.88, 6.18, 0.72);
    addToilet(g, 8.66, 6.12, Math.PI);

    // Baño 1 Suite (X 9.31..12.02 = 2,71 m; Z 4.93..6.43 = 1,50 m): Ducha derecha con mampara, lavabo e inodoro
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.035, 1.46), MATS.ceramicWhite);
    tray.position.set(11.62, 0.018, 5.68);
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.95, 0.96), MATS.glassRailing);
    screen.position.set(11.24, 0.98, 5.93);
    g.add(tray, screen);
    addVanityAndMirror(g, 10.62, 6.18, 0.82);
    addToilet(g, 9.78, 6.12, Math.PI);
}
~~~

### vivienda/zeta-a12h/cocina.js
~~~js
'use strict';
// Zeta A-1-2-H: cocina Urban (obra)

function buildKitchen() {
    const g = groups.kitchen;
    // Cocina ancho libre exacto 3,00 m: X de 1.00 a 4.00 (5 módulos de 60 cm en pared Sur Z = 6.59..7.19)
    // Marcamos isCounter: true para permitir que electrodomésticos con base Y >= 0.88 m apoyen encima sin colisión falsa
    wallBoxes2D.push(
        { minX: 1.00, maxX: 4.00, minZ: 6.57, maxZ: 7.19, isCounter: true }, // Encimera Sur
        { minX: 4.00, maxX: 4.67, minZ: 5.64, maxZ: 6.32, isWall: true },    // Hueco Frigorífico
        { minX: 1.26, maxX: 2.76, minZ: 4.98, maxZ: 5.66, isCounter: true }  // Península / Isla Breakfast
    );

    const x0 = 1.00;
    const runW = 3.00;
    const runCenterX = x0 + runW / 2;
    const add = (w, h, d, x, y, z, mat) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        g.add(mesh);
        return mesh;
    };

    add(runW, 0.86, 0.60, runCenterX, 0.43, 6.89, MATS.kitchenLow);
    // Encimera a Y = 0.90 m exactos y frente en el mismo material
    add(runW, 0.04, 0.62, runCenterX, 0.88, 6.88, MATS.kitchenTop);
    add(runW, 0.58, 0.02, runCenterX, 1.19, 7.18, MATS.kitchenTop);
    // Entrecalles y tiradores de los módulos de 60 cm
    for (let i = 0; i < 5; i++) {
        if (i) add(0.008, 0.82, 0.012, x0 + i * 0.6, 0.43, 6.586, MATS.wallCap);
        // Los módulos con lavavajillas (3), horno (4) y lavadora (5) llevan su propio frente
        if (i < 2) add(0.20, 0.014, 0.022, x0 + 0.3 + i * 0.6, 0.79, 6.578, MATS.handleMetal);
    }

    // Fregadero (módulo 2) y placa + horno (módulo 4)
    add(0.50, 0.02, 0.40, 2.00, 0.895, 6.88, MATS.applianceInox);
    const faucet = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 10, 20, Math.PI), MATS.handleMetal);
    faucet.position.set(2.00, 1.02, 7.05);
    faucet.rotation.y = Math.PI / 2;
    g.add(faucet);
    add(0.58, 0.015, 0.50, 3.10, 0.902, 6.88, MATS.applianceDark);
    add(0.56, 0.56, 0.03, 3.10, 0.45, 6.58, MATS.applianceDark);
    add(0.44, 0.022, 0.035, 3.10, 0.67, 6.55, MATS.handleMetal);
    add(0.40, 0.26, 0.006, 3.10, 0.42, 6.562, MATS.glassWindow);
    // Lavavajillas junto al fregadero (módulo 3)
    add(0.57, 0.80, 0.025, 2.50, 0.44, 6.578, MATS.applianceInox);
    add(0.57, 0.09, 0.008, 2.50, 0.795, 6.562, MATS.applianceDark);
    add(0.40, 0.022, 0.035, 2.50, 0.70, 6.55, MATS.handleMetal);
    // Lavadora (módulo 5)
    add(0.57, 0.82, 0.025, 3.70, 0.43, 6.578, MATS.carpentryInt);
    add(0.57, 0.11, 0.008, 3.70, 0.775, 6.562, MATS.applianceInox);
    add(0.14, 0.05, 0.004, 3.84, 0.775, 6.556, MATS.applianceDark);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 12, 36), MATS.applianceInox);
    ring.position.set(3.70, 0.40, 6.555);
    const porthole = new THREE.Mesh(new THREE.CircleGeometry(0.155, 36), MATS.applianceDark);
    porthole.position.set(3.70, 0.40, 6.562);
    porthole.rotation.y = Math.PI;
    g.add(ring, porthole);

    // Muebles altos + Microondas (se vuelven translúcidos con muros recortados para ver la encimera)
    add(runW, 0.88, 0.37, runCenterX, 1.92, 7.00, MATS.kitchenHigh).castShadow = false;
    add(0.56, 0.36, 0.03, 3.70, 1.68, 6.80, MATS.upperDark).castShadow = false;

    // Frigorífico Balay 203 cm en su nicho derecho mirando a -X
    add(0.64, 2.03, 0.62, 4.34, 1.015, 5.96, MATS.applianceInox);
    add(0.02, 0.60, 0.02, 4.01, 1.30, 5.72, MATS.handleMetal);

    // Península / Isla Breakfast (1,50 m largo × 0,68 m fondo, altura superior Y = 0.90 m) con costado en cascada
    const penX = 1.26;
    const penW = 1.50;
    add(penW - 0.04, 0.86, 0.46, penX + (penW - 0.04) / 2, 0.43, 5.40, MATS.kitchenLow);
    add(penW, 0.04, 0.68, penX + penW / 2, 0.88, 5.32, MATS.kitchenTop);
    add(0.045, 0.90, 0.68, penX + penW - 0.022, 0.45, 5.32, MATS.kitchenTop);
}

function updateUpperCabinets() {
    const seeThrough = STATE.viewMode === 'top2d' || STATE.wallHeight < 2.3;
    [MATS.kitchenHigh, MATS.upperDark].forEach((m) => {
        m.opacity = seeThrough ? 0.18 : 1;
        m.depthWrite = !seeThrough;
    });
}
~~~

### vivienda/zeta-a12h/datos.js
~~~js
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
~~~

### vivienda/zeta-a12h/ejemplo.js
~~~js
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
~~~

### vivienda/zeta-a12h/plano.js
~~~js
'use strict';
// Zeta A-1-2-H: muros, puertas, armarios, terraza y cotas

function buildApartmentA12H() {
    // 1. PAVIMENTOS EXACTOS POR ESTANCIA
    // Terraza cubierta: X = -1.85 a -0.25 (1,60 m exactos) × Z = -1.00 a 5.21 (6,21 m exactos -> 9,93 m²)
    addFloorPatch(-1.85, -1.00, -0.25, 5.21, MATS.floorTerrace, -0.015);
    // Salón-Comedor: X = 0.00 a 3.73 (3,73 m exactos), Z = 0.00 a 4.98
    addFloorPatch(-0.25, 0.00, 3.83, 5.05, MATS.floorInterior, 0.0);
    // Cocina con retranqueo: X = 1.00 a 4.00 (3,00 m exactos), Z total salón+cocina = 7,19 m (0.00 a 7.19)
    addFloorPatch(0.92, 4.95, 4.73, 7.25, MATS.floorInterior, 0.001);
    // Dormitorio 3 (2,65 x 3,78), Dormitorio 2 (2,65 x 3,78), Dormitorio 1 Suite (2,69 x 4,83) y Distribuidor
    addFloorPatch(3.83, 0.00, 12.08, 4.93, MATS.floorInterior, 0.0);
    // Vestíbulo
    addFloorPatch(4.73, 4.93, 6.71, 6.48, MATS.floorInterior, 0.0);
    // Baño 2 (2,40 x 1,50 m -> X 6.71..9.11, Z 4.93..6.43) y Baño 1 (2,71 x 1,50 m -> X 9.31..12.02, Z 4.93..6.43)
    addFloorPatch(6.71, 4.93, 12.08, 6.48, MATS.floorBath, 0.002);

    // 2. TERRAZA CUBIERTA: BARANDILLA DE VIDRIO, LAMAS SUR Y PÉRGOLA NORTE
    const railH = 1.05;
    const lowCurbW = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.18, 6.25), MATS.wallExterior);
    lowCurbW.position.set(-1.85, 0.09, 2.105);
    const lowCurbN = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.18, 0.10), MATS.wallExterior);
    lowCurbN.position.set(-1.04, 0.09, -1.00);
    const lowCurbS = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.18, 0.10), MATS.wallExterior);
    lowCurbS.position.set(-1.04, 0.09, 5.21);
    groups.architecture.add(lowCurbW, lowCurbN, lowCurbS);

    const glassW = new THREE.Mesh(new THREE.BoxGeometry(0.02, railH - 0.22, 6.18), MATS.glassRailing);
    glassW.position.set(-1.85, 0.18 + (railH - 0.22) / 2, 2.105);
    const glassN = new THREE.Mesh(new THREE.BoxGeometry(1.58, railH - 0.22, 0.02), MATS.glassRailing);
    glassN.position.set(-1.05, 0.18 + (railH - 0.22) / 2, -1.00);
    groups.architecture.add(glassW, glassN);

    const handrailW = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 6.26), MATS.carpentryExt);
    handrailW.position.set(-1.85, railH, 2.105);
    const handrailN = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.04, 0.05), MATS.carpentryExt);
    handrailN.position.set(-1.05, railH, -1.00);
    groups.architecture.add(handrailW, handrailN);

    for (let lx = -1.80; lx <= -0.32; lx += 0.14) {
        const louver = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.48, 0.08), MATS.carpentryExt);
        louver.position.set(lx, 1.24, 5.21);
        groups.architecture.add(louver);
    }
    // Pérgola decorativa (Z = -1.00 a 0.00 delante del salón)
    for (let px = -0.15; px <= 3.55; px += 0.24) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.95), MATS.wallExterior);
        slat.position.set(px, 2.42, -0.50);
        groups.architecture.add(slat);
    }
    wallBoxes2D.push(
        { minX: -1.92, maxX: -1.80, minZ: -1.05, maxZ: 5.26, isWall: true },
        { minX: -1.92, maxX: -0.22, minZ: -1.05, maxZ: -0.95, isWall: true },
        { minX: -1.92, maxX: -0.22, minZ: 5.16,  maxZ: 5.26, isWall: true }
    );

    // 3. FACHADA DE VENTANAS (cara interior exacta en Z = 0.00, espesor 0,25 m -> centro en Z = -0.125)
    const extT = 0.25;
    const win = { isExterior: true, sill: 0.88, head: 2.20 };
    addWallSegment(-0.25, -0.125, 0.46, -0.125, extT, { isExterior: true });
    addWallSegment(0.46, -0.125, 2.46, -0.125, extT, win); // Ventanal Salón
    addWallSegment(2.46, -0.125, 4.52, -0.125, extT, { isExterior: true });
    addWallSegment(4.52, -0.125, 5.52, -0.125, extT, win); // Ventana Dorm 3
    addWallSegment(5.52, -0.125, 7.28, -0.125, extT, { isExterior: true });
    addWallSegment(7.28, -0.125, 8.28, -0.125, extT, win); // Ventana Dorm 2
    addWallSegment(8.28, -0.125, 9.85, -0.125, extT, { isExterior: true });
    addWallSegment(9.85, -0.125, 10.85, -0.125, extT, win); // Ventana Dorm 1
    addWallSegment(10.85, -0.125, 12.14, -0.125, extT, { isExterior: true });

    // Mochetón esquina Salón y pilar esquina Dormitorio 2 según plano
    addWallSegment(0.20, 0.00, 0.20, 0.36, 0.40);
    addWallSegment(6.78, 0.00, 6.78, 0.36, 0.40);

    // 4. FACHADA TERRAZA (cara interior X = 0.00) + RETRANQUEO COCINA (cara interior X = 1.00)
    addWallSegment(-0.125, 0.00, -0.125, 2.34, extT, { isExterior: true }); // Pared ciega TV
    addWallSegment(-0.125, 2.34, -0.125, 4.34, extT, { isExterior: true, sill: 0.02, head: 2.20 }); // Corredera Terraza
    addWallSegment(-0.125, 4.34, -0.125, 5.10, extT, { isExterior: true });
    addWallSegment(-0.25, 5.08, 1.00, 5.08, extT, { isExterior: true });
    addWallSegment(0.875, 5.08, 0.875, 5.72, extT, { isExterior: true });
    addWallSegment(0.875, 5.72, 0.875, 6.52, extT, { isExterior: true, sill: 0.95, head: 2.15 });
    addWallSegment(0.875, 6.52, 0.875, 7.31, extT, { isExterior: true });
    addWallSegment(1.13, 4.955, 1.13, 5.55, 0.26); // Pilar de arranque de la península

    // 5. MURO SUR COCINA (cara interior Z = 7.19), HUECO FRIGORÍFICO Y VESTÍBULO
    addWallSegment(0.75, 7.315, 4.12, 7.315, extT, { isExterior: false });
    addWallSegment(4.06, 6.38, 4.06, 7.31, 0.12);
    addWallSegment(4.00, 6.38, 4.73, 6.38, 0.12);
    addWallSegment(4.00, 5.58, 4.73, 5.58, 0.12);
    addWallSegment(4.06, 4.89, 4.06, 5.58, 0.12);
    addWallSegment(4.00, 4.89, 4.79, 4.89, 0.10);
    addWallSegment(4.73, 4.89, 4.73, 6.48, 0.12);

    // Cerramiento Sur Vestíbulo (puerta de entrada blindada) y Baños (Z = 6.43 interior)
    addWallSegment(4.73, 6.53, 4.95, 6.53, 0.20);
    addWallSegment(4.95, 6.53, 5.81, 6.53, 0.20, { isDoorOpening: true, head: 2.10 });
    addWallSegment(5.81, 6.53, 12.14, 6.53, 0.20);
    addInteriorDoor(4.97, 6.45, 0.82, 0, 1, true);

    // Cerramiento Este (cara interior exacta X = 12.02 -> centro X = 12.12)
    addWallSegment(12.12, -0.12, 12.12, 6.60, 0.20);

    // 6. TABIQUES INTERIORES (0,10 m exactos)
    const intT = 0.10;
    // Salón (X 0..3.73) | Tabique X = 3.73..3.83 (centro 3.78) | Dorm 3 (X 3.83..6.48 = 2,65 m)
    addWallSegment(3.78, 0.00, 3.78, 3.83, intT);
    // Dorm 3 | Tabique X = 6.48..6.58 (centro 6.53) | Dorm 2 (X 6.58..9.23 = 2,65 m)
    addWallSegment(6.53, 0.00, 6.53, 3.83, intT);
    // Dorm 2 | Tabique X = 9.23..9.33 (centro 9.28) | Dorm 1 Suite (X 9.33..12.02 = 2,69 m)
    addWallSegment(9.28, 0.00, 9.28, 3.96, intT);
    addWallSegment(9.28, 3.96, 9.28, 4.76, intT, { isDoorOpening: true, head: 2.08 }); // Puerta Dorm 1
    addWallSegment(9.28, 4.76, 9.28, 6.43, intT); // Tabique entre Baño 2 (X..9.21) y Baño 1 (X 9.31..12.02 = 2,71 m)
    addInteriorDoor(9.32, 4.74, 0.78, Math.PI / 2, -1);

    // Tabique Sur Dormitorios 3 y 2 (Z = 3.78..3.88 -> centro Z = 3.83)
    addWallSegment(3.78, 3.83, 5.58, 3.83, intT);
    addWallSegment(5.58, 3.83, 6.38, 3.83, intT, { isDoorOpening: true, head: 2.08 }); // Puerta Dorm 3
    addWallSegment(6.38, 3.83, 8.35, 3.83, intT);
    addWallSegment(8.35, 3.83, 9.15, 3.83, intT, { isDoorOpening: true, head: 2.08 }); // Puerta Dorm 2
    addWallSegment(9.15, 3.83, 9.28, 3.83, intT);
    addInteriorDoor(6.36, 3.80, 0.76, Math.PI, -1);
    addInteriorDoor(9.13, 3.80, 0.76, Math.PI, -1);

    // Tabique divisorio Armario Vestíbulo y Baño 2 (Baño 2 ancho exacto 2,40 m: X = 6.71 a 9.11, fondo 1,50 m: Z = 4.93 a 6.43)
    addWallSegment(5.94, 4.88, 7.52, 4.88, intT);
    addWallSegment(6.66, 4.88, 6.66, 6.43, intT);
    addWallSegment(9.21, 4.93, 9.21, 6.43, 0.20); // Trasdosado entre baños
    addWallSegment(6.275, 5.90, 6.275, 6.43, 0.67); // Patinillo junto al armario del vestíbulo // Cierre armario vestíbulo / Baño 2
    addWallSegment(7.52, 4.88, 8.30, 4.88, intT, { isDoorOpening: true, head: 2.08 }); // Puerta Baño 2
    addWallSegment(8.30, 4.88, 9.28, 4.88, intT);
    addInteriorDoor(7.54, 4.92, 0.74, 0, -1);

    // Tabique Norte Baño 1 en Suite (Z = 4.83..4.93 -> centro 4.88; fondo libre Baño 1 = 4.93..6.43 = 1,50 m)
    addWallSegment(9.28, 4.88, 10.25, 4.88, intT);
    addWallSegment(10.25, 4.88, 11.03, 4.88, intT, { isDoorOpening: true, head: 2.08 }); // Puerta Baño 1 desde Suite
    addWallSegment(11.03, 4.88, 12.08, 4.88, intT);
    addInteriorDoor(11.01, 4.92, 0.74, Math.PI, 1);

    // 7. ARMARIOS EMPOTRADOS DE OBRA
    buildBuiltInWardrobe(3.88, 3.18, 5.50, 3.78, 'north'); // Dorm 3
    addWallSegment(6.78, 3.18, 6.78, 3.78, 0.40); // Pilar junto al armario del Dorm 2
    buildBuiltInWardrobe(6.98, 3.18, 8.30, 3.78, 'north'); // Dorm 2
    buildBuiltInWardrobe(5.96, 4.95, 6.60, 5.90, 'west');  // Vestíbulo
    // Armario en L de Dormitorio 1 Suite (deja pared izquierda libre para el Tocador y 2,69 m arriba para cama 180 + mesitas)
    addWallSegment(10.28, 3.22, 12.02, 3.22, 0.08);
    addWallSegment(10.34, 3.22, 10.34, 3.86, 0.12);
    buildBuiltInWardrobe(10.40, 3.26, 12.00, 3.84, 'south');
    buildBuiltInWardrobe(11.42, 3.84, 12.00, 4.82, 'west');

    // 8. BAÑOS Y COCINA DE OBRA + ZONA VR + COTAS
    buildBathrooms();
    buildKitchen();
    buildVRZoneMesh();
    buildArchitecturalDimensions();
}

function buildArchitecturalDimensions() {
    addDimensionLine3D(-1.85, 2.50, -0.25, 2.50, '1,60 m');
    addDimensionLine3D(-0.55, -1.00, -0.55, 5.21, '6,21 m');
    addDimensionLine3D(0.00, 0.45, 3.73, 0.45, '3,73 m');
    addDimensionLine3D(2.70, 0.00, 2.70, 7.19, '7,19 m');
    addDimensionLine3D(0.73, 6.20, 3.73, 6.20, '3,00 m');
    addDimensionLine3D(3.83, 0.45, 6.48, 0.45, '2,65 m');
    addDimensionLine3D(5.15, 0.00, 5.15, 3.78, '3,78 m');
    addDimensionLine3D(6.58, 0.45, 9.23, 0.45, '2,65 m');
    addDimensionLine3D(7.90, 0.00, 7.90, 3.78, '3,78 m');
    addDimensionLine3D(9.33, 0.45, 12.02, 0.45, '2,69 m');
    addDimensionLine3D(10.25, 0.00, 10.25, 4.83, '4,83 m');
    addDimensionLine3D(6.71, 5.50, 9.11, 5.50, '2,40 × 1,50');
    addDimensionLine3D(9.31, 5.50, 12.02, 5.50, '2,71 × 1,50');
}
~~~
