// Asset: oil_derrick_pump | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Crank Gear + Walking Beam + Prismatic Rod)
export const meta = {
    id: 'oil_derrick_pump',
    name: 'Oil Derrick Pump',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'oscillating_beam'],
    sceneTags: ['oil', 'pumpjack', 'derrick', 'machinery', 'factory', 'industrial', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'desert_rust', 'offshore_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beamLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Pumpjack', values: { colorway: 'hazard_yellow', accentColor: '', beamLength: 1.0, hasSafetyCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Unit', values: { colorway: 'desert_rust', accentColor: '', beamLength: 0.85, hasSafetyCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Long-Stroke Rig', values: { colorway: 'offshore_teal', accentColor: '', beamLength: 1.25, hasSafetyCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active Rig', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', beamLength: 1.05, hasSafetyCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Frame Rust Rig', values: { colorway: 'desert_rust', accentColor: '#00E5FF', beamLength: 1.15, hasSafetyCage: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['industrial_storage_tank', 'refinery_pipe_manifold', 'diesel_generator_unit', 'heavy_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'desert_rust', 'offshore_teal'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beamLength = clamp(options.beamLength, 0.85, 1.25, 1.0);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beamLength, hasSafetyCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { frame: '#D99B26', iron: '#3A414A', crank: '#B8C4D0', brass: '#D4A24C', concrete: '#5D6470', glow: '#FF9E2C' },
        desert_rust: { frame: '#B55B37', iron: '#3E3835', crank: '#C5B8A5', brass: '#C98A3A', concrete: '#7A7065', glow: '#FF6B35' },
        offshore_teal: { frame: '#2B7A78', iron: '#2F3944', crank: '#CBD6E2', brass: '#D4A24C', concrete: '#56616D', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const samsonZ = 0.06 * S;
    const beamFwd = 0.86 * S * beamLength;
    const beamRear = 0.68 * S * beamLength;
    const wellZ = samsonZ + beamFwd;
    const crankZ = samsonZ - beamRear;
    const padH = 0.16 * S;
    const skidH = 0.12 * S;
    const skidTopY = padH + skidH;

    const L = strictLayout({
        S,
        beamLength,
        hasSafetyCage: hasSafetyCage ? 1 : 0,
        padW: 1.56 * S,
        padH,
        padD: beamFwd + beamRear + 0.96 * S,
        padCenterZ: (wellZ + crankZ) * 0.5 - 0.04 * S,
        skidH,
        skidTopY,
        skidSpanX: 0.42 * S,
        samsonZ,
        saddleY: 1.66 * S,
        beamFwd,
        beamRear,
        wellZ,
        crankZ,
        crankY: 0.78 * S,
        rCrank: 0.40 * S,
        rGear: 0.28 * S,
        rRod: 0.024 * S,
        rPipe: 0.075 * S,
        rGauge: 0.088 * S,
        rValve: 0.11 * S,
        wellTopY: skidTopY + 0.46 * S,
        pipeY: skidTopY + 0.24 * S,
        portX: 0.64 * S,
        motorZ: crankZ - 0.44 * S
    });

    const matConcrete = makeMat('mat_pump_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pump_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.70, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_pump_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matCrank = makeMat('mat_pump_crank', 'metal_hardware', {
        color: pal.crank, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_pump_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_pump_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_pump_rubber', 'secondary_trim', {
        color: '#252932', roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_pump_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pump_concrete) matByName.mat_pump_concrete.color.set(p.concrete);
        if (matByName.mat_pump_frame) matByName.mat_pump_frame.color.set(p.frame);
        if (matByName.mat_pump_iron) matByName.mat_pump_iron.color.set(p.iron);
        if (matByName.mat_pump_crank) matByName.mat_pump_crank.color.set(p.crank);
        if (matByName.mat_pump_brass) matByName.mat_pump_brass.color.set(p.brass);
        if (matByName.mat_pump_beacon) {
            matByName.mat_pump_beacon.color.set(g);
            setDayEmissive(matByName.mat_pump_beacon, g, 0.30);
            setNightEmissive(matByName.mat_pump_beacon, g, 1.55);
        }
    });

    // 1. Concrete Foundation Pad & Steel Skid Chassis
    const basePad = markNamedPart(makeMesh('pump_concrete_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.03 * S, 2, 2.45)), matConcrete));
    basePad.position.set(0, L.padH * 0.5, L.padCenterZ);
    animGroup.add(basePad);

    const anchorGeo = makeRoundedBox(0.07 * S, 0.036 * S, 0.07 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`pump_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matBrass);
            bolt.position.set(sx * (L.padW * 0.43), L.padH + 0.016 * S, L.padCenterZ + sz * (L.padD * 0.44));
            animGroup.add(bolt);
        }
    }
    anchorGeo.dispose();

    const skidLen = L.padD - 0.16 * S;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.skidH, skidLen, 0.016 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const skid = markNamedPart(makeMesh(`pump_skid_beam_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron));
        skid.position.set(sx * L.skidSpanX, L.padH + L.skidH * 0.5 - 0.008 * S, L.padCenterZ);
        animGroup.add(skid);
    }
    skidGeo.dispose();

    const crossTieGeo = makeRoundedBox(L.skidSpanX * 2.04, 0.08 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    for (const [i, zPos] of [L.wellZ, L.samsonZ, L.crankZ].entries()) {
        const tie = makeMesh(`pump_skid_tie_${i + 1}`, crossTieGeo, matIron);
        tie.position.set(0, L.padH + 0.05 * S, zPos);
        animGroup.add(tie);
    }
    crossTieGeo.dispose();

    // 2. Samson Post A-Frame & Saddle Trunnion Bearing
    const samsonFootZOff = 0.34 * S;
    const samsonTopX = 0.16 * S;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `pump_samson_leg_f_${sideTag}`,
            [sx * L.skidSpanX, L.skidTopY - 0.02 * S, L.samsonZ + samsonFootZOff],
            [sx * samsonTopX, L.saddleY - 0.04 * S, L.samsonZ + 0.02 * S],
            [0.055 * S, 0.044 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `pump_samson_leg_b_${sideTag}`,
            [sx * L.skidSpanX, L.skidTopY - 0.02 * S, L.samsonZ - samsonFootZOff],
            [sx * samsonTopX, L.saddleY - 0.04 * S, L.samsonZ - 0.02 * S],
            [0.055 * S, 0.044 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    const midY = L.skidTopY + (L.saddleY - L.skidTopY) * 0.48;
    const midX = (L.skidSpanX + samsonTopX) * 0.5;
    const midZOff = samsonFootZOff * 0.52;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `pump_samson_brace_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * midX, midY, L.samsonZ - midZOff],
            [sx * midX, midY, L.samsonZ + midZOff],
            0.028 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    makeStrutBetween(
        'pump_samson_brace_cross_f',
        [-midX, midY + 0.04 * S, L.samsonZ + midZOff * 0.92],
        [midX, midY + 0.04 * S, L.samsonZ + midZOff * 0.92],
        0.028 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'pump_samson_brace_cross_b',
        [-midX, midY - 0.04 * S, L.samsonZ - midZOff * 0.92],
        [midX, midY - 0.04 * S, L.samsonZ - midZOff * 0.92],
        0.028 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const saddleCrown = markNamedPart(makeMesh('pump_saddle_bearing', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matIron));
    saddleCrown.position.set(0, L.saddleY - 0.05 * S, L.samsonZ);
    animGroup.add(saddleCrown);

    const trunnionCapGeo = makeLatheProfile([[0, -0.26 * S], [0.068 * S, -0.26 * S], [0.068 * S, 0.26 * S], [0, 0.26 * S]], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);
    const trunnionPin = makeMesh('pump_saddle_trunnion', trunnionCapGeo, matBrass);
    trunnionPin.position.set(0, L.saddleY, L.samsonZ);
    animGroup.add(trunnionPin);
    trunnionCapGeo.dispose();

    // 3. Gearbox, Electric Motor & Asymmetric Control Cabinet
    const gearbox = markNamedPart(makeMesh('pump_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.035 * S, 2, 2.5)), matIron));
    gearbox.position.set(0, L.skidTopY + 0.27 * S, L.crankZ);
    animGroup.add(gearbox);

    const gearboxPedestal = makeMesh('pump_gearbox_plinth', makeRoundedBox(0.64 * S, 0.08 * S, 0.52 * S, 0.018 * S, 1, 2.5), matRubber);
    gearboxPedestal.position.set(0, L.skidTopY + 0.03 * S, L.crankZ);
    animGroup.add(gearboxPedestal);

    const motorGeo = makeLatheProfile([
        [0, -0.18 * S], [0.16 * S, -0.18 * S], [0.19 * S, -0.14 * S],
        [0.19 * S, 0.14 * S], [0.16 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    motorGeo.rotateZ(Math.PI * 0.5);
    const motorHousing = markNamedPart(makeMesh('pump_drive_motor', motorGeo, matFrame));
    motorHousing.position.set(0, L.skidTopY + 0.22 * S, L.motorZ);
    animGroup.add(motorHousing);
    motorGeo.dispose();

    const motorFoot = makeMesh('pump_motor_mount', makeRoundedBox(0.42 * S, 0.10 * S, 0.26 * S, 0.015 * S, 1, 2.5), matIron);
    motorFoot.position.set(0, L.skidTopY + 0.04 * S, L.motorZ);
    animGroup.add(motorFoot);

    const beltGuard = markNamedPart(makeMesh('pump_belt_shroud', makeRoundedBox(0.10 * S, 0.34 * S, 0.52 * S, 0.025 * S, 2, 2.45), matFrame));
    beltGuard.position.set(0.24 * S, L.skidTopY + 0.25 * S, (L.crankZ + L.motorZ) * 0.5);
    animGroup.add(beltGuard);

    // Side Control Cabinet (Macro Asymmetric Accent, strictly outside crank sweep)
    const cabX = -0.60 * S;
    const cabZ = L.samsonZ + 0.26 * S;
    const cabStand = makeMesh('pump_cabinet_stand', makeRoundedBox(0.16 * S, 0.34 * S, 0.18 * S, 0.015 * S, 1, 2.5), matIron);
    cabStand.position.set(cabX, L.padH + 0.16 * S, cabZ);
    animGroup.add(cabStand);

    const cabinet = markNamedPart(makeMesh('pump_control_cabinet', makeRecessedPanel(0.26 * S, 0.44 * S, 0.26 * S, 0.03 * S, 0.025 * S, 0.012 * S, { upAxis: '+z' }), matIron));
    cabinet.position.set(cabX, L.padH + 0.52 * S, cabZ);
    animGroup.add(cabinet);

    const conduitGeo = makeTaperedTube([
        [cabX + 0.08 * S, L.padH + 0.42 * S, cabZ - 0.10 * S],
        [cabX + 0.10 * S, L.padH + 0.20 * S, L.crankZ + 0.12 * S],
        [-0.26 * S, L.skidTopY + 0.20 * S, L.motorZ + 0.04 * S]
    ], 0.022 * S, 14, 8);
    animGroup.add(makeMesh('pump_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // Status Beacon on Samson Crown
    const beaconStem = makeMesh('pump_beacon_stem', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.035 * S], [0.042 * S, 0.06 * S], [0, 0.06 * S]], 10), matIron);
    beaconStem.position.set(0.16 * S, L.saddleY + 0.02 * S, L.samsonZ);
    const beaconDome = markNamedPart(makeMesh('pump_status_beacon', new THREE.SphereGeometry(0.054 * S, 10, 8), matBeacon, false));
    beaconDome.position.set(0.16 * S, L.saddleY + 0.095 * S, L.samsonZ);
    animGroup.add(beaconStem, beaconDome);

    // 4. Wellhead Stack, Flowline Manifold & Pressure Gauge
    const wellStackGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.06 * S], [0.11 * S, 0.06 * S],
        [0.11 * S, 0.24 * S], [0.15 * S, 0.24 * S], [0.15 * S, 0.30 * S],
        [0.095 * S, 0.30 * S], [0.095 * S, 0.44 * S], [0.12 * S, 0.44 * S],
        [0.12 * S, 0.48 * S], [0, 0.48 * S]
    ], 14);
    const wellhead = markNamedPart(makeMesh('pump_wellhead_stack', wellStackGeo, matIron));
    wellhead.position.set(0, L.skidTopY - 0.02 * S, L.wellZ);
    animGroup.add(wellhead);
    wellStackGeo.dispose();

    const pipeSpanGeo = makeLatheProfile([
        [0, -L.portX], [L.rPipe * 1.45, -L.portX], [L.rPipe * 1.45, -L.portX + 0.045 * S],
        [L.rPipe, -L.portX + 0.045 * S], [L.rPipe, L.portX - 0.045 * S],
        [L.rPipe * 1.45, L.portX - 0.045 * S], [L.rPipe * 1.45, L.portX], [0, L.portX]
    ], 14);
    pipeSpanGeo.rotateZ(Math.PI * 0.5);
    const flowPipe = markNamedPart(makeMesh('pump_flowline_pipe', pipeSpanGeo, matBrass));
    flowPipe.position.set(0, L.pipeY, L.wellZ);
    animGroup.add(flowPipe);
    pipeSpanGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge, 0.03 * S],
        [L.rGauge * 0.88, 0.038 * S], [0, 0.038 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('pump_gauge_housing', gaugeBodyGeo, matBrass));
    gaugeHousing.position.set(0.18 * S, L.pipeY + 0.14 * S, L.wellZ + 0.06 * S);
    animGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    makeStrutBetween(
        'pump_gauge_stem',
        [0.18 * S, L.pipeY + 0.02 * S, L.wellZ + 0.03 * S],
        [0.18 * S, L.pipeY + 0.11 * S, L.wellZ + 0.05 * S],
        0.020 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    // Decals: Circular Pressure Gauge + Hazard Nameplate
    const matGaugeDecal = makeCanvasDecal('mat_pump_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.35, Math.PI * 0.12); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.62;
    mountSurfaceDecal('pump_pressure_gauge_face', gaugeHousing, matGaugeDecal, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matHazardDecal = makeCanvasDecal('mat_pump_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A92B';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 + 8, 54);
            ctx2d.lineTo(i * 64 - 24, 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RIG-04', w * 0.5, h * 0.58, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('HIGH PRESSURE', w * 0.5, h * 0.84, w * 0.88);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('pump_cabinet_plate', cabinet, matHazardDecal, [0.19 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0.06 * S], insideRecess: true, recessDepth: 0.025 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Rotary Counterweight Crank & Reduction Bull Gear (Centered on X-axis, aoAxis: 'radial_x')
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.crankY, L.crankZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const axleGeo = makeLatheProfile([[0, -0.44 * S], [0.068 * S, -0.44 * S], [0.068 * S, 0.44 * S], [0, 0.44 * S]], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('pump_crank_axle', axleGeo, matChrome));
    axleGeo.dispose();

    const bullGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rGear, L.rGear * 0.80, 0.46), 0.09 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('pump_bull_gear', bullGearGeo, matCrank)));
    bullGearGeo.dispose();

    // Symmetrical twin-lobe counterweight arms (zero radial eccentricity around X-axis)
    const cwProfile = [
        [-L.rCrank, -0.11 * S], [-L.rCrank * 0.62, -0.15 * S], [0, -0.095 * S],
        [L.rCrank * 0.62, -0.15 * S], [L.rCrank, -0.11 * S],
        [L.rCrank, 0.11 * S], [L.rCrank * 0.62, 0.15 * S], [0, 0.095 * S],
        [-L.rCrank * 0.62, 0.15 * S], [-L.rCrank, 0.11 * S]
    ];
    const cwGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cwProfile, 0.08 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const weightCapGeo = makeRoundedBox(0.11 * S, 0.24 * S, 0.16 * S, 0.02 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`pump_counterweight_arm_${tag}`, cwGeo, matCrank));
        arm.position.set(sx * 0.36 * S, 0, 0);
        gearPivot.add(arm);
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`pump_counterweight_block_${tag}_${sz > 0 ? 'f' : 'b'}`, weightCapGeo, matFrame);
            cap.position.set(sx * 0.37 * S, 0, sz * (L.rCrank * 0.72));
            gearPivot.add(cap);
        }
    }
    cwGeo.dispose();
    weightCapGeo.dispose();

    // 6. Oscillating Walking Beam & Sculpted Horsehead (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.saddleY, L.samsonZ], {
        role: 'walking_beam', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-16, 16] },
        idleMotion: { swayAmpDeg: 12, swayHz: 0.23 }
    }));

    const totalBeamLen = L.beamFwd + L.beamRear;
    const beamCenterZ = (L.beamFwd - L.beamRear) * 0.5;
    const walkingBeam = markNamedPart(makeMesh('pump_walking_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, totalBeamLen, 0.022 * S, 2, 2.5)), matFrame));
    walkingBeam.position.set(0, 0.06 * S, beamCenterZ);
    rotorPivot.add(walkingBeam);

    const beamFlangeGeo = makeRoundedBox(0.24 * S, 0.036 * S, totalBeamLen * 0.96, 0.008 * S, 1, 2.5);
    for (const sy of [-1, 1]) {
        const flange = makeMesh(`pump_beam_flange_${sy > 0 ? 'top' : 'bot'}`, beamFlangeGeo, matIron);
        flange.position.set(0, 0.06 * S + sy * 0.088 * S, beamCenterZ);
        rotorPivot.add(flange);
    }
    beamFlangeGeo.dispose();

    // Sculpted Curved Horsehead at +Z tip (2D u -> +Z, v -> +Y via axis: 'x')
    const hhPts = [
        [-0.14 * S, 0.16 * S], [0.06 * S, 0.24 * S], [0.16 * S, 0.14 * S],
        [0.19 * S, -0.04 * S], [0.15 * S, -0.24 * S], [0.06 * S, -0.36 * S],
        [-0.08 * S, -0.30 * S], [-0.04 * S, -0.10 * S], [-0.14 * S, 0.02 * S]
    ];
    const hhGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hhPts, 0.22 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 }));
    const horsehead = markNamedPart(makeMesh('pump_horsehead', hhGeo, matFrame));
    horsehead.position.set(0, 0.04 * S, L.beamFwd - 0.14 * S);
    rotorPivot.add(horsehead);
    hhGeo.dispose();

    const horseheadTrim = makeMesh('pump_horsehead_brow', makeRoundedBox(0.26 * S, 0.05 * S, 0.14 * S, 0.012 * S, 1, 2.5), matBrass);
    horseheadTrim.position.set(0, 0.24 * S, L.beamFwd - 0.09 * S);
    rotorPivot.add(horseheadTrim);

    // Rear Equalizer Bar on Walking Beam
    const eqBar = markNamedPart(makeMesh('pump_equalizer_bar', makeRoundedBox(0.72 * S, 0.09 * S, 0.12 * S, 0.016 * S, 2, 2.5), matIron));
    eqBar.position.set(0, 0.02 * S, -L.beamRear);
    rotorPivot.add(eqBar);

    // Coupled Telescoping Pitman Actuators bridging Gearbox Shoulders -> Walking Beam Equalizer
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `pitman_actuator_${tag}`,
            animGroup, [sx * 0.29 * S, L.crankY + 0.06 * S, L.crankZ],
            rotorPivot, [sx * 0.29 * S, 0.02 * S, -L.beamRear],
            [0.036 * S, 0.022 * S],
            { cylinder: matIron, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.45 }
        );
    }

    // 7. Prismatic Polished Rod & Bridle Assembly (piston_rod_pivot)
    const rodPivot = markNamedPart(mountPivotAtLocal('piston_rod_pivot', animGroup, [0, L.wellTopY, L.wellZ], {
        role: 'pump_rod', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.16 * S, 0.16 * S] },
        idleMotion: { bobAmpMeters: 0.12 * S, bobHz: 0.23 }
    }));

    const rodLen = (L.saddleY - L.wellTopY) + 0.18 * S;
    const rodGeo = makeLatheProfile([[0, -0.18 * S], [L.rRod, -0.18 * S], [L.rRod, rodLen], [0, rodLen]], 12);
    rodPivot.add(markNamedPart(makeMesh('pump_polished_rod', rodGeo, matChrome)));
    rodGeo.dispose();

    const carrierBar = makeMesh('pump_bridle_carrier', makeRoundedBox(0.22 * S, 0.055 * S, 0.09 * S, 0.012 * S, 1, 2.5), matBrass);
    carrierBar.position.set(0, rodLen * 0.42, 0);
    rodPivot.add(carrierBar);

    const cableGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, rodLen * 0.56], [0, rodLen * 0.56]], 8);
    for (const sx of [-1, 1]) {
        const cable = makeMesh(`pump_bridle_cable_${sx > 0 ? 'l' : 'r'}`, cableGeo, matRubber);
        cable.position.set(sx * 0.075 * S, rodLen * 0.42, 0);
        rodPivot.add(cable);
    }
    cableGeo.dispose();

    // 8. Optional Safety Guardrail Cage & Manifold Valve Wheel (hasSafetyCage)
    if (hasSafetyCage) {
        const railX = 0.62 * S;
        const railFrontZ = L.crankZ + 0.48 * S;
        const railBackZ = L.crankZ - 0.52 * S;
        const postH = 0.88 * S;
        const postGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, postH], [0, postH]], 8);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            for (const [idx, rz] of [railFrontZ, railBackZ].entries()) {
                const post = makeMesh(`pump_cage_post_${sideTag}_${idx + 1}`, postGeo, matFrame);
                post.position.set(sx * railX, L.padH - 0.01 * S, rz);
                animGroup.add(post);
            }
            for (const [rIdx, ry] of [L.padH + 0.44 * S, L.padH + postH - 0.04 * S].entries()) {
                makeStrutBetween(
                    `pump_cage_rail_${sideTag}_${rIdx + 1}`,
                    [sx * railX, ry, railFrontZ],
                    [sx * railX, ry, railBackZ],
                    0.018 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
                );
            }
        }
        postGeo.dispose();
        for (const [rIdx, ry] of [L.padH + 0.44 * S, L.padH + postH - 0.04 * S].entries()) {
            makeStrutBetween(
                `pump_cage_rail_back_${rIdx + 1}`,
                [-railX, ry, railBackZ],
                [railX, ry, railBackZ],
                0.018 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [-0.28 * S, L.pipeY + 0.18 * S, L.wellZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
        valveRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('pump_valve_rim', valveRimGeo, matFrame));
        valveRimGeo.dispose();
        const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('pump_valve_spoke_1', spokeGeo, matIron);
        const sp2 = makeMesh('pump_valve_spoke_2', spokeGeo, matIron);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        makeStrutBetween(
            'pump_valve_stem',
            [-0.28 * S, L.pipeY + 0.04 * S, L.wellZ],
            [-0.28 * S, L.pipeY + 0.18 * S, L.wellZ],
            0.020 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.pipeY, L.wellZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.pipeY, L.wellZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePad, gearbox, wellhead], { name: 'col_pump_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([saddleCrown, motorHousing], { name: 'col_pump_samson', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_pump_beam', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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