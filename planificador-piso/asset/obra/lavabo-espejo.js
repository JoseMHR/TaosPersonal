
function addVanityAndMirror(parent, x, z, width) {
    const cab = new THREE.Mesh(new THREE.BoxGeometry(width, 0.52, 0.45), MATS.carpentryInt);
    cab.position.set(x, 0.58, z);
    const sink = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, 0.04, 0.47), MATS.ceramicWhite);
    sink.position.set(x, 0.86, z);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(width, 0.90, 0.02), MATS.mirror);
    mirror.position.set(x, 1.46, z + 0.22);
    parent.add(cab, sink, mirror);
}
