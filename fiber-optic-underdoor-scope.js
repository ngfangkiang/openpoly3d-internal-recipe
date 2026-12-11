// Asset: fiber_optic_underdoor_scope | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical handheld fiber-optic underdoor recon scope with articulated LCD monitor,
// prismatic telescoping coupler, skinned gooseneck conduit, and low-profile IR prism head.

export const meta = {
    id: 'fiber_optic_underdoor_scope',
    name: 'Fiber Optic Underdoor Scope',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'optical_recon', 'energy_core'],
    sceneTags: ['tool', 'gadget', 'tactical', 'scifi', 'recon', 'scope', 'spy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'stealth_noir', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        probeLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.28, max: 0.56, step: 0.04 },
        hasExternalMonitor: { type: 'boolean', group: 'structure', default: true },
        hasIrRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Recon Underdoor Scope',
            values: { finish: 'tactical_slate', accentColor: '', probeLength: 0.42, hasExternalMonitor: true, hasIrRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Covert Eyepiece Probe',
            values: { finish: 'stealth_noir', accentColor: '', probeLength: 0.28, hasExternalMonitor: false, hasIrRing: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Deep-Reach Breacher Scope',
            values: { finish: 'rescue_amber', accentColor: '', probeLength: 0.56, hasExternalMonitor: true, hasIrRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Thermal Night Recon',
            values: { finish: 'stealth_noir', accentColor: '#00E5FF', probeLength: 0.46, hasExternalMonitor: true, hasIrRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Compact Field Borescope',
            values: { finish: 'rescue_amber', accentColor: '#FF9E2C', probeLength: 0.36, hasExternalMonitor: true, hasIrRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_breach_ram', 'recon_micro_drone', 'night_vision_goggles', 'tactical_ammo_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCogPoints, makeTaperedTube, makeSkinnedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_slate', 'stealth_noir', 'rescue_amber'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const probeLength = clamp(options.probeLength, 0.28, 0.56, 0.42);
    const hasExternalMonitor = options.hasExternalMonitor !== undefined ? Boolean(options.hasExternalMonitor) : true;
    const hasIrRing = options.hasIrRing !== undefined ? Boolean(options.hasIrRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, probeLength, hasExternalMonitor, hasIrRing, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'rescue_amber' ? 'epic' : 'rare',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_slate: { body: '#495462', rubber: '#262B33', metal: '#B8C4D0', brass: '#D4A24C', core: '#323944', glow: '#00E5FF', screenBg: '#091E26' },
        stealth_noir: { body: '#313742', rubber: '#1F2329', metal: '#8F9AA8', brass: '#B69148', core: '#252A33', glow: '#38E58C', screenBg: '#081F16' },
        rescue_amber: { body: '#D47B2A', rubber: '#2B3038', metal: '#C2CDD8', brass: '#D9A74A', core: '#363D48', glow: '#FF9E2C', screenBg: '#221508' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.155 * S;
    const recH = 0.096 * S;
    const recW = 0.088 * S;
    const recLen = 0.215 * S;
    const recCenterZ = 0.032 * S;
    const recFrontZ = recCenterZ + recLen * 0.5;
    const recRearZ = recCenterZ - recLen * 0.5;
    const collarLen = 0.056 * S;
    const wandLen = Math.max(0.14 * S, probeLength * S - 0.14 * S);

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.022 * S,
        recH,
        recW,
        recLen,
        recCenterZ,
        recFrontZ,
        recRearZ,
        collarLen,
        collarFrontZ: recFrontZ + collarLen - 0.014 * S,
        wandLen,
        wandDropY: 0.044 * S,
        rWandBase: 0.013 * S,
        rWandTip: 0.0095 * S,
        monW: 0.142 * S,
        monH: 0.096 * S,
        monD: 0.024 * S,
        headW: 0.058 * S,
        headH: 0.026 * S,
        headLen: 0.088 * S,
        rDial: 0.021 * S,
        rEyepiece: 0.034 * S,
        hasExternalMonitor,
        hasIrRing
    });

    const matBody = makeMat('mat_scope_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.35,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_scope_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_scope_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_scope_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'carbon_weave'
    });
    const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
        if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.rubber);
        if (matByName.mat_scope_metal) matByName.mat_scope_metal.color.set(p.metal);
        if (matByName.mat_scope_brass) matByName.mat_scope_brass.color.set(p.brass);
        if (matByName.mat_scope_core) matByName.mat_scope_core.color.set(p.core);
        if (matByName.mat_scope_glow) {
            matByName.mat_scope_glow.color.set(g);
            setDayEmissive(matByName.mat_scope_glow, g, 0.35);
            setNightEmissive(matByName.mat_scope_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip anchored at [0, 0, 0] + Battery Cartridge + Trigger Assembly
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matCore, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'scope_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const recBotY = gripRes.topY - 0.012 * S;
    const recCenterY = recBotY + L.recH * 0.5;
    const recTopY = recBotY + L.recH;

    const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.072 * S, 0.010 * S, 2, 2.4));
    const batMesh = markNamedPart(makeMesh('scope_battery_pack', batGeo, matCore));
    batMesh.position.set(0, gripRes.pommelBottomY - 0.010 * S, -0.010 * S);
    animGroup.add(batMesh);
    batGeo.dispose();

    const batLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.024 * S, 0.004 * S, 2, 2.3));
    const batLatch = makeMesh('scope_battery_latch', batLatchGeo, matBrass);
    batLatch.position.set(0, gripRes.pommelBottomY - 0.008 * S, -0.044 * S);
    animGroup.add(batLatch);
    batLatchGeo.dispose();

    const guardPts = [
        [0.012 * S, recBotY + 0.010 * S],
        [0.088 * S, recBotY + 0.010 * S],
        [0.082 * S, 0.008 * S],
        [0.012 * S, 0.004 * S],
        [0.012 * S, 0.018 * S],
        [0.068 * S, 0.020 * S],
        [0.072 * S, recBotY - 0.004 * S],
        [0.012 * S, recBotY - 0.004 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const guardMesh = markNamedPart(makeMesh('scope_trigger_guard', guardGeo, matCore));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const trigPts = [
        [0.034 * S, recBotY + 0.006 * S],
        [0.054 * S, recBotY + 0.006 * S],
        [0.044 * S, 0.028 * S],
        [0.030 * S, 0.034 * S]
    ];
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trigPts, 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }));
    const trigMesh = makeMesh('scope_capture_trigger', trigGeo, matBrass);
    animGroup.add(trigMesh);
    trigGeo.dispose();

    // 2. Main Tactical Receiver Core, Outer Shell, Recessed Side Cheeks & Top Accessory Rail
    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.90, L.recH * 0.92, L.recLen * 1.04, 0.012 * S, 2, 2.4));
    const coreMesh = markNamedPart(makeMesh('scope_receiver_core', coreGeo, matCore));
    coreMesh.position.set(0, recCenterY, L.recCenterZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const shellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.014 * S, 2, 2.45));
    const recShell = markNamedPart(makeMesh('scope_receiver_shell', shellGeo, matBody));
    recShell.position.set(0, recCenterY, L.recCenterZ);
    animGroup.add(recShell);
    shellGeo.dispose();

    for (const [idx, sgn] of [1, -1].entries()) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.014 * S, 0.042 * S, 0.114 * S, 0.007 * S, 0.006 * S, 0.003 * S,
            { face: sgn > 0 ? '+x' : '-x' }
        ));
        const cheek = makeMesh(`scope_cheek_${idx === 0 ? 'l' : 'r'}`, cheekGeo, matRubber);
        cheek.position.set(sgn * (L.recW * 0.5 + 0.001 * S), recCenterY - 0.012 * S, L.recCenterZ + 0.014 * S);
        animGroup.add(cheek);
        cheekGeo.dispose();
    }

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, L.recLen * 0.84, 0.004 * S, 2, 2.3));
    const topRail = markNamedPart(makeMesh('scope_top_rail', railGeo, matMetal));
    topRail.position.set(0, recTopY + 0.005 * S, L.recCenterZ + 0.004 * S);
    animGroup.add(topRail);
    railGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [L.recRearZ + 0.024 * S, L.recFrontZ - 0.024 * S]) {
            const riv = makeMesh(`scope_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recW * 0.5 + 0.001 * S), recCenterY + 0.028 * S, sz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Side Spec Badge Decal (upper smooth flank above left cheek panel)
    const badgeMat = makeCanvasDecal('mat_scope_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(16, 18, 16, h - 36);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OPTIC-MK4', 44, h * 0.38, w - 60);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('FIBER-CAM 12MM', 44, h * 0.72, w - 60);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('scope_side_badge', recShell, badgeMat, [0.088 * S, 0.024 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.018 * S, 0.028 * S], parent: animGroup
    });

    // Status Telemetry LEDs on -X flank
    const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 2; i++) {
        const led = makeMesh(`scope_status_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(-(L.recW * 0.5 + 0.002 * S), recCenterY + 0.026 * S, L.recCenterZ - 0.032 * S + i * 0.022 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 3. Rear Optical Eyepiece & Diopter Cup (-Z)
    const eyeBarrelGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.032 * S], [0.028 * S, 0.044 * S],
        [0.022 * S, 0.058 * S], [0.022 * S, 0.072 * S], [0, 0.072 * S]
    ], 16);
    const eyeBarrel = markNamedPart(makeMesh('scope_eyepiece_barrel', eyeBarrelGeo, matCore));
    eyeBarrel.rotation.x = -Math.PI * 0.5;
    eyeBarrel.position.set(0, recCenterY + 0.004 * S, L.recRearZ + 0.014 * S);
    animGroup.add(eyeBarrel);
    eyeBarrelGeo.dispose();

    const eyeCupGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.030 * S, 0.016 * S], [L.rEyepiece, 0.034 * S],
        [L.rEyepiece * 0.88, 0.044 * S], [0.018 * S, 0.032 * S], [0, 0.024 * S]
    ], 18);
    const eyeCup = markNamedPart(makeMesh('scope_eyepiece_cup', eyeCupGeo, matRubber));
    eyeCup.rotation.x = -Math.PI * 0.5;
    eyeCup.position.set(0, recCenterY + 0.004 * S, L.recRearZ - 0.052 * S);
    animGroup.add(eyeCup);
    eyeCupGeo.dispose();

    const eyeLensGeo = new THREE.SphereGeometry(0.017 * S, 12, 8);
    const eyeLens = makeMesh('scope_eyepiece_lens', eyeLensGeo, matGlass, false);
    eyeLens.scale.set(1, 1, 0.35);
    eyeLens.position.set(0, recCenterY + 0.004 * S, L.recRearZ - 0.074 * S);
    animGroup.add(eyeLens);
    eyeLensGeo.dispose();

    // 4. Rotary Focus / Pan-Tilt Thumbwheel (dial_pivot on +X rear flank)
    const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [
        L.recW * 0.5 + 0.010 * S, recCenterY + 0.004 * S, L.recRearZ + 0.026 * S
    ], {
        role: 'control_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const cogPts = makeCogPoints(12, L.rDial, L.rDial * 0.82, 0.45);
    const dialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.016 * S, 0.0025 * S, { axis: 'x', bevelSegments: 2 }));
    dialPivot.add(makeMesh('scope_focus_dial', dialGeo, matBrass));
    dialGeo.dispose();

    const dialCapGeo = new THREE.SphereGeometry(L.rDial * 0.48, 10, 8);
    const dialCap = makeMesh('scope_dial_cap', dialCapGeo, matRubber);
    dialCap.scale.set(0.45, 1, 1);
    dialCap.position.set(0.008 * S, 0, 0);
    dialPivot.add(dialCap);
    dialCapGeo.dispose();

    // 5. External Coiled Fiber-Optic Umbilical Cable (-X flank)
    const cablePts = [
        [-(L.recW * 0.44), recBotY + 0.018 * S, L.recRearZ + 0.036 * S],
        [-(L.recW * 0.68), recBotY - 0.004 * S, L.recCenterZ - 0.018 * S],
        [-(L.recW * 0.70), recBotY + 0.004 * S, L.recCenterZ + 0.056 * S],
        [-(L.recW * 0.42), recCenterY - 0.012 * S, L.recFrontZ + 0.012 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, [0.0075 * S, 0.0085 * S, 0.0085 * S, 0.0075 * S], 18, 8);
    animGroup.add(markNamedPart(makeMesh('scope_umbilical_cable', cableGeo, matRubber)));
    cableGeo.dispose();

    const glandGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.016 * S], [0, 0.016 * S]], 10);
    const glandRear = makeMesh('scope_cable_gland_rear', glandGeo, matBrass);
    glandRear.rotation.z = Math.PI * 0.5;
    glandRear.position.set(-(L.recW * 0.42), recBotY + 0.018 * S, L.recRearZ + 0.036 * S);
    animGroup.add(glandRear);
    const glandFront = makeMesh('scope_cable_gland_front', glandGeo, matBrass);
    glandFront.rotation.z = Math.PI * 0.5;
    glandFront.position.set(-(L.recW * 0.38), recCenterY - 0.012 * S, L.recFrontZ + 0.012 * S);
    animGroup.add(glandFront);
    glandGeo.dispose();

    // 6. Articulated Flip-Up Tactical LCD Monitor (structure knob: hasExternalMonitor)
    if (L.hasExternalMonitor) {
        const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.034 * S, 0.005 * S, 2, 2.3));
        const hingeBase = makeMesh('monitor_hinge_base', hingeBaseGeo, matCore);
        hingeBase.position.set(0, recTopY + 0.016 * S, L.recCenterZ - 0.014 * S);
        animGroup.add(hingeBase);
        hingeBaseGeo.dispose();

        const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_pivot', animGroup, [
            0, recTopY + 0.026 * S, L.recCenterZ - 0.014 * S
        ], {
            role: 'display_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 18] }
        }));
        const monOffset = makeOffsetGroup(monitorPivot, 'monitor_offset', { rot: [-0.22, 0, 0] });

        const knuckleGeo = makeLatheProfile([[0, -0.024 * S], [0.011 * S, -0.024 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]], 12);
        const knuckle = makeMesh('monitor_hinge_knuckle', knuckleGeo, matBrass);
        knuckle.rotation.z = Math.PI * 0.5;
        monOffset.add(knuckle);
        knuckleGeo.dispose();

        const monCenterY = L.monH * 0.5 + 0.012 * S;
        const monGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.monW, L.monH, L.monD, 0.012 * S, 0.008 * S, 0.004 * S, { face: '-z' }
        ));
        const monHousing = markNamedPart(makeMesh('monitor_housing', monGeo, matBody));
        monHousing.position.set(0, monCenterY, 0);
        monOffset.add(monHousing);
        monGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, L.monD + 0.006 * S, 0.005 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const bmp = makeMesh(`monitor_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
                bmp.position.set(sx * (L.monW * 0.5 - 0.004 * S), monCenterY + sy * (L.monH * 0.5 - 0.005 * S), 0);
                monOffset.add(bmp);
            }
        }
        bumperGeo.dispose();

        // Rear heat-sink fins on +Z back of monitor for front_34 detail
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.68, 0.009 * S, 0.010 * S, 0.002 * S, 2, 2.2));
        for (let i = -1; i <= 1; i++) {
            const fin = makeMesh(`monitor_heatsink_${i + 2}`, finGeo, matCore);
            fin.position.set(0, monCenterY + i * 0.020 * S, L.monD * 0.5 + 0.002 * S);
            monOffset.add(fin);
        }
        finGeo.dispose();

        // Top anti-glare sunhood overhang toward -Z
        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.92, 0.010 * S, 0.032 * S, 0.003 * S, 2, 2.3));
        const sunHood = makeMesh('monitor_sunhood', hoodGeo, matRubber);
        sunHood.position.set(0, monCenterY + L.monH * 0.5 + 0.001 * S, -0.012 * S);
        monOffset.add(sunHood);
        hoodGeo.dispose();

        // 512px Live Tactical Optical/Thermal Feed Decal inside monitor recess
        const screenMat = makeCanvasDecal('mat_monitor_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.screenBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.globalAlpha = 0.22;
            ctx2d.lineWidth = 2;
            for (let gx = 48; gx < w; gx += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
            }
            for (let gy = 48; gy < h; gy += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
            }
            ctx2d.globalAlpha = 1.0;
            // Stylized under-door corridor perspective lines & target silhouette
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.12, h * 0.85); ctx2d.lineTo(w * 0.34, h * 0.42);
            ctx2d.lineTo(w * 0.66, h * 0.42); ctx2d.lineTo(w * 0.88, h * 0.85);
            ctx2d.stroke();
            // Reticle
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.54, 46, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 - 66, h * 0.54); ctx2d.lineTo(w * 0.5 - 24, h * 0.54);
            ctx2d.moveTo(w * 0.5 + 24, h * 0.54); ctx2d.lineTo(w * 0.5 + 66, h * 0.54);
            ctx2d.moveTo(w * 0.5, h * 0.54 - 66); ctx2d.lineTo(w * 0.5, h * 0.54 - 24);
            ctx2d.moveTo(w * 0.5, h * 0.54 + 24); ctx2d.lineTo(w * 0.5, h * 0.54 + 66);
            ctx2d.stroke();
            // Telemetry HUD text (strict maxWidth)
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('IR-SCAN LIVE', 22, 36, w * 0.52);
            ctx2d.textAlign = 'right';
            ctx2d.fillText('RNG 2.4M', w - 22, 36, w * 0.38);
            ctx2d.textAlign = 'left';
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('BAT 94%  [120 DEG]', 22, h - 20, w - 44);
        }, {
            width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.05,
            emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.30,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('monitor_screen_decal', monHousing, screenMat, [L.monW - 0.026 * S, L.monH - 0.026 * S], {
            face: '-z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.002 * S, parent: monOffset
        });

        const screenGlassGeo = makeRoundedBox(L.monW - 0.022 * S, L.monH - 0.022 * S, 0.003 * S, 0.001 * S, 1, 2.2);
        const screenGlass = makeMesh('monitor_glass_pane', screenGlassGeo, matGlass, false);
        screenGlass.position.set(0, monCenterY, -(L.monD * 0.5 - 0.002 * S));
        monOffset.add(screenGlass);
        screenGlassGeo.dispose();
    } else {
        const railCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.014 * S, 0.072 * S, 0.004 * S, 2, 2.3));
        const railCap = makeMesh('scope_rail_cover', railCapGeo, matRubber);
        railCap.position.set(0, recTopY + 0.014 * S, L.recCenterZ - 0.010 * S);
        animGroup.add(railCap);
        railCapGeo.dispose();
    }

    // 7. Front Brass Optical Coupler Collar + Prismatic Telescoping Slide + Skinned Flexible Wand
    const collarGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.014 * S], [0.032 * S, 0.034 * S],
        [0.026 * S, 0.044 * S], [0.021 * S, L.collarLen], [0, L.collarLen]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('scope_front_collar', collarGeo, matBrass));
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, recCenterY - 0.004 * S, L.recFrontZ - 0.014 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const probeSlidePivot = markNamedPart(mountPivotAtLocal('probe_slide_pivot', animGroup, [
        0, recCenterY - 0.004 * S, L.collarFrontZ
    ], {
        role: 'probe_extension', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.03 * S, 0.08 * S] }, defaultOpenRatio: 0
    }));

    const bootGeo = makeLatheProfile([
        [0, -0.010 * S], [0.022 * S, -0.010 * S], [0.020 * S, 0.014 * S],
        [0.016 * S, 0.036 * S], [0.014 * S, 0.056 * S], [0, 0.056 * S]
    ], 14);
    const bootMesh = markNamedPart(makeMesh('scope_strain_boot', bootGeo, matRubber));
    bootMesh.rotation.x = Math.PI * 0.5;
    probeSlidePivot.add(bootMesh);
    bootGeo.dispose();

    const sheathGeo = makeLatheProfile([
        [0, 0.042 * S], [0.016 * S, 0.042 * S], [0.016 * S, 0.068 * S], [0, 0.068 * S]
    ], 14);
    const sheathMesh = makeMesh('scope_probe_sheath', sheathGeo, matMetal);
    sheathMesh.rotation.x = Math.PI * 0.5;
    probeSlidePivot.add(sheathMesh);
    sheathGeo.dispose();

    // Skinned Flexible Fiber-Optic Gooseneck Wand (dips smoothly for underdoor clearance)
    const wandPivot = markNamedPart(makeBonePivot('wand_pivot', probeSlidePivot, [0, 0, 0.056 * S], {
        role: 'flexible_wand', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-28, 28], y: [-35, 35] }
    }));
    const wandPts = [
        [0, 0, 0],
        [0, -L.wandDropY * 0.42, L.wandLen * 0.30],
        [0, -L.wandDropY * 0.92, L.wandLen * 0.68],
        [0, -L.wandDropY, L.wandLen]
    ];
    const wandRig = makeSkinnedTube('scope_fiber_wand', wandPts, [
        L.rWandBase, L.rWandBase * 0.92, L.rWandTip * 1.05, L.rWandTip
    ], matCore, {
        boneCount: 3, bonePrefix: 'wand', parent: wandPivot, tubularSeg: 20, radialSeg: 10
    });
    for (const b of wandRig.bones) {
        registerJoint(b, {
            role: 'flexible_wand', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 22], y: [-28, 28] }
        });
    }

    // 8. Low-Profile Underdoor Optical Prism Head (mounted on wand.tipBone)
    const prismHeadGroup = markNamedPart(makeGroup('scope_prism_head_group'));
    prismHeadGroup.position.set(wandRig.tipLocalPos[0], wandRig.tipLocalPos[1], wandRig.tipLocalPos[2]);
    wandRig.tipBone.add(prismHeadGroup);

    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headLen, 0.006 * S, 2, 2.45));
    const headMesh = markNamedPart(makeMesh('scope_prism_head', headGeo, matBody));
    headMesh.position.set(0, 0, L.headLen * 0.38);
    prismHeadGroup.add(headMesh);
    headGeo.dispose();

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.008 * S, L.headLen * 0.88, 0.003 * S, 2, 2.3));
    for (const [idx, sx] of [1, -1].entries()) {
        const skid = makeMesh(`scope_prism_skid_${idx === 0 ? 'l' : 'r'}`, skidGeo, matMetal);
        skid.position.set(sx * (L.headW * 0.42), -(L.headH * 0.46), L.headLen * 0.38);
        prismHeadGroup.add(skid);
    }
    skidGeo.dispose();

    const bezelZ = L.headLen * 0.82;
    const bezelGeo = makeLatheProfile([
        [0, -0.008 * S], [0.015 * S, -0.008 * S], [0.016 * S, 0.008 * S],
        [0.013 * S, 0.012 * S], [0, 0.010 * S]
    ], 16);
    const lensBezel = markNamedPart(makeMesh('scope_lens_bezel', bezelGeo, matBrass));
    lensBezel.rotation.x = Math.PI * 0.5;
    lensBezel.position.set(0, 0.001 * S, bezelZ);
    prismHeadGroup.add(lensBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', prismHeadGroup, [0, 0.001 * S, bezelZ + 0.006 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
    corePivot.add(makeMesh('scope_optical_emitter', emitterGeo, matGlow, false));
    emitterGeo.dispose();

    const lensDomeGeo = new THREE.SphereGeometry(0.0115 * S, 12, 8);
    const lensDome = makeMesh('scope_lens_glass', lensDomeGeo, matGlass, false);
    lensDome.scale.set(1, 1, 0.55);
    lensDome.position.set(0, 0.001 * S, bezelZ + 0.009 * S);
    prismHeadGroup.add(lensDome);
    lensDomeGeo.dispose();

    // Optional Wide-Angle IR Illuminator Ring & Side Laser Rangefinder Pod (structure knob: hasIrRing)
    if (L.hasIrRing) {
        const irCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.014 * S, L.headH + 0.006 * S, 0.022 * S, 0.005 * S, 2, 2.35));
        const irCollar = markNamedPart(makeMesh('scope_ir_collar', irCollarGeo, matCore));
        irCollar.position.set(0, 0, L.headLen * 0.68);
        prismHeadGroup.add(irCollar);
        irCollarGeo.dispose();

        const irLedGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
        for (const [idx, sx] of [1, -1].entries()) {
            const irLed = makeMesh(`scope_ir_led_${idx === 0 ? 'l' : 'r'}`, irLedGeo, matGlow, false);
            irLed.position.set(sx * (L.headW * 0.44), 0.002 * S, L.headLen * 0.78);
            prismHeadGroup.add(irLed);
        }
        irLedGeo.dispose();

        // Asymmetric laser rangefinder pod on +X side of optical head
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.048 * S, 0.004 * S, 2, 2.35));
        const podMesh = markNamedPart(makeMesh('scope_rangefinder_pod', podGeo, matRubber));
        podMesh.position.set(L.headW * 0.5 + 0.006 * S, 0.004 * S, L.headLen * 0.44);
        prismHeadGroup.add(podMesh);
        podGeo.dispose();

        const podLensGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const podLens = makeMesh('scope_rangefinder_lens', podLensGeo, matGlow, false);
        podLens.position.set(L.headW * 0.5 + 0.006 * S, 0.004 * S, L.headLen * 0.44 + 0.023 * S);
        prismHeadGroup.add(podLens);
        podLensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [0, recTopY + 0.014 * S, L.recCenterZ + 0.048 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('muzzle_fx', prismHeadGroup, [0, 0.001 * S, bezelZ + 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, recShell, eyeBarrel], {
        name: 'col_scope_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(prismHeadGroup, {
        name: 'col_scope_head', type: 'box', parentNode: prismHeadGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}