// Asset: tactical_grappling_claw | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Tactical Grappling Claw Launcher with Winch Spool, Recoil Slide & 4 Articulated Talons

export const meta = {
    id: 'tactical_grappling_claw',
    name: 'Tactical Grappling Claw',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'grappling_tool', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'tactical', 'grappling', 'claw', 'launcher', 'scifi', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        clawSpread: { type: 'number', group: 'proportion', default: 0.38, min: 0.12, max: 0.72, step: 0.06 },
        hasTacticalOptic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Grapple Launcher', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.36, clawSpread: 0.38, hasTacticalOptic: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Breach Claw', values: { rarity: 'rare', accentColor: '', barrelLength: 0.28, clawSpread: 0.16, hasTacticalOptic: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Grappler', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.46, clawSpread: 0.64, hasTacticalOptic: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Recon Grappler', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.38, clawSpread: 0.44, hasTacticalOptic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Spread Anchor', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.32, clawSpread: 0.70, hasTacticalOptic: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['tactical_recon_helmet', 'kinetic_breach_shield', 'tactical_cable_pack', 'grappling_anchor_dart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeCogPoints, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.28, 0.46, 0.36);
    const clawSpread = clamp(options.clawSpread, 0.12, 0.72, 0.38);
    const hasTacticalOptic = options.hasTacticalOptic !== undefined ? Boolean(options.hasTacticalOptic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, clawSpread, hasTacticalOptic, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { chassis: '#3E4856', steel: '#B4C2D2', polymer: '#2A3038', brass: '#C89B46', grip: '#252930', glow: '#00E5FF' },
        epic: { chassis: '#2D3244', steel: '#A8B6CC', polymer: '#212430', brass: '#9E78D4', grip: '#24222C', glow: '#A371F7' },
        legendary: { chassis: '#3B483E', steel: '#C8D4E0', polymer: '#2B3036', brass: '#E2A83B', grip: '#3C2F26', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.175 * S,
        rGrip: 0.023 * S,
        recvW: 0.106 * S,
        recvH: 0.118 * S,
        recvLen: 0.295 * S,
        recvY: 0.132 * S,
        recvCenterZ: 0.055 * S,
        rearZ: -0.095 * S,
        recvFrontZ: 0.202 * S,
        barrelLen: barrelLength * S,
        barrelY: 0.146 * S,
        rBarrel: 0.028 * S,
        shroudLen: barrelLength * 0.72 * S,
        collarZ: 0.202 * S + barrelLength * 0.74 * S,
        rCollar: 0.058 * S,
        clawLen: 0.168 * S,
        winchY: 0.042 * S,
        winchZ: 0.148 * S,
        rSpool: 0.046 * S,
        foregripY: 0.026 * S,
        foregripZ: 0.202 * S + barrelLength * 0.42 * S,
        railTopY: 0.214 * S,
        railCenterZ: 0.068 * S,
        coreY: 0.184 * S,
        coreZ: 0.132 * S,
        recoilStroke: 0.052 * S,
        rCanister: 0.026 * S,
        canisterLen: 0.148 * S,
        spreadRad: 0.12 + clawSpread * 0.62,
        muzzleFxZ: 0.202 * S + barrelLength * 0.74 * S + 0.188 * S
    });

    const matChassis = makeMat('mat_claw_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.36, metalness: 0.40, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_claw_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_claw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPolymer = makeMat('mat_claw_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.64, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_claw_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matLens = makeMat('mat_claw_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matCore = makeMat('mat_claw_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_claw_chassis) matByName.mat_claw_chassis.color.set(p.chassis);
        if (matByName.mat_claw_steel) matByName.mat_claw_steel.color.set(p.steel);
        if (matByName.mat_claw_brass) matByName.mat_claw_brass.color.set(p.brass);
        if (matByName.mat_claw_polymer) matByName.mat_claw_polymer.color.set(p.polymer);
        if (matByName.mat_claw_grip) matByName.mat_claw_grip.color.set(p.grip);
        if (matByName.mat_claw_core) {
            matByName.mat_claw_core.color.set(g);
            setDayEmissive(matByName.mat_claw_core, g, 0.38);
            setNightEmissive(matByName.mat_claw_core, g, 1.55);
        }
    });

    // Layer 4 Base: Ergonomic Knurled Tactical Grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matSteel, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'tactical_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const triggerGuardGeo = makeBeveledExtrude([
        [0.010 * S, 0.088 * S], [0.095 * S, 0.088 * S], [0.095 * S, 0.022 * S],
        [0.015 * S, 0.008 * S], [0.015 * S, 0.024 * S], [0.078 * S, 0.036 * S],
        [0.078 * S, 0.072 * S], [0.010 * S, 0.072 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 });
    const triggerGuard = markNamedPart(makeMesh('claw_trigger_guard', triggerGuardGeo, matPolymer));
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerShoeGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const triggerShoe = makeMesh('claw_trigger_shoe', triggerShoeGeo, matBrass);
    triggerShoe.position.set(0, 0.056 * S, 0.048 * S);
    triggerShoe.rotation.x = 0.28;
    animGroup.add(triggerShoe);
    triggerShoeGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const lanyardRing = makeMesh('claw_lanyard_ring', lanyardGeo, matSteel);
    lanyardRing.position.set(0, gripRes.pommelBottomY - 0.008 * S, -0.010 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    lanyardGeo.dispose();

    // Layer 1 & 2: Armored Lower & Upper Tactical Receiver
    const lowerRecvGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.90, L.recvH * 0.56, L.recvLen * 0.96, 0.014 * S, 2, 2.5), 0.12);
    const lowerRecv = markNamedPart(makeMesh('claw_lower_receiver', lowerRecvGeo, matPolymer));
    lowerRecv.position.set(0, L.recvY - 0.028 * S, L.recvCenterZ);
    animGroup.add(lowerRecv);
    lowerRecvGeo.dispose();

    const upperRecvGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.rearZ, L.recvY - 0.008 * S],
        [L.recvFrontZ + 0.018 * S, L.recvY - 0.008 * S],
        [L.recvFrontZ + 0.008 * S, L.recvY + 0.058 * S],
        [L.rearZ + 0.022 * S, L.recvY + 0.064 * S],
        [L.rearZ - 0.006 * S, L.recvY + 0.032 * S]
    ], L.recvW, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const upperRecv = markNamedPart(makeMesh('claw_upper_receiver', upperRecvGeo, matChassis));
    animGroup.add(upperRecv);
    upperRecvGeo.dispose();

    // Recessed Side Cooling Bays (+X and -X)
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.018 * S, 0.044 * S, 0.118 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`recv_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matSteel);
        vent.position.set(sx * (L.recvW * 0.50 + 0.004 * S), L.recvY + 0.022 * S, L.recvCenterZ + 0.015 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Rear Buffer Cap + Round Pressure Gauge (Back-3/4 Polish)
    const bufferGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.042 * S, 0.012 * S], [0.042 * S, 0.032 * S], [0.034 * S, 0.040 * S], [0, 0.040 * S]
    ], 16);
    const bufferCap = markNamedPart(makeMesh('claw_rear_buffer', bufferGeo, matSteel));
    bufferCap.rotation.x = -Math.PI * 0.5;
    bufferCap.position.set(0, L.recvY + 0.018 * S, L.rearZ + 0.006 * S);
    animGroup.add(bufferCap);
    bufferGeo.dispose();

    const gaugeMat = makeCanvasDecal('mat_claw_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.8, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.6);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('claw_rear_gauge_decal', bufferCap, gaugeMat, [0.056 * S, 0.056 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side Tactical Serial & Telemetry Decal (+X outer receiver plate)
    const sideDecalMat = makeCanvasDecal('mat_claw_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.polymer;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(26, 30, 16, h - 60);
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('MK-IV CLAW', 64, 104, w - 92);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('WINCH 450KG · LOCKED', 64, 168, w - 92);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(64 + i * 56, 196, 40, 22);
        }
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.24 });
    mountSurfaceDecal('claw_side_telemetry_decal', lowerRecv, sideDecalMat, [0.145 * S, 0.052 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.015 * S, 0], parent: animGroup
    });

    // Articulated Recoil Slide Pivot (Prismatic Slide backward -Z)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.recvY + 0.056 * S, L.recvCenterZ - 0.018 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.78, 0.036 * S, 0.148 * S, 0.008 * S, 2, 2.5), 0.14);
    recoilSlidePivot.add(makeMesh('claw_breech_slide', slideBodyGeo, matSteel));
    slideBodyGeo.dispose();

    const chargeHandleGeo = makeRoundedBox(0.038 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const chargeHandle = makeMesh('claw_charging_handle', chargeHandleGeo, matBrass);
    chargeHandle.position.set(L.recvW * 0.44, 0, -0.038 * S);
    recoilSlidePivot.add(chargeHandle);
    chargeHandleGeo.dispose();

    // Top Picatinny Rail + Cleats (Top-Down Polish)
    const railBaseGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.185 * S, 0.004 * S, 2, 2.4);
    const railBase = markNamedPart(makeMesh('claw_top_rail', railBaseGeo, matPolymer));
    railBase.position.set(0, L.railTopY - 0.012 * S, L.railCenterZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const cleatGeo = makeRoundedBox(0.048 * S, 0.010 * S, 0.018 * S, 0.003 * S, 2, 2.3);
    for (let i = 0; i < 5; i++) {
        const cleat = makeMesh(`rail_cleat_${i + 1}`, cleatGeo, matSteel);
        cleat.position.set(0, L.railTopY - 0.004 * S, L.railCenterZ - 0.068 * S + i * 0.034 * S);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // Energy Core Pivot (Power Capacitor inside armored cradle)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.14);
    corePivot.add(makeMesh('claw_energy_core', coreGeo, matCore, false));
    coreGeo.dispose();

    // Asymmetric Right-Side (-X) High-Pressure Pneumatic Launch Canister + Hose
    const canisterGeo = makeLatheProfile([
        [0, 0], [L.rCanister * 0.72, 0], [L.rCanister, 0.014 * S],
        [L.rCanister, L.canisterLen - 0.022 * S], [L.rCanister * 0.56, L.canisterLen - 0.008 * S],
        [L.rCanister * 0.56, L.canisterLen], [0, L.canisterLen]
    ], 14);
    const canister = markNamedPart(makeMesh('claw_pressure_canister', canisterGeo, matBrass));
    canister.rotation.x = Math.PI * 0.5;
    canister.position.set(-(L.recvW * 0.54 + L.rCanister * 0.65), L.recvY - 0.016 * S, L.recvCenterZ - 0.055 * S);
    animGroup.add(canister);
    canisterGeo.dispose();

    for (const zClamp of [L.recvCenterZ - 0.018 * S, L.recvCenterZ + 0.048 * S]) {
        const clampBar = makeStrutBetween(`canister_clamp_${zClamp > L.recvCenterZ ? 'f' : 'r'}`,
            [-L.recvW * 0.42, L.recvY - 0.016 * S, zClamp],
            [-(L.recvW * 0.54 + L.rCanister * 0.65), L.recvY - 0.016 * S, zClamp],
            0.010 * S, matPolymer, { embed: 0.012 * S, parent: animGroup });
        markNamedPart(clampBar);
    }

    const hoseGeo = makeTaperedTube([
        [-(L.recvW * 0.54 + L.rCanister * 0.65), L.recvY - 0.016 * S, L.recvCenterZ + 0.092 * S],
        [-(L.recvW * 0.58 + L.rCanister * 0.45), L.recvY - 0.012 * S, L.recvFrontZ - 0.020 * S],
        [-L.recvW * 0.36, L.barrelY - 0.018 * S, L.recvFrontZ + 0.028 * S]
    ], 0.008 * S, 12, 8);
    animGroup.add(makeMesh('claw_pressure_hose', hoseGeo, matGrip));
    hoseGeo.dispose();

    // Layer 3: Motorized Underbarrel Cable Winch Drum + Drive Gear
    for (const sx of [-1, 1]) {
        const yoke = makeStrutBetween(`winch_yoke_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.042 * S, L.recvY - 0.036 * S, L.winchZ - 0.010 * S],
            [sx * 0.050 * S, L.winchY, L.winchZ],
            0.012 * S, matChassis, { embed: 0.016 * S, parent: animGroup });
        markNamedPart(yoke);
    }

    const winchSpoolPivot = markNamedPart(mountPivotAtLocal('winch_spool_pivot', animGroup, [0, L.winchY, L.winchZ], {
        role: 'rotary_spool', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const spoolGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rSpool, -0.042 * S], [L.rSpool, -0.032 * S],
        [L.rSpool * 0.72, -0.030 * S], [L.rSpool * 0.78, -0.018 * S],
        [L.rSpool * 0.74, 0], [L.rSpool * 0.78, 0.018 * S],
        [L.rSpool * 0.72, 0.030 * S], [L.rSpool, 0.032 * S],
        [L.rSpool, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const spoolMesh = makeMesh('claw_winch_spool', spoolGeo, matSteel);
    spoolMesh.rotation.z = Math.PI * 0.5;
    winchSpoolPivot.add(spoolMesh);
    spoolGeo.dispose();

    const cableWrapGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rSpool * 0.80, -0.028 * S], [L.rSpool * 0.84, -0.014 * S],
        [L.rSpool * 0.80, 0], [L.rSpool * 0.84, 0.014 * S],
        [L.rSpool * 0.80, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const cableWrap = makeMesh('claw_winch_cable', cableWrapGeo, matGrip);
    cableWrap.rotation.z = Math.PI * 0.5;
    winchSpoolPivot.add(cableWrap);
    cableWrapGeo.dispose();

    const gearPts = makeCogPoints(12, L.rSpool * 0.78, L.rSpool * 0.58, 0.45);
    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }), 0.12);
    const gearMesh = makeMesh('claw_winch_gear', gearGeo, matBrass);
    gearMesh.position.set(0.048 * S, 0, 0);
    winchSpoolPivot.add(gearMesh);
    gearGeo.dispose();

    // Forward Launch Barrel, Vented Shroud, Foregrip & Heavy Muzzle Collar
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.15, 0], [L.rBarrel * 1.15, 0.04 * S],
        [L.rBarrel, 0.05 * S], [L.rBarrel, L.barrelLen - 0.025 * S],
        [L.rBarrel * 1.22, L.barrelLen - 0.018 * S], [L.rBarrel * 1.22, L.barrelLen], [0, L.barrelLen]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('claw_launch_barrel', barrelGeo, matSteel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.recvFrontZ - 0.02 * S);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.088 * S, L.shroudLen, 0.014 * S, 2, 2.5), 0.12);
    const shroudMesh = markNamedPart(makeMesh('claw_barrel_shroud', shroudGeo, matChassis));
    shroudMesh.position.set(0, L.barrelY - 0.008 * S, L.recvFrontZ + L.shroudLen * 0.48);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    const foregripGeo = makeRoundedBox(0.044 * S, 0.082 * S, 0.048 * S, 0.012 * S, 2, 2.4);
    const foregrip = markNamedPart(makeMesh('claw_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.foregripY + 0.036 * S, L.foregripZ);
    foregrip.rotation.x = -0.16;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        collarPts.push([Math.cos(a) * L.rCollar * 1.12, Math.sin(a) * L.rCollar * 1.12]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, 0.056 * S, 0.009 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const collarMesh = markNamedPart(makeMesh('claw_muzzle_collar', collarGeo, matPolymer));
    collarMesh.position.set(0, L.barrelY, L.collarZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 4 Articulated Grappling Claw Talons (Zeroed Pivots, Cardinal X/Y Hinge Axes, Clear +Z Bore Corridor)
    const talonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.014 * S],
        [0.038 * S, -0.012 * S],
        [L.clawLen * 0.62, 0.018 * S],
        [L.clawLen * 0.86, 0.006 * S],
        [L.clawLen, -0.018 * S],
        [L.clawLen * 0.82, -0.022 * S],
        [L.clawLen * 0.72, -0.008 * S],
        [L.clawLen * 0.56, 0.044 * S],
        [0.028 * S, 0.030 * S],
        [-0.016 * S, 0.018 * S]
    ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
    const knuckleGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.032 * S, 8);

    const CLAW_SPECS = [
        { name: 'claw_top_pivot', pos: [0, L.barrelY + L.rCollar, L.collarZ], axes: ['x'], limits: { x: [-58, 8] }, offsetRot: [-L.spreadRad, 0, 0], meshRotZ: 0 },
        { name: 'claw_bot_pivot', pos: [0, L.barrelY - L.rCollar, L.collarZ], axes: ['x'], limits: { x: [-8, 58] }, offsetRot: [L.spreadRad, 0, 0], meshRotZ: Math.PI },
        { name: 'claw_l_pivot', pos: [L.rCollar, L.barrelY, L.collarZ], axes: ['y'], limits: { y: [-8, 58] }, offsetRot: [0, L.spreadRad, 0], meshRotZ: -Math.PI * 0.5 },
        { name: 'claw_r_pivot', pos: [-L.rCollar, L.barrelY, L.collarZ], axes: ['y'], limits: { y: [-58, 8] }, offsetRot: [0, -L.spreadRad, 0], meshRotZ: Math.PI * 0.5 }
    ];

    for (const spec of CLAW_SPECS) {
        const knk = makeMesh(`${spec.name}_knuckle`, knuckleGeo, matBrass);
        knk.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        animGroup.add(knk);

        const cPivot = markNamedPart(mountPivotAtLocal(spec.name, animGroup, spec.pos, {
            role: 'claw_hinge', order: 'XYZ', axes: spec.axes, limitsDeg: spec.limits
        }));
        const cOffset = makeOffsetGroup(cPivot, `${spec.name}_offset`, { rot: spec.offsetRot });
        const talonMesh = makeMesh(`${spec.name}_talon`, talonGeo, matSteel);
        talonMesh.rotation.z = spec.meshRotZ;
        cOffset.add(talonMesh);

        const pinMesh = makeMesh(`${spec.name}_pin`, pinGeo, matBrass);
        pinMesh.rotation.z = spec.axes[0] === 'x' ? Math.PI * 0.5 : 0;
        cOffset.add(pinMesh);
    }
    talonGeo.dispose();
    knuckleGeo.dispose();
    pinGeo.dispose();

    // Optional Structure Knob: Top Holographic Rangefinder Optic + Laser Module
    if (hasTacticalOptic) {
        const opticGroup = markNamedPart(makeGroup('claw_tactical_optic'));
        opticGroup.position.set(0, L.railTopY + 0.002 * S, L.railCenterZ - 0.008 * S);

        const mountBaseGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.092 * S, 0.006 * S, 2, 2.4);
        const mountBase = makeMesh('optic_rail_mount', mountBaseGeo, matPolymer);
        mountBase.position.set(0, 0.010 * S, 0);
        opticGroup.add(mountBase);
        mountBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.030 * S, 0.016 * S], [0.030 * S, 0.016 * S],
            [0.028 * S, 0.068 * S], [0.016 * S, 0.076 * S],
            [-0.016 * S, 0.076 * S], [-0.028 * S, 0.068 * S]
        ], 0.076 * S, 0.006 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2,
            holes: [[[-0.019 * S, 0.028 * S], [0.019 * S, 0.028 * S], [0.018 * S, 0.062 * S], [-0.018 * S, 0.062 * S]]]
        }), 0.14);
        const hoodMesh = makeMesh('optic_hood', hoodGeo, matChassis);
        opticGroup.add(hoodMesh);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.034 * S, 0.030 * S, 0.006 * S, 0.002 * S, 1, 2.2);
        const lensMesh = makeMesh('optic_lens', lensGeo, matLens, false);
        lensMesh.position.set(0, 0.045 * S, 0.018 * S);
        opticGroup.add(lensMesh);
        lensGeo.dispose();

        const dialGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const dialMesh = makeMesh('optic_elevation_dial', dialGeo, matBrass);
        dialMesh.position.set(0, 0.074 * S, -0.006 * S);
        opticGroup.add(dialMesh);
        dialGeo.dispose();

        const laserPodGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.064 * S, 0.006 * S, 2, 2.4);
        const laserPod = makeMesh('optic_laser_pod', laserPodGeo, matSteel);
        laserPod.position.set(0.036 * S, 0.038 * S, 0.008 * S);
        opticGroup.add(laserPod);
        laserPodGeo.dispose();

        const laserEmitGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        const laserEmit = makeMesh('optic_laser_emitter', laserEmitGeo, matCore, false);
        laserEmit.position.set(0.036 * S, 0.038 * S, 0.040 * S);
        opticGroup.add(laserEmit);
        laserEmitGeo.dispose();

        animGroup.add(opticGroup);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY + 0.016 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleFxZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.004 * S, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([lowerRecv, upperRecv, shroudMesh, collarMesh], {
        name: 'col_claw_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([gripRes.group, triggerGuard], {
        name: 'col_claw_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}