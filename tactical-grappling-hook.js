// Asset: tactical_grappling_hook | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tactical_grappling_hook',
    name: 'Tactical Grappling Hook',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'tactical_traversal', 'winch_mechanism', 'energy_core'],
    sceneTags: ['weapon', 'gadget', 'grappling_hook', 'tactical', 'scifi', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.02 },
        prongCount: { type: 'select', group: 'structure', default: '3', options: ['3', '4'] },
        hasLaserSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Grapnel', values: { rarity: 'epic', accentColor: '', barrelLength: 0.36, prongCount: '3', hasLaserSight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Breach Hook', values: { rarity: 'rare', accentColor: '', barrelLength: 0.26, prongCount: '3', hasLaserSight: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Launcher', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, prongCount: '4', hasLaserSight: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Recon Grapnel', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.40, prongCount: '3', hasLaserSight: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quad-Claw Striker', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.32, prongCount: '4', hasLaserSight: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_zipline_pulley', 'spec_ops_utility_belt', 'tactical_breach_shield', 'recon_visor_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.26, 0.48, 0.36);
    const prongCountStr = pick(String(options.prongCount ?? '3'), ['3', '4'], '3');
    const prongCount = Number(prongCountStr);
    const hasLaserSight = options.hasLaserSight !== undefined ? Boolean(options.hasLaserSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, prongCount: prongCountStr, hasLaserSight, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        rare: { body: '#4B5563', steel: '#B8C4D0', trim: '#6B7A8F', core: '#2A3038', grip: '#32373F', glow: '#2F81F7' },
        epic: { body: '#374151', steel: '#C2CEDB', trim: '#3B8C5A', core: '#232830', grip: '#2C3036', glow: '#00E5FF' },
        legendary: { body: '#343A46', steel: '#DCE4EC', trim: '#D4A24C', core: '#252932', grip: '#4A3426', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelL = barrelLength * S;
    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.025 * S,
        barrelY: 0.145 * S,
        recW: 0.112 * S,
        recH: 0.118 * S,
        recRearZ: -0.145 * S,
        recFrontZ: 0.225 * S,
        recLen: 0.370 * S,
        recCenterZ: 0.040 * S,
        railTopY: 0.220 * S,
        winchZ: 0.165 * S,
        winchY: 0.038 * S,
        rSpool: 0.056 * S,
        spoolW: 0.092 * S,
        barrelStartZ: 0.205 * S,
        barrelL,
        barrelEndZ: 0.205 * S + barrelL,
        rBarrel: 0.036 * S,
        rHub: 0.044 * S,
        hubLen: 0.115 * S,
        collarZ: 0.205 * S + barrelL + 0.026 * S,
        muzzleZ: 0.205 * S + barrelL + 0.128 * S,
        recoilStroke: 0.052 * S,
        rCanister: 0.024 * S,
        prongCount,
        hasLaserSight
    });

    const matBody = makeMat('mat_gh_body', 'primary_surface', {
        color: pal.body, roughness: 0.72, metalness: 0.06, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_gh_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_gh_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.84
    });
    const matCore = makeMat('mat_gh_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_gh_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCable = makeMat('mat_gh_cable', 'metal_hardware', {
        color: '#8D98A6', roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matGlass = makeMat('mat_gh_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_gh_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gh_body) matByName.mat_gh_body.color.set(p.body);
        if (matByName.mat_gh_steel) matByName.mat_gh_steel.color.set(p.steel);
        if (matByName.mat_gh_trim) matByName.mat_gh_trim.color.set(p.trim);
        if (matByName.mat_gh_core) matByName.mat_gh_core.color.set(p.core);
        if (matByName.mat_gh_grip) matByName.mat_gh_grip.color.set(p.grip);
        if (matByName.mat_gh_glow) {
            matByName.mat_gh_glow.color.set(g);
            setDayEmissive(matByName.mat_gh_glow, g, 0.35);
            setNightEmissive(matByName.mat_gh_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Tactical Pistol Grip (anchored strictly at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'grapnel_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, 0.092 * S, 0.012 * S, 2, 2.5));
    const gripBridge = makeMesh('grip_receiver_bridge', gripBridgeGeo, matCore);
    gripBridge.position.set(0, 0.092 * S, 0.006 * S);
    animGroup.add(gripBridge);
    gripBridgeGeo.dispose();

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, 0.095 * S], [0.105 * S, 0.095 * S], [0.102 * S, 0.025 * S],
        [0.022 * S, 0.016 * S], [0.022 * S, 0.032 * S], [0.086 * S, 0.038 * S],
        [0.088 * S, 0.082 * S], [0.015 * S, 0.082 * S]
    ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const tGuard = markNamedPart(makeMesh('trigger_guard', tGuardGeo, matCore));
    animGroup.add(tGuard);
    tGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.042 * S, 0.088 * S], [0.062 * S, 0.088 * S], [0.054 * S, 0.046 * S],
        [0.040 * S, 0.042 * S], [0.045 * S, 0.065 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const triggerBlade = markNamedPart(makeMesh('trigger_blade', triggerGeo, matTrim));
    animGroup.add(triggerBlade);
    triggerGeo.dispose();

    // 2. Primary Receiver Housing (Dark Core + Chunky Outer Shroud + Recessed Side Bays)
    const innerChassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, L.recH * 0.86, L.recLen * 0.94, 0.014 * S, 2, 2.5));
    const innerChassis = makeMesh('receiver_inner_core', innerChassisGeo, matCore);
    innerChassis.position.set(0, L.barrelY, L.recCenterZ);
    animGroup.add(innerChassis);
    innerChassisGeo.dispose();

    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.020 * S, { segments: 2, smoothness: 2.55, taper: 0.94 }));
    const receiver = markNamedPart(makeMesh('receiver_housing', receiverGeo, matBody));
    receiver.position.set(0, L.barrelY, L.recCenterZ);
    animGroup.add(receiver);
    receiverGeo.dispose();

    for (const sx of [-1, 1]) {
        const bayGeo = makeRecessedPanel(0.016 * S, 0.062 * S, 0.185 * S, 0.010 * S, 0.008 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x', omitBack: false
        });
        const bay = makeMesh(`receiver_side_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matCore);
        bay.position.set(sx * (L.recW * 0.5 + 0.004 * S), L.barrelY - 0.004 * S, 0.045 * S);
        animGroup.add(bay);
        bayGeo.dispose();

        const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, 0.255 * S, 0.005 * S, 2, 2.4));
        const trimBar = makeMesh(`receiver_cheek_trim_${sx > 0 ? 'l' : 'r'}`, trimBarGeo, matTrim);
        trimBar.position.set(sx * (L.recW * 0.5 + 0.005 * S), L.barrelY + 0.034 * S, 0.055 * S);
        animGroup.add(trimBar);
        trimBarGeo.dispose();
    }

    // Rear Tension Cap & Back-3/4 Pressure Gauge (strictly z < grip(0))
    const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S], [0.044 * S, -0.026 * S], [0.048 * S, -0.016 * S],
        [0.048 * S, 0.018 * S], [0.038 * S, 0.026 * S], [0, 0.026 * S]
    ], 16));
    const rearCap = markNamedPart(makeMesh('receiver_rear_cap', rearCapGeo, matSteel));
    rearCap.rotation.x = Math.PI * 0.5;
    rearCap.position.set(0, L.barrelY, L.recRearZ - 0.012 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const rearGaugeMat = makeCanvasDecal('mat_gh_rear_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.8, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E5EDF5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });
    mountSurfaceDecal('rear_pressure_gauge_decal', rearCap, rearGaugeMat, [0.064 * S, 0.064 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side Receiver Stencil Decal (Left +X)
    const stencilMat = makeCanvasDecal('mat_gh_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(16, 20, w - 32, 16);
        ctx2d.fillRect(16, h - 36, w - 32, 10);
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('GR-09 TAC', 26, h * 0.54, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 110, h * 0.34, 78, 36);
        ctx2d.fillStyle = '#CBD5E1';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('MAX LOAD 240KG', 26, h * 0.78, w - 60);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.40, nightUseAccent: true });
    mountSurfaceDecal('receiver_stencil_decal', receiver, stencilMat, [0.165 * S, 0.062 * S], {
        face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0.015 * S, 0.002 * S], parent: animGroup
    });

    // 3. Top Picatinny Rail, Capacitor Core Bay & Optional Laser Sight
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.285 * S, 0.005 * S, 2, 2.5));
    const railBase = markNamedPart(makeMesh('top_picatinny_rail', railBaseGeo, matCore));
    railBase.position.set(0, L.railTopY - 0.010 * S, 0.055 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.010 * S, 0.016 * S, 0.003 * S, 2, 2.3));
    for (let i = 0; i < 8; i++) {
        const lug = makeMesh(`rail_lug_${i + 1}`, lugGeo, matSteel);
        lug.position.set(0, L.railTopY + 0.002 * S, -0.068 * S + i * 0.034 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Energy Core Pivot (electromagnetic winch capacitor visible through upper shroud)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY + 0.048 * S, -0.095 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('capacitor_core_crystal', coreCrystalGeo, matGlow, false));
    coreCrystalGeo.dispose();

    const coreHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.038 * S, 0.068 * S, 0.008 * S, 2, 2.4));
    const coreGlass = makeMesh('capacitor_viewport_glass', coreHoodGeo, matGlass, false);
    coreGlass.position.set(0, L.barrelY + 0.048 * S, -0.095 * S);
    animGroup.add(coreGlass);
    coreHoodGeo.dispose();

    // Hero Asymmetry (Right -X): Pressurized CO2 Launch Canister
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.088 * S], [L.rCanister * 0.85, -0.088 * S], [L.rCanister, -0.072 * S],
        [L.rCanister, 0.068 * S], [L.rCanister * 0.55, 0.092 * S], [0, 0.096 * S]
    ], 14));
    const canister = markNamedPart(makeMesh('co2_pressure_canister', canGeo, matTrim));
    canister.rotation.x = Math.PI * 0.5;
    canister.position.set(-(L.recW * 0.5 + L.rCanister * 0.72), L.barrelY - 0.018 * S, 0.075 * S);
    animGroup.add(canister);
    canGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.056 * S, 0.020 * S, 0.005 * S, 2, 2.4));
    for (const cz of [0.025 * S, 0.125 * S]) {
        const clp = makeMesh(`canister_clamp_${cz > 0.08 * S ? 'f' : 'r'}`, clampGeo, matCore);
        clp.position.set(-(L.recW * 0.5 + 0.010 * S), L.barrelY - 0.018 * S, cz);
        animGroup.add(clp);
    }
    clampGeo.dispose();

    if (L.hasLaserSight) {
        const laserMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.082 * S, 0.007 * S, 2, 2.5));
        const laserPod = markNamedPart(makeMesh('tactical_laser_sight', laserMountGeo, matCore));
        laserPod.position.set(L.recW * 0.5 + 0.016 * S, L.barrelY + 0.044 * S, 0.145 * S);
        animGroup.add(laserPod);
        laserMountGeo.dispose();

        const lensRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [0.013 * S, -0.012 * S], [0.013 * S, 0.012 * S], [0, 0.012 * S]
        ], 12));
        const lensRim = makeMesh('laser_emitter_bezel', lensRimGeo, matSteel);
        lensRim.rotation.x = Math.PI * 0.5;
        lensRim.position.set(L.recW * 0.5 + 0.016 * S, L.barrelY + 0.044 * S, 0.188 * S);
        animGroup.add(lensRim);
        lensRimGeo.dispose();

        const diodeGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        const diode = makeMesh('laser_emitter_diode', diodeGeo, matGlow, false);
        diode.position.set(L.recW * 0.5 + 0.016 * S, L.barrelY + 0.044 * S, 0.196 * S);
        animGroup.add(diode);
        diodeGeo.dispose();
    }

    // 4. Underbarrel Motorized Winch Drum & Braided Cable Spool
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.062 * S, 0.068 * S], [0.068 * S, 0.068 * S], [0.056 * S, -0.032 * S],
        [0.022 * S, -0.064 * S], [-0.032 * S, -0.064 * S], [-0.058 * S, -0.028 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.13);
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`winch_bracket_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCore));
        cheek.position.set(sx * (L.spoolW * 0.5 + 0.012 * S), L.winchY + 0.010 * S, L.winchZ);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_spool_pivot', animGroup, [0, L.winchY, L.winchZ], {
        role: 'rotor_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 0, spinAxis: 'x' }
    }));

    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.spoolW * 0.52], [L.rSpool, -L.spoolW * 0.52], [L.rSpool, -L.spoolW * 0.38],
        [L.rSpool * 0.62, -L.spoolW * 0.36], [L.rSpool * 0.62, L.spoolW * 0.36],
        [L.rSpool, L.spoolW * 0.38], [L.rSpool, L.spoolW * 0.52], [0, L.spoolW * 0.52]
    ], 18));
    const drumMesh = makeMesh('winch_spool_drum', drumGeo, matSteel);
    drumMesh.rotation.z = -Math.PI * 0.5;
    winchPivot.add(drumMesh);
    drumGeo.dispose();

    const coilGeo = makeLatheProfile([
        [0, -L.spoolW * 0.35], [L.rSpool * 0.84, -L.spoolW * 0.35],
        [L.rSpool * 0.88, -L.spoolW * 0.24], [L.rSpool * 0.81, -L.spoolW * 0.14],
        [L.rSpool * 0.88, -L.spoolW * 0.04], [L.rSpool * 0.81, L.spoolW * 0.06],
        [L.rSpool * 0.88, L.spoolW * 0.16], [L.rSpool * 0.81, L.spoolW * 0.26],
        [L.rSpool * 0.86, L.spoolW * 0.35], [0, L.spoolW * 0.35]
    ], 18);
    const coilMesh = makeMesh('winch_cable_coils', coilGeo, matCable);
    coilMesh.rotation.z = -Math.PI * 0.5;
    winchPivot.add(coilMesh);
    coilGeo.dispose();

    // Left-Side Motorized Winch Drive Cap + Circular Torque Dial (Hero Asymmetry)
    const motorCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rSpool * 0.72, -0.018 * S], [L.rSpool * 0.72, 0.012 * S],
        [L.rSpool * 0.58, 0.020 * S], [0, 0.020 * S]
    ], 16));
    const motorCap = markNamedPart(makeMesh('winch_motor_housing', motorCapGeo, matTrim));
    motorCap.rotation.z = -Math.PI * 0.5;
    motorCap.position.set(L.spoolW * 0.5 + 0.028 * S, L.winchY, L.winchZ);
    animGroup.add(motorCap);
    motorCapGeo.dispose();

    const winchDialMat = makeCanvasDecal('mat_gh_winch_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        for (let a = 0; a < 8; a++) {
            const ang = (a / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.24, h * 0.5 + Math.sin(ang) * h * 0.24);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.36, h * 0.5 + Math.sin(ang) * h * 0.36);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });
    mountSurfaceDecal('winch_torque_dial_decal', motorCap, winchDialMat, [0.056 * S, 0.056 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Cable feed line from winch up into barrel shroud
    const feedLineGeo = makeTaperedTube([
        [0, L.winchY + L.rSpool * 0.70, L.winchZ + 0.025 * S],
        [0, L.winchY + L.rSpool * 0.92, L.winchZ + 0.072 * S],
        [0, L.barrelY - 0.025 * S, L.barrelStartZ + 0.045 * S]
    ], [0.008 * S, 0.008 * S, 0.008 * S], 10, 8);
    const feedLine = makeMesh('winch_cable_feed', feedLineGeo, matCable);
    animGroup.add(feedLine);
    feedLineGeo.dispose();

    // 5. Recoiling Barrel Shroud (`prismatic_slide`, -Z recoil) & Articulated Grapnel Head
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const barrelTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S], [L.rBarrel, -0.020 * S], [L.rBarrel, L.barrelL * 0.78],
        [L.rBarrel * 1.18, L.barrelL * 0.82], [L.rBarrel * 1.18, L.barrelL],
        [L.rBarrel * 0.78, L.barrelL + 0.014 * S], [0, L.barrelL + 0.014 * S]
    ], 16));
    const barrelTube = markNamedPart(makeMesh('launcher_barrel_tube', barrelTubeGeo, matSteel));
    barrelTube.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelTube);
    barrelTubeGeo.dispose();

    const shroudLen = L.barrelL * 0.68;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.088 * S, shroudLen, 0.014 * S, 2, 2.5));
    const shroudMesh = markNamedPart(makeMesh('barrel_heat_shroud', shroudGeo, matBody));
    shroudMesh.position.set(0, 0, shroudLen * 0.5 + 0.006 * S);
    recoilPivot.add(shroudMesh);
    shroudGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.094 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`barrel_cooling_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(0, 0, 0.055 * S + i * (shroudLen * 0.28));
        recoilPivot.add(rib);
    }
    ribGeo.dispose();

    // Forward Grapnel Locking Hub & Spearhead (mounted on recoilPivot)
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [L.rHub, -0.015 * S], [L.rHub * 1.16, 0.018 * S],
        [L.rHub * 1.16, 0.048 * S], [L.rHub * 0.82, 0.068 * S],
        [L.rHub * 0.34, L.hubLen - 0.014 * S], [0.006 * S, L.hubLen], [0, L.hubLen]
    ], 16));
    const hubMesh = markNamedPart(makeMesh('grapnel_locking_hub', hubGeo, matSteel));
    hubMesh.rotation.x = Math.PI * 0.5;
    hubMesh.position.set(0, 0, L.barrelL);
    recoilPivot.add(hubMesh);
    hubGeo.dispose();

    const hubRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rHub * 1.26, -0.012 * S], [L.rHub * 1.26, 0.012 * S], [0, 0.012 * S]
    ], 16));
    const hubRing = makeMesh('grapnel_prong_collar', hubRingGeo, matTrim);
    hubRing.rotation.x = Math.PI * 0.5;
    hubRing.position.set(0, 0, L.barrelL + 0.032 * S);
    recoilPivot.add(hubRing);
    hubRingGeo.dispose();

    // Articulated Barbed Grapnel Prongs (3 or 4 via prongCount knob)
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, -0.010 * S],
        [0.022 * S, -0.008 * S],
        [0.048 * S, 0.042 * S],
        [0.026 * S, 0.098 * S],
        [-0.028 * S, 0.132 * S],
        [-0.062 * S, 0.118 * S],
        [-0.024 * S, 0.092 * S],
        [-0.002 * S, 0.056 * S],
        [-0.024 * S, 0.022 * S]
    ], 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);

    const pinGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const rMount = L.rHub * 0.94;
    for (let i = 0; i < L.prongCount; i++) {
        const theta = (i / L.prongCount) * Math.PI * 2;
        const px = -Math.sin(theta) * rMount;
        const py = Math.cos(theta) * rMount;
        const pPivot = markNamedPart(mountPivotAtLocal(`prong_${i + 1}_pivot`, recoilPivot, [px, py, L.barrelL + 0.032 * S], {
            role: 'grapnel_prong', kind: 'rigid_pivot', rotationMode: 'axis_angle',
            useHingeAxisLocal: true, hingeAxisLocal: [Math.cos(theta), Math.sin(theta), 0],
            axes: ['x'], limitsDeg: { x: [-48, 28] }
        }));
        const pOff = makeOffsetGroup(pPivot, `prong_${i + 1}_offset`, { rot: [0, 0, theta] });
        pOff.add(makeMesh(`grapnel_prong_${i + 1}`, prongGeo, matSteel));
        const pin = makeMesh(`grapnel_knuckle_${i + 1}`, pinGeo, matCore);
        pOff.add(pin);
    }
    prongGeo.dispose();
    pinGeo.dispose();

    // Domed Hardware Rivets on Receiver & Winch Cheeks
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const rz of [-0.075 * S, 0.165 * S]) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.recW * 0.5 + 0.006 * S), L.barrelY - 0.038 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.winchY - 0.015 * S, L.winchZ + 0.068 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.008 * S, 0.055 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addAutoCollider(animGroup, { name: 'col_grapnel_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}