// Asset: heirloom_tomato | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
// Sculpted ribbed heirloom tomato with 5-point star calyx, vine leaves, companion cherry tomato, dewdrops & market board.

export const meta = {
    id: 'heirloom_tomato',
    name: 'Heirloom Vine Tomato',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'cooking_ingredient'],
    sceneTags: ['tomato', 'vegetable', 'produce', 'food', 'farm', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'crimson_heirloom', options: ['crimson_heirloom', 'golden_sunburst', 'green_zebra', 'cherokee_purple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.22, step: 0.06 },
        hasWoodenBoard: { type: 'boolean', group: 'structure', default: true },
        hasVineAndLeaves: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vine-Ripened Heirloom', values: { variety: 'crimson_heirloom', accentColor: '', plumpness: 1.0, hasWoodenBoard: true, hasVineAndLeaves: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Market Tomato', values: { variety: 'crimson_heirloom', accentColor: '', plumpness: 0.86, hasWoodenBoard: false, hasVineAndLeaves: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Prize Golden Sunburst', values: { variety: 'golden_sunburst', accentColor: '', plumpness: 1.22, hasWoodenBoard: true, hasVineAndLeaves: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Moonlit Harvest', values: { variety: 'cherokee_purple', accentColor: '#FF9E2C', plumpness: 1.04, hasWoodenBoard: true, hasVineAndLeaves: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Green Zebra Vine', values: { variety: 'green_zebra', accentColor: '', plumpness: 0.94, hasWoodenBoard: false, hasVineAndLeaves: true, nightMode: false, scale: 1.06 } }
    },
    relatedAssets: ['rustic_sourdough_loaf', 'fresh_basil_pot', 'artisan_cheese_wedge', 'wooden_harvest_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['crimson_heirloom', 'golden_sunburst', 'green_zebra', 'cherokee_purple'], 'crimson_heirloom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.80, 1.22, 1.0);
    const hasWoodenBoard = options.hasWoodenBoard !== undefined ? Boolean(options.hasWoodenBoard) : true;
    const hasVineAndLeaves = options.hasVineAndLeaves !== undefined ? Boolean(options.hasVineAndLeaves) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, plumpness, hasWoodenBoard, hasVineAndLeaves, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_heirloom: { skin: '#D9322B', shoulder: '#E86A2E', stem: '#3B8C5A', leaf: '#2E6F40', glow: '#FF9E2C' },
        golden_sunburst:  { skin: '#F2A51A', shoulder: '#E85D2A', stem: '#4B964E', leaf: '#347A3C', glow: '#FFE066' },
        green_zebra:      { skin: '#6BAE45', shoulder: '#C5D94A', stem: '#357845', leaf: '#265E35', glow: '#A8FF60' },
        cherokee_purple:  { skin: '#7C2B42', shoulder: '#5A4A35', stem: '#3B7D4F', leaf: '#2B5E3A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[variety] || PALETTES.crimson_heirloom;
    const skinHex = resolveHex(accentColor, pal.skin);
    const glowHex = resolveHex(accentColor, pal.glow);

    const boardH = hasWoodenBoard ? 0.032 * S : 0;
    const rBelly = 0.155 * S * plumpness;
    const bodyH = 0.225 * S;
    const L = strictLayout({
        S,
        plumpness,
        hasWoodenBoard,
        hasVineAndLeaves,
        boardH,
        baseY: hasWoodenBoard ? boardH - 0.004 * S : 0,
        rBoard: rBelly * 1.44,
        rBelly,
        bodyH,
        wellY: (hasWoodenBoard ? boardH - 0.004 * S : 0) + bodyH * 0.85,
        rStem: 0.014 * S,
        rCherry: 0.056 * S,
        rDew: 0.0085 * S
    });

    const matTomato = makeMat('mat_tomato_skin', 'organic_skin', {
        color: skinHex, roughness: 0.22, metalness: 0.02,
        clearcoat: 0.45, clearcoatRoughness: 0.16, hdrClearcoat: 0.70, hdrClearcoatRoughness: 0.10,
        aoMode: 'warm', aoBottom: 0.68, aoTop: 1.06
    });
    const matShoulder = makeMat('mat_tomato_shoulder', 'organic_skin', {
        color: pal.shoulder, roughness: 0.30, metalness: 0.02,
        clearcoat: 0.30, clearcoatRoughness: 0.22,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matStem = makeMat('mat_tomato_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.74, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.65, aoTop: 1.02
    });
    const matLeaf = makeMat('mat_tomato_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.62, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.64, aoTop: 1.04
    });
    const matBoard = makeMat('mat_market_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBark = makeMat('mat_board_bark', 'wood_natural', {
        color: '#6E4726', roughness: 0.88, metalness: 0.0, microKind: 'bark', aoMode: 'warm'
    });
    const matTag = makeMat('mat_farm_tag', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.82, metalness: 0.0, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_tag_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDew = makeMat('mat_morning_dew', 'glass_clear', {
        color: '#EAF9FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.72, side: THREE.FrontSide, depthWrite: false
    });
    const matGlint = makeMat('mat_harvest_glint', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_farm_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.07, h * 0.07, w * 0.86, h * 0.86);
        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.28, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORGANIC', w * 0.5, h * 0.56, w * 0.78);
        ctx.fillStyle = '#C93B4B';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.fillText('FRESH', w * 0.5, h * 0.76, w * 0.74);
    }, {
        size: 256, roughness: 0.80, metalness: 0.0,
        nightEmissive: '#FFE8B8', nightEmissiveIntensity: nightMode ? 0.35 : 0.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.crimson_heirloom;
        const sHex = rHex(applied.accentColor, p.skin);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tomato_skin) matByName.mat_tomato_skin.color.set(sHex);
        if (matByName.mat_tomato_shoulder) matByName.mat_tomato_shoulder.color.set(p.shoulder);
        if (matByName.mat_tomato_stem) matByName.mat_tomato_stem.color.set(p.stem);
        if (matByName.mat_tomato_leaf) matByName.mat_tomato_leaf.color.set(p.leaf);
        if (matByName.mat_harvest_glint) {
            matByName.mat_harvest_glint.color.set(gHex);
            setDayEmissive(matByName.mat_harvest_glint, gHex, 0.18);
            setNightEmissive(matByName.mat_harvest_glint, gHex, 1.55);
        }
    });

    // 1. Optional Rustic Wooden Market Coaster Board
    if (L.hasWoodenBoard) {
        const boardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBoard * 0.94, 0], [L.rBoard, 0.008 * S],
            [L.rBoard, L.boardH - 0.006 * S], [L.rBoard * 0.93, L.boardH],
            [L.rBoard * 0.82, L.boardH], [L.rBoard * 0.78, L.boardH - 0.005 * S],
            [0, L.boardH - 0.005 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('tomato_market_board', boardGeo, matBoard)));
        boardGeo.dispose();

        const barkRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBoard * 0.96, 0.004 * S], [L.rBoard * 1.035, 0.008 * S],
            [L.rBoard * 1.035, L.boardH - 0.009 * S], [L.rBoard * 0.96, L.boardH - 0.006 * S]
        ], 24));
        animGroup.add(makeMesh('tomato_board_bark_rim', barkRimGeo, matBark));
        barkRimGeo.dispose();

        const handleAng = 0.58;
        const handleGeo = makeRoundedBox(0.088 * S, L.boardH * 0.72, 0.056 * S, 0.010 * S, 2, 2.4);
        const handleMesh = makeMesh('tomato_board_handle', handleGeo, matBoard);
        handleMesh.position.set(Math.cos(handleAng) * (L.rBoard + 0.022 * S), L.boardH * 0.44, Math.sin(handleAng) * (L.rBoard + 0.022 * S));
        handleMesh.rotation.y = -handleAng;
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.008 * S, 0], [0.016 * S, 0], [0.016 * S, L.boardH * 0.76], [0.008 * S, L.boardH * 0.76]
        ], 12));
        const grommet = makeMesh('tomato_board_grommet', grommetGeo, matBrass);
        grommet.position.set(Math.cos(handleAng) * (L.rBoard + 0.040 * S), L.boardH * 0.06, Math.sin(handleAng) * (L.rBoard + 0.040 * S));
        animGroup.add(grommet);
        grommetGeo.dispose();
    }

    // 2. Primary Sculpted Heirloom Tomato Body (Oblate with Concave Stem Well + 5 Ribbed Lobes)
    const coreGeo = makeLatheProfile([
        [0, L.baseY + 0.008 * S],
        [L.rBelly * 0.36, L.baseY],
        [L.rBelly * 0.76, L.baseY + L.bodyH * 0.14],
        [L.rBelly * 0.94, L.baseY + L.bodyH * 0.46],
        [L.rBelly * 0.88, L.baseY + L.bodyH * 0.78],
        [L.rBelly * 0.56, L.baseY + L.bodyH],
        [L.rBelly * 0.24, L.baseY + L.bodyH * 0.93],
        [0, L.wellY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('tomato_core_body', coreGeo, matTomato)));
    coreGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.22;
        const lobeScale = 0.95 + rand() * 0.10;
        const lobeGeo = makeSmoothBlob(L.rBelly * 0.68 * lobeScale, {
            wSeg: 14, hSeg: 10, amp: 0.018, freq: 2.2,
            scaleX: 1.0, scaleY: (L.bodyH / (L.rBelly * 1.38)) * (0.96 + rand() * 0.06), scaleZ: 1.0,
            seed: 101 + i * 17
        });
        const lobe = makeMesh(`tomato_heirloom_lobe_${i + 1}`, lobeGeo, matTomato);
        const rOff = L.rBelly * 0.34;
        lobe.position.set(
            Math.cos(ang) * rOff,
            L.baseY + L.bodyH * 0.49,
            Math.sin(ang) * rOff
        );
        lobe.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.06);
        animGroup.add(lobe);
        lobeGeo.dispose();
    }

    const shoulderGeo = makeLatheProfile([
        [0, L.wellY - 0.002 * S],
        [L.rBelly * 0.28, L.baseY + L.bodyH * 0.95],
        [L.rBelly * 0.52, L.baseY + L.bodyH * 1.005],
        [L.rBelly * 0.46, L.baseY + L.bodyH * 0.93],
        [0, L.wellY - 0.008 * S]
    ], 18);
    animGroup.add(makeMesh('tomato_shoulder_blush', shoulderGeo, matShoulder));
    shoulderGeo.dispose();

    const blossomGeo = makeLatheProfile([
        [0, L.baseY + 0.003 * S], [0.016 * S, L.baseY + 0.004 * S],
        [0.012 * S, L.baseY + 0.014 * S], [0, L.baseY + 0.015 * S]
    ], 10);
    animGroup.add(makeMesh('tomato_blossom_scar', blossomGeo, matBark));
    blossomGeo.dispose();

    // 3. Secondary: Stem Crown, 5-Point Star Calyx Sepals, & Curved Main Stem
    const crownGeo = makeLatheProfile([
        [0, L.wellY - 0.014 * S],
        [L.rStem * 2.1, L.wellY - 0.006 * S],
        [L.rStem * 1.9, L.wellY + 0.018 * S],
        [L.rStem * 1.1, L.wellY + 0.030 * S],
        [0, L.wellY + 0.032 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('tomato_stem_crown', crownGeo, matStem)));
    crownGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.14 + (rand() - 0.5) * 0.10;
        const c = Math.cos(ang), s = Math.sin(ang);
        const reach = L.rBelly * (0.64 + rand() * 0.14);
        const liftTip = (0.012 + rand() * 0.022) * S;
        const sepalPts = [
            [c * L.rStem * 0.9, L.wellY + 0.016 * S, s * L.rStem * 0.9],
            [c * reach * 0.42, L.baseY + L.bodyH * 1.02, s * reach * 0.42],
            [c * reach * 0.78, L.baseY + L.bodyH * 0.985 + liftTip * 0.4, s * reach * 0.78],
            [c * reach, L.baseY + L.bodyH * 0.96 + liftTip, s * reach]
        ];
        const sepalGeo = makeTaperedTube(
            sepalPts,
            [0.018 * S, 0.020 * S, 0.012 * S, 0.0025 * S],
            10, 6,
            { profile: 'ribbon', aspect: 0.34, normalHint: [0, 1, 0] }
        );
        animGroup.add(markNamedPart(makeMesh(`tomato_calyx_sepal_${i + 1}`, sepalGeo, matStem)));
        sepalGeo.dispose();
    }

    const stemPts = [
        [0, L.wellY + 0.012 * S, 0],
        [0.008 * S, L.baseY + L.bodyH + 0.042 * S, -0.006 * S],
        [0.028 * S, L.baseY + L.bodyH + 0.088 * S, -0.016 * S],
        [0.056 * S, L.baseY + L.bodyH + 0.116 * S, -0.020 * S]
    ];
    const mainStemGeo = makeTaperedTube(stemPts, [L.rStem * 1.15, L.rStem * 0.95, L.rStem * 0.88, L.rStem * 0.80], 10, 8);
    animGroup.add(markNamedPart(makeMesh('tomato_main_stem', mainStemGeo, matStem)));
    mainStemGeo.dispose();

    const cutCapGeo = makeLatheProfile([
        [0, 0], [L.rStem * 0.82, 0], [L.rStem * 0.76, 0.008 * S], [0, 0.009 * S]
    ], 10);
    const cutCap = makeMesh('tomato_stem_cut_cap', cutCapGeo, matBark);
    cutCap.position.set(0.056 * S, L.baseY + L.bodyH + 0.116 * S, -0.020 * S);
    cutCap.rotation.set(-0.18, 0.3, -0.78);
    animGroup.add(cutCap);
    cutCapGeo.dispose();

    // 4. Optional Vine Tendril, Sculpted Leaves, Companion Cherry Tomato & Farm Produce Tag
    if (L.hasVineAndLeaves) {
        const vinePts = [
            [0.014 * S, L.baseY + L.bodyH + 0.055 * S, -0.010 * S],
            [-0.036 * S, L.baseY + L.bodyH + 0.072 * S, -0.042 * S],
            [-0.095 * S, L.baseY + L.bodyH + 0.048 * S, -0.068 * S],
            [-0.132 * S, L.baseY + L.bodyH - 0.008 * S, -0.076 * S],
            [-0.116 * S, L.baseY + L.bodyH - 0.030 * S, -0.054 * S],
            [-0.096 * S, L.baseY + L.bodyH - 0.012 * S, -0.042 * S]
        ];
        const vineGeo = makeTaperedTube(vinePts, [0.009 * S, 0.0075 * S, 0.006 * S, 0.0045 * S, 0.0032 * S, 0.0022 * S], 16, 6);
        animGroup.add(markNamedPart(makeMesh('tomato_vine_tendril', vineGeo, matStem)));
        vineGeo.dispose();

        const leafPts2D = [
            [0, 0], [0.022 * S, 0.018 * S], [0.034 * S, 0.052 * S],
            [0.020 * S, 0.088 * S], [0, 0.106 * S],
            [-0.020 * S, 0.088 * S], [-0.034 * S, 0.052 * S], [-0.022 * S, 0.018 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts2D, 0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 });
        const leafSpecs = [
            { pos: [-0.032 * S, L.baseY + L.bodyH + 0.066 * S, -0.038 * S], rot: [0.32, 2.35, -0.28], sc: 1.0 },
            { pos: [-0.078 * S, L.baseY + L.bodyH + 0.054 * S, -0.058 * S], rot: [0.46, 3.30, 0.22], sc: 0.84 },
            { pos: [0.024 * S, L.baseY + L.bodyH + 0.078 * S, -0.014 * S], rot: [-0.26, 0.72, 0.34], sc: 0.76 }
        ];
        for (const [idx, ls] of leafSpecs.entries()) {
            const lf = makeMesh(`tomato_vine_leaf_${idx + 1}`, leafGeo, matLeaf);
            lf.position.set(ls.pos[0], ls.pos[1], ls.pos[2]);
            lf.rotation.set(ls.rot[0], ls.rot[1], ls.rot[2]);
            lf.scale.setScalar(ls.sc);
            animGroup.add(lf);
        }
        leafGeo.dispose();

        // Companion cherry tomato nestled cleanly on the base surface beside the main tomato
        const chAng = -2.28;
        const chDist = L.rBelly + L.rCherry * 0.74;
        const chX = Math.cos(chAng) * chDist;
        const chZ = Math.sin(chAng) * chDist;
        const cherryGeo = makeLatheProfile([
            [0, L.baseY + 0.002 * S], [L.rCherry * 0.48, L.baseY],
            [L.rCherry, L.baseY + L.rCherry * 0.88], [L.rCherry * 0.84, L.baseY + L.rCherry * 1.56],
            [L.rCherry * 0.34, L.baseY + L.rCherry * 1.76], [0, L.baseY + L.rCherry * 1.66]
        ], 16);
        const cherryMesh = makeMesh('tomato_companion_cherry', cherryGeo, matTomato);
        cherryMesh.position.set(chX, 0, chZ);
        animGroup.add(markNamedPart(cherryMesh));
        cherryGeo.dispose();

        const chTopY = L.baseY + L.rCherry * 1.68;
        for (let k = 0; k < 4; k++) {
            const a = (k / 4) * Math.PI * 2 + 0.4;
            const c = Math.cos(a), s = Math.sin(a);
            const csGeo = makeTaperedTube([
                [chX, chTopY, chZ],
                [chX + c * L.rCherry * 0.42, chTopY + 0.008 * S, chZ + s * L.rCherry * 0.42],
                [chX + c * L.rCherry * 0.68, chTopY + 0.004 * S, chZ + s * L.rCherry * 0.68]
            ], [0.007 * S, 0.006 * S, 0.0018 * S], 6, 5, { profile: 'ribbon', aspect: 0.36, normalHint: [0, 1, 0] });
            animGroup.add(makeMesh(`cherry_calyx_sepal_${k + 1}`, csGeo, matStem));
            csGeo.dispose();
        }

        // Hanging organic farm tag tied cleanly to main stem outside tomato shoulder
        const tagPos = [L.rBelly * 0.78, L.baseY + L.bodyH + 0.028 * S, L.rBelly * 0.74];
        const twineGeo = makeTaperedTube([
            [0.028 * S, L.baseY + L.bodyH + 0.088 * S, -0.016 * S],
            [L.rBelly * 0.46, L.baseY + L.bodyH + 0.082 * S, L.rBelly * 0.36],
            [tagPos[0], tagPos[1] + 0.036 * S, tagPos[2]]
        ], 0.0032 * S, 10, 6);
        animGroup.add(makeMesh('tomato_tag_twine', twineGeo, matBark));
        twineGeo.dispose();

        const tagW = 0.068 * S, tagH = 0.080 * S, tagD = 0.007 * S;
        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.4);
        const tagMesh = makeMesh('tomato_farm_tag', tagGeo, matTag);
        tagMesh.position.set(tagPos[0], tagPos[1], tagPos[2]);
        tagMesh.rotation.set(-0.08, 0.42, -0.06);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('tomato_farm_tag_decal', tagMesh, matTagDecal, [tagW * 0.90, tagH * 0.90], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: tagMesh
        });

        const eyeletGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        const eyelet = makeMesh('tomato_tag_eyelet', eyeletGeo, matBrass);
        eyelet.position.set(0, tagH * 0.38, 0);
        tagMesh.add(eyelet);
        eyeletGeo.dispose();
    }

    // 5. Tertiary: Morning Dewdrops (Front & Back Shoulders) + Localized Night Harvest Glint
    const dewGeo = new THREE.SphereGeometry(L.rDew, 8, 6);
    const dewCoords = [
        [0.45, 0.74, 1.0],
        [1.15, 0.62, 0.82],
        [-0.65, 0.70, 0.92],
        [2.35, 0.68, 0.88],
        [-2.15, 0.64, 0.78],
        [3.05, 0.76, 0.72]
    ];
    for (const [di, [az, yFrac, sc]] of dewCoords.entries()) {
        const y = L.baseY + L.bodyH * yFrac;
        const rSurface = L.rBelly * (0.95 - Math.abs(yFrac - 0.50) * 0.52);
        const dew = makeMesh(`tomato_dewdrop_${di + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.cos(az) * rSurface, y, Math.sin(az) * rSurface);
        dew.scale.set(sc, sc * 1.12, sc * 0.72);
        dew.rotation.y = -az;
        animGroup.add(dew);
    }
    dewGeo.dispose();

    const glintGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const glintPts = [
        [0.018 * S, L.baseY + L.bodyH + 0.056 * S, 0.016 * S],
        [-0.022 * S, L.baseY + L.bodyH + 0.034 * S, -0.024 * S]
    ];
    for (const [gi, gp] of glintPts.entries()) {
        const gl = makeMesh(`tomato_harvest_glint_${gi + 1}`, glintGeo, matGlint, false);
        gl.position.set(gp[0], gp[1], gp[2]);
        animGroup.add(gl);
    }
    glintGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.baseY + L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tomato_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}