// Asset: birch_white_bark_tree | Pack: nature | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'birch_white_bark_tree',
    name: 'Birch White Bark Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'seasonal_canopy', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'birch', 'nature', 'forest', 'white_bark', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_lime', options: ['spring_lime', 'autumn_gold', 'winter_frost', 'summer_meadow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasUnderstoryAndHollow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Silver Birch', values: { season: 'spring_lime', accentColor: '', trunkHeight: 3.4, canopySpread: 1.0, hasUnderstoryAndHollow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sapling Birch', values: { season: 'summer_meadow', accentColor: '', trunkHeight: 2.6, canopySpread: 0.8, hasUnderstoryAndHollow: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Golden Autumn Giant', values: { season: 'autumn_gold', accentColor: '', trunkHeight: 4.4, canopySpread: 1.25, hasUnderstoryAndHollow: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Lantern Birch', values: { season: 'spring_lime', accentColor: '#FFE066', trunkHeight: 3.7, canopySpread: 1.05, hasUnderstoryAndHollow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frosted Winter Birch', values: { season: 'winter_frost', accentColor: '#8FD3F4', trunkHeight: 4.1, canopySpread: 0.9, hasUnderstoryAndHollow: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_forest_boulder', 'fallen_birch_log', 'wooden_trail_signpost', 'wild_mushroom_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_lime', 'autumn_gold', 'winter_frost', 'summer_meadow'], 'spring_lime');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.6, 4.4, 3.4);
    const canopySpread = clamp(options.canopySpread, 0.8, 1.25, 1.0);
    const hasUnderstoryAndHollow = options.hasUnderstoryAndHollow !== undefined ? Boolean(options.hasUnderstoryAndHollow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopySpread, hasUnderstoryAndHollow, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const SEASONS = {
        spring_lime: { canopy: '#7AC248', canopyHi: '#A8DC5E', turf: '#58A846', grassDark: '#3E7E32', grassLight: '#8AD05A', cap: '#D9534F', glow: '#FFBE42' },
        autumn_gold: { canopy: '#E6A62E', canopyHi: '#F7C948', turf: '#8C9642', grassDark: '#6B7232', grassLight: '#C9B84B', cap: '#C94C2E', glow: '#FF9E2C' },
        winter_frost: { canopy: '#DCEAF4', canopyHi: '#F2F8FC', turf: '#D4E4F0', grassDark: '#8EA6B8', grassLight: '#E4F0F8', cap: '#6B8CA6', glow: '#7AD7FF' },
        summer_meadow: { canopy: '#4A9C44', canopyHi: '#74BF52', turf: '#4C983E', grassDark: '#316B29', grassLight: '#6EB848', cap: '#D46A44', glow: '#FFE066' }
    };
    const pal = SEASONS[season] || SEASONS.spring_lime;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.38 * S,
        plinthH: 0.24 * S,
        turfH: 0.12 * S,
        trunkH: trunkHeight * S,
        rTrunk: 0.23 * S,
        canopyScale: canopySpread * S,
        hasUnderstoryAndHollow
    });

    const matSoil = makeMat('mat_birch_soil', 'stone_mineral', { color: '#6E523A', roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matTurf = makeMat('mat_birch_turf', 'primary_surface', { color: pal.turf, roughness: 0.84, metalness: 0.02 });
    const matBark = makeMat('mat_birch_bark', 'wood_natural', { color: '#F0ECE2', roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matLenticel = makeMat('mat_birch_lenticel', 'wood_natural', { color: '#38332E', roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matInnerBark = makeMat('mat_birch_inner_bark', 'wood_natural', { color: '#C68E5E', roughness: 0.74, metalness: 0.02 });
    const matCanopyMain = makeMat('mat_birch_canopy_main', 'primary_surface', { color: pal.canopy, roughness: 0.74, metalness: 0.02, aoBottom: 0.62, aoTop: 1.04 });
    const matCanopyHi = makeMat('mat_birch_canopy_hi', 'secondary_trim', { color: pal.canopyHi, roughness: 0.68, metalness: 0.02, aoBottom: 0.68, aoTop: 1.06 });
    const matStone = makeMat('mat_birch_stone', 'stone_mineral', { color: '#7D858E', roughness: 0.88, metalness: 0.02 });
    const matFungus = makeMat('mat_birch_fungus', 'organic_skin', { color: '#E8D8BE', roughness: 0.56, metalness: 0.02 });
    const matMushroomCap = makeMat('mat_birch_mushroom_cap', 'cloth_accent', { color: pal.cap, roughness: 0.44, metalness: 0.04 });
    const matBrass = makeMat('mat_birch_brass', 'metal_hardware', { color: '#C89B48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_birch_lantern_glass', 'glass_clear', { color: '#DDF2FA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.45, depthWrite: false });
    const matGlow = makeMat('mat_birch_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const texGrass = makeFoliageAlphaTexture('grass_tuft', { baseColor: pal.grassDark, tipColor: pal.grassLight, seed: 42 });
    const matGrassTuft = makeMat('mat_birch_grass_tuft', 'primary_surface', {
        map: texGrass, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.80, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = SEASONS[applied.season] || SEASONS.spring_lime;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_birch_canopy_main) matByName.mat_birch_canopy_main.color.set(p.canopy);
        if (matByName.mat_birch_canopy_hi) matByName.mat_birch_canopy_hi.color.set(p.canopyHi);
        if (matByName.mat_birch_turf) matByName.mat_birch_turf.color.set(p.turf);
        if (matByName.mat_birch_mushroom_cap) matByName.mat_birch_mushroom_cap.color.set(p.cap);
        if (matByName.mat_birch_lantern_glow) {
            matByName.mat_birch_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_birch_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_birch_lantern_glow, g, 1.55);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.94, 0], [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.78], [L.rPlinth * 0.88, L.plinthH], [0, L.plinthH]
    ], 20);
    const plinth = markNamedPart(makeMesh('birch_plinth_base', plinthGeo, matSoil));
    animGroup.add(plinth);

    const turfGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rPlinth * 0.89, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.93, L.plinthH + L.turfH * 0.45], [L.rPlinth * 0.78, L.plinthH + L.turfH],
        [0, L.plinthH + L.turfH * 1.18]
    ], 20);
    const turfCap = markNamedPart(makeMesh('birch_turf_mound', turfGeo, matTurf));
    animGroup.add(turfCap);

    const treeBaseY = L.plinthH + L.turfH * 0.78;
    const tree = makeBranchingTree('birch_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.0,
        seed: 107
    });
    tree.group.position.set(0, treeBaseY - 0.05 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rootLen = L.rPlinth * (0.52 + (r % 2) * 0.12);
        const pts = [
            [ca * L.rTrunk * 0.45, 0.30 * S, sa * L.rTrunk * 0.45],
            [ca * (L.rTrunk * 1.45), 0.14 * S, sa * (L.rTrunk * 1.45)],
            [ca * rootLen, -0.02 * S, sa * rootLen]
        ];
        const rootGeo = makeTaperedTube(pts, [L.rTrunk * 0.48, L.rTrunk * 0.32, L.rTrunk * 0.14], 8, 8);
        const rootMesh = makeMesh(`birch_root_${r + 1}`, rootGeo, matBark);
        tree.group.add(rootMesh);
    }

    const evalTrunkR = (u) => L.rTrunk * (1.0 - 0.46 * u + 0.52 * Math.pow(Math.max(0, 1 - u * 4.2), 2));
    const lenticelSpecs = [
        [0.14, 0.2, 1.35, 0.026], [0.22, 2.3, 1.15, 0.024], [0.29, -1.4, 1.25, 0.022],
        [0.37, 0.85, 1.40, 0.025], [0.46, 3.05, 1.10, 0.022], [0.54, -0.65, 1.30, 0.024],
        [0.63, 1.85, 1.15, 0.021], [0.71, -2.25, 1.20, 0.020], [0.79, 0.35, 1.05, 0.019]
    ];
    for (let li = 0; li < lenticelSpecs.length; li++) {
        const [uH, startAng, spanRad, rDash] = lenticelSpecs[li];
        const ly = uH * L.trunkH;
        const rSurface = evalTrunkR(uH) - 0.004 * S;
        const arcPts = [];
        for (let k = 0; k <= 5; k++) {
            const a = startAng + (k / 5) * spanRad;
            arcPts.push([Math.cos(a) * rSurface, ly + Math.sin(k * 0.9) * 0.008 * S, Math.sin(a) * rSurface]);
        }
        const lGeo = makeTaperedTube(arcPts, [rDash * 0.45 * S, rDash * S, rDash * S, rDash * 0.45 * S], 8, 6, {
            profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0]
        });
        tree.group.add(makeMesh(`birch_lenticel_${li + 1}`, lGeo, matLenticel));
    }

    for (const [ci, uH, ang] of [[1, 0.33, 1.15], [2, 0.58, -1.95]]) {
        const cy = uH * L.trunkH;
        const rSurf = evalTrunkR(uH) - 0.008 * S;
        const pts = [
            [Math.cos(ang) * rSurf, cy, Math.sin(ang) * rSurf],
            [Math.cos(ang + 0.32) * (rSurf + 0.028 * S), cy + 0.025 * S, Math.sin(ang + 0.32) * (rSurf + 0.028 * S)],
            [Math.cos(ang + 0.58) * (rSurf + 0.055 * S), cy + 0.01 * S, Math.sin(ang + 0.58) * (rSurf + 0.055 * S)]
        ];
        const curlGeo = makeTaperedTube(pts, [0.024 * S, 0.030 * S, 0.014 * S], 6, 6, {
            profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0]
        });
        tree.group.add(makeMesh(`birch_bark_curl_${ci}`, curlGeo, matInnerBark));
    }

    const tips = tree.branchTips || [];
    const puffOffsets = [
        [0, 0.42 * L.canopyScale, 0, 0.96, 1.12, 0.72, 1.08, false],
        [0.86, 0.04, 0.48, 0.76, 1.18, 0.68, 1.04, false],
        [-0.84, 0.10, 0.42, 0.78, 1.14, 0.70, 1.08, false],
        [0.24, -0.02, -0.88, 0.74, 1.16, 0.68, 1.05, false],
        [-0.52, 0.18, -0.66, 0.68, 1.10, 0.72, 1.02, true],
        [0.44, 0.66, 0.22, 0.64, 1.08, 0.66, 1.04, true],
        [-0.28, 0.58, -0.20, 0.58, 1.12, 0.68, 1.06, true]
    ];
    for (let pi = 0; pi < puffOffsets.length; pi++) {
        const [ox, oy, oz, rMul, sx, sy, sz, isHi] = puffOffsets[pi];
        const basePos = pi < tips.length
            ? [tips[pi].pos[0] * 0.78 + ox * 0.28 * L.canopyScale, tips[pi].pos[1] + 0.16 * S, tips[pi].pos[2] * 0.78 + oz * 0.28 * L.canopyScale]
            : [tree.canopyCenter[0] + ox * L.canopyScale, tree.canopyCenter[1] + oy * L.canopyScale, tree.canopyCenter[2] + oz * L.canopyScale];
        const puffGeo = makeSmoothBlob(rMul * L.canopyScale, {
            wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.3, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 300 + pi * 17
        });
        const puff = makeMesh(`birch_canopy_puff_${pi + 1}`, puffGeo, isHi ? matCanopyHi : matCanopyMain);
        puff.position.set(basePos[0], basePos[1], basePos[2]);
        puff.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        if (pi === 0) markNamedPart(puff);
        tree.group.add(puff);
    }

    const stubY = L.trunkH * 0.56;
    const stubStart = [-evalTrunkR(0.56) * 0.75, stubY, 0.04 * S];
    const stubEnd = [-evalTrunkR(0.56) - 0.42 * S, stubY + 0.12 * S, 0.24 * S];
    makeStrutBetween('birch_lantern_bough', stubStart, stubEnd, [0.055 * S, 0.032 * S], matBark, { parent: tree.group, embed: 0.03 * S });

    const chainTop = [stubEnd[0] + 0.04 * S, stubEnd[1] - 0.01 * S, stubEnd[2]];
    const lanternY = stubEnd[1] - 0.24 * S;
    makeStrutBetween('birch_lantern_chain', chainTop, [chainTop[0], lanternY + 0.11 * S, chainTop[2]], 0.011 * S, matBrass, { parent: tree.group, embed: 0.015 * S });

    const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.095 * S, 0.03 * S], [0.035 * S, 0.08 * S], [0, 0.10 * S]], 10);
    const lanternCap = markNamedPart(makeMesh('birch_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(chainTop[0], lanternY + 0.04 * S, chainTop[2]);
    const lanternBase = makeMesh('birch_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.04 * S, 0.18 * S, 0.012 * S, 1, 2.5)), matBrass);
    lanternBase.position.set(chainTop[0], lanternY - 0.11 * S, chainTop[2]);
    const lanternGlass = makeMesh('birch_lantern_glass', makeRoundedBox(0.15 * S, 0.14 * S, 0.15 * S, 0.02 * S, 1, 2.4), matGlass, false);
    lanternGlass.position.set(chainTop[0], lanternY - 0.03 * S, chainTop[2]);
    const lanternCore = makeMesh('birch_lantern_core', makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.3 }), matGlow, false);
    lanternCore.position.set(chainTop[0], lanternY - 0.035 * S, chainTop[2]);
    tree.group.add(lanternCap, lanternBase, lanternGlass, lanternCore);

    if (L.hasUnderstoryAndHollow) {
        const hollowY = L.trunkH * 0.42;
        const rHol = evalTrunkR(0.42);
        const hollowRim = markNamedPart(makeMesh('birch_trunk_hollow_rim', makeRoundedBox(0.18 * S, 0.24 * S, 0.10 * S, 0.04 * S, 2, 2.3), matInnerBark));
        hollowRim.position.set(0.05 * S, hollowY, rHol - 0.015 * S);
        const hollowCavity = makeMesh('birch_trunk_hollow_cavity', makeRoundedBox(0.11 * S, 0.16 * S, 0.06 * S, 0.03 * S, 1, 2.4), matLenticel, false);
        hollowCavity.position.set(0.05 * S, hollowY, rHol + 0.012 * S);
        tree.group.add(hollowRim, hollowCavity);

        for (const [fi, fy, fang, fScale] of [[1, 0.24 * L.trunkH, -0.55, 1.0], [2, 0.29 * L.trunkH, -0.32, 0.72]]) {
            const rf = evalTrunkR(fy / L.trunkH);
            const fGeo = makeSmoothBlob(0.095 * S * fScale, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.3, scaleY: 0.38, scaleZ: 1.1, seed: 80 + fi });
            const shelf = makeMesh(`birch_shelf_fungus_${fi}`, fGeo, matFungus);
            shelf.position.set(Math.cos(fang) * (rf + 0.02 * S), fy, Math.sin(fang) * (rf + 0.02 * S));
            shelf.rotation.y = -fang;
            tree.group.add(shelf);
        }

        const stoneSpecs = [
            [1, 0.68 * S, 0.56 * S, 0.24 * S, 1.25, 0.72, 1.05],
            [2, -0.74 * S, -0.48 * S, 0.28 * S, 1.15, 0.68, 1.20]
        ];
        for (const [si, sx, sz, rStone, scX, scY, scZ] of stoneSpecs) {
            const sGeo = makeFaceted(makeSmoothBlob(rStone, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: 500 + si }));
            const stone = makeMesh(`birch_mossy_stone_${si}`, sGeo, matStone);
            stone.position.set(sx, L.plinthH + L.turfH * 0.45, sz);
            stone.rotation.set(0.05 * si, si * 1.4, -0.04 * si);
            animGroup.add(stone);
        }

        const stemGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.024 * S, 0.12 * S], [0.028 * S, 0.17 * S], [0, 0.17 * S]], 8);
        const capMushGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.088 * S, 0.045 * S], [0.045 * S, 0.082 * S], [0, 0.095 * S]], 10);
        const mushPositions = [
            [1, 0.52 * S, 0.76 * S, 1.0, 0.08],
            [2, 0.66 * S, 0.68 * S, 0.72, -0.10],
            [3, -0.58 * S, 0.66 * S, 0.85, 0.06]
        ];
        for (const [mi, mx, mz, mSc, tilt] of mushPositions) {
            const stem = makeMesh(`birch_mushroom_stem_${mi}`, stemGeo, matFungus);
            stem.position.set(mx, L.plinthH + L.turfH * 0.55, mz);
            stem.scale.setScalar(mSc);
            stem.rotation.z = tilt;
            const mCap = makeMesh(`birch_mushroom_cap_${mi}`, capMushGeo, matMushroomCap);
            mCap.position.set(mx - Math.sin(tilt) * 0.15 * S * mSc, L.plinthH + L.turfH * 0.55 + Math.cos(tilt) * 0.15 * S * mSc, mz);
            mCap.scale.setScalar(mSc);
            mCap.rotation.z = tilt;
            animGroup.add(stem, mCap);
        }
        stemGeo.dispose();
        capMushGeo.dispose();

        const tuftCoords = [
            [1, -0.52 * S, 0.54 * S],
            [2, 0.72 * S, -0.44 * S],
            [3, -0.18 * S, -0.78 * S]
        ];
        for (const [ti, tx, tz] of tuftCoords) {
            const clump = makeGroundFoliageClump(`birch_understory_tuft_${ti}`, matGrassTuft, {
                blades: 6, width: 0.34 * S, height: 0.28 * S, tiltDeg: 24, shadow: true
            });
            clump.position.set(tx, L.plinthH + L.turfH * 0.52, tz);
            clump.rotation.y = ti * 1.9;
            clump.receiveShadow = false;
            animGroup.add(clump);
        }
    }

    const crownTopY = treeBaseY + tree.canopyCenter[1] + L.canopyScale * 1.15;
    addSocket('front_entry', animGroup, [0, L.plinthH + L.turfH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [stubEnd[0], treeBaseY + stubEnd[1] + 0.02 * S, stubEnd[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_birch_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_birch_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, treeBaseY + L.trunkH * 0.48, 0], radius: L.rTrunk * 1.25, height: L.trunkH * 0.96, axis: 'y', layer: 'foliage'
    });
    addCollider({
        name: 'col_birch_canopy', type: 'sphere', parentNode: animGroup,
        center: [tree.canopyCenter[0], treeBaseY + tree.canopyCenter[1] + 0.12 * S, tree.canopyCenter[2]],
        radius: Math.max(tree.canopyRadius, L.canopyScale * 1.25), layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}