// Asset: airport_checkin_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Ergonomic airport check-in workstation with baggage scale, POS rig, rear drawer/door, and optional flight gantry.

export const meta = {
    id: 'airport_checkin_counter',
    name: 'Airport Check-In Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'baggage_scale', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['airport', 'checkin', 'counter', 'terminal', 'aviation', 'desk', 'baggage', 'retail', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'skyline_blue', options: ['skyline_blue', 'business_gold', 'emerald_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.90, min: 1.60, max: 2.30, step: 0.15 },
        hasOverheadSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Skyline Terminal Counter', values: { colorway: 'skyline_blue', accentColor: '', widthSpan: 1.90, hasOverheadSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Express Desk', values: { colorway: 'emerald_express', accentColor: '', widthSpan: 1.60, hasOverheadSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Business Class Open Desk', values: { colorway: 'business_gold', accentColor: '', widthSpan: 2.30, hasOverheadSign: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Red-Eye Night Terminal', values: { colorway: 'skyline_blue', accentColor: '#00E5FF', widthSpan: 1.90, hasOverheadSign: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low-Profile VIP Counter', values: { colorway: 'business_gold', accentColor: '#FF9E2C', widthSpan: 2.05, hasOverheadSign: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_baggage_cart', 'airport_boarding_gate', 'airport_departure_board', 'airport_security_scanner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['skyline_blue', 'business_gold', 'emerald_express'], 'skyline_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.30, 1.90);
    const hasOverheadSign = options.hasOverheadSign !== undefined ? Boolean(options.hasOverheadSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadSign, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        skyline_blue: {
            body: '#EEF3F8', trim: '#2359B8', top: '#C79B6B', steel: '#BCC8D4',
            frame: '#303845', rubber: '#262B32', pad: '#2B3E58', glow: '#00E5FF',
            signBg: '#122544', gateCode: 'A12', airline: 'SKYLINE AIR'
        },
        business_gold: {
            body: '#F4F1EA', trim: '#2B3442', top: '#8A5B36', steel: '#D4A24C',
            frame: '#242933', rubber: '#282C32', pad: '#4A3628', glow: '#FF9E2C',
            signBg: '#1C222D', gateCode: 'B04', airline: 'PREMIER JET'
        },
        emerald_express: {
            body: '#EFF5F2', trim: '#1E7A58', top: '#D2B084', steel: '#B6C4CE',
            frame: '#2C3734', rubber: '#252B2A', pad: '#214A3B', glow: '#34E89E',
            signBg: '#103428', gateCode: 'C08', airline: 'EXPRESS AIR'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.skyline_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalW = widthSpan * S;
    const counterW = totalW * 0.66;
    const scaleW = totalW * 0.34;
    const counterCX = scaleW * 0.5;
    const scaleCX = -counterW * 0.5 + 0.015 * S;
    const deskD = 0.84 * S;

    const L = strictLayout({
        S, totalW, counterW, scaleW, counterCX, scaleCX, deskD,
        deskH: 0.78 * S, topThick: 0.045 * S, kickH: 0.095 * S,
        frontWallThick: 0.14 * S, ledgeH: 1.08 * S, ledgeD: 0.30 * S,
        ledgeZ: deskD * 0.5 - 0.14 * S,
        pedW: Math.min(0.42 * S, counterW * 0.32), pedH: 0.65 * S, pedD: deskD - 0.18 * S,
        drawerW: Math.min(0.36 * S, counterW * 0.27), drawerH: 0.13 * S, drawerD: 0.46 * S, drawerStroke: 0.28 * S,
        scaleH: 0.22 * S, scaleD: deskD * 0.94,
        signY: 2.08 * S, signW: counterW * 0.92, signH: 0.34 * S, signD: 0.09 * S,
        rPost: 0.024 * S, rRoller: 0.022 * S, hasOverheadSign: hasOverheadSign ? 1 : 0
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_counter_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_counter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.06
    });
    const matTop = makeMat('mat_counter_top', 'wood_natural', {
        color: pal.top, roughness: 0.70, metalness: 0.02
    });
    const matSteel = makeMat('mat_counter_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_counter_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_conveyor_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matPad = makeMat('mat_desk_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matPaper = makeMat('mat_boarding_paper', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.84, metalness: 0.0
    });
    const matGlass = makeMat('mat_privacy_glass', 'glass_clear', {
        color: '#C8ECFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_checkin_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.fillRect(24, 24, 18, h - 48);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.gateCode, 60, h * 0.44, 150);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#DCE9F8';
        ctx.fillText('CHECK-IN', 225, h * 0.36, w - 255);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = glowHex;
        ctx.fillText(pal.airline, 225, h * 0.68, w - 255);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.05, transparent: false });

    const matFlightSignDecal = makeCanvasDecal('mat_flight_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${pal.airline}  •  DEPARTURES`, 24, 24, w - 48);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 72px sans-serif';
        ctx.fillText(pal.gateCode, 24, h * 0.58, 155);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText('CHECK-IN OPEN', 195, h * 0.46, w - 220);
        ctx.fillStyle = '#9FE8B5';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('FLT 408  •  ON TIME  •  BAG DROP', 195, h * 0.76, w - 220);
    }, {
        width: 512, height: 192, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matScaleLedDecal = makeCanvasDecal('mat_scale_led_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D141C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#33485E';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('23.4 KG', w * 0.5, h * 0.44, w - 32);
        ctx.fillStyle = '#8CF0A8';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('MAX 32 KG • OK', w * 0.5, h * 0.78, w - 32);
    }, {
        width: 256, height: 128, roughness: 0.16, metalness: 0.04, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matMonitorDecal = makeCanvasDecal('mat_pos_monitor_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0F1A2B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, 40);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('DCS CHECK-IN TERMINAL', 16, 20, w - 32);
        ctx.fillStyle = '#1B2D47';
        ctx.fillRect(16, 56, w - 32, 74);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SEAT 14A • BOARDING', 28, 94, w - 56);
        ctx.fillStyle = '#86A8C8';
        ctx.font = '18px monospace';
        ctx.fillText('BAG TAG: #849201  [OK]', 20, 162, w - 40);
        ctx.fillStyle = '#56D68B';
        ctx.fillRect(20, 192, w * 0.62, 18);
        ctx.fillStyle = '#2A415E';
        ctx.fillRect(20, 224, w * 0.80, 14);
    }, {
        width: 384, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.skyline_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_body) matByName.mat_counter_body.color.set(p.body);
        if (matByName.mat_counter_trim) matByName.mat_counter_trim.color.set(p.trim);
        if (matByName.mat_counter_top) matByName.mat_counter_top.color.set(p.top);
        if (matByName.mat_counter_steel) matByName.mat_counter_steel.color.set(p.steel);
        if (matByName.mat_counter_frame) matByName.mat_counter_frame.color.set(p.frame);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_counter_glow) {
            matByName.mat_counter_glow.color.set(g);
            setDayEmissive(matByName.mat_counter_glow, g, 0.28);
            setNightEmissive(matByName.mat_counter_glow, g, 1.55);
        }
        if (matByName.mat_flight_sign_decal) {
            setDayEmissive(matByName.mat_flight_sign_decal, '#FFFFFF', 0.25);
            setNightEmissive(matByName.mat_flight_sign_decal, '#FFFFFF', 0.95);
        }
        if (matByName.mat_scale_led_decal) {
            setDayEmissive(matByName.mat_scale_led_decal, g, 0.30);
            setNightEmissive(matByName.mat_scale_led_decal, g, 1.05);
        }
        if (matByName.mat_pos_monitor_decal) {
            setDayEmissive(matByName.mat_pos_monitor_decal, '#FFFFFF', 0.22);
            setNightEmissive(matByName.mat_pos_monitor_decal, '#FFFFFF', 0.85);
        }
    });

    const counterGroup = makeGroup('counter_main_assembly');
    animGroup.add(counterGroup);

    // 1. Main Counter Plinth, Front Modesty Shell & Transaction Ledge
    const kickPlinth = markNamedPart(makeMesh(
        'counter_kick_plinth',
        makeRoundedBox(L.counterW - 0.04 * S, L.kickH, L.deskD - 0.05 * S, 0.012 * S, 2, 2.5),
        matFrame
    ));
    kickPlinth.position.set(L.counterCX, L.kickH * 0.5, 0);
    counterGroup.add(kickPlinth);

    const frontWallH = L.ledgeH - L.kickH - 0.025 * S;
    const frontWallZ = L.deskD * 0.5 - L.frontWallThick * 0.5;
    const frontShell = markNamedPart(makeMesh(
        'counter_front_facade',
        makeRecessedPanel(L.counterW, frontWallH, L.frontWallThick, 0.075 * S, 0.026 * S, 0.012 * S, { face: '+z' }),
        matBody
    ));
    frontShell.position.set(L.counterCX, L.kickH + frontWallH * 0.5 - 0.008 * S, frontWallZ);
    counterGroup.add(frontShell);

    const trimBand = makeMesh(
        'counter_front_trim_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.17 * S, 0.18 * S, 0.022 * S, 0.006 * S, 2, smoothVal)),
        matTrim
    );
    trimBand.position.set(L.counterCX, L.kickH + 0.20 * S, frontWallZ + L.frontWallThick * 0.5 - 0.014 * S);
    counterGroup.add(trimBand);

    const frontRib = makeMesh(
        'counter_front_steel_rib',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.08 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.6)),
        matSteel
    );
    frontRib.position.set(L.counterCX, L.deskH + 0.02 * S, frontWallZ + L.frontWallThick * 0.5 + 0.004 * S);
    counterGroup.add(frontRib);

    const ledStrip = makeMesh(
        'counter_front_led_cove',
        makeRoundedBox(L.counterW - 0.14 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matGlow,
        false
    );
    ledStrip.position.set(L.counterCX, L.ledgeH - 0.048 * S, frontWallZ + L.frontWallThick * 0.5 + 0.008 * S);
    counterGroup.add(ledStrip);

    const plaqueW = Math.min(0.62 * S, L.counterW * 0.52);
    const plaqueH = 0.22 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'counter_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5)),
        matFrame
    ));
    mountOnBounds(plaqueFrame, frontShell, '+z', 0.002 * S, [0, 0.06 * S, 0], counterGroup);
    mountSurfaceDecal('counter_plaque_face', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045
    });

    const sideWallH = L.ledgeH - L.kickH - 0.02 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(
            `counter_side_panel_${tag}`,
            makeRoundedBox(0.052 * S, sideWallH, L.deskD - 0.04 * S, 0.012 * S, 2, smoothVal),
            matBody
        );
        sideWall.position.set(L.counterCX + sgn * (L.counterW * 0.5 - 0.026 * S), L.kickH + sideWallH * 0.5 - 0.008 * S, -0.01 * S);
        counterGroup.add(sideWall);
    }

    const workDesk = markNamedPart(makeMesh(
        'counter_agent_desktop',
        makeRoundedBox(L.counterW - 0.04 * S, L.topThick, L.deskD - L.frontWallThick + 0.03 * S, 0.014 * S, 2, smoothVal),
        matTop
    ));
    workDesk.position.set(L.counterCX, L.deskH - L.topThick * 0.5, -L.frontWallThick * 0.5 + 0.01 * S);
    counterGroup.add(workDesk);

    const deskBlotter = makeMesh(
        'counter_desk_blotter',
        makeRoundedBox(L.counterW * 0.44, 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.6),
        matPad
    );
    deskBlotter.position.set(L.counterCX, L.deskH + 0.004 * S, -0.08 * S);
    counterGroup.add(deskBlotter);

    const passengerLedge = markNamedPart(makeMesh(
        'counter_passenger_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.04 * S, 0.042 * S, L.ledgeD, 0.014 * S, 2, smoothVal)),
        matTop
    ));
    passengerLedge.position.set(L.counterCX, L.ledgeH - 0.021 * S, L.ledgeZ);
    counterGroup.add(passengerLedge);

    // Privacy glass divider mounted on passenger ledge with brushed steel clamps
    const glassW = L.counterW * 0.62;
    const glassH = 0.28 * S;
    const glassZ = L.ledgeZ - L.ledgeD * 0.26;
    const privacyGlass = markNamedPart(makeMesh(
        'counter_privacy_glass',
        makeRoundedBox(glassW, glassH, 0.012 * S, 0.004 * S, 1, 2.4),
        matGlass,
        false
    ));
    privacyGlass.position.set(L.counterCX, L.ledgeH + glassH * 0.5 + 0.016 * S, glassZ);
    counterGroup.add(privacyGlass);

    for (const sgn of [-1, 1]) {
        const clampMesh = makeMesh(
            `counter_glass_clamp_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.056 * S, 0.036 * S, 0.006 * S, 1, 2.5)),
            matSteel
        );
        clampMesh.position.set(L.counterCX + sgn * (glassW * 0.36), L.ledgeH + 0.024 * S, glassZ);
        counterGroup.add(clampMesh);
    }

    // Rear modesty louver & cable trough on -Z agent knee-well (prevents blank back view)
    const rearCableTray = makeMesh(
        'counter_rear_cable_tray',
        makeRecessedPanel(L.counterW - L.pedW * 2 - 0.08 * S, 0.10 * S, 0.085 * S, 0.014 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    );
    rearCableTray.position.set(L.counterCX, L.deskH - L.topThick - 0.09 * S, frontWallZ - L.frontWallThick * 0.5 - 0.04 * S);
    counterGroup.add(rearCableTray);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(
            `counter_rear_vent_slat_${i + 1}`,
            makeRoundedBox(L.counterW * 0.36, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matFrame
        );
        louver.position.set(L.counterCX, L.kickH + 0.22 * S + i * 0.042 * S, frontWallZ - L.frontWallThick * 0.5 - 0.006 * S);
        counterGroup.add(louver);
    }

    // 2. Under-Desk Pedestals: +X Sliding Agent Drawer & -X Recessed Service Cabinet with Outward -Z Door
    const pedY = L.kickH + L.pedH * 0.5 - 0.008 * S;
    const pedZ = -0.06 * S;
    const pedRightX = L.counterCX + L.counterW * 0.5 - L.pedW * 0.5 - 0.045 * S;
    const pedLeftX = L.counterCX - L.counterW * 0.5 + L.pedW * 0.5 + 0.045 * S;

    const pedRight = markNamedPart(makeMesh(
        'counter_pedestal_drawer_bay',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.028 * S, 0.04 * S, 0.008 * S, { face: '-z' }),
        matBody
    ));
    pedRight.position.set(pedRightX, pedY, pedZ);
    counterGroup.add(pedRight);

    const drawerY = L.deskH - L.topThick - L.drawerH * 0.5 - 0.03 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_agent_pivot', counterGroup, [pedRightX, drawerY, pedZ - L.pedD * 0.5 + 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_agent_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'agent_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matTop
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'agent_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.006 * S, 2, 2.5)),
        matTrim
    );
    drawerFront.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh(
        'agent_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.6)),
        matSteel
    );
    drawerPull.position.set(0, 0, -0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const pedLeft = markNamedPart(makeMesh(
        'counter_pedestal_cabinet',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.030 * S, L.pedD * 0.72, 0.008 * S, { face: '-z' }),
        matBody
    ));
    pedLeft.position.set(pedLeftX, pedY, pedZ);
    counterGroup.add(pedLeft);

    const cabShelf = makeMesh(
        'cabinet_interior_shelf',
        makeRoundedBox(L.pedW - 0.075 * S, 0.022 * S, L.pedD * 0.62, 0.005 * S, 1, 2.5),
        matTop
    );
    cabShelf.position.set(pedLeftX, pedY, pedZ + 0.03 * S);
    counterGroup.add(cabShelf);

    const doorW = L.pedW - 0.036 * S;
    const doorH = L.pedH - 0.044 * S;
    const doorHingeX = pedLeftX - doorW * 0.5;
    const doorHingeZ = pedZ - L.pedD * 0.5 - 0.008 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_service_pivot', counterGroup, [doorHingeX, pedY, doorHingeZ], {
        role: 'service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_service_offset', { rot: [0, openAmount * 1.35, 0] });
    const doorPanel = markNamedPart(makeMesh(
        'service_door_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.024 * S, 0.007 * S, 2, 2.5)),
        matTrim
    ));
    doorPanel.position.set(doorW * 0.5, 0, -0.006 * S);
    const doorHandle = makeMesh(
        'service_door_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.6)),
        matSteel
    );
    doorHandle.position.set(doorW - 0.045 * S, 0.04 * S, -0.026 * S);
    doorOff.add(doorPanel, doorHandle);

    // 3. Agent POS Workstation Equipment (Monitor, Keyboard, Boarding Pass Printer, Scanner)
    const monX = L.counterCX + 0.18 * S;
    const monZ = 0.06 * S;
    const monBase = makeMesh('pos_monitor_base', makeRoundedBox(0.15 * S, 0.018 * S, 0.13 * S, 0.006 * S, 2, 2.5), matFrame);
    monBase.position.set(monX, L.deskH + 0.009 * S, monZ);
    counterGroup.add(monBase);
    makeStrutBetween('pos_monitor_neck', [monX, L.deskH + 0.01 * S, monZ + 0.02 * S], [monX, L.deskH + 0.22 * S, monZ + 0.01 * S], 0.016 * S, matSteel, { parent: counterGroup });

    const monW = 0.34 * S, monH = 0.22 * S;
    const monBody = markNamedPart(makeMesh(
        'pos_monitor_screen',
        makeRecessedPanel(monW, monH, 0.028 * S, 0.016 * S, 0.008 * S, 0.006 * S, { face: '-z' }),
        matFrame
    ));
    monBody.position.set(monX, L.deskH + 0.23 * S, monZ);
    monBody.rotation.set(-0.14, 0.18, 0);
    counterGroup.add(monBody);
    mountSurfaceDecal('pos_monitor_ui', monBody, matMonitorDecal, [monW * 0.88, monH * 0.84], {
        face: '-z', surfaceOffset: 0.0045
    });

    const kbMesh = makeMesh('pos_keyboard', makeRoundedBox(0.28 * S, 0.016 * S, 0.11 * S, 0.005 * S, 1, 2.5), matFrame);
    kbMesh.position.set(L.counterCX + 0.02 * S, L.deskH + 0.010 * S, -0.10 * S);
    kbMesh.rotation.x = -0.08;
    counterGroup.add(kbMesh);

    const printerX = L.counterCX - L.counterW * 0.28;
    const printerZ = 0.02 * S;
    const printerBody = markNamedPart(makeMesh(
        'boarding_pass_printer',
        makeRoundedBox(0.16 * S, 0.11 * S, 0.18 * S, 0.012 * S, 2, 2.4),
        matFrame
    ));
    printerBody.position.set(printerX, L.deskH + 0.052 * S, printerZ);
    const ticketStub = makeMesh(
        'boarding_pass_stub',
        makeRoundedBox(0.082 * S, 0.004 * S, 0.065 * S, 0.001 * S, 1, 2.4),
        matPaper
    );
    ticketStub.position.set(printerX, L.deskH + 0.072 * S, printerZ - 0.105 * S);
    ticketStub.rotation.x = 0.12;
    const printerLed = makeMesh(
        'printer_status_led',
        makeRoundedBox(0.028 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    printerLed.position.set(printerX + 0.045 * S, L.deskH + 0.095 * S, printerZ - 0.088 * S);
    counterGroup.add(printerBody, ticketStub, printerLed);

    // 4. Attached Side Baggage Scale & Conveyor Belt Deck (-X Side)
    const scaleGroup = makeGroup('baggage_scale_assembly');
    animGroup.add(scaleGroup);

    const scaleBase = markNamedPart(makeMesh(
        'baggage_scale_chassis',
        makeRoundedBox(L.scaleW, L.scaleH - 0.02 * S, L.scaleD, 0.014 * S, 2, smoothVal),
        matFrame
    ));
    scaleBase.position.set(L.scaleCX, (L.scaleH - 0.02 * S) * 0.5, 0);
    scaleGroup.add(scaleBase);

    const scaleBelt = markNamedPart(makeMesh(
        'baggage_conveyor_belt',
        makeRoundedBox(L.scaleW - 0.07 * S, 0.028 * S, L.scaleD - 0.06 * S, 0.008 * S, 2, 2.4),
        matRubber
    ));
    scaleBelt.position.set(L.scaleCX, L.scaleH - 0.004 * S, 0);
    scaleGroup.add(scaleBelt);

    const beltGrooveCount = 5;
    for (let i = 0; i < beltGrooveCount; i++) {
        const gz = -L.scaleD * 0.36 + (i / (beltGrooveCount - 1)) * (L.scaleD * 0.72);
        const slat = makeMesh(
            `conveyor_tread_rib_${i + 1}`,
            makeRoundedBox(L.scaleW - 0.10 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5),
            matFrame
        );
        slat.position.set(L.scaleCX, L.scaleH + 0.012 * S, gz);
        scaleGroup.add(slat);
    }

    const rollerGeo = makeLatheProfile([[0, 0], [L.rRoller, 0], [L.rRoller, L.scaleW - 0.08 * S], [0, L.scaleW - 0.08 * S]], 10);
    for (const sz of [-1, 1]) {
        const roller = makeMesh(`conveyor_roller_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matSteel);
        roller.rotation.z = -Math.PI * 0.5;
        roller.position.set(L.scaleCX - (L.scaleW - 0.08 * S) * 0.5, L.scaleH - 0.012 * S, sz * (L.scaleD * 0.5 - 0.025 * S));
        scaleGroup.add(roller);
    }
    rollerGeo.dispose();

    const outerRailX = L.scaleCX - L.scaleW * 0.5 + 0.024 * S;
    const sideBumper = makeMesh(
        'baggage_side_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, L.scaleD - 0.02 * S, 0.008 * S, 2, 2.5)),
        matSteel
    );
    sideBumper.position.set(outerRailX, L.scaleH + 0.018 * S, 0);
    scaleGroup.add(sideBumper);

    const scalePostX = L.scaleCX - L.scaleW * 0.5 + 0.055 * S;
    const scalePostZ = L.scaleD * 0.5 - 0.065 * S;
    makeStrutBetween(
        'scale_readout_post',
        [scalePostX, L.scaleH - 0.02 * S, scalePostZ],
        [scalePostX, L.scaleH + 0.44 * S, scalePostZ],
        0.016 * S, matSteel, { parent: scaleGroup }
    );
    const readoutW = 0.24 * S, readoutH = 0.12 * S;
    const readoutBox = markNamedPart(makeMesh(
        'baggage_weight_readout',
        makeRecessedPanel(readoutW, readoutH, 0.042 * S, 0.014 * S, 0.008 * S, 0.006 * S, { face: '+z' }),
        matFrame
    ));
    readoutBox.position.set(scalePostX + 0.04 * S, L.scaleH + 0.46 * S, scalePostZ);
    readoutBox.rotation.x = -0.22;
    scaleGroup.add(readoutBox);
    mountSurfaceDecal('baggage_weight_led', readoutBox, matScaleLedDecal, [readoutW * 0.88, readoutH * 0.82], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 5. Optional Overhead Departure Sign Gantry (Structure Knob)
    let gantryGroup = null;
    if (hasOverheadSign) {
        gantryGroup = makeGroup('overhead_gantry_assembly');
        animGroup.add(gantryGroup);
        const postSpanX = L.signW * 0.44;
        const postZ = L.ledgeZ - 0.02 * S;
        for (const sgn of [-1, 1]) {
            const px = L.counterCX + sgn * postSpanX;
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `gantry_post_${tag}`,
                [px, L.ledgeH - 0.03 * S, postZ],
                [px, L.signY - L.signH * 0.42, postZ],
                L.rPost, matSteel, { parent: gantryGroup, embed: 0.02 * S }
            );
            const flange = makeMesh(
                `gantry_flange_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.024 * S, 0.075 * S, 0.006 * S, 1, 2.5)),
                matFrame
            );
            flange.position.set(px, L.ledgeH + 0.010 * S, postZ);
            gantryGroup.add(flange);
        }
        const signHousing = markNamedPart(makeMesh(
            'overhead_flight_sign',
            makeRecessedPanel(L.signW, L.signH, L.signD, 0.024 * S, 0.012 * S, 0.010 * S, { face: '+z' }),
            matFrame
        ));
        signHousing.position.set(L.counterCX, L.signY, postZ);
        gantryGroup.add(signHousing);

        const signTopCap = makeMesh(
            'overhead_sign_top_trim',
            bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.02 * S, 0.028 * S, L.signD + 0.018 * S, 0.008 * S, 2, 2.5)),
            matTrim
        );
        signTopCap.position.set(L.counterCX, L.signY + L.signH * 0.5 + 0.010 * S, postZ);
        gantryGroup.add(signTopCap);

        mountSurfaceDecal('overhead_flight_display_front', signHousing, matFlightSignDecal, [L.signW * 0.90, L.signH * 0.82], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('overhead_flight_display_back', signHousing, matFlightSignDecal, [L.signW * 0.90, L.signH * 0.82], {
            face: '-z', surfaceOffset: 0.0045
        });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.counterCX, L.deskH, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.counterCX, L.ledgeH, L.ledgeZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.scaleCX, L.scaleH + 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(counterGroup, { name: 'col_counter_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(scaleGroup, { name: 'col_baggage_scale', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (gantryGroup) {
        addAutoCollider(gantryGroup, { name: 'col_overhead_gantry', type: 'box', parentNode: animGroup, layer: 'prop' });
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