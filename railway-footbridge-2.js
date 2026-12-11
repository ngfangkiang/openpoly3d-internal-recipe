// Asset: railway_footbridge | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6m railway track bed with elevated steel-truss pedestrian footbridge, twin side stairs, canopy & signal mast.

export const meta = {
    id: 'railway_footbridge',
    name: 'Railway Footbridge',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_railway_6m', 'pedestrian_overpass', 'tiling_surface'],
    sceneTags: ['railway', 'footbridge', 'bridge', 'track', 'station', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_iron', options: ['heritage_iron', 'metro_steel', 'cyber_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bridgeHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.9, max: 4.0, step: 0.1 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        hasSignalMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Iron Overpass',
            values: { colorway: 'heritage_iron', accentColor: '', bridgeHeight: 3.4, sleeperCount: 8, hasCanopy: true, hasSignalMast: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Low-Clearance Span',
            values: { colorway: 'metro_steel', accentColor: '', bridgeHeight: 2.9, sleeperCount: 6, hasCanopy: false, hasSignalMast: false, nightMode: false }
        },
        grand_max: {
            label: 'High-Clearance Covered Span',
            values: { colorway: 'heritage_iron', accentColor: '#FF9E2C', bridgeHeight: 4.0, sleeperCount: 10, hasCanopy: true, hasSignalMast: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Transit Night Span',
            values: { colorway: 'cyber_transit', accentColor: '#00E5FF', bridgeHeight: 3.5, sleeperCount: 8, hasCanopy: true, hasSignalMast: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Uncovered Metro Footbridge',
            values: { colorway: 'metro_steel', accentColor: '#FF9E2C', bridgeHeight: 3.2, sleeperCount: 7, hasCanopy: false, hasSignalMast: true, nightMode: false }
        }
    },
    relatedAssets: ['railway_straight_track', 'railway_station_platform', 'railway_level_crossing', 'railway_commuter_train'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_iron', 'metro_steel', 'cyber_transit'], 'heritage_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bridgeHeight = clamp(options.bridgeHeight, 2.9, 4.0, 3.4);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const hasSignalMast = options.hasSignalMast !== undefined ? Boolean(options.hasSignalMast) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bridgeHeight, sleeperCount, hasCanopy, hasSignalMast, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_iron: {
            ballast: '#696660', concrete: '#8A8E96', timber: '#7A5233',
            truss: '#36584E', trim: '#D4A24C', steel: '#B8C4D0',
            roof: '#4B5561', deck: '#707782', glow: '#FF9E2C', signal: '#38D96C'
        },
        metro_steel: {
            ballast: '#636870', concrete: '#9AA1AC', timber: '#7E8288',
            truss: '#2F6FD6', trim: '#E6EEF5', steel: '#C2CDD8',
            roof: '#525C68', deck: '#69717D', glow: '#FFE08A', signal: '#38D96C'
        },
        cyber_transit: {
            ballast: '#363C46', concrete: '#4C5361', timber: '#3D4450',
            truss: '#2B323D', trim: '#00E5FF', steel: '#8B98A8',
            roof: '#222833', deck: '#383F4C', glow: '#00E5FF', signal: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        baseW: 5.84,
        baseH: 0.14,
        ballastW: 3.12,
        ballastH: 0.18,
        ballastTopY: 0.30,
        embankW: 1.36,
        embankH: 0.16,
        embankTopY: 0.28,
        gaugeHalf: 0.72,
        sleeperW: 2.32,
        sleeperH: 0.10,
        sleeperD: 0.22,
        sleeperTopY: 0.37,
        railTopY: 0.49,
        deckY: bridgeHeight,
        deckThick: 0.16,
        bridgeW: 5.68,
        bridgeD: 1.48,
        bridgeZ: 1.30,
        trussH: 1.18,
        canopyH: 1.06,
        towerX: 2.34,
        stairW: 0.96,
        stairZ0: -2.35,
        stairZ1: 0.56,
        landingZ0: -2.92,
        stepCount: 9,
        rStrut: 0.032,
        rRail: 0.024,
        rLamp: 0.075
    });

    const matBallast = makeMat('mat_fb_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_fb_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matDeck = makeMat('mat_fb_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.80, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
    });
    const matTimber = makeMat('mat_fb_sleeper', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matTruss = makeMat('mat_fb_truss', 'primary_surface', {
        color: pal.truss, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.64,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_fb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_fb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRoof = makeMat('mat_fb_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.52, metalness: 0.28, hdrMetalness: 0.56, microTexture: true, microKind: 'panel_lines'
    });
    const matLamp = makeMat('mat_fb_lamp', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignal = makeMat('mat_fb_signal', 'emissive_core', {
        color: pal.signal, roughness: 0.12, metalness: 0.08,
        emissive: pal.signal, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: pal.signal, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.signal, nightEmissiveIntensity: 1.65
    });

    const matSignDecal = makeCanvasDecal('mat_fb_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2A3A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(24, 24, 72, h - 48);
        ctx.fillStyle = '#1E2A3A';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1-2', 60, h * 0.52, 62);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('FOOTBRIDGE', 118, h * 0.40, w - 140);
        ctx.fillStyle = '#9EC5E8';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('PLATFORMS 1 & 2  ->  EXIT', 118, h * 0.72, w - 140);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fb_ballast) matByName.mat_fb_ballast.color.set(p.ballast);
        if (matByName.mat_fb_concrete) matByName.mat_fb_concrete.color.set(p.concrete);
        if (matByName.mat_fb_deck) matByName.mat_fb_deck.color.set(p.deck);
        if (matByName.mat_fb_sleeper) matByName.mat_fb_sleeper.color.set(p.timber);
        if (matByName.mat_fb_truss) matByName.mat_fb_truss.color.set(p.truss);
        if (matByName.mat_fb_trim) matByName.mat_fb_trim.color.set(p.trim);
        if (matByName.mat_fb_steel) matByName.mat_fb_steel.color.set(p.steel);
        if (matByName.mat_fb_roof) matByName.mat_fb_roof.color.set(p.roof);
        if (matByName.mat_fb_lamp) {
            matByName.mat_fb_lamp.color.set(g);
            setDayEmissive(matByName.mat_fb_lamp, g, 0.22);
            setNightEmissive(matByName.mat_fb_lamp, g, 1.55);
        }
        if (matByName.mat_fb_signal) {
            matByName.mat_fb_signal.color.set(p.signal);
            setDayEmissive(matByName.mat_fb_signal, p.signal, 0.45);
            setNightEmissive(matByName.mat_fb_signal, p.signal, 1.65);
        }
    });

    const smooth = roleProfile.smoothness || 2.4;

    // 1. Primary 6m Modular Track Sub-Base, Ballast & Side Embankments
    const basePlinth = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.baseW, L.baseH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const ballastBed = markNamedPart(makeMesh(
        'track_ballast_bed',
        makeRoundedBox(L.ballastW, L.ballastH, L.snap, 0.032, { segments: 1, smoothness: 2.3, taper: 0.88, flatAxes: ['z'] }),
        matBallast
    ));
    ballastBed.position.set(0, L.baseH - 0.02 + L.ballastH * 0.5, 0);
    animGroup.add(ballastBed);

    const drainGeo = makeRecessedPanel(0.28, 0.05, 0.64, 0.035, 0.034, 0.005, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const embankX = sgn * (L.ballastW * 0.5 + L.embankW * 0.5);
        const embank = markNamedPart(makeMesh(
            `track_embankment_${tag}`,
            makeRoundedBox(L.embankW, L.embankH, L.snap, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matConcrete
        ));
        embank.position.set(embankX, L.baseH - 0.02 + L.embankH * 0.5, 0);
        animGroup.add(embank);

        const curbCap = makeMesh(
            `track_curb_edge_${tag}`,
            makeRoundedBox(0.14, 0.04, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matTrim
        );
        curbCap.position.set(sgn * (L.ballastW * 0.5 + 0.08), L.embankTopY + 0.014, 0);
        animGroup.add(curbCap);

        const drain = makeMesh(`track_drain_${tag}`, drainGeo, matSteel);
        drain.position.set(sgn * (L.ballastW * 0.5 + 0.28), L.embankTopY - 0.012, -1.05 * sgn);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 2. Railway Sleepers, Tie-Plates & Twin Steel I-Rails
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.012, 1, 2.5);
    const tiePlateGeo = makeRoundedBox(0.22, 0.022, 0.16, 0.004, 1, 2.5);
    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * (L.snap / sleeperCount);
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matTimber);
        sleeper.position.set(0, L.ballastTopY - 0.03 + L.sleeperH * 0.5, sz);
        animGroup.add(sleeper);

        for (const sgn of [-1, 1]) {
            const tp = makeMesh(`track_tieplate_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matSteel);
            tp.position.set(sgn * L.gaugeHalf, L.sleeperTopY + 0.008, sz);
            animGroup.add(tp);
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();

    const railFootGeo = makeRoundedBox(0.11, 0.024, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.036, 0.052, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.034, L.snap, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.gaugeHalf;
        const foot = makeMesh(`rail_foot_${tag}`, railFootGeo, matSteel);
        foot.position.set(rx, L.sleeperTopY + 0.028, 0);
        animGroup.add(foot);
        const web = makeMesh(`rail_web_${tag}`, railWebGeo, matSteel);
        web.position.set(rx, L.sleeperTopY + 0.064, 0);
        animGroup.add(web);
        const head = markNamedPart(makeMesh(`rail_head_${tag}`, railHeadGeo, matSteel));
        head.position.set(rx, L.railTopY - 0.017, 0);
        animGroup.add(head);
    }
    railFootGeo.dispose();
    railWebGeo.dispose();
    railHeadGeo.dispose();

    // 3. Elevated Footbridge Deck, Piers & Twin Side Staircases
    const deckBottomY = L.deckY - L.deckThick;
    const bridgeDeck = markNamedPart(makeMesh(
        'bridge_walkway_deck',
        makeRoundedBox(L.bridgeW, L.deckThick, L.bridgeD, 0.022, 1, smooth),
        matDeck
    ));
    bridgeDeck.position.set(0, L.deckY - L.deckThick * 0.5, L.bridgeZ);
    animGroup.add(bridgeDeck);

    const expJointGeo = makeRoundedBox(0.08, 0.018, L.bridgeD - 0.16, 0.004, 1, 2.6);
    for (const jx of [-1.72, 1.72]) {
        const ej = makeMesh(`bridge_exp_joint_${jx > 0 ? 'l' : 'r'}`, expJointGeo, matSteel);
        ej.position.set(jx, L.deckY + 0.007, L.bridgeZ);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const pierH = deckBottomY - L.embankTopY + 0.08;
    const pierColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, pierH, 0.32, 0.024, 1, smooth));
    const pierBaseGeo = makeRoundedBox(0.46, 0.24, 0.46, 0.022, 1, smooth);
    const pierCapGeo = makeRoundedBox(0.44, 0.14, 0.44, 0.018, 1, smooth);
    const treadGeo = makeRoundedBox(L.stairW - 0.14, 0.055, 0.28, 0.010, 1, 2.5);
    const botLandGeo = makeRoundedBox(L.stairW + 0.08, 0.12, 0.62, 0.016, 1, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.towerX;

        // Twin structural piers supporting bridge deck
        for (const [pzIdx, pz] of [L.bridgeZ - 0.54, L.bridgeZ + 0.54].entries()) {
            const pCol = markNamedPart(makeMesh(`bridge_pier_${tag}_${pzIdx + 1}`, pierColGeo, matConcrete));
            pCol.position.set(px, L.embankTopY - 0.04 + pierH * 0.5, pz);
            animGroup.add(pCol);

            const pBase = makeMesh(`bridge_pier_base_${tag}_${pzIdx + 1}`, pierBaseGeo, matConcrete);
            pBase.position.set(px, L.embankTopY + 0.08, pz);
            animGroup.add(pBase);

            const pCap = makeMesh(`bridge_pier_cap_${tag}_${pzIdx + 1}`, pierCapGeo, matTruss);
            pCap.position.set(px, deckBottomY - 0.05, pz);
            animGroup.add(pCap);
        }

        // Cross-bracing between twin piers
        animGroup.add(makeStrutBetween(
            `pier_brace_${tag}_a`,
            [px, L.embankTopY + 0.35, L.bridgeZ - 0.54],
            [px, deckBottomY - 0.20, L.bridgeZ + 0.54],
            L.rStrut, matTruss, { embed: 0.03, radialSeg: 6 }
        ));
        animGroup.add(makeStrutBetween(
            `pier_brace_${tag}_b`,
            [px, L.embankTopY + 0.35, L.bridgeZ + 0.54],
            [px, deckBottomY - 0.20, L.bridgeZ - 0.54],
            L.rStrut, matTruss, { embed: 0.03, radialSeg: 6 }
        ));

        // Bottom stair landing pad
        const botLand = makeMesh(`stair_bot_landing_${tag}`, botLandGeo, matConcrete);
        botLand.position.set(px, L.embankTopY + 0.04, L.landingZ0 + 0.31);
        animGroup.add(botLand);

        // Twin inclined steel stair stringers + mid support column
        const stairBotY = L.embankTopY + 0.08;
        const stairTopY = L.deckY - 0.06;
        const midZ = (L.stairZ0 + L.stairZ1) * 0.5;
        const midY = (stairBotY + stairTopY) * 0.5;

        const midPierH = midY - L.embankTopY + 0.04;
        const midPier = makeMesh(
            `stair_mid_support_${tag}`,
            makeRoundedBox(0.22, midPierH, 0.22, 0.016, 1, smooth),
            matTruss
        );
        midPier.position.set(px, L.embankTopY - 0.02 + midPierH * 0.5, midZ);
        animGroup.add(midPier);

        for (const stSgn of [-1, 1]) {
            const sx = px + stSgn * (L.stairW * 0.5 - 0.04);
            animGroup.add(makeStrutBetween(
                `stair_stringer_${tag}_${stSgn > 0 ? 'a' : 'b'}`,
                [sx, stairBotY, L.stairZ0],
                [sx, stairTopY, L.stairZ1],
                0.052, matTruss, { embed: 0.04, radialSeg: 6 }
            ));

            // Inclined stair handrail
            const railH = 0.88;
            animGroup.add(makeStrutBetween(
                `stair_handrail_${tag}_${stSgn > 0 ? 'a' : 'b'}`,
                [sx, stairBotY + railH, L.stairZ0],
                [sx, stairTopY + railH, L.stairZ1],
                L.rRail, matTrim, { embed: 0.02, radialSeg: 6 }
            ));

            // Vertical stair balusters
            for (const frac of [0.02, 0.34, 0.66, 0.98]) {
                const bz = L.stairZ0 + (L.stairZ1 - L.stairZ0) * frac;
                const by = stairBotY + (stairTopY - stairBotY) * frac;
                animGroup.add(makeStrutBetween(
                    `stair_post_${tag}_${stSgn > 0 ? 'a' : 'b'}_${Math.round(frac * 100)}`,
                    [sx, by - 0.02, bz],
                    [sx, by + railH, bz],
                    0.022, matTruss, { embed: 0.02, radialSeg: 6 }
                ));
            }
        }

        // Discrete non-overlapping stair treads
        for (let s = 0; s < L.stepCount; s++) {
            const t = (s + 0.5) / L.stepCount;
            const tz = L.stairZ0 + (L.stairZ1 - L.stairZ0) * t;
            const ty = stairBotY + (stairTopY - stairBotY) * t + 0.02;
            const tread = makeMesh(`stair_tread_${tag}_${s + 1}`, treadGeo, matDeck);
            tread.position.set(px, ty, tz);
            animGroup.add(tread);
        }
    }
    pierColGeo.dispose();
    pierBaseGeo.dispose();
    pierCapGeo.dispose();
    treadGeo.dispose();
    botLandGeo.dispose();

    // 4. Steel Truss Side Frames & Overhead Portal Headers
    const trussBotY = L.deckY + 0.04;
    const trussTopY = L.deckY + L.trussH;
    const chordGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.11, 0.11, 0.014, 1, smooth));
    const vertGeo = makeRoundedBox(0.09, L.trussH, 0.09, 0.012, 1, smooth);
    const trussBays = 6;
    const bayStep = (L.bridgeW - 0.24) / trussBays;
    const xStart = -(L.bridgeW - 0.24) * 0.5;

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const tz = L.bridgeZ + zSgn * (L.bridgeD * 0.5 - 0.06);

        const topChord = markNamedPart(makeMesh(`truss_top_chord_${zTag}`, chordGeo, matTruss));
        topChord.position.set(0, trussTopY, tz);
        animGroup.add(topChord);

        const botChord = makeMesh(`truss_bot_chord_${zTag}`, chordGeo, matTruss);
        botChord.position.set(0, trussBotY, tz);
        animGroup.add(botChord);

        const handrail = makeMesh(
            `truss_handrail_${zTag}`,
            makeRoundedBox(L.bridgeW - 0.16, 0.045, 0.045, 0.010, 1, 2.5),
            matTrim
        );
        handrail.position.set(0, L.deckY + 0.88, tz - zSgn * 0.065);
        animGroup.add(handrail);

        for (let b = 0; b <= trussBays; b++) {
            const vx = xStart + b * bayStep;
            // Skip front-side stair entry opening on back (-Z) truss at outermost bays
            if (zSgn < 0 && (b === 0 || b === trussBays)) {
                const cornerPost = makeMesh(`truss_corner_${zTag}_${b}`, vertGeo, matTruss);
                cornerPost.position.set(vx, trussBotY + L.trussH * 0.5 - 0.02, tz);
                animGroup.add(cornerPost);
                continue;
            }
            const vPost = makeMesh(`truss_vert_${zTag}_${b}`, vertGeo, matTruss);
            vPost.position.set(vx, trussBotY + L.trussH * 0.5 - 0.02, tz);
            animGroup.add(vPost);
        }

        // Warren/Pratt diagonal struts (keep back stair landings open on bays 0 and 5)
        for (let b = 0; b < trussBays; b++) {
            if (zSgn < 0 && (b === 0 || b === trussBays - 1)) continue;
            const x0 = xStart + b * bayStep;
            const x1 = xStart + (b + 1) * bayStep;
            const riseUp = b % 2 === 0;
            animGroup.add(makeStrutBetween(
                `truss_diag_${zTag}_${b + 1}`,
                [x0, riseUp ? trussBotY : trussTopY, tz],
                [x1, riseUp ? trussTopY : trussBotY, tz],
                L.rStrut, matTruss, { embed: 0.025, radialSeg: 6 }
            ));
        }
    }
    chordGeo.dispose();
    vertGeo.dispose();

    // End guardrails closing left/right outer ends of the top landings
    const endRailGeo = makeRoundedBox(0.08, 0.08, L.bridgeD - 0.12, 0.012, 1, smooth);
    for (const sgn of [-1, 1]) {
        const ex = sgn * (L.bridgeW * 0.5 - 0.08);
        const endTop = makeMesh(`landing_end_top_${sgn > 0 ? 'l' : 'r'}`, endRailGeo, matTruss);
        endTop.position.set(ex, trussTopY, L.bridgeZ);
        animGroup.add(endTop);
        const endMid = makeMesh(`landing_end_mid_${sgn > 0 ? 'l' : 'r'}`, endRailGeo, matTrim);
        endMid.position.set(ex, L.deckY + 0.62, L.bridgeZ);
        animGroup.add(endMid);
    }
    endRailGeo.dispose();

    // Overhead Station Signboards (Front +Z and Back -Z)
    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.44, 0.07, 0.014, 1, smooth));
    const signFront = markNamedPart(makeMesh('bridge_sign_front', signBoardGeo, matTruss));
    signFront.position.set(0, trussTopY + 0.10, L.bridgeZ + L.bridgeD * 0.5 + 0.03);
    animGroup.add(signFront);
    mountSurfaceDecal('bridge_sign_front_decal', signFront, matSignDecal, [1.74, 0.36], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const signBack = markNamedPart(makeMesh('bridge_sign_back', signBoardGeo, matTruss));
    signBack.position.set(0, trussTopY + 0.10, L.bridgeZ - L.bridgeD * 0.5 - 0.03);
    animGroup.add(signBack);
    mountSurfaceDecal('bridge_sign_back_decal', signBack, matSignDecal, [1.74, 0.36], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    signBoardGeo.dispose();

    // 5. Optional Sheltered Canopy Roof & Overhead Station Lamps
    const lampShadeGeo = makeRoundedBox(0.24, 0.07, 0.24, 0.016, 1, smooth);
    const lampBulbGeo = makeRoundedBox(0.16, 0.06, 0.16, 0.018, 1, 2.4);

    if (hasCanopy) {
        const canopyTopY = trussTopY + L.canopyH;
        const postH = L.canopyH + 0.04;
        const cPostGeo = makeRoundedBox(0.07, postH, 0.07, 0.010, 1, smooth);
        const archBeamGeo = makeRoundedBox(0.08, 0.09, L.bridgeD + 0.20, 0.014, 1, smooth);

        for (let b = 0; b <= trussBays; b += 2) {
            const cx = xStart + b * bayStep;
            for (const zSgn of [-1, 1]) {
                const tz = L.bridgeZ + zSgn * (L.bridgeD * 0.5 - 0.06);
                const cPost = makeMesh(`canopy_post_${b}_${zSgn > 0 ? 'f' : 'b'}`, cPostGeo, matTruss);
                cPost.position.set(cx, trussTopY + postH * 0.5 - 0.02, tz);
                animGroup.add(cPost);
            }
            const archBeam = makeMesh(`canopy_rib_${b}`, archBeamGeo, matTruss);
            archBeam.position.set(cx, canopyTopY - 0.02, L.bridgeZ);
            animGroup.add(archBeam);
        }
        cPostGeo.dispose();
        archBeamGeo.dispose();

        // Twin pitched corrugated roof eaves + central ridge cap
        const roofW = L.bridgeW + 0.26;
        const slopeW = L.bridgeD * 0.5 + 0.22;
        const roofSlopeGeo = makeRoundedBox(roofW, 0.065, slopeW, 0.012, 1, smooth);
        for (const zSgn of [-1, 1]) {
            const panel = markNamedPart(makeMesh(`canopy_roof_${zSgn > 0 ? 'front' : 'back'}`, roofSlopeGeo, matRoof));
            panel.position.set(0, canopyTopY + 0.12, L.bridgeZ + zSgn * (slopeW * 0.45));
            panel.rotation.x = zSgn * 0.20;
            animGroup.add(panel);
        }
        roofSlopeGeo.dispose();

        const ridgeCap = makeMesh('canopy_ridge_cap', makeRoundedBox(roofW + 0.04, 0.08, 0.18, 0.016, 1, smooth), matTrim);
        ridgeCap.position.set(0, canopyTopY + 0.22, L.bridgeZ);
        animGroup.add(ridgeCap);

        for (const lx of [-1.8, 0, 1.8]) {
            const shade = makeMesh(`canopy_lamp_shade_${lx}`, lampShadeGeo, matTruss);
            shade.position.set(lx, canopyTopY - 0.06, L.bridgeZ);
            animGroup.add(shade);
            const bulb = makeMesh(`canopy_lamp_bulb_${lx}`, lampBulbGeo, matLamp, false);
            bulb.position.set(lx, canopyTopY - 0.11, L.bridgeZ);
            animGroup.add(bulb);
        }
    } else {
        // Open-air lamppost stanchions along the deck centerline edges
        const poleGeo = makeRoundedBox(0.06, 0.86, 0.06, 0.010, 1, smooth);
        for (const lx of [-1.45, 1.45]) {
            const pole = makeMesh(`open_lamp_pole_${lx > 0 ? 'l' : 'r'}`, poleGeo, matTruss);
            pole.position.set(lx, trussTopY + 0.41, L.bridgeZ + L.bridgeD * 0.5 - 0.06);
            animGroup.add(pole);
            const shade = makeMesh(`open_lamp_shade_${lx > 0 ? 'l' : 'r'}`, lampShadeGeo, matTruss);
            shade.position.set(lx, trussTopY + 0.84, L.bridgeZ + L.bridgeD * 0.5 - 0.16);
            animGroup.add(shade);
            const bulb = makeMesh(`open_lamp_bulb_${lx > 0 ? 'l' : 'r'}`, lampBulbGeo, matLamp, false);
            bulb.position.set(lx, trussTopY + 0.79, L.bridgeZ + L.bridgeD * 0.5 - 0.16);
            animGroup.add(bulb);
        }
        poleGeo.dispose();
    }
    lampShadeGeo.dispose();
    lampBulbGeo.dispose();

    // 6. Hero Asymmetry: Trackside Railway Signal Mast (+X, -Z) & Relay Cabinet (-X, +Z)
    if (hasSignalMast) {
        const sigX = L.ballastW * 0.5 + 0.24;
        const sigZ = -1.65;
        const mastBase = makeMesh('signal_mast_base', makeRoundedBox(0.28, 0.18, 0.28, 0.018, 1, smooth), matConcrete);
        mastBase.position.set(sigX, L.embankTopY + 0.07, sigZ);
        animGroup.add(mastBase);

        const mastPole = markNamedPart(makeMesh('signal_mast_pole', makeRoundedBox(0.09, 2.10, 0.09, 0.016, 1, smooth), matSteel));
        mastPole.position.set(sigX, L.embankTopY + 1.16, sigZ);
        animGroup.add(mastPole);

        const sigHead = markNamedPart(makeMesh('signal_aspect_head', makeRoundedBox(0.26, 0.56, 0.22, 0.024, 1, smooth), matTruss));
        sigHead.position.set(sigX, L.embankTopY + 2.02, sigZ);
        animGroup.add(sigHead);

        const lensGeo = makeRoundedBox(0.12, 0.12, 0.06, 0.026, 1, 2.4);
        const lensTop = makeMesh('signal_lens_top', lensGeo, matSignal, false);
        lensTop.position.set(sigX, L.embankTopY + 2.13, sigZ - 0.11);
        animGroup.add(lensTop);
        const lensBot = makeMesh('signal_lens_bot', lensGeo, matLamp, false);
        lensBot.position.set(sigX, L.embankTopY + 1.91, sigZ - 0.11);
        animGroup.add(lensBot);
        lensGeo.dispose();
    }

    // Trackside electrical relay cabinet on opposite rear corner (-X, +Z)
    const cab = markNamedPart(makeMesh('trackside_relay_cabinet', makeRoundedBox(0.46, 0.78, 0.36, 0.022, 1, smooth), matSteel));
    cab.position.set(-L.towerX, L.embankTopY + 0.37, 2.48);
    animGroup.add(cab);
    const cabDoor = makeMesh('trackside_relay_door', makeRecessedPanel(0.36, 0.62, 0.05, 0.03, 0.024, 0.005, { upAxis: '+z' }), matTruss);
    cabDoor.position.set(-L.towerX, L.embankTopY + 0.37, 2.66);
    animGroup.add(cabDoor);

    // 7. Modular Railway Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_track_bed', type: 'box', parentNode: animGroup,
        center: [0, L.ballastTopY * 0.5, 0], halfExtents: [L.baseW * 0.5, L.ballastTopY * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    const spanTopY = hasCanopy ? (trussTopY + L.canopyH + 0.24) : (trussTopY + 0.16);
    addCollider({
        name: 'col_bridge_span', type: 'box', parentNode: animGroup,
        center: [0, (deckBottomY + spanTopY) * 0.5, L.bridgeZ],
        halfExtents: [L.bridgeW * 0.5, (spanTopY - deckBottomY) * 0.5, L.bridgeD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_stair_tower_${tag}`, type: 'box', parentNode: animGroup,
            center: [sgn * L.towerX, (L.embankTopY + L.deckY) * 0.5, -0.42],
            halfExtents: [0.56, (L.deckY - L.embankTopY) * 0.5, 2.52],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}