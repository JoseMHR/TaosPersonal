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
