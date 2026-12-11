// Asset: cybernetic_prosthetic_arm | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Clinical Lab Bionic Showcase

export const meta = {
    id: 'cybernetic_prosthetic_arm',
    name: 'Cybernetic Prosthetic Arm',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['web3d_showcase', 'bionic_prosthetic', 'articulated_arm'],
    sceneTags: ['cybernetic', 'prosthetic', 'bionic', 'arm', 'robotics', 'medical', 'science', 'lab', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'clinical_titanium',
            options: ['clinical_titanium', 'stealth_carbon', 'gold_prototype']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        armFlexDeg: { type: 'number', group: 'proportion', default: 24, min: 8, max: 52, step: 4 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        hasHoloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Titanium Mk-IV',
            values: {
                colorway: 'clinical_titanium',
                accentColor: '',
                armFlexDeg: 24,
                hasArmorShroud: true,
                hasHoloRing: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Exposed Endo Frame',
            values: {
                colorway: 'stealth_carbon',
                accentColor: '',
                armFlexDeg: 12,
                hasArmorShroud: false,
                hasHoloRing: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Gold Prototype',
            values: {
                colorway: 'gold_prototype',
                accentColor: '',
                armFlexDeg: 32,
                hasArmorShroud: true,
                hasHoloRing: true,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Neural Calibration',
            values: {
                colorway: 'stealth_carbon',
                accentColor: '#00E5FF',
                armFlexDeg: 28,
                hasArmorShroud: true,
                hasHoloRing: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'High-Flex Holo Rig',
            values: {
                colorway: 'gold_prototype',
                accentColor: '#FF9E2C',
                armFlexDeg: 44,
                hasArmorShroud: false,
                hasHoloRing: true,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'neural_interface_visor',
        'bionic_calibration_console',
        'cybernetic_lower_leg_prosthesis',
        'synthetic_myomer_power_cell'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_titanium', 'stealth_carbon', 'gold_prototype'], 'clinical_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armFlexDeg = clamp(options.armFlexDeg, 8, 52, 24);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const hasHoloRing = options.hasHoloRing !== undefined ? Boolean(options.hasHoloRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armFlexDeg, hasArmorShroud, hasHoloRing, nightMode, scale: S });

    const PALETTES = {
        clinical_titanium: {
            shell: '#E8EFF5',
            frame: '#262C36',
            metal: '#B2C0CE',
            rubber: '#343B46',
            glow: '#00E5FF',
            plinth: '#232933'
        },
        stealth_carbon: {
            shell: '#3A424E',
            frame: '#1E232B',
            metal: '#7D8A99',
            rubber: '#2B313B',
            glow: '#38BDF8',
            plinth: '#1C2028'
        },
        gold_prototype: {
            shell: '#EDE4D6',
            frame: '#2A2724',
            metal: '#D4A24C',
            rubber: '#3C3630',
            glow: '#FF9E2C',
            plinth: '#262320'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const armFlexRad = THREE.MathUtils.degToRad(armFlexDeg);
    const L = strictLayout({
        S,
        plinthW: 0.58 * S,
        plinthH: 0.13 * S,
        plinthD: 0.48 * S,
        shoulderY: 0.30 * S,
        upperLen: 0.34 * S,
        elbowY: 0.64 * S,
        forearmLen: 0.34 * S,
        palmW: 0.118 * S,
        palmH: 0.116 * S,
        palmD: 0.044 * S,
        rPylon: 0.054 * S,
        rCollar: 0.088 * S,
        rTrunnion: 0.056 * S,
        rWrist: 0.042 * S,
        armFlexRad,
        topAnchorY: 1.24 * S
    });

    const matShell = makeMat('mat_bionic_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.34,
        metalness: 0.14,
        hdrClearcoat: 0.65,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_bionic_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.78,
        metalness: 0.08,
        microKind: 'carbon_weave'
    });
    const matPlinth = makeMat('mat_bionic_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_bionic_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_bionic_myomer', 'cloth_accent', {
        color: pal.rubber,
        roughness: 0.82,
        metalness: 0.04,
        microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_bionic_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matGlow = makeMat('mat_bionic_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bionic_shell) matByName.mat_bionic_shell.color.set(p.shell);
        if (matByName.mat_bionic_frame) matByName.mat_bionic_frame.color.set(p.frame);
        if (matByName.mat_bionic_plinth) matByName.mat_bionic_plinth.color.set(p.plinth);
        if (matByName.mat_bionic_metal) matByName.mat_bionic_metal.color.set(p.metal);
        if (matByName.mat_bionic_myomer) matByName.mat_bionic_myomer.color.set(p.rubber);
        if (matByName.mat_bionic_glow) {
            matByName.mat_bionic_glow.color.set(g);
            setDayEmissive(matByName.mat_bionic_glow, g, 0.38);
            setNightEmissive(matByName.mat_bionic_glow, g, 1.55);
        }
    });

    // 1. Diagnostic Charging Plinth & Telemetry Plaque
    const plinth = markNamedPart(makeMesh(
        'arm_diagnostic_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const dockDeckGeo = makeLatheProfile([
        [0, 0],
        [0.185 * S, 0],
        [0.178 * S, 0.022 * S],
        [0.142 * S, 0.034 * S],
        [0, 0.034 * S]
    ], 20);
    const dockDeck = markNamedPart(makeMesh('plinth_dock_collar', dockDeckGeo, matMetal));
    dockDeck.position.set(0, L.plinthH - 0.008 * S, 0);
    animGroup.add(dockDeck);

    const dockRing = makeMesh('plinth_status_ring', new THREE.TorusGeometry(0.156 * S, 0.008 * S, 8, 28), matGlow, false);
    dockRing.rotation.x = Math.PI * 0.5;
    dockRing.position.set(0, L.plinthH + 0.024 * S, 0);
    animGroup.add(dockRing);

    const plaqueHousing = markNamedPart(makeMesh(
        'plinth_telemetry_console',
        makeRoundedBox(0.30 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.012 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_bionic_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8F4FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('NEURO-LIMB MK.IV', 28, 62, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('SYNC 99.4%  |  ACTUATORS OK', 28, 104, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#2D3A4B';
            ctx2d.fillRect(28 + i * 44, 122, 34, 18);
        }
    }, {
        width: 512,
        height: 160,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('plinth_telemetry_screen', plaqueHousing, matPlaque, [0.258 * S, 0.066 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const rearPort = makeMesh(
        'plinth_rear_power_bay',
        makeRecessedPanel(0.24 * S, 0.072 * S, 0.036 * S, 0.014 * S, 0.018 * S, 0.006 * S),
        matFrame
    );
    rearPort.rotation.y = Math.PI;
    rearPort.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearPort);

    // 2. Calibration Pylon, Asymmetric Optical Scanner & Shoulder Interface Socket
    const pylonGeo = makeLatheProfile([
        [0, 0],
        [L.rPylon * 1.18, 0],
        [L.rPylon, 0.04 * S],
        [L.rPylon * 0.88, 0.14 * S],
        [L.rPylon * 1.08, 0.19 * S],
        [0, 0.19 * S]
    ], 18);
    const pylon = markNamedPart(makeMesh('arm_calibration_pylon', pylonGeo, matFrame));
    pylon.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(pylon);

    const rearCableL = makeMesh(
        'plinth_power_cable_l',
        makeTaperedTube([
            [-0.06 * S, L.plinthH * 0.55, -L.plinthD * 0.44],
            [-0.075 * S, L.plinthH + 0.05 * S, -0.15 * S],
            [-0.045 * S, L.shoulderY - 0.02 * S, -0.05 * S]
        ], [0.012 * S, 0.011 * S, 0.010 * S], 14, 8),
        matRubber
    );
    const rearCableR = makeMesh(
        'plinth_power_cable_r',
        makeTaperedTube([
            [0.06 * S, L.plinthH * 0.55, -L.plinthD * 0.44],
            [0.075 * S, L.plinthH + 0.05 * S, -0.15 * S],
            [0.045 * S, L.shoulderY - 0.02 * S, -0.05 * S]
        ], [0.012 * S, 0.011 * S, 0.010 * S], 14, 8),
        matRubber
    );
    animGroup.add(rearCableL, rearCableR);

    // Asymmetric side optical diagnostic sensor probe (+X side)
    const probeBase = makeMesh('sensor_probe_base', makeRoundedBox(0.056 * S, 0.052 * S, 0.056 * S, 0.012 * S, 2, 2.5), matMetal);
    probeBase.position.set(0.19 * S, L.plinthH + 0.020 * S, -0.03 * S);
    const probeArm = makeMesh(
        'sensor_probe_stalk',
        makeTaperedTube([
            [0.19 * S, L.plinthH + 0.03 * S, -0.03 * S],
            [0.24 * S, L.shoulderY + 0.10 * S, -0.02 * S],
            [0.19 * S, L.elbowY - 0.05 * S, 0.02 * S]
        ], [0.014 * S, 0.011 * S, 0.009 * S], 14, 8),
        matMetal
    );
    const probeHead = markNamedPart(makeMesh('sensor_probe_head', makeRoundedBox(0.046 * S, 0.034 * S, 0.052 * S, 0.008 * S, 2, 2.5), matFrame));
    probeHead.position.set(0.182 * S, L.elbowY - 0.048 * S, 0.022 * S);
    probeHead.rotation.set(0, -0.55, 0.22);
    const probeLens = makeMesh('sensor_probe_lens', new THREE.SphereGeometry(0.012 * S, 10, 8), matGlow, false);
    probeLens.position.set(-0.020 * S, 0, 0.006 * S);
    probeHead.add(probeLens);
    animGroup.add(probeBase, probeArm, probeHead);

    const shoulderCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.86, 0],
        [L.rCollar, 0.032 * S],
        [L.rCollar * 0.96, 0.072 * S],
        [L.rCollar * 0.78, 0.095 * S],
        [0, 0.095 * S]
    ], 22);
    const shoulderCollar = markNamedPart(makeMesh('shoulder_socket_collar', shoulderCollarGeo, matShell));
    shoulderCollar.position.set(0, L.shoulderY - 0.025 * S, 0);
    animGroup.add(shoulderCollar);

    const clampGeo = makeRoundedBox(0.026 * S, 0.046 * S, 0.022 * S, 0.006 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const clampMesh = makeMesh(`shoulder_lock_clamp_${i + 1}`, clampGeo, matMetal);
        clampMesh.position.set(Math.sin(ang) * (L.rCollar * 0.92), L.shoulderY + 0.024 * S, Math.cos(ang) * (L.rCollar * 0.92));
        clampMesh.rotation.y = ang;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // 3. Upper Arm (Humerus Endoskeleton + Myomer Core + Optional Ceramic Shroud)
    const upperCore = markNamedPart(makeMesh(
        'humerus_myomer_core',
        makeLatheProfile([
            [0, 0],
            [0.044 * S, 0],
            [0.052 * S, L.upperLen * 0.35],
            [0.048 * S, L.upperLen * 0.72],
            [0.038 * S, L.upperLen],
            [0, L.upperLen]
        ], 16),
        matRubber
    ));
    upperCore.position.set(0, L.shoulderY + 0.035 * S, 0);
    animGroup.add(upperCore);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `humerus_spar_${tag}`,
            [sx * 0.048 * S, L.shoulderY + 0.03 * S, 0],
            [sx * 0.046 * S, L.elbowY, 0],
            [0.015 * S, 0.013 * S],
            matMetal,
            { embed: 0.020 * S, parent: animGroup }
        );
    }

    const upperConduit = makeMesh(
        'humerus_neural_conduit',
        makeTaperedTube([
            [0, L.shoulderY + 0.04 * S, 0.052 * S],
            [0, L.shoulderY + L.upperLen * 0.5, 0.060 * S],
            [0, L.elbowY - 0.02 * S, 0.048 * S]
        ], [0.008 * S, 0.009 * S, 0.007 * S], 12, 8),
        matGlow,
        false
    );
    animGroup.add(upperConduit);

    const upperPistonLug = makeMesh('humerus_piston_clevis', makeRoundedBox(0.042 * S, 0.036 * S, 0.042 * S, 0.008 * S, 2, 2.5), matMetal);
    upperPistonLug.position.set(0, L.shoulderY + 0.11 * S, -0.054 * S);
    animGroup.add(upperPistonLug);

    if (hasArmorShroud) {
        const bicepFront = markNamedPart(makeMesh(
            'humerus_shroud_front',
            makeRoundedBox(0.118 * S, L.upperLen * 0.66, 0.056 * S, 0.018 * S, 3, roleProfile.smoothness, 0.90),
            matShell
        ));
        bicepFront.position.set(0, L.shoulderY + L.upperLen * 0.50, 0.038 * S);

        const bicepRear = makeMesh(
            'humerus_shroud_rear',
            makeRoundedBox(0.106 * S, L.upperLen * 0.52, 0.046 * S, 0.016 * S, 3, roleProfile.smoothness, 0.88),
            matShell
        );
        bicepRear.position.set(0, L.shoulderY + L.upperLen * 0.58, -0.038 * S);

        const ventL = makeMesh(
            'humerus_vent_l',
            makeRecessedPanel(0.022 * S, 0.12 * S, 0.052 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' }),
            matFrame
        );
        ventL.position.set(0.058 * S, L.shoulderY + L.upperLen * 0.52, 0.006 * S);

        const ventR = makeMesh(
            'humerus_vent_r',
            makeRecessedPanel(0.022 * S, 0.12 * S, 0.052 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '-x' }),
            matFrame
        );
        ventR.position.set(-0.058 * S, L.shoulderY + L.upperLen * 0.52, 0.006 * S);

        animGroup.add(bicepFront, bicepRear, ventL, ventR);
    }

    // 4. Articulated Elbow Joint & Telescoping Hydraulic Piston
    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', animGroup, [0, L.elbowY, 0], {
        role: 'elbow_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-15, 115] }
    }));

    const trunnionGeo = makeLatheProfile([
        [0, -0.072 * S],
        [L.rTrunnion * 0.82, -0.072 * S],
        [L.rTrunnion, -0.056 * S],
        [L.rTrunnion, 0.056 * S],
        [L.rTrunnion * 0.82, 0.072 * S],
        [0, 0.072 * S]
    ], 20);
    const elbowDrum = markNamedPart(makeMesh('elbow_trunnion_drum', trunnionGeo, matMetal));
    elbowDrum.rotation.z = Math.PI * 0.5;
    elbowPivot.add(elbowDrum);

    const encRingGeo = new THREE.TorusGeometry(L.rTrunnion * 0.68, 0.007 * S, 8, 22);
    for (const sx of [-1, 1]) {
        const encRing = makeMesh(`elbow_encoder_ring_${sx > 0 ? 'l' : 'r'}`, encRingGeo, matGlow, false);
        encRing.rotation.y = Math.PI * 0.5;
        encRing.position.set(sx * 0.073 * S, 0, 0);
        elbowPivot.add(encRing);
    }
    encRingGeo.dispose();

    const elbowOffset = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [L.armFlexRad, 0, 0] });

    const forearmPistonLug = makeMesh('forearm_piston_clevis', makeRoundedBox(0.038 * S, 0.034 * S, 0.042 * S, 0.008 * S, 2, 2.5), matMetal);
    forearmPistonLug.position.set(0, 0.088 * S, -0.054 * S);
    elbowOffset.add(forearmPistonLug);

    buildTelescopingPiston(
        'elbow_actuator_piston',
        animGroup,
        [0, L.shoulderY + 0.11 * S, -0.058 * S],
        elbowOffset,
        [0, 0.088 * S, -0.056 * S],
        [0.015 * S, 0.0085 * S],
        { cylinder: matFrame, rod: matMetal },
        { embed: 0.014 * S, maxStrokeRatio: 1.9 }
    );

    // 5. Forearm Chassis, Energy Core & Optional Shroud + Holo Scan Ring
    const forearmCore = markNamedPart(makeMesh(
        'forearm_chassis_core',
        makeRoundedBox(0.094 * S, L.forearmLen * 0.88, 0.078 * S, 0.018 * S, 3, roleProfile.smoothness, 0.74),
        matFrame
    ));
    forearmCore.position.set(0, L.forearmLen * 0.47, 0);
    elbowOffset.add(forearmCore);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `forearm_rail_${tag}`,
            [sx * 0.048 * S, 0.01 * S, 0],
            [sx * 0.034 * S, L.forearmLen - 0.01 * S, 0],
            [0.013 * S, 0.010 * S],
            matMetal,
            { embed: 0.016 * S, parent: elbowOffset }
        );
    }

    const coreBayBezel = makeMesh(
        'forearm_core_bezel',
        makeRecessedPanel(0.068 * S, 0.115 * S, 0.028 * S, 0.012 * S, 0.016 * S, 0.005 * S),
        matMetal
    );
    coreBayBezel.position.set(0, L.forearmLen * 0.48, 0.042 * S);
    elbowOffset.add(coreBayBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', elbowOffset, [0, L.forearmLen * 0.48, 0.048 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.0 }
    }));
    const coreCrystal = makeMesh(
        'forearm_energy_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))),
        matGlow,
        false
    );
    coreCrystal.scale.set(0.85, 1.35, 0.85);
    corePivot.add(coreCrystal);

    const coreGlassCover = makeMesh(
        'forearm_core_glass',
        makeRoundedBox(0.050 * S, 0.092 * S, 0.012 * S, 0.005 * S, 2, 2.5),
        matGlass,
        false
    );
    coreGlassCover.position.set(0, L.forearmLen * 0.48, 0.060 * S);
    elbowOffset.add(coreGlassCover);

    // Rear forearm radiator fins (BACK 3/4 detail)
    const finGeo = makeRoundedBox(0.062 * S, 0.012 * S, 0.028 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`forearm_radiator_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, (0.145 + i * 0.038) * S, -0.042 * S);
        elbowOffset.add(fin);
    }
    finGeo.dispose();

    if (hasArmorShroud) {
        const shroudL = markNamedPart(makeMesh(
            'forearm_shroud_l',
            makeRoundedBox(0.032 * S, L.forearmLen * 0.72, 0.086 * S, 0.012 * S, 3, roleProfile.smoothness, 0.78),
            matShell
        ));
        shroudL.position.set(0.046 * S, L.forearmLen * 0.48, 0.004 * S);

        const shroudR = makeMesh(
            'forearm_shroud_r',
            makeRoundedBox(0.032 * S, L.forearmLen * 0.72, 0.086 * S, 0.012 * S, 3, roleProfile.smoothness, 0.78),
            matShell
        );
        shroudR.position.set(-0.046 * S, L.forearmLen * 0.48, 0.004 * S);

        const wristCuffGeo = makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.056 * S, 0.022 * S],
            [0.046 * S, 0.048 * S],
            [0, 0.048 * S]
        ], 18);
        const wristCuff = makeMesh('forearm_wrist_cuff', wristCuffGeo, matShell);
        wristCuff.position.set(0, L.forearmLen - 0.052 * S, 0);

        const railPod = makeMesh('forearm_side_rail', makeRoundedBox(0.018 * S, 0.14 * S, 0.026 * S, 0.006 * S, 2, 2.5), matMetal);
        railPod.position.set(0.064 * S, L.forearmLen * 0.48, -0.004 * S);

        elbowOffset.add(shroudL, shroudR, wristCuff, railPod);
    }

    if (hasHoloRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', elbowOffset, [0, L.forearmLen * 0.50, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(0.145 * S, 0.0075 * S, 8, 28);
        const ringMesh = makeMesh('forearm_holo_ring', ringGeo, matGlow, false);
        ringMesh.rotation.set(Math.PI * 0.46, 0, 0.18);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const pip = makeMesh(`holo_scan_node_${i + 1}`, pipGeo, matMetal, false);
            pip.position.set(Math.cos(ang) * 0.145 * S, Math.sin(ang) * 0.145 * S, 0);
            pip.userData.allowFloat = true;
            ringMesh.add(pip);
        }
        pipGeo.dispose();
    }

    // 6. Articulated Wrist & Sculpted Cybernetic Bionic Hand
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', elbowOffset, [0, L.forearmLen, 0], {
        role: 'wrist_gimbal',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y', 'x'],
        limitsDeg: { y: [-85, 85], x: [-40, 40] }
    }));

    const wristGimbalGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rWrist, -0.016 * S],
        [L.rWrist * 1.06, 0.012 * S],
        [L.rWrist * 0.88, 0.036 * S],
        [0, 0.036 * S]
    ], 18);
    const wristGimbal = makeMesh('wrist_gimbal_hub', wristGimbalGeo, matMetal);
    wristPivot.add(wristGimbal);

    const palmBody = markNamedPart(makeMesh(
        'hand_palm_chassis',
        makeRoundedBox(L.palmW, L.palmH, L.palmD, 0.014 * S, 3, roleProfile.smoothness, 1.08),
        matShell
    ));
    palmBody.position.set(0, 0.028 * S + L.palmH * 0.5, 0);
    wristPivot.add(palmBody);

    const palmGripPad = makeMesh(
        'hand_palm_grip_pad',
        makeRoundedBox(L.palmW * 0.78, L.palmH * 0.70, 0.016 * S, 0.006 * S, 2, 2.5),
        matRubber
    );
    palmGripPad.position.set(0, 0.028 * S + L.palmH * 0.48, L.palmD * 0.5 - 0.002 * S);
    wristPivot.add(palmGripPad);

    const dorsalPlate = makeMesh(
        'hand_dorsal_sensor_plate',
        makeRecessedPanel(L.palmW * 0.74, L.palmH * 0.64, 0.018 * S, 0.010 * S, 0.008 * S, 0.004 * S),
        matFrame
    );
    dorsalPlate.rotation.y = Math.PI;
    dorsalPlate.position.set(0, 0.028 * S + L.palmH * 0.52, -L.palmD * 0.5 + 0.002 * S);
    wristPivot.add(dorsalPlate);

    const knuckleBar = makeMesh(
        'hand_knuckle_bus',
        makeRoundedBox(L.palmW * 0.94, 0.018 * S, 0.030 * S, 0.006 * S, 2, 2.5),
        matMetal
    );
    knuckleBar.position.set(0, 0.028 * S + L.palmH - 0.004 * S, 0);
    wristPivot.add(knuckleBar);

    const knuckleGlow = makeMesh(
        'hand_knuckle_led',
        makeRoundedBox(L.palmW * 0.70, 0.007 * S, 0.008 * S, 0.003 * S, 2, 2.4),
        matGlow,
        false
    );
    knuckleGlow.position.set(0, 0.028 * S + L.palmH - 0.002 * S, -L.palmD * 0.42);
    wristPivot.add(knuckleGlow);

    // 4 Segmented Cybernetic Fingers under fingers_curl_pivot
    const fingersPivot = markNamedPart(mountPivotAtLocal('fingers_curl_pivot', wristPivot, [0, 0.028 * S + L.palmH, 0], {
        role: 'finger_curl',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-10, 95] }
    }));
    const curlBaseRad = THREE.MathUtils.degToRad(14 + (armFlexDeg - 8) * 0.35);
    const fingersOffset = makeOffsetGroup(fingersPivot, 'fingers_curl_offset', { rot: [curlBaseRad, 0, 0] });

    const fingerSpecs = [
        { name: 'index', x: 0.040 * S, len1: 0.048 * S, len2: 0.038 * S, rSeg: 0.0115 * S, spreadZ: -0.06 },
        { name: 'middle', x: 0.014 * S, len1: 0.054 * S, len2: 0.042 * S, rSeg: 0.0120 * S, spreadZ: -0.01 },
        { name: 'ring', x: -0.014 * S, len1: 0.050 * S, len2: 0.038 * S, rSeg: 0.0112 * S, spreadZ: 0.04 },
        { name: 'pinky', x: -0.040 * S, len1: 0.040 * S, len2: 0.032 * S, rSeg: 0.0100 * S, spreadZ: 0.09 }
    ];
    for (const f of fingerSpecs) {
        const fingerGroup = new THREE.Group();
        fingerGroup.name = `finger_${f.name}_group`;
        fingerGroup.position.set(f.x, 0, 0);
        fingerGroup.rotation.z = f.spreadZ;
        fingersOffset.add(fingerGroup);

        const knuckPin = makeMesh(`finger_${f.name}_knuckle`, new THREE.SphereGeometry(f.rSeg * 1.05, 8, 6), matMetal);
        fingerGroup.add(knuckPin);

        const phalProx = makeMesh(
            `finger_${f.name}_proximal`,
            makeRoundedBox(f.rSeg * 1.85, f.len1, f.rSeg * 1.75, 0.005 * S, 2, 2.5, 0.90),
            matShell
        );
        phalProx.position.set(0, f.len1 * 0.5, 0);
        fingerGroup.add(phalProx);

        const midJoint = makeMesh(`finger_${f.name}_mid_joint`, new THREE.SphereGeometry(f.rSeg * 0.92, 8, 6), matMetal);
        midJoint.position.set(0, f.len1, 0);
        fingerGroup.add(midJoint);

        const distGroup = new THREE.Group();
        distGroup.position.set(0, f.len1, 0);
        distGroup.rotation.x = THREE.MathUtils.degToRad(26);
        fingerGroup.add(distGroup);

        const phalDist = makeMesh(
            `finger_${f.name}_distal`,
            makeRoundedBox(f.rSeg * 1.62, f.len2, f.rSeg * 1.55, 0.005 * S, 2, 2.5, 0.80),
            matFrame
        );
        phalDist.position.set(0, f.len2 * 0.5, 0);
        const fingerTip = makeMesh(`finger_${f.name}_tip_pad`, new THREE.SphereGeometry(f.rSeg * 0.72, 8, 6), matRubber);
        fingerTip.position.set(0, f.len2, 0.002 * S);
        distGroup.add(phalDist, fingerTip);
    }

    // Opposable Cybernetic Thumb under thumb_pivot (+X side)
    const thumbPivot = markNamedPart(mountPivotAtLocal('thumb_pivot', wristPivot, [L.palmW * 0.48, 0.062 * S, 0.014 * S], {
        role: 'thumb_oppose',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-20, 65], z: [-55, 15] }
    }));
    const thumbOffset = makeOffsetGroup(thumbPivot, 'thumb_offset', { rot: [0.32, 0.25, -0.58] });
    const thumbBaseBall = makeMesh('thumb_ball_joint', new THREE.SphereGeometry(0.016 * S, 10, 8), matMetal);
    const thumbProx = makeMesh(
        'thumb_proximal',
        makeRoundedBox(0.024 * S, 0.048 * S, 0.024 * S, 0.006 * S, 2, 2.5, 0.88),
        matShell
    );
    thumbProx.position.set(0, 0.026 * S, 0);
    const thumbMidJoint = makeMesh('thumb_mid_joint', new THREE.SphereGeometry(0.012 * S, 8, 6), matMetal);
    thumbMidJoint.position.set(0, 0.050 * S, 0);
    const thumbDist = makeMesh(
        'thumb_distal',
        makeRoundedBox(0.020 * S, 0.040 * S, 0.020 * S, 0.005 * S, 2, 2.5, 0.82),
        matFrame
    );
    thumbDist.position.set(0, 0.068 * S, 0.008 * S);
    thumbDist.rotation.x = 0.34;
    thumbOffset.add(thumbBaseBall, thumbProx, thumbMidJoint, thumbDist);

    // 7. Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('palm_grip', wristPivot, [0, 0.098 * S, 0.036 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_arm_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}