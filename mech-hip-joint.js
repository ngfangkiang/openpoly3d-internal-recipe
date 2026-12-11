// Asset: mech_hip_joint | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy bipedal mech hip joint actuator on an industrial test plinth with concentric harmonic drive gear,
// rear cooling turbine, articulated femur clevis arm, live telescoping hydraulic piston, and modular armor/accumulator pods.

export const meta = {
    id: 'mech_hip_joint',
    name: 'Mech Hip Joint Actuator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports', 'hydraulic_actuator'],
    sceneTags: ['mech', 'hip', 'joint', 'actuator', 'hydraulic', 'gear', 'machinery', 'factory', 'robotics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'titan_gunmetal',
            options: ['titan_gunmetal', 'hazard_amber', 'orbital_white']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 16, min: 10, max: 20, step: 2 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        hasHydraulicPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titan Gunmetal Hero',
            values: {
                colorway: 'titan_gunmetal',
                accentColor: '',
                teethCount: 16,
                hasArmorShroud: true,
                hasHydraulicPod: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Stripped Frame',
            values: {
                colorway: 'hazard_amber',
                accentColor: '',
                teethCount: 10,
                hasArmorShroud: false,
                hasHydraulicPod: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy 20-Tooth Titan',
            values: {
                colorway: 'orbital_white',
                accentColor: '',
                teethCount: 20,
                hasArmorShroud: true,
                hasHydraulicPod: true,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Active Servo',
            values: {
                colorway: 'titan_gunmetal',
                accentColor: '#00E5FF',
                teethCount: 14,
                hasArmorShroud: true,
                hasHydraulicPod: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Exposed Hydraulic Rig',
            values: {
                colorway: 'hazard_amber',
                accentColor: '#FF9E2C',
                teethCount: 12,
                hasArmorShroud: false,
                hasHydraulicPod: true,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['mech_knee_actuator', 'mech_pelvis_chassis', 'mech_hydraulic_pump', 'mech_armor_pauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_gunmetal', 'hazard_amber', 'orbital_white'], 'titan_gunmetal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 20, 16);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const hasHydraulicPod = options.hasHydraulicPod !== undefined ? Boolean(options.hasHydraulicPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        teethCount,
        hasArmorShroud,
        hasHydraulicPod,
        nightMode,
        scale: S
    });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        titan_gunmetal: {
            armor: '#4A5564',
            frame: '#2D343E',
            brass: '#D4A24C',
            chrome: '#C8D3DF',
            base: '#232830',
            glow: '#00E5FF'
        },
        hazard_amber: {
            armor: '#D88C28',
            frame: '#323842',
            brass: '#B8C4D0',
            chrome: '#D2DCE6',
            base: '#22262E',
            glow: '#FF9E2C'
        },
        orbital_white: {
            armor: '#DCE3EC',
            frame: '#3A4350',
            brass: '#C99B48',
            chrome: '#C4D0DC',
            base: '#262C34',
            glow: '#3B9EFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_gunmetal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.45,
        baseW: 1.44 * S,
        baseH: 0.16 * S,
        baseD: 0.96 * S,
        pedestalW: 0.72 * S,
        pedestalH: 0.78 * S,
        pedestalD: 0.44 * S,
        axleX: -0.06 * S,
        axleY: 0.66 * S,
        rDrum: 0.30 * S,
        drumDepth: 0.36 * S,
        rGear: 0.27 * S,
        frontGearZ: 0.255 * S,
        rRotor: 0.22 * S,
        rearRotorZ: -0.245 * S,
        armHubX: 0.14 * S,
        armLen: 0.56 * S,
        armH: 0.24 * S,
        armD: 0.24 * S,
        pistonTopX: 0.18 * S,
        pistonTopY: 1.04 * S,
        pistonArmX: 0.38 * S,
        pistonArmY: 0.11 * S,
        rPistonCyl: 0.048 * S,
        rPistonRod: 0.028 * S,
        rGauge: 0.095 * S,
        hasArmorShroud,
        hasHydraulicPod
    });

    const matArmor = makeMat('mat_hip_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.36,
        metalness: 0.34,
        hdrMetalness: 0.68,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_hip_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'metal'
    });
    const matGear = makeMat('mat_hip_gear', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_hip_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matBase = makeMat('mat_hip_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_hip_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_gunmetal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hip_armor) matByName.mat_hip_armor.color.set(p.armor);
        if (matByName.mat_hip_frame) matByName.mat_hip_frame.color.set(p.frame);
        if (matByName.mat_hip_gear) matByName.mat_hip_gear.color.set(p.brass);
        if (matByName.mat_hip_chrome) matByName.mat_hip_chrome.color.set(p.chrome);
        if (matByName.mat_hip_base) matByName.mat_hip_base.color.set(p.base);
        if (matByName.mat_hip_glow) {
            matByName.mat_hip_glow.color.set(g);
            setDayEmissive(matByName.mat_hip_glow, g, 0.32);
            setNightEmissive(matByName.mat_hip_glow, g, 1.60);
        }
    });

    // 1. Grounded Industrial Test Plinth & Anchor Hardware
    const baseSlab = markNamedPart(makeMesh(
        'hip_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smoothness)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const subDeck = makeMesh(
        'hip_plinth_subdeck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.055 * S, L.baseD - 0.14 * S, 0.014 * S, 2, 2.5)),
        matFrame
    );
    subDeck.position.set(0, L.baseH + 0.020 * S, 0);
    animGroup.add(subDeck);

    const boltGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.036 * S, 0.022 * S],
        [0.026 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`hip_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.004 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Central Pelvis Pedestal & Main Hip Drum Housing
    const pedestal = markNamedPart(makeMesh(
        'hip_pelvis_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.036 * S, 2, L.smoothness)),
        matFrame
    ));
    pedestal.position.set(L.axleX, L.baseH + L.pedestalH * 0.5 + 0.02 * S, 0);
    animGroup.add(pedestal);

    const drumGeo = makeLatheProfile([
        [0, -L.drumDepth * 0.5],
        [L.rDrum * 0.88, -L.drumDepth * 0.5],
        [L.rDrum, -L.drumDepth * 0.42],
        [L.rDrum, L.drumDepth * 0.42],
        [L.rDrum * 0.88, L.drumDepth * 0.5],
        [0, L.drumDepth * 0.5]
    ], 24);
    drumGeo.rotateX(Math.PI * 0.5);
    const drumBody = markNamedPart(makeMesh('hip_servo_drum', bakeConvexEdgeHighlight(drumGeo), matArmor));
    drumBody.position.set(L.axleX, L.axleY, 0);
    animGroup.add(drumBody);
    drumGeo.dispose();

    // Upper trunnion clevis bracket for hydraulic actuator
    const trunnionBlock = markNamedPart(makeMesh(
        'hip_upper_trunnion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    trunnionBlock.position.set(L.axleX + 0.14 * S, L.pistonTopY - 0.04 * S, 0);
    animGroup.add(trunnionBlock);

    const clevisEarGeo = makeRoundedBox(0.14 * S, 0.13 * S, 0.042 * S, 0.012 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const ear = makeMesh(`hip_trunnion_ear_${sz > 0 ? 'f' : 'b'}`, clevisEarGeo, matArmor);
        ear.position.set(L.pistonTopX, L.pistonTopY, sz * 0.072 * S);
        animGroup.add(ear);
    }
    clevisEarGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -0.105 * S],
        [0.026 * S, -0.105 * S],
        [0.026 * S, 0.105 * S],
        [0, 0.105 * S]
    ], 12);
    pinGeo.rotateX(Math.PI * 0.5);
    const trunnionPin = makeMesh('hip_trunnion_pin', pinGeo, matChrome);
    trunnionPin.position.set(L.pistonTopX, L.pistonTopY, 0);
    animGroup.add(trunnionPin);
    pinGeo.dispose();

    // Left pelvis intake pipe flange (port_a)
    const intakeFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.155 * S, 0],
        [0.155 * S, 0.042 * S],
        [0.115 * S, 0.042 * S],
        [0.115 * S, 0.18 * S],
        [0.088 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 16);
    const intakeFlange = markNamedPart(makeMesh('hip_pelvis_intake_flange', intakeFlangeGeo, matFrame));
    intakeFlange.rotation.z = Math.PI * 0.5;
    intakeFlange.position.set(L.axleX - 0.32 * S, L.axleY, 0);
    animGroup.add(intakeFlange);
    intakeFlangeGeo.dispose();

    // Recessed inspection bay on left pedestal flank + stencil decal
    const inspectBay = makeMesh(
        'hip_inspect_bay',
        makeRecessedPanel(0.06 * S, 0.24 * S, 0.26 * S, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '-x' }),
        matArmor
    );
    inspectBay.position.set(L.axleX - L.pedestalW * 0.5 - 0.012 * S, L.baseH + 0.24 * S, 0);
    animGroup.add(inspectBay);

    const matStencil = makeCanvasDecal('mat_hip_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HJ-09', w * 0.5, h * 0.42, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('TORQUE 420kN', w * 0.5, h * 0.72, w - 48);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('hip_unit_stencil', pedestal, matStencil, [0.22 * S, 0.14 * S], {
        face: '+z',
        offsetUV: [-0.18 * S, -0.22 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // Rear cooling fins on pedestal for back-3/4 detail
    const finGeo = makeRoundedBox(0.48 * S, 0.028 * S, 0.075 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`hip_rear_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(L.axleX, L.baseH + 0.14 * S + i * 0.075 * S, -L.pedestalD * 0.5 - 0.026 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Top pressure-relief vent nozzle & localized status beacon
    const ventGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.068 * S, 0.036 * S],
        [0.048 * S, 0.095 * S],
        [0.036 * S, 0.095 * S],
        [0, 0.075 * S]
    ], 12);
    const ventNozzle = markNamedPart(makeMesh('hip_vent_nozzle', ventGeo, matFrame));
    ventNozzle.position.set(L.axleX - 0.22 * S, L.baseH + L.pedestalH + 0.01 * S, -0.11 * S);
    animGroup.add(ventNozzle);
    ventGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
        [0, 0],
        [0.062 * S, 0],
        [0.062 * S, 0.032 * S],
        [0.046 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 12);
    const beaconBase = makeMesh('hip_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(L.axleX - 0.22 * S, L.baseH + L.pedestalH + 0.01 * S, 0.11 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = makeMesh('hip_status_beacon', new THREE.SphereGeometry(0.050 * S, 12, 10), matGlow, false);
    beaconDome.position.set(L.axleX - 0.22 * S, L.baseH + L.pedestalH + 0.072 * S, 0.11 * S);
    animGroup.add(beaconDome);

    // 3. Concentric Front Harmonic Drive Gear (gear_pivot · Z-axis continuous rotary)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.axleX, L.axleY, L.frontGearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(teethCount, L.rGear, L.rGear * 0.78, 0.46), 0.088 * S, 0.012 * S, {
            axis: 'z',
            bevelSegments: 1
        })
    );
    gearPivot.add(markNamedPart(makeMesh('hip_harmonic_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.068 * S],
        [0.125 * S, -0.068 * S],
        [0.125 * S, 0.052 * S],
        [0.092 * S, 0.076 * S],
        [0, 0.076 * S]
    ], 16);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('hip_gear_center_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    const gearCoreRingGeo = new THREE.TorusGeometry(0.062 * S, 0.013 * S, 8, 18);
    const gearCoreRing = makeMesh('hip_servo_glow_ring', gearCoreRingGeo, matGlow, false);
    gearCoreRing.position.set(0, 0, 0.074 * S);
    gearPivot.add(gearCoreRing);
    gearCoreRingGeo.dispose();

    const capBoltGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.016 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 6);
    capBoltGeo.rotateX(Math.PI * 0.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const cb = makeMesh(`hip_gear_bolt_${b + 1}`, capBoltGeo, matChrome);
        cb.position.set(Math.cos(ang) * 0.165 * S, Math.sin(ang) * 0.165 * S, 0.044 * S);
        gearPivot.add(cb);
    }
    capBoltGeo.dispose();

    // 4. Concentric Rear Cooling Turbine (rotor_pivot · Z-axis counter-rotating)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.axleX, L.axleY, L.rearRotorZ], {
        role: 'cooling_rotor',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor * 0.84, 0.022 * S, 8, 20);
    rotorPivot.add(markNamedPart(makeMesh('hip_rear_rotor_ring', rotorRingGeo, matGear)));
    rotorRingGeo.dispose();

    const rotorHubGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.082 * S, -0.055 * S],
        [0.082 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 14);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('hip_rear_rotor_hub', rotorHubGeo, matFrame));
    rotorHubGeo.dispose();

    const vaneGeo = makeRoundedBox(L.rRotor * 0.72, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    for (let v = 0; v < 6; v++) {
        const ang = (v / 6) * Math.PI * 2;
        const vane = makeMesh(`hip_rotor_vane_${v + 1}`, vaneGeo, matChrome);
        vane.position.set(Math.cos(ang) * L.rRotor * 0.42, Math.sin(ang) * L.rRotor * 0.42, 0);
        vane.rotation.z = ang;
        vane.rotation.x = 0.28;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 5. Articulated Femur Actuator Arm (femur_pitch_pivot + zeroed pose offset + telescoping piston)
    const femurPivot = markNamedPart(mountPivotAtLocal('femur_pitch_pivot', animGroup, [L.armHubX, L.axleY, 0], {
        role: 'hip_pitch_arm',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-28, 32] }
    }));
    const femurHost = makeOffsetGroup(femurPivot, 'femur_pose_offset', { rot: [0, 0, -0.14], pos: [0, 0, 0] });

    const femurBeam = markNamedPart(makeMesh(
        'hip_femur_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.armLen, L.armH, L.armD, 0.026 * S, 2, L.smoothness)),
        matFrame
    ));
    femurBeam.position.set(L.armLen * 0.44, 0, 0);
    femurHost.add(femurBeam);

    const femurArmorPlateGeo = makeRoundedBox(L.armLen * 0.72, L.armH * 0.74, 0.036 * S, 0.010 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const plate = makeMesh(`hip_femur_side_plate_${sz > 0 ? 'f' : 'b'}`, femurArmorPlateGeo, matArmor);
        plate.position.set(L.armLen * 0.46, 0, sz * (L.armD * 0.5 + 0.010 * S));
        femurHost.add(plate);
    }
    femurArmorPlateGeo.dispose();

    // Piston clevis lug on upper femur beam
    const armLug = makeMesh(
        'hip_femur_piston_lug',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.12 * S, 0.014 * S, 1, 2.5)),
        matArmor
    );
    armLug.position.set(L.pistonArmX, L.pistonArmY - 0.02 * S, 0);
    femurHost.add(armLug);

    // Distal femur coupling flange (port_b)
    const outputFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.040 * S],
        [0.108 * S, 0.040 * S],
        [0.108 * S, 0.14 * S],
        [0.082 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 16);
    const outputFlange = markNamedPart(makeMesh('hip_femur_output_flange', outputFlangeGeo, matChrome));
    outputFlange.rotation.z = -Math.PI * 0.5;
    outputFlange.position.set(L.armLen * 0.90, 0, 0);
    femurHost.add(outputFlange);
    outputFlangeGeo.dispose();

    // Live look_at_pair telescoping hydraulic piston bridging pedestal -> femurHost
    buildTelescopingPiston(
        'hip_actuator',
        animGroup,
        [L.pistonTopX, L.pistonTopY, 0],
        femurHost,
        [L.pistonArmX, L.pistonArmY, 0],
        [L.rPistonCyl, L.rPistonRod],
        { cylinder: matArmor, rod: matChrome },
        { embed: 0.02 * S, overlapRatio: 0.45, maxStrokeRatio: 0.35 }
    );

    // 6. Optional Structure #1: Heavy Bolted Upper Armor Shroud (hasArmorShroud)
    if (L.hasArmorShroud) {
        const shroudCap = markNamedPart(makeMesh(
            'hip_armor_shroud_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.11 * S, 0.52 * S, 0.024 * S, 2, L.smoothness)),
            matArmor
        ));
        shroudCap.position.set(L.axleX - 0.04 * S, L.baseH + L.pedestalH + 0.055 * S, 0);
        shroudCap.rotation.z = 0.08;
        animGroup.add(shroudCap);

        const cheekGuardGeo = makeRoundedBox(0.32 * S, 0.18 * S, 0.048 * S, 0.012 * S, 2, 2.5);
        for (const sz of [-1, 1]) {
            const guard = makeMesh(`hip_armor_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGuardGeo, matArmor);
            guard.position.set(L.axleX + 0.16 * S, L.baseH + 0.24 * S, sz * (L.pedestalD * 0.5 + 0.016 * S));
            animGroup.add(guard);
        }
        cheekGuardGeo.dispose();

        const bumperBar = makeMesh(
            'hip_front_bumper_bar',
            makeRoundedBox(0.54 * S, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.5),
            matGear
        );
        bumperBar.position.set(L.axleX, L.baseH + 0.12 * S, L.baseD * 0.34);
        animGroup.add(bumperBar);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `hip_bumper_strut_${sx > 0 ? 'l' : 'r'}`,
                [L.axleX + sx * 0.20 * S, L.baseH + 0.12 * S, L.baseD * 0.34],
                [L.axleX + sx * 0.20 * S, L.baseH + 0.22 * S, L.pedestalD * 0.45],
                0.022 * S,
                matFrame,
                { embed: 0.02 * S, parent: animGroup }
            );
        }
    }

    // 7. Optional Structure #2: Asymmetric Side Hydraulic Accumulator Pod + Pressure Gauge (hasHydraulicPod)
    if (L.hasHydraulicPod) {
        const podX = -0.54 * S;
        const podZ = 0.22 * S;
        const tankGeo = makeLatheProfile([
            [0, 0],
            [0.105 * S, 0],
            [0.118 * S, 0.03 * S],
            [0.118 * S, 0.36 * S],
            [0.095 * S, 0.42 * S],
            [0.042 * S, 0.44 * S],
            [0, 0.44 * S]
        ], 18);
        const accumTank = markNamedPart(makeMesh('hip_hydraulic_accumulator', bakeConvexEdgeHighlight(tankGeo), matArmor));
        accumTank.position.set(podX, L.baseH + 0.02 * S, podZ);
        animGroup.add(accumTank);
        tankGeo.dispose();

        const strapGeo = new THREE.TorusGeometry(0.122 * S, 0.014 * S, 8, 18);
        strapGeo.rotateX(Math.PI * 0.5);
        for (let st = 0; st < 2; st++) {
            const strap = makeMesh(`hip_accum_strap_${st + 1}`, strapGeo, matFrame);
            strap.position.set(podX, L.baseH + 0.13 * S + st * 0.18 * S, podZ);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        makeStrutBetween(
            'hip_accum_mount_brace',
            [podX + 0.06 * S, L.baseH + 0.22 * S, podZ - 0.04 * S],
            [L.axleX - L.pedestalW * 0.42, L.baseH + 0.26 * S, 0.10 * S],
            0.032 * S,
            matFrame,
            { embed: 0.02 * S, parent: animGroup }
        );

        // Braided hydraulic flex hose from accumulator top into pedestal manifold
        const hoseGeo = makeTaperedTube(
            [
                [podX, L.baseH + 0.44 * S, podZ],
                [podX + 0.04 * S, L.baseH + 0.56 * S, podZ + 0.02 * S],
                [L.axleX - 0.32 * S, L.baseH + 0.58 * S, 0.18 * S],
                [L.axleX - 0.24 * S, L.baseH + 0.48 * S, 0.14 * S]
            ],
            0.024 * S,
            14,
            8
        );
        animGroup.add(makeMesh('hip_hydraulic_hose', hoseGeo, matBase));
        hoseGeo.dispose();

        // Lathe circular pressure gauge housing + circular dial decal
        const gaugeHousingGeo = makeLatheProfile([
            [0, -0.032 * S],
            [L.rGauge, -0.032 * S],
            [L.rGauge, 0.032 * S],
            [0, 0.032 * S]
        ], 18);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('hip_pressure_gauge_body', gaugeHousingGeo, matFrame));
        gaugeHousing.position.set(podX, L.baseH + 0.30 * S, podZ + 0.125 * S);
        animGroup.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.011 * S, 8, 18);
        const gaugeBezel = makeMesh('hip_pressure_gauge_bezel', gaugeBezelGeo, matGear);
        gaugeBezel.position.set(podX, L.baseH + 0.30 * S, podZ + 0.155 * S);
        animGroup.add(gaugeBezel);
        gaugeBezelGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_hip_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141920';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF5A4E';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.35, Math.PI * 0.12);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.28);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E6EDF5';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.25
        });
        const dialDiameter = L.rGauge * 1.72;
        mountSurfaceDecal('hip_pressure_gauge_dial', gaugeHousing, matGaugeDial, [dialDiameter, dialDiameter], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.axleX - 0.50 * S, L.axleY, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', femurHost, [L.armLen * 1.04, 0, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('vfx_exhaust', animGroup, [L.axleX - 0.22 * S, L.baseH + L.pedestalH + 0.105 * S, -0.11 * S], [0, 0, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(baseSlab, { name: 'col_hip_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([pedestal, drumBody], { name: 'col_hip_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(femurHost, { name: 'col_hip_femur_arm', type: 'box', parentNode: femurHost, layer: 'mechanism' });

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