// Asset: scifi_reactor_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Blueprint: Octagonal composite plinth -> glass plasma chamber + radial pylons -> counter-rotating gyro rings & suspended core + asymmetric telemetry console & coolant tank.

export const meta = {
    id: 'scifi_reactor_core',
    name: 'Sci-Fi Reactor Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['reactor', 'core', 'scifi', 'space', 'fusion', 'plasma', 'machinery', 'generator'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'hazard_cobalt', 'crimson_fusion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Fusion Core', values: { colorway: 'orbital_titanium', accentColor: '', pylonCount: 4, hasGyroRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Pylon Cell', values: { colorway: 'hazard_cobalt', accentColor: '', pylonCount: 3, hasGyroRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Pylon Reactor', values: { colorway: 'crimson_fusion', accentColor: '', pylonCount: 6, hasGyroRings: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Overdrive Core', values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', pylonCount: 4, hasGyroRings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open 5-Pylon Chamber', values: { colorway: 'hazard_cobalt', accentColor: '#FF9E2C', pylonCount: 5, hasGyroRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scifi_coolant_manifold', 'scifi_plasma_conduit_pipe', 'scifi_telemetry_console', 'scifi_cryo_capacitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'hazard_cobalt', 'crimson_fusion'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasGyroRings, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_titanium: { armor: '#C8D2DC', frame: '#3A424E', metal: '#B8C4D0', brass: '#D4A24C', base: '#262B33', glow: '#00E5FF' },
        hazard_cobalt: { armor: '#2F6FD6', frame: '#2E3440', metal: '#C2CDD8', brass: '#E0A83E', base: '#232830', glow: '#FF9E2C' },
        crimson_fusion: { armor: '#B83B48', frame: '#32363F', metal: '#B5C0CC', brass: '#D4A24C', base: '#24262C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        hasGyroRings,
        rBase: 0.86 * S,
        baseH: 0.22 * S,
        rLowerCollar: 0.66 * S,
        collarH: 0.14 * S,
        chamberBotY: 0.36 * S,
        chamberH: 1.18 * S,
        coreY: 0.95 * S,
        chamberTopY: 1.54 * S,
        rGlass: 0.52 * S,
        rPylonOrbit: 0.63 * S,
        rCore: 0.19 * S,
        rRingInner: 0.31 * S,
        rRingOuter: 0.43 * S,
        rTopCap: 0.68 * S,
        topDomeH: 0.34 * S,
        portY: 0.29 * S,
        portX: 0.84 * S,
        consoleX: -0.68 * S,
        consoleZ: 0.62 * S,
        tankX: 0.64 * S,
        tankZ: -0.58 * S
    });

    const matBase = makeMat('mat_reactor_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_reactor_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_reactor_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.52, metalness: 0.36, hdrMetalness: 0.72, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_reactor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_reactor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorY = makeMat('mat_reactor_rotor_y', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRingX = makeMat('mat_reactor_ring_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_reactor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matCoreGlow = makeMat('mat_reactor_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reactor_armor) matByName.mat_reactor_armor.color.set(p.armor);
        if (matByName.mat_reactor_frame) matByName.mat_reactor_frame.color.set(p.frame);
        if (matByName.mat_reactor_metal) matByName.mat_reactor_metal.color.set(p.metal);
        if (matByName.mat_reactor_brass) matByName.mat_reactor_brass.color.set(p.brass);
        if (matByName.mat_reactor_rotor_y) matByName.mat_reactor_rotor_y.color.set(p.metal);
        if (matByName.mat_reactor_ring_x) matByName.mat_reactor_ring_x.color.set(p.brass);
        if (matByName.mat_reactor_base) matByName.mat_reactor_base.color.set(p.base);
        if (matByName.mat_reactor_core_glow) {
            matByName.mat_reactor_core_glow.color.set(g);
            setDayEmissive(matByName.mat_reactor_core_glow, g, 0.45);
            setNightEmissive(matByName.mat_reactor_core_glow, g, 1.65);
        }
    });

    // --- 1. Primary Base Plinth & Containment Collars ---
    const baseGroup = makeGroup('reactor_base_group');
    animGroup.add(baseGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.58],
        [L.rBase * 0.92, L.baseH], [0, L.baseH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('reactor_base_plinth', plinthGeo, matBase));
    baseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.015 * S], [L.rLowerCollar + 0.08 * S, L.baseH - 0.015 * S],
        [L.rLowerCollar + 0.06 * S, L.baseH + L.collarH * 0.55],
        [L.rLowerCollar, L.chamberBotY + 0.01 * S], [0, L.chamberBotY + 0.01 * S]
    ], 20));
    const lowerCollar = markNamedPart(makeMesh('reactor_lower_collar', lowerCollarGeo, matArmor));
    baseGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bolt = makeMesh(`reactor_base_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(ang) * (L.rBase * 0.87), L.baseH + 0.012 * S, Math.sin(ang) * (L.rBase * 0.87));
        bolt.rotation.y = -ang;
        baseGroup.add(bolt);
    }
    boltGeo.dispose();

    // Side coolant/power pipe ports (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S],
        [0.125 * S, 0.045 * S], [0.125 * S, 0.20 * S],
        [0.155 * S, 0.20 * S], [0.155 * S, 0.24 * S], [0, 0.24 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`reactor_pipe_port_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.portX - 0.24 * S), L.portY, 0);
        baseGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // --- 2. Central Chamber Glass, Upper Crown & Radial Containment Pylons ---
    const columnGroup = makeGroup('reactor_column_group');
    animGroup.add(columnGroup);

    const glassGeo = new THREE.CylinderGeometry(L.rGlass, L.rGlass, L.chamberH + 0.02 * S, 24, 1, true);
    const glassMesh = markNamedPart(makeMesh('reactor_containment_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.coreY, 0);
    columnGroup.add(glassMesh);
    glassGeo.dispose();

    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberTopY - 0.02 * S], [L.rTopCap, L.chamberTopY - 0.02 * S],
        [L.rTopCap, L.chamberTopY + 0.10 * S],
        [L.rTopCap * 0.86, L.chamberTopY + 0.18 * S],
        [L.rTopCap * 0.62, L.chamberTopY + L.topDomeH],
        [0, L.chamberTopY + L.topDomeH]
    ], 20));
    const upperCollar = markNamedPart(makeMesh('reactor_upper_crown', upperCollarGeo, matArmor));
    columnGroup.add(upperCollar);
    upperCollarGeo.dispose();

    const capRingGeo = makeLatheProfile([
        [0, L.chamberTopY + L.topDomeH - 0.02 * S],
        [0.34 * S, L.chamberTopY + L.topDomeH - 0.02 * S],
        [0.36 * S, L.chamberTopY + L.topDomeH + 0.05 * S],
        [0.24 * S, L.chamberTopY + L.topDomeH + 0.10 * S],
        [0, L.chamberTopY + L.topDomeH + 0.10 * S]
    ], 16);
    const topCapMesh = markNamedPart(makeMesh('reactor_crown_collector', capRingGeo, matFrame));
    columnGroup.add(topCapMesh);
    capRingGeo.dispose();

    const crownBeacon = makeMesh('reactor_crown_emitter', new THREE.CylinderGeometry(0.14 * S, 0.18 * S, 0.05 * S, 16), matCoreGlow, false);
    crownBeacon.position.set(0, L.chamberTopY + L.topDomeH + 0.105 * S, 0);
    columnGroup.add(crownBeacon);

    // Radial containment pylons (proportion knob: pylonCount)
    const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.chamberH + 0.12 * S, 0.18 * S, 0.024 * S, 2, 2.5));
    const pylonShoeGeo = makeRoundedBox(0.20 * S, 0.14 * S, 0.24 * S, 0.022 * S, 1, 2.5);
    const pylonFinGeo = makeRoundedBox(0.04 * S, L.chamberH * 0.62, 0.07 * S, 0.01 * S, 1, 2.5);

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI / 4;
        const px = Math.cos(ang) * L.rPylonOrbit;
        const pz = Math.sin(ang) * L.rPylonOrbit;
        const pylonGrp = makeGroup(`reactor_pylon_${i + 1}`);
        pylonGrp.position.set(px, 0, pz);
        pylonGrp.rotation.y = -ang + Math.PI * 0.5;
        columnGroup.add(pylonGrp);

        const body = makeMesh(`reactor_pylon_spine_${i + 1}`, pylonBodyGeo, matFrame);
        body.position.set(0, L.coreY, 0);
        pylonGrp.add(body);

        const botShoe = makeMesh(`reactor_pylon_foot_${i + 1}`, pylonShoeGeo, matArmor);
        botShoe.position.set(0, L.chamberBotY + 0.02 * S, -0.02 * S);
        pylonGrp.add(botShoe);

        const topShoe = makeMesh(`reactor_pylon_cap_${i + 1}`, pylonShoeGeo, matArmor);
        topShoe.position.set(0, L.chamberTopY - 0.01 * S, -0.02 * S);
        pylonGrp.add(topShoe);

        const fin = makeMesh(`reactor_pylon_rib_${i + 1}`, pylonFinGeo, matBrass);
        fin.position.set(0, L.coreY, 0.105 * S);
        pylonGrp.add(fin);
    }
    pylonBodyGeo.dispose();
    pylonShoeGeo.dispose();
    pylonFinGeo.dispose();

    // Back-3/4 heat exchanger louvers mounted cleanly on the rear upper collar
    const louverGeo = makeRoundedBox(0.42 * S, 0.028 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const louver = makeMesh(`reactor_rear_louver_${k + 1}`, louverGeo, matFrame);
        louver.position.set(0, L.chamberTopY + 0.04 * S + k * 0.055 * S, -(L.rTopCap + 0.02 * S));
        louver.rotation.x = 0.24;
        columnGroup.add(louver);
    }
    louverGeo.dispose();

    // --- 3. Concentric Magnetic Impeller Rotors (`rotor_pivot`) ---
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorDiscGeo = makeLatheProfile([
        [0, -0.03 * S], [0.46 * S, -0.03 * S], [0.46 * S, 0.03 * S],
        [0.34 * S, 0.05 * S], [0, 0.05 * S]
    ], 20);
    const bladeGeo = makeRoundedBox(0.12 * S, 0.06 * S, 0.028 * S, 0.008 * S, 1, 2.5);
    for (const dirY of [-1, 1]) {
        const discY = dirY * (L.chamberH * 0.5 - 0.04 * S);
        const disc = makeMesh(`reactor_rotor_disc_${dirY > 0 ? 'top' : 'bot'}`, rotorDiscGeo, matRotorY);
        disc.position.set(0, discY, 0);
        if (dirY > 0) disc.rotation.x = Math.PI;
        rotorPivot.add(disc);

        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const blade = makeMesh(`reactor_rotor_blade_${dirY > 0 ? 't' : 'b'}_${b + 1}`, bladeGeo, matRotorY);
            blade.position.set(Math.cos(ang) * 0.36 * S, discY - dirY * 0.045 * S, Math.sin(ang) * 0.36 * S);
            blade.rotation.set(0.32 * dirY, -ang, 0);
            rotorPivot.add(blade);
        }
    }
    rotorDiscGeo.dispose();
    bladeGeo.dispose();

    // --- 4. Suspended Plasma Energy Core (`core_pivot`) ---
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const coreOrb = markNamedPart(makeMesh('reactor_plasma_orb', coreGeo, matCoreGlow, false));
    coreOrb.userData.allowFloat = true;
    corePivot.add(coreOrb);
    coreGeo.dispose();

    const poleCapGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.07 * S, 0.055 * S], [0, 0.065 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`reactor_core_pole_${sgn > 0 ? 'top' : 'bot'}`, poleCapGeo, matRotorY);
        cap.position.set(0, sgn * (L.rCore * 0.86), 0);
        if (sgn < 0) cap.rotation.x = Math.PI;
        cap.userData.allowFloat = true;
        corePivot.add(cap);
    }
    poleCapGeo.dispose();

    const shardGeo = makeRoundedBox(0.036 * S, 0.09 * S, 0.024 * S, 0.008 * S, 1, 2.5);
    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2;
        const shard = makeMesh(`reactor_core_stabilizer_${s + 1}`, shardGeo, matRotorY);
        shard.position.set(Math.cos(ang) * (L.rCore + 0.035 * S), 0, Math.sin(ang) * (L.rCore + 0.035 * S));
        shard.rotation.y = -ang;
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // --- 5. Optional Counter-Rotating Magnetic Containment Gyro Rings (`hasGyroRings`) ---
    if (L.hasGyroRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const outerTorusGeo = new THREE.TorusGeometry(L.rRingOuter, 0.024 * S, 10, 28);
        const outerRingMesh = markNamedPart(makeMesh('reactor_gyro_outer_ring', outerTorusGeo, matRotorY));
        outerRingMesh.userData.allowFloat = true;
        ringOuterPivot.add(outerRingMesh);
        outerTorusGeo.dispose();

        const coilGeo = makeRoundedBox(0.055 * S, 0.07 * S, 0.065 * S, 0.012 * S, 1, 2.5);
        for (let c = 0; c < 4; c++) {
            const ang = (c / 4) * Math.PI * 2;
            const coil = makeMesh(`reactor_outer_coil_${c + 1}`, coilGeo, matFrame);
            coil.position.set(Math.cos(ang) * L.rRingOuter, Math.sin(ang) * L.rRingOuter, 0);
            coil.rotation.z = ang;
            coil.userData.allowFloat = true;
            ringOuterPivot.add(coil);
        }

        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: -30, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));

        const innerTorusGeo = new THREE.TorusGeometry(L.rRingInner, 0.020 * S, 10, 24);
        innerTorusGeo.rotateY(Math.PI * 0.5);
        const innerRingMesh = markNamedPart(makeMesh('reactor_gyro_inner_ring', innerTorusGeo, matRingX));
        innerRingMesh.userData.allowFloat = true;
        ringInnerPivot.add(innerRingMesh);
        innerTorusGeo.dispose();

        for (let c = 0; c < 4; c++) {
            const ang = (c / 4) * Math.PI * 2;
            const innerCoil = makeMesh(`reactor_inner_coil_${c + 1}`, coilGeo, matRingX);
            innerCoil.position.set(0, Math.cos(ang) * L.rRingInner, Math.sin(ang) * L.rRingInner);
            innerCoil.rotation.x = -ang;
            innerCoil.scale.set(0.78, 0.78, 0.78);
            innerCoil.userData.allowFloat = true;
            ringInnerPivot.add(innerCoil);
        }
        coilGeo.dispose();
    }

    // --- 6. Hero Asymmetry #1: Front-Right Diagnostic Telemetry Console ---
    const consoleGroup = makeGroup('reactor_console_group');
    consoleGroup.position.set(L.consoleX, 0, L.consoleZ);
    consoleGroup.rotation.y = -Math.PI * 0.22;
    animGroup.add(consoleGroup);

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.84 * S, 0.28 * S, 0.028 * S, 2, 2.5));
    const consolePed = markNamedPart(makeMesh('reactor_console_pedestal', pedGeo, matFrame));
    consolePed.position.set(0, 0.42 * S, 0);
    consoleGroup.add(consolePed);
    pedGeo.dispose();

    const screenBoxGeo = makeRecessedPanel(0.38 * S, 0.30 * S, 0.14 * S, 0.032 * S, 0.026 * S, 0.014 * S, { upAxis: '+z' });
    const consoleHead = markNamedPart(makeMesh('reactor_console_hood', screenBoxGeo, matArmor));
    consoleHead.position.set(0, 0.92 * S, 0.04 * S);
    consoleHead.rotation.x = -0.34;
    consoleGroup.add(consoleHead);
    screenBoxGeo.dispose();

    const matScreen = makeCanvasDecal('mat_reactor_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CORE NOMINAL', 28, 62, w - 56);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let i = 0; i <= 24; i++) {
            const x = 32 + (i / 24) * (w - 64);
            const y = h * 0.52 + Math.sin(i * 0.7) * 28;
            if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(32, h - 68, (w - 64) * 0.78, 26);
    }, {
        width: 512, height: 384, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('reactor_telemetry_screen', consoleHead, matScreen, [0.30 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: consoleHead
    });

    makeStrutBetween('reactor_console_conduit', [L.consoleX * 0.85, 0.26 * S, L.consoleZ * 0.85], [L.consoleX * 0.42, 0.26 * S, L.consoleZ * 0.42], 0.045 * S, matFrame, { embed: 0.04 * S, parent: animGroup });

    // --- 7. Hero Asymmetry #2: Back-Left Coolant Accumulator Tank & Pressure Gauge ---
    const tankGroup = makeGroup('reactor_coolant_group');
    animGroup.add(tankGroup);

    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.015 * S], [0.18 * S, L.baseH - 0.015 * S],
        [0.19 * S, L.baseH + 0.08 * S], [0.19 * S, L.baseH + 0.86 * S],
        [0.14 * S, L.baseH + 0.96 * S], [0, L.baseH + 0.98 * S]
    ], 18));
    const tankMesh = markNamedPart(makeMesh('reactor_coolant_tank', tankGeo, matArmor));
    tankMesh.position.set(L.tankX, 0, L.tankZ);
    tankGroup.add(tankMesh);
    tankGeo.dispose();

    const tankPipeGeo = makeTaperedTube([
        [L.tankX, L.baseH + 0.94 * S, L.tankZ],
        [L.tankX, L.chamberTopY + 0.04 * S, L.tankZ],
        [L.tankX * 0.56, L.chamberTopY + 0.04 * S, L.tankZ * 0.56]
    ], 0.042 * S, 14, 10);
    const tankPipe = makeMesh('reactor_coolant_pipe', tankPipeGeo, matMetal);
    tankGroup.add(tankPipe);
    tankPipeGeo.dispose();

    const dialGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.038 * S], [0, 0.038 * S]
    ], 16);
    const dialBody = makeMesh('reactor_pressure_dial_body', dialGeo, matBrass);
    dialBody.rotation.set(Math.PI * 0.5, 0, 0);
    dialBody.position.set(L.tankX, L.baseH + 0.62 * S, L.tankZ + 0.185 * S);
    tankGroup.add(dialBody);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_reactor_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('reactor_pressure_gauge', dialBody, matGauge, [0.165 * S, 0.165 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: dialBody
    });

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_reactor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(columnGroup, { name: 'col_reactor_column', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consoleGroup, { name: 'col_reactor_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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