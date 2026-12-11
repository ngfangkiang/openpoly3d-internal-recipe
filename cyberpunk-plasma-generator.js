// Asset: cyberpunk_plasma_generator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cyberpunk_plasma_generator',
    name: 'Cyberpunk Plasma Generator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['cyberpunk', 'generator', 'plasma', 'reactor', 'turbine', 'factory', 'machinery', 'sci_fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_obsidian', options: ['neon_obsidian', 'arasaka_crimson', 'hazard_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasCapacitorRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Obsidian Core', values: { colorway: 'neon_obsidian', accentColor: '', finCount: 6, hasCapacitorRack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Blade Unit', values: { colorway: 'hazard_chrome', accentColor: '', finCount: 4, hasCapacitorRack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Blade Reactor', values: { colorway: 'arasaka_crimson', accentColor: '', finCount: 8, hasCapacitorRack: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Overdrive Core', values: { colorway: 'neon_obsidian', accentColor: '#FF3B6B', finCount: 6, hasCapacitorRack: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Crimson Turbine', values: { colorway: 'arasaka_crimson', accentColor: '#FF9E2C', finCount: 8, hasCapacitorRack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyberpunk_power_conduit_hub', 'cyberpunk_cooling_tower', 'cyberpunk_street_terminal', 'cyberpunk_charging_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_obsidian', 'arasaka_crimson', 'hazard_chrome'], 'neon_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasCapacitorRack = options.hasCapacitorRack !== undefined ? Boolean(options.hasCapacitorRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasCapacitorRack, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neon_obsidian: { chassis: '#2D3440', frame: '#1F242D', rotor: '#B8C4D0', skid: '#1B1F26', cable: '#3A4352', glow: '#00E5FF' },
        arasaka_crimson: { chassis: '#8E2936', frame: '#232730', rotor: '#D4A24C', skid: '#1C2026', cable: '#2E333B', glow: '#FF3B6B' },
        hazard_chrome: { chassis: '#D49A2A', frame: '#2A303A', rotor: '#DCE4EC', skid: '#22262E', cable: '#343B46', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        hasCapacitorRack: hasCapacitorRack ? 1 : 0,
        baseW: 1.48 * S,
        baseH: 0.16 * S,
        baseD: 1.16 * S,
        rearW: 1.06 * S,
        rearH: 0.78 * S,
        rearD: 0.42 * S,
        rearZ: -0.30 * S,
        axleY: 0.56 * S,
        coreZ: 0.20 * S,
        coreBotY: 0.22 * S,
        coreH: 0.74 * S,
        coreCenterY: 0.59 * S,
        rGlass: 0.22 * S,
        rRing: 0.27 * S,
        rCore: 0.075 * S,
        rGear: 0.115 * S,
        rCap: 0.082 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matSkid = makeMat('mat_gen_skid', 'stone_mineral', {
        color: pal.skid, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matChassis = makeMat('mat_gen_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_gen_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.80, microKind: 'carbon_weave'
    });
    const matRotor = makeMat('mat_gen_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_gen_gear', 'metal_hardware', {
        color: pal.rotor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matCable = makeMat('mat_gen_cable', 'cloth_accent', {
        color: pal.cable, roughness: 0.72, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_gen_glass', 'glass_clear', {
        color: '#9EE8FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_gen_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.2, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_chassis) matByName.mat_gen_chassis.color.set(p.chassis);
        if (matByName.mat_gen_frame) matByName.mat_gen_frame.color.set(p.frame);
        if (matByName.mat_gen_rotor) matByName.mat_gen_rotor.color.set(p.rotor);
        if (matByName.mat_gen_gear) matByName.mat_gen_gear.color.set(p.rotor);
        if (matByName.mat_gen_skid) matByName.mat_gen_skid.color.set(p.skid);
        if (matByName.mat_gen_cable) matByName.mat_gen_cable.color.set(p.cable);
        if (matByName.mat_gen_core) {
            matByName.mat_gen_core.color.set(g);
            setDayEmissive(matByName.mat_gen_core, g, 0.42);
            setNightEmissive(matByName.mat_gen_core, g, 1.65);
        }
    });

    // 1. Industrial Skid Base & Shock Feet
    const skidFootGeo = makeRoundedBox(0.22 * S, 0.05 * S, 0.22 * S, 0.012 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`gen_shock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, skidFootGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.40), 0.025 * S, sz * (L.baseD * 0.39));
            animGroup.add(foot);
        }
    }
    skidFootGeo.dispose();

    const baseSlab = markNamedPart(makeMesh('gen_skid_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)), matSkid));
    baseSlab.position.set(0, 0.035 * S + L.baseH * 0.5, 0);
    animGroup.add(baseSlab);
    const deckY = 0.035 * S + L.baseH;

    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.024 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gen_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matRotor);
            bolt.position.set(sx * (L.baseW * 0.44), deckY - 0.008 * S, sz * (L.baseD * 0.43));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Rear Reactor Transformer Housing & Top Manifold
    const rearHousing = markNamedPart(makeMesh('gen_rear_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.rearW, L.rearH, L.rearD, 0.042 * S, 2, L.smooth)), matChassis));
    rearHousing.position.set(0, deckY + L.rearH * 0.5 - 0.015 * S, L.rearZ);
    animGroup.add(rearHousing);
    const rearTopY = deckY + L.rearH - 0.015 * S;

    const topManifold = markNamedPart(makeMesh('gen_top_manifold', bakeConvexEdgeHighlight(makeRoundedBox(L.rearW * 0.84, 0.11 * S, L.rearD * 0.78, 0.024 * S, 2, L.smooth)), matFrame));
    topManifold.position.set(0, rearTopY + 0.045 * S, L.rearZ);
    animGroup.add(topManifold);

    const stackGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.035 * S], [0.056 * S, 0.045 * S],
        [0.056 * S, 0.22 * S], [0.068 * S, 0.24 * S], [0.048 * S, 0.24 * S], [0.048 * S, 0.19 * S], [0, 0.19 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const stack = makeMesh(`gen_exhaust_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matFrame);
        stack.position.set(sx * 0.22 * S, rearTopY + 0.085 * S, L.rearZ - 0.04 * S);
        animGroup.add(stack);
    }
    stackGeo.dispose();

    // Rear Recessed Radiator Bay & Cooling Louvers (Back-3/4 Polish)
    const rearBay = makeMesh('gen_rear_radiator_bay', makeRecessedPanel(0.76 * S, 0.50 * S, 0.06 * S, 0.045 * S, 0.038 * S, 0.01 * S, { face: '-z' }), matFrame);
    rearBay.position.set(0, deckY + 0.36 * S, L.rearZ - L.rearD * 0.5 - 0.018 * S);
    animGroup.add(rearBay);

    const louverGeo = makeRoundedBox(0.64 * S, 0.028 * S, 0.045 * S, 0.006 * S, 1, L.smooth);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`gen_rear_louver_${i + 1}`, louverGeo, matChassis);
        louver.position.set(0, deckY + 0.20 * S + i * 0.105 * S, L.rearZ - L.rearD * 0.5 - 0.022 * S);
        louver.rotation.x = 0.22;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Side Industrial Pipe Flanges (OD = 0.25m standard)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.036 * S], [0.125 * S, 0.042 * S],
        [0.125 * S, 0.17 * S], [0.088 * S, 0.17 * S], [0.088 * S, 0.13 * S], [0, 0.13 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`gen_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.rearW * 0.5 - 0.015 * S), L.axleY, L.rearZ);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // 3. Central Plasma Containment Chamber, Core & Y-Axis Rotor
    const chamberRingGeo = makeLatheProfile([
        [0, 0], [L.rRing, 0], [L.rRing, 0.075 * S], [L.rRing * 0.90, 0.095 * S],
        [L.rGlass * 0.86, 0.095 * S], [L.rGlass * 0.86, 0.03 * S], [0, 0.03 * S]
    ], 18);
    const lowerRing = markNamedPart(makeMesh('gen_chamber_base_ring', chamberRingGeo, matFrame));
    lowerRing.position.set(0, deckY - 0.012 * S, L.coreZ);
    animGroup.add(lowerRing);

    const upperRing = markNamedPart(makeMesh('gen_chamber_cap_ring', chamberRingGeo, matFrame));
    upperRing.rotation.x = Math.PI;
    upperRing.position.set(0, deckY + L.coreH + 0.095 * S, L.coreZ);
    animGroup.add(upperRing);
    chamberRingGeo.dispose();

    const capDome = makeMesh('gen_chamber_cap_dome', makeLatheProfile([
        [0, 0], [L.rRing * 0.72, 0], [L.rRing * 0.62, 0.075 * S], [L.rRing * 0.34, 0.105 * S], [0, 0.115 * S]
    ], 16), matChassis);
    capDome.position.set(0, deckY + L.coreH + 0.08 * S, L.coreZ);
    animGroup.add(capDome);

    for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2 + Math.PI / 6;
        const sx = Math.cos(ang) * (L.rRing * 0.92);
        const sz = L.coreZ + Math.sin(ang) * (L.rRing * 0.92);
        makeStrutBetween(
            `gen_chamber_strut_${s + 1}`,
            [sx, deckY + 0.05 * S, sz],
            [sx, deckY + L.coreH + 0.04 * S, sz],
            0.022 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Coolant Bridges Connecting Rear Transformer to Containment Chamber
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `gen_coolant_bridge_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.16 * S, deckY + L.coreH + 0.02 * S, L.rearZ + L.rearD * 0.44],
            [sx * 0.14 * S, deckY + L.coreH + 0.04 * S, L.coreZ - L.rRing * 0.70],
            0.036 * S, matFrame, { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
        );
    }

    // Closed Glass Containment Cylinder (FrontSide, depthWrite: false)
    const glassGeo = makeLatheProfile([
        [0, 0], [L.rGlass, 0], [L.rGlass, L.coreH - 0.04 * S], [0, L.coreH - 0.04 * S]
    ], 20);
    const glassChamber = markNamedPart(makeMesh('gen_glass_chamber', glassGeo, matGlass, false));
    glassChamber.position.set(0, deckY + 0.06 * S, L.coreZ);
    animGroup.add(glassChamber);
    glassGeo.dispose();

    // Standard Energy Core Pivot (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, L.coreZ], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.03 * S, 0.03 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.9 }
    }));
    const coreRodGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rCore * 0.65, -0.24 * S], [L.rCore, -0.14 * S],
        [L.rCore * 0.85, 0], [L.rCore, 0.14 * S], [L.rCore * 0.65, 0.24 * S], [0, 0.24 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('gen_plasma_core_rod', coreRodGeo, matCore, false)));
    coreRodGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.015 * S, 8, 18);
    coilGeo.rotateX(Math.PI * 0.5);
    for (const sy of [-0.12 * S, 0.12 * S]) {
        const coil = makeMesh(`gen_plasma_coil_${sy > 0 ? 'top' : 'bot'}`, coilGeo, matCore, false);
        coil.position.y = sy;
        corePivot.add(coil);
    }
    coilGeo.dispose();

    // Vertical Y-Axis Plasma Turbine Rotor (rotor_pivot, centered strictly at [0,0,0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreCenterY, L.coreZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const spindleGeo = makeLatheProfile([
        [0, -0.29 * S], [0.042 * S, -0.29 * S], [0.042 * S, 0.29 * S], [0, 0.29 * S]
    ], 10);
    rotorPivot.add(makeMesh('gen_rotor_spindle', spindleGeo, matRotor));
    spindleGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.36 * S, 0.068 * S, 0.005 * S, 1, L.smooth));
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2;
        const blade = makeMesh(`gen_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * (L.rGlass * 0.66), 0, Math.sin(ang) * (L.rGlass * 0.66));
        blade.rotation.y = -ang + 0.35;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 4. Asymmetric Left Cyber Telemetry Console (+X)
    const consolePedestal = makeMesh('gen_console_pedestal', makeRoundedBox(0.24 * S, 0.42 * S, 0.22 * S, 0.02 * S, 1, L.smooth), matFrame);
    consolePedestal.position.set(0.49 * S, deckY + 0.195 * S, 0.24 * S);
    animGroup.add(consolePedestal);

    const consoleHead = markNamedPart(makeMesh('gen_telemetry_console', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.16 * S, 0.022 * S, 2, L.smooth)), matChassis));
    consoleHead.position.set(0.49 * S, deckY + 0.46 * S, 0.26 * S);
    consoleHead.rotation.x = -0.32;
    consoleHead.rotation.y = -0.18;
    animGroup.add(consoleHead);

    const matScreen = makeCanvasDecal('mat_gen_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B111A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('PWR CORE 98.4%', 28, 56, w - 56);
        const bars = [0.68, 0.85, 0.92, 0.74, 0.96, 0.80];
        bars.forEach((val, idx) => {
            const bx = 30 + idx * 74;
            const bh = Math.round(val * 120);
            ctx2d.fillStyle = idx === 4 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(bx, h - 30 - bh, 48, bh);
        });
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('gen_telemetry_screen_decal', consoleHead, matScreen, [0.25 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Asymmetric Right Auxiliary Cooling Pod, Z-Axis Impeller & Pressure Gauge (-X)
    const auxPod = markNamedPart(makeMesh('gen_aux_cooler_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.48 * S, 0.34 * S, 0.028 * S, 2, L.smooth)), matChassis));
    auxPod.position.set(-0.48 * S, deckY + 0.225 * S, 0.16 * S);
    animGroup.add(auxPod);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.48 * S, deckY + 0.24 * S, 0.355 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const impellerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.finCount + 4, L.rGear, L.rGear * 0.74, 0.44), 0.045 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('gen_aux_impeller', impellerGeo, matGear)));
    impellerGeo.dispose();

    const impellerHubGeo = makeLatheProfile([[0, -0.032 * S], [0.045 * S, -0.032 * S], [0.045 * S, 0.032 * S], [0, 0.032 * S]], 10);
    impellerHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gen_aux_impeller_hub', impellerHubGeo, matFrame));
    impellerHubGeo.dispose();

    const shroudGeo = new THREE.TorusGeometry(L.rGear + 0.018 * S, 0.016 * S, 8, 18);
    const shroud = makeMesh('gen_impeller_shroud', shroudGeo, matFrame);
    shroud.position.set(-0.48 * S, deckY + 0.24 * S, 0.345 * S);
    animGroup.add(shroud);
    shroudGeo.dispose();

    // Circular Pressure Gauge Dial on Top of Auxiliary Pod
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.045 * S], [0.072 * S, 0.052 * S], [0, 0.052 * S]], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('gen_pressure_gauge_body', gaugeBodyGeo, matFrame);
    gaugeBody.position.set(-0.48 * S, deckY + 0.52 * S, 0.20 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_gen_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.35, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('gen_pressure_gauge_face', gaugeBody, matGauge, [0.13 * S, 0.13 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Status Beacon on Rear-Left Top Corner
    const beaconBase = makeMesh('gen_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.048 * S, 0.054 * S], [0, 0.054 * S]], 10), matFrame);
    beaconBase.position.set(0.40 * S, rearTopY - 0.008 * S, L.rearZ);
    const beaconLens = makeMesh('gen_status_beacon', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.048 * S], [0.036 * S, 0.072 * S], [0, 0.078 * S]], 10), matCore, false);
    beaconLens.position.set(0.40 * S, rearTopY + 0.042 * S, L.rearZ);
    animGroup.add(beaconBase, beaconLens);

    // Hazard Stencil Decal on Top Front Fascia of Rear Housing
    const matHazard = makeCanvasDecal('mat_gen_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h);
            ctx2d.lineTo(i * 64 + 30, h);
            ctx2d.lineTo(i * 64 + 54, 0);
            ctx2d.lineTo(i * 64 + 24, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(w * 0.24, h * 0.20, w * 0.52, h * 0.60);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-4000', w * 0.5, h * 0.64, w * 0.46);
    }, { width: 512, height: 128, transparent: false, roughness: 0.55 });
    mountSurfaceDecal('gen_hazard_plate', rearHousing, matHazard, [0.46 * S, 0.12 * S], {
        face: '+z', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 6. Toggleable Structure: High-Voltage Capacitor Rack, Roll-Cage & Cables
    if (hasCapacitorRack) {
        const cageY = deckY + L.coreH + 0.21 * S;
        const cageX = 0.34 * S;
        for (const sx of [-1, 1]) {
            makeStrutBetween(`gen_cage_post_f_${sx > 0 ? 'l' : 'r'}`, [sx * cageX, deckY - 0.01 * S, 0.46 * S], [sx * cageX, cageY, 0.42 * S], 0.024 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`gen_cage_top_rail_${sx > 0 ? 'l' : 'r'}`, [sx * cageX, cageY, 0.42 * S], [sx * cageX, rearTopY + 0.06 * S, L.rearZ + 0.08 * S], 0.024 * S, matFrame, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
        }
        makeStrutBetween('gen_cage_crossbar_f', [-cageX, cageY, 0.42 * S], [cageX, cageY, 0.42 * S], 0.022 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

        const capBracket = makeMesh('gen_cap_bracket', makeRoundedBox(0.16 * S, 0.045 * S, 0.38 * S, 0.01 * S, 1, L.smooth), matFrame);
        capBracket.position.set(-0.62 * S, deckY + 0.02 * S, -0.26 * S);
        animGroup.add(capBracket);

        const capGeo = makeLatheProfile([
            [0, 0], [L.rCap, 0], [L.rCap, 0.38 * S], [L.rCap * 0.72, 0.42 * S],
            [L.rCap * 0.42, 0.42 * S], [L.rCap * 0.42, 0.48 * S], [0, 0.48 * S]
        ], 12);
        for (let c = 0; c < 2; c++) {
            const cz = -0.17 * S - c * 0.19 * S;
            const cap = markNamedPart(makeMesh(`gen_hv_capacitor_${c + 1}`, capGeo, matChassis));
            cap.position.set(-0.62 * S, deckY + 0.03 * S, cz);
            animGroup.add(cap);

            const cableGeo = makeTaperedTube([
                [-0.62 * S, deckY + 0.48 * S, cz],
                [-0.56 * S, deckY + 0.66 * S, cz + 0.08 * S],
                [-0.36 * S, deckY + 0.74 * S, L.coreZ - 0.10 * S],
                [-0.18 * S, deckY + L.coreH + 0.06 * S, L.coreZ]
            ], 0.022 * S, 14, 8);
            animGroup.add(makeMesh(`gen_hv_cable_${c + 1}`, cableGeo, matCable));
            cableGeo.dispose();
        }
        capGeo.dispose();

        const antMast = makeMesh('gen_comm_antenna', makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.022 * S, 0.06 * S], [0.012 * S, 0.34 * S], [0.018 * S, 0.37 * S], [0, 0.38 * S]
        ], 8), matRotor);
        antMast.position.set(-0.42 * S, rearTopY - 0.01 * S, L.rearZ - 0.10 * S);
        animGroup.add(antMast);
    }

    // 7. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-(L.rearW * 0.5 + 0.155 * S), L.axleY, L.rearZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [+(L.rearW * 0.5 + 0.155 * S), L.axleY, L.rearZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('core_status_fx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseSlab, { name: 'col_gen_skid', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_gen_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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