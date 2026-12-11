// Asset: laboratory_robotic_arm | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (nested 5-axis articulated chain)
// Features: telescoping hydraulic pistons, swappable lab end-effectors, low-clearance telemetry console

export const meta = {
    id: 'laboratory_robotic_arm',
    name: 'Laboratory Robotic Arm',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'robotic_manipulator', 'pipe_ports'],
    sceneTags: ['laboratory', 'robotic_arm', 'machinery', 'factory', 'automation', 'cleanroom', 'science'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'bio_teal', 'cleanroom_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        endEffector: { type: 'select', group: 'structure', default: 'precision_claw', options: ['precision_claw', 'pipette_array', 'laser_scanner'] },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Claw Hero',
            values: { colorway: 'clinical_white', accentColor: '', armReach: 1.0, endEffector: 'precision_claw', hasControlConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pipette Unit',
            values: { colorway: 'bio_teal', accentColor: '', armReach: 0.85, endEffector: 'pipette_array', hasControlConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Long-Reach Cleanroom',
            values: { colorway: 'cleanroom_amber', accentColor: '', armReach: 1.2, endEffector: 'precision_claw', hasControlConsole: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Laser Scan',
            values: { colorway: 'clinical_white', accentColor: '#00E5FF', armReach: 1.05, endEffector: 'laser_scanner', hasControlConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Pipette Rig',
            values: { colorway: 'bio_teal', accentColor: '#FF9E2C', armReach: 1.1, endEffector: 'pipette_array', hasControlConsole: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cleanroom_centrifuge', 'automated_pipette_station', 'factory_conveyor_sorter', 'bio_containment_incubator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'bio_teal', 'cleanroom_amber'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armReach = clamp(options.armReach, 0.85, 1.2, 1.0);
    const endEffector = pick(options.endEffector, ['precision_claw', 'pipette_array', 'laser_scanner'], 'precision_claw');
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armReach, endEffector, hasControlConsole, nightMode, scale: S });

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
        clinical_white: { shell: '#EAEFF5', frame: '#363E4A', trim: '#2F6FD6', chrome: '#C6D2DE', rubber: '#22262E', glow: '#00E5FF' },
        bio_teal: { shell: '#D8ECEA', frame: '#2E3B42', trim: '#2A8F82', chrome: '#BCCAD4', rubber: '#20262A', glow: '#38F2A8' },
        cleanroom_amber: { shell: '#E7E4DC', frame: '#3A3E44', trim: '#D98A2B', chrome: '#C8CFD6', rubber: '#242529', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armReach,
        baseW: 0.92 * S,
        baseH: 0.14 * S,
        baseD: 0.86 * S,
        pedestalH: 0.28 * S,
        rPedestal: 0.27 * S,
        slewY: 0.44 * S,
        rSlew: 0.25 * S,
        turretH: 0.24 * S,
        shoulderLocalY: 0.23 * S,
        shoulderLocalZ: 0.05 * S,
        upperArmLen: 0.68 * armReach * S,
        forearmLen: 0.62 * armReach * S,
        wristLen: 0.13 * S,
        rDrum: 0.105 * S,
        rElbowDrum: 0.088 * S,
        rWristDrum: 0.064 * S,
        rGauge: 0.072 * S,
        toolTipY: (endEffector === 'pipette_array' ? 0.24 : endEffector === 'laser_scanner' ? 0.17 : 0.23) * S
    });

    const matShell = makeMat('mat_lab_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.34,
        metalness: 0.06,
        clearcoat: 0.24,
        clearcoatRoughness: 0.22,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_lab_trim', 'cloth_accent', {
        color: pal.trim,
        roughness: 0.38,
        metalness: 0.14,
        clearcoat: 0.18,
        clearcoatRoughness: 0.28
    });
    const matFrame = makeMat('mat_lab_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.80,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_lab_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matSlewRing = makeMat('mat_lab_slew_ring', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matJointDrum = makeMat('mat_lab_joint_drum', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.28,
        metalness: 0.52,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_lab_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: '#9BE4FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matGlow = makeMat('mat_lab_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_shell) matByName.mat_lab_shell.color.set(p.shell);
        if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
        if (matByName.mat_lab_frame) matByName.mat_lab_frame.color.set(p.frame);
        if (matByName.mat_lab_chrome) matByName.mat_lab_chrome.color.set(p.chrome);
        if (matByName.mat_lab_slew_ring) matByName.mat_lab_slew_ring.color.set(p.chrome);
        if (matByName.mat_lab_joint_drum) matByName.mat_lab_joint_drum.color.set(p.frame);
        if (matByName.mat_lab_rubber) matByName.mat_lab_rubber.color.set(p.rubber);
        if (matByName.mat_lab_beacon) {
            matByName.mat_lab_beacon.color.set(g);
            setDayEmissive(matByName.mat_lab_beacon, g, 0.35);
            setNightEmissive(matByName.mat_lab_beacon, g, 1.60);
        }
    });

    // ---- 1. Static Laboratory Base Plinth & Pedestal ----
    const baseGroup = makeGroup('lab_base_assembly');
    animGroup.add(baseGroup);

    const rubberFootGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.078 * S, 0.022 * S], [0.062 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`lab_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rubberFootGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.39));
            baseGroup.add(foot);
        }
    }
    rubberFootGeo.dispose();

    const basePlinth = markNamedPart(makeMesh(
        'lab_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.45)),
        matFrame
    ));
    basePlinth.position.set(0, 0.032 * S + L.baseH * 0.5, 0);
    baseGroup.add(basePlinth);

    const baseTopPlate = makeMesh(
        'lab_base_top_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.90, 0.026 * S, L.baseD * 0.88, 0.012 * S, 2, 2.4)),
        matShell
    );
    baseTopPlate.position.set(0, 0.032 * S + L.baseH + 0.010 * S, 0);
    baseGroup.add(baseTopPlate);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`lab_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.36), 0.032 * S + L.baseH + 0.018 * S, sz * (L.baseD * 0.35));
            baseGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.14, 0],
        [L.rPedestal * 1.14, 0.045 * S],
        [L.rPedestal * 1.02, 0.075 * S],
        [L.rPedestal * 0.96, L.pedestalH - 0.04 * S],
        [L.rPedestal * 1.04, L.pedestalH],
        [0, L.pedestalH]
    ], 22);
    const pedestal = markNamedPart(makeMesh('lab_pedestal_column', bakeConvexEdgeHighlight(pedestalGeo), matShell));
    pedestal.position.set(0, 0.032 * S + L.baseH + 0.012 * S, 0);
    baseGroup.add(pedestal);
    pedestalGeo.dispose();

    const trimRingGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.05, 0], [L.rPedestal * 1.05, 0.036 * S], [L.rPedestal * 1.02, 0.042 * S], [0, 0.042 * S]
    ], 22);
    const pedestalCollar = makeMesh('lab_pedestal_collar', trimRingGeo, matTrim);
    pedestalCollar.position.set(0, L.slewY - 0.068 * S, 0);
    baseGroup.add(pedestalCollar);
    trimRingGeo.dispose();

    const rearBay = makeMesh(
        'lab_rear_junction_bay',
        makeRecessedPanel(0.36 * S, 0.11 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    );
    rearBay.position.set(0, 0.032 * S + L.baseH * 0.52, -L.baseD * 0.5 - 0.016 * S);
    baseGroup.add(rearBay);

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.018 * S], [0.032 * S, 0.022 * S], [0.032 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    const portA = makeMesh('lab_port_power', portFlangeGeo, matChrome);
    portA.rotation.x = -Math.PI * 0.5;
    portA.position.set(-0.08 * S, 0.032 * S + L.baseH * 0.52, -L.baseD * 0.5 - 0.028 * S);
    baseGroup.add(portA);

    const portB = makeMesh('lab_port_vacuum', portFlangeGeo, matChrome);
    portB.rotation.z = Math.PI * 0.5;
    portB.position.set(-L.baseW * 0.5 - 0.008 * S, 0.032 * S + L.baseH * 0.52, -0.14 * S);
    baseGroup.add(portB);
    portFlangeGeo.dispose();

    const matStencil = makeCanvasDecal('mat_lab_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, 28);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('LAB-ARM MK.IV', 22, 82, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('ISO-5 CLEANROOM · 6-DOF', 22, 122, w - 44);
        ctx2d.fillStyle = '#F5B82E';
        for (let i = 0; i < 8; i++) {
            ctx2d.fillRect(22 + i * 56, 152, 30, 18);
        }
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('lab_base_id_plate', basePlinth, matStencil, [0.34 * S, 0.095 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    // Optional low-clearance telemetry console strictly below L.slewY (zero TURRET_SWEEP_CLIP)
    if (hasControlConsole) {
        const consolePod = markNamedPart(makeMesh(
            'lab_console_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.30 * S, 0.022 * S, 2, 2.4)),
            matFrame
        ));
        consolePod.position.set(L.baseW * 0.5 + 0.08 * S, 0.032 * S + L.baseH + 0.075 * S, 0.12 * S);
        baseGroup.add(consolePod);

        const consoleBridge = makeMesh(
            'lab_console_bracket',
            makeRoundedBox(0.14 * S, 0.10 * S, 0.20 * S, 0.014 * S, 1, 2.5),
            matFrame
        );
        consoleBridge.position.set(L.baseW * 0.5 - 0.02 * S, 0.032 * S + L.baseH * 0.58, 0.12 * S);
        baseGroup.add(consoleBridge);

        const consoleHood = makeMesh(
            'lab_console_screen_bezel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.038 * S, 0.24 * S, 0.010 * S, 1, 2.4)),
            matShell
        );
        consoleHood.position.set(L.baseW * 0.5 + 0.08 * S, 0.032 * S + L.baseH + 0.168 * S, 0.12 * S);
        consoleHood.rotation.z = -0.22;
        baseGroup.add(consoleHood);

        const matConsoleUi = makeCanvasDecal('mat_lab_console_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('SERVO READY', 26, 56, w - 52);
            ctx2d.fillStyle = '#8FA8BF';
            ctx2d.font = '22px monospace';
            ctx2d.fillText('TORQUE: 94.2%', 26, 98, w - 52);
            ctx2d.fillText('TEMP:   21.4 C', 26, 132, w - 52);
            ctx2d.beginPath();
            ctx2d.moveTo(26, 200);
            ctx2d.lineTo(78, 172);
            ctx2d.lineTo(132, 208);
            ctx2d.lineTo(192, 162);
            ctx2d.lineTo(234, 184);
            ctx2d.stroke();
        }, {
            width: 256, height: 256, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.45
        });
        mountSurfaceDecal('lab_console_screen', consoleHood, matConsoleUi, [0.16 * S, 0.18 * S], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: baseGroup
        });

        const estopBase = makeMesh(
            'lab_estop_collar',
            makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0, 0.018 * S]], 10),
            matTrim
        );
        estopBase.position.set(L.baseW * 0.5 + 0.11 * S, 0.032 * S + L.baseH + 0.162 * S, 0.24 * S);
        const estopCap = makeMesh(
            'lab_estop_button',
            makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 10),
            matGlow,
            false
        );
        estopCap.position.set(L.baseW * 0.5 + 0.11 * S, 0.032 * S + L.baseH + 0.178 * S, 0.24 * S);
        baseGroup.add(estopBase, estopCap);
    }

    // ---- 2. Rotating Slew-Ring Turret (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.87, 0.44), 0.048 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = markNamedPart(makeMesh('lab_slew_ring_gear', slewGearGeo, matSlewRing));
    slewGear.position.set(0, 0.016 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const turretBody = markNamedPart(makeMesh(
        'lab_turret_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.turretH, 0.42 * S, 0.042 * S, 2, 2.35)),
        matShell
    ));
    turretBody.position.set(0, 0.04 * S + L.turretH * 0.5, -0.02 * S);
    turretYawPivot.add(turretBody);

    const counterweight = makeMesh(
        'lab_servo_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.17 * S, 0.16 * S, 0.028 * S, 2, 2.45)),
        matFrame
    );
    counterweight.position.set(0, 0.04 * S + L.turretH * 0.46, -0.25 * S);
    turretYawPivot.add(counterweight);

    const finGeo = makeRoundedBox(0.24 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`lab_turret_fin_${i + 1}`, finGeo, matChrome);
        fin.position.set(0, 0.09 * S + i * 0.034 * S, -0.33 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    // Circular pressure/torque dial on turret rear-left cheek
    const dialBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.024 * S], [L.rGauge * 0.96, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const dialBezel = makeMesh('lab_torque_gauge_bezel', dialBezelGeo, matChrome);
    dialBezel.rotation.z = -Math.PI * 0.5;
    dialBezel.position.set(0.18 * S, 0.04 * S + L.turretH * 0.52, -0.10 * S);
    turretYawPivot.add(dialBezel);
    dialBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_lab_torque_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('lab_torque_gauge_face', dialBezel, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: turretYawPivot
    });

    // Twin shoulder clevis cheeks + beacon dome
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.21 * S, 0.22 * S, 0.018 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`lab_shoulder_clevis_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sx * 0.135 * S, L.shoulderLocalY - 0.03 * S, L.shoulderLocalZ);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const beaconRing = makeMesh(
        'lab_turret_beacon_ring',
        makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]], 12),
        matFrame
    );
    beaconRing.position.set(-0.11 * S, 0.04 * S + L.turretH, -0.14 * S);
    const beaconDome = makeMesh('lab_turret_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.11 * S, 0.04 * S + L.turretH + 0.028 * S, -0.14 * S);
    turretYawPivot.add(beaconRing, beaconDome);

    // ---- 3. Shoulder Pitch Link (boom_pivot -> boomOffset) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYawPivot, [0, L.shoulderLocalY, L.shoulderLocalZ], {
        role: 'arm_shoulder_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-55, 45] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-0.30, 0, 0] });

    const shoulderDrumGeo = makeLatheProfile([
        [0, -0.17 * S], [L.rDrum * 0.88, -0.17 * S], [L.rDrum, -0.14 * S],
        [L.rDrum, 0.14 * S], [L.rDrum * 0.88, 0.17 * S], [0, 0.17 * S]
    ], 18);
    shoulderDrumGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(markNamedPart(makeMesh('lab_shoulder_drum', shoulderDrumGeo, matJointDrum)));
    shoulderDrumGeo.dispose();

    const capRingGeo = new THREE.TorusGeometry(L.rDrum * 0.72, 0.012 * S, 8, 16);
    capRingGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`lab_shoulder_trim_${sx > 0 ? 'l' : 'r'}`, capRingGeo, matTrim);
        cap.position.set(sx * 0.168 * S, 0, 0);
        boomOffset.add(cap);
    }
    capRingGeo.dispose();

    const upperArmCore = markNamedPart(makeMesh(
        'lab_upper_arm_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.upperArmLen * 0.90, 0.165 * S, 0.032 * S, 2, 2.35, 0.88)),
        matShell
    ));
    upperArmCore.position.set(0, L.upperArmLen * 0.50, 0);
    boomOffset.add(upperArmCore);

    const upperArmSpine = makeMesh(
        'lab_upper_arm_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.205 * S, L.upperArmLen * 0.62, 0.072 * S, 0.016 * S, 2, 2.4)),
        matFrame
    );
    upperArmSpine.position.set(0, L.upperArmLen * 0.48, -0.01 * S);
    boomOffset.add(upperArmSpine);

    const upperArmStripe = makeMesh(
        'lab_upper_arm_accent',
        makeRoundedBox(0.192 * S, 0.055 * S, 0.174 * S, 0.012 * S, 1, 2.5),
        matTrim
    );
    upperArmStripe.position.set(0, L.upperArmLen * 0.72, 0);
    boomOffset.add(upperArmStripe);

    const conduitGeo = makeTaperedTube([
        [0.095 * S, 0.06 * S, -0.06 * S],
        [0.125 * S, L.upperArmLen * 0.34, -0.10 * S],
        [0.118 * S, L.upperArmLen * 0.68, -0.09 * S],
        [0.088 * S, L.upperArmLen - 0.04 * S, -0.04 * S]
    ], 0.018 * S, 14, 8);
    boomOffset.add(makeMesh('lab_upper_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // Telescoping hydraulic actuator bridging turret_yaw_pivot -> boomOffset
    buildTelescopingPiston(
        'shoulder_piston',
        turretYawPivot,
        [0, L.shoulderLocalY - 0.14 * S, L.shoulderLocalZ - 0.20 * S],
        boomOffset,
        [0, L.upperArmLen * 0.44, -0.095 * S],
        [0.032 * S, 0.018 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.012 * S, maxStrokeRatio: 1.45 }
    );

    // ---- 4. Elbow Pitch Link (elbow_pivot -> elbowOffset) ----
    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', boomOffset, [0, L.upperArmLen, 0], {
        role: 'arm_elbow_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 85] }
    }));
    const elbowOffset = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [1.35, 0, 0] });

    const elbowDrumGeo = makeLatheProfile([
        [0, -0.135 * S], [L.rElbowDrum * 0.88, -0.135 * S], [L.rElbowDrum, -0.11 * S],
        [L.rElbowDrum, 0.11 * S], [L.rElbowDrum * 0.88, 0.135 * S], [0, 0.135 * S]
    ], 16);
    elbowDrumGeo.rotateZ(Math.PI * 0.5);
    elbowOffset.add(markNamedPart(makeMesh('lab_elbow_drum', elbowDrumGeo, matJointDrum)));
    elbowDrumGeo.dispose();

    const elbowCapGeo = new THREE.TorusGeometry(L.rElbowDrum * 0.68, 0.010 * S, 8, 14);
    elbowCapGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`lab_elbow_trim_${sx > 0 ? 'l' : 'r'}`, elbowCapGeo, matChrome);
        cap.position.set(sx * 0.132 * S, 0, 0);
        elbowOffset.add(cap);
    }
    elbowCapGeo.dispose();

    const forearmShell = markNamedPart(makeMesh(
        'lab_forearm_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.forearmLen * 0.90, 0.135 * S, 0.028 * S, 2, 2.35, 0.82)),
        matShell
    ));
    forearmShell.position.set(0, L.forearmLen * 0.50, 0);
    elbowOffset.add(forearmShell);

    const forearmStatusBar = makeMesh(
        'lab_forearm_status_led',
        makeRoundedBox(0.036 * S, L.forearmLen * 0.34, 0.016 * S, 0.006 * S, 1, 2.4),
        matGlow,
        false
    );
    forearmStatusBar.position.set(0, L.forearmLen * 0.52, -0.068 * S);
    elbowOffset.add(forearmStatusBar);

    const forearmCollar = makeMesh(
        'lab_forearm_collar',
        makeRoundedBox(0.155 * S, 0.042 * S, 0.145 * S, 0.010 * S, 1, 2.5),
        matTrim
    );
    forearmCollar.position.set(0, L.forearmLen * 0.78, 0);
    elbowOffset.add(forearmCollar);

    const matArmDecal = makeCanvasDecal('mat_lab_arm_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.shell;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(16, 22, w - 32, 16);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('AXIS-03', 20, 96, w - 40);
        ctx2d.fillStyle = '#363E4A';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MAX LOAD 12KG', 20, 140, w - 40);
    }, { width: 256, height: 168 });
    mountSurfaceDecal('lab_forearm_label_l', forearmShell, matArmDecal, [0.09 * S, 0.14 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: elbowOffset
    });

    // Telescoping hydraulic actuator bridging boomOffset -> elbowOffset across elbow bend
    buildTelescopingPiston(
        'elbow_piston',
        boomOffset,
        [0, L.upperArmLen * 0.48, 0.088 * S],
        elbowOffset,
        [0, L.forearmLen * 0.30, 0.075 * S],
        [0.026 * S, 0.015 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.010 * S, maxStrokeRatio: 1.50 }
    );

    // ---- 5. Wrist Pitch & Roll Chain (wrist_pitch_pivot -> wrist_roll_pivot) ----
    const wristPitchPivot = markNamedPart(mountPivotAtLocal('wrist_pitch_pivot', elbowOffset, [0, L.forearmLen, 0], {
        role: 'arm_wrist_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 95] }
    }));
    const wristPitchOffset = makeOffsetGroup(wristPitchPivot, 'wrist_pitch_offset', { rot: [0.52, 0, 0] });

    const wristDrumGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rWristDrum * 0.86, -0.095 * S], [L.rWristDrum, -0.076 * S],
        [L.rWristDrum, 0.076 * S], [L.rWristDrum * 0.86, 0.095 * S], [0, 0.095 * S]
    ], 14);
    wristDrumGeo.rotateZ(Math.PI * 0.5);
    wristPitchOffset.add(makeMesh('lab_wrist_drum', wristDrumGeo, matJointDrum));
    wristDrumGeo.dispose();

    const wristNeck = makeMesh(
        'lab_wrist_neck',
        makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, L.wristLen], [0, L.wristLen]], 14),
        matShell
    );
    wristPitchOffset.add(wristNeck);

    const wristRollPivot = markNamedPart(mountPivotAtLocal('wrist_roll_pivot', wristPitchOffset, [0, L.wristLen, 0], {
        role: 'tool_roll',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const toolFlangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.054 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    wristRollPivot.add(markNamedPart(makeMesh('lab_tool_flange', toolFlangeGeo, matSlewRing)));
    toolFlangeGeo.dispose();

    const toolRingGlow = makeMesh('lab_tool_led_ring', new THREE.TorusGeometry(0.058 * S, 0.007 * S, 8, 18), matGlow, false);
    toolRingGlow.rotation.x = Math.PI * 0.5;
    toolRingGlow.position.set(0, 0.028 * S, 0);
    wristRollPivot.add(toolRingGlow);

    // ---- 6. Swappable Laboratory End-Effector Assemblies ----
    if (endEffector === 'precision_claw') {
        const gripperRail = makeMesh(
            'lab_gripper_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.068 * S, 0.012 * S, 2, 2.4)),
            matFrame
        );
        gripperRail.position.set(0, 0.056 * S, 0);
        wristRollPivot.add(gripperRail);

        const opticalEye = makeMesh('lab_gripper_sensor', new THREE.SphereGeometry(0.020 * S, 10, 8), matGlass, false);
        opticalEye.position.set(0, 0.084 * S, 0);
        wristRollPivot.add(opticalEye);

        const jawBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.10 * S, 0.042 * S, 0.007 * S, 1, 2.4));
        const jawTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.075 * S, 0.034 * S, 0.006 * S, 1, 2.4));
        const padGeo = makeRoundedBox(0.010 * S, 0.062 * S, 0.028 * S, 0.003 * S, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${side}_pivot`, wristRollPivot, [sgn * 0.064 * S, 0.076 * S, 0], {
                role: 'gripper_jaw',
                kind: 'prismatic_slide',
                axes: ['x'],
                limitsMeters: { x: sgn > 0 ? [-0.032 * S, 0.018 * S] : [-0.018 * S, 0.032 * S] }
            }));
            const jawBase = makeMesh(`lab_jaw_base_${side}`, jawBaseGeo, matChrome);
            jawBase.position.set(0, 0.042 * S, 0);
            jawBase.rotation.z = -sgn * 0.16;
            const jawTip = makeMesh(`lab_jaw_tip_${side}`, jawTipGeo, matShell);
            jawTip.position.set(-sgn * 0.010 * S, 0.112 * S, 0);
            jawTip.rotation.z = sgn * 0.14;
            const pad = makeMesh(`lab_jaw_pad_${side}`, padGeo, matRubber);
            pad.position.set(-sgn * 0.022 * S, 0.114 * S, 0);
            jawPivot.add(jawBase, jawTip, pad);
        }
        jawBaseGeo.dispose();
        jawTipGeo.dispose();
        padGeo.dispose();
    } else if (endEffector === 'pipette_array') {
        const manifold = markNamedPart(makeMesh(
            'lab_pipette_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.062 * S, 0.082 * S, 0.014 * S, 2, 2.4)),
            matShell
        ));
        manifold.position.set(0, 0.064 * S, 0);
        wristRollPivot.add(manifold);

        const plungerBar = makeMesh(
            'lab_pipette_plunger',
            makeRoundedBox(0.18 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.5),
            matTrim
        );
        plungerBar.position.set(0, 0.098 * S, 0);
        wristRollPivot.add(plungerBar);

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.016 * S, 0.065 * S], [0.010 * S, 0.078 * S], [0, 0.078 * S]
        ], 10);
        const tipGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.004 * S, 0.088 * S], [0, 0.088 * S]
        ], 10);
        for (let i = 0; i < 4; i++) {
            const xOff = (-0.072 + i * 0.048) * S;
            const barrel = makeMesh(`lab_pipette_barrel_${i + 1}`, barrelGeo, matChrome);
            barrel.position.set(xOff, 0.090 * S, 0);
            const tip = makeMesh(`lab_pipette_tip_${i + 1}`, tipGeo, matGlass, false);
            tip.position.set(xOff, 0.158 * S, 0);
            wristRollPivot.add(barrel, tip);
        }
        barrelGeo.dispose();
        tipGeo.dispose();
    } else {
        const scannerBody = markNamedPart(makeMesh(
            'lab_scanner_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.092 * S, 0.115 * S, 0.020 * S, 2, 2.35)),
            matFrame
        ));
        scannerBody.position.set(0, 0.078 * S, 0);
        wristRollPivot.add(scannerBody);

        const lensShroudGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.046 * S, 0.038 * S], [0.036 * S, 0.046 * S], [0, 0.046 * S]
        ], 16);
        const lensShroud = makeMesh('lab_scanner_shroud', lensShroudGeo, matChrome);
        lensShroud.position.set(0, 0.118 * S, 0);
        const emitterLens = makeMesh('lab_scanner_lens', new THREE.SphereGeometry(0.034 * S, 12, 8), matGlass, false);
        emitterLens.scale.set(1, 0.45, 1);
        emitterLens.position.set(0, 0.154 * S, 0);
        const laserCore = makeMesh('lab_scanner_emitter', new THREE.SphereGeometry(0.016 * S, 10, 8), matGlow, false);
        laserCore.position.set(0, 0.146 * S, 0);
        wristRollPivot.add(lensShroud, emitterLens, laserCore);
        lensShroudGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('claw_tip', wristRollPivot, [0, L.toolTipY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('port_a', animGroup, [-0.08 * S, 0.032 * S + L.baseH * 0.52, -L.baseD * 0.5 - 0.085 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.baseW * 0.5 - 0.068 * S, 0.032 * S + L.baseH * 0.52, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_lab_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretBody, counterweight], { name: 'col_turret_housing', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([upperArmCore, upperArmSpine], { name: 'col_upper_arm', type: 'box', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider(forearmShell, { name: 'col_forearm', type: 'box', parentNode: elbowOffset, layer: 'mechanism' });
    addAutoCollider(wristRollPivot, { name: 'col_end_effector', type: 'box', parentNode: wristRollPivot, layer: 'mechanism' });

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