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
