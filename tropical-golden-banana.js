// Asset: tropical_golden_banana | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Style: vinyl_chibi
// Primary: 5-ridge lofted crescent banana + optional 4-petal peeled flesh, tropical leaf coaster & decal.

export const meta = {
    id: 'tropical_golden_banana',
    name: 'Tropical Golden Banana',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['banana', 'fruit', 'food', 'tropical', 'snack', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ripeness: { type: 'select', group: 'style', default: 'ripe_gold', options: ['green_fresh', 'ripe_gold', 'sweet_spotted', 'crimson_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curvature: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.1 },
        isPeeled: { type: 'boolean', group: 'structure', default: true },
        hasStickerAndLeaf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ripe Peeled Banana', values: { ripeness: 'ripe_gold', accentColor: '', curvature: 1.0, isPeeled: true, hasStickerAndLeaf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fresh Green Whole', values: { ripeness: 'green_fresh', accentColor: '', curvature: 0.75, isPeeled: false, hasStickerAndLeaf: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Jumbo Sweet Banana', values: { ripeness: 'sweet_spotted', accentColor: '', curvature: 1.30, isPeeled: true, hasStickerAndLeaf: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Nectar Banana', values: { ripeness: 'ripe_gold', accentColor: '#FF9E2C', curvature: 1.05, isPeeled: true, hasStickerAndLeaf: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Red Dacca Whole', values: { ripeness: 'crimson_red', accentColor: '#FF3B6B', curvature: 0.85, isPeeled: false, hasStickerAndLeaf: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_coconut_drink', 'glazed_strawberry_donut', 'golden_honey_pineapple', 'wooden_fruit_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLoftSurface, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const ripeness = pick(options.ripeness, ['green_fresh', 'ripe_gold', 'sweet_spotted', 'crimson_red'], 'ripe_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curvature = clamp(options.curvature, 0.65, 1.35, 1.0);
    const isPeeled = options.isPeeled !== undefined ? Boolean(options.isPeeled) : true;
    const hasStickerAndLeaf = options.hasStickerAndLeaf !== undefined ? Boolean(options.hasStickerAndLeaf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ ripeness, accentColor, curvature, isPeeled, hasStickerAndLeaf, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        green_fresh: { peel: '#A9D94C', ridge: '#86B836', spot: '#6E9B2E', flesh: '#F7F4DC', stem: '#4B6B2A', badge: '#3B8C5A' },
        ripe_gold: { peel: '#F7C931', ridge: '#E5A91C', spot: '#8C5A28', flesh: '#FFF5D6', stem: '#5E4226', badge: '#2F6FD6' },
        sweet_spotted: { peel: '#F0B624', ridge: '#D99316', spot: '#633818', flesh: '#FFEDC2', stem: '#4A311A', badge: '#C93B4B' },
        crimson_red: { peel: '#B8393F', ridge: '#8F262C', spot: '#5C1B1E', flesh: '#FFE6C9', stem: '#4D3222', badge: '#D4A24C' }
    };
    const pal = PALETTES[ripeness] || PALETTES.ripe_gold;
    const accentHex = resolveHex(accentColor, pal.badge);

    const L = strictLayout({
        S,
        curvature,
        isPeeled: isPeeled ? 1 : 0,
        hasStickerAndLeaf: hasStickerAndLeaf ? 1 : 0,
        baseY: (hasStickerAndLeaf ? 0.012 : 0.0) * S,
        bananaH: 0.40 * S,
        bendX: 0.078 * curvature * S,
        bendZ: 0.024 * curvature * S,
        rBody: 0.062 * S,
        rFlesh: 0.046 * S,
        rStem: 0.018 * S,
        peelSplitT: 0.56,
        leafLen: 0.34 * S,
        leafW: 0.24 * S,
        leafThick: 0.014 * S
    });

    const matPeelOuter = makeMat('mat_banana_peel', 'primary_surface', {
        color: pal.peel, roughness: 0.34, metalness: 0.02, aoMode: 'warm',
        clearcoat: 0.24, clearcoatRoughness: 0.34
    });
    const matPeelRidge = makeMat('mat_banana_ridge', 'secondary_trim', {
        color: pal.ridge, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matPeelInner = makeMat('mat_banana_pith', 'organic_skin', {
        color: '#FFF2CC', roughness: 0.82, metalness: 0.0, aoMode: 'warm'
    });
    const matFlesh = makeMat('mat_banana_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.26, metalness: 0.02, aoMode: 'warm',
        clearcoat: 0.18, clearcoatRoughness: 0.28
    });
    const matStem = makeMat('mat_banana_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.88, metalness: 0.0, microKind: 'bark'
    });
    const matSpot = makeMat('mat_banana_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.74, metalness: 0.0
    });
    const matLeaf = makeMat('mat_banana_leaf', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matLeafVein = makeMat('mat_banana_leaf_vein', 'secondary_trim', {
        color: '#72C267', roughness: 0.62, metalness: 0.0
    });
    const matDew = makeMat('mat_banana_dew', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.74,
        side: THREE.FrontSide, depthWrite: false
    });
    const matCoreGlow = makeMat('mat_banana_nectar_core', 'emissive_core', {
        color: accentHex, roughness: 0.16, metalness: 0.12,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSticker = makeCanvasDecal('mat_banana_sticker', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = w * 0.075;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7C931';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.font = `bold ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GOLD', w * 0.5, h * 0.64, w * 0.62);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.04,
        nightEmissive: accentHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ripeness] || PALETTES.ripe_gold;
        const aHex = rHex(applied.accentColor, p.badge);
        if (matByName.mat_banana_peel) matByName.mat_banana_peel.color.set(p.peel);
        if (matByName.mat_banana_ridge) matByName.mat_banana_ridge.color.set(p.ridge);
        if (matByName.mat_banana_spot) matByName.mat_banana_spot.color.set(p.spot);
        if (matByName.mat_banana_flesh) matByName.mat_banana_flesh.color.set(p.flesh);
        if (matByName.mat_banana_stem) matByName.mat_banana_stem.color.set(p.stem);
        if (matByName.mat_banana_nectar_core) {
            matByName.mat_banana_nectar_core.color.set(aHex);
            setDayEmissive(matByName.mat_banana_nectar_core, aHex, 0.18);
            setNightEmissive(matByName.mat_banana_nectar_core, aHex, 1.45);
        }
    });

    // Shared 10-vertex rounded pentagonal banana cross-section (5 characteristic peel ridges)
    const pentaProfile = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const r = i % 2 === 0 ? 1.04 : 0.91;
        pentaProfile.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const fleshProfile = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const r = i % 2 === 0 ? 1.0 : 0.96;
        fleshProfile.push([Math.cos(a) * r, Math.sin(a) * r]);
    }

    const evalSpine = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const arc = Math.sin(u * Math.PI);
        const x = -L.bendX * arc + (u - 0.5) * 0.032 * S;
        const y = L.baseY + 0.014 * S + u * L.bananaH;
        const z = L.bendZ * arc * 0.65;
        return [x, y, z];
    };

    const evalBodyRadius = (t) => {
        const u = Math.max(0, Math.min(1, t));
        if (u < 0.14) return L.rBody * (0.28 + 0.72 * Math.sin((u / 0.14) * Math.PI * 0.5));
        if (u > 0.82) return L.rBody * (0.34 + 0.66 * Math.cos(((u - 0.82) / 0.18) * Math.PI * 0.5));
        return L.rBody * (0.96 + 0.08 * Math.sin(((u - 0.14) / 0.68) * Math.PI));
    };

    const evalSurface = (t, angRad, radialOffset = 0) => {
        const c = evalSpine(t);
        const r = evalBodyRadius(t) + radialOffset;
        return [c[0] + Math.sin(angRad) * r, c[1], c[2] + Math.cos(angRad) * r];
    };

    const buildLoftSegment = (tStart, tEnd, steps, profile, radiusFn) => {
        const pts = [];
        const stations = [];
        for (let i = 0; i <= steps; i++) {
            const frac = i / steps;
            const t = tStart + (tEnd - tStart) * frac;
            pts.push(evalSpine(t));
            const r = radiusFn(t);
            stations.push({ t: frac, profile, scaleX: r, scaleY: r });
        }
        return makeLoftSurface(pts, stations, {
            tubularSeg: Math.max(8, steps * 2), radialSeg: 10,
            normalHint: [0, 0, 1], binormalHint: [1, 0, 0], smoothCapNormals: true
        });
    };

    // Primary hero body: either peeled (lower peel + exposed creamy flesh + 4 curled petals) or whole closed banana
    let decalHostMesh = null;
    if (isPeeled) {
        const lowerPeelGeo = buildLoftSegment(0.0, L.peelSplitT, 7, pentaProfile, (t) => evalBodyRadius(t));
        decalHostMesh = markNamedPart(makeMesh('banana_peel_lower', lowerPeelGeo, matPeelOuter));
        animGroup.add(decalHostMesh);
        lowerPeelGeo.dispose();

        const fleshGeo = buildLoftSegment(L.peelSplitT - 0.14, 0.96, 8, fleshProfile, (t) => {
            if (t > 0.84) {
                const k = (t - 0.84) / 0.12;
                return L.rFlesh * (0.28 + 0.72 * Math.cos(k * Math.PI * 0.5));
            }
            return L.rFlesh * (0.94 + 0.06 * Math.sin(t * Math.PI));
        });
        animGroup.add(markNamedPart(makeMesh('banana_flesh_core', fleshGeo, matFlesh)));
        fleshGeo.dispose();

        const tipCenter = evalSpine(0.96);
        const fleshCapGeo = makeSmoothBlob(L.rFlesh * 0.34, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 0.75, seed: 11 });
        const fleshCap = makeMesh('banana_flesh_tip_crown', fleshCapGeo, matFlesh);
        fleshCap.position.set(tipCenter[0], tipCenter[1] - 0.004 * S, tipCenter[2]);
        animGroup.add(fleshCap);
        fleshCapGeo.dispose();

        for (let f = 0; f < 3; f++) {
            const ang = (f * 2.1) + 0.35;
            const fiberPts = [];
            for (let k = 0; k <= 5; k++) {
                const t = L.peelSplitT + 0.02 + (k / 5) * 0.34;
                const c = evalSpine(t);
                const r = L.rFlesh * 0.96;
                fiberPts.push([c[0] + Math.sin(ang) * r, c[1], c[2] + Math.cos(ang) * r]);
            }
            const fiberGeo = makeTaperedTube(fiberPts, [0.0045 * S, 0.0028 * S], 8, 5, { profile: 'round' });
            animGroup.add(makeMesh(`banana_flesh_fiber_${f + 1}`, fiberGeo, matPeelInner));
            fiberGeo.dispose();
        }

        // 4 asymmetric curled peel petals leaving +Z (0 deg) clear for the produce sticker
        const petalAzDegs = [42, 136, 224, 316];
        const petalDrapeScale = [1.04, 0.92, 1.08, 0.96];
        for (let p = 0; p < 4; p++) {
            const az = (petalAzDegs[p] * Math.PI) / 180;
            const sX = Math.sin(az), sZ = Math.cos(az);
            const drape = petalDrapeScale[p];
            const splitC = evalSpine(L.peelSplitT - 0.03);
            const rStart = evalBodyRadius(L.peelSplitT) * 0.92;
            const outerPts = [];
            const innerPts = [];
            const petalRadii = [];
            for (let k = 0; k <= 7; k++) {
                const u = k / 7;
                const radOut = rStart + (0.105 * drape * S) * Math.sin(u * Math.PI * 0.72) + 0.028 * u * S;
                const yDrop = (0.042 * S) * Math.sin(u * Math.PI * 0.45) - (0.175 * drape * S) * (u * u);
                const ySafe = Math.max(L.baseY + 0.038 * S, splitC[1] + yDrop);
                outerPts.push([splitC[0] + sX * radOut, ySafe, splitC[2] + sZ * radOut]);
                innerPts.push([splitC[0] + sX * (radOut - 0.0065 * S), ySafe + 0.004 * S, splitC[2] + sZ * (radOut - 0.0065 * S)]);
                petalRadii.push((0.025 * (1.0 - 0.58 * u * u) + 0.006) * S);
            }
            const outerGeo = makeTaperedTube(outerPts, petalRadii, 10, 6, { profile: 'ribbon', aspect: 0.34, normalHint: [sX, 0.4, sZ] });
            animGroup.add(markNamedPart(makeMesh(`banana_petal_outer_${p + 1}`, outerGeo, matPeelOuter)));
            outerGeo.dispose();

            const innerGeo = makeTaperedTube(innerPts, petalRadii.map((r) => r * 0.84), 10, 6, { profile: 'ribbon', aspect: 0.26, normalHint: [sX, 0.4, sZ] });
            animGroup.add(makeMesh(`banana_petal_inner_${p + 1}`, innerGeo, matPeelInner));
            innerGeo.dispose();

            const tipPt = outerPts[outerPts.length - 1];
            const tipGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.7, seed: 20 + p });
            const tipMesh = makeMesh(`banana_petal_tip_${p + 1}`, tipGeo, matStem);
            tipMesh.position.set(tipPt[0], tipPt[1], tipPt[2]);
            animGroup.add(tipMesh);
            tipGeo.dispose();
        }
    } else {
        const wholeGeo = buildLoftSegment(0.0, 1.0, 10, pentaProfile, (t) => evalBodyRadius(t));
        decalHostMesh = markNamedPart(makeMesh('banana_body_whole', wholeGeo, matPeelOuter));
        animGroup.add(decalHostMesh);
        wholeGeo.dispose();

        for (let rIdx = 0; rIdx < 5; rIdx++) {
            const ang = (rIdx / 5) * Math.PI * 2;
            const ribPts = [];
            for (let k = 0; k <= 7; k++) {
                const t = 0.06 + (k / 7) * 0.88;
                ribPts.push(evalSurface(t, ang, -0.002 * S));
            }
            const ribGeo = makeTaperedTube(ribPts, [0.004 * S, 0.007 * S, 0.004 * S], 12, 5, { profile: 'd_trim', normalHint: [Math.sin(ang), 0, Math.cos(ang)] });
            animGroup.add(makeMesh(`banana_ridge_${rIdx + 1}`, ribGeo, matPeelRidge));
            ribGeo.dispose();
        }

        // Crown woody stem assembly
        const topC = evalSpine(0.98);
        const collarGeo = makeLatheProfile([
            [0, 0], [L.rStem * 1.48, 0], [L.rStem * 1.24, 0.018 * S], [L.rStem * 0.96, 0.032 * S], [0, 0.032 * S]
        ], 10);
        const collar = makeMesh('banana_stem_collar', collarGeo, matPeelRidge);
        collar.position.set(topC[0], topC[1] - 0.010 * S, topC[2]);
        collar.rotation.z = -0.18;
        animGroup.add(collar);
        collarGeo.dispose();

        const stalkPts = [
            [topC[0], topC[1] + 0.012 * S, topC[2]],
            [topC[0] + 0.014 * S, topC[1] + 0.044 * S, topC[2] - 0.004 * S],
            [topC[0] + 0.032 * S, topC[1] + 0.072 * S, topC[2] - 0.010 * S]
        ];
        const stalkGeo = makeTaperedTube(stalkPts, [L.rStem * 0.95, L.rStem * 0.82, L.rStem * 1.05], 8, 7, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('banana_stem_stalk', stalkGeo, matStem)));
        stalkGeo.dispose();

        const cutEnd = stalkPts[2];
        const cutCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rStem * 1.08, 0], [L.rStem * 0.92, 0.012 * S], [0, 0.014 * S]
        ], 8));
        const cutCap = makeMesh('banana_stem_cut_cap', cutCapGeo, matStem);
        cutCap.position.set(cutEnd[0], cutEnd[1] - 0.004 * S, cutEnd[2]);
        cutCap.rotation.z = -0.45;
        animGroup.add(cutCap);
        cutCapGeo.dispose();

        for (let sf = 0; sf < 3; sf++) {
            const a = sf * 2.1;
            const fPts = [
                [cutEnd[0] + Math.cos(a) * 0.008 * S, cutEnd[1], cutEnd[2] + Math.sin(a) * 0.008 * S],
                [cutEnd[0] + Math.cos(a) * 0.018 * S + 0.008 * S, cutEnd[1] + 0.018 * S, cutEnd[2] + Math.sin(a) * 0.016 * S]
            ];
            const fGeo = makeTaperedTube(fPts, [0.004 * S, 0.0018 * S], 5, 5);
            animGroup.add(makeMesh(`banana_stem_fiber_${sf + 1}`, fGeo, matStem));
            fGeo.dispose();
        }
    }

    // Bottom floral blossom tip (calyx + nib) embedded cleanly at base
    const botC = evalSpine(0.02);
    const calyxGeo = makeLatheProfile([
        [0, 0], [L.rBody * 0.44, 0.004 * S], [L.rBody * 0.36, 0.018 * S], [0, 0.020 * S]
    ], 10);
    const calyx = makeMesh('banana_blossom_calyx', calyxGeo, matPeelRidge);
    calyx.position.set(botC[0], Math.max(L.baseY, botC[1] - 0.014 * S), botC[2]);
    animGroup.add(calyx);
    calyxGeo.dispose();

    const nibGeo = makeLatheProfile([
        [0, 0], [L.rBody * 0.24, 0.002 * S], [L.rBody * 0.16, 0.014 * S], [0, 0.016 * S]
    ], 8);
    const nib = makeMesh('banana_blossom_nib', nibGeo, matStem);
    nib.position.set(botC[0], Math.max(L.baseY, botC[1] - 0.018 * S), botC[2]);
    animGroup.add(nib);
    nibGeo.dispose();

    // Organic sugar spots / surface freckles embedded on lower & rear peel
    const spotScale = ripeness === 'sweet_spotted' ? 1.35 : ripeness === 'green_fresh' ? 0.65 : 0.92;
    const spotConfigs = [
        [0.18, 0.85, 0.013],
        [0.29, -0.78, 0.011],
        [0.42, 2.35, 0.014],
        [0.24, 3.05, 0.010],
        [0.46, -2.15, 0.012]
    ];
    for (let si = 0; si < spotConfigs.length; si++) {
        const [st, sang, srad] = spotConfigs[si];
        const pt = evalSurface(st, sang, -0.0025 * S);
        const spGeo = makeSmoothBlob(srad * spotScale * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 1.2, seed: 40 + si });
        const sp = makeMesh(`banana_sugar_spot_${si + 1}`, spGeo, matSpot);
        sp.position.set(pt[0], pt[1], pt[2]);
        sp.rotation.set((rand() - 0.5) * 0.25, sang, (rand() - 0.5) * 0.25);
        animGroup.add(sp);
        spGeo.dispose();
    }

    // Morning nectar dew drops on outer peel
    const dewConfigs = [
        [0.34, 0.42, 0.009],
        [0.22, -0.52, 0.0075]
    ];
    for (let di = 0; di < dewConfigs.length; di++) {
        const [dt, dang, drad] = dewConfigs[di];
        const pt = evalSurface(dt, dang, 0.001 * S);
        const dGeo = makeSmoothBlob(drad * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.15, seed: 60 + di });
        const dew = makeMesh(`banana_nectar_dew_${di + 1}`, dGeo, matDew, false);
        dew.position.set(pt[0], pt[1], pt[2]);
        animGroup.add(dew);
        dGeo.dispose();
    }

    // Localized glowing nectar core badge (<= 4% surface area) on core_pivot
    const badgePt = evalSurface(0.36, 0.0, 0.002 * S);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [badgePt[0], badgePt[1] + 0.045 * S, badgePt[2] + 0.003 * S], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const gemGeo = makeLatheProfile([
        [0, -0.011 * S], [0.011 * S, 0], [0, 0.011 * S]
    ], 6);
    corePivot.add(markNamedPart(makeMesh('banana_nectar_badge', gemGeo, matCoreGlow, false)));
    gemGeo.dispose();

    // Optional tropical banana leaf coaster + produce sticker decal
    if (hasStickerAndLeaf) {
        const leafProfile = [
            [-1.0, 0.05], [-0.55, -0.45], [0.0, -0.55], [0.55, -0.45],
            [1.0, 0.05], [0.55, 0.55], [0.0, 0.65], [-0.55, 0.55]
        ];
        const leafPts = [];
        const leafStations = [];
        for (let i = 0; i <= 7; i++) {
            const u = i / 7;
            const z = (u - 0.5) * L.leafLen;
            const y = L.leafThick * 0.5 + 0.010 * S * Math.pow((u - 0.5) * 2, 2);
            const wFactor = Math.sin(Math.max(0.06, Math.min(0.94, u)) * Math.PI);
            leafPts.push([0, y, z]);
            leafStations.push({ t: u, profile: leafProfile, scaleX: L.leafW * 0.5 * wFactor, scaleY: L.leafThick * 0.55 });
        }
        const leafGeo = makeLoftSurface(leafPts, leafStations, {
            tubularSeg: 12, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        animGroup.add(markNamedPart(makeMesh('banana_leaf_coaster', leafGeo, matLeaf)));
        leafGeo.dispose();

        const midribPts = [
            [0, L.leafThick * 0.85, -L.leafLen * 0.48],
            [0, L.leafThick * 0.78, 0],
            [0, L.leafThick * 0.88, L.leafLen * 0.44]
        ];
        const midribGeo = makeTaperedTube(midribPts, [0.008 * S, 0.006 * S, 0.003 * S], 8, 5, { profile: 'd_trim', normalHint: [0, 1, 0] });
        animGroup.add(makeMesh('banana_leaf_midrib', midribGeo, matLeafVein));
        midribGeo.dispose();

        for (const [vi, sgn, z0] of [[1, 1, -0.05], [2, -1, -0.05], [3, 1, 0.04], [4, -1, 0.04]]) {
            const vPts = [
                [0, L.leafThick * 0.82, z0 * S],
                [sgn * L.leafW * 0.34, L.leafThick * 0.90, (z0 + 0.055) * S]
            ];
            const vGeo = makeTaperedTube(vPts, [0.004 * S, 0.002 * S], 5, 5);
            animGroup.add(makeMesh(`banana_leaf_vein_${vi}`, vGeo, matLeafVein));
            vGeo.dispose();
        }

        for (const [ldi, lx, lz] of [[1, 0.068, 0.052], [2, -0.072, -0.038]]) {
            const ldGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.65, seed: 80 + ldi });
            const ld = makeMesh(`banana_leaf_dew_${ldi}`, ldGeo, matDew, false);
            ld.position.set(lx * S, L.leafThick + 0.004 * S, lz * S);
            animGroup.add(ld);
            ldGeo.dispose();
        }

        if (decalHostMesh) {
            mountSurfaceDecal('banana_sticker_decal', decalHostMesh, matSticker, [0.064 * S, 0.064 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.012 * S, -0.025 * S]
            });
        }
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.bananaH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_banana_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}