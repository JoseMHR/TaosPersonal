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
