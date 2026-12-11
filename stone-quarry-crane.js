// Asset: stone_quarry_crane | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Slewing timber-and-iron quarry jib crane with geared winch, twin luffing pistons, counterweight cage, and stone hoist

export const meta = {
    id: 'stone_quarry_crane',
    name: 'Stone Quarry Crane',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'heavy_hoist', 'pipe_ports'],
    sceneTags: ['crane', 'quarry', 'stone', 'hoist', 'construction', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quarry_timber', options: ['quarry_timber', 'hazard_ochre', 'iron_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasCounterweightCage: { type: 'boolean', group: 'structure', default: true },
        hasStoneLoad: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Quarry Timber Rig',
            values: { colorway: 'quarry_timber', accentColor: '', boomReach: 1.0, hasCounterweightCage: true, hasStoneLoad: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Basalt Hoist',
            values: { colorway: 'iron_basalt', accentColor: '', boomReach: 0.8, hasCounterweightCage: false, hasStoneLoad: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Ochre Derrick',
            values: { colorway: 'hazard_ochre', accentColor: '', boomReach: 1.25, hasCounterweightCage: true, hasStoneLoad: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Quarry',
            values: { colorway: 'quarry_timber', accentColor: '#FF9E2C', boomReach: 1.05, hasCounterweightCage: true, hasStoneLoad: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unloaded Reach Jib',
            values: { colorway: 'hazard_ochre', accentColor: '#00E5FF', boomReach: 1.15, hasCounterweightCage: true, hasStoneLoad: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['quarry_stone_block_pallet', 'quarry_ore_cart', 'heavy_rock_crusher', 'timber_loading_derrick'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quarry_timber', 'hazard_ochre', 'iron_basalt'], 'quarry_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.8, 1.25, 1.0);
    const hasCounterweightCage = options.hasCounterweightCage !== undefined ? Boolean(options.hasCounterweightCage) : true;
    const hasStoneLoad = options.hasStoneLoad !== undefined ? Boolean(options.hasStoneLoad) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, hasCounterweightCage, hasStoneLoad, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        quarry_timber: {
            timber: '#9C6B3F',
            timberDark: '#6E4726',
            iron: '#3A414A',
            steel: '#B8C4D0',
            brass: '#D4A24C',
            stone: '#7A828E',
            stoneLoad: '#929AA6',
            glow: '#FF9E2C'
        },
        hazard_ochre: {
            timber: '#D48A28',
            timberDark: '#8C5418',
            iron: '#2E343D',
            steel: '#C4CFD9',
            brass: '#E2B44F',
            stone: '#707884',
            stoneLoad: '#8A929E',
            glow: '#FF9E2C'
        },
        iron_basalt: {
            timber: '#525964',
            timberDark: '#363C45',
            iron: '#2A3038',
            steel: '#B8C4D0',
            brass: '#C99642',
            stone: '#5E6570',
            stoneLoad: '#7E8694',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.quarry_timber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boomElevRad = 38 * Math.PI / 180;
    const L = strictLayout({
        S,
        boomReach,
        boomElevRad,
        plinthLowerW: 1.92 * S,
        plinthLowerH: 0.24 * S,
        plinthLowerD: 1.92 * S,
        plinthUpperW: 1.48 * S,
        plinthUpperH: 0.28 * S,
        plinthUpperD: 1.48 * S,
        slewBaseH: 0.14 * S,
        slewY: 0.64 * S,
        rSlew: 0.56 * S,
        deckW: 1.34 * S,
        deckH: 0.14 * S,
        deckD: 1.48 * S,
        aframeHalfX: 0.42 * S,
        crownY: 1.42 * S,
        crownZ: -0.10 * S,
        winchY: 0.48 * S,
        winchZ: -0.16 * S,
        rWinch: 0.19 * S,
        rGear: 0.28 * S,
        boomPivotY: 0.36 * S,
        boomPivotZ: 0.44 * S,
        boomLen: 2.42 * S * boomReach,
        rSheave: 0.17 * S,
        cableDrop: (0.94 + 0.18 * (boomReach - 0.8)) * S,
        stoneW: 0.62 * S,
        stoneH: 0.46 * S,
        stoneD: 0.52 * S
    });

    const matStone = makeMat('mat_crane_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneLoad = makeMat('mat_crane_stone_load', 'stone_mineral', {
        color: pal.stoneLoad, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_crane_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matTimberDark = makeMat('mat_crane_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.76, metalness: 0.04
    });
    const matIron = makeMat('mat_crane_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_crane_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGearX = makeMat('mat_crane_gear_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matDrumX = makeMat('mat_crane_drum_x', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_crane_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_crane_lantern', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quarry_timber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_stone) matByName.mat_crane_stone.color.set(p.stone);
        if (matByName.mat_crane_stone_load) matByName.mat_crane_stone_load.color.set(p.stoneLoad);
        if (matByName.mat_crane_timber) matByName.mat_crane_timber.color.set(p.timber);
        if (matByName.mat_crane_timber_dark) matByName.mat_crane_timber_dark.color.set(p.timberDark);
        if (matByName.mat_crane_iron) matByName.mat_crane_iron.color.set(p.iron);
        if (matByName.mat_crane_steel) matByName.mat_crane_steel.color.set(p.steel);
        if (matByName.mat_crane_gear_x) matByName.mat_crane_gear_x.color.set(p.brass);
        if (matByName.mat_crane_drum_x) matByName.mat_crane_drum_x.color.set(p.iron);
        if (matByName.mat_crane_brass) matByName.mat_crane_brass.color.set(p.brass);
        if (matByName.mat_crane_lantern) {
            matByName.mat_crane_lantern.color.set(g);
            setDayEmissive(matByName.mat_crane_lantern, g, 0.32);
            setNightEmissive(matByName.mat_crane_lantern, g, 1.65);
        }
    });

    // 1. Static Masonry Plinth, Outriggers & Fixed Slewing Ring (animGroup)
    const plinthLower = markNamedPart(makeMesh(
        'crane_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.035 * S, 2, 2.45)),
        matStone
    ));
    plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
    animGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh(
        'crane_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.032 * S, 2, 2.5)),
        matStone
    ));
    plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5, 0);
    animGroup.add(plinthUpper);

    const outriggerPadGeo = makeRoundedBox(0.30 * S, 0.10 * S, 0.30 * S, 0.018 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`crane_outrigger_pad_${tag}`, outriggerPadGeo, matIron);
            pad.position.set(sx * 0.84 * S, 0.05 * S, sz * 0.84 * S);
            animGroup.add(pad);

            const bolt = makeMesh(`crane_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * 0.84 * S, 0.108 * S, sz * 0.84 * S);
            animGroup.add(bolt);

            makeStrutBetween(
                `crane_outrigger_strut_${tag}`,
                [sx * 0.62 * S, L.plinthLowerH + L.plinthUpperH - 0.06 * S, sz * 0.62 * S],
                [sx * 0.84 * S, 0.08 * S, sz * 0.84 * S],
                [0.052 * S, 0.064 * S],
                matIron,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    outriggerPadGeo.dispose();
    boltGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 1.06, 0],
        [L.rSlew * 1.06, 0.05 * S],
        [L.rSlew * 0.94, 0.07 * S],
        [L.rSlew * 0.94, L.slewBaseH],
        [0, L.slewBaseH]
    ], 24);
    const slewRing = markNamedPart(makeMesh('crane_slew_ring_base', bakeConvexEdgeHighlight(slewRingGeo), matIron));
    slewRing.position.set(0, L.plinthLowerH + L.plinthUpperH - 0.02 * S, 0);
    animGroup.add(slewRing);

    const portFlangeGeo = makeLatheProfile([
        [0.07 * S, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S],
        [0.095 * S, 0.035 * S], [0.095 * S, 0.14 * S], [0.07 * S, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`crane_power_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.plinthUpperW * 0.5), L.plinthLowerH + L.plinthUpperH * 0.5, 0);
        animGroup.add(port);
    }
    portFlangeGeo.dispose();

    const matPlacard = makeCanvasDecal('mat_crane_placard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(28 + i * 76, 28, 42, 22);
            ctx2d.fillRect(28 + i * 76, h - 50, 42, 22);
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('QUARRY RIG 04', w * 0.5, h * 0.42, w - 64);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('MAX LOAD 12T', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.25 });

    mountSurfaceDecal('crane_front_placard', plinthUpper, matPlacard, [0.76 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('crane_rear_placard', plinthUpper, matPlacard, [0.64 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Rotating Turret Assembly (turret_yaw_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const deckMesh = markNamedPart(makeMesh(
        'crane_turntable_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.028 * S, 2, 2.55)),
        matIron
    ));
    deckMesh.position.set(0, L.deckH * 0.5, -0.06 * S);
    turretYaw.add(deckMesh);

    const deckPlankGeo = makeRoundedBox(L.deckW - 0.14 * S, 0.036 * S, L.deckD - 0.16 * S, 0.012 * S, 2, 2.5);
    const deckPlank = makeMesh('crane_turntable_planking', deckPlankGeo, matTimberDark);
    deckPlank.position.set(0, L.deckH + 0.012 * S, -0.06 * S);
    turretYaw.add(deckPlank);

    // Twin A-frame Kingpost Gantry
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `crane_aframe_front_${sideTag}`,
            [sgn * L.aframeHalfX, L.deckH - 0.02 * S, 0.42 * S],
            [sgn * 0.34 * S, L.crownY, L.crownZ],
            [0.072 * S, 0.062 * S],
            matTimber,
            { embed: 0.03 * S, radialSeg: 8, parent: turretYaw }
        );
        makeStrutBetween(
            `crane_aframe_rear_${sideTag}`,
            [sgn * L.aframeHalfX, L.deckH - 0.02 * S, -0.56 * S],
            [sgn * 0.34 * S, L.crownY, L.crownZ],
            [0.072 * S, 0.062 * S],
            matTimber,
            { embed: 0.03 * S, radialSeg: 8, parent: turretYaw }
        );

        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.30 * S, 0.34 * S, 0.018 * S, 2, 2.5));
        const cheek = makeMesh(`crane_trunnion_cheek_${sideTag}`, cheekGeo, matIron);
        cheek.position.set(sgn * L.aframeHalfX, L.boomPivotY - 0.04 * S, L.boomPivotZ - 0.04 * S);
        turretYaw.add(cheek);

        const crownBracketGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.24 * S, 0.016 * S, 2, 2.5);
        const crownBracket = makeMesh(`crane_crown_bracket_${sideTag}`, crownBracketGeo, matIron);
        crownBracket.position.set(sgn * 0.34 * S, L.crownY, L.crownZ);
        turretYaw.add(crownBracket);
    }

    const crownBeam = markNamedPart(makeMesh(
        'crane_crown_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.15 * S, 0.20 * S, 0.024 * S, 2, 2.5)),
        matTimberDark
    ));
    crownBeam.position.set(0, L.crownY + 0.02 * S, L.crownZ);
    turretYaw.add(crownBeam);

    const midTieBeam = makeMesh(
        'crane_aframe_mid_tie',
        makeRoundedBox(0.84 * S, 0.10 * S, 0.12 * S, 0.016 * S, 2, 2.5),
        matIron
    );
    midTieBeam.position.set(0, 0.80 * S, -0.34 * S);
    turretYaw.add(midTieBeam);

    // Winch Drum & Spur Gear (gear_pivot, concentric on local X with radial_x AO)
    const winchBearingGeo = makeRoundedBox(0.08 * S, 0.38 * S, 0.20 * S, 0.016 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const bearing = makeMesh(`crane_winch_bearing_${sgn > 0 ? 'l' : 'r'}`, winchBearingGeo, matIron);
        bearing.position.set(sgn * 0.42 * S, L.deckH + 0.18 * S, L.winchZ);
        turretYaw.add(bearing);
    }
    winchBearingGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [0, L.winchY, L.winchZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumProfile = [
        [0, -0.36 * S],
        [L.rWinch * 1.18, -0.36 * S],
        [L.rWinch * 1.18, -0.31 * S],
        [L.rWinch * 0.92, -0.31 * S],
        [L.rWinch, -0.24 * S],
        [L.rWinch * 0.93, -0.16 * S],
        [L.rWinch, -0.08 * S],
        [L.rWinch * 0.93, 0],
        [L.rWinch, 0.08 * S],
        [L.rWinch * 0.93, 0.16 * S],
        [L.rWinch, 0.24 * S],
        [L.rWinch * 0.92, 0.31 * S],
        [L.rWinch * 1.18, 0.31 * S],
        [L.rWinch * 1.18, 0.36 * S],
        [0, 0.36 * S]
    ];
    const drumGeo = makeLatheProfile(drumProfile, 18);
    drumGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('crane_winch_drum', drumGeo, matDrumX)));

    const axleGeo = makeLatheProfile([
        [0, -0.52 * S], [0.055 * S, -0.52 * S], [0.055 * S, 0.52 * S], [0, 0.52 * S]
    ], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('crane_winch_axle', axleGeo, matGearX));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
        0.075 * S,
        0.012 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    const cogMeshL = markNamedPart(makeMesh('crane_winch_gear_r', cogGeo, matGearX));
    cogMeshL.position.set(-0.49 * S, 0, 0);
    gearPivot.add(cogMeshL);

    const brakeWheelGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rGear * 0.82, -0.04 * S], [L.rGear * 0.82, 0.04 * S], [0, 0.04 * S]
    ], 16);
    brakeWheelGeo.rotateZ(Math.PI * 0.5);
    const brakeWheel = makeMesh('crane_winch_brake_l', brakeWheelGeo, matDrumX);
    brakeWheel.position.set(0.49 * S, 0, 0);
    gearPivot.add(brakeWheel);

    // Asymmetric Operator Control Pedestal, Load Gauge & Work Lantern (+X side of turret)
    const consoleBox = markNamedPart(makeMesh(
        'crane_operator_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.54 * S, 0.28 * S, 0.022 * S, 2, 2.5)),
        matIron
    ));
    consoleBox.position.set(0.55 * S, L.deckH + 0.26 * S, 0.32 * S);
    turretYaw.add(consoleBox);

    const leverShaftGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.22 * S], [0.042 * S, 0.25 * S], [0, 0.28 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const lever = makeMesh(`crane_control_lever_${i + 1}`, leverShaftGeo, i === 0 ? matBrass : matSteel);
        lever.position.set((0.49 + i * 0.11) * S, L.deckH + 0.51 * S, 0.32 * S);
        lever.rotation.x = (i === 0 ? 0.22 : -0.18);
        turretYaw.add(lever);
    }
    leverShaftGeo.dispose();

    const dialBezelGeo = makeLatheProfile([
        [0, -0.02 * S], [0.105 * S, -0.02 * S], [0.105 * S, 0.03 * S], [0.092 * S, 0.03 * S], [0, 0.03 * S]
    ], 18);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('crane_tension_gauge_bezel', dialBezelGeo, matBrass);
    dialBezel.position.set(0.55 * S, L.deckH + 0.36 * S, 0.465 * S);
    turretYaw.add(dialBezel);

    const matTensionGauge = makeCanvasDecal('mat_crane_tension_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.15, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('crane_tension_gauge_face', dialBezel, matTensionGauge, [0.17 * S, 0.17 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    // Asymmetric Work Lantern Post on +X Console Corner
    makeStrutBetween(
        'crane_lantern_post',
        [0.60 * S, L.deckH + 0.46 * S, 0.22 * S],
        [0.64 * S, 1.12 * S, 0.24 * S],
        [0.028 * S, 0.022 * S],
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: turretYaw }
    );
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.075 * S, 0.055 * S], [0.02 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    const lanternCap = makeMesh('crane_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(0.64 * S, 1.14 * S, 0.24 * S);
    const lanternBulb = markNamedPart(makeMesh('crane_work_lantern', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false));
    lanternBulb.position.set(0.64 * S, 1.09 * S, 0.24 * S);
    turretYaw.add(lanternCap, lanternBulb);

    // Optional Rear Stone Counterweight Cage (Structure Knob)
    if (hasCounterweightCage) {
        const cwBeamGeo = makeRoundedBox(0.10 * S, 0.11 * S, 0.96 * S, 0.016 * S, 2, 2.5);
        for (const sgn of [-1, 1]) {
            const cwBeam = makeMesh(`crane_cw_beam_${sgn > 0 ? 'l' : 'r'}`, cwBeamGeo, matIron);
            cwBeam.position.set(sgn * 0.38 * S, L.deckH + 0.04 * S, -0.88 * S);
            turretYaw.add(cwBeam);
        }
        cwBeamGeo.dispose();

        const cwTray = markNamedPart(makeMesh(
            'crane_cw_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(1.04 * S, 0.14 * S, 0.62 * S, 0.022 * S, 2, 2.5)),
            matTimberDark
        ));
        cwTray.position.set(0, L.deckH + 0.14 * S, -1.04 * S);
        turretYaw.add(cwTray);

        const cwRailGeo = makeRoundedBox(1.06 * S, 0.06 * S, 0.05 * S, 0.010 * S, 1, 2.6);
        for (const sz of [-0.74 * S, -1.34 * S]) {
            const rail = makeMesh(`crane_cw_rail_${sz < -1.0 * S ? 'b' : 'f'}`, cwRailGeo, matIron);
            rail.position.set(0, L.deckH + 0.44 * S, sz);
            turretYaw.add(rail);
        }
        cwRailGeo.dispose();

        const cwPostGeo = makeRoundedBox(0.065 * S, 0.38 * S, 0.065 * S, 0.012 * S, 1, 2.6);
        for (const sx of [-0.48 * S, 0.48 * S]) {
            for (const sz of [-0.76 * S, -1.32 * S]) {
                const post = makeMesh(`crane_cw_post_${sx > 0 ? 'l' : 'r'}_${sz < -1.0 * S ? 'b' : 'f'}`, cwPostGeo, matIron);
                post.position.set(sx, L.deckH + 0.34 * S, sz);
                turretYaw.add(post);
            }
        }
        cwPostGeo.dispose();

        const ballastSpecs = [
            { x: -0.28 * S, y: L.deckH + 0.38 * S, z: -1.04 * S, r: 0.22 * S, sx: 1.05, sy: 0.92, sz: 1.0, seed: 11 },
            { x: 0.24 * S, y: L.deckH + 0.36 * S, z: -1.06 * S, r: 0.21 * S, sx: 1.0, sy: 0.88, sz: 1.08, seed: 23 },
            { x: -0.02 * S, y: L.deckH + 0.44 * S, z: -1.02 * S, r: 0.20 * S, sx: 1.12, sy: 0.86, sz: 0.95, seed: 37 }
        ];
        for (let b = 0; b < ballastSpecs.length; b++) {
            const bs = ballastSpecs[b];
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bs.r, {
                wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: bs.sx, scaleY: bs.sy, scaleZ: bs.sz, seed: bs.seed
            })));
            const rock = makeMesh(`crane_ballast_stone_${b + 1}`, rockGeo, matStone);
            rock.position.set(bs.x, bs.y, bs.z);
            turretYaw.add(rock);
        }
    }

    // 3. Articulated Luffing Jib Boom (boom_pivot -> boom_offset)
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYaw, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-28, 18] }
    }));

    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-L.boomElevRad, 0, 0] });

    const boomPinGeo = makeLatheProfile([
        [0, -0.48 * S], [0.068 * S, -0.48 * S], [0.068 * S, 0.48 * S], [0, 0.48 * S]
    ], 12);
    boomPinGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(makeMesh('crane_boom_trunnion_pin', boomPinGeo, matBrass));

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `crane_boom_spar_${sideTag}`,
            [sgn * 0.34 * S, 0, -0.04 * S],
            [sgn * 0.16 * S, 0, L.boomLen],
            [0.078 * S, 0.056 * S],
            matTimber,
            { embed: 0.025 * S, radialSeg: 8, parent: boomOffset }
        );
    }

    const crossCount = 4;
    for (let c = 0; c < crossCount; c++) {
        const frac = 0.18 + c * 0.22;
        const zPos = L.boomLen * frac;
        const halfSpan = (0.34 - (0.34 - 0.16) * frac) * S;
        const tieGeo = makeRoundedBox(halfSpan * 2 + 0.06 * S, 0.07 * S, 0.08 * S, 0.012 * S, 1, 2.5);
        const tie = makeMesh(`crane_boom_cross_tie_${c + 1}`, tieGeo, matIron);
        tie.position.set(0, 0, zPos);
        boomOffset.add(tie);

        if (c < crossCount - 1) {
            const nextFrac = 0.18 + (c + 1) * 0.22;
            const zNext = L.boomLen * nextFrac;
            const nextHalfSpan = (0.34 - (0.34 - 0.16) * nextFrac) * S;
            const dir = c % 2 === 0 ? 1 : -1;
            makeStrutBetween(
                `crane_boom_diag_${c + 1}`,
                [dir * halfSpan, 0, zPos],
                [-dir * nextHalfSpan, 0, zNext],
                [0.028 * S, 0.028 * S],
                matIron,
                { embed: 0.015 * S, radialSeg: 6, parent: boomOffset }
            );
        }
    }

    // Boom Headblock & Top Sheave Pulley (rotor_pivot)
    const headCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.26 * S, 0.30 * S, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`crane_headblock_cheek_${sgn > 0 ? 'l' : 'r'}`, headCheekGeo, matIron);
        cheek.position.set(sgn * 0.14 * S, 0, L.boomLen + 0.04 * S);
        boomOffset.add(cheek);
    }
    headCheekGeo.dispose();

    const sheavePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', boomOffset, [0, 0, L.boomLen + 0.06 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sheaveGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rSheave, -0.06 * S], [L.rSheave, -0.032 * S],
        [L.rSheave * 0.78, 0], [L.rSheave, 0.032 * S], [L.rSheave, 0.06 * S], [0, 0.06 * S]
    ], 18);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    sheavePivot.add(markNamedPart(makeMesh('crane_top_sheave', sheaveGeo, matGearX)));

    // Twin Coupled Luffing Hydraulic Pistons (look_at_pair across turretYaw -> boomOffset)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `boom_luff_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw,
            [sgn * 0.30 * S, L.crownY - 0.08 * S, L.crownZ + 0.12 * S],
            boomOffset,
            [sgn * 0.26 * S, 0.07 * S, L.boomLen * 0.44],
            [0.046 * S, 0.026 * S],
            { cylinder: matIron, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 1.45 }
        );
    }

    // 4. Plumb Hoist Cable, Hook Block & Optional Suspended Quarry Stone Load
    const hoistPivot = markNamedPart(mountPivotAtLocal('hoist_pivot', boomOffset, [0, 0, L.boomLen + 0.06 * S], {
        role: 'hoist_pendulum',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));
    const hoistOffset = makeOffsetGroup(hoistPivot, 'hoist_offset', { rot: [L.boomElevRad, 0, 0] });

    const cableGeo = makeTaperedTube(
        [[0, -0.02 * S, 0], [0, -L.cableDrop * 0.5, 0], [0, -L.cableDrop, 0]],
        [0.022 * S, 0.022 * S, 0.022 * S],
        8,
        8
    );
    hoistOffset.add(makeMesh('crane_hoist_cable', cableGeo, matSteel));

    const hookBlock = markNamedPart(makeMesh(
        'crane_hook_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.16 * S, 0.028 * S, 2, 2.5)),
        matBrass
    ));
    hookBlock.position.set(0, -L.cableDrop - 0.08 * S, 0);
    hoistOffset.add(hookBlock);

    const hookCurve = [
        [0, -L.cableDrop - 0.18 * S, 0],
        [0, -L.cableDrop - 0.27 * S, 0.02 * S],
        [0, -L.cableDrop - 0.36 * S, 0.07 * S],
        [0, -L.cableDrop - 0.39 * S, 0.01 * S],
        [0, -L.cableDrop - 0.36 * S, -0.08 * S],
        [0, -L.cableDrop - 0.28 * S, -0.10 * S]
    ];
    const hookGeo = makeTaperedTube(hookCurve, [0.032 * S, 0.030 * S, 0.032 * S, 0.030 * S, 0.026 * S, 0.018 * S], 14, 8);
    hoistOffset.add(markNamedPart(makeMesh('crane_forged_hook', hookGeo, matIron)));

    if (hasStoneLoad) {
        const stoneCenterY = -L.cableDrop - 0.58 * S - L.stoneH * 0.5;
        const stoneLoad = markNamedPart(makeMesh(
            'crane_quarry_stone_load',
            bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.stoneW, L.stoneH, L.stoneD, 0.036 * S, 2, 2.35))),
            matStoneLoad
        ));
        stoneLoad.position.set(0, stoneCenterY, 0);
        hoistOffset.add(stoneLoad);

        const clampPadGeo = makeRoundedBox(0.06 * S, 0.16 * S, 0.22 * S, 0.012 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const clampPad = makeMesh(`crane_tong_pad_${sideTag}`, clampPadGeo, matIron);
            clampPad.position.set(sgn * (L.stoneW * 0.5 + 0.012 * S), stoneCenterY + 0.04 * S, 0);
            hoistOffset.add(clampPad);

            makeStrutBetween(
                `crane_tong_arm_${sideTag}`,
                [0, -L.cableDrop - 0.36 * S, 0],
                [sgn * (L.stoneW * 0.5 + 0.02 * S), stoneCenterY + 0.06 * S, 0],
                [0.022 * S, 0.024 * S],
                matSteel,
                { embed: 0.015 * S, radialSeg: 6, parent: hoistOffset }
            );
        }
        clampPadGeo.dispose();
    }

    // 5. Sockets & Colliders
    addSocket('claw_tip', hoistOffset, [0, -L.cableDrop - 0.36 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('port_a', animGroup, [-L.plinthUpperW * 0.5 - 0.14 * S, L.plinthLowerH + L.plinthUpperH * 0.5, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.plinthUpperW * 0.5 + 0.14 * S, L.plinthLowerH + L.plinthUpperH * 0.5, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthLower, plinthUpper, slewRing], { name: 'col_crane_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_crane_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(boomOffset, { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });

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