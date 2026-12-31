
function addToilet(parent, x, z, rotY) {
    const tg = new THREE.Group();
    tg.position.set(x, 0, z);
    tg.rotation.y = rotY;
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.40, 18), MATS.ceramicWhite);
    bowl.scale.set(1, 1, 1.32);
    bowl.position.set(0, 0.20, 0.08);
    const tank = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.38, 0.16), MATS.ceramicWhite);
    tank.position.set(0, 0.58, -0.15);
    tg.add(bowl, tank);
    parent.add(tg);
}
