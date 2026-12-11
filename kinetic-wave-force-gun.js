// Asset: kinetic_wave_force_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: scifi_trooper | Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase
// Z-Order: stock (-Z) < grip [0,0,0] < receiver < recoil_slide_pivot (-Z stroke) < muzzle_fx (+Z)

export const meta = {
    id: 'kinetic_wave_force_gun',
    name: 'Kinetic Wave Force Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'gun', 'rifle', 'scifi', 'cyber', 'kinetic', 'force_gun', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.30, max: 0.58, step: 0.07 },
        emitterRadius: { type: 'number', group: 'proportion', default: 0.088, min: 0.068, max: 0.112, step: 0.011 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'holo_dual_coil', options: ['compact_field', 'holo_dual_coil', 'heavy_array'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Wave Carbine', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.44, emitterRadius: 0.088, attachmentStyle: 'holo_dual_coil', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Pulse Pistol', values: { rarity: 'rare', accentColor: '', barrelLength: 0.30, emitterRadius: 0.068, attachmentStyle: 'compact_field', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Gravity Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.58, emitterRadius: 0.112, attachmentStyle: 'heavy_array', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Pulse', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.44, emitterRadius: 0.099, attachmentStyle: 'holo_dual_coil', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solar Shock Array', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.51, emitterRadius: 0.079, attachmentStyle: 'heavy_array', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_trooper_hero', 'kinetic_pulse_orb', 'tactical_holo_shield', 'scifi_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.30, 0.58, 0.44);
    const emitterRadius = clamp(options.emitterRadius, 0.068, 0.112, 0.088);
    const attachmentStyle = pick(options.attachmentStyle, ['compact_field', 'holo_dual_coil', 'heavy_array'], 'holo_dual_coil');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, emitterRadius, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { shell: '#D8E2EC', frame: '#3B4452', metal: '#B4C2D0', grip: '#2D323A', trim: '#2F6FD6', glow: '#00E5FF' },
        epic: { shell: '#42495A', frame: '#262B36', metal: '#A8B6C8', grip: '#22252C', trim: '#A371F7', glow: '#FF3B6B' },
        legendary: { shell: '#EEF3F8', frame: '#323946', metal: '#C4D0DC', grip: '#2A2F38', trim: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHoloOptic = attachmentStyle === 'holo_dual_coil' || attachmentStyle === 'heavy_array';
    const hasHeavyArray = attachmentStyle === 'heavy_array';

    const L = strictLayout({
        S,
        rGrip: 0.024 * S,
        gripH: 0.145 * S,
        stockRearZ: -0.275 * S,
        receiverRearZ: -0.095 * S,
        receiverFrontZ: 0.165 * S,
        receiverW: 0.092 * S,
        receiverH: 0.128 * S,
        receiverY: 0.112 * S,
        barrelY: 0.118 * S,
        chamberZ: 0.215 * S,
        slideOriginZ: 0.255 * S,
        barrelLen: barrelLength * S,
        rEmitter: emitterRadius * S,
        rBarrel: 0.026 * S,
        recoilStroke: 0.055 * S,
        muzzleZ: 0.255 * S + barrelLength * S + 0.018 * S,
        foregripZ: 0.225 * S
    });

    const matShell = makeMat('mat_wpn_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_wpn_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMetal = makeMat('mat_wpn_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_wpn_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_wpn_glass', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_wpn_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_shell) matByName.mat_wpn_shell.color.set(p.shell);
        if (matByName.mat_wpn_frame) matByName.mat_wpn_frame.color.set(p.frame);
        if (matByName.mat_wpn_metal) matByName.mat_wpn_metal.color.set(p.metal);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_glass) matByName.mat_wpn_glass.color.set(g);
        if (matByName.mat_wpn_core) {
            matByName.mat_wpn_core.color.set(g);
            setDayEmissive(matByName.mat_wpn_core, g, 0.45);
            setNightEmissive(matByName.mat_wpn_core, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0]) & Trigger Assembly
    const gripBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, -0.095 * S], [0.024 * S, -0.092 * S],
        [0.036 * S, 0.062 * S], [-0.028 * S, 0.062 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const gripBody = markNamedPart(makeMesh('weapon_pistol_grip', gripBodyGeo, matGrip));
    gripBody.position.set(0, 0, 0);
    animGroup.add(gripBody);
    gripBodyGeo.dispose();

    const gripHeelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.072 * S, 0.008 * S, 2, 2.5));
    const gripHeel = makeMesh('weapon_grip_heel', gripHeelGeo, matFrame);
    gripHeel.position.set(0, -0.096 * S, -0.004 * S);
    animGroup.add(gripHeel);
    gripHeelGeo.dispose();

    const gripStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.088 * S, 0.024 * S, 0.007 * S, 2, 2.4));
    const gripStrap = makeMesh('weapon_grip_backstrap', gripStrapGeo, matShell);
    gripStrap.position.set(0, -0.012 * S, -0.024 * S);
    gripStrap.rotation.x = -0.11;
    animGroup.add(gripStrap);
    gripStrapGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.016 * S, -0.026 * S], [0.108 * S, -0.024 * S],
        [0.122 * S, 0.058 * S], [0.102 * S, 0.058 * S],
        [0.090 * S, -0.004 * S], [0.016 * S, -0.006 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const triggerGuard = markNamedPart(makeMesh('weapon_trigger_guard', guardGeo, matFrame));
    triggerGuard.position.set(0, 0, 0);
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.052 * S, 0.048 * S], [0.068 * S, 0.048 * S],
        [0.058 * S, 0.006 * S], [0.044 * S, 0.010 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = makeMesh('weapon_trigger', trigGeo, matTrim);
    animGroup.add(triggerMesh);
    trigGeo.dispose();

    // 2. Chunky Carbine Stock (-Z) with Cheek Rest, Thumbhole Strut & Rear Charge Detail
    const stockLen = Math.abs(L.stockRearZ - L.receiverRearZ);
    const stockCenterZ = (L.stockRearZ + L.receiverRearZ) * 0.5;
    const stockMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, stockLen + 0.03 * S, 0.014 * S, 2, 2.5));
    const stockMain = markNamedPart(makeMesh('weapon_stock_body', stockMainGeo, matShell));
    stockMain.position.set(0, L.receiverY - 0.008 * S, stockCenterZ);
    animGroup.add(stockMain);
    stockMainGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.142 * S, 0.036 * S, 0.012 * S, 2, 2.4));
    const buttpad = markNamedPart(makeMesh('weapon_stock_buttpad', buttpadGeo, matGrip));
    buttpad.position.set(0, L.receiverY - 0.038 * S, L.stockRearZ + 0.008 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.030 * S, stockLen * 0.72, 0.010 * S, 2, 2.5));
    const cheekRest = makeMesh('weapon_cheek_rest', cheekGeo, matFrame);
    cheekRest.position.set(0, L.receiverY + 0.044 * S, stockCenterZ + 0.006 * S);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    const stockBraceGeo = makeTaperedTube([
        [0, -0.086 * S, -0.016 * S],
        [0, -0.074 * S, -0.140 * S],
        [0, L.receiverY - 0.086 * S, L.stockRearZ + 0.022 * S]
    ], [0.018 * S, 0.020 * S, 0.022 * S], 12, 8, { profile: 'rect', aspect: 0.85, capEnds: true });
    const stockBrace = makeMesh('weapon_stock_brace', stockBraceGeo, matFrame);
    animGroup.add(stockBrace);
    stockBraceGeo.dispose();

    const rearGlowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const rearGlow = makeMesh('weapon_stock_charge_bar', rearGlowGeo, matCore, false);
    rearGlow.position.set(0, L.receiverY + 0.012 * S, L.stockRearZ - 0.008 * S);
    animGroup.add(rearGlow);
    rearGlowGeo.dispose();

    // 3. Main Receiver Core, Chunky Armor Cowling & Side Recessed Capacitor Vents
    const recLen = L.receiverFrontZ - L.receiverRearZ;
    const recCenterZ = (L.receiverFrontZ + L.receiverRearZ) * 0.5;

    const coreBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.84, L.receiverH * 0.86, recLen + 0.03 * S, 0.014 * S, 2, 2.55));
    const coreBody = markNamedPart(makeMesh('weapon_receiver_core', coreBodyGeo, matFrame));
    coreBody.position.set(0, L.receiverY, recCenterZ);
    animGroup.add(coreBody);
    coreBodyGeo.dispose();

    const upperCowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, 0.072 * S, recLen * 0.92, 0.016 * S, 2, 2.6, 0.90));
    const upperCowl = markNamedPart(makeMesh('weapon_upper_cowling', upperCowlGeo, matShell));
    upperCowl.position.set(0, L.receiverY + 0.038 * S, recCenterZ + 0.008 * S);
    animGroup.add(upperCowl);
    upperCowlGeo.dispose();

    const lowerCowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.92, 0.056 * S, recLen * 0.88, 0.014 * S, 2, 2.5));
    const lowerCowl = makeMesh('weapon_lower_cowling', lowerCowlGeo, matShell);
    lowerCowl.position.set(0, L.receiverY - 0.038 * S, recCenterZ + 0.018 * S);
    animGroup.add(lowerCowl);
    lowerCowlGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.018 * S, 0.052 * S, 0.145 * S, 0.010 * S, 0.009 * S, 0.004 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.10);
        const vent = makeMesh(`weapon_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matMetal);
        vent.position.set(sx * (L.receiverW * 0.5 + 0.004 * S), L.receiverY - 0.004 * S, recCenterZ + 0.010 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, recLen * 0.84, 0.004 * S, 2, 2.4));
    const topRail = markNamedPart(makeMesh('weapon_top_rail', topRailGeo, matFrame));
    topRail.position.set(0, L.receiverY + 0.080 * S, recCenterZ + 0.012 * S);
    animGroup.add(topRail);
    topRailGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const zOff of [-0.065 * S, 0.115 * S]) {
            const riv = makeMesh(`rec_rivet_${sx > 0 ? 'l' : 'r'}_${zOff > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.receiverW * 0.49), L.receiverY + 0.044 * S, zOff);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 4. Asymmetric Side Capacitor Pack & Power Conduit (Hero Asymmetry)
    const capPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.058 * S, 0.115 * S, 0.010 * S, 2, 2.5));
    const capPack = markNamedPart(makeMesh('weapon_side_capacitor', capPackGeo, matTrim));
    capPack.position.set(L.receiverW * 0.5 + 0.016 * S, L.receiverY - 0.018 * S, -0.025 * S);
    animGroup.add(capPack);
    capPackGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [L.receiverW * 0.5 + 0.018 * S, L.receiverY - 0.018 * S, 0.028 * S],
        [L.receiverW * 0.5 + 0.026 * S, L.receiverY - 0.032 * S, 0.125 * S],
        [L.receiverW * 0.36, L.barrelY - 0.022 * S, L.chamberZ]
    ], [0.010 * S, 0.011 * S, 0.009 * S], 14, 8, { profile: 'round', capEnds: true });
    const conduit = makeMesh('weapon_power_conduit', conduitGeo, matGrip);
    animGroup.add(conduit);
    conduitGeo.dispose();

    // 5. Open Harmonic Core Chamber + Spinning Energy Core (`core_pivot`)
    const chamberTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.135 * S, 0.008 * S, 2, 2.5));
    const chamberTop = makeMesh('weapon_chamber_top_bridge', chamberTopGeo, matFrame);
    chamberTop.position.set(0, L.barrelY + 0.060 * S, L.chamberZ);
    animGroup.add(chamberTop);
    chamberTopGeo.dispose();

    const chamberBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.155 * S, 0.010 * S, 2, 2.5));
    const chamberBot = makeMesh('weapon_chamber_lower_guard', chamberBotGeo, matShell);
    chamberBot.position.set(0, L.barrelY - 0.062 * S, L.chamberZ + 0.010 * S);
    animGroup.add(chamberBot);
    chamberBotGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.chamberZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)), 0.16);
    corePivot.add(makeMesh('weapon_kinetic_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    const coreCageGeo = makeLatheProfile([
        [0.036 * S, -0.022 * S], [0.044 * S, -0.016 * S],
        [0.044 * S, 0.016 * S], [0.036 * S, 0.022 * S],
        [0.036 * S, -0.022 * S]
    ], 12);
    const coreCage = makeMesh('weapon_core_collar', coreCageGeo, matMetal);
    coreCage.rotation.x = Math.PI * 0.5;
    corePivot.add(coreCage);
    coreCageGeo.dispose();

    // Angled Foregrip for Two-Handed Control (`grip_offhand`)
    const foregripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.062 * S], [0.022 * S, -0.062 * S],
        [0.036 * S, 0.016 * S], [-0.028 * S, 0.016 * S]
    ], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const foregrip = markNamedPart(makeMesh('weapon_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.barrelY - 0.088 * S, L.foregripZ);
    animGroup.add(foregrip);
    foregripGeo.dispose();

    // 6. Recoil Slide Assembly (`recoil_slide_pivot` — strict -Z backward recoil, unobstructed +Z bore)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.slideOriginZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const barrelPipeGeo = makeLatheProfile([
        [L.rBarrel * 0.62, -0.020 * S], [L.rBarrel, -0.020 * S],
        [L.rBarrel * 1.18, L.barrelLen * 0.25], [L.rBarrel * 0.96, L.barrelLen * 0.72],
        [L.rBarrel * 1.10, L.barrelLen * 0.88], [L.rBarrel * 0.65, L.barrelLen * 0.88],
        [L.rBarrel * 0.62, -0.020 * S]
    ], 16);
    const barrelPipe = markNamedPart(makeMesh('weapon_barrel_tube', barrelPipeGeo, matFrame));
    barrelPipe.rotation.x = Math.PI * 0.5;
    recoilSlidePivot.add(barrelPipe);
    barrelPipeGeo.dispose();

    for (const sy of [-1, 1]) {
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, L.barrelLen * 0.78, 0.006 * S, 2, 2.5));
        const guideRail = makeMesh(`weapon_emitter_rail_${sy > 0 ? 'top' : 'bot'}`, railGeo, matShell);
        guideRail.position.set(0, sy * (L.rBarrel + 0.024 * S), L.barrelLen * 0.38);
        recoilSlidePivot.add(guideRail);
        railGeo.dispose();
    }

    // Counter-Rotating Kinetic Induction Coils (`ring_1_pivot`, `ring_2_pivot`)
    const rCoil1 = L.rEmitter * 0.78;
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', recoilSlidePivot, [0, 0, L.barrelLen * 0.34], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coil1Geo = makeLatheProfile([
        [rCoil1 - 0.012 * S, -0.016 * S], [rCoil1, -0.018 * S],
        [rCoil1 + 0.008 * S, 0], [rCoil1, 0.018 * S],
        [rCoil1 - 0.012 * S, 0.016 * S], [rCoil1 - 0.012 * S, -0.016 * S]
    ], 16);
    const coil1Mesh = makeMesh('weapon_coil_ring_1', coil1Geo, matMetal);
    coil1Mesh.rotation.x = Math.PI * 0.5;
    ring1Pivot.add(coil1Mesh);
    coil1Geo.dispose();

    const fin1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.038 * S, 0.004 * S, 2, 2.4));
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const fin = makeMesh(`coil1_fin_${i}`, fin1Geo, matTrim);
        fin.position.set(Math.cos(ang) * (rCoil1 + 0.010 * S), Math.sin(ang) * (rCoil1 + 0.010 * S), 0);
        fin.rotation.z = ang - Math.PI * 0.5;
        ring1Pivot.add(fin);
    }
    fin1Geo.dispose();

    const rCoil2 = L.rEmitter * 0.90;
    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', recoilSlidePivot, [0, 0, L.barrelLen * 0.66], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coil2Geo = makeLatheProfile([
        [rCoil2 - 0.011 * S, -0.014 * S], [rCoil2, -0.016 * S],
        [rCoil2 + 0.008 * S, 0], [rCoil2, 0.016 * S],
        [rCoil2 - 0.011 * S, 0.014 * S], [rCoil2 - 0.011 * S, -0.014 * S]
    ], 16);
    const coil2Mesh = makeMesh('weapon_coil_ring_2', coil2Geo, matCore, false);
    coil2Mesh.rotation.x = Math.PI * 0.5;
    ring2Pivot.add(coil2Mesh);
    coil2Geo.dispose();

    // Flared Kinetic Wave Emitter Bell (watertight hollow profile, open +Z bore)
    const bellStartZ = L.barrelLen * 0.76;
    const bellEndZ = L.barrelLen;
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBarrel * 0.92, bellStartZ],
        [L.rEmitter * 0.72, bellStartZ],
        [L.rEmitter * 0.98, bellStartZ + (bellEndZ - bellStartZ) * 0.45],
        [L.rEmitter * 1.12, bellEndZ],
        [L.rEmitter * 0.88, bellEndZ],
        [L.rEmitter * 0.64, bellStartZ + (bellEndZ - bellStartZ) * 0.45],
        [L.rBarrel * 0.92, bellStartZ]
    ], 18), 0.12);
    const bellMesh = markNamedPart(makeMesh('weapon_wave_emitter_bell', bellGeo, matShell));
    bellMesh.rotation.x = Math.PI * 0.5;
    recoilSlidePivot.add(bellMesh);
    bellGeo.dispose();

    const emitterGlowRingGeo = makeLatheProfile([
        [L.rEmitter * 0.78, bellEndZ - 0.016 * S],
        [L.rEmitter * 0.90, bellEndZ - 0.016 * S],
        [L.rEmitter * 0.90, bellEndZ - 0.004 * S],
        [L.rEmitter * 0.78, bellEndZ - 0.004 * S],
        [L.rEmitter * 0.78, bellEndZ - 0.016 * S]
    ], 18);
    const emitterGlowRing = makeMesh('weapon_emitter_inner_glow', emitterGlowRingGeo, matCore, false);
    emitterGlowRing.rotation.x = Math.PI * 0.5;
    recoilSlidePivot.add(emitterGlowRing);
    emitterGlowRingGeo.dispose();

    // 4 Radial Focusing Prongs seated strictly outside bore radius and <= bellEndZ
    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.030 * S, 0.088 * S, 0.006 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const prong = makeMesh(`weapon_focus_prong_${i}`, prongGeo, matMetal);
        prong.position.set(
            Math.cos(ang) * (L.rEmitter * 1.04),
            Math.sin(ang) * (L.rEmitter * 1.04),
            bellEndZ - 0.044 * S
        );
        prong.rotation.z = ang - Math.PI * 0.5;
        recoilSlidePivot.add(prong);
    }
    prongGeo.dispose();

    // 7. Structure Knob Variations (`attachmentStyle`)
    if (hasHoloOptic) {
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.024 * S, 0.105 * S, 0.006 * S, 2, 2.5));
        const opticBase = markNamedPart(makeMesh('weapon_holo_base', opticBaseGeo, matFrame));
        opticBase.position.set(0, L.receiverY + 0.098 * S, recCenterZ + 0.010 * S);
        animGroup.add(opticBase);
        opticBaseGeo.dispose();

        const opticHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.030 * S, 0], [-0.030 * S, 0.048 * S], [-0.018 * S, 0.058 * S],
            [0.018 * S, 0.058 * S], [0.030 * S, 0.048 * S], [0.030 * S, 0],
            [0.021 * S, 0], [0.021 * S, 0.042 * S], [0.012 * S, 0.049 * S],
            [-0.012 * S, 0.049 * S], [-0.021 * S, 0.042 * S], [-0.021 * S, 0]
        ], 0.052 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
        const opticHood = makeMesh('weapon_holo_hood', opticHoodGeo, matShell);
        opticHood.position.set(0, L.receiverY + 0.106 * S, recCenterZ + 0.010 * S);
        animGroup.add(opticHood);
        opticHoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.038 * S, 0.038 * S, 0.008 * S, 0.002 * S, 1, 2.0);
        const lensMesh = makeMesh('weapon_holo_lens', lensGeo, matGlass, false);
        lensMesh.position.set(0, L.receiverY + 0.132 * S, recCenterZ + 0.010 * S);
        animGroup.add(lensMesh);
        lensGeo.dispose();

        for (const sx of [-1, 1]) {
            const sideFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, -0.016 * S], [L.barrelLen * 0.56, -0.026 * S],
                [L.barrelLen * 0.62, 0.014 * S], [0.020 * S, 0.022 * S]
            ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
            const sideFin = makeMesh(`weapon_induction_fin_${sx > 0 ? 'l' : 'r'}`, sideFinGeo, matTrim);
            sideFin.position.set(sx * (L.rEmitter * 0.88), 0, L.barrelLen * 0.10);
            recoilSlidePivot.add(sideFin);
            sideFinGeo.dispose();
        }
    }

    if (hasHeavyArray) {
        const heavyCellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.054 * S, 0.145 * S, 0.012 * S, 2, 2.5));
        const heavyCell = markNamedPart(makeMesh('weapon_gravity_cell', heavyCellGeo, matFrame));
        heavyCell.position.set(0, -L.rEmitter * 0.82 - 0.018 * S, L.barrelLen * 0.42);
        recoilSlidePivot.add(heavyCell);
        heavyCellGeo.dispose();

        const cellCoreGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.102 * S, 0.004 * S, 2, 2.4);
        const cellCore = makeMesh('weapon_gravity_cell_glow', cellCoreGeo, matCore, false);
        cellCore.position.set(0, -L.rEmitter * 0.82 - 0.018 * S, L.barrelLen * 0.42);
        recoilSlidePivot.add(cellCore);
        cellCoreGeo.dispose();

        const crownAmpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.115 * S, 0], [0.135 * S, 0.036 * S], [0.022 * S, 0.032 * S]
        ], 0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
        const crownAmp = makeMesh('weapon_crown_amplifier', crownAmpGeo, matTrim);
        crownAmp.position.set(0, L.rEmitter * 0.96, L.barrelLen * 0.48);
        recoilSlidePivot.add(crownAmp);
        crownAmpGeo.dispose();
    }

    // 8. 512px Holographic Telemetry Decal & Top Serial Badge
    const hudMat = makeCanvasDecal('mat_wpn_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.fillText('KW-09', 36, 92, w - 72);
        for (let i = 0; i < 5; i++) {
            ctx2d.fillStyle = i < 4 ? glowHex : '#3A4656';
            ctx2d.fillRect(36 + i * 86, 130, 68, 72);
        }
        ctx2d.fillStyle = '#E6F2FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText(roleProfile.rarity.toUpperCase() + ' PULSE', 36, 240, w - 72);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.15,
        transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('weapon_side_telemetry', upperCowl, hudMat, [0.105 * S, 0.052 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const badgeMat = makeCanvasDecal('mat_wpn_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('FORCE', 36, 108, w - 72);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('weapon_top_badge', cheekRest, badgeMat, [0.044 * S, 0.088 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.barrelY - 0.118 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [0, L.receiverY + 0.092 * S, recCenterZ + 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(recoilSlidePivot, { name: 'col_emitter_slide', type: 'capsule', axis: 'z', parentNode: recoilSlidePivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}