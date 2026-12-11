// Asset: hot_spring_fox_den_rock | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi geothermal hot spring boulder with carved fox den, bamboo kakehi spout, optional mini shrine torii/lantern, and dwarf crest tree.

export const meta = {
    id: 'hot_spring_fox_den_rock',
    name: 'Hot Spring Fox Den Rock',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_landmark', 'water_basin', 'night_glow', 'equippable_sockets'],
    sceneTags: ['rock', 'hot_spring', 'onsen', 'fox_den', 'shrine', 'nature', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_onsen', options: ['autumn_onsen', 'winter_snow', 'mossy_spring'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasShrineDetails: { type: 'boolean', group: 'structure', default: true },
        hasTreeAndSteam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Autumn Onsen Den',
            values: { colorway: 'autumn_onsen', accentColor: '', rockHeight: 1.0, hasShrineDetails: true, hasTreeAndSteam: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Mossy Burrow',
            values: { colorway: 'mossy_spring', accentColor: '', rockHeight: 0.8, hasShrineDetails: false, hasTreeAndSteam: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crag Hot Spring',
            values: { colorway: 'autumn_onsen', accentColor: '', rockHeight: 1.25, hasShrineDetails: true, hasTreeAndSteam: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Snowy Lantern Onsen',
            values: { colorway: 'winter_snow', accentColor: '#FF9E2C', rockHeight: 1.05, hasShrineDetails: true, hasTreeAndSteam: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Spring Cascade',
            values: { colorway: 'mossy_spring', accentColor: '#00E5FF', rockHeight: 0.9, hasShrineDetails: false, hasTreeAndSteam: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['kitsune_spirit_fox', 'stone_onsen_lantern', 'wooden_bath_bucket_set', 'red_maple_bonsai_rock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_onsen', 'winter_snow', 'mossy_spring'], 'autumn_onsen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.8, 1.25, 1.0);
    const hasShrineDetails = options.hasShrineDetails !== undefined ? Boolean(options.hasShrineDetails) : true;
    const hasTreeAndSteam = options.hasTreeAndSteam !== undefined ? Boolean(options.hasTreeAndSteam) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, hasShrineDetails, hasTreeAndSteam, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        autumn_onsen: {
            rock: '#727982', rockDark: '#4D535C', soil: '#6D543E', moss: '#5C9142',
            foliageA: '#D95338', foliageB: '#EE8F34', water: '#58C4C6', waterGlow: '#7AF2EC',
            shrine: '#C93B3B', bark: '#6E4726', bamboo: '#7EA34B', nest: '#C89B54', glow: '#FF9E2C'
        },
        winter_snow: {
            rock: '#6C7582', rockDark: '#48505C', soil: '#5C5753', moss: '#EEF5FB',
            foliageA: '#2E6F40', foliageB: '#DCEBF5', water: '#4EC2D8', waterGlow: '#82F0FF',
            shrine: '#C93B3B', bark: '#5A3E2A', bamboo: '#6B8C4A', nest: '#C29A5B', glow: '#FFAE3B'
        },
        mossy_spring: {
            rock: '#788284', rockDark: '#4E585A', soil: '#6A563C', moss: '#56A846',
            foliageA: '#469B4A', foliageB: '#7EC850', water: '#4BC6B8', waterGlow: '#66F5E0',
            shrine: '#C9423B', bark: '#734B2B', bamboo: '#74AD44', nest: '#C9A258', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_onsen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rockHeight,
        hasShrineDetails,
        hasTreeAndSteam,
        plinthW: 3.15 * S,
        plinthH: 0.24 * S,
        plinthD: 2.55 * S,
        rockBaseY: 0.16 * S,
        rockPeakY: 1.82 * rockHeight * S,
        denCenterX: -0.46 * S,
        denCenterY: 0.56 * S,
        denFrontZ: 0.64 * S,
        poolCenterX: 0.62 * S,
        poolCenterZ: 0.34 * S,
        poolWaterY: 0.44 * S,
        rPool: 0.62 * S,
        toriiX: -0.52 * S,
        toriiY: (1.28 * rockHeight + 0.14) * S,
        toriiZ: 0.34 * S,
        lanternX: 1.18 * S,
        lanternY: 0.24 * S,
        lanternZ: 0.78 * S,
        treeX: -0.92 * S,
        treeY: (1.16 * rockHeight + 0.14) * S,
        treeZ: -0.44 * S
    });

    const matRock = makeMat('mat_den_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_den_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.91, metalness: 0.02, microKind: 'stone'
    });
    const matSoil = makeMat('mat_den_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matMoss = makeMat('mat_den_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matFoliageA = makeMat('mat_den_foliage_a', 'primary_surface', {
        color: pal.foliageA, roughness: 0.76, metalness: 0.02
    });
    const matFoliageB = makeMat('mat_den_foliage_b', 'secondary_trim', {
        color: pal.foliageB, roughness: 0.74, metalness: 0.02
    });
    const matBark = makeMat('mat_den_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matBamboo = makeMat('mat_den_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.52, metalness: 0.04
    });
    const matShrine = makeMat('mat_den_shrine_red', 'cloth_accent', {
        color: pal.shrine, roughness: 0.44, metalness: 0.06
    });
    const matNest = makeMat('mat_den_nest', 'cloth_accent', {
        color: pal.nest, roughness: 0.84, metalness: 0.01, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_den_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_onsen_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.86,
        emissive: pal.waterGlow, emissiveIntensity: nightMode ? 0.52 : 0.14,
        dayEmissive: pal.waterGlow, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.waterGlow, nightEmissiveIntensity: 0.52
    });
    registerMaterialEffect(matWater, { scrollUV: [0.03, 0.02], pulseHz: 0.45, pulseAmpRange: [0.88, 1.12] });

    const matGlow = makeMat('mat_den_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSteam = makeMat('mat_onsen_steam', 'secondary_trim', {
        color: '#F4F9FC', roughness: 0.46, metalness: 0.0, transparent: true, opacity: 0.70, depthWrite: false
    });
    const matFern = makeMat('mat_den_fern', 'primary_surface', {
        color: '#FFFFFF', roughness: 0.78, metalness: 0.01,
        map: makeFoliageAlphaTexture('fern_frond', { size: 128, seed: 19, baseColor: '#2E6F40', tipColor: pal.moss }),
        alphaTest: 0.35, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_onsen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_den_rock) matByName.mat_den_rock.color.set(p.rock);
        if (matByName.mat_den_rock_dark) matByName.mat_den_rock_dark.color.set(p.rockDark);
        if (matByName.mat_den_soil) matByName.mat_den_soil.color.set(p.soil);
        if (matByName.mat_den_moss) matByName.mat_den_moss.color.set(p.moss);
        if (matByName.mat_den_foliage_a) matByName.mat_den_foliage_a.color.set(p.foliageA);
        if (matByName.mat_den_foliage_b) matByName.mat_den_foliage_b.color.set(p.foliageB);
        if (matByName.mat_den_shrine_red) matByName.mat_den_shrine_red.color.set(p.shrine);
        if (matByName.mat_onsen_water) {
            matByName.mat_onsen_water.color.set(p.water);
            setDayEmissive(matByName.mat_onsen_water, p.waterGlow, 0.14);
            setNightEmissive(matByName.mat_onsen_water, p.waterGlow, 0.52);
        }
        if (matByName.mat_den_lantern_glow) {
            matByName.mat_den_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_den_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_den_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Earth & Stone Diorama Plinth
    const plinth = markNamedPart(makeMesh(
        'den_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4, 0.94),
        matSoil
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopCap = makeMesh(
        'den_plinth_moss_cap',
        makeRoundedBox(L.plinthW - 0.12 * S, 0.08 * S, L.plinthD - 0.12 * S, 0.04 * S, 2, 2.45),
        matMoss
    );
    plinthTopCap.position.set(0, L.plinthH + 0.01 * S, 0);
    animGroup.add(plinthTopCap);

    // 2. Main Sculpted Fox Den & Hot Spring Crag (Implicit Blob with Carved Den & Pool)
    const rockGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [-0.42 * S, 0.72 * rockHeight * S, -0.18 * S], rx: 0.96 * S, ry: 0.78 * rockHeight * S, rz: 0.84 * S },
        { op: 'add', pos: [-0.56 * S, 1.24 * rockHeight * S, -0.26 * S], rx: 0.68 * S, ry: 0.52 * rockHeight * S, rz: 0.62 * S },
        { op: 'add', pos: [0.28 * S, 0.88 * rockHeight * S, -0.44 * S], rx: 0.74 * S, ry: 0.68 * rockHeight * S, rz: 0.58 * S },
        { op: 'add', pos: [0.68 * S, 0.42 * S, 0.18 * S], rx: 0.84 * S, ry: 0.36 * S, rz: 0.76 * S },
        { op: 'add', pos: [-0.94 * S, 0.46 * S, 0.32 * S], rx: 0.48 * S, ry: 0.42 * S, rz: 0.46 * S },
        { op: 'add', pos: [-0.46 * S, 0.92 * rockHeight * S, 0.42 * S], rx: 0.58 * S, ry: 0.28 * S, rz: 0.42 * S },
        { op: 'sub', a: [L.denCenterX, 0.46 * S, 0.92 * S], b: [L.denCenterX, 0.48 * S, 0.06 * S], r: 0.38 * S },
        { op: 'sub', pos: [L.poolCenterX, 0.62 * S, L.poolCenterZ], rx: L.rPool * 0.92, ry: 0.30 * S, rz: L.rPool * 0.84 }
    ], { resolution: 26, blend: 0.22 * S, noiseAmp: 0.035 * S, noiseFreq: 2.3, creaseAO: 0.42, seed: 42 }), 0.14);

    const rockMain = markNamedPart(makeMesh('fox_den_rock_main', rockGeo, matRock));
    rockMain.position.set(0, L.rockBaseY, 0);
    animGroup.add(rockMain);

    // 3. Fox Den Interior Cavern Backing, Warm Cozy Nest & Ember Stones
    const denBack = makeMesh(
        'den_interior_cavern',
        makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.85, seed: 7 }),
        matRockDark
    );
    denBack.position.set(L.denCenterX, 0.50 * S, 0.14 * S);
    animGroup.add(denBack);

    const nestPts = [
        [0, 0], [0.24 * S, 0.01 * S], [0.30 * S, 0.07 * S], [0.26 * S, 0.12 * S],
        [0.18 * S, 0.09 * S], [0.09 * S, 0.05 * S], [0, 0.04 * S]
    ];
    const denNest = markNamedPart(makeMesh('fox_den_nest_bed', makeLatheProfile(nestPts, 14), matNest));
    denNest.position.set(L.denCenterX, L.plinthH + 0.03 * S, 0.44 * S);
    animGroup.add(denNest);

    const denEmber = makeMesh('den_warm_hearth_stone', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.14, seed: 11 }), matGlow, false);
    denEmber.position.set(L.denCenterX + 0.12 * S, L.plinthH + 0.11 * S, 0.32 * S);
    animGroup.add(denEmber);

    // 4. Geothermal Hot Spring Pool Bed, Water Surface & Ring of Rim Stones
    const poolBed = makeMesh(
        'onsen_pool_bed',
        makeLatheProfile([[0, 0], [L.rPool * 0.94, 0], [L.rPool * 0.98, 0.06 * S], [0, 0.06 * S]], 18),
        matRockDark
    );
    poolBed.position.set(L.poolCenterX, L.poolWaterY - 0.11 * S, L.poolCenterZ);
    animGroup.add(poolBed);

    const waterSurface = markNamedPart(makeMesh(
        'onsen_water_pool',
        makeLatheProfile([[0, 0], [L.rPool * 0.92, 0], [L.rPool * 0.90, 0.04 * S], [0, 0.04 * S]], 20),
        matWater, false
    ));
    waterSurface.position.set(L.poolCenterX, L.poolWaterY, L.poolCenterZ);
    animGroup.add(waterSurface);

    const rimAngles = [-0.25, 0.32, 0.95, 1.58, 2.24, 2.86, 3.55];
    for (let i = 0; i < rimAngles.length; i++) {
        const ang = rimAngles[i];
        const rDist = L.rPool * (0.94 + (i % 2) * 0.08);
        const rStone = (0.14 + (i % 3) * 0.035) * S;
        const stGeo = makeSmoothBlob(rStone, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 20 + i * 5 });
        const stMesh = makeMesh(`onsen_rim_stone_${i + 1}`, stGeo, i % 2 === 0 ? matRock : matRockDark);
        stMesh.position.set(
            L.poolCenterX + Math.cos(ang) * rDist,
            L.poolWaterY + 0.03 * S,
            L.poolCenterZ + Math.sin(ang) * rDist * 0.90
        );
        stMesh.rotation.set((rand() - 0.5) * 0.12, ang + 0.4, (rand() - 0.5) * 0.12);
        animGroup.add(stMesh);
    }

    // 5. Hero Asymmetric Bamboo Kakehi Water Spout & Pouring Stream
    const spoutStart = [0.76 * S, 0.96 * S, -0.34 * S];
    const spoutEnd = [0.74 * S, 0.78 * S, 0.16 * S];
    const bambooSpout = markNamedPart(makeMesh(
        'kakehi_bamboo_spout',
        makeTaperedTube([spoutStart, [0.75 * S, 0.88 * S, -0.08 * S], spoutEnd], [0.052 * S, 0.048 * S, 0.044 * S], 10, 10),
        matBamboo
    ));
    animGroup.add(bambooSpout);

    for (const [si, sx] of [[1, 0.64 * S], [2, 0.84 * S]]) {
        makeStrutBetween(`kakehi_post_${si}`, [sx, L.plinthH + 0.06 * S, -0.02 * S], [0.75 * S, 0.87 * S, -0.02 * S], 0.028 * S, matBark, { parent: animGroup, embed: 0.03 * S });
    }
    const lashRing = makeMesh(
        'kakehi_twine_lashing',
        makeRoundedBox(0.13 * S, 0.11 * S, 0.08 * S, 0.025 * S, 1, 2.4),
        matNest
    );
    lashRing.position.set(0.75 * S, 0.86 * S, -0.02 * S);
    animGroup.add(lashRing);

    const waterArcPts = [
        [0.74 * S, 0.77 * S, 0.15 * S],
        [0.72 * S, 0.71 * S, 0.24 * S],
        [0.70 * S, 0.59 * S, 0.30 * S],
        [0.68 * S, L.poolWaterY + 0.01 * S, 0.34 * S]
    ];
    const waterStream = makeMesh(
        'onsen_water_stream',
        makeTaperedTube(waterArcPts, [0.024 * S, 0.028 * S, 0.032 * S, 0.042 * S], 10, 8),
        matWater, false
    );
    animGroup.add(waterStream);

    const splashPts = [
        [0, 0], [0.11 * S, 0], [0.14 * S, 0.025 * S], [0.10 * S, 0.04 * S], [0.04 * S, 0.02 * S], [0, 0.015 * S]
    ];
    const splashRing = makeMesh('onsen_splash_foam', makeLatheProfile(splashPts, 14), matSteam, false);
    splashRing.position.set(0.68 * S, L.poolWaterY + 0.025 * S, 0.34 * S);
    animGroup.add(splashRing);

    // 6. Moss Cushions, Stepping Stones & Rear 3/4 Strata Boulders
    const mossPads = [
        [-0.86 * S, 0.94 * rockHeight * S, 0.12 * S, 0.28 * S, 0.12 * S, 0.26 * S],
        [0.24 * S, 1.38 * rockHeight * S, -0.38 * S, 0.34 * S, 0.13 * S, 0.28 * S],
        [-0.34 * S, 1.54 * rockHeight * S, -0.22 * S, 0.38 * S, 0.14 * S, 0.34 * S]
    ];
    for (let i = 0; i < mossPads.length; i++) {
        const [mx, my, mz, sx, sy, sz] = mossPads[i];
        const mGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 50 + i * 7 });
        const mMesh = makeMesh(`rock_moss_cushion_${i + 1}`, mGeo, matMoss);
        mMesh.position.set(mx, my, mz);
        animGroup.add(mMesh);
    }

    const stepCoords = [
        [-0.50 * S, 1.02 * S, 0.22 * S],
        [-0.08 * S, 1.04 * S, 0.19 * S],
        [0.32 * S, 1.00 * S, 0.18 * S]
    ];
    for (let i = 0; i < stepCoords.length; i++) {
        const [sx, sz, rSt] = stepCoords[i];
        const sMesh = makeMesh(
            `den_step_stone_${i + 1}`,
            makeRoundedBox(rSt * 1.9, 0.08 * S, rSt * 1.5, 0.03 * S, 2, 2.4),
            matRockDark
        );
        sMesh.position.set(sx, L.plinthH + 0.05 * S, sz);
        sMesh.rotation.y = (i - 1) * 0.22;
        animGroup.add(sMesh);
    }

    const rearBoulders = [
        [-0.78 * S, 0.42 * S, -0.84 * S, 0.36 * S, 0.32 * S, 0.30 * S],
        [0.12 * S, 0.46 * S, -0.92 * S, 0.42 * S, 0.36 * S, 0.32 * S],
        [0.92 * S, 0.40 * S, -0.76 * S, 0.38 * S, 0.34 * S, 0.32 * S]
    ];
    for (let i = 0; i < rearBoulders.length; i++) {
        const [bx, by, bz, rx, ry, rz] = rearBoulders[i];
        const bGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 81 + i * 11 });
        const bMesh = makeMesh(`rear_strata_boulder_${i + 1}`, bGeo, i === 1 ? matRock : matRockDark);
        bMesh.position.set(bx, by, bz);
        animGroup.add(bMesh);
    }

    // Grounded Perimeter Ferns
    const fernSpots = [
        [-1.18 * S, 0.72 * S, 0.4],
        [1.16 * S, -0.46 * S, -0.6],
        [-0.18 * S, -1.04 * S, 2.6]
    ];
    for (let i = 0; i < fernSpots.length; i++) {
        const [fx, fz, fyRot] = fernSpots[i];
        const fern = makeGroundFoliageClump(`den_fern_clump_${i + 1}`, matFern, {
            blades: 6, width: 0.34 * S, height: 0.28 * S, tiltDeg: 34
        });
        fern.position.set(fx, L.plinthH + 0.02 * S, fz);
        fern.rotation.y = fyRot;
        animGroup.add(fern);
    }

    // 7. Structure Knob A: Mini Fox Shrine Torii, Stone Lantern & Wooden Onsen Bucket
    if (L.hasShrineDetails) {
        const toriiSpan = 0.46 * S;
        const toriiH = 0.56 * S;
        for (const sgn of [-1, 1]) {
            const pil = makeMesh(
                `shrine_torii_pillar_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.075 * S, toriiH, 0.075 * S, 0.02 * S, 1, 2.5, 0.92),
                matShrine
            );
            pil.position.set(L.toriiX + sgn * toriiSpan * 0.5, L.toriiY + toriiH * 0.44, L.toriiZ);
            animGroup.add(pil);
        }
        const nuki = makeMesh(
            'shrine_torii_nuki',
            makeRoundedBox(toriiSpan + 0.24 * S, 0.065 * S, 0.065 * S, 0.015 * S, 1, 2.5),
            matShrine
        );
        nuki.position.set(L.toriiX, L.toriiY + toriiH * 0.74, L.toriiZ);
        animGroup.add(nuki);

        const kasagi = markNamedPart(makeMesh(
            'shrine_torii_kasagi',
            bakeConvexEdgeHighlight(makeRoundedBox(toriiSpan + 0.38 * S, 0.095 * S, 0.12 * S, 0.025 * S, 2, 2.4, 1.06)),
            matRockDark
        ));
        kasagi.position.set(L.toriiX, L.toriiY + toriiH * 0.92, L.toriiZ);
        animGroup.add(kasagi);

        const plaqueHost = makeMesh(
            'shrine_torii_plaque',
            makeRoundedBox(0.16 * S, 0.18 * S, 0.05 * S, 0.012 * S, 1, 2.5),
            matRockDark
        );
        plaqueHost.position.set(L.toriiX, L.toriiY + toriiH * 0.82, L.toriiZ + 0.03 * S);
        animGroup.add(plaqueHost);

        const crestMat = makeCanvasDecal('mat_shrine_fox_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: '#2B2420', primaryColor: '#E8B84B', accentColor: pal.shrine
            });
        }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22 });
        mountSurfaceDecal('shrine_plaque_crest', plaqueHost, crestMat, [0.13 * S, 0.15 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Stone Onsen Lantern (Ishidoro) strictly inside front-right plinth
        const lanBase = makeMesh('stone_lantern_base', makeRoundedBox(0.28 * S, 0.09 * S, 0.28 * S, 0.025 * S, 1, 2.4), matRock);
        lanBase.position.set(L.lanternX, L.lanternY + 0.045 * S, L.lanternZ);
        const lanPost = makeMesh('stone_lantern_post', makeRoundedBox(0.11 * S, 0.24 * S, 0.11 * S, 0.02 * S, 1, 2.4, 0.90), matRock);
        lanPost.position.set(L.lanternX, L.lanternY + 0.19 * S, L.lanternZ);
        const lanDeck = makeMesh('stone_lantern_deck', makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.02 * S, 1, 2.4), matRockDark);
        lanDeck.position.set(L.lanternX, L.lanternY + 0.33 * S, L.lanternZ);
        const lanCore = markNamedPart(makeMesh('stone_lantern_firebox', makeRoundedBox(0.14 * S, 0.15 * S, 0.14 * S, 0.02 * S, 1, 2.5), matGlow, false));
        lanCore.position.set(L.lanternX, L.lanternY + 0.43 * S, L.lanternZ);
        const lanCapPts = [
            [0, 0], [0.19 * S, 0], [0.17 * S, 0.04 * S], [0.09 * S, 0.11 * S], [0.035 * S, 0.15 * S], [0, 0.17 * S]
        ];
        const lanCap = makeMesh('stone_lantern_cap', makeLatheProfile(lanCapPts, 6), matRock);
        lanCap.position.set(L.lanternX, L.lanternY + 0.50 * S, L.lanternZ);
        animGroup.add(lanBase, lanPost, lanDeck, lanCore, lanCap);

        // Wooden Onsen Bucket (Oke) resting on flat pool rock shelf
        const bucketPts = [
            [0, 0], [0.105 * S, 0], [0.125 * S, 0.14 * S], [0.105 * S, 0.14 * S], [0.09 * S, 0.03 * S], [0, 0.03 * S]
        ];
        const bucket = markNamedPart(makeMesh('onsen_wooden_bucket', makeLatheProfile(bucketPts, 14), matBark));
        bucket.position.set(1.12 * S, L.poolWaterY + 0.06 * S, 0.22 * S);
        const hoopGeo = makeLatheProfile([[0.112 * S, 0], [0.120 * S, 0], [0.122 * S, 0.018 * S], [0.114 * S, 0.018 * S]], 14);
        const hoop = makeMesh('onsen_bucket_hoop', hoopGeo, matBrass);
        hoop.position.set(1.12 * S, L.poolWaterY + 0.12 * S, 0.22 * S);
        animGroup.add(bucket, hoop);
    }

    // 8. Structure Knob B: Dwarf Crest Tree & Rising Geothermal Steam Curls
    if (L.hasTreeAndSteam) {
        const treeRes = makeBranchingTree('crest_dwarf_tree', matBark, {
            trunkHeight: 0.72 * S, baseRadius: 0.095 * S, rootFlare: 1.55,
            branchCount: 3, subBranches: 1, lean: 0.16, seed: 31
        });
        treeRes.group.position.set(L.treeX, L.treeY - 0.08 * S, L.treeZ);
        markNamedPart(treeRes.group);
        animGroup.add(treeRes.group);

        const canopyOffsets = [
            [0.0, 0.76 * S, 0.0, 0.34 * S, 0.22 * S, 0.32 * S, matFoliageA],
            [0.24 * S, 0.64 * S, 0.16 * S, 0.26 * S, 0.18 * S, 0.25 * S, matFoliageB],
            [-0.22 * S, 0.62 * S, -0.14 * S, 0.25 * S, 0.17 * S, 0.24 * S, matFoliageA],
            [0.06 * S, 0.90 * S, -0.06 * S, 0.22 * S, 0.16 * S, 0.22 * S, matFoliageB]
        ];
        for (let i = 0; i < canopyOffsets.length; i++) {
            const [cx, cy, cz, rx, ry, rz, cMat] = canopyOffsets[i];
            const puffGeo = makeSmoothBlob(1.0, { wSeg: 12, hSeg: 9, amp: 0.11, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 91 + i * 7 });
            const puff = makeMesh(`crest_tree_canopy_${i + 1}`, puffGeo, cMat);
            puff.position.set(L.treeX + cx, L.treeY - 0.08 * S + cy, L.treeZ + cz);
            animGroup.add(puff);
        }

        const steamConfigs = [
            { x: L.poolCenterX - 0.14 * S, z: L.poolCenterZ - 0.06 * S, h: 0.68 * S, r: 0.055 * S },
            { x: L.poolCenterX + 0.18 * S, z: L.poolCenterZ + 0.10 * S, h: 0.56 * S, r: 0.048 * S },
            { x: L.poolCenterX + 0.02 * S, z: L.poolCenterZ + 0.22 * S, h: 0.48 * S, r: 0.042 * S }
        ];
        for (let i = 0; i < steamConfigs.length; i++) {
            const sc = steamConfigs[i];
            const stPts = [
                [sc.x, L.poolWaterY + 0.06 * S, sc.z],
                [sc.x + 0.07 * S, L.poolWaterY + sc.h * 0.36, sc.z - 0.05 * S],
                [sc.x - 0.06 * S, L.poolWaterY + sc.h * 0.72, sc.z + 0.06 * S],
                [sc.x + 0.03 * S, L.poolWaterY + sc.h, sc.z - 0.02 * S]
            ];
            const stGeo = makeTaperedTube(stPts, [sc.r * 0.55, sc.r * 1.1, sc.r * 0.9, sc.r * 0.25], 12, 8);
            const stMesh = makeMesh(`onsen_steam_curl_${i + 1}`, stGeo, matSteam, false);
            stMesh.userData.allowFloat = true;
            animGroup.add(stMesh);
        }
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.denCenterX, L.plinthH + 0.04 * S, 0.86 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [-0.34 * S, L.rockPeakY * 0.92, -0.22 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('pool_center', animGroup, [L.poolCenterX, L.poolWaterY + 0.04 * S, L.poolCenterZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(plinth, { name: 'col_den_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rockMain, { name: 'col_den_rock_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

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