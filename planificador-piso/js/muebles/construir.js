'use strict';
// Construye el modelo 3D de un mueble a partir de su ficha en asset/

function buildParametricFurnitureMesh(spec) {
    const g = new THREE.Group();
    const {
        archetype = 'sofa',
        w = 2.0,
        d = 0.9,
        h = 0.82,
        color = '#d8cfc2',
        legColor = '#2c323b',
        subdivisions = 3,
        isGlass = false,
        customParts = null,
        parts = null,
        partsBase = null
    } = spec;
    const features = spec.features || {};

    const mainMat = makeFurnitureMaterial(isGlass ? 'glass' : color, 0.68, features.material);
    const legMat = features.legs === 'wood'
        ? new THREE.MeshStandardMaterial({ map: MATS.oakWood.map, color: new THREE.Color(legColor || '#ffffff').lerp(new THREE.Color(0xffffff), 0.6), roughness: 0.55 })
        : new THREE.MeshStandardMaterial({ color: new THREE.Color(legColor || '#1e293b'), roughness: 0.42, metalness: 0.4 });
    const accentMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(color || '#d8cfc2').offsetHSL(0.01, -0.04, 0.08), roughness: 0.8 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.75 });
    const screenMat = new THREE.MeshPhysicalMaterial({ color: 0x0b1120, roughness: 0.12, clearcoat: 0.95 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.2, metalness: 0.88 });

    const addLegs = (legH, inset = 0.06, radius = 0.018) => {
        if (features.legs === 'none') return;
        [[-w / 2 + inset, -d / 2 + inset], [w / 2 - inset, -d / 2 + inset], [-w / 2 + inset, d / 2 - inset], [w / 2 - inset, d / 2 - inset]].forEach(([lx, lz]) => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.75, legH, 10), legMat);
            leg.position.set(lx, legH / 2, lz);
            leg.castShadow = true;
            g.add(leg);
        });
    };

    const shadowed = (mesh, x, y, z) => {
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        g.add(mesh);
        return mesh;
    };
    const box = (bw, bh, bd, x, y, z, mat = mainMat, r = 0) => shadowed(new THREE.Mesh(roundedGeometry(bw, bh, bd, r), mat), x, y, z);
    const cyl = (rTop, rBot, ch, x, y, z, mat = mainMat) => shadowed(new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, ch, 24), mat), x, y, z);
    const ctx = { g, type: archetype, isGlass, w, d, h, color, features, subdivisions, mainMat, legMat, accentMat, whiteMat, screenMat, chromeMat, addLegs, box, cyl };

    // Modelo por piezas (IA a partir de la ficha/foto): cm relativos al centro de la huella y al suelo
    if (Array.isArray(parts) && parts.length > 0) {
        const base = partsBase || { w, h, d };
        const model = buildPartsGroup(parts, color);
        model.scale.set(w / base.w, h / base.h, d / base.d);
        g.add(model);
        return g;
    }

    // Si Gemini IA generó una composición 3D a medida por sub-piezas
    if (Array.isArray(customParts) && customParts.length > 0) {
        customParts.forEach((pt) => {
            const pw = (pt.rw || 0.5) * w;
            const ph = (pt.rh || 0.5) * h;
            const pd = (pt.rd || 0.5) * d;
            const pMat = makeFurnitureMaterial(pt.color || color, 0.55);
            const mesh = pt.shape === 'cylinder'
                ? new THREE.Mesh(new THREE.CylinderGeometry(pw / 2, pw / 2, ph, 20), pMat)
                : new THREE.Mesh(new THREE.BoxGeometry(pw, ph, pd), pMat);
            mesh.position.set((pt.rx || 0) * w, (pt.ry ?? 0.5) * h, (pt.rz || 0) * d);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            g.add(mesh);
        });
        return g;
    }

    getAsset(archetype).build(ctx);
    return g;
}
