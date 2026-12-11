// Asset: train_station_railway_track | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m heavy-rail station track with trapezoidal ballast, I-beam rails, tactile platform, signal mast & optional canopy.

export const meta = {
    id: 'train_station_railway_track',
    name: 'Train Station Railway Track',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'railway_station_platform'],
    sceneTags: ['railway', 'track', 'train', 'station', 'platform', 'metro', 'transit', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_commuter', options: ['metro_commuter', 'heritage_timber', 'shinkansen_modern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        platformHeight: { type: 'number', group: 'proportion', default: 0.68, min: 0.56, max: 0.84, step: 0.04 },
        sleeperCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        hasPlatformCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Commuter Station', values: { colorway: 'metro_commuter', accentColor: '', platformHeight: 0.68, sleeperCount: 9, hasPlatformCanopy: true, nightMode: false } },
        compact_min: { label: 'Open Low-Platform Stop', values: { colorway: 'metro_commuter', accentColor: '', platformHeight: 0.56, sleeperCount: 7, hasPlatformCanopy: false, nightMode: false } },
        grand_max: { label: 'Shinkansen High-Speed Hub', values: { colorway: 'shinkansen_modern', accentColor: '', platformHeight: 0.84, sleeperCount: 11, hasPlatformCanopy: true, nightMode: false } },
        night_or_state: { label: 'Late-Night Commuter Glow', values: { colorway: 'metro_commuter', accentColor: '#FF9E2C', platformHeight: 0.72, sleeperCount: 9, hasPlatformCanopy: true, nightMode: true } },
        alt_silhouette: { label: 'Heritage Timber Halt', values: { colorway: 'heritage_timber', accentColor: '#00E5FF', platformHeight: 0.64, sleeperCount: 9, hasPlatformCanopy: false, nightMode: false } }
    },
    relatedAssets: ['commuter_express_train', 'railway_crossing_gate', 'station_ticket_kiosk', 'metro_overhead_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_commuter', 'heritage_timber', 'shinkansen_modern'], 'metro_commuter');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const platformHeight = clamp(options.platformHeight, 0.56, 0.84, 0.68);
    const sleeperCount = clampInt(options.sleeperCount, 7, 11, 9);
    const hasPlatformCanopy = options.hasPlatformCanopy !== undefined ? Boolean(options.hasPlatformCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, platformHeight, sleeperCount, hasPlatformCanopy, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_commuter: {
            base: '#49505A', ballast: '#686E78', sleeper: '#7C848E',
            platWall: '#6E7682', platDeck: '#A6AEBA', tactile: '#F2C94C',
            rail: '#C4D0DC', iron: '#3A414A', canopy: '#2F6FD6',
            wood: '#9C6B3F', signal: '#38D96B', lamp: '#FFE6B0'
        },
        heritage_timber: {
            base: '#4E4B46', ballast: '#756F65', sleeper: '#6E4726',
            platWall: '#8C624A', platDeck: '#B5A895', tactile: '#E8B84B',
            rail: '#B8C0C8', iron: '#36393E', canopy: '#2E6F40',
            wood: '#8A5A32', signal: '#FF9E2C', lamp: '#FFD88A'
        },
        shinkansen_modern: {
            base: '#525964', ballast: '#7D8590', sleeper: '#9BA4B0',
            platWall: '#848E9B', platDeck: '#DCE2EA', tactile: '#F5CE42',
            rail: '#D0DCE8', iron: '#434C58', canopy: '#E8EEF5',
            wood: '#A6784C', signal: '#00E5FF', lamp: '#E5F7FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_commuter;
    const signalHex = resolveHex(accentColor, pal.signal);
    const lampHex = resolveHex(accentColor, pal.lamp);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
    const weather = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        snap: 6.0,
        totalW: 6.0,
        baseH: 0.14,
        trackX: -0.85,
        halfGauge: 0.7175,
        ballastBotW: 3.36,
        ballastTopW: 2.56,
        ballastH: 0.16,
        ballastTopY: 0.28,
        sleeperW: 2.34,
        sleeperH: 0.12,
        sleeperD: 0.24,
        sleeperTopY: 0.36,
        railH: 0.17,
        railTopY: 0.54,
        platEdgeX: 0.68,
        platBackX: 3.0,
        platW: 2.32,
        platX: 1.84,
        platH: platformHeight,
        platTopY: 0.14 + platformHeight,
        copingH: 0.09,
        canopyClearH: 2.34,
        canopyY: 0.14 + platformHeight + 2.34,
        canopyW: 2.16,
        canopyX: 1.94
    });

    const matBase = makeMat('mat_track_base', 'stone_mineral', {
        color: pal.base, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: weather
    });
    const matBallast = makeMat('mat_track_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.92, metalness: 0.02, microKind: 'stone', weathering: weather
    });
    const matSleeper = makeMat('mat_track_sleeper', colorway === 'heritage_timber' ? 'wood_natural' : 'stone_mineral', {
        color: pal.sleeper, roughness: colorway === 'heritage_timber' ? 0.76 : 0.84, metalness: 0.03,
        microKind: colorway === 'heritage_timber' ? 'wood' : 'stone', weathering: weather
    });
    const matPlatWall = makeMat('mat_platform_wall', 'stone_mineral', {
        color: pal.platWall, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: weather
    });
    const matPlatDeck = makeMat('mat_platform_deck', 'primary_surface', {
        color: pal.platDeck, roughness: 0.78, metalness: 0.03, microKind: 'panel_lines', weathering: weather
    });
    const matTactile = makeMat('mat_platform_tactile', 'secondary_trim', {
        color: pal.tactile, roughness: 0.56, metalness: 0.02
    });
    const matRail = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_station_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCanopy = makeMat('mat_canopy_roof', 'primary_surface', {
        color: pal.canopy, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.35
    });
    const matBenchWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matSignalGlow = makeMat('mat_signal_glow', 'emissive_core', {
        color: signalHex, roughness: 0.12, metalness: 0.08,
        emissive: signalHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: signalHex, dayEmissiveIntensity: 0.45,
        nightEmissive: signalHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignalRed = makeMat('mat_signal_red', 'emissive_core', {
        color: '#E03B46', roughness: 0.14, metalness: 0.08,
        emissive: '#E03B46', emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: '#E03B46', dayEmissiveIntensity: 0.12,
        nightEmissive: '#E03B46', nightEmissiveIntensity: 0.45
    });
    const matCanopyLight = makeMat('mat_canopy_light', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_station_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2A3A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(0, 0, w, h * 0.24);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, h * 0.86, w, h * 0.14);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CENTRAL STATION', w * 0.5, h * 0.50, w * 0.88);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#DCE6F2';
        ctx.fillText('PLATFORM 01  ·  EXPRESS LINE', w * 0.5, h * 0.74, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.05, transparent: false });

    const matTimetableDecal = makeCanvasDecal('mat_timetable_decal', (ctx, w, h) => {
        ctx.fillStyle = '#18202B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(16, 16, w - 32, 54);
        ctx.fillStyle = '#18202B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DEPARTURES · P1', w * 0.5, 43, w - 56);
        const rows = [
            ['08:15  NORTH EXP', 'ON TIME'],
            ['08:28  METRO LOOP', '3 MIN'],
            ['08:42  HARBOR LINE', '17 MIN'],
            ['09:00  AIRPORT RAIL', '35 MIN']
        ];
        ctx.textAlign = 'left';
        ctx.font = 'bold 26px monospace';
        for (let i = 0; i < rows.length; i++) {
            const ry = 112 + i * 74;
            ctx.fillStyle = i % 2 === 0 ? '#232E3D' : '#1D2735';
            ctx.fillRect(16, ry - 26, w - 32, 56);
            ctx.fillStyle = '#EAF2FA';
            ctx.fillText(rows[i][0], 28, ry + 4, w * 0.62);
            ctx.fillStyle = i === 0 ? '#38D96B' : '#FF9E2C';
            ctx.textAlign = 'right';
            ctx.fillText(rows[i][1], w - 28, ry + 4, w * 0.28);
            ctx.textAlign = 'left';
        }
    }, {
        width: 384, height: 420, roughness: 0.24, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_commuter;
        const sHex = rHex(applied.accentColor, p.signal);
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_track_base) matByName.mat_track_base.color.set(p.base);
        if (matByName.mat_track_ballast) matByName.mat_track_ballast.color.set(p.ballast);
        if (matByName.mat_track_sleeper) matByName.mat_track_sleeper.color.set(p.sleeper);
        if (matByName.mat_platform_wall) matByName.mat_platform_wall.color.set(p.platWall);
        if (matByName.mat_platform_deck) matByName.mat_platform_deck.color.set(p.platDeck);
        if (matByName.mat_platform_tactile) matByName.mat_platform_tactile.color.set(p.tactile);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.rail);
        if (matByName.mat_station_iron) matByName.mat_station_iron.color.set(p.iron);
        if (matByName.mat_canopy_roof) matByName.mat_canopy_roof.color.set(p.canopy);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_signal_glow) {
            matByName.mat_signal_glow.color.set(sHex);
            setDayEmissive(matByName.mat_signal_glow, sHex, 0.45);
            setNightEmissive(matByName.mat_signal_glow, sHex, 1.55);
        }
        if (matByName.mat_canopy_light) {
            matByName.mat_canopy_light.color.set(lHex);
            setDayEmissive(matByName.mat_canopy_light, lHex, 0.22);
            setNightEmissive(matByName.mat_canopy_light, lHex, 1.45);
        }
    });

    // 1. Sub-base foundation & trapezoidal ballast bed (strict 6.0m flush Z seams)
    const baseSlab = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.totalW, L.baseH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const ballastPts = [
        [-L.ballastBotW * 0.5, 0],
        [L.ballastBotW * 0.5, 0],
        [L.ballastTopW * 0.5, L.ballastH],
        [-L.ballastTopW * 0.5, L.ballastH]
    ];
    const ballastBed = markNamedPart(makeMesh(
        'track_ballast_bed',
        makeBeveledExtrude(ballastPts, L.snap, 0, { axis: 'z', creaseDeg: 38 }),
        matBallast
    ));
    ballastBed.position.set(L.trackX, L.baseH - 0.02, 0);
    animGroup.add(ballastBed);

    // Trackside retaining curb & recessed cable/drainage grates on outer -X edge
    const retainingCurb = markNamedPart(makeMesh(
        'track_retaining_curb',
        makeRoundedBox(0.24, 0.24, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matPlatWall
    ));
    retainingCurb.position.set(-2.88, L.baseH + 0.09, 0);
    animGroup.add(retainingCurb);

    const cableTrough = makeMesh(
        'track_cable_trough',
        makeRoundedBox(0.32, 0.08, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matPlatWall
    );
    cableTrough.position.set(-2.58, L.baseH + 0.02, 0);
    animGroup.add(cableTrough);

    const drainGeo = makeRecessedPanel(0.28, 0.05, 0.56, 0.036, 0.032, 0.005, { upAxis: '+y' });
    for (const [idx, dz] of [-1.65, 1.35].entries()) {
        const drain = makeMesh(`track_drain_grate_${idx + 1}`, drainGeo, matIron);
        drain.position.set(-2.58, L.baseH + 0.045, dz);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 2. Railway sleepers, bolted tie-plates & gleaming steel Vignoles I-beam rails
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.012, { segments: 1, smoothness: smooth }));
    const tiePlateGeo = makeRoundedBox(0.24, 0.024, 0.26, 0.005, { segments: 1, smoothness: smooth });
    const clipGeo = makeRoundedBox(0.05, 0.032, 0.07, 0.006, { segments: 1, smoothness: smooth });

    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * (L.snap / sleeperCount);
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(L.trackX, L.sleeperTopY - L.sleeperH * 0.5, sz);
        animGroup.add(sleeper);

        for (const [sIdx, sgn] of [-1, 1].entries()) {
            const rx = L.trackX + sgn * L.halfGauge;
            const plate = makeMesh(`rail_tieplate_${i + 1}_${sIdx + 1}`, tiePlateGeo, matIron);
            plate.position.set(rx, L.sleeperTopY + 0.006, sz);
            animGroup.add(plate);

            const clip = makeMesh(`rail_clip_${i + 1}_${sIdx + 1}`, clipGeo, matIron);
            clip.position.set(rx + sgn * 0.075, L.sleeperTopY + 0.022, sz);
            animGroup.add(clip);
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    clipGeo.dispose();

    const railProfile = [
        [-0.072, 0.0], [0.072, 0.0], [0.072, 0.022], [0.024, 0.036],
        [0.022, 0.118], [0.040, 0.130], [0.040, 0.162], [0.032, 0.170],
        [-0.032, 0.170], [-0.040, 0.162], [-0.040, 0.130], [-0.022, 0.118],
        [-0.024, 0.036], [-0.072, 0.022]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, L.snap, 0, { axis: 'z', creaseDeg: 32 }));
    const fishplateGeo = makeRoundedBox(0.026, 0.072, 0.42, 0.005, { segments: 1, smoothness: smooth });

    for (const sgn of [-1, 1]) {
        const sideTag = sgn < 0 ? 'l' : 'r';
        const rx = L.trackX + sgn * L.halfGauge;
        const rail = markNamedPart(makeMesh(`track_steel_rail_${sideTag}`, railGeo, matRail));
        rail.position.set(rx, L.sleeperTopY + 0.01, 0);
        animGroup.add(rail);

        for (const [fIdx, fz] of [-1.5, 1.5].entries()) {
            const fp = makeMesh(`rail_fishplate_${sideTag}_${fIdx + 1}`, fishplateGeo, matIron);
            fp.position.set(rx + sgn * 0.034, L.sleeperTopY + 0.088, fz);
            animGroup.add(fp);
        }
    }
    railGeo.dispose();
    fishplateGeo.dispose();

    // 3. Station platform wall, overhanging coping deck, raised tactile strip & rear balustrade
    const wallW = L.platW - 0.10;
    const wallH = L.platH - L.copingH + 0.03;
    const platWall = markNamedPart(makeMesh(
        'station_platform_wall',
        makeRoundedBox(wallW, wallH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matPlatWall
    ));
    platWall.position.set(L.platBackX - wallW * 0.5, L.baseH - 0.02 + wallH * 0.5, 0);
    animGroup.add(platWall);

    const platCoping = markNamedPart(makeMesh(
        'station_platform_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.platW, L.copingH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
        matPlatDeck
    ));
    platCoping.position.set(L.platX, L.platTopY - L.copingH * 0.5, 0);
    animGroup.add(platCoping);

    const tactileStrip = markNamedPart(makeMesh(
        'platform_tactile_strip',
        makeRoundedBox(0.24, 0.016, L.snap, 0.004, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matTactile
    ));
    tactileStrip.position.set(L.platEdgeX + 0.24, L.platTopY + 0.008, 0);
    animGroup.add(tactileStrip);

    const hatchGeo = makeRecessedPanel(0.42, 0.04, 0.42, 0.04, 0.024, 0.005, { upAxis: '+y' });
    for (const [hIdx, hz] of [-2.25, 2.25].entries()) {
        const hatch = makeMesh(`platform_service_hatch_${hIdx + 1}`, hatchGeo, matIron);
        hatch.position.set(L.platEdgeX + 0.72, L.platTopY - 0.012, hz);
        animGroup.add(hatch);
    }
    hatchGeo.dispose();

    // Rear platform safety fence (details back_34 view)
    const fenceX = L.platBackX - 0.12;
    const fencePostGeo = makeRoundedBox(0.07, 0.96, 0.07, 0.010, { segments: 1, smoothness: smooth });
    for (const [pIdx, pz] of [-2.4, -0.8, 0.8, 2.4].entries()) {
        const fp = makeMesh(`platform_fence_post_${pIdx + 1}`, fencePostGeo, matIron);
        fp.position.set(fenceX, L.platTopY + 0.46, pz);
        animGroup.add(fp);
    }
    fencePostGeo.dispose();

    const fenceRailGeo = makeRoundedBox(0.045, 0.055, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] });
    for (const [rIdx, ry] of [0.46, 0.88].entries()) {
        const fr = makeMesh(`platform_fence_rail_${rIdx + 1}`, fenceRailGeo, matIron);
        fr.position.set(fenceX - 0.03, L.platTopY + ry, 0);
        animGroup.add(fr);
    }
    fenceRailGeo.dispose();

    // 4. Platform waiting bench & illuminated departure totem (hero asymmetry)
    const benchX = 2.24;
    const benchZ = -1.20;
    const benchLegGeo = makeRoundedBox(0.42, 0.44, 0.08, 0.012, { segments: 1, smoothness: smooth });
    for (const [lIdx, lz] of [benchZ - 0.54, benchZ + 0.54].entries()) {
        const leg = makeMesh(`platform_bench_leg_${lIdx + 1}`, benchLegGeo, matIron);
        leg.position.set(benchX, L.platTopY + 0.20, lz);
        animGroup.add(leg);
    }
    benchLegGeo.dispose();

    const benchSeat = markNamedPart(makeMesh(
        'platform_bench_seat',
        bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.07, 1.44, 0.014, { segments: 1, smoothness: smooth })),
        matBenchWood
    ));
    benchSeat.position.set(benchX - 0.03, L.platTopY + 0.43, benchZ);
    animGroup.add(benchSeat);

    const benchBack = makeMesh(
        'platform_bench_backrest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.34, 1.44, 0.014, { segments: 1, smoothness: smooth })),
        matBenchWood
    );
    benchBack.position.set(benchX + 0.21, L.platTopY + 0.68, benchZ);
    benchBack.rotation.z = -0.14;
    animGroup.add(benchBack);

    // Departure timetable totem
    const totemX = 2.26;
    const totemZ = 1.45;
    const totemPlinth = makeMesh(
        'departure_totem_plinth',
        makeRoundedBox(0.44, 0.14, 0.72, 0.014, { segments: 1, smoothness: smooth }),
        matIron
    );
    totemPlinth.position.set(totemX, L.platTopY + 0.05, totemZ);
    animGroup.add(totemPlinth);

    const totemBody = markNamedPart(makeMesh(
        'departure_totem_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 1.68, 0.62, 0.024, { segments: 1, smoothness: smooth })),
        matIron
    ));
    totemBody.position.set(totemX, L.platTopY + 0.94, totemZ);
    animGroup.add(totemBody);

    const totemCapLight = makeMesh(
        'departure_totem_header_light',
        makeRoundedBox(0.30, 0.08, 0.56, 0.012, { segments: 1, smoothness: smooth }),
        matCanopyLight, false
    );
    totemCapLight.position.set(totemX, L.platTopY + 1.78, totemZ);
    animGroup.add(totemCapLight);

    mountSurfaceDecal('departure_totem_screen_front', totemBody, matTimetableDecal, [0.50, 0.62], {
        face: '-x', surfaceOffset: 0.005, offsetUV: [0, 0.24]
    });

    // 5. Trackside railway signal mast (left side)
    const sigX = -2.42;
    const sigZ = 1.75;
    const sigPlinth = makeMesh(
        'signal_mast_plinth',
        makeRoundedBox(0.44, 0.24, 0.44, 0.016, { segments: 1, smoothness: smooth }),
        matPlatWall
    );
    sigPlinth.position.set(sigX, L.baseH + 0.09, sigZ);
    animGroup.add(sigPlinth);

    const sigMast = markNamedPart(makeMesh(
        'signal_mast_pole',
        makeRoundedBox(0.11, 2.38, 0.11, 0.020, { segments: 1, smoothness: smooth }),
        matIron
    ));
    sigMast.position.set(sigX, L.baseH + 1.36, sigZ);
    animGroup.add(sigMast);

    const sigHead = markNamedPart(makeMesh(
        'signal_head_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.68, 0.26, 0.036, { segments: 1, smoothness: smooth })),
        matIron
    ));
    sigHead.position.set(sigX + 0.06, L.baseH + 2.38, sigZ);
    animGroup.add(sigHead);

    const sigLensGeo = makeRoundedBox(0.14, 0.14, 0.06, 0.035, { segments: 1, smoothness: smooth });
    const sigLensGreen = makeMesh('signal_aspect_green', sigLensGeo, matSignalGlow, false);
    sigLensGreen.position.set(sigX + 0.06, L.baseH + 2.24, sigZ - 0.13);
    animGroup.add(sigLensGreen);

    const sigLensRed = makeMesh('signal_aspect_red', sigLensGeo, matSignalRed, false);
    sigLensRed.position.set(sigX + 0.06, L.baseH + 2.50, sigZ - 0.13);
    animGroup.add(sigLensRed);
    sigLensGeo.dispose();

    const sigVisorGeo = makeRoundedBox(0.18, 0.04, 0.14, 0.008, { segments: 1, smoothness: smooth });
    for (const [vIdx, vy] of [L.baseH + 2.32, L.baseH + 2.58].entries()) {
        const visor = makeMesh(`signal_visor_${vIdx + 1}`, sigVisorGeo, matIron);
        visor.position.set(sigX + 0.06, vy, sigZ - 0.17);
        animGroup.add(visor);
    }
    sigVisorGeo.dispose();

    // 6. Optional Station Platform Canopy (structure toggle)
    let canopyRoof = null;
    if (hasPlatformCanopy) {
        const colX = 2.54;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.canopyClearH + 0.04, 0.16, 0.018, { segments: 1, smoothness: smooth }));
        const colFootGeo = makeRoundedBox(0.30, 0.08, 0.30, 0.014, { segments: 1, smoothness: smooth });
        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW - 0.16, 0.14, 0.14, 0.014, { segments: 1, smoothness: smooth }));

        for (const [cIdx, cz] of [-1.85, 1.85].entries()) {
            const col = markNamedPart(makeMesh(`canopy_column_${cIdx + 1}`, colGeo, matIron));
            col.position.set(colX, L.platTopY + L.canopyClearH * 0.5 - 0.01, cz);
            animGroup.add(col);

            const foot = makeMesh(`canopy_column_foot_${cIdx + 1}`, colFootGeo, matIron);
            foot.position.set(colX, L.platTopY + 0.03, cz);
            animGroup.add(foot);

            const beam = makeMesh(`canopy_cantilever_beam_${cIdx + 1}`, beamGeo, matIron);
            beam.position.set(L.canopyX, L.canopyY - 0.07, cz);
            animGroup.add(beam);

            makeStrutBetween(
                `canopy_knee_brace_${cIdx + 1}`,
                [colX - 0.04, L.canopyY - 0.68, cz],
                [colX - 0.78, L.canopyY - 0.08, cz],
                0.045, matIron, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }
        colGeo.dispose();
        colFootGeo.dispose();
        beamGeo.dispose();

        canopyRoof = markNamedPart(makeMesh(
            'station_canopy_roof',
            bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, 0.12, L.snap, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
            matCanopy
        ));
        canopyRoof.position.set(L.canopyX, L.canopyY + 0.06, 0);
        canopyRoof.rotation.z = -0.05;
        animGroup.add(canopyRoof);

        const roofRibGeo = makeRoundedBox(0.09, 0.05, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] });
        for (const [rIdx, rx] of [1.18, 1.94, 2.70].entries()) {
            const rib = makeMesh(`canopy_roof_rib_${rIdx + 1}`, roofRibGeo, matIron);
            const dy = -(rx - L.canopyX) * 0.05;
            rib.position.set(rx, L.canopyY + 0.13 + dy, 0);
            rib.rotation.z = -0.05;
            animGroup.add(rib);
        }
        roofRibGeo.dispose();

        const lampGeo = makeRoundedBox(0.14, 0.045, 1.25, 0.010, { segments: 1, smoothness: smooth });
        for (const [lIdx, lz] of [-1.25, 1.25].entries()) {
            const lamp = makeMesh(`canopy_led_fixture_${lIdx + 1}`, lampGeo, matCanopyLight, false);
            lamp.position.set(1.62, L.canopyY - 0.03, lz);
            animGroup.add(lamp);
        }
        lampGeo.dispose();

        // Hanging double-sided station nameplate sign
        const signX = 1.48;
        const signY = L.canopyY - 0.44;
        const rodGeo = makeRoundedBox(0.032, 0.34, 0.032, 0.006, { segments: 1, smoothness: smooth });
        for (const [sIdx, sz] of [-0.52, 0.52].entries()) {
            const rod = makeMesh(`station_sign_rod_${sIdx + 1}`, rodGeo, matIron);
            rod.position.set(signX, L.canopyY - 0.16, sz);
            animGroup.add(rod);
        }
        rodGeo.dispose();

        const signBoard = markNamedPart(makeMesh(
            'station_nameplate_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.42, 1.48, 0.014, { segments: 1, smoothness: smooth })),
            matIron
        ));
        signBoard.position.set(signX, signY, 0);
        animGroup.add(signBoard);

        mountSurfaceDecal('station_sign_decal_trackside', signBoard, matSignDecal, [1.38, 0.34], {
            face: '-x', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('station_sign_decal_platform', signBoard, matSignDecal, [1.38, 0.34], {
            face: '+x', surfaceOffset: 0.0045
        });
    }

    // Standard modular railway ports & platform bench seat socket
    addSocket('entry_port', animGroup, [L.trackX, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.trackX, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('seat_point_1', animGroup, [benchX - 0.06, L.platTopY + 0.47, benchZ], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });

    // Analytical colliders (3-4 total, strictly within 1-6)
    addAutoCollider([baseSlab, ballastBed], { name: 'col_track_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([platWall, platCoping], { name: 'col_station_platform', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([sigPlinth, sigMast, sigHead], { name: 'col_signal_mast', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (canopyRoof) {
        addAutoCollider([canopyRoof], { name: 'col_canopy_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}