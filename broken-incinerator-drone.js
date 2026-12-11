// Asset: broken_incinerator_drone | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'broken_incinerator_drone',
    name: 'Broken Incinerator Drone',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hazard_debris', 'flamethrower_turret'],
    sceneTags: ['drone', 'incinerator', 'broken', 'factory', 'machinery', 'industrial', 'damaged', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'charred_steel', 'foundry_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorBlades: { type: 'number', group: 'proportion', default: 4, min: 2, max: 6, step: 1 },
        damageState: { type: 'select', group: 'structure', default: 'crashed', options: ['crashed', 'salvaged', 'smoldering'] },
        hasFuelTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crashed Hazard Unit',
            values: { colorway: 'hazard_amber', accentColor: '', rotorBlades: 4, damageState: 'crashed', hasFuelTank: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Salvage Hull',
            values: { colorway: 'charred_steel', accentColor: '', rotorBlades: 2, damageState: 'salvaged', hasFuelTank: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Smoldering Rig',
            values: { colorway: 'foundry_crimson', accentColor: '', rotorBlades: 6, damageState: 'smoldering', hasFuelTank: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ember Fault',
            values: { colorway: 'hazard_amber', accentColor: '#FF6A00', rotorBlades: 4, damageState: 'smoldering', hasFuelTank: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Salvaged 3-Blade Frame',
            values: { colorway: 'charred_steel', accentColor: '#00E5FF', rotorBlades: 3, damageState: 'salvaged', hasFuelTank: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['incinerator_fuel_canister', 'factory_slag_furnace', 'hazard_repair_crane', 'burnt_warning_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'charred_steel', 'foundry_crimson'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorBlades = clampInt(options.rotorBlades, 2, 6, 4);
    const damageState = pick(options.damageState, ['crashed', 'salvaged', 'smoldering'], 'crashed');
    const hasFuelTank = options.hasFuelTank !== undefined ? Boolean(options.hasFuelTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorBlades, damageState, hasFuelTank, nightMode, scale: S });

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
        hazard_amber: { armor: '#D6922B', trim: '#383E47', steel: '#B4BFC9', rubber: '#262930', scorch: '#2C2826', glow: '#FF6A1A', tank: '#C4452B' },
        charred_steel: { armor: '#5D6672', trim: '#2E333B', steel: '#C2CCD6', rubber: '#22252B', scorch: '#242220', glow: '#FF9E2C', tank: '#6B727A' },
        foundry_crimson: { armor: '#B53B34', trim: '#343942', steel: '#C9B382', rubber: '#25272E', scorch: '#2B2422', glow: '#FF4518', tank: '#D4942A' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padH: damageState === 'crashed' ? 0.08 * S : 0,
        chassisY: (damageState === 'crashed' ? 0.42 : 0.36) * S,
        hullW: 0.72 * S,
        hullH: 0.42 * S,
        hullD: 0.78 * S,
        armSpanX: 0.72 * S,
        armY: 0.10 * S,
        rRotor: 0.25 * S,
        rDuctOuter: 0.31 * S,
        rDuctInner: 0.27 * S,
        rHub: 0.068 * S,
        rCore: 0.11 * S,
        rTank: 0.125 * S,
        tankLen: 0.44 * S,
        turretY: -0.21 * S,
        turretZ: 0.18 * S,
        rNozzle: 0.056 * S,
        skidX: 0.40 * S,
        skidDropY: -0.32 * S,
        skidLen: 0.76 * S,
        rSkidTube: 0.024 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matArmor = makeMat('mat_drone_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.36, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTank = makeMat('mat_drone_tank', 'cloth_accent', {
        color: pal.tank, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.42, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_drone_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal', weathering: 'subtle'
    });
    const matScorch = makeMat('mat_drone_scorch', 'secondary_trim', {
        color: pal.scorch, roughness: 0.76, metalness: 0.28, hdrMetalness: 0.45, microKind: 'stone'
    });
    const matSteel = makeMat('mat_drone_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#2A3642', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matEmber = makeMat('mat_drone_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_armor) matByName.mat_drone_armor.color.set(p.armor);
        if (matByName.mat_drone_tank) matByName.mat_drone_tank.color.set(p.tank);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.trim);
        if (matByName.mat_drone_scorch) matByName.mat_drone_scorch.color.set(p.scorch);
        if (matByName.mat_drone_steel) matByName.mat_drone_steel.color.set(p.steel);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.steel);
        if (matByName.mat_drone_rubber) matByName.mat_drone_rubber.color.set(p.rubber);
        if (matByName.mat_drone_ember) {
            matByName.mat_drone_ember.color.set(g);
            setDayEmissive(matByName.mat_drone_ember, g, 0.45);
            setNightEmissive(matByName.mat_drone_ember, g, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.chassisY, 0], {
        role: 'chassis_root', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const tiltRot = damageState === 'crashed' ? [0.03, 0, -0.06] : (damageState === 'smoldering' ? [0.02, 0, -0.03] : [0, 0, 0]);
    const chassisOffset = makeOffsetGroup(chassisPivot, 'chassis_offset', { rot: tiltRot, pos: [0, 0, 0] });

    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.065 * S, 2, smooth));
    const hullMesh = markNamedPart(makeMesh('drone_hull_main', hullGeo, matArmor));
    chassisOffset.add(hullMesh);

    const upperCowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.84, 0.11 * S, L.hullD * 0.82, 0.035 * S, 2, smooth, 0.86));
    const upperCowl = makeMesh('drone_upper_cowl', upperCowlGeo, matFrame);
    upperCowl.position.set(0, L.hullH * 0.5 + 0.038 * S, -0.02 * S);
    chassisOffset.add(upperCowl);

    const bellyPanGeo = makeRoundedBox(L.hullW * 0.78, 0.09 * S, L.hullD * 0.78, 0.028 * S, 2, 2.5);
    const bellyPan = makeMesh('drone_belly_pan', bellyPanGeo, matScorch);
    bellyPan.position.set(0, -L.hullH * 0.5 - 0.022 * S, 0);
    chassisOffset.add(bellyPan);

    const frontBayGeo = makeRecessedPanel(0.46 * S, 0.24 * S, 0.08 * S, 0.042 * S, 0.048 * S, 0.012 * S, { face: '+z' });
    const frontBay = makeMesh('drone_optic_bay', frontBayGeo, matFrame);
    frontBay.position.set(0, 0.02 * S, L.hullD * 0.5 + 0.012 * S);
    chassisOffset.add(frontBay);

    const opticRingGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.055 * S], [0.088 * S, 0.072 * S], [0, 0.072 * S]
    ], lodSeg(14, 10));
    opticRingGeo.rotateX(Math.PI * 0.5);
    const opticHousing = markNamedPart(makeMesh('drone_optic_housing', opticRingGeo, matSteel));
    opticHousing.position.set(0.03 * S, 0.02 * S, L.hullD * 0.5 + 0.018 * S);
    chassisOffset.add(opticHousing);

    const opticIris = makeMesh('drone_optic_iris', new THREE.SphereGeometry(0.054 * S, 10, 8), matEmber, false);
    opticIris.scale.set(1, 1, 0.42);
    opticIris.position.set(0.03 * S, 0.02 * S, L.hullD * 0.5 + 0.078 * S);
    chassisOffset.add(opticIris);

    const opticGlass = makeMesh('drone_optic_lens', new THREE.SphereGeometry(0.078 * S, 12, 10), matGlass, false);
    opticGlass.scale.set(1, 1, 0.36);
    opticGlass.position.set(0.03 * S, 0.02 * S, L.hullD * 0.5 + 0.088 * S);
    chassisOffset.add(opticGlass);

    const browGuard = makeMesh('drone_optic_brow', makeRoundedBox(0.24 * S, 0.034 * S, 0.095 * S, 0.01 * S, 1, 2.5), matArmor);
    browGuard.position.set(0.03 * S, 0.135 * S, L.hullD * 0.5 + 0.052 * S);
    browGuard.rotation.z = -0.14;
    chassisOffset.add(browGuard);

    for (const sgn of [-1, 1]) {
        const intake = makeMesh(`drone_side_intake_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.06 * S, 0.18 * S, 0.36 * S, 0.028 * S, 0.035 * S, 0.008 * S, { face: sgn > 0 ? '+x' : '-x' }), matFrame);
        intake.position.set(sgn * (L.hullW * 0.5 + 0.008 * S), -0.02 * S, -0.04 * S);
        chassisOffset.add(intake);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisOffset, [-0.18 * S, 0.12 * S, 0.18 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -L.rCore * 0.72], [L.rCore * 0.75, -L.rCore * 0.52], [L.rCore, 0],
        [L.rCore * 0.75, L.rCore * 0.52], [0, L.rCore * 0.72]
    ], lodSeg(12, 8));
    corePivot.add(makeMesh('drone_incinerator_core', coreGeo, matEmber, false));
    const coreCageGeo = makeRoundedBox(0.026 * S, L.rCore * 1.55, 0.026 * S, 0.006 * S, 1, 2.4);
    for (let c = 0; c < 3; c++) {
        const ang = (c * Math.PI * 2) / 3;
        const bar = makeMesh(`drone_core_cage_${c + 1}`, coreCageGeo, matFrame);
        bar.position.set(Math.cos(ang) * L.rCore * 0.92, 0, Math.sin(ang) * L.rCore * 0.92);
        corePivot.add(bar);
    }
    coreCageGeo.dispose();

    const crackedPlate = markNamedPart(makeMesh('drone_cracked_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.045 * S, 0.30 * S, 0.012 * S, 2, 2.4)), matScorch));
    crackedPlate.position.set(-0.26 * S, L.hullH * 0.5 + 0.075 * S, 0.22 * S);
    crackedPlate.rotation.set(-0.24, 0.18, 0.44);
    chassisOffset.add(crackedPlate);

    const boomL = makeStrutBetween('drone_arm_boom_l', [L.hullW * 0.44, L.armY, 0.04 * S], [L.armSpanX - L.rDuctOuter * 0.78, L.armY + 0.04 * S, 0.04 * S], [0.062 * S, 0.050 * S], matFrame, { embed: 0.03 * S, radialSeg: 10, parent: chassisOffset });
    const collarL = makeMesh('drone_arm_collar_l', makeRoundedBox(0.09 * S, 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.5), matSteel);
    collarL.position.set(L.hullW * 0.5 + 0.01 * S, L.armY, 0.04 * S);
    chassisOffset.add(collarL);

    const ductProfile = [
        [L.rDuctInner, -0.075 * S], [L.rDuctOuter, -0.068 * S], [L.rDuctOuter + 0.012 * S, 0],
        [L.rDuctOuter, 0.068 * S], [L.rDuctInner, 0.075 * S], [L.rDuctInner - 0.008 * S, 0], [L.rDuctInner, -0.075 * S]
    ];
    const ductL = markNamedPart(makeMesh('drone_rotor_duct_l', makeLatheProfile(ductProfile, lodSeg(20, 14)), matArmor));
    ductL.position.set(L.armSpanX, L.armY + 0.04 * S, 0.04 * S);
    chassisOffset.add(ductL);

    for (let s = 0; s < 3; s++) {
        const ang = (s * Math.PI * 2) / 3 + 0.35;
        makeStrutBetween(
            `drone_duct_spoke_l_${s + 1}`,
            [L.armSpanX, L.armY + 0.01 * S, 0.04 * S],
            [L.armSpanX + Math.cos(ang) * L.rDuctInner, L.armY + 0.01 * S, 0.04 * S + Math.sin(ang) * L.rDuctInner],
            0.016 * S, matFrame, { embed: 0.02 * S, radialSeg: 6, parent: chassisOffset }
        );
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisOffset, [L.armSpanX, L.armY + 0.04 * S, 0.04 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rHub, -0.05 * S], [L.rHub, 0.045 * S], [L.rHub * 0.55, 0.085 * S], [0, 0.092 * S]
    ], lodSeg(12, 8));
    rotorPivot.add(makeMesh('drone_rotor_hub_l', hubGeo, matRotor));

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor - L.rHub * 0.5, 0.014 * S, 0.058 * S, 0.005 * S, 1, 2.4));
    for (let b = 0; b < rotorBlades; b++) {
        const ang = (b * Math.PI * 2) / rotorBlades;
        const bladeWrap = makeOffsetGroup(rotorPivot, `drone_blade_l_wrap_${b + 1}`, { rot: [0, ang, 0] });
        const blade = makeMesh(`drone_rotor_blade_l_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(L.rHub * 0.5 + (L.rRotor - L.rHub * 0.5) * 0.5, 0.01 * S, 0);
        blade.rotation.x = 0.28;
        bladeWrap.add(blade);
    }
    bladeGeo.dispose();

    const kneeRPos = [-L.hullW * 0.62, L.armY - 0.02 * S, 0.04 * S];
    const brokenHubPos = [-L.armSpanX + 0.04 * S, L.armY - 0.19 * S, 0.08 * S];
    makeStrutBetween('drone_arm_boom_r_upper', [-L.hullW * 0.44, L.armY, 0.04 * S], kneeRPos, [0.060 * S, 0.052 * S], matScorch, { embed: 0.03 * S, radialSeg: 10, parent: chassisOffset });
    makeStrutBetween('drone_arm_boom_r_bent', kneeRPos, brokenHubPos, [0.050 * S, 0.044 * S], matFrame, { embed: 0.03 * S, radialSeg: 10, parent: chassisOffset });
    const knuckleR = makeMesh('drone_broken_knuckle_r', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.022 * S, 1, 2.4), matSteel);
    knuckleR.position.set(kneeRPos[0], kneeRPos[1], kneeRPos[2]);
    chassisOffset.add(knuckleR);

    const cArcPts = [];
    const arcSegs = 12;
    for (let i = 0; i <= arcSegs; i++) {
        const a = -0.35 * Math.PI + (i / arcSegs) * 1.15 * Math.PI;
        cArcPts.push([Math.cos(a) * L.rDuctOuter, Math.sin(a) * L.rDuctOuter]);
    }
    for (let i = arcSegs; i >= 0; i--) {
        const a = -0.35 * Math.PI + (i / arcSegs) * 1.15 * Math.PI;
        cArcPts.push([Math.cos(a) * L.rDuctInner, Math.sin(a) * L.rDuctInner]);
    }
    const brokenDuctGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cArcPts, 0.13 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const brokenDuct = markNamedPart(makeMesh('drone_rotor_duct_r_shattered', brokenDuctGeo, matScorch));
    brokenDuct.position.set(brokenHubPos[0], brokenHubPos[1], brokenHubPos[2]);
    brokenDuct.rotation.set(0.18, 0.25, 0.42);
    chassisOffset.add(brokenDuct);

    const rotorBrokenPivot = markNamedPart(mountPivotAtLocal('rotor_broken_pivot', chassisOffset, brokenHubPos, {
        role: 'damaged_rotor', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorBrokenOffset = makeOffsetGroup(rotorBrokenPivot, 'rotor_broken_offset', { rot: [0.16, 0, 0.38] });
    rotorBrokenOffset.add(makeMesh('drone_rotor_hub_r', hubGeo, matScorch));
    hubGeo.dispose();

    const stubGeo = makeRoundedBox(L.rRotor * 0.56, 0.014 * S, 0.054 * S, 0.005 * S, 1, 2.4);
    const stubCount = Math.max(2, Math.min(3, Math.ceil(rotorBlades * 0.5)));
    for (let s = 0; s < stubCount; s++) {
        const ang = s * 2.15 + 0.4;
        const stubWrap = makeOffsetGroup(rotorBrokenOffset, `drone_blade_r_wrap_${s + 1}`, { rot: [0, ang, 0] });
        const stub = makeMesh(`drone_rotor_stub_r_${s + 1}`, stubGeo, matRotor);
        stub.position.set(L.rHub * 0.5 + L.rRotor * 0.26, 0.008 * S, 0);
        stub.rotation.set(0.32, 0, -0.22);
        stubWrap.add(stub);
    }
    stubGeo.dispose();

    const wirePtsA = [
        [-L.hullW * 0.44, L.armY - 0.06 * S, 0.10 * S],
        [kneeRPos[0] - 0.02 * S, kneeRPos[1] - 0.14 * S, 0.14 * S],
        [brokenHubPos[0] + 0.08 * S, brokenHubPos[1] + 0.02 * S, brokenHubPos[2] + 0.02 * S]
    ];
    const wirePtsB = [
        [-0.24 * S, L.hullH * 0.42, 0.24 * S],
        [-0.40 * S, 0.06 * S, 0.26 * S],
        [-0.32 * S, -0.08 * S, 0.14 * S]
    ];
    chassisOffset.add(makeMesh('drone_dangling_wire_a', makeTaperedTube(wirePtsA, 0.013 * S, 12, 6), matRubber));
    chassisOffset.add(makeMesh('drone_dangling_wire_b', makeTaperedTube(wirePtsB, 0.011 * S, 12, 6), matEmber, false));

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisOffset, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-75, 75] }
    }));
    const slewRingGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.145 * S, -0.03 * S], [0.12 * S, -0.058 * S], [0, -0.058 * S]
    ], lodSeg(14, 10));
    turretYawPivot.add(makeMesh('drone_turret_slew_ring', slewRingGeo, matSteel));

    const cheekGeo = makeRoundedBox(0.034 * S, 0.11 * S, 0.11 * S, 0.008 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`drone_turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.075 * S, -0.078 * S, 0);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, -0.105 * S, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 16] }
    }));
    const receiver = markNamedPart(makeMesh('drone_flamer_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.22 * S, 0.018 * S, 2, 2.5)), matFrame));
    receiver.position.set(0, 0, 0.06 * S);
    barrelPitchPivot.add(receiver);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.85, 0], [L.rNozzle * 0.85, 0.14 * S], [L.rNozzle * 1.15, 0.17 * S],
        [L.rNozzle * 1.15, 0.26 * S], [L.rNozzle * 0.92, 0.29 * S], [0, 0.29 * S]
    ], lodSeg(14, 10));
    nozzleGeo.rotateX(Math.PI * 0.5);
    const flamerBarrel = markNamedPart(makeMesh('drone_flamer_barrel', nozzleGeo, matSteel));
    flamerBarrel.position.set(0, 0, 0.14 * S);
    barrelPitchPivot.add(flamerBarrel);

    const igniterCoil = makeMesh('drone_pilot_igniter', makeRoundedBox(0.022 * S, 0.036 * S, 0.065 * S, 0.006 * S, 1, 2.4), matEmber, false);
    igniterCoil.position.set(0, -L.rNozzle * 1.12, 0.39 * S);
    barrelPitchPivot.add(igniterCoil);

    for (const sgn of [-1, 1]) {
        const isBrokenSide = sgn < 0;
        const xOff = sgn * L.skidX * (isBrokenSide ? 0.86 : 1.0);
        const yBot = L.skidDropY + (isBrokenSide ? 0.025 * S : 0);
        const skidPts = isBrokenSide
            ? [[xOff, yBot + 0.04 * S, L.skidLen * 0.44], [xOff + 0.05 * S, yBot, 0.04 * S], [xOff - 0.03 * S, yBot - 0.01 * S, -L.skidLen * 0.44]]
            : [[xOff, yBot + 0.05 * S, L.skidLen * 0.48], [xOff, yBot, L.skidLen * 0.26], [xOff, yBot, -L.skidLen * 0.46]];
        chassisOffset.add(makeMesh(`drone_landing_skid_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(skidPts, L.rSkidTube, 12, 8), matRubber));

        makeStrutBetween(`drone_skid_strut_f_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.24 * S, -L.hullH * 0.44, 0.16 * S], [xOff + (isBrokenSide ? 0.03 * S : 0), yBot + 0.01 * S, 0.14 * S], 0.022 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: chassisOffset });
        makeStrutBetween(`drone_skid_strut_b_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.24 * S, -L.hullH * 0.44, -0.22 * S], [xOff - (isBrokenSide ? 0.02 * S : 0), yBot, -0.22 * S], 0.022 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: chassisOffset });
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.096 * S, 0.07 * S], [0.074 * S, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(12, 8));
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const exh = makeMesh(`drone_rear_exhaust_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matScorch);
        exh.position.set(sgn * 0.19 * S, -0.03 * S, -L.hullD * 0.5 - 0.01 * S);
        chassisOffset.add(exh);
    }
    exhaustGeo.dispose();

    const finGeo = makeRoundedBox(0.50 * S, 0.026 * S, 0.065 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`drone_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.06 * S + f * 0.062 * S, -L.hullD * 0.5 - 0.024 * S);
        chassisOffset.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_drone_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2229';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A124';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, 0);
            ctx2d.lineTo(i * 42 + 20, 0);
            ctx2d.lineTo(i * 42 - 12, 28);
            ctx2d.lineTo(i * 42 - 32, 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('INCIN-09', w * 0.5, h * 0.64, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.55 });
    const stencilPlate = makeMesh('drone_rear_plate', makeRoundedBox(0.28 * S, 0.14 * S, 0.03 * S, 0.008 * S, 1, 2.5), matFrame);
    stencilPlate.position.set(0, -0.10 * S, -L.hullD * 0.5 - 0.012 * S);
    chassisOffset.add(stencilPlate);
    mountSurfaceDecal('drone_hazard_stencil', stencilPlate, matStencil, [0.24 * S, 0.11 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: chassisOffset });

    const antennaPts = [
        [0.24 * S, L.hullH * 0.5 + 0.04 * S, -0.24 * S],
        [0.28 * S, L.hullH * 0.5 + 0.24 * S, -0.28 * S],
        [0.40 * S, L.hullH * 0.5 + 0.36 * S, -0.34 * S]
    ];
    chassisOffset.add(makeMesh('drone_bent_antenna', makeTaperedTube(antennaPts, [0.014 * S, 0.006 * S], 10, 6), matSteel));

    if (hasFuelTank) {
        const tankGeo = makeLatheProfile([
            [0, -L.tankLen * 0.5], [L.rTank * 0.86, -L.tankLen * 0.5], [L.rTank, -L.tankLen * 0.40],
            [L.rTank, L.tankLen * 0.40], [L.rTank * 0.86, L.tankLen * 0.5], [0, L.tankLen * 0.5]
        ], lodSeg(16, 10));
        tankGeo.rotateZ(-Math.PI * 0.5);
        const fuelTank = markNamedPart(makeMesh('drone_fuel_tank', tankGeo, matTank));
        fuelTank.position.set(0.06 * S, L.hullH * 0.5 + L.rTank + 0.065 * S, -0.14 * S);
        chassisOffset.add(fuelTank);

        const strapGeo = makeLatheProfile([
            [L.rTank - 0.004 * S, -0.022 * S], [L.rTank + 0.016 * S, -0.022 * S],
            [L.rTank + 0.016 * S, 0.022 * S], [L.rTank - 0.004 * S, 0.022 * S], [L.rTank - 0.004 * S, -0.022 * S]
        ], lodSeg(14, 10));
        strapGeo.rotateZ(-Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const strap = makeMesh(`drone_tank_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matSteel);
            strap.position.set(0.06 * S + sx * 0.13 * S, L.hullH * 0.5 + L.rTank + 0.065 * S, -0.14 * S);
            chassisOffset.add(strap);
            makeStrutBetween(`drone_tank_cradle_${sx > 0 ? 'l' : 'r'}`, [0.06 * S + sx * 0.13 * S, L.hullH * 0.5 + 0.03 * S, -0.14 * S], [0.06 * S + sx * 0.13 * S, L.hullH * 0.5 + 0.095 * S, -0.14 * S], 0.028 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisOffset });
        }
        strapGeo.dispose();

        const matGauge = makeCanvasDecal('mat_drone_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#FF4518';
            ctx2d.lineWidth = 18;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.35 * Math.PI, 0.15 * Math.PI); ctx2d.stroke();
            ctx2d.strokeStyle = '#FF9E2C';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.34); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });

        const gaugeCapGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.028 * S], [0, 0.028 * S]], 12);
        gaugeCapGeo.rotateZ(-Math.PI * 0.5);
        const gaugeCap = makeMesh('drone_tank_gauge_cap', gaugeCapGeo, matSteel);
        gaugeCap.position.set(0.06 * S + L.tankLen * 0.5 - 0.006 * S, L.hullH * 0.5 + L.rTank + 0.065 * S, -0.14 * S);
        chassisOffset.add(gaugeCap);
        mountSurfaceDecal('drone_tank_gauge_dial', gaugeCap, matGauge, [0.115 * S, 0.115 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisOffset });

        const hosePts = [
            [0.06 * S - L.tankLen * 0.46, L.hullH * 0.5 + L.rTank + 0.065 * S, -0.14 * S],
            [-0.24 * S, L.hullH * 0.5 + 0.14 * S, -0.10 * S],
            [-0.20 * S, L.hullH * 0.42, 0.06 * S]
        ];
        chassisOffset.add(makeMesh('drone_fuel_hose', makeTaperedTube(hosePts, 0.022 * S, 12, 8), matRubber));
    }

    if (damageState === 'smoldering') {
        const stackGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.044 * S, 0.15 * S], [0.056 * S, 0.18 * S], [0, 0.18 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            const stack = makeMesh(`drone_ember_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matScorch);
            stack.position.set(sx * 0.22 * S, L.hullH * 0.5 + 0.05 * S, -0.26 * S);
            stack.rotation.x = -0.20;
            chassisOffset.add(stack);
            const glowCap = makeMesh(`drone_ember_glow_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.036 * S, 8, 6), matEmber, false);
            glowCap.position.set(sx * 0.22 * S, L.hullH * 0.5 + 0.21 * S, -0.30 * S);
            chassisOffset.add(glowCap);
        }
        stackGeo.dispose();
    }

    if (damageState === 'crashed') {
        const debrisPad = markNamedPart(makeMesh('drone_slag_debris_pad', makeRoundedBox(1.48 * S, L.padH, 1.08 * S, 0.028 * S, 2, 2.6), matRubber));
        debrisPad.position.set(-0.04 * S, -L.chassisY + L.padH * 0.5, 0.02 * S);
        chassisPivot.add(debrisPad);

        const snappedBlade = makeMesh('drone_snapped_blade_debris', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.016 * S, 0.062 * S, 0.005 * S, 1, 2.4)), matRotor);
        snappedBlade.position.set(-0.56 * S, -L.chassisY + L.padH + 0.006 * S, 0.34 * S);
        snappedBlade.rotation.set(0.04, 0.58, 0.02);
        chassisPivot.add(snappedBlade);
    }

    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, 0.43 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', chassisOffset, [0.24 * S, 0.04 * S, -L.hullD * 0.5 - 0.04 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', chassisOffset, [-0.19 * S, -0.03 * S, -L.hullD * 0.5 - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([hullMesh, upperCowl, bellyPan], { name: 'col_drone_hull', type: 'box', parentNode: chassisOffset, layer: 'mechanism' });
    addAutoCollider(ductL, { name: 'col_drone_rotor_l', type: 'box', parentNode: chassisOffset, layer: 'mechanism' });
    addAutoCollider([receiver, flamerBarrel], { name: 'col_drone_turret', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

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