// Asset: ivy_wall_vine | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi climbing ivy wall vine with branching stems, 3-lobe leaves, aerial holdfasts, and optional rustic trellis + glowing blossoms.
// Grounded at y = 0, wall-hugging back plane near z = 0, lush asymmetric foliage projecting toward +Z.

export const meta = {
    id: 'ivy_wall_vine',
    name: 'Ivy Wall Vine',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wall_foliage', 'night_glow_buds', 'equippable_sockets'],
    sceneTags: ['ivy', 'vine', 'wall', 'foliage', 'nature', 'plant', 'trellis', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_ivy', options: ['emerald_ivy', 'autumn_crimson', 'moonlit_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vineWidth: { type: 'number', group: 'proportion', default: 1.8, min: 1.2, max: 2.4, step: 0.2 },
        vineHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        hasBlossomsAndTrellis: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Trellis Ivy', values: { colorway: 'emerald_ivy', accentColor: '', vineWidth: 1.8, vineHeight: 2.2, hasBlossomsAndTrellis: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Wall Sprout', values: { colorway: 'emerald_ivy', accentColor: '', vineWidth: 1.2, vineHeight: 1.6, hasBlossomsAndTrellis: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Cascade', values: { colorway: 'autumn_crimson', accentColor: '', vineWidth: 2.4, vineHeight: 2.8, hasBlossomsAndTrellis: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Glow Vine', values: { colorway: 'moonlit_silver', accentColor: '#00E5FF', vineWidth: 2.0, vineHeight: 2.4, hasBlossomsAndTrellis: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Wild Runner', values: { colorway: 'autumn_crimson', accentColor: '#FF9E2C', vineWidth: 2.2, vineHeight: 1.8, hasBlossomsAndTrellis: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_garden_wall', 'stone_flower_planter', 'hanging_lantern_bracket', 'wooden_garden_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_ivy', 'autumn_crimson', 'moonlit_silver'], 'emerald_ivy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vineWidth = clamp(options.vineWidth, 1.2, 2.4, 1.8);
    const vineHeight = clamp(options.vineHeight, 1.6, 2.8, 2.2);
    const hasBlossomsAndTrellis = options.hasBlossomsAndTrellis !== undefined ? Boolean(options.hasBlossomsAndTrellis) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, vineWidth, vineHeight, hasBlossomsAndTrellis, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_ivy: {
            leafMain: '#3D8E42', leafTip: '#6BC24A', leafDeep: '#245B30',
            bark: '#6E4B2E', moss: '#5C6C54', trellis: '#8C5F3C',
            petal: '#FFF6E5', glow: '#FFBE42'
        },
        autumn_crimson: {
            leafMain: '#C44536', leafTip: '#E88B38', leafDeep: '#7A2524',
            bark: '#5E3D28', moss: '#6C6452', trellis: '#764B2E',
            petal: '#FFE8C8', glow: '#FF9E2C'
        },
        moonlit_silver: {
            leafMain: '#3A7D82', leafTip: '#76C7C0', leafDeep: '#234C56',
            bark: '#544B58', moss: '#4E5B64', trellis: '#625666',
            petal: '#EBF8FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_ivy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        vineW: vineWidth * S,
        vineH: vineHeight * S,
        halfW: vineWidth * 0.5 * S,
        rStemBase: 0.048 * S,
        rStemTip: 0.014 * S,
        wallBackZ: 0.02 * S,
        trellisZ: 0.045 * S,
        vinePlaneZ: 0.095 * S,
        leafScale: 0.165 * S,
        trellisW: vineWidth * 0.86 * S,
        trellisH: vineHeight * 0.88 * S,
        hasBlossomsAndTrellis
    });

    const matBark = makeMat('mat_vine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matLeafMain = makeMat('mat_vine_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matLeafTip = makeMat('mat_vine_leaf_tip', 'secondary_trim', {
        color: pal.leafTip, roughness: 0.38, metalness: 0.02, aoMode: 'warm'
    });
    const matLeafDeep = makeMat('mat_vine_leaf_deep', 'primary_surface', {
        color: pal.leafDeep, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matMossStone = makeMat('mat_vine_moss_stone', 'stone_mineral', {
        color: pal.moss, roughness: 0.90, metalness: 0.02
    });
    const matTrellis = makeMat('mat_trellis_wood', 'wood_natural', {
        color: pal.trellis, roughness: 0.76, metalness: 0.02
    });
    const matIron = makeMat('mat_trellis_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPetal = makeMat('mat_blossom_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.48, metalness: 0.02
    });
    const matGlow = makeMat('mat_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_ivy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vine_leaf_main) matByName.mat_vine_leaf_main.color.set(p.leafMain);
        if (matByName.mat_vine_leaf_tip) matByName.mat_vine_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_vine_leaf_deep) matByName.mat_vine_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_vine_bark) matByName.mat_vine_bark.color.set(p.bark);
        if (matByName.mat_vine_moss_stone) matByName.mat_vine_moss_stone.color.set(p.moss);
        if (matByName.mat_trellis_wood) matByName.mat_trellis_wood.color.set(p.trellis);
        if (matByName.mat_blossom_petal) matByName.mat_blossom_petal.color.set(p.petal);
        if (matByName.mat_dew_glow) {
            matByName.mat_dew_glow.color.set(g);
            setDayEmissive(matByName.mat_dew_glow, g, 0.18);
            setNightEmissive(matByName.mat_dew_glow, g, 1.55);
        }
    });

    function sampleCurve(pts, t) {
        const clamped = Math.max(0, Math.min(1, t));
        const scaled = clamped * (pts.length - 1);
        const idx = Math.min(pts.length - 2, Math.floor(scaled));
        const frac = scaled - idx;
        const a = pts[idx];
        const b = pts[idx + 1];
        return [
            a[0] + (b[0] - a[0]) * frac,
            a[1] + (b[1] - a[1]) * frac,
            a[2] + (b[2] - a[2]) * frac
        ];
    }

    // 1. Grounded Mossy Root Mound & Crevice Anchor (y = 0)
    const rootBase = markNamedPart(makeMesh(
        'ivy_root_mound',
        makeSmoothBlob(0.18 * S, { wSeg: 12, hSeg: 10, amp: 0.12, scaleX: 1.65, scaleY: 0.62, scaleZ: 0.85, seed: 11 }),
        matMossStone
    ));
    rootBase.position.set(0.02 * S, 0.095 * S, L.vinePlaneZ);
    animGroup.add(rootBase);

    const rootPebbleL = makeMesh(
        'ivy_root_stone_l',
        makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.68, scaleZ: 0.8, seed: 23 }),
        matMossStone
    );
    rootPebbleL.position.set(-0.22 * S, 0.065 * S, L.vinePlaneZ - 0.01 * S);
    const rootPebbleR = makeMesh(
        'ivy_root_stone_r',
        makeSmoothBlob(0.10 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.64, scaleZ: 0.85, seed: 37 }),
        matMossStone
    );
    rootPebbleR.position.set(0.24 * S, 0.06 * S, L.vinePlaneZ + 0.01 * S);
    animGroup.add(rootPebbleL, rootPebbleR);

    // 2. Optional Rustic Timber Wall Trellis & Wrought-Iron Wall Brackets
    if (L.hasBlossomsAndTrellis) {
        const railW = 0.056 * S;
        const railD = 0.036 * S;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, L.trellisH, railD, 0.012 * S, 2, 2.45));
        const postOffsetsX = [-L.trellisW * 0.44, 0, L.trellisW * 0.44];
        for (const [idx, px] of postOffsetsX.entries()) {
            const post = makeMesh(`trellis_post_${idx + 1}`, postGeo, matTrellis);
            post.position.set(px, L.trellisH * 0.5 + 0.04 * S, L.trellisZ);
            if (idx === 1) markNamedPart(post);
            animGroup.add(post);
        }
        postGeo.dispose();

        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trellisW + 0.08 * S, 0.044 * S, 0.026 * S, 0.009 * S, 2, 2.45));
        const slatFracs = [0.16, 0.42, 0.68, 0.92];
        let topSlat = null;
        for (const [idx, yf] of slatFracs.entries()) {
            const slat = makeMesh(`trellis_slat_${idx + 1}`, slatGeo, matTrellis);
            slat.position.set(0, 0.04 * S + L.trellisH * yf, L.trellisZ + 0.026 * S);
            if (idx === slatFracs.length - 1) topSlat = slat;
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.052 * S, 0.055 * S, 0.008 * S, 1, 2.5));
        const rivetGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.5);
        for (const [bxIdx, bx] of [-L.trellisW * 0.44, L.trellisW * 0.44].entries()) {
            for (const [byIdx, byFrac] of [0.22, 0.84].entries()) {
                const by = 0.04 * S + L.trellisH * byFrac;
                const brk = makeMesh(`trellis_bracket_${bxIdx + 1}_${byIdx + 1}`, bracketGeo, matIron);
                brk.position.set(bx, by, L.trellisZ - 0.012 * S);
                const riv = makeMesh(`trellis_rivet_${bxIdx + 1}_${byIdx + 1}`, rivetGeo, matIron);
                riv.position.set(bx, by, L.trellisZ + 0.022 * S);
                animGroup.add(brk, riv);
            }
        }
        bracketGeo.dispose();
        rivetGeo.dispose();

        if (topSlat) {
            const plaqueMesh = markNamedPart(makeMesh(
                'trellis_crest_medallion',
                makeRoundedBox(0.18 * S, 0.18 * S, 0.032 * S, 0.032 * S, 2, 2.4),
                matTrellis
            ));
            plaqueMesh.position.set(0, topSlat.position.y, L.trellisZ + 0.036 * S);
            animGroup.add(plaqueMesh);

            const crestMat = makeCanvasDecal('mat_trellis_crest_decal', (ctx2d, w, h) => {
                drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                    bgColor: pal.trellis, primaryColor: '#E6C26E', accentColor: pal.leafTip
                });
            }, { width: 512, height: 512, roughness: 0.40, metalness: 0.15, clipCircle: true });
            mountSurfaceDecal('trellis_crest_decal', plaqueMesh, crestMat, [0.14 * S, 0.14 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
            });
        }
    }

    // 3. Primary & Secondary Climbing Vine Stems (Asymmetric Branching Network)
    const mainTrunkPts = [
        [0.0 * S, 0.04 * S, L.vinePlaneZ],
        [-0.08 * L.vineW, 0.24 * L.vineH, L.vinePlaneZ + 0.028 * S],
        [0.09 * L.vineW, 0.48 * L.vineH, L.vinePlaneZ + 0.035 * S],
        [-0.04 * L.vineW, 0.72 * L.vineH, L.vinePlaneZ + 0.024 * S],
        [0.14 * L.vineW, 0.94 * L.vineH, L.vinePlaneZ + 0.038 * S],
        [0.24 * L.vineW, 0.98 * L.vineH, L.vinePlaneZ + 0.068 * S]
    ];
    const leftOrigin = sampleCurve(mainTrunkPts, 0.20);
    const leftClimberPts = [
        [leftOrigin[0] + 0.015 * S, leftOrigin[1] - 0.01 * S, leftOrigin[2] - 0.005 * S],
        [-0.26 * L.vineW, 0.34 * L.vineH, L.vinePlaneZ + 0.022 * S],
        [-0.42 * L.vineW, 0.56 * L.vineH, L.vinePlaneZ + 0.030 * S],
        [-0.34 * L.vineW, 0.78 * L.vineH, L.vinePlaneZ + 0.026 * S],
        [-0.46 * L.vineW, 0.90 * L.vineH, L.vinePlaneZ + 0.056 * S]
    ];
    const rightOrigin = sampleCurve(mainTrunkPts, 0.15);
    const rightClimberPts = [
        [rightOrigin[0] - 0.015 * S, rightOrigin[1] - 0.01 * S, rightOrigin[2] - 0.005 * S],
        [0.24 * L.vineW, 0.28 * L.vineH, L.vinePlaneZ + 0.024 * S],
        [0.44 * L.vineW, 0.46 * L.vineH, L.vinePlaneZ + 0.034 * S],
        [0.36 * L.vineW, 0.66 * L.vineH, L.vinePlaneZ + 0.028 * S],
        [0.49 * L.vineW, 0.74 * L.vineH, L.vinePlaneZ + 0.062 * S]
    ];

    const sub1Origin = sampleCurve(mainTrunkPts, 0.48);
    const subBranch1Pts = [
        sub1Origin,
        [0.26 * L.vineW, 0.58 * L.vineH, L.vinePlaneZ + 0.042 * S],
        [0.38 * L.vineW, 0.82 * L.vineH, L.vinePlaneZ + 0.036 * S]
    ];
    const sub2Origin = sampleCurve(mainTrunkPts, 0.66);
    const subBranch2Pts = [
        sub2Origin,
        [-0.18 * L.vineW, 0.76 * L.vineH, L.vinePlaneZ + 0.040 * S],
        [-0.24 * L.vineW, 0.94 * L.vineH, L.vinePlaneZ + 0.052 * S]
    ];
    const sub3Origin = sampleCurve(leftClimberPts, 0.52);
    const subBranch3Pts = [
        sub3Origin,
        [-0.48 * L.vineW, 0.48 * L.vineH, L.vinePlaneZ + 0.046 * S],
        [-0.42 * L.vineW, 0.34 * L.vineH, L.vinePlaneZ + 0.072 * S]
    ];
    const sub4Origin = sampleCurve(rightClimberPts, 0.62);
    const subBranch4Pts = [
        sub4Origin,
        [0.48 * L.vineW, 0.38 * L.vineH, L.vinePlaneZ + 0.048 * S],
        [0.42 * L.vineW, 0.24 * L.vineH, L.vinePlaneZ + 0.076 * S]
    ];

    const stemSpecs = [
        { name: 'ivy_trunk_main', pts: mainTrunkPts, radii: [L.rStemBase, L.rStemBase * 0.82, L.rStemBase * 0.66, L.rStemBase * 0.50, L.rStemBase * 0.36, L.rStemTip], seg: 16, hero: true },
        { name: 'ivy_stem_left', pts: leftClimberPts, radii: [L.rStemBase * 0.72, L.rStemBase * 0.58, L.rStemBase * 0.44, L.rStemBase * 0.32, L.rStemTip], seg: 14, hero: true },
        { name: 'ivy_stem_right', pts: rightClimberPts, radii: [L.rStemBase * 0.70, L.rStemBase * 0.55, L.rStemBase * 0.42, L.rStemBase * 0.30, L.rStemTip], seg: 14, hero: true },
        { name: 'ivy_branch_upper_r', pts: subBranch1Pts, radii: [L.rStemBase * 0.44, L.rStemBase * 0.28, L.rStemTip * 0.85], seg: 10, hero: false },
        { name: 'ivy_branch_upper_l', pts: subBranch2Pts, radii: [L.rStemBase * 0.42, L.rStemBase * 0.26, L.rStemTip * 0.85], seg: 10, hero: false },
        { name: 'ivy_drape_l', pts: subBranch3Pts, radii: [L.rStemBase * 0.38, L.rStemBase * 0.24, L.rStemTip * 0.80], seg: 10, hero: false },
        { name: 'ivy_drape_r', pts: subBranch4Pts, radii: [L.rStemBase * 0.38, L.rStemBase * 0.24, L.rStemTip * 0.80], seg: 10, hero: false }
    ];

    for (const st of stemSpecs) {
        const stemMesh = makeMesh(st.name, makeTaperedTube(st.pts, st.radii, st.seg, 7, { capEnds: true }), matBark);
        if (st.hero) markNamedPart(stemMesh);
        animGroup.add(stemMesh);
    }

    // Back-side aerial holdfast rootlets (detail for back_34 view)
    const holdfastGeo = makeSmoothBlob(0.032 * S, { wSeg: 7, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.9, scaleZ: 0.55, seed: 41 });
    for (const [hi, [curvePts, t]] of [
        [mainTrunkPts, 0.28], [mainTrunkPts, 0.58], [mainTrunkPts, 0.82],
        [leftClimberPts, 0.45], [leftClimberPts, 0.78],
        [rightClimberPts, 0.42], [rightClimberPts, 0.76]
    ].entries()) {
        const hp = sampleCurve(curvePts, t);
        const pad = makeMesh(`ivy_holdfast_${hi + 1}`, holdfastGeo, matBark);
        pad.position.set(hp[0], hp[1], hp[2] - 0.024 * S);
        animGroup.add(pad);
    }
    holdfastGeo.dispose();

    // 4. Sculpted 3-Lobe Vinyl Ivy Leaves Mounted Directly on Stems
    const sL = L.leafScale;
    const ivyLeaf2D = [
        [0.0, -0.06 * sL],
        [-0.36 * sL, 0.04 * sL],
        [-0.58 * sL, 0.34 * sL],
        [-0.32 * sL, 0.46 * sL],
        [-0.24 * sL, 0.78 * sL],
        [0.0, 1.02 * sL],
        [0.24 * sL, 0.78 * sL],
        [0.32 * sL, 0.46 * sL],
        [0.58 * sL, 0.34 * sL],
        [0.36 * sL, 0.04 * sL]
    ];
    const leafGeoLarge = makeBeveledExtrude(ivyLeaf2D, 0.020 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 2, bevelSegments: 2
    });
    const leafGeoSmall = makeBeveledExtrude(
        ivyLeaf2D.map(([x, y]) => [x * 0.72, y * 0.72]),
        0.016 * S, 0.006 * S,
        { axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2 }
    );

    const leafSites = [
        // Main trunk clusters
        { pts: mainTrunkPts, t: 0.14, side: -1, tier: 'deep', big: true },
        { pts: mainTrunkPts, t: 0.22, side: 1, tier: 'main', big: true },
        { pts: mainTrunkPts, t: 0.32, side: -1, tier: 'main', big: true },
        { pts: mainTrunkPts, t: 0.40, side: 1, tier: 'deep', big: true },
        { pts: mainTrunkPts, t: 0.50, side: -1, tier: 'main', big: true },
        { pts: mainTrunkPts, t: 0.58, side: 1, tier: 'main', big: true },
        { pts: mainTrunkPts, t: 0.68, side: -1, tier: 'deep', big: true },
        { pts: mainTrunkPts, t: 0.76, side: 1, tier: 'main', big: true },
        { pts: mainTrunkPts, t: 0.86, side: -1, tier: 'tip', big: false },
        { pts: mainTrunkPts, t: 0.94, side: 1, tier: 'tip', big: false },
        // Left climber clusters
        { pts: leftClimberPts, t: 0.20, side: -1, tier: 'deep', big: true },
        { pts: leftClimberPts, t: 0.32, side: 1, tier: 'main', big: true },
        { pts: leftClimberPts, t: 0.46, side: -1, tier: 'main', big: true },
        { pts: leftClimberPts, t: 0.60, side: 1, tier: 'deep', big: true },
        { pts: leftClimberPts, t: 0.74, side: -1, tier: 'main', big: true },
        { pts: leftClimberPts, t: 0.86, side: 1, tier: 'tip', big: false },
        { pts: leftClimberPts, t: 0.96, side: -1, tier: 'tip', big: false },
        // Right climber clusters
        { pts: rightClimberPts, t: 0.18, side: 1, tier: 'deep', big: true },
        { pts: rightClimberPts, t: 0.32, side: -1, tier: 'main', big: true },
        { pts: rightClimberPts, t: 0.48, side: 1, tier: 'main', big: true },
        { pts: rightClimberPts, t: 0.62, side: -1, tier: 'deep', big: true },
        { pts: rightClimberPts, t: 0.78, side: 1, tier: 'main', big: true },
        { pts: rightClimberPts, t: 0.92, side: -1, tier: 'tip', big: false },
        // Secondary branches & hanging drapes
        { pts: subBranch1Pts, t: 0.35, side: 1, tier: 'main', big: true },
        { pts: subBranch1Pts, t: 0.68, side: -1, tier: 'main', big: false },
        { pts: subBranch1Pts, t: 0.94, side: 1, tier: 'tip', big: false },
        { pts: subBranch2Pts, t: 0.35, side: -1, tier: 'main', big: true },
        { pts: subBranch2Pts, t: 0.70, side: 1, tier: 'tip', big: false },
        { pts: subBranch2Pts, t: 0.95, side: -1, tier: 'tip', big: false },
        { pts: subBranch3Pts, t: 0.38, side: -1, tier: 'main', big: false },
        { pts: subBranch3Pts, t: 0.72, side: 1, tier: 'tip', big: false },
        { pts: subBranch3Pts, t: 0.96, side: -1, tier: 'tip', big: false },
        { pts: subBranch4Pts, t: 0.38, side: 1, tier: 'main', big: false },
        { pts: subBranch4Pts, t: 0.72, side: -1, tier: 'tip', big: false },
        { pts: subBranch4Pts, t: 0.96, side: 1, tier: 'tip', big: false }
    ];

    for (const [li, site] of leafSites.entries()) {
        const p = sampleCurve(site.pts, site.t);
        const mat = site.tier === 'tip' ? matLeafTip : (site.tier === 'deep' ? matLeafDeep : matLeafMain);
        const leaf = makeMesh(`ivy_leaf_${li + 1}`, site.big ? leafGeoLarge : leafGeoSmall, mat);
        const zLayer = site.tier === 'deep' ? 0.008 * S : (site.tier === 'tip' ? 0.028 * S : 0.018 * S);
        leaf.position.set(p[0] + site.side * 0.016 * S, p[1], p[2] + zLayer);
        leaf.rotation.set(
            0.32 + (rand() - 0.5) * 0.32,
            site.side * (0.28 + rand() * 0.25),
            site.side * (-0.52 - rand() * 0.55)
        );
        if (li === 0 || li === 5 || li === 14) markNamedPart(leaf);
        animGroup.add(leaf);
    }
    leafGeoLarge.dispose();
    leafGeoSmall.dispose();

    // 5. Blossoms & Dewdrop Glow Buds (Localized Night Accent <= 5% Area)
    const rDew = 0.024 * S;
    const dewGeo = makeSmoothBlob(rDew, { wSeg: 8, hSeg: 7, amp: 0.05, seed: 53 });
    const bloomSites = [
        [mainTrunkPts, 0.38], [mainTrunkPts, 0.80],
        [leftClimberPts, 0.52], [leftClimberPts, 0.84],
        [rightClimberPts, 0.44], [subBranch1Pts, 0.74]
    ];

    if (L.hasBlossomsAndTrellis) {
        const petalPts = [];
        for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2;
            const rad = (k % 2 === 0 ? 0.068 : 0.032) * S;
            petalPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const flowerGeo = makeBeveledExtrude(petalPts, 0.018 * S, 0.006 * S, {
            axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 1, bevelSegments: 2
        });
        for (const [bi, [curvePts, t]] of bloomSites.entries()) {
            const bp = sampleCurve(curvePts, t);
            const flw = makeMesh(`ivy_blossom_${bi + 1}`, flowerGeo, matPetal);
            flw.position.set(bp[0], bp[1], bp[2] + 0.034 * S);
            flw.rotation.set(0.18 + (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.35, rand() * Math.PI);
            if (bi === 0) markNamedPart(flw);
            const core = makeMesh(`ivy_blossom_core_${bi + 1}`, dewGeo, matGlow, false);
            core.position.set(bp[0], bp[1], bp[2] + 0.048 * S);
            animGroup.add(flw, core);
        }
        flowerGeo.dispose();
    } else {
        for (const [bi, [curvePts, t]] of bloomSites.slice(0, 3).entries()) {
            const bp = sampleCurve(curvePts, t);
            const dew = makeMesh(`ivy_dew_bud_${bi + 1}`, dewGeo, matGlow, false);
            dew.position.set(bp[0], bp[1], bp[2] + 0.036 * S);
            animGroup.add(dew);
        }
    }
    dewGeo.dispose();

    // 6. Sockets & Analytical Foliage Collider
    addSocket('wall_mount', animGroup, [0, L.vineH * 0.52, L.vinePlaneZ + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('familiar_perch', animGroup, [0.14 * L.vineW, L.vineH * 0.90, L.vinePlaneZ + 0.05 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_ivy_wall_vine', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}