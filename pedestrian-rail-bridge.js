// Asset: pedestrian_rail_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m Pedestrian & Rail Truss Bridge Span (static_diorama | locked 6.0m grid)
export const meta = {
    id: 'pedestrian_rail_bridge',
    name: 'Pedestrian Rail Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'rail_track_6m', 'pedestrian_walkway', 'tiling_surface'],
    sceneTags: ['bridge', 'rail', 'railway', 'pedestrian', 'truss', 'viaduct', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_iron', options: ['heritage_iron', 'civic_steel', 'copper_viaduct'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trussHeight: { type: 'number', group: 'proportion', default: 1.50, min: 1.05, max: 1.95, step: 0.15 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasCanopyArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Heritage Iron Span', values: { colorway: 'heritage_iron', accentColor: '', trussHeight: 1.50, sleeperCount: 8, hasCanopyArch: true, nightMode: false } },
        compact_min: { label: 'Open Low-Truss Deck', values: { colorway: 'civic_steel', accentColor: '', trussHeight: 1.05, sleeperCount: 6, hasCanopyArch: false, nightMode: false } },
        grand_max: { label: 'Grand Copper Viaduct', values: { colorway: 'copper_viaduct', accentColor: '', trussHeight: 1.95, sleeperCount: 10, hasCanopyArch: true, nightMode: false } },
        night_or_state: { label: 'Night Transit Lanterns', values: { colorway: 'heritage_iron', accentColor: '#FF9E2C', trussHeight: 1.65, sleeperCount: 8, hasCanopyArch: true, nightMode: true } },
        alt_silhouette: { label: 'Uncovered Heavy Rail', values: { colorway: 'civic_steel', accentColor: '#00E5FF', trussHeight: 1.35, sleeperCount: 10, hasCanopyArch: false, nightMode: false } }
    },
    relatedAssets: ['railway_stone_viaduct_pier', 'pedestrian_bridge_stair_tower', 'tramway_signal_gantry', 'modular_rail_level_crossing'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_iron', 'civic_steel', 'copper_viaduct'], 'heritage_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trussHeight = clamp(options.trussHeight, 1.05, 1.95, 1.50);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasCanopyArch = options.hasCanopyArch !== undefined ? Boolean(options.hasCanopyArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trussHeight, sleeperCount, hasCanopyArch, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_iron: {
            stone: '#7A828E', ballast: '#585F6B', walk: '#989FA8', wood: '#7E5432',
            truss: '#36434E', rail: '#C0CCD8', brass: '#D4A24C', tactile: '#EAB949',
            signBg: '#24303B', glow: '#FF9E2C'
        },
        civic_steel: {
            stone: '#848C98', ballast: '#5E646E', walk: '#ABB2BC', wood: '#8B623D',
            truss: '#3C5F84', rail: '#C6D2DE', brass: '#C9A86A', tactile: '#F2C94C',
            signBg: '#1E354D', glow: '#00E5FF'
        },
        copper_viaduct: {
            stone: '#8C7E6E', ballast: '#605850', walk: '#B2A391', wood: '#6E4726',
            truss: '#4D6B62', rail: '#BCC6CF', brass: '#D9944A', tactile: '#E5B24A',
            signBg: '#2B3A36', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 5.64,
        deckBotY: 0.54,
        deckH: 0.22,
        deckTopY: 0.76,
        railBedW: 2.52,
        ballastH: 0.10,
        railHalfGauge: 0.72,
        walkW: 1.48,
        walkX: 2.04,
        walkH: 0.22,
        walkTopY: 0.96,
        innerRailX: 1.34,
        trussX: 2.68,
        trussH: trussHeight,
        topChordY: 0.96 + trussHeight,
        archRise: 0.76,
        smooth: roleProfile.smoothness || 2.45
    });

    const weather = roleProfile.weatheringPreset || 'subtle';
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: weather });
    const matBallast = makeMat('mat_bridge_ballast', 'stone_mineral', { color: pal.ballast, roughness: 0.91, metalness: 0.02, weathering: weather });
    const matWalk = makeMat('mat_bridge_walkway', 'stone_mineral', { color: pal.walk, roughness: 0.84, metalness: 0.03, weathering: weather });
    const matWood = makeMat('mat_bridge_sleeper', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: weather });
    const matTruss = makeMat('mat_bridge_truss', 'primary_surface', { color: pal.truss, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.76, microKind: 'panel_lines' });
    const matRail = makeMat('mat_bridge_rail', 'metal_hardware', { color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_bridge_brass', 'secondary_trim', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matTactile = makeMat('mat_bridge_tactile', 'cloth_accent', { color: pal.tactile, roughness: 0.62, metalness: 0.04 });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', { color: '#C6ECFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matBeacon = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bridge_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.tactile;
        ctx.fillRect(28, 30, 12, h - 60);
        ctx.fillRect(w - 40, 30, 12, h - 60);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPAN 04 · RAIL & FOOTBRIDGE', w * 0.5, h * 0.40, w - 120);
        ctx.fillStyle = pal.tactile;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('KEEP CLEAR OF TRACKS  |  WALKWAY BOTH SIDES', w * 0.5, h * 0.72, w - 120);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_ballast) matByName.mat_bridge_ballast.color.set(p.ballast);
        if (matByName.mat_bridge_walkway) matByName.mat_bridge_walkway.color.set(p.walk);
        if (matByName.mat_bridge_sleeper) matByName.mat_bridge_sleeper.color.set(p.wood);
        if (matByName.mat_bridge_truss) matByName.mat_bridge_truss.color.set(p.truss);
        if (matByName.mat_bridge_rail) matByName.mat_bridge_rail.color.set(p.rail);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_tactile) matByName.mat_bridge_tactile.color.set(p.tactile);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.28);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.55);
        }
    });

    // --- 1. Under-Deck Arches, Abutment Sills & Cross-Girders ---
    const archPts = [
        [-2.96, 0.56],
        [-2.96, 0.02],
        [-2.38, 0.02]
    ];
    for (let i = 0; i <= 10; i++) {
        const u = -2.20 + (4.40 * i) / 10;
        const v = 0.04 + 0.36 * Math.cos((u / 2.20) * (Math.PI * 0.5));
        archPts.push([u, v]);
    }
    archPts.push([2.38, 0.02], [2.96, 0.02], [2.96, 0.56]);

    const archRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.34, 0.018, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const archRib = markNamedPart(makeMesh(`bridge_arch_rib_${tag}`, archRibGeo, matStone));
        archRib.position.set(sgn * 2.34, 0, 0);
        animGroup.add(archRib);
    }
    archRibGeo.dispose();

    const spineGirder = makeMesh('bridge_center_girder', makeRoundedBox(0.46, 0.24, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }), matTruss);
    spineGirder.position.set(0, 0.44, 0);
    animGroup.add(spineGirder);

    const crossBeamGeo = makeRoundedBox(5.16, 0.14, 0.22, 0.012, 1, L.smooth);
    for (const bz of [-2.45, -1.20, 0, 1.20, 2.45]) {
        const cb = makeMesh(`bridge_crossbeam_${bz}`, crossBeamGeo, matTruss);
        cb.position.set(0, 0.46, bz);
        animGroup.add(cb);
    }
    crossBeamGeo.dispose();

    const pierPadGeo = makeRoundedBox(5.48, 0.12, 0.56, 0.014, 1, L.smooth);
    for (const pz of [-2.68, 2.68]) {
        const pad = makeMesh(`bridge_abutment_pad_${pz}`, pierPadGeo, matStone);
        pad.position.set(0, 0.06, pz);
        animGroup.add(pad);
    }
    pierPadGeo.dispose();

    // --- 2. Main Structural Deck Slab & Expansion Joints ---
    const mainDeck = markNamedPart(makeMesh(
        'bridge_main_deck',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matStone
    ));
    mainDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(mainDeck);

    const expJointGeo = makeRoundedBox(L.railBedW - 0.10, 0.018, 0.10, 0.004, 1, L.smooth);
    for (const ez of [-2.93, 2.93]) {
        const ej = makeMesh(`bridge_expansion_joint_${ez}`, expJointGeo, matRail);
        ej.position.set(0, L.deckTopY + 0.009, ez);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    // --- 3. Central Railway Track Bed (Ballast, Sleepers, Tie-Plates & Steel I-Rails) ---
    const ballastBed = markNamedPart(makeMesh(
        'rail_ballast_bed',
        makeRoundedBox(L.railBedW, L.ballastH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, taper: 0.90, flatAxes: ['z'] }),
        matBallast
    ));
    ballastBed.position.set(0, L.deckTopY + L.ballastH * 0.5 - 0.01, 0);
    animGroup.add(ballastBed);

    const sleeperGeo = makeRoundedBox(2.04, 0.09, 0.20, 0.010, 1, L.smooth);
    const tiePlateGeo = makeRoundedBox(0.18, 0.024, 0.22, 0.004, 1, L.smooth);
    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.halfSnap + (i + 0.5) * (L.snap / sleeperCount);
        const sleeper = makeMesh(`rail_sleeper_${i + 1}`, sleeperGeo, matWood);
        sleeper.position.set(0, L.deckTopY + L.ballastH + 0.02, sz);
        animGroup.add(sleeper);

        for (const sgn of [-1, 1]) {
            const tp = makeMesh(`rail_tieplate_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matTruss);
            tp.position.set(sgn * L.railHalfGauge, L.deckTopY + L.ballastH + 0.068, sz);
            animGroup.add(tp);
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();

    const railFootGeo = makeRoundedBox(0.11, 0.028, L.snap, 0.004, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.044, 0.078, L.snap, 0.004, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const railCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.044, L.snap, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const drainGeo = makeRecessedPanel(0.28, 0.048, 0.46, 0.036, 0.032, 0.006, { upAxis: '+y' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfGauge;
        const rBaseY = L.deckTopY + L.ballastH + 0.086;

        const rFoot = makeMesh(`rail_foot_${tag}`, railFootGeo, matRail);
        rFoot.position.set(rx, rBaseY, 0);
        animGroup.add(rFoot);

        const rWeb = makeMesh(`rail_web_${tag}`, railWebGeo, matRail);
        rWeb.position.set(rx, rBaseY + 0.045, 0);
        animGroup.add(rWeb);

        const rCrown = markNamedPart(makeMesh(`rail_steel_crown_${tag}`, railCrownGeo, matRail));
        rCrown.position.set(rx, rBaseY + 0.095, 0);
        animGroup.add(rCrown);

        for (const dz of [-1.50, 1.50]) {
            const drain = makeMesh(`bridge_drain_${tag}_${dz}`, drainGeo, matTruss);
            drain.position.set(sgn * 1.12, L.deckTopY - 0.016, dz);
            animGroup.add(drain);
        }
    }
    railFootGeo.dispose();
    railWebGeo.dispose();
    railCrownGeo.dispose();
    drainGeo.dispose();

    // --- 4. Flanking Pedestrian Walkways, Tactile Strips & Inner Safety Balustrades ---
    const walkGeo = makeRoundedBox(L.walkW, L.walkH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const tactileGeo = makeRoundedBox(0.14, 0.016, L.snap - 0.04, 0.003, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const innerPostGeo = makeRoundedBox(0.068, 0.92, 0.068, 0.008, 1, L.smooth);
    const innerRailTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.056, L.snap, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const innerRailMidGeo = makeRoundedBox(0.048, 0.042, L.snap, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const walk = markNamedPart(makeMesh(`pedestrian_walkway_${tag}`, walkGeo, matWalk));
        walk.position.set(sgn * L.walkX, L.walkTopY - L.walkH * 0.5, 0);
        animGroup.add(walk);

        const tactile = makeMesh(`walkway_tactile_strip_${tag}`, tactileGeo, matTactile);
        tactile.position.set(sgn * (L.innerRailX + 0.16), L.walkTopY + 0.008, 0);
        animGroup.add(tactile);

        for (const pz of [-2.40, -0.80, 0.80, 2.40]) {
            const ip = makeMesh(`inner_balustrade_post_${tag}_${pz}`, innerPostGeo, matTruss);
            ip.position.set(sgn * L.innerRailX, L.walkTopY + 0.44, pz);
            animGroup.add(ip);
        }

        const topBar = markNamedPart(makeMesh(`inner_handrail_top_${tag}`, innerRailTopGeo, matBrass));
        topBar.position.set(sgn * L.innerRailX, L.walkTopY + 0.91, 0);
        animGroup.add(topBar);

        const midBar = makeMesh(`inner_handrail_mid_${tag}`, innerRailMidGeo, matTruss);
        midBar.position.set(sgn * L.innerRailX, L.walkTopY + 0.48, 0);
        animGroup.add(midBar);
    }
    walkGeo.dispose();
    tactileGeo.dispose();
    innerPostGeo.dispose();
    innerRailTopGeo.dispose();
    innerRailMidGeo.dispose();

    // --- 5. Hero Outer Riveted Pratt Steel Truss Girders ---
    const botChordGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.18, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const topChordGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.16, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const outerHandrailGeo = makeRoundedBox(0.056, 0.048, L.snap, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.trussH + 0.04, 0.15, 0.012, 1, L.smooth));
    const gussetGeo = makeRoundedBox(0.20, 0.24, 0.28, 0.008, 1, L.smooth);
    const postZs = [-2.58, -0.86, 0.86, 2.58];

    const trussNodesL = [];
    const trussNodesR = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.trussX;
        const botY = L.walkTopY + 0.07;
        const topY = L.topChordY;
        const bucket = sgn > 0 ? trussNodesL : trussNodesR;

        const botChord = markNamedPart(makeMesh(`truss_bottom_chord_${tag}`, botChordGeo, matTruss));
        botChord.position.set(tx, botY, 0);
        animGroup.add(botChord);
        bucket.push(botChord);

        const topChord = markNamedPart(makeMesh(`truss_top_chord_${tag}`, topChordGeo, matTruss));
        topChord.position.set(tx, topY, 0);
        animGroup.add(topChord);
        bucket.push(topChord);

        const outerRail = makeMesh(`outer_pedestrian_handrail_${tag}`, outerHandrailGeo, matBrass);
        outerRail.position.set(tx - sgn * 0.11, L.walkTopY + 0.92, 0);
        animGroup.add(outerRail);

        for (let i = 0; i < postZs.length; i++) {
            const pz = postZs[i];
            const st = makeMesh(`truss_stanchion_${tag}_${i + 1}`, stanchionGeo, matTruss);
            st.position.set(tx, L.walkTopY + L.trussH * 0.5, pz);
            animGroup.add(st);
            bucket.push(st);

            const gusBot = makeMesh(`truss_gusset_bot_${tag}_${i + 1}`, gussetGeo, matBrass);
            gusBot.position.set(tx, botY + 0.06, pz);
            animGroup.add(gusBot);

            const gusTop = makeMesh(`truss_gusset_top_${tag}_${i + 1}`, gussetGeo, matBrass);
            gusTop.position.set(tx, topY - 0.06, pz);
            animGroup.add(gusTop);
        }

        // Pratt truss diagonals across all 3 bays
        const diagPairs = [
            [[tx, botY + 0.04, postZs[0]], [tx, topY - 0.04, postZs[1]]],
            [[tx, topY - 0.04, postZs[1]], [tx, botY + 0.04, postZs[2]]],
            [[tx, botY + 0.04, postZs[1]], [tx, topY - 0.04, postZs[2]]],
            [[tx, topY - 0.04, postZs[2]], [tx, botY + 0.04, postZs[3]]]
        ];
        for (let d = 0; d < diagPairs.length; d++) {
            const [pA, pB] = diagPairs[d];
            makeStrutBetween(`truss_diag_${tag}_${d + 1}`, pA, pB, 0.046, matTruss, { embed: 0.04, radialSeg: 6, parent: animGroup });
        }
    }
    botChordGeo.dispose();
    topChordGeo.dispose();
    outerHandrailGeo.dispose();
    stanchionGeo.dispose();
    gussetGeo.dispose();

    // --- 6. Asymmetric Civic Fixtures (Trackside Signal Box & Safety Info Cabinet) ---
    const signalBox = markNamedPart(makeMesh('trackside_signal_box', makeRecessedPanel(0.24, 0.56, 0.42, 0.036, 0.032, 0.008, { upAxis: '+x' }), matTruss));
    signalBox.position.set(-L.trussX + 0.19, L.walkTopY + 0.52, -0.86);
    animGroup.add(signalBox);

    const signalLed = makeMesh('trackside_signal_led', makeRoundedBox(0.035, 0.08, 0.08, 0.008, 1, L.smooth), matBeacon, false);
    signalLed.position.set(-L.trussX + 0.30, L.walkTopY + 0.72, -0.86);
    animGroup.add(signalLed);

    const safetyCabinet = markNamedPart(makeMesh('pedestrian_safety_cabinet', makeRecessedPanel(0.22, 0.52, 0.44, 0.034, 0.028, 0.008, { upAxis: '-x' }), matBrass));
    safetyCabinet.position.set(L.trussX - 0.18, L.walkTopY + 0.54, 0.86);
    animGroup.add(safetyCabinet);

    // --- 7. Structure Knob: Overhead Portal Arches, Safety Sign Gantry & Lanterns ---
    if (hasCanopyArch) {
        const archPts3D = [];
        for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            const ax = -L.trussX + u * (L.trussX * 2);
            const ay = (L.topChordY - 0.03) + Math.sin(u * Math.PI) * L.archRise;
            archPts3D.push([ax, ay, 0]);
        }
        const portalArchGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts3D, [0.085, 0.076, 0.085], 14, 6, {
            profile: 'rect',
            normalHint: [0, 0, 1]
        }));

        const lanternCapGeo = makeRoundedBox(0.18, 0.06, 0.18, 0.012, 1, L.smooth);
        const lanternGlassGeo = makeRoundedBox(0.14, 0.22, 0.14, 0.016, 1, L.smooth);
        const lanternCoreGeo = makeRoundedBox(0.07, 0.14, 0.07, 0.012, 1, L.smooth);

        for (const az of [-1.72, 1.72]) {
            const arch = markNamedPart(makeMesh(`bridge_portal_arch_${az > 0 ? 'front' : 'rear'}`, portalArchGeo, matTruss));
            arch.position.set(0, 0, az);
            animGroup.add(arch);

            for (const sgn of [-1, 1]) {
                const lx = sgn * (L.trussX - 0.22);
                const ly = L.topChordY + 0.08;
                makeStrutBetween(`lantern_bracket_${sgn > 0 ? 'l' : 'r'}_${az}`, [sgn * L.trussX, ly + 0.08, az], [lx, ly + 0.08, az], 0.024, matBrass, { embed: 0.02, radialSeg: 6, parent: animGroup });

                const cap = makeMesh(`lantern_cap_${sgn > 0 ? 'l' : 'r'}_${az}`, lanternCapGeo, matBrass);
                cap.position.set(lx, ly + 0.06, az);
                animGroup.add(cap);

                const glass = makeMesh(`lantern_glass_${sgn > 0 ? 'l' : 'r'}_${az}`, lanternGlassGeo, matGlass, false);
                glass.position.set(lx, ly - 0.07, az);
                animGroup.add(glass);

                const core = makeMesh(`lantern_core_${sgn > 0 ? 'l' : 'r'}_${az}`, lanternCoreGeo, matBeacon, false);
                core.position.set(lx, ly - 0.07, az);
                animGroup.add(core);
            }
        }
        portalArchGeo.dispose();
        lanternCapGeo.dispose();
        lanternGlassGeo.dispose();
        lanternCoreGeo.dispose();

        // Ridge purlin & diagonal wind bracing linking front/rear portal arches
        const apexY = L.topChordY - 0.03 + L.archRise;
        makeStrutBetween('portal_ridge_purlin', [0, apexY, -1.72], [0, apexY, 1.72], 0.052, matTruss, { embed: 0.04, radialSeg: 6, parent: animGroup });
        makeStrutBetween('portal_wind_brace_l', [-1.45, L.topChordY + L.archRise * 0.66, -1.72], [-1.45, L.topChordY + L.archRise * 0.66, 1.72], 0.036, matTruss, { embed: 0.04, radialSeg: 6, parent: animGroup });
        makeStrutBetween('portal_wind_brace_r', [1.45, L.topChordY + L.archRise * 0.66, -1.72], [1.45, L.topChordY + L.archRise * 0.66, 1.72], 0.036, matTruss, { embed: 0.04, radialSeg: 6, parent: animGroup });

        // Overhead transit & pedestrian gantry sign board with 512px canvas decal
        const signBoard = markNamedPart(makeMesh('gantry_sign_board', makeRoundedBox(2.24, 0.44, 0.09, 0.014, 1, L.smooth), matTruss));
        signBoard.position.set(0, apexY - 0.16, 1.72);
        animGroup.add(signBoard);
        mountSurfaceDecal('gantry_sign_decal_front', signBoard, matSignDecal, [2.10, 0.36], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        mountSurfaceDecal('gantry_sign_decal_back', signBoard, matSignDecal, [2.10, 0.36], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    } else {
        // Low-profile bollard beacons when overhead canopy arches are removed
        const bollardBaseGeo = makeRoundedBox(0.11, 0.14, 0.11, 0.012, 1, L.smooth);
        const bollardGlowGeo = makeRoundedBox(0.085, 0.09, 0.085, 0.014, 1, L.smooth);
        for (const sgn of [-1, 1]) {
            for (const bz of [-2.40, 2.40]) {
                const bx = sgn * L.innerRailX;
                const bBase = makeMesh(`deck_bollard_base_${sgn > 0 ? 'l' : 'r'}_${bz}`, bollardBaseGeo, matBrass);
                bBase.position.set(bx, L.walkTopY + 0.99, bz);
                animGroup.add(bBase);

                const bGlow = makeMesh(`deck_bollard_beacon_${sgn > 0 ? 'l' : 'r'}_${bz}`, bollardGlowGeo, matBeacon, false);
                bGlow.position.set(bx, L.walkTopY + 1.09, bz);
                animGroup.add(bGlow);
            }
        }
        bollardBaseGeo.dispose();
        bollardGlowGeo.dispose();
    }

    // --- 8. Modular 6m Ports & Analytical Colliders ---
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([mainDeck, ballastBed], { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trussNodesL, { name: 'col_truss_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(trussNodesR, { name: 'col_truss_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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