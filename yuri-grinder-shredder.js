// Asset: yuri_grinder_shredder | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Twin Counter-Rotating Shredder Drums + Psychic Core)
// Features: Intermeshing X-axis toothed shredder rollers, armored hopper bay, intake ramp, control pod & psychic beacon spire.

export const meta = {
    id: 'yuri_grinder_shredder',
    name: 'Yuri Grinder Shredder',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'shredder_hopper'],
    sceneTags: ['grinder', 'shredder', 'yuri', 'psychic', 'industrial', 'factory', 'machinery', 'recycler'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'yuri_violet', options: ['yuri_violet', 'iron_hazard', 'toxic_reclaimer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeTeeth: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasIntakeRamp: { type: 'boolean', group: 'structure', default: true },
        hasExhaustStacks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Yuri Violet Grinder',
            values: { colorway: 'yuri_violet', accentColor: '', bladeTeeth: 10, hasIntakeRamp: true, hasExhaustStacks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Core Shredder',
            values: { colorway: 'iron_hazard', accentColor: '', bladeTeeth: 6, hasIntakeRamp: false, hasExhaustStacks: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 14-Tooth Reclaimer',
            values: { colorway: 'yuri_violet', accentColor: '#39FF14', bladeTeeth: 14, hasIntakeRamp: true, hasExhaustStacks: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Shredder',
            values: { colorway: 'toxic_reclaimer', accentColor: '#00E5FF', bladeTeeth: 10, hasIntakeRamp: true, hasExhaustStacks: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Pit-Feed Iron Mill',
            values: { colorway: 'iron_hazard', accentColor: '#FF9E2C', bladeTeeth: 12, hasIntakeRamp: false, hasExhaustStacks: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['yuri_bio_reactor_core', 'yuri_psychic_beacon_tower', 'industrial_slag_conveyor', 'factory_ore_crusher_mill'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['yuri_violet', 'iron_hazard', 'toxic_reclaimer'], 'yuri_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeTeeth = clampInt(options.bladeTeeth, 6, 14, 10);
    const hasIntakeRamp = options.hasIntakeRamp !== undefined ? Boolean(options.hasIntakeRamp) : true;
    const hasExhaustStacks = options.hasExhaustStacks !== undefined ? Boolean(options.hasExhaustStacks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeTeeth, hasIntakeRamp, hasExhaustStacks, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        yuri_violet: { armor: '#5A3A78', trim: '#353A46', brass: '#D4A24C', blade: '#C2CCD6', base: '#252830', glow: '#39FF14', screenBg: '#101A14' },
        iron_hazard: { armor: '#4C5460', trim: '#2E333B', brass: '#E0A838', blade: '#B8C4D0', base: '#20242B', glow: '#FF9E2C', screenBg: '#1A1610' },
        toxic_reclaimer: { armor: '#385C54', trim: '#2A3038', brass: '#C89B44', blade: '#CFD8E2', base: '#22262C', glow: '#00E5FF', screenBg: '#0E1A1E' }
    };
    const pal = PALETTES[colorway] || PALETTES.yuri_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 2.12 * S,
        baseH: 0.22 * S,
        baseD: 1.98 * S,
        deckY: 0.22 * S,
        bayHalfW: 0.56 * S,
        wallW: 0.34 * S,
        wallH: 1.02 * S,
        wallD: 1.46 * S,
        wallCenterX: 0.73 * S,
        wallZ: 0.04 * S,
        rearW: 1.84 * S,
        rearH: 1.18 * S,
        rearD: 0.44 * S,
        rearZ: -0.68 * S,
        rotorY: 0.72 * S,
        rotorFrontZ: 0.29 * S,
        rotorRearZ: -0.13 * S,
        rDrum: 0.22 * S,
        rShaft: 0.085 * S,
        shaftLen: 1.42 * S,
        rCore: 0.16 * S,
        rStack: 0.105 * S,
        rFlange: 0.155 * S,
        rGauge: 0.13 * S,
        bladeTeeth,
        hasIntakeRamp,
        hasExhaustStacks
    });

    const matBase = makeMat('mat_grinder_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_grinder_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.32, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_grinder_housing', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_grinder_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBlade = makeMat('mat_grinder_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_grinder_rubber', 'secondary_trim', {
        color: '#262930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_grinder_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCore = makeMat('mat_grinder_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.yuri_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grinder_armor) matByName.mat_grinder_armor.color.set(p.armor);
        if (matByName.mat_grinder_housing) matByName.mat_grinder_housing.color.set(p.trim);
        if (matByName.mat_grinder_brass) matByName.mat_grinder_brass.color.set(p.brass);
        if (matByName.mat_grinder_blade) matByName.mat_grinder_blade.color.set(p.blade);
        if (matByName.mat_grinder_base) matByName.mat_grinder_base.color.set(p.base);
        for (const mName of ['mat_grinder_glow', 'mat_grinder_core']) {
            if (matByName[mName]) {
                matByName[mName].color.set(g);
                setDayEmissive(matByName[mName], g, mName === 'mat_grinder_glow' ? 0.36 : 0.32);
                setNightEmissive(matByName[mName], g, mName === 'mat_grinder_glow' ? 1.55 : 1.45);
            }
        }
    });

    // 1. Heavy Concrete & Iron Plinth Base
    const baseSlab = markNamedPart(makeMesh(
        'grinder_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.4)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const pitFloor = markNamedPart(makeMesh(
        'grinder_pit_floor',
        makeRoundedBox(L.bayHalfW * 2.04, 0.08 * S, 1.32 * S, 0.015 * S, 1, 2.4),
        matHousing
    ));
    pitFloor.position.set(0, L.deckY + 0.03 * S, 0.08 * S);
    animGroup.add(pitFloor);

    const anchorPlateGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    const boltHexGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.036 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const plate = makeMesh(`grinder_anchor_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPlateGeo, matHousing);
            plate.position.set(sx * (L.baseW * 0.42), L.deckY + 0.015 * S, sz * (L.baseD * 0.41));
            const bolt = makeMesh(`grinder_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltHexGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.deckY + 0.034 * S, sz * (L.baseD * 0.41));
            animGroup.add(plate, bolt);
        }
    }
    anchorPlateGeo.dispose();
    boltHexGeo.dispose();

    // 2. Armored Hopper Cheek Walls & Rear Generator Bulkhead
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.042 * S, 2, 2.45));
    const cheekLipGeo = makeRoundedBox(L.wallW + 0.06 * S, 0.11 * S, L.wallD + 0.06 * S, 0.024 * S, 2, 2.5);
    const sideBumperGeo = makeRoundedBox(0.06 * S, 0.22 * S, L.wallD * 0.78, 0.016 * S, 1, 2.4);
    let leftWallMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = markNamedPart(makeMesh(`grinder_hopper_wall_${tag}`, sideWallGeo, matArmor));
        wall.position.set(sgn * L.wallCenterX, L.deckY + L.wallH * 0.5 - 0.02 * S, L.wallZ);
        animGroup.add(wall);
        if (sgn > 0) leftWallMesh = wall;

        const lip = makeMesh(`grinder_hopper_lip_${tag}`, cheekLipGeo, matHousing);
        lip.position.set(sgn * L.wallCenterX, L.deckY + L.wallH - 0.01 * S, L.wallZ);
        animGroup.add(lip);

        const bumper = makeMesh(`grinder_side_bumper_${tag}`, sideBumperGeo, matRubber);
        bumper.position.set(sgn * (L.wallCenterX + L.wallW * 0.5 + 0.02 * S), L.deckY + 0.16 * S, L.wallZ);
        animGroup.add(bumper);
    }
    sideWallGeo.dispose();
    cheekLipGeo.dispose();
    sideBumperGeo.dispose();

    const rearBlock = markNamedPart(makeMesh(
        'grinder_rear_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rearW, L.rearH, L.rearD, 0.045 * S, 2, 2.45)),
        matArmor
    ));
    rearBlock.position.set(0, L.deckY + L.rearH * 0.5 - 0.02 * S, L.rearZ);
    animGroup.add(rearBlock);

    const rearCap = makeMesh(
        'grinder_rear_deck_cap',
        makeRoundedBox(L.rearW + 0.06 * S, 0.10 * S, L.rearD + 0.06 * S, 0.024 * S, 2, 2.5),
        matHousing
    );
    rearCap.position.set(0, L.deckY + L.rearH - 0.01 * S, L.rearZ);
    animGroup.add(rearCap);

    // Rear cooling fins (back_34 polish)
    const finGeo = makeRoundedBox(0.84 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`grinder_rear_fin_${f + 1}`, finGeo, matHousing);
        fin.position.set(0.24 * S, L.deckY + 0.24 * S + f * 0.155 * S, L.rearZ - L.rearD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Overhead Shredder Throat Gantry Arch + Warning Beacon
    const gantryArch = markNamedPart(makeMesh(
        'grinder_throat_gantry',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfW * 2 + L.wallW * 1.4, 0.16 * S, 0.24 * S, 0.03 * S, 2, 2.5)),
        matHousing
    ));
    gantryArch.position.set(0, L.deckY + L.wallH + 0.28 * S, 0.56 * S);
    animGroup.add(gantryArch);

    const gantryPostGeo = makeRoundedBox(0.16 * S, 0.36 * S, 0.20 * S, 0.022 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`grinder_gantry_post_${sgn > 0 ? 'l' : 'r'}`, gantryPostGeo, matBrass);
        post.position.set(sgn * L.wallCenterX, L.deckY + L.wallH + 0.14 * S, 0.56 * S);
        animGroup.add(post);
    }
    gantryPostGeo.dispose();

    const hazardDecalMat = makeCanvasDecal('mat_grinder_hazard_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8B024';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i + 32 - h * 0.6, h);
            ctx2d.lineTo(i - h * 0.6, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
        ctx2d.strokeStyle = '#E8B024';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
        ctx2d.fillStyle = '#F6F0DC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRINDER', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('grinder_gantry_sign', gantryArch, hazardDecalMat, [1.18 * S, 0.12 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const gantryBeaconBase = makeMesh(
        'grinder_gantry_beacon_base',
        makeLatheProfile([[0, 0], [0.08 * S, 0], [0.08 * S, 0.04 * S], [0.06 * S, 0.06 * S], [0, 0.06 * S]], 12),
        matBrass
    );
    gantryBeaconBase.position.set(0, L.deckY + L.wallH + 0.35 * S, 0.56 * S);
    const gantryBeaconBulb = markNamedPart(makeMesh(
        'grinder_gantry_beacon_bulb',
        makeLatheProfile([[0, 0], [0.056 * S, 0], [0.062 * S, 0.045 * S], [0.048 * S, 0.09 * S], [0, 0.105 * S]], 12),
        matGlow,
        false
    ));
    gantryBeaconBulb.position.set(0, L.deckY + L.wallH + 0.40 * S, 0.56 * S);
    animGroup.add(gantryBeaconBase, gantryBeaconBulb);

    // 3. Twin Counter-Rotating Shredder Rollers (X-Axis, radial_x AO, Zero Eccentricity)
    const shaftGeo = makeLatheProfile([
        [0, -L.shaftLen * 0.5],
        [L.rShaft, -L.shaftLen * 0.5],
        [L.rShaft, L.shaftLen * 0.5],
        [0, L.shaftLen * 0.5]
    ], 14);
    shaftGeo.rotateZ(Math.PI * 0.5);

    const discGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.bladeTeeth, L.rDrum, L.rDrum * 0.72, 0.44),
        0.095 * S,
        0.012 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    const spacerGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rShaft * 1.48, -0.055 * S],
        [L.rShaft * 1.48, 0.055 * S],
        [0, 0.055 * S]
    ], 12);
    spacerGeo.rotateZ(Math.PI * 0.5);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorFrontZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.rotorY - 0.04 * S, L.rotorRearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumSpecs = [
        { pivot: rotorPivot, prefix: 'front', discCount: 5, xStep: 0.21 * S, phaseOffset: 0 },
        { pivot: gearPivot, prefix: 'rear', discCount: 4, xStep: 0.21 * S, phaseOffset: Math.PI / L.bladeTeeth }
    ];
    for (const ds of drumSpecs) {
        ds.pivot.add(markNamedPart(makeMesh(`grinder_shaft_${ds.prefix}`, shaftGeo, matBlade)));
        const startX = -((ds.discCount - 1) * ds.xStep) * 0.5;
        for (let i = 0; i < ds.discCount; i++) {
            const xPos = startX + i * ds.xStep;
            const disc = makeMesh(`grinder_blade_${ds.prefix}_${i + 1}`, discGeo, matBlade);
            disc.position.set(xPos, 0, 0);
            disc.rotation.x = ds.phaseOffset + i * (Math.PI / L.bladeTeeth) * 0.65;
            ds.pivot.add(disc);
            if (i < ds.discCount - 1) {
                const sp = makeMesh(`grinder_spacer_${ds.prefix}_${i + 1}`, spacerGeo, matHousing);
                sp.position.set(xPos + ds.xStep * 0.5, 0, 0);
                ds.pivot.add(sp);
            }
        }
    }

    // External side drive flywheel on -X end of front rotor shaft (still centered on local X axis)
    const driveWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(Math.max(8, L.bladeTeeth + 2), 0.23 * S, 0.18 * S, 0.48),
        0.065 * S,
        0.01 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    const driveWheel = markNamedPart(makeMesh('grinder_drive_flywheel', driveWheelGeo, matBlade));
    driveWheel.position.set(-0.94 * S, 0, 0);
    rotorPivot.add(driveWheel);
    driveWheelGeo.dispose();
    shaftGeo.dispose();
    discGeo.dispose();
    spacerGeo.dispose();

    // Bearing Pillow Blocks on outer walls
    const bearingGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.06 * S], [0.095 * S, 0.08 * S], [0, 0.08 * S]], 12);
    for (const sgn of [-1, 1]) {
        for (const rz of [L.rotorFrontZ, L.rotorRearZ]) {
            const cap = makeMesh(`grinder_bearing_${sgn > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, bearingGeo, matBrass);
            cap.rotation.z = -sgn * Math.PI * 0.5;
            cap.position.set(sgn * (L.wallCenterX + L.wallW * 0.5 - 0.01 * S), rz > 0 ? L.rotorY : L.rotorY - 0.04 * S, rz);
            animGroup.add(cap);
        }
    }
    bearingGeo.dispose();

    // 4. Asymmetric Control Pod (+X Side) with Pressure Gauge & Psychic Telemetry Screen
    const controlPod = markNamedPart(makeMesh(
        'grinder_control_pod',
        makeRecessedPanel(0.26 * S, 0.54 * S, 0.58 * S, 0.04 * S, 0.03 * S, 0.015 * S, { upAxis: '+x' }),
        matHousing
    ));
    controlPod.position.set(L.wallCenterX + L.wallW * 0.5 + 0.10 * S, L.deckY + 0.62 * S, 0.14 * S);
    animGroup.add(controlPod);

    const screenDecalMat = makeCanvasDecal('mat_grinder_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.screenBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.beginPath();
        for (let x = 24; x < w - 24; x += 12) {
            const y = h * 0.58 + Math.sin(x * 0.08) * 34;
            if (x === 24) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('RPM 2200', 26, 56, w - 52);
        ctx2d.fillText('LOAD 94%', 26, h - 30, w - 52);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('grinder_telemetry_screen', controlPod, screenDecalMat, [0.42 * S, 0.38 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.025 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Circular Pressure Gauge on front face of left hopper cheek
    const gaugeHousing = makeMesh(
        'grinder_gauge_bezel',
        makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.05 * S], [L.rGauge * 0.86, 0.05 * S], [0, 0.05 * S]], 16),
        matBrass
    );
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(L.wallCenterX, L.deckY + 0.66 * S, L.wallZ + L.wallD * 0.5 - 0.01 * S);
    animGroup.add(gaugeHousing);

    const gaugeDecalMat = makeCanvasDecal('mat_grinder_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.77, h * 0.29);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E0A838';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    if (leftWallMesh) {
        mountSurfaceDecal('grinder_pressure_dial', leftWallMesh, gaugeDecalMat, [L.rGauge * 1.65, L.rGauge * 1.65], {
            face: '+z', shape: 'circle', offsetUV: [0, 0.15 * S], surfaceOffset: 0.046 * S, strictOffset: true, parent: animGroup
        });
    }

    // 5. Rear-Left Psychic Energy Core Vat (core_pivot, radial_y AO)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.54 * S, L.deckY + 0.62 * S, L.rearZ - L.rearD * 0.5 - 0.14 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.26 * S],
        [L.rCore * 0.78, -0.26 * S],
        [L.rCore, -0.14 * S],
        [L.rCore, 0.14 * S],
        [L.rCore * 0.78, 0.26 * S],
        [0, 0.26 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('grinder_energy_core_vat', coreGeo, matCore, false)));
    coreGeo.dispose();

    const coreCapGeo = makeLatheProfile([[0, 0], [L.rCore * 1.18, 0], [L.rCore * 1.18, 0.06 * S], [L.rCore * 0.96, 0.08 * S], [0, 0.08 * S]], 14);
    const coreBotCap = makeMesh('grinder_core_cap_bot', coreCapGeo, matBrass);
    coreBotCap.position.set(-0.54 * S, L.deckY + 0.30 * S, L.rearZ - L.rearD * 0.5 - 0.14 * S);
    const coreTopCap = makeMesh('grinder_core_cap_top', coreCapGeo, matBrass);
    coreTopCap.position.set(-0.54 * S, L.deckY + 0.88 * S, L.rearZ - L.rearD * 0.5 - 0.14 * S);
    animGroup.add(coreBotCap, coreTopCap);
    coreCapGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [-0.54 * S, L.deckY + 0.92 * S, L.rearZ - L.rearD * 0.5 - 0.14 * S],
        [-0.54 * S, L.deckY + 1.06 * S, L.rearZ - L.rearD * 0.5 - 0.10 * S],
        [-0.54 * S, L.deckY + 1.06 * S, L.rearZ]
    ], 0.036 * S, 10, 8);
    animGroup.add(makeMesh('grinder_core_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // 6. Standard Flanged Pipe Ports (port_a on -X, port_b on -Z)
    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0], [L.rFlange, 0], [L.rFlange, 0.045 * S],
        [0.12 * S, 0.045 * S], [0.12 * S, 0.18 * S], [0.085 * S, 0.18 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('grinder_pipe_port_a', flangeGeo, matHousing));
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-L.rearW * 0.5 + 0.02 * S, L.deckY + 0.58 * S, L.rearZ);
    const portB = markNamedPart(makeMesh('grinder_pipe_port_b', flangeGeo, matHousing));
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(0.54 * S, L.deckY + 0.42 * S, L.rearZ - L.rearD * 0.5 + 0.02 * S);
    animGroup.add(portA, portB);
    flangeGeo.dispose();

    // 7. Structure Knob A: Front Armored Intake Ramp & Guide Rails
    let rampGroup = null;
    if (L.hasIntakeRamp) {
        rampGroup = makeMesh(
            'grinder_intake_ramp_deck',
            bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, 0],
                [0.74 * S, 0],
                [0.74 * S, 0.09 * S],
                [0.06 * S, 0.42 * S],
                [0, 0.42 * S]
            ], L.bayHalfW * 1.94, 0.018 * S, { axis: 'x', bevelSegments: 1 })),
            matHousing
        );
        rampGroup.position.set(0, L.deckY - 0.02 * S, 0.64 * S);
        markNamedPart(rampGroup);
        animGroup.add(rampGroup);

        const railGeo = makeBeveledExtrude([
            [0, 0],
            [0.76 * S, 0],
            [0.76 * S, 0.22 * S],
            [0, 0.54 * S]
        ], 0.09 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 });
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`grinder_ramp_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matArmor);
            rail.position.set(sgn * (L.bayHalfW + 0.02 * S), L.deckY - 0.02 * S, 0.64 * S);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const rollerGeo = makeLatheProfile([[0, -L.bayHalfW * 0.90], [0.032 * S, -L.bayHalfW * 0.90], [0.032 * S, L.bayHalfW * 0.90], [0, L.bayHalfW * 0.90]], 10);
        rollerGeo.rotateZ(Math.PI * 0.5);
        for (let r = 0; r < 3; r++) {
            const t = (r + 0.5) / 3;
            const roller = makeMesh(`grinder_ramp_roller_${r + 1}`, rollerGeo, matBrass);
            roller.position.set(0, L.deckY + 0.34 * S - t * 0.24 * S, 0.74 * S + t * 0.52 * S);
            animGroup.add(roller);
        }
        rollerGeo.dispose();
    }

    // 8. Structure Knob B: Twin Rear Exhaust Stacks + Asymmetric Yuri Psychic Beacon Spire
    let spireGroup = null;
    if (L.hasExhaustStacks) {
        const stackGeo = makeLatheProfile([
            [0, 0], [L.rStack * 1.25, 0], [L.rStack * 1.25, 0.08 * S],
            [L.rStack, 0.12 * S], [L.rStack * 0.92, 0.74 * S],
            [L.rStack * 1.12, 0.80 * S], [L.rStack * 0.82, 0.84 * S], [0, 0.84 * S]
        ], 14);
        for (const [idx, ox] of [0.22 * S, 0.58 * S].entries()) {
            const stack = makeMesh(`grinder_exhaust_stack_${idx + 1}`, stackGeo, matHousing);
            stack.position.set(ox, L.deckY + L.rearH - 0.02 * S, L.rearZ - 0.02 * S);
            stack.rotation.x = -0.10;
            animGroup.add(stack);
        }
        stackGeo.dispose();

        // Asymmetric Yuri Psychic Beacon Spire on rear-left (-X)
        const spireMastGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.14 * S],
            [0.068 * S, 0.24 * S], [0.048 * S, 0.86 * S], [0, 0.88 * S]
        ], 12);
        spireGroup = markNamedPart(makeMesh('grinder_psychic_spire', spireMastGeo, matArmor));
        spireGroup.position.set(-0.56 * S, L.deckY + L.rearH - 0.02 * S, L.rearZ);
        animGroup.add(spireGroup);
        spireMastGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.145 * S, 0.022 * S, 8, 18);
        ringGeo.rotateX(Math.PI * 0.5);
        for (let k = 0; k < 2; k++) {
            const ring = makeMesh(`grinder_spire_ring_${k + 1}`, ringGeo, matBrass);
            ring.scale.setScalar(1.0 - k * 0.22);
            ring.position.set(-0.56 * S, L.deckY + L.rearH + 0.36 * S + k * 0.22 * S, L.rearZ);
            animGroup.add(ring);
        }
        ringGeo.dispose();

        const spireOrb = markNamedPart(makeMesh('grinder_psychic_orb', new THREE.SphereGeometry(0.105 * S, 12, 10), matGlow, false));
        spireOrb.position.set(-0.56 * S, L.deckY + L.rearH + 0.90 * S, L.rearZ);
        animGroup.add(spireOrb);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.rearW * 0.5 - 0.16 * S, L.deckY + 0.58 * S, L.rearZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.54 * S, L.deckY + 0.42 * S, L.rearZ - L.rearD * 0.5 - 0.16 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket(
        'beacon_fx',
        animGroup,
        L.hasExhaustStacks
            ? [-0.56 * S, L.deckY + L.rearH + 1.02 * S, L.rearZ]
            : [0, L.deckY + L.wallH + 0.52 * S, 0.56 * S],
        [0, 0, 0],
        { accepts: ['vfx_status'] }
    );

    addAutoCollider([baseSlab, rearBlock, gantryArch], { name: 'col_grinder_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (rampGroup) {
        addAutoCollider(rampGroup, { name: 'col_grinder_ramp', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }
    if (spireGroup) {
        addAutoCollider(spireGroup, { name: 'col_grinder_spire', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }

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