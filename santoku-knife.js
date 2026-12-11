// Asset: santoku_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi Japanese Santoku knife with octagonal wa-handle, sheep's-foot blade, Granton dimples & skinned tassel.

export const meta = {
    id: 'santoku_knife',
    name: 'Artisan Santoku Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'culinary_tool', 'energy_core'],
    sceneTags: ['weapon', 'knife', 'santoku', 'japanese', 'culinary', 'blade', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'damascus', options: ['damascus', 'kurouchi', 'kasumi'] },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.36, step: 0.03 },
        bladeHeight: { type: 'number', group: 'proportion', default: 0.088, min: 0.072, max: 0.106, step: 0.008 },
        hasGrantonDimples: { type: 'boolean', group: 'structure', default: true },
        hasHandleTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Damascus Master Santoku', values: { finish: 'damascus', bladeLength: 0.30, bladeHeight: 0.088, hasGrantonDimples: true, hasHandleTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ko-Santoku', values: { finish: 'kasumi', bladeLength: 0.24, bladeHeight: 0.074, hasGrantonDimples: false, hasHandleTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Chef Cleaver-Santoku', values: { finish: 'damascus', bladeLength: 0.36, bladeHeight: 0.104, hasGrantonDimples: true, hasHandleTassel: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Ember-Forged Night Blade', values: { finish: 'kurouchi', bladeLength: 0.32, bladeHeight: 0.092, hasGrantonDimples: true, hasHandleTassel: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Kurouchi Bunka', values: { finish: 'kurouchi', bladeLength: 0.27, bladeHeight: 0.100, hasGrantonDimples: false, hasHandleTassel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hinoki_cutting_board', 'ceramic_honing_rod', 'japanese_nakiri_cleaver', 'wooden_knife_block'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['damascus', 'kurouchi', 'kasumi'], 'damascus');
    const bladeLength = clamp(options.bladeLength, 0.24, 0.36, 0.30);
    const bladeHeight = clamp(options.bladeHeight, 0.072, 0.106, 0.088);
    const hasGrantonDimples = options.hasGrantonDimples !== undefined ? Boolean(options.hasGrantonDimples) : true;
    const hasHandleTassel = options.hasHandleTassel !== undefined ? Boolean(options.hasHandleTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ finish, bladeLength, bladeHeight, hasGrantonDimples, hasHandleTassel, nightMode, scale: S });

    const rarityMap = { damascus: 'legendary', kurouchi: 'epic', kasumi: 'rare' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'legendary'
    });

    const PALETTES = {
        damascus: { blade: '#C8D3DE', edge: '#E6EEF5', spine: '#343B44', bolster: '#2B2F36', brass: '#D4A24C', wood: '#7C4F2B', tassel: '#C93B4B', glow: '#FF9E2C' },
        kurouchi: { blade: '#9EAAB6', edge: '#DCE6F0', spine: '#252930', bolster: '#1F2329', brass: '#C68F3C', wood: '#5A3820', tassel: '#D95338', glow: '#FF6B2B' },
        kasumi: { blade: '#D4DEE6', edge: '#F0F6FA', spine: '#4A5460', bolster: '#3B424D', brass: '#C4B38A', wood: '#B38452', tassel: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.damascus;

    const L = strictLayout({
        S,
        handleLen: 0.156 * S,
        rHandleBot: 0.019 * S,
        rHandleMid: 0.022 * S,
        rHandleTop: 0.018 * S,
        pommelY: -0.084 * S,
        pommelBotY: -0.098 * S,
        bolsterY: 0.092 * S,
        bolsterH: 0.036 * S,
        bolsterThickX: 0.036 * S,
        bolsterDepthZ: 0.044 * S,
        bladeBaseY: 0.106 * S,
        bladeLen: bladeLength * S,
        bladeH: bladeHeight * S,
        bladeThickX: 0.015 * S,
        spineZ: 0.022 * S,
        edgeZ: (bladeHeight - 0.022) * S,
        rRivet: 0.0055 * S,
        rLanyard: 0.012 * S
    });

    const matBlade = makeMat('mat_santoku_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_santoku_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCore = makeMat('mat_santoku_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matBolster = makeMat('mat_santoku_bolster', 'secondary_trim', {
        color: pal.bolster, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.55
    });
    const matBrass = makeMat('mat_santoku_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_santoku_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matTassel = makeMat('mat_santoku_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_santoku_gem', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.damascus;
        if (matByName.mat_santoku_blade) matByName.mat_santoku_blade.color.set(p.blade);
        if (matByName.mat_santoku_edge) matByName.mat_santoku_edge.color.set(p.edge);
        if (matByName.mat_santoku_spine) matByName.mat_santoku_spine.color.set(p.spine);
        if (matByName.mat_santoku_bolster) matByName.mat_santoku_bolster.color.set(p.bolster);
        if (matByName.mat_santoku_brass) matByName.mat_santoku_brass.color.set(p.brass);
        if (matByName.mat_santoku_wood) matByName.mat_santoku_wood.color.set(p.wood);
        if (matByName.mat_santoku_tassel) matByName.mat_santoku_tassel.color.set(p.tassel);
        if (matByName.mat_santoku_gem) {
            matByName.mat_santoku_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_santoku_gem, p.glow, 0.22);
            setNightEmissive(matByName.mat_santoku_gem, p.glow, 1.35);
        }
    });

    // 1. Octagonal Japanese Wa-Handle centered at grip origin [0, 0, 0]
    const hHalf = L.handleLen * 0.5;
    const handleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -hHalf], [L.rHandleBot * 0.92, -hHalf], [L.rHandleBot, -hHalf + 0.012 * S],
        [L.rHandleMid, -0.012 * S], [L.rHandleMid * 0.98, 0.022 * S],
        [L.rHandleTop, hHalf - 0.010 * S], [L.rHandleTop * 0.92, hHalf], [0, hHalf]
    ], 8, [0.80, 1.0, 1.18], 35), 0.10);
    const handleMesh = markNamedPart(makeMesh('handle_wood_body', handleGeo, matWood));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // Full-tang inlaid spine strips (+Z / -Z)
    const tangStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, L.handleLen * 0.94, 0.008 * S, 0.002 * S, 2, 2.4));
    for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
        const tang = makeMesh(`handle_tang_strip_${tag}`, tangStripGeo, matCore);
        tang.position.set(0, 0, sz * (L.rHandleMid * 1.08));
        animGroup.add(tang);
    }
    tangStripGeo.dispose();

    // Three brass ferrule spacer rings along handle
    const ringYs = [-hHalf + 0.012 * S, 0.010 * S, hHalf - 0.006 * S];
    const ringScales = [1.03, 1.06, 1.04];
    for (let i = 0; i < ringYs.length; i++) {
        const rGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.004 * S], [L.rHandleMid * ringScales[i], -0.004 * S],
            [L.rHandleMid * (ringScales[i] + 0.04), 0], [L.rHandleMid * ringScales[i], 0.004 * S], [0, 0.004 * S]
        ], 8, [0.82, 1.0, 1.18], 32), 0.12);
        const ring = makeMesh(`handle_spacer_ring_${i + 1}`, rGeo, matBrass);
        ring.position.set(0, ringYs[i], 0);
        animGroup.add(ring);
        rGeo.dispose();
    }

    // Domed mosaic handle rivets (3 pairs on ±X)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetYs = [-0.046 * S, 0.0, 0.046 * S];
    for (let i = 0; i < rivetYs.length; i++) {
        for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
            const riv = makeMesh(`handle_rivet_${i + 1}_${sTag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rHandleMid * 0.78), rivetYs[i], 0);
            animGroup.add(riv);
        }
    }

    // Sculpted pommel collar & endcap
    const pomCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.84, 0.014 * S, L.bolsterDepthZ * 0.96, 0.004 * S, 2, 2.5));
    const pomCollar = makeMesh('handle_pommel_collar', pomCollarGeo, matBolster);
    pomCollar.position.set(0, L.pommelY + 0.005 * S, 0);
    animGroup.add(pomCollar);
    pomCollarGeo.dispose();

    const pomCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.92, 0.018 * S, L.bolsterDepthZ * 1.06, 0.006 * S, 2, 2.5));
    const pomCap = markNamedPart(makeMesh('handle_pommel_cap', pomCapGeo, matBrass));
    pomCap.position.set(0, L.pommelY - 0.007 * S, 0);
    animGroup.add(pomCap);
    pomCapGeo.dispose();

    // 2. Sculpted Japanese Bolster / Kuchigane Ferrule + Finger Guard Chin
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bolsterDepthZ * 0.52, -L.bolsterH * 0.5],
        [L.bolsterDepthZ * 0.56, -L.bolsterH * 0.5],
        [L.bolsterDepthZ * 0.66, L.bolsterH * 0.25],
        [L.bolsterDepthZ * 0.50, L.bolsterH * 0.5],
        [-L.bolsterDepthZ * 0.56, L.bolsterH * 0.5],
        [-L.bolsterDepthZ * 0.58, 0]
    ], L.bolsterThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('bolster_ferrule_main', bolsterGeo, matBolster));
    bolsterMesh.position.set(0, L.bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const bolsterRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 1.08, 0.010 * S, L.bolsterDepthZ * 1.16, 0.003 * S, 2, 2.5));
    const bolsterRing = makeMesh('bolster_collar_ring', bolsterRingGeo, matBrass);
    bolsterRing.position.set(0, L.bolsterY - L.bolsterH * 0.44, 0);
    animGroup.add(bolsterRing);
    bolsterRingGeo.dispose();

    const guardLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.88, 0.018 * S, 0.030 * S, 0.005 * S, 2, 2.5));
    const guardLip = markNamedPart(makeMesh('bolster_guard_lip', guardLipGeo, matBrass));
    guardLip.position.set(0, L.bolsterY + L.bolsterH * 0.34, L.bolsterDepthZ * 0.54);
    animGroup.add(guardLip);
    guardLipGeo.dispose();

    for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
        const bRiv = makeMesh(`bolster_rivet_${sTag}`, rivetGeo, matBrass);
        bRiv.position.set(sx * (L.bolsterThickX * 0.51), L.bolsterY + 0.004 * S, -L.bolsterDepthZ * 0.18);
        animGroup.add(bRiv);
    }
    rivetGeo.dispose();

    // Bolster emblem bezels & core_pivot jewel
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.018 * S, 0.018 * S, 0.003 * S, 2, 2.4));
    for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
        const bez = makeMesh(`bolster_core_bezel_${sTag}`, bezelGeo, matBrass);
        bez.position.set(sx * (L.bolsterThickX * 0.49), L.bolsterY, L.bolsterDepthZ * 0.16);
        animGroup.add(bez);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY, L.bolsterDepthZ * 0.16], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    gemGeo.scale(1.95, 0.92, 0.92);
    corePivot.add(makeMesh('blade_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 3. Signature Chunky Santoku Sheep's-Foot Blade (+Y tip, +Z cutting edge, -Z spine)
    const bladePts = [
        [-L.spineZ, -0.006 * S],
        [L.edgeZ * 0.16, -0.006 * S],
        [L.edgeZ * 0.72, -0.012 * S],
        [L.edgeZ * 0.98, 0.014 * S],
        [L.edgeZ, L.bladeLen * 0.36],
        [L.edgeZ * 0.94, L.bladeLen * 0.72],
        [L.edgeZ * 0.74, L.bladeLen * 0.93],
        [L.edgeZ * 0.56, L.bladeLen],
        [L.edgeZ * 0.12, L.bladeLen * 0.94],
        [-L.spineZ * 0.56, L.bladeLen * 0.82],
        [-L.spineZ, L.bladeLen * 0.65]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0038 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('blade_main_body', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Forged Kurouchi Spine Rib along -Z (stepped thicker in X to prevent coplanar overlap)
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.spineZ - 0.005 * S, -0.008 * S],
        [-L.spineZ + 0.014 * S, -0.008 * S],
        [-L.spineZ + 0.012 * S, L.bladeLen * 0.66],
        [-L.spineZ * 0.42, L.bladeLen * 0.81],
        [-L.spineZ * 0.76, L.bladeLen * 0.82],
        [-L.spineZ - 0.005 * S, L.bladeLen * 0.66]
    ], L.bladeThickX + 0.006 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('blade_spine_rib', spineGeo, matCore));
    spineMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Honed Polished Cutting Edge Bevel along +Z (stepped thinner in X, proud in +Z)
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.edgeZ * 0.76, 0.016 * S],
        [L.edgeZ + 0.006 * S, 0.020 * S],
        [L.edgeZ + 0.007 * S, L.bladeLen * 0.36],
        [L.edgeZ * 0.94 + 0.006 * S, L.bladeLen * 0.72],
        [L.edgeZ * 0.74 + 0.005 * S, L.bladeLen * 0.92],
        [L.edgeZ * 0.56 + 0.003 * S, L.bladeLen + 0.004 * S],
        [L.edgeZ * 0.46, L.bladeLen * 0.95],
        [L.edgeZ * 0.76, L.bladeLen * 0.70],
        [L.edgeZ * 0.80, L.bladeLen * 0.36]
    ], L.bladeThickX * 0.54, 0.0022 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.18);
    const edgeMesh = markNamedPart(makeMesh('blade_cutting_bevel', edgeGeo, matEdge));
    edgeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    // Choil Heel Bridge Collar
    const choilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.38, 0.020 * S, 0.032 * S, 0.004 * S, 2, 2.5));
    const choilMesh = makeMesh('blade_choil_heel', choilGeo, matCore);
    choilMesh.position.set(0, L.bladeBaseY + 0.004 * S, 0.006 * S);
    animGroup.add(choilMesh);
    choilGeo.dispose();

    // 4. Artisan Maker's Stamp Decal (Hanko Mei) on both ±X flanks
    const stampMat = makeCanvasDecal('mat_santoku_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#B83227';
        ctx2d.fillRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72);
        ctx2d.strokeStyle = '#FFF3DF';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(w * 0.20, h * 0.20, w * 0.60, h * 0.60);
        ctx2d.fillStyle = '#FFF3DF';
        ctx2d.font = 'bold 96px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('三徳', w * 0.5, h * 0.52, w * 0.52);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('blade_stamp_l', bladeMesh, stampMat, [0.034 * S, 0.034 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.008 * S, -L.bladeLen * 0.24], parent: animGroup
    });
    mountSurfaceDecal('blade_stamp_r', bladeMesh, stampMat, [0.034 * S, 0.034 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [-0.008 * S, -L.bladeLen * 0.24], parent: animGroup
    });

    // 5. Optional Granton-Edge Hollow Scallop Dimples (structure knob)
    if (hasGrantonDimples) {
        const dimpleCount = 6;
        const dimpleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.015 * S, 0.022 * S, 0.0022 * S, 2, 2.4));
        const yStart = L.bladeBaseY + 0.044 * S;
        const ySpan = L.bladeLen * 0.66;
        for (let i = 0; i < dimpleCount; i++) {
            const dy = yStart + (i / (dimpleCount - 1)) * ySpan;
            for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
                const dimple = makeMesh(`blade_granton_dimple_${i + 1}_${sTag}`, dimpleGeo, matCore);
                dimple.position.set(sx * (L.bladeThickX * 0.50 + 0.0014 * S), dy, L.edgeZ * 0.52);
                animGroup.add(dimple);
            }
        }
        dimpleGeo.dispose();
    }

    // 6. Optional Pommel Lanyard Ring & Skinned Braided Tassel (structure knob)
    if (hasHandleTassel) {
        const lanyardGeo = new THREE.TorusGeometry(L.rLanyard, 0.0036 * S, 6, 12);
        const lanyardRing = makeMesh('handle_lanyard_ring', lanyardGeo, matBrass);
        lanyardRing.position.set(0, L.pommelBotY - 0.006 * S, 0);
        animGroup.add(lanyardRing);
        lanyardGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.5));
        const knotCap = makeMesh('handle_tassel_knot', knotGeo, matBrass);
        knotCap.position.set(0, L.pommelBotY - 0.016 * S, 0);
        animGroup.add(knotCap);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelBotY - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('handle_tassel', [
            [0, 0, 0], [0.006 * S, -0.052 * S, -0.008 * S], [0.011 * S, -0.108 * S, -0.014 * S]
        ], [0.011 * S, 0.017 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, L.edgeZ * 0.56], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_santoku_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}