'use strict';
// Suelos, muros y altura de corte

// ============================================================================
// 2. ARQUITECTURA EXACTA VERIFICADA DEL PLANO OFICIAL A-1-2-H
// ============================================================================
function addFloorPatch(x1, z1, x2, z2, mat, y = 0.0) {
    const w = x2 - x1;
    const d = z2 - z1;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, d), mat);
    mesh.position.set((x1 + x2) / 2, y - 0.06, (z1 + z2) / 2);
    mesh.receiveShadow = true;
    groups.architecture.add(mesh);
}

function addWallSegment(x1, z1, x2, z2, thickness, options = {}) {
    const {
        isExterior = false,
        sill = null,
        head = 2.15,
        isDoorOpening = false,
        registerCollision = true
    } = options;

    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) return;
    wallRecords.push({ x1, z1, x2, z2, thickness, sill, head, isDoorOpening });

    const angle = Math.atan2(dx, dz);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;

    if (registerCollision && !isDoorOpening) {
        const halfW = Math.abs(dx) > Math.abs(dz) ? len / 2 : thickness / 2;
        const halfD = Math.abs(dx) > Math.abs(dz) ? thickness / 2 : len / 2;
        wallBoxes2D.push({
            minX: cx - halfW,
            maxX: cx + halfW,
            minZ: cz - halfD,
            maxZ: cz + halfD,
            isWall: true
        });
    }

    const matWall = isExterior ? MATS.wallExterior : MATS.wallInterior;

    if (sill === null && !isDoorOpening) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(thickness, 1, len), matWall);
        body.castShadow = true;
        body.receiveShadow = true;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(thickness + 0.004, 0.018, len + 0.004), MATS.wallCap);

        const skirt = new THREE.Mesh(new THREE.BoxGeometry(thickness + 0.014, 0.07, len + 0.004), MATS.skirting);
        skirt.position.set(cx, 0.035, cz);
        skirt.rotation.y = angle;
        groups.architecture.add(skirt);

        const holder = new THREE.Group();
        holder.position.set(cx, 0, cz);
        holder.rotation.y = angle;
        holder.add(body, cap);
        groups.architecture.add(holder);

        groups.dynamicWalls.push({ type: 'solid', body, cap, maxH: 2.50 });
    } else if (sill !== null) {
        const holder = new THREE.Group();
        holder.position.set(cx, 0, cz);
        holder.rotation.y = angle;

        let lowWall = null;
        if (sill > 0.03) {
            lowWall = new THREE.Mesh(new THREE.BoxGeometry(thickness, 1, len), matWall);
            lowWall.castShadow = true;
            lowWall.receiveShadow = true;
            holder.add(lowWall);
            const skirt = new THREE.Mesh(new THREE.BoxGeometry(thickness + 0.014, 0.07, len), MATS.skirting);
            skirt.position.y = 0.035;
            holder.add(skirt);
        }

        const winGroup = new THREE.Group();
        const winH = head - sill;
        const frameDepth = Math.min(thickness * 0.65, 0.11);

        const topBar = new THREE.Mesh(new THREE.BoxGeometry(frameDepth, 0.05, len), MATS.carpentryExt);
        topBar.position.y = head - 0.025;
        const botBar = new THREE.Mesh(new THREE.BoxGeometry(frameDepth + 0.02, 0.05, len), MATS.carpentryExt);
        botBar.position.y = sill + 0.025;
        const leftBar = new THREE.Mesh(new THREE.BoxGeometry(frameDepth, winH, 0.05), MATS.carpentryExt);
        leftBar.position.set(0, sill + winH / 2, -len / 2 + 0.025);
        const rightBar = new THREE.Mesh(new THREE.BoxGeometry(frameDepth, winH, 0.05), MATS.carpentryExt);
        rightBar.position.set(0, sill + winH / 2, len / 2 - 0.025);
        winGroup.add(topBar, botBar, leftBar, rightBar);

        if (len > 1.25) {
            const midBar = new THREE.Mesh(new THREE.BoxGeometry(frameDepth * 0.9, winH, 0.045), MATS.carpentryExt);
            midBar.position.set(0, sill + winH / 2, 0);
            winGroup.add(midBar);
        }

        const glass = new THREE.Mesh(new THREE.BoxGeometry(0.02, winH - 0.08, len - 0.08), MATS.glassWindow);
        glass.position.y = sill + winH / 2;
        winGroup.add(glass);
        holder.add(winGroup);

        const lintel = new THREE.Mesh(new THREE.BoxGeometry(thickness, 2.50 - head, len), matWall);
        lintel.position.y = head + (2.50 - head) / 2;
        holder.add(lintel);

        groups.architecture.add(holder);
        groups.dynamicWalls.push({ type: 'window', lowWall, sill, head, winGroup, lintel });
    } else if (isDoorOpening) {
        const holder = new THREE.Group();
        holder.position.set(cx, 0, cz);
        holder.rotation.y = angle;
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(thickness, 2.50 - head, len), matWall);
        lintel.position.y = head + (2.50 - head) / 2;
        holder.add(lintel);
        groups.architecture.add(holder);
        groups.dynamicWalls.push({ type: 'lintel', head, lintel });
    }
}

function updateDynamicWallHeights(h) {
    STATE.wallHeight = h;
    for (const item of groups.dynamicWalls) {
        if (item.type === 'solid') {
            const curH = Math.min(h, item.maxH);
            item.body.scale.y = curH;
            item.body.position.y = curH / 2;
            item.cap.position.y = curH + 0.009;
            item.cap.visible = curH < 2.48;
        } else if (item.type === 'window') {
            if (item.lowWall) {
                const lwH = Math.min(h, item.sill);
                item.lowWall.scale.y = Math.max(0.01, lwH);
                item.lowWall.position.y = lwH / 2;
            }
            item.winGroup.visible = h > item.sill + 0.12;
            item.lintel.visible = h >= 2.45;
        } else if (item.type === 'lintel') {
            item.lintel.visible = h >= 2.45;
        } else if (item.type === 'skin') {
            const top = Math.min(h, item.to);
            item.mesh.visible = top - item.from > 0.01 && (item.from < 1.5 || h >= 2.45);
            item.mesh.scale.y = Math.max(0.01, top - item.from);
            item.mesh.position.y = (item.from + top) / 2;
        }
    }
    cutTallElements(h);
    updateUpperCabinets();
}

// Armarios y puertas se recortan junto con los muros para ver el interior
function cutTallElements(h) {
    groups.wardrobes.scale.y = Math.min(1, h / 2.38);
    groups.doors.scale.y = Math.min(1, h / 2.08);
}
