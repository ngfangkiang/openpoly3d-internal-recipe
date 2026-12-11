// Asset: fantasy_elven_statue | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Monumental Vinyl-Chibi Elven Guardian Statue with crescent starlight staff, filigree plinth, and optional halo arch & braziers.

export const meta = {
    id: 'fantasy_elven_statue',
    name: 'Fantasy Elven Guardian Statue',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_shrine', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['statue', 'elven', 'fantasy', 'monument', 'shrine', 'magic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moon_marble', options: ['moon_marble', 'moss_jade', 'gilded_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthWidth: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        statueHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        hasBraziersAndArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moon Marble Guardian', values: { colorway: 'moon_marble', accentColor: '', plinthWidth: 3.2, statueHeight: 1.0, hasBraziersAndArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forest Wayside Shrine', values: { colorway: 'moss_jade', accentColor: '', plinthWidth: 2.8, statueHeight: 0.88, hasBraziersAndArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Monument', values: { colorway: 'gilded_ivory', accentColor: '', plinthWidth: 3.8, statueHeight: 1.15, hasBraziersAndArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Vigil Shrine', values: { colorway: 'moon_marble', accentColor: '#00E5FF', plinthWidth: 3.4, statueHeight: 1.05, hasBraziersAndArch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Pedestal Sentinel', values: { colorway: 'gilded_ivory', accentColor: '#FF9E2C', plinthWidth: 3.4, statueHeight: 1.05, hasBraziersAndArch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['fantasy_elven_archway', 'fantasy_elven_lantern_post', 'fantasy_elven_fountain', 'fantasy_elven_tree_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeSubdividedSheet, makeCurvedPatch,
        makeVinylHead, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moon_marble', 'moss_jade', 'gilded_ivory'], 'moon_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthWidth = clamp(options.plinthWidth, 2.8, 3.8, 3.2);
    const statueHeight = clamp(options.statueHeight, 0.88, 1.15, 1.0);
    const hasBraziersAndArch = options.hasBraziersAndArch !== undefined ? Boolean(options.hasBraziersAndArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plinthWidth, statueHeight, hasBraziersAndArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moon_marble: { marble: '#E8ECF2', base: '#6E7A8A', gold: '#D8B05C', moss: '#4A8F58', glow: '#00E5FF', pool: '#5FC9E8' },
        moss_jade: { marble: '#CBD9CF', base: '#55655E', gold: '#C7A254', moss: '#3E8547', glow: '#64FFDA', pool: '#48B8A0' },
        gilded_ivory: { marble: '#F2EAD9', base: '#7B7368', gold: '#E2B44F', moss: '#5A9448', glow: '#FFAE42', pool: '#7CC6DF' }
    };
    const pal = PALETTES[colorway] || PALETTES.moon_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = S * statueHeight;
    const L = strictLayout({
        S, H,
        plinthW: plinthWidth * S,
        plinthD: (plinthWidth * 0.94) * S,
        plinthH1: 0.34 * S,
        plinthW2: (plinthWidth * 0.76) * S,
        plinthD2: (plinthWidth * 0.72) * S,
        plinthH2: 0.42 * S,
        pedestalH: 1.08 * S,
        rPedestalBase: 0.78 * S,
        rPedestalTop: 0.68 * S,
        robeH: 1.56 * H,
        rRobeBot: 0.56 * H,
        rRobeWaist: 0.28 * H,
        torsoH: 0.78 * H,
        torsoW: 0.64 * H,
        torsoD: 0.42 * H,
        headH: 0.56 * H,
        archSpanHalf: (plinthWidth * 0.34) * S,
        archPeakH: 4.35 * H,
        rStaff: 0.042 * H
    });

    const matMarble = makeMat('mat_elven_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBaseStone = makeMat('mat_elven_base_stone', 'stone_mineral', {
        color: pal.base, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_elven_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_elven_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matPool = makeMat('mat_elven_pool', 'glass_clear', {
        color: pal.pool, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_elven_starlight', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moon_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_marble) matByName.mat_elven_marble.color.set(p.marble);
        if (matByName.mat_elven_base_stone) matByName.mat_elven_base_stone.color.set(p.base);
        if (matByName.mat_elven_gold) matByName.mat_elven_gold.color.set(p.gold);
        if (matByName.mat_elven_moss) matByName.mat_elven_moss.color.set(p.moss);
        if (matByName.mat_elven_pool) matByName.mat_elven_pool.color.set(p.pool);
        if (matByName.mat_elven_starlight) {
            matByName.mat_elven_starlight.color.set(g);
            setDayEmissive(matByName.mat_elven_starlight, g, 0.35);
            setNightEmissive(matByName.mat_elven_starlight, g, 1.65);
        }
    });

    // --- 1. Stepped Plinth, Approach Steps & Recessed Filigree Plaque ---
    const plinthBase = markNamedPart(makeMesh('elven_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.08 * S, 2, 2.45)), matBaseStone));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const stepFront = makeMesh('elven_plinth_front_step', makeRoundedBox(L.plinthW * 0.44, L.plinthH1 * 0.55, 0.42 * S, 0.04 * S, 2, 2.5), matMarble);
    stepFront.position.set(0, L.plinthH1 * 0.275, L.plinthD * 0.5 + 0.16 * S);
    animGroup.add(stepFront);

    const tier2Y = L.plinthH1 - 0.02 * S;
    const plinthTier2 = markNamedPart(makeMesh('elven_plinth_tier2', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.07 * S, 2, 2.45, 0.94)), matMarble));
    plinthTier2.position.set(0, tier2Y + L.plinthH2 * 0.5, 0);
    animGroup.add(plinthTier2);

    const tier2TopY = tier2Y + L.plinthH2;
    const tier2Trim = makeMesh('elven_tier2_gold_trim', makeRoundedBox(L.plinthW2 + 0.08 * S, 0.07 * S, L.plinthD2 + 0.08 * S, 0.025 * S, 2, 2.5), matGold);
    tier2Trim.position.set(0, tier2TopY - 0.03 * S, 0);
    animGroup.add(tier2Trim);

    const plaqueFrame = markNamedPart(makeMesh('elven_plaque_recess', makeRecessedPanel(0.92 * S, 0.30 * S, 0.14 * S, 0.05 * S, 0.07 * S, 0.015 * S), matGold));
    plaqueFrame.position.set(0, tier2Y + L.plinthH2 * 0.52, L.plinthD2 * 0.5 + 0.02 * S);
    animGroup.add(plaqueFrame);

    const matFiligree = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.base, primaryColor: pal.gold, accentColor: glowHex });
    }, {
        width: 512, height: 256, roughness: 0.36, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('elven_plaque_decal', plaqueFrame, matFiligree, [0.78 * S, 0.18 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.012 * S, parent: animGroup
    });

    const poolGeo = makeLatheProfile([
        [0, 0], [L.rPedestalBase + 0.24 * S, 0], [L.rPedestalBase + 0.24 * S, 0.04 * S], [0, 0.04 * S]
    ], 24);
    const poolRing = makeMesh('elven_mirror_pool', poolGeo, matPool, false);
    poolRing.position.set(0, tier2TopY + 0.004 * S, 0);
    animGroup.add(poolRing);
    poolGeo.dispose();

    // --- 2. Fluted Elven Pedestal Drum & Helical Vine ---
    const pedBaseY = tier2TopY - 0.02 * S;
    const pedProfile = [
        [0, 0],
        [L.rPedestalBase, 0],
        [L.rPedestalBase * 0.96, 0.14 * S],
        [L.rPedestalBase * 0.78, 0.24 * S],
        [L.rPedestalBase * 0.66, L.pedestalH * 0.50],
        [L.rPedestalTop * 0.88, L.pedestalH * 0.82],
        [L.rPedestalTop * 1.06, L.pedestalH * 0.92],
        [L.rPedestalTop, L.pedestalH],
        [0, L.pedestalH]
    ];
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, 16, null, 28));
    const pedestal = markNamedPart(makeMesh('elven_pedestal_drum', pedGeo, matMarble));
    pedestal.position.set(0, pedBaseY, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const pedTopY = pedBaseY + L.pedestalH;
    const pedCrownGeo = makeLatheProfile([
        [0, 0], [L.rPedestalTop * 1.08, 0], [L.rPedestalTop * 1.12, 0.045 * S], [L.rPedestalTop * 1.04, 0.09 * S], [0, 0.09 * S]
    ], 16);
    const pedCrown = makeMesh('elven_pedestal_crown', pedCrownGeo, matGold);
    pedCrown.position.set(0, pedTopY - 0.05 * S, 0);
    animGroup.add(pedCrown);
    pedCrownGeo.dispose();

    const vineGeo = wrapRibbonOnSurface((y, t) => {
        const rBase = L.rPedestalBase * (1 - 0.28 * Math.sin(t * Math.PI));
        return rBase * 0.86 + 0.025 * S;
    }, pedBaseY + 0.14 * S, pedTopY - 0.14 * S, {
        turns: 1.25, samples: 28, thickness: 0.055 * S, width: 0.09 * S, embed: 0.015 * S, startDeg: 35, profile: 'round'
    });
    const pedVine = markNamedPart(makeMesh('elven_pedestal_vine', vineGeo, matMoss));
    animGroup.add(pedVine);
    vineGeo.dispose();

    // --- 3. Sculpted Elven Guardian Statue (Primary -> Secondary -> Tertiary) ---
    const statueBaseY = pedTopY - 0.03 * S;
    const robeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rRobeBot * 1.04, 0],
        [L.rRobeBot, 0.18 * H],
        [L.rRobeBot * 0.78, L.robeH * 0.45],
        [L.rRobeWaist * 1.28, L.robeH * 0.78],
        [L.rRobeWaist, L.robeH],
        [0, L.robeH]
    ], 18, [1.0, 1.0, 0.88]));
    const robeMesh = markNamedPart(makeMesh('elven_statue_robe', robeGeo, matMarble));
    robeMesh.position.set(0, statueBaseY, 0);
    animGroup.add(robeMesh);
    robeGeo.dispose();

    const tabard = makeMesh('elven_statue_tabard', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * H, L.robeH * 0.92, 0.14 * H, 0.035 * H, 2, 2.5, 0.72)), matGold);
    tabard.position.set(0, statueBaseY + L.robeH * 0.48, L.rRobeBot * 0.62);
    tabard.rotation.x = -0.14;
    animGroup.add(tabard);

    const waistY = statueBaseY + L.robeH - 0.04 * H;
    const beltGeo = makeLatheProfile([
        [0, 0], [L.rRobeWaist * 1.16, 0], [L.rRobeWaist * 1.22, 0.06 * H], [L.rRobeWaist * 1.14, 0.13 * H], [0, 0.13 * H]
    ], 16, [1.0, 1.0, 0.92]);
    const waistBelt = markNamedPart(makeMesh('elven_waist_sash', beltGeo, matGold));
    waistBelt.position.set(0, waistY - 0.04 * H, 0);
    animGroup.add(waistBelt);
    beltGeo.dispose();

    const beltGem = makeMesh('elven_waist_brooch', makeFaceted(new THREE.OctahedronGeometry(0.085 * H, 0)), matGlow, false);
    beltGem.position.set(0, waistY + 0.03 * H, L.rRobeWaist * 1.12);
    animGroup.add(beltGem);

    const torso = markNamedPart(makeMesh('elven_statue_torso', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.09 * H, 2, 2.45, 1.12)), matMarble));
    torso.position.set(0, waistY + L.torsoH * 0.5, 0);
    animGroup.add(torso);

    const shoulderY = waistY + L.torsoH;
    const mantleGeo = makeLatheProfile([
        [0, 0], [L.torsoW * 0.56, 0], [L.torsoW * 0.62, 0.06 * H], [L.torsoW * 0.42, 0.15 * H], [0, 0.15 * H]
    ], 16, [1.0, 1.0, 0.78]);
    const mantle = makeMesh('elven_shoulder_mantle', mantleGeo, matGold);
    mantle.position.set(0, shoulderY - 0.08 * H, 0);
    animGroup.add(mantle);
    mantleGeo.dispose();

    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.32 * H, 0.24 * H, 0.055 * H, 1.8, 1.2, { segX: 8, segY: 6, oval: 0.75 }));
    for (const sgn of [-1, 1]) {
        const pauldron = makeMesh(`elven_pauldron_${sgn > 0 ? 'l' : 'r'}`, pauldronGeo, matGold);
        pauldron.position.set(sgn * (L.torsoW * 0.52), shoulderY - 0.03 * H, 0);
        pauldron.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.35);
        animGroup.add(pauldron);
    }
    pauldronGeo.dispose();

    const cloakGeo = makeSubdividedSheet(0.76 * H, 1.85 * H, 0.055 * H, {
        segX: 8, segY: 10, topWidthRatio: 0.76, bottomWidthRatio: 1.28,
        curveZ: -0.22 * H, slopeZ: -0.18 * H, wrapCurvX: 0.85, pleatAmp: 0.038 * H, pleatCount: 4, centered: false
    });
    const backCloak = markNamedPart(makeMesh('elven_statue_cloak', cloakGeo, matMarble));
    backCloak.position.set(0, shoulderY - 0.04 * H, -L.torsoD * 0.44);
    animGroup.add(backCloak);
    cloakGeo.dispose();

    // --- 4. Head, Pointed Elven Ears, Flowing Hair & Crescent Tiara ---
    const neck = makeMesh('elven_statue_neck', makeLatheProfile([[0, 0], [0.13 * H, 0], [0.11 * H, 0.16 * H], [0, 0.16 * H]], 12), matMarble);
    neck.position.set(0, shoulderY + 0.02 * H, 0);
    animGroup.add(neck);

    const headCenterY = shoulderY + 0.14 * H + L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('elven_statue_head', makeVinylHead(L.headH, 16), matMarble));
    headMesh.position.set(0, headCenterY, 0.02 * H);
    animGroup.add(headMesh);

    const noseBridge = makeMesh('elven_statue_nose', makeRoundedBox(0.055 * H, 0.11 * H, 0.07 * H, 0.02 * H, 1, 2.4, 0.75), matMarble);
    noseBridge.position.set(0, headCenterY - 0.02 * H, 0.02 * H + L.headH * 0.44);
    animGroup.add(noseBridge);

    for (const sgn of [-1, 1]) {
        const earPts = [
            [sgn * L.headH * 0.38, headCenterY - 0.01 * H, 0.01 * H],
            [sgn * L.headH * 0.62, headCenterY + 0.06 * H, -0.05 * H],
            [sgn * L.headH * 0.84, headCenterY + 0.15 * H, -0.13 * H]
        ];
        const earGeo = makeTaperedTube(earPts, [0.058 * H, 0.036 * H, 0.010 * H], 8, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh(`elven_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matMarble)));
        earGeo.dispose();
    }

    const hairCrown = makeMesh('elven_hair_crown', makeSmoothBlob(L.headH * 0.50, { wSeg: 14, hSeg: 10, amp: 0.05, scaleX: 1.06, scaleY: 0.94, scaleZ: 1.08 }), matMarble);
    hairCrown.position.set(0, headCenterY + 0.06 * H, -0.03 * H);
    animGroup.add(hairCrown);

    const backHairPts = [
        [0, headCenterY + 0.05 * H, -L.headH * 0.36],
        [0, shoulderY - 0.05 * H, -L.torsoD * 0.58],
        [0, waistY + 0.12 * H, -L.torsoD * 0.70]
    ];
    const backHairGeo = makeTaperedTube(backHairPts, [0.22 * H, 0.25 * H, 0.14 * H], 10, 10, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, -1] });
    animGroup.add(makeMesh('elven_hair_back_tress', backHairGeo, matMarble));
    backHairGeo.dispose();

    const tiaraPts = [];
    for (let k = 0; k <= 8; k++) {
        const ang = (-0.58 + (k / 8) * 1.16) * Math.PI;
        const rTiara = L.headH * 0.48;
        tiaraPts.push([Math.sin(ang) * rTiara, headCenterY + L.headH * 0.19 + Math.cos(ang) * 0.045 * H, 0.02 * H + Math.cos(ang) * rTiara]);
    }
    const tiaraGeo = makeTaperedTube(tiaraPts, 0.024 * H, 12, 8);
    animGroup.add(markNamedPart(makeMesh('elven_tiara_circlet', tiaraGeo, matGold)));
    tiaraGeo.dispose();

    const tiaraGem = makeMesh('elven_tiara_gem', makeFaceted(new THREE.OctahedronGeometry(0.06 * H, 0)), matGlow, false);
    tiaraGem.position.set(0, headCenterY + L.headH * 0.25, 0.02 * H + L.headH * 0.49);
    animGroup.add(tiaraGem);

    // --- 5. Asymmetric Sculpted Arms, Moon-Orb & Crescent Starlight Staff ---
    const staffX = -0.54 * H;
    const staffZ = 0.26 * H;
    const armRightPts = [
        [-L.torsoW * 0.48, shoulderY - 0.10 * H, 0.02 * H],
        [-L.torsoW * 0.72, shoulderY - 0.36 * H, 0.14 * H],
        [staffX, shoulderY - 0.18 * H, staffZ]
    ];
    const armRightGeo = makeTaperedTube(armRightPts, [0.115 * H, 0.10 * H, 0.088 * H], 10, 10);
    animGroup.add(markNamedPart(makeMesh('elven_arm_right', armRightGeo, matMarble)));
    armRightGeo.dispose();

    const handRight = makeMesh('elven_hand_right', makeRoundedBox(0.14 * H, 0.14 * H, 0.15 * H, 0.045 * H, 2, 2.5), matMarble);
    handRight.position.set(staffX, shoulderY - 0.18 * H, staffZ);
    animGroup.add(handRight);

    const orbPos = [0.24 * H, waistY + L.torsoH * 0.42, L.torsoD * 0.68];
    const armLeftPts = [
        [L.torsoW * 0.48, shoulderY - 0.10 * H, 0.02 * H],
        [L.torsoW * 0.60, waistY + L.torsoH * 0.36, 0.18 * H],
        [orbPos[0] + 0.06 * H, orbPos[1] - 0.04 * H, orbPos[2] - 0.02 * H]
    ];
    const armLeftGeo = makeTaperedTube(armLeftPts, [0.115 * H, 0.10 * H, 0.085 * H], 10, 10);
    animGroup.add(markNamedPart(makeMesh('elven_arm_left', armLeftGeo, matMarble)));
    armLeftGeo.dispose();

    const handLeft = makeMesh('elven_hand_left', makeRoundedBox(0.14 * H, 0.12 * H, 0.14 * H, 0.04 * H, 2, 2.5), matMarble);
    handLeft.position.set(orbPos[0] + 0.03 * H, orbPos[1] - 0.06 * H, orbPos[2]);
    animGroup.add(handLeft);

    const moonOrb = markNamedPart(makeMesh('elven_hand_moon_orb', makeFaceted(new THREE.IcosahedronGeometry(0.115 * H, 1)), matGlow, false));
    moonOrb.position.set(orbPos[0], orbPos[1] + 0.05 * H, orbPos[2]);
    animGroup.add(moonOrb);

    const staffTopY = headCenterY + 0.78 * H;
    const staffShaftGeo = makeTaperedTube([
        [staffX, pedTopY - 0.04 * S, staffZ],
        [staffX, shoulderY, staffZ],
        [staffX, staffTopY, staffZ]
    ], [L.rStaff * 0.85, L.rStaff, L.rStaff * 1.15], 12, 10);
    animGroup.add(markNamedPart(makeMesh('elven_starlight_staff', staffShaftGeo, matGold)));
    staffShaftGeo.dispose();

    const crescentPts = [];
    for (let k = 0; k <= 10; k++) {
        const ang = (-0.68 + (k / 10) * 1.36) * Math.PI;
        crescentPts.push([
            staffX + Math.sin(ang) * 0.24 * H,
            staffTopY + 0.24 * H - Math.cos(ang) * 0.24 * H,
            staffZ
        ]);
    }
    const crescentGeo = makeTaperedTube(crescentPts, [0.016 * H, 0.042 * H, 0.054 * H, 0.042 * H, 0.016 * H], 14, 8);
    animGroup.add(markNamedPart(makeMesh('elven_staff_crescent', crescentGeo, matGold)));
    crescentGeo.dispose();

    const staffCrystalPos = [staffX, staffTopY + 0.25 * H, staffZ];
    const staffCrystal = markNamedPart(makeMesh('elven_staff_crystal', makeFaceted(new THREE.OctahedronGeometry(0.13 * H, 0)), matGlow, false));
    staffCrystal.scale.set(0.75, 1.35, 0.75);
    staffCrystal.position.set(staffCrystalPos[0], staffCrystalPos[1], staffCrystalPos[2]);
    animGroup.add(staffCrystal);
    makeStrutBetween('elven_staff_prong_l', [staffX - 0.14 * H, staffTopY + 0.06 * H, staffZ], staffCrystalPos, 0.016 * H, matGold, { parent: animGroup, embed: 0.02 * H });
    makeStrutBetween('elven_staff_prong_r', [staffX + 0.14 * H, staffTopY + 0.06 * H, staffZ], staffCrystalPos, 0.016 * H, matGold, { parent: animGroup, embed: 0.02 * H });

    // --- 6. Diorama Moss Tufts & Asymmetric Moonstone Crystal Cluster ---
    const mossGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15 });
    const mossCoords = [
        [-L.plinthW * 0.36, L.plinthH1 + 0.06 * S, L.plinthD * 0.32, 1.0],
        [L.plinthW * 0.34, L.plinthH1 + 0.06 * S, -L.plinthD * 0.30, 0.9],
        [-L.plinthW2 * 0.36, tier2TopY + 0.05 * S, -L.plinthD2 * 0.32, 0.85],
        [L.plinthW2 * 0.34, tier2TopY + 0.05 * S, L.plinthD2 * 0.30, 0.78]
    ];
    for (const [mi, [mx, my, mz, ms]] of mossCoords.entries()) {
        const tuft = makeMesh(`elven_moss_tuft_${mi + 1}`, mossGeo, matMoss);
        tuft.position.set(mx, my, mz);
        tuft.scale.setScalar(ms);
        tuft.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(tuft);
    }
    mossGeo.dispose();

    const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.02 * S, 0.12 * S, 0.62 * S, 6)));
    for (const [ci, cx, cz, sc, rx, rz] of [
        [1, L.plinthW * 0.35, -L.plinthD * 0.24, 1.0, -0.18, -0.22],
        [2, L.plinthW * 0.40, -L.plinthD * 0.16, 0.72, 0.15, -0.35],
        [3, L.plinthW * 0.28, -L.plinthD * 0.30, 0.64, -0.26, 0.14]
    ]) {
        const crys = makeMesh(`elven_moonstone_crystal_${ci}`, crysGeo, matGlow, false);
        crys.position.set(cx, L.plinthH1 + 0.22 * S * sc, cz);
        crys.scale.setScalar(sc);
        crys.rotation.set(rx, ci * 0.9, rz);
        animGroup.add(crys);
    }
    crysGeo.dispose();

    // --- 7. Optional Ornate Elven Halo Arch & Twin Plinth Braziers (Structure Knob) ---
    let apexY = headCenterY + L.headH * 0.56;
    if (hasBraziersAndArch) {
        const archZ = -L.plinthD2 * 0.32;
        const pierH = 1.65 * H;
        const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, pierH, 0.32 * S, 0.05 * S, 2, 2.5, 0.88));
        for (const sgn of [-1, 1]) {
            const pier = markNamedPart(makeMesh(`elven_arch_pier_${sgn > 0 ? 'l' : 'r'}`, pierGeo, matMarble));
            pier.position.set(sgn * L.archSpanHalf, tier2TopY + pierH * 0.5 - 0.03 * S, archZ);
            animGroup.add(pier);
            const cap = makeMesh(`elven_arch_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.40 * S, 0.12 * S, 0.40 * S, 0.03 * S, 1, 2.5), matGold);
            cap.position.set(sgn * L.archSpanHalf, tier2TopY + pierH - 0.02 * S, archZ);
            animGroup.add(cap);
        }
        pierGeo.dispose();

        const archBaseY = tier2TopY + pierH - 0.04 * S;
        const archPts = [];
        for (let k = 0; k <= 14; k++) {
            const u = k / 14;
            const ang = Math.PI * (1 - u);
            const ax = Math.cos(ang) * L.archSpanHalf;
            const ogeeBoost = Math.pow(Math.sin(ang), 2.4) * 0.45 * H;
            const ay = archBaseY + Math.sin(ang) * (L.archPeakH - archBaseY) + ogeeBoost;
            archPts.push([ax, ay, archZ]);
        }
        const archStoneGeo = makeTaperedTube(archPts, [0.14 * S, 0.12 * S, 0.11 * S, 0.12 * S, 0.14 * S], 22, 10, { profile: 'd_trim', normalHint: [0, 0, 1] });
        animGroup.add(markNamedPart(makeMesh('elven_halo_arch_stone', archStoneGeo, matMarble)));
        archStoneGeo.dispose();

        const archGoldPts = archPts.map(([x, y, z]) => [x * 0.91, y - 0.04 * S, z + 0.04 * S]);
        const archGoldGeo = makeTaperedTube(archGoldPts, 0.045 * S, 20, 8);
        animGroup.add(makeMesh('elven_halo_arch_filigree', archGoldGeo, matGold));
        archGoldGeo.dispose();

        const archTopY = archPts[7][1];
        apexY = archTopY + 0.34 * S;
        const keystone = makeMesh('elven_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.22 * S, 0.04 * S, 2, 2.5, 0.75)), matGold);
        keystone.position.set(0, archTopY + 0.04 * S, archZ);
        const apexGem = makeMesh('elven_arch_apex_crystal', makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0)), matGlow, false);
        apexGem.scale.set(0.75, 1.45, 0.75);
        apexGem.position.set(0, archTopY + 0.28 * S, archZ);
        animGroup.add(keystone, apexGem);

        const rBrazier = 0.22 * S;
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [rBrazier * 0.78, 0], [rBrazier * 0.48, 0.22 * S],
            [rBrazier * 0.42, 0.48 * S], [rBrazier * 1.15, 0.64 * S],
            [rBrazier * 1.05, 0.76 * S], [0, 0.72 * S]
        ], 14);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0));
        for (const [tag, xRatio] of [['l', 0.80], ['r', -0.80]]) {
            const brazier = markNamedPart(makeMesh(`elven_brazier_${tag}`, brazierBowlGeo, matGold));
            placeOnPlinth(brazier, plinthBase, { xRatio, zRatio: 0.78, margin: 0.16 * S, embed: 0.03 * S });
            animGroup.add(brazier);
            const flame = makeMesh(`elven_brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.scale.set(0.85, 1.45, 0.85);
            flame.position.set(brazier.position.x, brazier.position.y + 0.84 * S, brazier.position.z);
            animGroup.add(flame);
        }
        brazierBowlGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH1 * 0.55, L.plinthD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, apexY + 0.12 * S, hasBraziersAndArch ? -L.plinthD2 * 0.32 : 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthBase, plinthTier2], { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pedestal, robeMesh, torso, headMesh], { name: 'col_statue_hero', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}