// Asset: mech_finger_claw | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Articulated heavy industrial mech finger claw with rotary slew ring, hydraulic wrist pistons, and multi-finger talons.

export const meta = {
    id: 'mech_finger_claw',
    name: 'Mech Finger Claw',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_claw', 'pipe_ports'],
    sceneTags: ['mech', 'claw', 'finger', 'robotic_arm', 'manipulator', 'factory', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'titanium_mech', 'cobalt_factory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fingerCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        clawSpread: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 0.8, step: 0.05 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow 4-Finger',
            values: { colorway: 'hazard_yellow', accentColor: '', fingerCount: 4, clawSpread: 0.35, hasArmorShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Talon Stripped',
            values: { colorway: 'titanium_mech', accentColor: '', fingerCount: 3, clawSpread: 0.15, hasArmorShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 5-Finger Titan Claw',
            values: { colorway: 'cobalt_factory', accentColor: '', fingerCount: 5, clawSpread: 0.65, hasArmorShroud: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Servo Claw',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', fingerCount: 4, clawSpread: 0.45, hasArmorShroud: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Frame 5-Finger',
            values: { colorway: 'titanium_mech', accentColor: '#FF9E2C', fingerCount: 5, clawSpread: 0.20, hasArmorShroud: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'industrial_hydraulic_press',
        'heavy_mech_arm_gantry',
        'factory_conveyor_loader',
        'mecha_welding_turret'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'titanium_mech', 'cobalt_factory'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fingerCount = clampInt(options.fingerCount, 3, 5, 4);
    const clawSpread = clamp(options.clawSpread, 0.0, 0.8, 0.35);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fingerCount, clawSpread, hasArmorShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { armor: '#E5A924', frame: '#363D47', steel: '#BCC8D4', brass: '#D4A24C', base: '#252A32', glow: '#FF9E2C' },
        titanium_mech: { armor: '#7C8A99', frame: '#2E343D', steel: '#D2DCE6', brass: '#C29A52', base: '#20242B', glow: '#00E5FF' },
        cobalt_factory: { armor: '#2F6FD6', frame: '#323945', steel: '#C6D1DC', brass: '#D4A24C', base: '#222730', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fingerCount,
        clawSpread,
        hasArmorShroud,
        baseW: 1.32 * S,
        baseH: 0.16 * S,
        baseD: 1.16 * S,
        plinthW: 0.94 * S,
        plinthH: 0.14 * S,
        plinthD: 0.90 * S,
        slewY: 0.30 * S,
        rSlew: 0.36 * S,
        trunnionLocalY: 0.24 * S,
        palmW: 0.48 * S,
        palmH: 0.36 * S,
        palmD: 0.34 * S,
        palmCenterY: 0.26 * S,
        proxLen: 0.28 * S,
        distLen: 0.24 * S,
        rPin: 0.036 * S,
        rCore: 0.085 * S
    });

    const matArmor = makeMat('mat_claw_armor', 'primary_surface', {
        color: pal.armor,
        roughness: Math.max(0.32, roleProfile.roughnessLadder.armorOrPaint || 0.34),
        metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_claw_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_claw_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_claw_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotor = makeMat('mat_claw_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_claw_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBase = makeMat('mat_claw_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matGlow = makeMat('mat_claw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_claw_armor) matByName.mat_claw_armor.color.set(p.armor);
        if (matByName.mat_claw_frame) matByName.mat_claw_frame.color.set(p.frame);
        if (matByName.mat_claw_steel) matByName.mat_claw_steel.color.set(p.steel);
        if (matByName.mat_claw_gear) matByName.mat_claw_gear.color.set(p.brass);
        if (matByName.mat_claw_rotor) matByName.mat_claw_rotor.color.set(p.steel);
        if (matByName.mat_claw_glow) {
            matByName.mat_claw_glow.color.set(g);
            setDayEmissive(matByName.mat_claw_glow, g, 0.32);
            setNightEmissive(matByName.mat_claw_glow, g, 1.6);
        }
    });

    // 1. Stationary Pedestal Base & Hydraulic Ports
    const baseSlab = markNamedPart(makeMesh('claw_base_slab', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const subPlinth = markNamedPart(makeMesh('claw_sub_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, 2.55)), matFrame));
    subPlinth.position.set(0, L.baseH + L.plinthH * 0.5 - 0.012 * S, 0);
    animGroup.add(subPlinth);

    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.028 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`claw_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH - 0.008 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.032 * S], [0.078 * S, 0.032 * S], [0.078 * S, 0.14 * S], [0, 0.14 * S]], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`claw_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.plinthW * 0.5 - 0.015 * S), L.baseH + 0.055 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Asymmetric hydraulic telemetry box on rear-left base corner (below slewY, outside sweep)
    const manifoldBox = markNamedPart(makeMesh('claw_manifold_box', makeRoundedBox(0.24 * S, 0.13 * S, 0.20 * S, 0.02 * S, 2, 2.5), matArmor));
    manifoldBox.position.set(-0.52 * S, L.baseH + 0.055 * S, -0.38 * S);
    animGroup.add(manifoldBox);

    const beaconCap = makeMesh('claw_base_beacon', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]], 10), matGlow, false);
    beaconCap.position.set(-0.52 * S, L.baseH + 0.112 * S, -0.38 * S);
    animGroup.add(beaconCap);

    // Hazard stencil decal on front of sub-plinth
    const matHazardDecal = makeCanvasDecal('mat_claw_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 28, 0);
            ctx2d.lineTo(i - 12, h); ctx2d.lineTo(i - 40, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(w * 0.18, h * 0.20, w * 0.64, h * 0.60);
        ctx2d.strokeStyle = '#E5A924';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.18, h * 0.20, w * 0.64, h * 0.60);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV CLAW', w * 0.5, h * 0.52, w * 0.56);
    }, { width: 512, height: 160, roughness: 0.45, metalness: 0.1 });
    mountSurfaceDecal('claw_plinth_stencil', subPlinth, matHazardDecal, [0.46 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Rotary Slew Ring & Turret Yaw Pivot
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rSlew, L.rSlew * 0.84, 0.48), 0.075 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('claw_slew_gear', slewGearGeo, matGear));
    slewGear.position.set(0, 0.025 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const turntableDeck = markNamedPart(makeMesh('claw_turntable_deck', makeLatheProfile([
        [0, 0.045 * S], [L.rSlew * 0.88, 0.045 * S], [L.rSlew * 0.90, 0.11 * S],
        [L.rSlew * 0.78, 0.135 * S], [0, 0.135 * S]
    ], 18), matFrame));
    turretYawPivot.add(turntableDeck);

    // Continuous spinning servo collar ring (rotary_mechanism idleMotion)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, 0.095 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rSlew * 0.82, L.rSlew * 0.72, 0.40), 0.036 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(makeMesh('claw_servo_rotor_ring', rotorRingGeo, matRotor));
    rotorRingGeo.dispose();

    // Twin U-shaped trunnion cheeks supporting wrist pitch
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.22 * S, 0.24 * S, 0.018 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`claw_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
        cheek.position.set(sgn * 0.21 * S, 0.19 * S, 0);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const axlePinGeo = makeLatheProfile([[0, -0.27 * S], [0.046 * S, -0.27 * S], [0.046 * S, 0.27 * S], [0, 0.27 * S]], 12);
    axlePinGeo.rotateZ(Math.PI * 0.5);
    const axlePin = makeMesh('claw_trunnion_axle', axlePinGeo, matSteel);
    axlePin.position.set(0, L.trunnionLocalY, 0);
    turretYawPivot.add(axlePin);
    axlePinGeo.dispose();

    // 3. Articulated Wrist / Boom Pivot & Heavy Mech Palm
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'wrist_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));

    const wristNeck = makeMesh('claw_wrist_neck', makeLatheProfile([
        [0, -0.02 * S], [0.13 * S, -0.02 * S], [0.15 * S, 0.06 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
    ], 14), matFrame);
    boomPivot.add(wristNeck);

    const palmBody = markNamedPart(makeMesh('claw_palm_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.palmW, L.palmH, L.palmD, 0.036 * S, 2, 2.55)), matArmor));
    palmBody.position.set(0, L.palmCenterY, 0.01 * S);
    boomPivot.add(palmBody);

    // Recessed dorsal palm bay on back (-Z) for servo pressure gauge & heat vents
    const rearPanel = makeMesh('claw_rear_panel', makeRecessedPanel(L.palmW * 0.72, L.palmH * 0.64, 0.045 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    rearPanel.position.set(0, L.palmCenterY, -L.palmD * 0.5 - 0.004 * S);
    boomPivot.add(rearPanel);

    const dialBezel = makeMesh('claw_gauge_bezel', makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.024 * S], [0.082 * S, 0.032 * S], [0, 0.032 * S]
    ], 16), matSteel);
    dialBezel.rotation.x = -Math.PI * 0.5;
    dialBezel.position.set(0, L.palmCenterY, -L.palmD * 0.5 - 0.010 * S);
    boomPivot.add(dialBezel);

    const matDialDecal = makeCanvasDecal('mat_claw_servo_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#BCC8D4';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.75, Math.PI * 2.05); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('claw_servo_dial_face', dialBezel, matDialDecal, [0.145 * S, 0.145 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: boomPivot
    });

    // Twin telescoping hydraulic pistons bridging turret_yaw_pivot -> boom_pivot
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `wrist_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYawPivot, [sgn * 0.23 * S, 0.10 * S, -0.15 * S],
            boomPivot, [sgn * 0.21 * S, 0.22 * S, -0.12 * S],
            [0.034 * S, 0.019 * S],
            { cylinder: matFrame, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 0.45 }
        );
    }

    // Palm Energy Repulsor / Actuator Core (core_pivot contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', boomPivot, [0, L.palmCenterY + 0.04 * S, L.palmD * 0.46], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreHousing = makeMesh('claw_core_housing', makeLatheProfile([
        [0, -0.02 * S], [L.rCore * 1.28, -0.02 * S], [L.rCore * 1.28, 0.028 * S],
        [L.rCore * 1.04, 0.045 * S], [0, 0.045 * S]
    ], 14), matFrame);
    coreHousing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreHousing);
    const coreLens = makeMesh('claw_core_lens', makeLatheProfile([
        [0, 0.015 * S], [L.rCore * 0.92, 0.015 * S], [L.rCore * 0.72, 0.056 * S], [0, 0.064 * S]
    ], 14), matGlow, false);
    coreLens.rotation.x = Math.PI * 0.5;
    corePivot.add(coreLens);

    // Optional Armored Wrist Shroud & Knuckle Guards
    if (L.hasArmorShroud) {
        const shroudShape = [
            [-0.14 * S, 0], [0.16 * S, 0.02 * S], [0.18 * S, 0.24 * S],
            [0.06 * S, 0.34 * S], [-0.14 * S, 0.28 * S]
        ];
        const sideGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudShape, 0.055 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }));
        for (const sgn of [-1, 1]) {
            const guard = makeMesh(`claw_side_shroud_${sgn > 0 ? 'l' : 'r'}`, sideGuardGeo, matArmor);
            guard.position.set(sgn * (L.palmW * 0.5 + 0.012 * S), 0.06 * S, -0.01 * S);
            boomPivot.add(guard);
        }
        sideGuardGeo.dispose();

        const browGuard = markNamedPart(makeMesh('claw_knuckle_cowling', bakeConvexEdgeHighlight(makeRoundedBox(L.palmW * 0.94, 0.085 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matArmor));
        browGuard.position.set(0, L.palmCenterY + L.palmH * 0.48, -0.07 * S);
        boomPivot.add(browGuard);
    }

    // 4. Articulated Mech Finger Chains (1 Opposable Thumb + (fingerCount - 1) Upper Mech Fingers)
    const upperCount = L.fingerCount - 1;
    const proxProfile = [
        [-0.048 * S, -0.015 * S], [0.056 * S, -0.015 * S], [0.062 * S, L.proxLen * 0.52],
        [0.046 * S, L.proxLen], [-0.042 * S, L.proxLen], [-0.052 * S, L.proxLen * 0.45]
    ];
    const proxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(proxProfile, 0.082 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
    const padGeo = makeRoundedBox(0.062 * S, L.proxLen * 0.58, 0.028 * S, 0.008 * S, 1, 2.5);
    const talonProfile = [
        [-0.042 * S, -0.015 * S], [0.046 * S, -0.015 * S], [0.052 * S, L.distLen * 0.42],
        [0.024 * S, L.distLen * 0.85], [-0.018 * S, L.distLen], [-0.036 * S, L.distLen * 0.62]
    ];
    const talonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(talonProfile, 0.068 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const tipPadGeo = makeRoundedBox(0.048 * S, L.distLen * 0.44, 0.024 * S, 0.006 * S, 1, 2.5);
    const knucklePinGeo = makeLatheProfile([[0, -0.058 * S], [L.rPin, -0.058 * S], [L.rPin, 0.058 * S], [0, 0.058 * S]], 10);
    knucklePinGeo.rotateZ(Math.PI * 0.5);

    const addMechFinger = (idx, mountPos, yawRad, baseCurlRad, tipCurlRad, isThumb) => {
        const prefix = isThumb ? 'thumb' : `finger_${idx}`;
        const basePivot = markNamedPart(mountPivotAtLocal(`${prefix}_pivot`, boomPivot, mountPos, {
            role: isThumb ? 'claw_thumb' : 'claw_finger',
            order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 75] }
        }));
        const baseOffset = makeOffsetGroup(basePivot, `${prefix}_offset`, { rot: [baseCurlRad, yawRad, 0] });

        baseOffset.add(makeMesh(`${prefix}_knuckle_pin`, knucklePinGeo, matSteel));
        const proxMesh = makeMesh(`${prefix}_proximal`, proxGeo, isThumb ? matFrame : matArmor);
        baseOffset.add(proxMesh);

        const innerPad = makeMesh(`${prefix}_prox_pad`, padGeo, matRubber);
        innerPad.position.set(0, L.proxLen * 0.48, 0.050 * S);
        baseOffset.add(innerPad);

        // Dorsal hydraulic actuator link along proximal phalanx
        makeStrutBetween(`${prefix}_tendon`, [0, 0.02 * S, -0.052 * S], [0, L.proxLen * 0.88, -0.044 * S], [0.016 * S, 0.013 * S], matSteel, { embed: 0.012 * S, parent: baseOffset });

        const tipPivot = mountPivotAtLocal(`${prefix}_tip_pivot`, baseOffset, [0, L.proxLen - 0.012 * S, 0], {
            role: 'claw_tip_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 85] }
        });
        const tipOffset = makeOffsetGroup(tipPivot, `${prefix}_tip_offset`, { rot: [tipCurlRad, 0, 0] });

        tipOffset.add(makeMesh(`${prefix}_distal_pin`, knucklePinGeo, matGear));
        tipOffset.add(makeMesh(`${prefix}_talon`, talonGeo, matSteel));

        const tipPad = makeMesh(`${prefix}_tip_pad`, tipPadGeo, matRubber);
        tipPad.position.set(0, L.distLen * 0.36, 0.036 * S);
        tipOffset.add(tipPad);
    };

    const spreadAngle = (0.55 - L.clawSpread) * 0.65;
    // Opposable Heavy Mech Thumb mounted on front-lower palm edge (+Z)
    addMechFinger(0, [0, L.palmCenterY + L.palmH * 0.30, L.palmD * 0.40], Math.PI, 0.52 + spreadAngle * 0.7, 0.58 + spreadAngle * 0.45, true);

    // Upper Articulated Mech Fingers fanned across top-rear palm arc
    const spanX = L.palmW * 0.74;
    for (let i = 0; i < upperCount; i++) {
        const u = upperCount === 1 ? 0 : (i / (upperCount - 1)) * 2 - 1;
        const fx = u * spanX * 0.5;
        const fz = -L.palmD * 0.24 + Math.abs(u) * 0.06 * S;
        const fy = L.palmCenterY + L.palmH * 0.44 - Math.abs(u) * 0.022 * S;
        const yaw = -u * (0.28 + L.clawSpread * 0.22);
        const baseCurl = 0.22 + spreadAngle * 0.75 + Math.abs(u) * 0.06;
        const tipCurl = 0.52 + spreadAngle * 0.55;
        addMechFinger(i + 1, [fx, fy, fz], yaw, baseCurl, tipCurl, false);
    }

    proxGeo.dispose();
    padGeo.dispose();
    talonGeo.dispose();
    tipPadGeo.dispose();
    knucklePinGeo.dispose();

    // 5. Standard Hardware Sockets & Analytical Colliders
    addSocket('claw_tip', boomPivot, [0, L.palmCenterY + L.palmH * 0.5 + L.proxLen * 0.95, 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_impact']
    });
    addSocket('port_a', animGroup, [-(L.plinthW * 0.5 + 0.12 * S), L.baseH + 0.055 * S, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.plinthW * 0.5 + 0.12 * S, L.baseH + 0.055 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([baseSlab, subPlinth, manifoldBox], { name: 'col_claw_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(boomPivot, { name: 'col_claw_assembly', type: 'box', parentNode: boomPivot, layer: 'mechanism' });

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