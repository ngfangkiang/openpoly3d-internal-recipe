// Asset: modular_sand_path_curve | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m grid-locked 90-degree curved sand trail tile with stepped sandstone kerbs,
// sculpted dune relief, stylized desert flora, and an optional asymmetric wayfinder lantern.

export const meta = {
    id: 'modular_sand_path_curve',
    name: 'Modular Sand Path Curve',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_2m', 'tiling_surface', 'path_curve_90'],
    sceneTags: ['sand', 'path', 'curve', 'modular', 'terrain', 'desert', 'oasis', 'trail'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_dune', options: ['golden_dune', 'oasis_shore', 'red_canyon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.16, step: 0.08 },
        borderStones: { type: 'number', group: 'structure', default: 6, min: 0, max: 8, step: 2 },
        hasWayfinder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Dune Curve', values: { colorway: 'golden_dune', accentColor: '', pathWidth: 0.96, borderStones: 6, hasWayfinder: true, nightMode: false } },
        compact_min: { label: 'Open Bare Trail', values: { colorway: 'golden_dune', accentColor: '', pathWidth: 0.76, borderStones: 0, hasWayfinder: false, nightMode: false } },
        grand_max: { label: 'Wide Oasis Kerb', values: { colorway: 'oasis_shore', accentColor: '', pathWidth: 1.16, borderStones: 8, hasWayfinder: true, nightMode: false } },
        night_or_state: { label: 'Canyon Dusk Lantern', values: { colorway: 'red_canyon', accentColor: '#FF9E2C', pathWidth: 0.96, borderStones: 4, hasWayfinder: true, nightMode: true } },
        alt_silhouette: { label: 'Oasis Unlit Bend', values: { colorway: 'oasis_shore', accentColor: '#00E5FF', pathWidth: 0.84, borderStones: 6, hasWayfinder: false, nightMode: false } }
    },
    relatedAssets: ['modular_sand_path_straight', 'modular_sand_path_tjunction', 'modular_oasis_pond_tile', 'desert_stone_waymarker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountOnBounds, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_dune', 'oasis_shore', 'red_canyon'], 'golden_dune');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.76, 1.16, 0.96);
    const borderStones = clampInt(options.borderStones, 0, 8, 6);
    const hasWayfinder = options.hasWayfinder !== undefined ? Boolean(options.hasWayfinder) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, borderStones, hasWayfinder, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_dune: {
            bedrock: '#8E6A46', sand: '#E2C285', pathSand: '#C9A263', stone: '#B9986E',
            wood: '#7C4F2B', clay: '#C46A42', foliage: '#4E9A51', blossom: '#FF8A65',
            metal: '#D4A24C', glow: '#FF9E2C'
        },
        oasis_shore: {
            bedrock: '#786852', sand: '#E8D29D', pathSand: '#D2B57B', stone: '#9EA39A',
            wood: '#6E4726', clay: '#3C8DAD', foliage: '#3B8C5A', blossom: '#FFD166',
            metal: '#C8A458', glow: '#00E5FF'
        },
        red_canyon: {
            bedrock: '#6E3E2E', sand: '#D38B5D', pathSand: '#B56B45', stone: '#9B563B',
            wood: '#5A3522', clay: '#D99B52', foliage: '#6B8E4E', blossom: '#FF6B6B',
            metal: '#B88A44', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_dune;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 2.0,
        halfSnap: 1.0,
        subH: 0.14,
        topH: 0.08,
        deckY: 0.22,
        pathW: pathWidth,
        pathCrownH: 0.028,
        pathTopY: 0.248,
        rCurve: 1.0,
        borderCount: borderStones,
        hasWayfinder,
        wfX: -0.56,
        wfZ: -0.54,
        plinthW: 0.34,
        plinthH: 0.22,
        postH: 0.82
    });

    const matBedrock = makeMat('mat_terrain_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.91, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_terrain_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoBottom: 0.78
    });
    const matPathSand = makeMat('mat_path_sand', 'primary_surface', {
        color: pal.pathSand, roughness: 0.84, metalness: 0.02, microKind: 'stone', aoBottom: 0.80
    });
    const matStone = makeMat('mat_desert_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.82, metalness: 0.04, microKind: 'stone'
    });
    const matWood = makeMat('mat_wayfinder_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matClay = makeMat('mat_oasis_clay', 'secondary_trim', {
        color: pal.clay, roughness: 0.62, metalness: 0.04, microKind: 'stone'
    });
    const matFoliage = makeMat('mat_desert_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.46, metalness: 0.02, aoBottom: 0.68
    });
    const matBlossom = makeMat('mat_cactus_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.42, metalness: 0.02
    });
    const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF4D6', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalRuneMat = makeCanvasDecal('decal_wayfinder_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: '#7D6042', primaryColor: '#F3DFB8', accentColor: glowHex
        });
    }, {
        size: 512, roughness: 0.74, metalness: 0.04, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_dune;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_terrain_bedrock) matByName.mat_terrain_bedrock.color.set(p.bedrock);
        if (matByName.mat_terrain_sand) matByName.mat_terrain_sand.color.set(p.sand);
        if (matByName.mat_path_sand) matByName.mat_path_sand.color.set(p.pathSand);
        if (matByName.mat_desert_stone) matByName.mat_desert_stone.color.set(p.stone);
        if (matByName.mat_wayfinder_wood) matByName.mat_wayfinder_wood.color.set(p.wood);
        if (matByName.mat_oasis_clay) matByName.mat_oasis_clay.color.set(p.clay);
        if (matByName.mat_desert_foliage) matByName.mat_desert_foliage.color.set(p.foliage);
        if (matByName.mat_cactus_blossom) matByName.mat_cactus_blossom.color.set(p.blossom);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    const evalArcPoint = (t, radialOffset = 0, yVal = L.deckY) => {
        const theta = Math.PI + t * (Math.PI * 0.5);
        const r = L.rCurve + radialOffset;
        return [L.halfSnap + r * Math.cos(theta), yVal, L.halfSnap + r * Math.sin(theta)];
    };

    const evalArcYaw = (t) => {
        const theta = Math.PI + t * (Math.PI * 0.5);
        return Math.atan2(-Math.sin(theta), Math.cos(theta));
    };

    // Primary 2.0m x 2.0m grid-locked modular plinth
    const subBase = markNamedPart(makeMesh(
        'terrain_subbase',
        makeRoundedBox(L.snap, L.subH, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matBedrock
    ));
    subBase.position.set(0, L.subH * 0.5, 0);
    animGroup.add(subBase);

    const topSlab = markNamedPart(makeMesh(
        'terrain_topsoil_slab',
        makeRoundedBox(L.snap, L.topH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matSand
    ));
    topSlab.position.set(0, L.subH + L.topH * 0.5, 0);
    animGroup.add(topSlab);

    // Curved 90-degree sand path loft (flush perpendicular end caps at z=+1.0 and x=+1.0)
    const arcSamples = lodSeg(14, 10);
    const arcPts = [];
    for (let i = 0; i <= arcSamples; i++) {
        arcPts.push(evalArcPoint(i / arcSamples, 0, L.deckY));
    }
    const hw = L.pathW * 0.5;
    const pathProfile = [
        [-0.014, -hw],
        [0.012, -hw * 0.95],
        [0.024, -hw * 0.68],
        [L.pathCrownH, 0],
        [0.024, hw * 0.68],
        [0.012, hw * 0.95],
        [-0.014, hw],
        [-0.018, 0]
    ];
    const pathGeo = makeLoftSurface(arcPts, [
        { t: 0, profile: pathProfile },
        { t: 0.5, profile: pathProfile },
        { t: 1, profile: pathProfile }
    ], { tubularSeg: arcSamples, normalHint: [0, 1, 0], smoothCapNormals: false });
    const sandPathBed = markNamedPart(makeMesh('sand_path_bed', pathGeo, matPathSand));
    animGroup.add(sandPathBed);

    // Raised sandy edge berms framing both sides of the curve
    const bermProfile = [
        [-0.012, -0.055],
        [0.016, -0.042],
        [0.032, 0],
        [0.016, 0.042],
        [-0.012, 0.055],
        [-0.014, 0]
    ];
    for (const [sideTag, dr] of [['outer', hw + 0.015], ['inner', -(hw + 0.015)]]) {
        const bermPts = [];
        for (let i = 0; i <= arcSamples; i++) {
            bermPts.push(evalArcPoint(i / arcSamples, dr, L.deckY));
        }
        const bermGeo = makeLoftSurface(bermPts, [
            { t: 0, profile: bermProfile },
            { t: 0.5, profile: bermProfile },
            { t: 1, profile: bermProfile }
        ], { tubularSeg: arcSamples, normalHint: [0, 1, 0], smoothCapNormals: false });
        const bermMesh = makeMesh(`sand_path_berm_${sideTag}`, bermGeo, matSand);
        animGroup.add(bermMesh);
    }

    // Sculpted sand dune swells in outer (-X, -Z) and inner (+X, +Z) bends
    const duneOuter = markNamedPart(makeMesh(
        'dune_mound_outer',
        makeSmoothBlob(0.42, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.08, freq: 2.2, scaleX: 1.15, scaleY: 0.24, scaleZ: 1.12, seed: 11 }),
        matSand
    ));
    duneOuter.position.set(-0.48, L.deckY + 0.02, -0.46);
    animGroup.add(duneOuter);

    const duneInner = markNamedPart(makeMesh(
        'dune_mound_inner',
        makeSmoothBlob(0.24, { wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.07, freq: 2.4, scaleX: 1.05, scaleY: 0.26, scaleZ: 1.05, seed: 27 }),
        matSand
    ));
    duneInner.position.set(0.66, L.deckY + 0.012, 0.66);
    animGroup.add(duneInner);

    // Tactile stepping flagstones along the curved trail
    const flagSpecs = [
        { t: 0.16, dr: -0.08, w: 0.26, d: 0.20 },
        { t: 0.39, dr: 0.09, w: 0.28, d: 0.22 },
        { t: 0.62, dr: -0.07, w: 0.24, d: 0.21 },
        { t: 0.84, dr: 0.08, w: 0.27, d: 0.19 }
    ];
    for (const [idx, fs] of flagSpecs.entries()) {
        const pt = evalArcPoint(fs.t, fs.dr, L.pathTopY + 0.002);
        const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(fs.w, 0.036, fs.d, 0.012, 2, 2.4));
        const flag = makeMesh(`stepping_flagstone_${idx + 1}`, flagGeo, matStone);
        flag.position.set(pt[0], pt[1], pt[2]);
        flag.rotation.set((rand() - 0.5) * 0.05, evalArcYaw(fs.t) + (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.05);
        animGroup.add(flag);
    }

    // Structure Knob 1: Curved sandstone kerb border stones
    if (L.borderCount > 0) {
        const halfCount = Math.max(1, Math.floor(L.borderCount * 0.5));
        const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.09, 0.17, 0.018, 2, 2.4));
        for (let i = 0; i < halfCount; i++) {
            const t = (i + 0.5) / halfCount;
            const outDr = hw + 0.075;
            const outPt = evalArcPoint(t, outDr, L.deckY + 0.032);
            if (Math.abs(outPt[0]) <= 0.88 && Math.abs(outPt[2]) <= 0.88) {
                const stOut = makeMesh(`kerb_stone_outer_${i + 1}`, kerbGeo, matStone);
                stOut.position.set(outPt[0], outPt[1], outPt[2]);
                stOut.rotation.set((rand() - 0.5) * 0.08, evalArcYaw(t) + (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.08);
                animGroup.add(stOut);
            }
            const inDr = -(hw + 0.07);
            const inPt = evalArcPoint(t, inDr, L.deckY + 0.028);
            if (Math.abs(inPt[0]) <= 0.88 && Math.abs(inPt[2]) <= 0.88) {
                const stIn = makeMesh(`kerb_stone_inner_${i + 1}`, kerbGeo, matStone);
                stIn.position.set(inPt[0], inPt[1], inPt[2]);
                stIn.rotation.set((rand() - 0.5) * 0.08, evalArcYaw(t) + (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.08);
                stIn.scale.set(0.88, 0.85, 0.88);
                animGroup.add(stIn);
            }
        }
        kerbGeo.dispose();
    }

    // Embedded bronze-rimmed night trail marker studs on outer bend
    const bezelGeo = makeLatheProfile([[0, 0], [0.044, 0], [0.046, 0.018], [0.034, 0.026], [0, 0.026]], lodSeg(10, 8));
    const gemGeo = makeSmoothBlob(0.024, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.72, seed: 5 });
    for (const [idx, mt] of [0.28, 0.72].entries()) {
        const mp = evalArcPoint(mt, hw + 0.025, L.deckY + 0.016);
        const bezel = makeMesh(`path_marker_bezel_${idx + 1}`, bezelGeo, matMetal);
        bezel.position.set(mp[0], mp[1], mp[2]);
        animGroup.add(bezel);
        const gem = makeMesh(`path_marker_gem_${idx + 1}`, gemGeo, matGlow, false);
        gem.position.set(mp[0], mp[1] + 0.024, mp[2]);
        animGroup.add(gem);
    }
    bezelGeo.dispose();
    gemGeo.dispose();

    // Faceted stylized desert boulders (outer bend + inner bend)
    const boulderDefs = [
        { name: 'desert_boulder_1', pos: [-0.74, L.deckY + 0.07, -0.18], r: 0.13, sx: 1.15, sy: 0.78, sz: 0.95, seed: 31 },
        { name: 'desert_boulder_2', pos: [-0.22, L.deckY + 0.055, -0.74], r: 0.11, sx: 1.05, sy: 0.72, sz: 1.12, seed: 47 },
        { name: 'desert_boulder_3', pos: [0.74, L.deckY + 0.06, 0.72], r: 0.10, sx: 1.10, sy: 0.76, sz: 0.92, seed: 63 }
    ];
    for (const bd of boulderDefs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bd.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: bd.sx, scaleY: bd.sy, scaleZ: bd.sz, seed: bd.seed
        })));
        const bMesh = markNamedPart(makeMesh(bd.name, bGeo, matStone));
        bMesh.position.set(bd.pos[0], bd.pos[1], bd.pos[2]);
        bMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(bMesh);
    }

    // Chunky vinyl-chibi desert barrel cactus & blossom on inner bend
    const cactusBody = markNamedPart(makeMesh(
        'desert_cactus_body',
        makeLatheProfile([
            [0, 0], [0.068, 0.01], [0.095, 0.08], [0.092, 0.17], [0.064, 0.23], [0, 0.25]
        ], lodSeg(12, 8)),
        matFoliage
    ));
    cactusBody.position.set(0.62, L.deckY + 0.01, 0.74);
    animGroup.add(cactusBody);

    const cactusArm = makeMesh(
        'desert_cactus_arm',
        makeTaperedTube([
            [0.64, L.deckY + 0.11, 0.74],
            [0.72, L.deckY + 0.13, 0.76],
            [0.73, L.deckY + 0.21, 0.77]
        ], [0.036, 0.038, 0.030], lodSeg(8, 6), lodSeg(8, 6)),
        matFoliage
    );
    animGroup.add(cactusArm);

    const cactusBlossom = makeMesh(
        'desert_cactus_blossom',
        makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 4.0, scaleY: 0.7, seed: 19 }),
        matBlossom
    );
    cactusBlossom.position.set(0.62, L.deckY + 0.255, 0.74);
    animGroup.add(cactusBlossom);

    // Sculpted desert agave rosette on outer bend (-X, +Z side)
    const agaveCenter = [-0.72, L.deckY + 0.02, 0.18];
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.35;
        const dx = Math.cos(ang);
        const dz = Math.sin(ang);
        const leafGeo = makeTaperedTube([
            [agaveCenter[0], agaveCenter[1], agaveCenter[2]],
            [agaveCenter[0] + dx * 0.08, agaveCenter[1] + 0.08, agaveCenter[2] + dz * 0.08],
            [agaveCenter[0] + dx * 0.16, agaveCenter[1] + 0.11, agaveCenter[2] + dz * 0.16]
        ], [0.032, 0.026, 0.008], 6, 6, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0] });
        const leaf = makeMesh(`agave_rosette_leaf_${i + 1}`, leafGeo, matFoliage);
        animGroup.add(leaf);
    }

    // Structure Knob 2: Asymmetric hero wayfinder lantern post, carved rune plinth & terracotta amphora
    let wayfinderGroup = null;
    if (L.hasWayfinder) {
        wayfinderGroup = animGroup;
        const plinth = markNamedPart(makeMesh(
            'wayfinder_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022, { segments: 2, smoothness: 2.4, taper: 0.90 })),
            matStone
        ));
        plinth.position.set(L.wfX, L.deckY + L.plinthH * 0.5 - 0.01, L.wfZ);
        animGroup.add(plinth);

        const runeTablet = markNamedPart(makeMesh(
            'wayfinder_rune_tablet',
            makeRecessedPanel(0.20, 0.14, 0.04, 0.018, 0.018, 0.006, { face: '+z' }),
            matStone
        ));
        mountOnBounds(runeTablet, plinth, '+z', 0.012, [0, 0.005, 0], animGroup);
        mountSurfaceDecal('decal_wayfinder_rune', runeTablet, decalRuneMat, [0.16, 0.10], {
            face: '+z', insideRecess: true, surfaceOffset: 0.0045
        });

        const postBaseY = L.deckY + L.plinthH - 0.03;
        const post = markNamedPart(makeMesh(
            'wayfinder_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.postH, 0.11, 0.018, { segments: 2, smoothness: 2.5, taper: 0.86 })),
            matWood
        ));
        post.position.set(L.wfX, postBaseY + L.postH * 0.5, L.wfZ);
        animGroup.add(post);

        const postTopY = postBaseY + L.postH;
        const postCap = makeMesh(
            'wayfinder_post_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.055, 0.15, 0.014, { segments: 2, smoothness: 2.4, taper: 0.72 })),
            matMetal
        );
        postCap.position.set(L.wfX, postTopY + 0.018, L.wfZ);
        animGroup.add(postCap);

        // Directional trail signpost plank
        const signPlank = markNamedPart(makeMesh(
            'trail_sign_plank',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.10, 0.032, 0.008, 1, 2.5)),
            matWood
        ));
        signPlank.position.set(L.wfX + 0.14, postBaseY + 0.44, L.wfZ + 0.04);
        signPlank.rotation.set(0, -0.45, -0.04);
        animGroup.add(signPlank);

        // Brass lantern bracket arm + diagonal brace + hanging chain strut
        const armTip = [L.wfX + 0.22, postTopY - 0.08, L.wfZ + 0.22];
        makeStrutBetween('wayfinder_lantern_arm', [L.wfX, postTopY - 0.08, L.wfZ], armTip, [0.022, 0.018], matMetal, { embed: 0.02, radialSeg: 8, parent: animGroup });
        makeStrutBetween('wayfinder_arm_brace', [L.wfX, postTopY - 0.24, L.wfZ], [L.wfX + 0.14, postTopY - 0.08, L.wfZ + 0.14], 0.014, matMetal, { embed: 0.02, radialSeg: 6, parent: animGroup });

        const lanY = armTip[1] - 0.14;
        makeStrutBetween('wayfinder_lantern_chain', armTip, [armTip[0], lanY + 0.075, armTip[2]], 0.011, matMetal, { embed: 0.015, radialSeg: 6, parent: animGroup });

        const lanCap = makeMesh(
            'wayfinder_lantern_cap',
            makeLatheProfile([[0, 0], [0.085, 0], [0.072, 0.028], [0.024, 0.068], [0, 0.074]], lodSeg(8, 6)),
            matMetal
        );
        lanCap.position.set(armTip[0], lanY + 0.04, armTip[2]);
        animGroup.add(lanCap);

        const lanBase = makeMesh(
            'wayfinder_lantern_base',
            makeLatheProfile([[0, 0], [0.032, 0.006], [0.072, 0.028], [0.072, 0.042], [0, 0.042]], lodSeg(8, 6)),
            matMetal
        );
        lanBase.position.set(armTip[0], lanY - 0.085, armTip[2]);
        animGroup.add(lanBase);

        const lanGlass = markNamedPart(makeMesh(
            'wayfinder_lantern_glass',
            makeLatheProfile([[0, 0], [0.058, 0], [0.064, 0.055], [0.058, 0.10], [0, 0.10]], lodSeg(8, 6)),
            matGlass, false
        ));
        lanGlass.position.set(armTip[0], lanY - 0.052, armTip[2]);
        animGroup.add(lanGlass);

        const lanCore = makeMesh(
            'wayfinder_lantern_core',
            makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.35, seed: 7 }),
            matGlow, false
        );
        lanCore.position.set(armTip[0], lanY - 0.005, armTip[2]);
        animGroup.add(lanCore);

        // Terracotta oasis amphora nestled beside plinth
        const amphora = markNamedPart(makeMesh(
            'desert_amphora',
            makeLatheProfile([
                [0, 0], [0.055, 0], [0.095, 0.07], [0.102, 0.14],
                [0.062, 0.21], [0.046, 0.25], [0.064, 0.28], [0.054, 0.29], [0, 0.285]
            ], lodSeg(12, 8)),
            matClay
        ));
        amphora.position.set(L.wfX + 0.26, L.deckY + 0.01, L.wfZ - 0.10);
        amphora.rotation.set(0.05, 0.4, -0.06);
        animGroup.add(amphora);

        const amphoraHandle = makeMesh(
            'desert_amphora_handle',
            makeTaperedTube([
                [L.wfX + 0.21, L.deckY + 0.25, L.wfZ - 0.10],
                [L.wfX + 0.15, L.deckY + 0.22, L.wfZ - 0.10],
                [L.wfX + 0.17, L.deckY + 0.14, L.wfZ - 0.10]
            ], [0.014, 0.013, 0.014], 8, 6),
            matClay
        );
        animGroup.add(amphoraHandle);

        addAutoCollider([plinth, post, lanCap], { name: 'col_wayfinder_post', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    // Sockets for seamless 2.0m modular terrain chaining (+Z entry to +X exit)
    addSocket('entry_port', animGroup, [0, L.pathTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port', 'terrain_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.pathTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port', 'terrain_port'] });
    addSocket('tile_center', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([subBase, topSlab, sandPathBed], { name: 'col_terrain_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}