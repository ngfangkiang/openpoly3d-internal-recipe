// Asset: orchard_pear | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase
// Sculpted vinyl-chibi orchard pear with woody stem, calyx, leaves, platter, slice & dew

export const meta = {
    id: 'orchard_pear',
    name: 'Orchard Pear',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'culinary_fruit'],
    sceneTags: ['pear', 'fruit', 'food', 'orchard', 'harvest', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'bartlett_gold', options: ['bartlett_gold', 'anjou_green', 'bosc_russet', 'crimson_blush'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pearHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.48, step: 0.02 },
        hasLeafAndPlatter: { type: 'boolean', group: 'structure', default: true },
        hasDewAndSlice: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Bartlett Pear',
            values: { variety: 'bartlett_gold', accentColor: '', pearHeight: 0.36, hasLeafAndPlatter: true, hasDewAndSlice: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Fresh Bare Pear',
            values: { variety: 'anjou_green', accentColor: '', pearHeight: 0.30, hasLeafAndPlatter: false, hasDewAndSlice: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Harvest Platter',
            values: { variety: 'bosc_russet', accentColor: '', pearHeight: 0.46, hasLeafAndPlatter: true, hasDewAndSlice: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Moonlit Nectar Pear',
            values: { variety: 'crimson_blush', accentColor: '#FF9E2C', pearHeight: 0.38, hasLeafAndPlatter: true, hasDewAndSlice: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Orchard Anjou Platter',
            values: { variety: 'anjou_green', accentColor: '#C93B4B', pearHeight: 0.40, hasLeafAndPlatter: true, hasDewAndSlice: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orchard_red_apple', 'rustic_harvest_basket', 'honey_glazed_tart', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeTaperedTube, makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['bartlett_gold', 'anjou_green', 'bosc_russet', 'crimson_blush'], 'bartlett_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pearHeight = clamp(options.pearHeight, 0.28, 0.48, 0.36);
    const hasLeafAndPlatter = options.hasLeafAndPlatter !== undefined ? Boolean(options.hasLeafAndPlatter) : true;
    const hasDewAndSlice = options.hasDewAndSlice !== undefined ? Boolean(options.hasDewAndSlice) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, pearHeight, hasLeafAndPlatter, hasDewAndSlice, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        bartlett_gold: { skin: '#C9B83A', flesh: '#FFF4D6', leaf: '#4B8E3F', leafDark: '#2E6F40', dew: '#FFE082', tag: '#C93B4B', label: 'GOLD' },
        anjou_green: { skin: '#7DB544', flesh: '#F7F9E4', leaf: '#3B8C5A', leafDark: '#265E3B', dew: '#A8F5D8', tag: '#2F6FD6', label: 'ANJOU' },
        bosc_russet: { skin: '#B07B3C', flesh: '#FBEFD3', leaf: '#5C873E', leafDark: '#3A5E2B', dew: '#FFBD59', tag: '#8C3B2B', label: 'BOSC' },
        crimson_blush: { skin: '#C84E44', flesh: '#FFF1DF', leaf: '#43844A', leafDark: '#295732', dew: '#FF9E2C', tag: '#D4A24C', label: 'RUBY' }
    };
    const pal = PALETTES[variety] || PALETTES.bartlett_gold;
    const dewHex = resolveHex(accentColor, pal.dew);

    const bodyH = pearHeight * S;
    const rBelly = bodyH * 0.39;
    const platterH = hasLeafAndPlatter ? 0.026 * S : 0;
    const baseY = hasLeafAndPlatter ? 0.018 * S : 0;

    const L = strictLayout({
        S,
        bodyH,
        rBelly,
        platterH,
        baseY,
        rPlatter: rBelly * 1.62,
        rDishInner: rBelly * 1.44,
        rStemBase: 0.014 * S,
        stemH: 0.088 * S,
        rDew: 0.011 * S,
        sliceOffsetX: rBelly * 1.06,
        sliceOffsetZ: rBelly * 0.58,
        sliceLen: bodyH * 0.44,
        sliceThick: 0.036 * S
    });

    const matSkin = makeMat('mat_pear_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm',
        microKind: 'leather', normalScale: 0.22, clearcoat: 0.18, clearcoatRoughness: 0.35,
        weathering: roleProfile.weatheringPreset
    });
    const matFlesh = makeMat('mat_pear_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.24, metalness: 0.02, aoMode: 'warm'
    });
    const matStem = makeMat('mat_pear_stem', 'wood_natural', {
        color: '#6E4726', roughness: 0.84, metalness: 0.0, microKind: 'bark', normalScale: 0.55
    });
    const matPith = makeMat('mat_pear_pith', 'wood_natural', {
        color: '#C29B6B', roughness: 0.78, metalness: 0.0, microKind: 'cork', normalScale: 0.35
    });
    const matLeaf = makeMat('mat_pear_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.52, metalness: 0.02, aoMode: 'warm',
        microKind: 'cloth_fold', normalScale: 0.24
    });
    const matLeafVein = makeMat('mat_pear_leaf_vein', 'secondary_trim', {
        color: pal.leafDark, roughness: 0.64, metalness: 0.02, aoMode: 'warm'
    });
    const matPlatter = makeMat('mat_pear_platter', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.70, metalness: 0.03, microKind: 'wood', normalScale: 0.40
    });
    const matBrass = makeMat('mat_pear_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLinen = makeMat('mat_pear_linen', 'cloth_accent', {
        color: '#F3E9D2', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.35
    });
    const matTwine = makeMat('mat_pear_twine', 'cloth_accent', {
        color: '#C4A478', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket', normalScale: 0.42
    });
    const matSeed = makeMat('mat_pear_seed', 'secondary_trim', {
        color: '#3B2314', roughness: 0.14, metalness: 0.06
    });
    const matDew = makeMat('mat_pear_dew', 'emissive_core', {
        color: dewHex, roughness: 0.08, metalness: 0.10,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.25 : 0.06,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.06,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matSticker = makeCanvasDecal('mat_pear_sticker', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.tag;
        ctx.lineWidth = w * 0.065;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.leaf;
        ctx.beginPath();
        ctx.ellipse(cx, cy - h * 0.16, w * 0.12, h * 0.06, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B2314';
        ctx.font = `bold ${Math.round(h * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, cx, cy + h * 0.05, w * 0.68);
        ctx.fillStyle = pal.tag;
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.fillText('ORCHARD', cx, cy + h * 0.24, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.40, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.bartlett_gold;
        const dHex = rHex(applied.accentColor, p.dew);
        if (matByName.mat_pear_skin) matByName.mat_pear_skin.color.set(p.skin);
        if (matByName.mat_pear_flesh) matByName.mat_pear_flesh.color.set(p.flesh);
        if (matByName.mat_pear_leaf) matByName.mat_pear_leaf.color.set(p.leaf);
        if (matByName.mat_pear_leaf_vein) matByName.mat_pear_leaf_vein.color.set(p.leafDark);
        if (matByName.mat_pear_dew) {
            matByName.mat_pear_dew.color.set(dHex);
            setDayEmissive(matByName.mat_pear_dew, dHex, 0.06);
            setNightEmissive(matByName.mat_pear_dew, dHex, 1.25);
        }
    });

    const CONTOUR = [
        [0.00, 0.00, 0.024],
        [0.04, 0.36, 0.000],
        [0.12, 0.72, 0.065],
        [0.24, 0.96, 0.180],
        [0.34, 1.00, 0.310],
        [0.46, 0.92, 0.450],
        [0.58, 0.74, 0.580],
        [0.70, 0.57, 0.710],
        [0.82, 0.47, 0.840],
        [0.91, 0.36, 0.945],
        [0.97, 0.17, 1.000],
        [1.00, 0.00, 0.955]
    ];

    const evalPearRAtFrac = (yFrac) => {
        const yf = Math.max(0.0, Math.min(1.0, yFrac));
        for (let i = 1; i < CONTOUR.length - 1; i++) {
            const [, r0, y0] = CONTOUR[i];
            const [, r1, y1] = CONTOUR[i + 1];
            if (yf >= y0 && yf <= y1 && y1 > y0) {
                const t = (yf - y0) / (y1 - y0);
                return (r0 + (r1 - r0) * t) * L.rBelly;
            }
        }
        return L.rBelly * 0.2;
    };

    const pearPairs = CONTOUR.map(([, rF, yF]) => [rF * L.rBelly, L.baseY + yF * L.bodyH]);
    const pearBodyGeo = makeLatheProfile(pearPairs, lodSeg(24, 14), [1.0, 1.0, 0.96], 60);
    const pearBodyMesh = markNamedPart(makeMesh('pear_main_body', pearBodyGeo, matSkin));
    animGroup.add(pearBodyMesh);
    pearBodyGeo.dispose();

    const calyxRingGeo = makeLatheProfile([
        [0, L.baseY + 0.012 * S],
        [0.022 * S, L.baseY + 0.009 * S],
        [0.026 * S, L.baseY + 0.018 * S],
        [0.012 * S, L.baseY + 0.022 * S],
        [0, L.baseY + 0.020 * S]
    ], lodSeg(10, 8));
    animGroup.add(makeMesh('pear_calyx_ring', calyxRingGeo, matStem));
    calyxRingGeo.dispose();

    const sepalGeo = makeBeveledExtrude([
        [-0.005 * S, 0], [0.005 * S, 0], [0.002 * S, 0.016 * S], [-0.002 * S, 0.016 * S]
    ], 0.004 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.2;
        const sepal = makeMesh(`pear_calyx_sepal_${i + 1}`, sepalGeo, matStem);
        sepal.position.set(Math.cos(a) * 0.016 * S, L.baseY + 0.011 * S, Math.sin(a) * 0.016 * S);
        sepal.rotation.set(0.45, -a + Math.PI * 0.5, (rand() - 0.5) * 0.14);
        animGroup.add(sepal);
    }
    sepalGeo.dispose();

    const topDimpleY = L.baseY + L.bodyH * 0.955;
    const stemCollarGeo = makeLatheProfile([
        [0, topDimpleY - 0.010 * S],
        [L.rStemBase * 1.65, topDimpleY - 0.004 * S],
        [L.rStemBase * 1.45, topDimpleY + 0.014 * S],
        [L.rStemBase * 0.95, topDimpleY + 0.020 * S],
        [0, topDimpleY + 0.020 * S]
    ], lodSeg(12, 8));
    animGroup.add(markNamedPart(makeMesh('pear_stem_collar', stemCollarGeo, matStem)));
    stemCollarGeo.dispose();

    const stemPts = [
        [0, topDimpleY - 0.008 * S, 0],
        [0.004 * S, topDimpleY + L.stemH * 0.30, -0.003 * S],
        [0.018 * S, topDimpleY + L.stemH * 0.68, -0.010 * S],
        [0.036 * S, topDimpleY + L.stemH, -0.016 * S]
    ];
    const stemRadii = [L.rStemBase * 1.15, L.rStemBase * 0.82, L.rStemBase * 0.92, L.rStemBase * 1.24];
    const stemGeo = makeTaperedTube(stemPts, stemRadii, lodSeg(12, 8), lodSeg(10, 6));
    animGroup.add(markNamedPart(makeMesh('pear_woody_stem', stemGeo, matStem)));
    stemGeo.dispose();

    const pithGeo = makeSmoothBlob(L.rStemBase * 1.05, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 11 });
    const pithMesh = makeMesh('pear_stem_cut_pith', pithGeo, matPith);
    pithMesh.position.set(0.037 * S, topDimpleY + L.stemH + 0.002 * S, -0.016 * S);
    pithMesh.rotation.set(-0.22, 0.15, -0.46);
    animGroup.add(pithMesh);
    pithGeo.dispose();

    const budGeo = makeSmoothBlob(0.008 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 19 });
    for (const [idx, bx, by, bz, rz] of [
        [1, 0.015 * S, topDimpleY + L.stemH * 0.44, 0.004 * S, -0.65],
        [2, 0.014 * S, topDimpleY + L.stemH * 0.72, -0.017 * S, 0.58]
    ]) {
        const bud = makeMesh(`pear_stem_bud_${idx}`, budGeo, matStem);
        bud.position.set(bx, by, bz);
        bud.rotation.z = rz;
        animGroup.add(bud);
    }
    budGeo.dispose();

    const bractGeo = makeBeveledExtrude([
        [-0.007 * S, 0], [0.007 * S, 0], [0.003 * S, 0.018 * S], [-0.003 * S, 0.018 * S]
    ], 0.0035 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.55;
        const bract = makeMesh(`pear_crown_bract_${i + 1}`, bractGeo, matStem);
        bract.position.set(Math.cos(a) * L.rStemBase * 1.45, topDimpleY + 0.008 * S, Math.sin(a) * L.rStemBase * 1.45);
        bract.rotation.set(0.68, -a + Math.PI * 0.5, 0);
        animGroup.add(bract);
    }
    bractGeo.dispose();

    mountSurfaceDecal('pear_orchard_sticker', pearBodyMesh, matSticker, [0.056 * S, 0.056 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        offsetUV: [-0.022 * S, 0.016 * S],
        conformToSurface: 'auto'
    });

    if (hasLeafAndPlatter) {
        const platterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlatter * 0.86, 0],
            [L.rPlatter * 0.96, 0.008 * S],
            [L.rPlatter, L.platterH * 0.78],
            [L.rPlatter * 0.96, L.platterH],
            [L.rDishInner, L.platterH],
            [L.rDishInner * 0.94, L.baseY],
            [0, L.baseY]
        ], lodSeg(24, 16), null, 45));
        const platterMesh = markNamedPart(makeMesh('pear_wooden_platter', platterGeo, matPlatter));
        animGroup.add(platterMesh);
        platterGeo.dispose();

        const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlatter * 0.965, 0.007 * S],
            [L.rPlatter * 1.018, 0.010 * S],
            [L.rPlatter * 1.018, L.platterH * 0.68],
            [L.rPlatter * 0.965, L.platterH * 0.74]
        ], lodSeg(24, 16)));
        animGroup.add(makeMesh('pear_platter_brass_rim', rimBandGeo, matBrass));
        rimBandGeo.dispose();

        const doilyGeo = makeLatheProfile([
            [0, L.baseY + 0.001 * S],
            [L.rDishInner * 0.86, L.baseY + 0.001 * S],
            [L.rDishInner * 0.88, L.baseY + 0.005 * S],
            [0, L.baseY + 0.005 * S]
        ], lodSeg(20, 12));
        animGroup.add(makeMesh('pear_platter_linen_mat', doilyGeo, matLinen));
        doilyGeo.dispose();

        const leafSpecs = [
            { tag: 'primary', w: 0.088 * S, len: 0.148 * S, yaw: 0.35, pitch: 0.36, roll: -0.24, yOff: 0.022 * S },
            { tag: 'secondary', w: 0.064 * S, len: 0.108 * S, yaw: 2.45, pitch: 0.44, roll: 0.18, yOff: 0.018 * S }
        ];
        for (const lf of leafSpecs) {
            const leafGroup = new THREE.Group();
            leafGroup.name = `pear_leaf_${lf.tag}_group`;
            leafGroup.position.set(0.006 * S, topDimpleY + lf.yOff, -0.002 * S);
            leafGroup.rotation.set(lf.pitch, lf.yaw, lf.roll);

            const bladeGeo = makeCurvedPatch(lf.w, lf.len, 0.006 * S, 0.24, 0.18, { segX: 8, segY: 10, oval: 0.92 });
            bladeGeo.rotateX(Math.PI * 0.5);
            bladeGeo.translate(0, 0.008 * S, lf.len * 0.52);
            leafGroup.add(markNamedPart(makeMesh(`pear_leaf_${lf.tag}_blade`, bladeGeo, matLeaf)));
            bladeGeo.dispose();

            const veinPts = [
                [0, 0, -0.008 * S],
                [0, 0.010 * S, lf.len * 0.34],
                [0, 0.009 * S, lf.len * 0.68],
                [0, -0.004 * S, lf.len * 0.96]
            ];
            const veinGeo = makeTaperedTube(veinPts, [0.0048 * S, 0.0038 * S, 0.0026 * S, 0.0012 * S], 10, 6);
            leafGroup.add(makeMesh(`pear_leaf_${lf.tag}_midrib`, veinGeo, matLeafVein));
            veinGeo.dispose();

            animGroup.add(leafGroup);
        }

        const twineLoopPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const rT = L.rStemBase * 1.48;
            twineLoopPts.push([Math.cos(a) * rT, topDimpleY + 0.014 * S + Math.sin(a * 2) * 0.0015 * S, Math.sin(a) * rT]);
        }
        const twineGeo = makeTaperedTube(twineLoopPts, 0.0042 * S, 16, 6, { closed: true });
        animGroup.add(makeMesh('pear_stem_twine_wrap', twineGeo, matTwine));
        twineGeo.dispose();

        const knotGeo = makeSmoothBlob(0.0075 * S, { wSeg: 8, hSeg: 6, amp: 0.12, seed: 31 });
        const knotMesh = makeMesh('pear_stem_twine_knot', knotGeo, matTwine);
        knotMesh.position.set(0, topDimpleY + 0.014 * S, L.rStemBase * 1.56);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        for (const [side, sx, angOff] of [['l', 1, 0.28], ['r', -1, -0.32]]) {
            const tailPts = [
                [0, topDimpleY + 0.013 * S, L.rStemBase * 1.54],
                [sx * 0.018 * S, topDimpleY + 0.002 * S, evalPearRAtFrac(0.95) + 0.014 * S],
                [sx * 0.032 * S, topDimpleY - 0.022 * S, evalPearRAtFrac(0.88) + 0.014 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.0038 * S, 0.0032 * S, 0.0024 * S], 8, 6);
            animGroup.add(makeMesh(`pear_twine_tail_${side}`, tailGeo, matTwine));
            tailGeo.dispose();
        }
    }

    if (hasDewAndSlice) {
        const sliceGroup = new THREE.Group();
        sliceGroup.name = 'pear_wedge_slice_group';
        const sliceFloorY = hasLeafAndPlatter ? L.baseY + 0.005 * S : 0;
        sliceGroup.position.set(L.sliceOffsetX, sliceFloorY, L.sliceOffsetZ);
        sliceGroup.rotation.y = -0.62;

        const slicePts = [
            [-0.016 * S, 0],
            [0.012 * S, 0],
            [0.036 * S, L.sliceLen * 0.16],
            [0.044 * S, L.sliceLen * 0.42],
            [0.026 * S, L.sliceLen * 0.78],
            [0.002 * S, L.sliceLen],
            [-0.018 * S, L.sliceLen * 0.88],
            [-0.024 * S, L.sliceLen * 0.46],
            [-0.022 * S, L.sliceLen * 0.14]
        ];
        const fleshGeo = makeBeveledExtrude(slicePts, L.sliceThick, 0.005 * S, { axis: 'z', bevelSegments: 2 });
        const fleshMesh = markNamedPart(makeMesh('pear_slice_flesh', fleshGeo, matFlesh));
        fleshMesh.position.y = 0.005 * S;
        sliceGroup.add(fleshMesh);
        fleshGeo.dispose();

        const rindPts = [
            [0.014 * S, 0.006 * S, 0],
            [0.040 * S, L.sliceLen * 0.18, 0],
            [0.048 * S, L.sliceLen * 0.44, 0],
            [0.029 * S, L.sliceLen * 0.80, 0],
            [0.004 * S, L.sliceLen * 1.01, 0]
        ];
        const rindGeo = makeTaperedTube(rindPts, L.sliceThick * 0.56, 12, 8, { profile: 'd_trim', aspect: 0.42, normalHint: [1, 0, 0] });
        sliceGroup.add(makeMesh('pear_slice_skin_rind', rindGeo, matSkin));
        rindGeo.dispose();

        const pocketGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.72, scaleY: 1.35, scaleZ: 0.35, seed: 47 });
        const pocketMesh = makeMesh('pear_slice_core_pocket', pocketGeo, matPith);
        pocketMesh.position.set(0.002 * S, L.sliceLen * 0.36, L.sliceThick * 0.50);
        sliceGroup.add(pocketMesh);
        pocketGeo.dispose();

        const seedGeo = makeSmoothBlob(0.007 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.62, scaleY: 1.45, scaleZ: 0.55, seed: 53 });
        for (const [si, sx, sy, rz] of [
            [1, -0.004 * S, L.sliceLen * 0.34, 0.24],
            [2, 0.007 * S, L.sliceLen * 0.40, -0.22]
        ]) {
            const seedMesh = makeMesh(`pear_slice_seed_${si}`, seedGeo, matSeed);
            seedMesh.position.set(sx, sy, L.sliceThick * 0.54);
            seedMesh.rotation.z = rz;
            sliceGroup.add(seedMesh);
        }
        seedGeo.dispose();

        animGroup.add(sliceGroup);

        const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.72, seed: 61 });
        const dewSpots = [
            { idx: 1, yFrac: 0.44, azDeg: 28, sc: 1.05 },
            { idx: 2, yFrac: 0.72, azDeg: -42, sc: 0.85 },
            { idx: 3, yFrac: 0.36, azDeg: 148, sc: 0.95 },
            { idx: 4, yFrac: 0.62, azDeg: -135, sc: 0.78 }
        ];
        for (const d of dewSpots) {
            const rad = (d.azDeg * Math.PI) / 180;
            const rSurf = evalPearRAtFrac(d.yFrac);
            const drop = makeMesh(`pear_dew_drop_${d.idx}`, dewGeo, matDew, false);
            drop.position.set(
                Math.sin(rad) * (rSurf + L.rDew * 0.32),
                L.baseY + d.yFrac * L.bodyH,
                Math.cos(rad) * (rSurf * 0.96 + L.rDew * 0.32)
            );
            drop.rotation.y = rad;
            drop.scale.setScalar(d.sc);
            animGroup.add(drop);
        }
        dewGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.bodyH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pear_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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