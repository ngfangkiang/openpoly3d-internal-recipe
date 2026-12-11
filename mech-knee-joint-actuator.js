// Asset: mech_knee_joint_actuator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Heavy articulated mech knee joint with concentric harmonic drive gears, twin telescoping pistons, and hydraulic manifold.

export const meta = {
    id: 'mech_knee_joint_actuator',
    name: 'Mech Knee Joint Actuator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_joint', 'pipe_ports'],
    sceneTags: ['mech', 'knee', 'actuator', 'hydraulic', 'piston', 'gear', 'factory', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'titanium_mech', 'stealth_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gearTeeth: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        flexAngle: { type: 'number', group: 'proportion', default: 15, min: 0, max: 45, step: 5 },
        hasKneeGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Amber Actuator', values: { colorway: 'hazard_amber', accentColor: '', gearTeeth: 14, flexAngle: 15, hasKneeGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stripped Joint', values: { colorway: 'titanium_mech', accentColor: '', gearTeeth: 10, flexAngle: 0, hasKneeGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 18-Tooth Titan', values: { colorway: 'stealth_cobalt', accentColor: '', gearTeeth: 18, flexAngle: 25, hasKneeGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', gearTeeth: 14, flexAngle: 20, hasKneeGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deep Flex Bare Drive', values: { colorway: 'titanium_mech', accentColor: '#FF9E2C', gearTeeth: 16, flexAngle: 40, hasKneeGuard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_hip_gyro_assembly', 'mech_hydraulic_shoulder_rig', 'mech_ankle_stabilizer_foot', 'factory_servo_calibration_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'titanium_mech', 'stealth_cobalt'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gearTeeth = clampInt(options.gearTeeth, 10, 18, 14);
    const flexAngle = clamp(options.flexAngle, 0, 45, 15);
    const hasKneeGuard = options.hasKneeGuard !== undefined ? Boolean(options.hasKneeGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gearTeeth, flexAngle, hasKneeGuard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { armor: '#D98E2B', housing: '#3B424D', gear: '#D4A24C', base: '#242830', hose: '#2C313A', glow: '#00E5FF' },
        titanium_mech: { armor: '#B8C4D0', housing: '#3A414A', gear: '#C8A45D', base: '#252A32', hose: '#313740', glow: '#FF9E2C' },
        stealth_cobalt: { armor: '#355A8A', housing: '#2F3642', gear: '#B8C4D0', base: '#1E232B', hose: '#272C34', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.06 * S,
        baseH: 0.14 * S,
        baseD: 0.94 * S,
        axleY: 0.74 * S,
        forkX: 0.25 * S,
        forkThick: 0.095 * S,
        femurArmX: 0.135 * S,
        femurArmThick: 0.078 * S,
        femurLen: 0.56 * S,
        gearOffsetX: 0.345 * S,
        rGear: 0.26 * S,
        rShaft: 0.115 * S,
        rCap: 0.135 * S,
        pistonX: 0.22 * S,
        lowerLugY: 0.28 * S,
        lowerLugZ: -0.34 * S,
        upperLugY: 0.44 * S,
        upperLugZ: -0.22 * S,
        rGauge: 0.095 * S,
        rAccum: 0.075 * S,
        flexRad: -THREE.MathUtils.degToRad(flexAngle),
        smooth: roleProfile.smoothness || 2.35
    });

    const matBase = makeMat('mat_knee_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_knee_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.34, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_knee_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matGear = makeMat('mat_knee_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_knee_chrome', 'metal_hardware', {
        color: '#DCE6F0', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.95
    });
    const matHose = makeMat('mat_knee_hose', 'secondary_trim', {
        color: pal.hose, roughness: 0.74, metalness: 0.06, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_knee_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knee_armor) matByName.mat_knee_armor.color.set(p.armor);
        if (matByName.mat_knee_housing) matByName.mat_knee_housing.color.set(p.housing);
        if (matByName.mat_knee_gear) matByName.mat_knee_gear.color.set(p.gear);
        if (matByName.mat_knee_base) matByName.mat_knee_base.color.set(p.base);
        if (matByName.mat_knee_hose) matByName.mat_knee_hose.color.set(p.hose);
        if (matByName.mat_knee_beacon) {
            matByName.mat_knee_beacon.color.set(g);
            setDayEmissive(matByName.mat_knee_beacon, g, 0.30);
            setNightEmissive(matByName.mat_knee_beacon, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_root', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 0] }
    }));

    // 1. Heavy Industrial Mounting Plinth & Anchor Hardware
    const basePlinth = markNamedPart(makeMesh(
        'knee_mounting_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    chassisPivot.add(basePlinth);

    const upperDeck = makeMesh(
        'knee_plinth_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.84, 0.055 * S, L.baseD * 0.80, 0.016 * S, 2, 2.4)),
        matHousing
    );
    upperDeck.position.set(0, L.baseH + 0.02 * S, 0);
    chassisPivot.add(upperDeck);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`knee_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matGear);
            bolt.position.set(sx * L.baseW * 0.42, L.baseH - 0.004 * S, sz * L.baseD * 0.40);
            chassisPivot.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Lower Tibia Clevis Yoke & Recessed Structural Fork Arms
    const tibiaCore = markNamedPart(makeMesh(
        'knee_tibia_core',
        bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.34 * S, 0.44 * S, 0.03 * S, 2, 2.4)),
        matHousing
    ));
    tibiaCore.position.set(0, L.baseH + 0.19 * S, 0);
    chassisPivot.add(tibiaCore);

    const frontTibiaPlate = markNamedPart(makeMesh(
        'knee_tibia_front_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.28 * S, 0.08 * S, 0.018 * S, 2, 2.4)),
        matArmor
    ));
    frontTibiaPlate.position.set(0, L.baseH + 0.19 * S, 0.23 * S);
    chassisPivot.add(frontTibiaPlate);

    const matSerialPlate = makeCanvasDecal('mat_knee_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D98E2B';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 10, 48);
            ctx2d.lineTo(i * 44 - 32, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KNEE-09', w * 0.5, h * 0.56, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('420 BAR MAX', w * 0.5, h * 0.84, w * 0.86);
    }, { width: 256, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('knee_serial_plate', frontTibiaPlate, matSerialPlate, [0.28 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const forkArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.17 * S, 0], [0.17 * S, 0], [0.155 * S, 0.44 * S], [0.095 * S, 0.56 * S],
        [-0.095 * S, 0.56 * S], [-0.155 * S, 0.44 * S]
    ], L.forkThick, 0.014 * S, { axis: 'x', bevelSegments: 2 }));

    const forkRecessLGeo = makeRecessedPanel(0.032 * S, 0.24 * S, 0.18 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' });
    const forkRecessRGeo = makeRecessedPanel(0.032 * S, 0.24 * S, 0.18 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' });

    const lowerLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.10 * S, 0.16 * S, 0.016 * S, 2, 2.4));
    const pinGeo = makeLatheProfile([[0, -0.058 * S], [0.024 * S, -0.058 * S], [0.024 * S, 0.058 * S], [0, 0.058 * S]], 10);
    pinGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`knee_lower_fork_${tag}`, forkArmGeo, matHousing));
        arm.position.set(sgn * L.forkX, L.baseH + 0.22 * S, 0);
        chassisPivot.add(arm);

        const panel = makeMesh(`knee_fork_recess_${tag}`, sgn > 0 ? forkRecessLGeo : forkRecessRGeo, matArmor);
        panel.position.set(sgn * (L.forkX + L.forkThick * 0.5 + 0.008 * S), L.baseH + 0.36 * S, 0);
        chassisPivot.add(panel);

        const lug = makeMesh(`knee_lower_piston_lug_${tag}`, lowerLugGeo, matHousing);
        lug.position.set(sgn * L.pistonX, L.lowerLugY, L.lowerLugZ + 0.06 * S);
        chassisPivot.add(lug);

        const pin = makeMesh(`knee_lower_lug_pin_${tag}`, pinGeo, matChrome);
        pin.position.set(sgn * L.pistonX, L.lowerLugY, L.lowerLugZ);
        chassisPivot.add(pin);
    }
    forkArmGeo.dispose();
    forkRecessLGeo.dispose();
    forkRecessRGeo.dispose();
    lowerLugGeo.dispose();

    // Rear Cooling Fins on Lower Tibia Core
    const finGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`knee_cooling_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set(0, L.baseH + 0.09 * S + i * 0.068 * S, -0.24 * S);
        chassisPivot.add(fin);
    }
    finGeo.dispose();

    // 3. Asymmetric Side Hydraulic Manifold, Accumulator, Circular Gauge & Status Beacon (+X)
    const manifoldBlock = markNamedPart(makeMesh(
        'knee_hydraulic_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.26 * S, 0.02 * S, 2, 2.4)),
        matHousing
    ));
    manifoldBlock.position.set(0.37 * S, L.baseH + 0.16 * S, -0.02 * S);
    chassisPivot.add(manifoldBlock);

    const accumGeo = makeLatheProfile([
        [0, 0], [L.rAccum * 0.85, 0], [L.rAccum, 0.025 * S], [L.rAccum, 0.28 * S],
        [L.rAccum * 0.82, 0.32 * S], [0.028 * S, 0.34 * S], [0, 0.34 * S]
    ], lodSeg(16, 10));
    const accumMesh = markNamedPart(makeMesh('knee_pressure_accumulator', accumGeo, matArmor));
    accumMesh.position.set(0.41 * S, L.baseH + 0.25 * S, -0.09 * S);
    chassisPivot.add(accumMesh);
    accumGeo.dispose();

    // Circular Pressure Gauge Housing & Dial
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rGauge * 1.08, -0.03 * S], [L.rGauge * 1.12, 0.015 * S],
        [L.rGauge * 1.02, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(18, 12));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('knee_gauge_housing', gaugeBodyGeo, matHousing));
    gaugeHousing.position.set(0.39 * S, L.baseH + 0.18 * S, 0.115 * S);
    chassisPivot.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.98, 0.012 * S, 8, lodSeg(18, 12));
    const gaugeRim = makeMesh('knee_gauge_bezel', gaugeRimGeo, matGear);
    gaugeRim.position.set(0.39 * S, L.baseH + 0.18 * S, 0.146 * S);
    chassisPivot.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_knee_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.48);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('knee_pressure_gauge', gaugeHousing, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // Braided Hydraulic Jumper Hose from Accumulator to Rear Manifold
    const hoseGeo = makeTaperedTube([
        [0.41 * S, L.baseH + 0.55 * S, -0.09 * S],
        [0.44 * S, L.baseH + 0.50 * S, -0.22 * S],
        [0.34 * S, L.baseH + 0.34 * S, -0.28 * S],
        [0.24 * S, L.baseH + 0.22 * S, -0.20 * S]
    ], 0.022 * S, lodSeg(16, 10), 8);
    chassisPivot.add(makeMesh('knee_hydraulic_hose', hoseGeo, matHose));
    hoseGeo.dispose();

    // Localized Telemetry Status Beacon on Accumulator Crown
    const beaconBaseGeo = makeLatheProfile([[0.046 * S, 0], [0.046 * S, 0.025 * S], [0.036 * S, 0.04 * S], [0, 0.04 * S]], 10);
    const beaconBase = makeMesh('knee_beacon_collar', beaconBaseGeo, matHousing);
    beaconBase.position.set(0.41 * S, L.baseH + 0.57 * S, -0.09 * S);
    const beaconLens = makeMesh('knee_status_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
    beaconLens.position.set(0.41 * S, L.baseH + 0.625 * S, -0.09 * S);
    chassisPivot.add(beaconBase, beaconLens);
    beaconBaseGeo.dispose();

    // Standard Flanged Pipe Ports (Left & Right)
    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0], [0.105 * S, 0], [0.105 * S, 0.03 * S],
        [0.078 * S, 0.03 * S], [0.078 * S, 0.11 * S], [0.055 * S, 0.11 * S]
    ], lodSeg(14, 10));
    const portL = makeMesh('knee_pipe_port_l', flangeGeo, matHousing);
    portL.rotation.z = -Math.PI * 0.5;
    portL.position.set(0.43 * S, L.baseH + 0.14 * S, -0.06 * S);
    const portR = makeMesh('knee_pipe_port_r', flangeGeo, matHousing);
    portR.rotation.z = Math.PI * 0.5;
    portR.position.set(-0.25 * S, L.baseH + 0.18 * S, -0.04 * S);
    chassisPivot.add(portL, portR);
    flangeGeo.dispose();

    // 4. Concentric Harmonic-Drive Gear Assembly (X-Axis Continuous Rotary Pivot)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', chassisPivot, [0, L.axleY, 0], {
        role: 'harmonic_drive', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftGeo = makeLatheProfile([
        [0, -0.44 * S], [L.rShaft, -0.44 * S], [L.rShaft, 0.44 * S], [0, 0.44 * S]
    ], lodSeg(16, 10));
    shaftGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('knee_main_axle_shaft', shaftGeo, matGear)));
    shaftGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(gearTeeth, L.rGear, L.rGear * 0.80, 0.46),
        0.078 * S, 0.011 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const capGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rCap, -0.03 * S], [L.rCap, 0.025 * S],
        [L.rCap * 0.72, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(14, 10));
    capGeo.rotateZ(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gearMesh = markNamedPart(makeMesh(`knee_harmonic_gear_${tag}`, cogGeo, matGear));
        gearMesh.position.set(sgn * L.gearOffsetX, 0, 0);
        gearPivot.add(gearMesh);

        const capMesh = makeMesh(`knee_axle_hub_cap_${tag}`, capGeo, matGear);
        capMesh.position.set(sgn * (L.gearOffsetX + 0.05 * S), 0, 0);
        if (sgn < 0) capMesh.rotation.y = Math.PI;
        gearPivot.add(capMesh);
    }
    cogGeo.dispose();
    capGeo.dispose();

    // 5. Articulated Upper Femur Yoke (Zeroed knee_pivot -> knee_flex_offset)
    const kneePivot = markNamedPart(mountPivotAtLocal('knee_pivot', chassisPivot, [0, L.axleY, 0], {
        role: 'knee_hinge', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-65, 10] }
    }));
    const kneeFlexOffset = makeOffsetGroup(kneePivot, 'knee_flex_offset', { rot: [L.flexRad, 0, 0] });

    const femurArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.125 * S, -0.09 * S], [0.125 * S, -0.09 * S], [0.145 * S, L.femurLen], [-0.145 * S, L.femurLen]
    ], L.femurArmThick, 0.012 * S, { axis: 'x', bevelSegments: 2 }));

    const upperLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.11 * S, 0.15 * S, 0.015 * S, 2, 2.4));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fArm = markNamedPart(makeMesh(`knee_femur_arm_${tag}`, femurArmGeo, matHousing));
        fArm.position.set(sgn * L.femurArmX, 0, 0);
        kneeFlexOffset.add(fArm);

        const uLug = makeMesh(`knee_upper_piston_lug_${tag}`, upperLugGeo, matHousing);
        uLug.position.set(sgn * L.pistonX, L.upperLugY, L.upperLugZ + 0.06 * S);
        kneeFlexOffset.add(uLug);

        const uPin = makeMesh(`knee_upper_lug_pin_${tag}`, pinGeo, matChrome);
        uPin.position.set(sgn * L.pistonX, L.upperLugY, L.upperLugZ);
        kneeFlexOffset.add(uPin);
    }
    femurArmGeo.dispose();
    upperLugGeo.dispose();
    pinGeo.dispose();

    const femurBridge = markNamedPart(makeMesh(
        'knee_femur_crown_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.34 * S, 0.03 * S, 2, L.smooth)),
        matArmor
    ));
    femurBridge.position.set(0, L.femurLen - 0.10 * S, 0.02 * S);
    kneeFlexOffset.add(femurBridge);

    const femurFlange = markNamedPart(makeMesh(
        'knee_femur_mount_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.075 * S, 0.42 * S, 0.018 * S, 2, 2.4)),
        matHousing
    ));
    femurFlange.position.set(0, L.femurLen + 0.03 * S, 0.01 * S);
    kneeFlexOffset.add(femurFlange);

    const topBoltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0, 0.024 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tb = makeMesh(`knee_flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, topBoltGeo, matChrome);
            tb.position.set(sx * 0.20 * S, L.femurLen + 0.062 * S, sz * 0.14 * S + 0.01 * S);
            kneeFlexOffset.add(tb);
        }
    }
    topBoltGeo.dispose();

    const statusStrip = makeMesh(
        'knee_femur_status_bar',
        makeRoundedBox(0.24 * S, 0.026 * S, 0.03 * S, 0.008 * S, 1, 2.4),
        matGlow,
        false
    );
    statusStrip.position.set(0, L.femurLen - 0.08 * S, 0.19 * S);
    kneeFlexOffset.add(statusStrip);

    // 6. Optional Front Patella Armor Shield (Structure Knob)
    if (hasKneeGuard) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.36 * S, 0.095 * S, 0.026 * S, 2, 2.3, 0.86));
        const patellaShield = markNamedPart(makeMesh('knee_patella_shield', shieldGeo, matArmor));
        patellaShield.position.set(0, 0.08 * S, 0.27 * S);
        patellaShield.rotation.x = -0.18;
        kneeFlexOffset.add(patellaShield);

        const bracketGeo = makeRoundedBox(0.055 * S, 0.075 * S, 0.22 * S, 0.012 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const br = makeMesh(`knee_shield_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matHousing);
            br.position.set(sgn * 0.135 * S, 0.08 * S, 0.15 * S);
            kneeFlexOffset.add(br);
        }
        bracketGeo.dispose();

        const matChevron = makeCanvasDecal('mat_knee_guard_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#20242C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#E5A93C';
            for (let i = -1; i < 6; i++) {
                ctx2d.beginPath();
                ctx2d.moveTo(i * 52, 0);
                ctx2d.lineTo(i * 52 + 26, 0);
                ctx2d.lineTo(i * 52 - 18, h);
                ctx2d.lineTo(i * 52 - 44, h);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#181C24';
            ctx2d.fillRect(w * 0.14, h * 0.30, w * 0.72, h * 0.40);
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ACT-09', w * 0.5, h * 0.58, w * 0.64);
        }, { width: 256, height: 192 });
        mountSurfaceDecal('knee_guard_hazard_stencil', patellaShield, matChevron, [0.24 * S, 0.16 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: kneeFlexOffset
        });
    }

    // 7. Twin Coupled Telescoping Hydraulic Pistons (look_at_pair across knee joint)
    chassisPivot.updateMatrixWorld(true);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `knee_piston_${tag}`,
            chassisPivot, [sgn * L.pistonX, L.lowerLugY, L.lowerLugZ],
            kneeFlexOffset, [sgn * L.pistonX, L.upperLugY, L.upperLugZ],
            [0.044 * S, 0.025 * S],
            { cylinder: matHousing, rod: matChrome },
            { embed: 0.018 * S, maxStrokeRatio: 0.55 }
        );
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', chassisPivot, [-0.36 * S, L.baseH + 0.18 * S, -0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [0.54 * S, L.baseH + 0.14 * S, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('femur_mount', kneeFlexOffset, [0, L.femurLen + 0.07 * S, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider([basePlinth, tibiaCore, manifoldBlock, accumMesh], {
        name: 'col_knee_lower_yoke', type: 'box', parentNode: chassisPivot, layer: 'mechanism'
    });
    addAutoCollider([femurBridge, femurFlange], {
        name: 'col_knee_upper_femur', type: 'box', parentNode: kneeFlexOffset, layer: 'mechanism'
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