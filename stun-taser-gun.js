// Asset: stun_taser_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase
export const meta = {
    id: 'stun_taser_gun',
    name: 'Tactical Stun Taser Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'non_lethal_stun', 'energy_core', 'cartridge_slide'],
    sceneTags: ['weapon', 'taser', 'stun_gun', 'ranged', 'scifi_trooper', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'tactical_black', 'cyber_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.04 },
        cartridgeWidth: { type: 'number', group: 'proportion', default: 0.072, min: 0.058, max: 0.092, step: 0.008 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'tactical_full', options: ['compact_bare', 'arc_shroud', 'tactical_full'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Patrol High-Vis Taser', values: { colorway: 'safety_yellow', accentColor: '', barrelLength: 0.24, cartridgeWidth: 0.072, attachmentStyle: 'tactical_full', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Stun Sidearm', values: { colorway: 'tactical_black', accentColor: '', barrelLength: 0.18, cartridgeWidth: 0.058, attachmentStyle: 'compact_bare', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Riot Disruptor', values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', barrelLength: 0.34, cartridgeWidth: 0.092, attachmentStyle: 'tactical_full', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Arc Enforcer', values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', barrelLength: 0.26, cartridgeWidth: 0.074, attachmentStyle: 'tactical_full', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Arc Shroud', values: { colorway: 'tactical_black', accentColor: '#FF3B6B', barrelLength: 0.28, cartridgeWidth: 0.084, attachmentStyle: 'arc_shroud', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_riot_shield', 'stun_probe_cartridge', 'police_patrol_cruiser', 'cyber_enforcement_officer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeFaceted, makeLightningBoltGeo,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'tactical_black', 'cyber_cobalt'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.18, 0.34, 0.24);
    const cartridgeWidth = clamp(options.cartridgeWidth, 0.058, 0.092, 0.072);
    const attachmentStyle = pick(options.attachmentStyle, ['compact_bare', 'arc_shroud', 'tactical_full'], 'tactical_full');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, cartridgeWidth, attachmentStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        safety_yellow: { body: '#F0B828', frame: '#3A414A', grip: '#262B32', metal: '#C4CFD8', brass: '#D4A24C', glow: '#00E5FF', badgeBg: '#1E232A' },
        tactical_black: { body: '#3B424D', frame: '#292E36', grip: '#1D2127', metal: '#B8C4D0', brass: '#C89B48', glow: '#FF9E2C', badgeBg: '#161A20' },
        cyber_cobalt: { body: '#2F6FD6', frame: '#2D3440', grip: '#202630', metal: '#C8D6E4', brass: '#D9A74E', glow: '#00E5FF', badgeBg: '#182234' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasArcShroud = attachmentStyle === 'arc_shroud' || attachmentStyle === 'tactical_full';
    const hasTacticalKit = attachmentStyle === 'tactical_full';

    const L = strictLayout({
        S,
        gripW: 0.044 * S,
        bodyW: Math.max(0.064, cartridgeWidth * 0.96) * S,
        cartW: cartridgeWidth * S,
        bodyH: 0.064 * S,
        frameY: 0.072 * S,
        slideY: 0.112 * S,
        boreY: 0.108 * S,
        rearZ: -0.066 * S,
        barrelZEnd: barrelLength * S,
        prongLen: 0.032 * S,
        prongHalfX: cartridgeWidth * 0.34 * S,
        muzzleZ: (barrelLength + 0.038) * S,
        slideStroke: 0.028 * S,
        rProng: 0.0065 * S,
        rCore: 0.015 * S,
        rLens: 0.012 * S
    });

    const matBody = makeMat('mat_taser_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_taser_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matFrame = makeMat('mat_taser_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matMetal = makeMat('mat_taser_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_taser_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_taser_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matCore = makeMat('mat_taser_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 2.2, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_taser_body) matByName.mat_taser_body.color.set(p.body);
        if (matByName.mat_taser_frame) matByName.mat_taser_frame.color.set(p.frame);
        if (matByName.mat_taser_grip) matByName.mat_taser_grip.color.set(p.grip);
        if (matByName.mat_taser_metal) matByName.mat_taser_metal.color.set(p.metal);
        if (matByName.mat_taser_brass) matByName.mat_taser_brass.color.set(p.brass);
        if (matByName.mat_taser_core) {
            matByName.mat_taser_core.color.set(g);
            setDayEmissive(matByName.mat_taser_core, g, 0.35);
            setNightEmissive(matByName.mat_taser_core, g, 1.55);
        }
    });

    // 1. Ergonomic Sculpted Pistol Grip & Battery Heel (centered at [0, 0, 0])
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.112 * S], [0.012 * S, -0.116 * S], [0.032 * S, -0.046 * S],
        [0.028 * S, 0.016 * S], [0.038 * S, 0.068 * S], [-0.038 * S, 0.068 * S],
        [-0.028 * S, 0.020 * S], [-0.034 * S, -0.048 * S]
    ], L.gripW, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.12);
    const gripCore = markNamedPart(makeMesh('taser_grip_core', gripGeo, matBody));
    animGroup.add(gripCore);
    gripGeo.dispose();

    const gripPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.115 * S, 0.040 * S, 0.004 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`taser_grip_panel_${sx > 0 ? 'l' : 'r'}`, gripPanelGeo, matGrip);
        panel.position.set(sx * (L.gripW * 0.5 + 0.002 * S), -0.026 * S, -0.004 * S);
        panel.rotation.x = 0.22;
        animGroup.add(panel);
    }
    gripPanelGeo.dispose();

    const backstrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 0.82, 0.125 * S, 0.018 * S, 0.006 * S, 2, 2.5));
    const backstrap = makeMesh('taser_grip_backstrap', backstrapGeo, matGrip);
    backstrap.position.set(0, -0.028 * S, -0.028 * S);
    backstrap.rotation.x = 0.22;
    animGroup.add(backstrap);
    backstrapGeo.dispose();

    const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.18, 0.026 * S, 0.068 * S, 0.006 * S, 2, 2.5));
    const heelPack = markNamedPart(makeMesh('taser_battery_heel', heelGeo, matFrame));
    heelPack.position.set(0, -0.114 * S, -0.018 * S);
    animGroup.add(heelPack);
    heelGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.010 * S, 0.0035 * S, 6, 12);
    const lanyardLoop = makeMesh('taser_lanyard_loop', lanyardGeo, matBrass);
    lanyardLoop.position.set(0, -0.126 * S, -0.044 * S);
    lanyardLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardLoop);
    lanyardGeo.dispose();

    // 2. Trigger Guard & Articulated Trigger
    const guardPts = [
        [0.018 * S, -0.030 * S], [0.094 * S, -0.030 * S], [0.104 * S, 0.004 * S],
        [0.096 * S, 0.056 * S], [0.082 * S, 0.056 * S], [0.088 * S, 0.006 * S],
        [0.082 * S, -0.016 * S], [0.018 * S, -0.016 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('taser_trigger_guard', guardGeo, matFrame));
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.044 * S, 0.054 * S], {
        role: 'trigger_pull', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.008 * S], [0.010 * S, 0.008 * S], [0.014 * S, -0.024 * S],
        [0.002 * S, -0.046 * S], [-0.008 * S, -0.042 * S], [0.002 * S, -0.020 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    triggerPivot.add(makeMesh('taser_trigger_blade', trigGeo, matMetal));
    trigGeo.dispose();

    // 3. Lower Receiver Frame, Ambidextrous Safety & Rear CID Screen
    const frameLen = L.barrelZEnd - L.rearZ - 0.024 * S;
    const frameCenterZ = (L.rearZ + L.barrelZEnd - 0.024 * S) * 0.5;
    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.054 * S, frameLen, 0.010 * S, 2, 2.5));
    const lowerFrame = markNamedPart(makeMesh('taser_lower_frame', frameGeo, matFrame));
    lowerFrame.position.set(0, L.frameY, frameCenterZ);
    animGroup.add(lowerFrame);
    frameGeo.dispose();

    const safetyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.028 * S, 0.003 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const sw = makeMesh(`taser_safety_lever_${sx > 0 ? 'l' : 'r'}`, safetyGeo, matBrass);
        sw.position.set(sx * (L.bodyW * 0.45), L.frameY + 0.010 * S, -0.024 * S);
        sw.rotation.x = -0.18;
        animGroup.add(sw);
    }
    safetyGeo.dispose();

    const cidHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, 0.046 * S, 0.024 * S, 0.006 * S, 2, 2.5));
    const cidHousing = markNamedPart(makeMesh('taser_rear_cid_housing', cidHousingGeo, matFrame));
    cidHousing.position.set(0, L.slideY - 0.004 * S, L.rearZ - 0.002 * S);
    animGroup.add(cidHousing);
    cidHousingGeo.dispose();

    const cidMat = makeCanvasDecal('mat_taser_cid', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('50kV', w * 0.5, h * 0.46, w - 36);
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i < 3 ? glowHex : '#283644';
            ctx2d.fillRect(34 + i * 48, h * 0.62, 36, 38);
        }
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('ARMED · 98%', w * 0.5, h * 0.90, w - 36);
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.12, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('taser_rear_cid_screen', cidHousing, cidMat, [L.bodyW * 0.62, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Upper Recoil / Cartridge Slide (prismatic_slide strictly backward -Z)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.slideY, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideOffset = makeOffsetGroup(recoilSlidePivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);

    const slideLen = L.barrelZEnd - L.rearZ - 0.042 * S;
    const slideCenterZ = (L.rearZ + 0.010 * S + L.barrelZEnd - 0.038 * S) * 0.5;
    const slideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, slideLen, 0.012 * S, 2, 2.55));
    const upperSlide = markNamedPart(makeMesh('taser_upper_slide', slideGeo, matBody));
    upperSlide.position.set(0, 0, slideCenterZ);
    slideOffset.add(upperSlide);
    slideGeo.dispose();

    // Recessed side capacitor windows & cooling bays
    const bayLen = Math.min(0.095 * S, slideLen * 0.44);
    const bayCenterZ = 0.044 * S;
    for (const sx of [-1, 1]) {
        const face = sx > 0 ? '+x' : '-x';
        const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.012 * S, 0.036 * S, bayLen, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: face }));
        const bay = makeMesh(`taser_capacitor_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matFrame);
        bay.position.set(sx * (L.bodyW * 0.50 + 0.002 * S), -0.002 * S, bayCenterZ);
        slideOffset.add(bay);
        bayGeo.dispose();

        const winGeo = makeRoundedBox(0.004 * S, 0.024 * S, bayLen * 0.78, 0.0015 * S, 1, 2.2);
        const winMesh = makeMesh(`taser_capacitor_glass_${sx > 0 ? 'l' : 'r'}`, winGeo, matGlass, false);
        winMesh.position.set(sx * (L.bodyW * 0.50 + 0.004 * S), -0.002 * S, bayCenterZ);
        slideOffset.add(winMesh);
        winGeo.dispose();

        const ledGeo = makeRoundedBox(0.006 * S, 0.007 * S, 0.028 * S, 0.002 * S, 1, 2.2);
        const ledBar = makeMesh(`taser_charge_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matCore, false);
        ledBar.position.set(sx * (L.bodyW * 0.50 + 0.002 * S), 0.018 * S, -0.016 * S);
        slideOffset.add(ledBar);
        ledGeo.dispose();
    }

    // Side model/voltage hazard decals on upper slide flanks (clear of recessed bay)
    const sideBadgeMat = makeCanvasDecal('mat_taser_side_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F0B828';
        ctx2d.fillRect(0, 0, w, 14);
        ctx2d.fillRect(0, h - 14, w, 14);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('X-50 VOLT', w * 0.5, h * 0.62, w - 24);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });
    for (const sx of [-1, 1]) {
        mountSurfaceDecal(`taser_side_badge_${sx > 0 ? 'l' : 'r'}`, upperSlide, sideBadgeMat, [0.056 * S, 0.024 * S], {
            face: sx > 0 ? '+x' : '-x',
            offsetUV: [0, -0.004 * S],
            surfaceOffset: 0.0045 * S,
            parent: slideOffset
        });
    }

    // Top Picatinny Rail Spine & Iron Sights
    const railLen = slideLen * 0.82;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, railLen, 0.003 * S, 2, 2.5));
    const railBase = markNamedPart(makeMesh('taser_top_rail', railBaseGeo, matFrame));
    railBase.position.set(0, L.bodyH * 0.5 + 0.004 * S, slideCenterZ + 0.006 * S);
    slideOffset.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = makeRoundedBox(0.028 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.3);
    for (let i = 0; i < 5; i++) {
        const zLug = (slideCenterZ - railLen * 0.36) + i * (railLen * 0.18);
        const lug = makeMesh(`taser_rail_lug_${i + 1}`, lugGeo, matMetal);
        lug.position.set(0, L.bodyH * 0.5 + 0.009 * S, zLug);
        slideOffset.add(lug);
    }
    lugGeo.dispose();

    const rearPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.018 * S, 0.014 * S, 0.002 * S, 1, 2.4));
    const dotGeo = new THREE.SphereGeometry(0.003 * S, 6, 6);
    for (const sx of [-1, 1]) {
        const post = makeMesh(`taser_rear_sight_${sx > 0 ? 'l' : 'r'}`, rearPostGeo, matFrame);
        post.position.set(sx * 0.015 * S, L.bodyH * 0.5 + 0.009 * S, L.rearZ + 0.018 * S);
        slideOffset.add(post);
        const dot = makeMesh(`taser_rear_dot_${sx > 0 ? 'l' : 'r'}`, dotGeo, matCore, false);
        dot.position.set(sx * 0.015 * S, L.bodyH * 0.5 + 0.011 * S, L.rearZ + 0.010 * S);
        slideOffset.add(dot);
    }
    rearPostGeo.dispose();
    dotGeo.dispose();

    const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.018 * S, 0.016 * S, 0.002 * S, 1, 2.4));
    const frontSight = makeMesh('taser_front_sight', frontSightGeo, matBrass);
    frontSight.position.set(0, L.bodyH * 0.5 + 0.010 * S, L.barrelZEnd - 0.056 * S);
    slideOffset.add(frontSight);
    frontSightGeo.dispose();

    // 5. High-Voltage Energy Capacitor Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', slideOffset, [0, -0.002 * S, bayCenterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRodGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rCore, L.rCore, bayLen * 0.72, 6)));
    coreRodGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('taser_capacitor_core', coreRodGeo, matCore, false));
    coreRodGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rCore * 1.16, 0.0042 * S, 6, 12);
    for (let i = -1; i <= 1; i++) {
        const coil = makeMesh(`taser_induction_coil_${i + 2}`, coilGeo, matBrass);
        coil.position.set(0, 0, i * 0.018 * S);
        corePivot.add(coil);
    }
    coilGeo.dispose();

    // 6. Front Detachable Stun Cartridge & Twin Electrode Prongs (Unobstructed +Z Bore)
    const cartLen = 0.048 * S;
    const cartCenterZ = L.barrelZEnd - cartLen * 0.5;
    const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW, 0.068 * S, cartLen, 0.010 * S, 2, 2.5));
    const cartMesh = markNamedPart(makeMesh('taser_front_cartridge', cartGeo, matFrame));
    cartMesh.position.set(0, L.boreY, cartCenterZ);
    animGroup.add(cartMesh);
    cartGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW * 1.06, 0.072 * S, 0.014 * S, 0.005 * S, 2, 2.5));
    const cartCollar = makeMesh('taser_cartridge_collar', collarGeo, matBrass);
    cartCollar.position.set(0, L.boreY, L.barrelZEnd - cartLen + 0.006 * S);
    animGroup.add(cartCollar);
    collarGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rProng * 1.35, 0], [L.rProng * 1.35, 0.008 * S],
        [L.rProng, 0.011 * S], [L.rProng * 0.92, L.prongLen * 0.72],
        [L.rProng * 0.45, L.prongLen], [0, L.prongLen]
    ], 10));
    prongGeo.rotateX(Math.PI * 0.5);

    const portGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.007 * S, 0.008 * S], [0, 0.004 * S]
    ], 10);
    portGeo.rotateX(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const prong = markNamedPart(makeMesh(`taser_electrode_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matMetal));
        prong.position.set(sx * L.prongHalfX, L.boreY, L.barrelZEnd - 0.008 * S);
        animGroup.add(prong);

        const port = makeMesh(`taser_probe_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matBrass);
        port.position.set(sx * (L.prongHalfX * 0.44), L.boreY - 0.016 * S, L.barrelZEnd - 0.004 * S);
        animGroup.add(port);
    }
    prongGeo.dispose();
    portGeo.dispose();

    // Chunky domed side rivets on receiver & cartridge
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const zRiv of [L.rearZ + 0.024 * S, L.barrelZEnd - 0.052 * S]) {
            const riv = makeMesh(`taser_rivet_${sx > 0 ? 'l' : 'r'}_${zRiv > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.bodyW * 0.48), L.frameY + 0.008 * S, zRiv);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 7. Structural Extensions (attachmentStyle: arc_shroud / tactical_full)
    if (hasArcShroud) {
        const finPts = [
            [-0.022 * S, -0.026 * S], [0.026 * S, -0.018 * S],
            [0.030 * S, 0.014 * S], [0.014 * S, 0.028 * S], [-0.022 * S, 0.024 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            const fin = markNamedPart(makeMesh(`taser_arc_shroud_${sx > 0 ? 'l' : 'r'}`, finGeo, matBody));
            fin.position.set(sx * (L.cartW * 0.52), L.boreY, L.barrelZEnd - 0.012 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const arcZ = L.barrelZEnd + L.prongLen * 0.62;
        const arcGeo = makeLightningBoltGeo(
            [-L.prongHalfX, L.boreY, arcZ],
            [L.prongHalfX, L.boreY, arcZ],
            { segments: 8, jaggedness: 0.007 * S, radius: 0.0026 * S, branches: 1, seed: 42 }
        );
        animGroup.add(markNamedPart(makeMesh('taser_electric_arc', arcGeo, matCore, false)));
        arcGeo.dispose();
    }

    if (hasTacticalKit) {
        // Underbarrel Tactical Laser / LED Illuminator Pod
        const podZ = L.barrelZEnd - 0.068 * S;
        const podY = L.frameY - 0.036 * S;
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, 0.072 * S, 0.008 * S, 2, 2.5));
        const laserPod = markNamedPart(makeMesh('taser_underbarrel_pod', podGeo, matFrame));
        laserPod.position.set(0, podY, podZ);
        animGroup.add(laserPod);
        podGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0], [L.rLens * 1.25, 0], [L.rLens * 1.25, 0.012 * S],
            [L.rLens * 0.92, 0.014 * S], [0, 0.014 * S]
        ], 12);
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezel = makeMesh('taser_pod_bezel', bezelGeo, matBrass);
        bezel.position.set(0, podY, podZ + 0.032 * S);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(L.rLens * 0.88, 10, 8);
        lensGeo.scale(1, 1, 0.35);
        const lens = makeMesh('taser_pod_lens', lensGeo, matGlass, false);
        lens.position.set(0, podY, podZ + 0.044 * S);
        animGroup.add(lens);
        lensGeo.dispose();

        // Compact Top Holographic Reflex Sight
        const opticY = L.bodyH * 0.5 + 0.026 * S;
        const opticZ = slideCenterZ + 0.012 * S;
        const hoodPts = [
            [-0.022 * S, -0.016 * S], [0.022 * S, -0.016 * S], [0.022 * S, 0.016 * S],
            [0.014 * S, 0.022 * S], [-0.014 * S, 0.022 * S], [-0.022 * S, 0.016 * S]
        ];
        const hoodHole = [
            [-0.014 * S, -0.008 * S], [0.014 * S, -0.008 * S],
            [0.014 * S, 0.012 * S], [-0.014 * S, 0.012 * S]
        ];
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.036 * S, 0.003 * S, {
            axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2, holes: [hoodHole]
        }), 0.14);
        const opticHood = markNamedPart(makeMesh('taser_reflex_optic', hoodGeo, matFrame));
        opticHood.position.set(0, opticY, opticZ);
        slideOffset.add(opticHood);
        hoodGeo.dispose();

        const opticGlassGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.003 * S, 0.001 * S, 1, 2.2);
        const opticGlass = makeMesh('taser_optic_glass', opticGlassGeo, matGlass, false);
        opticGlass.position.set(0, opticY + 0.002 * S, opticZ);
        slideOffset.add(opticGlass);
        opticGlassGeo.dispose();

        const dialGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.008 * S], [0, 0.008 * S]], 8);
        dialGeo.rotateZ(-Math.PI * 0.5);
        const dial = makeMesh('taser_optic_dial', dialGeo, matBrass);
        dial.position.set(0.020 * S, opticY - 0.004 * S, opticZ);
        slideOffset.add(dial);
        dialGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.boreY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', slideOffset, [0, L.bodyH * 0.5 + 0.014 * S, slideCenterZ + 0.012 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([lowerFrame, upperSlide, cartMesh], { name: 'col_taser_receiver', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([gripCore, heelPack], { name: 'col_taser_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}