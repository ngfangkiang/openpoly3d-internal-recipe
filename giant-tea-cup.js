// Asset: giant_tea_cup | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Giant Fairytale Tea Cup centerpiece on sculpted meadow plinth & saucer with ornate handle, treats & lantern arch.

export const meta = {
    id: 'giant_tea_cup',
    name: 'Giant Fairytale Tea Cup',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_centerpiece', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['teacup', 'giant', 'fairytale', 'candy', 'wonderland', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pastel_rose', options: ['pastel_rose', 'mint_wonderland', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSpoonAndTreats: { type: 'boolean', group: 'structure', default: true },
        hasLanternCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pastel Rose Hero',
            values: { colorway: 'pastel_rose', accentColor: '', cupWidth: 1.0, hasSpoonAndTreats: true, hasLanternCanopy: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Petite Mint Cup',
            values: { colorway: 'mint_wonderland', accentColor: '', cupWidth: 0.85, hasSpoonAndTreats: false, hasLanternCanopy: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Teacup',
            values: { colorway: 'royal_cobalt', accentColor: '', cupWidth: 1.2, hasSpoonAndTreats: true, hasLanternCanopy: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Lantern Lit Tea Party',
            values: { colorway: 'royal_cobalt', accentColor: '#FF9E2C', cupWidth: 1.05, hasSpoonAndTreats: true, hasLanternCanopy: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Wonderland Brew',
            values: { colorway: 'mint_wonderland', accentColor: '#FF3B6B', cupWidth: 1.1, hasSpoonAndTreats: true, hasLanternCanopy: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['fairytale_teapot_cottage', 'giant_macaron_bench', 'wonderland_pocket_watch_arch', 'candy_cane_lamppost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pastel_rose', 'mint_wonderland', 'royal_cobalt'], 'pastel_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupWidth = clamp(options.cupWidth, 0.85, 1.2, 1.0);
    const hasSpoonAndTreats = options.hasSpoonAndTreats !== undefined ? Boolean(options.hasSpoonAndTreats) : true;
    const hasLanternCanopy = options.hasLanternCanopy !== undefined ? Boolean(options.hasLanternCanopy) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cupWidth, hasSpoonAndTreats, hasLanternCanopy, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pastel_rose: {
            porcelain: '#FBE5EC', saucer: '#FFF6F0', stripe: '#E88DA8',
            tea: '#B85D1F', teaGlow: '#FF9E2C', macaron: '#F598B3',
            cream: '#FFF6E5', gold: '#DFB054', glow: '#FFAE42'
        },
        mint_wonderland: {
            porcelain: '#D8F3E8', saucer: '#F6FFF9', stripe: '#6BC2A3',
            tea: '#7E9E36', teaGlow: '#B7E85A', macaron: '#8AD9B8',
            cream: '#FFF8EB', gold: '#D8A94B', glow: '#FFE066'
        },
        royal_cobalt: {
            porcelain: '#2E5EA8', saucer: '#EDF3FA', stripe: '#6395E0',
            tea: '#A84B1B', teaGlow: '#FF9E2C', macaron: '#7AA3E8',
            cream: '#FFF4E0', gold: '#E5B857', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pastel_rose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const saucerBaseY = plinthH + 0.03 * S;
    const saucerH = 0.42 * S;
    const saucerDeckY = saucerBaseY + 0.16 * S;
    const saucerTopY = saucerBaseY + saucerH;
    const cupBaseY = saucerDeckY - 0.05 * S;
    const cupH = 2.05 * S;
    const cupTopY = cupBaseY + cupH;
    const wallThick = 0.14 * S;

    const L = strictLayout({
        S,
        cupWidth,
        plinthH,
        rPlinth: 2.38 * cupWidth * S,
        saucerBaseY,
        saucerH,
        saucerDeckY,
        saucerTopY,
        rSaucerFoot: 1.24 * cupWidth * S,
        rSaucerDeck: 1.66 * cupWidth * S,
        rSaucerOuter: 2.12 * cupWidth * S,
        cupBaseY,
        cupH,
        cupTopY,
        wallThick,
        rCupFoot: 0.82 * cupWidth * S,
        rCupBelly: 1.46 * cupWidth * S,
        rCupRim: 1.62 * cupWidth * S,
        teaY: cupBaseY + cupH * 0.78,
        rTea: (1.46 * cupWidth - 0.10) * S
    });

    const matPorcelain = makeMat('mat_teacup_porcelain', 'primary_surface', {
        color: pal.porcelain, roughness: 0.34, metalness: 0.05,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14, surfaceFinish: 'glossy',
        weathering: roleProfile.weatheringPreset
    });
    const matSaucer = makeMat('mat_teacup_saucer', 'secondary_trim', {
        color: pal.saucer, roughness: 0.36, metalness: 0.04,
        hdrClearcoat: 0.58, hdrClearcoatRoughness: 0.16, surfaceFinish: 'glossy'
    });
    const matStripe = makeMat('mat_teacup_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.38, metalness: 0.04,
        hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.18
    });
    const matGold = makeMat('mat_teacup_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTea = makeMat('mat_teacup_tea', 'glass_clear', {
        color: pal.tea, roughness: 0.10, metalness: 0.08,
        emissive: pal.teaGlow, emissiveIntensity: nightMode ? 0.36 : 0.04,
        dayEmissive: pal.teaGlow, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.teaGlow, nightEmissiveIntensity: 0.36
    });
    const matStone = makeMat('mat_teacup_stone', 'stone_mineral', {
        color: '#8B909B', roughness: 0.88, metalness: 0.02
    });
    const matGrass = makeMat('mat_teacup_grass', 'primary_surface', {
        color: '#5CB052', roughness: 0.82, metalness: 0.02
    });
    const matSugar = makeMat('mat_teacup_sugar', 'stone_mineral', {
        color: '#FFF9F0', roughness: 0.90, metalness: 0.02
    });
    const matMacaron = makeMat('mat_teacup_macaron', 'organic_skin', {
        color: pal.macaron, roughness: 0.52, metalness: 0.02
    });
    const matCream = makeMat('mat_teacup_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.48, metalness: 0.02
    });
    const matWafer = makeMat('mat_teacup_wafer', 'wood_natural', {
        color: '#C98A4B', roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matLemon = makeMat('mat_teacup_lemon', 'organic_skin', {
        color: '#F5D042', roughness: 0.42, metalness: 0.02
    });
    const matSteam = makeMat('mat_teacup_steam', 'glass_clear', {
        color: '#FFFDF8', roughness: 0.24, metalness: 0.02,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_teacup_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pastel_rose;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_teacup_porcelain) matByName.mat_teacup_porcelain.color.set(p.porcelain);
        if (matByName.mat_teacup_saucer) matByName.mat_teacup_saucer.color.set(p.saucer);
        if (matByName.mat_teacup_stripe) matByName.mat_teacup_stripe.color.set(p.stripe);
        if (matByName.mat_teacup_gold) matByName.mat_teacup_gold.color.set(p.gold);
        if (matByName.mat_teacup_macaron) matByName.mat_teacup_macaron.color.set(p.macaron);
        if (matByName.mat_teacup_cream) matByName.mat_teacup_cream.color.set(p.cream);
        if (matByName.mat_teacup_tea) {
            matByName.mat_teacup_tea.color.set(p.tea);
            setDayEmissive(matByName.mat_teacup_tea, p.teaGlow, 0.04);
            setNightEmissive(matByName.mat_teacup_tea, p.teaGlow, 0.36);
        }
        if (matByName.mat_teacup_lantern_glow) {
            matByName.mat_teacup_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_teacup_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_teacup_lantern_glow, g, 1.55);
        }
    });

    const latheSeg = lodSeg(36, 20);

    // 1. Meadow Stone Plinth & Turf Cap
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.01, L.plinthH * 0.32],
        [L.rPlinth * 0.97, L.plinthH * 0.84],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], latheSeg);
    const plinthMesh = markNamedPart(makeMesh('teacup_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const turfGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.89, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.87, L.plinthH + 0.04 * S],
        [L.rPlinth * 0.82, L.plinthH + 0.06 * S],
        [0, L.plinthH + 0.06 * S]
    ], latheSeg);
    const turfMesh = makeMesh('teacup_meadow_turf', turfGeo, matGrass);
    animGroup.add(turfMesh);

    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.32;
        const rBush = L.rPlinth * 0.78;
        const bush = makeMesh(`teacup_meadow_bush_${i + 1}`, bushGeo, matGrass);
        bush.position.set(Math.cos(ang) * rBush, L.plinthH + 0.12 * S, Math.sin(ang) * rBush);
        bush.rotation.y = ang + (rand() - 0.5) * 0.4;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 2. Giant Porcelain Saucer & Scalloped Rim Accents
    const saucerGeo = makeLatheProfile([
        [0, L.saucerBaseY],
        [L.rSaucerFoot, L.saucerBaseY],
        [L.rSaucerFoot * 1.05, L.saucerBaseY + 0.07 * S],
        [L.rSaucerDeck, L.saucerBaseY + 0.13 * S],
        [L.rSaucerOuter * 0.96, L.saucerTopY - 0.08 * S],
        [L.rSaucerOuter, L.saucerTopY - 0.02 * S],
        [L.rSaucerOuter - 0.04 * S, L.saucerTopY],
        [L.rSaucerOuter - 0.09 * S, L.saucerTopY - 0.02 * S],
        [L.rSaucerDeck * 0.96, L.saucerDeckY + 0.03 * S],
        [L.rCupFoot + 0.14 * S, L.saucerDeckY],
        [L.rCupFoot + 0.04 * S, L.saucerDeckY - 0.04 * S],
        [0, L.saucerDeckY - 0.04 * S]
    ], latheSeg);
    const saucerMesh = markNamedPart(makeMesh('teacup_saucer', saucerGeo, matSaucer));
    animGroup.add(saucerMesh);

    const saucerRimPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        saucerRimPts.push([Math.cos(a) * (L.rSaucerOuter - 0.02 * S), L.saucerTopY + 0.004 * S, Math.sin(a) * (L.rSaucerOuter - 0.02 * S)]);
    }
    const saucerGoldRim = makeMesh('teacup_saucer_gold_rim', makeTaperedTube(saucerRimPts, 0.032 * S, lodSeg(36, 20), 8, { closed: true }), matGold);
    animGroup.add(saucerGoldRim);

    const pearlGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rPearl = L.rSaucerOuter - 0.14 * S;
        const pearl = makeMesh(`saucer_pearl_${i + 1}`, pearlGeo, matStripe);
        pearl.position.set(Math.cos(a) * rPearl, L.saucerTopY - 0.035 * S, Math.sin(a) * rPearl);
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    // 3. Giant Porcelain Tea Cup Bowl (Thick-Walled Hollow Vessel)
    const cupGeo = makeLatheProfile([
        [0, L.cupBaseY],
        [L.rCupFoot, L.cupBaseY],
        [L.rCupFoot * 1.04, L.cupBaseY + 0.10 * S],
        [L.rCupFoot * 0.94, L.cupBaseY + 0.22 * S],
        [L.rCupBelly * 0.84, L.cupBaseY + 0.54 * S],
        [L.rCupBelly, L.cupBaseY + 1.06 * S],
        [L.rCupBelly * 1.01, L.cupBaseY + 1.48 * S],
        [L.rCupRim * 0.96, L.cupTopY - 0.22 * S],
        [L.rCupRim, L.cupTopY - 0.05 * S],
        [L.rCupRim - 0.03 * S, L.cupTopY],
        [L.rCupRim - L.wallThick * 0.65, L.cupTopY],
        [L.rCupRim - L.wallThick, L.cupTopY - 0.06 * S],
        [L.rCupBelly - L.wallThick, L.cupBaseY + 1.42 * S],
        [L.rCupBelly - L.wallThick * 1.05, L.cupBaseY + 1.05 * S],
        [L.rCupFoot * 0.72, L.cupBaseY + 0.34 * S],
        [0, L.cupBaseY + 0.28 * S]
    ], latheSeg);
    const cupMesh = markNamedPart(makeMesh('teacup_bowl', cupGeo, matPorcelain));
    animGroup.add(cupMesh);

    // Gilded Cup Rim & Foot Ring
    const cupRimPts = [];
    const cupFootPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        cupRimPts.push([Math.cos(a) * (L.rCupRim - 0.015 * S), L.cupTopY + 0.006 * S, Math.sin(a) * (L.rCupRim - 0.015 * S)]);
        cupFootPts.push([Math.cos(a) * (L.rCupFoot * 1.02), L.cupBaseY + 0.11 * S, Math.sin(a) * (L.rCupFoot * 1.02)]);
    }
    const cupRimGold = markNamedPart(makeMesh('teacup_rim_gold', makeTaperedTube(cupRimPts, 0.038 * S, lodSeg(36, 20), 8, { closed: true }), matGold));
    const cupFootGold = makeMesh('teacup_foot_gold', makeTaperedTube(cupFootPts, 0.032 * S, lodSeg(30, 18), 8, { closed: true }), matGold);
    animGroup.add(cupRimGold, cupFootGold);

    // Decorative Raised Fluted Ribs Around Cup Belly
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const ca = Math.cos(a), sa = Math.sin(a);
        const ribPts = [
            [ca * (L.rCupFoot * 0.92), L.cupBaseY + 0.24 * S, sa * (L.rCupFoot * 0.92)],
            [ca * (L.rCupBelly * 0.86), L.cupBaseY + 0.56 * S, sa * (L.rCupBelly * 0.86)],
            [ca * (L.rCupBelly * 1.005), L.cupBaseY + 1.06 * S, sa * (L.rCupBelly * 1.005)],
            [ca * (L.rCupBelly * 0.995), L.cupBaseY + 1.44 * S, sa * (L.rCupBelly * 0.995)]
        ];
        const rib = makeMesh(`teacup_belly_rib_${i + 1}`, makeTaperedTube(ribPts, [0.022 * S, 0.038 * S, 0.042 * S, 0.018 * S], 12, 6), matStripe);
        animGroup.add(rib);
    }

    // 4. Ornate Sweeping C-Scroll Handle (+X Hero Asymmetry)
    const handlePts = [
        [L.rCupRim * 0.88, L.cupTopY - 0.34 * S, 0],
        [L.rCupBelly + 0.52 * S, L.cupTopY - 0.14 * S, 0],
        [L.rCupBelly + 0.86 * S, L.cupBaseY + 1.38 * S, 0],
        [L.rCupBelly + 0.72 * S, L.cupBaseY + 0.86 * S, 0],
        [L.rCupBelly + 0.30 * S, L.cupBaseY + 0.54 * S, 0],
        [L.rCupBelly * 0.80, L.cupBaseY + 0.52 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.10 * S, 0.11 * S, 0.095 * S, 0.088 * S, 0.085 * S, 0.095 * S], lodSeg(24, 16), 10, {
        profile: 'ribbon', aspect: 1.55, normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh('teacup_handle', handleGeo, matPorcelain));
    animGroup.add(handleMesh);

    const handleCollarTop = makeMesh('handle_collar_top', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.7, scaleY: 1.15, scaleZ: 1.15 }), matGold);
    handleCollarTop.position.set(L.rCupRim * 0.96, L.cupTopY - 0.32 * S, 0);
    const handleCollarBot = makeMesh('handle_collar_bot', makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.7, scaleY: 1.1, scaleZ: 1.1 }), matGold);
    handleCollarBot.position.set(L.rCupBelly * 0.86, L.cupBaseY + 0.54 * S, 0);
    const handleThumbRest = makeMesh('handle_thumb_leaf', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.22 * S, 0.04 * S, 2, 2.4)), matGold);
    handleThumbRest.position.set(L.rCupBelly + 0.52 * S, L.cupTopY - 0.05 * S, 0);
    handleThumbRest.rotation.z = -0.35;
    animGroup.add(handleCollarTop, handleCollarBot, handleThumbRest);

    // 5. Steaming Tea Pool, Ripple Ring, Lemon Slice & Mint Leaves
    const teaGeo = makeLatheProfile([
        [0, L.teaY - 0.08 * S],
        [L.rTea, L.teaY - 0.08 * S],
        [L.rTea, L.teaY],
        [L.rTea * 0.62, L.teaY + 0.015 * S],
        [0, L.teaY + 0.02 * S]
    ], latheSeg);
    const teaMesh = markNamedPart(makeMesh('teacup_tea_surface', teaGeo, matTea));
    animGroup.add(teaMesh);

    const ripplePts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        ripplePts.push([Math.cos(a) * L.rTea * 0.55, L.teaY + 0.022 * S, Math.sin(a) * L.rTea * 0.55]);
    }
    const rippleMesh = makeMesh('teacup_tea_ripple', makeTaperedTube(ripplePts, 0.014 * S, 24, 6, { closed: true }), matCream);
    animGroup.add(rippleMesh);

    const lemonGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.36 * S, 0.04 * S], [0.34 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const lemonSlice = makeMesh('teacup_lemon_slice', lemonGeo, matLemon);
    lemonSlice.position.set(0.38 * S, L.teaY - 0.02 * S, 0.28 * S);
    lemonSlice.rotation.set(0.08, 0.4, -0.06);
    animGroup.add(lemonSlice);

    const mintGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.5, scaleY: 0.24, scaleZ: 0.85 });
    for (let i = 0; i < 3; i++) {
        const a = i * 2.1 + 0.4;
        const leaf = makeMesh(`teacup_mint_leaf_${i + 1}`, mintGeo, matGrass);
        leaf.position.set(0.24 * S + Math.cos(a) * 0.16 * S, L.teaY + 0.025 * S, 0.14 * S + Math.sin(a) * 0.16 * S);
        leaf.rotation.set(0.12, a, 0.08);
        animGroup.add(leaf);
    }
    mintGeo.dispose();

    // 6. Draped Tea Bag String & Fairytale Tag (-X Rim Counter-Balance)
    const stringPts = [
        [-L.rTea * 0.52, L.teaY - 0.02 * S, 0.12 * S],
        [-L.rCupRim * 0.90, L.cupTopY + 0.03 * S, 0.16 * S],
        [-L.rCupRim * 1.03, L.cupTopY - 0.06 * S, 0.18 * S],
        [-L.rCupBelly * 1.04, L.cupBaseY + 1.24 * S, 0.18 * S]
    ];
    const stringMesh = makeMesh('teacup_teabag_string', makeTaperedTube(stringPts, 0.016 * S, 16, 6), matCream);
    const tagMesh = markNamedPart(makeMesh('teacup_teabag_tag', makeRoundedBox(0.05 * S, 0.36 * S, 0.30 * S, 0.012 * S, 2, 2.5), matCream));
    tagMesh.position.set(-L.rCupBelly * 1.04, L.cupBaseY + 1.08 * S, 0.18 * S);
    tagMesh.rotation.z = 0.08;
    animGroup.add(stringMesh, tagMesh);

    // 7. 512px Porcelain Filigree Medallions (Front +Z & Back -Z for 4-View Polish)
    const medallionMat = makeCanvasDecal('mat_teacup_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.saucer, primaryColor: pal.gold, accentColor: pal.stripe
        });
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('teacup_front_medallion', cupMesh, medallionMat, [0.84 * S, 0.84 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.08 * S], surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('teacup_back_medallion', cupMesh, medallionMat, [0.84 * S, 0.84 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, 0.08 * S], surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    const tagDecalMat = makeCanvasDecal('mat_teacup_tag_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cream;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 74px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TEA', w * 0.5, h * 0.5, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.05 });
    mountSurfaceDecal('teacup_tag_label', tagMesh, tagDecalMat, [0.24 * S, 0.28 * S], {
        face: '-x', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Optional Giant Golden Teaspoon & Saucer Treats (Structure Knob 1)
    if (hasSpoonAndTreats) {
        const spoonPts = [
            [-0.22 * S, L.teaY - 0.14 * S, -0.18 * S],
            [-0.58 * S, L.cupTopY + 0.12 * S, -0.52 * S],
            [-0.98 * S, L.cupTopY + 0.76 * S, -0.88 * S]
        ];
        const spoonHandle = markNamedPart(makeMesh('teacup_golden_spoon', makeTaperedTube(spoonPts, [0.052 * S, 0.044 * S, 0.072 * S], 14, 8, {
            profile: 'ribbon', aspect: 1.6, normalHint: [0, 1, 0]
        }), matGold));
        const spoonBowl = makeMesh('teacup_spoon_bowl', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.15, scaleY: 0.35, scaleZ: 1.45 }), matGold);
        spoonBowl.position.set(-0.20 * S, L.teaY - 0.10 * S, -0.16 * S);
        spoonBowl.rotation.set(0.45, 0.65, -0.22);
        const spoonFinial = makeMesh('teacup_spoon_finial', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.35 }), matGold);
        spoonFinial.position.set(-1.00 * S, L.cupTopY + 0.78 * S, -0.90 * S);
        spoonFinial.rotation.set(0.65, 0.72, -0.35);
        animGroup.add(spoonHandle, spoonBowl, spoonFinial);

        // Stacked Sugar Cubes on Front-Right Saucer Shelf (Clamped inside saucer deck)
        const rShelf = (L.rCupFoot + L.rSaucerDeck) * 0.54;
        const sugarBaseX = rShelf * 0.72, sugarBaseZ = rShelf * 0.72;
        const sugarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.32 * S, 0.04 * S, 2, 2.4));
        const sugar1 = markNamedPart(makeMesh('saucer_sugar_cube_1', sugarGeo, matSugar));
        sugar1.position.set(sugarBaseX, L.saucerDeckY + 0.14 * S, sugarBaseZ);
        sugar1.rotation.y = 0.28 + (rand() - 0.5) * 0.08;
        const sugar2 = makeMesh('saucer_sugar_cube_2', sugarGeo, matSugar);
        sugar2.position.set(sugarBaseX + 0.03 * S, L.saucerDeckY + 0.41 * S, sugarBaseZ - 0.02 * S);
        sugar2.rotation.y = 0.74 + (rand() - 0.5) * 0.08;
        animGroup.add(sugar1, sugar2);
        sugarGeo.dispose();

        // French Macaron on Front-Left Saucer Shelf
        const macX = -rShelf * 0.68, macZ = rShelf * 0.74;
        const macShellGeo = makeSmoothBlob(0.26 * S, { wSeg: 12, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 0.38, scaleZ: 1.0 });
        const macBot = markNamedPart(makeMesh('saucer_macaron_bot', macShellGeo, matMacaron));
        macBot.position.set(macX, L.saucerDeckY + 0.09 * S, macZ);
        const macCream = makeMesh('saucer_macaron_cream', makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0 }), matCream);
        macCream.position.set(macX, L.saucerDeckY + 0.18 * S, macZ);
        const macTop = makeMesh('saucer_macaron_top', macShellGeo, matMacaron);
        macTop.position.set(macX, L.saucerDeckY + 0.26 * S, macZ);
        animGroup.add(macBot, macCream, macTop);
        macShellGeo.dispose();

        // Rolled Wafer Biscuit Resting on Saucer Shelf
        const waferPts = [
            [macX + 0.34 * S, L.saucerDeckY + 0.08 * S, macZ + 0.12 * S],
            [macX + 0.86 * S, L.saucerDeckY + 0.10 * S, macZ + 0.28 * S]
        ];
        const waferMesh = makeMesh('saucer_wafer_biscuit', makeTaperedTube(waferPts, 0.072 * S, 10, 10), matWafer);
        animGroup.add(waferMesh);
    }

    // 9. Optional Brass Fairytale Lantern Arch & Stylized Steam Puffs (Structure Knob 2)
    if (hasLanternCanopy) {
        const archBaseX = -L.rSaucerOuter * 0.66;
        const archBaseZ = -L.rSaucerOuter * 0.62;
        const archFoot = makeMesh('lantern_arch_foot', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 }), matGold);
        archFoot.position.set(archBaseX, L.saucerTopY - 0.04 * S, archBaseZ);
        animGroup.add(archFoot);

        const archPts = [
            [archBaseX, L.saucerTopY - 0.06 * S, archBaseZ],
            [archBaseX * 1.08, L.cupTopY + 0.15 * S, archBaseZ * 1.05],
            [archBaseX * 0.72, L.cupTopY + 1.18 * S, archBaseZ * 0.65],
            [-0.12 * S, L.cupTopY + 1.46 * S, -0.10 * S],
            [0.24 * S, L.cupTopY + 1.24 * S, 0.16 * S]
        ];
        const archMesh = markNamedPart(makeMesh('teacup_lantern_arch', makeTaperedTube(archPts, [0.075 * S, 0.062 * S, 0.052 * S, 0.044 * S, 0.036 * S], 22, 8), matGold));
        animGroup.add(archMesh);

        const lanternX = 0.24 * S, lanternZ = 0.16 * S;
        const lanternHangY = L.cupTopY + 1.24 * S;
        const lanternTopY = L.cupTopY + 0.96 * S;
        makeStrutBetween('lantern_hang_chain', [lanternX, lanternHangY, lanternZ], [lanternX, lanternTopY, lanternZ], 0.018 * S, matGold, { parent: animGroup, embed: 0.02 * S });

        const lanternCap = makeMesh('lantern_cap', makeLatheProfile([
            [0, 0], [0.26 * S, 0], [0.22 * S, 0.10 * S], [0.06 * S, 0.22 * S], [0, 0.24 * S]
        ], 12), matGold);
        lanternCap.position.set(lanternX, lanternTopY - 0.18 * S, lanternZ);
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 }), matLanternGlow, false));
        lanternCore.position.set(lanternX, lanternTopY - 0.36 * S, lanternZ);
        const lanternBase = makeMesh('lantern_base_finial', makeLatheProfile([
            [0, -0.16 * S], [0.06 * S, -0.06 * S], [0.20 * S, 0], [0, 0.02 * S]
        ], 12), matGold);
        lanternBase.position.set(lanternX, lanternTopY - 0.54 * S, lanternZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);

        // Rising Stylized Vinyl Steam Puffs
        for (const [si, sx, sy, sz, sr] of [
            [1, -0.18 * S, L.cupTopY + 0.28 * S, 0.22 * S, 0.22 * S],
            [2, 0.12 * S, L.cupTopY + 0.56 * S, -0.24 * S, 0.26 * S],
            [3, -0.28 * S, L.cupTopY + 0.86 * S, 0.04 * S, 0.19 * S]
        ]) {
            const puff = makeMesh(`teacup_steam_puff_${si}`, makeSmoothBlob(sr, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.1 }), matSteam, false);
            puff.position.set(sx, sy, sz);
            puff.userData.allowFloat = true;
            animGroup.add(puff);
        }
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.saucerTopY, L.rSaucerOuter * 0.76], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.cupTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('saucer_tray_slot', animGroup, [L.rCupBelly * 0.92, L.saucerDeckY, L.rCupBelly * 0.72], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthMesh, saucerMesh], { name: 'col_teacup_saucer_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cupMesh, handleMesh], { name: 'col_teacup_bowl', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}