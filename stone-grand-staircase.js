// Asset: stone_grand_staircase | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'stone_grand_staircase',
    name: 'Stone Grand Staircase',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'walkable_stairs', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['staircase', 'stone', 'grand', 'castle', 'medieval', 'palace', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_limestone', options: ['castle_limestone', 'obsidian_citadel', 'sandstone_palace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairWidth: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.2, step: 0.3 },
        stepCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 1 },
        hasCarpetRunner: { type: 'boolean', group: 'structure', default: true },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Limestone',
            values: { colorway: 'castle_limestone', accentColor: '', stairWidth: 3.2, stepCount: 8, hasCarpetRunner: true, hasBraziersAndBanner: true, nightMode: false }
        },
        compact_min: {
            label: 'Keep Entry Steps',
            values: { colorway: 'castle_limestone', accentColor: '', stairWidth: 2.4, stepCount: 6, hasCarpetRunner: false, hasBraziersAndBanner: false, nightMode: false }
        },
        grand_max: {
            label: 'Imperial Palace Ascent',
            values: { colorway: 'sandstone_palace', accentColor: '', stairWidth: 4.2, stepCount: 10, hasCarpetRunner: true, hasBraziersAndBanner: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Citadel',
            values: { colorway: 'obsidian_citadel', accentColor: '#FF9E2C', stairWidth: 3.5, stepCount: 8, hasCarpetRunner: true, hasBraziersAndBanner: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arcane Bare Stone',
            values: { colorway: 'obsidian_citadel', accentColor: '#00E5FF', stairWidth: 3.2, stepCount: 7, hasCarpetRunner: false, hasBraziersAndBanner: true, nightMode: false }
        }
    },
    relatedAssets: ['medieval_castle_gatehouse', 'royal_stone_balustrade_wall', 'castle_courtyard_fountain', 'gilded_throne_dais'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeFaceted, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_limestone', 'obsidian_citadel', 'sandstone_palace'], 'castle_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairWidth = clamp(options.stairWidth, 2.4, 4.2, 3.2);
    const stepCount = clampInt(options.stepCount, 6, 10, 8);
    const hasCarpetRunner = options.hasCarpetRunner !== undefined ? Boolean(options.hasCarpetRunner) : true;
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairWidth, stepCount, hasCarpetRunner, hasBraziersAndBanner, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        castle_limestone: {
            stone: '#8A919C', trim: '#A8B0BA', darkStone: '#5B626D',
            carpet: '#B52B3B', brass: '#D4A24C', iron: '#383E48', moss: '#4E9A44', glow: '#FF9E2C'
        },
        obsidian_citadel: {
            stone: '#4D5461', trim: '#6C7585', darkStone: '#323742',
            carpet: '#2E58B8', brass: '#C8A458', iron: '#2A2F38', moss: '#3B7854', glow: '#FF8A2B'
        },
        sandstone_palace: {
            stone: '#C9B18A', trim: '#E0CCA8', darkStone: '#8E7858',
            carpet: '#9C2746', brass: '#DFB04A', iron: '#443E38', moss: '#5C9846', glow: '#FFB43A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepRise = 0.26;
    const stepRun = 0.36;
    const flightH = stepCount * stepRise;
    const flightD = stepCount * stepRun;
    const landingD = 1.44;
    const apronD = 0.56;
    const cheekW = 0.42;
    const newelW = 0.56;
    const plinthH = 0.22;
    const baseY = plinthH - 0.02;
    const landingTopY = baseY + flightH;
    const totalCoreD = flightD + landingD;
    const zRear = -(totalCoreD * 0.5) - 0.10;
    const zLandingFront = zRear + landingD;
    const zFlightFront = zLandingFront + flightD;
    const plinthZ = (zRear + zFlightFront + apronD) * 0.5;
    const plinthW = stairWidth + cheekW * 2 + 0.92;
    const plinthD = (zFlightFront + apronD - zRear) + 0.58;
    const cheekCenterX = stairWidth * 0.5 + cheekW * 0.5 - 0.02;
    const newelCenterX = stairWidth * 0.5 + cheekW * 0.5;

    const L = strictLayout({
        stairWidth, stepCount, stepRise, stepRun,
        flightH, flightD, landingD, apronD,
        cheekW, newelW, plinthH, baseY, landingTopY,
        totalCoreD, zRear, zLandingFront, zFlightFront,
        plinthZ, plinthW, plinthD, cheekCenterX, newelCenterX,
        runnerW: stairWidth * 0.46,
        parapetH: 0.96,
        hasCarpetRunner, hasBraziersAndBanner
    });

    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stair_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_stair_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matCarpet = makeMat('mat_stair_carpet', 'cloth_accent', {
        color: pal.carpet, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMoss = makeMat('mat_stair_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matEmber = makeMat('mat_stair_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_dark_stone) matByName.mat_stair_dark_stone.color.set(p.darkStone);
        if (matByName.mat_stair_carpet) matByName.mat_stair_carpet.color.set(p.carpet);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_moss) matByName.mat_stair_moss.color.set(p.moss);
        if (matByName.mat_stair_ember) {
            matByName.mat_stair_ember.color.set(g);
            setDayEmissive(matByName.mat_stair_ember, g, 0.28);
            setNightEmissive(matByName.mat_stair_ember, g, 1.55);
        }
    });

    // 1. Base Plinth & Welcoming Apron
    const plinth = markNamedPart(makeMesh('stair_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07, 2, 2.45), matDarkStone));
    plinth.position.set(0, L.plinthH * 0.5, L.plinthZ);
    animGroup.add(plinth);

    const apronSlab = markNamedPart(makeMesh('stair_front_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.stairWidth + 0.52, 0.14, L.apronD + 0.16, 0.035, 2, 2.5)), matTrim));
    apronSlab.position.set(0, L.baseY + 0.06, L.zFlightFront + L.apronD * 0.5 - 0.02);
    animGroup.add(apronSlab);

    // 2. Solid Stepped Masonry Core (Single Extruded Profile, Zero Stacked Z-Fighting)
    const corePts = [
        [L.zRear, L.baseY],
        [L.zRear, L.landingTopY - 0.06],
        [L.zLandingFront, L.landingTopY - 0.06]
    ];
    for (let i = L.stepCount - 1; i >= 0; i--) {
        const sFrontZ = L.zFlightFront - i * L.stepRun;
        const sTopY = L.baseY + (i + 1) * L.stepRise - 0.055;
        const sBotY = L.baseY + i * L.stepRise - 0.055;
        corePts.push([sFrontZ - 0.02, sTopY]);
        if (i > 0) {
            corePts.push([sFrontZ - 0.02, sBotY]);
        }
    }
    corePts.push([L.zFlightFront - 0.02, L.baseY]);
    const stairCore = markNamedPart(makeMesh('stair_masonry_core', makeBeveledExtrude(corePts, L.stairWidth - 0.02, 0.015, { axis: 'x', cornerRadius: 0.012 }), matStone));
    stairCore.position.set(0, 0, 0);
    animGroup.add(stairCore);

    // 3. Upper Landing Slab & Individual Bullnose Stone Treads
    const landingSlab = markNamedPart(makeMesh('stair_upper_landing', bakeConvexEdgeHighlight(makeRoundedBox(L.stairWidth + 0.08, 0.12, L.landingD + 0.08, 0.028, 2, 2.5)), matTrim));
    landingSlab.position.set(0, L.landingTopY - 0.04, L.zRear + L.landingD * 0.5 + 0.01);
    animGroup.add(landingSlab);

    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stairWidth + 0.04, 0.088, L.stepRun + 0.055, 0.024, 2, 2.5));
    for (let i = 0; i < L.stepCount; i++) {
        const sTopY = L.baseY + (i + 1) * L.stepRise;
        const sMidZ = L.zFlightFront - (i + 0.5) * L.stepRun + 0.012;
        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matTrim);
        tread.position.set(0, sTopY - 0.044, sMidZ);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    // 4. Flanking Sloped Stone Cheek Walls / Stringers & Quoins
    const cheekPts = [
        [L.zRear, L.baseY],
        [L.zRear, L.landingTopY + 0.22],
        [L.zLandingFront + 0.06, L.landingTopY + 0.22],
        [L.zFlightFront + 0.12, L.baseY + L.stepRise + 0.22],
        [L.zFlightFront + 0.12, L.baseY]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.022, { axis: 'x', cornerRadius: 0.02 }));
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.24, 0.34, 0.018, 1, 2.5));
    let rightCheekMesh = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`stair_cheek_${tag}`, cheekGeo, matStone));
        cheek.position.set(sgn * L.cheekCenterX, 0, 0);
        animGroup.add(cheek);
        if (sgn < 0) rightCheekMesh = cheek;

        // Protruding Ashlar Quoins along outer cheek face
        for (let q = 0; q < 3; q++) {
            const qy = L.baseY + 0.34 + q * 0.42;
            const qz = L.zRear + 0.34 + (q % 2) * 0.10;
            if (qy < L.landingTopY - 0.12) {
                const quoin = makeMesh(`cheek_quoin_${tag}_${q + 1}`, quoinGeo, matTrim);
                quoin.position.set(sgn * (L.cheekCenterX + L.cheekW * 0.5 + 0.016), qy, qz);
                quoin.rotation.z = (rand() - 0.5) * 0.04;
                animGroup.add(quoin);
            }
        }
    }
    cheekGeo.dispose();
    quoinGeo.dispose();

    // 5. Six Stepped Carved Newel Pedestals (Front Bottom, Top-of-Flight, Back Landing)
    const newelSpecs = [
        { tag: 'fl', sgn: 1, z: L.zFlightFront + 0.24, topY: L.baseY + 1.24 },
        { tag: 'fr', sgn: -1, z: L.zFlightFront + 0.24, topY: L.baseY + 1.24 },
        { tag: 'ml', sgn: 1, z: L.zLandingFront, topY: L.landingTopY + L.parapetH + 0.14 },
        { tag: 'mr', sgn: -1, z: L.zLandingFront, topY: L.landingTopY + L.parapetH + 0.14 },
        { tag: 'bl', sgn: 1, z: L.zRear + 0.20, topY: L.landingTopY + L.parapetH + 0.14 },
        { tag: 'br', sgn: -1, z: L.zRear + 0.20, topY: L.landingTopY + L.parapetH + 0.14 }
    ];
    const newelBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.14, 0.22, L.newelW + 0.14, 0.03, 2, 2.5));
    const newelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.12, 0.14, L.newelW + 0.12, 0.03, 2, 2.5));
    const newelFinialGeo = makeLatheProfile([
        [0, 0], [0.16, 0], [0.18, 0.04], [0.10, 0.08], [0.15, 0.16], [0.12, 0.24], [0.04, 0.29], [0, 0.30]
    ], 12);

    for (const ns of newelSpecs) {
        const nx = ns.sgn * L.newelCenterX;
        const shaftH = ns.topY - L.baseY - 0.12;
        const shaft = markNamedPart(makeMesh(`newel_post_${ns.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, shaftH, L.newelW, 0.032, 2, 2.5, 0.94)), matStone));
        shaft.position.set(nx, L.baseY + shaftH * 0.5, ns.z);

        const base = makeMesh(`newel_base_${ns.tag}`, newelBaseGeo, matDarkStone);
        base.position.set(nx, L.baseY + 0.11, ns.z);

        const cap = makeMesh(`newel_cap_${ns.tag}`, newelCapGeo, matTrim);
        cap.position.set(nx, ns.topY - 0.06, ns.z);
        animGroup.add(shaft, base, cap);

        // Add stone orb finials on newels that do not host braziers or the banner pole
        const hostsBrazier = L.hasBraziersAndBanner && (ns.tag === 'fl' || ns.tag === 'fr' || ns.tag === 'bl' || ns.tag === 'br');
        const hostsBanner = L.hasBraziersAndBanner && ns.tag === 'ml';
        if (!hostsBrazier && !hostsBanner) {
            const finial = makeMesh(`newel_finial_${ns.tag}`, newelFinialGeo, matTrim);
            finial.position.set(nx, ns.topY - 0.01, ns.z);
            animGroup.add(finial);
        }
    }
    newelBaseGeo.dispose();
    newelCapGeo.dispose();
    newelFinialGeo.dispose();

    // 6. Sloped Handrails, Upper Parapet Rails & Turned Stone Balusters
    const balusterH = 0.64;
    const balusterGeo = makeLatheProfile([
        [0, 0], [0.085, 0], [0.09, 0.06], [0.052, 0.14], [0.082, 0.30],
        [0.075, 0.44], [0.048, 0.54], [0.085, 0.60], [0.082, balusterH], [0, balusterH]
    ], 10);

    const railStartZ = L.zFlightFront + 0.08;
    const railEndZ = L.zLandingFront - 0.04;
    const railStartY = L.baseY + L.stepRise + 0.88;
    const railEndY = L.landingTopY + L.parapetH - 0.06;
    const railDz = railStartZ - railEndZ;
    const railDy = railEndY - railStartY;
    const railSlopeLen = Math.hypot(railDz, railDy) + 0.18;
    const railPitchX = Math.atan2(railDy, railDz);
    const slopedRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.13, railSlopeLen, 0.03, 2, 2.5));

    const sideLandingLen = Math.max(0.4, L.zLandingFront - (L.zRear + 0.20));
    const sideLandingRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.13, sideLandingLen, 0.03, 2, 2.5));
    const balusterCount = Math.max(4, Math.round(L.stepCount * 0.75));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.newelCenterX;

        const slopedRail = markNamedPart(makeMesh(`stair_handrail_${tag}`, slopedRailGeo, matTrim));
        slopedRail.position.set(rx, (railStartY + railEndY) * 0.5, (railStartZ + railEndZ) * 0.5);
        slopedRail.rotation.x = railPitchX;
        animGroup.add(slopedRail);

        // Flight balusters seated cleanly between cheek wall top and sloped handrail
        for (let b = 0; b < balusterCount; b++) {
            const t = (b + 0.5) / balusterCount;
            const bz = railStartZ - t * railDz;
            const bRailY = railStartY + t * railDy;
            const bBaseY = bRailY - balusterH + 0.02;
            const bal = makeMesh(`flight_baluster_${tag}_${b + 1}`, balusterGeo, matTrim);
            bal.position.set(rx, bBaseY, bz);
            animGroup.add(bal);
        }

        // Upper landing side parapet rail & 2 balusters
        const sideRail = makeMesh(`landing_rail_${tag}`, sideLandingRailGeo, matTrim);
        sideRail.position.set(rx, L.landingTopY + L.parapetH - 0.04, (L.zLandingFront + L.zRear + 0.20) * 0.5);
        animGroup.add(sideRail);

        for (const frac of [0.34, 0.66]) {
            const bz = L.zLandingFront - frac * sideLandingLen;
            const bal = makeMesh(`landing_baluster_${tag}_${frac > 0.5 ? 2 : 1}`, balusterGeo, matTrim);
            bal.position.set(rx, L.landingTopY + L.parapetH - balusterH - 0.04, bz);
            animGroup.add(bal);
        }
    }
    slopedRailGeo.dispose();
    sideLandingRailGeo.dispose();
    balusterGeo.dispose();

    // 7. Back-3/4 Undercroft Recessed Archway, Iron Grille & Heraldic Decals
    const archW = Math.min(L.stairWidth * 0.62, 2.20);
    const archH = Math.max(0.95, L.flightH - 0.42);
    const undercroftArch = markNamedPart(makeMesh('stair_undercroft_arch', makeRecessedPanel(archW, archH, 0.28, 0.14, 0.18, 0.022, { face: '-z' }), matDarkStone));
    undercroftArch.position.set(0, L.baseY + archH * 0.5, L.zRear - 0.08);
    animGroup.add(undercroftArch);

    const barCount = 5;
    for (let k = 0; k < barCount; k++) {
        const bx = -archW * 0.34 + (k / (barCount - 1)) * (archW * 0.68);
        makeStrutBetween(
            `undercroft_grille_bar_${k + 1}`,
            [bx, L.baseY + 0.08, L.zRear - 0.12],
            [bx, L.baseY + archH - 0.08, L.zRear - 0.12],
            0.022, matIron, { parent: animGroup, embed: 0.02 }
        );
    }
    makeStrutBetween(
        'undercroft_grille_crossbar',
        [-archW * 0.40, L.baseY + archH * 0.5, L.zRear - 0.12],
        [archW * 0.40, L.baseY + archH * 0.5, L.zRear - 0.12],
        0.024, matIron, { parent: animGroup, embed: 0.02 }
    );

    const keystonePlaque = makeMesh('undercroft_keystone_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.36, 0.14, 0.024, 2, 2.5)), matTrim);
    keystonePlaque.position.set(0, L.baseY + archH + 0.10, L.zRear - 0.14);
    animGroup.add(keystonePlaque);

    const heraldryMat = makeCanvasDecal('mat_stair_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.darkStone, primaryColor: pal.brass, accentColor: pal.carpet
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });

    mountSurfaceDecal('rear_keystone_crest', keystonePlaque, heraldryMat, [0.30, 0.26], {
        face: '-z', surfaceOffset: 0.008, parent: animGroup
    });

    if (rightCheekMesh) {
        const sideMedallion = makeMesh('cheek_crest_medallion', bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.52, 0.52, 0.024, 2, 2.5)), matTrim);
        sideMedallion.position.set(-(L.cheekCenterX + L.cheekW * 0.5 + 0.02), L.baseY + Math.min(1.05, L.flightH * 0.58), L.zLandingFront - 0.18);
        animGroup.add(sideMedallion);
        mountSurfaceDecal('side_cheek_crest', sideMedallion, heraldryMat, [0.38, 0.38], {
            face: '-x', surfaceOffset: 0.008, parent: animGroup
        });
    }

    // 8. Optional Royal Carpet Runner & Brass Stair Rods (Structure Knob 1)
    if (L.hasCarpetRunner) {
        const runnerLanding = markNamedPart(makeMesh('carpet_runner_landing', makeRoundedBox(L.runnerW, 0.024, L.landingD - 0.14, 0.008, 1, 2.5), matCarpet));
        runnerLanding.position.set(0, L.landingTopY + 0.026, L.zRear + L.landingD * 0.5 + 0.05);
        animGroup.add(runnerLanding);

        const rTreadGeo = makeRoundedBox(L.runnerW, 0.022, L.stepRun + 0.04, 0.007, 1, 2.5);
        const rRiserGeo = makeRoundedBox(L.runnerW, L.stepRise + 0.02, 0.022, 0.006, 1, 2.5);
        const rRod = 0.015;
        const rodFinialGeo = makeSmoothBlob(0.028, { wSeg: 8, hSeg: 6, amp: 0.02 });

        for (let i = 0; i < L.stepCount; i++) {
            const sTopY = L.baseY + (i + 1) * L.stepRise;
            const sFrontZ = L.zFlightFront - i * L.stepRun;
            const sBackZ = sFrontZ - L.stepRun;

            const rt = makeMesh(`carpet_tread_${i + 1}`, rTreadGeo, matCarpet);
            rt.position.set(0, sTopY + 0.011, (sFrontZ + sBackZ) * 0.5 + 0.016);

            const rr = makeMesh(`carpet_riser_${i + 1}`, rRiserGeo, matCarpet);
            rr.position.set(0, sTopY - L.stepRise * 0.5, sFrontZ + 0.018);
            animGroup.add(rt, rr);

            // Brass stair rod + finials tucked into each tread-riser crease
            const rodY = sTopY + 0.020;
            const rodZ = sBackZ + 0.036;
            makeStrutBetween(`stair_rod_${i + 1}`, [-L.runnerW * 0.54, rodY, rodZ], [L.runnerW * 0.54, rodY, rodZ], rRod, matBrass, { parent: animGroup, embed: 0.0 });
            for (const fx of [-L.runnerW * 0.55, L.runnerW * 0.55]) {
                const fin = makeMesh(`stair_rod_finial_${i + 1}_${fx > 0 ? 'l' : 'r'}`, rodFinialGeo, matBrass);
                fin.position.set(fx, rodY, rodZ);
                animGroup.add(fin);
            }
        }
        rTreadGeo.dispose();
        rRiserGeo.dispose();
        rodFinialGeo.dispose();
    }

    // 9. Optional Corner Braziers & Hero Asymmetric Heraldic Banner (Structure Knob 2)
    if (L.hasBraziersAndBanner) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.14, 0], [0.16, 0.05], [0.10, 0.10], [0.22, 0.22], [0.26, 0.30], [0.22, 0.31], [0.16, 0.22], [0, 0.18]
        ], 12);
        const emberGeo = makeFaceted(makeSmoothBlob(0.14, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 }));
        const brazierCoords = [
            { tag: 'fl', x: L.newelCenterX, y: L.baseY + 1.24, z: L.zFlightFront + 0.24 },
            { tag: 'fr', x: -L.newelCenterX, y: L.baseY + 1.24, z: L.zFlightFront + 0.24 },
            { tag: 'bl', x: L.newelCenterX, y: L.landingTopY + L.parapetH + 0.14, z: L.zRear + 0.20 },
            { tag: 'br', x: -L.newelCenterX, y: L.landingTopY + L.parapetH + 0.14, z: L.zRear + 0.20 }
        ];

        for (const bc of brazierCoords) {
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${bc.tag}`, bowlGeo, matIron));
            bowl.position.set(bc.x, bc.y - 0.018, bc.z);
            const ring = makeMesh(`brazier_rim_${bc.tag}`, makeLatheProfile([
                [0.21, 0], [0.27, 0], [0.27, 0.04], [0.21, 0.04], [0.21, 0]
            ], 12), matBrass);
            ring.position.set(bc.x, bc.y + 0.25, bc.z);
            const ember = markNamedPart(makeMesh(`brazier_flame_${bc.tag}`, emberGeo, matEmber, false));
            ember.position.set(bc.x, bc.y + 0.28, bc.z);
            animGroup.add(bowl, ring, ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();

        // Hero Asymmetric Focal Accent: Left Upper Newel Heraldic Banner Standard
        const poleX = L.newelCenterX;
        const poleZ = L.zLandingFront;
        const poleBaseY = L.landingTopY + L.parapetH + 0.10;
        const poleTopY = poleBaseY + 1.95;
        makeStrutBetween('banner_standard_pole', [poleX, poleBaseY, poleZ], [poleX, poleTopY, poleZ], 0.036, matIron, { parent: animGroup, embed: 0.04 });

        const spearGeo = makeLatheProfile([
            [0, 0], [0.055, 0.02], [0.075, 0.10], [0.035, 0.22], [0, 0.30]
        ], 8);
        const spear = makeMesh('banner_spear_finial', spearGeo, matBrass);
        spear.position.set(poleX, poleTopY - 0.02, poleZ);
        animGroup.add(spear);
        spearGeo.dispose();

        const barY = poleTopY - 0.22;
        makeStrutBetween('banner_crossbar', [poleX, barY, poleZ - 0.04], [poleX, barY, poleZ + 0.72], 0.024, matBrass, { parent: animGroup, embed: 0.02 });

        const bannerCloth = markNamedPart(makeMesh('hero_heraldic_banner', makeSubdividedSheet(0.56, 1.05, 0.024, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.82,
            curveZ: 0.04, pleatAmp: 0.018, pleatCount: 3, centered: false
        }), matCarpet));
        bannerCloth.position.set(poleX, barY - 0.02, poleZ + 0.36);
        bannerCloth.rotation.y = Math.PI * 0.5;
        animGroup.add(bannerCloth);
    }

    // 10. Stylized Corner Moss Tufts (Clamped Strictly Inside Plinth Bounds)
    const tuftGeo = makeSmoothBlob(0.24, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.76, scaleZ: 1.1 });
    const tuftX = Math.min(L.plinthW * 0.5 - 0.34, L.newelCenterX + 0.36);
    const tuftZ = Math.min(L.plinthZ + L.plinthD * 0.5 - 0.32, L.zFlightFront + 0.52);
    for (const sgn of [-1, 1]) {
        const tuft = makeMesh(`stair_corner_tuft_${sgn > 0 ? 'l' : 'r'}`, tuftGeo, matMoss);
        tuft.position.set(sgn * tuftX, L.plinthH + 0.10, tuftZ);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 11. Standard Sockets & Analytical Colliders (OBB Ramp + Landing + Plinth)
    addSocket('front_entry', animGroup, [0, L.plinthH, L.zFlightFront + L.apronD + 0.12], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.landingTopY + 0.03, L.zRear + L.landingD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_stair_plinth', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.plinthH * 0.5, L.plinthZ],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5]
    });
    addCollider({
        name: 'col_stair_landing', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.baseY + L.flightH * 0.5, L.zRear + L.landingD * 0.5],
        halfExtents: [(L.stairWidth + L.cheekW * 2) * 0.5, L.flightH * 0.5, L.landingD * 0.5]
    });
    const rampAngle = Math.atan2(L.flightH, L.flightD);
    addCollider({
        name: 'col_stair_ramp', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.baseY + L.flightH * 0.5 - 0.14, L.zLandingFront + L.flightD * 0.5],
        rot: [rampAngle, 0, 0],
        halfExtents: [(L.stairWidth + L.cheekW * 2) * 0.5, 0.22, Math.hypot(L.flightD, L.flightH) * 0.5]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}