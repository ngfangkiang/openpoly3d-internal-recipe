// Asset: bakery_muffin | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'bakery_muffin',
    name: 'Artisan Bakery Muffin',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['muffin', 'bakery', 'pastry', 'food', 'dessert', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'blueberry', options: ['blueberry', 'chocolate_chip', 'matcha_berry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasPlateAndGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blueberry Bakery Hero', values: { flavor: 'blueberry', accentColor: '', domeHeight: 1.0, hasPlateAndGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Choco Bite', values: { flavor: 'chocolate_chip', accentColor: '', domeHeight: 0.78, hasPlateAndGarnish: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Jumbo Berry Dome', values: { flavor: 'blueberry', accentColor: '#FF6B9D', domeHeight: 1.28, hasPlateAndGarnish: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Warm Hearth Matcha', values: { flavor: 'matcha_berry', accentColor: '#FF9E2C', domeHeight: 1.05, hasPlateAndGarnish: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Double Choco', values: { flavor: 'chocolate_chip', accentColor: '#D4A24C', domeHeight: 1.18, hasPlateAndGarnish: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bakery_croissant', 'cafe_latte_cup', 'strawberry_shortcake_slice', 'glazed_donut_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeRoundedBox,
        makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['blueberry', 'chocolate_chip', 'matcha_berry'], 'blueberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeHeight = clamp(options.domeHeight, 0.75, 1.30, 1.0);
    const hasPlateAndGarnish = options.hasPlateAndGarnish !== undefined ? Boolean(options.hasPlateAndGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, domeHeight, hasPlateAndGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        blueberry: {
            crumb: '#E8BC7A', crust: '#C68542', liner: '#FFF4E0',
            glaze: '#F7E7FF', topping: '#3B4C9B', streusel: '#F2C679',
            plate: '#F5EFE6', trim: '#D4A24C', butter: '#FFE27A', accent: '#7B5CE6'
        },
        chocolate_chip: {
            crumb: '#8A5634', crust: '#633A20', liner: '#F5E6D3',
            glaze: '#422415', topping: '#2C160C', streusel: '#D8A260',
            plate: '#EFE8DF', trim: '#C89B4B', butter: '#F7D274', accent: '#D48A3B'
        },
        matcha_berry: {
            crumb: '#86B05B', crust: '#628B3E', liner: '#FFF7E8',
            glaze: '#FFF0F3', topping: '#C93B4B', streusel: '#E8D59B',
            plate: '#F4F2EC', trim: '#D4A24C', butter: '#FFE68A', accent: '#E85A71'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.blueberry;
    const glazeHex = resolveHex(accentColor, pal.glaze);
    const shimmerHex = resolveHex(accentColor, '#FF9E2C');

    const plateDeckY = 0.022 * S;
    const muffinBaseY = hasPlateAndGarnish ? plateDeckY - 0.003 * S : 0;
    const linerH = 0.145 * S;
    const rLinerBot = 0.105 * S;
    const rLinerTop = 0.136 * S;
    const rDome = 0.158 * S;
    const domeH = 0.118 * S * domeHeight;
    const domeCenterY = muffinBaseY + linerH + domeH * 0.14;
    const domePeakY = domeCenterY + domeH * 0.92;

    const L = strictLayout({
        S,
        plateDeckY,
        plateRimY: 0.044 * S,
        rPlateFoot: 0.140 * S,
        rPlateInner: 0.186 * S,
        rPlateOuter: 0.228 * S,
        muffinBaseY,
        linerH,
        rLinerBot,
        rLinerTop,
        rDome,
        domeH,
        domeCenterY,
        domePeakY,
        rTopping: 0.022 * S,
        rBerry: 0.018 * S,
        hasPlateAndGarnish: hasPlateAndGarnish ? 1 : 0,
        weatheringStrength: roleProfile.weatheringPreset === 'none' ? 0 : 1
    });

    const matCrumb = makeMat('mat_muffin_crumb', 'organic_skin', {
        color: pal.crumb, roughness: 0.84, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.55
    });
    const matCrust = makeMat('mat_muffin_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.74, metalness: 0.02, aoMode: 'warm', microKind: 'cork', normalScale: 0.45
    });
    const matLiner = makeMat('mat_muffin_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.78, metalness: 0.0, aoMode: 'warm', microKind: 'cloth_fold', normalScale: 0.35
    });
    const matGlaze = makeMat('mat_muffin_glaze', 'secondary_trim', {
        color: glazeHex, roughness: 0.14, metalness: 0.06,
        hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.12
    });
    const matTopping = makeMat('mat_muffin_topping', 'secondary_trim', {
        color: pal.topping, roughness: 0.18, metalness: 0.04,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.16
    });
    const matStreusel = makeMat('mat_muffin_streusel', 'emissive_core', {
        color: pal.streusel, roughness: 0.28, metalness: 0.05,
        emissive: nightMode ? shimmerHex : '#000000',
        emissiveIntensity: nightMode ? 0.95 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: shimmerHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matPlate = makeMat('mat_saucer_ceramic', 'stone_mineral', {
        color: pal.plate, roughness: 0.20, metalness: 0.04
    });
    const matPlateTrim = makeMat('mat_saucer_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matButter = makeMat('mat_muffin_butter', 'organic_skin', {
        color: pal.butter, roughness: 0.22, metalness: 0.02, aoMode: 'warm'
    });
    const matMint = makeMat('mat_garnish_mint', 'organic_skin', {
        color: '#3B8C5A', roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matWoodPick = makeMat('mat_bakery_skewer', 'wood_natural', {
        color: '#B88954', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matFlagCard = makeMat('mat_flag_card', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.76, metalness: 0.0
    });

    const flagDecalMat = makeCanvasDecal('decal_bakery_flag', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.38, w * 0.76);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('★ BAKE ★', w * 0.5, h * 0.72, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.blueberry;
        const gHex = rHex(applied.accentColor, p.glaze);
        const sHex = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_muffin_crumb) matByName.mat_muffin_crumb.color.set(p.crumb);
        if (matByName.mat_muffin_crust) matByName.mat_muffin_crust.color.set(p.crust);
        if (matByName.mat_muffin_liner) matByName.mat_muffin_liner.color.set(p.liner);
        if (matByName.mat_muffin_glaze) matByName.mat_muffin_glaze.color.set(gHex);
        if (matByName.mat_muffin_topping) matByName.mat_muffin_topping.color.set(p.topping);
        if (matByName.mat_muffin_streusel) {
            matByName.mat_muffin_streusel.color.set(p.streusel);
            setDayEmissive(matByName.mat_muffin_streusel, '#000000', 0.0);
            setNightEmissive(matByName.mat_muffin_streusel, sHex, 0.95);
        }
        if (matByName.mat_saucer_ceramic) matByName.mat_saucer_ceramic.color.set(p.plate);
        if (matByName.mat_saucer_trim) matByName.mat_saucer_trim.color.set(p.trim);
        if (matByName.mat_muffin_butter) matByName.mat_muffin_butter.color.set(p.butter);
    });

    const evalDomeSurface = (theta, phi) => {
        const cp = Math.cos(phi);
        const sp = Math.sin(phi);
        const x = Math.cos(theta) * cp * L.rDome;
        const z = Math.sin(theta) * cp * L.rDome;
        const y = L.domeCenterY + sp * L.domeH * 0.92;
        return [x, y, z];
    };

    if (hasPlateAndGarnish) {
        const plateGeo = makeLatheProfile([
            [0, 0.004 * S],
            [L.rPlateFoot * 0.85, 0.004 * S],
            [L.rPlateFoot * 0.92, 0],
            [L.rPlateFoot, 0],
            [L.rPlateFoot * 1.08, 0.012 * S],
            [L.rPlateOuter, L.plateRimY - 0.006 * S],
            [L.rPlateOuter, L.plateRimY],
            [L.rPlateOuter - 0.014 * S, L.plateRimY + 0.002 * S],
            [L.rPlateInner, L.plateDeckY + 0.004 * S],
            [L.rPlateInner * 0.86, L.plateDeckY],
            [0, L.plateDeckY]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('muffin_saucer_plate', plateGeo, matPlate)));
        plateGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlateOuter - 0.012 * S, L.plateRimY + 0.002 * S],
            [L.rPlateOuter + 0.004 * S, L.plateRimY + 0.003 * S],
            [L.rPlateOuter + 0.004 * S, L.plateRimY - 0.008 * S],
            [L.rPlateOuter - 0.006 * S, L.plateRimY - 0.008 * S]
        ], 24));
        animGroup.add(makeMesh('muffin_saucer_gold_rim', rimGeo, matPlateTrim));
        rimGeo.dispose();

        const doilyGeo = makeLatheProfile([
            [0, L.plateDeckY + 0.002 * S],
            [L.rLinerBot * 1.26, L.plateDeckY + 0.002 * S],
            [L.rLinerBot * 1.29, L.plateDeckY + 0.005 * S],
            [0, L.plateDeckY + 0.005 * S]
        ], 18);
        animGroup.add(makeMesh('muffin_plate_doily', doilyGeo, matLiner));
        doilyGeo.dispose();
    }

    const linerCupGeo = makeLatheProfile([
        [0, L.muffinBaseY],
        [L.rLinerBot, L.muffinBaseY],
        [L.rLinerBot * 1.06, L.muffinBaseY + L.linerH * 0.25],
        [L.rLinerTop * 0.96, L.muffinBaseY + L.linerH * 0.72],
        [L.rLinerTop, L.muffinBaseY + L.linerH],
        [L.rLinerTop * 0.90, L.muffinBaseY + L.linerH],
        [0, L.muffinBaseY + L.linerH - 0.012 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('muffin_liner_cup', linerCupGeo, matLiner)));
    linerCupGeo.dispose();

    const pleatCount = 12;
    for (let i = 0; i < pleatCount; i++) {
        const ang = (i / pleatCount) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rBot = L.rLinerBot - 0.001 * S;
        const rMid = (L.rLinerBot + L.rLinerTop) * 0.5 + 0.002 * S;
        const rTop = L.rLinerTop + 0.002 * S;
        const pleatPts = [
            [c * rBot, L.muffinBaseY + 0.006 * S, s * rBot],
            [c * rMid, L.muffinBaseY + L.linerH * 0.52, s * rMid],
            [c * rTop, L.muffinBaseY + L.linerH + 0.003 * S, s * rTop]
        ];
        const pleatGeo = makeTaperedTube(pleatPts, [0.009 * S, 0.011 * S, 0.012 * S], 6, 5, {
            profile: 'd_trim', normalHint: [c, 0, s]
        });
        animGroup.add(makeMesh(`muffin_liner_pleat_${i + 1}`, pleatGeo, matLiner));
        pleatGeo.dispose();
    }

    const linerRimGeo = makeLatheProfile([
        [L.rLinerTop * 0.94, L.muffinBaseY + L.linerH - 0.006 * S],
        [L.rLinerTop + 0.009 * S, L.muffinBaseY + L.linerH - 0.002 * S],
        [L.rLinerTop + 0.007 * S, L.muffinBaseY + L.linerH + 0.009 * S],
        [L.rLinerTop * 0.90, L.muffinBaseY + L.linerH + 0.006 * S]
    ], 20);
    animGroup.add(makeMesh('muffin_liner_rim', linerRimGeo, matLiner));
    linerRimGeo.dispose();

    const crumbNeckGeo = makeLatheProfile([
        [0, L.muffinBaseY + L.linerH * 0.78],
        [L.rLinerTop * 0.92, L.muffinBaseY + L.linerH * 0.78],
        [L.rDome * 0.96, L.muffinBaseY + L.linerH + 0.022 * S],
        [L.rDome * 0.88, L.domeCenterY + L.domeH * 0.35],
        [0, L.domeCenterY + L.domeH * 0.42]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('muffin_inner_crumb', crumbNeckGeo, matCrumb)));
    crumbNeckGeo.dispose();

    const domeGeo = makeSmoothBlob(L.rDome, {
        wSeg: 18, hSeg: 14, amp: 0.06, freq: 2.5,
        scaleX: 1.0, scaleY: (L.domeH * 0.92) / L.rDome, scaleZ: 1.0, seed: 19
    });
    const domeMesh = markNamedPart(makeMesh('muffin_crown_dome', domeGeo, matCrust));
    domeMesh.position.set(0, L.domeCenterY, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const lobeAngles = [0.25, 1.82, 3.35, 4.92];
    for (let i = 0; i < lobeAngles.length; i++) {
        const a = lobeAngles[i];
        const lobeR = L.rDome * (0.50 + (i % 2) * 0.05);
        const lobeGeo = makeSmoothBlob(lobeR, {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8,
            scaleX: 1.06, scaleY: 0.76 * domeHeight, scaleZ: 0.96, seed: 41 + i * 7
        });
        const lobe = makeMesh(`muffin_crown_lobe_${i + 1}`, lobeGeo, i % 2 === 0 ? matCrust : matCrumb);
        lobe.position.set(
            Math.cos(a) * L.rDome * 0.40,
            L.domeCenterY + L.domeH * (0.28 + (i % 2) * 0.06),
            Math.sin(a) * L.rDome * 0.40
        );
        lobe.rotation.set((rand() - 0.5) * 0.10, a, (rand() - 0.5) * 0.10);
        animGroup.add(lobe);
        lobeGeo.dispose();
    }

    const glazeCapGeo = makeSmoothBlob(L.rDome * 0.68, {
        wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.1,
        scaleX: 1.04, scaleY: 0.34 * domeHeight, scaleZ: 0.98, seed: 73
    });
    const glazeCap = markNamedPart(makeMesh('muffin_glaze_cap', glazeCapGeo, matGlaze));
    glazeCap.position.set(0.004 * S, L.domeCenterY + L.domeH * 0.66, -0.004 * S);
    animGroup.add(glazeCap);
    glazeCapGeo.dispose();

    const dripSpecs = [
        [0.45, 0.18], [1.65, 0.26], [2.85, 0.14], [4.10, 0.24], [5.35, 0.16]
    ];
    for (let i = 0; i < dripSpecs.length; i++) {
        const [ang, endPhi] = dripSpecs[i];
        const pts = [];
        for (let k = 0; k <= 4; k++) {
            const t = k / 4;
            const phi = 1.18 * (1 - t) + endPhi * t;
            const [px, py, pz] = evalDomeSurface(ang + Math.sin(t * Math.PI) * 0.08, phi);
            const rScale = 0.98 + t * 0.03;
            pts.push([px * rScale, py + 0.003 * S, pz * rScale]);
        }
        const dripGeo = makeTaperedTube(pts, [0.018 * S, 0.015 * S, 0.013 * S, 0.015 * S, 0.011 * S], 8, 6);
        animGroup.add(makeMesh(`muffin_glaze_drip_${i + 1}`, dripGeo, matGlaze));
        dripGeo.dispose();
    }

    const toppingAngles = [
        [0.35, 0.52], [1.15, 0.78], [2.05, 0.44], [2.95, 0.68],
        [3.85, 0.48], [4.65, 0.76], [5.55, 0.42], [0.85, 1.08]
    ];
    const chocoBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.rTopping * 1.45, L.rTopping * 1.25, L.rTopping * 1.35, 0.004 * S, 1, 2.4)));
    const berryBaseGeo = makeSmoothBlob(L.rTopping, { wSeg: 8, hSeg: 6, amp: 0.07, freq: 2.2, scaleY: 0.88, seed: 88 });
    for (let i = 0; i < toppingAngles.length; i++) {
        const [ang, phi] = toppingAngles[i];
        const [px, py, pz] = evalDomeSurface(ang, phi);
        const topMesh = makeMesh(`muffin_topping_${i + 1}`, flavor === 'chocolate_chip' ? chocoBaseGeo : berryBaseGeo, matTopping);
        topMesh.position.set(px * 0.93, py - 0.004 * S, pz * 0.93);
        topMesh.rotation.set((rand() - 0.5) * 0.5, ang, (rand() - 0.5) * 0.5);
        topMesh.scale.setScalar(0.88 + (i % 3) * 0.12);
        animGroup.add(topMesh);
    }
    chocoBaseGeo.dispose();
    berryBaseGeo.dispose();

    const streuselGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 5, amp: 0.18, freq: 3.0, seed: 105 })));
    const streuselSpots = [
        [0.05, 0.88], [1.45, 0.95], [2.55, 0.84], [3.55, 0.92], [4.45, 0.82], [5.25, 0.96]
    ];
    for (let i = 0; i < streuselSpots.length; i++) {
        const [ang, phi] = streuselSpots[i];
        const [px, py, pz] = evalDomeSurface(ang, phi);
        const nugget = makeMesh(`muffin_streusel_${i + 1}`, streuselGeo, matStreusel);
        nugget.position.set(px * 0.95, py + 0.001 * S, pz * 0.95);
        nugget.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
        nugget.scale.setScalar(0.85 + (i % 3) * 0.18);
        animGroup.add(nugget);
    }
    streuselGeo.dispose();

    if (hasPlateAndGarnish) {
        const butterGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.052 * S, 0.006 * S, 2, 2.4);
        const butterMesh = markNamedPart(makeMesh('muffin_butter_pat', butterGeo, matButter));
        butterMesh.position.set(-0.018 * S, L.domePeakY - 0.006 * S, 0.016 * S);
        butterMesh.rotation.set(0.14, 0.42, -0.16);
        animGroup.add(butterMesh);
        butterGeo.dispose();

        const leafGeo = makeCurvedPatch(0.036 * S, 0.054 * S, 0.005 * S, 0.009 * S, 0.011 * S, { segX: 5, segY: 6, oval: 0.92 });
        for (const [idx, lx, lz, ry, rx] of [
            [1, -0.044 * S, 0.030 * S, -0.65, -0.42],
            [2, -0.022 * S, 0.048 * S, 0.38, -0.50]
        ]) {
            const leaf = makeMesh(`muffin_mint_leaf_${idx}`, leafGeo, matMint);
            leaf.position.set(lx, L.domePeakY - 0.008 * S, lz);
            leaf.rotation.set(rx, ry, (idx === 1 ? 0.24 : -0.20));
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const skewerPts = [
            [0.034 * S, L.domePeakY - 0.038 * S, -0.024 * S],
            [0.048 * S, L.domePeakY + 0.046 * S, -0.032 * S],
            [0.058 * S, L.domePeakY + 0.118 * S, -0.038 * S]
        ];
        const skewerGeo = makeTaperedTube(skewerPts, [0.0032 * S, 0.0038 * S, 0.0035 * S], 6, 6);
        animGroup.add(markNamedPart(makeMesh('muffin_flag_skewer', skewerGeo, matWoodPick)));
        skewerGeo.dispose();

        const flagGeo = makeRoundedBox(0.088 * S, 0.046 * S, 0.008 * S, 0.002 * S, 1, 2.2);
        const flagMesh = markNamedPart(makeMesh('muffin_flag_banner', flagGeo, matFlagCard));
        flagMesh.position.set(0.095 * S, L.domePeakY + 0.088 * S, -0.036 * S);
        flagMesh.rotation.set(0, -0.22, -0.11);
        animGroup.add(flagMesh);
        flagGeo.dispose();

        mountSurfaceDecal('muffin_flag_decal_front', flagMesh, flagDecalMat, [0.080 * S, 0.040 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: flagMesh
        });
        mountSurfaceDecal('muffin_flag_decal_back', flagMesh, flagDecalMat, [0.080 * S, 0.040 * S], {
            face: '-z', surfaceOffset: 0.0045, parent: flagMesh
        });

        const plateBerryGeo = makeSmoothBlob(L.rBerry, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleY: 0.90, seed: 131 });
        for (const [bi, bx, bz, bs] of [
            [1, 0.128 * S, 0.094 * S, 1.0],
            [2, 0.148 * S, 0.062 * S, 0.86]
        ]) {
            const pBerry = makeMesh(`muffin_plate_berry_${bi}`, plateBerryGeo, matTopping);
            pBerry.position.set(bx, L.plateDeckY + L.rBerry * 0.72 * bs, bz);
            pBerry.rotation.set(rand() * 0.4, rand() * Math.PI, rand() * 0.4);
            pBerry.scale.setScalar(bs);
            animGroup.add(pBerry);
        }
        plateBerryGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.muffinBaseY + L.linerH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_muffin_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}