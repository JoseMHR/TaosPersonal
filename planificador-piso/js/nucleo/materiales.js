'use strict';
// Materiales y texturas

// ============================================================================
// 1. TEXTURAS PBR PROCEDURALES
// ============================================================================
function createPorcelainTileTexture(bgHex, lineHex, tilesPerMeter = 1.65) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 400; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(120,108,94,0.03)';
        ctx.beginPath();
        ctx.arc(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 16, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.strokeStyle = lineHex;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 254, 254);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(tilesPerMeter, tilesPerMeter);
    return tex;
}

function createWoodTexture(baseHex = '#b88b58') {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(75,45,20,0.16)';
    for (let i = 0; i < 65; i++) {
        ctx.lineWidth = 1 + Math.random() * 2;
        const y = Math.random() * 256;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(85, y + (Math.random() - 0.5) * 12, 170, y + (Math.random() - 0.5) * 12, 256, y);
        ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
}

function initMaterials() {
    const interiorTile = createPorcelainTileTexture('#ebe5dc', '#d6cec2', 1.6);
    interiorTile.repeat.set(20, 14);
    const terraceTile = createPorcelainTileTexture('#cbd0d6', '#b2b8c0', 2.0);
    terraceTile.repeat.set(4, 12);
    const bathTile = createPorcelainTileTexture('#dfd9cf', '#cbc3b7', 2.2);
    bathTile.repeat.set(6, 4);

    MATS.floorInterior = new THREE.MeshStandardMaterial({ map: interiorTile, roughness: 0.45, metalness: 0.04 });
    MATS.floorTerrace  = new THREE.MeshStandardMaterial({ map: terraceTile, roughness: 0.78, metalness: 0.02 });
    MATS.floorBath     = new THREE.MeshStandardMaterial({ map: bathTile, roughness: 0.38, metalness: 0.05 });

    MATS.wallInterior  = new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.85 });
    MATS.wallCap       = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 });
    MATS.wallExterior  = new THREE.MeshStandardMaterial({ color: 0xe2e4e7, roughness: 0.82 });
    MATS.skirting      = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });

    MATS.carpentryExt  = new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.42, metalness: 0.55 });
    MATS.carpentryInt  = new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.32, metalness: 0.04 });
    MATS.handleMetal   = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 });
    MATS.glassWindow   = new THREE.MeshPhysicalMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.34, roughness: 0.08, transmission: 0.45 });
    MATS.glassRailing  = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42, roughness: 0.06, side: THREE.DoubleSide });
    MATS.mirror        = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.04, metalness: 0.92 });
    MATS.ceramicWhite  = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.14, clearcoat: 0.7 });
    MATS.oakWood       = new THREE.MeshStandardMaterial({ map: createWoodTexture('#b98d5c'), roughness: 0.58 });

    // Acabado fijo AEDAS "Urban": muebles Cashmere + encimera y frente Coral Clay
    MATS.kitchenLow    = new THREE.MeshStandardMaterial({ color: 0xd6ccbd, roughness: 0.42 });
    MATS.kitchenHigh   = new THREE.MeshStandardMaterial({ color: 0xd6ccbd, roughness: 0.42, transparent: true });
    MATS.kitchenTop    = new THREE.MeshPhysicalMaterial({ map: createStoneTexture('#9d8a73'), roughness: 0.32, clearcoat: 0.3 });
    MATS.applianceInox = new THREE.MeshStandardMaterial({ color: 0xc4cad0, roughness: 0.28, metalness: 0.78 });
    MATS.applianceDark = new THREE.MeshPhysicalMaterial({ color: 0x11151c, roughness: 0.15, clearcoat: 0.8 });
    MATS.upperDark     = new THREE.MeshPhysicalMaterial({ color: 0x11151c, roughness: 0.15, clearcoat: 0.8, transparent: true });
}

function createStoneTexture(baseHex) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1400; i++) {
        ctx.fillStyle = i % 9 === 0 ? 'rgba(240,232,218,0.55)' : i % 2 ? 'rgba(255,245,230,0.09)' : 'rgba(70,52,36,0.09)';
        ctx.beginPath();
        ctx.arc(Math.random() * 256, Math.random() * 256, 0.5 + Math.random() * (i % 9 === 0 ? 1.4 : 3), 0, Math.PI * 2);
        ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
}
