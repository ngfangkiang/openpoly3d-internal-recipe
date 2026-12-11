// Asset: isometric_bush_prop | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi isometric diorama bush with flared root stems, multi-tier cloud-puff canopy,
// mossy plinth stones, glossy berry clusters, understory grass tufts, and localized night firefly buds.

export const meta = {
    id: 'isometric_bush_prop',
    name: 'Isometric Berry Bush Prop',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'gatherable_berries', 'biome_scatter'],
    sceneTags: ['bush', 'shrub', 'foliage', 'isometric', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_emerald', options: ['spring_emerald', 'autumn_amber', 'frost_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBerriesAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spring Berry Bush',
            values: { season: 'spring_emerald', accentColor: '', foliageSpread: 1.0, canopyTiers: 2, hasBerriesAndRocks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sprout Shrub',
            values: { season: 'spring_emerald', accentColor: '', foliageSpread: 0.80, canopyTiers: 1, hasBerriesAndRocks: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Autumn Thicket',
            values: { season: 'autumn_amber', accentColor: '', foliageSpread: 1.25, canopyTiers: 3, hasBerriesAndRocks: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Moonlit Frost Dew Bush',
            values: { season: 'frost_mint', accentColor: '#00E5FF', foliageSpread: 1.05, canopyTiers: 2, hasBerriesAndRocks: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Bare Autumn Hedge',
            values: { season: 'autumn_amber', accentColor: '#FF9E2C', foliageSpread: 1.15, canopyTiers: 3, hasBerriesAndRocks: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['isometric_oak_tree', 'isometric_mossy_boulder', 'isometric_wildflower_patch', 'isometric_wooden_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_emerald', 'autumn_amber', 'frost_mint'], 'spring_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.80, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasBerriesAndRocks = options.hasBerriesAndRocks !== undefined ? Boolean(options.hasBerriesAndRocks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, canopyTiers, hasBerriesAndRocks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_emerald: {
            leafBase: '#2E6F40', leafMid: '#4FA344', leafTip: '#76C957',
            grassBase: '#33753B', grassTip: '#7AD15B',
            soil: '#6E4F35', stone: '#7C8591', bark: '#6E4726',
            berry: '#D6384C', cap: '#D94B43', stem: '#F3E8D2', glow: '#FFE169'
        },
        autumn_amber: {
            leafBase: '#8C3F23', leafMid: '#C96A2B', leafTip: '#E8A53A',
            grassBase: '#7E5429', grassTip: '#C9973E',
            soil: '#644630', stone: '#7E7A74', bark: '#5C3B22',
            berry: '#B8293D', cap: '#C94B2B', stem: '#EFE2CA', glow: '#FF9E2C'
        },
        frost_mint: {
            leafBase: '#2B5F66', leafMid: '#489399', leafTip: '#B8E5E8',
            grassBase: '#326A70', grassTip: '#9BD7DC',
            soil: '#5A616E', stone: '#8793A2', bark: '#5A4A42',
            berry: '#4A89E8', cap: '#5587D6', stem: '#E8F2F8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_emerald;
    const berryHex = resolveHex(accentColor, pal.berry);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        tiers: canopyTiers,
        rPlinth: 0.48 * foliageSpread * S,
        plinthH: 0.11 * S,
        rPuffMain: 0.29 * foliageSpread * S,
        rPuffSide: 0.22 * foliageSpread * S,
        rPuffMid: 0.19 * foliageSpread * S,
        rPuffTop: 0.15 * foliageSpread * S,
        rBerry: 0.032 * S,
        rBud: 0.024 * S,
        canopyBaseY: 0.25 * S,
        topY: (0.48 + canopyTiers * 0.14) * S
    });

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_bush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_bush_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matLeafBase = makeMat('mat_bush_leaf_base', 'primary_surface', {
        color: pal.leafBase, roughness: 0.62, metalness: 0.02,
        aoAxis: 'y', aoBottom: 0.56, aoTop: 1.05
    });
    const matLeafMid = makeMat('mat_bush_leaf_mid', 'secondary_trim', {
        color: pal.leafMid, roughness: 0.54, metalness: 0.02,
        aoAxis: 'y', aoBottom: 0.64, aoTop: 1.08
    });
    const matLeafTip = makeMat('mat_bush_leaf_tip', 'cloth_accent', {
        color: pal.leafTip, roughness: 0.46, metalness: 0.03,
        aoAxis: 'y', aoBottom: 0.72, aoTop: 1.10
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 31, baseColor: pal.grassBase, tipColor: pal.grassTip
    });
    const matGrassTuft = makeMat('mat_bush_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.72, metalness: 0.02,
        aoAxis: 'y', aoBottom: 0.48, aoTop: 1.04, side: THREE.DoubleSide
    });

    const matBerry = makeMat('mat_bush_berry', 'organic_skin', {
        color: berryHex, roughness: 0.14, metalness: 0.08,
        clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matCap = makeMat('mat_bush_shroom_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.42, metalness: 0.03
    });
    const matStem = makeMat('mat_bush_shroom_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.74, metalness: 0.02
    });
    const matGlow = makeMat('mat_bush_firefly_bud', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_emerald;
        const bHex = rHex(applied.accentColor, p.berry);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_stone) matByName.mat_bush_stone.color.set(p.stone);
        if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
        if (matByName.mat_bush_leaf_base) matByName.mat_bush_leaf_base.color.set(p.leafBase);
        if (matByName.mat_bush_leaf_mid) matByName.mat_bush_leaf_mid.color.set(p.leafMid);
        if (matByName.mat_bush_leaf_tip) matByName.mat_bush_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_bush_berry) matByName.mat_bush_berry.color.set(bHex);
        if (matByName.mat_bush_shroom_cap) matByName.mat_bush_shroom_cap.color.set(p.cap);
        if (matByName.mat_bush_shroom_stem) matByName.mat_bush_shroom_stem.color.set(p.stem);
        if (matByName.mat_bush_firefly_bud) {
            matByName.mat_bush_firefly_bud.color.set(gHex);
            setDayEmissive(matByName.mat_bush_firefly_bud, gHex, 0.18);
            setNightEmissive(matByName.mat_bush_firefly_bud, gHex, 1.40);
        }
    });

    const plinthSeg = lodSeg(16, 10);
    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.32],
        [L.rPlinth * 0.92, L.plinthH * 0.72],
        [L.rPlinth * 0.62, L.plinthH * 0.96],
        [0, L.plinthH]
    ], plinthSeg, [1.04, 1.0, 0.96]);
    const soilPlinth = markNamedPart(makeMesh('bush_soil_plinth', soilGeo, matSoil));
    animGroup.add(soilPlinth);

    const turfGeo = makeLatheProfile([
        [0, L.plinthH * 0.48],
        [L.rPlinth * 0.84, L.plinthH * 0.56],
        [L.rPlinth * 0.80, L.plinthH * 0.88],
        [L.rPlinth * 0.54, L.plinthH + 0.018 * S],
        [0, L.plinthH + 0.024 * S]
    ], plinthSeg, [1.02, 1.0, 0.95]);
    const turfCap = markNamedPart(makeMesh('bush_turf_mound', turfGeo, matLeafBase));
    animGroup.add(turfCap);

    const stemConfigs = [
        { name: 'bush_stem_main', pts: [[0, L.plinthH * 0.4, 0], [0.02 * S, L.canopyBaseY, 0.01 * S], [-0.02 * S, L.canopyBaseY + 0.16 * S, -0.02 * S]], rads: [0.072 * S, 0.048 * S, 0.028 * S] },
        { name: 'bush_stem_left', pts: [[0.03 * S, L.plinthH * 0.45, 0.02 * S], [0.14 * L.spread * S, L.canopyBaseY * 0.92, 0.07 * L.spread * S], [0.22 * L.spread * S, L.canopyBaseY + 0.06 * S, 0.11 * L.spread * S]], rads: [0.056 * S, 0.036 * S, 0.020 * S] },
        { name: 'bush_stem_back', pts: [[-0.03 * S, L.plinthH * 0.45, -0.03 * S], [-0.12 * L.spread * S, L.canopyBaseY * 0.94, -0.10 * L.spread * S], [-0.18 * L.spread * S, L.canopyBaseY + 0.08 * S, -0.15 * L.spread * S]], rads: [0.054 * S, 0.034 * S, 0.020 * S] }
    ];
    for (const sc of stemConfigs) {
        const stemMesh = markNamedPart(makeMesh(sc.name, makeTaperedTube(sc.pts, sc.rads, 6, 7), matBark));
        animGroup.add(stemMesh);
    }

    const heroTwigPts = [
        [0.14 * L.spread * S, L.canopyBaseY + 0.05 * S, 0.06 * L.spread * S],
        [0.28 * L.spread * S, L.canopyBaseY + 0.14 * S, 0.14 * L.spread * S],
        [0.37 * L.spread * S, L.canopyBaseY + 0.21 * S, 0.19 * L.spread * S]
    ];
    const heroTwig = markNamedPart(makeMesh('bush_hero_twig', makeTaperedTube(heroTwigPts, [0.026 * S, 0.017 * S, 0.009 * S], 6, 6), matBark));
    animGroup.add(heroTwig);

    const puffSegW = lodSeg(12, 8);
    const puffSegH = lodSeg(10, 6);
    const canopyLobes = [];

    const tier1Specs = [
        { name: 'bush_puff_core', r: L.rPuffMain, pos: [0, L.canopyBaseY + 0.10 * S, 0], sc: [1.14, 0.88, 1.08], mat: matLeafBase, seed: 11 },
        { name: 'bush_puff_front_l', r: L.rPuffSide, pos: [0.21 * L.spread * S, L.canopyBaseY + 0.05 * S, 0.16 * L.spread * S], sc: [1.10, 0.84, 1.04], mat: matLeafMid, seed: 23 },
        { name: 'bush_puff_front_r', r: L.rPuffSide * 0.96, pos: [-0.20 * L.spread * S, L.canopyBaseY + 0.04 * S, 0.15 * L.spread * S], sc: [1.06, 0.86, 1.08], mat: matLeafMid, seed: 37 },
        { name: 'bush_puff_back_l', r: L.rPuffSide * 1.02, pos: [0.18 * L.spread * S, L.canopyBaseY + 0.06 * S, -0.18 * L.spread * S], sc: [1.08, 0.88, 1.05], mat: matLeafBase, seed: 49 },
        { name: 'bush_puff_back_r', r: L.rPuffSide * 0.98, pos: [-0.19 * L.spread * S, L.canopyBaseY + 0.05 * S, -0.17 * L.spread * S], sc: [1.12, 0.84, 1.02], mat: matLeafMid, seed: 61 }
    ];
    for (const sp of tier1Specs) {
        const geo = makeSmoothBlob(sp.r, { wSeg: puffSegW, hSeg: puffSegH, amp: 0.11, freq: 2.3, scaleX: sp.sc[0], scaleY: sp.sc[1], scaleZ: sp.sc[2], seed: sp.seed });
        const mesh = markNamedPart(makeMesh(sp.name, geo, sp.mat));
        mesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        mesh.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        animGroup.add(mesh);
        canopyLobes.push({ pos: sp.pos, rx: sp.r * sp.sc[0], ry: sp.r * sp.sc[1], rz: sp.r * sp.sc[2] });
    }

    if (canopyTiers >= 2) {
        const tier2Specs = [
            { name: 'bush_puff_mid_a', r: L.rPuffMid * 1.06, pos: [0.09 * L.spread * S, L.canopyBaseY + 0.25 * S, 0.08 * L.spread * S], sc: [1.12, 0.88, 1.06], mat: matLeafMid, seed: 73 },
            { name: 'bush_puff_mid_b', r: L.rPuffMid, pos: [-0.14 * L.spread * S, L.canopyBaseY + 0.22 * S, 0.04 * L.spread * S], sc: [1.06, 0.90, 1.08], mat: matLeafTip, seed: 89 },
            { name: 'bush_puff_mid_c', r: L.rPuffMid * 1.04, pos: [-0.03 * L.spread * S, L.canopyBaseY + 0.24 * S, -0.13 * L.spread * S], sc: [1.10, 0.86, 1.04], mat: matLeafMid, seed: 101 }
        ];
        for (const sp of tier2Specs) {
            const geo = makeSmoothBlob(sp.r, { wSeg: puffSegW, hSeg: puffSegH, amp: 0.10, freq: 2.4, scaleX: sp.sc[0], scaleY: sp.sc[1], scaleZ: sp.sc[2], seed: sp.seed });
            const mesh = markNamedPart(makeMesh(sp.name, geo, sp.mat));
            mesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            mesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
            animGroup.add(mesh);
            canopyLobes.push({ pos: sp.pos, rx: sp.r * sp.sc[0], ry: sp.r * sp.sc[1], rz: sp.r * sp.sc[2] });
        }
    }

    if (canopyTiers >= 3) {
        const tier3Specs = [
            { name: 'bush_puff_crown_a', r: L.rPuffTop * 1.08, pos: [0.03 * L.spread * S, L.canopyBaseY + 0.39 * S, 0.02 * L.spread * S], sc: [1.08, 0.90, 1.06], mat: matLeafTip, seed: 113 },
            { name: 'bush_puff_crown_b', r: L.rPuffTop * 0.88, pos: [-0.09 * L.spread * S, L.canopyBaseY + 0.36 * S, -0.06 * L.spread * S], sc: [1.05, 0.88, 1.04], mat: matLeafMid, seed: 127 }
        ];
        for (const sp of tier3Specs) {
            const geo = makeSmoothBlob(sp.r, { wSeg: puffSegW, hSeg: puffSegH, amp: 0.09, freq: 2.5, scaleX: sp.sc[0], scaleY: sp.sc[1], scaleZ: sp.sc[2], seed: sp.seed });
            const mesh = markNamedPart(makeMesh(sp.name, geo, sp.mat));
            mesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            mesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
            animGroup.add(mesh);
            canopyLobes.push({ pos: sp.pos, rx: sp.r * sp.sc[0], ry: sp.r * sp.sc[1], rz: sp.r * sp.sc[2] });
        }
    }

    const leafPts = [
        [0, 0], [0.042 * S, 0.036 * S], [0.052 * S, 0.092 * S],
        [0.024 * S, 0.145 * S], [0, 0.168 * S],
        [-0.024 * S, 0.145 * S], [-0.052 * S, 0.092 * S], [-0.042 * S, 0.036 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.016 * S, 0.005 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 });
    const leafPlacements = [
        { pos: [0.35 * L.spread * S, L.canopyBaseY + 0.19 * S, 0.18 * L.spread * S], rot: [0.65, 0.55, -0.45], mat: matLeafTip },
        { pos: [-0.30 * L.spread * S, L.canopyBaseY + 0.13 * S, 0.21 * L.spread * S], rot: [0.72, -0.78, 0.35], mat: matLeafTip },
        { pos: [0.24 * L.spread * S, L.canopyBaseY + 0.14 * S, -0.27 * L.spread * S], rot: [-0.68, 2.35, 0.28], mat: matLeafMid },
        { pos: [-0.25 * L.spread * S, L.canopyBaseY + 0.15 * S, -0.24 * L.spread * S], rot: [-0.70, -2.25, -0.32], mat: matLeafTip }
    ];
    if (canopyTiers >= 2) {
        leafPlacements.push(
            { pos: [0.14 * L.spread * S, L.canopyBaseY + 0.34 * S, 0.12 * L.spread * S], rot: [0.48, 0.42, -0.35], mat: matLeafTip },
            { pos: [-0.12 * L.spread * S, L.canopyBaseY + 0.33 * S, -0.14 * L.spread * S], rot: [-0.52, -2.55, 0.24], mat: matLeafTip }
        );
    }
    if (canopyTiers >= 3) {
        leafPlacements.push(
            { pos: [0.04 * L.spread * S, L.canopyBaseY + 0.48 * S, 0.03 * L.spread * S], rot: [0.28, 0.30, -0.22], mat: matLeafTip }
        );
    }
    for (let li = 0; li < leafPlacements.length; li++) {
        const lp = leafPlacements[li];
        const leaf = makeMesh(`bush_leaf_sprig_${li + 1}`, leafGeo, lp.mat);
        leaf.position.set(lp.pos[0], lp.pos[1], lp.pos[2]);
        leaf.rotation.set(lp.rot[0], lp.rot[1], lp.rot[2]);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const tuftConfigs = [
        { x: 0.31 * L.spread * S, z: 0.22 * L.spread * S, w: 0.16 * S, h: 0.15 * S, ry: 0.4 },
        { x: -0.29 * L.spread * S, z: 0.23 * L.spread * S, w: 0.15 * S, h: 0.14 * S, ry: 1.9 },
        { x: 0.04 * L.spread * S, z: -0.33 * L.spread * S, w: 0.17 * S, h: 0.15 * S, ry: 3.6 }
    ];
    for (let ti = 0; ti < tuftConfigs.length; ti++) {
        const tc = tuftConfigs[ti];
        const rDist = Math.hypot(tc.x, tc.z);
        const maxR = L.rPlinth * 0.78;
        const clampRatio = rDist > maxR ? maxR / rDist : 1;
        const tuft = makeGroundFoliageClump(`bush_grass_tuft_${ti + 1}`, matGrassTuft, {
            blades: 4, width: tc.w, height: tc.h, tiltDeg: 22
        });
        tuft.position.set(tc.x * clampRatio, L.plinthH * 0.76, tc.z * clampRatio);
        tuft.rotation.y = tc.ry;
        animGroup.add(tuft);
    }

    const budGeo = makeSmoothBlob(L.rBud, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 5 });
    const heroBud = markNamedPart(makeMesh('bush_twig_dew_bud', budGeo, matGlow, false));
    heroBud.position.set(0.37 * L.spread * S, L.canopyBaseY + 0.215 * S, 0.19 * L.spread * S);
    animGroup.add(heroBud);

    if (hasBerriesAndRocks) {
        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.02, scaleY: 0.96, scaleZ: 1.02, seed: 17 });
        const berryAnchors = [
            { lobe: 1, az: 0.55, el: 0.22 },
            { lobe: 1, az: 1.05, el: -0.05 },
            { lobe: 2, az: -0.62, el: 0.20 },
            { lobe: 2, az: -1.15, el: 0.02 },
            { lobe: 3, az: 2.35, el: 0.25 },
            { lobe: 4, az: -2.42, el: 0.22 },
            { lobe: Math.min(5, canopyLobes.length - 1), az: 0.35, el: 0.48 },
            { lobe: Math.min(6, canopyLobes.length - 1), az: -1.85, el: 0.45 }
        ];
        for (let bi = 0; bi < berryAnchors.length; bi++) {
            const ba = berryAnchors[bi];
            const lb = canopyLobes[ba.lobe] || canopyLobes[0];
            const cosEl = Math.cos(ba.el);
            const nx = Math.sin(ba.az) * cosEl;
            const ny = Math.sin(ba.el);
            const nz = Math.cos(ba.az) * cosEl;
            const bx = lb.pos[0] + nx * (lb.rx * 0.92);
            const by = lb.pos[1] + ny * (lb.ry * 0.92);
            const bz = lb.pos[2] + nz * (lb.rz * 0.92);
            const berry = makeMesh(`bush_berry_${bi + 1}`, berryGeo, matBerry);
            berry.position.set(bx, by, bz);
            animGroup.add(berry);
        }
        berryGeo.dispose();

        const extraBudAnchors = [
            { lobe: 2, az: -0.25, el: 0.42 },
            { lobe: Math.min(5, canopyLobes.length - 1), az: 1.55, el: 0.55 },
            { lobe: 3, az: 2.95, el: 0.38 }
        ];
        for (let gi = 0; gi < extraBudAnchors.length; gi++) {
            const ga = extraBudAnchors[gi];
            const lb = canopyLobes[ga.lobe] || canopyLobes[0];
            const cosEl = Math.cos(ga.el);
            const gx = lb.pos[0] + Math.sin(ga.az) * cosEl * (lb.rx * 0.96);
            const gy = lb.pos[1] + Math.sin(ga.el) * (lb.ry * 0.96);
            const gz = lb.pos[2] + Math.cos(ga.az) * cosEl * (lb.rz * 0.96);
            const bud = makeMesh(`bush_firefly_bud_${gi + 1}`, budGeo, matGlow, false);
            bud.position.set(gx, gy, gz);
            animGroup.add(bud);
        }

        const rockSpecs = [
            { name: 'bush_plinth_rock_1', r: 0.088 * S, x: 0.24 * L.spread * S, z: 0.25 * L.spread * S, sc: [1.22, 0.72, 0.95], seed: 41 },
            { name: 'bush_plinth_rock_2', r: 0.068 * S, x: 0.33 * L.spread * S, z: 0.14 * L.spread * S, sc: [1.08, 0.68, 1.15], seed: 53 },
            { name: 'bush_plinth_rock_3', r: 0.082 * S, x: -0.25 * L.spread * S, z: -0.23 * L.spread * S, sc: [1.18, 0.74, 0.96], seed: 67 }
        ];
        for (const rs of rockSpecs) {
            const rDist = Math.hypot(rs.x, rs.z);
            const maxR = Math.max(0.05 * S, L.rPlinth * 0.74 - rs.r * 0.5);
            const ratio = rDist > maxR ? maxR / rDist : 1;
            const rawRock = makeSmoothBlob(rs.r, { wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.0, scaleX: rs.sc[0], scaleY: rs.sc[1], scaleZ: rs.sc[2], seed: rs.seed });
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.10, 0.32);
            const rock = makeMesh(rs.name, rockGeo, matStone);
            rock.position.set(rs.x * ratio, L.plinthH * 0.74 + rs.r * rs.sc[1] * 0.42, rs.z * ratio);
            rock.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
            animGroup.add(rock);
        }

        const shX = -0.22 * L.spread * S;
        const shZ = 0.24 * L.spread * S;
        const shDist = Math.hypot(shX, shZ);
        const shMaxR = L.rPlinth * 0.70;
        const shRatio = shDist > shMaxR ? shMaxR / shDist : 1;
        const mX = shX * shRatio;
        const mZ = shZ * shRatio;
        const mBaseY = L.plinthH * 0.72;

        const shStemGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.024 * S, 0.032 * S],
            [0.018 * S, 0.072 * S], [0.022 * S, 0.095 * S], [0, 0.095 * S]
        ], 10);
        const shStem = markNamedPart(makeMesh('bush_toadstool_stem', shStemGeo, matStem));
        shStem.position.set(mX, mBaseY, mZ);
        shStem.rotation.z = 0.12;
        animGroup.add(shStem);

        const shCapGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0.004 * S], [0.062 * S, 0.020 * S],
            [0.048 * S, 0.044 * S], [0.024 * S, 0.058 * S], [0, 0.062 * S]
        ], 12);
        const shCap = markNamedPart(makeMesh('bush_toadstool_cap', shCapGeo, matCap));
        shCap.position.set(mX - 0.010 * S, mBaseY + 0.082 * S, mZ);
        shCap.rotation.z = 0.12;
        animGroup.add(shCap);
    }
    budGeo.dispose();

    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_bush_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}