
function addInteriorDoor(hingeX, hingeZ, width, dirAngleRad, swingSign = 1, isEntrance = false) {
    const doorGroup = new THREE.Group();
    doorGroup.position.set(hingeX, 0, hingeZ);
    doorGroup.rotation.y = dirAngleRad;

    const leafH = 2.08;
    const leafThick = isEntrance ? 0.055 : 0.04;
    const pivot = new THREE.Group();
    pivot.rotation.y = swingSign * (isEntrance ? 0.32 : 0.45);

    const leaf = new THREE.Mesh(new THREE.BoxGeometry(width, leafH, leafThick), MATS.carpentryInt);
    leaf.position.set(width / 2, leafH / 2, 0);
    leaf.castShadow = true;
    pivot.add(leaf);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.02, 0.09), MATS.handleMetal);
    handle.position.set(width - 0.09, 1.00, 0);
    pivot.add(handle);

    doorGroup.add(pivot);
    groups.doors.add(doorGroup);

    // Barrido de la puerta (para avisar si un mueble impide abrirla)
    const closedX = hingeX + Math.cos(dirAngleRad) * width;
    const closedZ = hingeZ - Math.sin(dirAngleRad) * width;
    const openX = hingeX - swingSign * Math.sin(dirAngleRad) * width;
    const openZ = hingeZ - swingSign * Math.cos(dirAngleRad) * width;
    openingZones.push({
        label: 'una puerta',
        minX: Math.min(hingeX, closedX, openX), maxX: Math.max(hingeX, closedX, openX),
        minZ: Math.min(hingeZ, closedZ, openZ), maxZ: Math.max(hingeZ, closedZ, openZ)
    });
}
