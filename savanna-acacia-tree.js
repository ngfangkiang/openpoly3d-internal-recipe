// Asset: savanna_acacia_tree | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Layered umbrella-thorn acacia with flared roots, cloud-puff canopy tiers, weaver nest, termite mound & trail lanterns.

export const meta = {
    id: 'savanna_acacia_tree',
    name: 'Savanna Acacia Tree',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_landmark', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['tree', 'acacia', 'savanna', 'outback', 'nature', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'golden_savanna', options: ['golden_savanna', 'emerald_wet', 'crimson_dusk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.4, step: 0.3 },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasNestAndTermiteMound: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Savanna Acacia', values: { season: 'golden_savanna', accentColor: '', trunkHeight: 4.4, canopyTiers: 3, hasNestAndTermiteMound: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Wet-Season Sapling', values: { season: 'emerald_wet', accentColor: '', trunkHeight: 3.6, canopyTiers: 2, hasNestAndTermiteMound: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Umbrella Giant', values: { season: 'golden_savanna', accentColor: '', trunkHeight: 5.4, canopyTiers: 4, hasNestAndTermiteMound: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Dusk Lantern Oasis', values: { season: 'crimson_dusk', accentColor: '#FF9E2C', trunkHeight: 4.7, canopyTiers: 3, hasNestAndTermiteMound: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Windswept Acacia', values: { season: 'crimson_dusk', accentColor: '#FFBE42', trunkHeight: 5.1, canopyTiers: 2, hasNestAndTermiteMound: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_baobab_tree', 'savanna_watering_hole', 'savanna_safari_camp_tent', 'savanna_giraffe_companion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['golden_savanna', 'emerald_wet', 'crimson_dusk'], 'golden_savanna');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.6, 5.4, 4.4);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasNestAndTermiteMound = options.hasNestAndTermiteMound !== undefined ? Boolean(options.hasNestAndTermiteMound) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasNestAndTermiteMound, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        golden_savanna: {
            bark: '#6E4B32', earth: '#B86E42', turf: '#C89B4B', rock: '#8C7462',
            foliage: '#6D993E', foliageDeep: '#4B702A', blossom: '#F4D378',
            grassBase: '#9C8A3A', grassTip: '#D9BC62', nest: '#B68A4C',
            mound: '#A65434', glow: '#FF9E2C'
        },
        emerald_wet: {
            bark: '#5C402B', earth: '#8C5E3C', turf: '#6C9A42', rock: '#7A7874',
            foliage: '#469442', foliageDeep: '#2C6932', blossom: '#FFF2B8',
            grassBase: '#3F7D34', grassTip: '#7EC452', nest: '#A88248',
            mound: '#8F4D32', glow: '#FFD15C'
        },
        crimson_dusk: {
            bark: '#56392A', earth: '#9E5438', turf: '#B57242', rock: '#735C58',
            foliage: '#8C8436', foliageDeep: '#5E5924', blossom: '#F29E52',
            grassBase: '#8F6A34', grassTip: '#D6944A', nest: '#A17440',
            mound: '#8C432C', glow: '#FF8A2B'
        }
    };
    const pal = PALETTES[season] || PALETTES.golden_savanna;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const trunkH = trunkHeight * S;
    const canopyBaseY = plinthH + trunkH * 0.72;
    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 2.05 * S,
        trunkH,
        rTrunkBase: 0.30 * S,
        forkY: plinthH + trunkH * 0.56,
        canopyBaseY,
        canopyTopY: canopyBaseY + (canopyTiers - 1) * 0.42 * S + 0.62 * S,
        rCanopyMain: (1.85 + canopyTiers * 0.12) * S,
        perchX: 1.28 * S,
        perchY: plinthH + trunkH * 0.70,
        perchZ: 0.74 * S
    });

    const matEarth = makeMat('mat_acacia_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matTurf = makeMat('mat_acacia_turf', 'primary_surface', { color: pal.turf, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matRock = makeMat('mat_acacia_rock', 'stone_mineral', { color: pal.rock, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset });
    const matBark = makeMat('mat_acacia_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', weathering: 'subtle' });
    const matFoliage = makeMat('mat_acacia_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.62, metalness: 0.02 });
    const matFoliageDeep = makeMat('mat_acacia_foliage_deep', 'secondary_trim', { color: pal.foliageDeep, roughness: 0.68, metalness: 0.02 });
    const matBlossom = makeMat('mat_acacia_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.46, metalness: 0.04 });
    const matNest = makeMat('mat_acacia_nest', 'wood_natural', { color: pal.nest, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket' });
    const matMound = makeMat('mat_acacia_mound', 'stone_mineral', { color: pal.mound, roughness: 0.89, metalness: 0.02, microKind: 'stone' });
    const matBrass = makeMat('mat_acacia_brass', 'metal_hardware', { color: '#C99846', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_acacia_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, seed: seed + 17, baseColor: pal.grassBase, tipColor: pal.grassTip });
    const matGrassCard = makeMat('mat_acacia_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, transparent: false,
        roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.golden_savanna;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_acacia_earth) matByName.mat_acacia_earth.color.set(p.earth);
        if (matByName.mat_acacia_turf) matByName.mat_acacia_turf.color.set(p.turf);
        if (matByName.mat_acacia_rock) matByName.mat_acacia_rock.color.set(p.rock);
        if (matByName.mat_acacia_bark) matByName.mat_acacia_bark.color.set(p.bark);
        if (matByName.mat_acacia_foliage) matByName.mat_acacia_foliage.color.set(p.foliage);
        if (matByName.mat_acacia_foliage_deep) matByName.mat_acacia_foliage_deep.color.set(p.foliageDeep);
        if (matByName.mat_acacia_blossom) matByName.mat_acacia_blossom.color.set(p.blossom);
        if (matByName.mat_acacia_nest) matByName.mat_acacia_nest.color.set(p.nest);
        if (matByName.mat_acacia_mound) matByName.mat_acacia_mound.color.set(p.mound);
        if (matByName.mat_acacia_lantern_glow) {
            matByName.mat_acacia_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_acacia_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_acacia_lantern_glow, g, 1.55);
        }
    });

    // 1. Layered Miniature Savanna Plinth (Watertight Lathe)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.91, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('acacia_savanna_plinth', makeLatheProfile(plinthProfile, 24), matEarth));
    animGroup.add(plinthMesh);

    const turfCapProfile = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.87, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.86, L.plinthH + 0.03 * S],
        [L.rPlinth * 0.72, L.plinthH + 0.06 * S],
        [0, L.plinthH + 0.08 * S]
    ];
    const turfCap = markNamedPart(makeMesh('acacia_turf_mound', makeLatheProfile(turfCapProfile, 22), matTurf));
    animGroup.add(turfCap);

    // 2. Branching Bark Trunk + Flared Buttress Roots + Wide Acacia Umbrella Boughs
    const treeCore = makeBranchingTree('acacia_trunk_core', matBark, {
        trunkHeight: L.trunkH * 0.86,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.12,
        seed: seed + 31
    });
    treeCore.group.position.set(0, L.plinthH - 0.04 * S, 0);
    markNamedPart(treeCore.trunkMesh);
    animGroup.add(treeCore.group);

    const rootAngles = [0.35, 1.85, 3.45, 5.05];
    for (const [ri, ang] of rootAngles.entries()) {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const reach = (0.95 + (ri % 2) * 0.18) * S;
        const rootPts = [
            [ca * 0.16 * S, L.plinthH + 0.42 * S, sa * 0.16 * S],
            [ca * reach * 0.52, L.plinthH + 0.20 * S, sa * reach * 0.52],
            [ca * reach * 0.86, L.plinthH + 0.07 * S, sa * reach * 0.86],
            [ca * reach, L.plinthH - 0.04 * S, sa * reach]
        ];
        const rootMesh = makeMesh(`acacia_root_${ri + 1}`, makeTaperedTube(rootPts, [0.16 * S, 0.12 * S, 0.08 * S, 0.04 * S], 10, 8), matBark);
        animGroup.add(rootMesh);
    }

    const boughSpecs = [
        { ang: 0.52, reach: 1.88 * S, rise: 1.48 * S, rStart: 0.16 * S },
        { ang: 1.98, reach: 1.72 * S, rise: 1.62 * S, rStart: 0.15 * S },
        { ang: 3.35, reach: 1.94 * S, rise: 1.38 * S, rStart: 0.16 * S },
        { ang: 4.82, reach: 1.64 * S, rise: 1.56 * S, rStart: 0.14 * S },
        { ang: 5.75, reach: 1.42 * S, rise: 1.24 * S, rStart: 0.13 * S }
    ];
    const boughTips = [];
    for (const [bi, bs] of boughSpecs.entries()) {
        const ca = Math.cos(bs.ang), sa = Math.sin(bs.ang);
        const y0 = L.forkY - 0.18 * S;
        const p1 = [ca * bs.reach * 0.34, y0 + bs.rise * 0.48, sa * bs.reach * 0.34];
        const p2 = [ca * bs.reach * 0.72, y0 + bs.rise * 0.88, sa * bs.reach * 0.72];
        const p3 = [ca * bs.reach, y0 + bs.rise, sa * bs.reach];
        const boughMesh = makeMesh(`acacia_bough_${bi + 1}`, makeTaperedTube([[0, y0, 0], p1, p2, p3], [bs.rStart, bs.rStart * 0.76, bs.rStart * 0.52, bs.rStart * 0.32], 12, 8), matBark);
        animGroup.add(boughMesh);
        boughTips.push({ pos: p3, mid: p2, ang: bs.ang });
    }

    // 3. Flat-Topped Umbrella Cloud-Puff Canopy Tiers
    const canopyGroup = makeGroup('acacia_canopy_group');
    animGroup.add(canopyGroup);

    const tierConfigs = [
        { x: 0.12 * S, y: L.canopyBaseY, z: 0.08 * S, r: L.rCanopyMain, sx: 1.48, sy: 0.28, sz: 1.36 },
        { x: -0.78 * S, y: L.canopyBaseY + 0.42 * S, z: -0.44 * S, r: L.rCanopyMain * 0.84, sx: 1.42, sy: 0.30, sz: 1.30 },
        { x: 0.64 * S, y: L.canopyBaseY + 0.82 * S, z: 0.36 * S, r: L.rCanopyMain * 0.72, sx: 1.36, sy: 0.31, sz: 1.24 },
        { x: -0.18 * S, y: L.canopyBaseY + 1.18 * S, z: 0.14 * S, r: L.rCanopyMain * 0.58, sx: 1.32, sy: 0.32, sz: 1.22 }
    ];

    for (let ti = 0; ti < canopyTiers; ti++) {
        const tc = tierConfigs[ti];
        const padGeo = makeSmoothBlob(tc.r * 0.72, {
            wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.3,
            scaleX: tc.sx, scaleY: tc.sy, scaleZ: tc.sz, seed: seed + ti * 29
        });
        const padMesh = markNamedPart(makeMesh(`acacia_canopy_tier_${ti + 1}`, padGeo, matFoliage));
        padMesh.position.set(tc.x, tc.y, tc.z);
        padMesh.rotation.y = ti * 0.85 + (rand() - 0.5) * 0.12;
        canopyGroup.add(padMesh);

        const underGeo = makeSmoothBlob(tc.r * 0.64, {
            wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.1,
            scaleX: tc.sx * 0.94, scaleY: tc.sy * 0.78, scaleZ: tc.sz * 0.94, seed: seed + ti * 37 + 5
        });
        const underMesh = makeMesh(`acacia_canopy_under_${ti + 1}`, underGeo, matFoliageDeep);
        underMesh.position.set(tc.x, tc.y - 0.12 * S, tc.z);
        canopyGroup.add(underMesh);

        const puffCount = 4;
        for (let pi = 0; pi < puffCount; pi++) {
            const pAng = (pi / puffCount) * Math.PI * 2 + ti * 0.65;
            const pDist = tc.r * 0.64;
            const puffGeo = makeSmoothBlob(tc.r * 0.34, {
                wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.4,
                scaleX: 1.25, scaleY: 0.42, scaleZ: 1.15, seed: seed + ti * 53 + pi * 11
            });
            const puff = makeMesh(`acacia_puff_${ti + 1}_${pi + 1}`, puffGeo, pi % 2 === 0 ? matFoliage : matFoliageDeep);
            puff.position.set(
                tc.x + Math.cos(pAng) * pDist * 0.92,
                tc.y + (pi % 2 === 0 ? 0.06 : -0.04) * S,
                tc.z + Math.sin(pAng) * pDist * 0.86
            );
            canopyGroup.add(puff);
        }

        const blossomGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.2, seed: seed + ti * 71 });
        for (let bi = 0; bi < 2; bi++) {
            const bAng = ti * 1.4 + bi * 2.8 + 0.5;
            const blossom = makeMesh(`acacia_blossom_${ti + 1}_${bi + 1}`, blossomGeo, matBlossom);
            blossom.position.set(
                tc.x + Math.cos(bAng) * tc.r * 0.46,
                tc.y + tc.r * 0.72 * tc.sy * 0.72,
                tc.z + Math.sin(bAng) * tc.r * 0.42
            );
            canopyGroup.add(blossom);
        }
        blossomGeo.dispose();
    }

    // 4. Savanna Boulders & Grounded Understory Grass Tufts (Strictly Clamped Inside Plinth)
    const boulderSpecs = [
        { x: -1.12 * S, z: 0.88 * S, r: 0.34 * S, sx: 1.35, sy: 0.72, sz: 1.05, ry: 0.45 },
        { x: 1.05 * S, z: -0.96 * S, r: 0.28 * S, sx: 1.22, sy: 0.68, sz: 1.15, ry: 1.72 },
        { x: -0.78 * S, z: 1.24 * S, r: 0.20 * S, sx: 1.18, sy: 0.76, sz: 0.96, ry: 2.35 }
    ];
    for (const [bi, bk] of boulderSpecs.entries()) {
        const bGeo = makeSmoothBlob(bk.r, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: bk.sx, scaleY: bk.sy, scaleZ: bk.sz, seed: seed + 90 + bi * 13 });
        const rock = makeMesh(`savanna_boulder_${bi + 1}`, bGeo, matRock);
        rock.position.set(bk.x, L.plinthH + bk.r * bk.sy * 0.46, bk.z);
        rock.rotation.y = bk.ry;
        animGroup.add(rock);
    }

    const grassSpots = [
        [0.86 * S, 0.98 * S, 0.54 * S, 0.48 * S],
        [-0.42 * S, 1.32 * S, 0.48 * S, 0.42 * S],
        [-1.34 * S, -0.38 * S, 0.58 * S, 0.50 * S],
        [0.44 * S, -1.28 * S, 0.52 * S, 0.46 * S],
        [1.36 * S, 0.18 * S, 0.46 * S, 0.40 * S]
    ];
    for (const [gi, [gx, gz, gw, gh]] of grassSpots.entries()) {
        const clump = makeGroundFoliageClump(`savanna_grass_clump_${gi + 1}`, matGrassCard, {
            blades: 5, width: gw, height: gh, tiltDeg: 22
        });
        clump.position.set(gx, L.plinthH + 0.02 * S, gz);
        clump.rotation.y = gi * 1.18;
        animGroup.add(clump);
    }

    // 5. Hanging Brass-Capped Savanna Trail Lanterns (3x Localized Night Accents)
    const lanternCapProfile = [
        [0, 0], [0.11 * S, 0], [0.09 * S, 0.05 * S], [0.03 * S, 0.10 * S], [0, 0.11 * S]
    ];
    const lanternCapGeo = makeLatheProfile(lanternCapProfile, 12);
    const lanternBaseProfile = [
        [0, 0], [0.07 * S, 0], [0.09 * S, 0.04 * S], [0, 0.04 * S]
    ];
    const lanternBaseGeo = makeLatheProfile(lanternBaseProfile, 12);
    const lanternCoreGeo = makeSmoothBlob(0.08 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 });

    const lanternHooks = [boughTips[0].mid, boughTips[2].mid, boughTips[3].mid];
    for (const [li, hook] of lanternHooks.entries()) {
        const drop = (0.42 + (li % 2) * 0.14) * S;
        const ly = hook[1] - drop;
        makeStrutBetween(`acacia_lantern_cord_${li + 1}`, hook, [hook[0], ly + 0.11 * S, hook[2]], 0.012 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const lCap = makeMesh(`acacia_lantern_cap_${li + 1}`, lanternCapGeo, matBrass);
        lCap.position.set(hook[0], ly + 0.06 * S, hook[2]);
        const lCore = makeMesh(`acacia_lantern_glow_${li + 1}`, lanternCoreGeo, matGlow, false);
        lCore.position.set(hook[0], ly - 0.03 * S, hook[2]);
        const lBase = makeMesh(`acacia_lantern_base_${li + 1}`, lanternBaseGeo, matBrass);
        lBase.position.set(hook[0], ly - 0.14 * S, hook[2]);
        animGroup.add(lCap, lCore, lBase);
    }
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternCoreGeo.dispose();

    // 6. Hero Asymmetric Storytelling Props: Hanging Weaver-Bird Nest, Termite Mound & Sunburst Trail Marker
    if (hasNestAndTermiteMound) {
        const nestHook = boughTips[4].pos;
        const nestY = nestHook[1] - 0.46 * S;
        makeStrutBetween('weaver_nest_vine', nestHook, [nestHook[0], nestY + 0.24 * S, nestHook[2]], 0.018 * S, matBark, { parent: animGroup, embed: 0.02 * S });

        const nestProfile = [
            [0, -0.24 * S],
            [0.14 * S, -0.22 * S],
            [0.22 * S, -0.06 * S],
            [0.20 * S, 0.12 * S],
            [0.10 * S, 0.24 * S],
            [0, 0.26 * S]
        ];
        const nestBody = markNamedPart(makeMesh('acacia_weaver_nest', makeLatheProfile(nestProfile, 14), matNest));
        nestBody.position.set(nestHook[0], nestY, nestHook[2]);
        const nestRim = makeMesh('acacia_weaver_nest_tunnel', makeTaperedTube([
            [nestHook[0], nestY - 0.10 * S, nestHook[2] + 0.14 * S],
            [nestHook[0], nestY - 0.18 * S, nestHook[2] + 0.24 * S]
        ], [0.08 * S, 0.065 * S], 6, 8), matNest);
        animGroup.add(nestBody, nestRim);

        const moundX = -1.04 * S, moundZ = -0.88 * S;
        const moundGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0, 0.92 * S, 0], r: [0.42 * S, 0.14 * S] },
            { op: 'add', a: [0.22 * S, 0, 0.10 * S], b: [0.18 * S, 0.62 * S, 0.08 * S], r: [0.26 * S, 0.10 * S] },
            { op: 'add', a: [-0.20 * S, 0, -0.14 * S], b: [-0.16 * S, 0.54 * S, -0.10 * S], r: [0.24 * S, 0.09 * S] }
        ], { resolution: 18, blend: 0.14 * S, noiseAmp: 0.025 * S, seed: seed + 111 });
        const termiteMound = markNamedPart(makeMesh('savanna_termite_mound', moundGeo, matMound));
        termiteMound.position.set(moundX, L.plinthH - 0.02 * S, moundZ);
        animGroup.add(termiteMound);

        const postX = 1.12 * S, postZ = 0.86 * S;
        const trailPost = makeMesh('savanna_trail_post', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 1.05 * S, 0.11 * S, 0.02 * S, 1, 2.5)), matBark);
        trailPost.position.set(postX, L.plinthH + 0.48 * S, postZ);
        trailPost.rotation.set(0.04, -0.35, -0.05);
        animGroup.add(trailPost);

        const plaqueBoard = markNamedPart(makeMesh('savanna_trail_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.06 * S, 0.015 * S, 2, 2.5)), matNest));
        plaqueBoard.position.set(postX, L.plinthH + 0.80 * S, postZ + 0.06 * S);
        plaqueBoard.rotation.y = -0.35;
        animGroup.add(plaqueBoard);

        const motifMat = makeCanvasDecal('mat_savanna_sunburst_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.bark, primaryColor: '#F4D378', accentColor: pal.earth });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('savanna_plaque_sunburst', plaqueBoard, motifMat, [0.44 * S, 0.28 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [L.perchX, L.perchY, L.perchZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthMesh, { name: 'col_acacia_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_acacia_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, L.plinthH + L.trunkH * 0.45, 0], radius: L.rTrunkBase * 1.15, height: L.trunkH * 0.90,
        axis: 'y', layer: 'foliage'
    });
    addAutoCollider(canopyGroup, { name: 'col_acacia_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}