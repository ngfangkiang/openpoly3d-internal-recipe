// Asset: birch_forest_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Miniature Diorama: Branching silver-birch trunk, twin shoot, layered cloud-puff canopies, hanging birdhouse & forest understory.

export const meta = {
    id: 'birch_forest_tree',
    name: 'Birch Forest Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'diorama_focal', 'night_fireflies'],
    sceneTags: ['tree', 'birch', 'forest', 'nature', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_green', options: ['summer_green', 'autumn_gold', 'spring_blossom', 'frost_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.2, max: 5.2, step: 0.4 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasForestUnderstory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Summer Birch Grove', values: { season: 'summer_green', accentColor: '', trunkHeight: 4.2, canopyTiers: 4, hasForestUnderstory: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Spring Sapling', values: { season: 'spring_blossom', accentColor: '', trunkHeight: 3.2, canopyTiers: 3, hasForestUnderstory: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Birch', values: { season: 'autumn_gold', accentColor: '', trunkHeight: 5.2, canopyTiers: 5, hasForestUnderstory: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Frost Birch', values: { season: 'frost_silver', accentColor: '#FFBE42', trunkHeight: 4.4, canopyTiers: 4, hasForestUnderstory: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Wind-Swept Birch', values: { season: 'autumn_gold', accentColor: '#FF9E2C', trunkHeight: 4.8, canopyTiers: 3, hasForestUnderstory: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_forest_boulder', 'woodland_mushroom_cluster', 'wooden_trail_signpost', 'cozy_camp_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_green', 'autumn_gold', 'spring_blossom', 'frost_silver'], 'summer_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.2, 5.2, 4.2);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasForestUnderstory = options.hasForestUnderstory !== undefined ? Boolean(options.hasForestUnderstory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasForestUnderstory, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        summer_green: {
            leafMain: '#52A447', leafLight: '#8AD055', moss: '#4E9A42',
            fern: '#3B8440', mushroom: '#D6453D', glow: '#FFBE42',
            birdhouse: '#9C6B3F', houseRoof: '#4F6E42'
        },
        autumn_gold: {
            leafMain: '#E59A2E', leafLight: '#F7C948', moss: '#8A8C38',
            fern: '#B57B2C', mushroom: '#C94B32', glow: '#FF9E2C',
            birdhouse: '#8C5B32', houseRoof: '#7A3E2A'
        },
        spring_blossom: {
            leafMain: '#7EC45A', leafLight: '#F4A6BD', moss: '#5CB04B',
            fern: '#4B9646', mushroom: '#E36B5B', glow: '#FFE066',
            birdhouse: '#A8794D', houseRoof: '#58825E'
        },
        frost_silver: {
            leafMain: '#B9D6E6', leafLight: '#EAF4FA', moss: '#9AB8C8',
            fern: '#7EA2B5', mushroom: '#5A8FD4', glow: '#64E9FF',
            birdhouse: '#7B6858', houseRoof: '#4B6378'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.62 * S,
        plinthSoilH: 0.19 * S,
        plinthTurfH: 0.11 * S,
        plinthTopY: 0.28 * S,
        trunkH: trunkHeight * S,
        rBase: 0.27 * S,
        rTwinBase: 0.13 * S,
        twinH: trunkHeight * 0.68 * S,
        canopySpread: (1.28 + (canopyTiers - 3) * 0.14) * S,
        canopyTiers,
        hasForestUnderstory
    });

    const weatheringMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const matSoil = makeMat('mat_birch_soil', 'stone_mineral', { color: '#6E4C32', roughness: 0.90, metalness: 0.02, weathering: weatheringMode });
    const matMoss = makeMat('mat_birch_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02 });
    const matBark = makeMat('mat_birch_bark', 'wood_natural', { color: '#EDEAE2', roughness: 0.86, metalness: 0.02, microKind: 'bark', weathering: weatheringMode });
    const matBarkDark = makeMat('mat_birch_bark_dark', 'secondary_trim', { color: '#383A40', roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matLeafMain = makeMat('mat_birch_leaf_main', 'primary_surface', { color: pal.leafMain, roughness: 0.62, metalness: 0.02, aoMode: 'warm' });
    const matLeafLight = makeMat('mat_birch_leaf_light', 'secondary_trim', { color: pal.leafLight, roughness: 0.48, metalness: 0.04, aoMode: 'warm' });
    const matStone = makeMat('mat_birch_stone', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.02 });
    const matWood = makeMat('mat_birdhouse_wood', 'wood_natural', { color: pal.birdhouse, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_birdhouse_roof', 'secondary_trim', { color: pal.houseRoof, roughness: 0.64, metalness: 0.04 });
    const matBrass = makeMat('mat_birch_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matMushroomStem = makeMat('mat_mushroom_stem', 'organic_skin', { color: '#F5ECDC', roughness: 0.56, metalness: 0.02 });
    const matMushroomCap = makeMat('mat_mushroom_cap', 'secondary_trim', { color: pal.mushroom, roughness: 0.34, metalness: 0.06 });
    const matGlow = makeMat('mat_birch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const texGrass = makeFoliageAlphaTexture('grass_tuft', { size: 256, seed: 19, baseColor: '#2E5E2A', tipColor: pal.fern });
    const matGrassClump = makeMat('mat_birch_understory_grass', 'primary_surface', {
        color: pal.fern, map: texGrass, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_birch_leaf_main) matByName.mat_birch_leaf_main.color.set(p.leafMain);
        if (matByName.mat_birch_leaf_light) matByName.mat_birch_leaf_light.color.set(p.leafLight);
        if (matByName.mat_birch_moss) matByName.mat_birch_moss.color.set(p.moss);
        if (matByName.mat_birch_understory_grass) matByName.mat_birch_understory_grass.color.set(p.fern);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.mushroom);
        if (matByName.mat_birdhouse_wood) matByName.mat_birdhouse_wood.color.set(p.birdhouse);
        if (matByName.mat_birdhouse_roof) matByName.mat_birdhouse_roof.color.set(p.houseRoof);
        if (matByName.mat_birch_glow) {
            matByName.mat_birch_glow.color.set(g);
            setDayEmissive(matByName.mat_birch_glow, g, 0.16);
            setNightEmissive(matByName.mat_birch_glow, g, 1.55);
        }
    });

    // 1. Stepped Diorama Plinth (Soil Base + Mossy Turf Cap)
    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.04 * S],
        [L.rPlinth * 0.98, L.plinthSoilH],
        [0, L.plinthSoilH]
    ], 24);
    const plinthSoil = markNamedPart(makeMesh('birch_plinth_soil', soilGeo, matSoil));
    animGroup.add(plinthSoil);

    const turfGeo = makeLatheProfile([
        [0, L.plinthSoilH - 0.015 * S],
        [L.rPlinth * 0.94, L.plinthSoilH - 0.015 * S],
        [L.rPlinth * 0.955, L.plinthSoilH + L.plinthTurfH * 0.45],
        [L.rPlinth * 0.88, L.plinthTopY],
        [L.rPlinth * 0.42, L.plinthTopY + 0.05 * S],
        [0, L.plinthTopY + 0.07 * S]
    ], 24);
    const plinthTurf = markNamedPart(makeMesh('birch_plinth_turf', turfGeo, matMoss));
    animGroup.add(plinthTurf);

    // 2. Primary Branching Silver-Birch Trunk
    const tree = makeBranchingTree('birch_main_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.07,
        seed: 42
    });
    tree.group.position.set(-0.08 * S, L.plinthTopY - 0.02 * S, 0.04 * S);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Basal dark-bark buttress ridges & horizontal birch lenticel bands
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.4;
        const rRootOut = L.rBase * 1.95;
        const rootGeo = makeTaperedTube([
            [Math.cos(ang) * L.rBase * 0.55, L.plinthTopY + 0.36 * S, Math.sin(ang) * L.rBase * 0.55],
            [Math.cos(ang) * L.rBase * 1.25, L.plinthTopY + 0.13 * S, Math.sin(ang) * L.rBase * 1.25],
            [Math.cos(ang) * rRootOut, L.plinthTopY - 0.02 * S, Math.sin(ang) * rRootOut]
        ], [L.rBase * 0.34, L.rBase * 0.24, L.rBase * 0.12], 8, 7);
        const rootMesh = makeMesh(`birch_root_buttress_${i + 1}`, rootGeo, i % 2 === 0 ? matBarkDark : matBark);
        rootMesh.position.set(-0.08 * S, 0, 0.04 * S);
        animGroup.add(rootMesh);
    }

    const bandHeights = [0.22, 0.40, 0.58, 0.74];
    for (const [bi, frac] of bandHeights.entries()) {
        const yBand = L.plinthTopY + L.trunkH * frac;
        const rBand = L.rBase * (1 - frac * 0.42) + 0.012 * S;
        const bandH = (0.065 + (bi % 2) * 0.025) * S;
        const bandGeo = makeLatheProfile([
            [0, -bandH * 0.5],
            [rBand, -bandH * 0.42],
            [rBand * 1.03, 0],
            [rBand, bandH * 0.42],
            [0, bandH * 0.5]
        ], 14);
        const bandMesh = makeMesh(`birch_lenticel_band_${bi + 1}`, bandGeo, matBarkDark);
        bandMesh.position.set(-0.08 * S + frac * 0.045 * S, yBand, 0.04 * S + frac * 0.018 * S);
        bandMesh.rotation.set((rand() - 0.5) * 0.08, bi * 0.9, (rand() - 0.5) * 0.08);
        animGroup.add(bandMesh);
    }

    // 3. Asymmetric Companion Twin-Shoot Birch Stem (Hero Asymmetry)
    const twinPts = [
        [0.14 * S, L.plinthTopY - 0.02 * S, -0.10 * S],
        [0.34 * S, L.plinthTopY + L.twinH * 0.36, -0.22 * S],
        [0.56 * S, L.plinthTopY + L.twinH * 0.72, -0.32 * S],
        [0.72 * S, L.plinthTopY + L.twinH, -0.36 * S]
    ];
    const twinStem = markNamedPart(makeMesh(
        'birch_twin_stem',
        makeTaperedTube(twinPts, [L.rTwinBase * 1.35, L.rTwinBase * 0.95, L.rTwinBase * 0.68, L.rTwinBase * 0.42], 12, 9),
        matBark
    ));
    animGroup.add(twinStem);

    const twinBandGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rTwinBase * 0.92, -0.022 * S], [L.rTwinBase * 0.96, 0], [L.rTwinBase * 0.92, 0.022 * S], [0, 0.026 * S]
    ], 12);
    const twinBand = makeMesh('birch_twin_lenticel', twinBandGeo, matBarkDark);
    twinBand.position.set(0.39 * S, L.plinthTopY + L.twinH * 0.44, -0.24 * S);
    twinBand.rotation.z = -0.24;
    animGroup.add(twinBand);

    // 4. Layered Cloud-Puff Vinyl Canopies (3-5 Tiers + Highlight Puffs + Twin Crown)
    const canopyAnchorY = L.plinthTopY + L.trunkH * 0.86;
    const mainPuffSpecs = [
        { pos: [-0.06 * S, canopyAnchorY + 0.62 * S, 0.02 * S], r: 1.02 * S, sx: 1.18, sy: 0.76, sz: 1.14, mat: matLeafMain },
        { pos: [-0.74 * S, canopyAnchorY + 0.14 * S, 0.44 * S], r: 0.78 * S, sx: 1.15, sy: 0.74, sz: 1.12, mat: matLeafMain },
        { pos: [0.58 * S, canopyAnchorY + 0.18 * S, 0.48 * S], r: 0.74 * S, sx: 1.12, sy: 0.72, sz: 1.10, mat: matLeafLight },
        { pos: [-0.52 * S, canopyAnchorY + 0.22 * S, -0.66 * S], r: 0.80 * S, sx: 1.16, sy: 0.76, sz: 1.12, mat: matLeafMain },
        { pos: [0.18 * S, canopyAnchorY + 1.18 * S, -0.10 * S], r: 0.68 * S, sx: 1.14, sy: 0.78, sz: 1.10, mat: matLeafLight }
    ];

    for (let ti = 0; ti < L.canopyTiers; ti++) {
        const sp = mainPuffSpecs[ti];
        const spreadScale = L.canopySpread / (1.28 * S);
        const puffGeo = makeSmoothBlob(sp.r, {
            wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.2,
            scaleX: sp.sx * spreadScale, scaleY: sp.sy, scaleZ: sp.sz * spreadScale,
            seed: 100 + ti * 17
        });
        const puff = markNamedPart(makeMesh(`birch_canopy_tier_${ti + 1}`, puffGeo, sp.mat));
        puff.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        puff.rotation.set((rand() - 0.5) * 0.08, ti * 1.1, (rand() - 0.5) * 0.08);
        animGroup.add(puff);
    }

    // Secondary accent highlight puffs for layered birch silhouette depth
    const accentPuffs = [
        { pos: [-0.46 * S, canopyAnchorY + 0.86 * S, 0.34 * S], r: 0.48 * S, sx: 1.18, sy: 0.72, sz: 1.08, seed: 201 },
        { pos: [0.34 * S, canopyAnchorY + 0.76 * S, -0.44 * S], r: 0.50 * S, sx: 1.14, sy: 0.74, sz: 1.16, seed: 202 },
        { pos: [0.76 * S, L.plinthTopY + L.twinH + 0.22 * S, -0.38 * S], r: 0.64 * S, sx: 1.16, sy: 0.76, sz: 1.12, seed: 203 },
        { pos: [1.02 * S, L.plinthTopY + L.twinH - 0.04 * S, -0.12 * S], r: 0.42 * S, sx: 1.12, sy: 0.74, sz: 1.08, seed: 204 }
    ];
    for (const [ai, ap] of accentPuffs.entries()) {
        const aGeo = makeSmoothBlob(ap.r, { wSeg: 12, hSeg: 9, amp: 0.12, freq: 2.3, scaleX: ap.sx, scaleY: ap.sy, scaleZ: ap.sz, seed: ap.seed });
        const aMesh = makeMesh(`birch_canopy_accent_${ai + 1}`, aGeo, ai % 2 === 0 ? matLeafLight : matLeafMain);
        aMesh.position.set(ap.pos[0], ap.pos[1], ap.pos[2]);
        animGroup.add(aMesh);
    }

    // 5. Hero Asymmetric Focal Accent: Hanging Wooden Birdhouse on Side Branch
    const bhBranchStart = [-0.12 * S, L.plinthTopY + L.trunkH * 0.58, 0.10 * S];
    const bhBranchEnd = [-0.82 * S, L.plinthTopY + L.trunkH * 0.66, 0.44 * S];
    makeStrutBetween('birch_birdhouse_limb', bhBranchStart, bhBranchEnd, [0.068 * S, 0.036 * S], matBark, { parent: animGroup, embed: 0.04 * S });

    const bhX = bhBranchEnd[0] + 0.10 * S;
    const bhZ = bhBranchEnd[2] - 0.04 * S;
    const bhRoofPeakY = bhBranchEnd[1] - 0.16 * S;
    const bhBodyH = 0.34 * S, bhBodyW = 0.28 * S, bhBodyD = 0.28 * S;
    const bhBodyY = bhRoofPeakY - 0.10 * S - bhBodyH * 0.5;

    makeStrutBetween('birdhouse_hanger_wire', [bhX, bhBranchEnd[1] - 0.01 * S, bhZ], [bhX, bhRoofPeakY, bhZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    const bhRingGeo = new THREE.TorusGeometry(0.036 * S, 0.012 * S, 8, 16);
    const bhRing = makeMesh('birdhouse_hanger_ring', bhRingGeo, matBrass);
    bhRing.position.set(bhX, bhBranchEnd[1] - 0.01 * S, bhZ);
    animGroup.add(bhRing);

    const bhBody = markNamedPart(makeMesh('birch_birdhouse_body', bakeConvexEdgeHighlight(makeRoundedBox(bhBodyW, bhBodyH, bhBodyD, 0.032 * S, 2, 2.45, 0.92)), matWood));
    bhBody.position.set(bhX, bhBodyY, bhZ);
    animGroup.add(bhBody);

    const bhHole = makeMesh('birch_birdhouse_hole', makeLatheProfile([[0, -0.02 * S], [0.055 * S, -0.02 * S], [0.055 * S, 0.02 * S], [0, 0.02 * S]], 12), matBarkDark);
    bhHole.position.set(bhX, bhBodyY + 0.04 * S, bhZ + bhBodyD * 0.5 + 0.002 * S);
    bhHole.rotation.x = Math.PI * 0.5;
    animGroup.add(bhHole);

    makeStrutBetween('birch_birdhouse_perch', [bhX, bhBodyY - 0.06 * S, bhZ + bhBodyD * 0.42], [bhX, bhBodyY - 0.06 * S, bhZ + bhBodyD * 0.5 + 0.10 * S], 0.018 * S, matWood, { parent: animGroup, embed: 0.02 * S });

    const bhRoofL = makeMesh('birdhouse_roof_l', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, 0.36 * S, 0.016 * S, 2, 2.5)), matRoof);
    bhRoofL.position.set(bhX + 0.08 * S, bhRoofPeakY - 0.055 * S, bhZ);
    bhRoofL.rotation.z = -0.58;
    const bhRoofR = makeMesh('birdhouse_roof_r', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, 0.36 * S, 0.016 * S, 2, 2.5)), matRoof);
    bhRoofR.position.set(bhX - 0.08 * S, bhRoofPeakY - 0.055 * S, bhZ);
    bhRoofR.rotation.z = 0.58;
    const bhRidge = makeMesh('birdhouse_roof_ridge', makeRoundedBox(0.07 * S, 0.06 * S, 0.37 * S, 0.018 * S, 2, 2.5), matBrass);
    bhRidge.position.set(bhX, bhRoofPeakY - 0.005 * S, bhZ);
    animGroup.add(bhRoofL, bhRoofR, bhRidge);

    const bhDecalMat = makeCanvasDecal('mat_birdhouse_leaf_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3B6E3A';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.34, h * 0.22, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF4D6';
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.62);
        ctx2d.lineTo(w * 0.76, h * 0.38);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('birdhouse_side_emblem', bhBody, bhDecalMat, [0.16 * S, 0.16 * S], { face: '-x', surfaceOffset: 0.005 * S, parent: animGroup });

    // Localized Night Glow Lantern Bud tucked under birdhouse perch
    const lanternBudGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.2 });
    const bhLantern = makeMesh('birch_birdhouse_glow_bud', lanternBudGeo, matGlow, false);
    bhLantern.position.set(bhX, bhBodyY - bhBodyH * 0.5 - 0.032 * S, bhZ);
    animGroup.add(bhLantern);

    // 6. Optional Forest Understory (Boulders, Fallen Birch Log, Mushrooms, Grass Clumps, Glowing Dewbuds)
    if (L.hasForestUnderstory) {
        const rockSpecs = [
            { pos: [0.84 * S, L.plinthTopY + 0.10 * S, 0.58 * S], r: 0.28 * S, sx: 1.32, sy: 0.78, sz: 1.08, seed: 301 },
            { pos: [-0.92 * S, L.plinthTopY + 0.08 * S, 0.48 * S], r: 0.22 * S, sx: 1.24, sy: 0.74, sz: 1.12, seed: 302 },
            { pos: [0.62 * S, L.plinthTopY + 0.09 * S, -0.82 * S], r: 0.25 * S, sx: 1.28, sy: 0.82, sz: 1.04, seed: 303 }
        ];
        for (const [ri, rk] of rockSpecs.entries()) {
            const rawRock = makeSmoothBlob(rk.r, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed });
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
            const rock = markNamedPart(makeMesh(`birch_boulder_${ri + 1}`, rockGeo, matStone));
            rock.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
            rock.rotation.y = ri * 1.3;
            animGroup.add(rock);
        }

        // Fallen miniature birch log on back-left plinth (enriches back_34 & top_down)
        const logPts = [[-0.96 * S, L.plinthTopY + 0.09 * S, -0.34 * S], [-0.42 * S, L.plinthTopY + 0.10 * S, -0.88 * S]];
        const fallenLog = markNamedPart(makeMesh('birch_fallen_log', makeTaperedTube(logPts, [0.125 * S, 0.105 * S], 8, 9), matBark));
        animGroup.add(fallenLog);

        const logRingGeo = makeLatheProfile([[0, -0.024 * S], [0.122 * S, -0.02 * S], [0.126 * S, 0], [0.122 * S, 0.02 * S], [0, 0.024 * S]], 10);
        const logRing = makeMesh('birch_fallen_log_band', logRingGeo, matBarkDark);
        logRing.position.set(-0.69 * S, L.plinthTopY + 0.095 * S, -0.61 * S);
        logRing.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.25);
        animGroup.add(logRing);

        // Woodland Mushroom Cluster (3 plump vinyl mushrooms)
        const mushSpecs = [
            { pos: [0.46 * S, L.plinthTopY, 0.78 * S], h: 0.20 * S, rCap: 0.12 * S, tilt: 0.10 },
            { pos: [0.64 * S, L.plinthTopY, 0.88 * S], h: 0.14 * S, rCap: 0.085 * S, tilt: -0.14 },
            { pos: [-0.52 * S, L.plinthTopY, -0.52 * S], h: 0.17 * S, rCap: 0.10 * S, tilt: 0.08 }
        ];
        for (const [mi, ms] of mushSpecs.entries()) {
            const stemGeo = makeLatheProfile([
                [0, -0.015 * S],
                [ms.rCap * 0.38, -0.015 * S],
                [ms.rCap * 0.30, ms.h * 0.55],
                [ms.rCap * 0.24, ms.h],
                [0, ms.h]
            ], 10);
            const capGeo = makeLatheProfile([
                [0, ms.h * 0.84],
                [ms.rCap, ms.h * 0.82],
                [ms.rCap * 0.96, ms.h * 1.08],
                [ms.rCap * 0.52, ms.h * 1.32],
                [0, ms.h * 1.38]
            ], 12);
            const mStem = makeMesh(`birch_mushroom_stem_${mi + 1}`, stemGeo, matMushroomStem);
            const mCap = makeMesh(`birch_mushroom_cap_${mi + 1}`, capGeo, matMushroomCap);
            mStem.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
            mCap.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
            mStem.rotation.z = ms.tilt;
            mCap.rotation.z = ms.tilt;
            animGroup.add(mStem, mCap);
        }

        // Grounded Grass & Fern Clumps
        const clumpPositions = [
            [0.98 * S, L.plinthTopY - 0.01 * S, 0.12 * S, 0.42 * S],
            [-0.78 * S, L.plinthTopY - 0.01 * S, 0.84 * S, 0.38 * S],
            [0.14 * S, L.plinthTopY - 0.01 * S, -0.96 * S, 0.40 * S]
        ];
        for (const [ci, [cx, cy, cz, ch]] of clumpPositions.entries()) {
            const clump = makeGroundFoliageClump(`birch_grass_clump_${ci + 1}`, matGrassClump, {
                blades: 7, width: ch * 0.82, height: ch, tiltDeg: 24, shadow: false
            });
            clump.position.set(cx, cy, cz);
            clump.rotation.y = ci * 2.1;
            animGroup.add(clump);
        }

        // Subtle Night Firefly Dewdrop Buds nestled on boulders & log
        const budCoords = [
            [0.82 * S, L.plinthTopY + 0.30 * S, 0.56 * S],
            [-0.68 * S, L.plinthTopY + 0.22 * S, -0.60 * S]
        ];
        for (const [gi, [gx, gy, gz]] of budCoords.entries()) {
            const gMesh = makeMesh(`birch_glow_dewbud_${gi + 1}`, lanternBudGeo, matGlow, false);
            gMesh.position.set(gx, gy, gz);
            animGroup.add(gMesh);
        }
    }
    lanternBudGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('familiar_perch', animGroup, [bhX, bhBodyY - 0.04 * S, bhZ + bhBodyD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, canopyAnchorY + 1.55 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_birch_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthTopY * 0.5, 0],
        halfExtents: [L.rPlinth * 0.95, L.plinthTopY * 0.5, L.rPlinth * 0.95],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_birch_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, L.plinthTopY + L.trunkH * 0.48, 0],
        radius: L.rBase * 1.25, height: L.trunkH * 0.92, axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_birch_canopy', type: 'sphere', parentNode: animGroup,
        center: [0, canopyAnchorY + 0.42 * S, 0],
        radius: L.canopySpread * 1.05,
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}