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
