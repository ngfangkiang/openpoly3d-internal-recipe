// Asset: subway_third_rail_track | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m underground metro trackbed with steel I-rails, porcelain-insulated 750V DC third rail,
// optional safety protection board with hazard stencil, and trackside dwarf signal beacon.

export const meta = {
    id: 'subway_third_rail_track',
    name: 'Subway Third Rail Track',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_6m', 'tiling_surface', 'third_rail_power'],
    sceneTags: ['subway', 'metro', 'railway', 'third_rail', 'track', 'transit', 'modular', 'underground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'heritage_timber', 'cyber_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.28, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        hasProtectionBoard: { type: 'boolean', group: 'structure', default: true },
        hasSignalBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Metro Third Rail',
            values: { colorway: 'metro_concrete', accentColor: '', ballastHeight: 0.20, sleeperCount: 9, hasProtectionBoard: true, hasSignalBeacon: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Service Track',
            values: { colorway: 'metro_concrete', accentColor: '', ballastHeight: 0.16, sleeperCount: 7, hasProtectionBoard: false, hasSignalBeacon: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Guarded Express',
            values: { colorway: 'heritage_timber', accentColor: '', ballastHeight: 0.28, sleeperCount: 11, hasProtectionBoard: true, hasSignalBeacon: true, nightMode: false }
        },
        night_or_state: {
            label: 'Tunnel Night Signal',
            values: { colorway: 'cyber_transit', accentColor: '#00E5FF', ballastHeight: 0.22, sleeperCount: 9, hasProtectionBoard: true, hasSignalBeacon: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Heritage Timber',
            values: { colorway: 'heritage_timber', accentColor: '#FF9E2C', ballastHeight: 0.24, sleeperCount: 9, hasProtectionBoard: false, hasSignalBeacon: true, nightMode: false }
        }
    },
    relatedAssets: ['subway_curved_tunnel_track', 'metro_station_platform_edge', 'subway_train_lead_car', 'metro_tunnel_vent_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'heritage_timber', 'cyber_transit'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.28, 0.20);
    const sleeperCount = clampInt(options.sleeperCount, 7, 11, 9);
    const hasProtectionBoard = options.hasProtectionBoard !== undefined ? Boolean(options.hasProtectionBoard) : true;
    const hasSignalBeacon = options.hasSignalBeacon !== undefined ? Boolean(options.hasSignalBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasProtectionBoard, hasSignalBeacon, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_concrete: {
            bed: '#4B525C', ballast: '#636A75', bench: '#7C8490', sleeper: '#8C929C',
            rail: '#C2CDD8', iron: '#3A414A', insulator: '#EAE2D2', guard: '#E8B931',
            safety: '#F2C94C', conduit: '#505864', glow: '#2EE67A', signalRed: '#FF4757'
        },
        heritage_timber: {
            bed: '#3E424A', ballast: '#6B6257', bench: '#78726A', sleeper: '#6E4726',
            rail: '#B8C4D0', iron: '#343A42', insulator: '#E5D8C0', guard: '#9C6B3F',
            safety: '#E6A23C', conduit: '#464C54', glow: '#FF9E2C', signalRed: '#D93848'
        },
        cyber_transit: {
            bed: '#1F2530', ballast: '#2B3240', bench: '#394252', sleeper: '#475266',
            rail: '#C8D6E5', iron: '#2A303C', insulator: '#D8E8F2', guard: '#2F6FD6',
            safety: '#00E5FF', conduit: '#323B4A', glow: '#00E5FF', signalRed: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        bedW: 4.20,
        benchW: 0.90,
        bedH: ballastHeight,
        benchH: ballastHeight + 0.22,
        ballastW: 3.12,
        ballastH: 0.08,
        gaugeHalf: 0.7175,
        sleeperW: 2.48,
        sleeperExtW: 2.94,
        sleeperH: 0.14,
        sleeperD: 0.22,
        sleeperBaseY: ballastHeight + 0.05,
        railBaseY: ballastHeight + 0.18,
        railH: 0.16,
        railTopY: ballastHeight + 0.34,
        thirdRailX: 1.24,
        thirdRailBaseY: ballastHeight + 0.28,
        thirdRailH: 0.11,
        guardTopY: ballastHeight + 0.49,
        signalX: -1.62,
        signalZ: 1.15
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const sleeperMicro = colorway === 'heritage_timber' ? 'wood' : 'stone';

    const matBed = makeMat('mat_subway_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matBallast = makeMat('mat_subway_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.92, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matBench = makeMat('mat_subway_bench', 'stone_mineral', {
        color: pal.bench, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matSleeper = makeMat('mat_subway_sleeper', 'wood_natural', {
        color: pal.sleeper, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: sleeperMicro
    });
    const matSteelRail = makeMat('mat_subway_steel_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_subway_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matInsulator = makeMat('mat_subway_insulator', 'secondary_trim', {
        color: pal.insulator, roughness: 0.22, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matGuard = makeMat('mat_subway_guard_board', 'primary_surface', {
        color: pal.guard, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: colorway === 'heritage_timber' ? 'wood' : 'panel_lines'
    });
    const matSafety = makeMat('mat_subway_safety_strip', 'primary_surface', {
        color: pal.safety, roughness: 0.58, metalness: 0.02
    });
    const matConduit = makeMat('mat_subway_conduit', 'metal_hardware', {
        color: pal.conduit, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGlow = makeMat('mat_subway_signal_go', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matSignalRed = makeMat('mat_subway_signal_stop', 'emissive_core', {
        color: pal.signalRed, roughness: 0.16, metalness: 0.08,
        emissive: pal.signalRed, emissiveIntensity: nightMode ? 1.10 : 0.18,
        dayEmissive: pal.signalRed, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.signalRed, nightEmissiveIntensity: 1.10
    });

    const matHazardDecal = makeCanvasDecal('mat_subway_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8B931';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8B931';
        ctx.fillRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#1E2228';
        ctx.beginPath();
        ctx.moveTo(96, 36);
        ctx.lineTo(54, 134);
        ctx.lineTo(86, 134);
        ctx.lineTo(68, 218);
        ctx.lineTo(132, 112);
        ctx.lineTo(98, 112);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('750V DC', 162, 98, w - 196);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('HIGH VOLTAGE', 162, 166, w - 196);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.04, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_subway_bed) matByName.mat_subway_bed.color.set(p.bed);
        if (matByName.mat_subway_ballast) matByName.mat_subway_ballast.color.set(p.ballast);
        if (matByName.mat_subway_bench) matByName.mat_subway_bench.color.set(p.bench);
        if (matByName.mat_subway_sleeper) matByName.mat_subway_sleeper.color.set(p.sleeper);
        if (matByName.mat_subway_steel_rail) matByName.mat_subway_steel_rail.color.set(p.rail);
        if (matByName.mat_subway_dark_iron) matByName.mat_subway_dark_iron.color.set(p.iron);
        if (matByName.mat_subway_insulator) matByName.mat_subway_insulator.color.set(p.insulator);
        if (matByName.mat_subway_guard_board) matByName.mat_subway_guard_board.color.set(p.guard);
        if (matByName.mat_subway_safety_strip) matByName.mat_subway_safety_strip.color.set(p.safety);
        if (matByName.mat_subway_conduit) matByName.mat_subway_conduit.color.set(p.conduit);
        if (matByName.mat_subway_signal_go) {
            matByName.mat_subway_signal_go.color.set(g);
            setDayEmissive(matByName.mat_subway_signal_go, g, 0.28);
            setNightEmissive(matByName.mat_subway_signal_go, g, 1.50);
        }
        if (matByName.mat_subway_signal_stop) {
            matByName.mat_subway_signal_stop.color.set(p.signalRed);
            setDayEmissive(matByName.mat_subway_signal_stop, p.signalRed, 0.18);
            setNightEmissive(matByName.mat_subway_signal_stop, p.signalRed, 1.10);
        }
    });

    // Primary Trackbed & Trapezoidal Ballast Crown (strict 6.0m flush Z seams)
    const trackBed = markNamedPart(makeMesh(
        'subway_trackbed_slab',
        makeRoundedBox(L.bedW, L.bedH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matBed
    ));
    trackBed.position.set(0, L.bedH * 0.5, 0);
    animGroup.add(trackBed);

    const ballastCrown = markNamedPart(makeMesh(
        'subway_ballast_crown',
        makeRoundedBox(L.ballastW, L.ballastH, L.snap, 0.014, { segments: 1, smoothness: 2.35, taper: 0.90, taperAnchor: 'bottom', flatAxes: ['z'] }),
        matBallast
    ));
    ballastCrown.position.set(0, L.bedH + L.ballastH * 0.5 - 0.012, 0);
    animGroup.add(ballastCrown);

    // Center Invert Recessed Drains
    const drainGeo = makeRecessedPanel(0.42, 0.056, 0.72, 0.045, 0.038, 0.006, { upAxis: '+y' });
    const grateBarGeo = makeRoundedBox(0.32, 0.014, 0.036, 0.004, 1, 2.5);
    for (const [idx, dz] of [-1.45, 1.45].entries()) {
        const drain = markNamedPart(makeMesh(`subway_invert_drain_${idx + 1}`, drainGeo, matDarkIron));
        drain.position.set(0, L.bedH + L.ballastH - 0.032, dz);
        animGroup.add(drain);
        for (const gz of [-0.18, 0, 0.18]) {
            const bar = makeMesh(`subway_drain_bar_${idx + 1}_${gz}`, grateBarGeo, matConduit);
            bar.position.set(0, L.bedH + L.ballastH - 0.016, dz + gz);
            animGroup.add(bar);
        }
    }
    drainGeo.dispose();
    grateBarGeo.dispose();

    // Raised Maintenance Benches, Tactile Edge Strips & Tunnel Marker Reflectors
    const benchMeshes = [];
    const reflectorGeo = makeRoundedBox(0.07, 0.026, 0.12, 0.006, 1, 2.5);
    const safetyStripGeo = makeRoundedBox(0.11, 0.016, L.snap - 0.01, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.bedW * 0.5 + L.benchW * 0.5);
        const bench = markNamedPart(makeMesh(
            `subway_bench_${tag}`,
            makeRoundedBox(L.benchW, L.benchH, L.snap, 0.020, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matBench
        ));
        bench.position.set(bx, L.benchH * 0.5, 0);
        animGroup.add(bench);
        benchMeshes.push(bench);

        const strip = makeMesh(`subway_safety_strip_${tag}`, safetyStripGeo, matSafety);
        strip.position.set(sgn * (L.bedW * 0.5 + 0.10), L.benchH + 0.008, 0);
        animGroup.add(strip);

        for (const [rIdx, rz] of [-1.8, 0, 1.8].entries()) {
            const refl = makeMesh(`subway_marker_led_${tag}_${rIdx + 1}`, reflectorGeo, matGlow, false);
            refl.position.set(sgn * (L.bedW * 0.5 + 0.03), L.benchH - 0.06, rz);
            animGroup.add(refl);
        }
    }
    reflectorGeo.dispose();
    safetyStripGeo.dispose();

    // Sleepers / Crossties & Bolted Tie Plates
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.014, 1, 2.45);
    const sleeperExtGeo = makeRoundedBox(L.sleeperExtW, L.sleeperH, L.sleeperD, 0.014, 1, 2.45);
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.024, 0.24, 0.005, 1, 2.5));
    const sleeperPitch = L.snap / sleeperCount;
    const insulatorZs = [];

    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * sleeperPitch;
        const isThirdRailSupport = i % 2 === 1 || (sleeperCount === 7 && (i === 1 || i === 3 || i === 5));
        const sleeper = makeMesh(`subway_sleeper_${i + 1}`, isThirdRailSupport ? sleeperExtGeo : sleeperGeo, matSleeper);
        sleeper.position.set(isThirdRailSupport ? 0.23 : 0, L.sleeperBaseY + L.sleeperH * 0.5, sz);
        animGroup.add(sleeper);
        if (isThirdRailSupport) insulatorZs.push(sz);

        for (const sgn of [-1, 1]) {
            const plate = makeMesh(`subway_tie_plate_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matDarkIron);
            plate.position.set(sgn * L.gaugeHalf, L.railBaseY - 0.004, sz);
            animGroup.add(plate);
        }
    }
    sleeperGeo.dispose();
    sleeperExtGeo.dispose();
    tiePlateGeo.dispose();

    // Running Steel I-Beam Rails (Foot + Web + Crown Head, flush Z seams)
    const railFootGeo = makeRoundedBox(0.132, 0.028, L.snap, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.048, 0.088, L.snap, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, 0.052, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.gaugeHalf;
        const foot = makeMesh(`running_rail_foot_${tag}`, railFootGeo, matDarkIron);
        foot.position.set(rx, L.railBaseY + 0.014, 0);
        animGroup.add(foot);

        const web = makeMesh(`running_rail_web_${tag}`, railWebGeo, matSteelRail);
        web.position.set(rx, L.railBaseY + 0.068, 0);
        animGroup.add(web);

        const head = markNamedPart(makeMesh(`running_rail_head_${tag}`, railHeadGeo, matSteelRail));
        head.position.set(rx, L.railTopY - 0.026, 0);
        animGroup.add(head);
    }
    railFootGeo.dispose();
    railWebGeo.dispose();
    railHeadGeo.dispose();

    // 750V DC Electrified Third Rail & Glazed Porcelain Insulator Pots
    const rInsulator = 0.068;
    const insulatorGeo = makeLatheProfile([
        [0, 0],
        [rInsulator * 1.15, 0],
        [rInsulator * 1.15, 0.024],
        [rInsulator * 0.78, 0.042],
        [rInsulator * 1.05, 0.064],
        [rInsulator * 0.76, 0.086],
        [rInsulator * 0.96, 0.110],
        [rInsulator * 0.72, 0.128],
        [0, 0.128]
    ], lodSeg(8, 6));
    const chairBaseGeo = makeRoundedBox(0.20, 0.032, 0.18, 0.006, 1, 2.5);
    const railCapGeo = makeRoundedBox(0.14, 0.026, 0.14, 0.005, 1, 2.5);

    for (const [idx, iz] of insulatorZs.entries()) {
        const chair = makeMesh(`third_rail_chair_${idx + 1}`, chairBaseGeo, matDarkIron);
        chair.position.set(L.thirdRailX, L.railBaseY - 0.004, iz);
        animGroup.add(chair);

        const pot = markNamedPart(makeMesh(`third_rail_insulator_${idx + 1}`, insulatorGeo, matInsulator));
        pot.position.set(L.thirdRailX, L.railBaseY + 0.006, iz);
        animGroup.add(pot);

        const cap = makeMesh(`third_rail_cap_${idx + 1}`, railCapGeo, matDarkIron);
        cap.position.set(L.thirdRailX, L.thirdRailBaseY - 0.002, iz);
        animGroup.add(cap);
    }
    insulatorGeo.dispose();
    chairBaseGeo.dispose();
    railCapGeo.dispose();

    const thirdRailFoot = makeMesh(
        'third_rail_foot',
        makeRoundedBox(0.12, 0.032, L.snap, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matDarkIron
    );
    thirdRailFoot.position.set(L.thirdRailX, L.thirdRailBaseY + 0.016, 0);
    animGroup.add(thirdRailFoot);

    const thirdRailBar = markNamedPart(makeMesh(
        'third_rail_conductor_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.thirdRailH - 0.024, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
        matSteelRail
    ));
    thirdRailBar.position.set(L.thirdRailX, L.thirdRailBaseY + 0.026 + (L.thirdRailH - 0.024) * 0.5, 0);
    animGroup.add(thirdRailBar);

    // Optional Third-Rail Protection Cover Board, Brackets & 750V Hazard Decal
    if (hasProtectionBoard) {
        const guardBoard = markNamedPart(makeMesh(
            'third_rail_guard_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.044, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
            matGuard
        ));
        guardBoard.position.set(L.thirdRailX + 0.04, L.guardTopY - 0.022, 0);
        animGroup.add(guardBoard);

        const guardSkirt = makeMesh(
            'third_rail_guard_skirt',
            makeRoundedBox(0.034, 0.13, L.snap, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matGuard
        );
        guardSkirt.position.set(L.thirdRailX + 0.165, L.guardTopY - 0.088, 0);
        animGroup.add(guardSkirt);

        for (const [idx, iz] of insulatorZs.entries()) {
            const pBase = [L.thirdRailX + 0.14, L.railBaseY - 0.004, iz];
            const pElbow = [L.thirdRailX + 0.19, L.guardTopY - 0.03, iz];
            const pTop = [L.thirdRailX + 0.03, L.guardTopY - 0.028, iz];
            makeStrutBetween(`guard_bracket_post_${idx + 1}`, pBase, pElbow, 0.018, matDarkIron, { embed: 0.018, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`guard_bracket_arm_${idx + 1}`, pElbow, pTop, 0.016, matDarkIron, { embed: 0.016, radialSeg: 6, parent: animGroup });
        }

        mountSurfaceDecal('third_rail_hazard_sign', guardBoard, matHazardDecal, [0.22, 0.44], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.85], rollDeg: 90, parent: animGroup
        });
    }

    // Trackside Power Conduits on -X Bench (always present for industrial silhouette)
    const conduitBarGeo = makeRoundedBox(0.072, 0.072, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const clampGeo = makeRoundedBox(0.22, 0.092, 0.06, 0.008, 1, 2.5);
    for (const [cIdx, cxOff] of [0.24, 0.36].entries()) {
        const pipe = markNamedPart(makeMesh(`subway_cable_conduit_${cIdx + 1}`, conduitBarGeo, matConduit));
        pipe.position.set(-(L.bedW * 0.5 + cxOff), L.benchH + 0.032, 0);
        animGroup.add(pipe);
    }
    for (const [sIdx, cz] of [-2.0, 0, 2.0].entries()) {
        const strap = makeMesh(`subway_conduit_clamp_${sIdx + 1}`, clampGeo, matDarkIron);
        strap.position.set(-(L.bedW * 0.5 + 0.30), L.benchH + 0.036, cz);
        animGroup.add(strap);
    }
    conduitBarGeo.dispose();
    clampGeo.dispose();

    // Optional Trackside Subway Dwarf Signal Beacon & Relay Junction Box
    if (hasSignalBeacon) {
        const sigBase = markNamedPart(makeMesh(
            'subway_signal_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.14, 0.34, 0.014, 1, 2.5)),
            matDarkIron
        ));
        sigBase.position.set(L.signalX, L.bedH + 0.05, L.signalZ);
        animGroup.add(sigBase);

        const sigMast = makeMesh(
            'subway_signal_mast',
            makeRoundedBox(0.14, 0.24, 0.14, 0.014, 1, 2.5),
            matDarkIron
        );
        sigMast.position.set(L.signalX, L.bedH + 0.22, L.signalZ);
        animGroup.add(sigMast);

        const sigHead = markNamedPart(makeMesh(
            'subway_signal_head',
            makeRecessedPanel(0.26, 0.44, 0.24, 0.032, 0.036, 0.012, { upAxis: '+z' }),
            matDarkIron
        ));
        sigHead.position.set(L.signalX, L.bedH + 0.52, L.signalZ);
        animGroup.add(sigHead);

        const rLens = 0.056;
        const lensGeo = makeLatheProfile([
            [0, 0],
            [rLens, 0],
            [rLens, 0.016],
            [rLens * 0.72, 0.028],
            [0, 0.032]
        ], lodSeg(10, 6));
        const hoodGeo = makeRoundedBox(0.16, 0.032, 0.11, 0.008, 1, 2.5);

        const lensGo = markNamedPart(makeMesh('subway_signal_lens_go', lensGeo, matGlow, false));
        lensGo.rotation.x = Math.PI * 0.5;
        lensGo.position.set(L.signalX, L.bedH + 0.61, L.signalZ + 0.088);
        animGroup.add(lensGo);

        const hoodGo = makeMesh('subway_signal_hood_go', hoodGeo, matDarkIron);
        hoodGo.position.set(L.signalX, L.bedH + 0.675, L.signalZ + 0.135);
        animGroup.add(hoodGo);

        const lensStop = makeMesh('subway_signal_lens_stop', lensGeo, matSignalRed, false);
        lensStop.rotation.x = Math.PI * 0.5;
        lensStop.position.set(L.signalX, L.bedH + 0.43, L.signalZ + 0.088);
        animGroup.add(lensStop);

        const hoodStop = makeMesh('subway_signal_hood_stop', hoodGeo, matDarkIron);
        hoodStop.position.set(L.signalX, L.bedH + 0.495, L.signalZ + 0.135);
        animGroup.add(hoodStop);

        lensGeo.dispose();
        hoodGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'subway_relay_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.28, 0.36, 0.016, 1, 2.5)),
            matConduit
        ));
        jBox.position.set(-(L.bedW * 0.5 + 0.62), L.benchH + 0.125, -1.25);
        animGroup.add(jBox);

        const jLed = makeMesh('subway_relay_led', makeRoundedBox(0.04, 0.04, 0.03, 0.006, 1, 2.5), matGlow, false);
        jLed.position.set(-(L.bedW * 0.5 + 0.47), L.benchH + 0.18, -1.25);
        animGroup.add(jLed);
    }

    // Modular Track Port Sockets & Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([trackBed, ballastCrown], { name: 'col_subway_trackbed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(benchMeshes[0], { name: 'col_subway_bench_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(benchMeshes[1], { name: 'col_subway_bench_l', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}