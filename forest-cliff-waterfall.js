// Asset: forest_cliff_waterfall | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi cliff waterfall diorama with cascading ribbons, plunge pool, branching tree, and optional footbridge & stone lantern shrine.

export const meta = {
    id: 'forest_cliff_waterfall',
    name: 'Forest Cliff Waterfall',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_feature', 'nature_diorama', 'night_glow'],
    sceneTags: ['waterfall', 'cliff', 'river', 'nature', 'forest', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_spring', options: ['emerald_spring', 'autumn_maple', 'alpine_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.2, step: 0.3 },
        hasUpperPoolAndBridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Cascade', values: { season: 'emerald_spring', accentColor: '', cliffHeight: 4.2, hasUpperPoolAndBridge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Woodland Falls', values: { season: 'emerald_spring', accentColor: '', cliffHeight: 3.4, hasUpperPoolAndBridge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Autumn Gorge', values: { season: 'autumn_maple', accentColor: '', cliffHeight: 5.2, hasUpperPoolAndBridge: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Frost Falls', values: { season: 'alpine_frost', accentColor: '#00E5FF', cliffHeight: 4.5, hasUpperPoolAndBridge: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Canyon Drop', values: { season: 'autumn_maple', accentColor: '#FF9E2C', cliffHeight: 4.8, hasUpperPoolAndBridge: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_stone_bridge', 'branching_pine_tree', 'river_stepping_stones', 'forest_wooden_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeFlaredRoof, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_spring', 'autumn_maple', 'alpine_frost'], 'emerald_spring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 3.4, 5.2, 4.2);
    const hasUpperPoolAndBridge = options.hasUpperPoolAndBridge !== undefined ? Boolean(options.hasUpperPoolAndBridge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, cliffHeight, hasUpperPoolAndBridge, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        emerald_spring: {
            stone: '#737D8A', stoneDark: '#525B66', moss: '#4FA348', foliage: '#2F7D44', foliageAlt: '#63B852',
            bark: '#6E4A2C', timber: '#94663C', water: '#27B6D4', fall: '#4FD3EC', foam: '#EDF9FC', glow: '#FF9E2C'
        },
        autumn_maple: {
            stone: '#7C746E', stoneDark: '#57514C', moss: '#8A8B3C', foliage: '#C94B38', foliageAlt: '#E28A32',
            bark: '#624129', timber: '#8D5D36', water: '#249EB8', fall: '#4CC2DB', foam: '#F4F8F8', glow: '#FF9E2C'
        },
        alpine_frost: {
            stone: '#7E8A98', stoneDark: '#586370', moss: '#DCEBF5', foliage: '#2E6254', foliageAlt: '#EEF6FC',
            bark: '#5B4638', timber: '#7A5E47', water: '#28A8D8', fall: '#68D8F5', foam: '#F5FBFF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_spring;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 5.2 * S,
        plinthD: 4.8 * S,
        plinthH: 0.42 * S,
        poolY: 0.48 * S,
        poolW: 3.25 * S,
        poolD: 2.35 * S,
        poolCenterZ: 0.72 * S,
        cliffW: 4.35 * S,
        cliffD: 2.15 * S,
        cliffH: cliffHeight * S,
        cliffCenterZ: -0.95 * S,
        cliffTopY: 0.42 * S + cliffHeight * S,
        lipZ: 0.08 * S,
        fallW: 1.38 * S,
        sideFallW: 0.56 * S,
        hasUpperPoolAndBridge: hasUpperPoolAndBridge ? 1 : 0
    });

    const matStone = makeMat('mat_wf_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_wf_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_wf_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matFoliage = makeMat('mat_wf_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.64, metalness: 0.02
    });
    const matFoliageAlt = makeMat('mat_wf_foliage_alt', 'secondary_trim', {
        color: pal.foliageAlt, roughness: 0.60, metalness: 0.02
    });
    const matBark = makeMat('mat_wf_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matTimber = makeMat('mat_wf_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_wf_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matWater = makeMat('mat_wf_water_pool', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, surfaceFinish: 'glossy'
    });
    const matWaterFall = makeMat('mat_wf_water_fall', 'glass_clear', {
        color: pal.fall, roughness: 0.12, metalness: 0.12, surfaceFinish: 'glossy'
    });
    const matFoam = makeMat('mat_wf_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.34, metalness: 0.04
    });
    const matGlow = makeMat('mat_wf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { baseColor: pal.foliage, tipColor: pal.moss });
    const matFern = makeMat('mat_wf_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, roughness: 0.78, metalness: 0.02,
        aoBottom: 0.48, side: THREE.DoubleSide
    });

    registerMaterialEffect(matWaterFall, { scrollUV: [0, -0.65] });
    registerMaterialEffect(matFoam, { scrollUV: [0, -0.22] });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_spring;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wf_stone) matByName.mat_wf_stone.color.set(p.stone);
        if (matByName.mat_wf_stone_dark) matByName.mat_wf_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_wf_moss) matByName.mat_wf_moss.color.set(p.moss);
        if (matByName.mat_wf_foliage) matByName.mat_wf_foliage.color.set(p.foliage);
        if (matByName.mat_wf_foliage_alt) matByName.mat_wf_foliage_alt.color.set(p.foliageAlt);
        if (matByName.mat_wf_bark) matByName.mat_wf_bark.color.set(p.bark);
        if (matByName.mat_wf_timber) matByName.mat_wf_timber.color.set(p.timber);
        if (matByName.mat_wf_water_pool) matByName.mat_wf_water_pool.color.set(p.water);
        if (matByName.mat_wf_water_fall) matByName.mat_wf_water_fall.color.set(p.fall);
        if (matByName.mat_wf_foam) matByName.mat_wf_foam.color.set(p.foam);
        if (matByName.mat_wf_glow) {
            matByName.mat_wf_glow.color.set(g);
            setDayEmissive(matByName.mat_wf_glow, g, 0.24);
            setNightEmissive(matByName.mat_wf_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Diorama Plinth & Plunge Pool Basin
    const plinthBase = markNamedPart(makeMesh(
        'waterfall_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35, 0.95),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const poolFloor = makeMesh(
        'waterfall_pool_bed',
        makeRoundedBox(L.poolW, 0.10 * S, L.poolD, 0.08 * S, 2, 2.4),
        matStoneDark
    );
    poolFloor.position.set(0, L.plinthH - 0.02 * S, L.poolCenterZ);
    animGroup.add(poolFloor);

    const waterPool = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(L.poolW + 0.12 * S, 0.12 * S, L.poolD + 0.10 * S, 0.06 * S, 2, 2.5),
        matWater
    ));
    waterPool.position.set(0, L.poolY, L.poolCenterZ);
    animGroup.add(waterPool);

    // Grassy/mossy side banks framing the plunge pool
    for (const [sideTag, sx, bw, bz] of [['l', 1, 1.18 * S, 0.78 * S], ['r', -1, 1.24 * S, 0.68 * S]]) {
        const bank = markNamedPart(makeMesh(
            `pool_bank_${sideTag}`,
            makeRoundedBox(bw, 0.34 * S, 2.55 * S, 0.12 * S, 2, 2.35, 0.90),
            matMoss
        ));
        bank.position.set(sx * (L.plinthW * 0.5 - bw * 0.5 - 0.10 * S), L.plinthH + 0.12 * S, bz);
        animGroup.add(bank);
    }

    // Front spillway lip stones
    for (const [bi, bx, bz, rw, rh, rd] of [
        [1, -1.25 * S, L.plinthD * 0.39, 0.88 * S, 0.30 * S, 0.54 * S],
        [2, 1.18 * S, L.plinthD * 0.38, 0.92 * S, 0.32 * S, 0.56 * S],
        [3, -0.58 * S, L.plinthD * 0.42, 0.52 * S, 0.22 * S, 0.42 * S],
        [4, 0.54 * S, L.plinthD * 0.41, 0.48 * S, 0.24 * S, 0.44 * S]
    ]) {
        const rimRock = makeMesh(`pool_rim_stone_${bi}`, makeRoundedBox(rw, rh, rd, 0.08 * S, 2, 2.3), matStone);
        rimRock.position.set(bx, L.plinthH + rh * 0.42, bz);
        rimRock.rotation.y = (rand() - 0.5) * 0.28;
        animGroup.add(rimRock);
    }

    // 2. Sculpted Multi-Tier Cliff Massing (Front + Back 3/4 Detailed)
    const cliffCore = markNamedPart(makeMesh(
        'cliff_core_mass',
        makeRoundedBox(L.cliffW * 0.76, L.cliffH * 0.88, L.cliffD * 0.84, 0.24 * S, 2, 2.3, 0.88),
        matStoneDark
    ));
    cliffCore.position.set(0, L.plinthH + L.cliffH * 0.42, L.cliffCenterZ - 0.12 * S);
    animGroup.add(cliffCore);

    // Sculpted chiseled basalt cliff shoulders using makeImplicitBlob + makeFaceted
    const leftCliffGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: [0.95 * S, L.cliffH * 0.50, 0.82 * S] },
        { op: 'add', pos: [0.22 * S, -L.cliffH * 0.24, 0.36 * S], r: [0.68 * S, 0.76 * S, 0.62 * S] },
        { op: 'add', pos: [-0.26 * S, L.cliffH * 0.26, -0.18 * S], r: [0.74 * S, 0.62 * S, 0.66 * S] },
        { op: 'sub', pos: [-0.45 * S, -0.10 * S, 0.45 * S], r: 0.42 * S }
    ], { resolution: 16, blend: 0.22, noiseAmp: 0.035, seed: 11 })));
    const cliffShoulderL = markNamedPart(makeMesh('cliff_shoulder_l', leftCliffGeo, matStone));
    cliffShoulderL.position.set(1.26 * S, L.plinthH + L.cliffH * 0.48, L.cliffCenterZ + 0.08 * S);
    animGroup.add(cliffShoulderL);

    const rightCliffGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: [1.02 * S, L.cliffH * 0.52, 0.86 * S] },
        { op: 'add', pos: [-0.24 * S, -L.cliffH * 0.22, 0.34 * S], r: [0.72 * S, 0.78 * S, 0.64 * S] },
        { op: 'add', pos: [0.18 * S, L.cliffH * 0.28, -0.16 * S], r: [0.76 * S, 0.58 * S, 0.68 * S] },
        { op: 'sub', pos: [0.52 * S, 0.05 * S, 0.42 * S], r: 0.38 * S }
    ], { resolution: 16, blend: 0.22, noiseAmp: 0.035, seed: 29 })));
    const cliffShoulderR = markNamedPart(makeMesh('cliff_shoulder_r', rightCliffGeo, matStone));
    cliffShoulderR.position.set(-1.32 * S, L.plinthH + L.cliffH * 0.50, L.cliffCenterZ + 0.04 * S);
    animGroup.add(cliffShoulderR);

    // Mid-height rock shelf on +X side to split the secondary cascade
    const midShelf = markNamedPart(makeMesh(
        'cliff_mid_shelf',
        makeRoundedBox(1.18 * S, 0.42 * S, 0.96 * S, 0.12 * S, 2, 2.35, 0.92),
        matStone
    ));
    midShelf.position.set(0.92 * S, L.plinthH + L.cliffH * 0.50, L.lipZ + 0.06 * S);
    midShelf.rotation.z = -0.08;
    animGroup.add(midShelf);

    const midShelfMoss = makeMesh(
        'cliff_mid_shelf_moss',
        makeRoundedBox(1.06 * S, 0.14 * S, 0.84 * S, 0.06 * S, 2, 2.3),
        matMoss
    );
    midShelfMoss.position.set(0.94 * S, L.plinthH + L.cliffH * 0.50 + 0.20 * S, L.lipZ + 0.06 * S);
    midShelfMoss.rotation.z = -0.08;
    animGroup.add(midShelfMoss);

    // Upper cliff mossy crowns flanking the upper river channel
    const crownL = markNamedPart(makeMesh(
        'cliff_crown_l',
        makeRoundedBox(1.48 * S, 0.36 * S, 1.72 * S, 0.12 * S, 2, 2.3, 0.92),
        matMoss
    ));
    crownL.position.set(1.24 * S, L.cliffTopY - 0.08 * S, L.cliffCenterZ + 0.02 * S);
    animGroup.add(crownL);

    const crownR = markNamedPart(makeMesh(
        'cliff_crown_r',
        makeRoundedBox(1.56 * S, 0.42 * S, 1.78 * S, 0.12 * S, 2, 2.3, 0.92),
        matMoss
    ));
    crownR.position.set(-1.30 * S, L.cliffTopY - 0.04 * S, L.cliffCenterZ - 0.02 * S);
    animGroup.add(crownR);

    // Back-3/4 sculpted strata buttresses so rear view is rich and intentional
    for (const [bi, bx, bh, bd] of [
        [1, -0.78 * S, L.cliffH * 0.66, 0.86 * S],
        [2, 0.14 * S, L.cliffH * 0.78, 0.94 * S],
        [3, 0.96 * S, L.cliffH * 0.58, 0.80 * S]
    ]) {
        const rearStrata = makeMesh(
            `cliff_rear_buttress_${bi}`,
            makeRoundedBox(1.12 * S, bh, bd, 0.14 * S, 2, 2.35, 0.86),
            bi === 2 ? matStone : matStoneDark
        );
        rearStrata.position.set(bx, L.plinthH + bh * 0.48, -L.plinthD * 0.36);
        rearStrata.rotation.y = (rand() - 0.5) * 0.16;
        animGroup.add(rearStrata);
    }

    // Upper river channel feeding the waterfall lip
    const upperStream = markNamedPart(makeMesh(
        'upper_river_channel',
        makeRoundedBox(L.fallW + 0.18 * S, 0.18 * S, 1.76 * S, 0.06 * S, 2, 2.4),
        matWater
    ));
    upperStream.position.set(-0.08 * S, L.cliffTopY - 0.22 * S, L.cliffCenterZ + 0.06 * S);
    animGroup.add(upperStream);

    // 3. Cascading Waterfall Ribbons & Churning Foam Plume
    const mainFallPts = [
        [-0.08 * S, L.cliffTopY - 0.20 * S, L.lipZ - 0.36 * S],
        [-0.08 * S, L.cliffTopY - 0.24 * S, L.lipZ + 0.06 * S],
        [-0.08 * S, L.plinthH + L.cliffH * 0.68, L.lipZ + 0.38 * S],
        [-0.08 * S, L.plinthH + L.cliffH * 0.34, L.lipZ + 0.52 * S],
        [-0.08 * S, L.poolY - 0.06 * S, L.lipZ + 0.60 * S]
    ];
    const mainFallRadii = [0.085 * S, 0.092 * S, 0.102 * S, 0.112 * S, 0.124 * S];
    const mainFallMesh = markNamedPart(makeMesh(
        'water_curtain_main',
        makeTaperedTube(mainFallPts, mainFallRadii, 22, 10, {
            profile: 'ribbon', aspect: 6.4, normalHint: [1, 0, 0], capEnds: true
        }),
        matWaterFall
    ));
    animGroup.add(mainFallMesh);

    // Crisp white foam streak lines riding the outer face of the main fall
    for (const [fi, fxOff, rStreak] of [[1, -0.32 * S, 0.036 * S], [2, 0.22 * S, 0.032 * S]]) {
        const streakPts = mainFallPts.map(([px, py, pz], idx) => [
            px + fxOff,
            py - (idx === 0 ? 0.02 * S : 0),
            pz + 0.085 * S
        ]);
        const streak = makeMesh(
            `water_foam_streak_${fi}`,
            makeTaperedTube(streakPts, [rStreak * 0.7, rStreak, rStreak * 1.15, rStreak * 1.05, rStreak * 1.3], 18, 8, {
                profile: 'ribbon', aspect: 2.2, normalHint: [1, 0, 0], capEnds: true
            }),
            matFoam
        );
        animGroup.add(streak);
    }

    // Asymmetric secondary split cascade tumbling off midShelf (+X side)
    const sideFallPts = [
        [0.44 * S, L.cliffTopY - 0.26 * S, L.lipZ - 0.10 * S],
        [0.64 * S, L.plinthH + L.cliffH * 0.64, L.lipZ + 0.14 * S],
        [0.84 * S, L.plinthH + L.cliffH * 0.50 + 0.16 * S, L.lipZ + 0.24 * S],
        [0.92 * S, L.plinthH + L.cliffH * 0.24, L.lipZ + 0.44 * S],
        [0.94 * S, L.poolY - 0.06 * S, L.lipZ + 0.54 * S]
    ];
    const sideFallMesh = markNamedPart(makeMesh(
        'water_curtain_side',
        makeTaperedTube(sideFallPts, [0.055 * S, 0.062 * S, 0.068 * S, 0.072 * S, 0.082 * S], 18, 8, {
            profile: 'ribbon', aspect: 3.4, normalHint: [1, 0, 0], capEnds: true
        }),
        matWaterFall
    ));
    animGroup.add(sideFallMesh);

    // Churning plunge-pool foam clouds & lip crest foam
    const foamConfigs = [
        ['plunge_foam_main_c', -0.08 * S, L.poolY + 0.06 * S, L.lipZ + 0.62 * S, 0.36 * S, 1.85, 0.58, 1.12],
        ['plunge_foam_main_l', 0.48 * S, L.poolY + 0.04 * S, L.lipZ + 0.68 * S, 0.28 * S, 1.35, 0.52, 1.05],
        ['plunge_foam_main_r', -0.66 * S, L.poolY + 0.04 * S, L.lipZ + 0.66 * S, 0.30 * S, 1.40, 0.54, 1.08],
        ['plunge_foam_side', 0.94 * S, L.poolY + 0.05 * S, L.lipZ + 0.56 * S, 0.26 * S, 1.30, 0.55, 1.04],
        ['crest_foam_lip', -0.08 * S, L.cliffTopY - 0.20 * S, L.lipZ + 0.04 * S, 0.22 * S, 2.85, 0.42, 0.82],
        ['shelf_foam_splash', 0.84 * S, L.plinthH + L.cliffH * 0.50 + 0.20 * S, L.lipZ + 0.26 * S, 0.18 * S, 1.50, 0.48, 0.90]
    ];
    for (const [fName, fx, fy, fz, rFoam, sx, sy, sz] of foamConfigs) {
        const fMesh = makeMesh(fName, makeSmoothBlob(rFoam, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz }), matFoam);
        fMesh.position.set(fx, fy, fz);
        animGroup.add(fMesh);
    }

    // 4. Localized Bioluminescent Grotto Crystals (<= 10% accent rule, visible day & glowing night)
    const crystalCoords = [
        [0.44 * S, L.poolY + 0.14 * S, L.lipZ + 0.10 * S, 0.11 * S, 0.44 * S, 0.22, -0.18],
        [0.56 * S, L.poolY + 0.10 * S, L.lipZ + 0.18 * S, 0.08 * S, 0.30 * S, -0.14, -0.32],
        [-0.78 * S, L.poolY + 0.12 * S, L.lipZ + 0.22 * S, 0.09 * S, 0.34 * S, 0.18, 0.26]
    ];
    for (let ci = 0; ci < crystalCoords.length; ci++) {
        const [cx, cy, cz, rCrys, hCrys, rx, rz] = crystalCoords[ci];
        const crysGeo = makeFaceted(makeRoundedBox(rCrys * 1.6, hCrys, rCrys * 1.6, rCrys * 0.28, 1, 2.6, 0.45));
        const crysMesh = makeMesh(`grotto_crystal_${ci + 1}`, crysGeo, matGlow);
        crysMesh.position.set(cx, cy, cz);
        crysMesh.rotation.set(rx, ci * 0.9, rz);
        animGroup.add(crysMesh);
    }

    // 5. Hero Branching Tree with Cloud-Puff Vinyl Canopies on Upper Right (-X) Cliff
    const heroTree = makeBranchingTree('cliff_hero_tree', matBark, {
        trunkHeight: 1.55 * S, baseRadius: 0.20 * S, rootFlare: 1.65, branchCount: 4, subBranches: 1, lean: 0.08, seed: 42
    });
    heroTree.group.position.set(-1.38 * S, L.cliffTopY + 0.10 * S, L.cliffCenterZ - 0.06 * S);
    const canopyPuffs = [
        [0, 1.65 * S, 0, 0.68 * S, 1.25, 0.76, 1.15, matFoliage],
        [-0.44 * S, 1.42 * S, 0.22 * S, 0.50 * S, 1.18, 0.74, 1.12, matFoliageAlt],
        [0.42 * S, 1.38 * S, -0.18 * S, 0.48 * S, 1.16, 0.72, 1.10, matFoliage],
        [0.06 * S, 2.02 * S, -0.06 * S, 0.44 * S, 1.14, 0.78, 1.12, matFoliageAlt]
    ];
    for (let pi = 0; pi < canopyPuffs.length; pi++) {
        const [px, py, pz, rPuff, sx, sy, sz, pMat] = canopyPuffs[pi];
        const puff = makeMesh(`tree_canopy_puff_${pi + 1}`, makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 50 + pi }), pMat);
        puff.position.set(px, py, pz);
        heroTree.group.add(puff);
    }
    markNamedPart(heroTree.group);
    animGroup.add(heroTree.group);

    // Secondary mossy shrubs & grounded understory fern clumps (front + back)
    const bushCoords = [
        [1.56 * S, L.plinthH + 0.34 * S, 1.28 * S, 0.34 * S, matFoliage],
        [-1.72 * S, L.plinthH + 0.34 * S, 1.05 * S, 0.38 * S, matFoliageAlt],
        [1.18 * S, L.cliffTopY + 0.18 * S, L.cliffCenterZ - 0.54 * S, 0.36 * S, matFoliage],
        [-0.56 * S, L.plinthH + L.cliffH * 0.62, -L.plinthD * 0.36, 0.32 * S, matFoliageAlt]
    ];
    for (let bi = 0; bi < bushCoords.length; bi++) {
        const [bx, by, bz, rBush, bMat] = bushCoords[bi];
        const bush = makeMesh(`diorama_shrub_${bi + 1}`, makeSmoothBlob(rBush, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.24, scaleY: 0.78, scaleZ: 1.14, seed: 70 + bi }), bMat);
        bush.position.set(bx, by, bz);
        animGroup.add(bush);
    }

    const fernCoords = [
        [1.68 * S, L.plinthH + 0.24 * S, 0.35 * S],
        [-1.64 * S, L.plinthH + 0.24 * S, 0.42 * S],
        [1.36 * S, L.cliffTopY + 0.08 * S, L.cliffCenterZ + 0.42 * S],
        [-1.42 * S, L.cliffTopY + 0.14 * S, L.cliffCenterZ + 0.48 * S],
        [0.42 * S, L.plinthH + 0.20 * S, -L.plinthD * 0.42]
    ];
    for (let fi = 0; fi < fernCoords.length; fi++) {
        const [fx, fy, fz] = fernCoords[fi];
        const clump = makeGroundFoliageClump(`understory_fern_${fi + 1}`, matFern, {
            blades: 5, width: 0.34 * S, height: 0.38 * S, tiltDeg: 28
        });
        clump.position.set(fx, fy, fz);
        clump.rotation.y = fi * 1.15;
        animGroup.add(clump);
    }

    // River stepping boulders inside the plunge pool
    for (const [si, sx, sz, rStone] of [[1, -0.92 * S, 1.18 * S, 0.26 * S], [2, 1.02 * S, 1.34 * S, 0.22 * S], [3, 0.22 * S, 1.48 * S, 0.18 * S]]) {
        const boulder = makeMesh(`river_boulder_${si}`, makeSmoothBlob(rStone, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.32, scaleY: 0.62, scaleZ: 1.14, seed: 90 + si }), matStone);
        boulder.position.set(sx, L.poolY + 0.02 * S, sz);
        animGroup.add(boulder);
    }

    // 6. Optional Structure Assembly: Arched Timber Footbridge, Trail Sign & Stone Lantern Shrine
    if (hasUpperPoolAndBridge) {
        const bridgeZ = 1.62 * S;
        const bridgeSpan = 2.68 * S;
        const deckBaseY = L.plinthH + 0.26 * S;
        const archRise = 0.24 * S;

        // Curved twin bridge stringers
        for (const [sTag, dz] of [['f', 0.34 * S], ['b', -0.34 * S]]) {
            const beamPts = [
                [-bridgeSpan * 0.52, deckBaseY - 0.08 * S, bridgeZ + dz],
                [-bridgeSpan * 0.26, deckBaseY + archRise * 0.72, bridgeZ + dz],
                [0, deckBaseY + archRise, bridgeZ + dz],
                [bridgeSpan * 0.26, deckBaseY + archRise * 0.72, bridgeZ + dz],
                [bridgeSpan * 0.52, deckBaseY - 0.08 * S, bridgeZ + dz]
            ];
            const stringer = makeMesh(
                `bridge_stringer_${sTag}`,
                makeTaperedTube(beamPts, 0.065 * S, 14, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true }),
                matBark
            );
            animGroup.add(stringer);
        }

        // Individual arched timber deck planks with subtle organic micro-tilt
        const plankCount = 7;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.08 * S, 0.88 * S, 0.02 * S, 1, 2.5));
        for (let pi = 0; pi < plankCount; pi++) {
            const u = (pi / (plankCount - 1)) * 2 - 1;
            const px = u * (bridgeSpan * 0.44);
            const py = deckBaseY + archRise * (1 - u * u) + 0.05 * S;
            const slopeZ = -2 * archRise * u / (bridgeSpan * 0.44);
            const plank = makeMesh(`bridge_plank_${pi + 1}`, plankGeo, matTimber);
            plank.position.set(px, py, bridgeZ);
            plank.rotation.z = Math.atan(slopeZ) + (rand() - 0.5) * 0.03;
            animGroup.add(plank);
        }
        plankGeo.dispose();

        // 4 chunky corner posts + handrails + iron post caps (physically bridged)
        const postGeo = makeRoundedBox(0.14 * S, 0.78 * S, 0.14 * S, 0.025 * S, 1, 2.5);
        const capGeo = makeRoundedBox(0.18 * S, 0.07 * S, 0.18 * S, 0.02 * S, 1, 2.5);
        const postX = bridgeSpan * 0.46;
        for (const [zTag, dz] of [['f', 0.40 * S], ['b', -0.40 * S]]) {
            const pLeft = [-postX, deckBaseY + 0.56 * S, bridgeZ + dz];
            const pRight = [postX, deckBaseY + 0.56 * S, bridgeZ + dz];
            for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
                const post = makeMesh(`bridge_post_${xTag}_${zTag}`, postGeo, matBark);
                post.position.set(sx * postX, deckBaseY + 0.24 * S, bridgeZ + dz);
                const cap = makeMesh(`bridge_post_cap_${xTag}_${zTag}`, capGeo, matIron);
                cap.position.set(sx * postX, deckBaseY + 0.65 * S, bridgeZ + dz);
                animGroup.add(post, cap);
            }
            makeStrutBetween(`bridge_rail_top_${zTag}`, pLeft, pRight, 0.038 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`bridge_rail_mid_${zTag}`, [pLeft[0], pLeft[1] - 0.24 * S, pLeft[2]], [pRight[0], pRight[1] - 0.24 * S, pRight[2]], 0.026 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }
        postGeo.dispose();
        capGeo.dispose();

        // Carved Wooden Trail Marker with 512px Motif Decal
        const signX = 1.88 * S;
        const signZ = 1.66 * S;
        const signPost = makeMesh('trail_sign_post', makeRoundedBox(0.12 * S, 0.92 * S, 0.12 * S, 0.02 * S, 1, 2.5), matBark);
        signPost.position.set(signX, L.plinthH + 0.58 * S, signZ);
        const signBoard = markNamedPart(makeMesh('trail_sign_board', makeRoundedBox(0.56 * S, 0.42 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, L.plinthH + 0.88 * S, signZ + 0.07 * S);
        animGroup.add(signPost, signBoard);

        const plaqueMat = makeCanvasDecal('mat_wf_trail_plaque', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.bark, primaryColor: '#E8C56E', accentColor: pal.fall
            });
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('FALLS', w * 0.5, h * 0.52, w * 0.72);
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.10 });
        mountSurfaceDecal('trail_sign_plaque_decal', signBoard, plaqueMat, [0.46 * S, 0.34 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Upper-Left (+X) Stone Lantern Shrine (Asymmetric Counterweight to Hero Tree)
        const lanX = 1.34 * S;
        const lanZ = L.cliffCenterZ + 0.10 * S;
        const lanBaseY = L.cliffTopY + 0.06 * S;
        const lanPlinth = makeMesh('shrine_lantern_plinth', makeRoundedBox(0.56 * S, 0.16 * S, 0.56 * S, 0.04 * S, 2, 2.4), matStone);
        lanPlinth.position.set(lanX, lanBaseY + 0.06 * S, lanZ);
        const lanShaft = makeMesh('shrine_lantern_shaft', makeRoundedBox(0.28 * S, 0.52 * S, 0.28 * S, 0.04 * S, 2, 2.4, 0.86), matStone);
        lanShaft.position.set(lanX, lanBaseY + 0.36 * S, lanZ);
        const lanBox = markNamedPart(makeMesh('shrine_lantern_box', makeRecessedPanel(0.42 * S, 0.36 * S, 0.42 * S, 0.07 * S, 0.08 * S, 0.015 * S), matStone));
        lanBox.position.set(lanX, lanBaseY + 0.76 * S, lanZ);
        const lanCore = makeMesh('shrine_lantern_core', makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5), matGlow, false);
        lanCore.position.set(lanX, lanBaseY + 0.76 * S, lanZ + 0.02 * S);
        const lanRoof = makeMesh('shrine_lantern_roof', makeFlaredRoof(0.68 * S, 0.26 * S, 0.68 * S, 0.08 * S, 0.04 * S, { ridgeAxis: 'x' }), matStoneDark);
        lanRoof.position.set(lanX, lanBaseY + 0.92 * S, lanZ);
        const lanFinial = makeMesh('shrine_lantern_finial', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.3 }), matIron);
        lanFinial.position.set(lanX, lanBaseY + 1.20 * S, lanZ);
        animGroup.add(lanPlinth, lanShaft, lanBox, lanCore, lanRoof, lanFinial);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.26 * S, L.plinthD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.cliffTopY, L.cliffCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthBase, waterPool], { name: 'col_waterfall_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([cliffCore, cliffShoulderL, cliffShoulderR], { name: 'col_waterfall_cliff', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroTree.group, { name: 'col_waterfall_tree', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}