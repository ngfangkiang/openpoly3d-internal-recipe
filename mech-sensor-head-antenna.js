// Asset: mech_sensor_head_antenna | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_sensor_head_antenna',
    name: 'Mech Sensor Head Antenna',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'sensor_turret', 'pipe_ports'],
    sceneTags: ['mech', 'sensor', 'head', 'antenna', 'radar', 'scifi', 'space', 'turret'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'recon_olive', 'interceptor_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        antennaHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        hasSideRadar: { type: 'boolean', group: 'structure', default: true },
        hasVFinCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Recon Unit', values: { colorway: 'orbital_white', accentColor: '', antennaHeight: 1.0, hasSideRadar: true, hasVFinCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Head', values: { colorway: 'recon_olive', accentColor: '', antennaHeight: 0.75, hasSideRadar: false, hasVFinCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Command Array', values: { colorway: 'interceptor_cobalt', accentColor: '', antennaHeight: 1.35, hasSideRadar: true, hasVFinCrest: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Optics', values: { colorway: 'orbital_white', accentColor: '#00E5FF', antennaHeight: 1.1, hasSideRadar: true, hasVFinCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field EW Dish Variant', values: { colorway: 'recon_olive', accentColor: '#FF9E2C', antennaHeight: 1.2, hasSideRadar: true, hasVFinCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_torso_reactor_core', 'mech_shoulder_missile_pod', 'orbital_comms_relay_mast', 'tactical_radar_dish_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'recon_olive', 'interceptor_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const antennaHeight = clamp(options.antennaHeight, 0.75, 1.35, 1.0);
    const hasSideRadar = options.hasSideRadar !== undefined ? Boolean(options.hasSideRadar) : true;
    const hasVFinCrest = options.hasVFinCrest !== undefined ? Boolean(options.hasVFinCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, antennaHeight, hasSideRadar, hasVFinCrest, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', trim: '#3A414A', metal: '#B8C4D0', base: '#252A32', glass: '#64B8E8', glow: '#00E5FF' },
        recon_olive: { armor: '#556852', trim: '#323832', metal: '#C8A85E', base: '#232723', glass: '#7ED4A6', glow: '#FF9E2C' },
        interceptor_cobalt: { armor: '#2F5CA8', trim: '#2B3240', metal: '#C6D2DE', base: '#1E232E', glass: '#7CC6F2', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 0.96 * S,
        baseH: 0.16 * S,
        baseD: 0.92 * S,
        rSlew: 0.34 * S,
        slewY: 0.28 * S,
        headPivotRelY: 0.28 * S,
        headW: 0.62 * S,
        headH: 0.46 * S,
        headD: 0.66 * S,
        visorZ: 0.31 * S,
        portX: 0.56 * S,
        portY: 0.14 * S,
        pistonX: 0.21 * S,
        pistonBotY: 0.04 * S,
        pistonTopLocalY: -0.14 * S,
        pistonZ: 0.14 * S,
        antH: 0.72 * antennaHeight * S,
        radarX: 0.42 * S,
        radarY: 0.12 * S,
        radarZ: -0.06 * S,
        rDish: 0.19 * S,
        rOptic: 0.082 * S,
        rEarPod: 0.125 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.42,
        metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mech_frame', 'secondary_trim', {
        color: pal.trim, roughness: roleProfile.roughnessLadder.innerFrame || 0.44,
        metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.metal, roughness: roleProfile.roughnessLadder.chromePiston || 0.22,
        metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_mech_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_mech_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matVisor = makeMat('mat_mech_visor', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.20,
        transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_mech_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.trim);
        if (matByName.mat_mech_chrome) matByName.mat_mech_chrome.color.set(p.metal);
        if (matByName.mat_mech_rotor) matByName.mat_mech_rotor.color.set(p.metal);
        if (matByName.mat_mech_base) matByName.mat_mech_base.color.set(p.base);
        if (matByName.mat_mech_visor) matByName.mat_mech_visor.color.set(p.glass);
        if (matByName.mat_mech_core) {
            matByName.mat_mech_core.color.set(g);
            setDayEmissive(matByName.mat_mech_core, g, 0.35);
            setNightEmissive(matByName.mat_mech_core, g, 1.65);
        }
    });

    // ---- 1. Static Armored Collar Plinth & Pipe Ports ----
    const basePlinth = markNamedPart(makeMesh('mech_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.5)), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const clampGeo = makeRoundedBox(0.14 * S, 0.065 * S, 0.14 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cl = makeMesh(`mech_base_clamp_${tag}`, clampGeo, matFrame);
            cl.position.set(sx * (L.baseW * 0.39), L.baseH + 0.018 * S, sz * (L.baseD * 0.38));
            animGroup.add(cl);
            const bl = makeMesh(`mech_base_bolt_${tag}`, boltGeo, matChrome);
            bl.position.set(sx * (L.baseW * 0.39), L.baseH + 0.045 * S, sz * (L.baseD * 0.38));
            animGroup.add(bl);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.12, 0.05 * S],
        [L.rSlew * 1.04, 0.07 * S], [L.rSlew * 1.04, 0.14 * S], [0, 0.14 * S]
    ], 18);
    const slewCollar = markNamedPart(makeMesh('mech_slew_collar', collarGeo, matFrame));
    slewCollar.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(slewCollar);
    collarGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S],
        [0.070 * S, 0.035 * S], [0.070 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`mech_port_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.baseW * 0.47), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Turret Yaw Neck Assembly ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew * 0.96, -0.02 * S], [L.rSlew * 0.96, 0.065 * S],
        [L.rSlew * 0.84, 0.09 * S], [0, 0.09 * S]
    ], 18);
    turretYawPivot.add(markNamedPart(makeMesh('mech_slew_ring', slewRingGeo, matRotor)));
    slewRingGeo.dispose();

    const neckCore = makeMesh('mech_neck_column', makeLatheProfile([
        [0, 0.05 * S], [0.16 * S, 0.05 * S], [0.14 * S, L.headPivotRelY - 0.02 * S], [0, L.headPivotRelY - 0.02 * S]
    ], 14), matFrame);
    turretYawPivot.add(neckCore);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.headPivotRelY + 0.02 * S, 0.24 * S, 0.018 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const trunnion = makeMesh(`mech_trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        trunnion.position.set(sx * 0.20 * S, L.headPivotRelY * 0.52, -0.02 * S);
        turretYawPivot.add(trunnion);
    }
    cheekGeo.dispose();

    const neckRearBlock = makeMesh('mech_neck_rear_housing', makeRoundedBox(0.28 * S, 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.5), matArmor);
    neckRearBlock.position.set(0, 0.14 * S, -0.18 * S);
    turretYawPivot.add(neckRearBlock);

    // ---- 3. Articulated Mech Sensor Head (Pitch Pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.headPivotRelY, 0], {
        role: 'sensor_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 18] }
    }));

    const headCranium = markNamedPart(makeMesh('mech_head_cranium', bakeConvexEdgeHighlight(makeRoundedBox(
        L.headW, L.headH, L.headD, 0.065 * S, { segments: 2, smoothness: 2.45, taper: 0.90, taperAnchor: 'bottom' }
    )), matArmor));
    headCranium.position.set(0, 0.06 * S, -0.02 * S);
    barrelPitchPivot.add(headCranium);

    const visorBay = markNamedPart(makeMesh('mech_visor_bay', makeRecessedPanel(
        L.headW * 0.78, L.headH * 0.42, 0.12 * S, 0.036 * S, 0.08 * S, 0.012 * S, { face: '+z' }
    ), matFrame));
    visorBay.position.set(0, 0.04 * S, L.visorZ - 0.02 * S);
    barrelPitchPivot.add(visorBay);

    const browPts = [
        [-L.headW * 0.44, 0], [L.headW * 0.44, 0],
        [L.headW * 0.36, 0.11 * S], [-L.headW * 0.36, 0.11 * S]
    ];
    const browPlate = markNamedPart(makeMesh('mech_brow_visor_hood', bakeConvexEdgeHighlight(
        makeBeveledExtrude(browPts, 0.18 * S, 0.016 * S, { axis: 'z', bevelSegments: 2 })
    ), matArmor));
    browPlate.position.set(0, 0.15 * S, L.visorZ - 0.02 * S);
    browPlate.rotation.x = 0.16;
    barrelPitchPivot.add(browPlate);

    const cheekGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.34 * S, 0.022 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const cg = makeMesh(`mech_cheek_guard_${sx > 0 ? 'l' : 'r'}`, cheekGuardGeo, matArmor);
        cg.position.set(sx * (L.headW * 0.46), -0.05 * S, 0.10 * S);
        cg.rotation.y = -sx * 0.14;
        barrelPitchPivot.add(cg);
    }
    cheekGuardGeo.dispose();

    const chinGuard = markNamedPart(makeMesh('mech_chin_guard', bakeConvexEdgeHighlight(
        makeRoundedBox(0.28 * S, 0.11 * S, 0.20 * S, 0.024 * S, 2, 2.45)
    ), matFrame));
    chinGuard.position.set(0, -0.14 * S, L.visorZ - 0.05 * S);
    barrelPitchPivot.add(chinGuard);

    const crownRidge = markNamedPart(makeMesh('mech_crown_ridge', bakeConvexEdgeHighlight(
        makeRoundedBox(0.20 * S, 0.10 * S, L.headD * 0.84, 0.024 * S, 2, 2.5)
    ), matArmor));
    crownRidge.position.set(0, 0.29 * S, -0.04 * S);
    barrelPitchPivot.add(crownRidge);

    // ---- 4. Core Optical Mono-Eye & Protective Glass Visor ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchPivot, [0, 0.04 * S, L.visorZ + 0.01 * S], {
        role: 'energy_core', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-24, 24] }
    }));

    const opticHousingGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rOptic * 1.24, -0.05 * S], [L.rOptic * 1.24, 0.02 * S],
        [L.rOptic * 1.06, 0.045 * S], [0, 0.045 * S]
    ], 16);
    opticHousingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('mech_optic_housing', opticHousingGeo, matChrome));
    opticHousingGeo.dispose();

    const monoEye = markNamedPart(makeMesh('mech_optic_mono_eye', new THREE.SphereGeometry(L.rOptic * 0.88, 14, 12), matCore, false));
    monoEye.scale.set(1.0, 1.0, 0.55);
    monoEye.position.set(0, 0, 0.025 * S);
    corePivot.add(monoEye);

    const lidarGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.032 * S], [0, 0.032 * S]], 10);
    lidarGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const lid = makeMesh(`mech_micro_lidar_${sx > 0 ? 'l' : 'r'}`, lidarGeo, matCore, false);
        lid.position.set(sx * 0.16 * S, 0.04 * S, L.visorZ + 0.01 * S);
        barrelPitchPivot.add(lid);
    }
    lidarGeo.dispose();

    const visorGlass = markNamedPart(makeMesh('mech_visor_shield_glass', makeRoundedBox(
        L.headW * 0.72, L.headH * 0.34, 0.036 * S, 0.014 * S, 2, 2.6
    ), matVisor, false));
    visorGlass.position.set(0, 0.04 * S, L.visorZ + 0.068 * S);
    barrelPitchPivot.add(visorGlass);

    // ---- 5. Rear Cooling Pack, Louvered Fins & Conduits (Back-3/4 Polish) ----
    const rearPack = markNamedPart(makeMesh('mech_rear_pack', bakeConvexEdgeHighlight(
        makeRoundedBox(0.46 * S, 0.34 * S, 0.20 * S, 0.032 * S, 2, 2.5)
    ), matFrame));
    rearPack.position.set(0, 0.06 * S, -L.headD * 0.52);
    barrelPitchPivot.add(rearPack);

    const rearFinGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`mech_rear_cooling_fin_${f + 1}`, rearFinGeo, matChrome);
        fin.position.set(0, -0.05 * S + f * 0.072 * S, -L.headD * 0.67);
        barrelPitchPivot.add(fin);
    }
    rearFinGeo.dispose();

    for (const sx of [-1, 1]) {
        const cablePts = [
            [sx * 0.16 * S, -0.08 * S, -L.headD * 0.52],
            [sx * 0.22 * S, -0.15 * S, -L.headD * 0.40],
            [sx * 0.18 * S, -0.16 * S, -L.headD * 0.22]
        ];
        const cable = makeMesh(`mech_rear_conduit_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(cablePts, 0.022 * S, 10, 8), matBase);
        barrelPitchPivot.add(cable);
    }

    // ---- 6. Coupled Hydraulic Neck Actuators (Turret Yaw -> Head Pitch) ----
    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `mech_neck_piston_${sx > 0 ? 'l' : 'r'}`,
            turretYawPivot, [sx * L.pistonX, L.pistonBotY, L.pistonZ],
            barrelPitchPivot, [sx * L.pistonX, L.pistonTopLocalY, L.pistonZ],
            [0.022 * S, 0.013 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.014 * S }
        );
    }

    // ---- 7. Side Ear Sensor Pods & Asymmetric Left Blade Antenna Mast ----
    const earPodGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rEarPod, -0.05 * S], [L.rEarPod, 0.045 * S],
        [L.rEarPod * 0.82, 0.068 * S], [0, 0.068 * S]
    ], 16);
    const earPodL = markNamedPart(makeMesh('mech_ear_pod_l', earPodGeo, matFrame));
    earPodL.rotation.z = -Math.PI * 0.5;
    earPodL.position.set(L.headW * 0.49, 0.07 * S, -0.02 * S);
    barrelPitchPivot.add(earPodL);

    const earPodR = markNamedPart(makeMesh('mech_ear_pod_r', earPodGeo, matFrame));
    earPodR.rotation.z = Math.PI * 0.5;
    earPodR.position.set(-L.headW * 0.49, 0.07 * S, -0.02 * S);
    barrelPitchPivot.add(earPodR);
    earPodGeo.dispose();

    const antBase = makeMesh('mech_antenna_mount', makeRoundedBox(0.08 * S, 0.11 * S, 0.11 * S, 0.016 * S, 1, 2.5), matArmor);
    antBase.position.set(L.headW * 0.54, 0.14 * S, -0.06 * S);
    barrelPitchPivot.add(antBase);

    const bladePts = [
        [0, 0], [0.075 * S, 0], [0.042 * S, L.antH * 0.58],
        [0.018 * S, L.antH], [-0.022 * S, L.antH * 0.94], [-0.036 * S, L.antH * 0.42]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
    const antBlade = markNamedPart(makeMesh('mech_antenna_blade_l', bladeGeo, matArmor));
    antBlade.position.set(L.headW * 0.54, 0.18 * S, -0.06 * S);
    antBlade.rotation.x = -0.18;
    barrelPitchPivot.add(antBlade);
    bladeGeo.dispose();

    const whipPts = [
        [L.headW * 0.56, 0.18 * S, -0.09 * S],
        [L.headW * 0.57, 0.18 * S + L.antH * 0.60, -0.16 * S],
        [L.headW * 0.58, 0.18 * S + L.antH * 1.12, -0.23 * S]
    ];
    barrelPitchPivot.add(markNamedPart(makeMesh('mech_antenna_whip_l', makeTaperedTube(whipPts, [0.016 * S, 0.010 * S, 0.005 * S], 10, 8), matChrome)));

    const antTip = makeMesh('mech_antenna_beacon_tip', new THREE.SphereGeometry(0.022 * S, 10, 8), matCore, false);
    antTip.position.set(L.headW * 0.58, 0.18 * S + L.antH * 1.12, -0.23 * S);
    barrelPitchPivot.add(antTip);

    // ---- 8. Optional Forehead V-Fin Command Crest ----
    if (hasVFinCrest) {
        const vHub = markNamedPart(makeMesh('mech_vfin_center_hub', bakeConvexEdgeHighlight(
            makeRoundedBox(0.11 * S, 0.12 * S, 0.08 * S, 0.014 * S, 1, 2.5)
        ), matFrame));
        vHub.position.set(0, 0.24 * S, L.visorZ + 0.03 * S);
        barrelPitchPivot.add(vHub);

        const vGem = makeMesh('mech_vfin_sensor_gem', makeRoundedBox(0.044 * S, 0.056 * S, 0.032 * S, 0.008 * S, 1, 2.4), matCore, false);
        vGem.position.set(0, 0.24 * S, L.visorZ + 0.068 * S);
        barrelPitchPivot.add(vGem);

        const finSpan = 0.34 * S * (0.85 + 0.15 * antennaHeight);
        const vFinPts = [
            [0, -0.022 * S], [finSpan * 0.55, 0.075 * S], [finSpan, 0.19 * S],
            [finSpan * 0.92, 0.225 * S], [finSpan * 0.42, 0.125 * S], [0, 0.032 * S]
        ];
        for (const sx of [-1, 1]) {
            const pts = sx > 0 ? vFinPts : vFinPts.map(([x, y]) => [-x, y]);
            const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
            const vFin = markNamedPart(makeMesh(`mech_vfin_blade_${sx > 0 ? 'l' : 'r'}`, vGeo, matChrome));
            vFin.position.set(sx * 0.03 * S, 0.23 * S, L.visorZ + 0.035 * S);
            vFin.rotation.y = -sx * 0.24;
            barrelPitchPivot.add(vFin);
            vGeo.dispose();
        }
    }

    // ---- 9. Optional Right-Side Rotating Parabolic Radar Dish ----
    if (hasSideRadar) {
        const boomPts = [
            [-L.headW * 0.48, 0.09 * S, -0.04 * S],
            [-L.radarX, 0.11 * S, -0.05 * S],
            [-L.radarX, L.radarY + 0.04 * S, L.radarZ]
        ];
        barrelPitchPivot.add(makeMesh('mech_radar_arm_r', makeTaperedTube(boomPts, 0.026 * S, 10, 8), matFrame));

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', barrelPitchPivot, [-L.radarX, L.radarY + 0.05 * S, L.radarZ], {
            role: 'radar_scanner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const dishHub = makeMesh('mech_radar_hub', makeLatheProfile([
            [0, -0.03 * S], [0.055 * S, -0.03 * S], [0.055 * S, 0.05 * S], [0, 0.05 * S]
        ], 12), matRotor);
        rotorPivot.add(dishHub);

        const dishGeo = makeLatheProfile([
            [0, 0.03 * S], [L.rDish * 0.55, 0.055 * S], [L.rDish, 0.13 * S],
            [L.rDish * 0.96, 0.145 * S], [L.rDish * 0.52, 0.075 * S], [0, 0.05 * S]
        ], 18);
        const dishMesh = markNamedPart(makeMesh('mech_radar_dish', dishGeo, matRotor));
        dishMesh.position.set(0, 0.03 * S, 0);
        dishMesh.rotation.x = 0.48;
        rotorPivot.add(dishMesh);
        dishGeo.dispose();

        const feedGeo = makeLatheProfile([
            [0, 0.04 * S], [0.018 * S, 0.04 * S], [0.010 * S, 0.17 * S], [0, 0.17 * S]
        ], 10);
        const feedMesh = makeMesh('mech_radar_feed_horn', feedGeo, matChrome);
        feedMesh.position.set(0, 0.03 * S, 0);
        feedMesh.rotation.x = 0.48;
        rotorPivot.add(feedMesh);
        feedGeo.dispose();

        const feedTip = makeMesh('mech_radar_emitter_tip', new THREE.SphereGeometry(0.018 * S, 8, 8), matCore, false);
        feedTip.position.set(0, 0.03 * S + Math.cos(0.48) * 0.17 * S, Math.sin(0.48) * 0.17 * S);
        rotorPivot.add(feedTip);
    }

    // ---- 10. Crisp 512px Stencil & Circular Telemetry Decals ----
    const matStencil = makeCanvasDecal('mat_mech_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SN-09', w * 0.5, h * 0.46, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('RECON ARRAY', w * 0.5, h * 0.74, w - 80);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('mech_rear_unit_stencil', rearPack, matStencil, [0.34 * S, 0.17 * S], {
        face: '-z', offsetUV: [0, 0.05 * S], surfaceOffset: 0.005 * S, parent: barrelPitchPivot
    });

    const matDial = makeCanvasDecal('mat_mech_telemetry_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.20, h * 0.5); ctx2d.lineTo(w * 0.80, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.20); ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('mech_ear_telemetry_dial', earPodL, matDial, [L.rEarPod * 1.48, L.rEarPod * 1.48], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: barrelPitchPivot
    });

    // ---- 11. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0.04 * S, L.visorZ + 0.11 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(basePlinth, { name: 'col_sensor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(headCranium, { name: 'col_sensor_head', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}