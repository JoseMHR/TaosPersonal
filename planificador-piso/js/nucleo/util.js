'use strict';
// Utilidades generales

function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const normalizeText = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function clampInt(v, min, max) {
    return Math.max(min, Math.min(max, isNaN(v) ? min : Math.round(v)));
}

function formatEuro(val) {
    const n = Number(val) || 0;
    return n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}
