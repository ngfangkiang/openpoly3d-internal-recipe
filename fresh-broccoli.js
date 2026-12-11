// Asset: fresh_broccoli | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fresh_broccoli',
    name: 'Fresh Broccoli',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['broccoli', 'vegetable', 'food', 'produce', 'healthy', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'garden_green', options: ['garden_green', 'purple_sprouting', 'roasted_char'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crownSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        floretDensity: { type: 'integer', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasStemLeaves: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Garden Fresh Broccoli', values: { variety: 'garden_green', accentColor: '', crownSpread: 1.0, floretDensity: 3, hasStemLeaves: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Tenderstem', values: { variety: 'garden_green', accentColor: '', crownSpread: 0.80, floretDensity: 1, hasStemLeaves: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Prize Harvest Crown', values: { variety: 'garden_green', accentColor: '#E6B84C', crownSpread: 1.25, floretDensity: 4, hasStemLeaves: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Dew-Lit Twilight Broccoli', values: { variety: 'purple_sprouting', accentColor: '#00E5FF', crownSpread: 1.05, floretDensity: 3, hasStemLeaves: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Trimmed Roasted Head', values: { variety: 'roasted_char', accentColor: '#FF9E2C', crownSpread: 0.90, floretDensity: 2, hasStemLeaves: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['fresh_carrot_bunch', 'crisp_cabbage_head', 'wooden_produce_crate', 'steamed_veggie_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeSubdividedSheet, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['garden_green', 'purple_sprouting', 'roasted_char'], 'garden_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crownSpread = clamp(options.crownSpread, 0.80, 1.25, 1.0);
    const floretDensity = clampInt(options.floretDensity, 1, 4, 3);
    const hasStemLeaves = options.hasStemLeaves !== undefined ? Boolean(options.hasStemLeaves) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, crownSpread, floretDensity, hasStemLeaves, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        garden_green: {
            floret: '#2E7D32', floretTip: '#4CAF50', stalk: '#8BC36A',
            cutCore: '#DCEBBE', leaf: '#3B8C45', twine: '#B58A54',
            tag: '#FFF4DC', dew: '#CFF4FF', dewNight: '#7CFFB2'
        },
        purple_sprouting: {
            floret: '#4B367C', floretTip: '#7B54B8', stalk: '#7FA86E',
            cutCore: '#D6E2C4', leaf: '#3F6B56', twine: '#C49A6C',
            tag: '#FAF0E6', dew: '#E0D4FF', dewNight: '#00E5FF'
        },
        roasted_char: {
            floret: '#3E572C', floretTip: '#6A4E29', stalk: '#9AB066',
            cutCore: '#E3D9A8', leaf: '#556B34', twine: '#9C6B3F',
            tag: '#F6E5C6', dew: '#FFE4A8', dewNight: '#FF9E2C'
        }
    };
    const pal = PALETTES[variety] || PALETTES.garden_green;
    const dewGlowHex = resolveHex(accentColor, pal.dewNight);

    const L = strictLayout({
        S,
        crownSpread,
        floretDensity,
        stalkH: 0.215 * S,
        rBase: 0.056 * S,
        rWaist: 0.045 * S,
        rUpper: 0.062 * S,
        cutH: 0.012 * S,
        rCrownSpread: 0.125 * S * crownSpread,
        crownBaseY: 0.235 * S,
        crownPeakY: 0.355 * S,
        rCenterDome: 0.092 * S * (0.90 + 0.10 * crownSpread),
        rPrimaryDome: 0.074 * S * (0.88 + 0.12 * crownSpread),
        rSubDome: 0.050 * S * (0.88 + 0.12 * crownSpread),
        rDew: 0.0085 * S,
        tagW: 0.056 * S,
        tagH: 0.036 * S,
        tagD: 0.007 * S,
        totalH: 0.42 * S
    });

    const matFloret = makeMat('mat_broccoli_floret', 'primary_surface', {
        color: pal.floret, roughness: 0.84, metalness: 0.0,
        aoMode: 'warm', microKind: 'bark', normalScale: 0.85
    });
    const matFloretTip = makeMat('mat_broccoli_floret_tip', 'primary_surface', {
        color: pal.floretTip, roughness: 0.78, metalness: 0.0,
        aoMode: 'warm', microKind: 'bark', normalScale: 0.70
    });
    const matStalk = makeMat('mat_broccoli_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.54, metalness: 0.0,
        aoMode: 'warm', microKind: 'wood', normalScale: 0.45
    });
    const matCutCore = makeMat('mat_broccoli_cut_core', 'organic_skin', {
        color: pal.cutCore, roughness: 0.34, metalness: 0.0, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_broccoli_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.42, metalness: 0.02,
        aoMode: 'warm', microKind: 'cloth_fold', normalScale: 0.40
    });
    const matTwine = makeMat('mat_harvest_twine', 'wood_natural', {
        color: pal.twine, roughness: 0.88, metalness: 0.0,
        aoMode: 'warm', microKind: 'woven_basket', normalScale: 0.65
    });
    const matTag = makeMat('mat_market_tag', 'secondary_trim', {
        color: pal.tag, roughness: 0.76, metalness: 0.0, aoMode: 'warm'
    });
    const matGrommet = makeMat('mat_tag_grommet', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_dewdrop_pearl', 'emissive_core', {
        color: pal.dew, roughness: 0.10, metalness: 0.12,
        emissive: dewGlowHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: pal.dew, dayEmissiveIntensity: 0.08,
        nightEmissive: dewGlowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const tagDecalMat = makeCanvasDecal('mat_market_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#2E7D32';
        ctx.beginPath();
        ctx.ellipse(w * 0.22, h * 0.50, w * 0.09, h * 0.18, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A311B';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.60, h * 0.52, w * 0.58);
    }, { width: 256, height: 164, transparent: true, roughness: 0.72 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.garden_green;
        const glow = rHex(applied.accentColor, p.dewNight);
        if (matByName.mat_broccoli_floret) matByName.mat_broccoli_floret.color.set(p.floret);
        if (matByName.mat_broccoli_floret_tip) matByName.mat_broccoli_floret_tip.color.set(p.floretTip);
        if (matByName.mat_broccoli_stalk) matByName.mat_broccoli_stalk.color.set(p.stalk);
        if (matByName.mat_broccoli_cut_core) matByName.mat_broccoli_cut_core.color.set(p.cutCore);
        if (matByName.mat_broccoli_leaf) matByName.mat_broccoli_leaf.color.set(p.leaf);
        if (matByName.mat_harvest_twine) matByName.mat_harvest_twine.color.set(p.twine);
        if (matByName.mat_market_tag) matByName.mat_market_tag.color.set(p.tag);
        if (matByName.mat_dewdrop_pearl) {
            matByName.mat_dewdrop_pearl.color.set(p.dew);
            setDayEmissive(matByName.mat_dewdrop_pearl, p.dew, 0.08);
            setNightEmissive(matByName.mat_dewdrop_pearl, glow, 1.25);
        }
    });

    const evalStalkR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.stalkH));
        if (u < 0.45) {
            const k = u / 0.45;
            return L.rBase + (L.rWaist - L.rBase) * Math.sin(k * Math.PI * 0.5);
        }
        const k = (u - 0.45) / 0.55;
        return L.rWaist + (L.rUpper - L.rWaist) * (k * k);
    };

    const cutBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.86, 0],
        [L.rBase * 0.90, L.cutH * 0.65],
        [L.rBase * 0.82, L.cutH],
        [0, L.cutH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('broccoli_cut_base', cutBaseGeo, matCutCore)));
    cutBaseGeo.dispose();

    const stalkPts = [[0, L.cutH * 0.55]];
    for (let i = 0; i <= 8; i++) {
        const y = L.cutH * 0.60 + (i / 8) * (L.stalkH - L.cutH * 0.60);
        stalkPts.push([evalStalkR(y), y]);
    }
    stalkPts.push([0, L.stalkH + 0.008 * S]);
    const stalkGeo = makeLatheProfile(stalkPts, 18);
    animGroup.add(markNamedPart(makeMesh('broccoli_stalk_main', stalkGeo, matStalk)));
    stalkGeo.dispose();

    const scarAngles = [0.45, 2.35, 4.35];
    for (let i = 0; i < scarAngles.length; i++) {
        const ang = scarAngles[i];
        const sy = L.stalkH * (0.28 + i * 0.16);
        const rHere = evalStalkR(sy);
        const scarGeo = makeSmoothBlob(0.014 * S, {
            wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5,
            scaleX: 1.25, scaleY: 0.58, scaleZ: 0.72, seed: 201 + i * 17
        });
        const scar = makeMesh(`broccoli_stalk_scar_${i + 1}`, scarGeo, matCutCore);
        scar.position.set(Math.cos(ang) * (rHere - 0.004 * S), sy, Math.sin(ang) * (rHere - 0.004 * S));
        scar.rotation.set(0, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.14);
        animGroup.add(scar);
        scarGeo.dispose();
    }

    const centerStemGeo = makeTaperedTube([
        [0, L.stalkH * 0.68, 0],
        [0.004 * S, L.stalkH * 1.05, -0.003 * S],
        [0, L.crownPeakY - L.rCenterDome * 0.45, 0]
    ], [0.030 * S, 0.024 * S, 0.018 * S], 8, 8);
    animGroup.add(makeMesh('broccoli_branch_center', centerStemGeo, matStalk));
    centerStemGeo.dispose();

    const centerDomeGeo = makeSmoothBlob(L.rCenterDome, {
        wSeg: 14, hSeg: 10, amp: 0.13, freq: 3.6,
        scaleX: 1.12, scaleY: 0.80, scaleZ: 1.10, seed: 101
    });
    const centerDome = makeMesh('broccoli_crown_center', centerDomeGeo, matFloret);
    centerDome.position.set(0, L.crownPeakY - L.rCenterDome * 0.18, 0);
    centerDome.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(markNamedPart(centerDome));
    centerDomeGeo.dispose();

    const dewAnchors = [
        [0.018 * S, L.crownPeakY + L.rCenterDome * 0.56, 0.022 * S],
        [-0.026 * S, L.crownPeakY + L.rCenterDome * 0.50, -0.016 * S]
    ];

    const primaryCount = floretDensity >= 3 ? 5 : 4;
    for (let i = 0; i < primaryCount; i++) {
        const ang = (i / primaryCount) * Math.PI * 2 + 0.22;
        const c = Math.cos(ang), s = Math.sin(ang);
        const radialDist = L.rCrownSpread * (0.76 + (i % 2) * 0.10);
        const domeY = L.crownBaseY + (0.048 + (i % 2) * 0.018) * S;
        const brGeo = makeTaperedTube([
            [c * 0.016 * S, L.stalkH * 0.66, s * 0.016 * S],
            [c * radialDist * 0.58, L.stalkH * 0.98, s * radialDist * 0.58],
            [c * radialDist * 0.96, domeY - 0.012 * S, s * radialDist * 0.96]
        ], [0.025 * S, 0.019 * S, 0.015 * S], 8, 7);
        animGroup.add(makeMesh(`broccoli_branch_main_${i + 1}`, brGeo, matStalk));
        brGeo.dispose();

        const rThis = L.rPrimaryDome * (0.94 + (i % 2) * 0.10);
        const domeGeo = makeSmoothBlob(rThis, {
            wSeg: 12, hSeg: 9, amp: 0.14, freq: 3.8,
            scaleX: 1.12, scaleY: 0.82, scaleZ: 1.08, seed: 300 + i * 31
        });
        const dome = makeMesh(`broccoli_floret_main_${i + 1}`, domeGeo, matFloret);
        dome.position.set(c * radialDist, domeY, s * radialDist);
        dome.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        animGroup.add(markNamedPart(dome));
        domeGeo.dispose();

        const tipGeo = makeSmoothBlob(rThis * 0.64, {
            wSeg: 10, hSeg: 8, amp: 0.15, freq: 4.2,
            scaleX: 1.10, scaleY: 0.78, scaleZ: 1.06, seed: 420 + i * 29
        });
        const tip = makeMesh(`broccoli_floret_tip_${i + 1}`, tipGeo, matFloretTip);
        tip.position.set(c * (radialDist * 1.04), domeY + rThis * 0.42, s * (radialDist * 1.04));
        tip.rotation.set((rand() - 0.5) * 0.14, ang + 0.5, (rand() - 0.5) * 0.14);
        animGroup.add(tip);
        tipGeo.dispose();

        if (i < 4) {
            dewAnchors.push([c * (radialDist * 1.02), domeY + rThis * 0.88, s * (radialDist * 1.02)]);
        }
    }

    const crownTipCount = 2 + floretDensity;
    for (let i = 0; i < crownTipCount; i++) {
        const ang = (i / crownTipCount) * Math.PI * 2 + 0.65;
        const rOff = L.rCenterDome * 0.58;
        const rPuff = L.rSubDome * (0.86 + (i % 2) * 0.12);
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 10, hSeg: 7, amp: 0.14, freq: 4.0,
            scaleX: 1.08, scaleY: 0.78, scaleZ: 1.08, seed: 550 + i * 23
        });
        const puff = makeMesh(`broccoli_crown_bud_${i + 1}`, puffGeo, matFloretTip);
        puff.position.set(Math.cos(ang) * rOff, L.crownPeakY + 0.012 * S + (i % 2) * 0.010 * S, Math.sin(ang) * rOff);
        puff.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        animGroup.add(puff);
        puffGeo.dispose();
    }

    if (floretDensity >= 2) {
        const outerSubCount = floretDensity === 2 ? 3 : floretDensity === 3 ? 5 : 7;
        for (let i = 0; i < outerSubCount; i++) {
            const ang = (i / outerSubCount) * Math.PI * 2 + 0.52;
            const c = Math.cos(ang), s = Math.sin(ang);
            const subDist = L.rCrownSpread * (0.98 + (i % 2) * 0.10);
            const subY = L.crownBaseY + (0.010 + (i % 2) * 0.016) * S;

            const subBrGeo = makeTaperedTube([
                [c * 0.022 * S, L.stalkH * 0.72, s * 0.022 * S],
                [c * subDist * 0.68, L.stalkH * 0.92, s * subDist * 0.68],
                [c * subDist * 0.95, subY - 0.008 * S, s * subDist * 0.95]
            ], [0.018 * S, 0.014 * S, 0.011 * S], 7, 6);
            animGroup.add(makeMesh(`broccoli_branch_sub_${i + 1}`, subBrGeo, matStalk));
            subBrGeo.dispose();

            const subGeo = makeSmoothBlob(L.rSubDome * 1.06, {
                wSeg: 10, hSeg: 7, amp: 0.14, freq: 4.1,
                scaleX: 1.12, scaleY: 0.80, scaleZ: 1.10, seed: 700 + i * 37
            });
            const subDome = makeMesh(`broccoli_floret_outer_${i + 1}`, subGeo, i % 2 === 0 ? matFloret : matFloretTip);
            subDome.position.set(c * subDist, subY, s * subDist);
            subDome.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
            animGroup.add(subDome);
            subGeo.dispose();
        }
    }

    if (floretDensity >= 4) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.18) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const shoulderDist = L.rCrownSpread * 0.64;
            const crestGeo = makeSmoothBlob(L.rSubDome * 0.92, {
                wSeg: 10, hSeg: 7, amp: 0.15, freq: 4.3,
                scaleX: 1.08, scaleY: 0.82, scaleZ: 1.08, seed: 880 + i * 41
            });
            const crest = makeMesh(`broccoli_floret_crest_${i + 1}`, crestGeo, matFloretTip);
            crest.position.set(c * shoulderDist, L.crownPeakY - 0.018 * S, s * shoulderDist);
            crest.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
            animGroup.add(crest);
            crestGeo.dispose();
        }
    }

    if (hasStemLeaves) {
        const leafConfigs = [
            { ang: 0.85, y: L.stalkH * 0.36, w: 0.068 * S, h: 0.125 * S, tilt: 0.42 },
            { ang: 2.95, y: L.stalkH * 0.44, w: 0.074 * S, h: 0.135 * S, tilt: 0.38 },
            { ang: 4.85, y: L.stalkH * 0.32, w: 0.064 * S, h: 0.118 * S, tilt: 0.46 }
        ];
        for (let i = 0; i < leafConfigs.length; i++) {
            const cfg = leafConfigs[i];
            const c = Math.cos(cfg.ang), s = Math.sin(cfg.ang);
            const rHere = evalStalkR(cfg.y);

            const leafGrp = new THREE.Group();
            leafGrp.position.set(c * (rHere - 0.010 * S), cfg.y, s * (rHere - 0.010 * S));
            leafGrp.rotation.set(0, -cfg.ang + Math.PI * 0.5, 0);

            const bladeGeo = makeSubdividedSheet(cfg.w, cfg.h, 0.007 * S, {
                segX: 6, segY: 7, topWidthRatio: 0.32, bottomWidthRatio: 0.38,
                curveZ: 0.022 * S, wrapCurvX: 1.8, pleatAmp: 0.004 * S, pleatCount: 2, centered: false
            });
            const blade = makeMesh(`broccoli_stem_leaf_${i + 1}`, bladeGeo, matLeaf);
            blade.rotation.set(cfg.tilt, 0, (rand() - 0.5) * 0.10);
            leafGrp.add(markNamedPart(blade));
            bladeGeo.dispose();

            const ribGeo = makeTaperedTube([
                [0, 0, 0.002 * S],
                [0, cfg.h * 0.45, 0.012 * S],
                [0, cfg.h * 0.86, 0.020 * S]
            ], [0.0065 * S, 0.0045 * S, 0.0025 * S], 6, 5);
            const rib = makeMesh(`broccoli_leaf_midrib_${i + 1}`, ribGeo, matStalk);
            rib.rotation.copy(blade.rotation);
            leafGrp.add(rib);
            ribGeo.dispose();

            animGroup.add(leafGrp);
        }

        const twineGeo = wrapRibbonOnSurface(
            (y) => evalStalkR(y) + 0.003 * S,
            L.stalkH * 0.24, L.stalkH * 0.42,
            { turns: 2.2, samples: 40, thickness: 0.006 * S, width: 0.009 * S, embed: 0.002 * S, profile: 'strap' }
        );
        animGroup.add(markNamedPart(makeMesh('broccoli_harvest_twine', twineGeo, matTwine)));
        twineGeo.dispose();

        const knotY = L.stalkH * 0.33;
        const knotR = evalStalkR(knotY) + 0.008 * S;
        const knotGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.9, seed: 612 });
        const knot = makeMesh('broccoli_twine_knot', knotGeo, matTwine);
        knot.position.set(0, knotY, knotR);
        animGroup.add(knot);
        knotGeo.dispose();

        const tagZ = knotR + 0.016 * S;
        const tagY = knotY - 0.022 * S;
        const tagCordGeo = makeTaperedTube([
            [0, knotY, knotR - 0.002 * S],
            [0.002 * S, knotY - 0.006 * S, knotR + 0.009 * S],
            [0, tagY + L.tagH * 0.42, tagZ]
        ], 0.0028 * S, 6, 5);
        animGroup.add(makeMesh('broccoli_tag_cord', tagCordGeo, matTwine));
        tagCordGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 1, 2.4));
        const tagMesh = makeMesh('broccoli_market_tag', tagGeo, matTag);
        tagMesh.position.set(0, tagY, tagZ);
        tagMesh.rotation.set(-0.12, 0.14, -0.06);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0024 * S, -L.tagD * 0.62], [0.0052 * S, -L.tagD * 0.62],
            [0.0052 * S, L.tagD * 0.62], [0.0024 * S, L.tagD * 0.62]
        ], 10));
        gromGeo.rotateX(Math.PI * 0.5);
        const grom = makeMesh('broccoli_tag_grommet', gromGeo, matGrommet);
        grom.position.set(0, L.tagH * 0.34, 0);
        tagMesh.add(grom);
        gromGeo.dispose();

        mountSurfaceDecal('broccoli_tag_label', tagMesh, tagDecalMat, [L.tagW * 0.88, L.tagH * 0.84], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    }

    const dewGeo = new THREE.SphereGeometry(L.rDew, 8, 6);
    for (let i = 0; i < dewAnchors.length; i++) {
        const [dx, dy, dz] = dewAnchors[i];
        const dew = makeMesh(`broccoli_dewdrop_${i + 1}`, dewGeo, matDew, false);
        dew.position.set(dx, dy, dz);
        const sScale = 0.82 + (i % 3) * 0.16;
        dew.scale.set(sScale, sScale * 0.72, sScale);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_broccoli_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}