// Asset: item_scrapper_machine | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'item_scrapper_machine',
    name: 'Item Scrapper Machine',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'shredder_hopper'],
    sceneTags: ['scrapper', 'shredder', 'crusher', 'factory', 'machinery', 'industrial', 'recycling'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'rust_salvage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeTeeth: { type: 'number', group: 'proportion', default: 10, min: 8, max: 14, step: 2 },
        hasChuteAndBin: { type: 'boolean', group: 'structure', default: true },
        hasSafetyHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Scrapper',
            values: { colorway: 'hazard_yellow', accentColor: '', bladeTeeth: 10, hasChuteAndBin: true, hasSafetyHood: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Shredder',
            values: { colorway: 'factory_steel', accentColor: '', bladeTeeth: 8, hasChuteAndBin: false, hasSafetyHood: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Salvage Crusher',
            values: { colorway: 'rust_salvage', accentColor: '', bladeTeeth: 14, hasChuteAndBin: true, hasSafetyHood: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', bladeTeeth: 12, hasChuteAndBin: true, hasSafetyHood: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Hopper Steel Unit',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', bladeTeeth: 10, hasChuteAndBin: true, hasSafetyHood: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['industrial_conveyor_belt', 'scrap_compactor_press', 'overhead_gantry_crane', 'hydraulic_smelter_furnace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeFaceted, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'rust_salvage'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeTeeth = clampInt(options.bladeTeeth, 8, 14, 10);
    const hasChuteAndBin = options.hasChuteAndBin !== undefined ? Boolean(options.hasChuteAndBin) : true;
    const hasSafetyHood = options.hasSafetyHood !== undefined ? Boolean(options.hasSafetyHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeTeeth, hasChuteAndBin, hasSafetyHood, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#D99B26', trim: '#383F48', base: '#252932', blade: '#B8C4D0', brass: '#D4A24C', glow: '#FF9E2C', bin: '#4A5260' },
        factory_steel: { body: '#4E6B7C', trim: '#2E343D', base: '#22262E', blade: '#C6D1DC', brass: '#D4A24C', glow: '#00E5FF', bin: '#3A414A' },
        rust_salvage: { body: '#A44E32', trim: '#3A3533', base: '#262322', blade: '#AEB6BF', brass: '#C69244', glow: '#FF3B6B', bin: '#524741' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeTeeth,
        hasChuteAndBin,
        hasSafetyHood,
        baseW: 1.54 * S,
        baseH: 0.14 * S,
        baseD: (hasChuteAndBin ? 1.48 : 1.12) * S,
        baseZ: (hasChuteAndBin ? 0.14 : 0.0) * S,
        chamberW: 1.02 * S,
        chamberH: 0.66 * S,
        chamberD: 0.78 * S,
        chamberZ: -0.06 * S,
        wallT: 0.09 * S,
        chamberBotY: 0.14 * S,
        chamberTopY: 0.80 * S,
        drumY: 0.58 * S,
        drumOffsetZ: 0.145 * S,
        rDrum: 0.155 * S,
        rDriveGear: 0.15 * S,
        hopperH: 0.36 * S,
        hopperTopY: 1.16 * S,
        hopperFlare: 0.18 * S,
        rMotor: 0.175 * S,
        rPipe: 0.105 * S,
        rGauge: 0.088 * S,
        rBeacon: 0.062 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_scrap_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_scrap_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matBody = makeMat('mat_scrap_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_scrap_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBin = makeMat('mat_scrap_bin', 'secondary_trim', {
        color: pal.bin, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.76
    });
    const matBlade = makeMat('mat_scrap_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matDriveGear = makeMat('mat_scrap_drive_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_scrap_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88
    });
    const matStopRed = makeMat('mat_scrap_stop_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.34, metalness: 0.12
    });
    const matGlow = makeMat('mat_scrap_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scrap_body) matByName.mat_scrap_body.color.set(p.body);
        if (matByName.mat_scrap_trim) matByName.mat_scrap_trim.color.set(p.trim);
        if (matByName.mat_scrap_base) matByName.mat_scrap_base.color.set(p.base);
        if (matByName.mat_scrap_blade) matByName.mat_scrap_blade.color.set(p.blade);
        if (matByName.mat_scrap_drive_gear) matByName.mat_scrap_drive_gear.color.set(p.brass);
        if (matByName.mat_scrap_brass) matByName.mat_scrap_brass.color.set(p.brass);
        if (matByName.mat_scrap_bin) matByName.mat_scrap_bin.color.set(p.bin);
        if (matByName.mat_scrap_beacon) {
            matByName.mat_scrap_beacon.color.set(g);
            setDayEmissive(matByName.mat_scrap_beacon, g, 0.28);
            setNightEmissive(matByName.mat_scrap_beacon, g, 1.55);
        }
    });

    // ---- 1. Heavy Concrete & Rubberized Plinth Base ----
    const baseSlab = markNamedPart(makeMesh(
        'scrap_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, sm)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, L.baseZ);
    animGroup.add(baseSlab);

    const footGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.22 * S, 0.01 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.026 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fx = sx * (L.baseW * 0.42);
            const fz = L.baseZ + sz * (L.baseD * 0.40);
            const pad = makeMesh(`scrap_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            pad.position.set(fx, L.baseH + 0.014 * S, fz);
            const bolt = makeMesh(`scrap_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(fx, L.baseH + 0.026 * S, fz);
            animGroup.add(pad, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Open-Top Shredder Chamber (4 Stepped Perimeter Walls + Throat Floor) ----
    const chamberFloor = makeMesh(
        'scrap_chamber_floor',
        makeRoundedBox(L.chamberW - 0.04 * S, 0.14 * S, L.chamberD - 0.04 * S, 0.018 * S, 1, 2.5),
        matTrim
    );
    chamberFloor.position.set(0, L.chamberBotY + 0.065 * S, L.chamberZ);
    animGroup.add(chamberFloor);

    const frontBackWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW, L.chamberH, L.wallT, 0.022 * S, 2, sm));
    const frontWall = markNamedPart(makeMesh('scrap_chamber_front', frontBackWallGeo, matBody));
    frontWall.position.set(0, L.chamberBotY + L.chamberH * 0.5 - 0.01 * S, L.chamberZ + L.chamberD * 0.5 - L.wallT * 0.5);
    const rearWall = markNamedPart(makeMesh('scrap_chamber_rear', frontBackWallGeo, matBody));
    rearWall.position.set(0, L.chamberBotY + L.chamberH * 0.5 - 0.01 * S, L.chamberZ - L.chamberD * 0.5 + L.wallT * 0.5);
    animGroup.add(frontWall, rearWall);
    frontBackWallGeo.dispose();

    const innerD = L.chamberD - L.wallT * 2 - 0.008 * S;
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.chamberH - 0.012 * S, innerD, 0.02 * S, 2, sm));
    const leftWall = markNamedPart(makeMesh('scrap_chamber_left', sideWallGeo, matTrim));
    leftWall.position.set(L.chamberW * 0.5 - L.wallT * 0.5 - 0.004 * S, L.chamberBotY + L.chamberH * 0.5 - 0.01 * S, L.chamberZ);
    const rightWall = markNamedPart(makeMesh('scrap_chamber_right', sideWallGeo, matTrim));
    rightWall.position.set(-L.chamberW * 0.5 + L.wallT * 0.5 + 0.004 * S, L.chamberBotY + L.chamberH * 0.5 - 0.01 * S, L.chamberZ);
    animGroup.add(leftWall, rightWall);
    sideWallGeo.dispose();

    // Heavy corner structural gusset columns
    const pillarGeo = makeRoundedBox(0.11 * S, L.chamberH + 0.02 * S, 0.11 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pillar = makeMesh(`scrap_corner_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matTrim);
            pillar.position.set(sx * (L.chamberW * 0.5 - 0.03 * S), L.chamberBotY + L.chamberH * 0.5 - 0.005 * S, L.chamberZ + sz * (L.chamberD * 0.5 - 0.03 * S));
            animGroup.add(pillar);
        }
    }
    pillarGeo.dispose();

    // ---- 3. Twin Counter-Rotating Interlocking Shredder Drums (rotary_mechanism) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drumY, L.chamberZ + L.drumOffsetZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.drumY, L.chamberZ - L.drumOffsetZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: -22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftLen = L.chamberW + 0.24 * S;
    const shaftGeo = makeLatheProfile([
        [0, -shaftLen * 0.5],
        [0.056 * S, -shaftLen * 0.5],
        [0.056 * S, shaftLen * 0.5],
        [0, shaftLen * 0.5]
    ], lodSeg(12, 8));
    shaftGeo.rotateZ(Math.PI * 0.5);

    const bladeCogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(L.bladeTeeth, L.rDrum, L.rDrum * 0.68, 0.42), 0.062 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 })
    );
    const driveGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(L.bladeTeeth + 2, L.rDriveGear, L.rDriveGear * 0.78, 0.46), 0.075 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 })
    );
    const gearHubGeo = makeLatheProfile([[0, -0.052 * S], [0.062 * S, -0.052 * S], [0.062 * S, 0.052 * S], [0, 0.052 * S]], 10);
    gearHubGeo.rotateZ(Math.PI * 0.5);

    const drumDefs = [
        { pivot: rotorPivot, tag: 'front', xOffset: -0.036 * S, phaseRot: 0 },
        { pivot: gearPivot, tag: 'rear', xOffset: 0.036 * S, phaseRot: Math.PI / L.bladeTeeth }
    ];
    for (const def of drumDefs) {
        const shaft = makeMesh(`scrap_drum_shaft_${def.tag}`, shaftGeo, matBlade);
        shaft.position.set(-0.04 * S, 0, 0);
        def.pivot.add(shaft);

        for (let b = 0; b < 5; b++) {
            const bx = (-0.32 + b * 0.16) * S + def.xOffset;
            const disc = makeMesh(`scrap_blade_${def.tag}_${b + 1}`, bladeCogGeo, matBlade);
            disc.position.set(bx, 0, 0);
            disc.rotation.x = def.phaseRot + b * 0.35;
            def.pivot.add(disc);
        }

        const extGear = markNamedPart(makeMesh(`scrap_ext_gear_${def.tag}`, driveGearGeo, matDriveGear));
        extGear.position.set(-L.chamberW * 0.5 - 0.072 * S, 0, 0);
        extGear.rotation.x = def.phaseRot;
        const extHub = makeMesh(`scrap_ext_hub_${def.tag}`, gearHubGeo, matBlade);
        extHub.position.set(-L.chamberW * 0.5 - 0.072 * S, 0, 0);
        def.pivot.add(extGear, extHub);
    }
    shaftGeo.dispose();
    bladeCogGeo.dispose();
    driveGearGeo.dispose();
    gearHubGeo.dispose();

    // Bearing caps on left (+X) side of chamber aligned with twin shafts
    const capGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.035 * S], [0.052 * S, 0.05 * S], [0, 0.05 * S]], 10);
    capGeo.rotateZ(-Math.PI * 0.5);
    for (const [idx, dz] of [L.drumOffsetZ, -L.drumOffsetZ].entries()) {
        const cap = makeMesh(`scrap_bearing_cap_${idx + 1}`, capGeo, matBrass);
        cap.position.set(L.chamberW * 0.5 - 0.005 * S, L.drumY, L.chamberZ + dz);
        animGroup.add(cap);
    }
    capGeo.dispose();

    // ---- 4. Flared Industrial Feed Hopper ----
    const hopperTilt = 0.34;
    const hopSlabFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW + L.hopperFlare * 1.45, L.hopperH, 0.055 * S, 0.014 * S, 2, sm));
    const hopFront = markNamedPart(makeMesh('scrap_hopper_front', hopSlabFBGeo, matBody));
    hopFront.position.set(0, L.chamberTopY + L.hopperH * 0.44, L.chamberZ + L.chamberD * 0.5 + 0.035 * S);
    hopFront.rotation.x = hopperTilt;
    const hopRear = markNamedPart(makeMesh('scrap_hopper_rear', hopSlabFBGeo, matBody));
    hopRear.position.set(0, L.chamberTopY + L.hopperH * 0.44, L.chamberZ - L.chamberD * 0.5 - 0.035 * S);
    hopRear.rotation.x = -hopperTilt;
    animGroup.add(hopFront, hopRear);
    hopSlabFBGeo.dispose();

    const hopSlabSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.hopperH, L.chamberD + L.hopperFlare * 1.35, 0.014 * S, 2, sm));
    const hopLeft = markNamedPart(makeMesh('scrap_hopper_left', hopSlabSideGeo, matBody));
    hopLeft.position.set(L.chamberW * 0.5 + 0.035 * S, L.chamberTopY + L.hopperH * 0.44, L.chamberZ);
    hopLeft.rotation.z = -hopperTilt;
    const hopRight = markNamedPart(makeMesh('scrap_hopper_right', hopSlabSideGeo, matBody));
    hopRight.position.set(-L.chamberW * 0.5 - 0.035 * S, L.chamberTopY + L.hopperH * 0.44, L.chamberZ);
    hopRight.rotation.z = hopperTilt;
    animGroup.add(hopLeft, hopRight);
    hopSlabSideGeo.dispose();

    // Chunky top hopper lip collar (4 rails stepped cleanly)
    const rimFBGeo = makeRoundedBox(L.chamberW + L.hopperFlare * 2.15, 0.058 * S, 0.068 * S, 0.016 * S, 1, 2.5);
    const rimFront = makeMesh('scrap_hopper_rim_f', rimFBGeo, matTrim);
    rimFront.position.set(0, L.hopperTopY - 0.01 * S, L.chamberZ + L.chamberD * 0.5 + 0.115 * S);
    const rimRear = makeMesh('scrap_hopper_rim_b', rimFBGeo, matTrim);
    rimRear.position.set(0, L.hopperTopY - 0.01 * S, L.chamberZ - L.chamberD * 0.5 - 0.115 * S);
    animGroup.add(rimFront, rimRear);
    rimFBGeo.dispose();

    const rimSideGeo = makeRoundedBox(0.068 * S, 0.052 * S, L.chamberD + 0.16 * S, 0.014 * S, 1, 2.5);
    const rimLeft = makeMesh('scrap_hopper_rim_l', rimSideGeo, matTrim);
    rimLeft.position.set(L.chamberW * 0.5 + 0.115 * S, L.hopperTopY - 0.01 * S, L.chamberZ);
    const rimRight = makeMesh('scrap_hopper_rim_r', rimSideGeo, matTrim);
    rimRight.position.set(-L.chamberW * 0.5 - 0.115 * S, L.hopperTopY - 0.01 * S, L.chamberZ);
    animGroup.add(rimLeft, rimRight);
    rimSideGeo.dispose();

    // ---- 5. Optional Upper Safety Deflector Hood & Strobe Arch (Structure Knob 1) ----
    if (L.hasSafetyHood) {
        const hoodBack = markNamedPart(makeMesh(
            'scrap_safety_hood_back',
            bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW + L.hopperFlare * 1.95, 0.34 * S, 0.055 * S, 0.015 * S, 2, sm)),
            matTrim
        ));
        hoodBack.position.set(0, L.hopperTopY + 0.15 * S, L.chamberZ - L.chamberD * 0.5 - 0.115 * S);
        const hoodRoof = markNamedPart(makeMesh(
            'scrap_safety_hood_roof',
            bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW + L.hopperFlare * 1.95, 0.055 * S, 0.44 * S, 0.015 * S, 2, sm)),
            matBody
        ));
        hoodRoof.position.set(0, L.hopperTopY + 0.33 * S, L.chamberZ - L.chamberD * 0.5 + 0.07 * S);
        hoodRoof.rotation.x = 0.12;
        animGroup.add(hoodBack, hoodRoof);

        const cheekGeo = makeRoundedBox(0.048 * S, 0.32 * S, 0.40 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const cheek = makeMesh(`scrap_hood_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
            cheek.position.set(sx * (L.chamberW * 0.5 + L.hopperFlare * 0.90), L.hopperTopY + 0.15 * S, L.chamberZ - L.chamberD * 0.5 + 0.06 * S);
            animGroup.add(cheek);
        }
        cheekGeo.dispose();

        // Hazard stripe decal across the hood roof front
        const matHazard = makeCanvasDecal('mat_scrap_hazard_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E222A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#EAB308';
            for (let i = -h; i < w + h; i += 48) {
                ctx2d.beginPath();
                ctx2d.moveTo(i, 0);
                ctx2d.lineTo(i + 24, 0);
                ctx2d.lineTo(i + 24 - h, h);
                ctx2d.lineTo(i - h, h);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#14171D';
            ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
            ctx2d.fillStyle = '#F8FAFC';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CAUTION: SHREDDER', w * 0.5, h * 0.5, w * 0.48);
        }, { width: 512, height: 128, roughness: 0.45 });
        mountSurfaceDecal('scrap_hood_hazard_sign', hoodRoof, matHazard, [0.84 * S, 0.18 * S], {
            face: '+y', offsetUV: [0, -0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Overhead emergency status beacon on hood corner (+X, asymmetric)
        const beaconPed = makeMesh(
            'scrap_beacon_pedestal',
            makeLatheProfile([[0, 0], [0.074 * S, 0], [0.068 * S, 0.045 * S], [0.052 * S, 0.065 * S], [0, 0.065 * S]], 12),
            matTrim
        );
        beaconPed.position.set(0.38 * S, L.hopperTopY + 0.35 * S, L.chamberZ - L.chamberD * 0.5 + 0.02 * S);
        const beaconDome = markNamedPart(makeMesh('scrap_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
        beaconDome.position.set(0.38 * S, L.hopperTopY + 0.43 * S, L.chamberZ - L.chamberD * 0.5 + 0.02 * S);
        animGroup.add(beaconPed, beaconDome);
    } else {
        // Compact beacon mounted directly on rear-left corner pillar when hood is absent
        const beaconPed = makeMesh(
            'scrap_beacon_pedestal',
            makeLatheProfile([[0, 0], [0.065 * S, 0], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 10),
            matTrim
        );
        beaconPed.position.set(L.chamberW * 0.5 - 0.03 * S, L.chamberTopY + 0.01 * S, L.chamberZ - L.chamberD * 0.5 + 0.03 * S);
        const beaconDome = markNamedPart(makeMesh('scrap_status_beacon', new THREE.SphereGeometry(L.rBeacon * 0.9, 10, 8), matGlow, false));
        beaconDome.position.set(L.chamberW * 0.5 - 0.03 * S, L.chamberTopY + 0.08 * S, L.chamberZ - L.chamberD * 0.5 + 0.03 * S);
        animGroup.add(beaconPed, beaconDome);
    }

    // ---- 6. Right-Side (-X) Electric Drive Motor & Pipe Flange ----
    const motorGeo = makeLatheProfile([
        [0, -0.22 * S],
        [L.rMotor * 0.86, -0.22 * S],
        [L.rMotor, -0.17 * S],
        [L.rMotor, 0.17 * S],
        [L.rMotor * 0.82, 0.22 * S],
        [0, 0.22 * S]
    ], lodSeg(14, 10));
    motorGeo.rotateX(Math.PI * 0.5);
    const driveMotor = markNamedPart(makeMesh('scrap_drive_motor', motorGeo, matTrim));
    driveMotor.position.set(-L.chamberW * 0.5 - 0.14 * S, L.chamberBotY + 0.22 * S, L.chamberZ);
    animGroup.add(driveMotor);
    motorGeo.dispose();

    // Motor cooling ribs
    const mRibGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.30 * S, 0.006 * S, 1, 2.5);
    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI - Math.PI * 0.38;
        const rib = makeMesh(`scrap_motor_rib_${r + 1}`, mRibGeo, matBody);
        rib.position.set(
            -L.chamberW * 0.5 - 0.14 * S - Math.cos(ang) * (L.rMotor + 0.006 * S),
            L.chamberBotY + 0.22 * S + Math.sin(ang) * (L.rMotor + 0.006 * S),
            L.chamberZ
        );
        rib.rotation.z = ang;
        animGroup.add(rib);
    }
    mRibGeo.dispose();

    // Gear guard rail framing the twin external gears
    const guardArch = makeMesh(
        'scrap_gear_guard_bar',
        makeRoundedBox(0.045 * S, 0.045 * S, 0.58 * S, 0.012 * S, 1, 2.5),
        matBody
    );
    guardArch.position.set(-L.chamberW * 0.5 - 0.155 * S, L.drumY - 0.18 * S, L.chamberZ);
    animGroup.add(guardArch);

    // ---- 7. Left-Side (+X) Angled Control Console, Telemetry Screen & Circular Pressure Gauge ----
    const consoleBox = markNamedPart(makeMesh(
        'scrap_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.36 * S, 0.022 * S, 2, sm)),
        matTrim
    ));
    consoleBox.position.set(L.chamberW * 0.5 + 0.17 * S, L.chamberBotY + 0.44 * S, L.chamberZ + 0.10 * S);
    animGroup.add(consoleBox);

    makeStrutBetween('scrap_console_strut_f', [L.chamberW * 0.5 - 0.02 * S, L.chamberBotY + 0.34 * S, L.chamberZ + 0.20 * S], [L.chamberW * 0.5 + 0.14 * S, L.chamberBotY + 0.36 * S, L.chamberZ + 0.20 * S], 0.024 * S, matTrim, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('scrap_console_strut_b', [L.chamberW * 0.5 - 0.02 * S, L.chamberBotY + 0.34 * S, L.chamberZ], [L.chamberW * 0.5 + 0.14 * S, L.chamberBotY + 0.36 * S, L.chamberZ], 0.024 * S, matTrim, { embed: 0.02 * S, parent: animGroup });

    const matScreen = makeCanvasDecal('mat_scrap_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SCRAPPER MK-IV', 28, 62, w - 56);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('TORQUE: 94%  RPM: 22', 28, 110, w - 56);
        for (let bar = 0; bar < 6; bar++) {
            ctx2d.fillStyle = bar < 5 ? '#3FB950' : glowHex;
            ctx2d.fillRect(28 + bar * 74, 145, 58, 72);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('scrap_telemetry_display', consoleBox, matScreen, [0.26 * S, 0.14 * S], {
        face: '+x', offsetUV: [0, 0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Emergency Stop Mushroom Button on top of console
    const stopCollar = makeMesh('scrap_estop_collar', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.02 * S], [0, 0.02 * S]], 10), matBody);
    stopCollar.position.set(L.chamberW * 0.5 + 0.17 * S, L.chamberBotY + 0.61 * S, L.chamberZ + 0.18 * S);
    const stopCap = makeMesh('scrap_estop_button', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.036 * S, 0.028 * S], [0.030 * S, 0.042 * S], [0, 0.045 * S]], 12), matStopRed);
    stopCap.position.set(L.chamberW * 0.5 + 0.17 * S, L.chamberBotY + 0.625 * S, L.chamberZ + 0.18 * S);
    animGroup.add(stopCollar, stopCap);

    // Circular Pressure Gauge on front face (+Z) of chamber
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.042 * S], [L.rGauge * 0.88, 0.052 * S], [0, 0.052 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('scrap_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeHousing.position.set(0.32 * S, L.chamberBotY + 0.48 * S, L.chamberZ + L.chamberD * 0.5 - 0.006 * S);
    animGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_scrap_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.35, 0.55); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.54;
    mountSurfaceDecal('scrap_pressure_gauge_dial', gaugeHousing, matGaugeDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 8. Optional Front Discharge Chute & Scrap Collection Bin (Structure Knob 2) ----
    if (L.hasChuteAndBin) {
        const chuteFrame = markNamedPart(makeMesh(
            'scrap_discharge_mouth',
            makeRecessedPanel(0.46 * S, 0.26 * S, 0.07 * S, 0.045 * S, 0.045 * S, 0.01 * S, { upAxis: '+z' }),
            matTrim
        ));
        chuteFrame.position.set(-0.08 * S, L.chamberBotY + 0.24 * S, L.chamberZ + L.chamberD * 0.5 + 0.028 * S);
        animGroup.add(chuteFrame);

        const chuteSlide = makeMesh(
            'scrap_discharge_chute',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.036 * S, 0.26 * S, 0.008 * S, 1, 2.5)),
            matBlade
        );
        chuteSlide.position.set(-0.08 * S, L.chamberBotY + 0.14 * S, L.chamberZ + L.chamberD * 0.5 + 0.14 * S);
        chuteSlide.rotation.x = 0.42;
        animGroup.add(chuteSlide);

        const binBody = markNamedPart(makeMesh(
            'scrap_collection_bin',
            makeRecessedPanel(0.56 * S, 0.28 * S, 0.40 * S, 0.045 * S, 0.20 * S, 0.014 * S, { upAxis: '+y' }),
            matBin
        ));
        binBody.position.set(-0.08 * S, L.baseH + 0.135 * S, L.chamberZ + L.chamberD * 0.5 + 0.34 * S);
        animGroup.add(binBody);

        // Front grab handle on scrap bin
        const binHandle = makeMesh('scrap_bin_handle', makeRoundedBox(0.22 * S, 0.032 * S, 0.05 * S, 0.01 * S, 1, 2.5), matBrass);
        binHandle.position.set(-0.08 * S, L.baseH + 0.19 * S, L.chamberZ + L.chamberD * 0.5 + 0.555 * S);
        animGroup.add(binHandle);

        // Stylized shredded scrap chunks resting inside the collection bin
        const chunkOffsets = [[-0.14, 0.02], [-0.04, -0.04], [0.06, 0.03]];
        for (const [ci, [cx, cz]] of chunkOffsets.entries()) {
            const chunkGeo = makeFaceted(makeSmoothBlob(0.068 * S, { wSeg: 6, hSeg: 5, amp: 0.24, freq: 2.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 101 + ci * 17 }));
            const chunk = makeMesh(`scrap_metal_chunk_${ci + 1}`, chunkGeo, ci === 1 ? matBrass : matBlade);
            chunk.position.set(-0.08 * S + cx * S, L.baseH + 0.14 * S, L.chamberZ + L.chamberD * 0.5 + 0.34 * S + cz * S);
            chunk.rotation.set(0.2 * ci, 0.8 * ci, 0.15 * ci);
            animGroup.add(chunk);
            chunkGeo.dispose();
        }
    } else {
        // Clean sealed front inspection plate when chute/bin is omitted
        const frontPlate = makeMesh(
            'scrap_front_service_plate',
            makeRecessedPanel(0.42 * S, 0.28 * S, 0.045 * S, 0.04 * S, 0.025 * S, 0.01 * S, { upAxis: '+z' }),
            matTrim
        );
        frontPlate.position.set(-0.08 * S, L.chamberBotY + 0.26 * S, L.chamberZ + L.chamberD * 0.5 + 0.018 * S);
        animGroup.add(frontPlate);
    }

    // ---- 9. Back-3/4 Polish: Rear Service Hatch, Cooling Fins & Asymmetric Exhaust Stack ----
    const rearHatch = markNamedPart(makeMesh(
        'scrap_rear_service_hatch',
        makeRecessedPanel(0.46 * S, 0.38 * S, 0.05 * S, 0.042 * S, 0.026 * S, 0.01 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearHatch.position.set(0.12 * S, L.chamberBotY + 0.34 * S, L.chamberZ - L.chamberD * 0.5 - 0.02 * S);
    animGroup.add(rearHatch);

    const rearFinGeo = makeRoundedBox(0.26 * S, 0.028 * S, 0.058 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`scrap_rear_fin_${f + 1}`, rearFinGeo, matTrim);
        fin.position.set(-0.28 * S, L.chamberBotY + 0.18 * S + f * 0.105 * S, L.chamberZ - L.chamberD * 0.5 - 0.026 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    // Asymmetric rear-right (-X, -Z) exhaust muffler stack
    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.22 * S],
        [0.086 * S, 0.26 * S], [0.086 * S, 0.62 * S],
        [0.054 * S, 0.66 * S], [0.054 * S, 0.88 * S],
        [0.068 * S, 0.90 * S], [0.068 * S, 0.94 * S], [0, 0.94 * S]
    ], lodSeg(12, 8));
    const muffler = markNamedPart(makeMesh('scrap_exhaust_muffler', mufflerGeo, matTrim));
    muffler.position.set(-L.chamberW * 0.5 + 0.06 * S, L.baseH + 0.02 * S, L.chamberZ - L.chamberD * 0.5 - 0.10 * S);
    animGroup.add(muffler);
    mufflerGeo.dispose();

    makeStrutBetween(
        'scrap_muffler_bracket',
        [-L.chamberW * 0.5 + 0.06 * S, L.chamberBotY + 0.46 * S, L.chamberZ - L.chamberD * 0.5 + 0.02 * S],
        [-L.chamberW * 0.5 + 0.06 * S, L.chamberBotY + 0.46 * S, L.chamberZ - L.chamberD * 0.5 - 0.10 * S],
        0.024 * S, matBrass, { embed: 0.02 * S, parent: animGroup }
    );

    // ---- 10. Standardized Side Pipe Flanges (port_a, port_b) ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rPipe * 1.45, 0], [L.rPipe * 1.45, 0.036 * S],
        [L.rPipe, 0.036 * S], [L.rPipe, 0.16 * S],
        [L.rPipe * 1.35, 0.16 * S], [L.rPipe * 1.35, 0.19 * S], [0, 0.19 * S]
    ], lodSeg(14, 10));
    const portLeft = markNamedPart(makeMesh('scrap_pipe_flange_l', flangeGeo, matBrass));
    portLeft.rotation.z = -Math.PI * 0.5;
    portLeft.position.set(L.chamberW * 0.5 - 0.01 * S, L.chamberBotY + 0.22 * S, L.chamberZ - 0.16 * S);
    const portRight = markNamedPart(makeMesh('scrap_pipe_flange_r', flangeGeo, matBrass));
    portRight.rotation.z = Math.PI * 0.5;
    portRight.position.set(-L.chamberW * 0.5 + 0.01 * S, L.chamberBotY + 0.22 * S, L.chamberZ - 0.22 * S);
    animGroup.add(portLeft, portRight);
    flangeGeo.dispose();

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.chamberW * 0.5 - 0.18 * S, L.chamberBotY + 0.22 * S, L.chamberZ - 0.22 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.chamberW * 0.5 + 0.18 * S, L.chamberBotY + 0.22 * S, L.chamberZ - 0.16 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [-L.chamberW * 0.5 + 0.06 * S, L.baseH + 0.96 * S, L.chamberZ - L.chamberD * 0.5 - 0.10 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseSlab, frontWall, rearWall, leftWall, rightWall, driveMotor, consoleBox], {
        name: 'col_scrapper_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider([hopFront, hopRear, hopLeft, hopRight], {
        name: 'col_scrapper_hopper', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });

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