// Asset: underwater_arc_repair_tool | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-industrial underwater plasma arc welder with recoil shroud, core chamber, and optional blast shield & pressure gauge.

export const meta = {
    id: 'underwater_arc_repair_tool',
    name: 'Underwater Arc Repair Tool',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'repair_tool', 'energy_core', 'underwater_rated'],
    sceneTags: ['tool', 'welder', 'repair', 'underwater', 'diving', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.04 },
        hasArcShield: { type: 'boolean', group: 'structure', default: true },
        hasSideGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Deep-Sea Rescue Welder', values: { rarity: 'rare', accentColor: '', barrelLength: 0.34, hasArcShield: true, hasSideGauge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hull Patcher', values: { rarity: 'common', accentColor: '', barrelLength: 0.24, hasArcShield: false, hasSideGauge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Abyssal Lance', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.46, hasArcShield: true, hasSideGauge: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Trench Night Torch', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.38, hasArcShield: true, hasSideGauge: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Dock Torch', values: { rarity: 'common', accentColor: '#FF9E2C', barrelLength: 0.30, hasArcShield: false, hasSideGauge: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['deep_sea_diver_suit', 'underwater_salvage_crate', 'diving_rebreather_pack', 'submersible_repair_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.46, 0.34);
    const hasArcShield = options.hasArcShield !== undefined ? Boolean(options.hasArcShield) : true;
    const hasSideGauge = options.hasSideGauge !== undefined ? Boolean(options.hasSideGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasArcShield, hasSideGauge, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { housing: '#E5A924', metal: '#9AA6B2', dark: '#363D47', brass: '#C89642', rubber: '#262B32', tank: '#4B5A68', glow: '#00E5FF' },
        rare: { housing: '#E86A24', metal: '#B4C2CF', dark: '#2A333E', brass: '#D4A24C', rubber: '#232830', tank: '#35586E', glow: '#00E5FF' },
        epic: { housing: '#1E8C9E', metal: '#C2CEDB', dark: '#222B38', brass: '#D07A48', rubber: '#1F262E', tank: '#2C4256', glow: '#38F5E0' },
        legendary: { housing: '#2F6FD6', metal: '#DCE4EC', dark: '#232830', brass: '#D4A24C', rubber: '#1E232A', tank: '#2B3A4E', glow: '#00F0FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGrip: 0.026 * S,
        gripH: 0.16 * S,
        bodyW: 0.118 * S,
        bodyH: 0.128 * S,
        bodyD: 0.275 * S,
        bodyY: 0.132 * S,
        bodyZ: 0.055 * S,
        rearPackZ: -0.112 * S,
        barrelY: 0.136 * S,
        barrelStartZ: 0.185 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.028 * S,
        slideOriginZ: 0.195 * S,
        tankY: 0.046 * S,
        tankZ: 0.145 * S,
        tankLen: 0.165 * S,
        rTank: 0.034 * S,
        rGauge: 0.032 * S,
        muzzleZ: 0.185 * S + barrelLength * S + 0.022 * S,
        railTopY: 0.132 * S + 0.064 * S + 0.022 * S,
        railCenterZ: 0.055 * S,
        hasArcShield,
        hasSideGauge
    });

    const matHousing = makeMat('mat_arc_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.12, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_arc_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_arc_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_arc_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_arc_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_arc_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matTank = makeMat('mat_arc_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.46, metalness: 0.22
    });
    const matGlass = makeMat('mat_arc_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matArc = makeMat('mat_arc_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arc_housing) matByName.mat_arc_housing.color.set(p.housing);
        if (matByName.mat_arc_metal) matByName.mat_arc_metal.color.set(p.metal);
        if (matByName.mat_arc_dark) matByName.mat_arc_dark.color.set(p.dark);
        if (matByName.mat_arc_brass) matByName.mat_arc_brass.color.set(p.brass);
        if (matByName.mat_arc_tank) matByName.mat_arc_tank.color.set(p.tank);
        if (matByName.mat_arc_core) {
            matByName.mat_arc_core.color.set(g);
            setDayEmissive(matByName.mat_arc_core, g, 0.45);
            setNightEmissive(matByName.mat_arc_core, g, 1.55);
        }
    });

    // 1. Ergonomic Diving Grip (centered strictly at [0, 0, 0])
    const gripGeo = makeLatheProfile([
        [0, -0.092 * S],
        [L.rGrip * 1.18, -0.088 * S],
        [L.rGrip * 1.24, -0.068 * S],
        [L.rGrip * 1.02, -0.048 * S],
        [L.rGrip * 1.12, -0.012 * S],
        [L.rGrip * 0.96, 0.026 * S],
        [L.rGrip * 1.08, 0.056 * S],
        [L.rGrip * 1.16, 0.082 * S],
        [0, 0.086 * S]
    ], 14, [0.88, 1.0, 1.28]);
    const gripMesh = markNamedPart(makeMesh('tool_grip_handle', gripGeo, matGrip));
    gripMesh.rotation.x = -0.14;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.028 * S, 0.082 * S, 0.008 * S, 2, 2.4));
    const pommelCap = markNamedPart(makeMesh('tool_grip_pommel', pommelGeo, matDark));
    pommelCap.position.set(0, -0.092 * S, -0.012 * S);
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const guardLoopGeo = makeTaperedTube([
        [0, -0.072 * S, 0.018 * S],
        [0, -0.068 * S, 0.074 * S],
        [0, 0.012 * S, 0.082 * S],
        [0, 0.078 * S, 0.062 * S]
    ], 0.0085 * S, 12, 8, { profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0] });
    const guardLoop = markNamedPart(makeMesh('tool_trigger_guard', guardLoopGeo, matDark));
    animGroup.add(guardLoop);
    guardLoopGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, 0.028 * S], [0.016 * S, 0.024 * S], [0.022 * S, -0.018 * S],
        [0.006 * S, -0.022 * S], [-0.004 * S, 0.004 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);
    const triggerMesh = markNamedPart(makeMesh('tool_arc_trigger', triggerGeo, matBrass));
    triggerMesh.position.set(0, 0.036 * S, 0.044 * S);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Main Waterproof Receiver Housing & Recessed Side Bays
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, 3, 2.55), 0.10);
    const bodyMesh = markNamedPart(makeMesh('tool_receiver_body', bodyGeo, matHousing));
    bodyMesh.position.set(0, L.bodyY, L.bodyZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const collarBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, 0.046 * S, 0.11 * S, 0.010 * S, 2, 2.4));
    const collarBridge = makeMesh('tool_grip_collar', collarBridgeGeo, matDark);
    collarBridge.position.set(0, 0.068 * S, 0.006 * S);
    animGroup.add(collarBridge);
    collarBridgeGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.016 * S, 0.072 * S, 0.145 * S, 0.011 * S, 0.009 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x', omitBack: false
        }), 0.10);
        const bayMesh = makeMesh(`tool_side_bay_${sideTag}`, bayGeo, matDark);
        bayMesh.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.bodyY - 0.004 * S, L.bodyZ - 0.008 * S);
        animGroup.add(bayMesh);
        bayGeo.dispose();
    }

    // 3. Rear Pressure Bulkhead & Battery Pack (Detailed Back-3/4 View)
    const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, L.bodyH * 0.84, 0.088 * S, 0.018 * S, 2, 2.45), 0.10);
    const rearPack = markNamedPart(makeMesh('tool_rear_battery', rearPackGeo, matDark));
    rearPack.position.set(0, L.bodyY - 0.004 * S, L.rearPackZ);
    animGroup.add(rearPack);
    rearPackGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, L.bodyH * 0.90, 0.028 * S, 0.010 * S, 2, 2.4));
    const rearBumper = makeMesh('tool_rear_bumper', bumperGeo, matRubber);
    rearBumper.position.set(0, L.bodyY - 0.004 * S, L.rearPackZ - 0.040 * S);
    animGroup.add(rearBumper);
    bumperGeo.dispose();

    const rearDialGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const rearDial = makeMesh('tool_rear_valve_cap', rearDialGeo, matBrass);
    rearDial.rotation.x = -Math.PI * 0.5;
    rearDial.position.set(0, L.bodyY - 0.004 * S, L.rearPackZ - 0.052 * S);
    animGroup.add(rearDial);
    rearDialGeo.dispose();

    const chargeLedGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const chargeLed = makeMesh('tool_rear_status_led', chargeLedGeo, matArc, false);
    chargeLed.position.set(0.032 * S, L.bodyY + 0.028 * S, L.rearPackZ - 0.053 * S);
    animGroup.add(chargeLed);
    chargeLedGeo.dispose();

    // 4. Top Utility Rail & Underwater Telemetry Screen (Detailed Top-Down View)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.195 * S, 0.007 * S, 2, 2.4));
    const topRail = markNamedPart(makeMesh('tool_top_rail', railGeo, matDark));
    topRail.position.set(0, L.bodyY + L.bodyH * 0.5 + 0.008 * S, L.bodyZ - 0.005 * S);
    animGroup.add(topRail);
    railGeo.dispose();

    const screenBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.012 * S, 0.088 * S, 0.004 * S, 2, 2.3));
    const screenBezel = makeMesh('tool_screen_bezel', screenBezelGeo, matMetal);
    screenBezel.position.set(0, L.railTopY + 0.002 * S, L.bodyZ - 0.042 * S);
    animGroup.add(screenBezel);
    screenBezelGeo.dispose();

    const lcdMat = makeCanvasDecal('mat_arc_lcd', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ARC 240V', w * 0.5, h * 0.38, w - 32);
        ctx2d.fillStyle = '#E8F7FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('DEPTH 42M', w * 0.5, h * 0.62, w - 32);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#2A3F52';
            ctx2d.fillRect(26 + i * 34, h * 0.74, 24, 24);
        }
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('tool_telemetry_screen', screenBezel, lcdMat, [0.052 * S, 0.074 * S], {
        face: '+y', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    // 5. Dorsal Plasma Energy Core Chamber (core_pivot)
    const chamberZ = L.bodyZ + 0.056 * S;
    const chamberY = L.bodyY + L.bodyH * 0.48 + 0.012 * S;
    const chamberGlassGeo = makeLatheProfile([
        [0, -0.042 * S], [0.028 * S, -0.038 * S], [0.032 * S, -0.018 * S],
        [0.032 * S, 0.018 * S], [0.028 * S, 0.038 * S], [0, 0.042 * S]
    ], 14);
    const chamberGlass = markNamedPart(makeMesh('tool_core_viewport', chamberGlassGeo, matGlass, false));
    chamberGlass.rotation.x = Math.PI * 0.5;
    chamberGlass.position.set(0, chamberY, chamberZ);
    animGroup.add(chamberGlass);
    chamberGlassGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(`tool_core_cage_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.036 * S, chamberY + 0.014 * S, chamberZ - 0.046 * S],
            [sx * 0.036 * S, chamberY + 0.014 * S, chamberZ + 0.046 * S],
            0.0055 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, chamberY, chamberZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
    coreGemGeo.scale(0.85, 0.85, 1.45);
    corePivot.add(makeMesh('tool_plasma_core', coreGemGeo, matArc, false));
    coreGemGeo.dispose();

    // 6. Under-Barrel Pressurized Inert-Gas Canister
    const tankGeo = makeLatheProfile([
        [0, -L.tankLen * 0.5],
        [L.rTank * 0.72, -L.tankLen * 0.46],
        [L.rTank, -L.tankLen * 0.34],
        [L.rTank, L.tankLen * 0.32],
        [L.rTank * 0.76, L.tankLen * 0.44],
        [L.rTank * 0.42, L.tankLen * 0.48],
        [0, L.tankLen * 0.5]
    ], 16);
    const tankMesh = markNamedPart(makeMesh('tool_gas_canister', tankGeo, matTank));
    tankMesh.rotation.x = Math.PI * 0.5;
    tankMesh.position.set(0, L.tankY, L.tankZ);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const clampRingGeo = new THREE.TorusGeometry(L.rTank * 1.06, 0.0065 * S, 8, 16);
    for (const [idx, cz] of [L.tankZ - 0.042 * S, L.tankZ + 0.042 * S].entries()) {
        const ring = makeMesh(`tool_tank_clamp_${idx}`, clampRingGeo, matBrass);
        ring.position.set(0, L.tankY, cz);
        animGroup.add(ring);
        makeStrutBetween(`tool_tank_brace_${idx}`, [0, L.tankY + L.rTank * 0.75, cz], [0, L.bodyY - L.bodyH * 0.42, cz],
            0.011 * S, matDark, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    }
    clampRingGeo.dispose();

    // 7. Prismatic Recoil / Arc-Ignition Shroud (recoil_slide_pivot, strictly -Z)
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.slideOriginZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.032 * S, 0] }, slideAxis: [0, 0, 1]
    }));
    const shroudLen = L.barrelLen * 0.48;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.086 * S, shroudLen, 0.016 * S, 2, 2.5), 0.12);
    const shroudMesh = markNamedPart(makeMesh('tool_arc_shroud', shroudGeo, matMetal));
    shroudMesh.position.set(0, 0, shroudLen * 0.44);
    slidePivot.add(shroudMesh);
    shroudGeo.dispose();

    for (const sx of [-1, 1]) {
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, shroudLen * 0.86, 0.004 * S, 2, 2.3));
        const fin = makeMesh(`tool_shroud_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matHousing);
        fin.position.set(sx * 0.046 * S, 0.006 * S, shroudLen * 0.44);
        slidePivot.add(fin);
        finGeo.dispose();
    }

    // 8. Ceramic Emitter Lance, Copper Induction Coils & Tri-Prong Arc Electrodes (Zero-Obstruction +Z Bore)
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.35, 0],
        [L.rBarrel * 1.25, L.barrelLen * 0.25],
        [L.rBarrel * 1.02, L.barrelLen * 0.52],
        [L.rBarrel * 0.86, L.barrelLen * 0.84],
        [L.rBarrel * 1.10, L.barrelLen * 0.90],
        [L.rBarrel * 0.96, L.barrelLen],
        [0, L.barrelLen]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('tool_emitter_barrel', barrelGeo, matDark));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rBarrel * 1.12, 0.0065 * S, 8, 16);
    for (let i = 0; i < 3; i++) {
        const coilZ = L.barrelStartZ + L.barrelLen * (0.56 + i * 0.115);
        const coil = makeMesh(`tool_induction_coil_${i}`, coilGeo, matBrass);
        coil.position.set(0, L.barrelY, coilZ);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    const muzzleTipGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const prongBaseZ = L.barrelStartZ + L.barrelLen * 0.86;
    const prongTipZ = L.barrelStartZ + L.barrelLen + 0.004 * S;
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        const rBase = L.rBarrel * 1.12;
        const rTip = L.rBarrel * 1.32;
        const pA = [Math.cos(ang) * rBase, L.barrelY + Math.sin(ang) * rBase, prongBaseZ];
        const pB = [Math.cos(ang) * rTip, L.barrelY + Math.sin(ang) * rTip, prongTipZ];
        makeStrutBetween(`tool_arc_prong_${i}`, pA, pB, [0.0075 * S, 0.005 * S], matMetal, {
            embedA: 0.014 * S, embedB: 0.0, radialSeg: 8, parent: animGroup
        });
        const tipGlow = makeMesh(`tool_prong_tip_${i}`, muzzleTipGeo, matArc, false);
        tipGlow.position.set(pB[0], pB[1], pB[2]);
        animGroup.add(tipGlow);
    }
    muzzleTipGeo.dispose();

    // 9. Structure Knob A: Curved Polycarbonate Welding Blast Shield
    if (L.hasArcShield) {
        const shieldZ = L.barrelStartZ + L.barrelLen * 0.68;
        const shieldGeo = makeCurvedPatch(0.145 * S, 0.115 * S, 0.008 * S, 3.2, 1.4, { segX: 10, segY: 6, oval: 0.82 });
        const shieldMesh = markNamedPart(makeMesh('tool_arc_blast_shield', shieldGeo, matGlass, false));
        shieldMesh.position.set(0, L.barrelY + 0.044 * S, shieldZ);
        shieldMesh.rotation.x = -0.34;
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        const rimGeo = makeRoundedBox(0.132 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const rimMesh = makeMesh('tool_shield_top_trim', rimGeo, matHousing);
        rimMesh.position.set(0, L.barrelY + 0.095 * S, shieldZ - 0.022 * S);
        rimMesh.rotation.x = -0.34;
        animGroup.add(rimMesh);
        rimGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(`tool_shield_arm_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.028 * S, L.barrelY + 0.014 * S, shieldZ - 0.036 * S],
                [sx * 0.052 * S, L.barrelY + 0.056 * S, shieldZ - 0.008 * S],
                0.006 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });
        }
    }

    // 10. Structure Knob B: Asymmetric Side Pressure Manifold, Dial Gauge & Braided Hose
    if (L.hasSideGauge) {
        const gx = L.bodyW * 0.5 + 0.022 * S;
        const gy = L.bodyY + 0.008 * S;
        const gz = L.bodyZ + 0.048 * S;

        const maniGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.052 * S, 0.008 * S, 2, 2.4));
        const maniMesh = markNamedPart(makeMesh('tool_side_manifold', maniGeo, matBrass));
        maniMesh.position.set(gx - 0.010 * S, gy - 0.014 * S, gz);
        animGroup.add(maniMesh);
        maniGeo.dispose();

        const gaugeGeo = makeLatheProfile([
            [0, 0], [L.rGauge * 0.92, 0], [L.rGauge, 0.008 * S],
            [L.rGauge, 0.022 * S], [L.rGauge * 0.88, 0.026 * S], [0, 0.026 * S]
        ], 16);
        const gaugeMesh = markNamedPart(makeMesh('tool_pressure_gauge', gaugeGeo, matMetal));
        gaugeMesh.rotation.z = -Math.PI * 0.5;
        gaugeMesh.position.set(gx - 0.002 * S, gy + 0.010 * S, gz);
        animGroup.add(gaugeMesh);
        gaugeGeo.dispose();

        const dialMat = makeCanvasDecal('mat_arc_gauge_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const r = w * 0.44;
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#242B34';
            ctx2d.lineWidth = 10;
            ctx2d.stroke();
            for (let i = 0; i <= 8; i++) {
                const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
                ctx2d.strokeStyle = i >= 6 ? '#D9383A' : '#242B34';
                ctx2d.lineWidth = 6;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
                ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#E84A24';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + r * 0.48, cy - r * 0.44);
            ctx2d.stroke();
            ctx2d.fillStyle = '#242B34';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', cx, cy + r * 0.56, r * 1.1);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.08 });
        mountSurfaceDecal('tool_gauge_dial_face', gaugeMesh, dialMat, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });

        const hoseGeo = makeTaperedTube([
            [0.018 * S, L.tankY, L.tankZ - 0.025 * S],
            [gx + 0.014 * S, L.tankY + 0.016 * S, L.tankZ - 0.032 * S],
            [gx + 0.012 * S, gy - 0.028 * S, gz - 0.010 * S],
            [gx - 0.012 * S, gy - 0.016 * S, gz]
        ], 0.009 * S, 14, 8, { profile: 'round' });
        const hoseMesh = markNamedPart(makeMesh('tool_pressure_hose', hoseGeo, matRubber));
        animGroup.add(hoseMesh);
        hoseGeo.dispose();
    }

    // 11. Chunky Vinyl Rivets & Skinned Diving Wrist Lanyard
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`tool_body_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.bodyW * 0.50), L.bodyY + 0.040 * S, L.bodyZ + sz * 0.092 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
    const lanyardRing = makeMesh('tool_pommel_ring', ringGeo, matBrass);
    lanyardRing.position.set(0, -0.106 * S, -0.024 * S);
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -0.112 * S, -0.024 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('tool_diving_lanyard', [
        [0, 0, 0],
        [0.006 * S, -0.062 * S, -0.012 * S],
        [0.010 * S, -0.128 * S, -0.020 * S]
    ], [0.011 * S, 0.013 * S, 0.007 * S], matRubber, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.35
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 12. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.tankY - L.rTank * 0.55, L.tankZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.006 * S, L.railCenterZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([bodyMesh, barrelMesh, tankMesh, rearPack], { name: 'col_tool_chassis', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([gripMesh, pommelCap], { name: 'col_tool_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}