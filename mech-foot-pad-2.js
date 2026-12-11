// Asset: mech_foot_pad | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Articulated heavy mech foot assembly with rotary ankle slew-ring, telescoping hydraulic pistons & splayed stabilizer claws
// Rig: rotary_mechanism | Sub-Archetype: 16C_precision_machinery | Pivot: bottom-center

export const meta = {
    id: 'mech_foot_pad',
    name: 'Mech Foot Pad',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_damping', 'pipe_ports'],
    sceneTags: ['mech', 'foot_pad', 'mecha', 'hydraulic', 'piston', 'stabilizer', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'ace_white', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toeCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasAnkleArmor: { type: 'boolean', group: 'structure', default: true },
        stanceSplay: { type: 'number', group: 'proportion', default: 0.15, min: 0.0, max: 0.35, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Tri-Claw',
            values: { colorway: 'tactical_olive', accentColor: '', toeCount: 3, hasAnkleArmor: true, stanceSplay: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Twin-Claw',
            values: { colorway: 'hazard_amber', accentColor: '', toeCount: 2, hasAnkleArmor: false, stanceSplay: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan Wide-Stance',
            values: { colorway: 'ace_white', accentColor: '', toeCount: 3, hasAnkleArmor: true, stanceSplay: 0.30, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ground-Lock Active',
            values: { colorway: 'tactical_olive', accentColor: '#00E5FF', toeCount: 3, hasAnkleArmor: true, stanceSplay: 0.20, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ace Twin-Claw Armored',
            values: { colorway: 'ace_white', accentColor: '#FF9E2C', toeCount: 2, hasAnkleArmor: true, stanceSplay: 0.25, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_knee_actuator', 'mech_hydraulic_shin', 'mech_shoulder_pauldron', 'mech_hangar_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'ace_white', 'hazard_amber'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toeCount = clampInt(options.toeCount, 2, 3, 3);
    const hasAnkleArmor = options.hasAnkleArmor !== undefined ? Boolean(options.hasAnkleArmor) : true;
    const stanceSplay = clamp(options.stanceSplay, 0.0, 0.35, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, toeCount, hasAnkleArmor, stanceSplay, nightMode, scale: S });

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
        tactical_olive: { armor: '#4B5B4A', trim: '#343B44', brass: '#D4A24C', rubber: '#22262C', chrome: '#C2CDD8', glow: '#00E5FF' },
        ace_white: { armor: '#DCE4EC', trim: '#384152', brass: '#D8A84E', rubber: '#20242A', chrome: '#CED8E2', glow: '#FF9E2C' },
        hazard_amber: { armor: '#D68E2A', trim: '#2E343D', brass: '#C49A45', rubber: '#1F2329', chrome: '#B8C4D0', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        soleW: 0.78 * S,
        soleH: 0.085 * S,
        soleD: 0.84 * S,
        deckW: 0.74 * S,
        deckH: 0.15 * S,
        deckD: 0.78 * S,
        archW: 0.62 * S,
        archH: 0.19 * S,
        archD: 0.64 * S,
        ankleRingY: 0.43 * S,
        rAnkleGear: 0.25 * S,
        rAnkleBall: 0.145 * S,
        clevisTopY: 0.30 * S,
        frontHingeY: 0.135 * S,
        frontHingeZ: 0.37 * S,
        toeLen: 0.46 * S,
        toeW: (toeCount === 3 ? 0.235 : 0.31) * S,
        toeH: 0.135 * S,
        heelHingeY: 0.135 * S,
        heelHingeZ: -0.37 * S,
        heelLen: 0.38 * S,
        heelW: 0.44 * S,
        heelH: 0.125 * S,
        rPistonCyl: 0.030 * S,
        rPistonRod: 0.017 * S,
        rGauge: 0.068 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matArmor = makeMat('mat_foot_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.26, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_foot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_foot_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matChrome = makeMat('mat_foot_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_foot_slew_gear', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_foot_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_foot_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foot_armor) matByName.mat_foot_armor.color.set(p.armor);
        if (matByName.mat_foot_trim) matByName.mat_foot_trim.color.set(p.trim);
        if (matByName.mat_foot_brass) matByName.mat_foot_brass.color.set(p.brass);
        if (matByName.mat_foot_beacon) {
            matByName.mat_foot_beacon.color.set(g);
            setDayEmissive(matByName.mat_foot_beacon, g, 0.30);
            setNightEmissive(matByName.mat_foot_beacon, g, 1.55);
        }
    });

    // ---- 1. Primary Chassis Sole, Vibration Treads & Central Carriage ----
    const soleMesh = markNamedPart(makeMesh(
        'foot_rubber_sole',
        makeRoundedBox(L.soleW, L.soleH, L.soleD, 0.022 * S, 2, 2.55, 0.96),
        matRubber
    ));
    soleMesh.position.set(0, L.soleH * 0.5 + 0.012 * S, 0);
    animGroup.add(soleMesh);

    const treadGeo = makeRoundedBox(L.soleW * 0.86, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.6);
    for (let t = 0; t < 4; t++) {
        const tz = (-0.28 + t * 0.186) * S;
        const tread = makeMesh(`foot_tread_rib_${t + 1}`, treadGeo, matRubber);
        tread.position.set(0, 0.016 * S, tz);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const deckMesh = markNamedPart(makeMesh(
        'foot_chassis_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.028 * S, 2, L.smooth, 0.94)),
        matTrim
    ));
    deckMesh.position.set(0, L.soleH + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const archMesh = markNamedPart(makeMesh(
        'foot_upper_arch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.archW, L.archH, L.archD, 0.036 * S, 2, L.smooth, 0.84)),
        matArmor
    ));
    archMesh.position.set(0, L.soleH + L.deckH + L.archH * 0.44, -0.01 * S);
    animGroup.add(archMesh);

    const matStencil = makeCanvasDecal('mat_foot_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(12, 16, w - 24, h - 32);
        ctx2d.fillStyle = '#E5A932';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(22 + i * 38, 22, 20, 18);
        }
        ctx2d.fillStyle = '#EEF4F9';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FP-09', w * 0.5, 92, w - 48);
        ctx2d.fillStyle = '#9FB0C2';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('HEAVY LOCK', w * 0.5, 118, w - 48);
    }, { width: 256, height: 140, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('foot_front_stencil', archMesh, matStencil, [0.30 * S, 0.14 * S], {
        face: '+z',
        offsetUV: [0, 0.01 * S],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // ---- 2. Rotary Ankle Slew-Ring & Gimbal Turret (Zeroed Rest Pose) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.ankleRingY, -0.01 * S], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rAnkleGear, L.rAnkleGear * 0.86, 0.48),
        0.055 * S,
        0.008 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    turretYawPivot.add(markNamedPart(makeMesh('ankle_slew_gear', slewGearGeo, matSlewGear)));
    slewGearGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.03 * S],
        [0.21 * S, -0.03 * S],
        [0.21 * S, 0.045 * S],
        [0.175 * S, 0.065 * S],
        [0.175 * S, 0.105 * S],
        [0.12 * S, 0.12 * S],
        [0, 0.12 * S]
    ], 16);
    turretYawPivot.add(markNamedPart(makeMesh('ankle_bearing_collar', collarGeo, matTrim)));
    collarGeo.dispose();

    const ballMesh = markNamedPart(makeMesh('ankle_ball_joint', new THREE.SphereGeometry(L.rAnkleBall, 14, 12), matChrome));
    ballMesh.position.set(0, 0.155 * S, 0);
    turretYawPivot.add(ballMesh);

    const lugGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.048 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const lug = makeMesh(`ankle_collar_bolt_${i + 1}`, lugGeo, matBrass);
        lug.position.set(Math.cos(a) * 0.185 * S, 0.055 * S, Math.sin(a) * 0.185 * S);
        turretYawPivot.add(lug);
    }
    lugGeo.dispose();

    const clevisEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.20 * S, 0.19 * S, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`ankle_clevis_ear_${sgn > 0 ? 'l' : 'r'}`, clevisEarGeo, matArmor);
        ear.position.set(sgn * 0.125 * S, 0.215 * S, 0);
        turretYawPivot.add(ear);
    }
    clevisEarGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -0.175 * S],
        [0.044 * S, -0.175 * S],
        [0.044 * S, 0.175 * S],
        [0, 0.175 * S]
    ], 12);
    pinGeo.rotateZ(-Math.PI * 0.5);
    const clevisPin = markNamedPart(makeMesh('ankle_clevis_pin', pinGeo, matChrome));
    clevisPin.position.set(0, 0.26 * S, 0);
    turretYawPivot.add(clevisPin);
    pinGeo.dispose();

    // ---- 3. Articulated Front Stabilizer Toes + Telescoping Hydraulic Pistons ----
    const toeConfigs = toeCount === 3
        ? [
            { tag: 'l', x: 0.275 * S, z: L.frontHingeZ - 0.03 * S, yaw: 0.24 + stanceSplay },
            { tag: 'c', x: 0, z: L.frontHingeZ, yaw: 0 },
            { tag: 'r', x: -0.275 * S, z: L.frontHingeZ - 0.03 * S, yaw: -(0.24 + stanceSplay) }
        ]
        : [
            { tag: 'l', x: 0.215 * S, z: L.frontHingeZ, yaw: 0.14 + stanceSplay },
            { tag: 'r', x: -0.215 * S, z: L.frontHingeZ, yaw: -(0.14 + stanceSplay) }
        ];

    const toeKnuckleGeo = makeLatheProfile([
        [0, -0.075 * S],
        [0.048 * S, -0.075 * S],
        [0.048 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 10);
    toeKnuckleGeo.rotateZ(-Math.PI * 0.5);

    for (const tc of toeConfigs) {
        const toePivot = markNamedPart(mountPivotAtLocal(`toe_${tc.tag}_pivot`, animGroup, [tc.x, L.frontHingeY, tc.z], {
            role: 'toe_stabilizer',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-20, 16] }
        }));
        const toeOffset = makeOffsetGroup(toePivot, `toe_${tc.tag}_offset`, { rot: [0, tc.yaw, 0] });

        const knuckle = makeMesh(`toe_${tc.tag}_knuckle`, toeKnuckleGeo, matChrome);
        toeOffset.add(knuckle);

        const toeSole = makeMesh(
            `toe_${tc.tag}_sole`,
            makeRoundedBox(L.toeW * 0.96, 0.062 * S, L.toeLen * 0.94, 0.015 * S, 2, 2.55),
            matRubber
        );
        toeSole.position.set(0, -L.frontHingeY + 0.031 * S, L.toeLen * 0.52);
        toeOffset.add(toeSole);

        const toeCarapace = markNamedPart(makeMesh(
            `toe_${tc.tag}_armor`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.toeW, L.toeH, L.toeLen, 0.022 * S, 2, L.smooth, 0.82)),
            matArmor
        ));
        toeCarapace.position.set(0, -L.frontHingeY + 0.062 * S + L.toeH * 0.45, L.toeLen * 0.50);
        toeOffset.add(toeCarapace);

        const toeBumper = makeMesh(
            `toe_${tc.tag}_bumper`,
            makeRoundedBox(L.toeW * 0.80, 0.068 * S, 0.062 * S, 0.012 * S, 1, 2.5),
            matTrim
        );
        toeBumper.position.set(0, -L.frontHingeY + 0.078 * S, L.toeLen * 0.98);
        toeOffset.add(toeBumper);

        const toeBolt = makeMesh(
            `toe_${tc.tag}_bolt`,
            makeRoundedBox(0.044 * S, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.5),
            matBrass
        );
        toeBolt.position.set(0, -L.frontHingeY + 0.062 * S + L.toeH * 0.90, L.toeLen * 0.68);
        toeOffset.add(toeBolt);

        const anchorChassisX = tc.x * 0.78;
        buildTelescopingPiston(
            `toe_${tc.tag}_piston`,
            animGroup,
            [anchorChassisX, L.soleH + L.deckH + L.archH * 0.72, 0.25 * S],
            toeOffset,
            [0, 0.048 * S, L.toeLen * 0.46],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matTrim, rod: matChrome },
            { embed: 0.018 * S, maxStrokeRatio: 0.45 }
        );
    }
    toeKnuckleGeo.dispose();

    // ---- 4. Articulated Rear Heel Stabilizer + Ground Anchor Clamps ----
    const heelPivot = markNamedPart(mountPivotAtLocal('heel_pivot', animGroup, [0, L.heelHingeY, L.heelHingeZ], {
        role: 'heel_stabilizer',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-16, 22] }
    }));
    const heelOffset = makeOffsetGroup(heelPivot, 'heel_offset', { rot: [0, 0, 0] });

    const heelSole = makeMesh(
        'heel_rubber_sole',
        makeRoundedBox(L.heelW * 0.96, 0.062 * S, L.heelLen * 0.94, 0.015 * S, 2, 2.55),
        matRubber
    );
    heelSole.position.set(0, -L.heelHingeY + 0.031 * S, -L.heelLen * 0.50);
    heelOffset.add(heelSole);

    const heelArmor = markNamedPart(makeMesh(
        'heel_armor_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(L.heelW, L.heelH, L.heelLen, 0.024 * S, 2, L.smooth, 0.84)),
        matArmor
    ));
    heelArmor.position.set(0, -L.heelHingeY + 0.062 * S + L.heelH * 0.46, -L.heelLen * 0.48);
    heelOffset.add(heelArmor);

    const spikeGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.048 * S, 0.04 * S],
        [0.048 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const spike = makeMesh(`heel_anchor_spike_${sgn > 0 ? 'l' : 'r'}`, spikeGeo, matTrim);
        spike.position.set(sgn * 0.175 * S, -L.heelHingeY + 0.016 * S, -L.heelLen * 0.86);
        heelOffset.add(spike);
    }
    spikeGeo.dispose();

    const rearGlowBar = makeMesh(
        'heel_status_strip',
        makeRoundedBox(0.24 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5),
        matGlow,
        false
    );
    rearGlowBar.position.set(0, -L.heelHingeY + 0.125 * S, -L.heelLen * 0.96);
    heelOffset.add(rearGlowBar);

    buildTelescopingPiston(
        'heel_shock_piston',
        animGroup,
        [0, L.soleH + L.deckH + L.archH * 0.72, -0.26 * S],
        heelOffset,
        [0, 0.048 * S, -L.heelLen * 0.48],
        [L.rPistonCyl * 1.15, L.rPistonRod * 1.15],
        { cylinder: matTrim, rod: matChrome },
        { embed: 0.018 * S, maxStrokeRatio: 0.45 }
    );

    // ---- 5. Rear Cooling Louvers & Asymmetric Hydraulic Manifold / Telemetry Pod ----
    const finGeo = makeRoundedBox(0.42 * S, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`foot_rear_cooling_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, L.soleH + L.deckH + 0.02 * S + f * 0.046 * S, -0.345 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Right-side Asymmetric Hydraulic Manifold + Circular Pressure Gauge (outside slew-ring sweep)
    const manifoldBox = markNamedPart(makeMesh(
        'foot_hydraulic_manifold_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.21 * S, 0.30 * S, 0.018 * S, 2, 2.5)),
        matTrim
    ));
    manifoldBox.position.set(-L.deckW * 0.5 - 0.045 * S, L.soleH + L.deckH + 0.04 * S, -0.02 * S);
    animGroup.add(manifoldBox);

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.036 * S],
        [L.rGauge * 0.88, 0.042 * S],
        [0, 0.042 * S]
    ], 16);
    gaugeHousingGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = makeMesh('foot_pressure_gauge_bezel', gaugeHousingGeo, matBrass);
    gaugeHousing.position.set(-L.deckW * 0.5 - 0.105 * S, L.soleH + L.deckH + 0.075 * S, 0.04 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_foot_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('foot_pressure_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '-x',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const hosePoints = [
        [-L.deckW * 0.5 - 0.045 * S, L.soleH + L.deckH + 0.13 * S, -0.10 * S],
        [-L.deckW * 0.5 - 0.06 * S, L.soleH + L.deckH + 0.18 * S, -0.20 * S],
        [-0.24 * S, L.soleH + L.deckH + 0.16 * S, -0.28 * S],
        [-0.16 * S, L.soleH + L.deckH + 0.10 * S, -0.26 * S]
    ];
    animGroup.add(makeMesh('foot_hydraulic_hose_r', makeTaperedTube(hosePoints, 0.022 * S, 12, 8), matRubber));

    // Left-side Diagnostic Ground-Lock Beacon Pod (Asymmetric Counterpart)
    const beaconPod = markNamedPart(makeMesh(
        'foot_beacon_pod_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.17 * S, 0.24 * S, 0.018 * S, 2, 2.5)),
        matTrim
    ));
    beaconPod.position.set(L.deckW * 0.5 + 0.04 * S, L.soleH + L.deckH + 0.03 * S, -0.02 * S);
    animGroup.add(beaconPod);

    const beaconLens = makeMesh(
        'foot_beacon_lens_l',
        makeRoundedBox(0.035 * S, 0.06 * S, 0.15 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    beaconLens.position.set(L.deckW * 0.5 + 0.10 * S, L.soleH + L.deckH + 0.045 * S, -0.02 * S);
    animGroup.add(beaconLens);

    const portFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.056 * S, 0.022 * S],
        [0.042 * S, 0.022 * S],
        [0.042 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const fitting = makeMesh(`foot_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matBrass);
        fitting.rotation.z = -sgn * Math.PI * 0.5;
        fitting.position.set(sgn * (L.deckW * 0.5 + 0.08 * S), L.soleH + L.deckH * 0.55, -0.14 * S);
        animGroup.add(fitting);
    }
    portFlangeGeo.dispose();

    // ---- 6. Optional Heavy Ankle Armor Shroud & Side Reactive Skirts ----
    if (hasAnkleArmor) {
        const frontShroud = markNamedPart(makeMesh(
            'ankle_front_shroud',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.22 * S, 0.075 * S, 0.038 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' })),
            matArmor
        ));
        frontShroud.position.set(0, L.ankleRingY + 0.13 * S, 0.305 * S);
        frontShroud.rotation.x = -0.18;
        animGroup.add(frontShroud);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `ankle_shroud_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.14 * S, L.soleH + L.deckH + L.archH * 0.72, 0.22 * S],
                [sgn * 0.14 * S, L.ankleRingY + 0.10 * S, 0.285 * S],
                0.022 * S,
                matTrim,
                { embed: 0.018 * S, parent: animGroup }
            );

            const skirt = markNamedPart(makeMesh(
                `ankle_side_skirt_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.38 * S, 0.016 * S, 2, 2.5)),
                matArmor
            ));
            skirt.position.set(sgn * (L.archW * 0.5 + 0.028 * S), L.soleH + L.deckH + 0.145 * S, 0.06 * S);
            skirt.rotation.z = -sgn * 0.18;
            animGroup.add(skirt);
        }

        const shroudLed = makeMesh(
            'ankle_shroud_status_led',
            makeRoundedBox(0.18 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5),
            matGlow,
            false
        );
        shroudLed.position.set(0, L.ankleRingY + 0.19 * S, 0.33 * S);
        shroudLed.rotation.x = -0.18;
        animGroup.add(shroudLed);
    }

    // ---- 7. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.deckW * 0.5 + 0.155 * S), L.soleH + L.deckH * 0.55, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.deckW * 0.5 + 0.155 * S, L.soleH + L.deckH * 0.55, -0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', turretYawPivot, [0, L.clevisTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider([soleMesh, deckMesh, archMesh], { name: 'col_foot_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_ankle_gimbal', type: 'capsule', axis: 'y', parentNode: turretYawPivot, layer: 'mechanism' });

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