// Asset: copy_arm | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Nested multi-link robotic copy arm with coupled hydraulic pistons & dual optical/milling head.

export const meta = {
    id: 'copy_arm',
    name: 'Precision Robotic Copy Arm',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_arm', 'pipe_ports'],
    sceneTags: ['copy_arm', 'robotic_arm', 'pantograph', 'factory', 'machinery', 'industrial', 'precision'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_amber', options: ['factory_amber', 'lab_ceramic', 'stealth_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasDualStylus: { type: 'boolean', group: 'structure', default: true },
        hasHydraulicGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Factory Amber Copy Arm', values: { colorway: 'factory_amber', accentColor: '', armReach: 1.0, hasDualStylus: true, hasHydraulicGuards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Spindle', values: { colorway: 'lab_ceramic', accentColor: '', armReach: 0.85, hasDualStylus: false, hasHydraulicGuards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Titanium Long-Reach', values: { colorway: 'stealth_titanium', accentColor: '', armReach: 1.2, hasDualStylus: true, hasHydraulicGuards: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Laser Trace', values: { colorway: 'factory_amber', accentColor: '#00E5FF', armReach: 1.05, hasDualStylus: true, hasHydraulicGuards: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Guarded Lab Arm', values: { colorway: 'lab_ceramic', accentColor: '#FF9E2C', armReach: 1.1, hasDualStylus: false, hasHydraulicGuards: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['cnc_gantry_mill', 'hydraulic_press_station', 'conveyor_sorter_belt', 'factory_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_amber', 'lab_ceramic', 'stealth_titanium'], 'factory_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armReach = clamp(options.armReach, 0.85, 1.2, 1.0);
    const hasDualStylus = options.hasDualStylus !== undefined ? Boolean(options.hasDualStylus) : true;
    const hasHydraulicGuards = options.hasHydraulicGuards !== undefined ? Boolean(options.hasHydraulicGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armReach, hasDualStylus, hasHydraulicGuards, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        factory_amber: { housing: '#E09A2B', frame: '#363D47', brass: '#D4A24C', chrome: '#C4D0DC', base: '#272C34', glow: '#00E5FF' },
        lab_ceramic: { housing: '#E6ECF2', frame: '#454E5B', brass: '#C8A054', chrome: '#CFD9E4', base: '#2D323A', glow: '#2F6FD6' },
        stealth_titanium: { housing: '#4A5563', frame: '#292F38', brass: '#D49A3A', chrome: '#B8C4D0', base: '#1E2229', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, armReach, hasDualStylus, hasHydraulicGuards,
        baseW: 1.06 * S, baseH: 0.16 * S, baseD: 1.06 * S,
        pedestalH: 0.28 * S, rPedestal: 0.36 * S,
        slewY: 0.44 * S, slewH: 0.10 * S, rSlew: 0.33 * S,
        deckH: 0.08 * S, turretW: 0.56 * S, turretD: 0.64 * S,
        cheekX: 0.165 * S, cheekW: 0.09 * S, cheekH: 0.30 * S, cheekD: 0.34 * S,
        shoulderLocalY: 0.32 * S, shoulderLocalZ: 0.06 * S,
        counterW: 0.46 * S, counterH: 0.24 * S, counterD: 0.26 * S, counterZ: -0.22 * S,
        rRotor: 0.125 * S, rGauge: 0.095 * S,
        boomPoseRad: -0.26, upperLen: 0.92 * S * armReach, boomW: 0.21 * S, boomD: 0.22 * S,
        elbowPoseRad: 0.40, rElbow: 0.135 * S,
        forearmLen: 0.82 * S * armReach, forearmW: 0.17 * S, forearmH: 0.18 * S,
        wristPoseRad: 0.26, rSpindle: 0.068 * S, stylusDrop: 0.30 * S,
        portY: 0.27 * S
    });

    const matBase = makeMat('mat_copy_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_copy_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.40, metalness: 0.22, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_copy_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
        weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_copy_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_copy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_copy_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_copy_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_copy_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_copy_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_copy_gauge_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, -Math.PI * 0.85, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.75, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_copy_stencil_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09A2B';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 14, 34);
            ctx2d.lineTo(i * 44 - 36, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CP-04 ARM', w * 0.5, h * 0.62, w * 0.86);
    }, { width: 256, height: 128, transparent: false, roughness: 0.48, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_copy_housing) matByName.mat_copy_housing.color.set(p.housing);
        if (matByName.mat_copy_frame) matByName.mat_copy_frame.color.set(p.frame);
        if (matByName.mat_copy_brass) matByName.mat_copy_brass.color.set(p.brass);
        if (matByName.mat_copy_rotor) matByName.mat_copy_rotor.color.set(p.brass);
        if (matByName.mat_copy_base) matByName.mat_copy_base.color.set(p.base);
        if (matByName.mat_copy_beacon) {
            matByName.mat_copy_beacon.color.set(g);
            setDayEmissive(matByName.mat_copy_beacon, g, 0.30);
            setNightEmissive(matByName.mat_copy_beacon, g, 1.55);
        }
        if (matByName.mat_copy_gauge_ui) {
            setDayEmissive(matByName.mat_copy_gauge_ui, g, 0.22);
            setNightEmissive(matByName.mat_copy_gauge_ui, g, 1.15);
        }
    });

    // ---- 1. Static Plinth, Pedestal & Lower Pipe Ports (Strictly Below Slew Plane) ----
    const baseSlab = markNamedPart(makeMesh(
        'copy_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const pedestalGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.12, 0], [L.rPedestal * 1.12, 0.05 * S],
        [L.rPedestal, 0.08 * S], [L.rPedestal * 0.92, L.pedestalH - 0.03 * S],
        [L.rPedestal * 1.02, L.pedestalH], [0, L.pedestalH]
    ], 20);
    const pedestalDrum = markNamedPart(makeMesh('copy_pedestal_drum', pedestalGeo, matFrame));
    pedestalDrum.position.set(0, L.baseH - 0.012 * S, 0);
    animGroup.add(pedestalDrum);
    pedestalGeo.dispose();

    const boltGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`copy_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.014 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const junctionBox = markNamedPart(makeMesh(
        'copy_junction_box',
        makeRoundedBox(0.38 * S, 0.22 * S, 0.20 * S, 0.022 * S, 2, 2.5),
        matFrame
    ));
    junctionBox.position.set(0, L.baseH + 0.105 * S, -L.rPedestal - 0.04 * S);
    animGroup.add(junctionBox);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S],
        [0.072 * S, 0.032 * S], [0.072 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`copy_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal - 0.015 * S), L.portY, -0.06 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Rotary Turntable & Shoulder Saddle (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGeo = makeLatheProfile([
        [0, -0.01 * S], [L.rSlew, -0.01 * S], [L.rSlew * 1.04, L.slewH * 0.45],
        [L.rSlew, L.slewH], [0, L.slewH]
    ], 20);
    turretYawPivot.add(markNamedPart(makeMesh('copy_slew_ring', slewGeo, matRotor)));
    slewGeo.dispose();

    const turretDeck = markNamedPart(makeMesh(
        'copy_turret_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.deckH, L.turretD, 0.024 * S, 2, 2.5)),
        matHousing
    ));
    turretDeck.position.set(0, L.slewH + L.deckH * 0.45, -0.04 * S);
    turretYawPivot.add(turretDeck);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.cheekH, L.cheekD, 0.022 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`copy_turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matHousing);
        cheek.position.set(sgn * L.cheekX, L.slewH + L.deckH + L.cheekH * 0.42, L.shoulderLocalZ);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const counterweight = markNamedPart(makeMesh(
        'copy_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.028 * S, 2, 2.5)),
        matFrame
    ));
    counterweight.position.set(0, L.slewH + L.deckH + L.counterH * 0.44, L.counterZ);
    turretYawPivot.add(counterweight);

    const finGeo = makeRoundedBox(L.counterW * 0.78, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`copy_rear_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, L.slewH + L.deckH + 0.055 * S + f * 0.052 * S, L.counterZ - L.counterD * 0.5 - 0.012 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    mountSurfaceDecal('copy_rear_stencil', counterweight, matStencilDecal, [0.28 * S, 0.14 * S], {
        face: '+y', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // Asymmetric Left-Side Pressure Gauge + Status Beacon (Rotates With Turret)
    const gaugeDrumGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.068 * S], [L.rGauge * 0.92, 0.078 * S], [0, 0.078 * S]
    ], 18);
    const gaugeDrum = markNamedPart(makeMesh('copy_pressure_gauge_drum', gaugeDrumGeo, matFrame));
    gaugeDrum.rotation.z = -Math.PI * 0.5;
    gaugeDrum.position.set(L.counterW * 0.48, L.slewH + L.deckH + 0.12 * S, L.counterZ);
    turretYawPivot.add(gaugeDrum);
    gaugeDrumGeo.dispose();

    mountSurfaceDecal('copy_pressure_gauge_dial', gaugeDrum, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.028 * S], [0.044 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const beaconBase = makeMesh('copy_beacon_base', beaconBaseGeo, matBrass);
    beaconBase.position.set(L.counterW * 0.34, L.slewH + L.deckH + L.counterH - 0.01 * S, L.counterZ);
    const beaconGlobe = markNamedPart(makeMesh('copy_status_beacon', new THREE.SphereGeometry(0.046 * S, 12, 10), matGlow, false));
    beaconGlobe.position.set(L.counterW * 0.34, L.slewH + L.deckH + L.counterH + 0.048 * S, L.counterZ);
    turretYawPivot.add(beaconBase, beaconGlobe);
    beaconBaseGeo.dispose();

    // Concentric Rotary Cooling/Encoder Wheel on Counterweight Top (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [-L.counterW * 0.16, L.slewH + L.deckH + L.counterH + 0.032 * S, L.counterZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rRotor, L.rRotor * 0.76, 0.44), 0.042 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('copy_encoder_rotor', rotorCogGeo, matRotor)));
    rotorCogGeo.dispose();
    const rotorHubGeo = makeLatheProfile([[0, -0.032 * S], [0.045 * S, -0.032 * S], [0.045 * S, 0.034 * S], [0, 0.034 * S]], 12);
    rotorPivot.add(makeMesh('copy_encoder_hub', rotorHubGeo, matFrame));
    rotorHubGeo.dispose();

    if (hasHydraulicGuards) {
        const guardGeo = new THREE.TorusGeometry(L.rRotor * 1.18, 0.012 * S, 8, 20);
        guardGeo.rotateX(Math.PI * 0.5);
        const rotorGuard = makeMesh('copy_rotor_guard_ring', guardGeo, matChrome);
        rotorGuard.position.set(-L.counterW * 0.16, L.slewH + L.deckH + L.counterH + 0.034 * S, L.counterZ);
        turretYawPivot.add(rotorGuard);
        guardGeo.dispose();

        const bumperGeo = makeRoundedBox(0.036 * S, 0.14 * S, 0.24 * S, 0.012 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const bumper = makeMesh(`copy_turret_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
            bumper.position.set(sgn * (L.turretW * 0.5 + 0.012 * S), L.slewH + L.deckH * 0.55, 0.06 * S);
            turretYawPivot.add(bumper);
        }
        bumperGeo.dispose();
    }

    // ---- 3. Upper Arm Chain (boom_pivot -> boom_offset) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYawPivot, [0, L.shoulderLocalY, L.shoulderLocalZ], {
        role: 'arm_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 35] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomPoseRad, 0, 0] });

    const axleGeo = makeLatheProfile([
        [0, -L.cheekX - 0.07 * S], [0.072 * S, -L.cheekX - 0.07 * S],
        [0.072 * S, L.cheekX + 0.07 * S], [0, L.cheekX + 0.07 * S]
    ], 16);
    axleGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(makeMesh('copy_shoulder_axle', axleGeo, matBrass));
    axleGeo.dispose();

    const upperBoom = markNamedPart(makeMesh(
        'copy_upper_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boomW, L.upperLen, L.boomD, 0.026 * S, 2, 2.5, 0.88)),
        matHousing
    ));
    upperBoom.position.set(0, L.upperLen * 0.5, 0);
    boomOffset.add(upperBoom);

    const sideBayGeoL = makeRecessedPanel(0.026 * S, L.upperLen * 0.56, L.boomD * 0.56, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' });
    const sideBayL = makeMesh('copy_boom_bay_l', sideBayGeoL, matFrame);
    sideBayL.position.set(L.boomW * 0.48, L.upperLen * 0.5, 0);
    const sideBayGeoR = makeRecessedPanel(0.026 * S, L.upperLen * 0.56, L.boomD * 0.56, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-x' });
    const sideBayR = makeMesh('copy_boom_bay_r', sideBayGeoR, matFrame);
    sideBayR.position.set(-L.boomW * 0.48, L.upperLen * 0.5, 0);
    boomOffset.add(sideBayL, sideBayR);
    sideBayGeoL.dispose();
    sideBayGeoR.dispose();

    const linkRodGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, L.upperLen * 0.90], [0, L.upperLen * 0.90]
    ], 10);
    for (const sgn of [-1, 1]) {
        const rod = makeMesh(`copy_pantograph_rod_${sgn > 0 ? 'l' : 'r'}`, linkRodGeo, matChrome);
        rod.position.set(sgn * (L.boomW * 0.56), L.upperLen * 0.05, -L.boomD * 0.24);
        boomOffset.add(rod);
    }
    linkRodGeo.dispose();

    if (hasHydraulicGuards) {
        const ribGeo = makeRoundedBox(L.boomW * 0.68, 0.036 * S, 0.068 * S, 0.008 * S, 1, 2.5);
        for (let r = 0; r < 4; r++) {
            const rib = makeMesh(`copy_cable_chain_rib_${r + 1}`, ribGeo, matRubber);
            rib.position.set(0, L.upperLen * (0.20 + r * 0.20), -L.boomD * 0.52);
            boomOffset.add(rib);
        }
        ribGeo.dispose();
    }

    buildTelescopingPiston(
        'boom_piston',
        turretYawPivot, [0, L.slewH + L.deckH + 0.04 * S, L.shoulderLocalZ + 0.20 * S],
        boomOffset, [0, L.upperLen * 0.46, L.boomD * 0.48 + 0.025 * S],
        [0.038 * S, 0.022 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.018 * S, maxStrokeRatio: 0.65 }
    );

    // ---- 4. Forearm Chain (elbow_pivot -> elbow_offset) ----
    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', boomOffset, [0, L.upperLen, 0], {
        role: 'arm_elbow', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 45] }
    }));
    const elbowOffset = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [L.elbowPoseRad, 0, 0] });

    const elbowDrumGeo = makeLatheProfile([
        [0, -0.155 * S], [L.rElbow * 0.88, -0.155 * S], [L.rElbow, -0.135 * S],
        [L.rElbow, 0.135 * S], [L.rElbow * 0.88, 0.155 * S], [0, 0.155 * S]
    ], 18);
    elbowDrumGeo.rotateZ(Math.PI * 0.5);
    const elbowDrum = markNamedPart(makeMesh('copy_elbow_servo_drum', elbowDrumGeo, matFrame));
    elbowOffset.add(elbowDrum);
    elbowDrumGeo.dispose();

    mountSurfaceDecal('copy_elbow_encoder_dial', elbowDrum, matGaugeDecal, [L.rElbow * 1.48, L.rElbow * 1.48], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: elbowOffset
    });

    const forearmHousing = markNamedPart(makeMesh(
        'copy_forearm_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.forearmW, L.forearmH, L.forearmLen, 0.022 * S, 2, 2.5)),
        matHousing
    ));
    forearmHousing.position.set(0, 0, L.forearmLen * 0.5);
    elbowOffset.add(forearmHousing);

    const railGeo = makeRoundedBox(L.forearmW * 0.62, 0.032 * S, L.forearmLen * 0.78, 0.008 * S, 1, 2.6);
    const topRail = makeMesh('copy_forearm_guide_rail', railGeo, matFrame);
    topRail.position.set(0, L.forearmH * 0.5 + 0.012 * S, L.forearmLen * 0.48);
    elbowOffset.add(topRail);
    railGeo.dispose();

    const slideRodGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, L.forearmLen * 0.74], [0, L.forearmLen * 0.74]
    ], 10);
    slideRodGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const sRod = makeMesh(`copy_forearm_slide_${sgn > 0 ? 'l' : 'r'}`, slideRodGeo, matChrome);
        sRod.position.set(sgn * (L.forearmW * 0.22), L.forearmH * 0.5 + 0.032 * S, L.forearmLen * 0.12);
        elbowOffset.add(sRod);
    }
    slideRodGeo.dispose();

    buildTelescopingPiston(
        'elbow_piston',
        boomOffset, [0, L.upperLen * 0.72, L.boomD * 0.48 + 0.022 * S],
        elbowOffset, [0, -L.forearmH * 0.48 - 0.022 * S, L.forearmLen * 0.36],
        [0.032 * S, 0.018 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.016 * S, maxStrokeRatio: 0.65 }
    );

    // ---- 5. Wrist Gimbal & Copy Head End-Effector (wrist_pivot -> wrist_offset) ----
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', elbowOffset, [0, 0, L.forearmLen], {
        role: 'arm_wrist', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-75, 75], y: [-90, 90] }
    }));
    const wristOffset = makeOffsetGroup(wristPivot, 'wrist_offset', { rot: [L.wristPoseRad, 0, 0] });

    const wristYoke = markNamedPart(makeMesh(
        'copy_wrist_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.16 * S, 0.17 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    wristYoke.position.set(0, 0, 0.04 * S);
    wristOffset.add(wristYoke);

    const spindleBodyGeo = makeLatheProfile([
        [0, -0.18 * S], [0.024 * S, -0.18 * S], [0.048 * S, -0.12 * S],
        [L.rSpindle, -0.09 * S], [L.rSpindle, 0.03 * S], [0, 0.03 * S]
    ], 16);
    const spindleHousing = markNamedPart(makeMesh('copy_spindle_housing', spindleBodyGeo, matHousing));
    spindleHousing.position.set(0, -0.06 * S, 0.04 * S);
    wristOffset.add(spindleHousing);
    spindleBodyGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rSpindle * 1.14, -0.025 * S], [L.rSpindle * 1.14, 0.025 * S], [0, 0.025 * S]
    ], 16);
    const spindleCollar = makeMesh('copy_spindle_collar', collarGeo, matBrass);
    spindleCollar.position.set(0, -0.14 * S, 0.04 * S);
    wristOffset.add(spindleCollar);
    collarGeo.dispose();

    const scanRingGeo = new THREE.TorusGeometry(0.046 * S, 0.010 * S, 8, 16);
    scanRingGeo.rotateX(Math.PI * 0.5);
    const scanRing = makeMesh('copy_spindle_scan_ring', scanRingGeo, matGlow, false);
    scanRing.position.set(0, -0.19 * S, 0.04 * S);
    wristOffset.add(scanRing);
    scanRingGeo.dispose();

    const tipGeo = makeLatheProfile([
        [0, -0.10 * S], [0.008 * S, -0.08 * S], [0.026 * S, 0], [0, 0]
    ], 12);
    const spindleTip = markNamedPart(makeMesh('copy_spindle_tip', tipGeo, matChrome));
    spindleTip.position.set(0, -0.22 * S, 0.04 * S);
    wristOffset.add(spindleTip);
    tipGeo.dispose();

    if (hasDualStylus) {
        const crossBar = markNamedPart(makeMesh(
            'copy_pantograph_crossbar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.056 * S, 0.064 * S, 0.012 * S, 2, 2.5)),
            matFrame
        ));
        crossBar.position.set(0.08 * S, -0.04 * S, 0.04 * S);
        wristOffset.add(crossBar);

        const tracerGeo = makeLatheProfile([
            [0, -0.17 * S], [0.012 * S, -0.14 * S], [0.036 * S, -0.08 * S],
            [0.048 * S, -0.05 * S], [0.048 * S, 0.02 * S], [0, 0.02 * S]
        ], 14);
        const tracerBody = markNamedPart(makeMesh('copy_master_tracer_stylus', tracerGeo, matBrass));
        tracerBody.position.set(0.22 * S, -0.08 * S, 0.04 * S);
        wristOffset.add(tracerBody);
        tracerGeo.dispose();

        const opticDome = makeMesh('copy_tracer_optic_lens', new THREE.SphereGeometry(0.038 * S, 12, 10), matGlass, false);
        opticDome.position.set(0.22 * S, -0.18 * S, 0.04 * S);
        const opticCore = makeMesh('copy_tracer_optic_core', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
        opticCore.position.set(0.22 * S, -0.18 * S, 0.04 * S);
        wristOffset.add(opticDome, opticCore);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rPedestal + 0.125 * S), L.portY, -0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestal + 0.125 * S, L.portY, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', wristOffset, [0, -L.stylusDrop, 0.04 * S], [0, 0, 0], { accepts: ['tool', 'vfx_muzzle'] });

    addAutoCollider([baseSlab, pedestalDrum], { name: 'col_copy_arm_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_copy_arm_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(boomOffset, { name: 'col_copy_arm_boom', type: 'capsule', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider(elbowOffset, { name: 'col_copy_arm_forearm', type: 'capsule', parentNode: elbowOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}