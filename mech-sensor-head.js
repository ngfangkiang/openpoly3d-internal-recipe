// Asset: mech_sensor_head | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (yaw + pitch + core_pivot + hydraulic look_at_pair)
// Sculpted vinyl-mecha armored sensor head with swappable Mono-Eye / Tri-Visor optics and asymmetric comms array.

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
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'sensor_turret', 'pipe_ports'],
    sceneTags: ['mech', 'sensor', 'head', 'optic', 'radar', 'mecha', 'turret', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_titanium', options: ['tactical_titanium', 'interceptor_crimson', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        opticMode: { type: 'select', group: 'structure', default: 'tri_visor', options: ['tri_visor', 'mono_eye'] },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        neckYawDeg: { type: 'number', group: 'state', default: 0, min: -45, max: 45, step: 5 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Tri-Visor Recon', values: { colorway: 'tactical_titanium', accentColor: '', opticMode: 'tri_visor', hasCommsArray: true, neckYawDeg: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stealth Mono-Eye', values: { colorway: 'stealth_obsidian', accentColor: '', opticMode: 'mono_eye', hasCommsArray: false, neckYawDeg: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Crimson Command', values: { colorway: 'interceptor_crimson', accentColor: '', opticMode: 'tri_visor', hasCommsArray: true, neckYawDeg: 15, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Active Mono-Eye', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', opticMode: 'mono_eye', hasCommsArray: true, neckYawDeg: -10, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Crimson Interceptor', values: { colorway: 'interceptor_crimson', accentColor: '#FF9E2C', opticMode: 'tri_visor', hasCommsArray: false, neckYawDeg: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_shoulder_radar_pod', 'mech_articulated_manipulator_arm', 'mech_reactor_backpack_core', 'mech_armored_chest_cockpit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_titanium', 'interceptor_crimson', 'stealth_obsidian'], 'tactical_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const opticMode = pick(options.opticMode, ['tri_visor', 'mono_eye'], 'tri_visor');
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const neckYawDeg = clamp(options.neckYawDeg, -45, 45, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, opticMode, hasCommsArray, neckYawDeg, nightMode, scale: S });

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
        tactical_titanium: { armor: '#DCE4EC', armorAlt: '#9AA8B8', frame: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#23272F', glow: '#00E5FF' },
        interceptor_crimson: { armor: '#C93B4B', armorAlt: '#E6D8C5', frame: '#323842', metal: '#C2CDD8', brass: '#D4A24C', rubber: '#22252C', glow: '#FF9E2C' },
        stealth_obsidian: { armor: '#38404C', armorAlt: '#525964', frame: '#252A33', metal: '#9AA6B5', brass: '#C49A45', rubber: '#1B1E24', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        baseW: 0.96 * S,
        baseH: 0.14 * S,
        baseD: 0.92 * S,
        gasketH: 0.04 * S,
        collarH: 0.14 * S,
        slewY: 0.34 * S,
        rSlew: 0.31 * S,
        pitchLocalY: 0.25 * S,
        headW: 0.78 * S,
        headH: 0.62 * S,
        headD: 0.86 * S,
        rLens: 0.115 * S,
        rEar: 0.14 * S,
        rRadar: 0.13 * S,
        rBolt: 0.026 * S
    });

    const matArmor = makeMat('mat_msh_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.34, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matArmorAlt = makeMat('mat_msh_armor_alt', 'secondary_trim', {
        color: pal.armorAlt, roughness: 0.40, metalness: 0.28, hdrMetalness: 0.56,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_msh_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_msh_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_msh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotaryY = makeMat('mat_msh_rotary_y', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_msh_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matLensDark = makeMat('mat_msh_lens_dark', 'glass_clear', {
        color: '#121822', roughness: 0.12, metalness: 0.32
    });
    const matVisorGlass = makeMat('mat_msh_visor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_msh_optic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_msh_armor) matByName.mat_msh_armor.color.set(p.armor);
        if (matByName.mat_msh_armor_alt) matByName.mat_msh_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_msh_frame) matByName.mat_msh_frame.color.set(p.frame);
        if (matByName.mat_msh_metal) matByName.mat_msh_metal.color.set(p.metal);
        if (matByName.mat_msh_rotary_y) matByName.mat_msh_rotary_y.color.set(p.metal);
        if (matByName.mat_msh_brass) matByName.mat_msh_brass.color.set(p.brass);
        if (matByName.mat_msh_rubber) matByName.mat_msh_rubber.color.set(p.rubber);
        if (matByName.mat_msh_optic_glow) {
            matByName.mat_msh_optic_glow.color.set(g);
            setDayEmissive(matByName.mat_msh_optic_glow, g, 0.45);
            setNightEmissive(matByName.mat_msh_optic_glow, g, 1.65);
        }
    });

    // ---- 1. Static Mounting Plinth, Gasket, Conduit Ports & Neck Collar ----
    const basePlinth = markNamedPart(makeMesh(
        'msh_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.55)),
        matFrame
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const rubberPad = makeMesh(
        'msh_base_gasket',
        makeRoundedBox(L.baseW * 0.86, L.gasketH, L.baseD * 0.84, 0.014 * S, 2, 2.4),
        matRubber
    );
    rubberPad.position.set(0, L.baseH + L.gasketH * 0.45, 0);
    animGroup.add(rubberPad);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.36 * S, 0.045 * S], [0.32 * S, 0.075 * S],
        [0.32 * S, L.collarH], [0.27 * S, L.collarH + 0.025 * S], [0, L.collarH + 0.025 * S]
    ], 20);
    const neckCollar = markNamedPart(makeMesh('msh_neck_collar', bakeConvexEdgeHighlight(collarGeo), matArmorAlt));
    neckCollar.position.set(0, L.baseH + L.gasketH * 0.8, 0);
    animGroup.add(neckCollar);
    collarGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.25, 0], [L.rBolt * 1.25, 0.022 * S],
        [L.rBolt * 0.9, 0.036 * S], [0, 0.036 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`msh_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH - 0.004 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.028 * S], [0.052 * S, 0.028 * S],
        [0.052 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`msh_conduit_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.48), L.baseH * 0.52, -0.06 * S);
        animGroup.add(port);
    }
    portFlangeGeo.dispose();

    // ---- 2. Yaw Turntable (Zeroed Rest Pose + Offset Sink for neckYawDeg) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const yawOffset = makeOffsetGroup(turretYawPivot, 'turret_yaw_offset', {
        rot: [0, THREE.MathUtils.degToRad(neckYawDeg), 0]
    });

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlew, L.rSlew * 0.86, 0.48),
        0.058 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('msh_slew_ring_gear', slewGearGeo, matRotaryY));
    slewGear.position.set(0, 0, 0);
    yawOffset.add(slewGear);
    slewGearGeo.dispose();

    const neckDrumGeo = makeLatheProfile([
        [0, -0.02 * S], [0.22 * S, -0.02 * S], [0.22 * S, 0.10 * S],
        [0.18 * S, 0.14 * S], [0, 0.14 * S]
    ], 16);
    const neckDrum = makeMesh('msh_neck_drum', neckDrumGeo, matFrame);
    neckDrum.position.set(0, 0.02 * S, 0);
    yawOffset.add(neckDrum);
    neckDrumGeo.dispose();

    const yokeCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.25 * S, 0.19 * S, 0.015 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`msh_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, yokeCheekGeo, matMetal);
        cheek.position.set(sgn * 0.185 * S, L.pitchLocalY * 0.56, -0.01 * S);
        yawOffset.add(cheek);
    }
    yokeCheekGeo.dispose();

    const trunnionAxleGeo = makeLatheProfile([
        [0, -0.23 * S], [0.052 * S, -0.23 * S], [0.052 * S, 0.23 * S], [0, 0.23 * S]
    ], 12);
    trunnionAxleGeo.rotateZ(Math.PI * 0.5);
    const trunnionAxle = makeMesh('msh_trunnion_axle', trunnionAxleGeo, matBrass);
    trunnionAxle.position.set(0, L.pitchLocalY, 0);
    yawOffset.add(trunnionAxle);
    trunnionAxleGeo.dispose();

    // ---- 3. Pitching Armored Mech Sensor Head ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawOffset, [0, L.pitchLocalY, 0], {
        role: 'sensor_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 18] }
    }));

    // Articulated hydraulic neck dampers bridging yawOffset -> pitchPivot
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `msh_neck_piston_${sgn > 0 ? 'l' : 'r'}`,
            yawOffset, [sgn * 0.16 * S, 0.05 * S, -0.17 * S],
            pitchPivot, [sgn * 0.17 * S, 0.04 * S, -0.24 * S],
            [0.022 * S, 0.013 * S],
            { cylinder: matFrame, rod: matMetal },
            { embed: 0.015 * S, maxStrokeRatio: 1.35 }
        );
    }

    // Inner chassis core
    const headCore = markNamedPart(makeMesh(
        'msh_head_inner_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, L.headH * 0.78, L.headD * 0.84, 0.032 * S, 2, 2.5)),
        matFrame
    ));
    headCore.position.set(0, 0.22 * S, -0.02 * S);
    pitchPivot.add(headCore);

    // Sculpted upper helmet cowl & swept brow hood
    const crownDome = markNamedPart(makeMesh(
        'msh_crown_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.92, 0.24 * S, L.headD * 0.94, 0.055 * S, 2, L.smooth, 0.88)),
        matArmor
    ));
    crownDome.position.set(0, 0.43 * S, -0.01 * S);
    pitchPivot.add(crownDome);

    const browVisorHood = markNamedPart(makeMesh(
        'msh_brow_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.88, 0.11 * S, 0.28 * S, 0.026 * S, 2, 2.5, 0.92)),
        matArmor
    ));
    browVisorHood.position.set(0, 0.37 * S, 0.35 * S);
    browVisorHood.rotation.x = 0.18;
    pitchPivot.add(browVisorHood);

    // Dorsal crown spine crest (top-down focal detail)
    const crestPts = [
        [-0.36 * S, 0], [0.34 * S, 0], [0.40 * S, 0.055 * S],
        [0.16 * S, 0.105 * S], [-0.26 * S, 0.092 * S], [-0.39 * S, 0.045 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.15 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    const dorsalCrest = markNamedPart(makeMesh('msh_dorsal_crest', crestGeo, matArmorAlt));
    dorsalCrest.position.set(0, 0.53 * S, -0.02 * S);
    pitchPivot.add(dorsalCrest);
    crestGeo.dispose();

    const crownBeaconBase = makeMesh(
        'msh_crown_beacon_base',
        makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.028 * S], [0, 0.028 * S]], 10),
        matFrame
    );
    crownBeaconBase.position.set(0, 0.625 * S, -0.18 * S);
    const crownBeacon = makeMesh('msh_crown_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
    crownBeacon.position.set(0, 0.658 * S, -0.18 * S);
    pitchPivot.add(crownBeaconBase, crownBeacon);

    // Cheek armor plates & lower chin jaw guard
    const cheekArmorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.68 * S, 0.024 * S, 2, 2.45, 0.94));
    for (const sgn of [-1, 1]) {
        const cheekArmor = markNamedPart(makeMesh(`msh_cheek_armor_${sgn > 0 ? 'l' : 'r'}`, cheekArmorGeo, matArmor));
        cheekArmor.position.set(sgn * (L.headW * 0.44), 0.19 * S, 0.01 * S);
        cheekArmor.rotation.z = -sgn * 0.08;
        pitchPivot.add(cheekArmor);
    }
    cheekArmorGeo.dispose();

    const chinGuard = markNamedPart(makeMesh(
        'msh_chin_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.66, 0.14 * S, 0.28 * S, 0.024 * S, 2, 2.5, 0.88)),
        matArmorAlt
    ));
    chinGuard.position.set(0, 0.03 * S, 0.28 * S);
    chinGuard.rotation.x = -0.12;
    pitchPivot.add(chinGuard);

    const chinVentGeo = makeRoundedBox(0.24 * S, 0.016 * S, 0.04 * S, 0.004 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`msh_chin_vent_${i + 1}`, chinVentGeo, matFrame);
        slat.position.set(0, -0.005 * S + i * 0.032 * S, 0.415 * S);
        pitchPivot.add(slat);
    }
    chinVentGeo.dispose();

    // Front recessed optical visor bay (true physical cavity)
    const visorBay = markNamedPart(makeMesh(
        'msh_front_visor_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.headW * 0.72, 0.24 * S, 0.18 * S, 0.036 * S, 0.11 * S, 0.012 * S, { upAxis: '+z' })),
        matFrame
    ));
    visorBay.position.set(0, 0.23 * S, 0.34 * S);
    pitchPivot.add(visorBay);

    // ---- 4. Core Optic Unit (core_pivot) — Swappable Tri-Visor vs Mono-Eye ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pitchPivot, [0, 0.23 * S, 0.36 * S], {
        role: 'energy_core', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-12, 12], y: [-24, 24] }
    }));

    if (opticMode === 'mono_eye') {
        const trackRail = makeMesh(
            'msh_mono_track_rail',
            makeRoundedBox(L.headW * 0.56, 0.036 * S, 0.04 * S, 0.008 * S, 1, 2.5),
            matMetal
        );
        trackRail.position.set(0, 0, -0.025 * S);
        corePivot.add(trackRail);

        const barrelGeo = makeLatheProfile([
            [0, -0.03 * S], [L.rLens * 1.05, -0.03 * S], [L.rLens * 1.05, 0.035 * S],
            [L.rLens * 0.90, 0.068 * S], [L.rLens * 0.72, 0.068 * S], [L.rLens * 0.72, 0.032 * S], [0, 0.032 * S]
        ], 20);
        barrelGeo.rotateX(Math.PI * 0.5);
        const monoBarrel = markNamedPart(makeMesh('msh_mono_lens_barrel', bakeConvexEdgeHighlight(barrelGeo), matMetal));
        corePivot.add(monoBarrel);
        barrelGeo.dispose();

        const baffle = makeMesh('msh_mono_baffle', new THREE.CylinderGeometry(L.rLens * 0.72, L.rLens * 0.72, 0.022 * S, 16), matLensDark);
        baffle.rotation.x = Math.PI * 0.5;
        baffle.position.set(0, 0, 0.035 * S);
        corePivot.add(baffle);

        const monoIris = markNamedPart(makeMesh('msh_mono_eye_core', new THREE.SphereGeometry(L.rLens * 0.54, 16, 12), matGlow, false));
        monoIris.scale.set(1, 1, 0.55);
        monoIris.position.set(0, 0, 0.048 * S);
        corePivot.add(monoIris);

        const bezelRing = makeMesh('msh_mono_brass_ring', new THREE.TorusGeometry(L.rLens * 0.94, 0.012 * S, 8, 20), matBrass);
        bezelRing.position.set(0, 0, 0.056 * S);
        corePivot.add(bezelRing);
    } else {
        const centerBarrelGeo = makeLatheProfile([
            [0, -0.03 * S], [L.rLens * 0.78, -0.03 * S], [L.rLens * 0.78, 0.042 * S],
            [L.rLens * 0.64, 0.062 * S], [0, 0.062 * S]
        ], 16);
        centerBarrelGeo.rotateX(Math.PI * 0.5);
        const centerOptic = markNamedPart(makeMesh('msh_tri_center_barrel', bakeConvexEdgeHighlight(centerBarrelGeo), matMetal));
        corePivot.add(centerOptic);
        centerBarrelGeo.dispose();

        const centerGlow = markNamedPart(makeMesh('msh_tri_center_core', new THREE.SphereGeometry(L.rLens * 0.44, 14, 10), matGlow, false));
        centerGlow.scale.set(1, 1, 0.48);
        centerGlow.position.set(0, 0, 0.056 * S);
        corePivot.add(centerGlow);

        const auxPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.088 * S, 0.085 * S, 0.016 * S, 2, 2.5));
        const auxLensGeo = makeRoundedBox(0.082 * S, 0.044 * S, 0.022 * S, 0.008 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const auxPod = makeMesh(`msh_tri_aux_pod_${sgn > 0 ? 'l' : 'r'}`, auxPodGeo, matMetal);
            auxPod.position.set(sgn * 0.165 * S, 0.004 * S, 0.01 * S);
            auxPod.rotation.y = sgn * 0.16;
            corePivot.add(auxPod);

            const auxGlow = makeMesh(`msh_tri_aux_glow_${sgn > 0 ? 'l' : 'r'}`, auxLensGeo, matGlow, false);
            auxGlow.position.set(sgn * 0.168 * S, 0.004 * S, 0.048 * S);
            auxGlow.rotation.y = sgn * 0.16;
            corePivot.add(auxGlow);
        }
        auxPodGeo.dispose();
        auxLensGeo.dispose();
    }

    // Protective outer visor glass pane
    const visorGlass = markNamedPart(makeMesh(
        'msh_front_visor_glass',
        makeRoundedBox(L.headW * 0.62, 0.17 * S, 0.016 * S, 0.006 * S, 1, 2.4),
        matVisorGlass, false
    ));
    visorGlass.position.set(0, 0.23 * S, 0.44 * S);
    pitchPivot.add(visorGlass);

    // ---- 5. Rear Occipital Radiator, Cables & Back-3/4 Polish ----
    const rearHousing = markNamedPart(makeMesh(
        'msh_rear_radiator_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.68, 0.34 * S, 0.22 * S, 0.028 * S, 2, 2.5)),
        matArmorAlt
    ));
    rearHousing.position.set(0, 0.23 * S, -0.37 * S);
    pitchPivot.add(rearHousing);

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`msh_rear_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.12 * S + f * 0.068 * S, -0.475 * S);
        pitchPivot.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cablePts = [
            [sgn * 0.24 * S, 0.14 * S, -0.34 * S],
            [sgn * 0.31 * S, 0.09 * S, -0.26 * S],
            [sgn * 0.29 * S, 0.07 * S, -0.10 * S],
            [sgn * 0.25 * S, 0.09 * S, 0.05 * S]
        ];
        const cable = makeMesh(
            `msh_side_conduit_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube(cablePts, 0.024 * S, 12, 8),
            matRubber
        );
        pitchPivot.add(cable);
    }

    // ---- 6. Ear Hubs & Asymmetric Comms / Radar Array (hasCommsArray toggle) ----
    const earHubGeo = makeLatheProfile([
        [0, 0], [L.rEar, 0], [L.rEar, 0.045 * S], [L.rEar * 0.82, 0.078 * S], [0, 0.078 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const earHub = markNamedPart(makeMesh(`msh_ear_hub_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(earHubGeo), matMetal));
        earHub.rotation.z = -sgn * Math.PI * 0.5;
        earHub.position.set(sgn * (L.headW * 0.47), 0.26 * S, -0.04 * S);
        pitchPivot.add(earHub);
    }
    earHubGeo.dispose();

    if (hasCommsArray) {
        // Left-side (+X) asymmetric blade antenna & whip mast
        const bladePts = [[0, 0], [0.09 * S, 0], [0.055 * S, 0.44 * S], [0.015 * S, 0.46 * S], [-0.02 * S, 0.12 * S]];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
        const commsBlade = markNamedPart(makeMesh('msh_comms_blade_l', bladeGeo, matArmor));
        commsBlade.position.set(L.headW * 0.54, 0.28 * S, -0.06 * S);
        commsBlade.rotation.z = -0.14;
        pitchPivot.add(commsBlade);
        bladeGeo.dispose();

        const whipPts = [
            [L.headW * 0.55, 0.34 * S, -0.10 * S],
            [L.headW * 0.59, 0.62 * S, -0.15 * S],
            [L.headW * 0.61, 0.88 * S, -0.19 * S]
        ];
        const whipMast = makeMesh('msh_comms_whip_l', makeTaperedTube(whipPts, [0.016 * S, 0.010 * S, 0.006 * S], 8, 8), matMetal);
        pitchPivot.add(whipMast);

        const whipStrobe = makeMesh('msh_comms_strobe_l', new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
        whipStrobe.position.set(L.headW * 0.61, 0.885 * S, -0.19 * S);
        pitchPivot.add(whipStrobe);

        // Right-side (-X) asymmetric side-mounted rotary LIDAR scanner pod
        const radarPod = markNamedPart(makeMesh(
            'msh_lidar_pod_r',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.24 * S, 0.024 * S, 2, 2.45)),
            matArmorAlt
        ));
        radarPod.position.set(-L.headW * 0.54, 0.29 * S, -0.02 * S);
        pitchPivot.add(radarPod);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', pitchPivot, [-L.headW * 0.54, 0.42 * S, -0.02 * S], {
            role: 'radar_scanner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const scannerBar = makeMesh(
            'msh_radar_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.rRadar * 1.9, 0.048 * S, 0.056 * S, 0.012 * S, 2, 2.5)),
            matRotaryY
        );
        const scannerStem = makeMesh(
            'msh_radar_stem',
            makeLatheProfile([[0, -0.05 * S], [0.028 * S, -0.05 * S], [0.028 * S, 0.025 * S], [0, 0.025 * S]], 10),
            matFrame
        );
        rotorPivot.add(scannerStem, scannerBar);

        // Dorsal-left laser rangefinder micro-pod
        const rangePod = makeMesh(
            'msh_rangefinder_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.10 * S, 0.20 * S, 0.018 * S, 2, 2.5)),
            matFrame
        );
        rangePod.position.set(0.19 * S, 0.55 * S, 0.14 * S);
        const rangeAperture = makeMesh('msh_rangefinder_lens', new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.024 * S, 12), matGlow, false);
        rangeAperture.rotation.x = Math.PI * 0.5;
        rangeAperture.position.set(0.19 * S, 0.55 * S, 0.24 * S);
        pitchPivot.add(rangePod, rangeAperture);
    } else {
        const capBoltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.032 * S], [0, 0.032 * S]], 10);
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`msh_ear_cap_${sgn > 0 ? 'l' : 'r'}`, capBoltGeo, matBrass);
            cap.rotation.z = -sgn * Math.PI * 0.5;
            cap.position.set(sgn * (L.headW * 0.545), 0.26 * S, -0.04 * S);
            pitchPivot.add(cap);
        }
        capBoltGeo.dispose();
    }

    // ---- 7. Precision Decals (Unit Stencil + Circular Diagnostic Gauge) ----
    const matStencil = makeCanvasDecal('mat_msh_unit_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(10, 22, w - 20, h - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(18, 30, 18, h - 60);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('MK-IV // OPTIC', 50, 92, w - 72);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('SENSOR UNIT 09', 50, 140, w - 72);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });

    mountSurfaceDecal('msh_brow_stencil', crownDome, matStencil, [0.30 * S, 0.11 * S], {
        face: '+y', offsetUV: [0, -0.14 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: pitchPivot
    });

    const matDial = makeCanvasDecal('mat_msh_diag_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, -Math.PI * 0.75, Math.PI * 0.25); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OK', w * 0.5, h * 0.56, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });

    const diagBezel = makeMesh(
        'msh_diag_bezel',
        makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.022 * S], [0, 0.022 * S]], 16),
        matBrass
    );
    diagBezel.rotation.x = -Math.PI * 0.5;
    diagBezel.position.set(-0.20 * S, 0.34 * S, -0.47 * S);
    pitchPivot.add(diagBezel);

    mountSurfaceDecal('msh_rear_diag_dial', diagBezel, matDial, [0.135 * S, 0.135 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: pitchPivot
    });

    // ---- 8. Hardware Interface Sockets & Colliders ----
    addSocket('turret_muzzle', pitchPivot, [0, 0.23 * S, 0.46 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_rail', pitchPivot, [0, 0.64 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-L.baseW * 0.56, L.baseH * 0.52, -0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.56, L.baseH * 0.52, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, neckCollar], { name: 'col_sensor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([headCore, crownDome, chinGuard, rearHousing], { name: 'col_sensor_head', type: 'box', parentNode: pitchPivot, layer: 'mechanism' });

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