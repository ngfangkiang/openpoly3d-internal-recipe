// Asset: steel_rail_sleepers | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m heavy-rail steel sleeper track section with Vignoles I-rails, bolted tie-plates, signal beacon & optional third rail.
// Rig: static_diorama (locked 6.0m gridSnap) | Entry/Exit modular ports at z = ±3.0m.

export const meta = {
    id: 'steel_rail_sleepers',
    name: 'Steel Rail Sleepers',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'tiling_surface', 'heavy_rail_transit'],
    sceneTags: ['railway', 'rail', 'track', 'sleepers', 'steel', 'ballast', 'metro', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'weathered_timber', 'metro_concrete'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 12, step: 2 },
        hasTracksideSignal: { type: 'boolean', group: 'structure', default: true },
        hasThirdRail: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Industrial Steel Track',
            values: { colorway: 'industrial_steel', accentColor: '', ballastHeight: 0.24, sleeperCount: 10, hasTracksideSignal: true, hasThirdRail: false, nightMode: false }
        },
        compact_min: {
            label: 'Bare Timber Line',
            values: { colorway: 'weathered_timber', accentColor: '', ballastHeight: 0.18, sleeperCount: 8, hasTracksideSignal: false, hasThirdRail: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Metro Electrified',
            values: { colorway: 'metro_concrete', accentColor: '', ballastHeight: 0.32, sleeperCount: 12, hasTracksideSignal: true, hasThirdRail: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Signal Line',
            values: { colorway: 'metro_concrete', accentColor: '#00E5FF', ballastHeight: 0.26, sleeperCount: 10, hasTracksideSignal: true, hasThirdRail: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Third-Rail Timber Spur',
            values: { colorway: 'weathered_timber', accentColor: '#FF9E2C', ballastHeight: 0.22, sleeperCount: 10, hasTracksideSignal: false, hasThirdRail: true, nightMode: false }
        }
    },
    relatedAssets: ['railway_buffer_stop', 'metro_station_platform', 'railway_crossing_gate', 'cargo_freight_locomotive'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'weathered_timber', 'metro_concrete'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.18, 0.32, 0.24);
    const sleeperCount = clampInt(options.sleeperCount, 8, 12, 10);
    const hasTracksideSignal = options.hasTracksideSignal !== undefined ? Boolean(options.hasTracksideSignal) : true;
    const hasThirdRail = options.hasThirdRail !== undefined ? Boolean(options.hasThirdRail) : false;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasTracksideSignal, hasThirdRail, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: {
            ballast: '#69707A', subBallast: '#4D535C', sleeper: '#4E5866', sleeperRough: 0.54, sleeperMetal: 0.44,
            rail: '#BCC6D1', hardware: '#363C44', safety: '#E6A82E', signalBody: '#3A414A', glow: '#34D399'
        },
        weathered_timber: {
            ballast: '#736D65', subBallast: '#58534C', sleeper: '#6E4A2E', sleeperRough: 0.76, sleeperMetal: 0.04,
            rail: '#B2BAC4', hardware: '#3E3834', safety: '#D97724', signalBody: '#3F444A', glow: '#FF9E2C'
        },
        metro_concrete: {
            ballast: '#616873', subBallast: '#474D57', sleeper: '#9AA2AC', sleeperRough: 0.84, sleeperMetal: 0.04,
            rail: '#C4CFD9', hardware: '#333942', safety: '#F2C94C', signalBody: '#2F3640', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const subH = 0.08;
    const ballastTopY = subH + ballastHeight;
    const sleeperH = 0.14;
    const sleeperEmbed = 0.04;
    const sleeperTopY = ballastTopY - sleeperEmbed + sleeperH;
    const tiePlateH = 0.022;
    const railH = 0.165;
    const railTopY = sleeperTopY + tiePlateH + railH;

    const L = strictLayout({
        snap: 6.0,
        baseW: 4.5,
        subH,
        ballastBotW: 3.75,
        ballastH: ballastHeight,
        ballastTopY,
        halfGauge: 0.7175,
        sleeperW: 2.56,
        sleeperH,
        sleeperD: 0.24,
        sleeperEmbed,
        sleeperTopY,
        tiePlateW: 0.24,
        tiePlateH,
        tiePlateD: 0.27,
        railH,
        railTopY,
        thirdRailX: -1.16,
        signalX: 1.82,
        signalZ: 1.55,
        troughX: -1.84,
        sleeperCount,
        hasTracksideSignal,
        hasThirdRail
    });

    const matSubBallast = makeMat('mat_sub_ballast', 'stone_mineral', {
        color: pal.subBallast, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBallast = makeMat('mat_gravel_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.91, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSleeper = makeMat('mat_rail_sleeper', 'secondary_trim', {
        color: pal.sleeper, roughness: pal.sleeperRough, metalness: pal.sleeperMetal,
        hdrMetalness: pal.sleeperMetal > 0.2 ? 0.72 : 0.08,
        microTexture: true, microKind: colorway === 'weathered_timber' ? 'wood' : 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matRail = makeMat('mat_steel_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal'
    });
    const matHardware = makeMat('mat_rail_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82,
        microTexture: true, microKind: 'metal'
    });
    const matSafety = makeMat('mat_safety_trim', 'primary_surface', {
        color: pal.safety, roughness: 0.44, metalness: 0.06
    });
    const matSignalBody = makeMat('mat_signal_housing', 'secondary_trim', {
        color: pal.signalBody, roughness: 0.48, metalness: 0.34, hdrMetalness: 0.65
    });
    const matInsulator = makeMat('mat_ceramic_insulator', 'primary_surface', {
        color: '#D8CFC2', roughness: 0.20, metalness: 0.04
    });
    const matGlow = makeMat('mat_signal_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matRedAspect = makeMat('mat_signal_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.08,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.95
    });

    const matSignalPlate = makeCanvasDecal('mat_signal_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6A82E';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6A82E';
        ctx.fillRect(16, 16, w - 32, 54);
        ctx.fillStyle = '#1B1F26';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LINE-04', w * 0.5, 44, w - 44);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 52px monospace';
        ctx.fillText('SEC 6M', w * 0.5, h * 0.62, w - 44);
        ctx.fillStyle = '#9BA7B8';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('STEEL SLEEPER', w * 0.5, h * 0.84, w - 44);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sub_ballast) matByName.mat_sub_ballast.color.set(p.subBallast);
        if (matByName.mat_gravel_ballast) matByName.mat_gravel_ballast.color.set(p.ballast);
        if (matByName.mat_rail_sleeper) {
            matByName.mat_rail_sleeper.color.set(p.sleeper);
            setBasePbr(matByName.mat_rail_sleeper, {
                roughness: p.sleeperRough,
                metalness: p.sleeperMetal,
                hdrMetalness: p.sleeperMetal > 0.2 ? 0.72 : 0.08
            });
        }
        if (matByName.mat_steel_rail) matByName.mat_steel_rail.color.set(p.rail);
        if (matByName.mat_rail_hardware) matByName.mat_rail_hardware.color.set(p.hardware);
        if (matByName.mat_safety_trim) matByName.mat_safety_trim.color.set(p.safety);
        if (matByName.mat_signal_housing) matByName.mat_signal_housing.color.set(p.signalBody);
        if (matByName.mat_signal_beacon) {
            matByName.mat_signal_beacon.color.set(g);
            setDayEmissive(matByName.mat_signal_beacon, g, 0.25);
            setNightEmissive(matByName.mat_signal_beacon, g, 1.55);
        }
    });

    const trackBedGroup = makeGroup('track_bed_group');
    animGroup.add(trackBedGroup);

    // 1. Sub-ballast slab & recessed shoulder storm drains
    const subBallast = markNamedPart(makeMesh(
        'sub_ballast_slab',
        makeRoundedBox(L.baseW, L.subH, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matSubBallast
    ));
    subBallast.position.set(0, L.subH * 0.5, 0);
    trackBedGroup.add(subBallast);

    const drainGeo = makeRecessedPanel(0.30, 0.04, 0.56, 0.036, 0.026, 0.005, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const drain = markNamedPart(makeMesh(`shoulder_drain_${sgn > 0 ? 'l' : 'r'}`, drainGeo, matHardware));
        drain.position.set(sgn * (L.baseW * 0.5 - 0.22), L.subH - 0.012, sgn * -1.45);
        trackBedGroup.add(drain);
    }
    drainGeo.dispose();

    // 2. Trapezoidal gravel ballast bed (flat Z ends for flush 6.0m tiling)
    const ballastBed = markNamedPart(makeMesh(
        'gravel_ballast_bed',
        makeRoundedBox(L.ballastBotW, L.ballastH, L.snap, 0.03, {
            segments: 2, smoothness: 2.4, taper: 0.74, taperAnchor: 'bottom', flatAxes: ['z']
        }),
        matBallast
    ));
    ballastBed.position.set(0, L.subH + L.ballastH * 0.5 - 0.004, 0);
    trackBedGroup.add(ballastBed);

    // Deterministic faceted ballast shoulder stones (kept inside ±2.65m Z seam)
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.075, { wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.6, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.0, seed: 41 })));
    for (let i = 0; i < 8; i++) {
        const sgn = i % 2 === 0 ? 1 : -1;
        const rz = -2.45 + i * 0.70 + (rand() - 0.5) * 0.14;
        const rx = sgn * (1.58 + rand() * 0.26);
        const rock = makeMesh(`ballast_stone_${i + 1}`, rockGeo, matBallast);
        rock.position.set(rx, L.subH + 0.035, rz);
        rock.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        const sc = 0.78 + rand() * 0.44;
        rock.scale.set(sc, sc * 0.85, sc);
        trackBedGroup.add(rock);
    }
    rockGeo.dispose();

    // 3. Pressed steel trough sleepers, bolted tie-plates & Pandrol rail clips
    const sleeperProfile = [
        [-L.sleeperD * 0.5, 0],
        [-L.sleeperD * 0.44, L.sleeperH * 0.55],
        [-L.sleeperD * 0.34, L.sleeperH],
        [L.sleeperD * 0.34, L.sleeperH],
        [L.sleeperD * 0.44, L.sleeperH * 0.55],
        [L.sleeperD * 0.5, 0],
        [L.sleeperD * 0.38, 0],
        [L.sleeperD * 0.30, L.sleeperH * 0.38],
        [-L.sleeperD * 0.30, L.sleeperH * 0.38],
        [-L.sleeperD * 0.38, 0]
    ];
    const sleeperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sleeperProfile, L.sleeperW, 0.006, {
        axis: 'x', bevelSegments: 1, creaseDeg: 38
    }));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tiePlateW, L.tiePlateH, L.tiePlateD, 0.004, { segments: 1, smoothness: 2.4 }));
    const rBolt = 0.018;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.032, 0.072, 0.005, { segments: 1, smoothness: 2.3 }));
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.026, 6);

    const stepZ = L.snap / L.sleeperCount;
    for (let i = 0; i < L.sleeperCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * stepZ;
        const sleeper = makeMesh(`steel_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(0, L.ballastTopY - L.sleeperEmbed, sz);
        sleeper.rotation.y = (rand() - 0.5) * 0.012;
        if (i === 0) markNamedPart(sleeper);
        trackBedGroup.add(sleeper);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.halfGauge;
            const plate = makeMesh(`tie_plate_${tag}_${i + 1}`, tiePlateGeo, matHardware);
            plate.position.set(rx, L.sleeperTopY + L.tiePlateH * 0.5 - 0.002, sz);
            trackBedGroup.add(plate);

            const clip = makeMesh(`rail_clip_${tag}_${i + 1}`, clipGeo, matHardware);
            clip.position.set(rx + sgn * 0.072, L.sleeperTopY + L.tiePlateH + 0.014, sz);
            trackBedGroup.add(clip);

            const bolt = makeMesh(`tie_bolt_${tag}_${i + 1}`, boltGeo, matRail);
            bolt.position.set(rx - sgn * 0.076, L.sleeperTopY + L.tiePlateH + 0.011, sz);
            trackBedGroup.add(bolt);
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    clipGeo.dispose();
    boltGeo.dispose();

    // 4. Continuous Vignoles Steel I-Beam Rails (bevel: 0 for flush z = ±3.0m modular seams)
    const railProfile = [
        [-0.068, 0.0],
        [0.068, 0.0],
        [0.068, 0.016],
        [0.020, 0.032],
        [0.016, 0.112],
        [0.038, 0.126],
        [0.038, 0.155],
        [0.028, 0.165],
        [-0.028, 0.165],
        [-0.038, 0.155],
        [-0.038, 0.126],
        [-0.016, 0.112],
        [-0.020, 0.032],
        [-0.068, 0.016]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, L.snap, 0, { axis: 'z', creaseDeg: 35 }));
    const fishplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.078, 0.52, 0.004, { segments: 1, smoothness: 2.4 }));
    const markerGeo = makeRoundedBox(0.065, 0.026, 0.085, 0.005, { segments: 1, smoothness: 2.4 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.halfGauge;
        const rail = markNamedPart(makeMesh(`steel_rail_${tag}`, railGeo, matRail));
        rail.position.set(rx, L.sleeperTopY + L.tiePlateH - 0.002, 0);
        trackBedGroup.add(rail);

        const fp = markNamedPart(makeMesh(`rail_fishplate_${tag}`, fishplateGeo, matHardware));
        fp.position.set(rx + sgn * 0.026, L.sleeperTopY + L.tiePlateH + 0.072, -1.45);
        trackBedGroup.add(fp);

        for (const mz of [-1.8, 1.8]) {
            const mk = makeMesh(`ballast_marker_${tag}_${mz > 0 ? 'f' : 'b'}`, markerGeo, matGlow, false);
            mk.position.set(sgn * 1.38, L.ballastTopY + 0.008, mz);
            trackBedGroup.add(mk);
        }
    }
    railGeo.dispose();
    fishplateGeo.dispose();
    markerGeo.dispose();

    // Central gauge tie-bar for top-down mechanical detail
    const gaugeBar = markNamedPart(makeMesh(
        'gauge_tie_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.halfGauge * 2 + 0.14, 0.036, 0.065, 0.006, { segments: 1, smoothness: 2.4 })),
        matHardware
    ));
    gaugeBar.position.set(0, L.sleeperTopY + L.tiePlateH + 0.038, 0.0);
    trackBedGroup.add(gaugeBar);

    // 5. Optional Trackside Signal Beacon & Cable Trough
    let signalGroup = null;
    if (L.hasTracksideSignal) {
        signalGroup = makeGroup('trackside_signal_group');
        animGroup.add(signalGroup);

        // Continuous concrete/steel cable trough along -X shoulder
        const trough = markNamedPart(makeMesh(
            'trackside_cable_trough',
            makeRoundedBox(0.32, 0.12, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matSubBallast
        ));
        trough.position.set(L.troughX, L.subH + 0.05, 0);
        trackBedGroup.add(trough);

        const hatch = markNamedPart(makeMesh(
            'cable_trough_hatch',
            makeRecessedPanel(0.24, 0.03, 0.64, 0.028, 0.016, 0.004, { upAxis: '+y' }),
            matHardware
        ));
        hatch.position.set(L.troughX, L.subH + 0.112, 0.65);
        trackBedGroup.add(hatch);

        // Asymmetric hero trackside signal mast on +X shoulder
        const plinthH = 0.18;
        const plinth = markNamedPart(makeMesh(
            'signal_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, plinthH, 0.46, 0.018, { segments: 1, smoothness: 2.4 })),
            matSubBallast
        ));
        plinth.position.set(L.signalX, L.subH + plinthH * 0.5 - 0.015, L.signalZ);
        signalGroup.add(plinth);

        const rMast = 0.052;
        const mastH = 1.48;
        const mastBaseY = L.subH + plinthH - 0.02;
        const mast = markNamedPart(makeMesh(
            'signal_mast_post',
            makeLatheProfile([
                [0, 0], [rMast * 1.55, 0], [rMast * 1.55, 0.08],
                [rMast * 1.12, 0.14], [rMast, mastH], [0, mastH]
            ], 8),
            matHardware
        ));
        mast.position.set(L.signalX, mastBaseY, L.signalZ);
        signalGroup.add(mast);

        // Signal head housing + visor hoods + dual aspect lenses
        const headY = mastBaseY + mastH - 0.16;
        const head = markNamedPart(makeMesh(
            'signal_head_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.52, 0.22, 0.022, { segments: 1, smoothness: 2.4 })),
            matSignalBody
        ));
        head.position.set(L.signalX - 0.06, headY, L.signalZ);
        signalGroup.add(head);

        const rLens = 0.068;
        const lensGeo = new THREE.CylinderGeometry(rLens, rLens, 0.035, 10);
        lensGeo.rotateX(Math.PI * 0.5);
        const hoodGeo = makeRoundedBox(0.18, 0.032, 0.14, 0.006, { segments: 1, smoothness: 2.3 });

        const topLens = markNamedPart(makeMesh('signal_lens_go', lensGeo, matGlow, false));
        topLens.position.set(L.signalX - 0.06, headY + 0.11, L.signalZ + 0.105);
        signalGroup.add(topLens);

        const botLens = markNamedPart(makeMesh('signal_lens_caution', lensGeo, matRedAspect, false));
        botLens.position.set(L.signalX - 0.06, headY - 0.11, L.signalZ + 0.105);
        signalGroup.add(botLens);

        for (const ly of [headY + 0.19, headY - 0.03]) {
            const hood = makeMesh(`signal_hood_${ly > headY ? 'top' : 'bot'}`, hoodGeo, matSafety);
            hood.position.set(L.signalX - 0.06, ly, L.signalZ + 0.14);
            signalGroup.add(hood);
        }
        lensGeo.dispose();
        hoodGeo.dispose();

        // Relay junction box with surface-mounted ID plate + conduit into ballast
        const box = markNamedPart(makeMesh(
            'signal_relay_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.34, 0.22, 0.016, { segments: 1, smoothness: 2.4 })),
            matSignalBody
        ));
        box.position.set(L.signalX + 0.05, mastBaseY + 0.44, L.signalZ - 0.04);
        signalGroup.add(box);

        mountSurfaceDecal('signal_id_decal', box, matSignalPlate, [0.22, 0.22], {
            face: '+z', surfaceOffset: 0.0045, parent: signalGroup
        });

        makeStrutBetween(
            'signal_conduit_pipe',
            [L.signalX + 0.02, mastBaseY + 0.30, L.signalZ - 0.04],
            [L.signalX - 0.34, L.subH + 0.08, L.signalZ - 0.04],
            0.026,
            matHardware,
            { embed: 0.02, radialSeg: 7, parent: signalGroup }
        );
    }

    // 6. Optional Electrified Metro Third Rail & Safety Shroud
    if (L.hasThirdRail) {
        const thirdBarY = L.sleeperTopY + 0.18;
        const thirdBar = markNamedPart(makeMesh(
            'metro_third_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.095, L.snap, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['z'] })),
            matRail
        ));
        thirdBar.position.set(L.thirdRailX, thirdBarY, 0);
        trackBedGroup.add(thirdBar);

        const shroud = markNamedPart(makeMesh(
            'third_rail_shroud',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.036, L.snap, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['z'] })),
            matSafety
        ));
        shroud.position.set(L.thirdRailX - 0.02, thirdBarY + 0.085, 0);
        trackBedGroup.add(shroud);

        const rIns = 0.052;
        const insGeo = makeLatheProfile([
            [0, 0], [rIns * 1.25, 0], [rIns * 1.1, 0.035],
            [rIns * 0.72, 0.065], [rIns * 1.08, 0.095],
            [rIns * 0.72, 0.125], [rIns * 0.95, 0.155], [0, 0.155]
        ], 8);
        const bracketGeo = makeRoundedBox(0.18, 0.028, 0.12, 0.004, { segments: 1, smoothness: 2.4 });

        for (let k = 0; k < 5; k++) {
            const iz = -2.4 + k * 1.2;
            const ins = makeMesh(`third_rail_insulator_${k + 1}`, insGeo, matInsulator);
            ins.position.set(L.thirdRailX, L.sleeperTopY - 0.01, iz);
            trackBedGroup.add(ins);

            const br = makeMesh(`third_rail_bracket_${k + 1}`, bracketGeo, matHardware);
            br.position.set(L.thirdRailX - 0.02, thirdBarY + 0.048, iz);
            trackBedGroup.add(br);
        }
        insGeo.dispose();
        bracketGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(trackBedGroup, { name: 'col_track_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (signalGroup) {
        addAutoCollider(signalGroup, { name: 'col_trackside_signal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}