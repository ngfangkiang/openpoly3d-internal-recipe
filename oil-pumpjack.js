// Asset: oil_pumpjack | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy industrial nodding-donkey oil pumpjack with rocking horsehead beam, rotary counterweight crank, motor flywheel, telescoping pitman actuators, and wellhead flowline manifold.
// Rig: rotary_mechanism | Sub-Archetype: 16C_precision_machinery

export const meta = {
    id: 'oil_pumpjack',
    name: 'Oil Pumpjack',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'rocking_beam'],
    sceneTags: ['oil', 'pumpjack', 'petroleum', 'industrial', 'machinery', 'factory', 'energy', 'wellhead'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_amber', options: ['desert_amber', 'hazard_steel', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beamLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        beamTiltDeg: { type: 'number', group: 'proportion', default: 10, min: -14, max: 14, step: 2 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Desert Amber Rig',
            values: { colorway: 'desert_amber', accentColor: '', beamLength: 1.0, beamTiltDeg: 10, hasSafetyCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stripper Well',
            values: { colorway: 'hazard_steel', accentColor: '', beamLength: 0.85, beamTiltDeg: -8, hasSafetyCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Well Jack',
            values: { colorway: 'arctic_cobalt', accentColor: '', beamLength: 1.2, beamTiltDeg: 14, hasSafetyCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Pumpjack',
            values: { colorway: 'desert_amber', accentColor: '#FF9E2C', beamLength: 1.05, beamTiltDeg: 6, hasSafetyCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Frame Upstroke',
            values: { colorway: 'hazard_steel', accentColor: '#00E5FF', beamLength: 1.1, beamTiltDeg: -12, hasSafetyCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crude_storage_tank', 'refinery_pipe_manifold', 'industrial_generator_unit', 'heavy_derrick_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_amber', 'hazard_steel', 'arctic_cobalt'], 'desert_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beamLength = clamp(options.beamLength, 0.85, 1.2, 1.0);
    const beamTiltDeg = clamp(options.beamTiltDeg, -14, 14, 10);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beamLength, beamTiltDeg, hasSafetyCage, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        desert_amber: { frame: '#C87D28', trim: '#2E333B', crank: '#D4A24C', steel: '#B8C4D0', darkIron: '#3A414A', concrete: '#7A828E', glow: '#FF9E2C' },
        hazard_steel: { frame: '#4A5260', trim: '#D9A426', crank: '#B8C4D0', steel: '#DCE4EC', darkIron: '#2C313A', concrete: '#6C737E', glow: '#FF3B6B' },
        arctic_cobalt: { frame: '#2F6FD6', trim: '#E6ECF2', crank: '#D4A24C', steel: '#C2CDD8', darkIron: '#343B45', concrete: '#7B8694', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_amber;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beamTiltRad = THREE.MathUtils.degToRad(beamTiltDeg);

    const L = strictLayout({
        S,
        padW: 1.72 * S,
        padH: 0.18 * S,
        padD: 3.16 * S,
        skidW: 0.92 * S,
        skidH: 0.14 * S,
        skidD: 2.52 * S,
        skidTopY: 0.32 * S,
        samsonZ: 0.14 * S,
        saddleY: 1.98 * S,
        beamFrontLen: 1.18 * S * beamLength,
        beamRearLen: 1.06 * S * beamLength,
        wellZ: 0.14 * S + 1.18 * S * beamLength,
        crankZ: 0.14 * S - 1.06 * S * beamLength,
        crankY: 0.88 * S,
        rCrank: 0.46 * S * Math.min(1.08, beamLength),
        crankSideX: 0.44 * S,
        pitmanX: 0.34 * S,
        motorZ: -1.26 * S,
        motorY: 0.60 * S,
        motorBeltX: 0.36 * S,
        rPulley: 0.18 * S,
        rWellPipe: 0.085 * S,
        rRod: 0.022 * S,
        rGauge: 0.095 * S,
        cabX: 0.66 * S,
        cabZ: -0.68 * S
    });

    const matConcrete = makeMat('mat_pj_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matFrame = makeMat('mat_pj_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_pj_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.55
    });
    const matCrank = makeMat('mat_pj_crank', 'metal_hardware', {
        color: pal.crank, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_pj_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_pj_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matBeacon = makeMat('mat_pj_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_pj_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#9BA7B8';
        ctx2d.lineWidth = 6;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.29, h * 0.5 + Math.sin(a) * h * 0.29);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_pj_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 14);
            ctx2d.lineTo(i * 48 + 24, 14);
            ctx2d.lineTo(i * 48 + 6, 52);
            ctx2d.lineTo(i * 48 - 18, 52);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('UNIT 04', w * 0.5, 142, w - 64);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('HIGH PRESSURE', w * 0.5, 198, w - 64);
    }, { width: 512, height: 256, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pj_frame) matByName.mat_pj_frame.color.set(p.frame);
        if (matByName.mat_pj_trim) matByName.mat_pj_trim.color.set(p.trim);
        if (matByName.mat_pj_crank) matByName.mat_pj_crank.color.set(p.crank);
        if (matByName.mat_pj_steel) matByName.mat_pj_steel.color.set(p.steel);
        if (matByName.mat_pj_dark_iron) matByName.mat_pj_dark_iron.color.set(p.darkIron);
        if (matByName.mat_pj_concrete) matByName.mat_pj_concrete.color.set(p.concrete);
        if (matByName.mat_pj_beacon) {
            matByName.mat_pj_beacon.color.set(g);
            setDayEmissive(matByName.mat_pj_beacon, g, 0.28);
            setNightEmissive(matByName.mat_pj_beacon, g, 1.55);
        }
        if (matByName.mat_pj_gauge) {
            setDayEmissive(matByName.mat_pj_gauge, g, 0.22);
            setNightEmissive(matByName.mat_pj_gauge, g, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'machinery_base', order: 'XYZ', axes: []
    }));

    // 1. Concrete Foundation Pad & Steel Skid Rails
    const concretePad = markNamedPart(makeMesh(
        'pj_concrete_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.032 * S, 2, 2.45)),
        matConcrete
    ));
    concretePad.position.set(0, L.padH * 0.5, 0.04 * S);
    chassisPivot.add(concretePad);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.skidH, L.skidD, 0.02 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`pj_skid_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matDarkIron);
        rail.position.set(sgn * (L.skidW * 0.5 - 0.07 * S), L.padH + L.skidH * 0.5 - 0.01 * S, -0.14 * S);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const tieGeo = makeRoundedBox(L.skidW - 0.10 * S, 0.09 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    for (const [idx, zPos] of [-1.22 * S, -0.58 * S, 0.14 * S, 0.88 * S].entries()) {
        const tie = makeMesh(`pj_skid_tie_${idx + 1}`, tieGeo, matDarkIron);
        tie.position.set(0, L.padH + 0.05 * S, zPos);
        chassisPivot.add(tie);
    }
    tieGeo.dispose();

    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`pj_pad_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
            bolt.position.set(sx * (L.padW * 0.44), L.padH - 0.004 * S, 0.04 * S + sz * (L.padD * 0.45));
            chassisPivot.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Samson Post (A-Frame Tripod) & Saddle Bearing Cap
    const samsonTop = [0, L.saddleY - 0.06 * S, L.samsonZ];
    const legAnchors = [
        { tag: 'fl', pos: [0.39 * S, L.skidTopY - 0.02 * S, L.samsonZ + 0.44 * S] },
        { tag: 'fr', pos: [-0.39 * S, L.skidTopY - 0.02 * S, L.samsonZ + 0.44 * S] },
        { tag: 'bl', pos: [0.39 * S, L.skidTopY - 0.02 * S, L.samsonZ - 0.42 * S] },
        { tag: 'br', pos: [-0.39 * S, L.skidTopY - 0.02 * S, L.samsonZ - 0.42 * S] }
    ];
    for (const leg of legAnchors) {
        const topTarget = [leg.pos[0] * 0.30, samsonTop[1], leg.pos[2] * 0.14 + L.samsonZ * 0.86];
        makeStrutBetween(`pj_samson_leg_${leg.tag}`, leg.pos, topTarget, [0.058 * S, 0.044 * S], matFrame, { embed: 0.025 * S, radialSeg: 8, parent: chassisPivot });
    }
    makeStrutBetween('pj_samson_brace_f', [0.27 * S, 1.08 * S, L.samsonZ + 0.25 * S], [-0.27 * S, 1.08 * S, L.samsonZ + 0.25 * S], 0.03 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
    makeStrutBetween('pj_samson_brace_b', [0.27 * S, 1.08 * S, L.samsonZ - 0.24 * S], [-0.27 * S, 1.08 * S, L.samsonZ - 0.24 * S], 0.03 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
    makeStrutBetween('pj_samson_brace_l', [0.27 * S, 1.08 * S, L.samsonZ + 0.25 * S], [0.27 * S, 1.08 * S, L.samsonZ - 0.24 * S], 0.028 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
    makeStrutBetween('pj_samson_brace_r', [-0.27 * S, 1.08 * S, L.samsonZ + 0.25 * S], [-0.27 * S, 1.08 * S, L.samsonZ - 0.24 * S], 0.028 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });

    const saddleCap = markNamedPart(makeMesh(
        'pj_saddle_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.34 * S, 0.026 * S, 2, 2.5)),
        matDarkIron
    ));
    saddleCap.position.set(0, L.saddleY - 0.06 * S, L.samsonZ);
    chassisPivot.add(saddleCap);

    const saddlePinGeo = makeLatheProfile([[0, -0.26 * S], [0.055 * S, -0.26 * S], [0.055 * S, 0.26 * S], [0, 0.26 * S]], 12);
    saddlePinGeo.rotateZ(-Math.PI * 0.5);
    const saddlePin = makeMesh('pj_saddle_pin', saddlePinGeo, matSteel);
    saddlePin.position.set(0, L.saddleY, L.samsonZ);
    chassisPivot.add(saddlePin);
    saddlePinGeo.dispose();

    // 3. Gearbox Pedestal, Reducer Housing & Rotary Counterweight Crank (gear_pivot)
    const gearboxPedestal = markNamedPart(makeMesh(
        'pj_gearbox_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.38 * S, 0.68 * S, 0.028 * S, 2, 2.45)),
        matDarkIron
    ));
    gearboxPedestal.position.set(0, L.skidTopY + 0.18 * S, L.crankZ);
    chassisPivot.add(gearboxPedestal);

    const gearboxHousing = markNamedPart(makeMesh(
        'pj_gearbox_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.54 * S, 0.58 * S, 0.036 * S, 2, 2.5)),
        matFrame
    ));
    gearboxHousing.position.set(0, L.crankY - 0.02 * S, L.crankZ);
    chassisPivot.add(gearboxHousing);

    mountSurfaceDecal('pj_gearbox_stencil_l', gearboxHousing, matStencil, [0.42 * S, 0.22 * S], {
        face: '+x', offsetUV: [0, 0.03 * S], surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', chassisPivot, [0, L.crankY, L.crankZ], {
        role: 'crank_drive', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crankShaftGeo = makeLatheProfile([[0, -0.52 * S], [0.068 * S, -0.52 * S], [0.068 * S, 0.52 * S], [0, 0.52 * S]], 12);
    crankShaftGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('pj_crank_axle', crankShaftGeo, matSteel));
    crankShaftGeo.dispose();

    const crankArmPts = [
        [-L.rCrank, -0.14 * S],
        [L.rCrank, -0.14 * S],
        [L.rCrank, 0.14 * S],
        [-L.rCrank, 0.14 * S]
    ];
    const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crankArmPts, 0.095 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const weightPts = [];
    for (let i = 0; i <= 8; i++) {
        const a = -0.52 + (i / 8) * 1.04;
        weightPts.push([Math.cos(a) * (L.rCrank + 0.06 * S), Math.sin(a) * (L.rCrank + 0.06 * S)]);
    }
    for (let i = 8; i >= 0; i--) {
        const a = -0.46 + (i / 8) * 0.92;
        weightPts.push([Math.cos(a) * (L.rCrank * 0.52), Math.sin(a) * (L.rCrank * 0.52)]);
    }
    const weightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(weightPts, 0.13 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeMesh(`pj_crank_arm_${tag}`, crankArmGeo, matCrank);
        arm.position.set(sgn * L.crankSideX, 0, 0);
        gearPivot.add(arm);

        const cwFront = makeMesh(`pj_counterweight_f_${tag}`, weightGeo, matCrank);
        cwFront.position.set(sgn * L.crankSideX, 0, 0);
        const cwBack = makeMesh(`pj_counterweight_b_${tag}`, weightGeo, matCrank);
        cwBack.position.set(sgn * L.crankSideX, 0, 0);
        cwBack.rotation.x = Math.PI;
        gearPivot.add(cwFront, cwBack);
    }
    crankArmGeo.dispose();
    weightGeo.dispose();

    // 4. Electric Prime Mover, Belt Guard & Spinning Pulley (rotor_pivot)
    const motorHousing = markNamedPart(makeMesh(
        'pj_motor_housing',
        makeLatheProfile([
            [0, -0.24 * S], [0.16 * S, -0.24 * S], [0.18 * S, -0.20 * S],
            [0.18 * S, 0.20 * S], [0.16 * S, 0.24 * S], [0, 0.24 * S]
        ], 16),
        matDarkIron
    ));
    motorHousing.rotation.z = -Math.PI * 0.5;
    motorHousing.position.set(-0.04 * S, L.motorY, L.motorZ);
    chassisPivot.add(motorHousing);

    const motorBase = makeMesh('pj_motor_base', makeRoundedBox(0.46 * S, 0.14 * S, 0.36 * S, 0.018 * S, 1, 2.5), matTrim);
    motorBase.position.set(-0.04 * S, L.skidTopY + 0.06 * S, L.motorZ);
    chassisPivot.add(motorBase);

    const finGeo = makeRoundedBox(0.38 * S, 0.022 * S, 0.045 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const ang = -0.75 + f * 0.5;
        const fin = makeMesh(`pj_motor_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(-0.04 * S, L.motorY + Math.cos(ang) * 0.185 * S, L.motorZ - Math.sin(ang) * 0.185 * S);
        fin.rotation.x = ang;
        chassisPivot.add(fin);
    }
    finGeo.dispose();

    const beltGuard = markNamedPart(makeMesh(
        'pj_belt_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.36 * S, 0.58 * S, 0.024 * S, 2, 2.5)),
        matTrim
    ));
    beltGuard.position.set(L.motorBeltX - 0.08 * S, (L.motorY + L.crankY) * 0.5 - 0.04 * S, (L.motorZ + L.crankZ) * 0.5);
    beltGuard.rotation.x = -0.36;
    chassisPivot.add(beltGuard);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [L.motorBeltX, L.motorY, L.motorZ], {
        role: 'motor_flywheel', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pulleyGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rPulley, -0.045 * S], [L.rPulley, -0.02 * S],
        [L.rPulley * 0.86, 0], [L.rPulley, 0.02 * S], [L.rPulley, 0.045 * S], [0, 0.045 * S]
    ], 16);
    pulleyGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('pj_motor_pulley', pulleyGeo, matCrank));
    pulleyGeo.dispose();

    // 5. Rocking Walking Beam & Horsehead (beam_pivot -> beam_offset)
    const beamPivot = markNamedPart(mountPivotAtLocal('beam_pivot', chassisPivot, [0, L.saddleY, L.samsonZ], {
        role: 'walking_beam', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-18, 18] },
        idleMotion: { swayAmpDeg: 12, swayHz: 0.24 }
    }));
    const beamOffset = makeOffsetGroup(beamPivot, 'beam_offset', { rot: [beamTiltRad, 0, 0] });

    const beamTotalLen = L.beamFrontLen + L.beamRearLen - 0.14 * S;
    const beamCenterZ = (L.beamFrontLen - L.beamRearLen) * 0.5 - 0.06 * S;
    const walkingBeam = markNamedPart(makeMesh(
        'pj_walking_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, beamTotalLen, 0.026 * S, 2, 2.5)),
        matFrame
    ));
    walkingBeam.position.set(0, 0.08 * S, beamCenterZ);
    beamOffset.add(walkingBeam);

    const flangeGeo = makeRoundedBox(0.28 * S, 0.045 * S, beamTotalLen * 0.94, 0.01 * S, 1, 2.5);
    const topFlange = makeMesh('pj_beam_flange_top', flangeGeo, matTrim);
    topFlange.position.set(0, 0.21 * S, beamCenterZ);
    const botFlange = makeMesh('pj_beam_flange_bot', flangeGeo, matTrim);
    botFlange.position.set(0, -0.045 * S, beamCenterZ);
    beamOffset.add(topFlange, botFlange);
    flangeGeo.dispose();

    const hhPts = [];
    const rHH = L.beamFrontLen;
    for (let i = 0; i <= 10; i++) {
        const a = -0.42 + (i / 10) * 0.84;
        hhPts.push([Math.cos(a) * rHH, Math.sin(a) * rHH]);
    }
    hhPts.push([rHH - 0.34 * S, 0.16 * S]);
    hhPts.push([rHH - 0.42 * S, 0.04 * S]);
    hhPts.push([rHH - 0.32 * S, -0.18 * S]);
    const hhGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hhPts, 0.28 * S, 0.02 * S, { axis: 'x', bevelSegments: 2 }));
    const horsehead = markNamedPart(makeMesh('pj_horsehead', hhGeo, matTrim));
    horsehead.position.set(0, 0, 0);
    beamOffset.add(horsehead);
    hhGeo.dispose();

    const cheekGeo = makeRoundedBox(0.032 * S, 0.36 * S, 0.22 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`pj_horsehead_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.148 * S, 0.02 * S, rHH - 0.20 * S);
        beamOffset.add(cheek);
    }
    cheekGeo.dispose();

    const equalizerBar = markNamedPart(makeMesh(
        'pj_equalizer_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pitmanX * 2 + 0.18 * S, 0.12 * S, 0.16 * S, 0.02 * S, 2, 2.5)),
        matDarkIron
    ));
    equalizerBar.position.set(0, -0.02 * S, -L.beamRearLen);
    beamOffset.add(equalizerBar);

    // 6. Coupled Telescoping Pitman Actuators (look_at_pair)
    animGroup.updateMatrixWorld(true);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `pitman_${tag}`,
            chassisPivot,
            [sgn * L.pitmanX, L.crankY + 0.14 * S, L.crankZ],
            beamOffset,
            [sgn * L.pitmanX, -0.04 * S, -L.beamRearLen],
            [0.044 * S, 0.026 * S],
            { cylinder: matDarkIron, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 0.45 }
        );
    }

    // 7. Wellhead Stuffing Box, Polished Rod, Bridle Cables & Flowline Manifold
    const wellheadGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.08 * S], [0.14 * S, 0.10 * S],
        [0.14 * S, 0.26 * S], [0.18 * S, 0.28 * S], [0.18 * S, 0.34 * S],
        [0.10 * S, 0.36 * S], [0.10 * S, 0.56 * S], [0.065 * S, 0.62 * S], [0, 0.62 * S]
    ], 16);
    const wellhead = markNamedPart(makeMesh('pj_wellhead_tree', wellheadGeo, matDarkIron));
    wellhead.position.set(0, L.padH - 0.01 * S, L.wellZ);
    chassisPivot.add(wellhead);
    wellheadGeo.dispose();

    const carrierY = L.saddleY - 0.54 * S - rHH * Math.sin(beamTiltRad) * 0.72;
    const carrierBar = markNamedPart(makeMesh(
        'pj_carrier_bar',
        makeRoundedBox(0.24 * S, 0.065 * S, 0.085 * S, 0.014 * S, 1, 2.5),
        matFrame
    ));
    carrierBar.position.set(0, carrierY, L.wellZ);
    chassisPivot.add(carrierBar);

    makeStrutBetween('pj_polished_rod', [0, L.padH + 0.56 * S, L.wellZ], [0, carrierY, L.wellZ], L.rRod, matSteel, { embed: 0.03 * S, radialSeg: 10, parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `pj_bridle_cable_${tag}`,
            [sgn * 0.082 * S, carrierY, L.wellZ],
            [sgn * 0.082 * S, L.saddleY + 0.06 * S, L.wellZ - 0.03 * S],
            0.011 * S,
            matSteel,
            { embed: 0.025 * S, radialSeg: 6, parent: chassisPivot }
        );
    }

    // Asymmetric Right-Side (-X) Flowline Discharge Manifold + Circular Pressure Gauge
    const pipeRunGeo = makeTaperedTube([
        [-0.08 * S, L.padH + 0.24 * S, L.wellZ],
        [-0.44 * S, L.padH + 0.24 * S, L.wellZ],
        [-0.58 * S, L.padH + 0.24 * S, L.wellZ - 0.16 * S],
        [-0.78 * S, L.padH + 0.24 * S, L.wellZ - 0.16 * S]
    ], L.rWellPipe * 0.68, 14, 10);
    chassisPivot.add(markNamedPart(makeMesh('pj_flowline_pipe_r', pipeRunGeo, matSteel)));
    pipeRunGeo.dispose();

    const auxPipeGeo = makeTaperedTube([
        [0.08 * S, L.padH + 0.24 * S, L.wellZ],
        [0.52 * S, L.padH + 0.24 * S, L.wellZ],
        [0.74 * S, L.padH + 0.24 * S, L.wellZ - 0.12 * S]
    ], L.rWellPipe * 0.58, 12, 10);
    chassisPivot.add(makeMesh('pj_flowline_pipe_l', auxPipeGeo, matSteel));
    auxPipeGeo.dispose();

    const flangePortGeo = makeLatheProfile([
        [0.036 * S, 0], [0.11 * S, 0], [0.11 * S, 0.036 * S],
        [0.072 * S, 0.036 * S], [0.072 * S, 0.10 * S], [0.036 * S, 0.10 * S]
    ], 14);
    const portFlangeR = makeMesh('pj_port_flange_r', flangePortGeo, matDarkIron);
    portFlangeR.rotation.z = Math.PI * 0.5;
    portFlangeR.position.set(-0.76 * S, L.padH + 0.24 * S, L.wellZ - 0.16 * S);
    const portFlangeL = makeMesh('pj_port_flange_l', flangePortGeo, matDarkIron);
    portFlangeL.rotation.z = -Math.PI * 0.5;
    portFlangeL.position.set(0.72 * S, L.padH + 0.24 * S, L.wellZ - 0.12 * S);
    chassisPivot.add(portFlangeR, portFlangeL);
    flangePortGeo.dispose();

    const gaugeCaseGeo = makeLatheProfile([
        [0, 0], [0.03 * S, 0], [0.03 * S, 0.08 * S],
        [L.rGauge, 0.08 * S], [L.rGauge, 0.14 * S], [L.rGauge * 0.88, 0.145 * S], [0, 0.145 * S]
    ], 16);
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = markNamedPart(makeMesh('pj_pressure_gauge_case', gaugeCaseGeo, matDarkIron));
    gaugeCase.position.set(-0.44 * S, L.padH + 0.40 * S, L.wellZ - 0.04 * S);
    chassisPivot.add(gaugeCase);
    gaugeCaseGeo.dispose();

    makeStrutBetween('pj_gauge_stem', [-0.44 * S, L.padH + 0.24 * S, L.wellZ], [-0.44 * S, L.padH + 0.36 * S, L.wellZ], 0.022 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
    mountSurfaceDecal('pj_pressure_gauge_dial', gaugeCase, matGauge, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // 8. Asymmetric Left-Side (+X) Control Cabinet, Conduit & Warning Beacon Mast
    const cabinet = markNamedPart(makeMesh(
        'pj_control_cabinet',
        makeRecessedPanel(0.32 * S, 0.64 * S, 0.42 * S, 0.036 * S, 0.026 * S, 0.012 * S, { upAxis: '+x' }),
        matFrame
    ));
    cabinet.position.set(L.cabX, L.padH + 0.56 * S, L.cabZ);
    chassisPivot.add(cabinet);

    const cabStand = makeMesh('pj_cabinet_stand', makeRoundedBox(0.24 * S, 0.28 * S, 0.30 * S, 0.018 * S, 1, 2.5), matDarkIron);
    cabStand.position.set(L.cabX, L.padH + 0.13 * S, L.cabZ);
    chassisPivot.add(cabStand);

    const conduitGeo = makeTaperedTube([
        [L.cabX - 0.08 * S, L.padH + 0.28 * S, L.cabZ - 0.16 * S],
        [L.cabX - 0.08 * S, L.padH + 0.28 * S, L.motorZ],
        [0.16 * S, L.motorY - 0.08 * S, L.motorZ]
    ], 0.024 * S, 12, 8);
    chassisPivot.add(makeMesh('pj_power_conduit', conduitGeo, matDarkIron));
    conduitGeo.dispose();

    makeStrutBetween('pj_beacon_mast', [L.cabX, L.padH + 0.86 * S, L.cabZ], [L.cabX, L.padH + 1.38 * S, L.cabZ], 0.022 * S, matDarkIron, { embed: 0.03 * S, radialSeg: 8, parent: chassisPivot });
    const beaconBase = makeMesh('pj_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.052 * S, 0.052 * S], [0, 0.052 * S]], 12), matDarkIron);
    beaconBase.position.set(L.cabX, L.padH + 1.36 * S, L.cabZ);
    const beaconDome = markNamedPart(makeMesh('pj_warning_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matBeacon, false));
    beaconDome.position.set(L.cabX, L.padH + 1.43 * S, L.cabZ);
    chassisPivot.add(beaconBase, beaconDome);

    const statusLed = makeMesh('pj_cabinet_led', new THREE.SphereGeometry(0.022 * S, 8, 6), matBeacon, false);
    statusLed.position.set(L.cabX + 0.155 * S, L.padH + 0.72 * S, L.cabZ + 0.09 * S);
    chassisPivot.add(statusLed);

    // 9. Structure Knob: Safety Cage Guard Rails & Side Inspection Ladder
    if (hasSafetyCage) {
        const railX = L.padW * 0.45;
        const railZFront = L.crankZ + L.rCrank + 0.20 * S;
        const railZBack = L.crankZ - L.rCrank - 0.22 * S;
        const railTopY = L.padH + 0.78 * S;
        const railMidY = L.padH + 0.42 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`pj_guard_post_f_${tag}`, [sgn * railX, L.padH - 0.01 * S, railZFront], [sgn * railX, railTopY, railZFront], 0.022 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
            makeStrutBetween(`pj_guard_post_b_${tag}`, [sgn * railX, L.padH - 0.01 * S, railZBack], [sgn * railX, railTopY, railZBack], 0.022 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
            makeStrutBetween(`pj_guard_top_${tag}`, [sgn * railX, railTopY, railZFront], [sgn * railX, railTopY, railZBack], 0.02 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
            makeStrutBetween(`pj_guard_mid_${tag}`, [sgn * railX, railMidY, railZFront], [sgn * railX, railMidY, railZBack], 0.016 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
        }
        makeStrutBetween('pj_guard_back_top', [-railX, railTopY, railZBack], [railX, railTopY, railZBack], 0.02 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween('pj_guard_back_mid', [-railX, railMidY, railZBack], [railX, railMidY, railZBack], 0.016 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });

        const ladX = -0.52 * S;
        const ladBotZ = L.samsonZ + 0.14 * S;
        const ladTopX = -0.24 * S;
        const ladTopY = L.saddleY - 0.12 * S;
        for (const [idx, zOff] of [-0.14 * S, 0.14 * S].entries()) {
            makeStrutBetween(`pj_ladder_rail_${idx + 1}`, [ladX, L.padH - 0.01 * S, ladBotZ + zOff], [ladTopX, ladTopY, ladBotZ + zOff], 0.018 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
        }
        for (let r = 0; r < 6; r++) {
            const t = (r + 0.6) / 6.4;
            const rx = THREE.MathUtils.lerp(ladX, ladTopX, t);
            const ry = THREE.MathUtils.lerp(L.padH, ladTopY, t);
            makeStrutBetween(`pj_ladder_rung_${r + 1}`, [rx, ry, ladBotZ - 0.14 * S], [rx, ry, ladBotZ + 0.14 * S], 0.013 * S, matSteel, { embed: 0.016 * S, radialSeg: 6, parent: chassisPivot });
        }
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', chassisPivot, [-0.82 * S, L.padH + 0.24 * S, L.wellZ - 0.16 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [0.78 * S, L.padH + 0.24 * S, L.wellZ - 0.12 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([concretePad, gearboxPedestal, wellhead], { name: 'col_pumpjack_base', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider([gearboxHousing, gearPivot, motorHousing], { name: 'col_pumpjack_drive', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider([saddleCap, walkingBeam, horsehead], { name: 'col_pumpjack_beam', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });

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