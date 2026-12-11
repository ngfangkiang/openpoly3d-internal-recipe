// Asset: mech_sensor_head | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Articulated mech sensor head with yaw/pitch gimbal, recessed tri-optic visor, core_pivot, and rotary radar dish.

export const meta = {
    id: 'mech_sensor_head',
    name: 'Mech Sensor Head',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'sensor_turret', 'optic_sweep'],
    sceneTags: ['mech', 'sensor', 'head', 'optics', 'radar', 'mecha', 'scifi', 'turret'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ace_titanium', options: ['ace_titanium', 'tactical_olive', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasRadarDish: { type: 'boolean', group: 'structure', default: true },
        hasVFinCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ace Titanium Recon',
            values: { colorway: 'ace_titanium', accentColor: '', armorBulk: 1.0, hasRadarDish: true, hasVFinCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stripped Sensor',
            values: { colorway: 'tactical_olive', accentColor: '', armorBulk: 0.85, hasRadarDish: false, hasVFinCrest: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Command Array',
            values: { colorway: 'ace_titanium', accentColor: '#FF9E2C', armorBulk: 1.18, hasRadarDish: true, hasVFinCrest: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Optics',
            values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', armorBulk: 1.05, hasRadarDish: true, hasVFinCrest: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tactical Radar Pod',
            values: { colorway: 'tactical_olive', accentColor: '#FF3B6B', armorBulk: 0.95, hasRadarDish: true, hasVFinCrest: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mech_shoulder_cannon', 'mech_reactor_core', 'mech_thruster_pack', 'mech_radar_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ace_titanium', 'tactical_olive', 'stealth_obsidian'], 'ace_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasRadarDish = options.hasRadarDish !== undefined ? Boolean(options.hasRadarDish) : true;
    const hasVFinCrest = options.hasVFinCrest !== undefined ? Boolean(options.hasVFinCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasRadarDish, hasVFinCrest, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ace_titanium: { armor: '#DCE4EC', secondary: '#2F6FD6', frame: '#3A414A', trim: '#D4A24C', rubber: '#22262E', glow: '#00E5FF' },
        tactical_olive: { armor: '#556B4E', secondary: '#3E4B3A', frame: '#323840', trim: '#C8A45D', rubber: '#1F2329', glow: '#FF9E2C' },
        stealth_obsidian: { armor: '#2E3440', secondary: '#434C5E', frame: '#232832', trim: '#B8C4D0', rubber: '#181B22', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.ace_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armorBulk,
        rGasket: 0.34 * S,
        gasketH: 0.036 * S,
        rCollar: 0.31 * S,
        collarH: 0.14 * S,
        neckY: 0.18 * S,
        rNeck: 0.16 * S,
        neckH: 0.15 * S,
        pitchLocalY: 0.21 * S,
        coreW: 0.50 * S * armorBulk,
        coreH: 0.42 * S,
        coreD: 0.52 * S,
        coreZ: -0.02 * S,
        visorW: 0.42 * S * armorBulk,
        visorH: 0.21 * S,
        visorD: 0.12 * S,
        visorY: 0.03 * S,
        visorZ: 0.28 * S,
        eyeLocalY: 0.03 * S,
        eyeLocalZ: 0.285 * S,
        rEye: 0.068 * S,
        rSubEye: 0.028 * S,
        earX: (0.29 * armorBulk + 0.055) * S,
        earY: 0.03 * S,
        earZ: -0.01 * S,
        rEar: 0.115 * S,
        radarOffsetX: -0.105 * S,
        rRadar: 0.155 * S,
        rPort: 0.055 * S
    });

    const matRubber = makeMat('mat_msh_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_msh_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_msh_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.24, metalness: 0.46, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_msh_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.30, metalness: 0.38, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_msh_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_msh_rotor', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_msh_glass', 'glass_clear', {
        color: '#1E2D3B', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_msh_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ace_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_msh_armor) matByName.mat_msh_armor.color.set(p.armor);
        if (matByName.mat_msh_secondary) matByName.mat_msh_secondary.color.set(p.secondary);
        if (matByName.mat_msh_frame) matByName.mat_msh_frame.color.set(p.frame);
        if (matByName.mat_msh_trim) matByName.mat_msh_trim.color.set(p.trim);
        if (matByName.mat_msh_rotor) matByName.mat_msh_rotor.color.set(p.trim);
        if (matByName.mat_msh_rubber) matByName.mat_msh_rubber.color.set(p.rubber);
        if (matByName.mat_msh_glow) {
            matByName.mat_msh_glow.color.set(g);
            setDayEmissive(matByName.mat_msh_glow, g, 0.38);
            setNightEmissive(matByName.mat_msh_glow, g, 1.65);
        }
    });

    // 1. Grounded Armored Neck Collar Base (strictly below L.neckY for unobstructed 360° yaw sweep)
    const gasketGeo = makeLatheProfile([
        [0, 0], [L.rGasket, 0], [L.rGasket, L.gasketH * 0.72],
        [L.rGasket * 0.94, L.gasketH], [0, L.gasketH]
    ], 24);
    const gasketBase = markNamedPart(makeMesh('msh_base_gasket', gasketGeo, matRubber));
    animGroup.add(gasketBase);
    gasketGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.gasketH - 0.008 * S],
        [L.rCollar, L.gasketH - 0.008 * S],
        [L.rCollar * 0.98, L.gasketH + L.collarH * 0.55],
        [L.rCollar * 0.84, L.gasketH + L.collarH],
        [0, L.gasketH + L.collarH]
    ], 24);
    const collarMesh = markNamedPart(makeMesh('msh_collar_plinth', bakeConvexEdgeHighlight(collarGeo, 0.10), matFrame));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [0, L.gasketH + L.collarH - 0.01 * S],
        [L.rCollar * 0.78, L.gasketH + L.collarH - 0.01 * S],
        [L.rCollar * 0.78, L.neckY + 0.012 * S],
        [L.rCollar * 0.72, L.neckY + 0.022 * S],
        [0, L.neckY + 0.022 * S]
    ], 20);
    animGroup.add(makeMesh('msh_slew_ring', slewRingGeo, matTrim));
    slewRingGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.095 * S, 0.11 * S, 0.014 * S, 2, 2.55));
    const clampAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75];
    for (let i = 0; i < clampAngles.length; i++) {
        const ang = clampAngles[i];
        const clampMesh = makeMesh(`msh_collar_clamp_${i + 1}`, clampGeo, matArmor);
        clampMesh.position.set(Math.sin(ang) * L.rCollar * 0.92, L.gasketH + 0.052 * S, Math.cos(ang) * L.rCollar * 0.92);
        clampMesh.rotation.y = ang;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [L.rPort * 1.25, 0], [L.rPort * 1.25, 0.024 * S],
        [L.rPort, 0.024 * S], [L.rPort, 0.095 * S], [0, 0.095 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`msh_data_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matTrim);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rCollar * 0.88), L.gasketH + 0.068 * S, -0.04 * S);
        animGroup.add(portMesh);
    }
    portFlangeGeo.dispose();

    // 2. Yaw Gimbal Pivot (360° unobstructed rotation)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.neckY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const neckDrumGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rNeck * 1.15, -0.015 * S], [L.rNeck * 1.05, 0.045 * S],
        [L.rNeck * 0.92, L.neckH * 0.65], [L.rNeck * 1.02, L.neckH],
        [0, L.neckH]
    ], 18);
    const neckDrum = markNamedPart(makeMesh('msh_neck_gimbal', neckDrumGeo, matFrame));
    turretYawPivot.add(neckDrum);
    neckDrumGeo.dispose();

    const neckCollarRingGeo = new THREE.TorusGeometry(L.rNeck * 1.04, 0.022 * S, 8, 20);
    neckCollarRingGeo.rotateX(Math.PI * 0.5);
    const neckCollarRing = makeMesh('msh_neck_ring', neckCollarRingGeo, matRubber);
    neckCollarRing.position.set(0, 0.068 * S, 0);
    turretYawPivot.add(neckCollarRing);
    neckCollarRingGeo.dispose();

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, 0.13 * S, 0.012 * S, 2, 2.55));
    for (const sgn of [-1, 1]) {
        const yoke = makeMesh(`msh_trunnion_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matFrame);
        yoke.position.set(sgn * (L.rNeck * 0.92), 0.15 * S, 0);
        turretYawPivot.add(yoke);
    }
    yokeGeo.dispose();

    // 3. Head Pitch Pivot
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchLocalY, 0], {
        role: 'sensor_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 18] }
    }));

    // 3A. Inner Cranium Frame & Recessed Optical Visor Bay
    const craniumCore = markNamedPart(makeMesh(
        'msh_cranium_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.042 * S, 2, 2.55, 0.94)),
        matFrame
    ));
    craniumCore.position.set(0, 0.02 * S, L.coreZ);
    barrelPitchPivot.add(craniumCore);

    const visorBayGeo = makeRecessedPanel(L.visorW, L.visorH, L.visorD, 0.026 * S, 0.075 * S, 0.012 * S, { face: '+z' });
    const visorBay = markNamedPart(makeMesh('msh_visor_recess', bakeConvexEdgeHighlight(visorBayGeo, 0.08), matFrame));
    visorBay.position.set(0, L.visorY, L.visorZ);
    barrelPitchPivot.add(visorBay);
    visorBayGeo.dispose();

    const opticRail = makeMesh('msh_optic_rail', makeRoundedBox(L.visorW * 0.84, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5), matRubber);
    opticRail.position.set(0, L.eyeLocalY, L.visorZ - 0.005 * S);
    barrelPitchPivot.add(opticRail);

    // 3B. Central Mono-Eye Energy Core Pivot (core_pivot) + Secondary Micro-Optics
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchPivot, [0, L.eyeLocalY, L.eyeLocalZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));

    const eyeBarrelGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rEye * 1.08, -0.018 * S], [L.rEye * 1.08, 0.022 * S],
        [L.rEye * 0.92, 0.042 * S], [0, 0.042 * S]
    ], 18);
    eyeBarrelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('msh_main_lens_barrel', eyeBarrelGeo, matTrim));
    eyeBarrelGeo.dispose();

    const eyeCoreMesh = markNamedPart(makeMesh('msh_mono_eye_core', new THREE.SphereGeometry(L.rEye * 0.68, 14, 10), matGlow, false));
    eyeCoreMesh.scale.set(1, 1, 0.45);
    eyeCoreMesh.position.set(0, 0, 0.036 * S);
    corePivot.add(eyeCoreMesh);

    const subBarrelGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rSubEye * 1.15, -0.012 * S], [L.rSubEye * 1.15, 0.024 * S],
        [L.rSubEye * 0.90, 0.036 * S], [0, 0.036 * S]
    ], 12);
    subBarrelGeo.rotateX(Math.PI * 0.5);
    const subCoreGeo = new THREE.SphereGeometry(L.rSubEye * 0.62, 10, 8);
    for (const sgn of [-1, 1]) {
        const subX = sgn * (L.visorW * 0.30);
        const subBarrel = makeMesh(`msh_sub_optic_${sgn > 0 ? 'l' : 'r'}`, subBarrelGeo, matTrim);
        subBarrel.position.set(subX, L.eyeLocalY, L.eyeLocalZ);
        const subCore = makeMesh(`msh_sub_core_${sgn > 0 ? 'l' : 'r'}`, subCoreGeo, matGlow, false);
        subCore.scale.set(1, 1, 0.45);
        subCore.position.set(subX, L.eyeLocalY, L.eyeLocalZ + 0.032 * S);
        barrelPitchPivot.add(subBarrel, subCore);
    }
    subBarrelGeo.dispose();
    subCoreGeo.dispose();

    const visorGlass = markNamedPart(makeMesh(
        'msh_visor_glass',
        makeRoundedBox(L.visorW * 0.88, L.visorH * 0.76, 0.014 * S, 0.005 * S, 1, 2.4),
        matGlass,
        false
    ));
    visorGlass.position.set(0, L.visorY, L.visorZ + 0.056 * S);
    barrelPitchPivot.add(visorGlass);

    // 3C. Outer Chamfered Armor Plates (Brow, Cheeks, Chin, Crown, Occiput)
    const browCowl = markNamedPart(makeMesh(
        'msh_brow_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(L.coreW * 1.12, 0.13 * S, 0.48 * S, 0.032 * S, 2, 2.55, 0.92), 0.12),
        matArmor
    ));
    browCowl.position.set(0, 0.195 * S, 0.07 * S);
    browCowl.rotation.x = 0.08;
    barrelPitchPivot.add(browCowl);

    const crownCap = markNamedPart(makeMesh(
        'msh_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.coreW * 0.82, 0.11 * S, 0.56 * S, 0.028 * S, 2, 2.55, 0.88), 0.12),
        matSecondary
    ));
    crownCap.position.set(0, 0.275 * S, -0.02 * S);
    barrelPitchPivot.add(crownCap);

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.048 * S, 0.46 * S, 0.012 * S, 1, 2.55), 0.10);
    for (const sgn of [-1, 1]) {
        const ridge = makeMesh(`msh_crown_ridge_${sgn > 0 ? 'l' : 'r'}`, ridgeGeo, matArmor);
        ridge.position.set(sgn * (L.coreW * 0.34), 0.27 * S, -0.03 * S);
        barrelPitchPivot.add(ridge);
    }
    ridgeGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S * armorBulk, 0.23 * S, 0.36 * S, 0.026 * S, 2, 2.55, 0.92), 0.12);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`msh_cheek_guard_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * (L.coreW * 0.50), -0.045 * S, 0.10 * S);
        cheek.rotation.y = sgn * 0.16;
        barrelPitchPivot.add(cheek);
    }
    cheekGeo.dispose();

    const chinGuard = markNamedPart(makeMesh(
        'msh_chin_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.125 * S, 0.19 * S, 0.024 * S, 2, 2.55, 1.08), 0.12),
        matSecondary
    ));
    chinGuard.position.set(0, -0.135 * S, 0.22 * S);
    chinGuard.rotation.x = -0.14;
    barrelPitchPivot.add(chinGuard);

    const chinVentGeo = makeRoundedBox(0.14 * S, 0.018 * S, 0.04 * S, 0.005 * S, 1, 2.5);
    for (let v = 0; v < 2; v++) {
        const vent = makeMesh(`msh_chin_vent_${v + 1}`, chinVentGeo, matFrame);
        vent.position.set(0, -0.115 * S - v * 0.036 * S, 0.305 * S);
        barrelPitchPivot.add(vent);
    }
    chinVentGeo.dispose();

    // 3D. Rear Occipital Armor, Cooling Louvers & Power Conduits (back_34 polish)
    const occiputHood = markNamedPart(makeMesh(
        'msh_occiput_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.coreW * 1.02, 0.34 * S, 0.20 * S, 0.032 * S, 2, 2.55, 0.92), 0.12),
        matArmor
    ));
    occiputHood.position.set(0, 0.04 * S, -0.25 * S);
    barrelPitchPivot.add(occiputHood);

    const louverGeo = makeRoundedBox(L.coreW * 0.64, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 5; f++) {
        const louver = makeMesh(`msh_rear_louver_${f + 1}`, louverGeo, matFrame);
        louver.position.set(0, -0.07 * S + f * 0.052 * S, -0.355 * S);
        louver.rotation.x = 0.22;
        barrelPitchPivot.add(louver);
    }
    louverGeo.dispose();

    for (const sgn of [-1, 1]) {
        const hoseGeo = makeTaperedTube([
            [sgn * 0.13 * S, -0.08 * S, -0.26 * S],
            [sgn * 0.16 * S, -0.16 * S, -0.22 * S],
            [sgn * 0.12 * S, -0.22 * S, -0.10 * S]
        ], 0.024 * S, 10, 8, { profile: 'round' });
        barrelPitchPivot.add(makeMesh(`msh_rear_hose_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // 3E. Asymmetric Ear Sensor Pods (Left: Comm Whip + Circular Dial | Right: Targeter + Optional Rotary Radar)
    const earPodGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rEar, -0.045 * S], [L.rEar * 0.96, 0.035 * S],
        [L.rEar * 0.78, 0.062 * S], [0, 0.062 * S]
    ], 18);

    const earPodL = markNamedPart(makeMesh('msh_ear_pod_l', bakeConvexEdgeHighlight(earPodGeo, 0.10), matArmor));
    earPodL.rotation.z = -Math.PI * 0.5;
    earPodL.position.set(L.earX, L.earY, L.earZ);
    barrelPitchPivot.add(earPodL);

    const earPodR = markNamedPart(makeMesh('msh_ear_pod_r', bakeConvexEdgeHighlight(earPodGeo, 0.10), matArmor));
    earPodR.rotation.z = Math.PI * 0.5;
    earPodR.position.set(-L.earX, L.earY, L.earZ);
    barrelPitchPivot.add(earPodR);
    earPodGeo.dispose();

    const whipPrimaryGeo = makeTaperedTube([
        [L.earX + 0.02 * S, L.earY + 0.06 * S, L.earZ - 0.02 * S],
        [L.earX + 0.04 * S, L.earY + 0.24 * S, L.earZ - 0.10 * S],
        [L.earX + 0.055 * S, L.earY + 0.42 * S, L.earZ - 0.18 * S]
    ], [0.016 * S, 0.010 * S, 0.005 * S], 10, 6);
    barrelPitchPivot.add(makeMesh('msh_comm_antenna_main', whipPrimaryGeo, matFrame));
    whipPrimaryGeo.dispose();

    const whipSubGeo = makeTaperedTube([
        [L.earX + 0.015 * S, L.earY + 0.05 * S, L.earZ + 0.03 * S],
        [L.earX + 0.03 * S, L.earY + 0.18 * S, L.earZ - 0.02 * S],
        [L.earX + 0.04 * S, L.earY + 0.28 * S, L.earZ - 0.07 * S]
    ], [0.012 * S, 0.007 * S, 0.004 * S], 8, 6);
    barrelPitchPivot.add(makeMesh('msh_comm_antenna_aux', whipSubGeo, matTrim));
    whipSubGeo.dispose();

    const rangefinderHousing = markNamedPart(makeMesh(
        'msh_laser_rangefinder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, 0.18 * S, 0.014 * S, 1, 2.55)),
        matFrame
    ));
    rangefinderHousing.position.set(-L.earX - 0.02 * S, L.earY + 0.055 * S, L.earZ + 0.11 * S);
    barrelPitchPivot.add(rangefinderHousing);

    const rangefinderLens = makeMesh('msh_rangefinder_lens', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    rangefinderLens.scale.set(1, 1, 0.45);
    rangefinderLens.position.set(-L.earX - 0.02 * S, L.earY + 0.055 * S, L.earZ + 0.20 * S);
    barrelPitchPivot.add(rangefinderLens);

    // 3F. Structure Knob 1: Rotary Parabolic Radar Dish on Right Ear Pod (rotor_pivot, aoAxis: 'radial_z')
    if (hasRadarDish) {
        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', barrelPitchPivot, [
            -L.earX + L.radarOffsetX, L.earY - 0.01 * S, L.earZ - 0.02 * S
        ], {
            role: 'radar_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const radarHubGeo = makeLatheProfile([
            [0, -0.025 * S], [0.042 * S, -0.025 * S], [0.042 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        radarHubGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(makeMesh('msh_radar_hub', radarHubGeo, matFrame));
        radarHubGeo.dispose();

        const dishGeo = makeLatheProfile([
            [0, -0.018 * S], [L.rRadar * 0.45, -0.012 * S], [L.rRadar, 0.032 * S],
            [L.rRadar * 0.94, 0.046 * S], [L.rRadar * 0.42, 0.008 * S], [0, 0.004 * S]
        ], 20);
        dishGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(markNamedPart(makeMesh('msh_radar_dish', bakeConvexEdgeHighlight(dishGeo, 0.10), matRotor)));
        dishGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2;
            makeStrutBetween(
                `msh_radar_strut_${k + 1}`,
                [Math.cos(ang) * L.rRadar * 0.72, Math.sin(ang) * L.rRadar * 0.72, 0.022 * S],
                [0, 0, 0.105 * S],
                0.008 * S,
                matFrame,
                { embed: 0.01 * S, radialSeg: 6, parent: rotorPivot }
            );
        }

        const feedTip = makeMesh('msh_radar_feed_tip', new THREE.SphereGeometry(0.020 * S, 10, 8), matGlow, false);
        feedTip.position.set(0, 0, 0.105 * S);
        rotorPivot.add(feedTip);
    }

    // 3G. Structure Knob 2: Hero V-Fin Sensor Crest & Forehead Transponder
    if (hasVFinCrest) {
        const crestBlock = markNamedPart(makeMesh(
            'msh_crest_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.105 * S, 0.13 * S, 0.016 * S, 2, 2.55)),
            matSecondary
        ));
        crestBlock.position.set(0, 0.255 * S, 0.255 * S);
        barrelPitchPivot.add(crestBlock);

        const crestCam = makeMesh('msh_crest_camera', makeRoundedBox(0.052 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.4), matGlow, false);
        crestCam.position.set(0, 0.265 * S, 0.32 * S);
        barrelPitchPivot.add(crestCam);

        const finPts = [
            [0.0, -0.02 * S], [0.27 * S, 0.14 * S], [0.25 * S, 0.185 * S],
            [0.02 * S, 0.045 * S], [-0.015 * S, 0.02 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }), 0.10);
        for (const sgn of [-1, 1]) {
            const blade = markNamedPart(makeMesh(`msh_vfin_blade_${sgn > 0 ? 'l' : 'r'}`, finGeo, matTrim));
            blade.position.set(sgn * 0.038 * S, 0.235 * S, 0.295 * S);
            if (sgn < 0) {
                blade.rotation.y = Math.PI;
                blade.position.z = 0.317 * S;
            }
            barrelPitchPivot.add(blade);
        }
        finGeo.dispose();
    }

    // 3H. Decals (Circular Ear Dial + Top-Down Diagnostic Hatch + Brow Stencil)
    const matDialDecal = makeCanvasDecal('mat_msh_ear_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, -Math.PI * 0.75, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AZ-360', w * 0.5, h * 0.56, w * 0.62);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('msh_ear_dial_decal', earPodL, matDialDecal, [L.rEar * 1.38, L.rEar * 1.38], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: barrelPitchPivot
    });

    const matCrownDecal = makeCanvasDecal('mat_msh_crown_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OPTIC-09', w * 0.5, h * 0.46, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('ACCESS HATCH', w * 0.5, h * 0.76, w - 48);
    }, { width: 256, height: 192 });
    mountSurfaceDecal('msh_crown_hatch_decal', crownCap, matCrownDecal, [0.22 * S, 0.16 * S], {
        face: '+y', offsetUV: [0, 0.06 * S], surfaceOffset: 0.0045 * S, parent: barrelPitchPivot
    });

    // 4. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.rCollar * 0.98, L.gasketH + 0.068 * S, -0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rCollar * 0.98, L.gasketH + 0.068 * S, -0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', barrelPitchPivot, [-L.earX - 0.02 * S, L.earY + 0.055 * S, L.earZ + 0.21 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_rail', barrelPitchPivot, [0, 0.34 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([gasketBase, collarMesh], { name: 'col_collar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([craniumCore, browCowl, crownCap, occiputHood, chinGuard], { name: 'col_sensor_head', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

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