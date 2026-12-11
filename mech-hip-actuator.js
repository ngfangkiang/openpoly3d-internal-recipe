// Asset: mech_hip_actuator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (gear_pivot + rotor_pivot + boom_pivot + dual telescoping pistons)
// Blueprint: Heavy cast-iron plinth -> Twin A-frame pelvis stanchions -> Coaxial harmonic drive & rear impeller -> Articulated femur yoke + hydraulic dampers

export const meta = {
    id: 'mech_hip_actuator',
    name: 'Mech Hip Actuator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_actuator', 'pipe_ports'],
    sceneTags: ['mech', 'hip', 'actuator', 'hydraulic', 'servo', 'machinery', 'factory', 'industrial', 'robotics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'tactical_titanium', 'hazard_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 16, min: 12, max: 20, step: 2 },
        hasDualPistons: { type: 'boolean', group: 'structure', default: true },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Amber Servo',
            values: { colorway: 'industrial_amber', accentColor: '', teethCount: 16, hasDualPistons: true, hasArmorShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stripped Core',
            values: { colorway: 'tactical_titanium', accentColor: '', teethCount: 12, hasDualPistons: false, hasArmorShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan 20-Tooth Rig',
            values: { colorway: 'hazard_crimson', accentColor: '', teethCount: 20, hasDualPistons: true, hasArmorShroud: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Telemetry',
            values: { colorway: 'industrial_amber', accentColor: '#00E5FF', teethCount: 16, hasDualPistons: true, hasArmorShroud: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Frame Test Bench',
            values: { colorway: 'tactical_titanium', accentColor: '#FF9E2C', teethCount: 14, hasDualPistons: true, hasArmorShroud: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mech_knee_hydraulic_joint', 'mech_servo_assembly_crane', 'mech_power_core_manifold', 'mech_diagnostic_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'tactical_titanium', 'hazard_crimson'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 12, 20, 16);
    const hasDualPistons = options.hasDualPistons !== undefined ? Boolean(options.hasDualPistons) : true;
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasDualPistons, hasArmorShroud, nightMode, scale: S });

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
        industrial_amber: { armor: '#D68A28', housing: '#3B424D', gear: '#D4A24C', chrome: '#C8D2DC', base: '#252932', rubber: '#1F232A', glow: '#00E5FF' },
        tactical_titanium: { armor: '#7C8794', housing: '#343A44', gear: '#B8C4D0', chrome: '#DCE4EC', base: '#22262E', rubber: '#1C2026', glow: '#FF9E2C' },
        hazard_crimson: { armor: '#B83A3A', housing: '#3A3E48', gear: '#D4A24C', chrome: '#CFD8E2', base: '#242730', rubber: '#1E2128', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.42 * S,
        baseH: 0.16 * S,
        baseD: 1.06 * S,
        axleY: 0.78 * S,
        stanchionX: 0.34 * S,
        stanchionThick: 0.10 * S,
        yokeX: 0.47 * S,
        yokeThick: 0.08 * S,
        rStator: 0.25 * S,
        rGear: 0.34 * S,
        rImpeller: 0.27 * S,
        rAxle: 0.095 * S,
        gearZ: 0.28 * S,
        impellerZ: -0.28 * S,
        crossheadLocalY: 0.48 * S,
        pistonX: 0.56 * S,
        decalRes: roleProfile.decalRes || 256
    });

    const matArmor = makeMat('mat_hip_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_hip_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matGearZ = makeMat('mat_hip_gear_z', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_hip_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBase = makeMat('mat_hip_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_hip_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_hip_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_hip_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 7 ? '#FF3B6B' : '#9AA6B8';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_hip_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 36, 0);
            ctx2d.lineTo(i * 36 + 18, 0);
            ctx2d.lineTo(i * 36 + 2, 26);
            ctx2d.lineTo(i * 36 - 16, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIP-04 SERVO', w * 0.5, h * 0.66, w * 0.88);
        ctx2d.fillStyle = '#9AA6B8';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('MAX TORQUE 48 kNm', w * 0.5, h * 0.88, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hip_armor) matByName.mat_hip_armor.color.set(p.armor);
        if (matByName.mat_hip_housing) matByName.mat_hip_housing.color.set(p.housing);
        if (matByName.mat_hip_gear_z) matByName.mat_hip_gear_z.color.set(p.gear);
        if (matByName.mat_hip_chrome) matByName.mat_hip_chrome.color.set(p.chrome);
        if (matByName.mat_hip_base) matByName.mat_hip_base.color.set(p.base);
        if (matByName.mat_hip_glow) {
            matByName.mat_hip_glow.color.set(g);
            setDayEmissive(matByName.mat_hip_glow, g, 0.30);
            setNightEmissive(matByName.mat_hip_glow, g, 1.55);
        }
        if (matByName.mat_hip_gauge) {
            setDayEmissive(matByName.mat_hip_gauge, g, 0.20);
            setNightEmissive(matByName.mat_hip_gauge, g, 1.15);
        }
    });

    // ---- 1. Grounded Cast-Iron Mounting Plinth & Corner Anchor Clamps ----
    const basePlinth = markNamedPart(makeMesh(
        'hip_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperBed = makeMesh(
        'hip_base_bedplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.045 * S, L.baseD - 0.14 * S, 0.014 * S, 2, 2.5)),
        matHousing
    );
    upperBed.position.set(0, L.baseH + 0.018 * S, 0);
    animGroup.add(upperBed);

    const padGeo = makeRoundedBox(0.18 * S, 0.042 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.034 * S, 0.026 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`hip_anchor_pad_${tag}`, padGeo, matHousing);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.015 * S, sz * (L.baseD * 0.39));
            animGroup.add(pad);
            const bolt = makeMesh(`hip_anchor_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.032 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Twin A-Frame Pelvis Yoke Stanchions & Central Stator Barrel ----
    const stanchionPts = [
        [-0.36 * S, 0],
        [0.36 * S, 0],
        [0.24 * S, 0.56 * S],
        [0.14 * S, 0.72 * S],
        [-0.14 * S, 0.72 * S],
        [-0.24 * S, 0.56 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, L.stanchionThick, 0.016 * S, {
        axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2
    }));
    for (const sx of [-1, 1]) {
        const stanchion = markNamedPart(makeMesh(`hip_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matHousing));
        stanchion.position.set(sx * L.stanchionX, L.baseH + 0.02 * S, 0);
        animGroup.add(stanchion);
    }
    stanchionGeo.dispose();

    const spineBridge = markNamedPart(makeMesh(
        'hip_spine_bridge',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.58 * S, 0.28 * S, 0.54 * S, 0.045 * S, 0.035 * S, 0.014 * S, { face: '+z' })),
        matHousing
    ));
    spineBridge.position.set(0, L.baseH + 0.19 * S, 0);
    animGroup.add(spineBridge);

    mountSurfaceDecal('hip_front_stencil', spineBridge, matStencil, [0.38 * S, 0.17 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.035 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const statorGeo = makeLatheProfile([
        [0, -0.24 * S],
        [L.rStator * 0.90, -0.24 * S],
        [L.rStator, -0.20 * S],
        [L.rStator, 0.20 * S],
        [L.rStator * 0.90, 0.24 * S],
        [0, 0.24 * S]
    ], 24);
    statorGeo.rotateX(Math.PI * 0.5);
    const statorDrum = markNamedPart(makeMesh('hip_stator_drum', statorGeo, matHousing));
    statorDrum.position.set(0, L.axleY, 0);
    animGroup.add(statorDrum);
    statorGeo.dispose();

    const axleGeo = makeLatheProfile([
        [0, -0.56 * S],
        [L.rAxle * 0.85, -0.56 * S],
        [L.rAxle, -0.52 * S],
        [L.rAxle, 0.52 * S],
        [L.rAxle * 0.85, 0.56 * S],
        [0, 0.56 * S]
    ], 18);
    axleGeo.rotateZ(Math.PI * 0.5);
    const mainAxle = markNamedPart(makeMesh('hip_trunnion_axle', axleGeo, matChrome));
    mainAxle.position.set(0, L.axleY, 0);
    animGroup.add(mainAxle);
    axleGeo.dispose();

    // ---- 3. Rear Cooling Fins, Hydraulic Manifold, Flanged Pipe Ports & Hoses (Back 3/4 Polish) ----
    const rearManifold = markNamedPart(makeMesh(
        'hip_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.26 * S, 0.16 * S, 0.02 * S, 2, 2.5)),
        matHousing
    ));
    rearManifold.position.set(0, L.baseH + 0.19 * S, -0.32 * S);
    animGroup.add(rearManifold);

    const finGeo = makeRoundedBox(0.46 * S, 0.022 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`hip_cooling_fin_${f + 1}`, finGeo, matArmor);
        fin.position.set(0, L.baseH + 0.11 * S + f * 0.055 * S, -0.41 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.032 * S],
        [0.095 * S, 0.032 * S],
        [0.095 * S, 0.16 * S],
        [0.065 * S, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`hip_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matChrome));
        portMesh.rotation.z = -sx * Math.PI * 0.5;
        portMesh.position.set(sx * 0.26 * S, L.baseH + 0.20 * S, -0.32 * S);
        animGroup.add(portMesh);

        const hosePts = [
            [sx * 0.22 * S, L.baseH + 0.27 * S, -0.30 * S],
            [sx * 0.24 * S, L.baseH + 0.44 * S, -0.34 * S],
            [sx * 0.18 * S, L.axleY - 0.12 * S, -0.18 * S]
        ];
        const hose = makeMesh(`hip_hydraulic_hose_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(hosePts, 0.026 * S, 12, 8), matRubber);
        animGroup.add(hose);
    }
    flangeGeo.dispose();

    // ---- 4. Asymmetric Hero Telemetry Pod (+X) & Status Beacon (-X Rear) ----
    const telemetryPod = markNamedPart(makeMesh(
        'hip_telemetry_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.26 * S, 0.22 * S, 0.02 * S, 2, 2.5)),
        matArmor
    ));
    telemetryPod.position.set(0.49 * S, L.baseH + 0.20 * S, -0.16 * S);
    animGroup.add(telemetryPod);

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.032 * S],
        [0.088 * S, 0.042 * S],
        [0, 0.042 * S]
    ], 18);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('hip_gauge_housing', gaugeHousingGeo, matHousing);
    gaugeBody.position.set(0.49 * S, L.baseH + 0.21 * S, -0.052 * S);
    animGroup.add(gaugeBody);
    gaugeHousingGeo.dispose();

    mountSurfaceDecal('hip_pressure_gauge', gaugeBody, matGauge, [0.155 * S, 0.155 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.086 * S, 0.011 * S, 8, 18);
    const gaugeRim = makeMesh('hip_gauge_rim', gaugeRimGeo, matChrome);
    gaugeRim.position.set(0.49 * S, L.baseH + 0.21 * S, -0.010 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const beaconStalk = makeStrutBetween(
        'hip_beacon_stalk',
        [-0.46 * S, L.baseH + 0.02 * S, -0.32 * S],
        [-0.46 * S, L.baseH + 0.34 * S, -0.32 * S],
        0.022 * S,
        matHousing,
        { embed: 0.015 * S, parent: animGroup }
    );
    const beaconBase = makeMesh(
        'hip_beacon_collar',
        makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.032 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]], 10),
        matHousing
    );
    beaconBase.position.set(-0.46 * S, L.baseH + 0.33 * S, -0.32 * S);
    const beaconDome = markNamedPart(makeMesh('hip_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false));
    beaconDome.position.set(-0.46 * S, L.baseH + 0.39 * S, -0.32 * S);
    animGroup.add(beaconStalk, beaconBase, beaconDome);

    // ---- 5. Front Concentric Harmonic Drive Gear (gear_pivot, Z-Spin) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'harmonic_drive', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.82, 0.48),
        0.10 * S,
        0.012 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('hip_harmonic_gear', cogGeo, matGearZ)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.075 * S],
        [0.145 * S, -0.075 * S],
        [0.145 * S, 0.068 * S],
        [0.105 * S, 0.088 * S],
        [0, 0.088 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('hip_gear_hub', hubGeo, matHousing));
    hubGeo.dispose();

    const encoderRingGeo = new THREE.TorusGeometry(0.185 * S, 0.012 * S, 8, 20);
    const encoderRing = makeMesh('hip_encoder_glow_ring', encoderRingGeo, matGlow, false);
    encoderRing.position.set(0, 0, 0.056 * S);
    gearPivot.add(encoderRing);
    encoderRingGeo.dispose();

    const lugGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.026 * S], [0, 0.026 * S]], 6);
    lugGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const lug = makeMesh(`hip_gear_bolt_${i + 1}`, lugGeo, matChrome);
        lug.position.set(Math.cos(ang) * 0.22 * S, Math.sin(ang) * 0.22 * S, 0.048 * S);
        gearPivot.add(lug);
    }
    lugGeo.dispose();

    // ---- 6. Rear Counter-Rotating Cooling Impeller (rotor_pivot, Z-Spin) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.impellerZ], {
        role: 'cooling_impeller', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const impHubGeo = makeLatheProfile([
        [0, -0.075 * S],
        [0.12 * S, -0.075 * S],
        [0.12 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 14);
    impHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('hip_impeller_hub', impHubGeo, matHousing));
    impHubGeo.dispose();

    const impRingGeo = new THREE.TorusGeometry(L.rImpeller * 0.88, 0.020 * S, 8, 20);
    rotorPivot.add(makeMesh('hip_impeller_ring', impRingGeo, matGearZ));
    impRingGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rImpeller * 0.72, 0.036 * S, 0.068 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`hip_impeller_blade_${b + 1}`, bladeGeo, matGearZ);
        blade.position.set(Math.cos(ang) * (L.rImpeller * 0.50), Math.sin(ang) * (L.rImpeller * 0.50), 0);
        blade.rotation.z = ang;
        blade.rotation.y = 0.24;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // ---- 7. Articulated Femur Output Yoke (boom_pivot, X-Pitch) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', animGroup, [0, L.axleY, 0], {
        role: 'femur_yoke', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-32, 32] }
    }));

    const yokePts = [
        [-0.12 * S, -0.10 * S],
        [0.12 * S, -0.10 * S],
        [0.14 * S, 0.18 * S],
        [0.11 * S, L.crossheadLocalY + 0.06 * S],
        [-0.11 * S, L.crossheadLocalY + 0.06 * S],
        [-0.14 * S, 0.18 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, L.yokeThick, 0.014 * S, {
        axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2
    }));
    const collarGeo = makeLatheProfile([
        [0, -0.055 * S], [0.135 * S, -0.055 * S], [0.135 * S, 0.055 * S], [0, 0.055 * S]
    ], 16);
    collarGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`hip_yoke_arm_${sideTag}`, yokeGeo, matArmor));
        arm.position.set(sx * L.yokeX, 0, 0);
        boomPivot.add(arm);

        const collar = makeMesh(`hip_yoke_collar_${sideTag}`, collarGeo, matChrome);
        collar.position.set(sx * L.yokeX, 0, 0);
        boomPivot.add(collar);
    }
    yokeGeo.dispose();
    collarGeo.dispose();

    const crosshead = markNamedPart(makeMesh(
        'hip_femur_crosshead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeX * 2 + 0.12 * S, 0.13 * S, 0.24 * S, 0.024 * S, 2, 2.5)),
        matHousing
    ));
    crosshead.position.set(0, L.crossheadLocalY, 0);
    boomPivot.add(crosshead);

    const outputFlange = markNamedPart(makeMesh(
        'hip_output_flange',
        makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.12 * S, 0.04 * S], [0.12 * S, 0.11 * S], [0, 0.11 * S]
        ], 16),
        matChrome
    ));
    outputFlange.position.set(0, L.crossheadLocalY + 0.05 * S, 0);
    boomPivot.add(outputFlange);

    // ---- 8. Optional Dual Telescoping Hydraulic Pistons (hasDualPistons) ----
    if (hasDualPistons) {
        const clevisGeo = makeRoundedBox(0.08 * S, 0.10 * S, 0.12 * S, 0.014 * S, 1, 2.5);
        const lugPinGeo = makeLatheProfile([[0, -0.05 * S], [0.032 * S, -0.05 * S], [0.032 * S, 0.05 * S], [0, 0.05 * S]], 10);
        lugPinGeo.rotateZ(Math.PI * 0.5);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const baseClevis = makeMesh(`hip_piston_base_clevis_${sideTag}`, clevisGeo, matHousing);
            baseClevis.position.set(sx * L.pistonX, L.baseH + 0.04 * S, 0.32 * S);
            animGroup.add(baseClevis);

            const upperPin = makeMesh(`hip_piston_upper_pin_${sideTag}`, lugPinGeo, matChrome);
            upperPin.position.set(sx * (L.yokeX + 0.06 * S), 0.36 * S, 0.08 * S);
            boomPivot.add(upperPin);

            buildTelescopingPiston(
                `hip_damper_${sideTag}`,
                animGroup,
                [sx * L.pistonX, L.baseH + 0.07 * S, 0.32 * S],
                boomPivot,
                [sx * L.pistonX, 0.36 * S, 0.08 * S],
                [0.044 * S, 0.025 * S],
                { cylinder: matArmor, rod: matChrome },
                { embed: 0.02 * S, overlapRatio: 0.42, maxExtensionMeters: 1.15 * S }
            );
        }
        clevisGeo.dispose();
        lugPinGeo.dispose();
    }

    // ---- 9. Optional Bolted Pelvis Armor Shroud & Apron Guards (hasArmorShroud) ----
    if (hasArmorShroud) {
        const topCowl = markNamedPart(makeMesh(
            'hip_armor_cowling',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.yokeX * 2 + 0.18 * S, 0.11 * S, 0.34 * S, 0.04 * S, 0.024 * S, 0.016 * S, { face: '+y' })),
            matArmor
        ));
        topCowl.position.set(0, L.crossheadLocalY + 0.065 * S, 0);
        boomPivot.add(topCowl);

        const skirtPts = [
            [-0.16 * S, 0],
            [0.16 * S, 0],
            [0.12 * S, 0.24 * S],
            [-0.12 * S, 0.24 * S]
        ];
        const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtPts, 0.048 * S, 0.010 * S, {
            axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
        }));
        for (const sx of [-1, 1]) {
            const skirt = makeMesh(`hip_armor_cheek_${sx > 0 ? 'l' : 'r'}`, skirtGeo, matArmor);
            skirt.position.set(sx * (L.yokeX + 0.052 * S), 0.10 * S, 0);
            boomPivot.add(skirt);
        }
        skirtGeo.dispose();

        const frontApron = markNamedPart(makeMesh(
            'hip_front_apron_guard',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.12 * S, 0.10 * S, 0.018 * S, 2, 2.5)),
            matArmor
        ));
        frontApron.position.set(0, L.baseH + 0.065 * S, 0.44 * S);
        animGroup.add(frontApron);

        const trimStrip = makeMesh(
            'hip_armor_led_strip',
            makeRoundedBox(0.32 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.4),
            matGlow,
            false
        );
        trimStrip.position.set(0, L.crossheadLocalY + 0.065 * S, 0.175 * S);
        boomPivot.add(trimStrip);
    }

    // ---- 10. Hardware Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.42 * S, L.baseH + 0.20 * S, -0.32 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.42 * S, L.baseH + 0.20 * S, -0.32 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', boomPivot, [0, L.crossheadLocalY + 0.16 * S, 0], [0, 0, 0], { accepts: ['tool', 'pipe_port'] });

    addAutoCollider([basePlinth, spineBridge, statorDrum], { name: 'col_hip_base_stator', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(boomPivot, { name: 'col_hip_femur_yoke', type: 'box', parentNode: boomPivot, layer: 'mechanism' });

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