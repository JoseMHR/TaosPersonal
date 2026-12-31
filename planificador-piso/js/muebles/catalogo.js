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
