// Asset: railway_footbridge | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | 6.0m Modular Rail Overpass

export const meta = {
    id: 'railway_footbridge',
    name: 'Railway Footbridge',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'pedestrian_overpass', 'tiling_surface'],
    sceneTags: ['railway', 'footbridge', 'overpass', 'train', 'track', 'station', 'bridge', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_green', options: ['heritage_green', 'industrial_steel', 'modern_metro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bridgeClearance: { type: 'number', group: 'proportion', default: 2.55, min: 2.25, max: 2.95, step: 0.1 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Canopy Overpass',
            values: { colorway: 'heritage_green', accentColor: '', bridgeClearance: 2.55, sleeperCount: 8, hasCanopy: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Low-Clearance Truss',
            values: { colorway: 'industrial_steel', accentColor: '', bridgeClearance: 2.25, sleeperCount: 6, hasCanopy: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Metro Station Span',
            values: { colorway: 'modern_metro', accentColor: '', bridgeClearance: 2.95, sleeperCount: 10, hasCanopy: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Commuter Overpass',
            values: { colorway: 'modern_metro', accentColor: '#00E5FF', bridgeClearance: 2.65, sleeperCount: 8, hasCanopy: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Heritage Footbridge',
            values: { colorway: 'heritage_green', accentColor: '#FF9E2C', bridgeClearance: 2.45, sleeperCount: 7, hasCanopy: false, nightMode: false }
        }
    },
    relatedAssets: ['railway_straight_track', 'railway_station_platform', 'railway_level_crossing', 'railway_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_green', 'industrial_steel', 'modern_metro'], 'heritage_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bridgeClearance = clamp(options.bridgeClearance, 2.25, 2.95, 2.55);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bridgeClearance, sleeperCount, hasCanopy, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_green: {
            steel: '#2E5B47', trim: '#D4A24C', roof: '#4A545E', deck: '#7E858E',
            ballast: '#696560', sleeper: '#6E4726', rail: '#B8C4D0', darkIron: '#363D46',
            safety: '#F2C94C', glow: '#FF9E2C', signal: '#3DDC84'
        },
        industrial_steel: {
            steel: '#4F5A66', trim: '#C96A3B', roof: '#3A414A', deck: '#737982',
            ballast: '#5E5B58', sleeper: '#5A3A22', rail: '#C2CDD8', darkIron: '#2F353D',
            safety: '#F2C94C', glow: '#FFB84D', signal: '#3DDC84'
        },
        modern_metro: {
            steel: '#305B96', trim: '#DCE4EC', roof: '#596573', deck: '#8B939E',
            ballast: '#76797E', sleeper: '#8C9199', rail: '#C9D3DE', darkIron: '#343C47',
            safety: '#F2C94C', glow: '#00E5FF', signal: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        baseW: 5.92,
        baseH: 0.14,
        ballastBotW: 3.16,
        ballastTopW: 2.32,
        ballastH: 0.18,
        railGaugeHalf: 0.72,
        sleeperW: 2.18,
        sleeperH: 0.09,
        sleeperD: 0.22,
        railFootH: 0.028,
        railWebH: 0.072,
        railHeadH: 0.036,
        railTopY: 0.14 + 0.18 + 0.09 + 0.028 + 0.072 + 0.036,
        bridgeY: bridgeClearance,
        deckThick: 0.16,
        walkwayD: 1.56,
        spanHalfX: 2.16,
        trussH: 1.18,
        canopyH: 0.96,
        landingW: 1.04,
        landingD: 1.56,
        stairX: 2.48,
        stairW: 0.94,
        stairStartZ: 0.74,
        stairRunZ: 1.88,
        stairEndZ: 0.74 + 1.88,
        stairSteps: 9,
        padH: 0.16,
        padD: 0.34,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matBallast = makeMat('mat_rail_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.deck, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSleeper = makeMat('mat_rail_sleeper', 'wood_natural', {
        color: pal.sleeper, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_bridge_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.58,
        microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRoof = makeMat('mat_canopy_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.54, metalness: 0.24, hdrMetalness: 0.48,
        microTexture: true, microKind: 'panel_lines'
    });
    const matRail = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.78
    });
    const matSafety = makeMat('mat_safety_yellow', 'cloth_accent', {
        color: pal.safety, roughness: 0.56, metalness: 0.04
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLampGlow = makeMat('mat_bridge_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignalGlow = makeMat('mat_signal_lens', 'emissive_core', {
        color: pal.signal, roughness: 0.12, metalness: 0.08,
        emissive: pal.signal, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: pal.signal, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.signal, nightEmissiveIntensity: 1.45
    });

    const matSignDecal = makeCanvasDecal('mat_overpass_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2A38';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(24, 24, 96, h - 48);
        ctx.fillStyle = '#1E2A38';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('P1', 72, h * 0.52, 84);
        ctx.fillStyle = '#F7FAFC';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PLATFORM 1  •  2', 142, h * 0.44, w - 166);
        ctx.fillStyle = '#9AD1F5';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PEDESTRIAN OVERPASS   >>>', 144, h * 0.76, w - 168);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.08, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_canopy_roof) matByName.mat_canopy_roof.color.set(p.roof);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.deck);
        if (matByName.mat_rail_ballast) matByName.mat_rail_ballast.color.set(p.ballast);
        if (matByName.mat_rail_sleeper) matByName.mat_rail_sleeper.color.set(p.sleeper);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.rail);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.darkIron);
        if (matByName.mat_bridge_lamp_glow) {
            matByName.mat_bridge_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_lamp_glow, g, 0.28);
            setNightEmissive(matByName.mat_bridge_lamp_glow, g, 1.55);
        }
        if (matByName.mat_signal_lens) {
            matByName.mat_signal_lens.color.set(p.signal);
            setDayEmissive(matByName.mat_signal_lens, p.signal, 0.45);
            setNightEmissive(matByName.mat_signal_lens, p.signal, 1.45);
        }
    });

    const trackGroup = makeGroup('rail_track_bed_group');
    animGroup.add(trackGroup);

    const subBase = markNamedPart(makeMesh(
        'rail_foundation_slab',
        makeRoundedBox(L.baseW, L.baseH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.baseH * 0.5, 0);
    trackGroup.add(subBase);

    const ballastPts = [
        [-L.ballastBotW * 0.5, 0],
        [L.ballastBotW * 0.5, 0],
        [L.ballastTopW * 0.5, L.ballastH],
        [-L.ballastTopW * 0.5, L.ballastH]
    ];
    const ballastBed = markNamedPart(makeMesh(
        'rail_ballast_bed',
        makeBeveledExtrude(ballastPts, L.snap, 0, { axis: 'z', cornerRadius: 0.03, cornerSegments: 2, bevelSegments: 1 }),
        matBallast
    ));
    ballastBed.position.set(0, L.baseH - 0.01, 0);
    trackGroup.add(ballastBed);

    const curbGeo = makeRoundedBox(0.14, 0.14, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = makeMesh(`track_side_curb_${tag}`, curbGeo, matConcrete);
        curb.position.set(sgn * (L.ballastBotW * 0.5 + 0.09), L.baseH + 0.06, 0);
        trackGroup.add(curb);
    }
    curbGeo.dispose();

    const cableBoxGeo = makeRecessedPanel(0.32, 0.06, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const cableBoxL = markNamedPart(makeMesh('track_cable_trough_l', cableBoxGeo, matDarkIron));
    cableBoxL.position.set(1.78, L.baseH + 0.015, -1.85);
    trackGroup.add(cableBoxL);
    const cableBoxR = makeMesh('track_cable_trough_r', cableBoxGeo, matDarkIron);
    cableBoxR.position.set(-1.78, L.baseH + 0.015, 1.85);
    trackGroup.add(cableBoxR);
    cableBoxGeo.dispose();

    const sleeperY = L.baseH + L.ballastH - 0.015;
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.012, 1, L.smooth);
    const plateGeo = makeRoundedBox(0.20, 0.022, 0.24, 0.005, 1, 2.5);
    for (let i = 0; i < sleeperCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / sleeperCount);
        const sleeper = makeMesh(`rail_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(0, sleeperY + L.sleeperH * 0.5, dz);
        trackGroup.add(sleeper);
        for (const sgn of [-1, 1]) {
            const plate = makeMesh(`rail_tieplate_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, plateGeo, matDarkIron);
            plate.position.set(sgn * L.railGaugeHalf, sleeperY + L.sleeperH + 0.008, dz);
            trackGroup.add(plate);
        }
    }
    sleeperGeo.dispose();
    plateGeo.dispose();

    const railBaseY = sleeperY + L.sleeperH + 0.016;
    const railFootGeo = makeRoundedBox(0.125, L.railFootH, L.snap, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.036, L.railWebH, L.snap, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078, L.railHeadH, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railGaugeHalf;
        const foot = makeMesh(`rail_foot_${tag}`, railFootGeo, matDarkIron);
        foot.position.set(rx, railBaseY + L.railFootH * 0.5, 0);
        trackGroup.add(foot);
        const web = makeMesh(`rail_web_${tag}`, railWebGeo, matDarkIron);
        web.position.set(rx, railBaseY + L.railFootH + L.railWebH * 0.5, 0);
        trackGroup.add(web);
        const head = markNamedPart(makeMesh(`rail_head_${tag}`, railHeadGeo, matRail));
        head.position.set(rx, railBaseY + L.railFootH + L.railWebH + L.railHeadH * 0.5, 0);
        trackGroup.add(head);
    }
    railFootGeo.dispose();
    railWebGeo.dispose();
    railHeadGeo.dispose();

    const bridgeGroup = makeGroup('footbridge_span_group');
    animGroup.add(bridgeGroup);

    const spanTotalW = L.spanHalfX * 2 + L.landingW * 1.15;
    const deckSlab = markNamedPart(makeMesh(
        'bridge_walkway_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(spanTotalW, L.deckThick, L.walkwayD, 0.020, 2, L.smooth)),
        matConcrete
    ));
    deckSlab.position.set(0, L.bridgeY + L.deckThick * 0.5, 0);
    bridgeGroup.add(deckSlab);

    const deckTopY = L.bridgeY + L.deckThick;
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanTotalW + 0.06, 0.22, 0.10, 0.014, 1, L.smooth));
    const chordGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanHalfX * 2 + 0.12, 0.11, 0.11, 0.014, 1, L.smooth));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.trussH, 0.11, 0.014, 1, L.smooth));
    const midRailGeo = makeRoundedBox(L.spanHalfX * 2, 0.05, 0.05, 0.008, 1, 2.5);
    const rivetGeo = makeRoundedBox(0.055, 0.055, 0.026, 0.008, 1, 2.4);

    const bayCount = 4;
    const bayW = (L.spanHalfX * 2) / bayCount;
    const trussZ = L.walkwayD * 0.5 + 0.03;

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const girder = markNamedPart(makeMesh(`bridge_girder_${zTag}`, girderGeo, matSteel));
        girder.position.set(0, L.bridgeY + L.deckThick * 0.42, zSgn * (trussZ + 0.01));
        bridgeGroup.add(girder);

        const topChord = markNamedPart(makeMesh(`truss_top_chord_${zTag}`, chordGeo, matSteel));
        topChord.position.set(0, deckTopY + L.trussH, zSgn * trussZ);
        bridgeGroup.add(topChord);

        const midRail = makeMesh(`truss_mid_rail_${zTag}`, midRailGeo, matTrim);
        midRail.position.set(0, deckTopY + L.trussH * 0.48, zSgn * (trussZ - 0.035));
        bridgeGroup.add(midRail);

        for (let b = 0; b <= bayCount; b++) {
            const px = -L.spanHalfX + b * bayW;
            const post = makeMesh(`truss_post_${zTag}_${b}`, postGeo, matSteel);
            post.position.set(px, deckTopY + L.trussH * 0.5, zSgn * trussZ);
            bridgeGroup.add(post);

            const gusset = makeMesh(`truss_gusset_${zTag}_${b}`, rivetGeo, matTrim);
            gusset.position.set(px, deckTopY + L.trussH, zSgn * (trussZ + 0.062));
            bridgeGroup.add(gusset);

            if (b < bayCount) {
                const x0 = px;
                const x1 = px + bayW;
                const goUp = b % 2 === 0;
                const yA = goUp ? deckTopY + 0.06 : deckTopY + L.trussH - 0.04;
                const yB = goUp ? deckTopY + L.trussH - 0.04 : deckTopY + 0.06;
                makeStrutBetween(
                    `truss_diag_${zTag}_${b}`,
                    [x0, yA, zSgn * trussZ],
                    [x1, yB, zSgn * trussZ],
                    0.034, matSteel, { embed: 0.03, radialSeg: 6, parent: bridgeGroup }
                );
            }
        }
    }
    girderGeo.dispose();
    chordGeo.dispose();
    postGeo.dispose();
    midRailGeo.dispose();
    rivetGeo.dispose();

    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.56, 0.07, 0.012, 1, L.smooth));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const signBoard = markNamedPart(makeMesh(`overpass_signboard_${zTag}`, signBoardGeo, matDarkIron));
        signBoard.position.set(0, deckTopY + L.trussH * 0.62, zSgn * (trussZ + 0.095));
        bridgeGroup.add(signBoard);
        mountSurfaceDecal(`overpass_sign_decal_${zTag}`, signBoard, matSignDecal, [1.76, 0.48], {
            face: zSgn > 0 ? '+z' : '-z', surfaceOffset: 0.0045
        });
    }
    signBoardGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.42, 0.46, 0.022, 2, L.smooth));
    const pierColH = L.bridgeY - 0.34;
    const pierColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, pierColH, 0.24, 0.018, 1, L.smooth));
    const pierCapGeo = makeRoundedBox(0.36, 0.14, 0.36, 0.015, 1, L.smooth);
    const pierX = 1.94;
    const pierZ = L.walkwayD * 0.5 - 0.12;

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const plinth = markNamedPart(makeMesh(`pier_plinth_${xTag}_${zTag}`, plinthGeo, matConcrete));
            plinth.position.set(xSgn * pierX, L.baseH + 0.19, zSgn * pierZ);
            bridgeGroup.add(plinth);

            const col = markNamedPart(makeMesh(`pier_column_${xTag}_${zTag}`, pierColGeo, matSteel));
            col.position.set(xSgn * pierX, L.baseH + 0.36 + pierColH * 0.5 - 0.10, zSgn * pierZ);
            bridgeGroup.add(col);

            const cap = makeMesh(`pier_cap_${xTag}_${zTag}`, pierCapGeo, matTrim);
            cap.position.set(xSgn * pierX, L.bridgeY - 0.05, zSgn * pierZ);
            bridgeGroup.add(cap);
        }
        makeStrutBetween(
            `pier_xbrace_a_${xTag}`,
            [xSgn * pierX, L.baseH + 0.42, -pierZ],
            [xSgn * pierX, L.bridgeY - 0.18, pierZ],
            0.036, matDarkIron, { embed: 0.04, radialSeg: 6, parent: bridgeGroup }
        );
        makeStrutBetween(
            `pier_xbrace_b_${xTag}`,
            [xSgn * pierX, L.baseH + 0.42, pierZ],
            [xSgn * pierX, L.bridgeY - 0.18, -pierZ],
            0.036, matDarkIron, { embed: 0.04, radialSeg: 6, parent: bridgeGroup }
        );
    }
    plinthGeo.dispose();
    pierColGeo.dispose();
    pierCapGeo.dispose();

    const lampGlobeGeo = new THREE.SphereGeometry(0.11, 10, 8);
    const lampCoreGeo = new THREE.SphereGeometry(0.068, 8, 6);
    const lampCapGeo = makeRoundedBox(0.24, 0.05, 0.24, 0.012, 1, 2.4);

    if (hasCanopy) {
        const canopyTopY = deckTopY + L.trussH + L.canopyH;
        const canopyW = L.spanHalfX * 2 + 0.48;
        const canopyHalfD = L.walkwayD * 0.5 + 0.28;
        const roofPts = [
            [-canopyHalfD, 0],
            [-canopyHalfD, 0.09],
            [-canopyHalfD * 0.45, 0.26],
            [0, 0.34],
            [canopyHalfD * 0.45, 0.26],
            [canopyHalfD, 0.09],
            [canopyHalfD, 0],
            [canopyHalfD * 0.45, 0.16],
            [0, 0.24],
            [-canopyHalfD * 0.45, 0.16]
        ];
        const canopyRoof = markNamedPart(makeMesh(
            'bridge_canopy_roof',
            makeBeveledExtrude(roofPts, canopyW, 0.018, { axis: 'x', cornerRadius: 0.02, cornerSegments: 2, bevelSegments: 1 }),
            matRoof
        ));
        canopyRoof.position.set(0, canopyTopY - 0.04, 0);
        bridgeGroup.add(canopyRoof);

        const ridgeBeam = makeMesh(
            'canopy_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(canopyW + 0.08, 0.09, 0.12, 0.014, 1, L.smooth)),
            matTrim
        );
        ridgeBeam.position.set(0, canopyTopY + 0.32, 0);
        bridgeGroup.add(ridgeBeam);

        const canopyPostGeo = makeRoundedBox(0.09, L.canopyH + 0.06, 0.09, 0.012, 1, L.smooth);
        const ribGeo = makeRoundedBox(0.07, 0.07, L.walkwayD + 0.32, 0.010, 1, 2.5);
        for (const px of [-L.spanHalfX, 0, L.spanHalfX]) {
            for (const zSgn of [-1, 1]) {
                const cp = makeMesh(`canopy_post_${px}_${zSgn > 0 ? 'f' : 'b'}`, canopyPostGeo, matSteel);
                cp.position.set(px, deckTopY + L.trussH + L.canopyH * 0.5, zSgn * trussZ);
                bridgeGroup.add(cp);
            }
            const rib = makeMesh(`canopy_tie_rib_${px}`, ribGeo, matDarkIron);
            rib.position.set(px, canopyTopY - 0.02, 0);
            bridgeGroup.add(rib);
        }
        canopyPostGeo.dispose();
        ribGeo.dispose();

        for (const lx of [-1.15, 1.15]) {
            makeStrutBetween(
                `canopy_lamp_stem_${lx}`,
                [lx, canopyTopY + 0.16, 0],
                [lx, canopyTopY - 0.22, 0],
                0.022, matDarkIron, { embed: 0.02, radialSeg: 6, parent: bridgeGroup }
            );
            const shade = makeMesh(`canopy_lamp_cap_${lx}`, lampCapGeo, matTrim);
            shade.position.set(lx, canopyTopY - 0.21, 0);
            bridgeGroup.add(shade);
            const core = makeMesh(`canopy_lamp_core_${lx}`, lampCoreGeo, matLampGlow, false);
            core.position.set(lx, canopyTopY - 0.31, 0);
            bridgeGroup.add(core);
            const globe = makeMesh(`canopy_lamp_globe_${lx}`, lampGlobeGeo, matGlass, false);
            globe.position.set(lx, canopyTopY - 0.31, 0);
            bridgeGroup.add(globe);
        }
    } else {
        const lampPostGeo = makeRoundedBox(0.08, 0.92, 0.08, 0.012, 1, L.smooth);
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const post = markNamedPart(makeMesh(`open_bridge_lamppost_${zTag}`, lampPostGeo, matDarkIron));
            post.position.set(0, deckTopY + L.trussH + 0.44, zSgn * trussZ);
            bridgeGroup.add(post);

            const cap = makeMesh(`open_lamp_cap_${zTag}`, lampCapGeo, matTrim);
            cap.position.set(0, deckTopY + L.trussH + 0.91, zSgn * trussZ);
            bridgeGroup.add(cap);

            const core = makeMesh(`open_lamp_core_${zTag}`, lampCoreGeo, matLampGlow, false);
            core.position.set(0, deckTopY + L.trussH + 0.80, zSgn * trussZ);
            bridgeGroup.add(core);

            const globe = makeMesh(`open_lamp_globe_${zTag}`, lampGlobeGeo, matGlass, false);
            globe.position.set(0, deckTopY + L.trussH + 0.80, zSgn * trussZ);
            bridgeGroup.add(globe);
        }
        lampPostGeo.dispose();
    }
    lampGlobeGeo.dispose();
    lampCoreGeo.dispose();
    lampCapGeo.dispose();

    const stairGroups = [];
    const stepRun = L.stairRunZ / L.stairSteps;
    const totalRise = deckTopY - L.padH;
    const stepRise = totalRise / L.stairSteps;
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stairW, 0.065, stepRun + 0.025, 0.008, 1, L.smooth));
    const entryPadGeo = makeRoundedBox(L.stairW + 0.18, L.padH, L.padD, 0.015, 1, L.smooth);
    const tactileGeo = makeRoundedBox(L.stairW - 0.08, 0.016, 0.14, 0.004, 1, 2.4);
    const stairRailPostGeo = makeRoundedBox(0.055, 0.92, 0.055, 0.008, 1, 2.5);
    const endGuardGeo = makeRoundedBox(0.08, L.trussH, L.walkwayD + 0.06, 0.012, 1, L.smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const zDir = sgn;
        const sg = makeGroup(`staircase_${tag}_group`);
        animGroup.add(sg);
        stairGroups.push(sg);

        const outerX = sgn * (L.stairX + L.stairW * 0.5 + 0.01);
        const endRail = makeMesh(`landing_end_guard_${tag}`, endGuardGeo, matSteel);
        endRail.position.set(outerX, deckTopY + L.trussH * 0.5, 0);
        sg.add(endRail);

        const topTactile = makeMesh(`stair_top_tactile_${tag}`, tactileGeo, matSafety);
        topTactile.position.set(sgn * L.stairX, deckTopY + 0.008, zDir * (L.stairStartZ - 0.10));
        sg.add(topTactile);

        const entryPad = markNamedPart(makeMesh(`stair_entry_pad_${tag}`, entryPadGeo, matConcrete));
        entryPad.position.set(sgn * L.stairX, L.padH * 0.5, zDir * (L.stairEndZ + L.padD * 0.5 - 0.02));
        sg.add(entryPad);

        const botTactile = makeMesh(`stair_bot_tactile_${tag}`, tactileGeo, matSafety);
        botTactile.position.set(sgn * L.stairX, L.padH + 0.008, zDir * (L.stairEndZ + 0.12));
        sg.add(botTactile);

        for (let s = 0; s < L.stairSteps; s++) {
            const frac = (s + 0.5) / L.stairSteps;
            const sy = deckTopY - (s + 1) * stepRise + 0.032;
            const sz = zDir * (L.stairStartZ + frac * L.stairRunZ);
            const tread = makeMesh(`stair_tread_${tag}_${s + 1}`, treadGeo, matConcrete);
            tread.position.set(sgn * L.stairX, sy, sz);
            sg.add(tread);
        }

        const strTopY = L.bridgeY + 0.04;
        const strBotY = L.padH - 0.02;
        const strTopZ = zDir * (L.stairStartZ - 0.06);
        const strBotZ = zDir * (L.stairEndZ + 0.06);

        for (const sideSgn of [-1, 1]) {
            const sx = sgn * L.stairX + sideSgn * (L.stairW * 0.5 + 0.03);
            makeStrutBetween(
                `stair_stringer_${tag}_${sideSgn > 0 ? 'o' : 'i'}`,
                [sx, strTopY, strTopZ],
                [sx, strBotY, strBotZ],
                0.055, matSteel, { embed: 0.05, radialSeg: 6, parent: sg }
            );
            makeStrutBetween(
                `stair_handrail_${tag}_${sideSgn > 0 ? 'o' : 'i'}`,
                [sx, deckTopY + 0.90, strTopZ],
                [sx, L.padH + 0.90, strBotZ],
                0.028, matTrim, { embed: 0.02, radialSeg: 6, parent: sg }
            );
            for (const f of [0.04, 0.5, 0.96]) {
                const py = deckTopY * (1 - f) + L.padH * f;
                const pz = strTopZ * (1 - f) + strBotZ * f;
                const sp = makeMesh(`stair_baluster_${tag}_${sideSgn}_${f}`, stairRailPostGeo, matDarkIron);
                sp.position.set(sx, py + 0.44, pz);
                sg.add(sp);
            }
        }

        const midSupportZ = zDir * (L.stairStartZ + L.stairRunZ * 0.5);
        const midSupportTopY = (strTopY + strBotY) * 0.5;
        makeStrutBetween(
            `stair_mid_prop_${tag}`,
            [sgn * L.stairX, L.baseH - 0.01, midSupportZ],
            [sgn * L.stairX, midSupportTopY, midSupportZ],
            0.062, matSteel, { embed: 0.04, radialSeg: 6, parent: sg }
        );
    }
    treadGeo.dispose();
    entryPadGeo.dispose();
    tactileGeo.dispose();
    stairRailPostGeo.dispose();
    endGuardGeo.dispose();

    const sigGroup = makeGroup('trackside_signal_group');
    animGroup.add(sigGroup);
    const sigX = -1.68;
    const sigZ = 2.38;
    const sigBase = makeMesh('signal_base', makeRoundedBox(0.30, 0.24, 0.30, 0.016, 1, L.smooth), matConcrete);
    sigBase.position.set(sigX, L.baseH + 0.10, sigZ);
    sigGroup.add(sigBase);
    makeStrutBetween(
        'signal_mast',
        [sigX, L.baseH + 0.16, sigZ],
        [sigX, L.baseH + 2.12, sigZ],
        0.045, matDarkIron, { embed: 0.04, radialSeg: 8, parent: sigGroup }
    );
    const sigHead = markNamedPart(makeMesh(
        'signal_head_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.52, 0.20, 0.022, 2, L.smooth)),
        matDarkIron
    ));
    sigHead.position.set(sigX, L.baseH + 1.98, sigZ + 0.06);
    sigGroup.add(sigHead);
    const sigLens = makeMesh('signal_lens_green', new THREE.SphereGeometry(0.068, 10, 8), matSignalGlow, false);
    sigLens.position.set(sigX, L.baseH + 2.08, sigZ + 0.145);
    sigGroup.add(sigLens);

    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['rail_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['rail_port'] });
    addSocket('pedestrian_entry_l', animGroup, [L.stairX, L.padH, L.stairEndZ + 0.22], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('pedestrian_entry_r', animGroup, [-L.stairX, L.padH, -(L.stairEndZ + 0.22)], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(trackGroup, { name: 'col_track_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(bridgeGroup, { name: 'col_bridge_span', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(stairGroups[0], { name: 'col_stair_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(stairGroups[1], { name: 'col_stair_l', type: 'box', parentNode: animGroup, layer: 'architecture' });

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