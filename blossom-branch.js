// Asset: blossom_branch | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi cherry/plum blossom branch diorama on a mossy river-stone plinth
// with gnarled bough, forked twigs, 5-petal vinyl blossoms, buds, leaves, and optional hanging paper lantern.

export const meta = {
    id: 'blossom_branch',
    name: 'Sakura Blossom Branch',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_diorama', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['blossom', 'branch', 'sakura', 'cherry', 'flower', 'tree', 'nature', 'bonsai', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sakura_pink', options: ['sakura_pink', 'plum_crimson', 'ivory_peach'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        branchSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        bloomClusters: { type: 'integer', group: 'structure', default: 9, min: 5, max: 11, step: 2 },
        hasLanternCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spring Sakura Bough',
            values: { colorway: 'sakura_pink', accentColor: '', branchSpan: 1.15, bloomClusters: 9, hasLanternCharm: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Twig Cutting',
            values: { colorway: 'sakura_pink', accentColor: '', branchSpan: 0.85, bloomClusters: 5, hasLanternCharm: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Plum',
            values: { colorway: 'plum_crimson', accentColor: '', branchSpan: 1.45, bloomClusters: 11, hasLanternCharm: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Blossom Lantern',
            values: { colorway: 'sakura_pink', accentColor: '#FF9E2C', branchSpan: 1.15, bloomClusters: 7, hasLanternCharm: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Peach Arch',
            values: { colorway: 'ivory_peach', accentColor: '#FFB84D', branchSpan: 1.3, bloomClusters: 9, hasLanternCharm: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stone_garden_lantern', 'koi_pond_bridge', 'bonsai_pine_tree', 'wooden_wish_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sakura_pink', 'plum_crimson', 'ivory_peach'], 'sakura_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const branchSpan = clamp(options.branchSpan, 0.85, 1.45, 1.15);
    const bloomClusters = clampInt(options.bloomClusters, 5, 11, 9);
    const hasLanternCharm = options.hasLanternCharm !== undefined ? Boolean(options.hasLanternCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, branchSpan, bloomClusters, hasLanternCharm, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sakura_pink: {
            petal: '#FFB7CE', bud: '#F285A8', calyx: '#5F7D45', leaf: '#5EA84F',
            bark: '#5C4033', stone: '#767E89', moss: '#4E8F43',
            stamen: '#FFD15C', lantern: '#FFF0D6', glow: '#FF9E2C', brass: '#D4A24C'
        },
        plum_crimson: {
            petal: '#D94368', bud: '#A8264A', calyx: '#4E5B3C', leaf: '#4B8A49',
            bark: '#442D26', stone: '#68707A', moss: '#3F7A42',
            stamen: '#FFE066', lantern: '#FFE4C4', glow: '#FF8A2B', brass: '#CFA049'
        },
        ivory_peach: {
            petal: '#FFE4D6', bud: '#F5B097', calyx: '#69854B', leaf: '#6BB058',
            bark: '#6E4F3A', stone: '#848A92', moss: '#5A9B4B',
            stamen: '#FFC647', lantern: '#FFF6E5', glow: '#FFB84D', brass: '#D9AC54'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sakura_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanS = branchSpan * S;
    const L = strictLayout({
        S,
        spanS,
        plinthW: 0.62 * S,
        plinthH: 0.14 * S,
        plinthD: 0.48 * S,
        rootX: -0.18 * spanS,
        rootY: 0.08 * S,
        rootZ: -0.04 * S,
        boughH: 0.78 * S,
        rBase: 0.072 * S,
        rMid: 0.042 * S,
        rTip: 0.017 * S,
        rPetal: 0.048 * S,
        rLantern: 0.068 * S,
        lanternH: 0.16 * S
    });

    const matBark = makeMat('mat_blossom_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matStone = makeMat('mat_blossom_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoMode: 'cool'
    });
    const matMoss = makeMat('mat_blossom_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
    });
    const matPetal = makeMat('mat_blossom_petal', 'primary_surface', {
        color: pal.petal, roughness: 0.42, metalness: 0.03, aoMode: 'warm', aoBottom: 0.82
    });
    const matBud = makeMat('mat_blossom_bud', 'secondary_trim', {
        color: pal.bud, roughness: 0.44, metalness: 0.03, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_blossom_leaf', 'secondary_trim', {
        color: pal.leaf, roughness: 0.48, metalness: 0.03, aoMode: 'warm'
    });
    const matCalyx = makeMat('mat_blossom_calyx', 'secondary_trim', {
        color: pal.calyx, roughness: 0.62, metalness: 0.02
    });
    const matBrass = makeMat('mat_blossom_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matStamen = makeMat('mat_blossom_stamen', 'emissive_core', {
        color: pal.stamen, roughness: 0.16, metalness: 0.06,
        emissive: pal.stamen, emissiveIntensity: nightMode ? 0.48 : 0.08,
        dayEmissive: pal.stamen, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.stamen, nightEmissiveIntensity: 0.48
    });
    const matLantern = makeMat('mat_blossom_lantern', 'emissive_core', {
        color: pal.lantern, roughness: 0.22, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sakura_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blossom_petal) matByName.mat_blossom_petal.color.set(p.petal);
        if (matByName.mat_blossom_bud) matByName.mat_blossom_bud.color.set(p.bud);
        if (matByName.mat_blossom_leaf) matByName.mat_blossom_leaf.color.set(p.leaf);
        if (matByName.mat_blossom_calyx) matByName.mat_blossom_calyx.color.set(p.calyx);
        if (matByName.mat_blossom_bark) matByName.mat_blossom_bark.color.set(p.bark);
        if (matByName.mat_blossom_stone) matByName.mat_blossom_stone.color.set(p.stone);
        if (matByName.mat_blossom_moss) matByName.mat_blossom_moss.color.set(p.moss);
        if (matByName.mat_blossom_brass) matByName.mat_blossom_brass.color.set(p.brass);
        if (matByName.mat_blossom_stamen) {
            matByName.mat_blossom_stamen.color.set(p.stamen);
            setDayEmissive(matByName.mat_blossom_stamen, p.stamen, 0.08);
            setNightEmissive(matByName.mat_blossom_stamen, p.stamen, 0.48);
        }
        if (matByName.mat_blossom_lantern) {
            matByName.mat_blossom_lantern.color.set(p.lantern);
            setDayEmissive(matByName.mat_blossom_lantern, g, 0.16);
            setNightEmissive(matByName.mat_blossom_lantern, g, 1.55);
        }
    });

    const plinthGroup = makeGroup('blossom_plinth_group');
    const canopyGroup = makeGroup('blossom_canopy_group');
    animGroup.add(plinthGroup, canopyGroup);

    const plinthBase = markNamedPart(makeMesh(
        'plinth_stone_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, 2.45, 0.92),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    plinthGroup.add(plinthBase);

    const rockMound = markNamedPart(makeMesh(
        'plinth_root_boulder',
        makeSmoothBlob(0.18 * S, { wSeg: 12, hSeg: 9, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.12, seed: 11 }),
        matStone
    ));
    rockMound.position.set(L.rootX + 0.03 * S, L.plinthH * 0.85, L.rootZ);
    plinthGroup.add(rockMound);

    const pebbleGeo = makeSmoothBlob(0.068 * S, { wSeg: 9, hSeg: 7, amp: 0.13, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 23 });
    for (const [pi, px, pz, sc, ry] of [
        [1, 0.18 * S, 0.10 * S, 1.0, 0.4],
        [2, 0.14 * S, -0.11 * S, 0.82, -0.7],
        [3, -0.21 * S, 0.12 * S, 0.76, 1.1]
    ]) {
        const peb = makeMesh(`plinth_pebble_${pi}`, pebbleGeo, matStone);
        peb.position.set(px, L.plinthH * 0.92, pz);
        peb.rotation.y = ry;
        peb.scale.setScalar(sc);
        plinthGroup.add(peb);
    }
    pebbleGeo.dispose();

    const mossGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 7, amp: 0.15, scaleX: 1.32, scaleY: 0.52, scaleZ: 1.12, seed: 37 });
    for (const [mi, mx, my, mz, sc] of [
        [1, L.rootX + 0.12 * S, L.plinthH + 0.02 * S, L.rootZ + 0.08 * S, 1.0],
        [2, L.rootX - 0.07 * S, L.plinthH + 0.03 * S, L.rootZ - 0.07 * S, 0.86],
        [3, 0.05 * S, L.plinthH + 0.015 * S, -0.05 * S, 0.92]
    ]) {
        const moss = makeMesh(`plinth_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.scale.setScalar(sc);
        plinthGroup.add(moss);
    }
    mossGeo.dispose();

    const sealPlaque = markNamedPart(makeMesh(
        'plinth_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.085 * S, 0.032 * S, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    sealPlaque.position.set(0.06 * S, L.plinthH * 0.52, L.plinthD * 0.495);
    plinthGroup.add(sealPlaque);

    const crestMat = makeCanvasDecal('mat_blossom_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: '#4A3123', primaryColor: '#F6C86E', accentColor: pal.petal
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('plinth_crest_decal', sealPlaque, crestMat, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: plinthGroup
    });

    const mainPts = [
        [L.rootX, L.rootY, L.rootZ],
        [L.rootX + 0.04 * spanS, L.rootY + 0.22 * S, L.rootZ + 0.03 * S],
        [L.rootX + 0.18 * spanS, L.rootY + 0.44 * S, L.rootZ + 0.08 * S],
        [L.rootX + 0.40 * spanS, L.rootY + 0.60 * S, L.rootZ + 0.05 * S],
        [L.rootX + 0.62 * spanS, L.rootY + 0.68 * S, L.rootZ - 0.02 * S],
        [L.rootX + 0.80 * spanS, L.rootY + 0.62 * S, L.rootZ + 0.04 * S]
    ];
    const mainRadii = [L.rBase, L.rBase * 0.82, L.rMid * 1.15, L.rMid * 0.88, L.rTip * 1.45, L.rTip];
    const mainBough = markNamedPart(makeMesh(
        'blossom_main_bough',
        makeTaperedTube(mainPts, mainRadii, 18, 9, { capEnds: true }),
        matBark
    ));
    canopyGroup.add(mainBough);

    const rootFlareGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.85, scaleZ: 1.05, seed: 51 });
    for (const [ri, rx, rz, ry] of [
        [1, L.rootX + 0.05 * S, L.rootZ + 0.04 * S, 0.5],
        [2, L.rootX - 0.04 * S, L.rootZ + 0.03 * S, -0.8],
        [3, L.rootX + 0.01 * S, L.rootZ - 0.05 * S, 2.2]
    ]) {
        const rf = makeMesh(`bough_root_flare_${ri}`, rootFlareGeo, matBark);
        rf.position.set(rx, L.plinthH + 0.035 * S, rz);
        rf.rotation.y = ry;
        canopyGroup.add(rf);
    }
    rootFlareGeo.dispose();

    const subUpperPts = [
        [L.rootX + 0.16 * spanS, L.rootY + 0.42 * S, L.rootZ + 0.07 * S],
        [L.rootX + 0.10 * spanS, L.rootY + 0.60 * S, L.rootZ + 0.13 * S],
        [L.rootX + 0.02 * spanS, L.rootY + 0.74 * S, L.rootZ + 0.10 * S],
        [L.rootX - 0.06 * spanS, L.rootY + 0.80 * S, L.rootZ + 0.02 * S]
    ];
    const subUpper = markNamedPart(makeMesh(
        'blossom_sub_branch_upper',
        makeTaperedTube(subUpperPts, [L.rMid * 0.85, L.rMid * 0.62, L.rTip * 1.25, L.rTip * 0.82], 12, 8, { capEnds: true }),
        matBark
    ));
    canopyGroup.add(subUpper);

    const subBackPts = [
        [L.rootX + 0.36 * spanS, L.rootY + 0.57 * S, L.rootZ + 0.05 * S],
        [L.rootX + 0.44 * spanS, L.rootY + 0.72 * S, L.rootZ - 0.09 * S],
        [L.rootX + 0.52 * spanS, L.rootY + 0.82 * S, L.rootZ - 0.18 * S]
    ];
    const subBack = markNamedPart(makeMesh(
        'blossom_sub_branch_back',
        makeTaperedTube(subBackPts, [L.rMid * 0.74, L.rTip * 1.35, L.rTip * 0.82], 10, 8, { capEnds: true }),
        matBark
    ));
    canopyGroup.add(subBack);

    const subFrontPts = [
        [L.rootX + 0.56 * spanS, L.rootY + 0.66 * S, L.rootZ],
        [L.rootX + 0.66 * spanS, L.rootY + 0.76 * S, L.rootZ + 0.12 * S],
        [L.rootX + 0.74 * spanS, L.rootY + 0.79 * S, L.rootZ + 0.18 * S]
    ];
    const subFront = markNamedPart(makeMesh(
        'blossom_sub_branch_front',
        makeTaperedTube(subFrontPts, [L.rTip * 1.45, L.rTip * 1.05, L.rTip * 0.72], 10, 7, { capEnds: true }),
        matBark
    ));
    canopyGroup.add(subFront);

    const twigSpecs = [
        [
            [L.rootX + 0.25 * spanS, L.rootY + 0.50 * S, L.rootZ + 0.07 * S],
            [L.rootX + 0.28 * spanS, L.rootY + 0.40 * S, L.rootZ + 0.18 * S]
        ],
        [
            [L.rootX + 0.48 * spanS, L.rootY + 0.64 * S, L.rootZ + 0.02 * S],
            [L.rootX + 0.53 * spanS, L.rootY + 0.53 * S, L.rootZ + 0.14 * S]
        ],
        [
            [L.rootX + 0.10 * spanS, L.rootY + 0.58 * S, L.rootZ + 0.12 * S],
            [L.rootX + 0.19 * spanS, L.rootY + 0.72 * S, L.rootZ + 0.17 * S]
        ]
    ];
    for (const [ti, pts] of twigSpecs.entries()) {
        const tw = makeMesh(`blossom_twig_${ti + 1}`, makeTaperedTube(pts, [L.rTip * 1.05, L.rTip * 0.62], 8, 6, { capEnds: true }), matBark);
        canopyGroup.add(tw);
    }

    const petalGeo = makeSmoothBlob(L.rPetal, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.74, scaleY: 0.28, scaleZ: 1.12, seed: 7 });
    const calyxGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0.004 * S], [0.026 * S, 0.018 * S], [0.018 * S, 0.026 * S], [0, 0.024 * S]
    ], 8);
    const stamenGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0.006 * S], [0.024 * S, 0.018 * S], [0.016 * S, 0.030 * S], [0, 0.032 * S]
    ], 8);
    const budGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0.008 * S], [0.028 * S, 0.028 * S], [0.020 * S, 0.052 * S], [0, 0.068 * S]
    ], 8);
    const leafGeo = makeBeveledExtrude([
        [0, 0], [0.034 * S, 0.028 * S], [0.044 * S, 0.066 * S],
        [0.026 * S, 0.104 * S], [0, 0.124 * S],
        [-0.026 * S, 0.104 * S], [-0.044 * S, 0.066 * S], [-0.034 * S, 0.028 * S]
    ], 0.010 * S, 0.003 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 });

    const bloomNodes = [
        { pos: [L.rootX + 0.18 * spanS, L.rootY + 0.46 * S, L.rootZ + 0.09 * S], rot: [0.35, 0.2, -0.25], sc: 1.08 },
        { pos: [L.rootX + 0.42 * spanS, L.rootY + 0.62 * S, L.rootZ + 0.06 * S], rot: [0.25, -0.3, -0.15], sc: 1.12 },
        { pos: [L.rootX + 0.64 * spanS, L.rootY + 0.69 * S, L.rootZ - 0.01 * S], rot: [0.42, 0.5, 0.22], sc: 1.04 },
        { pos: [L.rootX + 0.02 * spanS, L.rootY + 0.75 * S, L.rootZ + 0.10 * S], rot: [0.22, -0.6, 0.32], sc: 1.0 },
        { pos: [L.rootX + 0.80 * spanS, L.rootY + 0.63 * S, L.rootZ + 0.04 * S], rot: [0.55, 0.7, -0.35], sc: 0.96 },
        { pos: [L.rootX + 0.52 * spanS, L.rootY + 0.82 * S, L.rootZ - 0.18 * S], rot: [-0.35, 2.4, 0.2], sc: 1.02 },
        { pos: [L.rootX + 0.74 * spanS, L.rootY + 0.79 * S, L.rootZ + 0.18 * S], rot: [0.48, 0.15, -0.22], sc: 0.94 },
        { pos: [L.rootX + 0.28 * spanS, L.rootY + 0.41 * S, L.rootZ + 0.18 * S], rot: [0.68, 0.35, 0.18], sc: 0.92 },
        { pos: [L.rootX - 0.06 * spanS, L.rootY + 0.80 * S, L.rootZ + 0.02 * S], rot: [0.18, -1.1, 0.4], sc: 0.95 },
        { pos: [L.rootX + 0.53 * spanS, L.rootY + 0.53 * S, L.rootZ + 0.14 * S], rot: [0.62, -0.25, -0.18], sc: 0.90 },
        { pos: [L.rootX + 0.19 * spanS, L.rootY + 0.72 * S, L.rootZ + 0.17 * S], rot: [0.32, 0.8, 0.28], sc: 0.96 }
    ];

    for (let bi = 0; bi < bloomClusters; bi++) {
        const bn = bloomNodes[bi];
        const flGrp = makeGroup(`sakura_flower_${bi + 1}`);
        flGrp.position.set(bn.pos[0], bn.pos[1], bn.pos[2]);
        flGrp.rotation.set(
            bn.rot[0] + (rand() - 0.5) * 0.12,
            bn.rot[1] + (rand() - 0.5) * 0.25,
            bn.rot[2] + (rand() - 0.5) * 0.12
        );
        flGrp.scale.setScalar(bn.sc);

        const calyx = makeMesh(`flower_calyx_${bi + 1}`, calyxGeo, matCalyx);
        calyx.position.set(0, -0.008 * S, 0);
        flGrp.add(calyx);

        for (let p = 0; p < 5; p++) {
            const ang = (p / 5) * Math.PI * 2;
            const pet = makeMesh(`flower_${bi + 1}_petal_${p + 1}`, petalGeo, matPetal);
            const rOff = L.rPetal * 0.86;
            pet.position.set(Math.sin(ang) * rOff, 0.018 * S, Math.cos(ang) * rOff);
            pet.rotation.set(0, ang, 0);
            pet.rotateX(-0.36);
            flGrp.add(pet);
        }

        const stam = makeMesh(`flower_stamen_${bi + 1}`, stamenGeo, matStamen, false);
        stam.position.set(0, 0.014 * S, 0);
        flGrp.add(stam);

        if (bi === 0) markNamedPart(flGrp);
        canopyGroup.add(flGrp);
    }

    const budAnchors = [
        [L.rootX + 0.10 * spanS, L.rootY + 0.61 * S, L.rootZ + 0.14 * S, 0.5, 0.2, 0.3],
        [L.rootX + 0.44 * spanS, L.rootY + 0.72 * S, L.rootZ - 0.09 * S, -0.45, 2.2, 0.25],
        [L.rootX + 0.66 * spanS, L.rootY + 0.76 * S, L.rootZ + 0.12 * S, 0.4, 0.5, -0.35],
        [L.rootX + 0.32 * spanS, L.rootY + 0.55 * S, L.rootZ + 0.06 * S, 0.35, -0.4, 0.2],
        [L.rootX + 0.72 * spanS, L.rootY + 0.66 * S, L.rootZ + 0.01 * S, 0.6, 0.9, -0.4]
    ];
    for (const [ki, bx, by, bz, rx, ry, rz] of budAnchors.map((a, idx) => [idx + 1, ...a])) {
        const bud = makeMesh(`blossom_bud_${ki}`, budGeo, matBud);
        bud.position.set(bx, by, bz);
        bud.rotation.set(rx, ry, rz);
        canopyGroup.add(bud);
    }

    const leafAnchors = [
        [L.rootX + 0.15 * spanS, L.rootY + 0.43 * S, L.rootZ + 0.07 * S, 0.9, 0.6, -0.3],
        [L.rootX + 0.39 * spanS, L.rootY + 0.59 * S, L.rootZ + 0.04 * S, 0.85, -0.8, 0.35],
        [L.rootX + 0.59 * spanS, L.rootY + 0.67 * S, L.rootZ - 0.02 * S, 0.95, 1.4, -0.25],
        [L.rootX + 0.05 * spanS, L.rootY + 0.71 * S, L.rootZ + 0.11 * S, 0.75, -1.2, 0.4],
        [L.rootX + 0.47 * spanS, L.rootY + 0.76 * S, L.rootZ - 0.12 * S, 0.88, 2.6, 0.2],
        [L.rootX + 0.69 * spanS, L.rootY + 0.73 * S, L.rootZ + 0.10 * S, 0.92, 0.3, -0.45]
    ];
    for (const [li, lx, ly, lz, rx, ry, rz] of leafAnchors.map((a, idx) => [idx + 1, ...a])) {
        const lf = makeMesh(`blossom_leaf_${li}`, leafGeo, matLeaf);
        lf.position.set(lx, ly, lz);
        lf.rotation.set(rx, ry, rz);
        canopyGroup.add(lf);
    }

    for (const [fi, fx, fz, fyRot] of [
        [1, 0.16 * S, 0.15 * S, 0.4],
        [2, -0.06 * S, 0.14 * S, 1.9],
        [3, 0.22 * S, -0.04 * S, -0.9]
    ]) {
        const fp = makeMesh(`fallen_petal_${fi}`, petalGeo, matPetal);
        fp.position.set(fx, L.plinthH + 0.008 * S, fz);
        fp.rotation.set(0.05, fyRot, 0.04);
        fp.scale.setScalar(0.85);
        plinthGroup.add(fp);
    }

    petalGeo.dispose();
    calyxGeo.dispose();
    stamenGeo.dispose();
    budGeo.dispose();
    leafGeo.dispose();

    if (hasLanternCharm) {
        const hangX = L.rootX + 0.60 * spanS;
        const hangY = L.rootY + 0.67 * S;
        const hangZ = L.rootZ - 0.01 * S;
        const lantTopY = hangY - 0.13 * S;
        const lantBotY = lantTopY - L.lanternH;

        const claspRing = makeMesh(
            'lantern_branch_clasp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.054 * S, 0.054 * S, 0.012 * S, 2, 2.4)),
            matBrass
        );
        claspRing.position.set(hangX, hangY, hangZ);
        canopyGroup.add(claspRing);

        makeStrutBetween(
            'lantern_hang_cord',
            [hangX, hangY - 0.015 * S, hangZ],
            [hangX, lantTopY + 0.01 * S, hangZ],
            0.008 * S, matBrass, { parent: canopyGroup, embed: 0.012 * S }
        );

        const lantBodyGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.008 * S], [L.rLantern * 0.92, L.lanternH * 0.24],
            [L.rLantern, L.lanternH * 0.50], [L.rLantern * 0.92, L.lanternH * 0.76],
            [0.036 * S, L.lanternH - 0.008 * S], [0, L.lanternH]
        ], 12);
        const lantBody = markNamedPart(makeMesh('blossom_paper_lantern', lantBodyGeo, matLantern));
        lantBody.position.set(hangX, lantBotY, hangZ);
        canopyGroup.add(lantBody);

        const capGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0.004 * S], [0.044 * S, 0.022 * S], [0, 0.024 * S]
        ], 10);
        const topCap = makeMesh('lantern_cap_top', capGeo, matBrass);
        topCap.position.set(hangX, lantTopY - 0.012 * S, hangZ);
        const botCap = makeMesh('lantern_cap_bot', capGeo, matBrass);
        botCap.position.set(hangX, lantBotY - 0.012 * S, hangZ);
        canopyGroup.add(topCap, botCap);
        capGeo.dispose();

        const tasselBellGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.006 * S], [0.016 * S, 0.048 * S], [0.010 * S, 0.068 * S], [0, 0.072 * S]
        ], 8);
        makeStrutBetween(
            'lantern_tassel_cord',
            [hangX, lantBotY - 0.006 * S, hangZ],
            [hangX, lantBotY - 0.055 * S, hangZ],
            0.007 * S, matBrass, { parent: canopyGroup, embed: 0.010 * S }
        );
        const tasselBell = makeMesh('lantern_tassel_bell', tasselBellGeo, matBud);
        tasselBell.position.set(hangX, lantBotY - 0.115 * S, hangZ);
        canopyGroup.add(tasselBell);
        tasselBellGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [L.rootX + 0.52 * spanS, L.rootY + 0.85 * S, L.rootZ - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [L.rootX + 0.40 * spanS, L.rootY + 0.64 * S, L.rootZ + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthGroup, { name: 'col_blossom_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyGroup, { name: 'col_blossom_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}