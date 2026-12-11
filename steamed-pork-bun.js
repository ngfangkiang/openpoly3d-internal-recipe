// Asset: steamed_pork_bun | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A warm, plump, hand-folded steamed pork bun (Baozi) on a bamboo leaf, crafted in "vinyl_chibi" style.

export const meta = {
    id: 'steamed_pork_bun',
    name: 'Steamed Pork Bun',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['baozi', 'pork_bun', 'dim_sum', 'chinese_food', 'steam_bun', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.73 },
    parameters: {
        bunStyle: { type: 'select', group: 'style', default: 'classic', options: ['classic', 'golden_glaze', 'panda_bao'] },
        creviceDepth: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 1.10, step: 0.10 },
        pleatCount: { type: 'number', group: 'structure', default: 8.0, min: 6.0, max: 12.0, step: 1.0 },
        steamingEffect: { type: 'boolean', group: 'state', default: false },
        leafScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Freshly Steamed Bun', values: { bunStyle: 'classic', creviceDepth: 0.75, pleatCount: 8.0, steamingEffect: false, leafScale: 1.0 } },
        compact_min: { label: 'Cute Mini Bao', values: { bunStyle: 'classic', creviceDepth: 0.50, pleatCount: 6.0, steamingEffect: false, leafScale: 0.8 } },
        grand_max: { label: 'Jumbo Royal Bun', values: { bunStyle: 'golden_glaze', creviceDepth: 1.00, pleatCount: 12.0, steamingEffect: false, leafScale: 1.2 } },
        night_or_state: { label: 'Piping Hot Dim Sum', values: { bunStyle: 'classic', creviceDepth: 0.85, pleatCount: 9.0, steamingEffect: true, leafScale: 1.05 } },
        alt_silhouette: { label: 'Chibi Panda Bun', values: { bunStyle: 'panda_bao', creviceDepth: 0.40, pleatCount: 8.0, steamingEffect: false, leafScale: 1.0 } }
    },
    relatedAssets: ['bamboo_steamer_basket', 'chibi_dim_sum_cart', 'golden_elixir_flask', 'lucky_fortune_cookie'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bunStyle = pick(options.bunStyle, ['classic', 'golden_glaze', 'panda_bao'], 'classic');
    const creviceDepth = clamp(options.creviceDepth, 0.40, 1.10, 0.75);
    const pleatCount = Math.round(clamp(options.pleatCount, 6.0, 12.0, 8.0));
    const steamingEffect = Boolean(options.steamingEffect);
    const leafScale = clamp(options.leafScale, 0.7, 1.3, 1.0);

    setAppliedOptions({ bunStyle, creviceDepth, pleatCount, steamingEffect, leafScale });

    // 60-30-10 Color Scheme
    // Primary: Fluffy Bun skin (Cream/White/Gold)
    // Secondary: Bamboo leaf (Vibrant Jungle Green)
    // Accent: Chibi Face / Red Dot stamp
    const STYLES = {
        classic: { skin: '#FFF9EE', leaf: '#448E3C', dot: '#C93B4B' },
        golden_glaze: { skin: '#E6A74C', leaf: '#2E6F40', dot: '#FFD700' },
        panda_bao: { skin: '#FFFFFF', leaf: '#448E3C', dot: '#2A2C30' } // Uses dark material for panda ears/eyes
    };
    const sColor = STYLES[bunStyle] || STYLES.classic;

    const L = strictLayout({
        rBun: 0.13 * leafScale,
        bunH: 0.165 * leafScale,
        rLeaf: 0.185 * leafScale,
        leafH: 0.008 * leafScale
    });

    // PBR Roughness Ladder (Vinyl, Organic, Soft Matte)
    const matBun = makeMat('mat_bun_skin', 'organic_skin', { color: sColor.skin, roughness: 0.88, metalness: 0.02, aoShadowTint: 'warm_peach' });
    const matLeaf = makeMat('mat_bamboo_leaf', 'wood_natural', { color: sColor.leaf, roughness: 0.72, metalness: 0.05, microKind: 'bark' });
    const matStamp = makeMat('mat_stamp_red', 'cloth_accent', { color: sColor.dot, roughness: 0.60, metalness: 0.0 });
    const matPandaDark = makeMat('mat_panda_dark', 'organic_skin', { color: '#2A2C30', roughness: 0.80, metalness: 0.05 });
    const matSteam = makeMat('mat_steam_vfx', 'emissive_core', { color: '#EEF5FB', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false });

    registerStyleUpdater((applied, { matByName }) => {
        const c = STYLES[applied.bunStyle] || STYLES.classic;
        if (matByName.mat_bun_skin) matByName.mat_bun_skin.color.set(c.skin);
        if (matByName.mat_bamboo_leaf) matByName.mat_bamboo_leaf.color.set(c.leaf);
        if (matByName.mat_stamp_red) matByName.mat_stamp_red.color.set(c.dot);
    });

    // --- Part 1: Bamboo Leaf Base (Plinth) ---
    const leafGroup = makeRoundedBox(L.rLeaf * 1.8, L.leafH, L.rLeaf * 1.1, 0.012 * leafScale, 1.5, 2.5);
    const leafMesh = makeMesh('bamboo_leaf_base', leafGroup, matLeaf);
    leafMesh.position.set(0, L.leafH * 0.5, 0);
    animGroup.add(markNamedPart(leafMesh));
    leafGroup.dispose();

    // Leaf stem accent detail
    const stemPts = [];
    for (let i = 0; i <= 5; i++) {
        const pct = i / 5;
        const z = -L.rLeaf * 0.8 + pct * L.rLeaf * 1.7;
        const y = L.leafH + 0.002 * leafScale + Math.sin(pct * Math.PI) * 0.005 * leafScale;
        stemPts.push([0, y, z]);
    }
    const stemGeo = makeTaperedTube(stemPts, 0.004 * leafScale, 6, 4, { profile: 'strap' });
    animGroup.add(makeMesh('leaf_stem_vein', stemGeo, matLeaf));
    stemGeo.dispose();

    // --- Part 2: Main Steamed Bun (Baozi Body) ---
    // Sculpting using custom Lathe profile with multi-segmented pleats to create hand-twisted pattern
    const segments = 24;
    const heightSteps = 16;
    const bunGeo = new THREE.BufferGeometry();
    const vertices = [];
    const indices = [];
    const uvs = [];

    for (let h = 0; h <= heightSteps; h++) {
        const hPct = h / heightSteps;
        const theta = hPct * Math.PI * 0.5; // Curve from bottom to top
        const baseH = Math.sin(theta) * L.bunH;
        
        // Slightly pinched shape at the top where pleats converge
        const capFactor = 1.0 - Math.pow(hPct, 3.5);
        const baseR = Math.cos(theta) * L.rBun * capFactor;

        for (let s = 0; s <= segments; s++) {
            const sPct = s / segments;
            const angle = sPct * Math.PI * 2;

            // Introduce beautiful procedural hand-folded pleats using sin curve modulated by parameters
            const pleatWave = Math.sin(angle * pleatCount + hPct * Math.PI * 0.6) * 0.016 * leafScale * creviceDepth;
            // Twist effect towards the crown peak
            const twistOffset = hPct * 0.26;
            const finalAngle = angle + twistOffset;

            const x = Math.cos(finalAngle) * (baseR + pleatWave);
            const z = Math.sin(finalAngle) * (baseR + pleatWave);
            const y = L.leafH + baseH;

            vertices.push(x, y, z);
            uvs.push(sPct, hPct);
        }
    }

    for (let h = 0; h < heightSteps; h++) {
        for (let s = 0; s < segments; s++) {
            const current = h * (segments + 1) + s;
            const next = current + 1;
            const top = (h + 1) * (segments + 1) + s;
            const topNext = top + 1;

            indices.push(current, top, next);
            indices.push(next, top, topNext);
        }
    }

    bunGeo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    bunGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    bunGeo.setIndex(indices);
    bunGeo.computeVertexNormals();

    const smoothBunGeo = bakeConvexEdgeHighlight(bunGeo);
    const bunMesh = makeMesh('steamed_bun_body', smoothBunGeo, matBun);
    animGroup.add(markNamedPart(bunMesh));
    smoothBunGeo.dispose();

    // --- Part 3: Secondary & Asymmetrical Focal Details ---
    if (bunStyle === 'panda_bao') {
        // Panda Ears (asymmetrical, adorable cute vinyl setup)
        const earGeo = new THREE.SphereGeometry(0.024 * leafScale, 8, 8);
        
        const leftEar = makeMesh('panda_ear_left', earGeo, matPandaDark);
        leftEar.position.set(-L.rBun * 0.72, L.leafH + L.bunH * 0.74, L.rBun * 0.28);
        leftEar.rotation.set(0.1, 0, 0.4);
        animGroup.add(leftEar);

        const rightEar = makeMesh('panda_ear_right', earGeo, matPandaDark);
        rightEar.position.set(L.rBun * 0.72, L.leafH + L.bunH * 0.74, L.rBun * 0.28);
        rightEar.rotation.set(0.1, 0, -0.4);
        animGroup.add(rightEar);

        earGeo.dispose();

        // Panda Eyes (cute vinyl patches on front face)
        const eyeGeo = new THREE.SphereGeometry(0.015 * leafScale, 8, 8);
        
        const leftEyePatch = makeMesh('panda_eye_patch_left', eyeGeo, matPandaDark);
        leftEyePatch.position.set(-L.rBun * 0.38, L.leafH + L.bunH * 0.42, L.rBun * 0.88);
        leftEyePatch.scale.set(1.2, 0.8, 0.6);
        leftEyePatch.rotation.set(0, 0.2, -0.25);
        animGroup.add(leftEyePatch);

        const rightEyePatch = makeMesh('panda_eye_patch_right', eyeGeo, matPandaDark);
        rightEyePatch.position.set(L.rBun * 0.38, L.leafH + L.bunH * 0.42, L.rBun * 0.88);
        rightEyePatch.scale.set(1.2, 0.8, 0.6);
        rightEyePatch.rotation.set(0, -0.2, 0.25);
        animGroup.add(rightEyePatch);

        eyeGeo.dispose();

        // Chibi pink cheeks for panda
        const cheekGeo = new THREE.SphereGeometry(0.012 * leafScale, 8, 8);
        const matCheek = makeMat('mat_panda_blush', 'cloth_accent', { color: '#FF9E9E', roughness: 0.90 });
        
        const leftCheek = makeMesh('panda_blush_left', cheekGeo, matCheek);
        leftCheek.position.set(-L.rBun * 0.56, L.leafH + L.bunH * 0.30, L.rBun * 0.80);
        animGroup.add(leftCheek);

        const rightCheek = makeMesh('panda_blush_right', cheekGeo, matCheek);
        rightCheek.position.set(L.rBun * 0.56, L.leafH + L.bunH * 0.30, L.rBun * 0.80);
        animGroup.add(rightCheek);

        cheekGeo.dispose();
    } else {
        // Red dim sum stamp dot on crown for classic/golden styles
        const stampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.leafH + L.bunH + 0.001 * leafScale], [0.015 * leafScale, L.leafH + L.bunH + 0.003 * leafScale], [0, L.leafH + L.bunH + 0.005 * leafScale]
        ], 10));
        const stampMesh = makeMesh('chef_stamp_dot', stampGeo, matStamp);
        stampMesh.position.set(0, -0.002 * leafScale, 0); // Nest neatly inside fold peak
        animGroup.add(stampMesh);
        stampGeo.dispose();
    }

    // --- Part 4: Dynamic Hot Steam VFX Signifier ---
    if (steamingEffect) {
        const steamVectGeo = new THREE.SphereGeometry(0.02 * leafScale, 8, 8);
        // Generates three cute rising steam puff meshes floating above the bun crown
        for (const [si, sx, sy, sz, ss] of [
            [1, 0.0, 1.25, 0.01, 1.2],
            [2, -0.04, 1.45, -0.02, 0.95],
            [3, 0.03, 1.62, 0.02, 0.80]
        ]) {
            const puff = makeMesh(`steam_puff_${si}`, steamVectGeo, matSteam, false);
            puff.position.set(sx * leafScale, L.leafH + L.bunH + sy * 0.12 * leafScale, sz * leafScale);
            puff.scale.set(ss * 1.5, ss * 0.8, ss * 1.2);
            puff.userData.allowFloat = true;
            animGroup.add(puff);
        }
        steamVectGeo.dispose();
    }

    addSocket('loot_pickup_point', animGroup, [0, L.bunH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bun_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}