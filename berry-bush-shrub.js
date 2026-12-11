// Asset: berry_bush_shrub | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi layered cloud-puff berry shrub on mossy soil mound with branching stems,
// glossy berry triads, sculpted leaf sprigs, root-pocket toadstools, and localized night nectar buds.

export const meta = {
    id: 'berry_bush_shrub',
    name: 'Berry Bush Shrub',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['forageable_bush', 'ground_foliage', 'seasonal_variants', 'night_glow'],
    sceneTags: ['nature', 'bush', 'shrub', 'berry', 'foliage', 'forage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_crimson', options: ['summer_crimson', 'autumn_amber', 'frost_blueberry', 'moon_glow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'select', group: 'structure', default: 'lush', options: ['compact', 'lush', 'overgrown'] },
        hasRipeBerries: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Summer Berry Bush',
            values: { season: 'summer_crimson', accentColor: '', foliageSpread: 1.0, canopyTiers: 'lush', hasRipeBerries: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Sapling Shrub',
            values: { season: 'summer_crimson', accentColor: '', foliageSpread: 0.80, canopyTiers: 'compact', hasRipeBerries: true, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Autumn Overgrown Thicket',
            values: { season: 'autumn_amber', accentColor: '', foliageSpread: 1.25, canopyTiers: 'overgrown', hasRipeBerries: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Nectar Shrub',
            values: { season: 'moon_glow', accentColor: '#00E5FF', foliageSpread: 1.05, canopyTiers: 'lush', hasRipeBerries: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Frost Harvested Hedge',
            values: { season: 'frost_blueberry', accentColor: '', foliageSpread: 1.10, canopyTiers: 'overgrown', hasRipeBerries: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mossy_forest_boulder', 'wild_mushroom_cluster', 'stylized_oak_tree', 'forager_woven_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_crimson', 'autumn_amber', 'frost_blueberry', 'moon_glow'], 'summer_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.80, 1.25, 1.0);
    const canopyTiers = pick(options.canopyTiers, ['compact', 'lush', 'overgrown'], 'lush');
    const hasRipeBerries = options.hasRipeBerries !== undefined ? Boolean(options.hasRipeBerries) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, canopyTiers, hasRipeBerries, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        summer_crimson: {
            leafMain: '#3E8E41', leafTip: '#66BB55', leafDark: '#265E32',
            berry: '#D62844', blossom: '#FFF6E5', glow: '#FFBE42',
            bark: '#6E4726', soil: '#5A412D', moss: '#4E9A42', stone: '#7A828E', cap: '#C94A38'
        },
        autumn_amber: {
            leafMain: '#C86D2D', leafTip: '#E59A38', leafDark: '#87431F',
            berry: '#9E2036', blossom: '#FFEBD0', glow: '#FF9E2C',
            bark: '#5E3C22', soil: '#563D28', moss: '#8A8B3C', stone: '#7C7A78', cap: '#D97B29'
        },
        frost_blueberry: {
            leafMain: '#3A7D74', leafTip: '#74B3A8', leafDark: '#23524E',
            berry: '#3458C2', blossom: '#EEF5FB', glow: '#7EE8FF',
            bark: '#5B4B44', soil: '#585A60', moss: '#6E9A8E', stone: '#8C96A4', cap: '#5A78A8'
        },
        moon_glow: {
            leafMain: '#2E636B', leafTip: '#4AA69B', leafDark: '#1C3F4A',
            berry: '#9B35C9', blossom: '#E8F7FF', glow: '#00E5FF',
            bark: '#4D3C4A', soil: '#3D3545', moss: '#3B7F78', stone: '#687082', cap: '#7E4BB8'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_crimson;
    const berryHex = resolveHex(accentColor, pal.berry);
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierCount = canopyTiers === 'compact' ? 0 : (canopyTiers === 'overgrown' ? 2 : 1);
    const L = strictLayout({
        S,
        spread: foliageSpread,
        rPlinth: 0.56 * foliageSpread * S,
        plinthH: 0.14 * S,
        stemBaseY: 0.08 * S,
        canopyBaseY: 0.34 * S,
        rMainLobe: 0.34 * foliageSpread * S,
        rSideLobe: 0.25 * foliageSpread * S,
        rTopLobe: 0.21 * foliageSpread * S,
        rBerry: 0.044 * S,
        crownTopY: (0.88 + tierCount * 0.11) * S
    });

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoBottom: 0.55, aoTop: 1.0
    });
    const matStone = makeMat('mat_bush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matBark = makeMat('mat_bush_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matMoss = makeMat('mat_bush_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, aoBottom: 0.62, aoTop: 1.02
    });
    const matLeafMain = makeMat('mat_bush_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.66, metalness: 0.02, aoMode: 'warm', aoBottom: 0.58, aoTop: 1.04
    });
    const matLeafTip = makeMat('mat_bush_leaf_tip', 'secondary_trim', {
        color: pal.leafTip, roughness: 0.54, metalness: 0.03, aoMode: 'warm', aoBottom: 0.66, aoTop: 1.06
    });
    const matLeafDark = makeMat('mat_bush_leaf_dark', 'secondary_trim', {
        color: pal.leafDark, roughness: 0.72, metalness: 0.02
    });
    const matBerry = makeMat('mat_bush_berry', 'cloth_accent', {
        color: berryHex, roughness: 0.14, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matBlossom = makeMat('mat_bush_blossom', 'organic_skin', {
        color: pal.blossom, roughness: 0.44, metalness: 0.02
    });
    const matShroomCap = makeMat('mat_bush_shroom_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.46, metalness: 0.04
    });
    const matGlow = makeMat('mat_bush_nectar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_crimson;
        const bHex = rHex(applied.accentColor, p.berry);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_stone) matByName.mat_bush_stone.color.set(p.stone);
        if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
        if (matByName.mat_bush_moss) matByName.mat_bush_moss.color.set(p.moss);
        if (matByName.mat_bush_leaf_main) matByName.mat_bush_leaf_main.color.set(p.leafMain);
        if (matByName.mat_bush_leaf_tip) matByName.mat_bush_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_bush_leaf_dark) matByName.mat_bush_leaf_dark.color.set(p.leafDark);
        if (matByName.mat_bush_berry) matByName.mat_bush_berry.color.set(bHex);
        if (matByName.mat_bush_blossom) matByName.mat_bush_blossom.color.set(p.blossom);
        if (matByName.mat_bush_shroom_cap) matByName.mat_bush_shroom_cap.color.set(p.cap);
        if (matByName.mat_bush_nectar_glow) {
            matByName.mat_bush_nectar_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bush_nectar_glow, gHex, 0.16);
            setNightEmissive(matByName.mat_bush_nectar_glow, gHex, 1.55);
        }
    });

    // 1. Grounded miniature soil plinth & moss cushions
    const soilProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.88, L.plinthH * 0.78],
        [L.rPlinth * 0.56, L.plinthH],
        [0, L.plinthH * 1.04]
    ];
    const soilGeo = makeLatheProfile(soilProfile, 16, [1.06, 1.0, 0.94]);
    const soilMound = markNamedPart(makeMesh('bush_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, 0, 0);
    animGroup.add(soilMound);
    soilGeo.dispose();

    const mossPads = [
        [0.18 * L.spread * S, L.plinthH * 0.64, 0.22 * L.spread * S, 0.24 * S, 1.25, 0.42, 1.05],
        [-0.24 * L.spread * S, L.plinthH * 0.60, 0.16 * L.spread * S, 0.20 * S, 1.15, 0.40, 1.20],
        [-0.10 * L.spread * S, L.plinthH * 0.62, -0.24 * L.spread * S, 0.23 * S, 1.30, 0.38, 1.05]
    ];
    for (const [mi, [mx, my, mz, rPad, sx, sy, sz]] of mossPads.entries()) {
        const mGeo = makeSmoothBlob(rPad, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + mi });
        const mMesh = makeMesh(`bush_moss_pad_${mi + 1}`, mGeo, matMoss);
        mMesh.position.set(mx, my, mz);
        mMesh.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(mMesh);
        mGeo.dispose();
    }

    // 2. Sculpted branching woody stems & flared root knuckles
    const stemDefs = [
        { pts: [[0, L.stemBaseY, 0], [0.04 * S, 0.26 * S, 0.03 * S], [0.02 * S, 0.48 * S, -0.02 * S]], rads: [0.068 * S, 0.046 * S, 0.028 * S] },
        { pts: [[0.03 * S, L.stemBaseY, 0.02 * S], [0.16 * L.spread * S, 0.22 * S, 0.14 * L.spread * S], [0.24 * L.spread * S, 0.36 * S, 0.18 * L.spread * S]], rads: [0.052 * S, 0.036 * S, 0.022 * S] },
        { pts: [[-0.03 * S, L.stemBaseY, 0.02 * S], [-0.17 * L.spread * S, 0.23 * S, 0.12 * L.spread * S], [-0.24 * L.spread * S, 0.38 * S, 0.15 * L.spread * S]], rads: [0.050 * S, 0.034 * S, 0.022 * S] },
        { pts: [[0.02 * S, L.stemBaseY, -0.03 * S], [0.14 * L.spread * S, 0.22 * S, -0.16 * L.spread * S], [0.20 * L.spread * S, 0.37 * S, -0.22 * L.spread * S]], rads: [0.048 * S, 0.034 * S, 0.020 * S] },
        { pts: [[-0.03 * S, L.stemBaseY, -0.03 * S], [-0.15 * L.spread * S, 0.21 * S, -0.15 * L.spread * S], [-0.22 * L.spread * S, 0.35 * S, -0.20 * L.spread * S]], rads: [0.048 * S, 0.032 * S, 0.020 * S] }
    ];
    for (const [si, st] of stemDefs.entries()) {
        const sGeo = makeTaperedTube(st.pts, st.rads, 8, 7, { capEnds: true });
        const sMesh = makeMesh(`bush_wood_stem_${si + 1}`, sGeo, matBark);
        if (si === 0) markNamedPart(sMesh);
        animGroup.add(sMesh);
        sGeo.dispose();
    }

    // 3. Layered cloud-puff vinyl canopy (Big -> Medium -> Small massing)
    const canopyPuffs = [
        // Primary central core puff
        { name: 'bush_canopy_core', pos: [0, L.canopyBaseY + 0.18 * S, 0], r: L.rMainLobe, sx: 1.18, sy: 0.92, sz: 1.12, mat: matLeafMain, hero: true },
        // 4 surrounding asymmetric medium lobes (front, left, right, back)
        { name: 'bush_lobe_front_r', pos: [0.24 * L.spread * S, L.canopyBaseY + 0.08 * S, 0.21 * L.spread * S], r: L.rSideLobe, sx: 1.14, sy: 0.88, sz: 1.06, mat: matLeafMain },
        { name: 'bush_lobe_front_l', pos: [-0.25 * L.spread * S, L.canopyBaseY + 0.11 * S, 0.17 * L.spread * S], r: L.rSideLobe * 0.96, sx: 1.08, sy: 0.92, sz: 1.14, mat: matLeafDark },
        { name: 'bush_lobe_back_r', pos: [0.22 * L.spread * S, L.canopyBaseY + 0.12 * S, -0.21 * L.spread * S], r: L.rSideLobe * 1.04, sx: 1.12, sy: 0.90, sz: 1.10, mat: matLeafDark },
        { name: 'bush_lobe_back_l', pos: [-0.21 * L.spread * S, L.canopyBaseY + 0.07 * S, -0.22 * L.spread * S], r: L.rSideLobe * 0.94, sx: 1.16, sy: 0.86, sz: 1.08, mat: matLeafMain },
        // Upper crown puff
        { name: 'bush_crown_cap', pos: [0.05 * L.spread * S, L.canopyBaseY + 0.37 * S, -0.02 * L.spread * S], r: L.rTopLobe, sx: 1.15, sy: 0.84, sz: 1.08, mat: matLeafTip, hero: true }
    ];

    if (canopyTiers === 'lush' || canopyTiers === 'overgrown') {
        canopyPuffs.push(
            { name: 'bush_lobe_mid_front', pos: [-0.03 * L.spread * S, L.canopyBaseY + 0.05 * S, 0.29 * L.spread * S], r: L.rSideLobe * 0.84, sx: 1.18, sy: 0.82, sz: 0.96, mat: matLeafTip },
            { name: 'bush_lobe_upper_l', pos: [-0.16 * L.spread * S, L.canopyBaseY + 0.30 * S, 0.06 * L.spread * S], r: L.rTopLobe * 0.86, sx: 1.06, sy: 0.88, sz: 1.10, mat: matLeafTip },
            { name: 'bush_lobe_mid_back', pos: [0.02 * L.spread * S, L.canopyBaseY + 0.08 * S, -0.30 * L.spread * S], r: L.rSideLobe * 0.82, sx: 1.14, sy: 0.85, sz: 0.98, mat: matLeafMain }
        );
    }
    if (canopyTiers === 'overgrown') {
        canopyPuffs.push(
            { name: 'bush_lobe_ext_r', pos: [0.36 * L.spread * S, L.canopyBaseY + 0.02 * S, -0.02 * L.spread * S], r: L.rSideLobe * 0.82, sx: 1.12, sy: 0.82, sz: 1.08, mat: matLeafTip },
            { name: 'bush_lobe_ext_l', pos: [-0.35 * L.spread * S, L.canopyBaseY + 0.04 * S, -0.04 * L.spread * S], r: L.rSideLobe * 0.80, sx: 1.10, sy: 0.84, sz: 1.06, mat: matLeafMain },
            { name: 'bush_crown_peak', pos: [-0.04 * L.spread * S, L.canopyBaseY + 0.49 * S, 0.03 * L.spread * S], r: L.rTopLobe * 0.78, sx: 1.08, sy: 0.86, sz: 1.04, mat: matLeafTip }
        );
    }

    for (const [pi, pf] of canopyPuffs.entries()) {
        const pGeo = makeSmoothBlob(pf.r, {
            wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.3,
            scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: 31 + pi * 7
        });
        const pMesh = makeMesh(pf.name, pGeo, pf.mat);
        pMesh.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
        pMesh.rotation.set((rand() - 0.5) * 0.10, (rand() - 0.5) * 0.60, (rand() - 0.5) * 0.10);
        if (pf.hero) markNamedPart(pMesh);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    // 4. Sculpted stylized vinyl leaf sprigs peeking from crown, flanks, and back
    const leafPts = [
        [0, 0], [0.032 * S, 0.035 * S], [0.044 * S, 0.090 * S],
        [0.024 * S, 0.145 * S], [0, 0.175 * S],
        [-0.024 * S, 0.145 * S], [-0.044 * S, 0.090 * S], [-0.032 * S, 0.035 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.014 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const sprigConfigs = [
        { pos: [0.06 * L.spread * S, L.canopyBaseY + 0.50 * S, -0.02 * L.spread * S], rot: [0.35, 0.4, -0.25], mat: matLeafTip },
        { pos: [0.09 * L.spread * S, L.canopyBaseY + 0.49 * S, -0.04 * L.spread * S], rot: [-0.28, 1.8, -0.35], mat: matLeafTip },
        { pos: [0.34 * L.spread * S, L.canopyBaseY + 0.22 * S, 0.20 * L.spread * S], rot: [0.65, 0.85, -0.30], mat: matLeafMain },
        { pos: [-0.33 * L.spread * S, L.canopyBaseY + 0.24 * S, 0.19 * L.spread * S], rot: [0.60, -0.95, 0.28], mat: matLeafTip },
        { pos: [0.28 * L.spread * S, L.canopyBaseY + 0.26 * S, -0.28 * L.spread * S], rot: [-0.62, 2.35, -0.22], mat: matLeafTip },
        { pos: [-0.28 * L.spread * S, L.canopyBaseY + 0.21 * S, -0.27 * L.spread * S], rot: [-0.58, -2.25, 0.25], mat: matLeafMain },
        { pos: [0.02 * L.spread * S, L.canopyBaseY + 0.22 * S, 0.34 * L.spread * S], rot: [0.78, 0.12, -0.15], mat: matLeafTip },
        { pos: [-0.14 * L.spread * S, L.canopyBaseY + 0.42 * S, 0.10 * L.spread * S], rot: [0.42, -0.60, 0.22], mat: matLeafTip }
    ];
    for (const [li, sp] of sprigConfigs.entries()) {
        const lMesh = makeMesh(`bush_leaf_sprig_${li + 1}`, leafGeo, sp.mat);
        lMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        lMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(lMesh);
    }
    leafGeo.dispose();

    // 5. Ripe glossy berry clusters + calyx caps (structure toggle: hasRipeBerries)
    if (hasRipeBerries) {
        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 9, hSeg: 7, amp: 0.04, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: 73 });
        const calyxGeo = makeLatheProfile([
            [0, 0], [L.rBerry * 0.62, 0.006 * S], [L.rBerry * 0.32, 0.016 * S], [0, 0.020 * S]
        ], 6);

        const clusterAnchors = [
            { pos: [0.24 * L.spread * S, L.canopyBaseY + 0.16 * S, 0.34 * L.spread * S], nrm: [0.48, 0.26, 0.84] },
            { pos: [-0.27 * L.spread * S, L.canopyBaseY + 0.22 * S, 0.28 * L.spread * S], nrm: [-0.62, 0.32, 0.72] },
            { pos: [0.36 * L.spread * S, L.canopyBaseY + 0.14 * S, -0.14 * L.spread * S], nrm: [0.88, 0.24, -0.40] },
            { pos: [-0.34 * L.spread * S, L.canopyBaseY + 0.15 * S, -0.20 * L.spread * S], nrm: [-0.80, 0.26, -0.54] },
            { pos: [0.05 * L.spread * S, L.canopyBaseY + 0.44 * S, 0.15 * L.spread * S], nrm: [0.16, 0.82, 0.55] }
        ];
        if (canopyTiers === 'lush' || canopyTiers === 'overgrown') {
            clusterAnchors.push(
                { pos: [-0.04 * L.spread * S, L.canopyBaseY + 0.14 * S, -0.37 * L.spread * S], nrm: [-0.10, 0.28, -0.95] },
                { pos: [0.15 * L.spread * S, L.canopyBaseY + 0.37 * S, -0.20 * L.spread * S], nrm: [0.42, 0.64, -0.64] }
            );
        }
        if (canopyTiers === 'overgrown') {
            clusterAnchors.push(
                { pos: [-0.39 * L.spread * S, L.canopyBaseY + 0.10 * S, 0.02 * L.spread * S], nrm: [-0.95, 0.22, 0.18] }
            );
        }

        const triadOffsets = [
            [0, 0.032 * S, 0],
            [-0.034 * S, -0.022 * S, 0.012 * S],
            [0.034 * S, -0.020 * S, -0.012 * S]
        ];
        for (const [ci, cl] of clusterAnchors.entries()) {
            const cGroup = new THREE.Group();
            cGroup.name = `berry_cluster_${ci + 1}`;
            cGroup.position.set(cl.pos[0], cl.pos[1], cl.pos[2]);
            const lookTarget = new THREE.Vector3(cl.pos[0] + cl.nrm[0], cl.pos[1] + cl.nrm[1], cl.pos[2] + cl.nrm[2]);
            cGroup.lookAt(lookTarget);
            for (const [bi, off] of triadOffsets.entries()) {
                const bMesh = makeMesh(`berry_${ci + 1}_${bi + 1}`, berryGeo, matBerry);
                const rScale = 0.88 + (bi === 0 ? 0.16 : rand() * 0.12);
                bMesh.scale.setScalar(rScale);
                bMesh.position.set(off[0], off[1], off[2]);
                if (ci === 0 && bi === 0) markNamedPart(bMesh);
                cGroup.add(bMesh);

                const cap = makeMesh(`berry_calyx_${ci + 1}_${bi + 1}`, calyxGeo, matLeafDark, false);
                cap.position.set(off[0], off[1] + L.rBerry * rScale * 0.78, off[2]);
                cGroup.add(cap);
            }
            animGroup.add(cGroup);
        }

        // Two fallen berries nestled on the front-right moss pad
        for (const [fi, [fx, fz]] of [[0.24 * L.spread * S, 0.34 * L.spread * S], [0.30 * L.spread * S, 0.29 * L.spread * S]].entries()) {
            const fb = makeMesh(`fallen_berry_${fi + 1}`, berryGeo, matBerry);
            fb.position.set(fx, L.plinthH * 0.82 + L.rBerry * 0.52, fz);
            fb.scale.setScalar(0.92);
            animGroup.add(fb);
        }

        berryGeo.dispose();
        calyxGeo.dispose();
    }

    // 6. Localized nectar blossoms & night-glow buds (<= 10% surface area)
    const petalGeo = makeSmoothBlob(0.028 * S, { wSeg: 7, hSeg: 5, amp: 0.05, scaleX: 1.2, scaleY: 0.45, scaleZ: 0.85, seed: 91 });
    const budGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 97 });
    const blossomSpots = [
        [0.14 * L.spread * S, L.canopyBaseY + 0.46 * S, 0.08 * L.spread * S, 0.25, 0.4],
        [-0.22 * L.spread * S, L.canopyBaseY + 0.34 * S, 0.14 * L.spread * S, 0.45, -0.7],
        [0.29 * L.spread * S, L.canopyBaseY + 0.25 * S, 0.14 * L.spread * S, 0.65, 0.9],
        [-0.18 * L.spread * S, L.canopyBaseY + 0.33 * S, -0.18 * L.spread * S, -0.45, -2.1],
        [0.18 * L.spread * S, L.canopyBaseY + 0.26 * S, -0.26 * L.spread * S, -0.58, 2.3]
    ];
    for (const [bi, [bx, by, bz, rx, ry]] of blossomSpots.entries()) {
        const flGrp = new THREE.Group();
        flGrp.position.set(bx, by, bz);
        flGrp.rotation.set(rx, ry, 0);
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2;
            const pet = makeMesh(`bush_blossom_petal_${bi + 1}_${k + 1}`, petalGeo, matBlossom, false);
            pet.position.set(Math.cos(ang) * 0.026 * S, 0, Math.sin(ang) * 0.026 * S);
            pet.rotation.y = -ang;
            flGrp.add(pet);
        }
        const bud = makeMesh(`bush_nectar_bud_${bi + 1}`, budGeo, matGlow, false);
        bud.position.set(0, 0.012 * S, 0);
        if (bi === 0) markNamedPart(bud);
        flGrp.add(bud);
        animGroup.add(flGrp);
    }
    petalGeo.dispose();
    budGeo.dispose();

    // 7. Hero Asymmetric Root-Pocket Accents: River pebbles, sculpted grass tufts & twin toadstools
    const pebbleDefs = [
        { pos: [-0.34 * L.spread * S, L.plinthH * 0.46, 0.26 * L.spread * S], r: 0.095 * S, sx: 1.35, sy: 0.68, sz: 1.05 },
        { pos: [-0.24 * L.spread * S, L.plinthH * 0.42, 0.36 * L.spread * S], r: 0.062 * S, sx: 1.18, sy: 0.72, sz: 1.12 },
        { pos: [0.35 * L.spread * S, L.plinthH * 0.44, -0.22 * L.spread * S], r: 0.082 * S, sx: 1.28, sy: 0.64, sz: 0.96 }
    ];
    for (const [ri, pb] of pebbleDefs.entries()) {
        const rGeo = makeSmoothBlob(pb.r, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: pb.sx, scaleY: pb.sy, scaleZ: pb.sz, seed: 121 + ri });
        const rMesh = makeMesh(`bush_pebble_${ri + 1}`, rGeo, matStone);
        rMesh.position.set(pb.pos[0], pb.pos[1], pb.pos[2]);
        rMesh.rotation.y = (rand() - 0.5) * 1.2;
        if (ri === 0) markNamedPart(rMesh);
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    // Twin asymmetric forest toadstools tucked beside the left-front root pebble (lush & overgrown)
    if (canopyTiers !== 'compact') {
        const shroomDefs = [
            { pos: [-0.36 * L.spread * S, L.plinthH * 0.64, 0.14 * L.spread * S], h: 0.13 * S, rCap: 0.078 * S, tiltZ: 0.14 },
            { pos: [-0.42 * L.spread * S, L.plinthH * 0.56, 0.21 * L.spread * S], h: 0.085 * S, rCap: 0.052 * S, tiltZ: 0.24 }
        ];
        for (const [ti, sh] of shroomDefs.entries()) {
            const stGeo = makeLatheProfile([
                [0, -0.02 * S], [sh.rCap * 0.34, -0.02 * S], [sh.rCap * 0.24, sh.h * 0.55], [sh.rCap * 0.28, sh.h], [0, sh.h]
            ], 9);
            const capGeo = makeLatheProfile([
                [0, sh.h * 0.78], [sh.rCap * 0.98, sh.h * 0.80], [sh.rCap, sh.h * 0.95], [sh.rCap * 0.68, sh.h * 1.28], [0, sh.h * 1.38]
            ], 12);
            const stMesh = makeMesh(`bush_shroom_stem_${ti + 1}`, stGeo, matBlossom);
            const cpMesh = makeMesh(`bush_shroom_cap_${ti + 1}`, capGeo, matShroomCap);
            const shGrp = new THREE.Group();
            shGrp.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
            shGrp.rotation.set(0.08, ti * 0.9, sh.tiltZ);
            shGrp.add(stMesh, cpMesh);
            if (ti === 0) markNamedPart(cpMesh);
            animGroup.add(shGrp);
            stGeo.dispose();
            capGeo.dispose();
        }
    }

    // Sculpted ground grass tufts ringing the soil plinth skirt
    const grassSpots = [
        [0.36 * L.spread * S, 0.22 * L.spread * S, 0.5],
        [-0.08 * L.spread * S, 0.42 * L.spread * S, -0.2],
        [-0.36 * L.spread * S, -0.24 * L.spread * S, 2.4],
        [0.14 * L.spread * S, -0.40 * L.spread * S, 3.0]
    ];
    for (const [gi, [gx, gz, gyRot]] of grassSpots.entries()) {
        for (let b = 0; b < 3; b++) {
            const ang = gyRot + (b - 1) * 0.62;
            const lean = 0.085 * S;
            const hBlade = (0.14 + b * 0.025) * S;
            const bGeo = makeTaperedTube(
                [[gx, L.plinthH * 0.42, gz], [gx + Math.cos(ang) * lean * 0.45, L.plinthH * 0.42 + hBlade * 0.6, gz + Math.sin(ang) * lean * 0.45], [gx + Math.cos(ang) * lean, L.plinthH * 0.42 + hBlade, gz + Math.sin(ang) * lean]],
                [0.022 * S, 0.015 * S, 0.004 * S], 5, 5, { profile: 'ribbon', aspect: 0.45, capEnds: true }
            );
            const bMesh = makeMesh(`bush_grass_tuft_${gi + 1}_${b + 1}`, bGeo, b === 1 ? matLeafTip : matMoss, false);
            animGroup.add(bMesh);
            bGeo.dispose();
        }
    }

    // 8. Standard Sockets & Physics Collider
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.rPlinth * 0.96], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_berry_bush_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}