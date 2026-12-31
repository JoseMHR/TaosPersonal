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
