// Asset: green_apple | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Culinary Vinyl Chibi Hero

export const meta = {
    id: 'green_apple',
    name: 'Crisp Green Apple',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['apple', 'green_apple', 'fruit', 'food', 'pickup', 'orchard', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'granny_smith', options: ['granny_smith', 'crisp_lime', 'honey_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasLeafAndDew: { type: 'boolean', group: 'structure', default: true },
        hasSliceOrPlatter: { type: 'select', group: 'structure', default: 'platter', options: ['none', 'platter', 'sliced_wedge'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orchard Granny Smith',
            values: { variety: 'granny_smith', accentColor: '', plumpness: 1.0, hasLeafAndDew: true, hasSliceOrPlatter: 'platter', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Snack Apple',
            values: { variety: 'crisp_lime', accentColor: '', plumpness: 0.85, hasLeafAndDew: false, hasSliceOrPlatter: 'none', nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Prize Harvest Apple',
            values: { variety: 'honey_jade', accentColor: '', plumpness: 1.15, hasLeafAndDew: true, hasSliceOrPlatter: 'platter', nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Dew Apple',
            values: { variety: 'granny_smith', accentColor: '#7CFF4F', plumpness: 1.05, hasLeafAndDew: true, hasSliceOrPlatter: 'platter', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Fresh Sliced Apple',
            values: { variety: 'crisp_lime', accentColor: '#FFD54F', plumpness: 1.0, hasLeafAndDew: true, hasSliceOrPlatter: 'sliced_wedge', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_fruit_crate', 'honey_cinnamon_pie', 'artisan_bread_loaf', 'ceramic_tea_mug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeLoftSurface, makeBeveledExtrude, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['granny_smith', 'crisp_lime', 'honey_jade'], 'granny_smith');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const hasLeafAndDew = options.hasLeafAndDew !== undefined ? Boolean(options.hasLeafAndDew) : true;
    const hasSliceOrPlatter = pick(options.hasSliceOrPlatter, ['none', 'platter', 'sliced_wedge'], 'platter');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, plumpness, hasLeafAndDew, hasSliceOrPlatter, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        granny_smith: { skin: '#6CC63B', leaf: '#2E7D32', leafVein: '#8CE05A', russet: '#9C7B46', stem: '#6E4726', flesh: '#FFF5D6', wood: '#9C6B3F', brass: '#D4A24C', dewGlow: '#9EFF66', stickerBg: '#FFF8E7', stickerInk: '#2E6F40' },
        crisp_lime: { skin: '#8BE03C', leaf: '#3B8C5A', leafVein: '#B7F56E', russet: '#A4824E', stem: '#784E2A', flesh: '#FFF8E1', wood: '#8B5E36', brass: '#D4A24C', dewGlow: '#C6FF4D', stickerBg: '#FFF6E5', stickerInk: '#356E2C' },
        honey_jade: { skin: '#7BC950', leaf: '#357A38', leafVein: '#D6F57A', russet: '#B68A4A', stem: '#664022', flesh: '#FFF1C9', wood: '#7D512D', brass: '#E0B254', dewGlow: '#FFE066', stickerBg: '#FFF4DC', stickerInk: '#8C5319' }
    };
    const pal = PALETTES[variety] || PALETTES.granny_smith;
    const dewGlowHex = resolveHex(accentColor, pal.dewGlow);

    const hasPlatter = hasSliceOrPlatter === 'platter';
    const hasWedge = hasSliceOrPlatter === 'sliced_wedge';

    const L = strictLayout({
        S,
        plumpness,
        rBelly: 0.142 * S * plumpness,
        bodyH: 0.252 * S,
        platterH: hasPlatter ? 0.032 * S : 0,
        platterSeatY: hasPlatter ? 0.024 * S : 0,
        appleBaseY: hasPlatter ? 0.020 * S : 0,
        rPlatter: 0.198 * S * Math.max(1.0, plumpness * 0.96),
        stemH: 0.092 * S,
        rStemBase: 0.012 * S,
        rStemTip: 0.015 * S,
        leafLen: 0.138 * S,
        leafW: 0.068 * S,
        wedgeThick: 0.044 * S,
        wedgeR: 0.118 * S
    });

    const matSkin = makeMat('mat_apple_skin', 'organic_skin', {
        color: pal.skin,
        roughness: 0.22,
        metalness: 0.02,
        clearcoat: 0.58,
        clearcoatRoughness: 0.16,
        aoMode: 'warm',
        aoBottom: 0.72,
        aoTop: 1.04,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matRusset = makeMat('mat_apple_russet', 'organic_skin', {
        color: pal.russet,
        roughness: 0.68,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matStem = makeMat('mat_apple_stem', 'wood_natural', {
        color: pal.stem,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'bark'
    });
    const matStemCut = makeMat('mat_apple_stem_cut', 'wood_natural', {
        color: '#C7A376',
        roughness: 0.78,
        metalness: 0.0,
        microKind: 'wood'
    });
    const matLeaf = makeMat('mat_apple_leaf', 'cloth_accent', {
        color: pal.leaf,
        roughness: 0.46,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matLeafVein = makeMat('mat_apple_leaf_vein', 'cloth_accent', {
        color: pal.leafVein,
        roughness: 0.42,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matFlesh = makeMat('mat_apple_flesh', 'primary_surface', {
        color: pal.flesh,
        roughness: 0.54,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matSeed = makeMat('mat_apple_seed', 'secondary_trim', {
        color: '#3B2314',
        roughness: 0.18,
        metalness: 0.05
    });
    const matWood = makeMat('mat_platter_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matCork = makeMat('mat_platter_cork', 'wood_natural', {
        color: '#8B6239',
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matBrass = makeMat('mat_platter_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_apple_dew', 'emissive_core', {
        color: '#E8FFF0',
        roughness: 0.08,
        metalness: 0.12,
        clearcoat: 0.90,
        clearcoatRoughness: 0.06,
        emissive: dewGlowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: dewGlowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: dewGlowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matSticker = makeCanvasDecal('mat_apple_sticker', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = pal.stickerBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.stickerInk;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.ellipse(cx, cy - h * 0.14, w * 0.12, h * 0.065, -0.35, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.stickerInk;
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORCHARD', cx, cy + h * 0.06, w * 0.72);

        ctx.font = `bold ${Math.round(h * 0.12)}px monospace`;
        ctx.fillText('#4017', cx, cy + h * 0.24, w * 0.62);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.02,
        alphaTest: 0.4,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.granny_smith;
        const glow = rHex(applied.accentColor, p.dewGlow);
        if (matByName.mat_apple_skin) matByName.mat_apple_skin.color.set(p.skin);
        if (matByName.mat_apple_leaf) matByName.mat_apple_leaf.color.set(p.leaf);
        if (matByName.mat_apple_leaf_vein) matByName.mat_apple_leaf_vein.color.set(p.leafVein);
        if (matByName.mat_apple_russet) matByName.mat_apple_russet.color.set(p.russet);
        if (matByName.mat_apple_stem) matByName.mat_apple_stem.color.set(p.stem);
        if (matByName.mat_apple_flesh) matByName.mat_apple_flesh.color.set(p.flesh);
        if (matByName.mat_platter_wood) matByName.mat_platter_wood.color.set(p.wood);
        if (matByName.mat_platter_brass) matByName.mat_platter_brass.color.set(p.brass);
        if (matByName.mat_apple_dew) {
            setDayEmissive(matByName.mat_apple_dew, glow, 0.08);
            setNightEmissive(matByName.mat_apple_dew, glow, 1.35);
        }
    });

    // Primary Apple Body (watertight lathe with deep calyx and stem basins)
    const bodyProfile = [
        [0, L.appleBaseY + 0.024 * S],
        [L.rBelly * 0.22, L.appleBaseY + 0.015 * S],
        [L.rBelly * 0.44, L.appleBaseY],
        [L.rBelly * 0.66, L.appleBaseY + 0.010 * S],
        [L.rBelly * 0.87, L.appleBaseY + L.bodyH * 0.20],
        [L.rBelly * 0.98, L.appleBaseY + L.bodyH * 0.44],
        [L.rBelly * 1.00, L.appleBaseY + L.bodyH * 0.63],
        [L.rBelly * 0.92, L.appleBaseY + L.bodyH * 0.83],
        [L.rBelly * 0.72, L.appleBaseY + L.bodyH * 0.96],
        [L.rBelly * 0.48, L.appleBaseY + L.bodyH * 1.00],
        [L.rBelly * 0.28, L.appleBaseY + L.bodyH * 0.92],
        [L.rBelly * 0.11, L.appleBaseY + L.bodyH * 0.83],
        [0, L.appleBaseY + L.bodyH * 0.82]
    ];
    const appleBodyGeo = makeLatheProfile(bodyProfile, 24);
    const appleBodyMesh = markNamedPart(makeMesh('apple_body', appleBodyGeo, matSkin));
    animGroup.add(appleBodyMesh);
    appleBodyGeo.dispose();

    const evalAppleOuterR = (yWorld) => {
        for (let i = 2; i < 9; i++) {
            const [r0, y0] = bodyProfile[i];
            const [r1, y1] = bodyProfile[i + 1];
            if (yWorld >= y0 && yWorld <= y1) {
                const t = (yWorld - y0) / Math.max(1e-5, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rBelly * 0.85;
    };

    // Russeted collar nestled cleanly inside the top stem well
    const russetGeo = makeLatheProfile([
        [0, L.appleBaseY + L.bodyH * 0.826],
        [L.rBelly * 0.14, L.appleBaseY + L.bodyH * 0.838],
        [L.rBelly * 0.26, L.appleBaseY + L.bodyH * 0.902],
        [L.rBelly * 0.21, L.appleBaseY + L.bodyH * 0.916],
        [0, L.appleBaseY + L.bodyH * 0.836]
    ], 16);
    animGroup.add(makeMesh('apple_russet_basin', russetGeo, matRusset));
    russetGeo.dispose();

    // Sculpted Curved Woody Stem
    const stemBaseY = L.appleBaseY + L.bodyH * 0.805;
    const stemPts = [
        [0, stemBaseY, 0],
        [0.004 * S, stemBaseY + L.stemH * 0.34, -0.003 * S],
        [0.015 * S, stemBaseY + L.stemH * 0.68, -0.008 * S],
        [0.028 * S, stemBaseY + L.stemH * 1.00, -0.014 * S]
    ];
    const stemGeo = makeTaperedTube(
        stemPts,
        [L.rStemBase * 1.25, L.rStemBase * 0.82, L.rStemBase * 0.92, L.rStemTip],
        12,
        10
    );
    animGroup.add(markNamedPart(makeMesh('apple_stem_main', stemGeo, matStem)));
    stemGeo.dispose();

    // Woody root flare inside basin
    const stemFlareGeo = makeLatheProfile([
        [0, stemBaseY],
        [L.rStemBase * 1.75, stemBaseY + 0.006 * S],
        [L.rStemBase * 1.15, stemBaseY + 0.022 * S],
        [0, stemBaseY + 0.024 * S]
    ], 12);
    animGroup.add(makeMesh('apple_stem_base_flare', stemFlareGeo, matStem));
    stemFlareGeo.dispose();

    // Stem knuckle & dormant bud
    const knotGeo = makeSmoothBlob(L.rStemBase * 1.15, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.0, seed: 11 });
    const knotMesh = makeMesh('apple_stem_knot', knotGeo, matStem);
    knotMesh.position.set(stemPts[2][0], stemPts[2][1], stemPts[2][2]);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const budGeo = makeSmoothBlob(L.rStemBase * 0.68, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.3, scaleY: 0.8, scaleZ: 0.8, seed: 23 });
    const budMesh = makeMesh('apple_stem_bud', budGeo, matStem);
    budMesh.position.set(stemPts[1][0] - L.rStemBase * 0.8, stemPts[1][1] + 0.008 * S, stemPts[1][2] + 0.003 * S);
    budMesh.rotation.set(0.2, 0.3, 0.55);
    animGroup.add(budMesh);
    budGeo.dispose();

    // Snapped pale wood cap at top tip of stem
    const cutCapGeo = makeLatheProfile([
        [0, 0],
        [L.rStemTip * 0.86, 0],
        [L.rStemTip * 0.82, 0.004 * S],
        [0, 0.005 * S]
    ], 10);
    const cutCapMesh = makeMesh('apple_stem_cut_cap', cutCapGeo, matStemCut);
    cutCapMesh.position.set(stemPts[3][0], stemPts[3][1] - 0.002 * S, stemPts[3][2]);
    cutCapMesh.rotation.set(-0.18, 0, -0.34);
    animGroup.add(cutCapMesh);
    cutCapGeo.dispose();

    // Bottom Calyx Core & 5 Dried Sepals (strictly tucked inside bottom dimple >= appleBaseY + 0.010 * S)
    const calyxCoreGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1, seed: 37 });
    const calyxCore = makeMesh('apple_calyx_core', calyxCoreGeo, matStem);
    calyxCore.position.set(0, L.appleBaseY + 0.019 * S, 0);
    animGroup.add(calyxCore);
    calyxCoreGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + (rand() - 0.5) * 0.18;
        const c = Math.cos(ang), s = Math.sin(ang);
        const sepPts = [
            [c * 0.005 * S, L.appleBaseY + 0.020 * S, s * 0.005 * S],
            [c * 0.016 * S, L.appleBaseY + 0.014 * S, s * 0.016 * S],
            [c * 0.024 * S, L.appleBaseY + 0.012 * S, s * 0.024 * S]
        ];
        const sepGeo = makeTaperedTube(sepPts, [0.0045 * S, 0.0038 * S, 0.0014 * S], 6, 5, { profile: 'ribbon', aspect: 0.55 });
        animGroup.add(makeMesh(`apple_calyx_sepal_${i + 1}`, sepGeo, matStem));
        sepGeo.dispose();
    }

    // Orchard Produce Sticker Decal (conformal circular decal on upper-right front cheek)
    mountSurfaceDecal('apple_orchard_sticker', appleBodyMesh, matSticker, [0.056 * S, 0.056 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0.036 * S, 0.016 * S]
    });

    // 2 Base Micro Morning Dew Beads on upper shoulder
    const microDewSpecs = [
        { id: 1, yFrac: 0.78, angDeg: -38, rBead: 0.0075 * S },
        { id: 2, yFrac: 0.72, angDeg: 148, rBead: 0.0068 * S }
    ];
    for (const d of microDewSpecs) {
        const yW = L.appleBaseY + L.bodyH * d.yFrac;
        const rSurf = evalAppleOuterR(yW) - d.rBead * 0.35;
        const rad = (d.angDeg * Math.PI) / 180;
        const beadGeo = makeSmoothBlob(d.rBead, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.82, seed: 50 + d.id });
        const bead = makeMesh(`apple_micro_bead_${d.id}`, beadGeo, matDew, false);
        bead.position.set(Math.sin(rad) * rSurf, yW, Math.cos(rad) * rSurf);
        bead.rotation.y = rad;
        animGroup.add(bead);
        beadGeo.dispose();
    }

    // Structure Toggle 1: Sculpted Twin Arched Leaves + Midribs + Hero Dewdrops
    if (hasLeafAndDew) {
        const leafOrigin = [stemPts[1][0] + 0.003 * S, stemPts[1][1] + 0.016 * S, stemPts[1][2]];
        const mainPetiolePts = [
            [leafOrigin[0] - 0.004 * S, leafOrigin[1] - 0.002 * S, leafOrigin[2]],
            [leafOrigin[0] + 0.018 * S, leafOrigin[1] + 0.014 * S, leafOrigin[2] + 0.006 * S],
            [leafOrigin[0] + 0.034 * S, leafOrigin[1] + 0.022 * S, leafOrigin[2] + 0.012 * S]
        ];
        const petGeo = makeTaperedTube(mainPetiolePts, [0.0052 * S, 0.0042 * S, 0.0034 * S], 8, 6);
        animGroup.add(makeMesh('apple_leaf_petiole', petGeo, matLeaf));
        petGeo.dispose();

        // V-folded organic leaf cross-section
        const leafSection = [
            [-1.0, 0.16], [-0.55, 0.04], [0.0, -0.06], [0.55, 0.04], [1.0, 0.16],
            [0.65, -0.08], [0.0, -0.22], [-0.65, -0.08]
        ];
        const l0 = mainPetiolePts[2];
        const mainLeafPath = [
            [l0[0] - 0.004 * S, l0[1], l0[2]],
            [l0[0] + L.leafLen * 0.28, l0[1] + 0.022 * S, l0[2] + 0.014 * S],
            [l0[0] + L.leafLen * 0.62, l0[1] + 0.020 * S, l0[2] + 0.028 * S],
            [l0[0] + L.leafLen * 1.00, l0[1] - 0.014 * S, l0[2] + 0.042 * S]
        ];
        const mainLeafStations = [
            { t: 0.0, profile: leafSection, scaleX: L.leafW * 0.12, scaleY: 0.006 * S },
            { t: 0.28, profile: leafSection, scaleX: L.leafW * 0.56, scaleY: 0.011 * S },
            { t: 0.62, profile: leafSection, scaleX: L.leafW * 0.48, scaleY: 0.009 * S },
            { t: 1.0, profile: leafSection, scaleX: L.leafW * 0.04, scaleY: 0.004 * S }
        ];
        const mainLeafGeo = makeLoftSurface(mainLeafPath, mainLeafStations, {
            tubularSeg: 14,
            radialSeg: 8,
            normalHint: [0, 1, 0],
            binormalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh('apple_leaf_main', mainLeafGeo, matLeaf)));
        mainLeafGeo.dispose();

        const midribPts = mainLeafPath.map(([px, py, pz], idx) => [px, py + (idx === 3 ? 0.001 : 0.0035) * S, pz]);
        const midribGeo = makeTaperedTube(midribPts, [0.0038 * S, 0.0032 * S, 0.0022 * S, 0.0010 * S], 10, 6);
        animGroup.add(makeMesh('apple_leaf_midrib', midribGeo, matLeafVein));
        midribGeo.dispose();

        for (const [vTag, sgn] of [['l', 1], ['r', -1]]) {
            const vPts = [
                [midribPts[1][0], midribPts[1][1], midribPts[1][2]],
                [midribPts[1][0] + 0.024 * S, midribPts[1][1] + 0.003 * S, midribPts[1][2] + sgn * 0.022 * S]
            ];
            const vGeo = makeTaperedTube(vPts, [0.0022 * S, 0.0009 * S], 6, 5);
            animGroup.add(makeMesh(`apple_leaf_vein_${vTag}`, vGeo, matLeafVein));
            vGeo.dispose();
        }

        // Secondary companion sprout leaf (opposite side for crisp 360-degree silhouette)
        const sOrigin = [stemPts[2][0] - 0.003 * S, stemPts[2][1] + 0.002 * S, stemPts[2][2]];
        const smallPetPts = [
            [sOrigin[0] + 0.004 * S, sOrigin[1], sOrigin[2]],
            [sOrigin[0] - 0.018 * S, sOrigin[1] + 0.012 * S, sOrigin[2] - 0.008 * S]
        ];
        const sPetGeo = makeTaperedTube(smallPetPts, [0.0040 * S, 0.0028 * S], 6, 5);
        animGroup.add(makeMesh('apple_leaf_small_petiole', sPetGeo, matLeaf));
        sPetGeo.dispose();

        const s0 = smallPetPts[1];
        const smallLeafPath = [
            [s0[0] + 0.003 * S, s0[1], s0[2]],
            [s0[0] - L.leafLen * 0.24, s0[1] + 0.016 * S, s0[2] - 0.012 * S],
            [s0[0] - L.leafLen * 0.56, s0[1] + 0.006 * S, s0[2] - 0.024 * S]
        ];
        const smallLeafStations = [
            { t: 0.0, profile: leafSection, scaleX: L.leafW * 0.10, scaleY: 0.005 * S },
            { t: 0.45, profile: leafSection, scaleX: L.leafW * 0.36, scaleY: 0.008 * S },
            { t: 1.0, profile: leafSection, scaleX: L.leafW * 0.03, scaleY: 0.003 * S }
        ];
        const smallLeafGeo = makeLoftSurface(smallLeafPath, smallLeafStations, {
            tubularSeg: 10,
            radialSeg: 8,
            normalHint: [0, 1, 0],
            binormalHint: [0, 0, -1]
        });
        animGroup.add(makeMesh('apple_leaf_small', smallLeafGeo, matLeaf));
        smallLeafGeo.dispose();

        const smallMidPts = smallLeafPath.map(([px, py, pz]) => [px, py + 0.0025 * S, pz]);
        const smallMidGeo = makeTaperedTube(smallMidPts, [0.0028 * S, 0.0020 * S, 0.0008 * S], 8, 5);
        animGroup.add(makeMesh('apple_leaf_small_midrib', smallMidGeo, matLeafVein));
        smallMidGeo.dispose();

        // 3 Hero Morning Dewdrops (2 on apple shoulders, 1 perched on main leaf)
        const heroDewSpecs = [
            { id: 1, yFrac: 0.85, angDeg: -16, rDew: 0.0115 * S },
            { id: 2, yFrac: 0.62, angDeg: -62, rDew: 0.0095 * S }
        ];
        for (const d of heroDewSpecs) {
            const yW = L.appleBaseY + L.bodyH * d.yFrac;
            const rSurf = evalAppleOuterR(yW) - d.rDew * 0.36;
            const rad = (d.angDeg * Math.PI) / 180;
            const dewGeo = makeSmoothBlob(d.rDew, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 0.95, scaleY: 1.24, scaleZ: 0.80, seed: 70 + d.id });
            const dew = makeMesh(`apple_dewdrop_${d.id}`, dewGeo, matDew, false);
            dew.position.set(Math.sin(rad) * rSurf, yW, Math.cos(rad) * rSurf);
            dew.rotation.y = rad;
            animGroup.add(dew);
            dewGeo.dispose();
        }
        const leafDewGeo = makeSmoothBlob(0.009 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.0, seed: 79 });
        const leafDew = makeMesh('apple_dewdrop_3', leafDewGeo, matDew, false);
        leafDew.position.set(mainLeafPath[1][0] + 0.010 * S, mainLeafPath[1][1] + 0.008 * S, mainLeafPath[1][2] + 0.008 * S);
        animGroup.add(leafDew);
        leafDewGeo.dispose();
    }

    // Structure Toggle 2A: Turned Artisan Oak Platter with Brass Rim Inlay
    let platterMesh = null;
    if (hasPlatter) {
        const platterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.004 * S],
            [L.rPlatter * 0.82, 0.004 * S],
            [L.rPlatter * 0.88, 0],
            [L.rPlatter * 0.96, 0.004 * S],
            [L.rPlatter, L.platterH * 0.56],
            [L.rPlatter * 0.96, L.platterH],
            [L.rPlatter * 0.86, L.platterH],
            [L.rPlatter * 0.78, L.platterSeatY],
            [0, L.platterSeatY]
        ], 24));
        platterMesh = markNamedPart(makeMesh('apple_platter_base', platterGeo, matWood));
        animGroup.add(platterMesh);
        platterGeo.dispose();

        // Recessed cork base pad (strictly seated at y = 0..0.004*S inside underside recess)
        const corkPadGeo = makeLatheProfile([
            [0, 0],
            [L.rPlatter * 0.78, 0],
            [L.rPlatter * 0.78, 0.004 * S],
            [0, 0.004 * S]
        ], 18);
        animGroup.add(makeMesh('apple_platter_cork_pad', corkPadGeo, matCork));
        corkPadGeo.dispose();

        // Stepped brass inlay ring proud of the outer platter bevel
        const brassRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlatter * 0.975, L.platterH * 0.34],
            [L.rPlatter * 1.022, L.platterH * 0.42],
            [L.rPlatter * 1.022, L.platterH * 0.74],
            [L.rPlatter * 0.965, L.platterH * 0.82]
        ], 24));
        animGroup.add(makeMesh('apple_platter_brass_ring', brassRingGeo, matBrass));
        brassRingGeo.dispose();

        // 4 chunky brass rim pins around the platter perimeter
        const pinGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const pin = makeMesh(`apple_platter_pin_${i + 1}`, pinGeo, matBrass);
            pin.position.set(Math.cos(ang) * L.rPlatter * 1.016, L.platterH * 0.58, Math.sin(ang) * L.rPlatter * 1.016);
            animGroup.add(pin);
        }
        pinGeo.dispose();
    }

    // Structure Toggle 2B: Crisp Cut Apple Wedge resting alongside on y = 0
    let wedgeGroup = null;
    if (hasWedge) {
        wedgeGroup = new THREE.Group();
        wedgeGroup.name = 'apple_wedge_group';
        wedgeGroup.position.set(L.rBelly + 0.076 * S, 0, 0.052 * S);
        wedgeGroup.rotation.set(0, -0.58, 0);
        animGroup.add(wedgeGroup);

        // Crescent apple-wedge silhouette resting flat on y = 0
        const fleshPts = [];
        const arcSteps = 10;
        for (let i = 0; i <= arcSteps; i++) {
            const a = -Math.PI * 0.44 + (i / arcSteps) * Math.PI * 0.88;
            fleshPts.push([Math.sin(a) * L.wedgeR, (1.0 - Math.cos(a)) * L.wedgeR * 0.86]);
        }
        // Inner cut chord with gentle core dip
        fleshPts.push([L.wedgeR * 0.46, L.wedgeR * 0.54]);
        fleshPts.push([0, L.wedgeR * 0.44]);
        fleshPts.push([-L.wedgeR * 0.46, L.wedgeR * 0.54]);

        const wedgeFleshGeo = makeBeveledExtrude(fleshPts, L.wedgeThick, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        const wedgeFleshMesh = markNamedPart(makeMesh('apple_wedge_flesh', wedgeFleshGeo, matFlesh));
        wedgeGroup.add(wedgeFleshMesh);
        wedgeFleshGeo.dispose();

        // Outer green rind band stepped radially outside flesh with inset Z depth (zero Z-fighting)
        const rindPts = [];
        for (let i = 0; i <= arcSteps; i++) {
            const a = -Math.PI * 0.44 + (i / arcSteps) * Math.PI * 0.88;
            rindPts.push([Math.sin(a) * (L.wedgeR + 0.006 * S), (1.0 - Math.cos(a)) * (L.wedgeR + 0.006 * S) * 0.86]);
        }
        for (let i = arcSteps; i >= 0; i--) {
            const a = -Math.PI * 0.44 + (i / arcSteps) * Math.PI * 0.88;
            rindPts.push([Math.sin(a) * (L.wedgeR - 0.004 * S), (1.0 - Math.cos(a)) * (L.wedgeR - 0.004 * S) * 0.86 + 0.006 * S]);
        }
        const wedgeRindGeo = makeBeveledExtrude(rindPts, L.wedgeThick - 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        wedgeGroup.add(makeMesh('apple_wedge_rind', wedgeRindGeo, matSkin));
        wedgeRindGeo.dispose();

        // Subtle core carpel pocket + 2 glossy apple seeds embedded on the front cut face
        const pocketGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.65, scaleZ: 0.25, seed: 91 });
        const pocketMesh = makeMesh('apple_wedge_core_pocket', pocketGeo, matRusset);
        pocketMesh.position.set(0, L.wedgeR * 0.36, L.wedgeThick * 0.50);
        wedgeGroup.add(pocketMesh);
        pocketGeo.dispose();

        const seedGeo = makeSmoothBlob(0.0065 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 1.45, scaleZ: 0.55, seed: 95 });
        for (const [si, sx, sy, rz] of [[1, -0.010, 0.36, 0.26], [2, 0.011, 0.34, -0.28]]) {
            const seed = makeMesh(`apple_wedge_seed_${si}`, seedGeo, matSeed);
            seed.position.set(sx * S, L.wedgeR * sy, L.wedgeThick * 0.50 + 0.0015 * S);
            seed.rotation.z = rz;
            wedgeGroup.add(seed);
        }
        seedGeo.dispose();

        const juiceGeo = makeSmoothBlob(0.0052 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.55, seed: 99 });
        for (const [ji, jx, jy] of [[1, -0.042, 0.28], [2, 0.036, 0.22]]) {
            const jb = makeMesh(`apple_wedge_juice_${ji}`, juiceGeo, matDew, false);
            jb.position.set(jx * S, L.wedgeR * jy, L.wedgeThick * 0.50 + 0.002 * S);
            wedgeGroup.add(jb);
        }
        juiceGeo.dispose();
    }

    // Standard Pickup Socket & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.appleBaseY + L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(appleBodyMesh, { name: 'col_apple_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    if (platterMesh) {
        addAutoCollider(platterMesh, { name: 'col_apple_platter', type: 'box', parentNode: animGroup, layer: 'pickup' });
    } else if (wedgeGroup) {
        addAutoCollider(wedgeGroup, { name: 'col_apple_wedge', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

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