// Asset: oil_pumpjack_rocker | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'oil_pumpjack_rocker',
    name: 'Oil Pumpjack Rocker',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['pumpjack', 'oil', 'rocker', 'machinery', 'factory', 'industrial', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'rust_iron', 'desert_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beamLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        hasControlCabinet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Rig', values: { colorway: 'hazard_yellow', accentColor: '', beamLength: 1.0, hasSafetyCage: true, hasControlCabinet: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Unit', values: { colorway: 'rust_iron', accentColor: '', beamLength: 0.85, hasSafetyCage: false, hasControlCabinet: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Deep-Well Rig', values: { colorway: 'desert_teal', accentColor: '', beamLength: 1.2, hasSafetyCage: true, hasControlCabinet: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', beamLength: 1.05, hasSafetyCage: true, hasControlCabinet: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Frame Desert', values: { colorway: 'desert_teal', accentColor: '#FF9E2C', beamLength: 1.1, hasSafetyCage: false, hasControlCabinet: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crude_storage_tank', 'industrial_pipeline_manifold', 'drilling_derrick_tower', 'refinery_pressure_boiler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'rust_iron', 'desert_teal'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beamLength = clamp(options.beamLength, 0.85, 1.2, 1.0);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const hasControlCabinet = options.hasControlCabinet !== undefined ? Boolean(options.hasControlCabinet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beamLength, hasSafetyCage, hasControlCabinet, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { primary: '#E0A62E', iron: '#353C46', steel: '#BCC6D2', brass: '#D4A24C', concrete: '#6E747E', rubber: '#252930', glow: '#FF9E2C' },
        rust_iron: { primary: '#B44B34', iron: '#2F343D', steel: '#C2CAD4', brass: '#CFA052', concrete: '#757B84', rubber: '#22252A', glow: '#FF4E33' },
        desert_teal: { primary: '#2E7A78', iron: '#333C46', steel: '#C6D0DA', brass: '#D8A954', concrete: '#8A8376', rubber: '#24282E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const beamHalfL = 0.94 * beamLength * S;
    const L = strictLayout({
        S,
        beamLength,
        hasSafetyCage,
        hasControlCabinet,
        baseW: 1.66 * S,
        baseH: 0.16 * S,
        baseD: 2.92 * S,
        skidY: 0.16 * S + 0.07 * S,
        skidX: 0.44 * S,
        saddleZ: 0.08 * S,
        saddleY: 1.66 * S,
        beamHalfL,
        wellZ: 0.08 * S + beamHalfL + 0.24 * S,
        crankZ: 0.08 * S - beamHalfL + 0.06 * S,
        crankY: 0.82 * S,
        motorZ: -1.16 * S,
        motorY: 0.56 * S,
        rCrank: 0.42 * S,
        rPulley: 0.14 * S,
        rMotor: 0.19 * S,
        rPipe: 0.075 * S,
        rRod: 0.026 * S,
        rBeacon: 0.058 * S,
        pitmanX: 0.54 * S,
        crankArmX: 0.39 * S
    });

    const matBase = makeMat('mat_pump_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matRubber = makeMat('mat_pump_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matPrimary = makeMat('mat_pump_primary', 'primary_surface', { color: pal.primary, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.58, microKind: 'panel_lines' });
    const matIron = makeMat('mat_pump_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matCrank = makeMat('mat_pump_crank', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matCrankWeight = makeMat('mat_pump_weight', 'primary_surface', { color: pal.primary, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.72, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_pump_steel', 'metal_hardware', { color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_pump_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_pump_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pump_primary) matByName.mat_pump_primary.color.set(p.primary);
        if (matByName.mat_pump_weight) matByName.mat_pump_weight.color.set(p.primary);
        if (matByName.mat_pump_iron) matByName.mat_pump_iron.color.set(p.iron);
        if (matByName.mat_pump_crank) matByName.mat_pump_crank.color.set(p.iron);
        if (matByName.mat_pump_concrete) matByName.mat_pump_concrete.color.set(p.concrete);
        if (matByName.mat_pump_beacon) {
            matByName.mat_pump_beacon.color.set(g);
            setDayEmissive(matByName.mat_pump_beacon, g, 0.32);
            setNightEmissive(matByName.mat_pump_beacon, g, 1.65);
        }
    });

    // 1. Foundation Plinth & Steel Skid Chassis
    const concretePad = markNamedPart(makeMesh('pump_concrete_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)), matBase));
    concretePad.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(concretePad);

    const skidBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.baseD - 0.24 * S, 0.018 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const skid = makeMesh(`pump_skid_beam_${sgn > 0 ? 'l' : 'r'}`, skidBeamGeo, matIron);
        skid.position.set(sgn * L.skidX, L.skidY - 0.01 * S, 0);
        animGroup.add(skid);
    }
    skidBeamGeo.dispose();

    const tieGeo = makeRoundedBox(L.skidX * 2 - 0.10 * S, 0.11 * S, 0.14 * S, 0.015 * S, 2, 2.5);
    for (const [idx, zPos] of [-1.18 * S, -0.35 * S, 0.55 * S, 1.16 * S].entries()) {
        const tie = makeMesh(`pump_skid_tie_${idx + 1}`, tieGeo, matIron);
        tie.position.set(0, L.skidY - 0.015 * S, zPos);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    const anchorGeo = makeRoundedBox(0.06 * S, 0.038 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`pump_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.015 * S, sz * (L.baseD * 0.43));
            animGroup.add(bolt);
        }
    }
    anchorGeo.dispose();

    // 2. A-Frame Samson Post & Saddle Bearing Pedestal
    const samsonFootGeo = makeRoundedBox(0.22 * S, 0.045 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    const samsonLegs = [
        { name: 'fl', pA: [L.skidX, L.skidY + 0.04 * S, L.saddleZ + 0.52 * S], pB: [0.14 * S, L.saddleY - 0.04 * S, L.saddleZ + 0.04 * S] },
        { name: 'fr', pA: [-L.skidX, L.skidY + 0.04 * S, L.saddleZ + 0.52 * S], pB: [-0.14 * S, L.saddleY - 0.04 * S, L.saddleZ + 0.04 * S] },
        { name: 'rl', pA: [L.skidX, L.skidY + 0.04 * S, L.saddleZ - 0.52 * S], pB: [0.14 * S, L.saddleY - 0.04 * S, L.saddleZ - 0.04 * S] },
        { name: 'rr', pA: [-L.skidX, L.skidY + 0.04 * S, L.saddleZ - 0.52 * S], pB: [-0.14 * S, L.saddleY - 0.04 * S, L.saddleZ - 0.04 * S] }
    ];
    for (const leg of samsonLegs) {
        const foot = makeMesh(`pump_samson_foot_${leg.name}`, samsonFootGeo, matIron);
        foot.position.set(leg.pA[0], L.skidY + 0.055 * S, leg.pA[2]);
        animGroup.add(foot);
        makeStrutBetween(`pump_samson_leg_${leg.name}`, leg.pA, leg.pB, [0.055 * S, 0.046 * S], matPrimary, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    }
    samsonFootGeo.dispose();

    makeStrutBetween('pump_samson_brace_f', [-0.30 * S, 0.92 * S, L.saddleZ + 0.29 * S], [0.30 * S, 0.92 * S, L.saddleZ + 0.29 * S], 0.032 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('pump_samson_brace_r', [-0.30 * S, 0.92 * S, L.saddleZ - 0.29 * S], [0.30 * S, 0.92 * S, L.saddleZ - 0.29 * S], 0.032 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('pump_samson_brace_l', [0.31 * S, 0.84 * S, L.saddleZ - 0.30 * S], [0.31 * S, 0.84 * S, L.saddleZ + 0.30 * S], 0.03 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('pump_samson_brace_rside', [-0.31 * S, 0.84 * S, L.saddleZ - 0.30 * S], [-0.31 * S, 0.84 * S, L.saddleZ + 0.30 * S], 0.03 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

    const saddleCap = markNamedPart(makeMesh('pump_saddle_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.30 * S, 0.022 * S, 2, 2.5)), matIron));
    saddleCap.position.set(0, L.saddleY - 0.06 * S, L.saddleZ);
    animGroup.add(saddleCap);

    const bearingGeo = makeLatheProfile([[0, -0.22 * S], [0.085 * S, -0.22 * S], [0.085 * S, 0.22 * S], [0, 0.22 * S]], 14);
    bearingGeo.rotateZ(Math.PI * 0.5);
    const saddleBearing = makeMesh('pump_saddle_bearing', bearingGeo, matSteel);
    saddleBearing.position.set(0, L.saddleY, L.saddleZ);
    animGroup.add(saddleBearing);
    bearingGeo.dispose();

    // 3. Articulated Walking Beam & Iconic Horsehead
    const beamPivot = markNamedPart(mountPivotAtLocal('beam_rocker_pivot', animGroup, [0, L.saddleY, L.saddleZ], {
        role: 'rocker_beam', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-20, 20] },
        idleMotion: { swayAmpDeg: 14, swayHz: 0.32 }
    }));
    const beamOffset = makeOffsetGroup(beamPivot, 'beam_rocker_offset', [0, 0, 0], [0, 0, 0]);

    const beamTotalL = L.beamHalfL * 2.02;
    const beamWeb = markNamedPart(makeMesh('pump_walking_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.26 * S, beamTotalL, 0.022 * S, 2, 2.5)), matPrimary));
    beamWeb.position.set(0, 0.12 * S, 0);
    beamOffset.add(beamWeb);

    const flangeGeo = makeRoundedBox(0.26 * S, 0.048 * S, beamTotalL - 0.04 * S, 0.012 * S, 1, 2.55);
    const topFlange = makeMesh('pump_beam_flange_top', flangeGeo, matIron);
    topFlange.position.set(0, 0.255 * S, 0);
    const botFlange = makeMesh('pump_beam_flange_bot', flangeGeo, matIron);
    botFlange.position.set(0, -0.012 * S, 0);
    beamOffset.add(topFlange, botFlange);
    flangeGeo.dispose();

    const matStencil = makeCanvasDecal('mat_pump_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8B638';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 16, h);
            ctx2d.lineTo(i * 48 - 40, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UNIT-04', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128, transparent: false, roughness: 0.48 });
    mountSurfaceDecal('pump_beam_stencil_l', beamWeb, matStencil, [0.58 * S, 0.14 * S], { face: '+x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: beamOffset });
    mountSurfaceDecal('pump_beam_stencil_r', beamWeb, matStencil, [0.58 * S, 0.14 * S], { face: '-x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: beamOffset });

    const horsePts = [
        [0.0, -0.02 * S],
        [0.08 * S, -0.32 * S],
        [0.24 * S, -0.38 * S],
        [0.36 * S, -0.20 * S],
        [0.42 * S, 0.06 * S],
        [0.40 * S, 0.32 * S],
        [0.26 * S, 0.50 * S],
        [0.08 * S, 0.44 * S],
        [0.0, 0.24 * S]
    ];
    const horseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(horsePts, 0.24 * S, 0.024 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.02 * S }));
    const horsehead = markNamedPart(makeMesh('pump_horsehead', horseGeo, matPrimary));
    horsehead.position.set(0, 0.06 * S, L.beamHalfL - 0.12 * S);
    beamOffset.add(horsehead);
    horseGeo.dispose();

    const horseRibGeo = makeRoundedBox(0.28 * S, 0.06 * S, 0.26 * S, 0.012 * S, 1, 2.5);
    const horseCleat = makeMesh('pump_horsehead_cleat', horseRibGeo, matIron);
    horseCleat.position.set(0, 0.50 * S, L.beamHalfL + 0.04 * S);
    beamOffset.add(horseCleat);
    horseRibGeo.dispose();

    const eqBar = markNamedPart(makeMesh('pump_equalizer_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.pitmanX * 2 + 0.12 * S, 0.12 * S, 0.16 * S, 0.018 * S, 2, 2.5)), matIron));
    eqBar.position.set(0, -0.04 * S, -L.beamHalfL + 0.06 * S);
    beamOffset.add(eqBar);

    // 4. Wellhead Assembly, Polished Rod & Bridle (Front +Z)
    const wellBaseGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.06 * S], [0.14 * S, 0.08 * S],
        [0.14 * S, 0.34 * S], [0.18 * S, 0.36 * S], [0.18 * S, 0.42 * S],
        [0.11 * S, 0.44 * S], [0.11 * S, 0.68 * S], [0.075 * S, 0.72 * S], [0, 0.72 * S]
    ], 16);
    const wellhead = markNamedPart(makeMesh('pump_wellhead_tree', wellBaseGeo, matIron));
    wellhead.position.set(0, L.baseH - 0.01 * S, L.wellZ);
    animGroup.add(wellhead);
    wellBaseGeo.dispose();

    const rodH = L.saddleY - L.baseH - 0.62 * S;
    const rodGeo = makeLatheProfile([[0, 0], [L.rRod, 0], [L.rRod, rodH], [0, rodH]], 10);
    const polishedRod = markNamedPart(makeMesh('pump_polished_rod', rodGeo, matSteel));
    polishedRod.position.set(0, L.baseH + 0.68 * S, L.wellZ);
    animGroup.add(polishedRod);
    rodGeo.dispose();

    const carrierBar = makeMesh('pump_carrier_bar', makeRoundedBox(0.24 * S, 0.07 * S, 0.10 * S, 0.014 * S, 1, 2.5), matBrass);
    carrierBar.position.set(0, L.saddleY - 0.18 * S, L.wellZ);
    animGroup.add(carrierBar);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`pump_bridle_cable_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.075 * S, L.saddleY - 0.18 * S, L.wellZ], [sgn * 0.075 * S, L.saddleY + 0.46 * S, L.wellZ], 0.012 * S, matRubber, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });
    }

    const pipeFlangeGeo = makeLatheProfile([[0.045 * S, 0], [0.11 * S, 0], [0.11 * S, 0.036 * S], [L.rPipe, 0.036 * S], [L.rPipe, 0.26 * S], [0.045 * S, 0.26 * S]], 14);
    const frontPipe = makeMesh('pump_well_outlet_pipe', pipeFlangeGeo, matIron);
    frontPipe.rotation.x = Math.PI * 0.5;
    frontPipe.position.set(0, L.baseH + 0.36 * S, L.wellZ + 0.32 * S);
    animGroup.add(frontPipe);

    const sidePipe = makeMesh('pump_manifold_pipe', pipeFlangeGeo, matIron);
    sidePipe.rotation.z = Math.PI * 0.5;
    sidePipe.position.set(-0.34 * S, L.baseH + 0.36 * S, L.wellZ);
    animGroup.add(sidePipe);
    pipeFlangeGeo.dispose();

    const valveWheelGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 16);
    const valveWheel = makeMesh('pump_well_valve_wheel', valveWheelGeo, matBrass);
    valveWheel.rotation.y = Math.PI * 0.5;
    valveWheel.position.set(0.24 * S, L.baseH + 0.48 * S, L.wellZ);
    animGroup.add(valveWheel);
    valveWheelGeo.dispose();
    makeStrutBetween('pump_well_valve_stem', [0.10 * S, L.baseH + 0.48 * S, L.wellZ], [0.24 * S, L.baseH + 0.48 * S, L.wellZ], 0.018 * S, matSteel, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });

    const gaugeDrumGeo = makeLatheProfile([[0, -0.04 * S], [0.095 * S, -0.04 * S], [0.095 * S, 0.04 * S], [0, 0.04 * S]], 16);
    gaugeDrumGeo.rotateX(Math.PI * 0.5);
    const gaugeDrum = makeMesh('pump_pressure_gauge_body', gaugeDrumGeo, matBrass);
    gaugeDrum.position.set(0, L.baseH + 0.58 * S, L.wellZ + 0.14 * S);
    animGroup.add(gaugeDrum);
    gaugeDrumGeo.dispose();

    const matGauge = makeCanvasDecal('mat_pump_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2F4F7';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#232830';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D93829';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#232830';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('pump_pressure_gauge_face', gaugeDrum, matGauge, [0.16 * S, 0.16 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Gearbox Pedestal, Spinning Crank Counterweights & Telescoping Pitman Arms
    const gearBoxPed = markNamedPart(makeMesh('pump_gearbox_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.36 * S, 0.58 * S, 0.025 * S, 2, 2.5)), matIron));
    gearBoxPed.position.set(0, L.skidY + 0.22 * S, L.crankZ);
    animGroup.add(gearBoxPed);

    const gearHousing = markNamedPart(makeMesh('pump_gearbox_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.48 * S, 0.52 * S, 0.036 * S, 2, 2.5)), matPrimary));
    gearHousing.position.set(0, L.crankY - 0.02 * S, L.crankZ);
    animGroup.add(gearHousing);

    const breatherCap = makeMesh('pump_gearbox_breather', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.05 * S], [0.075 * S, 0.07 * S], [0, 0.09 * S]], 10), matBrass);
    breatherCap.position.set(0, L.crankY + 0.21 * S, L.crankZ);
    animGroup.add(breatherCap);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.crankY, L.crankZ], {
        role: 'crank_rotor', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crankAxleGeo = makeLatheProfile([[0, -0.52 * S], [0.068 * S, -0.52 * S], [0.068 * S, 0.52 * S], [0, 0.52 * S]], 14);
    crankAxleGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('pump_crank_axle', crankAxleGeo, matSteel));
    crankAxleGeo.dispose();

    const crankArmPts = [
        [-0.12 * S, -L.rCrank],
        [0.12 * S, -L.rCrank],
        [0.18 * S, -L.rCrank * 0.55],
        [0.13 * S, 0],
        [0.18 * S, L.rCrank * 0.55],
        [0.12 * S, L.rCrank],
        [-0.12 * S, L.rCrank],
        [-0.18 * S, L.rCrank * 0.55],
        [-0.13 * S, 0],
        [-0.18 * S, -L.rCrank * 0.55]
    ];
    const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crankArmPts, 0.08 * S, 0.015 * S, { axis: 'x', bevelSegments: 1, cornerRadius: 0.02 * S }));
    const cwSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.28 * S, 0.02 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`pump_crank_arm_${sgn > 0 ? 'l' : 'r'}`, crankArmGeo, matCrank);
        arm.position.set(sgn * L.crankArmX, 0, 0);
        gearPivot.add(arm);
        for (const endSgn of [-1, 1]) {
            const cw = makeMesh(`pump_counterweight_${sgn > 0 ? 'l' : 'r'}_${endSgn > 0 ? 't' : 'b'}`, cwSlabGeo, matCrankWeight);
            cw.position.set(sgn * (L.crankArmX + 0.025 * S), endSgn * (L.rCrank * 0.72), 0);
            gearPivot.add(cw);
        }
    }
    crankArmGeo.dispose();
    cwSlabGeo.dispose();

    for (const sgn of [-1, 1]) {
        const boss = makeMesh(`pump_pitman_boss_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.12 * S, 0.016 * S, 1, 2.5), matIron);
        boss.position.set(sgn * (L.pitmanX - 0.04 * S), L.crankY + 0.14 * S, L.crankZ + 0.06 * S);
        animGroup.add(boss);
        buildTelescopingPiston(
            `pump_pitman_${sgn > 0 ? 'l' : 'r'}`,
            animGroup, [sgn * L.pitmanX, L.crankY + 0.14 * S, L.crankZ + 0.06 * S],
            beamOffset, [sgn * L.pitmanX, -0.04 * S, -L.beamHalfL + 0.06 * S],
            [0.042 * S, 0.026 * S],
            { cylinder: matIron, rod: matSteel },
            { embed: 0.018 * S, maxStrokeRatio: 0.35 }
        );
    }

    // 6. Electric Prime Mover Motor & Drive Pulley (Rear -Z)
    const motorMount = makeMesh('pump_motor_base', makeRoundedBox(0.56 * S, 0.16 * S, 0.42 * S, 0.018 * S, 2, 2.5), matIron);
    motorMount.position.set(0, L.skidY + 0.12 * S, L.motorZ);
    animGroup.add(motorMount);

    const motorGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rMotor * 0.85, -0.24 * S], [L.rMotor, -0.20 * S],
        [L.rMotor, 0.20 * S], [L.rMotor * 0.85, 0.24 * S], [0, 0.24 * S]
    ], 16);
    motorGeo.rotateZ(Math.PI * 0.5);
    const motorBody = markNamedPart(makeMesh('pump_drive_motor', motorGeo, matIron));
    motorBody.position.set(0, L.motorY, L.motorZ);
    animGroup.add(motorBody);
    motorGeo.dispose();

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = -0.75 + i * 0.50;
        const fin = makeMesh(`pump_motor_fin_${i + 1}`, finGeo, matPrimary);
        fin.position.set(0, L.motorY + Math.cos(ang) * (L.rMotor + 0.01 * S), L.motorZ + Math.sin(ang) * (L.rMotor + 0.01 * S));
        fin.rotation.x = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-0.30 * S, L.motorY, L.motorZ], {
        role: 'drive_pulley', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pulleyGeo = makeLatheProfile([[0, -0.045 * S], [L.rPulley, -0.045 * S], [L.rPulley, 0.045 * S], [0, 0.045 * S]], 16);
    pulleyGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(makeMesh('pump_motor_pulley', pulleyGeo, matCrank));
    pulleyGeo.dispose();

    makeStrutBetween('pump_drive_belt_top', [-0.30 * S, L.motorY + L.rPulley * 0.72, L.motorZ], [-0.30 * S, L.crankY + 0.10 * S, L.crankZ], 0.018 * S, matRubber, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('pump_drive_belt_bot', [-0.30 * S, L.motorY - L.rPulley * 0.72, L.motorZ], [-0.30 * S, L.crankY - 0.16 * S, L.crankZ], 0.018 * S, matRubber, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });

    // 7. Optional Structural Extensions: Control Cabinet & Safety Cage
    if (L.hasControlCabinet) {
        const cabX = L.baseW * 0.5 - 0.16 * S;
        const cabZ = 0.42 * S;
        const cabStand = makeMesh('pump_cabinet_stand', makeRoundedBox(0.18 * S, 0.44 * S, 0.28 * S, 0.015 * S, 1, 2.5), matIron);
        cabStand.position.set(cabX, L.baseH + 0.21 * S, cabZ);
        animGroup.add(cabStand);

        const cabBody = markNamedPart(makeMesh('pump_control_cabinet', bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.54 * S, 0.42 * S, 0.028 * S, 0.022 * S, 0.014 * S, { upAxis: '+x' })), matIron));
        cabBody.position.set(cabX, L.baseH + 0.68 * S, cabZ);
        animGroup.add(cabBody);

        const matPanel = makeCanvasDecal('mat_pump_control_panel', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181E28';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#3A4658';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#102A38';
            ctx2d.fillRect(28, 30, w - 56, h * 0.36);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(42, h * 0.28);
            ctx2d.lineTo(w * 0.35, h * 0.18);
            ctx2d.lineTo(w * 0.62, h * 0.26);
            ctx2d.lineTo(w - 44, h * 0.14);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E8EEF5';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PRESSURE OK', w * 0.5, h * 0.56, w - 48);
            ctx2d.fillStyle = '#3FB950';
            ctx2d.beginPath(); ctx2d.arc(w * 0.32, h * 0.76, 22, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.fillStyle = '#D93829';
            ctx2d.beginPath(); ctx2d.arc(w * 0.68, h * 0.76, 22, 0, Math.PI * 2); ctx2d.fill();
        }, { width: 256, height: 384, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
        mountSurfaceDecal('pump_control_faceplate', cabBody, matPanel, [0.34 * S, 0.44 * S], { face: '+x', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.005 * S, parent: animGroup });

        const conduitGeo = makeTaperedTube([[cabX - 0.08 * S, L.baseH + 0.45 * S, cabZ], [cabX - 0.18 * S, L.baseH + 0.22 * S, cabZ - 0.32 * S], [0.22 * S, L.baseH + 0.20 * S, L.motorZ + 0.15 * S]], 0.022 * S, 10, 8);
        animGroup.add(makeMesh('pump_power_conduit', conduitGeo, matRubber));
        conduitGeo.dispose();

        const mast = makeMesh('pump_beacon_mast', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.34 * S], [0.055 * S, 0.36 * S], [0, 0.38 * S]], 10), matIron);
        mast.position.set(cabX, L.baseH + 0.94 * S, cabZ);
        const beacon = makeMesh('pump_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false);
        beacon.position.set(cabX, L.baseH + 1.35 * S, cabZ);
        animGroup.add(mast, beacon);
    }

    if (L.hasSafetyCage) {
        const railX = L.baseW * 0.45;
        const zA = -L.baseD * 0.45;
        const zB = -0.34 * S;
        const postH = 0.88 * S;
        for (const sgn of [-1, 1]) {
            const x = sgn * railX;
            makeStrutBetween(`pump_cage_post_${sgn > 0 ? 'l' : 'r'}_1`, [x, L.baseH - 0.01 * S, zA], [x, L.baseH + postH, zA], 0.022 * S, matPrimary, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`pump_cage_post_${sgn > 0 ? 'l' : 'r'}_2`, [x, L.baseH - 0.01 * S, zB], [x, L.baseH + postH, zB], 0.022 * S, matPrimary, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`pump_cage_rail_top_${sgn > 0 ? 'l' : 'r'}`, [x, L.baseH + postH - 0.04 * S, zA], [x, L.baseH + postH - 0.04 * S, zB], 0.02 * S, matPrimary, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`pump_cage_rail_mid_${sgn > 0 ? 'l' : 'r'}`, [x, L.baseH + postH * 0.52, zA], [x, L.baseH + postH * 0.52, zB], 0.018 * S, matPrimary, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
        }
        makeStrutBetween('pump_cage_rail_rear_top', [-railX, L.baseH + postH - 0.02 * S, zA], [railX, L.baseH + postH - 0.02 * S, zA], 0.02 * S, matPrimary, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('pump_cage_rail_rear_mid', [-railX, L.baseH + postH * 0.54, zA], [railX, L.baseH + postH * 0.54, zA], 0.018 * S, matPrimary, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
    }

    // 8. Standard Pipe Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.baseH + 0.36 * S, L.wellZ + 0.45 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.47 * S, L.baseH + 0.36 * S, L.wellZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([concretePad, gearBoxPed, gearHousing, wellhead], { name: 'col_pumpjack_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([beamWeb, horsehead], { name: 'col_pumpjack_beam', type: 'box', parentNode: beamPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}