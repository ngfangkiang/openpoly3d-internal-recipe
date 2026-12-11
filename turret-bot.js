// Asset: turret_bot | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism (4-Legged Sentry Walker)
// Hierarchy: anim_root -> chassis_pivot -> leg_l1..r2_pivot + turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot

export const meta = {
    id: 'turret_bot',
    name: 'Autonomous Sentry Turret Bot',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'articulated_walker'],
    sceneTags: ['turret', 'bot', 'sentry', 'robot', 'mech', 'scifi', 'defense'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_olive', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSidePods: { type: 'boolean', group: 'structure', default: true },
        hasShieldBaffle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Sentry',
            values: { colorway: 'orbital_white', accentColor: '', legSpread: 1.0, hasSidePods: true, hasShieldBaffle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Recon Pod',
            values: { colorway: 'tactical_olive', accentColor: '', legSpread: 0.85, hasSidePods: false, hasShieldBaffle: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Turret',
            values: { colorway: 'hazard_yellow', accentColor: '', legSpread: 1.2, hasSidePods: true, hasShieldBaffle: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Perimeter Alert',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', legSpread: 1.05, hasSidePods: true, hasShieldBaffle: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Bastion',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', legSpread: 1.15, hasSidePods: false, hasShieldBaffle: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['scifi_ammo_crate', 'perimeter_laser_pylon', 'space_cargo_drone', 'defense_radar_dish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_olive', 'hazard_yellow'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasSidePods = options.hasSidePods !== undefined ? Boolean(options.hasSidePods) : true;
    const hasShieldBaffle = options.hasShieldBaffle !== undefined ? Boolean(options.hasShieldBaffle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasSidePods, hasShieldBaffle, nightMode, scale: S });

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
        orbital_white: { armor: '#E4EAF0', trim: '#2F6FD6', frame: '#323842', chrome: '#C2CEDB', rubber: '#1F2329', glow: '#00E5FF' },
        tactical_olive: { armor: '#5A6E4A', trim: '#D4A24C', frame: '#2B3038', chrome: '#B8C4D0', rubber: '#1D2126', glow: '#FF9E2C' },
        hazard_yellow: { armor: '#E6A82E', trim: '#2E333B', frame: '#303640', chrome: '#C8D2DC', rubber: '#1E2228', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 0.78 * S,
        hullW: 0.86 * S,
        hullH: 0.30 * S,
        hullD: 0.88 * S,
        rCoxa: 0.44 * S,
        rKnee: 0.82 * S * legSpread,
        rFoot: 1.06 * S * legSpread,
        footH: 0.10 * S,
        turretY: 0.36 * S,
        headW: 0.72 * S,
        headH: 0.46 * S,
        headD: 0.78 * S,
        rSlew: 0.29 * S,
        rEye: 0.105 * S,
        barrelLen: 0.74 * S,
        barrelSepX: 0.16 * S,
        rBarrel: 0.044 * S,
        recoilStroke: 0.18 * S,
        hasSidePods,
        hasShieldBaffle
    });

    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.28,
        metalness: 0.20,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.14
    });
    const matFrame = makeMat('mat_turret_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_turret_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#9BE0FF',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.35);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-10, 10], y: [-12, 12], z: [-10, 10] }
    }));

    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.055 * S, 2, 2.55));
    chassisPivot.add(markNamedPart(makeMesh('turret_chassis_hull', hullGeo, matArmor)));
    hullGeo.dispose();

    const bellyCoreGeo = makeLatheProfile([
        [0, -0.10 * S],
        [0.24 * S, -0.10 * S],
        [0.32 * S, -0.02 * S],
        [0.32 * S, 0.06 * S],
        [0, 0.06 * S]
    ], 14);
    const bellyCore = makeMesh('turret_belly_core', bellyCoreGeo, matFrame);
    bellyCore.position.set(0, -L.hullH * 0.5 + 0.01 * S, 0);
    chassisPivot.add(bellyCore);
    bellyCoreGeo.dispose();

    const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.78, 0.055 * S, L.hullD * 0.78, 0.018 * S, 2, 2.5));
    const topCollar = makeMesh('turret_chassis_collar', topCollarGeo, matTrim);
    topCollar.position.set(0, L.hullH * 0.5 + 0.018 * S, 0);
    chassisPivot.add(topCollar);
    topCollarGeo.dispose();

    const frontSensor = makeMesh('turret_chassis_front_sensor', makeRecessedPanel(0.28 * S, 0.12 * S, 0.08 * S, 0.022 * S, 0.04 * S, 0.008 * S), matFrame);
    frontSensor.position.set(0, 0, L.hullD * 0.5 - 0.015 * S);
    const rearManifold = makeMesh('turret_chassis_rear_vent', makeRecessedPanel(0.36 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.04 * S, 0.008 * S), matFrame);
    rearManifold.rotation.y = Math.PI;
    rearManifold.position.set(0, 0, -L.hullD * 0.5 + 0.015 * S);
    chassisPivot.add(frontSensor, rearManifold);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.025 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`chassis_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
            bumper.position.set(sx * (L.hullW * 0.44), 0.02 * S, sz * (L.hullD * 0.44));
            bumper.rotation.y = Math.PI * 0.25;
            chassisPivot.add(bumper);
        }
    }
    bumperGeo.dispose();

    let sampleLegLen = 0.85 * S;
    const legAngles = [['l', 1, 45], ['l', 2, 135], ['r', 1, -45], ['r', 2, -135]];
    const drumGeo = makeLatheProfile([
        [0, -0.095 * S],
        [0.075 * S, -0.095 * S],
        [0.075 * S, 0.095 * S],
        [0, 0.095 * S]
    ], 12);
    drumGeo.rotateZ(Math.PI * 0.5);

    for (const [side, idx, degA] of legAngles) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.03 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, 0.22 * S, cz * L.rKnee],
            footPos: [sx * L.rFoot, -L.hipY + L.footH * 0.5, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaCap = makeMesh(`coxa_housing_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.17 * S, 0.18 * S, 0.03 * S, 2, 2.55)), matFrame);
        leg.coxaPivot.add(coxaCap);

        makeStrutBetween(`femur_strut_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.068 * S, 0.056 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(`femur_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.13 * S, leg.femurLength * 0.68, 0.025 * S, 2, 2.55)), matArmor);
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.035 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor);

        const kneeDrum = makeMesh(`knee_drum_${side}${idx}`, drumGeo, matChrome);
        const kneeArmor = makeMesh(`knee_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.55)), matTrim);
        kneeArmor.position.set(0, 0.035 * S, 0.035 * S);
        leg.kneePivot.add(kneeDrum, kneeArmor);

        makeStrutBetween(`tibia_strut_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.058 * S, 0.042 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaGuard = makeMesh(`tibia_guard_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, leg.tibiaLength * 0.54, 0.13 * S, 0.022 * S, 2, 2.55)), matArmor);
        tibiaGuard.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5, leg.footEndLocal[2] * 0.5 + 0.042 * S);
        tibiaGuard.rotation.x = -tibiaTilt;

        const footPad = makeMesh(`foot_pad_${side}${idx}`, makeRoundedBox(0.22 * S, L.footH, 0.26 * S, 0.025 * S, 2, 2.5), matRubber);
        footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);
        const footToe = makeMesh(`foot_toe_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.068 * S, 0.11 * S, 0.018 * S, 2, 2.5)), matArmor);
        footToe.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.012 * S, leg.footEndLocal[2] + 0.13 * S);
        leg.kneePivot.add(tibiaGuard, footPad, footToe);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.44 - 0.065 * S, leg.femurEndLocal[2] * 0.44],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.032 * S, 0.018 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }
    drumGeo.dispose();

    const slewGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew, 0],
        [L.rSlew, 0.055 * S],
        [L.rSlew * 0.84, 0.09 * S],
        [0, 0.09 * S]
    ], 16);
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewGeo, matFrame));
    slewRing.position.set(0, L.hullH * 0.5 + 0.03 * S, 0);
    chassisPivot.add(slewRing);
    slewGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const headHull = markNamedPart(makeMesh('turret_head_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.065 * S, 2, 2.55)), matArmor));
    headHull.position.set(0, 0.14 * S, -0.02 * S);
    turretYaw.add(headHull);

    const topHatch = markNamedPart(makeMesh('turret_top_hatch', bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.70, 0.06 * S, L.headD * 0.66, 0.018 * S, 2, 2.5)), matTrim));
    topHatch.position.set(0, 0.14 * S + L.headH * 0.5 + 0.02 * S, -0.04 * S);
    turretYaw.add(topHatch);

    const matTopStencil = makeCanvasDecal('mat_turret_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(24, 24, w - 48, h - 48);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SENTRY-04', w * 0.5, h * 0.44, w - 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('AUTO TURRET', w * 0.5, h * 0.72, w - 96);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('turret_top_stencil', topHatch, matTopStencil, [L.headW * 0.52, L.headD * 0.34], {
        face: '+y',
        surfaceOffset: 0.005 * S,
        parent: turretYaw
    });

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.headH * 0.66, L.headD * 0.74, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_cheek_plate_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sgn * (L.headW * 0.5 + 0.015 * S), 0.14 * S, -0.02 * S);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const opticBezel = makeMesh('turret_optic_bezel', makeRecessedPanel(0.32 * S, 0.22 * S, 0.10 * S, 0.03 * S, 0.05 * S, 0.012 * S), matFrame);
    opticBezel.position.set(0, 0.20 * S, L.headD * 0.5 - 0.04 * S);
    turretYaw.add(opticBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, 0.20 * S, L.headD * 0.5 - 0.015 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const eyeCore = makeMesh('turret_cyclops_core', new THREE.SphereGeometry(L.rEye * 0.74, 14, 10), matGlow, false);
    eyeCore.scale.set(1.0, 1.0, 0.55);
    const eyeLens = makeMesh('turret_cyclops_lens', new THREE.SphereGeometry(L.rEye, 16, 12), matGlass, false);
    eyeLens.scale.set(1.0, 1.0, 0.52);
    eyeLens.position.set(0, 0, 0.018 * S);
    corePivot.add(eyeCore, eyeLens);

    const batteryPack = markNamedPart(makeMesh('turret_rear_battery', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.34 * S, 0.24 * S, 0.035 * S, 2, 2.55)), matFrame));
    batteryPack.position.set(0, 0.15 * S, -L.headD * 0.5 - 0.08 * S);
    const batteryBar = makeMesh('turret_battery_status_bar', makeRoundedBox(0.28 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    batteryBar.position.set(0, 0.25 * S, -L.headD * 0.5 - 0.195 * S);
    turretYaw.add(batteryPack, batteryBar);

    const finGeo = makeRoundedBox(0.36 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`turret_rear_fin_${i + 1}`, finGeo, matChrome);
        fin.position.set(0, 0.04 * S + i * 0.072 * S, -L.headD * 0.5 - 0.19 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const mastBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.045 * S, 0.06 * S], [0, 0.06 * S]], 10);
    const mastBase = makeMesh('turret_comms_base', mastBaseGeo, matFrame);
    mastBase.position.set(0.24 * S, 0.14 * S + L.headH * 0.5 - 0.01 * S, -0.24 * S);
    const mastWhip = makeMesh('turret_comms_whip', makeRoundedBox(0.024 * S, 0.36 * S, 0.024 * S, 0.008 * S, 1, 2.6), matChrome);
    mastWhip.position.set(0.24 * S, 0.14 * S + L.headH * 0.5 + 0.21 * S, -0.25 * S);
    mastWhip.rotation.x = -0.10;
    const mastTip = makeMesh('turret_comms_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    mastTip.position.set(0.24 * S, 0.14 * S + L.headH * 0.5 + 0.39 * S, -0.27 * S);
    turretYaw.add(mastBase, mastWhip, mastTip);
    mastBaseGeo.dispose();

    const rangePod = makeMesh('turret_rangefinder_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matFrame);
    rangePod.position.set(-0.26 * S, 0.14 * S + L.headH * 0.5 + 0.05 * S, 0.14 * S);
    const rangeLens = makeMesh('turret_rangefinder_lens', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    rangeLens.scale.set(1, 1, 0.45);
    rangeLens.position.set(-0.26 * S, 0.14 * S + L.headH * 0.5 + 0.05 * S, 0.25 * S);
    turretYaw.add(rangePod, rangeLens);

    if (L.hasSidePods) {
        const podGeo = makeRecessedPanel(0.20 * S, 0.22 * S, 0.36 * S, 0.028 * S, 0.06 * S, 0.012 * S);
        const capGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.04 * S], [0, 0.055 * S]], 8);
        capGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const pod = markNamedPart(makeMesh(`turret_side_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matArmor));
            pod.position.set(sgn * (L.headW * 0.5 + 0.13 * S), 0.16 * S, -0.02 * S);
            turretYaw.add(pod);
            const warhead = makeMesh(`turret_pod_warhead_${sgn > 0 ? 'l' : 'r'}`, capGeo, matTrim);
            warhead.position.set(sgn * (L.headW * 0.5 + 0.13 * S), 0.16 * S, 0.14 * S);
            turretYaw.add(warhead);
        }
        podGeo.dispose();
        capGeo.dispose();
    }

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.03 * S, L.headD * 0.44], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 12] }
    }));

    const gunCradle = makeMesh('turret_gun_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.22 * S, 0.025 * S, 2, 2.5)), matFrame);
    gunCradle.position.set(0, 0, 0.06 * S);
    const ammoBox = makeMesh('turret_underbarrel_ammo', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.22 * S, 0.02 * S, 2, 2.5)), matTrim);
    ammoBox.position.set(0, -0.11 * S, 0.08 * S);
    barrelPitch.add(gunCradle, ammoBox);

    if (L.hasShieldBaffle) {
        const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.26 * S, 0.05 * S, 0.014 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const baffle = makeMesh(`turret_shield_baffle_${sgn > 0 ? 'l' : 'r'}`, baffleGeo, matArmor);
            baffle.position.set(sgn * 0.25 * S, 0.04 * S, 0.14 * S);
            baffle.rotation.y = sgn * 0.28;
            barrelPitch.add(baffle);
        }
        baffleGeo.dispose();
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.10 * S], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.25, 0],
        [L.rBarrel * 1.25, 0.24 * S],
        [L.rBarrel, 0.26 * S],
        [L.rBarrel * 0.92, L.barrelLen - 0.12 * S],
        [L.rBarrel * 1.22, L.barrelLen - 0.10 * S],
        [L.rBarrel * 1.22, L.barrelLen],
        [0, L.barrelLen]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.48, 0],
        [L.rBarrel * 1.48, 0.06 * S],
        [0, 0.06 * S]
    ], 12);
    collarGeo.rotateX(Math.PI * 0.5);

    const tipGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.72, 0],
        [L.rBarrel * 0.72, 0.04 * S],
        [0, 0.04 * S]
    ], 10);
    tipGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = markNamedPart(makeMesh(`turret_barrel_${tag}`, barrelGeo, matFrame));
        barrel.position.set(sgn * L.barrelSepX, 0, 0);
        const collar = makeMesh(`turret_barrel_collar_${tag}`, collarGeo, matChrome);
        collar.position.set(sgn * L.barrelSepX, 0, 0.32 * S);
        const muzzleRing = makeMesh(`turret_muzzle_ring_${tag}`, tipGeo, matChrome);
        muzzleRing.position.set(sgn * L.barrelSepX, 0, L.barrelLen - 0.01 * S);
        recoilPivot.add(barrel, collar, muzzleRing);
    }
    barrelGeo.dispose();
    collarGeo.dispose();
    tipGeo.dispose();

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_rail', turretYaw, [0, 0.14 * S + L.headH * 0.5 + 0.055 * S, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_turret_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 4
        }
    });
}