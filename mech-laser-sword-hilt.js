// Asset: mech_laser_sword_hilt | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted mecha plasma-sword hilt with knurled grip, emitter crown, containment core, sliding ignition switch, and asymmetric power cell.

export const meta = {
    id: 'mech_laser_sword_hilt',
    name: 'Mech Laser Sword Hilt',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'prismatic_ignition'],
    sceneTags: ['weapon', 'sword', 'hilt', 'mech', 'laser', 'scifi', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hiltLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.38, max: 0.58, step: 0.04 },
        emitterWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.03 },
        hasHandguard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'RX-09 Plasma Hilt',
            values: { rarity: 'legendary', accentColor: '', hiltLength: 0.48, emitterWidth: 0.22, hasHandguard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Sabre Grip',
            values: { rarity: 'rare', accentColor: '', hiltLength: 0.38, emitterWidth: 0.16, hasHandguard: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Titan Beam Buster',
            values: { rarity: 'legendary', accentColor: '', hiltLength: 0.58, emitterWidth: 0.28, hasHandguard: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overdrive Ignition',
            values: { rarity: 'epic', accentColor: '#00E5FF', hiltLength: 0.52, emitterWidth: 0.24, hasHandguard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Striker Duelist Hilt',
            values: { rarity: 'epic', accentColor: '#FF3B6B', hiltLength: 0.44, emitterWidth: 0.26, hasHandguard: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_plasma_blade_vfx', 'tactical_mech_shield', 'heavy_assault_mech', 'cyber_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hiltLength = clamp(options.hiltLength, 0.38, 0.58, 0.48);
    const emitterWidth = clamp(options.emitterWidth, 0.16, 0.28, 0.22);
    const hasHandguard = options.hasHandguard !== undefined ? Boolean(options.hasHandguard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, hiltLength, emitterWidth, hasHandguard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        rare: { armor: '#C8D2DC', frame: '#3A414A', metal: '#9AA6B4', grip: '#2B3038', trim: '#2F6FD6', glow: '#00E5FF' },
        epic: { armor: '#4B5262', frame: '#252A34', metal: '#B8C4D0', grip: '#22262E', trim: '#C93B4B', glow: '#FF3B6B' },
        legendary: { armor: '#EEF3F8', frame: '#2E343E', metal: '#D4A24C', grip: '#262B32', trim: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hiltLen: hiltLength * S,
        gripLen: hiltLength * 0.54 * S,
        rGrip: 0.028 * S,
        rPommel: 0.044 * S,
        chassisW: 0.068 * S,
        chassisH: hiltLength * 0.28 * S,
        chassisD: 0.096 * S,
        emitterW: emitterWidth * S,
        emitterThickX: 0.078 * S,
        rNozzle: 0.038 * S,
        nozzleH: 0.072 * S,
        rCore: 0.028 * S,
        rCell: 0.022 * S,
        rRivet: 0.0085 * S,
        slideStroke: 0.026 * S
    });

    const matArmor = makeMat('mat_hilt_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.44, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_hilt_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84
    });
    const matMetal = makeMat('mat_hilt_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_hilt_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_hilt_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.46, metalness: 0.12
    });
    const matGlass = makeMat('mat_hilt_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_hilt_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hilt_armor) matByName.mat_hilt_armor.color.set(p.armor);
        if (matByName.mat_hilt_frame) matByName.mat_hilt_frame.color.set(p.frame);
        if (matByName.mat_hilt_metal) matByName.mat_hilt_metal.color.set(p.metal);
        if (matByName.mat_hilt_trim) matByName.mat_hilt_trim.color.set(p.trim);
        if (matByName.mat_hilt_emissive) {
            matByName.mat_hilt_emissive.color.set(g);
            setDayEmissive(matByName.mat_hilt_emissive, g, 0.38);
            setNightEmissive(matByName.mat_hilt_emissive, g, 1.55);
        }
    });

    // 1. Ergonomic Knurled Tactical Grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matEmissive }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'hilt_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Heavy Sculpted Pommel Counterweight & Docking Ring
    const pommelBaseY = gripRes.pommelBottomY + 0.012 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.068 * S], [L.rPommel * 0.56, -0.068 * S], [L.rPommel * 0.88, -0.052 * S],
        [L.rPommel, -0.022 * S], [L.rPommel * 0.92, 0.004 * S], [L.rGrip * 1.18, 0.016 * S], [0, 0.016 * S]
    ], 16), 0.12);
    const pommelMesh = markNamedPart(makeMesh('hilt_pommel_housing', pommelGeo, matArmor));
    pommelMesh.position.set(0, pommelBaseY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0065 * S, 8, 16);
    const pommelRing = makeMesh('hilt_pommel_ring', pommelRingGeo, matFrame);
    pommelRing.position.set(0, pommelBaseY - 0.072 * S, 0);
    pommelRing.rotation.y = Math.PI * 0.5;
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`hilt_pommel_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
        bolt.position.set(sx * (L.rPommel * 0.92), pommelBaseY - 0.028 * S, 0);
        animGroup.add(bolt);
    }

    // 3. Lower Machined Collar Transition & Inner Chassis Core
    const collarY = gripRes.topY + 0.010 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rGrip * 1.24, -0.018 * S], [L.rGrip * 1.48, 0.004 * S],
        [L.rGrip * 1.42, 0.026 * S], [L.rGrip * 1.16, 0.032 * S], [0, 0.032 * S]
    ], 16), 0.12);
    const collarMesh = markNamedPart(makeMesh('hilt_lower_collar', collarGeo, matMetal));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const chassisY = collarY + L.chassisH * 0.5 + 0.018 * S;
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.012 * S, 2, 2.5), 0.10);
    const chassisMesh = markNamedPart(makeMesh('hilt_chassis_core', chassisGeo, matFrame));
    chassisMesh.position.set(0, chassisY, 0);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    // 4. Stepped Mecha Armor Cheek Plates & Recessed Cooling Louvers
    const shellThick = 0.018 * S;
    const shellH = L.chassisH * 0.84;
    const shellD = L.chassisD * 0.84;
    const shellGeo = bakeConvexEdgeHighlight(makeRoundedBox(shellThick, shellH, shellD, 0.007 * S, 2, 2.45), 0.14);

    const armorShellL = markNamedPart(makeMesh('hilt_armor_shell_l', shellGeo, matArmor));
    armorShellL.position.set(L.chassisW * 0.5 + shellThick * 0.32, chassisY, 0);
    animGroup.add(armorShellL);

    const armorShellR = markNamedPart(makeMesh('hilt_armor_shell_r', shellGeo, matArmor));
    armorShellR.position.set(-(L.chassisW * 0.5 + shellThick * 0.32), chassisY, 0);
    animGroup.add(armorShellR);
    shellGeo.dispose();

    const ventD = 0.014 * S;
    const ventH = shellH * 0.42;
    const ventW = shellD * 0.52;
    const ventGeoF = makeRecessedPanel(L.chassisW * 0.62, ventH, ventD, 0.006 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' });
    const ventF = makeMesh('hilt_recess_vent_f', ventGeoF, matFrame);
    ventF.position.set(0, chassisY + shellH * 0.14, L.chassisD * 0.5 + ventD * 0.35);
    animGroup.add(ventF);
    ventGeoF.dispose();

    const ventGeoB = makeRecessedPanel(L.chassisW * 0.62, ventH, ventD, 0.006 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' });
    const ventB = makeMesh('hilt_recess_vent_b', ventGeoB, matFrame);
    ventB.position.set(0, chassisY + shellH * 0.14, -(L.chassisD * 0.5 + ventD * 0.35));
    animGroup.add(ventB);
    ventGeoB.dispose();

    // 5. Sculpted Wide Mecha Emitter Crown & Focusing Prongs (High Silhouette CV)
    const emitterY = chassisY + L.chassisH * 0.5 + 0.024 * S;
    const hw = L.emitterW * 0.5;
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.88, -0.028 * S], [hw * 0.88, -0.028 * S],
        [hw, 0.014 * S], [hw * 0.78, 0.052 * S],
        [hw * 0.36, 0.044 * S], [0, 0.062 * S],
        [-hw * 0.36, 0.044 * S], [-hw * 0.78, 0.052 * S], [-hw, 0.014 * S]
    ], L.emitterThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const crownMesh = markNamedPart(makeMesh('hilt_emitter_collar', crownGeo, matArmor));
    crownMesh.position.set(0, emitterY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const accentBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.emitterThickX * 1.08, 0.022 * S, L.emitterW * 0.62, 0.006 * S, 2, 2.4), 0.12);
    const accentBand = makeMesh('hilt_emitter_trim_band', accentBandGeo, matTrim);
    accentBand.position.set(0, emitterY - 0.004 * S, 0);
    animGroup.add(accentBand);
    accentBandGeo.dispose();

    // 6. Plasma Emitter Nozzle, Focusing Prongs, Lens & Spinning Energy Core
    const nozzleBaseY = emitterY + 0.046 * S;
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rNozzle * 1.18, -0.016 * S], [L.rNozzle * 1.12, 0.016 * S],
        [L.rNozzle * 0.92, 0.036 * S], [L.rNozzle * 1.04, L.nozzleH], [L.rNozzle * 0.74, L.nozzleH],
        [L.rNozzle * 0.62, L.nozzleH - 0.016 * S], [0, L.nozzleH - 0.016 * S]
    ], 18), 0.14);
    const nozzleMesh = markNamedPart(makeMesh('hilt_emitter_nozzle', nozzleGeo, matMetal));
    nozzleMesh.position.set(0, nozzleBaseY, 0);
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    const emitterTopY = nozzleBaseY + L.nozzleH;

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, -0.018 * S], [0.022 * S, -0.012 * S],
        [0.032 * S, 0.056 * S], [0.010 * S, 0.096 * S],
        [-0.010 * S, 0.088 * S], [-0.016 * S, 0.028 * S]
    ], 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);

    const prongF = markNamedPart(makeMesh('hilt_emitter_prong_f', prongGeo, matFrame));
    prongF.position.set(0, nozzleBaseY + 0.008 * S, L.rNozzle * 1.06);
    animGroup.add(prongF);

    const prongB = markNamedPart(makeMesh('hilt_emitter_prong_b', prongGeo, matFrame));
    prongB.position.set(0, nozzleBaseY + 0.008 * S, -L.rNozzle * 1.06);
    prongB.rotation.y = Math.PI;
    animGroup.add(prongB);
    prongGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rNozzle * 0.68, -0.004 * S], [L.rNozzle * 0.66, 0.005 * S], [0, 0.009 * S]
    ], 16);
    const lensMesh = makeMesh('hilt_emitter_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, emitterTopY - 0.012 * S, 0);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const plasmaRingGeo = new THREE.TorusGeometry(L.rNozzle * 0.72, 0.0055 * S, 8, 20);
    const plasmaRing = makeMesh('hilt_plasma_ring', plasmaRingGeo, matEmissive, false);
    plasmaRing.position.set(0, emitterTopY - 0.004 * S, 0);
    plasmaRing.rotation.x = Math.PI * 0.5;
    animGroup.add(plasmaRing);
    plasmaRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, emitterY + 0.012 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.12);
    corePivot.add(makeMesh('hilt_plasma_core', coreGeo, matEmissive, false));
    coreGeo.dispose();

    // 7. Prismatic Sliding Ignition Switch (+Z Spine)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.016 * S, 0.004 * S, 2, 2.4), 0.10);
    const railMesh = makeMesh('hilt_ignition_rail', railGeo, matMetal);
    railMesh.position.set(0, chassisY - L.chassisH * 0.18, L.chassisD * 0.5 + 0.006 * S);
    animGroup.add(railMesh);
    railGeo.dispose();

    const ignitionPivot = markNamedPart(mountPivotAtLocal('ignition_slide_pivot', animGroup, [0, chassisY - L.chassisH * 0.24, L.chassisD * 0.5 + 0.014 * S], {
        role: 'ignition_switch', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.slideStroke] }, slideAxis: [0, 1, 0], defaultOpenRatio: nightMode ? 1 : 0
    }));
    const ignitionOffset = makeOffsetGroup(ignitionPivot, 'ignition_slide_offset', {
        rot: [0, 0, 0], pos: [0, nightMode ? L.slideStroke : 0, 0]
    });
    const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.018 * S, 0.005 * S, 2, 2.5), 0.12);
    ignitionOffset.add(makeMesh('hilt_ignition_switch', switchGeo, matTrim));
    switchGeo.dispose();

    // 8. Asymmetric Micro-Reactor Power Cell & Armored Conduit (-X Side)
    const cellX = -(L.chassisW * 0.5 + shellThick * 0.72 + L.rCell * 0.88);
    const cellY = chassisY - 0.012 * S;
    const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S], [L.rCell * 0.78, -0.052 * S], [L.rCell, -0.038 * S],
        [L.rCell, 0.038 * S], [L.rCell * 0.78, 0.052 * S], [0, 0.052 * S]
    ], 14), 0.12);
    const cellMesh = markNamedPart(makeMesh('hilt_power_cell_body', cellGeo, matMetal));
    cellMesh.position.set(cellX, cellY, -0.008 * S);
    animGroup.add(cellMesh);
    cellGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.4), 0.10);
    for (const [idx, by] of [cellY + 0.026 * S, cellY - 0.026 * S].entries()) {
        const bracket = makeMesh(`hilt_power_cell_bracket_${idx}`, bracketGeo, matFrame);
        bracket.position.set(cellX + L.rCell * 0.75, by, -0.008 * S);
        animGroup.add(bracket);
    }
    bracketGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [cellX, cellY + 0.044 * S, -0.008 * S],
        [cellX - 0.012 * S, emitterY - 0.022 * S, -0.014 * S],
        [-(L.emitterThickX * 0.36), emitterY + 0.006 * S, -0.016 * S]
    ], [0.0075 * S, 0.007 * S, 0.0075 * S], 12, 8, { profile: 'round' });
    const conduitMesh = markNamedPart(makeMesh('hilt_power_conduit', conduitGeo, matGrip));
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    // 9. Optional Armored Knuckle Handguard & Twin Radiator Winglets (Structure Knob)
    if (hasHandguard) {
        const guardTopY = emitterY - 0.006 * S;
        const guardBotY = pommelBaseY - 0.018 * S;
        const bowZ = Math.max(hw * 0.76, L.rPommel * 1.75);
        const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.018 * S, guardTopY + 0.014 * S], [bowZ, guardTopY - 0.010 * S],
            [bowZ + 0.018 * S, (guardTopY + guardBotY) * 0.52],
            [bowZ * 0.86, guardBotY - 0.008 * S], [0.016 * S, guardBotY - 0.004 * S],
            [0.016 * S, guardBotY + 0.018 * S], [bowZ * 0.66, guardBotY + 0.014 * S],
            [bowZ - 0.006 * S, (guardTopY + guardBotY) * 0.52],
            [bowZ * 0.76, guardTopY - 0.026 * S], [0.018 * S, guardTopY - 0.012 * S]
        ], 0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const bowMesh = markNamedPart(makeMesh('hilt_handguard_arch', bowGeo, matArmor));
        animGroup.add(bowMesh);
        bowGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012 * S, -0.016 * S], [0.056 * S, 0.016 * S],
            [0.044 * S, 0.042 * S], [-0.012 * S, 0.024 * S]
        ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const finF = makeMesh('hilt_radiator_fin_f', finGeo, matTrim);
        finF.position.set(0, emitterY + 0.016 * S, hw * 0.82);
        animGroup.add(finF);

        const finB = makeMesh('hilt_radiator_fin_b', finGeo, matTrim);
        finB.position.set(0, emitterY + 0.016 * S, -hw * 0.82);
        finB.rotation.y = Math.PI;
        animGroup.add(finB);
        finGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`hilt_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
                riv.position.set(sx * (L.emitterThickX * 0.50), emitterY + 0.008 * S, sz * (hw * 0.62));
                animGroup.add(riv);
            }
        }
    }
    rivetGeo.dispose();

    // 10. 512px Mecha Telemetry & Serial Marking Decal (+X Armor Cheek Plate)
    const decalMat = makeCanvasDecal('mat_hilt_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(28, 30, w - 56, 36);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RX-09', w * 0.5, h * 0.38, w - 64);
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i < 3 ? glowHex : '#434C5A';
            ctx2d.fillRect(42 + i * 54, h * 0.52, 42, 72);
        }
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('PLASMA MK-IV', w * 0.5, h * 0.88, w - 64);
    }, {
        width: 256, height: 384, roughness: 0.28, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('hilt_telemetry_decal', armorShellL, decalMat, [shellD * 0.66, shellH * 0.78], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 11. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, emitterTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_hilt_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}