// Asset: pit_lane_garage_bay | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m motorsport pit lane garage bay with recessed interior, tire stacks,
// cantilevered canopy, articulated overhead air-hose boom, and apex kerb pit wall.

export const meta = {
    id: 'pit_lane_garage_bay',
    name: 'Pit Lane Garage Bay',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'tiling_surface', 'pit_stop_bay'],
    sceneTags: ['racing', 'pit_lane', 'garage', 'motorsport', 'track', 'modular', 'paddock'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scuderia_red', options: ['scuderia_red', 'apex_carbon', 'gulf_racing'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyOverhang: { type: 'number', group: 'proportion', default: 1.8, min: 1.2, max: 2.4, step: 0.2 },
        tireStackCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasPitGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Scuderia Pit Bay', values: { colorway: 'scuderia_red', accentColor: '', canopyOverhang: 1.8, tireStackCount: 3, hasPitGantry: true, nightMode: false } },
        compact_min: { label: 'Compact Open Bay', values: { colorway: 'scuderia_red', accentColor: '', canopyOverhang: 1.2, tireStackCount: 1, hasPitGantry: false, nightMode: false } },
        grand_max: { label: 'Endurance Full Pit', values: { colorway: 'gulf_racing', accentColor: '', canopyOverhang: 2.4, tireStackCount: 4, hasPitGantry: true, nightMode: false } },
        night_or_state: { label: 'Night Race Pit Lane', values: { colorway: 'apex_carbon', accentColor: '#00E5FF', canopyOverhang: 2.0, tireStackCount: 3, hasPitGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Gulf Classic Bay', values: { colorway: 'gulf_racing', accentColor: '#FF9E2C', canopyOverhang: 1.6, tireStackCount: 2, hasPitGantry: false, nightMode: false } }
    },
    relatedAssets: ['pit_wall_timing_stand', 'apex_kerb_straight_track', 'formula_pit_crew_trolley', 'racing_start_finish_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scuderia_red', 'apex_carbon', 'gulf_racing'], 'scuderia_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyOverhang = clamp(options.canopyOverhang, 1.2, 2.4, 1.8);
    const tireStackCount = clampInt(options.tireStackCount, 1, 4, 3);
    const hasPitGantry = options.hasPitGantry !== undefined ? Boolean(options.hasPitGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, canopyOverhang, tireStackCount, hasPitGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        scuderia_red: {
            team: '#C93B4B', trim: '#FFF6E5', asphalt: '#2E333B', concrete: '#7A828E',
            epoxy: '#4B525E', steel: '#B8C4D0', darkMetal: '#3A414A', rubber: '#23272E',
            stripe: '#F2C94C', glow: '#FF9E2C', signal: '#FF3B4E', tireBand: '#E53935'
        },
        apex_carbon: {
            team: '#2A3442', trim: '#DCE4EE', asphalt: '#232830', concrete: '#5E6672',
            epoxy: '#363E4A', steel: '#A8B6C6', darkMetal: '#262C35', rubber: '#1C2026',
            stripe: '#00E5FF', glow: '#00E5FF', signal: '#FF3B6B', tireBand: '#00E5FF'
        },
        gulf_racing: {
            team: '#4FA8D5', trim: '#F47B2A', asphalt: '#30353D', concrete: '#868D98',
            epoxy: '#586270', steel: '#C2CDD8', darkMetal: '#3E4652', rubber: '#252930',
            stripe: '#FFF6E5', glow: '#FF9E2C', signal: '#FF3B4E', tireBand: '#F47B2A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.scuderia_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        bayW: 4.0,
        laneW: 4.0,
        bayCenterX: -2.0,
        laneCenterX: 2.0,
        deckH: 0.18,
        bayFloorY: 0.20,
        bayClearH: 3.40,
        ceilingY: 3.60,
        roofH: 0.56,
        roofTopY: 4.16,
        wallThick: 0.26,
        partyThick: 0.24,
        canopyOverhang,
        canopyThick: 0.36,
        canopyBotY: 3.68,
        pitWallX: 3.80,
        pitWallW: 0.36,
        pitWallH: 0.86,
        kerbW: 0.34,
        kerbH: 0.10,
        rTireOuter: 0.25,
        rTireTube: 0.105,
        rWheelHub: 0.13,
        rTank: 0.13,
        rHose: 0.028,
        smooth: roleProfile.smoothness || 2.5
    });

    const matAsphalt = makeMat('mat_pit_asphalt', 'stone_mineral', { color: pal.asphalt, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matConcrete = makeMat('mat_pit_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.84, metalness: 0.03, microKind: 'stone' });
    const matEpoxy = makeMat('mat_bay_epoxy', 'primary_surface', { color: pal.epoxy, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines' });
    const matTeam = makeMat('mat_team_livery', 'primary_surface', { color: pal.team, roughness: 0.36, metalness: 0.14, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_team_trim', 'cloth_accent', { color: pal.trim, roughness: 0.56, metalness: 0.04 });
    const matStripe = makeMat('mat_pit_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.58, metalness: 0.03 });
    const matSteel = makeMat('mat_bay_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matDarkMetal = makeMat('mat_bay_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal' });
    const matRubber = makeMat('mat_tire_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matTireBand = makeMat('mat_tire_band', 'cloth_accent', { color: pal.tireBand, roughness: 0.48, metalness: 0.06 });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.50, depthWrite: false });
    const matGlow = makeMat('mat_bay_led_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignalRed = makeMat('mat_pit_signal_red', 'emissive_core', {
        color: pal.signal, roughness: 0.16, metalness: 0.08,
        emissive: pal.signal, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: pal.signal, dayEmissiveIntensity: 0.35, nightEmissive: pal.signal, nightEmissiveIntensity: 1.45
    });

    const matFasciaDecal = makeCanvasDecal('mat_pit_fascia_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.team;
        ctx.fillRect(0, 0, w, h * 0.22);
        ctx.fillRect(0, h * 0.84, w, h * 0.16);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(28, h * 0.28, 108, h * 0.48);
        ctx.fillStyle = '#1B2028';
        ctx.font = '900 66px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', 82, h * 0.53, 96);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '800 50px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('APEX MOTORSPORT', 156, h * 0.44, 336);
        ctx.fillStyle = pal.stripe;
        ctx.font = '700 28px sans-serif';
        ctx.fillText('PIT LANE GARAGE BAY', 156, h * 0.69, 336);
    }, {
        width: 512, height: 192, roughness: 0.38, metalness: 0.08, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.10, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
    });

    const matApronDecal = makeCanvasDecal('mat_pit_apron_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.stripe;
        ctx.font = '900 108px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIT 07', w * 0.5, h * 0.42, w - 72);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '800 44px sans-serif';
        ctx.fillText('STOP BOX ▲', w * 0.5, h * 0.76, w - 72);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, alphaTest: 0.35, polygonOffset: true });

    const matTelemetryDecal = makeCanvasDecal('mat_pit_telemetry_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = '700 24px monospace';
        ctx.fillText('LAP 42  1:18.402', 20, 42, w - 40);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('TIRE TEMP  98C', 20, 78, w - 40);
        ctx.strokeStyle = '#56A846';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(20, 165);
        ctx.lineTo(75, 132);
        ctx.lineTo(130, 148);
        ctx.lineTo(190, 102);
        ctx.lineTo(236, 118);
        ctx.stroke();
    }, {
        width: 256, height: 192, roughness: 0.16, metalness: 0.08, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scuderia_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pit_asphalt) matByName.mat_pit_asphalt.color.set(p.asphalt);
        if (matByName.mat_pit_concrete) matByName.mat_pit_concrete.color.set(p.concrete);
        if (matByName.mat_bay_epoxy) matByName.mat_bay_epoxy.color.set(p.epoxy);
        if (matByName.mat_team_livery) matByName.mat_team_livery.color.set(p.team);
        if (matByName.mat_team_trim) matByName.mat_team_trim.color.set(p.trim);
        if (matByName.mat_pit_stripe) matByName.mat_pit_stripe.color.set(p.stripe);
        if (matByName.mat_tire_band) matByName.mat_tire_band.color.set(p.tireBand);
        if (matByName.mat_bay_led_glow) {
            matByName.mat_bay_led_glow.color.set(g);
            setDayEmissive(matByName.mat_bay_led_glow, g, 0.28);
            setNightEmissive(matByName.mat_bay_led_glow, g, 1.55);
        }
        if (matByName.mat_pit_signal_red) {
            matByName.mat_pit_signal_red.color.set(p.signal);
            setDayEmissive(matByName.mat_pit_signal_red, p.signal, 0.35);
            setNightEmissive(matByName.mat_pit_signal_red, p.signal, 1.45);
        }
    });

    // ---- 1. Primary Modular 8.0m Slabs (Z-flat for seamless end-to-end tiling) ----
    const pitApron = markNamedPart(makeMesh('pit_lane_asphalt_slab', makeRoundedBox(L.laneW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }), matAsphalt));
    pitApron.position.set(L.laneCenterX, L.deckH * 0.5, 0);
    animGroup.add(pitApron);

    const bayFloor = markNamedPart(makeMesh('garage_epoxy_floor', makeRoundedBox(L.bayW, L.bayFloorY, L.snap, 0.015, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }), matEpoxy));
    bayFloor.position.set(L.bayCenterX, L.bayFloorY * 0.5, 0);
    animGroup.add(bayFloor);

    // Recessed drainage channel between garage floor and pit apron
    const drainGeo = makeRecessedPanel(0.24, 0.05, 3.20, 0.035, 0.035, 0.005, { upAxis: '+y' });
    for (const dz of [-2.0, 2.0]) {
        const drain = makeMesh(`pit_threshold_drain_${dz > 0 ? 'f' : 'r'}`, drainGeo, matDarkMetal);
        drain.position.set(0.22, L.deckH - 0.018, dz);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // Raised solid pit-stop box markings (height >= 0.014m, zero polygonOffset)
    const fastLaneLine = makeMesh('pit_fast_lane_divider', makeRoundedBox(0.12, 0.015, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matStripe);
    fastLaneLine.position.set(2.85, L.deckH + 0.0075, 0);
    animGroup.add(fastLaneLine);

    const boxSideGeo = makeRoundedBox(0.10, 0.015, 4.40, 0.003, 1, 2.6);
    const boxFrontGeo = makeRoundedBox(1.80, 0.015, 0.12, 0.003, 1, 2.6);
    for (const bx of [0.68, 2.38]) {
        const line = makeMesh(`pit_box_rail_${bx > 1.5 ? 'out' : 'in'}`, boxSideGeo, matTrim);
        line.position.set(bx, L.deckH + 0.0075, 0);
        animGroup.add(line);
    }
    for (const bz of [-2.16, 2.16]) {
        const bar = makeMesh(`pit_box_cap_${bz > 0 ? 'f' : 'r'}`, boxFrontGeo, matStripe);
        bar.position.set(1.53, L.deckH + 0.0075, bz);
        animGroup.add(bar);
    }
    boxSideGeo.dispose(); boxFrontGeo.dispose();

    mountSurfaceDecal('pit_apron_stencil_decal', pitApron, matApronDecal, [1.55, 2.85], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.46, 0], rollDeg: -90
    });

    // ---- 2. Outer Pit Wall & Alternating Red/White Apex Kerb (+X edge) ----
    const kerbCount = 8;
    const kerbLen = L.snap / kerbCount;
    const kerbGeo = makeRoundedBox(L.kerbW, L.kerbH, kerbLen - 0.014, 0.014, { segments: 1, smoothness: 2.4 });
    for (let i = 0; i < kerbCount; i++) {
        const kz = -L.halfSnap + (i + 0.5) * kerbLen;
        const kerb = makeMesh(`pit_apex_kerb_${i + 1}`, kerbGeo, i % 2 === 0 ? matTeam : matTrim);
        kerb.position.set(3.46, L.deckH + L.kerbH * 0.5 - 0.015, kz);
        animGroup.add(kerb);
    }
    kerbGeo.dispose();

    const pitWall = markNamedPart(makeMesh('pit_outer_wall', makeRoundedBox(L.pitWallW, L.pitWallH, L.snap, 0.025, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }), matConcrete));
    pitWall.position.set(L.pitWallX, L.deckH + L.pitWallH * 0.5 - 0.02, 0);
    animGroup.add(pitWall);

    const pitWallCap = makeMesh('pit_outer_wall_stripe', makeRoundedBox(L.pitWallW + 0.03, 0.12, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matTeam);
    pitWallCap.position.set(L.pitWallX, L.deckH + L.pitWallH + 0.03, 0);
    animGroup.add(pitWallCap);

    // ---- 3. Garage Bay Architecture (Open-Front Recessed Bay + Rear Paddock Detail) ----
    const rearWall = markNamedPart(makeMesh('garage_rear_wall', makeRoundedBox(L.wallThick, L.bayClearH, L.snap - 0.04, 0.02, 1, L.smooth), matConcrete));
    rearWall.position.set(-L.bayW + L.wallThick * 0.5 + 0.02, L.bayFloorY + L.bayClearH * 0.5 - 0.01, 0);
    animGroup.add(rearWall);

    const partyWallW = L.bayW - L.wallThick - 0.08;
    const partyWallGeo = makeRoundedBox(partyWallW, L.bayClearH, L.partyThick, 0.018, 1, L.smooth);
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, L.bayClearH, 0.28, 0.02, 1, 2.5));
    const trimStripeGeo = makeRoundedBox(partyWallW - 0.08, 0.22, 0.03, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'r';
        const pw = markNamedPart(makeMesh(`garage_party_wall_${tag}`, partyWallGeo, matConcrete));
        pw.position.set(-L.bayW + L.wallThick + 0.02 + partyWallW * 0.5, L.bayFloorY + L.bayClearH * 0.5 - 0.01, sgn * (L.halfSnap - L.partyThick * 0.5 - 0.02));
        animGroup.add(pw);

        const wallBand = makeMesh(`garage_inner_stripe_${tag}`, trimStripeGeo, matTeam);
        wallBand.position.set(-L.bayW + L.wallThick + 0.04 + partyWallW * 0.5, L.bayFloorY + 1.25, sgn * (L.halfSnap - L.partyThick - 0.035));
        animGroup.add(wallBand);

        const col = markNamedPart(makeMesh(`garage_front_col_${tag}`, colGeo, matSteel));
        col.position.set(-0.16, L.bayFloorY + L.bayClearH * 0.5 - 0.01, sgn * (L.halfSnap - L.partyThick - 0.16));
        animGroup.add(col);
    }
    partyWallGeo.dispose(); colGeo.dispose(); trimStripeGeo.dispose();

    // Rolled-up overhead shutter drum & top slat edge under front portal
    const shutterBox = markNamedPart(makeMesh('garage_shutter_drum', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.42, 6.96, 0.024, 1, 2.4)), matDarkMetal));
    shutterBox.position.set(-0.22, L.ceilingY - 0.22, 0);
    animGroup.add(shutterBox);

    const shutterEdge = makeMesh('garage_shutter_slats', makeRoundedBox(0.08, 0.28, 6.90, 0.01, 1, 2.5), matSteel);
    shutterEdge.position.set(-0.14, L.ceilingY - 0.52, 0);
    animGroup.add(shutterEdge);

    // Main roof slab + cantilevered pit-lane canopy
    const roofSlab = markNamedPart(makeMesh('garage_roof_slab', makeRoundedBox(L.bayW, L.roofH, L.snap, 0.025, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }), matConcrete));
    roofSlab.position.set(L.bayCenterX, L.ceilingY + L.roofH * 0.5 - 0.01, 0);
    animGroup.add(roofSlab);

    const canopyDeck = markNamedPart(makeMesh('pit_canopy_deck', makeRoundedBox(L.canopyOverhang, L.canopyThick, L.snap, 0.022, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }), matSteel));
    canopyDeck.position.set(L.canopyOverhang * 0.5 - 0.02, L.canopyBotY + L.canopyThick * 0.5, 0);
    animGroup.add(canopyDeck);

    const canopyFascia = markNamedPart(makeMesh('pit_canopy_fascia', makeRoundedBox(0.14, 0.52, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matTeam));
    canopyFascia.position.set(L.canopyOverhang + 0.03, L.canopyBotY + L.canopyThick * 0.5 + 0.04, 0);
    animGroup.add(canopyFascia);

    // Diagonal steel struts supporting cantilevered canopy
    for (const sgn of [-1, 1]) {
        const zStrut = sgn * (L.halfSnap - L.partyThick - 0.16);
        makeStrutBetween(`canopy_strut_${sgn > 0 ? 'f' : 'r'}`, [-0.12, 2.86, zStrut], [L.canopyOverhang * 0.78, L.canopyBotY + 0.04, zStrut], 0.065, matDarkMetal, { embed: 0.03, parent: animGroup });
    }

    // Elevated team signboard mounted on canopy fascia with 512px decal
    const signBoard = markNamedPart(makeMesh('pit_team_signboard', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 1.05, 3.60, 0.024, 1, 2.4)), matDarkMetal));
    signBoard.position.set(L.canopyOverhang - 0.06, L.canopyBotY + L.canopyThick + 0.50, 0);
    animGroup.add(signBoard);
    mountSurfaceDecal('pit_team_sign_decal', signBoard, matFasciaDecal, [3.42, 0.92], { face: '+x', surfaceOffset: 0.005 });

    // ---- 4. Rear Paddock Wall & Rooftop Asymmetric Details (Back-3/4 & Top-Down Polish) ----
    const rearDoor = markNamedPart(makeMesh('paddock_rear_door', makeRecessedPanel(0.16, 2.15, 1.05, 0.08, 0.10, 0.012, { upAxis: '-x' }), matSteel));
    rearDoor.position.set(-L.bayW - 0.01, L.bayFloorY + 1.06, 1.65);
    animGroup.add(rearDoor);

    const ventGeo = makeRecessedPanel(0.12, 0.72, 0.96, 0.07, 0.08, 0.01, { upAxis: '-x' });
    for (const vz of [-2.2, -0.9]) {
        const vent = makeMesh(`paddock_exhaust_vent_${vz < -1.5 ? '1' : '2'}`, ventGeo, matDarkMetal);
        vent.position.set(-L.bayW + 0.01, L.bayFloorY + 2.35, vz);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // Asymmetric rooftop HVAC chiller unit (-Z side) + telemetry mast (+Z corner)
    const hvacBody = markNamedPart(makeMesh('roof_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(1.35, 0.68, 1.85, 0.03, 1, 2.4)), matSteel));
    hvacBody.position.set(-2.25, L.roofTopY + 0.32, -1.85);
    animGroup.add(hvacBody);

    const hvacFan = makeMesh('roof_hvac_fan_grate', makeRecessedPanel(0.76, 0.10, 0.76, 0.06, 0.06, 0.008, { upAxis: '+y' }), matDarkMetal);
    hvacFan.position.set(-2.25, L.roofTopY + 0.65, -1.85);
    animGroup.add(hvacFan);

    const mastBase = makeMesh('roof_telemetry_mast_base', makeRoundedBox(0.42, 0.16, 0.42, 0.02, 1, 2.5), matDarkMetal);
    mastBase.position.set(-3.15, L.roofTopY + 0.06, 2.65);
    animGroup.add(mastBase);
    makeStrutBetween('roof_telemetry_mast_pole', [-3.15, L.roofTopY + 0.08, 2.65], [-3.15, L.roofTopY + 1.55, 2.65], [0.055, 0.032], matSteel, { embed: 0.02, parent: animGroup });

    const dishBack = makeMesh('roof_telemetry_dish', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.56, 0.56, 0.05, 1, 2.2)), matTrim);
    dishBack.position.set(-3.04, L.roofTopY + 1.38, 2.65);
    dishBack.rotation.z = -0.18;
    animGroup.add(dishBack);

    const roofBeacon = makeMesh('roof_mast_beacon', makeRoundedBox(0.11, 0.14, 0.11, 0.025, 1, 2.4), matSignalRed, false);
    roofBeacon.position.set(-3.15, L.roofTopY + 1.60, 2.65);
    animGroup.add(roofBeacon);

    // ---- 5. Interior Garage Equipment (Workbench, Tool Cabinet, Tire Stacks, Air Tanks) ----
    const workbench = markNamedPart(makeMesh('garage_tool_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.96, 2.25, 0.028, 1, 2.4)), matTeam));
    workbench.position.set(-3.26, L.bayFloorY + 0.47, -1.45);
    animGroup.add(workbench);

    const benchTop = makeMesh('garage_workbench_top', makeRoundedBox(0.82, 0.07, 2.32, 0.014, 1, 2.5), matSteel);
    benchTop.position.set(-3.24, L.bayFloorY + 0.97, -1.45);
    animGroup.add(benchTop);

    const diagScreen = markNamedPart(makeMesh('garage_diag_monitor', makeRoundedBox(0.12, 0.52, 0.78, 0.018, 1, 2.5), matDarkMetal));
    diagScreen.position.set(-3.36, L.bayFloorY + 1.44, -1.45);
    animGroup.add(diagScreen);
    makeStrutBetween('garage_diag_stand', [-3.36, L.bayFloorY + 0.98, -1.45], [-3.36, L.bayFloorY + 1.24, -1.45], 0.04, matSteel, { embed: 0.02, parent: animGroup });
    mountSurfaceDecal('garage_diag_ui_decal', diagScreen, matTelemetryDecal, [0.68, 0.42], { face: '+x', surfaceOffset: 0.0045 });

    // Compressed air & nitrogen cylinders (+Z rear corner inside bay)
    const tankGeo = new THREE.CylinderGeometry(L.rTank, L.rTank, 1.18, 12);
    const tankCapGeo = new THREE.SphereGeometry(L.rTank, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    for (const tz of [1.85, 2.22]) {
        const tank = makeMesh(`garage_nitrogen_tank_${tz > 2.0 ? '1' : '2'}`, tankGeo, tz > 2.0 ? matSteel : matTeam);
        tank.position.set(-3.28, L.bayFloorY + 0.58, tz);
        animGroup.add(tank);
        const cap = makeMesh(`garage_tank_dome_${tz > 2.0 ? '1' : '2'}`, tankCapGeo, matDarkMetal);
        cap.position.set(-3.28, L.bayFloorY + 1.17, tz);
        animGroup.add(cap);
    }
    tankGeo.dispose(); tankCapGeo.dispose();

    // Tire stacks (structure knob: 1..4 stacks of 3 lean racing slicks)
    const tireGeo = new THREE.TorusGeometry(L.rTireOuter, L.rTireTube, 7, 12);
    tireGeo.rotateX(Math.PI * 0.5);
    const hubGeo = new THREE.CylinderGeometry(L.rWheelHub, L.rWheelHub, 0.14, 10);
    const bandGeo = new THREE.TorusGeometry(L.rTireOuter + 0.004, 0.018, 6, 12);
    bandGeo.rotateX(Math.PI * 0.5);

    const stackSlots = [
        [-1.35, -3.12],
        [-2.15, -3.12],
        [-1.35, 3.12],
        [-2.15, 3.12]
    ];
    for (let s = 0; s < tireStackCount; s++) {
        const [sx, sz] = stackSlots[s];
        for (let tier = 0; tier < 3; tier++) {
            const ty = L.bayFloorY + L.rTireTube + tier * (L.rTireTube * 1.92) - 0.01;
            const tire = makeMesh(`racing_tire_s${s + 1}_t${tier + 1}`, tireGeo, matRubber);
            tire.position.set(sx, ty, sz);
            animGroup.add(tire);
            const hub = makeMesh(`racing_rim_s${s + 1}_t${tier + 1}`, hubGeo, matSteel);
            hub.position.set(sx, ty, sz);
            animGroup.add(hub);
            const band = makeMesh(`racing_tire_band_s${s + 1}_t${tier + 1}`, bandGeo, matTireBand, false);
            band.position.set(sx, ty + L.rTireTube * 0.88, sz);
            animGroup.add(band);
        }
    }
    tireGeo.dispose(); hubGeo.dispose(); bandGeo.dispose();

    // ---- 6. Overhead LED Light Bars (Garage Ceiling + Canopy Underside) ----
    const ledHousingGeo = makeRoundedBox(0.24, 0.08, 2.20, 0.012, 1, 2.5);
    const ledTubeGeo = makeRoundedBox(0.14, 0.04, 2.06, 0.008, 1, 2.5);
    for (const lx of [-2.45, -1.05, L.canopyOverhang * 0.55]) {
        const ly = lx > 0 ? L.canopyBotY - 0.03 : L.ceilingY - 0.03;
        const housing = makeMesh(`overhead_led_housing_${lx.toFixed(1)}`, ledHousingGeo, matDarkMetal);
        housing.position.set(lx, ly, 0);
        animGroup.add(housing);
        const tube = makeMesh(`overhead_led_tube_${lx.toFixed(1)}`, ledTubeGeo, matGlow, false);
        tube.position.set(lx, ly - 0.045, 0);
        animGroup.add(tube);
    }
    ledHousingGeo.dispose(); ledTubeGeo.dispose();

    // ---- 7. Optional Pit-Stop Overhead Boom & Pit-Wall Telemetry Stand (Structure Knob) ----
    if (hasPitGantry) {
        const boomPivot = mountPivotAtLocal('pit_boom_pivot', animGroup, [-0.04, L.ceilingY - 0.14, -0.55], {
            role: 'gantry_boom', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-55, 55] }
        });
        const boomLen = L.canopyOverhang + 0.65;
        const boomArm = markNamedPart(makeMesh('pit_boom_arm', bakeConvexEdgeHighlight(makeRoundedBox(boomLen, 0.14, 0.16, 0.018, 1, 2.5)), matSteel));
        boomArm.position.set(boomLen * 0.5, 0, 0);
        boomPivot.add(boomArm);

        const hose1 = makeMesh('pit_air_hose_front', makeTaperedTube([[boomLen * 0.58, -0.05, 0], [boomLen * 0.62, -0.78, 0.12], [boomLen * 0.56, -1.45, 0.04]], L.rHose, 10, 7), matStripe);
        boomPivot.add(hose1);
        const hose2 = makeMesh('pit_air_hose_rear', makeTaperedTube([[boomLen * 0.90, -0.05, 0], [boomLen * 0.94, -0.76, -0.10], [boomLen * 0.88, -1.42, -0.04]], L.rHose, 10, 7), matTeam);
        boomPivot.add(hose2);

        // Pit release traffic signal housing at boom tip
        const lightBox = markNamedPart(makeMesh('pit_release_signal_box', makeRoundedBox(0.18, 0.44, 0.20, 0.02, 1, 2.5), matDarkMetal));
        lightBox.position.set(boomLen - 0.06, -0.26, 0);
        boomPivot.add(lightBox);

        const lampRed = makeMesh('pit_signal_lamp_top', makeRoundedBox(0.10, 0.12, 0.10, 0.02, 1, 2.4), matSignalRed, false);
        lampRed.position.set(boomLen - 0.06, -0.16, 0.07);
        boomPivot.add(lampRed);

        const lampGo = makeMesh('pit_signal_lamp_bot', makeRoundedBox(0.10, 0.12, 0.10, 0.02, 1, 2.4), matGlow, false);
        lampGo.position.set(boomLen - 0.06, -0.34, 0.07);
        boomPivot.add(lampGo);

        // Pit-wall race engineer telemetry console on +X pit wall
        const standPost = makeMesh('pit_wall_console_post', makeRoundedBox(0.14, 0.68, 0.14, 0.016, 1, 2.5), matDarkMetal);
        standPost.position.set(L.pitWallX, L.deckH + L.pitWallH + 0.36, 1.35);
        animGroup.add(standPost);

        const consoleBox = markNamedPart(makeMesh('pit_wall_telemetry_console', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.56, 1.18, 0.024, 1, 2.4)), matDarkMetal));
        consoleBox.position.set(L.pitWallX - 0.06, L.deckH + L.pitWallH + 0.82, 1.35);
        animGroup.add(consoleBox);

        const consoleGlass = makeMesh('pit_wall_console_visor', makeRoundedBox(0.04, 0.48, 1.06, 0.01, 1, 2.5), matGlass, false);
        consoleGlass.position.set(L.pitWallX - 0.18, L.deckH + L.pitWallH + 0.82, 1.35);
        animGroup.add(consoleGlass);
        mountSurfaceDecal('pit_wall_telemetry_decal', consoleBox, matTelemetryDecal, [1.02, 0.44], { face: '-x', surfaceOffset: 0.005 });
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('entry_port', animGroup, [L.laneCenterX, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.laneCenterX, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('interior_socket', animGroup, [L.bayCenterX + 0.4, L.bayFloorY, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [L.bayCenterX, L.roofTopY, 0.65], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([pitApron, bayFloor], { name: 'col_pit_lane_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([rearWall, roofSlab], { name: 'col_garage_building', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pitWall, { name: 'col_pit_outer_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}