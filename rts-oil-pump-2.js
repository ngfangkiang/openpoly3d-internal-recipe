// Asset: rts_oil_pump | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS Nodding-Donkey Oil Pumpjack with Rotary Flywheel, Articulated Walking Beam, Pitman Pistons, Telemetry Kiosk & Crude Tank

export const meta = {
    id: 'rts_oil_pump',
    name: 'RTS Oil Pump',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_extractor', 'rotary_machinery', 'pipe_ports', 'night_beacon'],
    sceneTags: ['rts', 'oil_pump', 'pumpjack', 'derrick', 'extractor', 'industrial', 'base_building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_yellow', options: ['industrial_yellow', 'tactical_olive', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beamLength: { type: 'number', group: 'proportion', default: 2.5, min: 2.1, max: 2.9, step: 0.2 },
        hasStorageTank: { type: 'boolean', group: 'structure', default: true },
        hasPerimeterGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Yellow Rig', values: { colorway: 'industrial_yellow', accentColor: '', beamLength: 2.5, hasStorageTank: true, hasPerimeterGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Well', values: { colorway: 'tactical_olive', accentColor: '', beamLength: 2.1, hasStorageTank: false, hasPerimeterGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Syndicate Derrick', values: { colorway: 'crimson_syndicate', accentColor: '', beamLength: 2.9, hasStorageTank: true, hasPerimeterGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Extractor', values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', beamLength: 2.5, hasStorageTank: true, hasPerimeterGuard: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Bare Pumpjack', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', beamLength: 2.7, hasStorageTank: false, hasPerimeterGuard: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_oil_refinery', 'rts_power_generator', 'rts_fuel_silo', 'rts_radar_outpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_yellow', 'tactical_olive', 'crimson_syndicate'], 'industrial_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beamLength = clamp(options.beamLength, 2.1, 2.9, 2.5);
    const hasStorageTank = options.hasStorageTank !== undefined ? Boolean(options.hasStorageTank) : true;
    const hasPerimeterGuard = options.hasPerimeterGuard !== undefined ? Boolean(options.hasPerimeterGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, beamLength, hasStorageTank, hasPerimeterGuard, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_yellow: { primary: '#E2A92C', tank: '#C8CFD8', iron: '#353C46', concrete: '#78808A', steel: '#B8C4D0', glow: '#FF9E2C' },
        tactical_olive: { primary: '#557048', tank: '#9EA89C', iron: '#30363C', concrete: '#72787E', steel: '#AEB8C2', glow: '#00E5FF' },
        crimson_syndicate: { primary: '#C43844', tank: '#484F5A', iron: '#2A2F38', concrete: '#6A707A', steel: '#C6CED8', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const beamScaled = beamLength * S;
    const L = strictLayout({
        S,
        padW: 4.30 * S,
        padH: 0.26 * S,
        padD: (beamLength + 1.50) * S,
        skidW: 1.32 * S,
        skidH: 0.16 * S,
        skidD: (beamLength + 0.72) * S,
        saddleY: 2.52 * S,
        saddleZ: 0.14 * S,
        beamLen: beamScaled,
        beamFrontZ: 0.14 * S + beamScaled * 0.46,
        beamRearZ: 0.14 * S - beamScaled * 0.54,
        wellZ: 0.14 * S + beamScaled * 0.46 + 0.24 * S,
        crankY: 1.06 * S,
        crankZ: 0.14 * S - beamScaled * 0.44,
        rGear: 0.54 * S,
        rTank: 0.58 * S,
        tankX: -1.36 * S,
        tankZ: -0.22 * S,
        tankH: 1.92 * S,
        kioskX: 1.44 * S,
        kioskZ: 0.22 * S,
        kioskW: 0.86 * S,
        kioskH: 1.38 * S,
        kioskD: 0.78 * S,
        rPipe: 0.085 * S
    });

    const matConcrete = makeMat('mat_oil_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matRubber = makeMat('mat_oil_rubber', 'secondary_trim', { color: '#242830', roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matPrimary = makeMat('mat_oil_primary', 'primary_surface', { color: pal.primary, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matTank = makeMat('mat_oil_tank', 'secondary_trim', { color: pal.tank, roughness: 0.46, metalness: 0.24, microKind: 'panel_lines' });
    const matIron = makeMat('mat_oil_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matSteel = makeMat('mat_oil_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matFlywheel = makeMat('mat_oil_flywheel', 'metal_hardware', { color: pal.primary, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_oil_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matGlow = makeMat('mat_oil_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oil_primary) matByName.mat_oil_primary.color.set(p.primary);
        if (matByName.mat_oil_flywheel) matByName.mat_oil_flywheel.color.set(p.primary);
        if (matByName.mat_oil_tank) matByName.mat_oil_tank.color.set(p.tank);
        if (matByName.mat_oil_iron) matByName.mat_oil_iron.color.set(p.iron);
        if (matByName.mat_oil_concrete) matByName.mat_oil_concrete.color.set(p.concrete);
        if (matByName.mat_oil_steel) matByName.mat_oil_steel.color.set(p.steel);
        if (matByName.mat_oil_beacon) {
            matByName.mat_oil_beacon.color.set(g);
            setDayEmissive(matByName.mat_oil_beacon, g, 0.28);
            setNightEmissive(matByName.mat_oil_beacon, g, 1.55);
        }
    });

    // 1. Foundation Plinth & Steel Pumpjack Skid
    const padMesh = markNamedPart(makeMesh('oil_concrete_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.08 * S, 2, 2.45), matConcrete));
    padMesh.position.set(0, L.padH * 0.5, 0);
    animGroup.add(padMesh);

    const apronMesh = makeMesh('oil_pad_apron', makeRoundedBox(L.padW - 0.18 * S, 0.05 * S, L.padD - 0.18 * S, 0.02 * S, 1, 2.5), matRubber);
    apronMesh.position.set(0, L.padH + 0.02 * S, 0);
    animGroup.add(apronMesh);

    const deckY = L.padH + 0.04 * S;
    const skidBase = markNamedPart(makeMesh('pump_steel_skid', bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.03 * S, 2, 2.55)), matIron));
    skidBase.position.set(0, deckY + L.skidH * 0.5 - 0.01 * S, 0.04 * S);
    animGroup.add(skidBase);

    const skidTopY = deckY + L.skidH - 0.01 * S;
    const skidRailGeo = makeRoundedBox(0.14 * S, 0.12 * S, L.skidD - 0.16 * S, 0.02 * S, 1, 2.55);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`pump_skid_rail_${sx > 0 ? 'l' : 'r'}`, skidRailGeo, matPrimary);
        rail.position.set(sx * (L.skidW * 0.42), skidTopY + 0.05 * S, 0.04 * S);
        animGroup.add(rail);
    }
    skidRailGeo.dispose();

    // 2. Front Wellhead Stuffing Box & Christmas Tree Valve
    const wellBase = markNamedPart(makeMesh('wellhead_base', makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.08 * S], [0.24 * S, 0.12 * S],
        [0.24 * S, 0.34 * S], [0.28 * S, 0.36 * S], [0.28 * S, 0.42 * S],
        [0.16 * S, 0.44 * S], [0.16 * S, 0.72 * S], [0.20 * S, 0.75 * S], [0.20 * S, 0.82 * S], [0, 0.82 * S]
    ], 14), matIron));
    wellBase.position.set(0, skidTopY - 0.02 * S, L.wellZ);
    animGroup.add(wellBase);

    const stuffingCap = makeMesh('wellhead_stuffing_cap', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.14 * S], [0.09 * S, 0.22 * S], [0, 0.22 * S]
    ], 12), matPrimary);
    stuffingCap.position.set(0, skidTopY + 0.78 * S, L.wellZ);
    animGroup.add(stuffingCap);

    const polishedRod = markNamedPart(makeMesh('wellhead_polished_rod', makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, L.saddleY - skidTopY - 0.56 * S], [0, L.saddleY - skidTopY - 0.56 * S]
    ], 10), matSteel));
    polishedRod.position.set(0, skidTopY + 0.90 * S, L.wellZ);
    animGroup.add(polishedRod);

    const frontFlange = makeMesh('pipe_port_a_flange', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.11 * S, 0.05 * S], [0.11 * S, 0.42 * S], [0, 0.42 * S]
    ], 12), matIron);
    frontFlange.rotation.x = Math.PI * 0.5;
    frontFlange.position.set(0, skidTopY + 0.34 * S, L.wellZ + 0.46 * S);
    animGroup.add(frontFlange);

    // Rotary Valve Wheel on Wellhead Side Manifold
    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0.30 * S, skidTopY + 0.52 * S, L.wellZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const valveStem = makeMesh('wellhead_valve_stem', makeLatheProfile([[0, -0.16 * S], [0.032 * S, -0.16 * S], [0.032 * S, 0.04 * S], [0, 0.04 * S]], 8), matSteel);
    valvePivot.add(valveStem);
    const valveRimGeo = new THREE.TorusGeometry(0.14 * S, 0.022 * S, 8, 16);
    valveRimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('wellhead_valve_rim', valveRimGeo, matBrass));
    valveRimGeo.dispose();
    const valveSpokeGeo = makeRoundedBox(0.26 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const vSpoke1 = makeMesh('wellhead_valve_spoke_1', valveSpokeGeo, matIron);
    const vSpoke2 = makeMesh('wellhead_valve_spoke_2', valveSpokeGeo, matIron);
    vSpoke2.rotation.y = Math.PI * 0.5;
    valvePivot.add(vSpoke1, vSpoke2);
    valveSpokeGeo.dispose();

    // 3. Samson Post A-Frame Tower (4 Angled Legs + Cross Braces + Saddle Bearing Block)
    const samsonTopY = L.saddleY - 0.14 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(`samson_leg_front_${sx > 0 ? 'l' : 'r'}`, [sx * 0.44 * S, skidTopY, L.saddleZ + 0.52 * S], [sx * 0.22 * S, samsonTopY, L.saddleZ], 0.072 * S, matPrimary, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`samson_leg_rear_${sx > 0 ? 'l' : 'r'}`, [sx * 0.44 * S, skidTopY, L.saddleZ - 0.52 * S], [sx * 0.22 * S, samsonTopY, L.saddleZ], 0.072 * S, matPrimary, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`samson_cross_mid_${sx > 0 ? 'l' : 'r'}`, [sx * 0.34 * S, skidTopY + 0.92 * S, L.saddleZ + 0.28 * S], [sx * 0.34 * S, skidTopY + 0.92 * S, L.saddleZ - 0.28 * S], 0.044 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }
    makeStrutBetween('samson_tie_front', [-0.36 * S, skidTopY + 0.92 * S, L.saddleZ + 0.28 * S], [0.36 * S, skidTopY + 0.92 * S, L.saddleZ + 0.28 * S], 0.044 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('samson_tie_rear', [-0.36 * S, skidTopY + 0.92 * S, L.saddleZ - 0.28 * S], [0.36 * S, skidTopY + 0.92 * S, L.saddleZ - 0.28 * S], 0.044 * S, matIron, { parent: animGroup, embed: 0.03 * S });

    const saddleCap = markNamedPart(makeMesh('samson_saddle_bearing', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.26 * S, 0.42 * S, 0.04 * S, 2, 2.5)), matIron));
    saddleCap.position.set(0, L.saddleY - 0.10 * S, L.saddleZ);
    animGroup.add(saddleCap);

    // 4. Rear Gearbox Housing, Electric Drive Motor & Rotary Crank Flywheel (`gear_pivot`)
    const gearboxHousing = markNamedPart(makeMesh('pump_gearbox_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.86 * S, 0.84 * S, 0.05 * S, 2, 2.5)), matIron));
    gearboxHousing.position.set(0, skidTopY + 0.42 * S, L.crankZ);
    animGroup.add(gearboxHousing);

    const motorBody = markNamedPart(makeMesh('pump_drive_motor', makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.26 * S, 0.05 * S], [0.26 * S, 0.46 * S], [0.22 * S, 0.52 * S], [0, 0.52 * S]
    ], 14), matPrimary));
    motorBody.rotation.x = -Math.PI * 0.5;
    motorBody.position.set(0, skidTopY + 0.34 * S, L.crankZ - 0.40 * S);
    animGroup.add(motorBody);

    const finGeo = makeRoundedBox(0.56 * S, 0.03 * S, 0.34 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`motor_cooling_fin_${i + 1}`, finGeo, matIron);
        fin.position.set(0, skidTopY + 0.20 * S + i * 0.095 * S, L.crankZ - 0.64 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const exhaustPipe = makeMesh('motor_exhaust_stack', makeTaperedTube([
        [0.24 * S, skidTopY + 0.54 * S, L.crankZ - 0.38 * S],
        [0.34 * S, skidTopY + 0.82 * S, L.crankZ - 0.54 * S],
        [0.34 * S, skidTopY + 1.48 * S, L.crankZ - 0.54 * S]
    ], [0.055 * S, 0.052 * S, 0.048 * S], 12, 10, { capEnds: true }), matIron);
    animGroup.add(exhaustPipe);

    const rearFlange = makeMesh('pipe_port_b_flange', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.11 * S, 0.05 * S], [0.11 * S, 0.32 * S], [0, 0.32 * S]
    ], 12), matIron);
    rearFlange.rotation.x = -Math.PI * 0.5;
    rearFlange.position.set(-0.22 * S, skidTopY + 0.32 * S, L.crankZ - 0.82 * S);
    animGroup.add(rearFlange);

    // Rotary Crank & Balanced Flywheel Cogs (`gear_pivot`, X-axis spin, radial_x AO, centered at [0,0,0])
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.crankY, L.crankZ], {
        role: 'crank_flywheel', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const axleGeo = makeLatheProfile([[0, -0.58 * S], [0.09 * S, -0.58 * S], [0.09 * S, 0.58 * S], [0, 0.58 * S]], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('crank_main_axle', axleGeo, matSteel));
    axleGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.45), 0.11 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 }));
    const weightBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, L.rGear * 1.48, 0.03 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const cog = makeMesh(`crank_flywheel_${sx > 0 ? 'l' : 'r'}`, cogGeo, matFlywheel);
        cog.position.set(sx * 0.48 * S, 0, 0);
        const bar = makeMesh(`crank_counterweight_${sx > 0 ? 'l' : 'r'}`, weightBarGeo, matIron);
        bar.position.set(sx * 0.55 * S, 0, 0);
        gearPivot.add(cog, bar);
    }
    cogGeo.dispose();
    weightBarGeo.dispose();

    // 5. Articulated Walking Beam & Sculpted Horsehead (`beam_rock_pivot`)
    const beamPivot = markNamedPart(mountPivotAtLocal('beam_rock_pivot', animGroup, [0, L.saddleY, L.saddleZ], {
        role: 'pump_walking_beam', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-16, 16] },
        idleMotion: { swayAmpDeg: 12, swayHz: 0.45 }
    }));

    const beamCenterZ = (L.beamFrontZ + L.beamRearZ) * 0.5 - L.saddleZ;
    const beamWeb = markNamedPart(makeMesh('walking_beam_body', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, L.beamLen, 0.04 * S, 2, 2.5)), matPrimary));
    beamWeb.position.set(0, 0.08 * S, beamCenterZ);
    beamPivot.add(beamWeb);

    const beamCapTop = makeMesh('walking_beam_top_flange', makeRoundedBox(0.38 * S, 0.08 * S, L.beamLen + 0.04 * S, 0.02 * S, 1, 2.5), matIron);
    beamCapTop.position.set(0, 0.26 * S, beamCenterZ);
    const beamCapBot = makeMesh('walking_beam_bot_flange', makeRoundedBox(0.36 * S, 0.07 * S, L.beamLen - 0.06 * S, 0.02 * S, 1, 2.5), matIron);
    beamCapBot.position.set(0, -0.09 * S, beamCenterZ);
    beamPivot.add(beamCapTop, beamCapBot);

    const beamHub = makeMesh('walking_beam_saddle_hub', makeRoundedBox(0.46 * S, 0.28 * S, 0.44 * S, 0.04 * S, 2, 2.5), matSteel);
    beamHub.position.set(0, 0.02 * S, 0);
    beamPivot.add(beamHub);

    // Sculpted Nodding Horsehead at front (+Z) of Walking Beam (axis: 'x' maps 2D (u,v) -> (+Z, +Y))
    const hhPts = [
        [-0.14 * S, 0.22 * S],
        [0.14 * S, 0.46 * S],
        [0.32 * S, 0.34 * S],
        [0.38 * S, 0.06 * S],
        [0.34 * S, -0.26 * S],
        [0.24 * S, -0.46 * S],
        [0.06 * S, -0.42 * S],
        [0.02 * S, -0.14 * S],
        [-0.14 * S, -0.08 * S]
    ];
    const horseheadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hhPts, 0.34 * S, 0.032 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const horsehead = markNamedPart(makeMesh('pump_horsehead', horseheadGeo, matPrimary));
    horsehead.position.set(0, 0.06 * S, L.beamFrontZ - L.saddleZ);
    beamPivot.add(horsehead);
    horseheadGeo.dispose();

    const bridleBar = makeMesh('horsehead_bridle_bar', makeRoundedBox(0.40 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5), matSteel);
    bridleBar.position.set(0, -0.34 * S, L.wellZ - L.saddleZ);
    beamPivot.add(bridleBar);

    const equalizerBar = makeMesh('walking_beam_equalizer', makeRoundedBox(0.92 * S, 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.5), matIron);
    equalizerBar.position.set(0, -0.06 * S, L.beamRearZ - L.saddleZ + 0.14 * S);
    beamPivot.add(equalizerBar);

    // Twin Coupled Pitman Telescoping Pistons bridging Gearbox Frame <-> Walking Beam Equalizer
    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `pitman_piston_${sx > 0 ? 'l' : 'r'}`,
            animGroup,
            [sx * 0.36 * S, L.crankY + 0.16 * S, L.crankZ],
            beamPivot,
            [sx * 0.36 * S, -0.08 * S, L.beamRearZ - L.saddleZ + 0.14 * S],
            [0.056 * S, 0.036 * S],
            { cylinder: matIron, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 0.55 }
        );
    }

    // 6. Left-Side (+X) Asymmetric RTS Field Control Kiosk & Status Beacon
    const kioskBaseY = deckY - 0.01 * S;
    const kioskBody = markNamedPart(makeMesh('rts_control_kiosk', bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW, L.kioskH, L.kioskD, 0.05 * S, 2, 2.5)), matIron));
    kioskBody.position.set(L.kioskX, kioskBaseY + L.kioskH * 0.5, L.kioskZ);
    animGroup.add(kioskBody);

    const kioskHood = makeMesh('kiosk_rain_hood', makeRoundedBox(L.kioskW + 0.12 * S, 0.10 * S, L.kioskD + 0.16 * S, 0.03 * S, 2, 2.45), matPrimary);
    kioskHood.position.set(L.kioskX, kioskBaseY + L.kioskH + 0.04 * S, L.kioskZ + 0.04 * S);
    kioskHood.rotation.x = 0.08;
    animGroup.add(kioskHood);

    const screenRecess = makeMesh('kiosk_screen_bezel', makeRecessedPanel(0.62 * S, 0.44 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.015 * S), matSteel);
    screenRecess.position.set(L.kioskX, kioskBaseY + L.kioskH * 0.66, L.kioskZ + L.kioskD * 0.5 + 0.02 * S);
    animGroup.add(screenRecess);

    const matScreenDecal = makeCanvasDecal('mat_oil_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('OIL-01', 36, 74, w - 72);
        const bars = [0.65, 0.82, 0.90, 0.72, 0.95, 0.86];
        for (let b = 0; b < bars.length; b++) {
            const bh = bars[b] * 92;
            ctx2d.fillStyle = b >= 4 ? glowHex : '#58D68D';
            ctx2d.fillRect(38 + b * 72, 212 - bh, 48, bh);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    mountSurfaceDecal('kiosk_telemetry_display', screenRecess, matScreenDecal, [0.48 * S, 0.30 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Circular Pressure Gauge on Kiosk Side / Front
    const gaugeBody = makeMesh('kiosk_pressure_gauge_body', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.06 * S], [0.115 * S, 0.08 * S], [0, 0.08 * S]
    ], 14), matBrass);
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(L.kioskX - 0.16 * S, kioskBaseY + L.kioskH * 0.28, L.kioskZ + L.kioskD * 0.5 - 0.01 * S);
    animGroup.add(gaugeBody);

    const matGaugeDecal = makeCanvasDecal('mat_oil_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2F4F8';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#242932';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#D9383A';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#242932';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.08 });
    mountSurfaceDecal('kiosk_pressure_dial_face', gaugeBody, matGaugeDecal, [0.20 * S, 0.20 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Status Beacon Dome on Kiosk Roof
    const beaconPedestal = makeMesh('kiosk_beacon_base', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.085 * S, 0.09 * S], [0, 0.09 * S]
    ], 10), matIron);
    beaconPedestal.position.set(L.kioskX + 0.18 * S, kioskBaseY + L.kioskH + 0.08 * S, L.kioskZ - 0.10 * S);
    const beaconDome = markNamedPart(makeMesh('kiosk_status_beacon', makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.082 * S, 0.09 * S], [0.056 * S, 0.15 * S], [0, 0.17 * S]
    ], 12), matGlow, false));
    beaconDome.position.set(L.kioskX + 0.18 * S, kioskBaseY + L.kioskH + 0.16 * S, L.kioskZ - 0.10 * S);
    animGroup.add(beaconPedestal, beaconDome);

    // Armored Power Conduit from Kiosk to Gearbox
    const powerConduit = makeMesh('kiosk_power_conduit', makeTaperedTube([
        [L.kioskX - L.kioskW * 0.48, kioskBaseY + 0.34 * S, L.kioskZ - 0.12 * S],
        [0.86 * S, skidTopY + 0.28 * S, L.crankZ + 0.14 * S],
        [0.34 * S, skidTopY + 0.38 * S, L.crankZ + 0.08 * S]
    ], 0.052 * S, 12, 8, { capEnds: true }), matRubber);
    animGroup.add(powerConduit);

    // Hazard Chevron Stencil on Gearbox Front
    const matHazardDecal = makeCanvasDecal('mat_oil_hazard_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5B22C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E222A';
        for (let x = -h; x < w + h; x += 96) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 48, h);
            ctx2d.lineTo(x + 48 + h, 0);
            ctx2d.lineTo(x + h, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(110, 44, w - 220, h - 88);
        ctx2d.fillStyle = '#F2F4F8';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CRUDE', w * 0.5, h * 0.64, w - 240);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('gearbox_hazard_plate', gearboxHousing, matHazardDecal, [0.56 * S, 0.20 * S], {
        face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Conditional Right-Side (-X) Crude Oil Storage Tank, Feeder Pipe & Access Ladder
    let tankBody = null;
    if (hasStorageTank) {
        const tankPlinth = makeMesh('oil_tank_plinth', makeLatheProfile([
            [0, 0], [L.rTank + 0.09 * S, 0], [L.rTank + 0.09 * S, 0.14 * S], [L.rTank + 0.04 * S, 0.18 * S], [0, 0.18 * S]
        ], 16), matIron);
        tankPlinth.position.set(L.tankX, deckY - 0.01 * S, L.tankZ);
        animGroup.add(tankPlinth);

        const tankBaseY = deckY + 0.14 * S;
        tankBody = markNamedPart(makeMesh('oil_storage_tank', makeLatheProfile([
            [0, 0], [L.rTank, 0], [L.rTank, L.tankH * 0.86],
            [L.rTank * 0.92, L.tankH * 0.94], [L.rTank * 0.62, L.tankH], [0, L.tankH]
        ], 18), matTank));
        tankBody.position.set(L.tankX, tankBaseY, L.tankZ);
        animGroup.add(tankBody);

        const bandGeo = new THREE.TorusGeometry(L.rTank + 0.018 * S, 0.028 * S, 8, 18);
        bandGeo.rotateX(Math.PI * 0.5);
        for (const frac of [0.24, 0.54, 0.82]) {
            const band = makeMesh(`oil_tank_band_${Math.round(frac * 100)}`, bandGeo, matPrimary);
            band.position.set(L.tankX, tankBaseY + L.tankH * frac, L.tankZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const tankHatch = makeMesh('oil_tank_top_hatch', makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.20 * S, 0.10 * S], [0.24 * S, 0.12 * S], [0.24 * S, 0.16 * S], [0, 0.16 * S]
        ], 12), matIron);
        tankHatch.position.set(L.tankX, tankBaseY + L.tankH - 0.02 * S, L.tankZ);
        animGroup.add(tankHatch);

        // Overhead Crude Feeder Pipe from Wellhead to Storage Tank
        const feedPipe = markNamedPart(makeMesh('oil_feeder_pipe', makeTaperedTube([
            [-0.14 * S, skidTopY + 0.44 * S, L.wellZ],
            [-0.78 * S, skidTopY + 0.44 * S, L.wellZ],
            [L.tankX, skidTopY + 0.44 * S, L.wellZ - 0.18 * S],
            [L.tankX, skidTopY + 0.44 * S, L.tankZ + L.rTank - 0.06 * S]
        ], L.rPipe, 16, 10, { capEnds: true }), matSteel));
        animGroup.add(feedPipe);

        // Access Ladder on Front-Outer Side of Tank
        const ladZ = L.tankZ + L.rTank + 0.06 * S;
        const ladTopY = tankBaseY + L.tankH * 0.86;
        for (const dx of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`tank_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [L.tankX + dx, deckY, ladZ], [L.tankX + dx, ladTopY, ladZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        for (let r = 0; r < 5; r++) {
            const ry = deckY + 0.28 * S + r * 0.32 * S;
            makeStrutBetween(`tank_ladder_rung_${r + 1}`, [L.tankX - 0.14 * S, ry, ladZ], [L.tankX + 0.14 * S, ry, ladZ], 0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        }
    }

    // 8. Conditional Perimeter Hazard Bollards, Guardrails & Telemetry Mast
    if (hasPerimeterGuard) {
        const bollardGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.08 * S], [0.072 * S, 0.09 * S], [0.072 * S, 0.48 * S], [0.046 * S, 0.54 * S], [0, 0.54 * S]
        ], 10);
        const bx = L.padW * 0.5 - 0.22 * S;
        const bz = L.padD * 0.5 - 0.22 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bollard = makeMesh(`hazard_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matPrimary);
                bollard.position.set(sx * bx, deckY - 0.01 * S, sz * bz);
                animGroup.add(bollard);
            }
        }
        bollardGeo.dispose();

        // Rear Safety Rail bridging Rear Bollards
        makeStrutBetween('rear_guardrail_top', [-bx, deckY + 0.42 * S, -bz], [bx, deckY + 0.42 * S, -bz], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('rear_guardrail_mid', [-bx, deckY + 0.22 * S, -bz], [bx, deckY + 0.22 * S, -bz], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        // Telemetry Comms Antenna Mast on Kiosk
        const mastBaseY = kioskBaseY + L.kioskH + 0.06 * S;
        const antennaMast = makeMesh('kiosk_telemetry_mast', makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.030 * S, 0.76 * S], [0.018 * S, 1.15 * S], [0, 1.18 * S]
        ], 8), matSteel);
        antennaMast.position.set(L.kioskX - 0.24 * S, mastBaseY, L.kioskZ - 0.20 * S);
        const dishMesh = makeMesh('kiosk_comms_dish', makeLatheProfile([
            [0, 0], [0.16 * S, 0.05 * S], [0.18 * S, 0.08 * S], [0.14 * S, 0.08 * S], [0, 0.03 * S]
        ], 12), matTank);
        dishMesh.position.set(L.kioskX - 0.24 * S, mastBaseY + 0.84 * S, L.kioskZ - 0.14 * S);
        dishMesh.rotation.x = Math.PI * 0.42;
        animGroup.add(antennaMast, dishMesh);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.padH, L.padD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.kioskX, kioskBaseY + L.kioskH + 0.12 * S, L.kioskZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [0, skidTopY + 0.34 * S, L.wellZ + 0.68 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.22 * S, skidTopY + 0.32 * S, L.crankZ - 0.98 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(padMesh, { name: 'col_oil_pad', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(gearboxHousing, { name: 'col_pump_drive', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(kioskBody, { name: 'col_control_kiosk', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (tankBody) {
        addAutoCollider(tankBody, { name: 'col_storage_tank', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    }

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