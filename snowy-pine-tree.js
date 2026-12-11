// Asset: snowy_pine_tree | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'snowy_pine_tree',
    name: 'Snowy Pine Tree',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_landmark', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'pine', 'snow', 'winter', 'arctic', 'conifer', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_frost', options: ['alpine_frost', 'nordic_spruce', 'aurora_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.0, max: 7.0, step: 0.5 },
        canopyTiers: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasLanternAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alpine Frost Pine', values: { colorway: 'alpine_frost', accentColor: '', trunkHeight: 5.4, canopyTiers: 4, foliageSpread: 1.0, hasLanternAndRocks: true, nightMode: false } },
        compact_min: { label: 'Young Snow Sapling', values: { colorway: 'alpine_frost', accentColor: '', trunkHeight: 4.0, canopyTiers: 3, foliageSpread: 0.85, hasLanternAndRocks: false, nightMode: false } },
        grand_max: { label: 'Grand Nordic Spruce', values: { colorway: 'nordic_spruce', accentColor: '', trunkHeight: 7.0, canopyTiers: 5, foliageSpread: 1.2, hasLanternAndRocks: true, nightMode: false } },
        night_or_state: { label: 'Aurora Trail Lantern', values: { colorway: 'aurora_pine', accentColor: '#00E5FF', trunkHeight: 5.4, canopyTiers: 4, foliageSpread: 1.05, hasLanternAndRocks: true, nightMode: true } },
        alt_silhouette: { label: 'Slender Timber Spire', values: { colorway: 'nordic_spruce', accentColor: '#FF9E2C', trunkHeight: 6.0, canopyTiers: 5, foliageSpread: 0.85, hasLanternAndRocks: false, nightMode: false } }
    },
    relatedAssets: ['frozen_boulder_cluster', 'nordic_timber_cabin', 'snow_covered_signpost', 'aurora_ice_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight, makeBranchingTree,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_frost', 'nordic_spruce', 'aurora_pine'], 'alpine_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 4.0, 7.0, 5.4);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const hasLanternAndRocks = options.hasLanternAndRocks !== undefined ? Boolean(options.hasLanternAndRocks) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopyTiers, foliageSpread, hasLanternAndRocks, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway, season: 'winter'
    });

    const PALETTES = {
        alpine_frost: { pine: '#2E6F40', pineDeep: '#205231', snow: '#EEF5FB', bark: '#6E4726', stone: '#7A828E', glow: '#FF9E2C' },
        nordic_spruce: { pine: '#245942', pineDeep: '#193F31', snow: '#F3F7FC', bark: '#5C3A21', stone: '#68717D', glow: '#FFAE38' },
        aurora_pine: { pine: '#23635C', pineDeep: '#174544', snow: '#E6F4FF', bark: '#5B4032', stone: '#6C7A8C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_frost;
    const glowHex = resolveHex(accentColor, pal.glow);
    const S = trunkHeight / 5.4;

    const L = strictLayout({
        S,
        trunkHeight,
        canopyTiers,
        foliageSpread,
        hasLanternAndRocks,
        plinthH: 0.28 * S,
        rPlinth: (1.58 * foliageSpread + 0.18) * S,
        snowMoundH: 0.18 * S,
        rTrunkBase: 0.28 * S,
        trunkCoreH: trunkHeight * 0.68,
        canopyStartY: 0.28 * S + trunkHeight * 0.24,
        canopySpanH: trunkHeight * 0.68,
        rCanopyBase: 1.56 * foliageSpread * S,
        apexTopY: 0.28 * S + trunkHeight * 0.96
    });

    const matBark = makeMat('mat_pine_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matPine = makeMat('mat_pine_needles', 'primary_surface', { color: pal.pine, roughness: 0.72, metalness: 0.02, aoBottom: 0.64, aoTop: 1.04 });
    const matPineDeep = makeMat('mat_pine_underbough', 'primary_surface', { color: pal.pineDeep, roughness: 0.78, metalness: 0.02, aoBottom: 0.56, aoTop: 0.96 });
    const matSnow = makeMat('mat_pine_snow', 'secondary_trim', { color: pal.snow, roughness: 0.86, metalness: 0.02, aoMode: 'cool', aoBottom: 0.78, aoTop: 1.06 });
    const matStone = makeMat('mat_pine_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matCone = makeMat('mat_pine_cone', 'wood_natural', { color: '#8C5A32', roughness: 0.66, metalness: 0.03 });
    const matBrass = makeMat('mat_pine_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_pine_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.55, hdrMetalness: 0.85 });
    const matIce = makeMat('mat_pine_ice', 'glass_clear', { color: '#B8E8FF', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.74, depthWrite: false });
    const matGlow = makeMat('mat_pine_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pine_needles) matByName.mat_pine_needles.color.set(p.pine);
        if (matByName.mat_pine_underbough) matByName.mat_pine_underbough.color.set(p.pineDeep);
        if (matByName.mat_pine_snow) matByName.mat_pine_snow.color.set(p.snow);
        if (matByName.mat_pine_bark) matByName.mat_pine_bark.color.set(p.bark);
        if (matByName.mat_pine_stone) matByName.mat_pine_stone.color.set(p.stone);
        if (matByName.mat_pine_lantern_glow) {
            matByName.mat_pine_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pine_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_pine_lantern_glow, g, 1.55);
        }
    });

    const plinthGroup = makeGroup('pine_plinth_group');
    animGroup.add(plinthGroup);

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.18],
        [L.rPlinth * 0.98, L.plinthH * 0.76],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(18, 12));
    const plinthMesh = markNamedPart(makeMesh('pine_diorama_plinth', plinthGeo, matStone));
    plinthGroup.add(plinthMesh);

    const snowMoundGeo = makeSmoothBlob(L.rPlinth * 0.88, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(9, 7), amp: 0.05, freq: 2.2,
        scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: seed + 11
    });
    const snowMound = markNamedPart(makeMesh('pine_snow_mound', snowMoundGeo, matSnow));
    snowMound.position.set(0, L.plinthH - 0.02 * S, 0);
    plinthGroup.add(snowMound);

    const trunkGroup = makeGroup('pine_trunk_group');
    animGroup.add(trunkGroup);

    const treeData = makeBranchingTree('pine_bark_trunk', matBark, {
        trunkHeight: L.trunkCoreH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.6,
        branchCount: 5,
        subBranches: 1,
        lean: 0.035,
        seed: seed + 3
    });
    treeData.group.position.set(0, L.plinthH - 0.04 * S, 0);
    markNamedPart(treeData.trunkMesh);
    trunkGroup.add(treeData.group);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
        const ang = (rIdx / 4) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.28;
        const rLen = L.rTrunkBase * (2.25 + rand() * 0.45);
        const rootPts = [
            [Math.cos(ang) * L.rTrunkBase * 0.45, L.plinthH + 0.36 * S, Math.sin(ang) * L.rTrunkBase * 0.45],
            [Math.cos(ang) * rLen * 0.58, L.plinthH + 0.16 * S, Math.sin(ang) * rLen * 0.58],
            [Math.cos(ang) * rLen, L.plinthH - 0.04 * S, Math.sin(ang) * rLen]
        ];
        const rootGeo = makeTaperedTube(rootPts, [L.rTrunkBase * 0.46, L.rTrunkBase * 0.30, L.rTrunkBase * 0.14], lodSeg(8, 6), lodSeg(8, 6));
        trunkGroup.add(makeMesh(`pine_buttress_root_${rIdx + 1}`, rootGeo, matBark));
    }

    const canopyGroup = makeGroup('pine_canopy_group');
    animGroup.add(canopyGroup);

    const coneGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0.03 * S],
        [0.072 * S, 0.10 * S],
        [0.056 * S, 0.18 * S],
        [0.022 * S, 0.22 * S],
        [0, 0.23 * S]
    ], lodSeg(8, 6));
    const icicleGeo = makeLatheProfile([
        [0, -0.22 * S],
        [0.014 * S, -0.14 * S],
        [0.034 * S, -0.03 * S],
        [0.042 * S, 0.02 * S],
        [0, 0.03 * S]
    ], lodSeg(7, 6));

    const tierStepY = L.canopySpanH / (L.canopyTiers + 0.35);
    let tier0Y = L.canopyStartY;
    let rTier0 = L.rCanopyBase;

    for (let t = 0; t < L.canopyTiers; t++) {
        const u = L.canopyTiers > 1 ? t / (L.canopyTiers - 1) : 0;
        const rTier = L.rCanopyBase * (1 - u * 0.62);
        const hTier = tierStepY * (1.38 - u * 0.14);
        const yBase = L.canopyStartY + t * tierStepY * 0.88;
        if (t === 0) { tier0Y = yBase; rTier0 = rTier; }

        const skirtGeo = makeLatheProfile([
            [0, 0],
            [rTier * 0.88, 0.02 * S],
            [rTier, hTier * 0.16],
            [rTier * 0.90, hTier * 0.36],
            [rTier * 0.56, hTier * 0.74],
            [rTier * 0.22, hTier],
            [0, hTier]
        ], lodSeg(14, 10));
        const skirt = markNamedPart(makeMesh(`pine_tier_skirt_${t + 1}`, skirtGeo, t % 2 === 0 ? matPine : matPineDeep));
        skirt.position.set(0, yBase, 0);
        canopyGroup.add(skirt);

        const snowCapGeo = makeLatheProfile([
            [0, hTier * 0.26],
            [rTier * 0.96, hTier * 0.22],
            [rTier * 1.02, hTier * 0.30],
            [rTier * 0.82, hTier * 0.54],
            [rTier * 0.44, hTier * 0.84],
            [rTier * 0.16, hTier * 1.03],
            [0, hTier * 1.05]
        ], lodSeg(14, 10));
        const snowCap = markNamedPart(makeMesh(`pine_tier_snowcap_${t + 1}`, snowCapGeo, matSnow));
        snowCap.position.set(0, yBase + 0.02 * S, 0);
        canopyGroup.add(snowCap);

        const puffCount = t < L.canopyTiers - 1 ? 5 : 4;
        const rotOffset = t * 0.64;
        const boughPuffGeo = makeSmoothBlob(rTier * 0.38, {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.10, freq: 2.4,
            scaleX: 1.15, scaleY: 0.68, scaleZ: 1.15, seed: seed + 30 + t
        });
        const snowPuffGeo = makeSmoothBlob(rTier * 0.33, {
            wSeg: lodSeg(9, 7), hSeg: lodSeg(7, 6), amp: 0.09, freq: 2.2,
            scaleX: 1.12, scaleY: 0.52, scaleZ: 1.12, seed: seed + 60 + t
        });

        for (let p = 0; p < puffCount; p++) {
            const ang = rotOffset + (p / puffCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
            const rDist = rTier * 0.68;
            const px = Math.cos(ang) * rDist;
            const pz = Math.sin(ang) * rDist;
            const bough = makeMesh(`pine_bough_puff_${t + 1}_${p + 1}`, boughPuffGeo, matPine);
            bough.position.set(px, yBase + hTier * 0.18, pz);
            bough.rotation.set((rand() - 0.5) * 0.12, -ang, (rand() - 0.5) * 0.12);
            canopyGroup.add(bough);

            const snowPuff = makeMesh(`pine_snow_drift_${t + 1}_${p + 1}`, snowPuffGeo, matSnow);
            snowPuff.position.set(px * 0.96, yBase + hTier * 0.34, pz * 0.96);
            snowPuff.rotation.set((rand() - 0.5) * 0.10, -ang + 0.3, (rand() - 0.5) * 0.10);
            canopyGroup.add(snowPuff);

            if (t <= 1 && p % 2 === 0) {
                const cone = makeMesh(`pine_cone_${t + 1}_${p + 1}`, coneGeo, matCone);
                cone.position.set(px * 1.04, yBase + hTier * 0.03, pz * 1.04);
                cone.rotation.set(Math.PI + (rand() - 0.5) * 0.25, ang, (rand() - 0.5) * 0.2);
                canopyGroup.add(cone);
            }
            if (t === 0) {
                const icicle = makeMesh(`pine_icicle_${p + 1}`, icicleGeo, matIce, false);
                icicle.position.set(px * 1.08, yBase + hTier * 0.14, pz * 1.08);
                canopyGroup.add(icicle);
            }
        }
        boughPuffGeo.dispose();
        snowPuffGeo.dispose();
    }
    coneGeo.dispose();
    icicleGeo.dispose();

    const apexBaseY = L.canopyStartY + (L.canopyTiers - 1) * tierStepY * 0.88 + tierStepY * 0.82;
    const apexH = Math.max(0.68 * S, L.apexTopY - apexBaseY);
    const apexGeo = makeLatheProfile([
        [0, 0],
        [0.36 * foliageSpread * S, 0.06 * S],
        [0.24 * foliageSpread * S, apexH * 0.48],
        [0.09 * foliageSpread * S, apexH * 0.88],
        [0, apexH]
    ], lodSeg(12, 8));
    const apexMesh = markNamedPart(makeMesh('pine_crown_spire', apexGeo, matPine));
    apexMesh.position.set(0, apexBaseY, 0);
    canopyGroup.add(apexMesh);

    const apexSnowGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: seed + 91 });
    const apexSnow = markNamedPart(makeMesh('pine_crown_snow_tuft', apexSnowGeo, matSnow));
    apexSnow.position.set(0, apexBaseY + apexH * 0.86, 0);
    canopyGroup.add(apexSnow);

    const backRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], r: 0.26 * S },
        { op: 'add', pos: [0.18 * S, 0.12 * S, 0.08 * S], r: 0.18 * S }
    ], { resolution: 12, blend: 0.16, noiseAmp: 0.025, seed: seed + 101 })));
    const backRock = makeMesh('pine_rear_boulder', backRockGeo, matStone);
    backRock.position.set(-0.32 * S, L.plinthH - 0.04 * S, -L.rPlinth * 0.56);
    backRock.rotation.y = 0.7;
    plinthGroup.add(backRock);

    const backSnowGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1, seed: seed + 104 });
    const backSnow = makeMesh('pine_rear_boulder_snow', backSnowGeo, matSnow);
    backSnow.position.set(-0.30 * S, L.plinthH + 0.24 * S, -L.rPlinth * 0.55);
    plinthGroup.add(backSnow);

    if (L.hasLanternAndRocks) {
        const hookY = L.plinthH + L.trunkHeight * 0.23;
        const hookEndX = L.rTrunkBase + 0.56 * S;
        const hookEndZ = 0.34 * S;
        const hookGeo = makeTaperedTube([
            [L.rTrunkBase * 0.45, hookY - 0.08 * S, 0.06 * S],
            [L.rTrunkBase + 0.28 * S, hookY + 0.05 * S, 0.18 * S],
            [hookEndX, hookY + 0.02 * S, hookEndZ]
        ], [0.068 * S, 0.048 * S, 0.032 * S], 10, 8);
        trunkGroup.add(markNamedPart(makeMesh('pine_lantern_bough_arm', hookGeo, matBark)));

        const lanternTopY = hookY - 0.22 * S;
        makeStrutBetween('pine_lantern_chain', [hookEndX - 0.02 * S, hookY + 0.02 * S, hookEndZ], [hookEndX - 0.02 * S, lanternTopY + 0.04 * S, hookEndZ], 0.014 * S, matIron, { parent: trunkGroup, embed: 0.02 * S });

        const lanX = hookEndX - 0.02 * S;
        const lanZ = hookEndZ;
        const lanH = 0.34 * S;
        const lanCoreY = lanternTopY - lanH * 0.5;

        const lanCap = makeMesh('pine_lantern_cap', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.13 * S, 0.06 * S], [0.05 * S, 0.12 * S], [0, 0.14 * S]
        ], 10)), matBrass);
        lanCap.position.set(lanX, lanternTopY - 0.02 * S, lanZ);

        const lanBase = makeMesh('pine_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.015 * S, 1, 2.5)), matBrass);
        lanBase.position.set(lanX, lanternTopY - lanH - 0.02 * S, lanZ);

        const lanCore = markNamedPart(makeMesh('pine_lantern_core', makeRoundedBox(0.16 * S, lanH * 0.84, 0.16 * S, 0.025 * S, 1, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanCoreY, lanZ);
        trunkGroup.add(lanCap, lanBase, lanCore);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`pine_lantern_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [lanX + sx * 0.095 * S, lanternTopY - 0.01 * S, lanZ + sz * 0.095 * S],
                    [lanX + sx * 0.095 * S, lanternTopY - lanH - 0.01 * S, lanZ + sz * 0.095 * S],
                    0.012 * S, matIron, { parent: trunkGroup, embed: 0.015 * S });
            }
        }

        const rockX = -Math.min(L.rPlinth * 0.56, 0.92 * S);
        const rockZ = Math.min(L.rPlinth * 0.44, 0.72 * S);
        const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.22 * S, 0], r: 0.30 * S },
            { op: 'add', pos: [-0.20 * S, 0.14 * S, 0.10 * S], r: 0.20 * S },
            { op: 'add', pos: [0.16 * S, 0.12 * S, -0.08 * S], r: 0.17 * S }
        ], { resolution: 14, blend: 0.16, noiseAmp: 0.03, seed: seed + 121 })));
        const heroRock = markNamedPart(makeMesh('pine_front_boulder', heroRockGeo, matStone));
        heroRock.position.set(rockX, L.plinthH - 0.04 * S, rockZ);
        plinthGroup.add(heroRock);

        const rockSnowGeo = makeSmoothBlob(0.20 * S, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.15, seed: seed + 125 });
        const rockSnow = makeMesh('pine_front_boulder_snow', rockSnowGeo, matSnow);
        rockSnow.position.set(rockX + 0.02 * S, L.plinthH + 0.34 * S, rockZ);
        plinthGroup.add(rockSnow);

        const postX = Math.min(L.rPlinth * 0.48, 0.78 * S);
        const postZ = Math.min(L.rPlinth * 0.54, 0.84 * S);
        const markerPost = makeMesh('pine_trail_post', makeRoundedBox(0.11 * S, 0.74 * S, 0.11 * S, 0.02 * S, 1, 2.5), matBark);
        markerPost.position.set(postX, L.plinthH + 0.34 * S, postZ);
        markerPost.rotation.z = -0.05;
        const markerBoard = markNamedPart(makeMesh('pine_trail_plaque', makeRoundedBox(0.46 * S, 0.28 * S, 0.08 * S, 0.018 * S, 2, 2.5), matBark));
        markerBoard.position.set(postX, L.plinthH + 0.56 * S, postZ + 0.04 * S);
        markerBoard.rotation.set(0, -0.22, -0.04);
        plinthGroup.add(markerPost, markerBoard);

        const plaqueMat = makeCanvasDecal('mat_pine_trail_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5B3A21';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.save();
            ctx2d.translate(w * 0.28, h * 0.5);
            ctx2d.strokeStyle = '#EEF5FB';
            ctx2d.lineWidth = 12;
            ctx2d.lineCap = 'round';
            for (let k = 0; k < 6; k++) {
                const a = (k * Math.PI) / 3;
                ctx2d.beginPath();
                ctx2d.moveTo(0, 0);
                ctx2d.lineTo(Math.cos(a) * 62, Math.sin(a) * 62);
                ctx2d.stroke();
            }
            ctx2d.restore();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('NORTH', w * 0.46, h * 0.40, w * 0.46);
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('PASS 01', w * 0.46, h * 0.66, w * 0.46);
        }, { width: 512, height: 256, roughness: 0.48, metalness: 0.10 });
        mountSurfaceDecal('pine_trail_decal', markerBoard, plaqueMat, [0.40 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: plinthGroup });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, apexBaseY + apexH + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('canopy_perch', animGroup, [-rTier0 * 0.58, tier0Y + 0.16 * S, rTier0 * 0.42], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_pine_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkGroup, { name: 'col_pine_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_pine_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}