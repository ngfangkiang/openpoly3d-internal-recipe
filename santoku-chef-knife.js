// Asset: santoku_chef_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted chunky vinyl-chibi Japanese Santoku Chef Knife with Damascus/Kurouchi/Classic finishes,
// Western full-tang riveted or Japanese octagonal Wa-handle, Granton scallops, makers' crest decals & lanyard tassel.

export const meta = {
    id: 'santoku_chef_knife',
    name: 'Santoku Chef Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'culinary_tool', 'energy_core'],
    sceneTags: ['knife', 'santoku', 'chef', 'kitchen', 'japanese', 'blade', 'culinary', 'weapon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'damascus', options: ['classic_steel', 'damascus', 'kurouchi_black'] },
        bladeLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.03 },
        bladeDepth: { type: 'number', group: 'proportion', default: 0.11, min: 0.09, max: 0.14, step: 0.01 },
        handleStyle: { type: 'select', group: 'structure', default: 'western_riveted', options: ['western_riveted', 'wa_octagonal'] },
        hasGrantonDimples: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Master Damascus Santoku',
            values: { finish: 'damascus', bladeLength: 0.36, bladeDepth: 0.11, handleStyle: 'western_riveted', hasGrantonDimples: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Petty Wa-Santoku',
            values: { finish: 'classic_steel', bladeLength: 0.28, bladeDepth: 0.09, handleStyle: 'wa_octagonal', hasGrantonDimples: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Cleaver Santoku',
            values: { finish: 'kurouchi_black', bladeLength: 0.46, bladeDepth: 0.14, handleStyle: 'western_riveted', hasGrantonDimples: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Forge-Ember Night Blade',
            values: { finish: 'kurouchi_black', bladeLength: 0.39, bladeDepth: 0.12, handleStyle: 'wa_octagonal', hasGrantonDimples: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Artisan Bunka Santoku',
            values: { finish: 'classic_steel', bladeLength: 0.33, bladeDepth: 0.13, handleStyle: 'wa_octagonal', hasGrantonDimples: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['chef_chopping_board', 'nakiri_vegetable_knife', 'japanese_whetstone_kit', 'ceramic_ramen_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['classic_steel', 'damascus', 'kurouchi_black'], 'damascus');
    const bladeLength = clamp(options.bladeLength, 0.28, 0.46, 0.36);
    const bladeDepth = clamp(options.bladeDepth, 0.09, 0.14, 0.11);
    const handleStyle = pick(options.handleStyle, ['western_riveted', 'wa_octagonal'], 'western_riveted');
    const hasGrantonDimples = options.hasGrantonDimples !== undefined ? Boolean(options.hasGrantonDimples) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, bladeLength, bladeDepth, handleStyle, hasGrantonDimples, nightMode, scale: S });

    const rarityMap = { classic_steel: 'rare', damascus: 'epic', kurouchi_black: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] });

    const PALETTES = {
        classic_steel: {
            blade: '#CFD8E2', edge: '#E8F0F8', cladding: '#9AA6B4', tang: '#4B5360',
            bolster: '#B8C4D0', brass: '#D4A24C', handle: '#7A4E2D', tassel: '#C93B4B', ember: '#FF9E2C'
        },
        damascus: {
            blade: '#B8C4D2', edge: '#E4ECF4', cladding: '#6E7A8A', tang: '#363D48',
            bolster: '#4A525E', brass: '#D8A64E', handle: '#5A3A22', tassel: '#B83242', ember: '#FF8C24'
        },
        kurouchi_black: {
            blade: '#A8B4C2', edge: '#DCE6F0', cladding: '#2E333B', tang: '#262B33',
            bolster: '#323842', brass: '#CFA048', handle: '#8C6239', tassel: '#D9483B', ember: '#FF6B1A'
        }
    };
    const pal = PALETTES[finish] || PALETTES.damascus;

    const handleLenVal = 0.165 * S;
    const bolsterHVal = 0.036 * S;
    const handleTopYVal = handleLenVal * 0.5;
    const handleBotYVal = -handleLenVal * 0.5;
    const bolsterTopYVal = handleTopYVal + bolsterHVal;
    const bladeBaseYVal = bolsterTopYVal - 0.008 * S;
    const bladeLenVal = bladeLength * S;
    const bladeDepthVal = bladeDepth * S;
    const spineZVal = -bladeDepthVal * 0.34;
    const edgeZVal = bladeDepthVal * 0.66;
    const tipZVal = bladeDepthVal * 0.24;

    const L = strictLayout({
        S,
        handleLen: handleLenVal,
        handleTopY: handleTopYVal,
        handleBotY: handleBotYVal,
        handleThickX: 0.032 * S,
        handleDepthZ: 0.044 * S,
        rWaHandle: 0.021 * S,
        bolsterH: bolsterHVal,
        bolsterY: handleTopYVal + bolsterHVal * 0.45,
        bolsterTopY: bolsterTopYVal,
        bolsterThickX: 0.038 * S,
        bolsterDepthZ: 0.052 * S,
        bladeBaseY: bladeBaseYVal,
        bladeLen: bladeLenVal,
        bladeDepth: bladeDepthVal,
        bladeThickX: 0.014 * S,
        spineZ: spineZVal,
        edgeZ: edgeZVal,
        tipZ: tipZVal,
        lanyardTopY: handleBotYVal - 0.022 * S,
        hasGrantonDimples
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matEdge = makeMat('mat_knife_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.14, metalness: 0.58, hdrMetalness: 0.95
    });
    const matCladding = makeMat('mat_knife_cladding', 'metal_hardware', {
        color: pal.cladding, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78, microKind: 'stone'
    });
    const matTang = makeMat('mat_knife_tang', 'metal_hardware', {
        color: pal.tang, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBolster = makeMat('mat_knife_bolster', 'secondary_trim', {
        color: pal.bolster, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_knife_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHandle = makeMat('mat_knife_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matTassel = makeMat('mat_knife_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_knife_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.10, metalness: 0.12,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.damascus;
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_edge) matByName.mat_knife_edge.color.set(p.edge);
        if (matByName.mat_knife_cladding) matByName.mat_knife_cladding.color.set(p.cladding);
        if (matByName.mat_knife_tang) matByName.mat_knife_tang.color.set(p.tang);
        if (matByName.mat_knife_bolster) matByName.mat_knife_bolster.color.set(p.bolster);
        if (matByName.mat_knife_brass) matByName.mat_knife_brass.color.set(p.brass);
        if (matByName.mat_knife_handle) matByName.mat_knife_handle.color.set(p.handle);
        if (matByName.mat_knife_tassel) matByName.mat_knife_tassel.color.set(p.tassel);
        if (matByName.mat_knife_ember) {
            matByName.mat_knife_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_knife_ember, p.ember, 0.20);
            setNightEmissive(matByName.mat_knife_ember, p.ember, 1.45);
        }
    });

    // Layer 1: Inner Full Tang Core, Choil Neck Collar & Forged Spine Rib
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        handleStyle === 'western_riveted' ? L.handleThickX * 0.42 : L.rWaHandle * 0.68,
        L.handleLen + L.bolsterH * 0.9,
        handleStyle === 'western_riveted' ? L.handleDepthZ * 0.96 : L.rWaHandle * 0.92,
        0.005 * S, 2, 2.4
    ), 0.12);
    const tangMesh = markNamedPart(makeMesh('knife_tang_core', tangGeo, matTang));
    tangMesh.position.set(0, L.bolsterH * 0.35, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const choilGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bladeThickX * 1.48, 0.032 * S, L.bladeDepth * 0.44, 0.006 * S, 2, 2.5
    ), 0.12);
    const choilMesh = markNamedPart(makeMesh('knife_choil_collar', choilGeo, matTang));
    choilMesh.position.set(0, L.bolsterTopY + 0.004 * S, L.spineZ + L.bladeDepth * 0.20);
    animGroup.add(choilMesh);
    choilGeo.dispose();

    const spineCurvePts = [
        [0, L.bladeBaseY - 0.004 * S, L.spineZ + 0.004 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.34, L.spineZ + 0.003 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.66, L.spineZ + 0.006 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.84, L.spineZ + L.bladeDepth * 0.22],
        [0, L.bladeBaseY + L.bladeLen * 0.95, L.tipZ - 0.006 * S]
    ];
    const spineRibGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        spineCurvePts,
        [L.bladeThickX * 0.72, L.bladeThickX * 0.68, L.bladeThickX * 0.62, L.bladeThickX * 0.50, L.bladeThickX * 0.34],
        18, 8, { profile: 'd_trim', normalHint: [0, 0, -1], aspect: 0.95 }
    ), 0.14);
    const spineRibMesh = markNamedPart(makeMesh('knife_spine_rib', spineRibGeo, matTang));
    animGroup.add(spineRibMesh);
    spineRibGeo.dispose();

    // Layer 2: Sculpted Sheep's-Foot Santoku Blade, Honed Cutting Bevel & Upper Cladding
    const bladePts = [
        [L.spineZ, 0],
        [L.spineZ + 0.002 * S, L.bladeLen * 0.62],
        [L.spineZ + L.bladeDepth * 0.14, L.bladeLen * 0.78],
        [L.spineZ + L.bladeDepth * 0.34, L.bladeLen * 0.91],
        [L.tipZ, L.bladeLen],
        [L.edgeZ * 0.82, L.bladeLen * 0.92],
        [L.edgeZ * 0.96, L.bladeLen * 0.72],
        [L.edgeZ, L.bladeLen * 0.40],
        [L.edgeZ * 0.98, 0.016 * S],
        [L.edgeZ * 0.55, 0.002 * S],
        [L.spineZ + L.bladeDepth * 0.30, -0.006 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        bladePts, L.bladeThickX, 0.004 * S,
        { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_body', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgeStripPts = [
        [L.edgeZ * 0.72, 0.012 * S],
        [L.edgeZ * 0.78, L.bladeLen * 0.42],
        [L.edgeZ * 0.74, L.bladeLen * 0.76],
        [L.tipZ - 0.006 * S, L.bladeLen * 0.97],
        [L.tipZ + 0.005 * S, L.bladeLen + 0.004 * S],
        [L.edgeZ * 0.88 + 0.006 * S, L.bladeLen * 0.91],
        [L.edgeZ + 0.008 * S, L.bladeLen * 0.70],
        [L.edgeZ + 0.009 * S, L.bladeLen * 0.38],
        [L.edgeZ + 0.007 * S, 0.018 * S]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        edgeStripPts, L.bladeThickX * 0.50, 0.0028 * S,
        { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }
    ), 0.18);
    const edgeMesh = markNamedPart(makeMesh('knife_cutting_bevel', edgeGeo, matEdge));
    edgeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const claddingPts = [
        [L.spineZ + 0.005 * S, 0.014 * S],
        [L.spineZ + 0.005 * S, L.bladeLen * 0.60],
        [L.spineZ + L.bladeDepth * 0.13, L.bladeLen * 0.75],
        [L.spineZ + L.bladeDepth * 0.28, L.bladeLen * 0.85],
        [L.spineZ + L.bladeDepth * 0.40, L.bladeLen * 0.72],
        [L.spineZ + L.bladeDepth * 0.36, L.bladeLen * 0.38],
        [L.spineZ + L.bladeDepth * 0.38, 0.018 * S]
    ];
    const claddingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        claddingPts, 0.0045 * S, 0.0018 * S,
        { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }
    ), 0.12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cladMesh = makeMesh(`knife_spine_band_${tag}`, claddingGeo, matCladding);
        cladMesh.position.set(sx * (L.bladeThickX * 0.5 + 0.0012 * S), L.bladeBaseY, 0);
        animGroup.add(cladMesh);
    }
    claddingGeo.dispose();

    if (L.hasGrantonDimples) {
        const dimpleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.0045 * S, 0.016 * S, 0.022 * S, 0.003 * S, 2, 2.3
        ), 0.10);
        const dimpleCount = 6;
        for (let i = 0; i < dimpleCount; i++) {
            const u = (i + 0.5) / dimpleCount;
            const dy = L.bladeBaseY + L.bladeLen * (0.14 + u * 0.62);
            const dz = L.edgeZ * (0.76 - u * 0.08);
            for (const sx of [-1, 1]) {
                const tag = sx > 0 ? 'l' : 'r';
                const dimple = makeMesh(`knife_granton_${tag}_${i}`, dimpleGeo, matCladding);
                dimple.position.set(sx * (L.bladeThickX * 0.5 + 0.0010 * S), dy, dz);
                animGroup.add(dimple);
            }
        }
        dimpleGeo.dispose();
    }

    // Layer 3: Sculpted Bolster / Horn Ferrule, Brass Spacer & Cheek Flanges
    if (handleStyle === 'western_riveted') {
        const bolsterPts = [
            [-L.bolsterDepthZ * 0.48, -L.bolsterH * 0.52],
            [-L.bolsterDepthZ * 0.44, L.bolsterH * 0.52],
            [L.bolsterDepthZ * 0.48, L.bolsterH * 0.48],
            [L.bolsterDepthZ * 0.58, 0],
            [L.bolsterDepthZ * 0.44, -L.bolsterH * 0.52]
        ];
        const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            bolsterPts, L.bolsterThickX, 0.006 * S,
            { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
        ), 0.14);
        const bolsterMesh = markNamedPart(makeMesh('knife_bolster_main', bolsterGeo, matBolster));
        bolsterMesh.position.set(0, L.bolsterY, 0.002 * S);
        animGroup.add(bolsterMesh);
        bolsterGeo.dispose();
    } else {
        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.bolsterH * 0.52],
            [L.rWaHandle * 1.06, -L.bolsterH * 0.52],
            [L.rWaHandle * 1.12, -L.bolsterH * 0.10],
            [L.rWaHandle * 1.04, L.bolsterH * 0.48],
            [L.rWaHandle * 0.86, L.bolsterH * 0.56],
            [0, L.bolsterH * 0.56]
        ], 8, [0.88, 1.0, 1.18], 22), 0.14);
        const bolsterMesh = markNamedPart(makeMesh('knife_bolster_main', ferruleGeo, matBolster));
        bolsterMesh.position.set(0, L.bolsterY, 0);
        animGroup.add(bolsterMesh);
        ferruleGeo.dispose();
    }

    const spacerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bolsterThickX * 1.04, 0.009 * S, L.bolsterDepthZ * 1.02, 0.003 * S, 2, 2.4
    ), 0.16);
    const spacerMesh = markNamedPart(makeMesh('knife_bolster_ring', spacerGeo, matBrass));
    spacerMesh.position.set(0, L.handleTopY - 0.002 * S, 0);
    animGroup.add(spacerMesh);
    spacerGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.009 * S, 0.026 * S, L.bolsterDepthZ * 0.74, 0.003 * S, 2, 2.4
    ), 0.12);
    const pinGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = makeMesh(`knife_bolster_cheek_${tag}`, cheekGeo, matBolster);
        cheek.position.set(sx * (L.bladeThickX * 0.5 + 0.0035 * S), L.bolsterTopY + 0.004 * S, 0);
        animGroup.add(cheek);
        const pin = makeMesh(`knife_bolster_pin_${tag}`, pinGeo, matBrass);
        pin.position.set(sx * (L.bolsterThickX * 0.51), L.bolsterY + 0.006 * S, L.bolsterDepthZ * 0.24);
        animGroup.add(pin);
    }
    cheekGeo.dispose();
    pinGeo.dispose();

    // Layer 4: Ergonomic Handle (Western Full-Tang Riveted Scales OR Japanese Octagonal Wa-Handle)
    if (handleStyle === 'western_riveted') {
        const hHalf = L.handleLen * 0.5;
        const scalePts = [
            [-L.handleDepthZ * 0.42, -hHalf],
            [-L.handleDepthZ * 0.44, -hHalf * 0.35],
            [-L.handleDepthZ * 0.40, hHalf * 0.45],
            [-L.handleDepthZ * 0.44, hHalf],
            [L.handleDepthZ * 0.44, hHalf],
            [L.handleDepthZ * 0.40, hHalf * 0.30],
            [L.handleDepthZ * 0.48, -hHalf * 0.30],
            [L.handleDepthZ * 0.58, -hHalf * 0.88],
            [L.handleDepthZ * 0.38, -hHalf - 0.008 * S]
        ];
        const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            scalePts, L.handleThickX * 0.44, 0.0055 * S,
            { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
        ), 0.12);
        const rRivet = 0.0065 * S;
        const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const scaleMesh = markNamedPart(makeMesh(`knife_handle_scale_${tag}`, scaleGeo, matHandle));
            scaleMesh.position.set(sx * (L.handleThickX * 0.30), 0, 0);
            animGroup.add(scaleMesh);
            for (let i = 0; i < 3; i++) {
                const ry = (-0.54 + i * 0.54) * hHalf;
                const riv = makeMesh(`knife_handle_rivet_${tag}_${i}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.handleThickX * 0.52), ry, 0.002 * S);
                animGroup.add(riv);
            }
        }
        scaleGeo.dispose();
        rivetGeo.dispose();

        const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.handleThickX * 1.12, 0.022 * S, L.handleDepthZ * 1.16, 0.006 * S, 2, 2.4
        ), 0.14);
        const pommelCap = markNamedPart(makeMesh('knife_pommel_cap', pommelCapGeo, matBolster));
        pommelCap.position.set(0, L.handleBotY - 0.004 * S, 0.003 * S);
        animGroup.add(pommelCap);
        pommelCapGeo.dispose();

        const pommelBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.handleThickX * 1.16, 0.008 * S, L.handleDepthZ * 1.18, 0.003 * S, 2, 2.4
        ), 0.14);
        const pommelBand = makeMesh('knife_pommel_band', pommelBandGeo, matBrass);
        pommelBand.position.set(0, L.handleBotY + 0.010 * S, 0.003 * S);
        animGroup.add(pommelBand);
        pommelBandGeo.dispose();
    } else {
        const hHalf = L.handleLen * 0.5;
        const waBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -hHalf],
            [L.rWaHandle * 1.16, -hHalf],
            [L.rWaHandle * 1.12, -hHalf * 0.25],
            [L.rWaHandle * 1.04, hHalf * 0.45],
            [L.rWaHandle * 1.02, hHalf],
            [0, hHalf]
        ], 8, [0.88, 1.0, 1.18], 20), 0.12);
        const waBody = markNamedPart(makeMesh('knife_wa_body', waBodyGeo, matHandle));
        animGroup.add(waBody);
        waBodyGeo.dispose();

        const waSpacerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S],
            [L.rWaHandle * 1.15, -0.006 * S],
            [L.rWaHandle * 1.15, 0.006 * S],
            [0, 0.006 * S]
        ], 8, [0.88, 1.0, 1.18], 20), 0.15);
        const waSpacer = makeMesh('knife_wa_spacer_mid', waSpacerGeo, matBrass);
        waSpacer.position.set(0, -hHalf * 0.22, 0);
        animGroup.add(waSpacer);
        waSpacerGeo.dispose();

        const waTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.0035 * S],
            [L.rWaHandle * 1.13, -0.0035 * S],
            [L.rWaHandle * 1.13, 0.0035 * S],
            [0, 0.0035 * S]
        ], 8, [0.88, 1.0, 1.18], 20), 0.12);
        const waTrimTop = makeMesh('knife_wa_trim_top', waTrimGeo, matTang);
        waTrimTop.position.set(0, -hHalf * 0.22 + 0.009 * S, 0);
        animGroup.add(waTrimTop);
        const waTrimBot = makeMesh('knife_wa_trim_bot', waTrimGeo, matTang);
        waTrimBot.position.set(0, -hHalf * 0.22 - 0.009 * S, 0);
        animGroup.add(waTrimBot);
        waTrimGeo.dispose();

        const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S],
            [L.rWaHandle * 1.14, -0.014 * S],
            [L.rWaHandle * 1.20, -0.004 * S],
            [L.rWaHandle * 1.18, 0.008 * S],
            [0, 0.008 * S]
        ], 8, [0.88, 1.0, 1.18], 20), 0.15);
        const buttCap = markNamedPart(makeMesh('knife_wa_butt_cap', buttCapGeo, matBrass));
        buttCap.position.set(0, L.handleBotY - 0.002 * S, 0);
        animGroup.add(buttCap);
        buttCapGeo.dispose();

        const buttInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.rWaHandle * 0.85, 0.006 * S, L.rWaHandle * 1.05, 0.002 * S, 2, 2.4
        ), 0.12);
        const buttInlay = makeMesh('knife_wa_butt_inlay', buttInlayGeo, matBolster);
        buttInlay.position.set(0, L.handleBotY - 0.015 * S, 0);
        animGroup.add(buttInlay);
        buttInlayGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
        const studAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
        for (let i = 0; i < studAngles.length; i++) {
            const ang = studAngles[i];
            const stud = makeMesh(`knife_wa_grip_stud_${i}`, studGeo, matBrass);
            stud.position.set(
                Math.cos(ang) * L.rWaHandle * 0.98,
                L.handleTopY - 0.014 * S,
                Math.sin(ang) * L.rWaHandle * 1.32
            );
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    // Layer 5: Artisan Makers' Mark Decals, Bolster Mosaic Core & Pommel Lanyard Tassel
    const crestMat = makeCanvasDecal('mat_knife_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.cladding;
        ctx2d.lineWidth = 6;
        for (let row = 0; row < 4; row++) {
            ctx2d.beginPath();
            const baseY = h * (0.20 + row * 0.20);
            for (let px = 16; px <= w - 16; px += 16) {
                const py = baseY + Math.sin((px / w) * Math.PI * 6 + row * 1.2) * 10;
                if (px === 16) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.tang;
        ctx2d.fillRect(w * 0.14, h * 0.24, w * 0.24, h * 0.52);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(w * 0.14, h * 0.24, w * 0.24, h * 0.52);
        ctx2d.fillStyle = pal.ember;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.26, h * 0.34);
        ctx2d.lineTo(w * 0.33, h * 0.50);
        ctx2d.lineTo(w * 0.26, h * 0.66);
        ctx2d.lineTo(w * 0.19, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.32 });

    const decalW = L.bladeDepth * 0.42;
    const decalH = L.bladeLen * 0.36;
    mountSurfaceDecal('knife_kanji_decal_l', bladeMesh, crestMat, [decalW, decalH], {
        face: '+x', surfaceOffset: 0.0055 * S, offsetUV: [0.004 * S, -L.bladeLen * 0.12], parent: animGroup
    });
    mountSurfaceDecal('knife_kanji_decal_r', bladeMesh, crestMat, [decalW, decalH], {
        face: '-x', surfaceOffset: 0.0055 * S, offsetUV: [-0.004 * S, -L.bladeLen * 0.12], parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rGem = L.bolsterThickX * 0.55;
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)), 0.14);
    corePivot.add(makeMesh('knife_mosaic_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    const rRing = 0.014 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0042 * S, 6, 12);
    const lanyardRing = markNamedPart(makeMesh('knife_lanyard_ring', ringGeo, matBrass));
    lanyardRing.position.set(0, L.lanyardTopY + 0.004 * S, 0);
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.lanyardTopY, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('knife_lanyard_cord', [
        [0, 0, 0], [0.005 * S, -0.052 * S, -0.008 * S], [0.009 * S, -0.105 * S, -0.012 * S]
    ], [0.010 * S, 0.016 * S, 0.006 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
    });
    for (const b of tassel.bones) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-35, 35] }
        });
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, L.tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}