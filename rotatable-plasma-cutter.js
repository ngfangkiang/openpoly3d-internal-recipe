// Asset: rotatable_plasma_cutter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Industrial sci-fi handheld plasma cutter with 90-degree rotatable emitter head, recoil slide & energy core.
export const meta = {
    id: 'rotatable_plasma_cutter',
    name: 'Rotatable Plasma Cutter Tool',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'rotatable_emitter', 'energy_core', 'industrial_tool'],
    sceneTags: ['weapon', 'ranged', 'scifi', 'trooper', 'plasma_cutter', 'industrial', 'tool', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'tactical_cobalt', 'hazard_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.38, step: 0.02 },
        emitterAngle: { type: 'select', group: 'state', default: 'horizontal', options: ['horizontal', 'vertical'] },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mining Cutter Mk.IV', values: { finish: 'industrial_amber', accentColor: '', barrelLength: 0.28, emitterAngle: 'horizontal', hasRollCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Cutter', values: { finish: 'tactical_cobalt', accentColor: '', barrelLength: 0.20, emitterAngle: 'horizontal', hasRollCage: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Breacher Rig', values: { finish: 'hazard_crimson', accentColor: '', barrelLength: 0.38, emitterAngle: 'vertical', hasRollCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Vertical', values: { finish: 'tactical_cobalt', accentColor: '#00E5FF', barrelLength: 0.30, emitterAngle: 'vertical', hasRollCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Salvage Strip Frame', values: { finish: 'industrial_amber', accentColor: '#FF9E2C', barrelLength: 0.24, emitterAngle: 'vertical', hasRollCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_mining_engineer', 'plasma_energy_cell', 'industrial_welding_visor', 'cargo_tool_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['industrial_amber', 'tactical_cobalt', 'hazard_crimson'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.20, 0.38, 0.28);
    const emitterAngle = pick(options.emitterAngle, ['horizontal', 'vertical'], 'horizontal');
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, emitterAngle, hasRollCage, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        industrial_amber: { body: '#E09A2B', trim: '#3B424D', frame: '#292E36', copper: '#C67B42', grip: '#2F343C', glow: '#00E5FF' },
        tactical_cobalt: { body: '#3B6FB6', trim: '#303845', frame: '#232830', copper: '#B8C4D0', grip: '#2A2F38', glow: '#00E5FF' },
        hazard_crimson: { body: '#C94048', trim: '#353A44', frame: '#252932', copper: '#D4A24C', grip: '#2B2E35', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripW: 0.044 * S,
        gripD: 0.068 * S,
        gripTopY: 0.072 * S,
        gripBotY: -0.105 * S,
        recW: 0.096 * S,
        recH: 0.118 * S,
        recL: 0.255 * S,
        recCenterY: 0.122 * S,
        recCenterZ: 0.055 * S,
        barrelY: 0.132 * S,
        slideRestZ: 0.178 * S,
        recoilStroke: 0.032 * S,
        emitterLocalZ: 0.048 * S,
        barrelLen: barrelLength * S,
        forkSpanX: 0.066 * S,
        rDrum: 0.048 * S,
        rNozzle: 0.022 * S,
        rCore: 0.026 * S,
        rRivet: 0.0065 * S,
        rConduit: 0.010 * S,
        rotRad: emitterAngle === 'vertical' ? Math.PI * 0.5 : 0
    });

    const matBody = makeMat('mat_cutter_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.16, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_cutter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.72,
        microKind: 'metal', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_cutter_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.82
    });
    const matCopper = makeMat('mat_cutter_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_cutter_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_cutter_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cutter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const hudDecalMat = makeCanvasDecal('mat_cutter_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('18', w * 0.34, h * 0.46, w * 0.52);
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText(emitterAngle === 'vertical' ? 'VERT' : 'HORZ', w * 0.76, h * 0.34, w * 0.34);
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i < 3 ? glowHex : '#284050';
            ctx2d.fillRect(w * 0.60 + i * 24, h * 0.58, 16, 32);
        }
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const stencilMat = makeCanvasDecal('mat_cutter_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(16, 18, w - 32, 34);
        ctx2d.fillStyle = '#F2C14E';
        for (let x = 22; x < w - 40; x += 40) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 18);
            ctx2d.lineTo(x + 18, 18);
            ctx2d.lineTo(x + 4, 52);
            ctx2d.lineTo(x - 14, 52);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PC-211V', 22, h * 0.68, w - 44);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cutter_body) matByName.mat_cutter_body.color.set(p.body);
        if (matByName.mat_cutter_trim) matByName.mat_cutter_trim.color.set(p.trim);
        if (matByName.mat_cutter_copper) matByName.mat_cutter_copper.color.set(p.copper);
        if (matByName.mat_cutter_glow) {
            matByName.mat_cutter_glow.color.set(g);
            setDayEmissive(matByName.mat_cutter_glow, g, 0.42);
            setNightEmissive(matByName.mat_cutter_glow, g, 1.55);
        }
        if (matByName.mat_cutter_hud) {
            setDayEmissive(matByName.mat_cutter_hud, g, 0.28);
            setNightEmissive(matByName.mat_cutter_hud, g, 0.95);
        }
    });

    // 1. Ergonomic Grip, Trigger Guard & Battery Pack (grip centered strictly at [0, 0, 0])
    const gripProfile = [
        [-0.044 * S, L.gripBotY],
        [0.022 * S, L.gripBotY + 0.008 * S],
        [0.036 * S, -0.015 * S],
        [0.030 * S, L.gripTopY],
        [-0.032 * S, L.gripTopY],
        [-0.048 * S, -0.012 * S]
    ];
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile, L.gripW, 0.008 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.10);
    const gripMesh = markNamedPart(makeMesh('cutter_grip_core', gripGeo, matTrim));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripPanelGeo = makeRoundedBox(0.012 * S, 0.112 * S, 0.044 * S, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`cutter_grip_pad_${sx > 0 ? 'l' : 'r'}`, gripPanelGeo, matGrip);
        panel.position.set(sx * (L.gripW * 0.5 + 0.003 * S), -0.018 * S, -0.006 * S);
        panel.rotation.x = 0.16;
        animGroup.add(panel);
    }
    gripPanelGeo.dispose();

    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.046 * S, 0.094 * S, 0.009 * S, 2, 2.5), 0.12);
    const battMesh = markNamedPart(makeMesh('cutter_battery_heel', battGeo, matBody));
    battMesh.position.set(0, L.gripBotY - 0.016 * S, -0.012 * S);
    animGroup.add(battMesh);
    battGeo.dispose();

    const battLatchGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.056 * S, 0.005 * S, 2, 2.4);
    const battLatch = makeMesh('cutter_battery_latch', battLatchGeo, matCopper);
    battLatch.position.set(0, L.gripBotY - 0.022 * S, -0.014 * S);
    animGroup.add(battLatch);
    battLatchGeo.dispose();

    const guardProfile = [
        [0.022 * S, 0.005 * S],
        [0.098 * S, 0.005 * S],
        [0.112 * S, 0.066 * S],
        [0.094 * S, 0.066 * S],
        [0.084 * S, 0.021 * S],
        [0.022 * S, 0.021 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardProfile, 0.022 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.10);
    const guardMesh = markNamedPart(makeMesh('cutter_trigger_guard', guardGeo, matFrame));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.056 * S, 0.052 * S], {
        role: 'trigger_pull', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const trigGeo = makeBeveledExtrude([
        [0.006 * S, 0], [0.016 * S, -0.022 * S], [0.002 * S, -0.036 * S],
        [-0.008 * S, -0.032 * S], [0.002 * S, -0.018 * S], [-0.006 * S, 0]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    triggerPivot.add(makeMesh('cutter_trigger_blade', trigGeo, matCopper));
    trigGeo.dispose();

    // 2. Main Receiver Chassis, Side Recessed Vents & Rear Ammo HUD
    const innerCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.86, L.recH * 0.84, L.recL * 0.96, 0.012 * S, 2, 2.5), 0.10);
    const innerCore = markNamedPart(makeMesh('cutter_receiver_core', innerCoreGeo, matFrame));
    innerCore.position.set(0, L.recCenterY, L.recCenterZ);
    animGroup.add(innerCore);
    innerCoreGeo.dispose();

    const cowlProfile = [
        [-0.072 * S, 0.068 * S],
        [0.172 * S, 0.068 * S],
        [0.184 * S, 0.118 * S],
        [0.156 * S, 0.178 * S],
        [-0.052 * S, 0.178 * S],
        [-0.082 * S, 0.132 * S]
    ];
    const cowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cowlProfile, L.recW, 0.010 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const cowlMesh = markNamedPart(makeMesh('cutter_receiver_shell', cowlGeo, matBody));
    animGroup.add(cowlMesh);
    cowlGeo.dispose();

    const ventGeoL = makeRecessedPanel(0.016 * S, 0.048 * S, 0.116 * S, 0.009 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' });
    const ventMeshL = makeMesh('cutter_side_vent_l', ventGeoL, matTrim);
    ventMeshL.position.set(L.recW * 0.5 + 0.004 * S, L.recCenterY + 0.006 * S, L.recCenterZ + 0.012 * S);
    animGroup.add(ventMeshL);
    ventGeoL.dispose();

    const ventGeoR = makeRecessedPanel(0.016 * S, 0.048 * S, 0.116 * S, 0.009 * S, 0.008 * S, 0.003 * S, { upAxis: '-x' });
    const ventMeshR = makeMesh('cutter_side_vent_r', ventGeoR, matTrim);
    ventMeshR.position.set(-(L.recW * 0.5 + 0.004 * S), L.recCenterY + 0.006 * S, L.recCenterZ + 0.012 * S);
    animGroup.add(ventMeshR);
    ventGeoR.dispose();

    mountSurfaceDecal('cutter_stencil_l', cowlMesh, stencilMat, [0.096 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [-0.020 * S, -0.022 * S], parent: animGroup
    });
    mountSurfaceDecal('cutter_stencil_r', cowlMesh, stencilMat, [0.096 * S, 0.048 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.020 * S, -0.022 * S], parent: animGroup
    });

    const rearHudGeo = makeRecessedPanel(0.072 * S, 0.044 * S, 0.022 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
    const rearHudBox = markNamedPart(makeMesh('cutter_rear_hud_housing', rearHudGeo, matTrim));
    rearHudBox.position.set(0, L.recCenterY + 0.024 * S, -0.076 * S);
    animGroup.add(rearHudBox);
    rearHudGeo.dispose();

    mountSurfaceDecal('cutter_rear_hud_screen', rearHudBox, hudDecalMat, [0.056 * S, 0.028 * S], {
        face: '-z', surfaceOffset: 0.0035 * S, insideRecess: true, recessDepth: 0.007 * S, parent: animGroup
    });

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.165 * S, 0.005 * S, 2, 2.5), 0.12);
    const topRail = markNamedPart(makeMesh('cutter_top_rail', topRailGeo, matFrame));
    topRail.position.set(0, 0.184 * S, 0.048 * S);
    animGroup.add(topRail);
    topRailGeo.dispose();

    const lugGeo = makeRoundedBox(0.048 * S, 0.010 * S, 0.012 * S, 0.0025 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const lug = makeMesh(`cutter_rail_lug_${i}`, lugGeo, matTrim);
        lug.position.set(0, 0.194 * S, -0.010 * S + i * 0.036 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 3. Energy Core Bay (core_pivot) with Glass Viewport
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recCenterY + 0.042 * S, 0.095 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGemGeo.scale(0.85, 0.85, 1.45);
    corePivot.add(makeMesh('cutter_plasma_core', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    const coreCapGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rCore * 0.92, -0.010 * S], [L.rCore * 1.05, 0],
        [L.rCore * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 14);
    coreCapGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const ring = makeMesh(`cutter_core_ring_${sz > 0 ? 'f' : 'b'}`, coreCapGeo, matCopper);
        ring.position.set(0, 0, sz * 0.026 * S);
        corePivot.add(ring);
    }
    coreCapGeo.dispose();

    const domeGlassGeo = makeRoundedBox(0.068 * S, 0.034 * S, 0.078 * S, 0.010 * S, 2, 2.4);
    const domeGlass = makeMesh('cutter_core_viewport', domeGlassGeo, matGlass, false);
    domeGlass.position.set(0, L.recCenterY + 0.048 * S, 0.095 * S);
    animGroup.add(domeGlass);
    domeGlassGeo.dispose();

    // 4. Prismatic Recoil Slide (-Z backward stroke) & 90-deg Rotatable Emitter Head
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.slideRestZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.064 * S, 0.014 * S, 2, 2.6), 0.14);
    const collarMesh = markNamedPart(makeMesh('cutter_slide_collar', collarGeo, matTrim));
    collarMesh.position.set(0, 0, 0.012 * S);
    recoilPivot.add(collarMesh);
    collarGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(`cutter_guide_rod_${sx > 0 ? 'l' : 'r'}`, [sx * 0.034 * S, -0.024 * S, -0.056 * S], [sx * 0.034 * S, -0.024 * S, 0.026 * S], 0.008 * S, matCopper, {
            embed: 0.010 * S, radialSeg: 10, parent: recoilPivot
        });
    }

    const emitterPivot = markNamedPart(mountPivotAtLocal('emitter_head_pivot', recoilPivot, [0, 0, L.emitterLocalZ], {
        role: 'rotary_emitter', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-90, 90] }
    }));
    const emitterOffset = makeOffsetGroup(emitterPivot, 'emitter_head_offset', { rot: [0, 0, L.rotRad] });

    const drumGeo = makeLatheProfile([
        [0, 0], [L.rDrum * 0.92, 0], [L.rDrum, 0.012 * S],
        [L.rDrum * 1.04, 0.028 * S], [L.rDrum * 0.94, 0.044 * S],
        [L.rDrum * 0.78, 0.052 * S], [0, 0.052 * S]
    ], 20);
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('cutter_rotary_drum', drumGeo, matFrame));
    emitterOffset.add(drumMesh);
    drumGeo.dispose();

    const gearToothGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.026 * S, 0.003 * S, 2, 2.3);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const tooth = makeMesh(`cutter_drum_lug_${i}`, gearToothGeo, matCopper);
        tooth.position.set(Math.cos(ang) * L.rDrum * 0.98, Math.sin(ang) * L.rDrum * 0.98, 0.024 * S);
        tooth.rotation.z = ang;
        emitterOffset.add(tooth);
    }
    gearToothGeo.dispose();

    const yokeW = L.forkSpanX * 2 + 0.044 * S;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-yokeW * 0.5, -0.026 * S], [yokeW * 0.5, -0.026 * S],
        [yokeW * 0.44, 0.028 * S], [-yokeW * 0.44, 0.028 * S]
    ], 0.044 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('cutter_emitter_yoke', yokeGeo, matBody));
    yokeMesh.position.set(0, 0, 0.068 * S);
    emitterOffset.add(yokeMesh);
    yokeGeo.dispose();

    const nozzleLen = L.barrelLen * 0.56;
    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 1.18, 0], [L.rNozzle * 1.05, nozzleLen * 0.65],
        [L.rNozzle * 0.92, nozzleLen], [L.rNozzle * 0.62, nozzleLen],
        [L.rNozzle * 0.54, nozzleLen * 0.72], [0, nozzleLen * 0.68]
    ], 18);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const nozzleMesh = markNamedPart(makeMesh('cutter_plasma_nozzle', nozzleGeo, matTrim));
    nozzleMesh.position.set(0, 0, 0.072 * S);
    emitterOffset.add(nozzleMesh);
    nozzleGeo.dispose();

    const nozzleRingGeo = new THREE.TorusGeometry(L.rNozzle * 0.74, 0.0045 * S, 8, 18);
    const nozzleRing = makeMesh('cutter_nozzle_glow_ring', nozzleRingGeo, matGlow, false);
    nozzleRing.position.set(0, 0, 0.072 * S + nozzleLen * 0.92);
    emitterOffset.add(nozzleRing);
    nozzleRingGeo.dispose();

    const forkLen = L.barrelLen * 0.88;
    const forkProfile = [
        [0, -0.024 * S],
        [forkLen, -0.015 * S],
        [forkLen + 0.016 * S, 0],
        [forkLen * 0.92, 0.018 * S],
        [forkLen * 0.35, 0.024 * S],
        [0, 0.026 * S]
    ];
    const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkProfile, 0.024 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.15);
    const finGeo = makeRoundedBox(0.030 * S, 0.038 * S, 0.010 * S, 0.0025 * S, 2, 2.3);
    const laserGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.2);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fork = markNamedPart(makeMesh(`cutter_emitter_fork_${tag}`, forkGeo, matBody));
        fork.position.set(sx * L.forkSpanX, 0, 0.074 * S);
        emitterOffset.add(fork);

        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`cutter_fork_fin_${tag}_${f}`, finGeo, matCopper);
            fin.position.set(sx * L.forkSpanX, 0, 0.102 * S + f * 0.028 * S);
            emitterOffset.add(fin);
        }

        const diode = makeMesh(`cutter_laser_diode_${tag}`, laserGeo, matGlow, false);
        diode.position.set(sx * (L.forkSpanX - 0.012 * S), 0, 0.074 * S + forkLen * 0.96);
        emitterOffset.add(diode);
    }
    const centerDiode = makeMesh('cutter_laser_diode_top', laserGeo, matGlow, false);
    centerDiode.position.set(0, 0.026 * S, 0.088 * S);
    emitterOffset.add(centerDiode);

    forkGeo.dispose();
    finGeo.dispose();
    laserGeo.dispose();

    // 5. Optional Industrial Roll-Cage, Asymmetric Plasma Conduit & Rivets
    if (hasRollCage) {
        const cageGeo = makeTaperedTube([
            [0.044 * S, 0.165 * S, -0.028 * S],
            [0.046 * S, 0.212 * S, -0.012 * S],
            [0.046 * S, 0.214 * S, 0.132 * S],
            [0.044 * S, 0.165 * S, 0.152 * S]
        ], 0.0085 * S, 16, 8);
        animGroup.add(markNamedPart(makeMesh('cutter_roll_cage_l', cageGeo, matFrame)));
        cageGeo.dispose();

        const cageGeoR = makeTaperedTube([
            [-0.044 * S, 0.165 * S, -0.028 * S],
            [-0.046 * S, 0.212 * S, -0.012 * S],
            [-0.046 * S, 0.214 * S, 0.132 * S],
            [-0.044 * S, 0.165 * S, 0.152 * S]
        ], 0.0085 * S, 16, 8);
        animGroup.add(markNamedPart(makeMesh('cutter_roll_cage_r', cageGeoR, matFrame)));
        cageGeoR.dispose();

        makeStrutBetween('cutter_cage_crossbar_rear', [-0.046 * S, 0.212 * S, -0.004 * S], [0.046 * S, 0.212 * S, -0.004 * S], 0.008 * S, matTrim, {
            embed: 0.008 * S, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween('cutter_cage_crossbar_front', [-0.046 * S, 0.212 * S, 0.124 * S], [0.046 * S, 0.212 * S, 0.124 * S], 0.008 * S, matTrim, {
            embed: 0.008 * S, radialSeg: 8, parent: animGroup
        });

        // Asymmetric right-side braided plasma conduit from battery heel to receiver core
        const conduitGeo = makeTaperedTube([
            [0.030 * S, L.gripBotY - 0.010 * S, -0.022 * S],
            [0.056 * S, -0.032 * S, -0.026 * S],
            [0.058 * S, 0.052 * S, 0.012 * S],
            [0.046 * S, L.recCenterY - 0.008 * S, 0.068 * S]
        ], L.rConduit, 16, 10);
        animGroup.add(markNamedPart(makeMesh('cutter_plasma_conduit', conduitGeo, matCopper)));
        conduitGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetPositions = [
        [L.recW * 0.50, 0.160 * S, -0.036 * S],
        [L.recW * 0.50, 0.160 * S, 0.132 * S],
        [-L.recW * 0.50, 0.160 * S, -0.036 * S],
        [-L.recW * 0.50, 0.160 * S, 0.132 * S]
    ];
    for (const [idx, rp] of rivetPositions.entries()) {
        const riv = makeMesh(`cutter_rivet_${idx}`, rivetGeo, matCopper);
        riv.position.set(rp[0], rp[1], rp[2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 6. Standard Sockets & Colliders
    const muzzleLocalZ = 0.074 * S + forkLen + 0.022 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', emitterOffset, [0, 0, muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, hasRollCage ? 0.218 * S : 0.198 * S, 0.055 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, 0.064 * S, 0.128 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_cutter_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(emitterOffset, { name: 'col_cutter_emitter', type: 'box', parentNode: emitterOffset, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}