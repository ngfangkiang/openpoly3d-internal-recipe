// Asset: mech_arm_cannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi mech forearm-mounted plasma cannon with recoil barrel, spinning core & heat-sink fins.
// Ranged weapon rig: grip at [0,0,0], muzzle along +Z, prismatic recoil along -Z.

export const meta = {
    id: 'mech_arm_cannon',
    name: 'Mech Arm Cannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'cannon', 'mech', 'arm_cannon', 'scifi', 'cyber', 'ranged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'crimson_striker', 'titan_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        shroudBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasHeatFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Cobalt', values: { colorway: 'vanguard_cobalt', accentColor: '', barrelLength: 0.56, shroudBulk: 1.0, hasHeatFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Carbine', values: { colorway: 'titan_olive', accentColor: '', barrelLength: 0.42, shroudBulk: 0.85, hasHeatFins: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Buster', values: { colorway: 'crimson_striker', accentColor: '', barrelLength: 0.72, shroudBulk: 1.2, hasHeatFins: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Core', values: { colorway: 'vanguard_cobalt', accentColor: '#00E5FF', barrelLength: 0.62, shroudBulk: 1.05, hasHeatFins: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Striker Short-Arm', values: { colorway: 'crimson_striker', accentColor: '#FF9E2C', barrelLength: 0.50, shroudBulk: 1.15, hasHeatFins: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mecha_combat_walker', 'plasma_energy_cell', 'mech_shoulder_pod', 'cyber_target_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'crimson_striker', 'titan_olive'], 'vanguard_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.42, 0.72, 0.56);
    const shroudBulk = clamp(options.shroudBulk, 0.85, 1.2, 1.0);
    const hasHeatFins = options.hasHeatFins !== undefined ? Boolean(options.hasHeatFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, shroudBulk, hasHeatFins, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        vanguard_cobalt: { primary: '#2F6FD6', secondary: '#454E5C', frame: '#2E3440', metal: '#B8C4D0', trim: '#D4A24C', grip: '#252A32', glow: '#00E5FF', code: 'VX-09' },
        crimson_striker: { primary: '#C93B4B', secondary: '#3E424C', frame: '#292C34', metal: '#C4CCD6', trim: '#E0A842', grip: '#24262C', glow: '#FF9E2C', code: 'CS-77' },
        titan_olive: { primary: '#4D7352', secondary: '#4C524E', frame: '#2F3430', metal: '#AEB8B0', trim: '#CFA04C', grip: '#262A26', glow: '#7CFF5B', code: 'TO-42' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shroudBulk,
        hasHeatFins,
        gripLen: 0.155 * S,
        rGrip: 0.022 * S,
        barrelY: 0.138 * S,
        recvW: 0.195 * S * shroudBulk,
        recvH: 0.185 * S * shroudBulk,
        recvL: 0.36 * S,
        recvCenterZ: 0.03 * S,
        cuffL: 0.21 * S,
        cuffCenterZ: -0.195 * S,
        rCuff: 0.098 * S * shroudBulk,
        barrelOriginZ: 0.16 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.044 * S * Math.sqrt(shroudBulk),
        shroudL: barrelLength * 0.68 * S,
        recoilStroke: Math.min(0.11 * S, barrelLength * 0.22 * S)
    });

    const matPrimary = makeMat('mat_mac_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.24, hdrMetalness: 0.42, microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_mac_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.62, microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_mac_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84
    });
    const matMetal = makeMat('mat_mac_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_mac_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_mac_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_mac_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_mac_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.2, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mac_primary) matByName.mat_mac_primary.color.set(p.primary);
        if (matByName.mat_mac_secondary) matByName.mat_mac_secondary.color.set(p.secondary);
        if (matByName.mat_mac_frame) matByName.mat_mac_frame.color.set(p.frame);
        if (matByName.mat_mac_metal) matByName.mat_mac_metal.color.set(p.metal);
        if (matByName.mat_mac_brass) matByName.mat_mac_brass.color.set(p.trim);
        if (matByName.mat_mac_glow) {
            matByName.mat_mac_glow.color.set(g);
            setDayEmissive(matByName.mat_mac_glow, g, 0.42);
            setNightEmissive(matByName.mat_mac_glow, g, 1.55);
        }
    });

    // 1. Ergonomic Primary Grip centered at [0, 0, 0] + Trigger Guard + Offhand Foregrip
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matFrame, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'cannon_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.0, 0.055 * S], [0.095 * S, 0.055 * S], [0.088 * S, -0.058 * S],
        [0.015 * S, -0.068 * S], [0.015 * S, -0.048 * S], [0.070 * S, -0.040 * S],
        [0.074 * S, 0.036 * S], [0.0, 0.036 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const tGuard = makeMesh('cannon_trigger_guard', tGuardGeo, matFrame);
    tGuard.position.set(0, 0.012 * S, 0.008 * S);
    animGroup.add(tGuard);
    tGuardGeo.dispose();

    const triggerGeo = makeRoundedBox(0.014 * S, 0.038 * S, 0.016 * S, 0.004 * S, 2, 2.3);
    const triggerMesh = makeMesh('cannon_trigger', triggerGeo, matBrass);
    triggerMesh.position.set(0, 0.022 * S, 0.042 * S);
    triggerMesh.rotation.x = 0.25;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    const foregripZ = 0.265 * S;
    const foregripY = L.barrelY - L.recvH * 0.5 - 0.052 * S;
    const foregripMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.092 * S, 0.008 * S, 2, 2.4));
    const foregripMount = makeMesh('cannon_foregrip_mount', foregripMountGeo, matFrame);
    foregripMount.position.set(0, L.barrelY - L.recvH * 0.5 - 0.004 * S, foregripZ);
    animGroup.add(foregripMount);
    foregripMountGeo.dispose();

    const foregripGeo = makeLatheProfile([
        [0, -0.048 * S], [0.024 * S, -0.048 * S], [0.026 * S, -0.034 * S],
        [0.020 * S, -0.015 * S], [0.022 * S, 0.022 * S], [0.025 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const foregripMesh = markNamedPart(makeMesh('cannon_offhand_grip', foregripGeo, matGrip));
    foregripMesh.position.set(0, foregripY, foregripZ);
    foregripMesh.rotation.x = -0.18;
    animGroup.add(foregripMesh);
    foregripGeo.dispose();

    // 2. Inner Dark Mechanical Receiver Core & Rear Forearm Mounting Cuff (-Z)
    const innerCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.84, L.recvH * 0.86, L.recvL * 0.96, 0.022 * S, 2, 2.45));
    const innerCore = markNamedPart(makeMesh('cannon_receiver_core', innerCoreGeo, matFrame));
    innerCore.position.set(0, L.barrelY, L.recvCenterZ);
    animGroup.add(innerCore);
    innerCoreGeo.dispose();

    const cuffGeo = makeLatheProfile([
        [0, -L.cuffL * 0.5], [L.rCuff * 0.72, -L.cuffL * 0.5],
        [L.rCuff * 0.72, -L.cuffL * 0.24], [L.rCuff * 0.94, -L.cuffL * 0.24],
        [L.rCuff * 1.04, -L.cuffL * 0.42], [L.rCuff * 1.06, -L.cuffL * 0.48],
        [L.rCuff * 0.98, -L.cuffL * 0.5], [L.rCuff * 1.08, -L.cuffL * 0.35],
        [L.rCuff * 1.02, 0.0], [L.rCuff * 0.94, L.cuffL * 0.5], [0, L.cuffL * 0.5]
    ], 16);
    const cuffMesh = markNamedPart(makeMesh('cannon_forearm_cuff', cuffGeo, matSecondary));
    cuffMesh.position.set(0, L.barrelY, L.cuffCenterZ);
    cuffMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const gasketGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rCuff * 0.80, -0.024 * S], [L.rCuff * 0.84, 0.0],
        [L.rCuff * 0.76, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const gasketMesh = makeMesh('cannon_cuff_gasket', gasketGeo, matGrip);
    gasketMesh.position.set(0, L.barrelY, L.cuffCenterZ - L.cuffL * 0.44);
    gasketMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(gasketMesh);
    gasketGeo.dispose();

    const cuffArmorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.095 * S, 0.025 * S], [-0.075 * S, 0.095 * S * L.shroudBulk],
        [0.095 * S, 0.105 * S * L.shroudBulk], [0.115 * S, 0.020 * S],
        [0.090 * S, -0.020 * S], [-0.085 * S, -0.015 * S]
    ], L.recvW * 0.96, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const cuffArmor = markNamedPart(makeMesh('cannon_cuff_armor', cuffArmorGeo, matPrimary));
    cuffArmor.position.set(0, L.barrelY + 0.018 * S, L.cuffCenterZ + 0.012 * S);
    animGroup.add(cuffArmor);
    cuffArmorGeo.dispose();

    for (const sx of [-1, 1]) {
        const exhaustGeo = makeRecessedPanel(0.056 * S, 0.052 * S, 0.032 * S, 0.010 * S, 0.016 * S, 0.004 * S, { upAxis: '-z' });
        const exhaust = makeMesh(`cannon_rear_exhaust_${sx > 0 ? 'l' : 'r'}`, exhaustGeo, matFrame);
        exhaust.position.set(sx * (L.recvW * 0.28), L.barrelY + L.recvH * 0.34, L.cuffCenterZ - L.cuffL * 0.34);
        animGroup.add(exhaust);
        exhaustGeo.dispose();

        makeStrutBetween(`cannon_cuff_piston_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.recvW * 0.44), L.barrelY - L.recvH * 0.22, L.cuffCenterZ - 0.02 * S],
            [sx * (L.recvW * 0.44), L.barrelY - L.recvH * 0.22, L.recvCenterZ + 0.06 * S],
            [0.015 * S, 0.012 * S], matMetal, { embed: 0.018 * S, parent: animGroup });
    }

    // 3. Sculpted Outer Armor Clamshell, Side Intakes & Dorsal Optic Rail
    const upperShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.recvL * 0.48, 0.010 * S], [-L.recvL * 0.42, L.recvH * 0.56],
        [L.recvL * 0.36, L.recvH * 0.54], [L.recvL * 0.54, L.recvH * 0.26],
        [L.recvL * 0.50, -0.012 * S], [-L.recvL * 0.46, -0.010 * S]
    ], L.recvW * 1.04, 0.014 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.14);
    const upperShell = markNamedPart(makeMesh('cannon_upper_armor', upperShellGeo, matPrimary));
    upperShell.position.set(0, L.barrelY + 0.012 * S, L.recvCenterZ);
    animGroup.add(upperShell);
    upperShellGeo.dispose();

    const lowerShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.94, L.recvH * 0.42, L.recvL * 0.92, 0.016 * S, 2, 2.5));
    const lowerShell = markNamedPart(makeMesh('cannon_lower_armor', lowerShellGeo, matSecondary));
    lowerShell.position.set(0, L.barrelY - L.recvH * 0.30, L.recvCenterZ + 0.01 * S);
    animGroup.add(lowerShell);
    lowerShellGeo.dispose();

    const shroudCenterZ = L.barrelOriginZ + L.shroudL * 0.46;
    const shroudTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.shroudL * 0.52, -0.018 * S], [-L.shroudL * 0.46, 0.072 * S * L.shroudBulk],
        [L.shroudL * 0.42, 0.052 * S * L.shroudBulk], [L.shroudL * 0.52, 0.008 * S],
        [L.shroudL * 0.44, -0.022 * S], [-L.shroudL * 0.48, -0.022 * S]
    ], L.recvW * 0.86, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const shroudTop = markNamedPart(makeMesh('cannon_barrel_shroud', shroudTopGeo, matPrimary));
    shroudTop.position.set(0, L.barrelY + 0.036 * S * L.shroudBulk, shroudCenterZ);
    animGroup.add(shroudTop);
    shroudTopGeo.dispose();

    const shroudUnderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.70, 0.056 * S * L.shroudBulk, L.shroudL * 0.92, 0.012 * S, 2, 2.45));
    const shroudUnder = markNamedPart(makeMesh('cannon_under_shroud', shroudUnderGeo, matSecondary));
    shroudUnder.position.set(0, L.barrelY - 0.048 * S * L.shroudBulk, shroudCenterZ - 0.015 * S);
    animGroup.add(shroudUnder);
    shroudUnderGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, L.recvL * 0.72, 0.005 * S, 2, 2.5));
    const railMesh = markNamedPart(makeMesh('cannon_optic_rail', railGeo, matFrame));
    railMesh.position.set(0, L.barrelY + L.recvH * 0.58 + 0.012 * S, L.recvCenterZ + 0.02 * S);
    animGroup.add(railMesh);
    railGeo.dispose();

    const ribGeo = makeRoundedBox(0.046 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.3);
    for (let i = 0; i < 6; i++) {
        const rib = makeMesh(`cannon_rail_lug_${i}`, ribGeo, matMetal);
        rib.position.set(0, L.barrelY + L.recvH * 0.58 + 0.022 * S, L.recvCenterZ - 0.08 * S + i * 0.040 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const intakeGeo = makeRecessedPanel(0.032 * S, 0.082 * S * L.shroudBulk, 0.145 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const intake = markNamedPart(makeMesh(`cannon_side_intake_${sideTag}`, intakeGeo, matSecondary));
        intake.position.set(sx * (L.recvW * 0.52), L.barrelY + 0.006 * S, L.recvCenterZ + 0.03 * S);
        animGroup.add(intake);
        intakeGeo.dispose();

        const chargeBarGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.105 * S, 0.004 * S, 1, 2.3);
        const chargeBar = makeMesh(`cannon_charge_bar_${sideTag}`, chargeBarGeo, matGlow, false);
        chargeBar.position.set(sx * (L.recvW * 0.525), L.barrelY + 0.006 * S, L.recvCenterZ + 0.03 * S);
        animGroup.add(chargeBar);
        chargeBarGeo.dispose();

        const shroudVentGeo = makeRecessedPanel(0.026 * S, 0.046 * S, L.shroudL * 0.58, 0.009 * S, 0.014 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const shroudVent = makeMesh(`cannon_shroud_vent_${sideTag}`, shroudVentGeo, matFrame);
        shroudVent.position.set(sx * (L.recvW * 0.43), L.barrelY + 0.018 * S, shroudCenterZ + 0.01 * S);
        animGroup.add(shroudVent);
        shroudVentGeo.dispose();
    }

    // 4. Spinning Plasma Reactor Core (`core_pivot`) Visible in Dorsal Bay
    const bayFrameGeo = makeRecessedPanel(0.098 * S, 0.032 * S, 0.125 * S, 0.014 * S, 0.020 * S, 0.005 * S, { upAxis: '+y' });
    const bayFrame = makeMesh('cannon_core_bay', bayFrameGeo, matFrame);
    bayFrame.position.set(0, L.barrelY + L.recvH * 0.55, L.recvCenterZ - 0.02 * S);
    animGroup.add(bayFrame);
    bayFrameGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY + L.recvH * 0.48, L.recvCenterZ - 0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    coreGemGeo.scale(0.95, 0.95, 1.45);
    corePivot.add(makeMesh('cannon_plasma_core', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.042 * S, 0.007 * S, 8, 16);
    for (const dz of [-0.028 * S, 0.028 * S]) {
        const ring = makeMesh(`cannon_core_ring_${dz > 0 ? 'f' : 'b'}`, coreRingGeo, matBrass);
        ring.position.set(0, 0, dz);
        corePivot.add(ring);
    }
    coreRingGeo.dispose();

    // 5. Reciprocating Heavy Cannon Barrel & Muzzle Brake (`recoil_slide_pivot`, slides -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelOriginZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const bLen = L.barrelLen;
    const rB = L.rBarrel;
    const barrelGeo = makeLatheProfile([
        [0, -0.045 * S], [rB * 1.15, -0.045 * S],
        [rB * 1.15, bLen * 0.25], [rB * 1.0, bLen * 0.30],
        [rB * 1.0, bLen * 0.78], [rB * 1.24, bLen * 0.82],
        [rB * 1.28, bLen * 0.96], [rB * 1.14, bLen],
        [rB * 0.68, bLen], [rB * 0.64, bLen - 0.075 * S],
        [0, bLen - 0.075 * S]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('cannon_main_barrel', barrelGeo, matMetal));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const muzzleCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-rB * 1.48, -rB * 1.05], [-rB * 1.05, -rB * 1.48],
        [rB * 1.05, -rB * 1.48], [rB * 1.48, -rB * 1.05],
        [rB * 1.48, rB * 1.05], [rB * 1.05, rB * 1.48],
        [-rB * 1.05, rB * 1.48], [-rB * 1.48, rB * 1.05]
    ], 0.072 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2,
        holes: [[
            [-rB * 0.92, -rB * 0.92], [rB * 0.92, -rB * 0.92],
            [rB * 0.92, rB * 0.92], [-rB * 0.92, rB * 0.92]
        ]]
    }), 0.14);
    const muzzleCollar = markNamedPart(makeMesh('cannon_muzzle_brake', muzzleCollarGeo, matFrame));
    muzzleCollar.position.set(0, 0, bLen - 0.052 * S);
    recoilPivot.add(muzzleCollar);
    muzzleCollarGeo.dispose();

    const boreGlowGeo = new THREE.TorusGeometry(rB * 0.72, 0.0055 * S, 6, 16);
    const boreGlow = makeMesh('cannon_muzzle_ring', boreGlowGeo, matGlow, false);
    boreGlow.position.set(0, 0, bLen - 0.012 * S);
    recoilPivot.add(boreGlow);
    boreGlowGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(`cannon_recoil_rod_${sx > 0 ? 'l' : 'r'}`,
            [sx * (rB * 1.22), -rB * 0.85, -0.02 * S],
            [sx * (rB * 1.22), -rB * 0.85, bLen * 0.84],
            [0.011 * S, 0.011 * S], matBrass, { embed: 0.012 * S, parent: recoilPivot });
    }

    // 6. Optional Structure Toggle: Sculpted Radiator Heat-Sink Fins & Stabilizer Prongs
    if (L.hasHeatFins) {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.075 * S, -0.016 * S], [0.065 * S, -0.016 * S],
            [0.095 * S, 0.048 * S * L.shroudBulk], [-0.042 * S, 0.042 * S * L.shroudBulk]
        ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            for (let i = 0; i < 2; i++) {
                const fin = markNamedPart(makeMesh(`cannon_heat_fin_${sx > 0 ? 'l' : 'r'}_${i}`, finGeo, matBrass));
                fin.position.set(sx * (L.recvW * 0.44 + i * 0.006 * S), L.barrelY + 0.042 * S * L.shroudBulk, shroudCenterZ - 0.045 * S + i * 0.105 * S);
                fin.rotation.z = -sx * 0.42;
                animGroup.add(fin);
            }
        }
        finGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.055 * S, -0.018 * S], [0.085 * S, -0.012 * S],
            [0.105 * S, 0.016 * S], [-0.055 * S, 0.022 * S]
        ], 0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
        for (const sx of [-1, 1]) {
            const prong = makeMesh(`cannon_stabilizer_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matSecondary);
            prong.position.set(sx * (rB * 1.65), L.barrelY - 0.022 * S, L.barrelOriginZ + L.shroudL * 0.86);
            animGroup.add(prong);
        }
        prongGeo.dispose();
    }

    // 7. Hero Asymmetry: Left-Side Optical Targeting Pod (+X) & Rivets + 512px Tactical Decals
    const podX = L.recvW * 0.56;
    const podY = L.barrelY + L.recvH * 0.34;
    const podZ = L.recvCenterZ + 0.055 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.135 * S, 0.012 * S, 2, 2.45));
    const podMesh = markNamedPart(makeMesh('cannon_target_pod', podGeo, matSecondary));
    podMesh.position.set(podX, podY, podZ);
    animGroup.add(podMesh);
    podGeo.dispose();

    const lensBezelGeo = makeLatheProfile([
        [0, -0.016 * S], [0.024 * S, -0.016 * S], [0.026 * S, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const lensBezel = makeMesh('cannon_sensor_bezel', lensBezelGeo, matBrass);
    lensBezel.position.set(podX, podY, podZ + 0.068 * S);
    lensBezel.rotation.x = Math.PI * 0.5;
    animGroup.add(lensBezel);
    lensBezelGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.019 * S, 12, 10);
    lensGeo.scale(1, 1, 0.55);
    const lensMesh = makeMesh('cannon_sensor_lens', lensGeo, matGlass, false);
    lensMesh.position.set(podX, podY, podZ + 0.078 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    makeStrutBetween('cannon_sensor_antenna',
        [podX + 0.016 * S, podY + 0.022 * S, podZ - 0.042 * S],
        [podX + 0.028 * S, podY + 0.135 * S, podZ - 0.072 * S],
        [0.008 * S, 0.004 * S], matMetal, { embed: 0.012 * S, parent: animGroup });

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const dz of [-0.11 * S, 0.13 * S]) {
            const riv = makeMesh(`cannon_rivet_${sx > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recvW * 0.515), L.barrelY + L.recvH * 0.32, L.recvCenterZ + dz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const hudDecalMat = makeCanvasDecal('mat_mac_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.code, w * 0.5, h * 0.34, w * 0.82);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#4A5568';
            ctx2d.fillRect(42 + i * 72, h * 0.62, 54, 58);
        }
    }, {
        width: 512, height: 256, roughness: 0.24, metalness: 0.15, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });
    mountSurfaceDecal('cannon_ammo_hud', upperShell, hudDecalMat, [0.11 * S, 0.055 * S], {
        face: '-x', surfaceOffset: 0.005 * S, offsetUV: [-0.015 * S, 0.042 * S], parent: animGroup
    });

    const insigniaMat = makeCanvasDecal('mat_mac_insignia', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.20);
        ctx2d.lineTo(w * 0.62, h * 0.20);
        ctx2d.lineTo(w * 0.86, h * 0.50);
        ctx2d.lineTo(w * 0.62, h * 0.80);
        ctx2d.lineTo(w * 0.14, h * 0.80);
        ctx2d.lineTo(w * 0.38, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#1E242E';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('01', w * 0.54, h * 0.52, w * 0.52);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.36 });
    mountSurfaceDecal('cannon_side_chevron', shroudTop, insigniaMat, [0.068 * S, 0.068 * S], {
        face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0.01 * S, 0.008 * S], parent: animGroup
    });

    // 8. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, foregripY, foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilPivot, [0, 0, bLen + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.barrelY + L.recvH * 0.58 + 0.030 * S, L.recvCenterZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_mech_arm_cannon', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}