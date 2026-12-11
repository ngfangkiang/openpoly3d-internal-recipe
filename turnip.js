// Asset: turnip | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi fresh harvest turnip with two-tone bulb, curled taproot, ruffled leafy crown, morning dewdrops, and optional twine harvest tag.
export const meta = {
    id: 'turnip',
    name: 'Fresh Harvest Turnip',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'harvest_crop'],
    sceneTags: ['turnip', 'vegetable', 'root_crop', 'food', 'farm', 'harvest', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'purple_top', options: ['purple_top', 'golden_ball', 'snow_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        leafCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasHarvestTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Purple-Top Turnip', values: { variety: 'purple_top', accentColor: '', plumpness: 1.0, leafCount: 5, hasHarvestTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Hakurei Turnip', values: { variety: 'snow_white', accentColor: '', plumpness: 0.85, leafCount: 3, hasHarvestTag: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Prize Harvest Turnip', values: { variety: 'purple_top', accentColor: '', plumpness: 1.20, leafCount: 7, hasHarvestTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Moondew Harvest Turnip', values: { variety: 'purple_top', accentColor: '#00E5FF', plumpness: 1.05, leafCount: 5, hasHarvestTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Heirloom Turnip', values: { variety: 'golden_ball', accentColor: '', plumpness: 1.12, leafCount: 4, hasHarvestTag: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_harvest_carrot', 'rustic_wicker_basket', 'fresh_radish_bunch', 'wooden_farm_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['purple_top', 'golden_ball', 'snow_white'], 'purple_top');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.82, 1.22, 1.0);
    const leafCount = clampInt(options.leafCount, 3, 7, 5);
    const hasHarvestTag = options.hasHarvestTag !== undefined ? Boolean(options.hasHarvestTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, plumpness, leafCount, hasHarvestTag, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        purple_top: {
            lower: '#F7EEDB',
            crown: '#9E3B7B',
            stalk: '#74B84A',
            leaf: '#439642',
            leafLight: '#5FB84E',
            root: '#D9C2A0',
            dew: '#A8F0FF',
            tagStamp: '#8C2F6B'
        },
        golden_ball: {
            lower: '#F3D27A',
            crown: '#DF9B35',
            stalk: '#7BB848',
            leaf: '#48933F',
            leafLight: '#67B54D',
            root: '#C9A268',
            dew: '#FFE082',
            tagStamp: '#9E5C1B'
        },
        snow_white: {
            lower: '#FAF7F0',
            crown: '#E5EFE0',
            stalk: '#82C45A',
            leaf: '#4EA648',
            leafLight: '#72C45E',
            root: '#DECDB4',
            dew: '#B3F2FF',
            tagStamp: '#3B7A42'
        }
    };
    const pal = PALETTES[variety] || PALETTES.purple_top;
    const dewHex = resolveHex(accentColor, pal.dew);

    const bulbH = 0.215 * S;
    const rBelly = 0.138 * S * plumpness;
    const L = strictLayout({
        S,
        plumpness,
        leafCount,
        bulbH,
        rBelly,
        rBase: rBelly * 0.44,
        rCrownTop: 0.036 * S,
        ySplit: bulbH * 0.55,
        tagW: 0.056 * S,
        tagH: 0.072 * S,
        tagD: 0.009 * S
    });

    const matLower = makeMat('mat_turnip_lower', 'organic_skin', {
        color: pal.lower, roughness: 0.42, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72
    });
    const matCrown = makeMat('mat_turnip_crown', 'primary_surface', {
        color: pal.crown, roughness: 0.34, metalness: 0.04, aoMode: 'warm', aoBottom: 0.76
    });
    const matStalk = makeMat('mat_turnip_stalk', 'secondary_trim', {
        color: pal.stalk, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_turnip_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.60, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeafLight = makeMat('mat_turnip_leaf_inner', 'cloth_accent', {
        color: pal.leafLight, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRoot = makeMat('mat_turnip_root', 'wood_natural', {
        color: pal.root, roughness: 0.86, metalness: 0.0, microKind: 'bark'
    });
    const matSoil = makeMat('mat_turnip_soil', 'stone_mineral', {
        color: '#5C4330', roughness: 0.90, metalness: 0.0
    });
    const matTwine = makeMat('mat_turnip_twine', 'wood_natural', {
        color: '#C7A26B', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matTagPaper = makeMat('mat_turnip_tag', 'cloth_accent', {
        color: '#F4E7CE', roughness: 0.82, metalness: 0.0
    });
    const matGrommet = makeMat('mat_turnip_grommet', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDew = makeMat('mat_turnip_dewdrop', 'emissive_core', {
        color: dewHex, roughness: 0.08, metalness: 0.12,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.45 : 0.0,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.0,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_turnip_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.tagStamp;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.tagStamp;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.19, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#439642';
        ctx.beginPath();
        ctx.ellipse(w * 0.44, h * 0.22, w * 0.07, h * 0.09, -0.35, 0, Math.PI * 2);
        ctx.ellipse(w * 0.56, h * 0.22, w * 0.07, h * 0.09, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.72, w - 44);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('HARVEST', w * 0.5, h * 0.85, w - 44);
    }, { width: 256, height: 320, roughness: 0.78, metalness: 0.0, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.purple_top;
        const g = rHex(applied.accentColor, p.dew);
        if (matByName.mat_turnip_lower) matByName.mat_turnip_lower.color.set(p.lower);
        if (matByName.mat_turnip_crown) matByName.mat_turnip_crown.color.set(p.crown);
        if (matByName.mat_turnip_stalk) matByName.mat_turnip_stalk.color.set(p.stalk);
        if (matByName.mat_turnip_leaf) matByName.mat_turnip_leaf.color.set(p.leaf);
        if (matByName.mat_turnip_leaf_inner) matByName.mat_turnip_leaf_inner.color.set(p.leafLight);
        if (matByName.mat_turnip_root) matByName.mat_turnip_root.color.set(p.root);
        if (matByName.mat_turnip_dewdrop) {
            matByName.mat_turnip_dewdrop.color.set(g);
            setDayEmissive(matByName.mat_turnip_dewdrop, g, 0.0);
            setNightEmissive(matByName.mat_turnip_dewdrop, g, 1.45);
        }
    });

    const evalBulbR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bulbH));
        if (u < 0.55) {
            const t = u / 0.55;
            return L.rBase + (L.rBelly - L.rBase) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.55) / 0.45;
        return L.rCrownTop + (L.rBelly - L.rCrownTop) * Math.cos(t * Math.PI * 0.5);
    };

    const lowerPts = [[0, 0], [L.rBase, 0]];
    for (const u of [0.06, 0.14, 0.24, 0.36, 0.48, 0.55]) {
        const y = L.bulbH * u;
        lowerPts.push([evalBulbR(y), y]);
    }
    lowerPts.push([L.rBelly * 0.84, L.ySplit + 0.008 * S], [0, L.ySplit + 0.008 * S]);
    const lowerGeo = makeLatheProfile(lowerPts, 20);
    animGroup.add(markNamedPart(makeMesh('turnip_bulb_lower', lowerGeo, matLower)));
    lowerGeo.dispose();

    const crownPts = [
        [0, L.ySplit - 0.004 * S],
        [L.rBelly * 0.92, L.ySplit - 0.004 * S],
        [evalBulbR(L.ySplit) + 0.002 * S, L.ySplit + 0.002 * S]
    ];
    for (const u of [0.62, 0.72, 0.82, 0.91, 0.97, 1.0]) {
        const y = L.bulbH * u;
        crownPts.push([evalBulbR(y) + (u < 0.75 ? 0.002 * S : 0), y]);
    }
    crownPts.push([0, L.bulbH]);
    const crownGeo = makeLatheProfile(crownPts, 20);
    animGroup.add(markNamedPart(makeMesh('turnip_bulb_crown', crownGeo, matCrown)));
    crownGeo.dispose();

    const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bulbH - 0.006 * S],
        [L.rCrownTop * 1.16, L.bulbH - 0.004 * S],
        [L.rCrownTop * 1.22, L.bulbH + 0.010 * S],
        [L.rCrownTop * 0.92, L.bulbH + 0.018 * S],
        [0, L.bulbH + 0.014 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('turnip_stem_rosette', rosetteGeo, matStalk)));
    rosetteGeo.dispose();

    const tapPts = [
        [0.012 * S, 0.022 * S, 0.018 * S],
        [0.036 * S, 0.014 * S, 0.056 * S],
        [0.068 * S, 0.012 * S, 0.092 * S],
        [0.104 * S, 0.015 * S, 0.112 * S],
        [0.132 * S, 0.024 * S, 0.102 * S]
    ];
    const tapGeo = makeTaperedTube(tapPts, [0.022 * S, 0.015 * S, 0.010 * S, 0.006 * S, 0.0025 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('turnip_taproot', tapGeo, matRoot)));
    tapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = i * (Math.PI * 0.5) + 0.45 + (rand() - 0.5) * 0.25;
        const y0 = (0.048 + (i % 2) * 0.028) * S;
        const r0 = evalBulbR(y0) - 0.010 * S;
        const r1 = evalBulbR(y0) + 0.014 * S;
        const r2 = evalBulbR(y0) + 0.028 * S;
        const sa = Math.sin(a), ca = Math.cos(a);
        const wPts = [
            [sa * r0, y0, ca * r0],
            [sa * r1, y0 - 0.008 * S, ca * r1],
            [sa * r2 + ca * 0.010 * S, Math.max(0.014 * S, y0 - 0.020 * S), ca * r2 - sa * 0.010 * S]
        ];
        const wGeo = makeTaperedTube(wPts, [0.0045 * S, 0.003 * S, 0.0014 * S], 8, 6);
        animGroup.add(makeMesh(`turnip_rootlet_${i + 1}`, wGeo, matRoot));
        wGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const a = i * 2.15 + 1.15;
        const yS = (0.030 + i * 0.016) * S;
        const rS = evalBulbR(yS) - 0.004 * S;
        const clodGeo = makeSmoothBlob((0.013 + (i % 2) * 0.004) * S, {
            wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.2, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 31 + i * 7
        });
        const clod = makeMesh(`turnip_soil_clod_${i + 1}`, clodGeo, matSoil);
        clod.position.set(Math.sin(a) * rS, yS, Math.cos(a) * rS);
        clod.rotation.set((rand() - 0.5) * 0.3, a, (rand() - 0.5) * 0.3);
        animGroup.add(clod);
        clodGeo.dispose();
    }

    const leafGroup = makeGroup('turnip_leaf_crown');
    animGroup.add(leafGroup);

    for (let i = 0; i < L.leafCount; i++) {
        const isTall = i % 2 === 0;
        const ang = (i / L.leafCount) * Math.PI * 2 + 0.32 + (rand() - 0.5) * 0.14;
        const sa = Math.sin(ang), ca = Math.cos(ang);
        const rStart = L.rCrownTop * 0.52;
        const stalkH = (isTall ? 0.148 : 0.118) * S + (rand() - 0.5) * 0.012 * S;
        const reach = (isTall ? 0.078 : 0.095) * S;
        const sPts = [
            [sa * rStart, L.bulbH - 0.008 * S, ca * rStart],
            [sa * (rStart + reach * 0.35), L.bulbH + stalkH * 0.45, ca * (rStart + reach * 0.35)],
            [sa * (rStart + reach * 0.82), L.bulbH + stalkH * 0.84, ca * (rStart + reach * 0.82)],
            [sa * (rStart + reach), L.bulbH + stalkH, ca * (rStart + reach)]
        ];
        const sGeo = makeTaperedTube(sPts, [0.012 * S, 0.0095 * S, 0.0072 * S, 0.0052 * S], 10, 6, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        leafGroup.add(makeMesh(`turnip_stalk_${i + 1}`, sGeo, matStalk));
        sGeo.dispose();

        const bladeHolder = makeGroup(`turnip_leaf_holder_${i + 1}`);
        bladeHolder.position.set(
            sa * (rStart + reach * 0.72),
            L.bulbH + stalkH * 0.74,
            ca * (rStart + reach * 0.72)
        );
        bladeHolder.rotation.set(0, ang, 0);
        const bladeTilt = makeGroup(`turnip_leaf_tilt_${i + 1}`);
        bladeTilt.rotation.set((isTall ? 0.46 : 0.64) + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.12);
        bladeHolder.add(bladeTilt);

        const leafW = (isTall ? 0.086 : 0.074) * S;
        const leafL = (isTall ? 0.128 : 0.106) * S;
        const bladeGeo = makeSubdividedSheet(leafW, leafL, 0.0075 * S, {
            segX: 5, segY: 6,
            topWidthRatio: 0.74, bottomWidthRatio: 0.24,
            curveZ: 0.022 * S, wrapCurvX: 1.5,
            pleatAmp: 0.0055 * S, pleatCount: 3, centered: false
        });
        bladeTilt.add(markNamedPart(makeMesh(`turnip_leaf_blade_${i + 1}`, bladeGeo, isTall ? matLeaf : matLeafLight)));
        bladeGeo.dispose();

        const ribGeo = makeTaperedTube([
            [0, -0.008 * S, 0.001 * S],
            [0, leafL * 0.42, 0.006 * S],
            [0, leafL * 0.82, 0.016 * S]
        ], [0.0055 * S, 0.0038 * S, 0.0018 * S], 8, 5);
        bladeTilt.add(makeMesh(`turnip_leaf_rib_${i + 1}`, ribGeo, matStalk));
        ribGeo.dispose();

        leafGroup.add(bladeHolder);
    }

    for (let j = 0; j < 2; j++) {
        const sAng = j * Math.PI + 0.95;
        const sa = Math.sin(sAng), ca = Math.cos(sAng);
        const spPts = [
            [sa * 0.008 * S, L.bulbH + 0.004 * S, ca * 0.008 * S],
            [sa * 0.022 * S, L.bulbH + 0.056 * S, ca * 0.022 * S],
            [sa * 0.036 * S, L.bulbH + 0.094 * S, ca * 0.036 * S]
        ];
        const spGeo = makeTaperedTube(spPts, [0.007 * S, 0.0055 * S, 0.003 * S], 8, 6);
        leafGroup.add(makeMesh(`turnip_inner_sprout_${j + 1}`, spGeo, matLeafLight));
        spGeo.dispose();
    }

    const rDew = 0.0095 * S;
    const dewGeo = new THREE.SphereGeometry(rDew, 8, 6);
    const dewSpecs = [
        [0.42, 0.76, 1.0],
        [-0.88, 0.70, 0.85],
        [2.25, 0.80, 0.90],
        [-2.35, 0.66, 0.78]
    ];
    for (let i = 0; i < dewSpecs.length; i++) {
        const [dAz, dU, dSc] = dewSpecs[i];
        const dY = L.bulbH * dU;
        const dR = evalBulbR(dY) + 0.001 * S;
        const dew = makeMesh(`turnip_dewdrop_${i + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.sin(dAz) * dR, dY, Math.cos(dAz) * dR);
        dew.scale.set(dSc, dSc * 1.12, dSc * 0.82);
        dew.rotation.y = dAz;
        animGroup.add(dew);
    }
    dewGeo.dispose();

    if (hasHarvestTag) {
        const rCollar = L.rCrownTop * 1.18;
        const collarY = L.bulbH + 0.022 * S;
        const ringPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ringPts.push([Math.sin(a) * rCollar, collarY, Math.cos(a) * rCollar]);
        }
        const twineRingGeo = makeTaperedTube(ringPts, 0.0055 * S, 16, 6, { closed: true });
        animGroup.add(markNamedPart(makeMesh('turnip_twine_collar', twineRingGeo, matTwine)));
        twineRingGeo.dispose();

        const tagAz = 0.56;
        const sa = Math.sin(tagAz), ca = Math.cos(tagAz);
        const knotPos = [sa * (rCollar + 0.003 * S), collarY, ca * (rCollar + 0.003 * S)];
        const knotGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.14, seed: 19 });
        const knotMesh = makeMesh('turnip_twine_knot', knotGeo, matTwine);
        knotMesh.position.set(knotPos[0], knotPos[1], knotPos[2]);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tx = ca * sgn;
            const tz = -sa * sgn;
            const loopPts = [
                knotPos,
                [knotPos[0] + tx * 0.020 * S + sa * 0.010 * S, collarY + 0.012 * S, knotPos[2] + tz * 0.020 * S + ca * 0.010 * S],
                [knotPos[0] + tx * 0.026 * S + sa * 0.006 * S, collarY - 0.008 * S, knotPos[2] + tz * 0.026 * S + ca * 0.006 * S],
                knotPos
            ];
            const loopGeo = makeTaperedTube(loopPts, 0.004 * S, 10, 5);
            animGroup.add(makeMesh(`turnip_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matTwine));
            loopGeo.dispose();
        }

        const tagY = L.bulbH * 0.58;
        const rTag = L.rBelly + 0.020 * S;
        const tagTopPos = [sa * rTag, tagY + L.tagH * 0.44, ca * rTag];
        const cordPts = [
            knotPos,
            [sa * (L.rBelly * 0.88), L.bulbH * 0.92, ca * (L.rBelly * 0.88)],
            [sa * (L.rBelly + 0.014 * S), L.bulbH * 0.78, ca * (L.rBelly + 0.014 * S)],
            tagTopPos
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 10, 5);
        animGroup.add(makeMesh('turnip_tag_string', cordGeo, matTwine));
        cordGeo.dispose();

        const tagPivot = makeGroup('turnip_tag_holder');
        tagPivot.position.set(sa * rTag, tagY, ca * rTag);
        tagPivot.rotation.set(0, tagAz, 0);
        animGroup.add(tagPivot);

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('turnip_harvest_tag', tagGeo, matTagPaper));
        tagPivot.add(tagMesh);
        tagGeo.dispose();

        const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0032 * S, -L.tagD * 0.62],
            [0.0068 * S, -L.tagD * 0.62],
            [0.0068 * S, L.tagD * 0.62],
            [0.0032 * S, L.tagD * 0.62]
        ], 10));
        const gromMesh = makeMesh('turnip_tag_grommet', gromGeo, matGrommet);
        gromMesh.rotation.x = Math.PI * 0.5;
        gromMesh.position.set(0, L.tagH * 0.38, 0);
        tagPivot.add(gromMesh);
        gromGeo.dispose();

        mountSurfaceDecal('turnip_tag_label_decal', tagMesh, matTagDecal, [L.tagW * 0.88, L.tagH * 0.82], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, -0.003 * S],
            parent: tagPivot
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bulbH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_turnip_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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