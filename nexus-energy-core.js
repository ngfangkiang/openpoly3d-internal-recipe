// Asset: nexus_energy_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Counter-rotating gyro containment rings, levitating faceted plasma core, radial pylons, telemetry console & coolant manifold.

export const meta = {
    id: 'nexus_energy_core',
    name: 'Nexus Energy Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'energy_core', 'pipe_ports'],
    sceneTags: ['nexus', 'energy_core', 'reactor', 'space', 'sci-fi', 'machinery', 'power_core'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_cyan', options: ['orbital_cyan', 'solar_amber', 'crimson_overdrive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasContainmentCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Cyan Nexus', values: { colorway: 'orbital_cyan', accentColor: '', pylonCount: 4, hasContainmentCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Pylon Relay', values: { colorway: 'solar_amber', accentColor: '', pylonCount: 3, hasContainmentCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Pylon Reactor', values: { colorway: 'orbital_cyan', accentColor: '', pylonCount: 6, hasContainmentCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Overdrive Core', values: { colorway: 'crimson_overdrive', accentColor: '#00E5FF', pylonCount: 4, hasContainmentCage: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open 5-Pylon Array', values: { colorway: 'solar_amber', accentColor: '#FF9E2C', pylonCount: 5, hasContainmentCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_power_conduit', 'cryo_coolant_manifold', 'starbase_control_console', 'quantum_shield_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_cyan', 'solar_amber', 'crimson_overdrive'], 'orbital_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasContainmentCage = options.hasContainmentCage !== undefined ? Boolean(options.hasContainmentCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasContainmentCage, nightMode, scale: S });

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
        orbital_cyan: { armor: '#DCE4EC', frame: '#2E3540', rotor: '#B8C4D0', brass: '#D4A24C', base: '#232832', glow: '#00E5FF' },
        solar_amber: { armor: '#C8CFD8', frame: '#36322E', rotor: '#D4A24C', brass: '#B8C4D0', base: '#25262B', glow: '#FF9E2C' },
        crimson_overdrive: { armor: '#3A414A', frame: '#232730', rotor: '#B8C4D0', brass: '#D4A24C', base: '#1E2128', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        hasContainmentCage,
        rBase: 1.06 * S,
        baseH: 0.22 * S,
        pedestalH: 0.34 * S,
        coreY: 1.18 * S,
        rCore: 0.24 * S,
        rInnerRing: 0.40 * S,
        rOuterRing: 0.52 * S,
        rGlass: 0.58 * S,
        chamberBotY: 0.62 * S,
        chamberTopY: 1.74 * S,
        rPylon: 0.78 * S,
        crownY: 1.82 * S,
        portX: 0.94 * S,
        portY: 0.44 * S,
        rImpeller: 0.46 * S,
        rTank: 0.16 * S
    });

    const matBase = makeMat('mat_nexus_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_nexus_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_nexus_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82
    });
    const matRotorY = makeMat('mat_nexus_rotor_y', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotorX = makeMat('mat_nexus_rotor_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_nexus_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matPlasma = makeMat('mat_nexus_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matPlasma, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nexus_base) matByName.mat_nexus_base.color.set(p.base);
        if (matByName.mat_nexus_armor) matByName.mat_nexus_armor.color.set(p.armor);
        if (matByName.mat_nexus_frame) matByName.mat_nexus_frame.color.set(p.frame);
        if (matByName.mat_nexus_rotor_y) matByName.mat_nexus_rotor_y.color.set(p.rotor);
        if (matByName.mat_nexus_rotor_x) matByName.mat_nexus_rotor_x.color.set(p.brass);
        if (matByName.mat_nexus_plasma) {
            matByName.mat_nexus_plasma.color.set(g);
            setDayEmissive(matByName.mat_nexus_plasma, g, 0.45);
            setNightEmissive(matByName.mat_nexus_plasma, g, 1.65);
        }
    });

    // 1. Primary Foundation Plinth & Lower Induction Pedestal
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.55], [L.rBase * 0.94, L.baseH],
        [0, L.baseH]
    ], 8, null, 28));
    const baseSlab = markNamedPart(makeMesh('nexus_octagonal_plinth', plinthGeo, matBase));
    animGroup.add(baseSlab);
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.01 * S], [L.rBase * 0.84, L.baseH - 0.01 * S], [L.rBase * 0.84, L.baseH + 0.08 * S],
        [L.rBase * 0.76, L.baseH + 0.14 * S], [0, L.baseH + 0.14 * S]
    ], 16, null, 32));
    const baseCollar = markNamedPart(makeMesh('nexus_base_collar', collarGeo, matFrame));
    animGroup.add(baseCollar);
    collarGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, L.baseH + 0.12 * S], [0.64 * S, L.baseH + 0.12 * S], [0.64 * S, L.chamberBotY - 0.06 * S],
        [0.58 * S, L.chamberBotY], [0.42 * S, L.chamberBotY], [0.36 * S, L.chamberBotY + 0.06 * S],
        [0, L.chamberBotY + 0.06 * S]
    ], 20, null, 32);
    const pedestal = markNamedPart(makeMesh('nexus_lower_pedestal', pedestalGeo, matArmor));
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI * 2 / 8);
        const bolt = makeMesh(`nexus_plinth_bolt_${i + 1}`, boltGeo, matRotorX);
        bolt.position.set(Math.cos(ang) * (L.rBase * 0.90), L.baseH + 0.012 * S, Math.sin(ang) * (L.rBase * 0.90));
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Lower Spinning Induction Impeller (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.baseH + 0.25 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rImpeller, L.rImpeller * 0.84, 0.44), 0.07 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('nexus_induction_impeller', cogGeo, matRotorY)));
    cogGeo.dispose();

    // 3. Central Levitating Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.8 }
    }));
    const rawCrystal = new THREE.OctahedronGeometry(L.rCore, 1);
    rawCrystal.scale(0.86, 1.38, 0.86);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystal, true));
    const coreCrystal = markNamedPart(makeMesh('nexus_plasma_crystal', crystalGeo, matPlasma, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.06, 0.018 * S, 8, 20);
    coreBandGeo.rotateX(Math.PI * 0.5);
    const coreBand = makeMesh('nexus_core_equator_band', coreBandGeo, matRotorX);
    coreBand.userData.allowFloat = true;
    corePivot.add(coreBand);
    coreBandGeo.dispose();

    // Top & bottom magnetic emitter needles anchoring the chamber axis
    const emitterGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.12 * S, 0.08 * S], [0.05 * S, 0.16 * S], [0, 0.18 * S]
    ], 14, null, 28);
    const botEmitter = makeMesh('nexus_emitter_bottom', emitterGeo, matFrame);
    botEmitter.position.set(0, L.chamberBotY + 0.04 * S, 0);
    const topEmitter = makeMesh('nexus_emitter_top', emitterGeo, matFrame);
    topEmitter.rotation.x = Math.PI;
    topEmitter.position.set(0, L.chamberTopY - 0.04 * S, 0);
    animGroup.add(botEmitter, topEmitter);
    emitterGeo.dispose();

    // 4. Inner X-Axis Gyroscopic Ring (ring_inner_pivot)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.026 * S, 10, 28);
    innerRingGeo.rotateY(Math.PI * 0.5);
    const innerRing = markNamedPart(makeMesh('nexus_gyro_inner_ring', innerRingGeo, matRotorX));
    innerRing.userData.allowFloat = true;
    ringInnerPivot.add(innerRing);
    innerRingGeo.dispose();

    const innerNodeGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.014 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = k * Math.PI * 0.5;
        const node = makeMesh(`nexus_inner_node_${k + 1}`, innerNodeGeo, matArmor);
        node.position.set(0, Math.sin(a) * L.rInnerRing, Math.cos(a) * L.rInnerRing);
        node.userData.allowFloat = true;
        ringInnerPivot.add(node);
    }
    innerNodeGeo.dispose();

    // 5. Outer Y-Axis Containment Rotor (ring_outer_pivot)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerEqGeo = new THREE.TorusGeometry(L.rOuterRing, 0.030 * S, 10, 32);
    outerEqGeo.rotateX(Math.PI * 0.5);
    const outerEqRing = markNamedPart(makeMesh('nexus_gyro_outer_ring', outerEqGeo, matRotorY));
    outerEqRing.userData.allowFloat = true;
    ringOuterPivot.add(outerEqRing);
    outerEqGeo.dispose();

    const outerClampGeo = makeRoundedBox(0.08 * S, 0.11 * S, 0.075 * S, 0.015 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = k * Math.PI * 0.5 + Math.PI * 0.25;
        const clampMesh = makeMesh(`nexus_outer_clamp_${k + 1}`, outerClampGeo, matFrame);
        clampMesh.position.set(Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing);
        clampMesh.rotation.y = -a;
        clampMesh.userData.allowFloat = true;
        ringOuterPivot.add(clampMesh);
    }
    outerClampGeo.dispose();

    if (hasContainmentCage) {
        const vertArcGeo = new THREE.TorusGeometry(L.rOuterRing, 0.022 * S, 8, 28);
        const vertArcA = makeMesh('nexus_gyro_arc_a', vertArcGeo, matRotorY);
        vertArcA.userData.allowFloat = true;
        const vertArcB = makeMesh('nexus_gyro_arc_b', vertArcGeo, matRotorY);
        vertArcB.rotation.y = Math.PI * 0.5;
        vertArcB.userData.allowFloat = true;
        ringOuterPivot.add(vertArcA, vertArcB);
        vertArcGeo.dispose();
    }

    // 6. Translucent Magnetic Containment Cylinder
    const glassGeo = makeLatheProfile([
        [L.rGlass * 0.96, L.chamberBotY + 0.01 * S],
        [L.rGlass, L.chamberBotY + 0.08 * S],
        [L.rGlass, L.chamberTopY - 0.08 * S],
        [L.rGlass * 0.96, L.chamberTopY - 0.01 * S]
    ], 24);
    const glassCylinder = markNamedPart(makeMesh('nexus_containment_glass', glassGeo, matGlass, false));
    animGroup.add(glassCylinder);
    glassGeo.dispose();

    // 7. Upper Collector Ring & Crown Cap
    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberTopY - 0.02 * S], [0.62 * S, L.chamberTopY - 0.02 * S],
        [0.68 * S, L.chamberTopY + 0.06 * S], [0.64 * S, L.crownY + 0.06 * S],
        [0.44 * S, L.crownY + 0.12 * S], [0, L.crownY + 0.12 * S]
    ], 20, null, 30));
    const upperCrown = markNamedPart(makeMesh('nexus_upper_crown', upperCollarGeo, matArmor));
    animGroup.add(upperCrown);
    upperCollarGeo.dispose();

    const crownGlowRingGeo = new THREE.TorusGeometry(0.48 * S, 0.020 * S, 8, 24);
    crownGlowRingGeo.rotateX(Math.PI * 0.5);
    const crownGlowRing = makeMesh('nexus_crown_flux_ring', crownGlowRingGeo, matPlasma, false);
    crownGlowRing.position.set(0, L.crownY + 0.11 * S, 0);
    animGroup.add(crownGlowRing);
    crownGlowRingGeo.dispose();

    if (hasContainmentCage) {
        const spireGeo = makeLatheProfile([
            [0, L.crownY + 0.10 * S], [0.22 * S, L.crownY + 0.10 * S],
            [0.14 * S, L.crownY + 0.24 * S], [0.06 * S, L.crownY + 0.44 * S],
            [0, L.crownY + 0.48 * S]
        ], 12, null, 28);
        const crownSpire = markNamedPart(makeMesh('nexus_emitter_spire', spireGeo, matFrame));
        animGroup.add(crownSpire);
        spireGeo.dispose();

        const spireTip = makeMesh('nexus_spire_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matPlasma, false);
        spireTip.position.set(0, L.crownY + 0.50 * S, 0);
        animGroup.add(spireTip);
    }

    // 8. Radial Armored Containment Pylons (pylonCount: 3..6)
    const pylonProfile = [
        [0.16 * S, 0], [0.30 * S, 0], [0.26 * S, 0.52 * S],
        [0.24 * S, 1.18 * S], [0.12 * S, 1.58 * S], [-0.14 * S, 1.62 * S],
        [-0.14 * S, 1.48 * S], [0.08 * S, 1.44 * S], [0.12 * S, 1.12 * S],
        [0.10 * S, 0.44 * S], [0.02 * S, 0.14 * S], [0.02 * S, 0]
    ];
    const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonProfile, 0.14 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 }));
    const coilGeo = makeLatheProfile([
        [0, -0.05 * S], [0.095 * S, -0.05 * S], [0.11 * S, 0], [0.095 * S, 0.05 * S], [0, 0.05 * S]
    ], 12);
    const padGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.34 * S, 0.014 * S, 1, 2.5);

    for (let i = 0; i < pylonCount; i++) {
        // Offset starting angle by 45 deg so front (+Z) console and side (±X) pipe ports stay clear
        const ang = (i * (Math.PI * 2 / pylonCount)) + Math.PI * 0.25;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const pylon = makeMesh(`nexus_pylon_${i + 1}`, pylonGeo, matArmor);
        pylon.position.set(cosA * (L.rPylon - 0.12 * S), L.baseH - 0.02 * S, sinA * (L.rPylon - 0.12 * S));
        pylon.rotation.y = Math.PI * 0.5 - ang;
        animGroup.add(pylon);

        const foot = makeMesh(`nexus_pylon_foot_${i + 1}`, padGeo, matFrame);
        foot.position.set(cosA * (L.rPylon + 0.04 * S), L.baseH + 0.02 * S, sinA * (L.rPylon + 0.04 * S));
        foot.rotation.y = Math.PI * 0.5 - ang;
        animGroup.add(foot);

        const coil = makeMesh(`nexus_pylon_coil_${i + 1}`, coilGeo, matRotorX);
        coil.position.set(cosA * (L.rPylon + 0.06 * S), L.coreY, sinA * (L.rPylon + 0.06 * S));
        animGroup.add(coil);

        makeStrutBetween(
            `nexus_pylon_brace_${i + 1}`,
            [cosA * (L.rBase * 0.82), L.baseH + 0.05 * S, sinA * (L.rBase * 0.82)],
            [cosA * (L.rPylon + 0.04 * S), L.chamberBotY + 0.14 * S, sinA * (L.rPylon + 0.04 * S)],
            0.026 * S, matFrame, { embed: 0.025 * S, parent: animGroup }
        );
    }
    pylonGeo.dispose();
    coilGeo.dispose();
    padGeo.dispose();

    // 9. Side Flanged Conduit Ports (±X -> port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.12 * S, 0.045 * S],
        [0.12 * S, 0.24 * S], [0.15 * S, 0.24 * S], [0.15 * S, 0.28 * S], [0, 0.28 * S]
    ], 14, null, 28);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`nexus_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.28 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 10. Hero Asymmetry #1: Front Diagnostic Telemetry Console (+Z)
    const consolePedestal = makeMesh('nexus_console_pedestal', makeRoundedBox(0.32 * S, 0.58 * S, 0.24 * S, 0.02 * S, 2, 2.5), matFrame);
    consolePedestal.position.set(0, L.baseH + 0.27 * S, L.rBase * 0.88);
    animGroup.add(consolePedestal);

    const consoleHead = markNamedPart(makeMesh(
        'nexus_telemetry_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.30 * S, 0.12 * S, 0.032 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' })),
        matArmor
    ));
    consoleHead.position.set(0, L.baseH + 0.62 * S, L.rBase * 0.94);
    consoleHead.rotation.x = -0.34;
    animGroup.add(consoleHead);

    const matScreen = makeCanvasDecal('mat_nexus_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('NEXUS CORE // ACTIVE', 34, 62, w - 68);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('FLUX: 98.4%   TEMP: 412K', 34, 106, w - 68);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let x = 34; x <= w - 34; x += 12) {
            const t = (x - 34) / (w - 68);
            const y = 174 + Math.sin(t * Math.PI * 6) * 28;
            if (x === 34) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(34 + b * 74, 214, 56, 18);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('nexus_console_screen', consoleHead, matScreen, [0.38 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.0045 * S, parent: consoleHead
    });

    // 11. Hero Asymmetry #2: Rear Coolant Manifold, Fins & Circular Pressure Gauge (-Z)
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, 0.56 * S], [L.rTank * 0.86, 0.64 * S], [0, 0.64 * S]
    ], 16, null, 28);
    const coolantTank = markNamedPart(makeMesh('nexus_coolant_manifold', tankGeo, matArmor));
    coolantTank.position.set(0.24 * S, L.baseH - 0.01 * S, -L.rBase * 0.78);
    animGroup.add(coolantTank);
    tankGeo.dispose();

    const finGeo = makeRoundedBox(0.36 * S, 0.028 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`nexus_rear_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(-0.22 * S, L.baseH + 0.14 * S + f * 0.11 * S, -L.rBase * 0.82);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const dialGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.095 * S, 0.06 * S], [0, 0.06 * S]
    ], 16, null, 28);
    const gaugeHousing = makeMesh('nexus_pressure_gauge_housing', dialGeo, matRotorX);
    gaugeHousing.rotation.x = -Math.PI * 0.5;
    gaugeHousing.position.set(0.24 * S, L.baseH + 0.42 * S, -L.rBase * 0.78 - L.rTank + 0.01 * S);
    animGroup.add(gaugeHousing);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_nexus_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('BAR', w * 0.36, h * 0.78, w * 0.36);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('nexus_pressure_gauge_face', gaugeHousing, matGauge, [0.165 * S, 0.165 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: gaugeHousing
    });

    makeStrutBetween(
        'nexus_manifold_pipe',
        [0.24 * S, L.baseH + 0.50 * S, -L.rBase * 0.74],
        [0.14 * S, L.baseH + 0.46 * S, -0.52 * S],
        0.036 * S, matFrame, { embed: 0.03 * S, parent: animGroup }
    );

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseSlab, { name: 'col_nexus_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([pedestal, glassCylinder, upperCrown], { name: 'col_nexus_chamber', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([consolePedestal, consoleHead], { name: 'col_nexus_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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