// Asset: rts_repair_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Role: Hovering RTS utility repair drone with coaxial ducted rotor, articulated welding arm, and nano-gel pack.
export const meta = {
    id: 'rts_repair_drone',
    name: 'RTS Repair Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'repair_drone', 'hover_unit'],
    sceneTags: ['rts', 'drone', 'repair', 'scifi', 'machinery', 'utility', 'welder', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_amber', options: ['terran_amber', 'cobalt_specops', 'emerald_medic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasRepairPack: { type: 'boolean', group: 'structure', default: true },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terran Amber Field Unit', values: { colorway: 'terran_amber', accentColor: '', bladeCount: 4, hasRepairPack: true, hasArmorShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Recon Frame', values: { colorway: 'cobalt_specops', accentColor: '', bladeCount: 3, hasRepairPack: false, hasArmorShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Blade Medic', values: { colorway: 'emerald_medic', accentColor: '', bladeCount: 6, hasRepairPack: true, hasArmorShroud: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Spec-Ops', values: { colorway: 'cobalt_specops', accentColor: '#00E5FF', bladeCount: 4, hasRepairPack: true, hasArmorShroud: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Escort Drone', values: { colorway: 'emerald_medic', accentColor: '#FF9E2C', bladeCount: 5, hasRepairPack: false, hasArmorShroud: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_resource_harvester', 'rts_mobile_repair_bay', 'rts_scout_recon_drone', 'rts_energy_relay_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_amber', 'cobalt_specops', 'emerald_medic'], 'terran_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 6, 4);
    const hasRepairPack = options.hasRepairPack !== undefined ? Boolean(options.hasRepairPack) : true;
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasRepairPack, hasArmorShroud, nightMode, scale: S });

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
        terran_amber: { hull: '#D98A2B', trim: '#38404B', dark: '#272C34', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#23272E', glow: '#00E5FF', stripe: '#FFF6E5' },
        cobalt_specops: { hull: '#2F6FD6', trim: '#2E3642', dark: '#1F242D', steel: '#C2CDD8', brass: '#D4A24C', rubber: '#20242B', glow: '#38BDF8', stripe: '#E2E8F0' },
        emerald_medic: { hull: '#3B8C5A', trim: '#353E47', dark: '#232930', steel: '#DCE4EC', brass: '#E0B25B', rubber: '#22262C', glow: '#4ADE80', stripe: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasRepairPack,
        hasArmorShroud,
        skidY: 0.032 * S,
        skidX: 0.35 * S,
        skidLen: 0.78 * S,
        hullW: 0.68 * S,
        hullH: 0.42 * S,
        hullD: 0.80 * S,
        hullY: 0.56 * S,
        cowlY: 0.78 * S,
        rotorY: 1.01 * S,
        rotorZ: 0.04 * S,
        rShroud: 0.48 * S,
        rShroudTube: 0.046 * S,
        rBladeSpan: 0.38 * S,
        rCore: 0.075 * S,
        rGauge: 0.078 * S,
        armMountX: 0.20 * S,
        armMountY: 0.35 * S,
        armMountZ: 0.30 * S,
        upperArmLen: 0.22 * S,
        forearmLen: 0.24 * S
    });

    const matHull = makeMat('mat_drone_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_drone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.22, microKind: 'panel_lines'
    });
    const matDarkIron = makeMat('mat_drone_dark_iron', 'metal_hardware', {
        color: pal.dark, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_drone_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_drone_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.64, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_hull) matByName.mat_drone_hull.color.set(p.hull);
        if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
        if (matByName.mat_drone_brass) matByName.mat_drone_brass.color.set(p.brass);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.34);
            setNightEmissive(matByName.mat_drone_glow, g, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'hover_chassis', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.04 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.035 * S, bobHz: 0.85 }
    }));

    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.075 * S, 2, 2.45));
    const hullMain = markNamedPart(makeMesh('drone_hull_main', hullGeo, matHull));
    hullMain.position.set(0, L.hullY, 0);
    chassisPivot.add(hullMain);

    const bellyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.11 * S, 0.66 * S, 0.035 * S, 2, 2.5));
    const hullBelly = makeMesh('drone_hull_belly', bellyGeo, matTrim);
    hullBelly.position.set(0, L.hullY - 0.21 * S, 0.02 * S);
    chassisPivot.add(hullBelly);

    const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.12 * S, 0.64 * S, 0.045 * S, 2, 2.4));
    const hullCowl = markNamedPart(makeMesh('drone_top_cowling', cowlGeo, matTrim));
    hullCowl.position.set(0, L.cowlY, -0.02 * S);
    chassisPivot.add(hullCowl);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.24 * S, 0.48 * S, 0.02 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`drone_side_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sgn * (L.hullW * 0.5 + 0.014 * S), L.hullY + 0.01 * S, 0.02 * S);
        chassisPivot.add(cheek);
    }
    cheekGeo.dispose();

    const skidBarGeo = makeRoundedBox(0.072 * S, 0.056 * S, L.skidLen, 0.022 * S, 2, 2.5);
    const skidTipGeo = makeRoundedBox(0.080 * S, 0.064 * S, 0.095 * S, 0.02 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`drone_landing_skid_${tag}`, skidBarGeo, matDarkIron));
        skid.position.set(sgn * L.skidX, L.skidY, 0.02 * S);
        chassisPivot.add(skid);
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`drone_skid_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, skidTipGeo, matRubber);
            pad.position.set(sgn * L.skidX, L.skidY - 0.002 * S, 0.02 * S + sz * (L.skidLen * 0.44));
            chassisPivot.add(pad);
            makeStrutBetween(
                `drone_skid_strut_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [sgn * 0.22 * S, L.hullY - 0.22 * S, 0.02 * S + sz * 0.21 * S],
                [sgn * L.skidX, L.skidY + 0.015 * S, 0.02 * S + sz * 0.24 * S],
                0.022 * S,
                matDarkIron,
                { embed: 0.02 * S, parent: chassisPivot }
            );
        }
    }
    skidBarGeo.dispose();
    skidTipGeo.dispose();

    const visorBayGeo = makeRecessedPanel(0.46 * S, 0.22 * S, 0.08 * S, 0.032 * S, 0.045 * S, 0.012 * S, { face: '+z' });
    const visorBay = markNamedPart(makeMesh('drone_visor_bay', visorBayGeo, matDarkIron));
    visorBay.position.set(0, L.hullY + 0.02 * S, L.hullD * 0.5 - 0.01 * S);
    chassisPivot.add(visorBay);

    const visorGlassGeo = makeRoundedBox(0.39 * S, 0.15 * S, 0.024 * S, 0.01 * S, 2, 2.4);
    const visorGlass = makeMesh('drone_visor_glass', visorGlassGeo, matGlass, false);
    visorGlass.position.set(0, L.hullY + 0.02 * S, L.hullD * 0.5 + 0.018 * S);
    chassisPivot.add(visorGlass);

    const eyeGeo = new THREE.SphereGeometry(0.034 * S, 12, 10);
    for (const sgn of [-1, 1]) {
        const eye = makeMesh(`drone_optic_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
        eye.position.set(sgn * 0.095 * S, L.hullY + 0.025 * S, L.hullD * 0.5 - 0.004 * S);
        chassisPivot.add(eye);
    }
    eyeGeo.dispose();

    const browLightGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const brow = makeMesh(`drone_brow_beacon_${sgn > 0 ? 'l' : 'r'}`, browLightGeo, matGlow, false);
        brow.position.set(sgn * 0.19 * S, L.hullY + 0.16 * S, L.hullD * 0.5 - 0.005 * S);
        chassisPivot.add(brow);
    }
    browLightGeo.dispose();

    const pylonGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.05 * S], [0.095 * S, 0.07 * S],
        [0.088 * S, 0.19 * S], [0.11 * S, 0.21 * S], [0, 0.21 * S]
    ], 16);
    const rotorPylon = markNamedPart(makeMesh('drone_rotor_pylon', pylonGeo, matDarkIron));
    rotorPylon.position.set(0, L.cowlY + 0.03 * S, L.rotorZ);
    chassisPivot.add(rotorPylon);

    const shroudGeo = new THREE.TorusGeometry(L.rShroud, L.rShroudTube, 12, 32);
    shroudGeo.rotateX(Math.PI * 0.5);
    const rotorShroud = markNamedPart(makeMesh('drone_rotor_shroud', bakeConvexEdgeHighlight(shroudGeo), matHull));
    rotorShroud.position.set(0, L.rotorY, L.rotorZ);
    chassisPivot.add(rotorShroud);

    const shroudLipGeo = new THREE.TorusGeometry(L.rShroud - 0.015 * S, 0.016 * S, 8, 28);
    shroudLipGeo.rotateX(Math.PI * 0.5);
    const shroudLip = makeMesh('drone_rotor_shroud_lip', shroudLipGeo, matDarkIron);
    shroudLip.position.set(0, L.rotorY + L.rShroudTube * 0.85, L.rotorZ);
    chassisPivot.add(shroudLip);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(
            `drone_shroud_vane_${i + 1}`,
            [ca * 0.075 * S, L.rotorY - 0.09 * S, L.rotorZ + sa * 0.075 * S],
            [ca * (L.rShroud - 0.01 * S), L.rotorY - 0.025 * S, L.rotorZ + sa * (L.rShroud - 0.01 * S)],
            0.018 * S,
            matDarkIron,
            { embed: 0.02 * S, parent: chassisPivot }
        );
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.rotorY + 0.01 * S, L.rotorZ], {
        role: 'lift_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.03 * S], [0.095 * S, -0.03 * S], [0.105 * S, 0.015 * S],
        [0.08 * S, 0.055 * S], [0.03 * S, 0.078 * S], [0, 0.082 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('drone_rotor_hub', hubGeo, matRotor)));
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBladeSpan - 0.06 * S, 0.016 * S, 0.072 * S, 0.006 * S, 1, 2.5));
    for (let b = 0; b < L.bladeCount; b++) {
        const ang = (b / L.bladeCount) * Math.PI * 2;
        const bladeHolder = makeOffsetGroup(rotorPivot, `rotor_blade_mount_${b + 1}`, { rot: [0, ang, 0] });
        const blade = makeMesh(`drone_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0.06 * S + (L.rBladeSpan - 0.06 * S) * 0.5, 0.006 * S, 0);
        blade.rotation.x = 0.22;
        bladeHolder.add(blade);
    }
    bladeGeo.dispose();

    if (L.hasArmorShroud) {
        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.065 * S, 0.022 * S, 2, 2.4));
        for (let g = 0; g < 4; g++) {
            const ang = g * Math.PI * 0.5;
            const guard = makeMesh(`drone_shroud_bumper_${g + 1}`, guardGeo, matRubber);
            guard.position.set(Math.sin(ang) * (L.rShroud + 0.028 * S), L.rotorY, L.rotorZ + Math.cos(ang) * (L.rShroud + 0.028 * S));
            guard.rotation.y = ang;
            chassisPivot.add(guard);
        }
        guardGeo.dispose();

        const ramGeo = makeTaperedTube([
            [-0.30 * S, L.hullY - 0.14 * S, 0.34 * S],
            [-0.25 * S, L.hullY - 0.14 * S, 0.48 * S],
            [0, L.hullY - 0.14 * S, 0.51 * S],
            [0.25 * S, L.hullY - 0.14 * S, 0.48 * S],
            [0.30 * S, L.hullY - 0.14 * S, 0.34 * S]
        ], 0.022 * S, 16, 8);
        chassisPivot.add(markNamedPart(makeMesh('drone_front_bumper_bar', ramGeo, matDarkIron)));
    }

    const shoulderMount = makeMesh('drone_arm_shoulder_mount', makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.055 * S], [0.052 * S, 0.07 * S], [0, 0.07 * S]
    ], 12), matDarkIron);
    shoulderMount.position.set(L.armMountX, L.armMountY - 0.01 * S, L.armMountZ);
    chassisPivot.add(shoulderMount);

    const armShoulderPivot = markNamedPart(mountPivotAtLocal('arm_shoulder_pivot', chassisPivot, [L.armMountX, L.armMountY, L.armMountZ], {
        role: 'repair_arm_shoulder', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-40, 45], y: [-35, 35] }
    }));
    const armShoulderOffset = makeOffsetGroup(armShoulderPivot, 'arm_shoulder_offset', { rot: [0.30, -0.10, 0] });

    const jointDrumGeo = makeLatheProfile([[0, -0.042 * S], [0.048 * S, -0.042 * S], [0.048 * S, 0.042 * S], [0, 0.042 * S]], 12);
    jointDrumGeo.rotateZ(Math.PI * 0.5);
    armShoulderOffset.add(makeMesh('drone_arm_shoulder_drum', jointDrumGeo, matBrass));

    const upperArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.upperArmLen, 0.072 * S, 0.016 * S, 2, 2.5));
    const upperArm = markNamedPart(makeMesh('drone_arm_upper', upperArmGeo, matHull));
    upperArm.position.set(0, -L.upperArmLen * 0.5, 0);
    armShoulderOffset.add(upperArm);

    const armElbowPivot = markNamedPart(mountPivotAtLocal('arm_elbow_pivot', armShoulderOffset, [0, -L.upperArmLen, 0], {
        role: 'repair_arm_elbow', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-80, 30] }
    }));
    const armElbowOffset = makeOffsetGroup(armElbowPivot, 'arm_elbow_offset', { rot: [-0.42, 0, 0] });
    armElbowOffset.add(makeMesh('drone_arm_elbow_drum', jointDrumGeo, matBrass));
    jointDrumGeo.dispose();

    const forearmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, L.forearmLen, 0.015 * S, 2, 2.5));
    const forearm = markNamedPart(makeMesh('drone_arm_forearm', forearmGeo, matTrim));
    forearm.position.set(0, 0, L.forearmLen * 0.5);
    armElbowOffset.add(forearm);

    buildTelescopingPiston(
        'repair_arm_piston',
        armShoulderOffset,
        [0, -0.05 * S, 0.048 * S],
        armElbowOffset,
        [0, 0.042 * S, 0.11 * S],
        [0.017 * S, 0.010 * S],
        { cylinder: matDarkIron, rod: matChrome }
    );

    const welderWristPivot = markNamedPart(mountPivotAtLocal('welder_wrist_pivot', armElbowOffset, [0, 0, L.forearmLen], {
        role: 'welder_wrist', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] }
    }));
    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.035 * S], [0.028 * S, 0.075 * S],
        [0.018 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    nozzleGeo.rotateX(Math.PI * 0.5);
    welderWristPivot.add(markNamedPart(makeMesh('drone_welder_nozzle', nozzleGeo, matBrass)));
    const arcTip = makeMesh('drone_welder_plasma_tip', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false);
    arcTip.position.set(0, 0, 0.112 * S);
    welderWristPivot.add(arcTip);

    const prongGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.075 * S, 0.004 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const prong = makeMesh(`drone_welder_prong_${sgn > 0 ? 'l' : 'r'}`, prongGeo, matDarkIron);
        prong.position.set(sgn * 0.034 * S, 0, 0.068 * S);
        prong.rotation.y = -sgn * 0.22;
        welderWristPivot.add(prong);
    }
    prongGeo.dispose();

    const scannerBracket = makeMesh('drone_scanner_bracket', makeRoundedBox(0.07 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.5), matDarkIron);
    scannerBracket.position.set(-0.22 * S, 0.34 * S, 0.24 * S);
    const scannerBody = markNamedPart(makeMesh('drone_scanner_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.18 * S, 0.025 * S, 2, 2.4)), matTrim));
    scannerBody.position.set(-0.22 * S, 0.28 * S, 0.28 * S);
    const scannerLens = makeMesh('drone_scanner_lens', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    scannerLens.position.set(-0.22 * S, 0.28 * S, 0.365 * S);
    chassisPivot.add(scannerBracket, scannerBody, scannerLens);

    if (L.hasRepairPack) {
        const rackBack = markNamedPart(makeMesh('drone_pack_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.24 * S, 0.34 * S, 0.015 * S, 2, 2.5)), matDarkIron));
        rackBack.position.set(-L.hullW * 0.5 - 0.04 * S, L.hullY - 0.01 * S, -0.04 * S);
        chassisPivot.add(rackBack);

        const canGeo = makeLatheProfile([
            [0, -0.13 * S], [0.056 * S, -0.13 * S], [0.062 * S, -0.11 * S],
            [0.062 * S, 0.11 * S], [0.056 * S, 0.13 * S], [0, 0.13 * S]
        ], 14);
        const capGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.025 * S], [0, 0.025 * S]], 12);
        const bandGeo = new THREE.TorusGeometry(0.063 * S, 0.008 * S, 8, 16);
        bandGeo.rotateX(Math.PI * 0.5);
        for (const sz of [-1, 1]) {
            const zPos = -0.04 * S + sz * 0.082 * S;
            const can = makeMesh(`drone_nanogel_canister_${sz > 0 ? 'f' : 'b'}`, canGeo, matHull);
            can.position.set(-L.hullW * 0.5 - 0.11 * S, L.hullY - 0.01 * S, zPos);
            const cap = makeMesh(`drone_nanogel_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
            cap.position.set(-L.hullW * 0.5 - 0.11 * S, L.hullY + 0.115 * S, zPos);
            const band = makeMesh(`drone_nanogel_gauge_${sz > 0 ? 'f' : 'b'}`, bandGeo, matGlow, false);
            band.position.set(-L.hullW * 0.5 - 0.11 * S, L.hullY + 0.03 * S, zPos);
            chassisPivot.add(can, cap, band);
        }
        canGeo.dispose();
        capGeo.dispose();
        bandGeo.dispose();

        const hoseGeo = makeTaperedTube([
            [-L.hullW * 0.5 - 0.11 * S, L.hullY - 0.12 * S, -0.12 * S],
            [-L.hullW * 0.5 - 0.12 * S, L.hullY - 0.17 * S, -0.24 * S],
            [-0.24 * S, L.hullY - 0.14 * S, -0.34 * S],
            [-0.14 * S, L.hullY - 0.08 * S, -0.38 * S]
        ], 0.018 * S, 14, 8);
        chassisPivot.add(makeMesh('drone_nanogel_hose', hoseGeo, matRubber));
    }

    const antMount = makeMesh('drone_antenna_mount', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.016 * S, 1, 2.5), matDarkIron);
    antMount.position.set(0.33 * S, L.hullY + 0.10 * S, -0.42 * S);
    const antMast = makeStrutBetween(
        'drone_antenna_mast',
        [0.33 * S, L.hullY + 0.12 * S, -0.42 * S],
        [0.37 * S, L.hullY + 0.56 * S, -0.48 * S],
        [0.016 * S, 0.008 * S],
        matChrome,
        { embed: 0.015 * S, parent: chassisPivot }
    );
    const antDishGeo = makeLatheProfile([[0, 0], [0.075 * S, 0.025 * S], [0.075 * S, 0.038 * S], [0.015 * S, 0.015 * S], [0, 0.015 * S]], 14);
    antDishGeo.rotateX(Math.PI * 0.5);
    const antDish = markNamedPart(makeMesh('drone_comm_dish', antDishGeo, matTrim));
    antDish.position.set(0.355 * S, L.hullY + 0.36 * S, -0.455 * S);
    antDish.rotation.set(-0.25, 0.35, 0);
    const antBeacon = makeMesh('drone_antenna_beacon', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    antBeacon.position.set(0.37 * S, L.hullY + 0.57 * S, -0.48 * S);
    chassisPivot.add(antMount, antDish, antBeacon);
    void antMast;

    const rearBayGeo = makeRecessedPanel(0.30 * S, 0.24 * S, 0.08 * S, 0.03 * S, 0.045 * S, 0.01 * S, { face: '-z' });
    const rearBay = markNamedPart(makeMesh('drone_reactor_bay', rearBayGeo, matDarkIron));
    rearBay.position.set(0, L.hullY + 0.01 * S, -L.hullD * 0.5 + 0.01 * S);
    chassisPivot.add(rearBay);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.hullY + 0.01 * S, -L.hullD * 0.5 - 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(markNamedPart(makeMesh('drone_reactor_core', coreGemGeo, matGlow, false)));
    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.014 * S, 8, 18);
    corePivot.add(makeMesh('drone_reactor_ring', coreRingGeo, matBrass));

    const thrusterGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.06 * S], [0.072 * S, 0.14 * S],
        [0.056 * S, 0.14 * S], [0.056 * S, 0.04 * S], [0, 0.04 * S]
    ], 14);
    thrusterGeo.rotateX(-Math.PI * 0.5);
    const exhaustCoreGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nozzle = markNamedPart(makeMesh(`drone_thruster_${tag}`, thrusterGeo, matDarkIron));
        nozzle.position.set(sgn * 0.25 * S, L.hullY - 0.04 * S, -L.hullD * 0.5 + 0.02 * S);
        const exhaust = makeMesh(`drone_thruster_glow_${tag}`, exhaustCoreGeo, matGlow, false);
        exhaust.position.set(sgn * 0.25 * S, L.hullY - 0.04 * S, -L.hullD * 0.5 - 0.055 * S);
        chassisPivot.add(nozzle, exhaust);
    }
    thrusterGeo.dispose();
    exhaustCoreGeo.dispose();

    const louverGeo = makeRoundedBox(0.32 * S, 0.02 * S, 0.055 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`drone_rear_louver_${f + 1}`, louverGeo, matDarkIron);
        fin.position.set(0, L.cowlY + 0.05 * S, -0.22 * S - f * 0.055 * S);
        chassisPivot.add(fin);
    }
    louverGeo.dispose();

    const diagDrumGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.045 * S], [0, 0.045 * S]], 16);
    diagDrumGeo.rotateZ(-Math.PI * 0.5);
    const diagDrum = makeMesh('drone_diag_gauge_drum', diagDrumGeo, matBrass);
    diagDrum.position.set(L.hullW * 0.5 + 0.022 * S, L.hullY + 0.03 * S, -0.16 * S);
    chassisPivot.add(diagDrum);

    const portFlangeGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S], [0.048 * S, 0.03 * S], [0.048 * S, 0.06 * S], [0, 0.06 * S]], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`drone_dock_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matDarkIron);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.hullW * 0.5 + 0.015 * S), L.hullY - 0.08 * S, 0.16 * S);
        chassisPivot.add(portMesh);
    }
    portFlangeGeo.dispose();

    const matStencil = makeCanvasDecal('mat_drone_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(16, 20, w - 32, h - 40);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(22, 26, w - 44, h - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 42, 46, 16);
        ctx2d.fillRect(51, 27, 16, 46);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RPR-07', 98, h * 0.5 + 2, w - 126);
    }, { width: 256, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });

    mountSurfaceDecal('drone_side_stencil', hullMain, matStencil, [0.30 * S, 0.15 * S], {
        face: '+x', offsetUV: [0.08 * S, 0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    const matGauge = makeCanvasDecal('mat_drone_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });

    mountSurfaceDecal('drone_pressure_gauge', diagDrum, matGauge, [L.rGauge * 1.75, L.rGauge * 1.75], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    addSocket('claw_tip', welderWristPivot, [0, 0, 0.125 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'tool'] });
    addSocket('port_a', chassisPivot, [-L.hullW * 0.5 - 0.075 * S, L.hullY - 0.08 * S, 0.16 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [L.hullW * 0.5 + 0.075 * S, L.hullY - 0.08 * S, 0.16 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx_1', chassisPivot, [0.25 * S, L.hullY - 0.04 * S, -L.hullD * 0.5 - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.25 * S, L.hullY - 0.04 * S, -L.hullD * 0.5 - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMain, { name: 'col_drone_hull', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(rotorShroud, { name: 'col_drone_shroud', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider([upperArm, forearm], { name: 'col_drone_repair_arm', type: 'box', parentNode: armShoulderOffset, layer: 'mechanism' });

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