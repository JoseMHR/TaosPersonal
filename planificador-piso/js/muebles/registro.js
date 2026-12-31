'use strict';
// Registro de muebles: cada fichero de asset/ llama a registerAsset (ver asset/_plantilla.js)

const ASSETS = {};
const ASSET_ALIASES = {};
const REGISTERED_FILES = new Set();

function registerAsset(definition) {
    const { type, label, size } = definition;
    if (!type || !label || !Array.isArray(size) || size.length !== 3) throw new Error(`Asset incompleto (type, label, size): ${type || label}`);
    if (ASSETS[type]) throw new Error(`Asset repetido: ${type}`);
    const asset = { room: 'salon', baseY: 0, order: 10000, match: [], keywords: [], catalog: [], ...definition };
    if (!asset.build && asset.parts) {
        // Mueble definido solo con piezas (como las que devuelve la IA): se escala a las medidas pedidas
        asset.build = ({ g, w, d, h, color }) => {
            const model = buildPartsGroup(asset.parts, color);
            model.scale.set(w / (size[0] / 100), h / (size[2] / 100), d / (size[1] / 100));
            g.add(model);
        };
    }
    if (!asset.build) throw new Error(`Asset sin build ni parts: ${type}`);
    ASSETS[type] = asset;
    (asset.aliases || []).forEach((alias) => { ASSET_ALIASES[alias] = type; });
    const source = document.currentScript?.getAttribute('src');
    if (source) REGISTERED_FILES.add(source);
}

// Un tipo desconocido (p. ej. de un proyecto antiguo) se dibuja como caja
function getAsset(type) {
    return ASSETS[type] || ASSETS[ASSET_ALIASES[type]] || ASSETS.appliance;
}

function assetList() {
    return Object.values(ASSETS).sort((a, b) => a.order - b.order);
}

function visibleAssets() {
    return assetList().filter((a) => !a.hidden);
}
