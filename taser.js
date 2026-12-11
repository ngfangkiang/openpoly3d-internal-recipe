// Asset: taser | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical Arc Taser — Chunky Vinyl-Chibi Handheld Ranged CEW (Zero-Obstruction +Z Bore, Prismatic Slide, Energy Core)
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)

export const meta = {
    id: 'taser',
    name: 'Tactical Arc Taser',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'energy_core', 'prismatic_slide'],
    sceneTags: ['weapon', 'taser', 'stun_gun', 'scifi', 'tactical', 'cyber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'tactical_slate', 'cyber_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.26, max: 0.38, step: 0.04 },
        bodyWidth: { type: 'number', group: 'proportion', default: 0.080, min: 0.068, max: 0.096, step: 0.008 },
        hasExtendedCartridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Patrol CEW', values: { colorway: 'safety_yellow', accentColor: '', barrelLength: 0.32, bodyWidth: 0.080, hasExtendedCartridge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Stun Unit', values: { colorway: 'tactical_slate', accentColor: '', barrelLength: 0.26, bodyWidth: 0.068, hasExtendedCartridge: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Arc Disruptor', values: { colorway: 'safety_yellow', accentColor: '#00E5FF', barrelLength: 0.38, bodyWidth: 0.096, hasExtendedCartridge: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Arc', values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', barrelLength: 0.34, bodyWidth: 0.084, hasExtendedCartridge: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Compact Tactical', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', barrelLength: 0.30, bodyWidth: 0.088, hasExtendedCartridge: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_riot_shield', 'cyber_patrol_baton', 'holo_utility_belt', 'emergency_medkit_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeFaceted, makeLightningBoltGeo,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'tactical_slate', 'cyber_cobalt'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.26, 0.38, 0.32);
    const bodyWidth = clamp(options.bodyWidth, 0.068, 0.096, 0.080);
    const hasExtendedCartridge = options.hasExtendedCartridge !== undefined ? Boolean(options.hasExtendedCartridge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, bodyWidth, hasExtendedCartridge, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: hasExtendedCartridge ? 'epic' : 'rare'
    });

    const PALETTES = {
        safety_yellow: { shell: '#F2B705', grip: '#2B3038', frame: '#363D48', metal: '#C0CCD8', brass: '#D4A24C', arc: '#00E5FF' },
        tactical_slate: { shell: '#4F5866', grip: '#252930', frame: '#2E343E', metal: '#B8C4D0', brass: '#C89B48', arc: '#FF9E2C' },
        cyber_cobalt: { shell: '#2F6FD6', grip: '#242934', frame: '#323A4A', metal: '#CCD6E2', brass: '#D4A24C', arc: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const arcHex = resolveHex(accentColor, pal.arc);

    const gripH = 0.145 * S;
    const gripW = bodyWidth * 0.70 * S;
    const gripD = 0.064 * S;
    const recLen = barrelLength * S;
    const recW = bodyWidth * S;
    const recH = 0.098 * S;
    const recBotY = 0.056 * S;
    const recRearZ = -0.092 * S;
    const recFrontZ = recRearZ + recLen;
    const cartLen = hasExtendedCartridge ? 0.062 * S : 0.022 * S;
    const prongLen = hasExtendedCartridge ? 0.052 * S : 0.036 * S;
    const cartFrontZ = recFrontZ + cartLen;
    const muzzleZ = cartFrontZ + prongLen;

    const L = strictLayout({
        S, gripH, gripW, gripD,
        recLen, recW, recH, recBotY, recRearZ, recFrontZ,
        cartLen, prongLen, cartFrontZ, muzzleZ,
        recMidY: recBotY + recH * 0.5,
        recTopY: recBotY + recH,
        prongSpacing: recW * 0.50,
        prongY: recBotY + recH * 0.56,
        rProng: 0.0085 * S,
        rCore: 0.017 * S,
        rRivet: 0.0065 * S,
        rLaser: 0.013 * S,
        slideStroke: 0.024 * S
    });

    const matShell = makeMat('mat_taser_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.06, aoMode: 'warm'
    });
    const matGrip = makeMat('mat_taser_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matFrame = makeMat('mat_taser_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_taser_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_taser_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_taser_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matArc = makeMat('mat_taser_arc', 'emissive_core', {
        color: arcHex, roughness: 0.12, metalness: 0.10,
        emissive: arcHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: arcHex, dayEmissiveIntensity: 0.35,
        nightEmissive: arcHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const glow = rHex(applied.accentColor, p.arc);
        if (matByName.mat_taser_shell) matByName.mat_taser_shell.color.set(p.shell);
        if (matByName.mat_taser_grip) matByName.mat_taser_grip.color.set(p.grip);
        if (matByName.mat_taser_frame) matByName.mat_taser_frame.color.set(p.frame);
        if (matByName.mat_taser_metal) matByName.mat_taser_metal.color.set(p.metal);
        if (matByName.mat_taser_brass) matByName.mat_taser_brass.color.set(p.brass);
        if (matByName.mat_taser_arc) {
            matByName.mat_taser_arc.color.set(glow);
            setDayEmissive(matByName.mat_taser_arc, glow, 0.35);
            setNightEmissive(matByName.mat_taser_arc, glow, 1.50);
        }
    });

    // --- 1. Ergonomic Knurled Grip & Battery Heel (centered at [0, 0, 0]) ---
    const gripGroup = markNamedPart(new THREE.Group());
    gripGroup.name = 'taser_grip_assembly';
    gripGroup.rotation.x = -0.18;
    animGroup.add(gripGroup);

    const gripCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW, L.gripH, L.gripD, 0.012 * S, 2, 2.45));
    const gripCore = markNamedPart(makeMesh('taser_grip_core', gripCoreGeo, matGrip));
    gripCore.position.set(0, 0, 0);
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 0.72, L.gripH * 0.88, 0.022 * S, 0.008 * S, 2, 2.4));
    const gripBack = makeMesh('taser_grip_backstrap', gripBackGeo, matShell);
    gripBack.position.set(0, 0.004 * S, -L.gripD * 0.44);
    gripGroup.add(gripBack);
    gripBackGeo.dispose();

    const ribGeo = makeRoundedBox(L.gripW * 0.82, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.3);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`taser_grip_rib_${i}`, ribGeo, matFrame);
        rib.position.set(0, (-0.036 + i * 0.028) * S, L.gripD * 0.46);
        gripGroup.add(rib);
    }
    ribGeo.dispose();

    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.18, 0.038 * S, L.gripD * 1.24, 0.010 * S, 2, 2.5));
    const battBase = markNamedPart(makeMesh('taser_battery_pack', battGeo, matFrame));
    battBase.position.set(0, -L.gripH * 0.5 - 0.008 * S, -0.003 * S);
    gripGroup.add(battBase);
    battGeo.dispose();

    const latchGeo = makeRoundedBox(L.gripW * 0.56, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const battLatch = makeMesh('taser_battery_latch', latchGeo, matBrass);
    battLatch.position.set(0, -L.gripH * 0.5 - 0.006 * S, L.gripD * 0.58);
    gripGroup.add(battLatch);
    latchGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.011 * S, 0.0038 * S, 6, 12);
    const lanyardLoop = makeMesh('taser_lanyard_loop', loopGeo, matMetal);
    lanyardLoop.position.set(0, -L.gripH * 0.5 - 0.010 * S, -L.gripD * 0.62);
    lanyardLoop.rotation.y = Math.PI * 0.5;
    gripGroup.add(lanyardLoop);
    loopGeo.dispose();

    // --- 2. Trigger Guard & Articulated Trigger ---
    const guardZ0 = L.gripD * 0.30;
    const guardZ1 = guardZ0 + 0.072 * S;
    const guardBotY = L.recBotY - 0.052 * S;
    const guardPts = [
        [guardZ0, L.recBotY + 0.012 * S],
        [guardZ1, L.recBotY + 0.012 * S],
        [guardZ1 - 0.008 * S, guardBotY],
        [guardZ0 - 0.006 * S, guardBotY],
        [guardZ0 - 0.006 * S, guardBotY + 0.013 * S],
        [guardZ1 - 0.018 * S, guardBotY + 0.013 * S],
        [guardZ1 - 0.014 * S, L.recBotY - 0.002 * S],
        [guardZ0, L.recBotY - 0.002 * S]
    ];
    const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.gripW * 0.44, 0.005 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('taser_trigger_guard', triggerGuardGeo, matFrame));
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.recBotY + 0.002 * S, guardZ0 + 0.030 * S], {
        role: 'trigger_pull', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 22] }
    }));
    const trigPts = [
        [-0.005 * S, 0.006 * S], [0.009 * S, 0.006 * S],
        [0.012 * S, -0.022 * S], [0.004 * S, -0.036 * S],
        [-0.007 * S, -0.032 * S], [0.000 * S, -0.016 * S]
    ];
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trigPts, 0.014 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.10);
    triggerPivot.add(makeMesh('taser_trigger_blade', trigGeo, matBrass));
    trigGeo.dispose();

    // --- 3. Sculpted Receiver Core & Main Shroud ---
    const innerCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.78, L.recH * 0.80, L.recLen * 0.94, 0.010 * S, 2, 2.5));
    const innerCore = markNamedPart(makeMesh('taser_inner_chassis', innerCoreGeo, matFrame));
    innerCore.position.set(0, L.recMidY, (L.recRearZ + L.recFrontZ) * 0.5);
    animGroup.add(innerCore);
    innerCoreGeo.dispose();

    const shroudPts = [
        [L.recRearZ, L.recBotY + 0.016 * S],
        [L.recRearZ + 0.020 * S, L.recBotY],
        [L.recFrontZ - 0.018 * S, L.recBotY],
        [L.recFrontZ, L.recBotY + 0.018 * S],
        [L.recFrontZ, L.recTopY - 0.014 * S],
        [L.recFrontZ - 0.028 * S, L.recTopY],
        [L.recRearZ + 0.026 * S, L.recTopY],
        [L.recRearZ, L.recTopY - 0.022 * S]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, L.recW, 0.010 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const shroudMesh = markNamedPart(makeMesh('taser_upper_shroud', shroudGeo, matShell));
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    // Side recessed vents & tactile overmold bolsters
    const ventW = 0.014 * S;
    const ventH = L.recH * 0.34;
    const ventLen = L.recLen * 0.34;
    const ventZ = L.recRearZ + L.recLen * 0.62;
    const ventY = L.recBotY + L.recH * 0.36;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.recH * 0.24, L.recLen * 0.56, 0.005 * S, 2, 2.4));
    const safetyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.028 * S, 0.004 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const ventGeo = makeRecessedPanel(ventW, ventH, ventLen, 0.005 * S, 0.006 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const ventMesh = makeMesh(`taser_side_vent_${sideTag}`, ventGeo, matFrame);
        ventMesh.position.set(sx * (L.recW * 0.5 + 0.003 * S), ventY, ventZ);
        animGroup.add(ventMesh);
        ventGeo.dispose();

        const bolster = makeMesh(`taser_side_bolster_${sideTag}`, bolsterGeo, matGrip);
        bolster.position.set(sx * (L.recW * 0.5 + 0.002 * S), L.recBotY + L.recH * 0.14, L.recRearZ + L.recLen * 0.44);
        animGroup.add(bolster);

        const safety = makeMesh(`taser_safety_switch_${sideTag}`, safetyGeo, matBrass);
        safety.position.set(sx * (L.recW * 0.5 + 0.004 * S), L.recBotY + L.recH * 0.34, L.recRearZ + 0.044 * S);
        animGroup.add(safety);

        for (const [rzIdx, rz] of [L.recRearZ + 0.036 * S, L.recFrontZ - 0.034 * S].entries()) {
            const riv = makeMesh(`taser_rivet_${sideTag}_${rzIdx}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.recW * 0.5 + 0.004 * S), L.recTopY - 0.022 * S, rz);
            animGroup.add(riv);
        }
    }
    bolsterGeo.dispose();
    safetyGeo.dispose();
    rivetGeo.dispose();

    // Side Warning & High-Voltage Identification Decals (unobstructed upper flank)
    const sideBadgeMat = makeCanvasDecal('mat_taser_side_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.shell;
        for (let i = -2; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, 0);
            ctx2d.lineTo(i * 42 + 18, 0);
            ctx2d.lineTo(i * 42 - 14, h * 0.24);
            ctx2d.lineTo(i * 42 - 32, h * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = arcHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.34);
        ctx2d.lineTo(w * 0.14, h * 0.62);
        ctx2d.lineTo(w * 0.23, h * 0.62);
        ctx2d.lineTo(w * 0.17, h * 0.88);
        ctx2d.lineTo(w * 0.31, h * 0.54);
        ctx2d.lineTo(w * 0.22, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CEW-X9', w * 0.38, h * 0.52, w * 0.56);
        ctx2d.fillStyle = arcHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('50kV ARC', w * 0.38, h * 0.78, w * 0.56);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.18, transparent: false });

    const decalLen = L.recLen * 0.30;
    const decalH = L.recH * 0.28;
    mountSurfaceDecal('taser_side_decal_l', shroudMesh, sideBadgeMat, [decalLen, decalH], {
        face: '+x', offsetUV: [0.02 * S, 0.018 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('taser_side_decal_r', shroudMesh, sideBadgeMat, [decalLen, decalH], {
        face: '-x', offsetUV: [-0.02 * S, 0.018 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // --- 4. Rear Digital Charge Telemetry HUD (Back-3/4 Focal Polish) ---
    const hudW = L.recW * 0.64;
    const hudH = L.recH * 0.44;
    const hudBezelGeo = makeRecessedPanel(hudW, hudH, 0.014 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '-z' });
    const hudBezel = markNamedPart(makeMesh('taser_rear_hud_bezel', hudBezelGeo, matFrame));
    hudBezel.position.set(0, L.recMidY + 0.008 * S, L.recRearZ - 0.003 * S);
    animGroup.add(hudBezel);
    hudBezelGeo.dispose();

    const hudScreenMat = makeCanvasDecal('mat_taser_rear_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = arcHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = arcHex;
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('98%', w * 0.5, h * 0.38, w * 0.78);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? arcHex : '#25384A';
            ctx2d.fillRect(28 + b * 42, h * 0.64, 32, 26);
        }
    }, {
        width: 256, height: 160, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: arcHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: arcHex, dayEmissiveIntensity: 0.32,
        nightEmissive: arcHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('taser_rear_hud_screen', hudBezel, hudScreenMat, [hudW * 0.78, hudH * 0.74], {
        face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
    });

    const hudGlassGeo = makeRoundedBox(hudW * 0.80, hudH * 0.76, 0.004 * S, 0.0015 * S, 1, 2.2);
    const hudGlass = makeMesh('taser_rear_hud_glass', hudGlassGeo, matGlass, false);
    hudGlass.position.set(0, L.recMidY + 0.008 * S, L.recRearZ - 0.011 * S);
    animGroup.add(hudGlass);
    hudGlassGeo.dispose();

    // --- 5. Top Picatinny Rail & Tritium Iron Sights (Top-Down Polish) ---
    const railLen = L.recLen * 0.52;
    const railZ = L.recRearZ + L.recLen * 0.36;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.44, 0.012 * S, railLen, 0.004 * S, 2, 2.4));
    const railBase = markNamedPart(makeMesh('taser_top_rail', railBaseGeo, matFrame));
    railBase.position.set(0, L.recTopY + 0.004 * S, railZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = makeRoundedBox(L.recW * 0.48, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const lug = makeMesh(`taser_rail_lug_${i}`, lugGeo, matMetal);
        lug.position.set(0, L.recTopY + 0.011 * S, railZ - railLen * 0.34 + i * (railLen * 0.22));
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const sightEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.020 * S, 0.018 * S, 0.003 * S, 2, 2.4));
    const sightDotGeo = new THREE.SphereGeometry(0.0032 * S, 6, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ear = makeMesh(`taser_rear_sight_${tag}`, sightEarGeo, matFrame);
        ear.position.set(sx * 0.015 * S, L.recTopY + 0.011 * S, L.recRearZ + 0.028 * S);
        animGroup.add(ear);
        const dot = makeMesh(`taser_sight_dot_${tag}`, sightDotGeo, matArc, false);
        dot.position.set(sx * 0.015 * S, L.recTopY + 0.013 * S, L.recRearZ + 0.019 * S);
        animGroup.add(dot);
    }
    sightEarGeo.dispose();
    sightDotGeo.dispose();

    const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.022 * S, 0.003 * S, 2, 2.4));
    const frontSight = makeMesh('taser_front_sight', frontSightGeo, matFrame);
    frontSight.position.set(0, L.recTopY + 0.009 * S, L.recFrontZ - 0.028 * S);
    animGroup.add(frontSight);
    frontSightGeo.dispose();

    // --- 6. Prismatic Recoil / Capacitor Slide & Spinning Energy Core ---
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.recTopY - 0.010 * S, L.recFrontZ - 0.072 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }
    }));

    const slideJacketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.70, 0.026 * S, 0.078 * S, 0.007 * S, 2, 2.5));
    const slideJacket = makeMesh('taser_capacitor_slide', slideJacketGeo, matMetal);
    slideJacket.position.set(0, 0.008 * S, 0);
    slidePivot.add(slideJacket);
    slideJacketGeo.dispose();

    const coilRingGeo = makeLatheProfile([
        [0.014 * S, -0.005 * S], [0.022 * S, -0.004 * S], [0.022 * S, 0.004 * S], [0.014 * S, 0.005 * S]
    ], 14);
    for (let i = 0; i < 3; i++) {
        const ring = makeMesh(`taser_coil_ring_${i}`, coilRingGeo, matBrass);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, 0.008 * S, (-0.022 + i * 0.022) * S);
        slidePivot.add(ring);
    }
    coilRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', slidePivot, [0, 0.012 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    corePivot.add(makeMesh('taser_arc_core', coreGeo, matArc, false));
    coreGeo.dispose();

    // --- 7. Front Nose Collar, Optional Extended Cartridge & Twin Arc Prongs (+Z Bore) ---
    const noseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, L.recH * 0.84, 0.028 * S, 0.008 * S, 2, 2.5));
    const noseCollar = markNamedPart(makeMesh('taser_nose_collar', noseCollarGeo, matFrame));
    noseCollar.position.set(0, L.recMidY, L.recFrontZ + 0.006 * S);
    animGroup.add(noseCollar);
    noseCollarGeo.dispose();

    if (hasExtendedCartridge) {
        const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.82, L.recH * 0.72, L.cartLen, 0.009 * S, 2, 2.5));
        const cartMesh = markNamedPart(makeMesh('taser_arc_cartridge', cartGeo, matShell));
        cartMesh.position.set(0, L.recMidY + 0.004 * S, L.recFrontZ + L.cartLen * 0.5);
        animGroup.add(cartMesh);
        cartGeo.dispose();

        const tabGeo = makeRoundedBox(0.010 * S, 0.022 * S, 0.024 * S, 0.003 * S, 2, 2.3);
        for (const sx of [-1, 1]) {
            const tab = makeMesh(`taser_cart_release_${sx > 0 ? 'l' : 'r'}`, tabGeo, matBrass);
            tab.position.set(sx * (L.recW * 0.43), L.recMidY + 0.004 * S, L.recFrontZ + L.cartLen * 0.36);
            animGroup.add(tab);
        }
        tabGeo.dispose();

        const laserGeo = makeLatheProfile([
            [0, 0], [L.rLaser, 0], [L.rLaser, 0.044 * S], [L.rLaser * 0.82, 0.052 * S], [0, 0.052 * S]
        ], 12);
        const laserPod = markNamedPart(makeMesh('taser_under_laser', laserGeo, matFrame));
        laserPod.rotation.x = Math.PI * 0.5;
        laserPod.position.set(0, L.recBotY - 0.008 * S, L.recFrontZ - 0.004 * S);
        animGroup.add(laserPod);
        laserGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(L.rLaser * 0.56, 10, 8);
        const laserLens = makeMesh('taser_laser_lens', lensGeo, matArc, false);
        laserLens.position.set(0, L.recBotY - 0.008 * S, L.recFrontZ + 0.047 * S);
        animGroup.add(laserLens);
        lensGeo.dispose();
    }

    // Twin High-Voltage Electrodes (symmetric around +Z bore, clear front corridor)
    const prongGeo = makeLatheProfile([
        [0, 0], [L.rProng * 1.25, 0], [L.rProng * 1.15, L.prongLen * 0.25],
        [L.rProng * 0.85, L.prongLen * 0.76], [L.rProng * 0.42, L.prongLen * 0.96], [0, L.prongLen]
    ], 12);
    const prongBaseGeo = makeLatheProfile([
        [0, 0], [L.rProng * 1.65, 0], [L.rProng * 1.50, 0.014 * S], [0, 0.014 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.prongSpacing * 0.5);
        const pBase = makeMesh(`taser_prong_insulator_${tag}`, prongBaseGeo, matBrass);
        pBase.rotation.x = Math.PI * 0.5;
        pBase.position.set(px, L.prongY, L.cartFrontZ - 0.006 * S);
        animGroup.add(pBase);

        const prong = markNamedPart(makeMesh(`taser_electrode_prong_${tag}`, prongGeo, matMetal));
        prong.rotation.x = Math.PI * 0.5;
        prong.position.set(px, L.prongY, L.cartFrontZ);
        animGroup.add(prong);
    }
    prongGeo.dispose();
    prongBaseGeo.dispose();

    // Electric Arc Filament bridging strictly between prong tips (never crossing past muzzleZ)
    if (roleProfile.enableEnergyCore || nightMode) {
        const arcZ = L.muzzleZ - 0.010 * S;
        const arcGeo = makeLightningBoltGeo(
            [-L.prongSpacing * 0.5, L.prongY, arcZ],
            [L.prongSpacing * 0.5, L.prongY, arcZ],
            { segments: 8, jaggedness: 0.008 * S, radius: 0.0026 * S, branches: 1, seed: 42 }
        );
        const arcMesh = makeMesh('taser_electric_arc', arcGeo, matArc, false);
        arcMesh.userData.allowFloat = true;
        animGroup.add(arcMesh);
        arcGeo.dispose();
    }

    // --- 8. Standard Hardware Sockets & Physics Colliders ---
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.prongY, L.muzzleZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.recTopY + 0.016 * S, railZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_taser_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}