
function buildBuiltInWardrobe(x1, z1, x2, z2, frontDir) {
    const w = x2 - x1;
    const d = z2 - z1;
    const h = 2.38;
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    wallBoxes2D.push({ minX: x1, maxX: x2, minZ: z1, maxZ: z2, isWall: true });
    const reach = 0.45;
    openingZones.push({
        label: 'un armario',
        minX: frontDir === 'west' ? x1 - reach : frontDir === 'east' ? x2 : x1,
        maxX: frontDir === 'west' ? x1 : frontDir === 'east' ? x2 + reach : x2,
        minZ: frontDir === 'north' ? z1 - reach : frontDir === 'south' ? z2 : z1,
        maxZ: frontDir === 'north' ? z1 : frontDir === 'south' ? z2 + reach : z2
    });

    const g = new THREE.Group();
    const carcass = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MATS.carpentryInt);
    carcass.position.set(cx, h / 2, cz);
    carcass.castShadow = true;
    carcass.receiveShadow = true;
    g.add(carcass);

    const doorsCount = Math.max(2, Math.round((frontDir === 'north' || frontDir === 'south' ? w : d) / 0.52));
    for (let i = 1; i < doorsCount; i++) {
        const ratio = i / doorsCount;
        const seam = new THREE.Mesh(new THREE.BoxGeometry(0.008, h - 0.06, 0.012), MATS.wallCap);
        if (frontDir === 'north' || frontDir === 'south') {
            const sx = x1 + w * ratio;
            const sz = frontDir === 'north' ? z1 - 0.003 : z2 + 0.003;
            seam.position.set(sx, h / 2, sz);
            g.add(seam);
        } else {
            const sz = z1 + d * ratio;
            const sx = frontDir === 'west' ? x1 - 0.003 : x2 + 0.003;
            seam.position.set(sx, h / 2, sz);
            g.add(seam);
        }
    }
    groups.wardrobes.add(g);
}
