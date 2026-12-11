// Asset: mech_leg_joint | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Articulated Mech Knee Actuator

export const meta = {
    id: 'mech_leg_joint',
    name: 'Mech Leg Joint',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_joint', 'pipe_ports'],
    sceneTags: ['mech', 'leg', 'joint', 'knee', 'hydraulic', 'actuator', 'machinery', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_hazard', options: ['industrial_hazard', 'titanium_mech', 'olive_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        flexAngle: { type: 'number', group: 'proportion', default: -18, min: -40, max: 15, step: 5 },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Industrial Knee', values: { colorway: 'industrial_hazard', accentColor: '', teethCount: 14, flexAngle: -18, hasArmorShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Exposed Compact Joint', values: { colorway: 'titanium_mech', accentColor: '', teethCount: 10, flexAngle: 0, hasArmorShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Tactical Flex', values: { colorway: 'olive_tactical', accentColor: '', teethCount: 18, flexAngle: -35, hasArmorShield: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Active Actuator', values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', teethCount: 14, flexAngle: -25, hasArmorShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Titanium Servo', values: { colorway: 'titanium_mech', accentColor: '#FF9E2C', teethCount: 16, flexAngle: 10, hasArmorShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_ankle_actuator', 'mech_hip_gimbal', 'mech_hydraulic_strut', 'mech_shoulder_servo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_hazard', 'titanium_mech', 'olive_tactical'], 'industrial_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 18, 14);
    const flexAngle = clamp(options.flexAngle, -40, 15, -18);
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, flexAngle, hasArmorShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_hazard: { armor: '#D98A2B', frame: '#3A414A', gear: '#D4A24C', chrome: '#C8D4E0', rubber: '#262A32', glow: '#FF9E2C' },
        titanium_mech: { armor: '#B8C4D0', frame: '#323944', gear: '#9AA8B8', chrome: '#DCE6F0', rubber: '#232830', glow: '#00E5FF' },
        olive_tactical: { armor: '#556B4E', frame: '#363C42', gear: '#C89B48', chrome: '#C4D0DC', rubber: '#242926', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        flexRad: (flexAngle * Math.PI) / 180,
        padH: 0.045 * S,
        baseW: 0.96 * S,
        baseH: 0.12 * S,
        baseD: 0.74 * S,
        axleY: 0.72 * S,
        yokeX: 0.24 * S,
        yokeThick: 0.125 * S,
        upperX: 0.115 * S,
        upperThick: 0.092 * S,
        upperLen: 0.68 * S,
        rGear: 0.275 * S,
        rAxle: 0.125 * S,
        rGauge: 0.072 * S,
        rPistonCyl: 0.046 * S,
        rPistonRod: 0.026 * S,
        pistonX: 0.24 * S,
        pistonLowY: 0.25 * S,
        pistonLowZ: -0.33 * S,
        pistonHighY: 0.45 * S,
        pistonHighZ: -0.23 * S
    });

    const matArmor = makeMat('mat_joint_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_joint_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matGear = makeMat('mat_joint_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_joint_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_joint_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_joint_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_joint_armor) matByName.mat_joint_armor.color.set(p.armor);
        if (matByName.mat_joint_frame) matByName.mat_joint_frame.color.set(p.frame);
        if (matByName.mat_joint_gear) matByName.mat_joint_gear.color.set(p.gear);
        if (matByName.mat_joint_chrome) matByName.mat_joint_chrome.color.set(p.chrome);
        if (matByName.mat_joint_rubber) matByName.mat_joint_rubber.color.set(p.rubber);
        if (matByName.mat_joint_beacon) {
            matByName.mat_joint_beacon.color.set(g);
            setDayEmissive(matByName.mat_joint_beacon, g, 0.28);
            setNightEmissive(matByName.mat_joint_beacon, g, 1.55);
        }
    });

    // ---- 1. Lower Base Flange, Rubber Shock Pads & Anchor Bolts ----
    const padGeo = makeRoundedBox(0.26 * S, L.padH, 0.64 * S, 0.012 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const pad = makeMesh(`joint_rubber_pad_${sgn > 0 ? 'l' : 'r'}`, padGeo, matRubber);
        pad.position.set(sgn * 0.30 * S, L.padH * 0.5, 0);
        animGroup.add(pad);
    }
    padGeo.dispose();

    const baseFlange = markNamedPart(makeMesh(
        'joint_base_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, 2.55)),
        matFrame
    ));
    baseFlange.position.set(0, L.padH + L.baseH * 0.5 - 0.008 * S, 0);
    animGroup.add(baseFlange);

    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.024 * S, 0.038 * S], [0, 0.038 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`joint_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * 0.39 * S, L.padH + L.baseH - 0.012 * S, sz * 0.27 * S);
            animGroup.add(bolt);
        }
    }

    // ---- 2. Lower Shin Yoke Arms, Front Recessed Web & Rear Radiator Fins ----
    const lowerYokePts = [
        [-0.26 * S, 0.12 * S],
        [0.26 * S, 0.12 * S],
        [0.23 * S, 0.54 * S],
        [0.18 * S, L.axleY + 0.18 * S],
        [0.06 * S, L.axleY + 0.23 * S],
        [-0.06 * S, L.axleY + 0.23 * S],
        [-0.18 * S, L.axleY + 0.18 * S],
        [-0.24 * S, 0.52 * S]
    ];
    const lowerYokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerYokePts, L.yokeThick, 0.016 * S, {
        axis: 'x', cornerRadius: 0.032 * S, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const yoke = markNamedPart(makeMesh(`joint_lower_yoke_${sgn > 0 ? 'l' : 'r'}`, lowerYokeGeo, matFrame));
        yoke.position.set(sgn * L.yokeX, 0, 0);
        animGroup.add(yoke);
    }
    lowerYokeGeo.dispose();

    const frontWeb = markNamedPart(makeMesh(
        'joint_lower_front_web',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.38 * S, 0.24 * S, 0.044 * S, 0.046 * S, 0.012 * S, { face: '+z' })),
        matArmor
    ));
    frontWeb.position.set(0, 0.34 * S, 0.09 * S);
    animGroup.add(frontWeb);

    const finGeo = makeRoundedBox(0.35 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`joint_rear_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.24 * S + i * 0.095 * S, -0.17 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const lowerLugGeo = makeRoundedBox(0.088 * S, 0.10 * S, 0.15 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`joint_piston_lug_low_${sgn > 0 ? 'l' : 'r'}`, lowerLugGeo, matFrame);
        lug.position.set(sgn * L.pistonX, L.pistonLowY, -0.285 * S);
        animGroup.add(lug);
    }
    lowerLugGeo.dispose();

    // ---- 3. Asymmetric Hydraulic Manifold, Circular Pressure Gauge & Braided Hose ----
    const manifold = markNamedPart(makeMesh(
        'joint_hydraulic_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.24 * S, 0.018 * S, 2, 2.5)),
        matArmor
    ));
    manifold.position.set(0.385 * S, 0.275 * S, 0.01 * S);
    animGroup.add(manifold);

    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.022 * S],
        [L.rGauge * 0.96, 0.034 * S], [0, 0.034 * S]
    ], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('joint_gauge_bezel', bezelGeo, matChrome));
    gaugeHousing.position.set(0.385 * S, 0.285 * S, 0.125 * S);
    animGroup.add(gaugeHousing);
    bezelGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_joint_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2
    });
    const gaugeDialSize = L.rGauge * 1.72;
    mountSurfaceDecal('joint_pressure_gauge', gaugeHousing, matGaugeDecal, [gaugeDialSize, gaugeDialSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hosePts = [
        [0.42 * S, 0.36 * S, -0.04 * S],
        [0.44 * S, 0.40 * S, -0.14 * S],
        [0.36 * S, 0.38 * S, -0.24 * S],
        [0.24 * S, 0.34 * S, -0.22 * S]
    ];
    const hoseMesh = makeMesh('joint_hydraulic_hose', makeTaperedTube(hosePts, 0.022 * S, 12, 8), matRubber);
    animGroup.add(hoseMesh);

    const beaconBase = makeMesh(
        'joint_beacon_base',
        makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.028 * S], [0.042 * S, 0.042 * S], [0, 0.042 * S]], 10),
        matFrame
    );
    beaconBase.position.set(-0.37 * S, L.padH + L.baseH - 0.012 * S, -0.20 * S);
    const beaconLens = markNamedPart(makeMesh('joint_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false));
    beaconLens.position.set(-0.37 * S, L.padH + L.baseH + 0.042 * S, -0.20 * S);
    animGroup.add(beaconBase, beaconLens);

    // ---- 4. Central Harmonic Drive Gear Pivot (Continuous Rotary Baseline) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const axleDrumGeo = makeLatheProfile([
        [0, -0.45 * S], [L.rAxle * 0.82, -0.45 * S], [L.rAxle * 0.82, -0.41 * S],
        [L.rAxle, -0.41 * S], [L.rAxle, 0.41 * S],
        [L.rAxle * 0.82, 0.41 * S], [L.rAxle * 0.82, 0.45 * S], [0, 0.45 * S]
    ], 16);
    axleDrumGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('joint_axle_drum', axleDrumGeo, matGear)));
    axleDrumGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.80, 0.46),
        0.078 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }
    ));
    for (const sgn of [-1, 1]) {
        const gearMesh = markNamedPart(makeMesh(`joint_harmonic_gear_${sgn > 0 ? 'l' : 'r'}`, cogGeo, matGear));
        gearMesh.position.set(sgn * 0.352 * S, 0, 0);
        gearPivot.add(gearMesh);
    }
    cogGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.032 * S], [0.056 * S, 0.048 * S], [0, 0.048 * S]], 10);
    for (const sgn of [-1, 1]) {
        const capMesh = makeMesh(`joint_axle_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matChrome);
        capMesh.rotation.z = -sgn * Math.PI * 0.5;
        capMesh.position.set(sgn * 0.43 * S, 0, 0);
        gearPivot.add(capMesh);
    }
    capGeo.dispose();

    // ---- 5. Upper Articulated Femur Swing-Arm (Zeroed Pivot + Offset Sink) ----
    const upperPivot = markNamedPart(mountPivotAtLocal('upper_joint_pivot', animGroup, [0, L.axleY, 0], {
        role: 'knee_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 25] }
    }));
    const upperHost = makeOffsetGroup(upperPivot, 'upper_joint_offset', { rot: [L.flexRad, 0, 0] });

    const upperArmPts = [
        [-0.14 * S, -0.14 * S],
        [0.14 * S, -0.14 * S],
        [0.18 * S, 0.22 * S],
        [0.20 * S, L.upperLen - 0.06 * S],
        [-0.20 * S, L.upperLen - 0.06 * S],
        [-0.18 * S, 0.22 * S]
    ];
    const upperArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperArmPts, L.upperThick, 0.014 * S, {
        axis: 'x', cornerRadius: 0.026 * S, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`joint_upper_clevis_${sgn > 0 ? 'l' : 'r'}`, upperArmGeo, matArmor));
        arm.position.set(sgn * L.upperX, 0, 0);
        upperHost.add(arm);
    }
    upperArmGeo.dispose();

    const upperBridge = makeMesh(
        'joint_upper_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.26 * S, 0.018 * S, 2, 2.5)),
        matFrame
    );
    upperBridge.position.set(0, 0.34 * S, 0);
    upperHost.add(upperBridge);

    const rearCrossbar = makeMesh(
        'joint_upper_piston_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.095 * S, 0.14 * S, 0.016 * S, 1, 2.5)),
        matFrame
    );
    rearCrossbar.position.set(0, L.pistonHighY, -0.185 * S);
    upperHost.add(rearCrossbar);

    const upperFlange = markNamedPart(makeMesh(
        'joint_upper_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.10 * S, 0.52 * S, 0.020 * S, 2, 2.55)),
        matFrame
    ));
    upperFlange.position.set(0, L.upperLen, 0);
    upperHost.add(upperFlange);

    const upperCollarGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.15 * S, 0.06 * S], [0.12 * S, 0.075 * S], [0, 0.075 * S]], 14);
    const upperCollar = makeMesh('joint_upper_collar', upperCollarGeo, matChrome);
    upperCollar.position.set(0, L.upperLen + 0.042 * S, 0);
    upperHost.add(upperCollar);
    upperCollarGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const topBolt = makeMesh(`joint_upper_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            topBolt.position.set(sx * 0.21 * S, L.upperLen + 0.044 * S, sz * 0.18 * S);
            upperHost.add(topBolt);
        }
    }
    boltGeo.dispose();

    // ---- 6. Optional Sculpted Front Knee Armor Shield (Structure Knob) ----
    if (hasArmorShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.46 * S, 0.44 * S, 0.046 * S, 0.65, 0.32, { segX: 8, segY: 8 }));
        const shieldMesh = markNamedPart(makeMesh('joint_knee_armor_shield', shieldGeo, matArmor));
        shieldMesh.position.set(0, 0.16 * S, 0.255 * S);
        upperHost.add(shieldMesh);

        const ribGeo = makeRoundedBox(0.052 * S, 0.34 * S, 0.045 * S, 0.010 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const rib = makeMesh(`joint_shield_rib_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matFrame);
            rib.position.set(sgn * 0.17 * S, 0.16 * S, 0.245 * S);
            upperHost.add(rib);
            makeStrutBetween(
                `joint_shield_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.upperX, 0.22 * S, 0.12 * S],
                [sgn * 0.14 * S, 0.22 * S, 0.24 * S],
                0.024 * S, matFrame, { embed: 0.016 * S, parent: upperHost }
            );
        }
        ribGeo.dispose();

        const matStencil = makeCanvasDecal('mat_joint_stencil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#181C24';
            ctx2d.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.16);
            ctx2d.fillStyle = '#F5B82E';
            for (let i = 0; i < 6; i++) {
                ctx2d.fillRect(w * (0.10 + i * 0.14), h * 0.16, w * 0.07, h * 0.12);
            }
            ctx2d.fillStyle = '#181C24';
            ctx2d.font = 'bold 96px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('M-04', w * 0.5, h * 0.72, w * 0.82);
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('HYD-ACTUATOR', w * 0.5, h * 0.90, w * 0.84);
        }, { width: 256, height: 256, roughness: 0.42, metalness: 0.1 });
        mountSurfaceDecal('joint_armor_stencil', shieldMesh, matStencil, [0.24 * S, 0.24 * S], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: upperHost
        });
    }

    // ---- 7. Dual Coupled Telescoping Hydraulic Pistons (look_at_pair) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `joint_piston_${tag}`,
            animGroup, [sgn * L.pistonX, L.pistonLowY, L.pistonLowZ],
            upperHost, [sgn * L.pistonX, L.pistonHighY, L.pistonHighZ],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matArmor, rod: matChrome },
            { embed: 0.018 * S, maxStrokeRatio: 1.55 }
        );
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', upperHost, [0, L.upperLen + 0.115 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, 0, 0], [Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('manifold_port', animGroup, [0.48 * S, 0.275 * S, 0.01 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseFlange, frontWeb, manifold], { name: 'col_joint_lower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([upperBridge, upperFlange], { name: 'col_joint_upper', type: 'box', parentNode: upperHost, layer: 'mechanism' });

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