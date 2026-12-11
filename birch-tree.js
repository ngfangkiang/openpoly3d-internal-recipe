// Asset: birch_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi silver birch tree with flared branching bark trunk, dark lenticel bands, layered cloud-puff canopy, hanging forest lantern, and diorama plinth.

export const meta = {
    id: 'birch_tree',
    name: 'Silver Birch Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hero_tree', 'seasonal_foliage', 'diorama_plinth', 'night_fireflies'],
    sceneTags: ['tree', 'birch', 'nature', 'forest', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'autumn_gold', options: ['spring_lime', 'summer_emerald', 'autumn_gold', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.2, step: 0.4 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasForestFloorCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Gold Birch', values: { season: 'autumn_gold', accentColor: '', trunkHeight: 4.8, foliageSpread: 1.0, hasForestFloorCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Spring Sapling', values: { season: 'spring_lime', accentColor: '', trunkHeight: 3.8, foliageSpread: 0.85, hasForestFloorCluster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Summer Canopy Giant', values: { season: 'summer_emerald', accentColor: '', trunkHeight: 6.2, foliageSpread: 1.25, hasForestFloorCluster: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Firefly Lantern Birch', values: { season: 'autumn_gold', accentColor: '#FFB84D', trunkHeight: 5.0, foliageSpread: 1.05, hasForestFloorCluster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Winter Frost Birch', values: { season: 'winter_frost', accentColor: '#7CE8FF', trunkHeight: 5.4, foliageSpread: 0.80, hasForestFloorCluster: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_forest_boulder', 'wooden_trail_signpost', 'cozy_camp_lantern', 'wild_mushroom_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeTaperedTube, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_lime', 'summer_emerald', 'autumn_gold', 'winter_frost'], 'autumn_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.8, 6.2, 4.8);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const hasForestFloorCluster = options.hasForestFloorCluster !== undefined ? Boolean(options.hasForestFloorCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, hasForestFloorCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_lime: {
            bark: '#F0ECE3', barkDark: '#3A3836',
            leafMain: '#7CC64E', leafLight: '#A8E063', leafDeep: '#4C913A',
            grass: '#5DAE49', soil: '#6D4F38', stone: '#7C858F',
            mushroom: '#D64A3E', glow: '#FFE066'
        },
        summer_emerald: {
            bark: '#F3EFE7', barkDark: '#353433',
            leafMain: '#4D9E4A', leafLight: '#76C25C', leafDeep: '#2E6F3C',
            grass: '#4F9A41', soil: '#684B35', stone: '#757E88',
            mushroom: '#D9533F', glow: '#FFBE42'
        },
        autumn_gold: {
            bark: '#F4EFE6', barkDark: '#363331',
            leafMain: '#E8A838', leafLight: '#F6CC5B', leafDeep: '#C97828',
            grass: '#7B9842', soil: '#6A4B34', stone: '#7A818A',
            mushroom: '#C93B3B', glow: '#FF9E2C'
        },
        winter_frost: {
            bark: '#EDF2F6', barkDark: '#3B424C',
            leafMain: '#DCE9F2', leafLight: '#F2F8FC', leafDeep: '#A6C2D6',
            grass: '#CFE0EC', soil: '#5E626B', stone: '#7A8694',
            mushroom: '#6B9AC4', glow: '#7CE8FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.autumn_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.24 * S,
        grassCapH: 0.08 * S,
        plinthTopY: 0.30 * S,
        rPlinthBot: 1.62 * S,
        rPlinthTop: 1.46 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.24 * S,
        foliageSpread,
        rCrown: 0.92 * S * foliageSpread,
        lanternBranchY: trunkHeight * 0.44 * S,
        lanternX: 0.72 * S,
        lanternZ: 0.34 * S,
        lanternHookY: trunkHeight * 0.44 * S - 0.06 * S,
        rLantern: 0.14 * S
    });

    const matSoil = makeMat('mat_birch_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm', aoBottom: 0.56
    });
    const matGrass = makeMat('mat_birch_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02, aoMode: 'warm', aoBottom: 0.68
    });
    const matBark = makeMat('mat_birch_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.66
    });
    const matBarkDark = makeMat('mat_birch_bark_dark', 'wood_natural', {
        color: pal.barkDark, roughness: 0.84, metalness: 0.02, microKind: 'bark', aoBottom: 0.58
    });
    const matWoodSign = makeMat('mat_birch_wood_sign', 'wood_natural', {
        color: '#8C5E36', roughness: 0.74, metalness: 0.02
    });
    const matLeafMain = makeMat('mat_birch_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.76, metalness: 0.02, aoMode: 'warm', aoBottom: 0.66
    });
    const matLeafLight = makeMat('mat_birch_leaf_light', 'primary_surface', {
        color: pal.leafLight, roughness: 0.72, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72
    });
    const matLeafDeep = makeMat('mat_birch_leaf_deep', 'secondary_trim', {
        color: pal.leafDeep, roughness: 0.80, metalness: 0.02, aoMode: 'warm', aoBottom: 0.60
    });
    const matStone = makeMat('mat_birch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', aoBottom: 0.58
    });
    const matMushroomCap = makeMat('mat_birch_mushroom_cap', 'secondary_trim', {
        color: pal.mushroom, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matMushroomStem = makeMat('mat_birch_mushroom_stem', 'organic_skin', {
        color: '#F3E8D4', roughness: 0.62, metalness: 0.02
    });
    const matBrass = makeMat('mat_birch_brass', 'metal_hardware', {
        color: '#C89B46', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_birch_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_birch_glass', 'glass_clear', {
        color: '#DDF3FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_birch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 19, baseColor: pal.grass, tipColor: pal.leafLight
    });
    const matGrassTuft = makeMat('mat_birch_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.80, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.autumn_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_birch_soil) matByName.mat_birch_soil.color.set(p.soil);
        if (matByName.mat_birch_grass) matByName.mat_birch_grass.color.set(p.grass);
        if (matByName.mat_birch_bark) matByName.mat_birch_bark.color.set(p.bark);
        if (matByName.mat_birch_bark_dark) matByName.mat_birch_bark_dark.color.set(p.barkDark);
        if (matByName.mat_birch_leaf_main) matByName.mat_birch_leaf_main.color.set(p.leafMain);
        if (matByName.mat_birch_leaf_light) matByName.mat_birch_leaf_light.color.set(p.leafLight);
        if (matByName.mat_birch_leaf_deep) matByName.mat_birch_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_birch_stone) matByName.mat_birch_stone.color.set(p.stone);
        if (matByName.mat_birch_mushroom_cap) matByName.mat_birch_mushroom_cap.color.set(p.mushroom);
        if (matByName.mat_birch_glow) {
            matByName.mat_birch_glow.color.set(g);
            setDayEmissive(matByName.mat_birch_glow, g, 0.24);
            setNightEmissive(matByName.mat_birch_glow, g, 1.55);
        }
    });

    // 1. Chunky Miniature Diorama Plinth (Soil Base + Stepped Mossy Grass Cap)
    const plinthBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBot * 0.94, 0],
        [L.rPlinthBot, 0.04 * S],
        [L.rPlinthBot * 0.99, L.plinthH * 0.72],
        [L.rPlinthTop + 0.02 * S, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthBase = markNamedPart(makeMesh('birch_plinth_soil', plinthBaseGeo, matSoil));
    animGroup.add(plinthBase);

    const grassCapGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rPlinthTop - 0.03 * S, L.plinthH - 0.01 * S],
        [L.rPlinthTop + 0.05 * S, L.plinthH + L.grassCapH * 0.35],
        [L.rPlinthTop, L.plinthH + L.grassCapH * 0.85],
        [L.rPlinthTop * 0.82, L.plinthTopY],
        [0, L.plinthTopY + 0.03 * S]
    ], 24);
    const grassCap = markNamedPart(makeMesh('birch_plinth_grass', grassCapGeo, matGrass));
    animGroup.add(grassCap);

    // 2. Branching Silver Birch Trunk + Flared Basal Bark Collar + Surface Roots
    const tree = makeBranchingTree('birch_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.03,
        seed: 42
    });
    tree.group.position.set(0, L.plinthTopY - 0.04 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Dark rugged basal bark collar hugging the flared birch root base
    const collarGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rTrunkBase * 1.56, -0.02 * S],
        [L.rTrunkBase * 1.48, 0.14 * S],
        [L.rTrunkBase * 1.24, 0.34 * S],
        [L.rTrunkBase * 1.06, 0.52 * S],
        [0, 0.52 * S]
    ], 16);
    const basalCollar = markNamedPart(makeMesh('birch_basal_bark_collar', collarGeo, matBarkDark));
    tree.group.add(basalCollar);

    // 4 sculpted flared surface roots radiating into the grassy plinth
    const rootAngles = [0.35, 1.85, 3.45, 5.10];
    for (const [ri, rAng] of rootAngles.entries()) {
        const cA = Math.cos(rAng), sA = Math.sin(rAng);
        const rootLen = (0.58 + (ri % 2) * 0.14) * S;
        const rootGeo = makeTaperedTube([
            [cA * L.rTrunkBase * 0.65, 0.24 * S, sA * L.rTrunkBase * 0.65],
            [cA * (L.rTrunkBase * 1.35), 0.13 * S, sA * (L.rTrunkBase * 1.35)],
            [cA * (L.rTrunkBase + rootLen * 0.72), 0.05 * S, sA * (L.rTrunkBase + rootLen * 0.72)],
            [cA * (L.rTrunkBase + rootLen), -0.03 * S, sA * (L.rTrunkBase + rootLen)]
        ], [0.10 * S, 0.082 * S, 0.058 * S, 0.032 * S], 8, 7);
        const rootMesh = makeMesh(`birch_root_${ri + 1}`, rootGeo, ri % 2 === 0 ? matBarkDark : matBark);
        tree.group.add(rootMesh);
    }

    // Iconic horizontal charcoal birch lenticel bark stripes & knot scars
    const lenticelSpecs = [
        [0.16, 0.25, 1.55], [0.23, 2.35, 1.45], [0.30, 4.10, 1.60],
        [0.37, 0.95, 1.35], [0.44, 3.05, 1.50], [0.51, 5.15, 1.40],
        [0.58, 1.75, 1.30], [0.65, 3.85, 1.35]
    ];
    for (const [li, [hFrac, aStart, aSpan]] of lenticelSpecs.entries()) {
        const ly = L.trunkH * hFrac;
        const rEst = L.rTrunkBase * (1.02 - 0.56 * hFrac);
        const arcPts = [];
        for (let k = 0; k <= 5; k++) {
            const ang = aStart + (k / 5) * aSpan;
            arcPts.push([Math.cos(ang) * rEst, ly + (k % 2 === 0 ? 0.008 : -0.006) * S, Math.sin(ang) * rEst]);
        }
        const stripeGeo = makeTaperedTube(arcPts, [0.010 * S, 0.022 * S, 0.024 * S, 0.022 * S, 0.020 * S, 0.010 * S], 8, 6, {
            profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0]
        });
        const stripeMesh = makeMesh(`birch_lenticel_${li + 1}`, stripeGeo, matBarkDark);
        tree.group.add(stripeMesh);
    }

    // 3. Layered Cloud-Puff Vinyl Canopy (Primary Crown + Branch-Tip Puffs + Highlight Accents)
    const crownPos = [tree.canopyCenter[0], tree.canopyCenter[1] + 0.14 * S, tree.canopyCenter[2]];
    const crownGeo = makeSmoothBlob(L.rCrown, {
        wSeg: 16, hSeg: 12, amp: 0.10, freq: 2.3,
        scaleX: 1.18, scaleY: 0.78, scaleZ: 1.12, seed: 101
    });
    const crownMesh = markNamedPart(makeMesh('birch_canopy_crown', crownGeo, matLeafMain));
    crownMesh.position.set(crownPos[0], crownPos[1], crownPos[2]);
    tree.group.add(crownMesh);

    const tips = tree.branchTips || [];
    for (const [ti, tip] of tips.entries()) {
        const isLight = ti % 3 === 0;
        const isDeep = ti % 3 === 2;
        const rPuff = (0.56 + (ti % 3) * 0.10) * S * foliageSpread;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.5,
            scaleX: 1.20, scaleY: 0.74, scaleZ: 1.14, seed: 200 + ti * 17
        });
        const puffMat = isLight ? matLeafLight : (isDeep ? matLeafDeep : matLeafMain);
        const puff = makeMesh(`birch_canopy_puff_${ti + 1}`, puffGeo, puffMat);
        puff.position.set(tip.pos[0], tip.pos[1] + 0.08 * S, tip.pos[2]);
        puff.rotation.set((rand() - 0.5) * 0.12, ti * 0.9, (rand() - 0.5) * 0.12);
        tree.group.add(puff);
    }

    // Upper highlight cloud accents for silhouette bounce and top-down depth
    const accentOffsets = [
        [0.42 * S * foliageSpread, 0.36 * S, 0.28 * S * foliageSpread, 0.44 * S * foliageSpread],
        [-0.46 * S * foliageSpread, 0.26 * S, -0.24 * S * foliageSpread, 0.48 * S * foliageSpread],
        [0.06 * S * foliageSpread, 0.48 * S, -0.32 * S * foliageSpread, 0.40 * S * foliageSpread]
    ];
    for (const [ai, [ox, oy, oz, rAcc]] of accentOffsets.entries()) {
        const accGeo = makeSmoothBlob(rAcc, {
            wSeg: 12, hSeg: 9, amp: 0.10, freq: 2.6,
            scaleX: 1.16, scaleY: 0.72, scaleZ: 1.12, seed: 310 + ai * 23
        });
        const accMesh = makeMesh(`birch_canopy_accent_${ai + 1}`, accGeo, ai === 1 ? matLeafDeep : matLeafLight);
        accMesh.position.set(crownPos[0] + ox, crownPos[1] + oy, crownPos[2] + oz);
        tree.group.add(accMesh);
    }

    // 4. Hero Asymmetric Hanging Forest Lantern on Lower Side Branch
    const branchStart = [L.rTrunkBase * 0.45, L.plinthTopY + L.lanternBranchY - 0.16 * S, 0.04 * S];
    const branchTip = [L.lanternX + 0.06 * S, L.plinthTopY + L.lanternBranchY + 0.04 * S, L.lanternZ + 0.03 * S];
    const lanternBranch = makeStrutBetween('birch_lantern_branch', branchStart, branchTip, [0.065 * S, 0.034 * S], matBark, {
        parent: animGroup, embedA: 0.08 * S, embedB: 0.01 * S
    });
    markNamedPart(lanternBranch);

    const lanternHangTopY = L.plinthTopY + L.lanternHookY + 0.06 * S;
    const lanternCapY = lanternHangTopY - 0.24 * S;
    makeStrutBetween('lantern_chain', [L.lanternX, lanternHangTopY, L.lanternZ], [L.lanternX, lanternCapY + 0.02 * S, L.lanternZ], 0.012 * S, matIron, {
        parent: animGroup, embed: 0.02 * S
    });

    const lanternCapGeo = makeLatheProfile([
        [0, 0],
        [L.rLantern * 1.18, 0],
        [L.rLantern * 0.92, 0.05 * S],
        [L.rLantern * 0.42, 0.10 * S],
        [0, 0.11 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('birch_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(L.lanternX, lanternCapY, L.lanternZ);
    animGroup.add(lanternCap);

    const lanternGlassGeo = makeLatheProfile([
        [0, -0.22 * S],
        [L.rLantern * 0.72, -0.22 * S],
        [L.rLantern * 0.88, -0.11 * S],
        [L.rLantern * 0.78, 0.01 * S],
        [0, 0.01 * S]
    ], 12);
    const lanternGlass = makeMesh('birch_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(L.lanternX, lanternCapY, L.lanternZ);
    animGroup.add(lanternGlass);

    const lanternCoreGeo = makeSmoothBlob(L.rLantern * 0.42, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 1.3 });
    const lanternCore = makeMesh('birch_lantern_core', lanternCoreGeo, matGlow, false);
    lanternCore.position.set(L.lanternX, lanternCapY - 0.11 * S, L.lanternZ);
    animGroup.add(lanternCore);

    const lanternBaseGeo = makeLatheProfile([
        [0, -0.27 * S],
        [L.rLantern * 0.48, -0.27 * S],
        [L.rLantern * 0.88, -0.22 * S],
        [L.rLantern * 0.82, -0.20 * S],
        [0, -0.20 * S]
    ], 12);
    const lanternBase = makeMesh('birch_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(L.lanternX, lanternCapY, L.lanternZ);
    animGroup.add(lanternBase);

    // 5. Grounded Understory Grass Clumps
    const tuftPositions = [
        [0.62 * S, 0.56 * S], [-0.58 * S, 0.64 * S],
        [0.48 * S, -0.72 * S], [-0.74 * S, -0.46 * S]
    ];
    for (const [gi, [gx, gz]] of tuftPositions.entries()) {
        const clump = makeGroundFoliageClump(`birch_grass_clump_${gi + 1}`, matGrassTuft, {
            blades: 5, width: 0.24 * S, height: (0.28 + (gi % 2) * 0.08) * S, tiltDeg: 22
        });
        clump.position.set(gx, L.plinthTopY - 0.02 * S, gz);
        clump.rotation.y = gi * 1.45;
        animGroup.add(clump);
    }

    // 6. Optional Forest-Floor Storytelling Cluster (Boulder + Fallen Birch Log + Mushrooms + Trail Marker)
    if (hasForestFloorCluster) {
        const boulderGeo = makeFaceted(makeSmoothBlob(0.36 * S, {
            wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.1,
            scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 55
        }));
        const boulder = markNamedPart(makeMesh('birch_mossy_boulder', boulderGeo, matStone));
        boulder.position.set(0.76 * S, L.plinthTopY + 0.14 * S, -0.44 * S);
        boulder.rotation.set(0.05, 0.65, -0.04);
        animGroup.add(boulder);

        const logGeo = makeTaperedTube([
            [-0.86 * S, L.plinthTopY + 0.08 * S, 0.44 * S],
            [-0.56 * S, L.plinthTopY + 0.09 * S, 0.72 * S],
            [-0.24 * S, L.plinthTopY + 0.08 * S, 0.90 * S]
        ], [0.11 * S, 0.10 * S, 0.09 * S], 8, 9);
        const fallenLog = markNamedPart(makeMesh('birch_fallen_log', logGeo, matBark));
        animGroup.add(fallenLog);

        const logBandGeo = makeTaperedTube([
            [-0.64 * S, L.plinthTopY + 0.15 * S, 0.65 * S],
            [-0.54 * S, L.plinthTopY + 0.18 * S, 0.74 * S],
            [-0.44 * S, L.plinthTopY + 0.14 * S, 0.81 * S]
        ], [0.012 * S, 0.018 * S, 0.012 * S], 6, 6);
        animGroup.add(makeMesh('birch_log_stripe', logBandGeo, matBarkDark));

        // Stylized Toadstool Mushroom Trio (non-overlapping footprints inside plinth)
        const mushSpecs = [
            [0.44 * S, 0.78 * S, 1.0, 0.06],
            [0.64 * S, 0.66 * S, 0.76, -0.09],
            [0.52 * S, 0.92 * S, 0.62, 0.08]
        ];
        const mushStemGeo = makeLatheProfile([
            [0, -0.02 * S], [0.055 * S, -0.02 * S], [0.042 * S, 0.09 * S],
            [0.036 * S, 0.16 * S], [0, 0.16 * S]
        ], 10);
        const mushCapGeo = makeLatheProfile([
            [0, 0.13 * S], [0.12 * S, 0.13 * S], [0.135 * S, 0.17 * S],
            [0.095 * S, 0.23 * S], [0, 0.25 * S]
        ], 12);
        for (const [mi, [mx, mz, mSc, mTilt]] of mushSpecs.entries()) {
            const stem = makeMesh(`birch_mushroom_stem_${mi + 1}`, mushStemGeo, matMushroomStem);
            stem.position.set(mx, L.plinthTopY - 0.01 * S, mz);
            stem.scale.setScalar(mSc);
            stem.rotation.z = mTilt;
            const cap = makeMesh(`birch_mushroom_cap_${mi + 1}`, mushCapGeo, matMushroomCap);
            cap.position.set(mx, L.plinthTopY - 0.01 * S, mz);
            cap.scale.setScalar(mSc);
            cap.rotation.z = mTilt;
            animGroup.add(stem, cap);
        }
        mushStemGeo.dispose();
        mushCapGeo.dispose();

        // Wooden Forest Trail Marker Post + 256px Painted Birch-Leaf Emblem
        const signPost = makeMesh('birch_trail_post', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.84 * S, 0.11 * S, 0.02 * S, 2, 2.5)), matWoodSign);
        signPost.position.set(-0.84 * S, L.plinthTopY + 0.38 * S, -0.34 * S);
        signPost.rotation.set(0.03, 0.42, -0.03);
        animGroup.add(signPost);

        const signBoard = markNamedPart(makeMesh('birch_trail_board', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.07 * S, 0.02 * S, 2, 2.5)), matWoodSign));
        signBoard.position.set(-0.80 * S, L.plinthTopY + 0.68 * S, -0.28 * S);
        signBoard.rotation.set(0, 0.42, 0.02);
        animGroup.add(signBoard);

        const trailDecalMat = makeCanvasDecal('mat_birch_trail_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B2818';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E8C476';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#E8A838';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.24, h * 0.68);
            ctx2d.quadraticCurveTo(w * 0.14, h * 0.40, w * 0.28, h * 0.24);
            ctx2d.quadraticCurveTo(w * 0.42, h * 0.40, w * 0.30, h * 0.68);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TRAIL', w * 0.44, h * 0.42, w * 0.48);
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillStyle = '#E8C476';
            ctx2d.fillText('NORTH', w * 0.44, h * 0.68, w * 0.48);
        }, { width: 256, height: 160, roughness: 0.46, metalness: 0.04 });
        mountSurfaceDecal('birch_trail_emblem', signBoard, trailDecalMat, [0.38 * S, 0.22 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    // 7. Localized Night Firefly Motes (Levitating VFX accents, <= 10% emissive budget)
    const fireflyGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
    const fireflyPositions = [
        [L.lanternX + 0.26 * S, L.plinthTopY + L.lanternBranchY - 0.12 * S, L.lanternZ + 0.18 * S],
        [-0.54 * S, L.plinthTopY + L.trunkH * 0.56, 0.48 * S],
        [0.42 * S, L.plinthTopY + L.trunkH * 0.68, -0.46 * S]
    ];
    for (const [fi, [fx, fy, fz]] of fireflyPositions.entries()) {
        const mote = makeMesh(`birch_firefly_${fi + 1}`, fireflyGeo, matGlow, false);
        mote.position.set(fx, fy, fz);
        mote.userData.allowFloat = true;
        animGroup.add(mote);
    }
    fireflyGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinthTop * 0.78], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('canopy_perch', animGroup, [
        crownPos[0] + 0.34 * S,
        L.plinthTopY - 0.04 * S + crownPos[1] + L.rCrown * 0.72,
        crownPos[2] + 0.22 * S
    ], [0, 0, 0], {
        accepts: ['familiar_perch', 'prop_small', 'vfx_status']
    });
    addSocket('lantern_hook', animGroup, [L.lanternX, L.plinthTopY + L.lanternHookY, L.lanternZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_birch_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.plinthTopY + L.trunkH * 0.45, 0],
        radius: L.rTrunkBase * 1.15,
        height: L.trunkH * 0.85,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_birch_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [crownPos[0], L.plinthTopY - 0.04 * S + crownPos[1], crownPos[2]],
        radius: Math.max(L.rCrown * 1.25, (tree.canopyRadius || L.rCrown) * 0.90 * foliageSpread),
        layer: 'foliage'
    });
    addAutoCollider(plinthBase, {
        name: 'col_birch_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });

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