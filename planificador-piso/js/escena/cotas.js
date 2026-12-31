'use strict';
// Rótulos y líneas de cota

function createTextSprite(text, bgColor = 'rgba(15,23,42,0.86)', textColor = '#fbbf24') {
    const canvas = document.createElement('canvas');
    canvas.width = 320; canvas.height = 76;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.roundRect(10, 10, 300, 56, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 160, 39);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
    sprite.scale.set(0.92, 0.23, 1);
    sprite.renderOrder = 999;
    return sprite;
}

function addDimensionLine3D(x1, z1, x2, z2, labelText) {
    const y = 0.035;
    const mat = new THREE.LineBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.72 });
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1, y, z1), new THREE.Vector3(x2, y, z2)]), mat);
    groups.planDimensions.add(line);
    const sp = createTextSprite(labelText, 'rgba(30, 27, 75, 0.88)', '#c7d2fe');
    sp.position.set((x1 + x2) / 2, 0.11, (z1 + z2) / 2);
    groups.planDimensions.add(sp);
}
