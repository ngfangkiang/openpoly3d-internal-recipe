// Asset: rts_oil_extractor | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky RTS Oil Derrick & Pumpjack Facility with Rotary Flywheel, Condenser Fan,
// Rocking Horsehead Walking Beam, Coupled Hydraulic Drive Piston, Auxiliary Oil Silo & Catwalk.

export const meta = {
    id: 'rts_oil_extractor',
    name: 'RTS Oil Extractor',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'resource_extractor', 'pipe_ports', 'night_beacons'],
    sceneTags: ['rts', 'oil_extractor', 'pumpjack', 'derrick', 'refinery', 'industrial', 'rts_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'faction_blue', options: ['faction_blue', 'hazard_yellow', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        derrickHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.5, max: 3.5, step: 0.25 },
        hasAuxiliaryTank: { type: 'boolean', group: 'structure', default: true },
        hasSafetyCatwalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Oil Derrick', values: { colorway: 'faction_blue', accentColor: '', derrickHeight: 3.0, hasAuxiliaryTank: true, hasSafetyCatwalk: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Outpost Pump', values: { colorway: 'hazard_yellow', accentColor: '', derrickHeight: 2.5, hasAuxiliaryTank: false, hasSafetyCatwalk: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Refinery Rig', values: { colorway: 'crimson_syndicate', accentColor: '', derrickHeight: 3.5, hasAuxiliaryTank: true, hasSafetyCatwalk: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Extractor', values: { colorway: 'faction_blue', accentColor: '#00E5FF', derrickHeight: 3.0, hasAuxiliaryTank: true, hasSafetyCatwalk: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Catwalk Derrick', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', derrickHeight: 3.25, hasAuxiliaryTank: false, hasSafetyCatwalk: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_power_generator', 'rts_resource_refinery', 'rts_radar_uplink', 'rts_oil_pipeline_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['faction_blue', 'hazard_yellow', 'crimson_syndicate'], 'faction_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const derrickHeight = clamp(options.derrickHeight, 2.5, 3.5, 3.0);
    const hasAuxiliaryTank = options.hasAuxiliaryTank !== undefined ? Boolean(options.hasAuxiliaryTank) : true;
    const hasSafetyCatwalk = options.hasSafetyCatwalk !== undefined ? Boolean(options.hasSafetyCatwalk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, derrickHeight, hasAuxiliaryTank, hasSafetyCatwalk, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        faction_blue: { paint: '#2F6FD6', trim: '#E6B84C', darkSteel: '#343B45', concrete: '#757D88', deck: '#48505C', glow: '#00E5FF' },
        hazard_yellow: { paint: '#E0A628', trim: '#2B313A', darkSteel: '#3A414A', concrete: '#7B8086', deck: '#454C56', glow: '#FF9E2C' },
        crimson_syndicate: { paint: '#B83440', trim: '#D4A24C', darkSteel: '#2E333C', concrete: '#6C737E', deck: '#3E444F', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.faction_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.26 * S;
    const deckH = 0.14 * S;
    const deckTopY = plinthH + deckH - 0.01 * S;
    const samsonH = (derrickHeight - 0.65) * S;
    const samsonTopY = deckTopY + samsonH;

    const L = strictLayout({
        S,
        plinthW: 4.60 * S,
        plinthH,
        plinthD: 4.40 * S,
        deckW: 4.12 * S,
        deckH,
        deckD: 3.92 * S,
        deckTopY,
        pumpX: -0.58 * S,
        pumpZ: -0.04 * S,
        samsonH,
        samsonTopY,
        wellheadZ: 1.14 * S,
        motorZ: -1.04 * S,
        rGear: 0.36 * S,
        rRotor: 0.24 * S,
        rBollard: 0.09 * S,
        rRod: 0.042 * S,
        boothX: 1.16 * S,
        boothZ: 0.88 * S,
        boothW: 1.24 * S,
        boothH: 1.46 * S,
        boothD: 1.26 * S,
        tankX: 1.18 * S,
        tankZ: -0.82 * S,
        rTank: 0.64 * S,
        tankH: 2.02 * S,
        catwalkX: -1.60 * S,
        catwalkY: deckTopY + 0.98 * S,
        catwalkZ: 0.14 * S,
        hasAuxiliaryTank,
        hasSafetyCatwalk
    });

    const matConcrete = makeMat('mat_ext_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matDeck = makeMat('mat_ext_deck', 'metal_hardware', { color: pal.deck, roughness: 0.62, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines' });
    const matPaint = makeMat('mat_ext_paint', 'primary_surface', { color: pal.paint, roughness: 0.44, metalness: 0.16, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_ext_trim', 'secondary_trim', { color: pal.trim, roughness: 0.40, metalness: 0.22 });
    const matDarkSteel = makeMat('mat_ext_steel', 'metal_hardware', { color: pal.darkSteel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matMachined = makeMat('mat_ext_machined', 'metal_hardware', { color: '#C6D2DE', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matGear = makeMat('mat_ext_gear', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_ext_rotor', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matCrude = makeMat('mat_ext_crude', 'primary_surface', { color: '#1A1614', roughness: 0.16, metalness: 0.14 });
    const matGlass = makeMat('mat_ext_glass', 'glass_clear', { color: '#9AD8F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_ext_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLamp = makeMat('mat_ext_lamp', 'emissive_core', {
        color: '#FFE09A', roughness: 0.16, metalness: 0.05,
        emissive: '#FFAA3B', emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: '#FFAA3B', dayEmissiveIntensity: 0.20, nightEmissive: '#FFAA3B', nightEmissiveIntensity: 1.40
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.faction_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ext_paint) matByName.mat_ext_paint.color.set(p.paint);
        if (matByName.mat_ext_trim) matByName.mat_ext_trim.color.set(p.trim);
        if (matByName.mat_ext_steel) matByName.mat_ext_steel.color.set(p.darkSteel);
        if (matByName.mat_ext_concrete) matByName.mat_ext_concrete.color.set(p.concrete);
        if (matByName.mat_ext_deck) matByName.mat_ext_deck.color.set(p.deck);
        if (matByName.mat_ext_beacon) {
            matByName.mat_ext_beacon.color.set(g);
            setDayEmissive(matByName.mat_ext_beacon, g, 0.32);
            setNightEmissive(matByName.mat_ext_beacon, g, 1.55);
        }
    });

    // ---- 1. Reinforced Plinth, Containment Deck & Corner Bollards ----
    const plinth = markNamedPart(makeMesh('extractor_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('extractor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.55)), matDeck));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(deck);

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.25, 0], [L.rBollard * 1.25, 0.06 * S],
        [L.rBollard, 0.07 * S], [L.rBollard, 0.36 * S], [L.rBollard * 0.72, 0.42 * S], [0, 0.42 * S]
    ], 10);
    for (const [bi, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const bollard = makeMesh(`plinth_bollard_${bi}`, bollardGeo, matTrim);
        bollard.position.set(sx * (L.plinthW * 0.5 - 0.22 * S), L.plinthH - 0.01 * S, sz * (L.plinthD * 0.5 - 0.22 * S));
        animGroup.add(bollard);
    }
    bollardGeo.dispose();

    // ---- 2. Samson Post A-Frame Derrick ----
    const footGeo = makeRoundedBox(0.26 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const legSpanX = 0.42 * S;
    const legSpanZ = 0.52 * S;
    const topSpanX = 0.18 * S;
    const topSpanZ = 0.14 * S;
    const legCoords = [
        ['fl', -1, 1], ['fr', 1, 1], ['bl', -1, -1], ['br', 1, -1]
    ];
    for (const [tag, sx, sz] of legCoords) {
        const fx = L.pumpX + sx * legSpanX;
        const fz = L.pumpZ + sz * legSpanZ;
        const foot = makeMesh(`samson_foot_${tag}`, footGeo, matDarkSteel);
        foot.position.set(fx, L.deckTopY + 0.04 * S, fz);
        animGroup.add(foot);
        makeStrutBetween(
            `samson_leg_${tag}`,
            [fx, L.deckTopY + 0.05 * S, fz],
            [L.pumpX + sx * topSpanX, L.samsonTopY - 0.12 * S, L.pumpZ + sz * topSpanZ],
            [0.068 * S, 0.054 * S],
            matPaint,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }
    footGeo.dispose();

    const midY = L.deckTopY + L.samsonH * 0.46;
    const midX = legSpanX * 0.54 + topSpanX * 0.46;
    const midZ = legSpanZ * 0.54 + topSpanZ * 0.46;
    makeStrutBetween('samson_brace_f', [L.pumpX - midX, midY, L.pumpZ + midZ], [L.pumpX + midX, midY, L.pumpZ + midZ], 0.036 * S, matDarkSteel, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('samson_brace_b', [L.pumpX - midX, midY, L.pumpZ - midZ], [L.pumpX + midX, midY, L.pumpZ - midZ], 0.036 * S, matDarkSteel, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('samson_brace_l', [L.pumpX - midX, midY + 0.05 * S, L.pumpZ - midZ], [L.pumpX - midX, midY + 0.05 * S, L.pumpZ + midZ], 0.034 * S, matDarkSteel, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('samson_brace_r', [L.pumpX + midX, midY + 0.05 * S, L.pumpZ - midZ], [L.pumpX + midX, midY + 0.05 * S, L.pumpZ + midZ], 0.034 * S, matDarkSteel, { parent: animGroup, embed: 0.03 * S });

    const saddleBlock = markNamedPart(makeMesh('samson_saddle_block', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.44 * S, 0.03 * S, 2, 2.5)), matDarkSteel));
    saddleBlock.position.set(L.pumpX, L.samsonTopY - 0.14 * S, L.pumpZ);
    animGroup.add(saddleBlock);

    const capGeo = makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 12);
    capGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`samson_bearing_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matMachined);
        cap.position.set(L.pumpX + sgn * 0.26 * S, L.samsonTopY, L.pumpZ);
        animGroup.add(cap);
    }
    capGeo.dispose();

    const lampArm = makeStrutBetween('wellhead_lamp_arm', [L.pumpX + midX, midY + 0.28 * S, L.pumpZ + midZ], [L.pumpX + midX + 0.12 * S, midY + 0.34 * S, L.pumpZ + midZ + 0.32 * S], 0.022 * S, matDarkSteel, { parent: animGroup, embed: 0.02 * S });
    const lampHood = makeMesh('wellhead_lamp_hood', makeRoundedBox(0.18 * S, 0.10 * S, 0.18 * S, 0.02 * S, 1, 2.5), matDarkSteel);
    lampHood.position.set(L.pumpX + midX + 0.12 * S, midY + 0.34 * S, L.pumpZ + midZ + 0.34 * S);
    const lampGlow = makeMesh('wellhead_lamp_glow', makeRoundedBox(0.13 * S, 0.04 * S, 0.13 * S, 0.01 * S, 1, 2.5), matLamp, false);
    lampGlow.position.set(L.pumpX + midX + 0.12 * S, midY + 0.28 * S, L.pumpZ + midZ + 0.34 * S);
    animGroup.add(lampHood, lampGlow);
    void lampArm;

    // ---- 3. Articulated Walking Beam & Curved Horsehead ----
    const beamPivot = markNamedPart(mountPivotAtLocal('pump_beam_pivot', animGroup, [L.pumpX, L.samsonTopY, L.pumpZ], {
        role: 'walking_beam', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-18, 18] }, idleMotion: { swayAmpDeg: 14, swayHz: 0.42 }
    }));

    const walkingBeam = markNamedPart(makeMesh('pump_walking_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 2.08 * S, 0.03 * S, 2, 2.5)), matPaint));
    walkingBeam.position.set(0, 0.06 * S, -0.06 * S);
    beamPivot.add(walkingBeam);

    const beamSpine = makeMesh('pump_beam_flange', makeRoundedBox(0.30 * S, 0.06 * S, 1.96 * S, 0.015 * S, 1, 2.55), matTrim);
    beamSpine.position.set(0, 0.20 * S, -0.06 * S);
    beamPivot.add(beamSpine);

    const horsePts = [
        [0, -0.44 * S],
        [0.14 * S, -0.42 * S],
        [0.24 * S, -0.26 * S],
        [0.29 * S, 0],
        [0.25 * S, 0.28 * S],
        [0.14 * S, 0.44 * S],
        [0, 0.46 * S]
    ];
    const horseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(horsePts, 0.30 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 }));
    const horsehead = markNamedPart(makeMesh('pump_horsehead', horseGeo, matTrim));
    horsehead.position.set(0, 0.02 * S, 0.92 * S);
    beamPivot.add(horsehead);
    horseGeo.dispose();

    const bridleBar = makeMesh('pump_bridle_bar', makeRoundedBox(0.36 * S, 0.09 * S, 0.11 * S, 0.02 * S, 1, 2.5), matDarkSteel);
    bridleBar.position.set(0, 0.12 * S, 1.18 * S);
    beamPivot.add(bridleBar);

    const tailWeight = markNamedPart(makeMesh('pump_counterweight_tail', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.36 * S, 0.035 * S, 2, 2.45)), matDarkSteel));
    tailWeight.position.set(0, 0.05 * S, -1.04 * S);
    beamPivot.add(tailWeight);

    // ---- 4. Wellhead Blowout Preventer & Polished Sucker Rod ----
    const wellheadGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.08 * S],
        [0.22 * S, 0.10 * S], [0.22 * S, 0.24 * S],
        [0.28 * S, 0.26 * S], [0.28 * S, 0.36 * S],
        [0.17 * S, 0.38 * S], [0.17 * S, 0.56 * S],
        [0.11 * S, 0.58 * S], [0.11 * S, 0.68 * S], [0, 0.68 * S]
    ], 14);
    const wellhead = markNamedPart(makeMesh('wellhead_bop_body', wellheadGeo, matDarkSteel));
    wellhead.position.set(L.pumpX, L.deckTopY - 0.01 * S, L.wellheadZ);
    animGroup.add(wellhead);
    wellheadGeo.dispose();

    const rodLen = (L.samsonTopY + 0.14 * S) - (L.deckTopY + 0.56 * S);
    const suckerRodGeo = makeLatheProfile([[0, 0], [L.rRod, 0], [L.rRod, rodLen], [0, rodLen]], 10);
    const suckerRod = markNamedPart(makeMesh('wellhead_sucker_rod', suckerRodGeo, matMachined));
    suckerRod.position.set(L.pumpX, L.deckTopY + 0.56 * S, L.wellheadZ);
    animGroup.add(suckerRod);
    suckerRodGeo.dispose();

    const wellValveGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 14);
    wellValveGeo.rotateY(Math.PI * 0.5);
    const wellValve = makeMesh('wellhead_valve_wheel', wellValveGeo, matTrim);
    wellValve.position.set(L.pumpX - 0.26 * S, L.deckTopY + 0.32 * S, L.wellheadZ);
    animGroup.add(wellValve);
    wellValveGeo.dispose();
    makeStrutBetween('wellhead_valve_stem', [L.pumpX - 0.16 * S, L.deckTopY + 0.32 * S, L.wellheadZ], [L.pumpX - 0.26 * S, L.deckTopY + 0.32 * S, L.wellheadZ], 0.02 * S, matMachined, { parent: animGroup, embed: 0.02 * S });

    // ---- 5. Rear Drive Motor, Spinning Crank Flywheel & Telescoping Drive Piston ----
    const motorHousing = markNamedPart(makeMesh('motor_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.78 * S, 0.66 * S, 0.84 * S, 0.04 * S, 2, 2.5)), matDarkSteel));
    motorHousing.position.set(L.pumpX, L.deckTopY + 0.32 * S, L.motorZ);
    animGroup.add(motorHousing);

    const motorFinGeo = makeRoundedBox(0.58 * S, 0.042 * S, 0.08 * S, 0.01 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`motor_cooling_fin_${f + 1}`, motorFinGeo, matMachined);
        fin.position.set(L.pumpX, L.deckTopY + 0.18 * S + f * 0.16 * S, L.motorZ - 0.44 * S);
        animGroup.add(fin);
    }
    motorFinGeo.dispose();

    const matStencil = makeCanvasDecal('mat_ext_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        for (let i = -4; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 - 32, 64);
            ctx2d.lineTo(i * 64 - 64, 64);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OIL RIG 04', w * 0.5, h * 0.60, w * 0.86);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HIGH PRESSURE', w * 0.5, h * 0.84, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('motor_hazard_stencil', motorHousing, matStencil, [0.62 * S, 0.31 * S], { face: '+x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.pumpX - 0.46 * S, L.deckTopY + 0.38 * S, L.motorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46), 0.11 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('gear_primary_cog', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.09 * S], [0.13 * S, -0.09 * S], [0.13 * S, 0.09 * S], [0, 0.09 * S]], 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('gear_hub', hubGeo, matDarkSteel));
    hubGeo.dispose();

    buildTelescopingPiston(
        'pump_drive_piston',
        animGroup,
        [L.pumpX, L.deckTopY + 0.58 * S, L.motorZ],
        beamPivot,
        [0, -0.08 * S, L.motorZ - L.pumpZ],
        [0.068 * S, 0.038 * S],
        { cylinder: matDarkSteel, rod: matMachined },
        { embed: 0.03 * S, maxStrokeRatio: 0.45 }
    );

    // ---- 6. Armored Control Booth, Telemetry Display, Beacon & Spinning Condenser Fan ----
    const booth = markNamedPart(makeMesh('control_booth', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, L.boothH, L.boothD, 0.05 * S, 2, 2.5, 0.94)), matPaint));
    booth.position.set(L.boothX, L.deckTopY + L.boothH * 0.5 - 0.01 * S, L.boothZ);
    animGroup.add(booth);

    const boothRoof = makeMesh('control_booth_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.12 * S, 0.14 * S, L.boothD + 0.12 * S, 0.03 * S, 2, 2.5)), matDarkSteel);
    boothRoof.position.set(L.boothX, L.deckTopY + L.boothH + 0.04 * S, L.boothZ);
    animGroup.add(boothRoof);

    const doorFrame = markNamedPart(makeMesh('control_door_recess', makeRecessedPanel(0.68 * S, 1.06 * S, 0.18 * S, 0.07 * S, 0.12 * S, 0.016 * S), matDarkSteel));
    doorFrame.position.set(L.boothX - 0.20 * S, L.deckTopY + 0.55 * S, L.boothZ + L.boothD * 0.5 + 0.02 * S);
    animGroup.add(doorFrame);

    const matTelemetry = makeCanvasDecal('mat_ext_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('EXTRACT: 98%', 44, 92, w - 88);
        const bars = [0.65, 0.82, 0.94, 0.76, 0.88];
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 210;
            ctx2d.fillRect(48 + i * 86, h - 56 - bh, 56, bh);
        }
    }, { width: 512, height: 512, transparent: false, roughness: 0.18, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('control_telemetry_screen', booth, matTelemetry, [0.40 * S, 0.40 * S], { face: '+z', offsetUV: [0.34 * S, 0.18 * S], surfaceOffset: 0.008 * S, parent: animGroup });

    const roofTopY = L.deckTopY + L.boothH + 0.11 * S;
    const beaconBase = makeMesh('control_beacon_base', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.05 * S], [0.072 * S, 0.08 * S], [0, 0.08 * S]], 10), matDarkSteel);
    beaconBase.position.set(L.boothX + 0.36 * S, roofTopY - 0.01 * S, L.boothZ + 0.34 * S);
    const beaconDome = makeMesh('control_beacon_dome', new THREE.SphereGeometry(0.085 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.boothX + 0.36 * S, roofTopY + 0.09 * S, L.boothZ + 0.34 * S);
    animGroup.add(beaconBase, beaconDome);

    const shroudGeo = makeLatheProfile([
        [0, 0], [L.rRotor + 0.07 * S, 0], [L.rRotor + 0.07 * S, 0.16 * S],
        [L.rRotor + 0.02 * S, 0.16 * S], [L.rRotor + 0.02 * S, 0.04 * S], [0, 0.04 * S]
    ], 16);
    const fanX = L.boothX - 0.16 * S;
    const fanZ = L.boothZ - 0.14 * S;
    const condenserShroud = markNamedPart(makeMesh('condenser_shroud', shroudGeo, matDarkSteel));
    condenserShroud.position.set(fanX, roofTopY - 0.01 * S, fanZ);
    animGroup.add(condenserShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [fanX, roofTopY + 0.09 * S, fanZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([[0, -0.04 * S], [0.07 * S, -0.04 * S], [0.07 * S, 0.04 * S], [0, 0.04 * S]], 10);
    rotorPivot.add(makeMesh('condenser_hub', rotorHubGeo, matRotor));
    rotorHubGeo.dispose();
    const bladeGeo = makeRoundedBox(L.rRotor * 0.88, 0.022 * S, 0.085 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) / 2;
        const blade = makeMesh(`condenser_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * (L.rRotor * 0.48), 0, Math.sin(ang) * (L.rRotor * 0.48));
        blade.rotation.set(0.28, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // ---- 7. Pipeline Export Flanges (Left & Right) ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S],
        [0.12 * S, 0.05 * S], [0.12 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`pipe_port_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matDarkSteel);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.deckW * 0.5 - 0.04 * S), L.deckTopY + 0.22 * S, -0.82 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 8. Optional Auxiliary Pressurized Oil Silo & Overhead Transfer Pipe ----
    if (L.hasAuxiliaryTank) {
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 1.04, 0], [L.rTank * 1.04, 0.12 * S],
            [L.rTank, 0.14 * S], [L.rTank, L.tankH - 0.34 * S],
            [L.rTank * 0.84, L.tankH - 0.14 * S], [L.rTank * 0.46, L.tankH - 0.03 * S], [0, L.tankH]
        ], 18);
        const oilTank = markNamedPart(makeMesh('aux_oil_silo', tankGeo, matPaint));
        oilTank.position.set(L.tankX, L.deckTopY - 0.01 * S, L.tankZ);
        animGroup.add(oilTank);
        tankGeo.dispose();

        const bandGeo = makeLatheProfile([
            [L.rTank - 0.01 * S, -0.05 * S], [L.rTank + 0.03 * S, -0.05 * S],
            [L.rTank + 0.03 * S, 0.05 * S], [L.rTank - 0.01 * S, 0.05 * S]
        ], 18);
        for (const [gi, gy] of [[1, 0.58 * S], [2, 1.32 * S]]) {
            const band = makeMesh(`aux_tank_band_${gi}`, bandGeo, matTrim);
            band.position.set(L.tankX, L.deckTopY + gy, L.tankZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const sightBack = makeMesh('aux_sight_housing', makeRoundedBox(0.20 * S, 0.96 * S, 0.14 * S, 0.025 * S, 1, 2.5), matDarkSteel);
        sightBack.position.set(L.tankX, L.deckTopY + 0.96 * S, L.tankZ + L.rTank + 0.01 * S);
        const sightCrude = makeMesh('aux_sight_crude', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.64 * S], [0, 0.64 * S]], 10), matCrude);
        sightCrude.position.set(L.tankX, L.deckTopY + 0.56 * S, L.tankZ + L.rTank + 0.06 * S);
        const sightGlass = makeMesh('aux_sight_glass', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.84 * S], [0, 0.84 * S]], 12), matGlass, false);
        sightGlass.position.set(L.tankX, L.deckTopY + 0.54 * S, L.tankZ + L.rTank + 0.06 * S);
        animGroup.add(sightBack, sightCrude, sightGlass);

        const gaugeDialGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.07 * S], [0, 0.07 * S]], 14);
        gaugeDialGeo.rotateZ(-Math.PI * 0.5);
        const gaugeDial = makeMesh('aux_pressure_gauge_body', gaugeDialGeo, matDarkSteel);
        gaugeDial.position.set(L.tankX + L.rTank - 0.02 * S, L.deckTopY + 1.05 * S, L.tankZ);
        animGroup.add(gaugeDial);
        gaugeDialGeo.dispose();

        const matGauge = makeCanvasDecal('mat_ext_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F2EFE6';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#242932';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.28); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.25 });
        mountSurfaceDecal('aux_pressure_gauge_face', gaugeDial, matGauge, [0.26 * S, 0.26 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

        const pipePts = [
            [L.pumpX + 0.14 * S, L.deckTopY + 0.34 * S, L.wellheadZ],
            [L.pumpX + 0.58 * S, L.deckTopY + 0.34 * S, L.wellheadZ - 0.18 * S],
            [L.pumpX + 0.72 * S, L.deckTopY + 0.62 * S, L.tankZ + 0.48 * S],
            [L.tankX - L.rTank + 0.04 * S, L.deckTopY + 0.72 * S, L.tankZ + 0.14 * S]
        ];
        const transferPipe = markNamedPart(makeMesh('aux_transfer_pipe', makeTaperedTube(pipePts, 0.085 * S, 18, 10), matDarkSteel));
        animGroup.add(transferPipe);
    }

    // ---- 9. Optional Elevated Inspection Catwalk & Access Ladder ----
    if (L.hasSafetyCatwalk) {
        const catW = 0.54 * S;
        const catD = 1.56 * S;
        const catDeck = markNamedPart(makeMesh('safety_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(catW, 0.09 * S, catD, 0.02 * S, 1, 2.5)), matDeck));
        catDeck.position.set(L.catwalkX, L.catwalkY, L.catwalkZ);
        animGroup.add(catDeck);

        const railH = 0.58 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = L.catwalkX + sx * (catW * 0.44);
                const pz = L.catwalkZ + sz * (catD * 0.44);
                makeStrutBetween(`catwalk_leg_${sx > 0 ? 'i' : 'o'}_${sz > 0 ? 'f' : 'b'}`, [px, L.deckTopY, pz], [px, L.catwalkY, pz], 0.028 * S, matDarkSteel, { parent: animGroup, embed: 0.03 * S });
            }
        }

        const outerX = L.catwalkX - catW * 0.44;
        const zFront = L.catwalkZ + catD * 0.44;
        const zBack = L.catwalkZ - catD * 0.44;
        for (const [pi, pz] of [[1, zBack], [2, L.catwalkZ], [3, zFront]]) {
            makeStrutBetween(`catwalk_post_${pi}`, [outerX, L.catwalkY, pz], [outerX, L.catwalkY + railH, pz], 0.022 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween('catwalk_handrail_top', [outerX, L.catwalkY + railH, zBack], [outerX, L.catwalkY + railH, zFront], 0.024 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('catwalk_handrail_mid', [outerX, L.catwalkY + railH * 0.5, zBack], [outerX, L.catwalkY + railH * 0.5, zFront], 0.018 * S, matTrim, { parent: animGroup, embed: 0.02 * S });

        for (const sgn of [-1, 1]) {
            const lx = L.catwalkX + sgn * 0.14 * S;
            makeStrutBetween(`catwalk_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, [lx, L.deckTopY, zFront + 0.36 * S], [lx, L.catwalkY + 0.06 * S, zFront], 0.022 * S, matDarkSteel, { parent: animGroup, embed: 0.03 * S });
        }
        for (let r = 1; r <= 4; r++) {
            const t = r / 5;
            const ry = L.deckTopY + t * (L.catwalkY - L.deckTopY);
            const rz = zFront + (1 - t) * 0.36 * S;
            makeStrutBetween(`catwalk_ladder_rung_${r}`, [L.catwalkX - 0.14 * S, ry, rz], [L.catwalkX + 0.14 * S, ry, rz], 0.016 * S, matMachined, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [L.boothX - 0.20 * S, L.deckTopY, L.boothZ + L.boothD * 0.5 + 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.boothX, roofTopY + 0.18 * S, L.boothZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-(L.deckW * 0.5 + 0.20 * S), L.deckTopY + 0.22 * S, -0.82 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.deckW * 0.5 + 0.20 * S, L.deckTopY + 0.22 * S, -0.82 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, deck, booth, motorHousing], { name: 'col_extractor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([saddleBlock, beamPivot], { name: 'col_extractor_derrick', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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