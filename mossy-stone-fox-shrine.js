// Asset: mossy_stone_fox_shrine | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'mossy_stone_fox_shrine',
    name: 'Mossy Stone Fox Shrine',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shrine_exterior', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['shrine', 'fox', 'kitsune', 'inari', 'feudal_japan', 'mossy', 'stone', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_moss', options: ['weathered_moss', 'vermilion_inari', 'moonlit_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shrineWidth: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.1, step: 0.15 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_gabled', options: ['flared_gabled', 'pagoda_tiered'] },
        hasLanternAndTorii: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Weathered Forest Shrine',
            values: { colorway: 'weathered_moss', accentColor: '', shrineWidth: 2.6, roofStyle: 'flared_gabled', hasLanternAndTorii: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wayside Stone Hokora',
            values: { colorway: 'weathered_moss', accentColor: '', shrineWidth: 2.2, roofStyle: 'flared_gabled', hasLanternAndTorii: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Inari Pagoda Shrine',
            values: { colorway: 'vermilion_inari', accentColor: '', shrineWidth: 3.1, roofStyle: 'pagoda_tiered', hasLanternAndTorii: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Lantern Vigil',
            values: { colorway: 'moonlit_jade', accentColor: '#FF9E2C', shrineWidth: 2.6, roofStyle: 'pagoda_tiered', hasLanternAndTorii: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pagoda Sanctuary Alone',
            values: { colorway: 'vermilion_inari', accentColor: '#FF3B6B', shrineWidth: 2.8, roofStyle: 'pagoda_tiered', hasLanternAndTorii: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stone_toro_lantern', 'vermilion_torii_gate', 'wooden_ema_prayer_board', 'mossy_kitsune_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeCreatureHeadLoft, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_moss', 'vermilion_inari', 'moonlit_jade'], 'weathered_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shrineWidth = clamp(options.shrineWidth, 2.2, 3.1, 2.6);
    const roofStyle = pick(options.roofStyle, ['flared_gabled', 'pagoda_tiered'], 'flared_gabled');
    const hasLanternAndTorii = options.hasLanternAndTorii !== undefined ? Boolean(options.hasLanternAndTorii) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shrineWidth, roofStyle, hasLanternAndTorii, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_moss: {
            stone: '#7C858B', stoneDark: '#555E65', moss: '#4E8C44',
            timber: '#6E4726', vermilion: '#B83932', roof: '#46545E',
            bib: '#C93B4B', water: '#62AFC4', glow: '#FF9E2C'
        },
        vermilion_inari: {
            stone: '#878D94', stoneDark: '#5B616A', moss: '#569946',
            timber: '#8A3B28', vermilion: '#C9382E', roof: '#3B4450',
            bib: '#D63D42', water: '#68B8CC', glow: '#FFAD3B'
        },
        moonlit_jade: {
            stone: '#6D7A84', stoneDark: '#47525C', moss: '#3B7D5A',
            timber: '#533B2C', vermilion: '#9B3B45', roof: '#314A52',
            bib: '#C44558', water: '#58A8B8', glow: '#66E8D5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (shrineWidth + 1.45) * S,
        plinthH: 0.26 * S,
        plinthD: 3.70 * S,
        terraceW: (shrineWidth + 0.56) * S,
        terraceH: 0.16 * S,
        terraceD: 2.35 * S,
        terraceZ: -0.34 * S,
        wallW: shrineWidth * S,
        wallH: 1.92 * S,
        wallD: 1.95 * S,
        wallZ: -0.34 * S,
        roofW: (shrineWidth + 0.96) * S,
        roofD: 2.86 * S,
        pitchH: 1.18 * S,
        roofThick: 0.15 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.13) * S,
        wallTaper: clamp(roleProfile.wallTaper, 0.90, 0.95, 0.92),
        isPagoda: roofStyle === 'pagoda_tiered',
        hasLanternAndTorii
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_shrine_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
    });
    const matMoss = makeMat('mat_shrine_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.88, metalness: 0.01, aoMode: 'warm'
    });
    const matTimber = makeMat('mat_shrine_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03
    });
    const matVermilion = makeMat('mat_shrine_vermilion', 'secondary_trim', {
        color: pal.vermilion, roughness: 0.54, metalness: 0.04, microKind: 'wood'
    });
    const matRoof = makeMat('mat_shrine_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matBib = makeMat('mat_shrine_bib', 'cloth_accent', {
        color: pal.bib, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_shrine_paper', 'cloth_accent', {
        color: '#F5EFE2', roughness: 0.80, metalness: 0.01
    });
    const matBronze = makeMat('mat_shrine_bronze', 'metal_hardware', {
        color: '#B89248', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEye = makeMat('mat_shrine_fox_eye', 'glass_clear', {
        color: '#1E242B', roughness: 0.10, metalness: 0.32
    });
    const matWater = makeMat('mat_shrine_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.18
    });
    const matGlow = makeMat('mat_shrine_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
        if (matByName.mat_shrine_timber) matByName.mat_shrine_timber.color.set(p.timber);
        if (matByName.mat_shrine_vermilion) matByName.mat_shrine_vermilion.color.set(p.vermilion);
        if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
        if (matByName.mat_shrine_bib) matByName.mat_shrine_bib.color.set(p.bib);
        if (matByName.mat_shrine_water) matByName.mat_shrine_water.color.set(p.water);
        if (matByName.mat_shrine_glow) {
            matByName.mat_shrine_glow.color.set(g);
            setDayEmissive(matByName.mat_shrine_glow, g, 0.24);
            setNightEmissive(matByName.mat_shrine_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('shrine_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const terraceBaseY = L.plinthH - 0.015 * S;
    const terrace = markNamedPart(makeMesh('shrine_terrace', makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.05 * S, 2, 2.5), matStone));
    terrace.position.set(0, terraceBaseY + L.terraceH * 0.5, L.terraceZ);
    animGroup.add(terrace);

    const step1 = makeMesh('shrine_step_1', makeRoundedBox(1.24 * S, 0.11 * S, 0.42 * S, 0.025 * S, 2, 2.45), matStone);
    step1.position.set(0, L.plinthH + 0.045 * S, L.terraceZ + L.terraceD * 0.5 + 0.28 * S);
    const step2 = makeMesh('shrine_step_2', makeRoundedBox(1.06 * S, 0.16 * S, 0.34 * S, 0.025 * S, 2, 2.45), matStone);
    step2.position.set(0, L.plinthH + 0.075 * S, L.terraceZ + L.terraceD * 0.5 + 0.02 * S);
    animGroup.add(step1, step2);

    const wallBaseY = terraceBaseY + L.terraceH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('shrine_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matStone));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.wallZ);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('shrine_stone_dado', makeRoundedBox(L.wallW + 0.09 * S, 0.44 * S, L.wallD + 0.09 * S, 0.04 * S, 2, 2.5), matStoneDark);
    stoneDado.position.set(0, wallBaseY + 0.22 * S, L.wallZ);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH + 0.04 * S, 0.18 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`shrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.46), wallBaseY + L.wallH * 0.5, L.wallZ + sz * (L.wallD * 0.46));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const frontWallZ = L.wallZ + L.wallD * 0.5;
    const alcoveFrame = markNamedPart(makeMesh('shrine_alcove_frame', makeRecessedPanel(1.16 * S, 1.38 * S, 0.24 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    alcoveFrame.position.set(0, wallBaseY + 0.72 * S, frontWallZ + 0.04 * S);
    animGroup.add(alcoveFrame);

    const shojiScreen = makeMesh('shrine_shoji_screen', makeRoundedBox(0.88 * S, 1.12 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    shojiScreen.position.set(0, wallBaseY + 0.72 * S, frontWallZ + 0.01 * S);
    animGroup.add(shojiScreen);

    for (const mx of [-0.22 * S, 0.22 * S]) {
        const barV = makeMesh(`shoji_mullion_v_${mx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.035 * S, 1.12 * S, 0.05 * S, 0.008 * S, 1, 2.6), matTimber);
        barV.position.set(mx, wallBaseY + 0.72 * S, frontWallZ + 0.045 * S);
        animGroup.add(barV);
    }
    const barH = makeMesh('shoji_mullion_h', makeRoundedBox(0.90 * S, 0.04 * S, 0.055 * S, 0.008 * S, 1, 2.6), matTimber);
    barH.position.set(0, wallBaseY + 0.88 * S, frontWallZ + 0.05 * S);
    animGroup.add(barH);

    const saisenBox = markNamedPart(makeMesh('shrine_saisen_box', makeRoundedBox(0.76 * S, 0.34 * S, 0.42 * S, 0.03 * S, 2, 2.5), matTimber));
    saisenBox.position.set(0, wallBaseY + 0.17 * S, frontWallZ + 0.30 * S);
    const saisenTop = makeMesh('shrine_saisen_slats', makeRoundedBox(0.80 * S, 0.055 * S, 0.46 * S, 0.015 * S, 1, 2.5), matBronze);
    saisenTop.position.set(0, wallBaseY + 0.35 * S, frontWallZ + 0.30 * S);
    animGroup.add(saisenBox, saisenTop);

    const backWallZ = L.wallZ - L.wallD * 0.5;
    const backWin = makeMesh('shrine_back_window', makeRecessedPanel(0.76 * S, 0.72 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S), matTimber);
    backWin.position.set(0, wallBaseY + 1.06 * S, backWallZ - 0.03 * S);
    backWin.rotation.y = Math.PI;
    const backGlow = makeMesh('shrine_back_shoji', makeRoundedBox(0.56 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    backGlow.position.set(0, wallBaseY + 1.06 * S, backWallZ - 0.05 * S);
    const backRelief = makeMesh('shrine_back_relief', makeRoundedBox(1.18 * S, 0.24 * S, 0.12 * S, 0.025 * S, 2, 2.5), matStoneDark);
    backRelief.position.set(0, wallBaseY + 0.52 * S, backWallZ - 0.03 * S);
    animGroup.add(backWin, backGlow, backRelief);

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('shrine_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.wallZ);
    animGroup.add(roofMesh);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`shrine_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matStone);
        g.position.set(sgn * (L.wallW * 0.43), roofBaseY, L.wallZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const ridgeBeam = makeMesh('shrine_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.20 * S, 0.22 * S, 0.035 * S, 2, 2.5)), matStoneDark);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.wallZ);
    animGroup.add(ridgeBeam);

    const capGeo = makeRoundedBox(0.18 * S, 0.30 * S, 0.24 * S, 0.04 * S, 2, 2.45);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`shrine_ridge_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBronze);
        cap.position.set(sgn * (L.roofW * 0.5 + 0.07 * S), roofBaseY + L.pitchH + 0.14 * S, L.wallZ);
        cap.rotation.z = -sgn * 0.22;
        animGroup.add(cap);
    }
    capGeo.dispose();

    let roofPeakY = roofBaseY + L.pitchH + 0.24 * S;
    if (L.isPagoda) {
        const upperCollarY = roofBaseY + L.pitchH + 0.04 * S;
        const upperCollar = markNamedPart(makeMesh('shrine_pagoda_collar', makeRoundedBox(L.wallW * 0.56, 0.54 * S, L.wallD * 0.56, 0.04 * S, 2, 2.45, 0.92), matVermilion));
        upperCollar.position.set(0, upperCollarY + 0.27 * S, L.wallZ);
        animGroup.add(upperCollar);

        const upperRoofY = upperCollarY + 0.48 * S;
        const upperRoofW = L.roofW * 0.64;
        const upperRoofD = L.roofD * 0.64;
        const upperPitchH = 0.72 * S;
        const upperRoof = markNamedPart(makeMesh('shrine_pagoda_roof', makeFlaredRoof(upperRoofW, upperPitchH, upperRoofD, 0.12 * S, 0.08 * S, { ridgeAxis: 'x' }), matRoof));
        upperRoof.position.set(0, upperRoofY, L.wallZ);
        animGroup.add(upperRoof);

        const sorinGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.15 * S, 0.08 * S], [0.09 * S, 0.16 * S],
            [0.12 * S, 0.24 * S], [0.06 * S, 0.34 * S], [0.08 * S, 0.42 * S],
            [0.03 * S, 0.58 * S], [0, 0.68 * S]
        ], 12);
        const sorin = markNamedPart(makeMesh('shrine_pagoda_finial', sorinGeo, matBronze));
        sorin.position.set(0, upperRoofY + upperPitchH - 0.02 * S, L.wallZ);
        animGroup.add(sorin);
        roofPeakY = upperRoofY + upperPitchH + 0.68 * S;
    }

    const plaqueMesh = markNamedPart(makeMesh('shrine_lintel_plaque', makeRoundedBox(0.64 * S, 0.32 * S, 0.10 * S, 0.02 * S, 2, 2.5), matTimber));
    plaqueMesh.position.set(0, wallBaseY + 1.56 * S, frontWallZ + 0.14 * S);
    animGroup.add(plaqueMesh);

    const wadangMat = makeCanvasDecal('mat_shrine_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.timber, primaryColor: '#E8BE5A', accentColor: pal.vermilion });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('shrine_lintel_medallion', plaqueMesh, wadangMat, [0.54 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const ropePts = [
        [-0.68 * S, wallBaseY + 1.44 * S, frontWallZ + 0.22 * S],
        [-0.32 * S, wallBaseY + 1.32 * S, frontWallZ + 0.26 * S],
        [0, wallBaseY + 1.29 * S, frontWallZ + 0.27 * S],
        [0.32 * S, wallBaseY + 1.32 * S, frontWallZ + 0.26 * S],
        [0.68 * S, wallBaseY + 1.44 * S, frontWallZ + 0.22 * S]
    ];
    const shimenawa = makeMesh('shrine_shimenawa_rope', makeTaperedTube(ropePts, [0.032 * S, 0.056 * S, 0.068 * S, 0.056 * S, 0.032 * S], 14, 8), matBronze);
    animGroup.add(shimenawa);

    const shideGeo = makeBeveledExtrude([
        [-0.035 * S, 0], [0.035 * S, 0], [0.055 * S, -0.07 * S], [0.015 * S, -0.08 * S],
        [0.055 * S, -0.15 * S], [0.0, -0.22 * S], [-0.045 * S, -0.15 * S], [-0.01 * S, -0.08 * S], [-0.05 * S, -0.07 * S]
    ], 0.018 * S, 0.004 * S, { cornerRadius: 0.004 * S });
    for (const [si, sx] of [[-0.34 * S], [0], [0.34 * S]].map((v, i) => [i + 1, v[0]])) {
        const shide = makeMesh(`shrine_shide_${si}`, shideGeo, matPaper);
        shide.position.set(sx, wallBaseY + 1.30 * S, frontWallZ + 0.27 * S);
        animGroup.add(shide);
    }
    shideGeo.dispose();

    const foxX = L.plinthW * 0.5 - 0.44 * S;
    const foxZ = L.plinthD * 0.5 - 0.54 * S;
    const foxPedH = 0.34 * S;
    const foxPed = markNamedPart(makeMesh('fox_pedestal', makeRoundedBox(0.56 * S, foxPedH, 0.58 * S, 0.045 * S, 2, 2.5, 0.90), matStoneDark));
    foxPed.position.set(foxX, L.plinthH + foxPedH * 0.5 - 0.015 * S, foxZ);
    animGroup.add(foxPed);

    const foxBaseY = L.plinthH + foxPedH - 0.03 * S;
    const foxYaw = -0.34;
    const foxGroup = K.makeGroup('fox_statue_root');
    foxGroup.position.set(foxX, foxBaseY, foxZ);
    foxGroup.rotation.y = foxYaw;
    animGroup.add(foxGroup);

    const foxBodyGeo = makeLatheProfile([
        [0, 0], [0.19 * S, 0], [0.21 * S, 0.08 * S], [0.18 * S, 0.24 * S],
        [0.14 * S, 0.42 * S], [0.11 * S, 0.56 * S], [0.08 * S, 0.64 * S], [0, 0.66 * S]
    ], 12, [0.92, 1.0, 1.12]);
    const foxBody = markNamedPart(makeMesh('fox_body', foxBodyGeo, matStone));
    foxGroup.add(foxBody);

    const foxChest = makeMesh('fox_chest_paws', makeRoundedBox(0.22 * S, 0.36 * S, 0.14 * S, 0.05 * S, 2, 2.4), matStone);
    foxChest.position.set(0, 0.18 * S, 0.14 * S);
    foxGroup.add(foxChest);

    const foxTailPts = [
        [0, 0.09 * S, -0.12 * S],
        [0.02 * S, 0.22 * S, -0.26 * S],
        [0.03 * S, 0.46 * S, -0.28 * S],
        [0.01 * S, 0.72 * S, -0.20 * S],
        [0, 0.88 * S, -0.10 * S]
    ];
    const foxTail = markNamedPart(makeMesh('fox_tail', makeTaperedTube(foxTailPts, [0.07 * S, 0.12 * S, 0.15 * S, 0.11 * S, 0.025 * S], 14, 10), matStone));
    foxGroup.add(foxTail);

    const foxHeadSpec = {
        headProfile: 'canine_fox',
        headLen: 0.34 * S,
        craniumW: 0.22 * S,
        craniumH: 0.20 * S,
        snoutW: 0.10 * S,
        snoutH: 0.09 * S,
        snoutDrop: 0.02 * S
    };
    const foxHead = markNamedPart(makeMesh('fox_head', makeCreatureHeadLoft(foxHeadSpec), matStone));
    foxHead.position.set(0, 0.66 * S, 0.02 * S);
    foxHead.rotation.x = 0.08;
    foxGroup.add(foxHead);

    const earGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.048 * S, 0.06 * S], [0.032 * S, 0.14 * S], [0.012 * S, 0.20 * S], [0, 0.22 * S]
    ], 8, [0.75, 1.0, 1.15]);
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`fox_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matStone);
        ear.position.set(sgn * 0.068 * S, 0.75 * S, 0.02 * S);
        ear.rotation.set(0.08, 0, -sgn * 0.22);
        foxGroup.add(ear);
    }
    earGeo.dispose();

    const rEye = 0.022 * S;
    const eyeGeo = makeSmoothBlob(rEye, { wSeg: 8, hSeg: 6, amp: 0.0 });
    for (const sgn of [-1, 1]) {
        const eye = makeMesh(`fox_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matEye);
        eye.position.set(sgn * 0.062 * S, 0.69 * S, 0.145 * S);
        foxGroup.add(eye);
    }
    eyeGeo.dispose();

    const foxBib = markNamedPart(makeMesh('fox_votive_bib', makeBeveledExtrude([
        [-0.10 * S, 0.02 * S], [0.10 * S, 0.02 * S], [0.11 * S, -0.09 * S],
        [0, -0.19 * S], [-0.11 * S, -0.09 * S]
    ], 0.032 * S, 0.01 * S, { cornerRadius: 0.025 * S }), matBib));
    foxBib.position.set(0, 0.56 * S, 0.13 * S);
    foxBib.rotation.x = -0.26;
    foxGroup.add(foxBib);

    if (L.hasLanternAndTorii) {
        const lanX = -(L.plinthW * 0.5 - 0.44 * S);
        const lanZ = L.plinthD * 0.5 - 0.54 * S;
        const lanBaseY = L.plinthH - 0.015 * S;

        const lanPedGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.10 * S], [0.14 * S, 0.18 * S],
            [0.09 * S, 0.26 * S], [0.08 * S, 0.72 * S], [0.16 * S, 0.80 * S],
            [0.21 * S, 0.86 * S], [0, 0.88 * S]
        ], 10);
        const lanPed = markNamedPart(makeMesh('toro_lantern_shaft', lanPedGeo, matStone));
        lanPed.position.set(lanX, lanBaseY, lanZ);
        animGroup.add(lanPed);

        const lanCore = makeMesh('toro_lantern_core', makeRoundedBox(0.20 * S, 0.26 * S, 0.20 * S, 0.02 * S, 1, 2.5), matGlow, false);
        lanCore.position.set(lanX, lanBaseY + 0.99 * S, lanZ);
        animGroup.add(lanCore);

        const lanPostGeo = makeRoundedBox(0.045 * S, 0.30 * S, 0.045 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lp = makeMesh(`toro_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lanPostGeo, matStoneDark);
                lp.position.set(lanX + sx * 0.11 * S, lanBaseY + 0.99 * S, lanZ + sz * 0.11 * S);
                animGroup.add(lp);
            }
        }
        lanPostGeo.dispose();

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.30 * S, 0], [0.31 * S, 0.06 * S], [0.20 * S, 0.16 * S],
            [0.09 * S, 0.24 * S], [0.06 * S, 0.30 * S], [0.08 * S, 0.34 * S], [0, 0.40 * S]
        ], 10);
        const lanCap = markNamedPart(makeMesh('toro_lantern_cap', lanCapGeo, matStoneDark));
        lanCap.position.set(lanX, lanBaseY + 1.12 * S, lanZ);
        animGroup.add(lanCap);

        const toriiHalfX = Math.min(L.wallW * 0.32, L.plinthW * 0.5 - 0.72 * S);
        const toriiZ = L.plinthD * 0.5 - 0.26 * S;
        const toriiH = 1.66 * S;
        for (const sgn of [-1, 1]) {
            const baseShoe = makeMesh(`torii_shoe_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.20 * S, 0.16 * S, 0.20 * S, 0.03 * S, 1, 2.5), matStoneDark);
            baseShoe.position.set(sgn * toriiHalfX, L.plinthH + 0.06 * S, toriiZ);
            animGroup.add(baseShoe);

            makeStrutBetween(
                `torii_pillar_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * toriiHalfX, L.plinthH + 0.04 * S, toriiZ],
                [sgn * (toriiHalfX - 0.05 * S), L.plinthH + toriiH, toriiZ],
                [0.072 * S, 0.062 * S],
                matVermilion,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        const nuki = makeMesh('torii_nuki_beam', makeRoundedBox(toriiHalfX * 2.52, 0.11 * S, 0.11 * S, 0.02 * S, 1, 2.5), matVermilion);
        nuki.position.set(0, L.plinthH + toriiH - 0.30 * S, toriiZ);
        animGroup.add(nuki);

        const kasagiPts = [
            [-(toriiHalfX + 0.36 * S), L.plinthH + toriiH + 0.08 * S, toriiZ],
            [-toriiHalfX * 0.55, L.plinthH + toriiH, toriiZ],
            [0, L.plinthH + toriiH - 0.02 * S, toriiZ],
            [toriiHalfX * 0.55, L.plinthH + toriiH, toriiZ],
            [toriiHalfX + 0.36 * S, L.plinthH + toriiH + 0.08 * S, toriiZ]
        ];
        const kasagi = markNamedPart(makeMesh('torii_kasagi_lintel', makeTaperedTube(kasagiPts, 0.085 * S, 14, 8, { profile: 'rect', aspect: 1.25 }), matStoneDark));
        animGroup.add(kasagi);

        const toriiTablet = makeMesh('torii_center_tablet', makeRoundedBox(0.24 * S, 0.28 * S, 0.09 * S, 0.018 * S, 1, 2.5), matBronze);
        toriiTablet.position.set(0, L.plinthH + toriiH - 0.16 * S, toriiZ + 0.02 * S);
        animGroup.add(toriiTablet);
    }

    const basinX = -(L.plinthW * 0.5 - 0.46 * S);
    const basinZ = -(L.plinthD * 0.5 - 0.46 * S);
    const basinGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.26 * S, 0.14 * S], [0.24 * S, 0.30 * S],
        [0.18 * S, 0.30 * S], [0.16 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    const basin = markNamedPart(makeMesh('tsukubai_basin', basinGeo, matStoneDark));
    basin.position.set(basinX, L.plinthH - 0.015 * S, basinZ);
    const waterDisc = makeMesh('tsukubai_water', makeRoundedBox(0.32 * S, 0.03 * S, 0.32 * S, 0.08 * S, 1, 2.2), matWater, false);
    waterDisc.position.set(basinX, L.plinthH + 0.25 * S, basinZ);
    makeStrutBetween('tsukubai_bamboo_spout', [basinX - 0.14 * S, L.plinthH + 0.46 * S, basinZ - 0.12 * S], [basinX + 0.02 * S, L.plinthH + 0.36 * S, basinZ - 0.02 * S], 0.028 * S, matMoss, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('tsukubai_bamboo_post', [basinX - 0.14 * S, L.plinthH, basinZ - 0.12 * S], [basinX - 0.14 * S, L.plinthH + 0.50 * S, basinZ - 0.12 * S], 0.032 * S, matMoss, { parent: animGroup, embed: 0.02 * S });
    animGroup.add(basin, waterDisc);

    const mossSpecs = [
        [1, L.wallW * 0.44, L.plinthH + 0.10 * S, L.wallZ + L.wallD * 0.46, 0.28 * S, 1.35, 0.58, 1.15],
        [2, -L.wallW * 0.46, L.plinthH + 0.10 * S, L.wallZ - L.wallD * 0.38, 0.30 * S, 1.25, 0.62, 1.2],
        [3, L.roofW * 0.26, roofBaseY + L.pitchH * 0.52, L.wallZ + L.roofD * 0.26, 0.24 * S, 1.4, 0.38, 1.1],
        [4, -L.roofW * 0.28, roofBaseY + L.pitchH * 0.44, L.wallZ - L.roofD * 0.28, 0.26 * S, 1.35, 0.40, 1.15],
        [5, L.plinthW * 0.5 - 0.42 * S, L.plinthH + 0.08 * S, -(L.plinthD * 0.5 - 0.44 * S), 0.32 * S, 1.3, 0.72, 1.25]
    ];
    for (const [mi, mx, my, mz, mr, sx, sy, sz] of mossSpecs) {
        const mGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + mi * 17 });
        const moss = makeMesh(`shrine_moss_${mi}`, mGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(moss);
    }

    const rockSpecs = [
        [1, L.plinthW * 0.5 - 0.34 * S, L.plinthH + 0.09 * S, -0.15 * S, 0.22 * S],
        [2, -(L.plinthW * 0.5 - 0.36 * S), L.plinthH + 0.08 * S, 0.12 * S, 0.20 * S],
        [3, L.wallW * 0.30, L.plinthH + 0.10 * S, -(L.plinthD * 0.5 - 0.34 * S), 0.24 * S]
    ];
    for (const [ri, rx, ry, rz, rr] of rockSpecs) {
        const rGeo = makeSmoothBlob(rr, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 220 + ri * 13 });
        const rock = makeMesh(`shrine_rock_${ri}`, rGeo, matStoneDark);
        rock.position.set(rx, ry, rz);
        rock.rotation.set((rand() - 0.5) * 0.1, rand() * Math.PI, (rand() - 0.5) * 0.1);
        animGroup.add(rock);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY, L.wallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, wallBaseY + 0.38 * S, frontWallZ + 0.30 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_shrine_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeHalfLen = Math.hypot(L.roofD * 0.26, L.pitchH * 0.52);
    addCollider({
        name: 'col_shrine_roof_f', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.50, L.wallZ + L.roofD * 0.22],
        rot: [roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.50, L.roofThick * 0.75, roofSlopeHalfLen],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_shrine_roof_b', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.50, L.wallZ - L.roofD * 0.22],
        rot: [-roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.50, L.roofThick * 0.75, roofSlopeHalfLen],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}