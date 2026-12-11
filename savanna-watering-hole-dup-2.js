// Asset: savanna_watering_hole | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Savanna Watering Hole Diorama: stepped ochre basin, turquoise pool, umbrella acacia, kopje rock, termite mound, and optional reserve lantern post.

export const meta = {
    id: 'savanna_watering_hole',
    name: 'Savanna Watering Hole',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_diorama', 'water_basin', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['savanna', 'watering_hole', 'oasis', 'acacia', 'outback', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'golden_dry', options: ['golden_dry', 'rainy_lush', 'sunset_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poolSpan: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.4, step: 0.4 },
        acaciaHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.4, step: 0.4 },
        hasReservePostAndLog: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Dry Waterhole', values: { season: 'golden_dry', accentColor: '', poolSpan: 4.6, acaciaHeight: 3.6, hasReservePostAndLog: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Outback Pond', values: { season: 'golden_dry', accentColor: '', poolSpan: 3.8, acaciaHeight: 2.8, hasReservePostAndLog: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Lush Serengeti Oasis', values: { season: 'rainy_lush', accentColor: '', poolSpan: 5.4, acaciaHeight: 4.4, hasReservePostAndLog: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Dusk Waterhole', values: { season: 'sunset_ochre', accentColor: '#FF9E2C', poolSpan: 4.6, acaciaHeight: 4.0, hasReservePostAndLog: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Untamed Basin', values: { season: 'rainy_lush', accentColor: '#38D9C0', poolSpan: 5.0, acaciaHeight: 3.2, hasReservePostAndLog: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_termite_mound', 'savanna_baobab_grove', 'savanna_safari_camp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['golden_dry', 'rainy_lush', 'sunset_ochre'], 'golden_dry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poolSpan = clamp(options.poolSpan, 3.8, 5.4, 4.6);
    const acaciaHeight = clamp(options.acaciaHeight, 2.8, 4.4, 3.6);
    const hasReservePostAndLog = options.hasReservePostAndLog !== undefined ? Boolean(options.hasReservePostAndLog) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, poolSpan, acaciaHeight, hasReservePostAndLog, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        golden_dry: {
            earth: '#9A5B36', sand: '#DFB978', mud: '#6E4C32', rock: '#8C7A68',
            bark: '#6A4930', timber: '#7A5230', canopyMain: '#638C3B', canopyAccent: '#8CA844',
            grassBase: '#8E8438', grassTip: '#D8BD5C', reed: '#5A7F3A', waterDeep: '#1E7E8C',
            waterSurf: '#52C4D4', lotus: '#F59BB2', glow: '#FF9E2C'
        },
        rainy_lush: {
            earth: '#7A4D30', sand: '#C8A96E', mud: '#593E28', rock: '#7A7E78',
            bark: '#5C3F28', timber: '#6E4A2C', canopyMain: '#3E8A42', canopyAccent: '#65B24C',
            grassBase: '#3E7A38', grassTip: '#89C854', reed: '#3D8448', waterDeep: '#16758E',
            waterSurf: '#48D1DF', lotus: '#FFB3C6', glow: '#38D9C0'
        },
        sunset_ochre: {
            earth: '#8C482B', sand: '#D89F62', mud: '#603B26', rock: '#826758',
            bark: '#5E3D28', timber: '#6C4426', canopyMain: '#6E7F34', canopyAccent: '#A6983E',
            grassBase: '#8A6F32', grassTip: '#DFAC54', reed: '#647638', waterDeep: '#1F6A7E',
            waterSurf: '#5AAEC4', lotus: '#FFA094', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.golden_dry;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: poolSpan * S,
        plinthD: (poolSpan * 0.86) * S,
        plinthH: 0.36 * S,
        rPoolX: (poolSpan * 0.29) * S,
        rPoolZ: (poolSpan * 0.24) * S,
        waterSurfaceY: 0.49 * S,
        waterDeepY: 0.45 * S,
        mudBedY: 0.38 * S,
        acaciaH: acaciaHeight * S,
        acaciaX: -(poolSpan * 0.25) * S,
        acaciaZ: -(poolSpan * 0.21) * S,
        kopjeX: (poolSpan * 0.24) * S,
        kopjeZ: -(poolSpan * 0.19) * S,
        moundX: (poolSpan * 0.04) * S,
        moundZ: -(poolSpan * 0.30) * S,
        postX: -(poolSpan * 0.28) * S,
        postZ: (poolSpan * 0.21) * S,
        logX: (poolSpan * 0.23) * S,
        logZ: (poolSpan * 0.18) * S,
        hasReservePostAndLog
    });

    const matEarth = makeMat('mat_savanna_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_savanna_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.88, metalness: 0.02
    });
    const matMud = makeMat('mat_savanna_mud', 'secondary_trim', {
        color: pal.mud, roughness: 0.54, metalness: 0.04
    });
    const matRock = makeMat('mat_kopje_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03
    });
    const matBark = makeMat('mat_acacia_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matTimber = makeMat('mat_reserve_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matCanopyMain = makeMat('mat_acacia_canopy_main', 'primary_surface', {
        color: pal.canopyMain, roughness: 0.78, metalness: 0.02
    });
    const matCanopyAccent = makeMat('mat_acacia_canopy_accent', 'secondary_trim', {
        color: pal.canopyAccent, roughness: 0.76, metalness: 0.02
    });
    const matReed = makeMat('mat_shore_reed', 'primary_surface', {
        color: pal.reed, roughness: 0.72, metalness: 0.02
    });
    const matNest = makeMat('mat_weaver_nest', 'cloth_accent', {
        color: '#C9A25B', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWaterDeep = makeMat('mat_water_deep', 'primary_surface', {
        color: pal.waterDeep, roughness: 0.14, metalness: 0.12
    });
    const matWaterSurf = makeMat('mat_water_surface', 'glass_clear', {
        color: pal.waterSurf, roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matWaterSurf, { scrollUV: [0.018, 0.012] });

    const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF2D6', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLotus = makeMat('mat_lotus_bloom', 'organic_skin', {
        color: pal.lotus, roughness: 0.44, metalness: 0.02
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 19, baseColor: pal.grassBase, tipColor: pal.grassTip
    });
    const matGrassTuft = makeMat('mat_savanna_grass', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.golden_dry;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_savanna_earth) matByName.mat_savanna_earth.color.set(p.earth);
        if (matByName.mat_savanna_sand) matByName.mat_savanna_sand.color.set(p.sand);
        if (matByName.mat_savanna_mud) matByName.mat_savanna_mud.color.set(p.mud);
        if (matByName.mat_kopje_rock) matByName.mat_kopje_rock.color.set(p.rock);
        if (matByName.mat_acacia_bark) matByName.mat_acacia_bark.color.set(p.bark);
        if (matByName.mat_reserve_timber) matByName.mat_reserve_timber.color.set(p.timber);
        if (matByName.mat_acacia_canopy_main) matByName.mat_acacia_canopy_main.color.set(p.canopyMain);
        if (matByName.mat_acacia_canopy_accent) matByName.mat_acacia_canopy_accent.color.set(p.canopyAccent);
        if (matByName.mat_shore_reed) matByName.mat_shore_reed.color.set(p.reed);
        if (matByName.mat_water_deep) matByName.mat_water_deep.color.set(p.waterDeep);
        if (matByName.mat_water_surface) matByName.mat_water_surface.color.set(p.waterSurf);
        if (matByName.mat_lotus_bloom) matByName.mat_lotus_bloom.color.set(p.lotus);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Savanna Diorama Plinth & Top Sand Cap
    const plinth = markNamedPart(makeMesh(
        'savanna_earth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45, 0.96),
        matEarth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandDeckH = 0.08 * S;
    const sandDeck = markNamedPart(makeMesh(
        'savanna_sand_deck',
        makeRoundedBox(L.plinthW - 0.18 * S, sandDeckH, L.plinthD - 0.18 * S, 0.06 * S, 2, 2.4),
        matSand
    ));
    sandDeck.position.set(0, L.plinthH + sandDeckH * 0.35, 0);
    animGroup.add(sandDeck);

    // 2. Sculpted Water Basin (Mud Bed + Deep Opaque Water + Translucent Glossy Water Surface)
    const mudBedGeo = makeLatheProfile([
        [0, 0],
        [L.rPoolX * 1.12, 0],
        [L.rPoolX * 1.08, 0.05 * S],
        [L.rPoolX * 0.98, 0.07 * S],
        [0, 0.06 * S]
    ], 24, [1.0, 1.0, L.rPoolZ / L.rPoolX], 35);
    const mudBed = markNamedPart(makeMesh('water_mud_bed', mudBedGeo, matMud));
    mudBed.position.set(0.04 * S, L.mudBedY, 0.10 * S);
    animGroup.add(mudBed);

    const waterDeepGeo = makeLatheProfile([
        [0, 0],
        [L.rPoolX * 1.02, 0],
        [L.rPoolX * 0.96, 0.06 * S],
        [0, 0.06 * S]
    ], 24, [1.0, 1.0, L.rPoolZ / L.rPoolX], 35);
    const waterDeep = makeMesh('water_inner_body', waterDeepGeo, matWaterDeep, false);
    waterDeep.position.set(0.04 * S, L.waterDeepY - 0.05 * S, 0.10 * S);
    animGroup.add(waterDeep);

    const waterSurfGeo = makeLatheProfile([
        [0, 0],
        [L.rPoolX * 1.01, 0],
        [L.rPoolX * 0.99, 0.03 * S],
        [0, 0.03 * S]
    ], 24, [1.0, 1.0, L.rPoolZ / L.rPoolX], 35);
    const waterSurf = markNamedPart(makeMesh('water_surface', waterSurfGeo, matWaterSurf, false));
    waterSurf.position.set(0.04 * S, L.waterSurfaceY - 0.03 * S, 0.10 * S);
    animGroup.add(waterSurf);

    // 3. Organic Surrounding Shore Banks (Clamped Strictly Inside Plinth Bounds)
    const bankConfigs = [
        { name: 'bank_mound_nw', x: -L.plinthW * 0.27, z: -L.plinthD * 0.22, r: 0.72 * S, sx: 1.35, sy: 0.42, sz: 1.15, mat: matSand },
        { name: 'bank_mound_ne', x: L.plinthW * 0.25, z: -L.plinthD * 0.21, r: 0.68 * S, sx: 1.32, sy: 0.44, sz: 1.10, mat: matSand },
        { name: 'bank_mound_n', x: 0.0, z: -L.plinthD * 0.29, r: 0.62 * S, sx: 1.45, sy: 0.36, sz: 0.85, mat: matSand },
        { name: 'bank_mound_w', x: -L.plinthW * 0.32, z: 0.08 * S, r: 0.56 * S, sx: 0.95, sy: 0.34, sz: 1.35, mat: matSand },
        { name: 'bank_mound_e', x: L.plinthW * 0.31, z: 0.12 * S, r: 0.58 * S, sx: 0.92, sy: 0.36, sz: 1.28, mat: matSand },
        { name: 'bank_mound_sw', x: -L.plinthW * 0.24, z: L.plinthD * 0.25, r: 0.54 * S, sx: 1.20, sy: 0.30, sz: 0.92, mat: matSand }
    ];
    for (const bc of bankConfigs) {
        const halfW = bc.r * bc.sx;
        const halfD = bc.r * bc.sz;
        const cx = clamp(bc.x, -(L.plinthW * 0.47 - halfW * 0.65), L.plinthW * 0.47 - halfW * 0.65, bc.x);
        const cz = clamp(bc.z, -(L.plinthD * 0.47 - halfD * 0.65), L.plinthD * 0.47 - halfD * 0.65, bc.z);
        const mGeo = makeSmoothBlob(bc.r, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 1.6, scaleX: bc.sx, scaleY: bc.sy, scaleZ: bc.sz, seed: Math.floor(rand() * 99) + 1 });
        const mound = makeMesh(bc.name, mGeo, bc.mat);
        mound.position.set(cx, L.plinthH + 0.06 * S, cz);
        animGroup.add(mound);
    }

    // Front +Z Muddy Drinking Apron + Animal Tracks Decal
    const mudApron = markNamedPart(makeMesh(
        'drinking_mud_apron',
        makeRoundedBox(1.24 * S, 0.10 * S, 0.86 * S, 0.04 * S, 2, 2.3),
        matMud
    ));
    mudApron.position.set(0.02 * S, L.plinthH + 0.06 * S, L.rPoolZ + 0.36 * S);
    animGroup.add(mudApron);

    const tracksDecalMat = makeCanvasDecal('mat_pool_tracks_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(52, 32, 18, 0.55)';
        const prints = [
            [w * 0.34, h * 0.72, -0.25],
            [w * 0.42, h * 0.48, -0.18],
            [w * 0.52, h * 0.28, -0.10],
            [w * 0.64, h * 0.64, 0.22],
            [w * 0.58, h * 0.42, 0.15]
        ];
        for (const [px, py, rot] of prints) {
            ctx2d.save();
            ctx2d.translate(px, py);
            ctx2d.rotate(rot);
            ctx2d.beginPath();
            ctx2d.ellipse(-w * 0.018, 0, w * 0.016, h * 0.038, 0.18, 0, Math.PI * 2);
            ctx2d.ellipse(w * 0.018, 0, w * 0.016, h * 0.038, -0.18, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.02, clipCircle: true });
    mountSurfaceDecal('shore_hoof_tracks', mudApron, tracksDecalMat, [0.76 * S, 0.76 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Hero Asymmetric Umbrella Acacia Tree (Rear-Left Knoll)
    const tree = makeBranchingTree('acacia_trunk', matBark, {
        trunkHeight: L.acaciaH,
        baseRadius: 0.25 * S,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.16,
        seed: 42
    });
    tree.group.position.set(L.acaciaX, L.plinthH * 0.76, L.acaciaZ);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Wide Flat-Topped Vinyl Cloud-Puff Acacia Canopy Pads
    const canopyCenterWorld = [
        L.acaciaX + tree.canopyCenter[0],
        L.plinthH * 0.76 + tree.canopyCenter[1],
        L.acaciaZ + tree.canopyCenter[2]
    ];
    const mainPadGeo = makeSmoothBlob(0.76 * S, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 1.8, scaleX: 1.95, scaleY: 0.36, scaleZ: 1.78, seed: 11
    });
    const mainCanopy = markNamedPart(makeMesh('acacia_canopy_crown', mainPadGeo, matCanopyMain));
    mainCanopy.position.set(canopyCenterWorld[0], canopyCenterWorld[1] + 0.12 * S, canopyCenterWorld[2]);
    animGroup.add(mainCanopy);

    const upperPadGeo = makeSmoothBlob(0.58 * S, {
        wSeg: 12, hSeg: 9, amp: 0.09, freq: 2.0, scaleX: 1.75, scaleY: 0.34, scaleZ: 1.62, seed: 23
    });
    const upperCanopy = makeMesh('acacia_canopy_top_tier', upperPadGeo, matCanopyAccent);
    upperCanopy.position.set(canopyCenterWorld[0] + 0.18 * S, canopyCenterWorld[1] + 0.38 * S, canopyCenterWorld[2] - 0.06 * S);
    animGroup.add(upperCanopy);

    const tipCount = Math.min(4, tree.branchTips.length);
    for (let ti = 0; ti < tipCount; ti++) {
        const tip = tree.branchTips[ti];
        const rSub = (0.42 + (ti % 2) * 0.08) * S;
        const subGeo = makeSmoothBlob(rSub, {
            wSeg: 10, hSeg: 8, amp: 0.10, freq: 1.9, scaleX: 1.65, scaleY: 0.38, scaleZ: 1.55, seed: 31 + ti * 7
        });
        const subMesh = makeMesh(`acacia_canopy_lobe_${ti + 1}`, subGeo, ti % 2 === 0 ? matCanopyMain : matCanopyAccent);
        subMesh.position.set(
            L.acaciaX + tip.pos[0],
            L.plinthH * 0.76 + tip.pos[1] + 0.05 * S,
            L.acaciaZ + tip.pos[2]
        );
        animGroup.add(subMesh);
    }

    // Hanging Woven Weaver-Bird Nests under Outer Acacia Canopy
    const nestGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 0.85, scaleY: 1.28, scaleZ: 0.85, seed: 77 });
    for (const [ni, dx, dz] of [[1, 0.78 * S, 0.42 * S], [2, -0.68 * S, 0.36 * S]]) {
        const topPos = [canopyCenterWorld[0] + dx, canopyCenterWorld[1] + 0.02 * S, canopyCenterWorld[2] + dz];
        const botPos = [topPos[0], topPos[1] - 0.24 * S, topPos[2]];
        makeStrutBetween(`weaver_nest_cord_${ni}`, topPos, botPos, 0.012 * S, matBark, { parent: animGroup, embed: 0.02 * S });
        const nest = makeMesh(`weaver_nest_${ni}`, nestGeo, matNest);
        nest.position.set(botPos[0], botPos[1] - 0.06 * S, botPos[2]);
        nest.rotation.z = (ni === 1 ? 0.08 : -0.07);
        animGroup.add(nest);
    }
    nestGeo.dispose();

    // 5. Kopje Granite Boulder Outcrop (Rear-Right) & Termite Mound Spire (Back-3/4 Polish)
    const kopjeGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.38 * S, 0], r: [0.58 * S, 0.46 * S, 0.50 * S] },
        { op: 'add', pos: [0.42 * S, 0.24 * S, 0.16 * S], r: [0.38 * S, 0.30 * S, 0.36 * S] },
        { op: 'add', pos: [-0.36 * S, 0.22 * S, -0.12 * S], r: [0.34 * S, 0.28 * S, 0.32 * S] },
        { op: 'add', pos: [0.12 * S, 0.68 * S, -0.08 * S], r: [0.34 * S, 0.28 * S, 0.30 * S] },
        { op: 'sub', pos: [-0.12 * S, 0.42 * S, 0.34 * S], r: 0.20 * S }
    ], { resolution: 20, blend: 0.22, noiseAmp: 0.026, noiseFreq: 2.2, creaseAO: 0.28, seed: 55 });
    const kopjeMesh = markNamedPart(makeMesh('kopje_boulder_outcrop', kopjeGeo, matRock));
    kopjeMesh.position.set(L.kopjeX, L.plinthH * 0.85, L.kopjeZ);
    animGroup.add(kopjeMesh);

    const boulderGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.08, seed: 63 });
    for (const [bi, bx, bz, sc, ry] of [
        [1, L.kopjeX - 0.56 * S, L.kopjeZ + 0.38 * S, 0.92, 0.4],
        [2, L.acaciaX + 0.52 * S, L.acaciaZ + 0.44 * S, 0.84, 1.3],
        [3, -L.plinthW * 0.31, -0.02 * S, 0.76, 2.1]
    ]) {
        const b = makeMesh(`shore_boulder_${bi}`, boulderGeo, matRock);
        b.position.set(bx, L.plinthH + 0.10 * S, bz);
        b.scale.setScalar(sc);
        b.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        animGroup.add(b);
    }
    boulderGeo.dispose();

    const termiteGeo = makeLatheProfile([
        [0, 0],
        [0.34 * S, 0],
        [0.30 * S, 0.22 * S],
        [0.24 * S, 0.56 * S],
        [0.16 * S, 0.94 * S],
        [0.10 * S, 1.24 * S],
        [0.05 * S, 1.38 * S],
        [0, 1.42 * S]
    ], 14, [1.08, 1.0, 0.94], 42);
    const termiteMound = markNamedPart(makeMesh('savanna_termite_mound', termiteGeo, matEarth));
    termiteMound.position.set(L.moundX, L.plinthH * 0.86, L.moundZ);
    animGroup.add(termiteMound);

    const termiteSpireGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.12 * S, 0.42 * S], [0.05 * S, 0.76 * S], [0, 0.82 * S]
    ], 10, [1.0, 1.0, 1.0], 42);
    const termiteSide = makeMesh('savanna_termite_spire', termiteSpireGeo, matEarth);
    termiteSide.position.set(L.moundX + 0.20 * S, L.plinthH * 0.86, L.moundZ + 0.08 * S);
    termiteSide.rotation.z = -0.10;
    animGroup.add(termiteSide);

    // 6. Floating Water Lily Pads, Lotus Blossom, Shore Reeds & Savanna Grass Tufts
    const padGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.23 * S, 0.022 * S], [0.18 * S, 0.028 * S], [0, 0.024 * S]
    ], 16, [1.0, 1.0, 0.92], 35);
    for (const [pi, px, pz, sc, ry] of [
        [1, -0.34 * S, 0.24 * S, 1.0, 0.3],
        [2, 0.42 * S, -0.06 * S, 0.84, 1.8],
        [3, -0.08 * S, -0.22 * S, 0.76, 3.1]
    ]) {
        const pad = makeMesh(`water_lily_pad_${pi}`, padGeo, matCanopyMain, false);
        pad.position.set(px, L.waterSurfaceY + 0.004 * S, pz);
        pad.scale.setScalar(sc);
        pad.rotation.y = ry;
        animGroup.add(pad);
    }
    padGeo.dispose();

    const lotusBase = makeMesh(
        'water_lotus_bloom',
        makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 88 }),
        matLotus,
        false
    );
    lotusBase.position.set(-0.34 * S, L.waterSurfaceY + 0.055 * S, 0.24 * S);
    animGroup.add(lotusBase);

    const reedClusters = [
        [-L.rPoolX * 0.92, -0.12 * S],
        [-L.rPoolX * 0.78, L.rPoolZ * 0.76],
        [L.rPoolX * 0.94, -0.20 * S],
        [L.rPoolX * 0.74, -L.rPoolZ * 0.78]
    ];
    const cattailHeadGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.02 * S], [0.032 * S, 0.08 * S], [0.028 * S, 0.14 * S], [0, 0.16 * S]
    ], 8, null, 35);
    for (const [ci, [rx, rz]] of reedClusters.entries()) {
        for (let r = 0; r < 3; r++) {
            const ang = (r / 3) * Math.PI * 2 + ci * 0.7;
            const ox = rx + Math.cos(ang) * 0.09 * S;
            const oz = rz + Math.sin(ang) * 0.09 * S;
            const hReed = (0.58 + (r % 2) * 0.18) * S;
            const leanX = Math.cos(ang) * 0.11 * S;
            const leanZ = Math.sin(ang) * 0.11 * S;
            const stalkGeo = makeTaperedTube(
                [[0, 0, 0], [leanX * 0.45, hReed * 0.52, leanZ * 0.45], [leanX, hReed, leanZ]],
                [0.018 * S, 0.014 * S, 0.008 * S],
                6, 6
            );
            const stalk = makeMesh(`shore_reed_${ci + 1}_${r + 1}`, stalkGeo, matReed);
            stalk.position.set(ox, L.plinthH + 0.02 * S, oz);
            animGroup.add(stalk);
            if (r === 0) {
                const head = makeMesh(`reed_cattail_${ci + 1}`, cattailHeadGeo, matBark);
                head.position.set(ox + leanX * 0.92, L.plinthH + 0.02 * S + hReed * 0.88, oz + leanZ * 0.92);
                animGroup.add(head);
            }
        }
    }
    cattailHeadGeo.dispose();

    const grassSpots = [
        [-L.plinthW * 0.34, -L.plinthD * 0.08, 1.05],
        [-L.plinthW * 0.16, -L.plinthD * 0.34, 0.95],
        [L.plinthW * 0.34, -L.plinthD * 0.04, 1.10],
        [L.plinthW * 0.28, L.plinthD * 0.28, 0.92],
        [-L.plinthW * 0.22, L.plinthD * 0.32, 0.88],
        [L.moundX - 0.34 * S, L.moundZ + 0.14 * S, 0.96]
    ];
    for (const [gi, [gx, gz, sc]] of grassSpots.entries()) {
        const clump = makeGroundFoliageClump(`savanna_grass_clump_${gi + 1}`, matGrassTuft, {
            blades: 7, width: 0.42 * S * sc, height: 0.44 * S * sc, tiltDeg: 24, shadow: false
        });
        clump.position.set(gx, L.plinthH + 0.08 * S, gz);
        clump.rotation.y = gi * 1.1;
        animGroup.add(clump);
    }

    // 7. Structure Toggle: Safari Reserve Signpost, Lantern, Fallen Log & Stepping Stones
    let postMesh = null;
    if (L.hasReservePostAndLog) {
        const postH = 1.62 * S;
        const postBaseY = L.plinthH + 0.04 * S;
        postMesh = markNamedPart(makeMesh(
            'reserve_signpost',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, postH, 0.16 * S, 0.025 * S, 2, 2.5, 0.90)),
            matTimber
        ));
        postMesh.position.set(L.postX, postBaseY + postH * 0.5, L.postZ);
        animGroup.add(postMesh);

        const postCap = makeMesh('reserve_post_cap', makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5), matBrass);
        postCap.position.set(L.postX, postBaseY + postH + 0.03 * S, L.postZ);
        animGroup.add(postCap);

        const armY = postBaseY + postH - 0.16 * S;
        makeStrutBetween('sign_arm_right', [L.postX, armY, L.postZ], [L.postX + 0.66 * S, armY, L.postZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('sign_brace_right', [L.postX, armY - 0.34 * S, L.postZ], [L.postX + 0.34 * S, armY, L.postZ], 0.024 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_arm_left', [L.postX, armY - 0.08 * S, L.postZ], [L.postX - 0.36 * S, armY - 0.08 * S, L.postZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const signBoard = markNamedPart(makeMesh(
            'reserve_sign_board',
            makeRoundedBox(0.56 * S, 0.34 * S, 0.06 * S, 0.018 * S, 2, 2.5),
            matTimber
        ));
        signBoard.position.set(L.postX + 0.36 * S, armY - 0.30 * S, L.postZ);
        animGroup.add(signBoard);

        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'r' : 'l'}`, [L.postX + 0.36 * S + dx, armY, L.postZ], [L.postX + 0.36 * S + dx, armY - 0.14 * S, L.postZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const signDecalMat = makeCanvasDecal('mat_reserve_sign_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: '#5B3A1E', primaryColor: '#E8B84B', accentColor: '#D96B38'
            });
            ctx2d.fillStyle = '#FFF5DF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('WATERHOLE 04', w * 0.5, h * 0.78, w * 0.84);
        }, { width: 512, height: 320, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('reserve_sign_face_f', signBoard, signDecalMat, [0.48 * S, 0.28 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
        mountSurfaceDecal('reserve_sign_face_b', signBoard, signDecalMat, [0.48 * S, 0.28 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Hanging Safari Brass Lantern
        const lanX = L.postX - 0.32 * S;
        const lanTopY = armY - 0.08 * S;
        makeStrutBetween('lantern_hang_chain', [lanX, lanTopY, L.postZ], [lanX, lanTopY - 0.14 * S, L.postZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCap = makeMesh('lantern_brass_cap', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.09 * S, 0.05 * S], [0.04 * S, 0.09 * S], [0, 0.10 * S]
        ], 12, null, 35), matBrass);
        lanCap.position.set(lanX, lanTopY - 0.22 * S, L.postZ);
        animGroup.add(lanCap);

        const lanBase = makeMesh('lantern_brass_base', makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.10 * S, 0.04 * S], [0, 0.04 * S]
        ], 12, null, 35), matBrass);
        lanBase.position.set(lanX, lanTopY - 0.44 * S, L.postZ);
        animGroup.add(lanBase);

        const lanGlass = makeMesh('lantern_glass_globe', makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.092 * S, 0.09 * S], [0.075 * S, 0.18 * S], [0, 0.18 * S]
        ], 12, null, 35), matLanternGlass, false);
        lanGlass.position.set(lanX, lanTopY - 0.40 * S, L.postZ);
        animGroup.add(lanGlass);

        const lanCore = markNamedPart(makeMesh('lantern_flame_core', makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.35 }), matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.32 * S, L.postZ);
        animGroup.add(lanCore);

        // Fallen Savanna Log on Opposite (+X, +Z) Shore
        const logGeo = makeTaperedTube(
            [[-0.48 * S, 0.10 * S, 0.14 * S], [0, 0.14 * S, 0], [0.46 * S, 0.12 * S, -0.18 * S]],
            [0.14 * S, 0.16 * S, 0.11 * S],
            10, 10
        );
        const fallenLog = markNamedPart(makeMesh('fallen_acacia_log', logGeo, matBark));
        fallenLog.position.set(L.logX, L.plinthH + 0.02 * S, L.logZ);
        animGroup.add(fallenLog);

        // Stepping Stones across Muddy Drinking Apron
        const stepGeo = makeRoundedBox(0.28 * S, 0.07 * S, 0.22 * S, 0.03 * S, 2, 2.3);
        for (const [si, sx, sz, ry] of [
            [1, -0.26 * S, L.rPoolZ + 0.46 * S, 0.24],
            [2, 0.12 * S, L.rPoolZ + 0.56 * S, -0.18],
            [3, 0.44 * S, L.rPoolZ + 0.36 * S, 0.42]
        ]) {
            const st = makeMesh(`shore_stepping_stone_${si}`, stepGeo, matRock);
            st.position.set(sx, L.plinthH + 0.10 * S, sz);
            st.rotation.y = ry;
            animGroup.add(st);
        }
        stepGeo.dispose();
    }

    // 8. Localized Night Firefly Accents (<= 2% Surface Area)
    if (nightMode) {
        const orbGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        for (const [fi, fx, fy, fz] of [
            [1, -0.62 * S, L.waterSurfaceY + 0.46 * S, 0.52 * S],
            [2, 0.54 * S, L.waterSurfaceY + 0.62 * S, -0.24 * S],
            [3, L.acaciaX + 0.42 * S, canopyCenterWorld[1] - 0.36 * S, L.acaciaZ + 0.44 * S]
        ]) {
            const orb = makeMesh(`night_firefly_${fi}`, orbGeo, matGlow, false);
            orb.position.set(fx, fy, fz);
            orb.userData.allowFloat = true;
            animGroup.add(orb);
        }
        orbGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0.02 * S, L.plinthH + 0.11 * S, L.rPoolZ + 0.42 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('tile_center', animGroup, [0.04 * S, L.waterSurfaceY + 0.02 * S, 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [canopyCenterWorld[0], canopyCenterWorld[1] + 0.68 * S, canopyCenterWorld[2]], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_diorama_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.group, { name: 'col_acacia_tree', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(kopjeMesh, { name: 'col_kopje_rock', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (postMesh) {
        addAutoCollider(postMesh, { name: 'col_reserve_post', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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