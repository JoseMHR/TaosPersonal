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
