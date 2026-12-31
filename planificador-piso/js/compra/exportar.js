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
