// Asset: checkpoint_booth | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical Vinyl-Chibi Checkpoint Booth with Articulated Boom Barrier & Roof Comms Kit
// Pure zero-dependency modular recipe targeting static_diorama + nature_structure contracts

export const meta = {
    id: 'checkpoint_booth',
    name: 'Tactical Checkpoint Booth',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'barrier_gate', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'checkpoint', 'booth', 'guardhouse', 'barrier', 'security', 'rts_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_olive', options: ['civic_olive', 'harbor_blue', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        hasBarrierAndRoofKit: { type: 'boolean', group: 'structure', default: true },
        barrierOpen: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Guard Checkpoint', values: { colorway: 'civic_olive', accentColor: '', footprintWidth: 2.6, hasBarrierAndRoofKit: true, barrierOpen: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sentry Kiosk', values: { colorway: 'civic_olive', accentColor: '', footprintWidth: 2.2, hasBarrierAndRoofKit: false, barrierOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Sector Gatehouse', values: { colorway: 'hazard_amber', accentColor: '', footprintWidth: 3.0, hasBarrierAndRoofKit: true, barrierOpen: 0.35, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Open Gate', values: { colorway: 'harbor_blue', accentColor: '#00E5FF', footprintWidth: 2.8, hasBarrierAndRoofKit: true, barrierOpen: 0.85, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Harbor Bare Booth', values: { colorway: 'harbor_blue', accentColor: '#FF9E2C', footprintWidth: 2.8, hasBarrierAndRoofKit: false, barrierOpen: 0.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_watchtower', 'fortified_supply_depot', 'modular_security_fence', 'armored_patrol_jeep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_olive', 'harbor_blue', 'hazard_amber'], 'civic_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 2.2, 3.0, 2.6);
    const hasBarrierAndRoofKit = options.hasBarrierAndRoofKit !== undefined ? Boolean(options.hasBarrierAndRoofKit) : true;
    const barrierOpen = clamp(options.barrierOpen, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasBarrierAndRoofKit, barrierOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        civic_olive: { wall: '#CBD2C4', dado: '#4B5548', roof: '#3D463D', hazard: '#E5A93C', metal: '#9AA6B2', concrete: '#7D848D', glow: '#FF9E2C', strobe: '#FF3B3B' },
        harbor_blue: { wall: '#DCE4EC', dado: '#2D4866', roof: '#24374D', hazard: '#E8B038', metal: '#B4C0CC', concrete: '#757E89', glow: '#00E5FF', strobe: '#FF9E2C' },
        hazard_amber: { wall: '#E8DEC8', dado: '#434850', roof: '#32373E', hazard: '#E69F28', metal: '#8E99A5', concrete: '#737982', glow: '#FFBE42', strobe: '#FF3B3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 2.35 * S;
    const wallH = 2.68 * S;
    const barrierPadExtraX = hasBarrierAndRoofKit ? 1.18 * S : 0.0;
    const plinthW = wallW + 1.10 * S + barrierPadExtraX;
    const plinthOffsetX = barrierPadExtraX * 0.5;
    const boothOffsetX = hasBarrierAndRoofKit ? -0.34 * S : 0.0;

    const L = strictLayout({
        S,
        wallW,
        wallD,
        wallH,
        wallTaper: 0.94,
        dadoH: 0.78 * S,
        plinthW,
        plinthH: 0.24 * S,
        plinthD: wallD + 1.24 * S,
        plinthOffsetX,
        boothOffsetX,
        roofW: wallW + 0.78 * S,
        roofD: wallD + 0.88 * S,
        roofH: 0.24 * S,
        fasciaH: 0.34 * S,
        barrierX: boothOffsetX + wallW * 0.5 + 0.62 * S,
        barrierZ: 0.22 * S,
        barrierH: 1.08 * S,
        armLen: 2.35 * S,
        rBollard: 0.095 * S,
        rMast: 0.042 * S,
        rBeacon: 0.13 * S
    });

    const matConcrete = makeMat('mat_cp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWall = makeMat('mat_cp_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.52, metalness: 0.08, microKind: 'panel_lines'
    });
    const matDado = makeMat('mat_cp_dado', 'secondary_trim', {
        color: pal.dado, roughness: 0.60, metalness: 0.14, microKind: 'panel_lines'
    });
    const matRoof = makeMat('mat_cp_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.56, metalness: 0.16
    });
    const matHazard = makeMat('mat_cp_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.42, metalness: 0.12
    });
    const matDarkMetal = makeMat('mat_cp_dark_metal', 'metal_hardware', {
        color: '#343B44', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrightMetal = makeMat('mat_cp_bright_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBarrierRed = makeMat('mat_cp_barrier_red', 'secondary_trim', {
        color: '#D23B3B', roughness: 0.36, metalness: 0.10
    });
    const matBarrierWhite = makeMat('mat_cp_barrier_white', 'primary_surface', {
        color: '#F4F6F8', roughness: 0.38, metalness: 0.06
    });
    const matGlass = makeMat('mat_cp_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.54, depthWrite: false
    });
    const matGlow = makeMat('mat_cp_interior_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matStrobe = makeMat('mat_cp_strobe', 'emissive_core', {
        color: pal.strobe, roughness: 0.14, metalness: 0.08,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.strobe, nightEmissiveIntensity: 1.55
    });
    const matSignalGreen = makeMat('mat_cp_signal_green', 'emissive_core', {
        color: '#34D36B', roughness: 0.16, metalness: 0.06,
        emissive: '#34D36B', emissiveIntensity: barrierOpen > 0.4 ? (nightMode ? 1.4 : 0.65) : 0.08,
        dayEmissive: '#34D36B', dayEmissiveIntensity: barrierOpen > 0.4 ? 0.65 : 0.08,
        nightEmissive: '#34D36B', nightEmissiveIntensity: barrierOpen > 0.4 ? 1.4 : 0.18
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cp_wall) matByName.mat_cp_wall.color.set(p.wall);
        if (matByName.mat_cp_dado) matByName.mat_cp_dado.color.set(p.dado);
        if (matByName.mat_cp_roof) matByName.mat_cp_roof.color.set(p.roof);
        if (matByName.mat_cp_hazard) matByName.mat_cp_hazard.color.set(p.hazard);
        if (matByName.mat_cp_bright_metal) matByName.mat_cp_bright_metal.color.set(p.metal);
        if (matByName.mat_cp_concrete) matByName.mat_cp_concrete.color.set(p.concrete);
        if (matByName.mat_cp_interior_glow) {
            matByName.mat_cp_interior_glow.color.set(g);
            setDayEmissive(matByName.mat_cp_interior_glow, g, 0.24);
            setNightEmissive(matByName.mat_cp_interior_glow, g, 1.45);
        }
        if (matByName.mat_cp_strobe) {
            matByName.mat_cp_strobe.color.set(p.strobe);
            setDayEmissive(matByName.mat_cp_strobe, p.strobe, 0.32);
            setNightEmissive(matByName.mat_cp_strobe, p.strobe, 1.55);
        }
    });

    // ---- 1. Concrete Island Plinth, Safety Curbs & Crash Bollards ----
    const plinthCenterX = L.boothOffsetX + L.plinthOffsetX;
    const plinth = markNamedPart(makeMesh(
        'checkpoint_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45),
        matConcrete
    ));
    plinth.position.set(plinthCenterX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthSubTrim = makeMesh(
        'checkpoint_plinth_subtrim',
        makeRoundedBox(L.plinthW - 0.14 * S, 0.05 * S, L.plinthD - 0.14 * S, 0.02 * S, 1, 2.5),
        matDado
    );
    plinthSubTrim.position.set(plinthCenterX, L.plinthH + 0.015 * S, 0);
    animGroup.add(plinthSubTrim);

    for (const sz of [-1, 1]) {
        const curb = makeMesh(
            `plinth_hazard_curb_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(L.plinthW - 0.36 * S, 0.075 * S, 0.14 * S, 0.025 * S, 1, 2.4),
            matHazard
        );
        curb.position.set(plinthCenterX, L.plinthH + 0.03 * S, sz * (L.plinthD * 0.5 - 0.14 * S));
        animGroup.add(curb);
    }

    const bollardProfile = [
        [0, 0], [L.rBollard * 1.24, 0], [L.rBollard * 1.24, 0.07 * S],
        [L.rBollard, 0.09 * S], [L.rBollard * 0.96, 0.62 * S],
        [L.rBollard * 0.72, 0.71 * S], [0, 0.74 * S]
    ];
    const bollardGeo = makeLatheProfile(bollardProfile, 12);
    const bollardCollarGeo = makeLatheProfile([
        [0, 0.44 * S], [L.rBollard * 1.06, 0.44 * S], [L.rBollard * 1.06, 0.54 * S], [0, 0.54 * S]
    ], 12);
    const bolMinX = plinthCenterX - L.plinthW * 0.5 + 0.24 * S;
    const bolMaxX = plinthCenterX + L.plinthW * 0.5 - 0.24 * S;
    const bolZ = L.plinthD * 0.5 - 0.26 * S;
    for (const [bi, bx, bz] of [
        [1, bolMinX, bolZ],
        [2, bolMaxX, bolZ],
        [3, bolMinX, -bolZ],
        [4, bolMaxX, -bolZ]
    ]) {
        const bMesh = makeMesh(`crash_bollard_${bi}`, bollardGeo, matHazard);
        bMesh.position.set(bx, L.plinthH - 0.02 * S, bz);
        const cMesh = makeMesh(`crash_bollard_band_${bi}`, bollardCollarGeo, matDarkMetal);
        cMesh.position.set(bx, L.plinthH - 0.02 * S, bz);
        animGroup.add(bMesh, cMesh);
    }
    bollardGeo.dispose();
    bollardCollarGeo.dispose();

    // ---- 2. Main Guardhouse Structure (Tapered Walls, Armored Dado & Corner Pilasters) ----
    const boothGroup = makeGroup('checkpoint_booth_body');
    boothGroup.position.set(L.boothOffsetX, 0, 0);
    animGroup.add(boothGroup);

    const wallBaseY = L.plinthH + 0.02 * S;
    const wallMesh = markNamedPart(makeMesh(
        'booth_main_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper),
        matWall
    ));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    boothGroup.add(wallMesh);

    const dadoMesh = markNamedPart(makeMesh(
        'booth_armored_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.10 * S, L.dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5, 0.97)),
        matDado
    ));
    dadoMesh.position.set(0, wallBaseY + L.dadoH * 0.5, 0);
    boothGroup.add(dadoMesh);

    const beltTrim = makeMesh(
        'booth_belt_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.14 * S, 0.11 * S, L.wallD + 0.14 * S, 0.025 * S, 2, 2.5)),
        matHazard
    );
    beltTrim.position.set(0, wallBaseY + L.dadoH + 0.03 * S, 0);
    boothGroup.add(beltTrim);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.02 * S, 0.20 * S, 0.03 * S, 1, 2.5, 0.95));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`booth_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDado);
            pil.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            boothGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // ---- 3. Front (+Z) Walk-Up Inspection Window, Pass-Through Counter & Awning ----
    const winCenterY = wallBaseY + 1.56 * S;
    const winH = 0.96 * S;
    const taperAtWinBot = 1 - (1 - L.wallTaper) * ((winCenterY - winH * 0.5 - wallBaseY) / L.wallH);
    const zFrontWall = L.wallD * 0.5 * taperAtWinBot;
    const frontWinW = L.wallW * 0.68;

    const frontWinFrame = markNamedPart(makeMesh(
        'booth_front_window_frame',
        makeRecessedPanel(frontWinW, winH, 0.24 * S, 0.08 * S, 0.14 * S, 0.018 * S),
        matDarkMetal
    ));
    frontWinFrame.position.set(0, winCenterY, zFrontWall + 0.08 * S);
    boothGroup.add(frontWinFrame);

    const frontGlowBack = makeMesh(
        'booth_front_interior_glow',
        makeRoundedBox(frontWinW - 0.18 * S, winH - 0.18 * S, 0.03 * S, 0.008 * S, 1, 2.6),
        matGlow,
        false
    );
    frontGlowBack.position.set(0, winCenterY, zFrontWall + 0.095 * S);
    boothGroup.add(frontGlowBack);

    const frontGlass = makeMesh(
        'booth_front_glass',
        makeRoundedBox(frontWinW - 0.17 * S, winH - 0.17 * S, 0.025 * S, 0.006 * S, 1, 2.6),
        matGlass,
        false
    );
    frontGlass.position.set(0, winCenterY, zFrontWall + 0.165 * S);
    boothGroup.add(frontGlass);

    const frontMullion = makeMesh(
        'booth_front_mullion',
        makeRoundedBox(0.055 * S, winH - 0.14 * S, 0.05 * S, 0.01 * S, 1, 2.5),
        matBrightMetal
    );
    frontMullion.position.set(0, winCenterY, zFrontWall + 0.185 * S);
    boothGroup.add(frontMullion);

    const counterY = winCenterY - winH * 0.5 - 0.03 * S;
    const counterShelf = markNamedPart(makeMesh(
        'booth_inspection_counter',
        bakeConvexEdgeHighlight(makeRoundedBox(frontWinW + 0.14 * S, 0.09 * S, 0.34 * S, 0.022 * S, 2, 2.5)),
        matBrightMetal
    ));
    counterShelf.position.set(0, counterY, zFrontWall + 0.20 * S);
    boothGroup.add(counterShelf);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `counter_bracket_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (frontWinW * 0.38), counterY - 0.22 * S, zFrontWall - 0.02 * S],
            [sgn * (frontWinW * 0.38), counterY - 0.02 * S, zFrontWall + 0.30 * S],
            0.024 * S,
            matDarkMetal,
            { parent: boothGroup, embed: 0.02 * S }
        );
    }

    const frontAwning = makeMesh(
        'booth_front_rain_visor',
        makeRoundedBox(frontWinW + 0.24 * S, 0.09 * S, 0.44 * S, 0.025 * S, 2, 2.4),
        matRoof
    );
    frontAwning.position.set(0, winCenterY + winH * 0.5 + 0.14 * S, zFrontWall + 0.24 * S);
    frontAwning.rotation.x = 0.24;
    boothGroup.add(frontAwning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `awning_stay_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (frontWinW * 0.44), winCenterY + winH * 0.5 + 0.32 * S, zFrontWall - 0.02 * S],
            [sgn * (frontWinW * 0.44), winCenterY + winH * 0.5 + 0.10 * S, zFrontWall + 0.40 * S],
            0.022 * S,
            matDarkMetal,
            { parent: boothGroup, embed: 0.02 * S }
        );
    }

    // ---- 4. Left (+X) Lane Observation Window & Intercom, Right (-X) Recessed Service Door ----
    const xSideWall = L.wallW * 0.5 * taperAtWinBot;
    const sideWinD = L.wallD * 0.62;
    const sideWinFrame = markNamedPart(makeMesh(
        'booth_lane_window_frame',
        makeRecessedPanel(0.22 * S, winH, sideWinD, 0.08 * S, 0.12 * S, 0.018 * S, { upAxis: '+x' }),
        matDarkMetal
    ));
    sideWinFrame.position.set(xSideWall + 0.07 * S, winCenterY, 0);
    boothGroup.add(sideWinFrame);

    const sideGlow = makeMesh(
        'booth_lane_window_glow',
        makeRoundedBox(0.03 * S, winH - 0.18 * S, sideWinD - 0.18 * S, 0.008 * S, 1, 2.6),
        matGlow,
        false
    );
    sideGlow.position.set(xSideWall + 0.09 * S, winCenterY, 0);
    const sideGlass = makeMesh(
        'booth_lane_window_glass',
        makeRoundedBox(0.025 * S, winH - 0.17 * S, sideWinD - 0.17 * S, 0.006 * S, 1, 2.6),
        matGlass,
        false
    );
    sideGlass.position.set(xSideWall + 0.155 * S, winCenterY, 0);
    boothGroup.add(sideGlow, sideGlass);

    const intercomBox = makeMesh(
        'booth_intercom_box',
        makeRoundedBox(0.14 * S, 0.34 * S, 0.24 * S, 0.022 * S, 1, 2.5),
        matDado
    );
    intercomBox.position.set(xSideWall + 0.07 * S, wallBaseY + 1.18 * S, L.wallD * 0.34);
    const intercomLight = makeMesh(
        'booth_intercom_led',
        makeRoundedBox(0.04 * S, 0.07 * S, 0.10 * S, 0.01 * S, 1, 2.5),
        matSignalGreen,
        false
    );
    intercomLight.position.set(xSideWall + 0.135 * S, wallBaseY + 1.24 * S, L.wallD * 0.34);
    boothGroup.add(intercomBox, intercomLight);

    const doorH = 1.92 * S;
    const doorD = 0.94 * S;
    const doorFrame = markNamedPart(makeMesh(
        'booth_service_door_frame',
        makeRecessedPanel(0.26 * S, doorH, doorD, 0.09 * S, 0.18 * S, 0.02 * S, { upAxis: '-x' }),
        matDarkMetal
    ));
    doorFrame.position.set(-(L.wallW * 0.5 + 0.06 * S), wallBaseY + doorH * 0.5, 0.04 * S);
    boothGroup.add(doorFrame);

    const doorPanel = makeMesh(
        'booth_service_door_leaf',
        makeRoundedBox(0.08 * S, doorH - 0.18 * S, doorD - 0.18 * S, 0.018 * S, 1, 2.5),
        matDado
    );
    doorPanel.position.set(-(L.wallW * 0.5 + 0.05 * S), wallBaseY + doorH * 0.5, 0.04 * S);
    const doorHandle = makeMesh(
        'booth_service_door_handle',
        makeRoundedBox(0.08 * S, 0.18 * S, 0.05 * S, 0.012 * S, 1, 2.5),
        matBrightMetal
    );
    doorHandle.position.set(-(L.wallW * 0.5 + 0.11 * S), wallBaseY + 0.96 * S, 0.30 * S);
    const doorStep = makeMesh(
        'booth_service_door_step',
        makeRoundedBox(0.32 * S, 0.11 * S, doorD + 0.12 * S, 0.022 * S, 1, 2.5),
        matConcrete
    );
    doorStep.position.set(-(L.wallW * 0.5 + 0.16 * S), L.plinthH + 0.045 * S, 0.04 * S);
    boothGroup.add(doorPanel, doorHandle, doorStep);

    // ---- 5. Rear (-Z) Utility Cabinet, Conduits & Rear Slit Window (back_34 Polish) ----
    const zBackWall = -(L.wallD * 0.5 * taperAtWinBot);
    const rearWin = makeMesh(
        'booth_rear_window_frame',
        makeRecessedPanel(L.wallW * 0.46, 0.54 * S, 0.18 * S, 0.06 * S, 0.10 * S, 0.015 * S, { upAxis: '-z' }),
        matDarkMetal
    );
    rearWin.position.set(0.24 * S, wallBaseY + 1.82 * S, zBackWall - 0.06 * S);
    const rearGlow = makeMesh(
        'booth_rear_window_glow',
        makeRoundedBox(L.wallW * 0.46 - 0.14 * S, 0.40 * S, 0.03 * S, 0.006 * S, 1, 2.6),
        matGlow,
        false
    );
    rearGlow.position.set(0.24 * S, wallBaseY + 1.82 * S, zBackWall - 0.075 * S);
    boothGroup.add(rearWin, rearGlow);

    const elecBox = markNamedPart(makeMesh(
        'booth_rear_utility_box',
        makeRecessedPanel(0.68 * S, 0.84 * S, 0.24 * S, 0.06 * S, 0.08 * S, 0.016 * S, { upAxis: '-z' }),
        matDado
    ));
    elecBox.position.set(-L.wallW * 0.22, wallBaseY + 1.05 * S, -(L.wallD * 0.5 + 0.08 * S));
    boothGroup.add(elecBox);

    const conduitGeo = makeTaperedTube([
        [-L.wallW * 0.22 - 0.16 * S, wallBaseY + 1.44 * S, -(L.wallD * 0.5 + 0.08 * S)],
        [-L.wallW * 0.22 - 0.16 * S, wallBaseY + 2.38 * S, -(L.wallD * 0.5 + 0.08 * S)],
        [-L.wallW * 0.22 - 0.16 * S, wallBaseY + 2.58 * S, -(L.wallD * 0.5 - 0.10 * S)]
    ], 0.034 * S, 10, 8);
    boothGroup.add(makeMesh('booth_rear_conduit', conduitGeo, matBrightMetal));
    conduitGeo.dispose();

    // ---- 6. Overhanging Cantilever Roof Canopy, Fascia & Top-Down Details ----
    const roofBaseY = wallBaseY + L.wallH - 0.04 * S;
    const roofDeck = markNamedPart(makeMesh(
        'booth_roof_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.06 * S, 2, 2.45)),
        matRoof
    ));
    roofDeck.position.set(0, roofBaseY + L.roofH * 0.5, 0.04 * S);
    boothGroup.add(roofDeck);

    const roofFascia = markNamedPart(makeMesh(
        'booth_roof_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.16 * S, L.fasciaH, L.roofD - 0.16 * S, 0.05 * S, 2, 2.5, 0.96)),
        matDado
    ));
    roofFascia.position.set(0, roofBaseY + L.roofH + L.fasciaH * 0.5 - 0.03 * S, 0.04 * S);
    boothGroup.add(roofFascia);

    const roofCapTrim = makeMesh(
        'booth_roof_cap_trim',
        makeRoundedBox(L.roofW - 0.34 * S, 0.08 * S, L.roofD - 0.34 * S, 0.025 * S, 1, 2.5),
        matHazard
    );
    roofCapTrim.position.set(0, roofBaseY + L.roofH + L.fasciaH - 0.01 * S, 0.04 * S);
    boothGroup.add(roofCapTrim);

    const roofTopY = roofBaseY + L.roofH + L.fasciaH + 0.02 * S;
    for (let ri = -1; ri <= 1; ri++) {
        const rib = makeMesh(
            `booth_roof_rib_${ri + 2}`,
            makeRoundedBox(L.roofW - 0.62 * S, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.5),
            matBrightMetal
        );
        rib.position.set(0, roofTopY + 0.02 * S, 0.04 * S + ri * 0.58 * S);
        boothGroup.add(rib);
    }

    // ---- 7. 512px Crisp Signage & Tactical Crest Decals ----
    const matSignDecal = makeCanvasDecal('mat_cp_fascia_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 4, 28);
            ctx2d.lineTo(i * 44 - 18, 28);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 28);
            ctx2d.lineTo(i * 44 + 22, h - 28);
            ctx2d.lineTo(i * 44 + 4, h);
            ctx2d.lineTo(i * 44 - 18, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHECKPOINT 04', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512, height: 160, roughness: 0.34, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.92
    });
    mountSurfaceDecal('booth_fascia_signboard', roofFascia, matSignDecal, [L.roofW * 0.62, L.fasciaH * 0.72], {
        face: '+z', surfaceOffset: 0.010 * S, parent: boothGroup
    });

    const matShieldBadge = makeCanvasDecal('mat_cp_shield_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dado;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 82px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('booth_dado_badge', dadoMesh, matShieldBadge, [0.42 * S, 0.42 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.010 * S, parent: boothGroup
    });

    // ---- 8. Hero Asymmetric Boom Barrier Gate & Rooftop Comms/HVAC/Beacon Kit ----
    let barrierHousing = null;
    if (hasBarrierAndRoofKit) {
        // Roof HVAC Unit (-X, -Z quadrant)
        const acUnit = markNamedPart(makeMesh(
            'booth_roof_hvac',
            makeRecessedPanel(0.76 * S, 0.42 * S, 0.68 * S, 0.06 * S, 0.07 * S, 0.018 * S, { upAxis: '+y' }),
            matBrightMetal
        ));
        acUnit.position.set(-L.wallW * 0.24, roofTopY + 0.19 * S, -L.wallD * 0.18);
        const acFanCore = makeMesh(
            'booth_roof_hvac_grille',
            makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.04 * S], [0, 0.04 * S]], 12),
            matDarkMetal
        );
        acFanCore.position.set(-L.wallW * 0.24, roofTopY + 0.35 * S, -L.wallD * 0.18);
        boothGroup.add(acUnit, acFanCore);

        // Roof Tactical Comms Mast & Dish (-X, +Z corner)
        const mastX = -L.wallW * 0.32;
        const mastZ = L.wallD * 0.24;
        const mastGeo = makeLatheProfile([
            [0, 0], [L.rMast * 2.4, 0], [L.rMast * 2.1, 0.12 * S],
            [L.rMast, 0.18 * S], [L.rMast * 0.72, 1.12 * S], [0, 1.18 * S]
        ], 10);
        const mastMesh = markNamedPart(makeMesh('booth_comms_mast', mastGeo, matBrightMetal));
        mastMesh.position.set(mastX, roofTopY - 0.02 * S, mastZ);
        const dishGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0.02 * S], [0.28 * S, 0.12 * S],
            [0.26 * S, 0.15 * S], [0.08 * S, 0.06 * S], [0, 0.05 * S]
        ], 14);
        const dishMesh = makeMesh('booth_comms_dish', dishGeo, matWall);
        dishMesh.position.set(mastX + 0.06 * S, roofTopY + 0.86 * S, mastZ + 0.04 * S);
        dishMesh.rotation.set(0.55, 0.35, -0.35);
        boothGroup.add(mastMesh, dishMesh);
        mastGeo.dispose();
        dishGeo.dispose();

        // Roof Strobe Beacon (+X, +Z corner)
        const beaconX = L.wallW * 0.34;
        const beaconZ = L.wallD * 0.26;
        const beaconBase = makeMesh(
            'beacon_base_collar',
            makeLatheProfile([[0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.11 * S], [0, 0.11 * S]], 12),
            matDarkMetal
        );
        beaconBase.position.set(beaconX, roofTopY - 0.02 * S, beaconZ);
        const beaconDome = markNamedPart(makeMesh(
            'beacon_core',
            makeLatheProfile([
                [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.18 * S],
                [L.rBeacon * 0.65, 0.27 * S], [0, 0.30 * S]
            ], 12),
            matStrobe,
            false
        ));
        beaconDome.position.set(beaconX, roofTopY + 0.08 * S, beaconZ);
        boothGroup.add(beaconBase, beaconDome);

        // Boom Barrier Motor Pedestal (seated cleanly on +X plinth apron)
        barrierHousing = markNamedPart(makeMesh(
            'barrier_pedestal_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, L.barrierH, 0.56 * S, 0.055 * S, 2, 2.45, 0.92)),
            matHazard
        ));
        barrierHousing.position.set(L.barrierX, L.plinthH + L.barrierH * 0.5 - 0.015 * S, L.barrierZ);
        animGroup.add(barrierHousing);

        const barrierCap = makeMesh(
            'barrier_pedestal_cap',
            makeRoundedBox(0.56 * S, 0.12 * S, 0.60 * S, 0.03 * S, 1, 2.5),
            matDarkMetal
        );
        barrierCap.position.set(L.barrierX, L.plinthH + L.barrierH + 0.03 * S, L.barrierZ);
        animGroup.add(barrierCap);

        const signalPod = makeMesh(
            'barrier_signal_pod',
            makeRoundedBox(0.24 * S, 0.38 * S, 0.14 * S, 0.025 * S, 1, 2.5),
            matDarkMetal
        );
        signalPod.position.set(L.barrierX, L.plinthH + L.barrierH * 0.64, L.barrierZ + 0.31 * S);
        const redLens = makeMesh('barrier_lens_red', makeRoundedBox(0.11 * S, 0.11 * S, 0.04 * S, 0.025 * S, 1, 2.5), matStrobe, false);
        redLens.position.set(L.barrierX, L.plinthH + L.barrierH * 0.72, L.barrierZ + 0.375 * S);
        const greenLens = makeMesh('barrier_lens_green', makeRoundedBox(0.11 * S, 0.11 * S, 0.04 * S, 0.025 * S, 1, 2.5), matSignalGreen, false);
        greenLens.position.set(L.barrierX, L.plinthH + L.barrierH * 0.56, L.barrierZ + 0.375 * S);
        animGroup.add(signalPod, redLens, greenLens);

        // Articulated Boom Barrier Pivot (Zeroed Rest Pose + Preview Angle Sunk in Offset Group)
        const armPivotY = L.plinthH + L.barrierH * 0.76;
        const armPivotZ = L.barrierZ + 0.02 * S;
        const barrierArmPivot = markNamedPart(mountPivotAtLocal(
            'barrier_arm_pivot',
            animGroup,
            [L.barrierX, armPivotY, armPivotZ],
            { role: 'barrier_gate', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 82] }, defaultOpenRatio: barrierOpen }
        ));
        const openRad = barrierOpen * (78 * Math.PI / 180);
        const armOffset = makeOffsetGroup(barrierArmPivot, 'barrier_arm_offset', { rot: [0, 0, openRad] });

        const hubDrum = makeMesh(
            'barrier_hinge_drum',
            makeLatheProfile([[0, -0.32 * S], [0.14 * S, -0.32 * S], [0.14 * S, 0.32 * S], [0, 0.32 * S]], 12),
            matDarkMetal
        );
        hubDrum.rotation.x = Math.PI * 0.5;
        armOffset.add(hubDrum);

        const clampCollar = makeMesh(
            'barrier_arm_clamp',
            makeRoundedBox(0.36 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5),
            matBrightMetal
        );
        clampCollar.position.set(0.16 * S, 0, 0.24 * S);
        armOffset.add(clampCollar);

        const counterWeight = makeMesh(
            'barrier_counterweight',
            makeRoundedBox(0.28 * S, 0.20 * S, 0.18 * S, 0.03 * S, 1, 2.5),
            matDarkMetal
        );
        counterWeight.position.set(-0.22 * S, 0, 0.24 * S);
        armOffset.add(counterWeight);

        const segCount = 6;
        const segLen = L.armLen / segCount;
        const segGeo = makeRoundedBox(segLen + 0.008 * S, 0.115 * S, 0.068 * S, 0.016 * S, 1, 2.5);
        for (let si = 0; si < segCount; si++) {
            const seg = makeMesh(
                `barrier_arm_seg_${si + 1}`,
                segGeo,
                si % 2 === 0 ? matBarrierRed : matBarrierWhite
            );
            seg.position.set(0.24 * S + (si + 0.5) * segLen, 0, 0.24 * S);
            armOffset.add(seg);
        }
        segGeo.dispose();

        const tipBeacon = makeMesh(
            'barrier_arm_tip_light',
            makeRoundedBox(0.08 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.5),
            matStrobe,
            false
        );
        tipBeacon.position.set(0.24 * S + L.armLen + 0.03 * S, 0, 0.24 * S);
        armOffset.add(tipBeacon);
    }

    // ---- 9. Standard Sockets & Analytical Physics Colliders ----
    addSocket('front_entry', animGroup, [L.boothOffsetX, L.plinthH, L.wallD * 0.5 + 0.42 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [L.boothOffsetX, roofTopY + 0.06 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('window_sill_1', animGroup, [L.boothOffsetX, counterY + 0.05 * S, zFrontWall + 0.24 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(plinth, { name: 'col_checkpoint_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(boothGroup, { name: 'col_checkpoint_booth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (barrierHousing) {
        addAutoCollider(barrierHousing, { name: 'col_barrier_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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