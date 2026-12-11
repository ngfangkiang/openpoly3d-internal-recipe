// Asset: laser_target_designator | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Handheld dual-channel tactical laser target designator (grip-center [0,0,0], muzzle +Z)
// Rig: handheld_showcase | Joints: core_pivot, lens_shutter_pivot, calibration_slide_pivot

export const meta = {
    id: 'laser_target_designator',
    name: 'Laser Target Designator',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'optical_designator', 'energy_core'],
    sceneTags: ['tactical', 'laser', 'designator', 'rangefinder', 'scifi', 'military', 'gadget', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'desert_tan', 'night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.03 },
        hasSideBatteryPod: { type: 'boolean', group: 'structure', default: true },
        hasTopRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Recon LTD-04', values: { colorway: 'tactical_olive', accentColor: '', barrelLength: 0.24, hasSideBatteryPod: true, hasTopRollCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rangefinder', values: { colorway: 'desert_tan', accentColor: '', barrelLength: 0.16, hasSideBatteryPod: false, hasTopRollCage: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long-Range SOFLAM', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', barrelLength: 0.34, hasSideBatteryPod: true, hasTopRollCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Spec', values: { colorway: 'night_ops', accentColor: '#00E5FF', barrelLength: 0.26, hasSideBatteryPod: true, hasTopRollCage: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Cage Recon', values: { colorway: 'desert_tan', accentColor: '#FF3B6B', barrelLength: 0.21, hasSideBatteryPod: false, hasTopRollCage: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_recon_binoculars', 'field_comms_transceiver', 'guided_laser_beacon', 'tactical_tripod_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'desert_tan', 'night_ops'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.16, 0.34, 0.24);
    const hasSideBatteryPod = options.hasSideBatteryPod !== undefined ? Boolean(options.hasSideBatteryPod) : true;
    const hasTopRollCage = options.hasTopRollCage !== undefined ? Boolean(options.hasTopRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasSideBatteryPod, hasTopRollCage, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        tactical_olive: { chassis: '#4B5A46', rubber: '#2B3036', metal: '#6E7884', dark: '#272C33', brass: '#D4A24C', glow: '#00E5FF', glass: '#58C4E8' },
        desert_tan: { chassis: '#BFA682', rubber: '#3A342E', metal: '#78756E', dark: '#2E2B27', brass: '#C9963E', glow: '#FF9E2C', glass: '#74C7E3' },
        night_ops: { chassis: '#313844', rubber: '#1D2128', metal: '#586374', dark: '#181B22', brass: '#96A4B8', glow: '#00E5FF', glass: '#4AB2E0' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.023 * S,
        lowerW: 0.092 * S,
        lowerH: 0.066 * S,
        lowerD: 0.255 * S,
        lowerZ: 0.068 * S,
        chassisW: 0.178 * S,
        chassisH: 0.118 * S,
        chassisD: 0.285 * S,
        chassisZ: 0.056 * S,
        barrelLen: barrelLength * S,
        opticLen: barrelLength * 0.66 * S,
        emitterX: -0.044 * S,
        opticX: 0.046 * S,
        rEmitter: 0.040 * S,
        rOptic: 0.034 * S,
        rDial: 0.024 * S,
        rEyeCup: 0.028 * S,
        rRivet: 0.0065 * S,
        hasSideBatteryPod,
        hasTopRollCage
    });

    const matChassis = makeMat('mat_ltd_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.54, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_ltd_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_ltd_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.76, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_ltd_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_ltd_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matBrass = makeMat('mat_ltd_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_ltd_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matEmissive = makeMat('mat_ltd_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ltd_chassis) matByName.mat_ltd_chassis.color.set(p.chassis);
        if (matByName.mat_ltd_rubber) matByName.mat_ltd_rubber.color.set(p.rubber);
        if (matByName.mat_ltd_grip) matByName.mat_ltd_grip.color.set(p.rubber);
        if (matByName.mat_ltd_metal) matByName.mat_ltd_metal.color.set(p.metal);
        if (matByName.mat_ltd_dark) matByName.mat_ltd_dark.color.set(p.dark);
        if (matByName.mat_ltd_brass) matByName.mat_ltd_brass.color.set(p.brass);
        if (matByName.mat_ltd_glass) matByName.mat_ltd_glass.color.set(p.glass);
        if (matByName.mat_ltd_emissive) {
            matByName.mat_ltd_emissive.color.set(g);
            setDayEmissive(matByName.mat_ltd_emissive, g, 0.42);
            setNightEmissive(matByName.mat_ltd_emissive, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip & Trigger Assembly (Grip Center Locked at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matDark, gem: matEmissive }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'ltd_pistol_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const lowerY = gripRes.topY + L.lowerH * 0.40;
    const chassisY = lowerY + L.lowerH * 0.40 + L.chassisH * 0.45;
    const chassisFrontZ = L.chassisZ + L.chassisD * 0.5;
    const chassisRearZ = L.chassisZ - L.chassisD * 0.5;
    const chassisTopY = chassisY + L.chassisH * 0.5;
    const emitterY = chassisY + 0.004 * S;
    const opticY = chassisY + 0.004 * S;

    const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.010 * S, -0.004 * S], [0.088 * S, -0.004 * S], [0.098 * S, 0.016 * S],
        [0.092 * S, 0.072 * S], [0.074 * S, 0.072 * S], [0.078 * S, 0.020 * S],
        [0.068 * S, 0.012 * S], [0.010 * S, 0.012 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('ltd_trigger_guard', triggerGuardGeo, matDark));
    triggerGuard.position.set(0, gripRes.topY - 0.056 * S, 0);
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.032 * S], [0.018 * S, 0.030 * S], [0.014 * S, 0.010 * S], [0.006 * S, 0], [-0.002 * S, 0.006 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.10);
    const triggerMesh = makeMesh('ltd_dual_trigger', triggerGeo, matBrass);
    triggerMesh.position.set(0, gripRes.topY - 0.034 * S, 0.038 * S);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Lower Receiver, Foregrip Pad & Tripod Lug
    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.014 * S, 2, 2.55), 0.12);
    const lowerMesh = markNamedPart(makeMesh('ltd_lower_receiver', lowerGeo, matDark));
    lowerMesh.position.set(0, lowerY, L.lowerZ);
    animGroup.add(lowerMesh);
    lowerGeo.dispose();

    const foregripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW * 1.12, 0.030 * S, 0.115 * S, 0.009 * S, 2, 2.45), 0.10);
    const foregripMesh = markNamedPart(makeMesh('ltd_foregrip_pad', foregripGeo, matRubber));
    foregripMesh.position.set(0, lowerY - L.lowerH * 0.44, L.lowerZ + 0.072 * S);
    animGroup.add(foregripMesh);
    foregripGeo.dispose();

    const tripodLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, 0], [0.026 * S, 0], [0.020 * S, -0.022 * S], [-0.020 * S, -0.022 * S]
    ], 0.044 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const tripodLug = makeMesh('ltd_tripod_mount_lug', tripodLugGeo, matMetal);
    tripodLug.position.set(0, lowerY - L.lowerH * 0.46, L.lowerZ + 0.072 * S);
    animGroup.add(tripodLug);
    tripodLugGeo.dispose();

    // 3. Main Armored Optical Chassis & Shock Bumpers
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.020 * S, 2, 2.55), 0.13);
    const chassisMesh = markNamedPart(makeMesh('ltd_main_chassis', chassisGeo, matChassis));
    chassisMesh.position.set(0, chassisY, L.chassisZ);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.016 * S, L.chassisH + 0.014 * S, 0.042 * S, 0.016 * S, 2, 2.45), 0.10);
    const frontBumper = markNamedPart(makeMesh('ltd_front_bumper', frontBumperGeo, matRubber));
    frontBumper.position.set(0, chassisY, chassisFrontZ - 0.020 * S);
    animGroup.add(frontBumper);
    frontBumperGeo.dispose();

    const rearBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.014 * S, L.chassisH + 0.012 * S, 0.036 * S, 0.015 * S, 2, 2.45), 0.10);
    const rearBumper = markNamedPart(makeMesh('ltd_rear_bumper', rearBumperGeo, matRubber));
    rearBumper.position.set(0, chassisY, chassisRearZ + 0.018 * S);
    animGroup.add(rearBumper);
    rearBumperGeo.dispose();

    // Recessed Side Heat-Sink & Armor Cheek Plates
    const sideCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.chassisH * 0.68, L.chassisD * 0.62, 0.005 * S, 2, 2.5), 0.12);
    const sideCheekL = markNamedPart(makeMesh('ltd_side_cheek_l', sideCheekGeo, matMetal));
    sideCheekL.position.set(L.chassisW * 0.5 + 0.004 * S, chassisY, L.chassisZ);
    animGroup.add(sideCheekL);
    const sideCheekR = makeMesh('ltd_side_cheek_r', sideCheekGeo, matMetal);
    sideCheekR.position.set(-(L.chassisW * 0.5 + 0.004 * S), chassisY, L.chassisZ);
    animGroup.add(sideCheekR);
    sideCheekGeo.dispose();

    const ventPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, 0.046 * S, 0.110 * S, 0.007 * S, 0.006 * S, 0.0025 * S, { upAxis: '+x' }), 0.10);
    const ventPanelL = makeMesh('ltd_vent_bay_l', ventPanelGeo, matDark);
    ventPanelL.position.set(L.chassisW * 0.5 + 0.011 * S, chassisY - 0.012 * S, L.chassisZ + 0.012 * S);
    animGroup.add(ventPanelL);
    ventPanelGeo.dispose();

    const plateDecalMat = makeCanvasDecal('mat_ltd_side_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(10 + i * 24, 8, 12, 10);
        }
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LTD-04', 14, 62, w - 28);
        ctx2d.fillStyle = '#8CC8FF';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('CLASS 4 LASER', 14, 96, w - 28);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('ltd_side_serial_decal', sideCheekL, plateDecalMat, [0.095 * S, 0.044 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.014 * S], parent: animGroup
    });

    // 4. Primary Laser Emitter Barrel (Right Channel -X, Watertight Lathe along +Z)
    const emitterStartZ = chassisFrontZ - 0.024 * S;
    const emitterTipZ = chassisFrontZ + L.barrelLen;
    const eLen = emitterTipZ - emitterStartZ;
    const emitterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rEmitter * 1.12, 0],
        [L.rEmitter * 1.12, eLen * 0.18],
        [L.rEmitter * 0.96, eLen * 0.24],
        [L.rEmitter * 0.96, eLen * 0.42],
        [L.rEmitter * 1.06, eLen * 0.46],
        [L.rEmitter * 1.06, eLen * 0.56],
        [L.rEmitter * 0.92, eLen * 0.60],
        [L.rEmitter * 0.92, eLen * 0.78],
        [L.rEmitter * 1.10, eLen * 0.84],
        [L.rEmitter * 1.10, eLen],
        [L.rEmitter * 0.72, eLen],
        [L.rEmitter * 0.68, eLen * 0.90],
        [0, eLen * 0.90]
    ], 18, null, 38), 0.14);
    const emitterBarrel = markNamedPart(makeMesh('ltd_laser_emitter_barrel', emitterGeo, matMetal));
    emitterBarrel.rotation.x = Math.PI * 0.5;
    emitterBarrel.position.set(L.emitterX, emitterY, emitterStartZ);
    animGroup.add(emitterBarrel);
    emitterGeo.dispose();

    const muzzleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rEmitter * 2.28, L.rEmitter * 1.10, 0.036 * S, 0.008 * S, 2, 2.5), 0.12);
    const muzzleCollar = makeMesh('ltd_emitter_collar', muzzleCollarGeo, matDark);
    muzzleCollar.position.set(L.emitterX, emitterY, emitterTipZ - 0.022 * S);
    animGroup.add(muzzleCollar);
    muzzleCollarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.emitterX, emitterY, emitterTipZ - 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const diodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEmitter * 0.42, 0)));
    corePivot.add(makeMesh('ltd_laser_diode_core', diodeGeo, matEmissive, false));
    diodeGeo.dispose();

    const emitterGlassGeo = makeLatheProfile([
        [0, 0], [L.rEmitter * 0.68, 0], [L.rEmitter * 0.64, 0.008 * S], [0, 0.011 * S]
    ], 16, null, 45);
    const emitterGlass = makeMesh('ltd_emitter_lens_glass', emitterGlassGeo, matGlass, false);
    emitterGlass.rotation.x = Math.PI * 0.5;
    emitterGlass.position.set(L.emitterX, emitterY, emitterTipZ - 0.012 * S);
    animGroup.add(emitterGlass);
    emitterGlassGeo.dispose();

    // 5. Secondary Optical Rangefinder Barrel (Left Channel +X) & Flip-Up Dust Cover
    const opticStartZ = chassisFrontZ - 0.024 * S;
    const opticTipZ = chassisFrontZ + L.opticLen;
    const oLen = opticTipZ - opticStartZ;
    const opticGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rOptic * 1.12, 0],
        [L.rOptic * 1.12, oLen * 0.25],
        [L.rOptic * 0.96, oLen * 0.34],
        [L.rOptic * 0.96, oLen * 0.78],
        [L.rOptic * 1.08, oLen * 0.85],
        [L.rOptic * 1.08, oLen],
        [L.rOptic * 0.74, oLen],
        [L.rOptic * 0.70, oLen * 0.90],
        [0, oLen * 0.90]
    ], 18, null, 38), 0.14);
    const opticBarrel = markNamedPart(makeMesh('ltd_optical_rangefinder_barrel', opticGeo, matDark));
    opticBarrel.rotation.x = Math.PI * 0.5;
    opticBarrel.position.set(L.opticX, opticY, opticStartZ);
    animGroup.add(opticBarrel);
    opticGeo.dispose();

    const opticGlassGeo = makeLatheProfile([
        [0, 0], [L.rOptic * 0.70, 0], [L.rOptic * 0.66, 0.007 * S], [0, 0.010 * S]
    ], 16, null, 45);
    const opticGlass = makeMesh('ltd_rangefinder_lens_glass', opticGlassGeo, matGlass, false);
    opticGlass.rotation.x = Math.PI * 0.5;
    opticGlass.position.set(L.opticX, opticY, opticTipZ - 0.010 * S);
    animGroup.add(opticGlass);
    opticGlassGeo.dispose();

    // Structural Bridge Clamp tying the Dual Barrels together
    const barrelBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.5), 0.12);
    const barrelBridge = makeMesh('ltd_dual_barrel_clamp', barrelBridgeGeo, matChassis);
    barrelBridge.position.set(0.001 * S, opticY, chassisFrontZ + L.opticLen * 0.48);
    animGroup.add(barrelBridge);
    barrelBridgeGeo.dispose();

    // Hinged Flip-Up Lens Shutter (Zeroed Pivot + Offset Sink)
    const shutterPivot = markNamedPart(mountPivotAtLocal('lens_shutter_pivot', animGroup, [L.opticX, opticY + L.rOptic * 1.08, opticTipZ - 0.006 * S], {
        role: 'lens_shutter', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 0] }
    }));
    const shutterOffset = makeOffsetGroup(shutterPivot, 'lens_shutter_offset', { rot: [-0.95, 0, 0] });
    const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.5), 0.10);
    shutterOffset.add(makeMesh('ltd_shutter_hinge', hingeKnuckleGeo, matBrass));
    hingeKnuckleGeo.dispose();

    const shutterCapGeo = makeLatheProfile([
        [0, 0], [L.rOptic * 1.06, 0], [L.rOptic * 1.06, 0.010 * S], [L.rOptic * 0.88, 0.015 * S], [0, 0.015 * S]
    ], 16, null, 38);
    const shutterCap = makeMesh('ltd_shutter_cap', shutterCapGeo, matRubber);
    shutterCap.rotation.x = Math.PI * 0.5;
    shutterCap.position.set(0, -L.rOptic * 1.04, 0.002 * S);
    shutterOffset.add(shutterCap);
    shutterCapGeo.dispose();

    // 6. Rear Eyepiece Cup & Angled OLED Telemetry Console (Back 3/4 Hero Polish)
    const eyeCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rEyeCup * 0.95, 0],
        [L.rEyeCup * 0.90, 0.022 * S],
        [L.rEyeCup * 1.18, 0.048 * S],
        [L.rEyeCup * 1.12, 0.056 * S],
        [L.rEyeCup * 0.72, 0.056 * S],
        [L.rEyeCup * 0.65, 0.026 * S],
        [0, 0.026 * S]
    ], 16, null, 40), 0.10);
    const eyeCup = markNamedPart(makeMesh('ltd_rear_eyepiece', eyeCupGeo, matRubber));
    eyeCup.rotation.x = -Math.PI * 0.5;
    eyeCup.position.set(L.opticX, opticY, chassisRearZ + 0.012 * S);
    animGroup.add(eyeCup);
    eyeCupGeo.dispose();

    const oledHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.080 * S, 0.068 * S, 0.020 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' }), 0.10);
    const oledHousing = markNamedPart(makeMesh('ltd_rear_oled_bezel', oledHousingGeo, matDark));
    oledHousing.position.set(L.emitterX - 0.004 * S, chassisY + 0.004 * S, chassisRearZ - 0.004 * S);
    animGroup.add(oledHousing);
    oledHousingGeo.dispose();

    const hudMat = makeCanvasDecal('mat_ltd_hud_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#09141E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('TGT LOCK', 34, 78, w - 68);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 64px monospace';
        ctx2d.fillText('1420m', 34, 168, w - 68);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('AZ 042  PRF 1688', 34, 232, w - 68);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.72, 64, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 - 86, h * 0.72);
        ctx2d.lineTo(w * 0.5 + 86, h * 0.72);
        ctx2d.moveTo(w * 0.5, h * 0.72 - 86);
        ctx2d.lineTo(w * 0.5, h * 0.72 + 86);
        ctx2d.stroke();
        ctx2d.fillStyle = '#4ADE80';
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(w - 134 + i * 26, 36, 18, 34);
        }
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.14, metalness: 0.10,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('ltd_rear_oled_screen', oledHousing, hudMat, [0.060 * S, 0.050 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.007 * S, surfaceOffset: 0.002 * S, parent: animGroup
    });

    // 7. Top Tactical Rail & Sliding Calibration Carriage (Prismatic Slide -Z + Top-Down Dial)
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, L.chassisD * 0.74, 0.004 * S, 2, 2.5), 0.10);
    const railBase = markNamedPart(makeMesh('ltd_top_optic_rail', railBaseGeo, matDark));
    railBase.position.set(0, chassisTopY + 0.004 * S, L.chassisZ + 0.010 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const calibPivot = markNamedPart(mountPivotAtLocal('calibration_slide_pivot', animGroup, [0, chassisTopY + 0.018 * S, L.chassisZ + 0.022 * S], {
        role: 'calibration_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.032 * S, 0] }, defaultOpenRatio: 0
    }));
    const calibBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.088 * S, 0.007 * S, 2, 2.5), 0.12);
    calibPivot.add(makeMesh('ltd_calibration_carriage', calibBlockGeo, matMetal));
    calibBlockGeo.dispose();

    const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial * 1.04, 0.010 * S], [L.rDial * 0.94, 0.020 * S], [0, 0.020 * S]
    ], 16, null, 36), 0.14);
    const dialMesh = markNamedPart(makeMesh('ltd_azimuth_dial', dialGeo, matBrass));
    dialMesh.position.set(0, 0.010 * S, 0);
    calibPivot.add(dialMesh);
    dialGeo.dispose();

    const dialDecalMat = makeCanvasDecal('mat_ltd_dial_face', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * h * 0.42);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PRF', cx, cy + 14, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.25 });
    mountSurfaceDecal('ltd_azimuth_dial_face', dialMesh, dialDecalMat, [L.rDial * 1.62, L.rDial * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: calibPivot
    });

    // 8. Structure Knob A: Side Tactical Battery Pod & Power Conduit (-X Flank)
    if (L.hasSideBatteryPod) {
        const podX = -(L.chassisW * 0.5 + 0.022 * S);
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.142 * S, 0.011 * S, 2, 2.5), 0.12);
        const podMesh = markNamedPart(makeMesh('ltd_side_battery_pod', podGeo, matChassis));
        podMesh.position.set(podX, chassisY - 0.004 * S, L.chassisZ - 0.008 * S);
        animGroup.add(podMesh);
        podGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.022 * S, 0.004 * S, 2, 2.5), 0.12);
        for (const sz of [-1, 1]) {
            const clasp = makeMesh(`ltd_battery_clasp_${sz > 0 ? 'f' : 'r'}`, claspGeo, matBrass);
            clasp.position.set(podX - 0.022 * S, chassisY - 0.004 * S, L.chassisZ - 0.008 * S + sz * 0.044 * S);
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const ledGeo = makeRoundedBox(0.008 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.2);
        for (let i = 0; i < 3; i++) {
            const led = makeMesh(`ltd_battery_led_${i + 1}`, ledGeo, matEmissive, false);
            led.position.set(podX - 0.023 * S, chassisY + 0.020 * S, L.chassisZ - 0.036 * S + i * 0.024 * S);
            animGroup.add(led);
        }
        ledGeo.dispose();

        const cableGeo = makeTaperedTube([
            [podX + 0.004 * S, chassisY - 0.010 * S, L.chassisZ - 0.074 * S],
            [podX - 0.004 * S, chassisY - 0.020 * S, chassisRearZ - 0.006 * S],
            [-(L.chassisW * 0.42), chassisY - 0.018 * S, chassisRearZ + 0.014 * S]
        ], [0.0075 * S, 0.007 * S, 0.0075 * S], 10, 8, { profile: 'round' });
        animGroup.add(makeMesh('ltd_battery_conduit', cableGeo, matRubber));
        cableGeo.dispose();
    }

    // 9. Structure Knob B: Protective Top Carry Roll-Cage & GPS Uplink Antenna
    if (L.hasTopRollCage) {
        const cageTopY = chassisTopY + 0.076 * S;
        const cageGeo = makeTaperedTube([
            [0, chassisTopY - 0.008 * S, chassisFrontZ - 0.028 * S],
            [0, cageTopY, chassisFrontZ - 0.056 * S],
            [0, cageTopY, chassisRearZ + 0.056 * S],
            [0, chassisTopY - 0.008 * S, chassisRearZ + 0.028 * S]
        ], [0.011 * S, 0.012 * S, 0.012 * S, 0.011 * S], 14, 10, { profile: 'round' });
        const cageMesh = markNamedPart(makeMesh('ltd_top_roll_cage', cageGeo, matDark));
        animGroup.add(cageMesh);
        cageGeo.dispose();

        const gripSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.095 * S, 0.009 * S, 2, 2.4), 0.10);
        const gripSleeve = makeMesh('ltd_cage_carry_sleeve', gripSleeveGeo, matRubber);
        gripSleeve.position.set(0, cageTopY, L.chassisZ);
        animGroup.add(gripSleeve);
        gripSleeveGeo.dispose();

        const antBaseGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.010 * S, 0.016 * S], [0.006 * S, 0.024 * S], [0.004 * S, 0.105 * S], [0.007 * S, 0.114 * S], [0, 0.118 * S]
        ], 10, null, 38);
        const antMesh = markNamedPart(makeMesh('ltd_uplink_antenna', antBaseGeo, matRubber));
        antMesh.position.set(-(L.chassisW * 0.36), chassisTopY - 0.006 * S, chassisRearZ + 0.036 * S);
        antMesh.rotation.z = 0.08;
        antMesh.rotation.x = -0.06;
        animGroup.add(antMesh);
        antBaseGeo.dispose();
    }

    // 10. Hardware Fastener Rivets (Chunky 1.6x Vinyl-Chibi Detailing)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`ltd_chassis_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.chassisW * 0.5 + 0.009 * S), chassisY + L.chassisH * 0.24, L.chassisZ + sz * L.chassisD * 0.26);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 11. Strongly-Bound Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, lowerY - L.lowerH * 0.44, L.lowerZ + 0.072 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [L.emitterX, emitterY, emitterTipZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, chassisTopY + 0.012 * S, L.chassisZ + 0.088 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_laser_designator', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}