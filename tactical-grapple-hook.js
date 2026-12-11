// Asset: tactical_grapple_hook | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl-tactical pneumatic grapple launcher with motorized winch, recoil slide, 3-prong head & energy core.

export const meta = {
    id: 'tactical_grapple_hook',
    name: 'Tactical Grapple Hook',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'grapple_launcher', 'winch_reel', 'energy_core'],
    sceneTags: ['weapon', 'gadget', 'grapple', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        prongSpread: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.19, step: 0.03 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_tac', options: ['compact', 'laser_rail', 'full_tac'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Grapple Mk.IV', values: { rarity: 'epic', accentColor: '', barrelLength: 0.44, prongSpread: 0.14, attachmentStyle: 'full_tac', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Pocket Hook', values: { rarity: 'rare', accentColor: '', barrelLength: 0.34, prongSpread: 0.10, attachmentStyle: 'compact', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Breacher Winch', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, prongSpread: 0.19, attachmentStyle: 'full_tac', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Cyber Hook', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.46, prongSpread: 0.14, attachmentStyle: 'laser_rail', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Hazard Launcher', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.40, prongSpread: 0.18, attachmentStyle: 'laser_rail', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_recon_drone', 'cyber_breach_shield', 'utility_zipline_harness', 'tactical_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.34, 0.56, 0.44);
    const prongSpread = clamp(options.prongSpread, 0.10, 0.19, 0.14);
    const attachmentStyle = pick(options.attachmentStyle, ['compact', 'laser_rail', 'full_tac'], 'full_tac');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, prongSpread, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { body: '#475569', metal: '#B8C4D0', frame: '#2B313B', accent: '#3B82F6', grip: '#262A30', glow: '#38BDF8' },
        epic: { body: '#374151', metal: '#C4D0DC', frame: '#232832', accent: '#E09F3E', grip: '#1F2329', glow: '#00E5FF' },
        legendary: { body: '#2E3A36', metal: '#D4DCE4', frame: '#24292E', accent: '#D4A24C', grip: '#2A2520', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLaser = attachmentStyle === 'laser_rail' || attachmentStyle === 'full_tac';
    const hasOptic = attachmentStyle === 'full_tac';
    const hasWinchGuard = attachmentStyle === 'full_tac';

    const L = strictLayout({
        S,
        gripW: 0.056 * S,
        gripH: 0.148 * S,
        gripD: 0.068 * S,
        receiverW: 0.108 * S,
        receiverH: 0.118 * S,
        receiverL: 0.285 * S,
        receiverY: 0.118 * S,
        receiverZ: 0.045 * S,
        barrelY: 0.132 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.028 * S,
        rWinch: 0.052 * S,
        winchW: 0.092 * S,
        winchY: 0.036 * S,
        winchZ: 0.148 * S,
        prongSpread: prongSpread * S,
        prongLen: 0.125 * S,
        recoilStroke: 0.044 * S,
        muzzleZ: (0.045 + barrelLength) * S,
        receiverTopY: (0.118 + 0.059) * S
    });

    const matBody = makeMat('mat_gh_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.12, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_gh_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_gh_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matAccent = makeMat('mat_gh_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_gh_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matCable = makeMat('mat_gh_cable', 'metal_hardware', {
        color: '#8E99A8', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'carbon_weave'
    });
    const matGlass = makeMat('mat_gh_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_gh_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gh_body) matByName.mat_gh_body.color.set(p.body);
        if (matByName.mat_gh_metal) matByName.mat_gh_metal.color.set(p.metal);
        if (matByName.mat_gh_frame) matByName.mat_gh_frame.color.set(p.frame);
        if (matByName.mat_gh_accent) matByName.mat_gh_accent.color.set(p.accent);
        if (matByName.mat_gh_grip) matByName.mat_gh_grip.color.set(p.grip);
        if (matByName.mat_gh_glow) {
            matByName.mat_gh_glow.color.set(g);
            setDayEmissive(matByName.mat_gh_glow, g, 0.35);
            setNightEmissive(matByName.mat_gh_glow, g, 1.50);
        }
    });

    // ---- 1. Ergonomic Grip & Trigger Assembly (Centered at [0, 0, 0]) ----
    const gripGroup = markNamedPart(makeGroup('grapple_grip_assembly'));
    animGroup.add(gripGroup);

    const gripCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW, L.gripH, L.gripD, 0.014 * S, 2, 2.45, 0.90), 0.10);
    const gripCore = makeMesh('grip_handle', gripCoreGeo, matGrip);
    gripCore.position.set(0, -0.008 * S, -0.004 * S);
    gripCore.rotation.x = -0.24;
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const bandY = (-0.042 + i * 0.036) * S;
        const bandGeo = makeRoundedBox(L.gripW + 0.010 * S, 0.014 * S, L.gripD + 0.008 * S, 0.006 * S, 2, 2.3);
        const band = makeMesh(`grip_rib_${i}`, bandGeo, matFrame);
        band.position.set(0, bandY, -0.004 * S - bandY * 0.24);
        band.rotation.x = -0.24;
        gripGroup.add(band);
        bandGeo.dispose();
    }

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.18, 0.030 * S, L.gripD * 1.24, 0.010 * S, 2, 2.5), 0.12);
    const pommel = makeMesh('grip_pommel_cap', pommelGeo, matAccent);
    pommel.position.set(0, -0.088 * S, -0.024 * S);
    pommel.rotation.x = -0.24;
    gripGroup.add(pommel);
    pommelGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const lanyardRing = makeMesh('grip_lanyard_ring', lanyardGeo, matMetal);
    lanyardRing.position.set(0, -0.106 * S, -0.036 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    gripGroup.add(lanyardRing);
    lanyardGeo.dispose();

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.068 * S], [0.095 * S, 0.068 * S], [0.095 * S, 0.006 * S],
        [0.072 * S, -0.014 * S], [0.012 * S, -0.014 * S], [0.012 * S, 0.002 * S],
        [0.066 * S, 0.002 * S], [0.078 * S, 0.014 * S], [0.078 * S, 0.052 * S],
        [0.012 * S, 0.052 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    const tGuard = makeMesh('trigger_guard', tGuardGeo, matFrame);
    gripGroup.add(tGuard);
    tGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.036 * S, 0.058 * S], [0.056 * S, 0.058 * S], [0.052 * S, 0.022 * S],
        [0.038 * S, 0.008 * S], [0.028 * S, 0.016 * S], [0.038 * S, 0.030 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = makeMesh('trigger_blade', triggerGeo, matAccent);
    gripGroup.add(triggerMesh);
    triggerGeo.dispose();

    // ---- 2. Main Receiver, Recessed Side Panels & Rear Pneumatic Cap ----
    const receiverGroup = markNamedPart(makeGroup('grapple_receiver_body'));
    animGroup.add(receiverGroup);

    const innerSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.78, L.receiverH * 0.78, L.receiverL * 1.06, 0.014 * S, 2, 2.5), 0.10);
    const innerSpine = makeMesh('receiver_inner_frame', innerSpineGeo, matFrame);
    innerSpine.position.set(0, L.receiverY, L.receiverZ);
    receiverGroup.add(innerSpine);
    innerSpineGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverL, 0.022 * S, 2, 2.55, 0.94), 0.14);
    const shroudMesh = makeMesh('receiver_outer_shroud', shroudGeo, matBody);
    shroudMesh.position.set(0, L.receiverY, L.receiverZ);
    receiverGroup.add(shroudMesh);
    shroudGeo.dispose();

    for (const sx of [-1, 1]) {
        const panelGeo = makeRecessedPanel(0.018 * S, L.receiverH * 0.56, L.receiverL * 0.52, 0.012 * S, 0.009 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const sidePanel = makeMesh(`receiver_side_bay_${sx > 0 ? 'l' : 'r'}`, panelGeo, matFrame);
        sidePanel.position.set(sx * (L.receiverW * 0.50 + 0.004 * S), L.receiverY, L.receiverZ + 0.015 * S);
        receiverGroup.add(sidePanel);
        panelGeo.dispose();
    }

    const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S], [0.032 * S, -0.052 * S], [0.044 * S, -0.036 * S],
        [0.044 * S, -0.012 * S], [0.050 * S, -0.006 * S], [0.050 * S, 0.012 * S], [0, 0.012 * S]
    ], 14), 0.14);
    const rearCap = makeMesh('receiver_rear_cap', rearCapGeo, matMetal);
    rearCap.rotation.x = Math.PI * 0.5;
    rearCap.position.set(0, L.barrelY, L.receiverZ - L.receiverL * 0.50 - 0.006 * S);
    receiverGroup.add(rearCap);
    rearCapGeo.dispose();

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, L.receiverL * 0.86, 0.006 * S, 2, 2.5), 0.12);
    const topRail = makeMesh('receiver_top_rail', topRailGeo, matFrame);
    topRail.position.set(0, L.receiverTopY + 0.008 * S, L.receiverZ + 0.010 * S);
    receiverGroup.add(topRail);
    topRailGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const lugZ = L.receiverZ - 0.075 * S + i * 0.056 * S;
        const lugGeo = makeRoundedBox(0.050 * S, 0.010 * S, 0.024 * S, 0.003 * S, 2, 2.4);
        const lug = makeMesh(`rail_lug_${i}`, lugGeo, matMetal);
        lug.position.set(0, L.receiverTopY + 0.018 * S, lugZ);
        receiverGroup.add(lug);
        lugGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const rz of [-0.088 * S, 0.118 * S]) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matAccent);
            riv.position.set(sx * (L.receiverW * 0.50 + 0.002 * S), L.receiverY + 0.036 * S, L.receiverZ + rz);
            receiverGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- 3. Energy Core Cell (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.receiverZ - L.receiverL * 0.50 - 0.058 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.16);
    corePivot.add(makeMesh('grapple_core_cell', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    for (const sx of [-1, 1]) {
        const barGeo = makeRoundedBox(0.008 * S, 0.016 * S, 0.068 * S, 0.003 * S, 2, 2.4);
        const chargeBar = makeMesh(`charge_bar_${sx > 0 ? 'l' : 'r'}`, barGeo, matGlow, false);
        chargeBar.position.set(sx * (L.receiverW * 0.50 + 0.012 * S), L.receiverY + 0.012 * S, L.receiverZ - 0.068 * S);
        receiverGroup.add(chargeBar);
        barGeo.dispose();
    }

    // ---- 4. Motorized Underbarrel Winch Drum (winch_spool_pivot) ----
    const winchMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winchW + 0.028 * S, 0.044 * S, 0.095 * S, 0.010 * S, 2, 2.5), 0.10);
    const winchMount = markNamedPart(makeMesh('winch_chassis_bridge', winchMountGeo, matFrame));
    winchMount.position.set(0, L.receiverY - L.receiverH * 0.48 - 0.014 * S, L.winchZ);
    animGroup.add(winchMount);
    winchMountGeo.dispose();

    for (const sx of [-1, 1]) {
        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.056 * S, 0.006 * S, 2, 2.4), 0.10);
        const arm = makeMesh(`winch_yoke_${sx > 0 ? 'l' : 'r'}`, armGeo, matBody);
        arm.position.set(sx * (L.winchW * 0.50 + 0.010 * S), L.winchY + 0.016 * S, L.winchZ);
        animGroup.add(arm);
        armGeo.dispose();
    }

    const winchSpoolPivot = markNamedPart(mountPivotAtLocal('winch_spool_pivot', animGroup, [0, L.winchY, L.winchZ], {
        role: 'winch_reel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const spoolCheekGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.winchW * 0.50], [L.rWinch, -L.winchW * 0.50], [L.rWinch, -L.winchW * 0.36],
        [L.rWinch * 0.72, -L.winchW * 0.34], [L.rWinch * 0.72, L.winchW * 0.34],
        [L.rWinch, L.winchW * 0.36], [L.rWinch, L.winchW * 0.50], [0, L.winchW * 0.50]
    ], 16), 0.14);
    const spoolMesh = makeMesh('winch_drum_flanges', spoolCheekGeo, matAccent);
    spoolMesh.rotation.z = -Math.PI * 0.5;
    winchSpoolPivot.add(spoolMesh);
    spoolCheekGeo.dispose();

    const cableGeo = makeLatheProfile([
        [0, -L.winchW * 0.34],
        [L.rWinch * 0.84, -L.winchW * 0.34], [L.rWinch * 0.90, -L.winchW * 0.24],
        [L.rWinch * 0.85, -L.winchW * 0.14], [L.rWinch * 0.91, -L.winchW * 0.04],
        [L.rWinch * 0.85, L.winchW * 0.06], [L.rWinch * 0.91, L.winchW * 0.16],
        [L.rWinch * 0.85, L.winchW * 0.26], [L.rWinch * 0.84, L.winchW * 0.34],
        [0, L.winchW * 0.34]
    ], 16);
    const cableMesh = makeMesh('winch_cable_coil', cableGeo, matCable);
    cableMesh.rotation.z = -Math.PI * 0.5;
    winchSpoolPivot.add(cableMesh);
    cableGeo.dispose();

    const motorCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rWinch * 0.68, 0], [L.rWinch * 0.68, 0.024 * S], [L.rWinch * 0.56, 0.032 * S], [0, 0.032 * S]
    ], 14), 0.12);
    const motorCap = makeMesh('winch_motor_housing', motorCapGeo, matMetal);
    motorCap.rotation.z = Math.PI * 0.5;
    motorCap.position.set(-(L.winchW * 0.50 + 0.016 * S), L.winchY, L.winchZ);
    animGroup.add(motorCap);
    motorCapGeo.dispose();

    const cableRunGeo = makeTaperedTube([
        [0, L.winchY + L.rWinch * 0.72, L.winchZ + 0.020 * S],
        [0, L.barrelY - L.rBarrel * 1.15, L.winchZ + 0.095 * S],
        [0, L.barrelY - L.rBarrel * 0.85, L.muzzleZ - 0.065 * S]
    ], [0.008 * S, 0.008 * S, 0.007 * S], 12, 8);
    animGroup.add(makeMesh('winch_feed_cable', cableRunGeo, matCable));
    cableRunGeo.dispose();

    // ---- 5. Recoil Slide Shroud (prismatic_slide, slides -Z only) ----
    const slideZ = L.receiverZ + L.receiverL * 0.50 + 0.022 * S;
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, slideZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideOffset = makeOffsetGroup(recoilSlidePivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const slideBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.88, L.receiverH * 0.78, 0.105 * S, 0.016 * S, 2, 2.5), 0.14);
    slideOffset.add(makeMesh('recoil_slide_collar', slideBodyGeo, matBody));
    slideBodyGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.96, L.receiverH * 0.54, 0.018 * S, 0.005 * S, 2, 2.4), 0.14);
        const fin = makeMesh(`slide_cooling_fin_${i}`, finGeo, matAccent);
        fin.position.set(0, 0, (-0.020 + i * 0.040) * S);
        slideOffset.add(fin);
        finGeo.dispose();
    }

    // ---- 6. Fluted Barrel & 3-Prong Grapple Hook Head (+Z Muzzle) ----
    const barrelStartZ = L.receiverZ + L.receiverL * 0.35;
    const barrelSpan = Math.max(0.12 * S, L.muzzleZ - barrelStartZ - 0.036 * S);
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, barrelSpan * 0.30],
        [L.rBarrel * 0.96, barrelSpan * 0.35], [L.rBarrel * 0.96, barrelSpan * 0.78],
        [L.rBarrel * 1.28, barrelSpan * 0.82], [L.rBarrel * 1.28, barrelSpan],
        [0, barrelSpan]
    ], 16), 0.14);
    const barrelMesh = markNamedPart(makeMesh('grapple_barrel_tube', barrelGeo, matMetal));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const headHubZ = barrelStartZ + barrelSpan - 0.012 * S;
    const headHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S], [L.rBarrel * 1.52, -0.020 * S], [L.rBarrel * 1.62, 0.014 * S],
        [L.rBarrel * 1.10, 0.036 * S], [L.rBarrel * 0.32, 0.048 * S], [0, 0.048 * S]
    ], 14), 0.16);
    const headHub = markNamedPart(makeMesh('grapple_head_hub', headHubGeo, matFrame));
    headHub.rotation.x = Math.PI * 0.5;
    headHub.position.set(0, L.barrelY, headHubZ);
    animGroup.add(headHub);
    headHubGeo.dispose();

    const prongPoints = [
        [0.000, -0.012 * S],
        [0.032 * S, -0.010 * S],
        [0.042 * S, L.prongSpread * 0.62],
        [-0.018 * S, L.prongSpread * 1.00],
        [-0.072 * S, L.prongSpread * 0.88],
        [-0.088 * S, L.prongSpread * 0.64],
        [-0.056 * S, L.prongSpread * 0.68],
        [-0.022 * S, L.prongSpread * 0.76],
        [0.014 * S, L.prongSpread * 0.48],
        [0.002 * S, 0.014 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPoints, 0.022 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.18);
    const pinGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

    for (let i = 0; i < 3; i++) {
        const ang = (Math.PI * 0.5) + (i * Math.PI * 2) / 3;
        const prongHolder = makeGroup(`grapple_prong_holder_${i}`);
        prongHolder.position.set(0, L.barrelY, headHubZ + 0.004 * S);
        prongHolder.rotation.z = ang;
        animGroup.add(prongHolder);

        const prongMesh = markNamedPart(makeMesh(`grapple_prong_${i}`, prongGeo, matMetal));
        prongMesh.position.set(0, L.rBarrel * 0.95, 0);
        prongHolder.add(prongMesh);

        const pin = makeMesh(`grapple_prong_pin_${i}`, pinGeo, matAccent);
        pin.position.set(0, L.rBarrel * 1.25, 0.010 * S);
        prongHolder.add(pin);
    }
    prongGeo.dispose();
    pinGeo.dispose();

    // ---- 7. Structure Knob Attachments (compact / laser_rail / full_tac) ----
    if (!hasOptic) {
        for (const [tag, iz] of [['rear', L.receiverZ - 0.085 * S], ['front', L.receiverZ + 0.095 * S]]) {
            const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-0.018 * S, 0], [0.018 * S, 0], [0.014 * S, 0.026 * S],
                [0.006 * S, 0.026 * S], [0.006 * S, 0.010 * S], [-0.006 * S, 0.010 * S],
                [-0.006 * S, 0.026 * S], [-0.014 * S, 0.026 * S]
            ], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
            const ironSight = makeMesh(`iron_sight_${tag}`, sightGeo, matMetal);
            ironSight.position.set(0, L.receiverTopY + 0.018 * S, iz);
            animGroup.add(ironSight);
            sightGeo.dispose();
        }
    }

    if (hasLaser) {
        const laserPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.105 * S, 0.008 * S, 2, 2.5), 0.14);
        const laserPod = markNamedPart(makeMesh('tactical_laser_pod', laserPodGeo, matFrame));
        laserPod.position.set(L.receiverW * 0.50 + 0.022 * S, L.barrelY - 0.008 * S, L.receiverZ + 0.075 * S);
        animGroup.add(laserPod);
        laserPodGeo.dispose();

        const laserLensGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0, 0.012 * S]
        ], 10);
        const laserLens = makeMesh('tactical_laser_emitter', laserLensGeo, matGlow, false);
        laserLens.rotation.x = Math.PI * 0.5;
        laserLens.position.set(L.receiverW * 0.50 + 0.022 * S, L.barrelY - 0.008 * S, L.receiverZ + 0.128 * S);
        animGroup.add(laserLens);
        laserLensGeo.dispose();
    }

    if (hasOptic) {
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.108 * S, 0.006 * S, 2, 2.5), 0.12);
        const opticBase = markNamedPart(makeMesh('holo_optic_base', opticBaseGeo, matFrame));
        opticBase.position.set(0, L.receiverTopY + 0.028 * S, L.receiverZ + 0.012 * S);
        animGroup.add(opticBase);
        opticBaseGeo.dispose();

        const opticHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.028 * S, 0], [0.028 * S, 0], [0.028 * S, 0.048 * S],
            [0.018 * S, 0.056 * S], [-0.018 * S, 0.056 * S], [-0.028 * S, 0.048 * S]
        ], 0.082 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2,
            holes: [[[-0.019 * S, 0.008 * S], [0.019 * S, 0.008 * S], [0.019 * S, 0.044 * S], [-0.019 * S, 0.044 * S]]]
        }), 0.14);
        const opticHood = makeMesh('holo_optic_hood', opticHoodGeo, matBody);
        opticHood.position.set(0, L.receiverTopY + 0.036 * S, L.receiverZ + 0.012 * S);
        animGroup.add(opticHood);
        opticHoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.036 * S, 0.034 * S, 0.006 * S, 0.002 * S, 2, 2.2);
        const opticLens = makeMesh('holo_optic_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, L.receiverTopY + 0.062 * S, L.receiverZ + 0.012 * S);
        animGroup.add(opticLens);
        lensGeo.dispose();
    }

    if (hasWinchGuard) {
        const pRear = [0, L.winchY - L.rWinch - 0.014 * S, L.winchZ - 0.058 * S];
        const pMid = [0, L.winchY - L.rWinch - 0.016 * S, L.winchZ + 0.058 * S];
        const pFront = [0, L.barrelY - L.rBarrel * 1.1, L.winchZ + 0.105 * S];
        makeStrutBetween('winch_guard_bar_bot', pRear, pMid, 0.009 * S, matAccent, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('winch_guard_bar_fwd', pMid, pFront, 0.009 * S, matAccent, { parent: animGroup, embed: 0.014 * S });
    }

    // ---- 8. Crisp 256px Tactical Telemetry & Pressure Gauge Decals ----
    const hudDecalMat = makeCanvasDecal('mat_gh_telemetry_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('TGH-09', 26, 72, w - 52);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('LINE 45M', 26, 128, w - 52);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#334155';
            ctx2d.fillRect(26 + i * 34, 160, 26, 48);
        }
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_telemetry_decal', shroudMesh, hudDecalMat, [0.068 * S, 0.052 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [-0.042 * S, 0.004 * S], parent: animGroup
    });

    const gaugeDecalMat = makeCanvasDecal('mat_gh_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A2029';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.8, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.55);
    }, { width: 256, height: 256, roughness: 0.18, metalness: 0.15, clipCircle: true });
    mountSurfaceDecal('winch_pressure_gauge', motorCap, gaugeDecalMat, [L.rWinch * 0.96, L.rWinch * 0.96], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, headHubZ + 0.056 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.receiverTopY + 0.022 * S, L.receiverZ + 0.012 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.winchY - L.rWinch - 0.022 * S, L.winchZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([receiverGroup, barrelMesh, headHub], { name: 'col_grapple_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(gripGroup, { name: 'col_grapple_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}