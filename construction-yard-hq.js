// Asset: construction_yard_hq | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Asymmetric vinyl-chibi RTS Construction Yard Headquarters with recessed assembly bay, command bridge, and toggleable gantry crane.
// Rig: static_diorama | Sockets: front_entry, roof_mount, vfx_exhaust | Colliders: architecture boxes

export const meta = {
    id: 'construction_yard_hq',
    name: 'Construction Yard Headquarters',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rts_command_base', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'rts', 'construction_yard', 'headquarters', 'industrial', 'command_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'allied_steel', 'crimson_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasGantryCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Amber Yard', values: { colorway: 'hazard_amber', accentColor: '', footprintWidth: 5.6, hasGantryCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Depot', values: { colorway: 'allied_steel', accentColor: '', footprintWidth: 4.8, hasGantryCrane: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Heavy Works', values: { colorway: 'hazard_amber', accentColor: '', footprintWidth: 6.4, hasGantryCrane: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Command', values: { colorway: 'crimson_forge', accentColor: '#FF9E2C', footprintWidth: 5.6, hasGantryCrane: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Allied Bunker', values: { colorway: 'allied_steel', accentColor: '#00E5FF', footprintWidth: 6.0, hasGantryCrane: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_power_plant', 'rts_ore_refinery', 'rts_radar_dome', 'rts_barracks_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'allied_steel', 'crimson_forge'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.8, 6.4, 5.6);
    const hasGantryCrane = options.hasGantryCrane !== undefined ? Boolean(options.hasGantryCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasGantryCrane, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: {
            armor: '#D8CFC0', hazard: '#E5A624', concrete: '#7A828E',
            steelDark: '#3A414A', steelBright: '#B8C4D0', roof: '#4A5462',
            glow: '#00E5FF', beacon: '#FF4B3E', crate: '#6E4726'
        },
        allied_steel: {
            armor: '#C8D3DF', hazard: '#2F6FD6', concrete: '#757E8A',
            steelDark: '#313946', steelBright: '#C2CDD8', roof: '#3B4C66',
            glow: '#00E5FF', beacon: '#FF9E2C', crate: '#8C6239'
        },
        crimson_forge: {
            armor: '#8D8F96', hazard: '#C93B4B', concrete: '#5E646E',
            steelDark: '#2E323A', steelBright: '#A8B2BC', roof: '#3D373D',
            glow: '#FF9E2C', beacon: '#FF3B6B', crate: '#5A3A22'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.96, 0.94);
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.28 * S,
        plinthD: 5.45 * S,
        apronH: 0.08 * S,
        hallW: footprintWidth * 0.62 * S,
        hallH: 2.55 * S,
        hallD: 3.65 * S,
        hallCenterX: -footprintWidth * 0.17 * S,
        hallCenterZ: -0.22 * S,
        bayW: footprintWidth * 0.34 * S,
        bayD: 3.35 * S,
        bayCenterX: footprintWidth * 0.33 * S,
        bayCenterZ: -0.15 * S,
        bridgeW: footprintWidth * 0.44 * S,
        bridgeH: 1.18 * S,
        bridgeD: 2.35 * S,
        roofPitchH: 0.44 * S,
        roofThick: 0.14 * S,
        roofSag: 0.04 * S,
        wallTaper
    });

    const matConcrete = makeMat('mat_hq_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matArmor = makeMat('mat_hq_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_hq_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.12, weathering: 'subtle'
    });
    const matRoof = makeMat('mat_hq_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.18, microKind: 'panel_lines'
    });
    const matSteelDark = makeMat('mat_hq_steel_dark', 'metal_hardware', {
        color: pal.steelDark, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteelBright = makeMat('mat_hq_steel_bright', 'metal_hardware', {
        color: pal.steelBright, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCrate = makeMat('mat_hq_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.74, metalness: 0.03
    });
    const matGlass = makeMat('mat_hq_glass', 'glass_clear', {
        color: '#4E829E', roughness: 0.12, metalness: 0.22
    });
    const matGlow = makeMat('mat_hq_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_hq_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hq_concrete) matByName.mat_hq_concrete.color.set(p.concrete);
        if (matByName.mat_hq_armor) matByName.mat_hq_armor.color.set(p.armor);
        if (matByName.mat_hq_hazard) matByName.mat_hq_hazard.color.set(p.hazard);
        if (matByName.mat_hq_roof) matByName.mat_hq_roof.color.set(p.roof);
        if (matByName.mat_hq_steel_dark) matByName.mat_hq_steel_dark.color.set(p.steelDark);
        if (matByName.mat_hq_steel_bright) matByName.mat_hq_steel_bright.color.set(p.steelBright);
        if (matByName.mat_hq_crate) matByName.mat_hq_crate.color.set(p.crate);
        if (matByName.mat_hq_window_glow) {
            matByName.mat_hq_window_glow.color.set(g);
            setDayEmissive(matByName.mat_hq_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_hq_window_glow, g, 1.55);
        }
        if (matByName.mat_hq_beacon) {
            matByName.mat_hq_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_hq_beacon, p.beacon, 0.32);
            setNightEmissive(matByName.mat_hq_beacon, p.beacon, 1.65);
        }
    });

    // 1. Concrete Foundation Plinth, Stepped Apron & Loading Ramp
    const plinth = markNamedPart(makeMesh(
        'hq_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = makeMesh(
        'hq_plinth_apron',
        makeRoundedBox(L.plinthW - 0.36 * S, L.apronH, L.plinthD - 0.36 * S, 0.03 * S, 2, 2.5),
        matSteelDark
    );
    apron.position.set(0, L.plinthH + L.apronH * 0.5 - 0.015 * S, 0);
    animGroup.add(apron);

    const deckY = L.plinthH + L.apronH - 0.02 * S;

    const rampPts = [
        [-0.04 * S, 0],
        [0.62 * S, 0],
        [0.62 * S, 0.04 * S],
        [-0.04 * S, L.plinthH + L.apronH - 0.02 * S]
    ];
    const rampGeo = makeBeveledExtrude(rampPts, 2.15 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S });
    const frontRamp = markNamedPart(makeMesh('hq_front_loading_ramp', rampGeo, matConcrete));
    frontRamp.position.set(L.hallCenterX, 0, L.plinthD * 0.5 - 0.04 * S);
    animGroup.add(frontRamp);
    rampGeo.dispose();

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.46 * S, 0.18 * S, 0.04 * S, 2, 2.5));
    const bollardCapGeo = makeRoundedBox(0.21 * S, 0.10 * S, 0.21 * S, 0.03 * S, 1, 2.5);
    for (const [bi, bx, bz] of [
        [1, -0.92, 0.90], [2, 0.92, 0.90], [3, -0.92, -0.90], [4, 0.92, -0.90]
    ]) {
        const bol = makeMesh(`hq_safety_bollard_${bi}`, bollardGeo, matHazard);
        placeOnPlinth(bol, plinth, { xRatio: bx, zRatio: bz, margin: 0.20 * S, embed: 0.02 * S });
        animGroup.add(bol);
        const cap = makeMesh(`hq_bollard_cap_${bi}`, bollardCapGeo, matSteelDark);
        cap.position.set(bol.position.x, bol.position.y + 0.22 * S, bol.position.z);
        animGroup.add(cap);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // 2. Main Armored Assembly Hall (Primary Mass, Left-Biased)
    const hallBody = markNamedPart(makeMesh(
        'hq_main_assembly_hall',
        makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.08 * S, 2, 2.45, L.wallTaper),
        matArmor
    ));
    hallBody.position.set(L.hallCenterX, deckY + L.hallH * 0.5, L.hallCenterZ);
    animGroup.add(hallBody);

    const hallDado = makeMesh(
        'hq_hall_blast_dado',
        makeRoundedBox(L.hallW + 0.14 * S, 0.62 * S, L.hallD + 0.14 * S, 0.05 * S, 2, 2.5),
        matConcrete
    );
    hallDado.position.set(L.hallCenterX, deckY + 0.31 * S, L.hallCenterZ);
    animGroup.add(hallDado);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.hallH + 0.08 * S, 0.28 * S, 0.04 * S, 2, 2.55, 0.92));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`hq_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matSteelDark);
            pil.position.set(
                L.hallCenterX + sx * (L.hallW * 0.48),
                deckY + L.hallH * 0.5,
                L.hallCenterZ + sz * (L.hallD * 0.48)
            );
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const hallRoofY = deckY + L.hallH - 0.02 * S;
    const hallRoofCap = markNamedPart(makeMesh(
        'hq_hall_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW + 0.18 * S, 0.24 * S, L.hallD + 0.18 * S, 0.05 * S, 2, 2.5)),
        matRoof
    ));
    hallRoofCap.position.set(L.hallCenterX, hallRoofY + 0.12 * S, L.hallCenterZ);
    animGroup.add(hallRoofCap);

    const hazardTrimBand = makeMesh(
        'hq_hall_fascia_band',
        makeRoundedBox(L.hallW + 0.24 * S, 0.10 * S, L.hallD + 0.24 * S, 0.025 * S, 1, 2.5),
        matHazard
    );
    hazardTrimBand.position.set(L.hallCenterX, hallRoofY + 0.03 * S, L.hallCenterZ);
    animGroup.add(hazardTrimBand);

    // 3. Recessed Front Assembly Bay Roller Door + Overhead Awning
    const doorH = 1.72 * S;
    const doorW = Math.min(L.hallW * 0.62, 2.05 * S);
    const frontWallZAtMid = L.hallCenterZ + L.hallD * 0.5 * (1 - (1 - L.wallTaper) * (0.5 * doorH / L.hallH));
    const bayDoorFrame = markNamedPart(makeMesh(
        'hq_assembly_bay_door',
        makeRecessedPanel(doorW, doorH, 0.30 * S, 0.16 * S, 0.18 * S, 0.025 * S),
        matSteelDark
    ));
    bayDoorFrame.position.set(L.hallCenterX, deckY + doorH * 0.5, frontWallZAtMid + 0.08 * S);
    animGroup.add(bayDoorFrame);

    const slatGeo = makeRoundedBox(doorW - 0.38 * S, 0.11 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    for (let si = 0; si < 7; si++) {
        const slat = makeMesh(`hq_bay_shutter_slat_${si + 1}`, slatGeo, si === 0 ? matHazard : matSteelBright);
        slat.position.set(L.hallCenterX, deckY + 0.22 * S + si * 0.19 * S, frontWallZAtMid + 0.12 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const awning = makeMesh(
        'hq_bay_canopy_awning',
        makeRoundedBox(doorW + 0.44 * S, 0.14 * S, 0.72 * S, 0.03 * S, 2, 2.45),
        matRoof
    );
    awning.position.set(L.hallCenterX, deckY + doorH + 0.14 * S, frontWallZAtMid + 0.34 * S);
    awning.rotation.x = 0.22;
    animGroup.add(awning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `hq_awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.hallCenterX + sgn * (doorW * 0.48), deckY + doorH - 0.22 * S, frontWallZAtMid + 0.02 * S],
            [L.hallCenterX + sgn * (doorW * 0.48), deckY + doorH + 0.08 * S, frontWallZAtMid + 0.56 * S],
            0.042 * S,
            matSteelDark,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Overhead HQ Signboard + 512px Industrial Decal
    const signBacking = markNamedPart(makeMesh(
        'hq_fascia_sign_board',
        makeRoundedBox(doorW * 0.92, 0.44 * S, 0.12 * S, 0.025 * S, 2, 2.5),
        matSteelDark
    ));
    signBacking.position.set(L.hallCenterX, deckY + doorH + 0.48 * S, frontWallZAtMid + 0.10 * S);
    animGroup.add(signBacking);

    const matSignDecal = makeCanvasDecal('mat_hq_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + stripeW, 0);
            ctx2d.lineTo(sx + stripeW - 28, 30);
            ctx2d.lineTo(sx - 28, 30);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 30);
            ctx2d.lineTo(sx + stripeW, h - 30);
            ctx2d.lineTo(sx + stripeW - 28, h);
            ctx2d.lineTo(sx - 28, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CON-YARD HQ-01', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512, height: 160, roughness: 0.36, metalness: 0.15,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72
    });
    mountSurfaceDecal('hq_fascia_sign_decal', signBacking, matSignDecal, [doorW * 0.86, 0.36 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Upper Command Operations Bridge + Panoramic Recessed Viewport + Flared Roof
    const bridgeBaseY = hallRoofY + 0.22 * S;
    const bridgeX = L.hallCenterX - 0.10 * S;
    const bridgeZ = L.hallCenterZ - 0.16 * S;
    const bridgeMesh = markNamedPart(makeMesh(
        'hq_command_bridge',
        makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.07 * S, 2, 2.45, 0.92),
        matArmor
    ));
    bridgeMesh.position.set(bridgeX, bridgeBaseY + L.bridgeH * 0.5, bridgeZ);
    animGroup.add(bridgeMesh);

    const bridgeFrontZ = bridgeZ + L.bridgeD * 0.5 * 0.96;
    const bridgeWinFrame = markNamedPart(makeMesh(
        'hq_bridge_viewport_frame',
        makeRecessedPanel(L.bridgeW * 0.78, 0.56 * S, 0.22 * S, 0.07 * S, 0.12 * S, 0.018 * S),
        matSteelDark
    ));
    bridgeWinFrame.position.set(bridgeX, bridgeBaseY + L.bridgeH * 0.58, bridgeFrontZ + 0.04 * S);
    animGroup.add(bridgeWinFrame);

    const bridgeWinGlow = makeMesh(
        'hq_bridge_viewport_glow',
        makeRoundedBox(L.bridgeW * 0.68, 0.42 * S, 0.05 * S, 0.012 * S, 1, 2.6),
        matGlow,
        false
    );
    bridgeWinGlow.position.set(bridgeX, bridgeBaseY + L.bridgeH * 0.58, bridgeFrontZ + 0.05 * S);
    animGroup.add(bridgeWinGlow);

    const bridgeVisor = makeMesh(
        'hq_bridge_brow_visor',
        makeRoundedBox(L.bridgeW * 0.86, 0.10 * S, 0.34 * S, 0.025 * S, 2, 2.5),
        matHazard
    );
    bridgeVisor.position.set(bridgeX, bridgeBaseY + L.bridgeH * 0.90, bridgeFrontZ + 0.14 * S);
    bridgeVisor.rotation.x = 0.18;
    animGroup.add(bridgeVisor);

    const sideWinFrameGeo = makeRecessedPanel(0.18 * S, 0.48 * S, 0.88 * S, 0.06 * S, 0.10 * S, 0.015 * S, { face: '+x' });
    const sideWinFrameGeoL = makeRecessedPanel(0.18 * S, 0.48 * S, 0.88 * S, 0.06 * S, 0.10 * S, 0.015 * S, { face: '-x' });
    const sideWinGlassGeo = makeRoundedBox(0.05 * S, 0.36 * S, 0.72 * S, 0.01 * S, 1, 2.5);
    const bridgeSideX = L.bridgeW * 0.5 * 0.96;
    const swR = makeMesh('hq_bridge_side_win_r', sideWinFrameGeo, matSteelDark);
    swR.position.set(bridgeX + bridgeSideX + 0.03 * S, bridgeBaseY + L.bridgeH * 0.56, bridgeZ + 0.08 * S);
    const sgR = makeMesh('hq_bridge_side_glass_r', sideWinGlassGeo, matGlass, false);
    sgR.position.set(bridgeX + bridgeSideX + 0.04 * S, bridgeBaseY + L.bridgeH * 0.56, bridgeZ + 0.08 * S);
    const swL = makeMesh('hq_bridge_side_win_l', sideWinFrameGeoL, matSteelDark);
    swL.position.set(bridgeX - bridgeSideX - 0.03 * S, bridgeBaseY + L.bridgeH * 0.56, bridgeZ + 0.08 * S);
    const sgL = makeMesh('hq_bridge_side_glass_l', sideWinGlassGeo, matGlass, false);
    sgL.position.set(bridgeX - bridgeSideX - 0.04 * S, bridgeBaseY + L.bridgeH * 0.56, bridgeZ + 0.08 * S);
    animGroup.add(swR, sgR, swL, sgL);
    sideWinFrameGeo.dispose();
    sideWinFrameGeoL.dispose();
    sideWinGlassGeo.dispose();

    const bridgeRoofY = bridgeBaseY + L.bridgeH - 0.04 * S;
    const bridgeRoofW = L.bridgeW + 0.38 * S;
    const bridgeRoofD = L.bridgeD + 0.38 * S;
    const bridgeRoof = markNamedPart(makeMesh(
        'hq_bridge_flared_roof',
        makeFlaredRoof(bridgeRoofW, L.roofPitchH, bridgeRoofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    bridgeRoof.position.set(bridgeX, bridgeRoofY, bridgeZ);
    animGroup.add(bridgeRoof);

    const gHalfD = L.bridgeD * 0.45;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 6; k++) {
        const gz = -gHalfD + (k / 6) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.bridgeW * 0.45, gz, bridgeRoofW, L.roofPitchH, bridgeRoofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const gab = makeMesh(`hq_bridge_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matArmor);
        gab.position.set(bridgeX + sgn * (L.bridgeW * 0.44), bridgeRoofY, bridgeZ);
        animGroup.add(gab);
    }
    gableGeo.dispose();

    const ridgeTopY = bridgeRoofY + L.roofPitchH + 0.08 * S;
    const bridgeRidge = makeMesh(
        'hq_bridge_ridge_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeRoofW + 0.08 * S, 0.14 * S, 0.22 * S, 0.03 * S, 1, 2.5)),
        matSteelDark
    );
    bridgeRidge.position.set(bridgeX, ridgeTopY, bridgeZ);
    animGroup.add(bridgeRidge);

    // Roof HVAC Units & Status Beacon (Top-Down Detail)
    const hvacGeo = makeRecessedPanel(0.56 * S, 0.34 * S, 0.56 * S, 0.08 * S, 0.08 * S, 0.02 * S, { face: '+y' });
    const hvac1 = makeMesh('hq_roof_hvac_1', hvacGeo, matSteelBright);
    hvac1.position.set(L.hallCenterX + L.hallW * 0.34, hallRoofY + 0.36 * S, L.hallCenterZ + L.hallD * 0.26);
    const hvac2 = makeMesh('hq_roof_hvac_2', hvacGeo, matSteelBright);
    hvac2.position.set(L.hallCenterX + L.hallW * 0.34, hallRoofY + 0.36 * S, L.hallCenterZ - L.hallD * 0.22);
    animGroup.add(hvac1, hvac2);
    hvacGeo.dispose();

    const beaconMast = makeMesh('hq_roof_beacon_post', makeRoundedBox(0.10 * S, 0.44 * S, 0.10 * S, 0.02 * S, 1, 2.5), matSteelDark);
    beaconMast.position.set(bridgeX + L.bridgeW * 0.30, ridgeTopY + 0.22 * S, bridgeZ);
    const rBeacon = 0.11 * S;
    const beaconBulb = makeMesh('hq_roof_beacon_light', new THREE.SphereGeometry(rBeacon, 10, 8), matBeacon, false);
    beaconBulb.position.set(bridgeX + L.bridgeW * 0.30, ridgeTopY + 0.46 * S, bridgeZ);
    animGroup.add(beaconMast, beaconBulb);

    // 5. Rear Elevation Detail (Back-3/4 Polish: Cooling Radiators, Exhaust Pipes & Service Door)
    const rearWallZ = L.hallCenterZ - L.hallD * 0.5 * 0.96;
    const radGeo = makeRecessedPanel(0.86 * S, 1.04 * S, 0.24 * S, 0.09 * S, 0.12 * S, 0.02 * S, { face: '-z' });
    for (const [ri, rx] of [[1, -0.58 * S], [2, 0.58 * S]]) {
        const rad = makeMesh(`hq_rear_radiator_${ri}`, radGeo, matSteelDark);
        rad.position.set(L.hallCenterX + rx, deckY + 1.56 * S, rearWallZ - 0.06 * S);
        animGroup.add(rad);
    }
    radGeo.dispose();

    const rPipe = 0.10 * S;
    for (const [pi, px] of [[1, -0.96 * S], [2, 0.96 * S]]) {
        const pipePts = [
            [L.hallCenterX + px, deckY + 0.65 * S, rearWallZ - 0.02 * S],
            [L.hallCenterX + px, deckY + 0.65 * S, rearWallZ - 0.32 * S],
            [L.hallCenterX + px, deckY + L.hallH + 0.52 * S, rearWallZ - 0.32 * S],
            [L.hallCenterX + px, deckY + L.hallH + 0.66 * S, rearWallZ - 0.44 * S]
        ];
        const pipe = makeMesh(
            `hq_rear_exhaust_stack_${pi}`,
            makeTaperedTube(pipePts, [rPipe, rPipe, rPipe * 0.92, rPipe * 0.85], 16, 10),
            matSteelBright
        );
        animGroup.add(pipe);
    }

    const rearDoor = makeMesh(
        'hq_rear_service_door',
        makeRecessedPanel(0.76 * S, 1.32 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.018 * S, { face: '-z' }),
        matSteelDark
    );
    rearDoor.position.set(L.hallCenterX, deckY + 0.66 * S, rearWallZ - 0.06 * S);
    animGroup.add(rearDoor);

    // 6. Right-Side Open Fabrication Bay Deck + Stacked Girders & Supply Crates
    const fabPad = markNamedPart(makeMesh(
        'hq_fabrication_bay_pad',
        makeRoundedBox(L.bayW, 0.14 * S, L.bayD, 0.03 * S, 2, 2.5),
        matSteelDark
    ));
    fabPad.position.set(L.bayCenterX, deckY + 0.07 * S, L.bayCenterZ);
    animGroup.add(fabPad);

    const bayTopY = deckY + 0.14 * S;
    const stripeFront = makeMesh('hq_bay_curb_front', makeRoundedBox(L.bayW + 0.08 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.5), matHazard);
    stripeFront.position.set(L.bayCenterX, deckY + 0.06 * S, L.bayCenterZ + L.bayD * 0.5 + 0.04 * S);
    const stripeBack = makeMesh('hq_bay_curb_back', makeRoundedBox(L.bayW + 0.08 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.5), matHazard);
    stripeBack.position.set(L.bayCenterX, deckY + 0.06 * S, L.bayCenterZ - L.bayD * 0.5 - 0.04 * S);
    animGroup.add(stripeFront, stripeBack);

    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 1.55 * S, 0.025 * S, 1, 2.5));
    for (let gi = 0; gi < 3; gi++) {
        const g = makeMesh(`hq_steel_girder_${gi + 1}`, girderGeo, matSteelBright);
        g.position.set(L.bayCenterX - 0.24 * S + gi * 0.24 * S, bayTopY + 0.08 * S, L.bayCenterZ - 0.45 * S);
        animGroup.add(g);
    }
    girderGeo.dispose();

    const crateGeo = makeRoundedBox(0.54 * S, 0.46 * S, 0.54 * S, 0.035 * S, 2, 2.45);
    const crate1 = makeMesh('hq_supply_crate_1', crateGeo, matCrate);
    crate1.position.set(L.bayCenterX + 0.18 * S, bayTopY + 0.23 * S, L.bayCenterZ + 0.85 * S);
    crate1.rotation.y = 0.14;
    const crate2 = makeMesh('hq_supply_crate_2', crateGeo, matCrate);
    crate2.position.set(L.bayCenterX - 0.36 * S, bayTopY + 0.23 * S, L.bayCenterZ + 0.96 * S);
    crate2.rotation.y = -0.22;
    animGroup.add(crate1, crate2);
    crateGeo.dispose();

    // 7. Hero Asymmetric Structure Knob: Overhead Gantry Crane, Comms Dish & Aux Generator
    if (hasGantryCrane) {
        const craneH = L.hallH + 1.15 * S;
        const craneTopY = deckY + craneH;
        const legX1 = L.bayCenterX - L.bayW * 0.44;
        const legX2 = L.bayCenterX + L.bayW * 0.44;
        const legZFront = L.bayCenterZ + L.bayD * 0.42;
        const legZBack = L.bayCenterZ - L.bayD * 0.42;

        const footGeo = makeRoundedBox(0.32 * S, 0.16 * S, 0.32 * S, 0.03 * S, 1, 2.5);
        for (const [li, lx, lz] of [
            ['fl', legX1, legZFront], ['fr', legX2, legZFront],
            ['bl', legX1, legZBack], ['br', legX2, legZBack]
        ]) {
            const foot = makeMesh(`hq_crane_foot_${li}`, footGeo, matSteelDark);
            foot.position.set(lx, bayTopY + 0.06 * S, lz);
            animGroup.add(foot);
            makeStrutBetween(
                `hq_crane_leg_${li}`,
                [lx, bayTopY + 0.08 * S, lz],
                [lx, craneTopY, lz],
                0.085 * S,
                matHazard,
                { parent: animGroup, embed: 0.04 * S }
            );
        }
        footGeo.dispose();

        // Cross-bracing on outer gantry side (+X)
        makeStrutBetween('hq_crane_brace_1', [legX2, bayTopY + 0.30 * S, legZFront], [legX2, craneTopY - 0.35 * S, legZBack], 0.045 * S, matSteelDark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('hq_crane_brace_2', [legX2, bayTopY + 0.30 * S, legZBack], [legX2, craneTopY - 0.35 * S, legZFront], 0.045 * S, matSteelDark, { parent: animGroup, embed: 0.03 * S });

        // Top Longitudinal Rail Beams
        const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.28 * S, L.bayD + 0.42 * S, 0.035 * S, 2, 2.5));
        const railL = markNamedPart(makeMesh('hq_crane_rail_l', railBeamGeo, matHazard));
        railL.position.set(legX1, craneTopY + 0.08 * S, L.bayCenterZ);
        const railR = markNamedPart(makeMesh('hq_crane_rail_r', railBeamGeo, matHazard));
        railR.position.set(legX2, craneTopY + 0.08 * S, L.bayCenterZ);
        animGroup.add(railL, railR);
        railBeamGeo.dispose();

        // Spanning Overhead Gantry Bridge + Hoist Trolley + Hook Block
        const trolleyZ = L.bayCenterZ - 0.18 * S;
        const gantryBridge = markNamedPart(makeMesh(
            'hq_gantry_bridge_girder',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.36 * S, 0.30 * S, 0.42 * S, 0.04 * S, 2, 2.5)),
            matHazard
        ));
        gantryBridge.position.set(L.bayCenterX, craneTopY + 0.30 * S, trolleyZ);
        animGroup.add(gantryBridge);

        const trolley = makeMesh(
            'hq_gantry_hoist_trolley',
            makeRoundedBox(0.52 * S, 0.32 * S, 0.52 * S, 0.04 * S, 2, 2.5),
            matSteelDark
        );
        trolley.position.set(L.bayCenterX + 0.05 * S, craneTopY + 0.12 * S, trolleyZ);
        animGroup.add(trolley);

        const hookY = craneTopY - 1.15 * S;
        for (const dx of [-0.10 * S, 0.10 * S]) {
            makeStrutBetween(
                `hq_hoist_cable_${dx > 0 ? 'l' : 'r'}`,
                [L.bayCenterX + 0.05 * S + dx, craneTopY, trolleyZ],
                [L.bayCenterX + 0.05 * S + dx, hookY + 0.14 * S, trolleyZ],
                0.018 * S,
                matSteelBright,
                { parent: animGroup, embed: 0.02 * S }
            );
        }
        const hookBlock = markNamedPart(makeMesh(
            'hq_crane_hook_block',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.22 * S, 0.04 * S, 2, 2.5)),
            matHazard
        ));
        hookBlock.position.set(L.bayCenterX + 0.05 * S, hookY, trolleyZ);
        animGroup.add(hookBlock);

        // Roof Parabolic Comms Dish on Command Bridge
        const dishX = bridgeX - L.bridgeW * 0.28;
        const dishZ = bridgeZ - L.bridgeD * 0.12;
        const dishPedestal = makeMesh('hq_comms_pedestal', makeRoundedBox(0.24 * S, 0.42 * S, 0.24 * S, 0.04 * S, 1, 2.5), matSteelDark);
        dishPedestal.position.set(dishX, ridgeTopY + 0.18 * S, dishZ);
        animGroup.add(dishPedestal);

        const rDish = 0.48 * S;
        const dishProfile = [
            [0, 0], [rDish * 0.28, 0.02 * S], [rDish * 0.72, 0.11 * S],
            [rDish, 0.22 * S], [rDish * 0.94, 0.26 * S], [rDish * 0.24, 0.08 * S], [0, 0.06 * S]
        ];
        const dishMesh = markNamedPart(makeMesh('hq_comms_radar_dish', makeLatheProfile(dishProfile, 16), matSteelBright));
        dishMesh.position.set(dishX, ridgeTopY + 0.50 * S, dishZ);
        dishMesh.rotation.set(0.62, 0.35, 0);
        animGroup.add(dishMesh);

        // Side Auxiliary Power Generator on Left Plinth Apron (Clamped Inside Plinth)
        const genBody = markNamedPart(makeMesh(
            'hq_aux_power_generator',
            makeRoundedBox(0.58 * S, 0.86 * S, 1.18 * S, 0.06 * S, 2, 2.45),
            matSteelDark
        ));
        const genX = Math.max(
            -L.plinthW * 0.5 + 0.46 * S,
            L.hallCenterX - L.hallW * 0.5 - 0.38 * S
        );
        genBody.position.set(genX, deckY + 0.43 * S, L.hallCenterZ + 0.15 * S);
        animGroup.add(genBody);

        const genCore = makeMesh(
            'hq_aux_generator_core',
            makeRoundedBox(0.62 * S, 0.18 * S, 0.72 * S, 0.03 * S, 1, 2.5),
            matGlow,
            false
        );
        genCore.position.set(genX, deckY + 0.58 * S, L.hallCenterZ + 0.15 * S);
        animGroup.add(genCore);
    }

    // 8. Hardware Interface Sockets & Colliders
    addSocket('front_entry', animGroup, [L.hallCenterX, deckY, L.plinthD * 0.5 + 0.35 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [bridgeX, ridgeTopY + 0.16 * S, bridgeZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_exhaust', animGroup, [L.hallCenterX + 0.96 * S, deckY + L.hallH + 0.68 * S, rearWallZ - 0.44 * S], [0, Math.PI, 0], {
        accepts: ['vfx_trail', 'vfx_status']
    });

    addAutoCollider([plinth, hallBody, bridgeMesh], {
        name: 'col_hq_command_hall', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([fabPad, crate1, crate2], {
        name: 'col_hq_fabrication_bay', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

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