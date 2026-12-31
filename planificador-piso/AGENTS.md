# Planificador 3D (Zeta Avenue A-1-2-H)

Web estática con Three.js, sin compilación ni dependencias instaladas. Se abre con doble clic en `index.html`.
Esta carpeta es la fuente. `../Archivo/*.html` es la versión antigua de un solo fichero: no se edita.

## Dónde tocar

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

## Reglas
- Scripts clásicos, no módulos (`import`/`export` rompen el doble clic). Todo es global; el orden está en `js/indice.js`.
- Fichero nuevo en `js/` o `vivienda/`: añadirlo a `js/indice.js`. `asset/indice.js` se genera, no se edita.
- Unidades: la escena en metros (`1 = 1 m`); `size` de los assets en cm. +X derecha del plano, +Z abajo, +Y altura.
- No renombrar el `type` de un asset ni las claves de `localStorage`: los proyectos guardados dependen de ellos.
- Muebles con dos estados (abrir/cerrar, encender/apagar): dos assets enlazados con `flipTo`; el no habitual lleva `hidden` y `foldsOnLoad`. Si algo depende de dónde esté colocado, `build` asigna `g.userData.update` (se llama en cada fotograma).
- El parser trabaja con texto sin acentos y en minúsculas (`keywords` y `match`).
- La `category` de una ficha de catálogo debe ser una de las pestañas (`data-cat`) de `index.html`; en `asset/<carpeta>/` puede haber las carpetas que hagan falta.

## Comprobar después de cada cambio
```bash
node herramientas/probar.js              # carga en Chrome, dibuja todos los muebles y revisa el Ejemplo
node herramientas/probar.js captura.png  # además guarda una captura
python3 herramientas/empaquetar.py       # siempre al final: regenera dist/planificador.html
python3 herramientas/contexto-ia.py      # dist/contexto-ia-completo.md: todo el proyecto en un fichero para otra IA
```

## Móvil y tablet
El usuario pasa al móvil o la tablet **solo** `dist/planificador.html`: allí `index.html` suelto no arranca porque no encuentra sus carpetas. Necesita internet (Three.js y Tailwind).
