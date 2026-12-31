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
