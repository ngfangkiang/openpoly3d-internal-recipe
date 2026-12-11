// Asset: heavy_chainsaw | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi industrial chainsaw (melee +Y tip, ±Z cutting edge, X spine, grip-center [0,0,0])
// Includes rotating nose sprocket, engine flywheel core_pivot, trigger_pivot, and optional chain-brake/bucking spikes

export const meta = {
    id: 'heavy_chainsaw',
    name: 'Heavy Industrial Chainsaw',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'rotary_blade'],
    sceneTags: ['weapon', 'chainsaw', 'tool', 'industrial', 'heavy', 'melee', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_orange', options: ['hazard_orange', 'tactical_olive', 'industrial_yellow', 'plasma_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.46, max: 0.78, step: 0.08 },
        housingBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasGuardAndSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forestry Pro Saw', values: { colorway: 'hazard_orange', accentColor: '', barLength: 0.62, housingBulk: 1.0, hasGuardAndSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Limb Trimmer', values: { colorway: 'industrial_yellow', accentColor: '', barLength: 0.46, housingBulk: 0.88, hasGuardAndSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Timber Feller', values: { colorway: 'hazard_orange', accentColor: '#FF9E2C', barLength: 0.78, housingBulk: 1.15, hasGuardAndSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Plasma Ripper Night', values: { colorway: 'plasma_cyber', accentColor: '#00E5FF', barLength: 0.66, housingBulk: 1.04, hasGuardAndSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Breacher', values: { colorway: 'tactical_olive', accentColor: '#FF5722', barLength: 0.54, housingBulk: 1.12, hasGuardAndSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_welding_torch', 'heavy_sledgehammer', 'forestry_safety_helmet', 'industrial_fuel_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCogPoints,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_orange', 'tactical_olive', 'industrial_yellow', 'plasma_cyber'], 'hazard_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barLength = clamp(options.barLength, 0.46, 0.78, 0.62);
    const housingBulk = clamp(options.housingBulk, 0.85, 1.18, 1.0);
    const hasGuardAndSpikes = options.hasGuardAndSpikes !== undefined ? Boolean(options.hasGuardAndSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barLength, housingBulk, hasGuardAndSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: colorway === 'plasma_cyber' ? 'epic' : 'rare'
    });

    const PALETTES = {
        hazard_orange: { body: '#E85D22', trim: '#2E333B', grip: '#20242A', steel: '#C2CDD8', chain: '#3E4650', brass: '#D4A24C', glow: '#FF9E2C' },
        tactical_olive: { body: '#4D6144', trim: '#2A2F2B', grip: '#1D201E', steel: '#9AA6B2', chain: '#363C44', brass: '#C49A48', glow: '#FF6B2B' },
        industrial_yellow: { body: '#E5A924', trim: '#2D3138', grip: '#1F2329', steel: '#C8D2DC', chain: '#3D444E', brass: '#D8B25C', glow: '#FFB830' },
        plasma_cyber: { body: '#2C3A4E', trim: '#1B222D', grip: '#151920', steel: '#B4C6D8', chain: '#344052', brass: '#6CE5F5', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const B = housingBulk;
    const L = strictLayout({
        S, B,
        gripLen: 0.21 * S,
        rGrip: 0.025 * S,
        engY0: 0.11 * S,
        engY1: (0.11 + 0.30 * B) * S,
        engCenterY: (0.11 + 0.15 * B) * S,
        engHalfX: 0.098 * B * S,
        engHalfZ: 0.118 * B * S,
        barLen: barLength * S,
        barBaseY: (0.11 + 0.27 * B) * S,
        barTipY: (0.11 + 0.27 * B) * S + barLength * S,
        barWBase: 0.142 * S,
        barWTip: 0.106 * S,
        barThickX: 0.028 * S,
        rNose: 0.053 * S,
        frontHandleY: (0.11 + 0.16 * B) * S,
        frontHandleTopZ: -(0.118 * B + 0.088) * S,
        rHandle: 0.017 * S
    });

    const matBody = makeMat('mat_saw_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.06, aoMode: 'warm',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_saw_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.05, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_saw_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_saw_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChain = makeMat('mat_saw_chain', 'metal_hardware', {
        color: pal.chain, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_saw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_saw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_body) matByName.mat_saw_body.color.set(p.body);
        if (matByName.mat_saw_trim) matByName.mat_saw_trim.color.set(p.trim);
        if (matByName.mat_saw_grip) matByName.mat_saw_grip.color.set(p.grip);
        if (matByName.mat_saw_steel) matByName.mat_saw_steel.color.set(p.steel);
        if (matByName.mat_saw_chain) matByName.mat_saw_chain.color.set(p.chain);
        if (matByName.mat_saw_brass) matByName.mat_saw_brass.color.set(p.brass);
        if (matByName.mat_saw_glow) {
            matByName.mat_saw_glow.color.set(g);
            setDayEmissive(matByName.mat_saw_glow, g, 0.35);
            setNightEmissive(matByName.mat_saw_glow, g, 1.55);
        }
    });

    // 1. Rear Ergonomic Grip & Closed Handguard Loop (Centered at [0, 0, 0])
    const rG = L.rGrip;
    const gripGeo = makeLatheProfile([
        [0, -L.gripLen * 0.56],
        [rG * 1.24, -L.gripLen * 0.52],
        [rG * 1.18, -L.gripLen * 0.36],
        [rG * 0.96, -L.gripLen * 0.12],
        [rG * 1.06, 0.0],
        [rG * 0.98, L.gripLen * 0.28],
        [rG * 1.15, L.gripLen * 0.52],
        [0, L.gripLen * 0.58]
    ], 14, [0.88, 1.0, 1.16]);
    const rearGrip = markNamedPart(makeMesh('chainsaw_rear_grip', gripGeo, matGrip));
    animGroup.add(rearGrip);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(rG * 1.04, -L.gripLen * 0.38, L.gripLen * 0.34, {
        turns: 3.5, samples: 40, thickness: 0.005 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('rear_grip_wrap', wrapGeo, matTrim);
    gripWrap.scale.set(0.90, 1.0, 1.15);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const rearBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.088 * S, 0.014 * S, 2, 2.45));
    const rearBridge = makeMesh('rear_grip_bridge', rearBridgeGeo, matTrim);
    rearBridge.position.set(0, L.gripLen * 0.44 + 0.018 * S, -0.014 * S);
    animGroup.add(rearBridge);
    rearBridgeGeo.dispose();

    const heelLoopGeo = makeTaperedTube([
        [0, -L.gripLen * 0.48, -0.008 * S],
        [0, -L.gripLen * 0.54, 0.055 * S],
        [0, -L.gripLen * 0.34, 0.112 * S],
        [0, 0.02 * S, 0.108 * S],
        [0, L.engY0 + 0.025 * S, L.engHalfZ * 0.62]
    ], [0.019 * S, 0.021 * S, 0.018 * S, 0.016 * S, 0.018 * S], 18, 8, {
        profile: 'rect', aspect: 0.72, normalHint: [1, 0, 0]
    });
    const heelLoop = markNamedPart(makeMesh('rear_handguard_loop', heelLoopGeo, matTrim));
    animGroup.add(heelLoop);
    heelLoopGeo.dispose();

    const heelBumperGeo = makeRoundedBox(0.058 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.5);
    const heelBumper = makeMesh('rear_heel_bumper', heelBumperGeo, matGrip);
    heelBumper.position.set(0, -L.gripLen * 0.54, 0.024 * S);
    animGroup.add(heelBumper);
    heelBumperGeo.dispose();

    const interlockGeo = makeRoundedBox(0.024 * S, 0.076 * S, 0.022 * S, 0.006 * S, 2, 2.5);
    const interlock = makeMesh('throttle_safety_interlock', interlockGeo, matBody);
    interlock.position.set(0, 0.012 * S, -rG * 1.12);
    interlock.rotation.x = 0.12;
    animGroup.add(interlock);
    interlockGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.044 * S, 0.028 * S], {
        role: 'trigger_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 0] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.008 * S], [0.030 * S, -0.006 * S], [0.034 * S, -0.048 * S],
        [0.018 * S, -0.056 * S], [0.006 * S, -0.026 * S], [-0.006 * S, -0.014 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    triggerPivot.add(makeMesh('throttle_trigger', trigGeo, matBody));
    trigGeo.dispose();

    // 2. Primary Engine Housing (Chunky Vinyl-Chibi Cowling)
    const engH = L.engY1 - L.engY0;
    const hz = L.engHalfZ;
    const hx = L.engHalfX;

    const crankcaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(hx * 1.84, engH * 0.90, hz * 1.82, 0.018 * S, 2, 2.5));
    const crankcase = markNamedPart(makeMesh('engine_crankcase', crankcaseGeo, matTrim));
    crankcase.position.set(0, L.engCenterY, 0);
    animGroup.add(crankcase);
    crankcaseGeo.dispose();

    const cowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hz * 0.86, -engH * 0.48],
        [hz * 0.82, -engH * 0.46],
        [hz * 0.98, -engH * 0.14],
        [hz * 0.96, engH * 0.44],
        [hz * 0.56, engH * 0.52],
        [-hz * 0.68, engH * 0.48],
        [-hz * 1.02, engH * 0.12],
        [-hz * 0.98, -engH * 0.30]
    ], hx * 1.88, 0.018 * S, { axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 3 }), 0.12);
    const engineCowling = markNamedPart(makeMesh('engine_main_cowling', cowlGeo, matBody));
    engineCowling.position.set(0, L.engCenterY, 0);
    animGroup.add(engineCowling);
    cowlGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hx * 1.56, engH * 0.72, 0.044 * S, 0.014 * S, 2, 2.45));
    const topHood = markNamedPart(makeMesh('engine_top_hood', hoodGeo, matTrim));
    topHood.position.set(0, L.engCenterY - 0.012 * S, -hz * 0.96);
    animGroup.add(topHood);
    hoodGeo.dispose();

    const latchGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.020 * S, 0.010 * S], [0.016 * S, 0.022 * S], [0, 0.024 * S]
    ], 10);
    const hoodLatch = makeMesh('hood_latch_knob', latchGeo, matBrass);
    hoodLatch.position.set(0, L.engY0 + 0.055 * S, -hz * 1.08);
    hoodLatch.rotation.x = -Math.PI * 0.5;
    animGroup.add(hoodLatch);
    latchGeo.dispose();

    const statusLedGeo = makeRoundedBox(hx * 0.92, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const statusLed = makeMesh('engine_status_led', statusLedGeo, matGlow, false);
    statusLed.position.set(0, L.engY0 + 0.105 * S, -hz * 1.14);
    animGroup.add(statusLed);
    statusLedGeo.dispose();

    // Left (+X) Starter Housing, Recessed Cooling Bay & Energy/Flywheel Core Pivot
    const starterBayW = 0.038 * S;
    const starterBayH = engH * 0.56;
    const starterBayD = hz * 1.18;
    const starterBayGeo = makeRecessedPanel(starterBayW, starterBayH, starterBayD, 0.014 * S, 0.020 * S, 0.005 * S, { upAxis: '+x' });
    const starterBay = markNamedPart(makeMesh('starter_recess_bay', starterBayGeo, matTrim));
    starterBay.position.set(hx * 0.96, L.engCenterY - 0.006 * S, -0.006 * S);
    animGroup.add(starterBay);
    starterBayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [hx * 1.02, L.engCenterY - 0.006 * S, -0.006 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const coreMesh = makeMesh('engine_flywheel_core', coreGeo, matGlow, false);
    coreMesh.scale.set(0.45, 1.0, 1.0);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ly = L.engCenterY - 0.044 * S + i * 0.038 * S;
        const louverGeo = makeRoundedBox(0.010 * S, 0.010 * S, starterBayD * 0.78, 0.003 * S, 2, 2.5);
        const louver = makeMesh(`starter_louver_${i}`, louverGeo, matSteel);
        louver.position.set(hx * 1.12, ly, -0.006 * S);
        animGroup.add(louver);
        louverGeo.dispose();
    }

    // Pull-Start Recoil Handle (+X Rear Asymmetric Focal Accent)
    const grommetGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const pullGrommet = makeMesh('pull_cord_grommet', grommetGeo, matBrass);
    pullGrommet.position.set(hx * 0.98, L.engY0 + 0.042 * S, -hz * 0.56);
    pullGrommet.rotation.z = -Math.PI * 0.5;
    animGroup.add(pullGrommet);
    grommetGeo.dispose();

    const pullGripGeo = makeTaperedTube([
        [hx * 1.14, L.engY0 + 0.016 * S, -hz * 0.74],
        [hx * 1.24, L.engY0 + 0.042 * S, -hz * 0.56],
        [hx * 1.14, L.engY0 + 0.068 * S, -hz * 0.38]
    ], [0.012 * S, 0.014 * S, 0.012 * S], 10, 8, { profile: 'round' });
    const pullHandle = markNamedPart(makeMesh('pull_starter_handle', pullGripGeo, matGrip));
    animGroup.add(pullHandle);
    pullGripGeo.dispose();

    // Fuel & Bar-Oil Filler Caps (+X Lower Side)
    const rCap = 0.022 * S;
    const capGeo = makeLatheProfile([
        [0, 0], [rCap * 0.88, 0], [rCap, 0.006 * S], [rCap, 0.020 * S], [rCap * 0.78, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const fuelCap = markNamedPart(makeMesh('fuel_tank_cap', capGeo, matBrass));
    fuelCap.position.set(hx * 0.94, L.engY0 + 0.048 * S, hz * 0.58);
    fuelCap.rotation.z = -Math.PI * 0.5;
    animGroup.add(fuelCap);

    const oilCap = makeMesh('bar_oil_cap', capGeo, matBody);
    oilCap.position.set(hx * 0.94, L.engY1 - 0.056 * S, hz * 0.58);
    oilCap.rotation.z = -Math.PI * 0.5;
    animGroup.add(oilCap);
    capGeo.dispose();

    // Right (-X) Clutch Side Cover, Dual Bar-Mount Nuts & 512px Hazard Decal
    const clutchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hz * 0.62, -engH * 0.36],
        [hz * 0.68, -engH * 0.34],
        [hz * 0.76, engH * 0.32],
        [-hz * 0.52, engH * 0.34]
    ], 0.036 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }), 0.14);
    const clutchCover = markNamedPart(makeMesh('clutch_side_cover', clutchGeo, matTrim));
    clutchCover.position.set(-hx * 0.98, L.engCenterY + 0.012 * S, 0.006 * S);
    animGroup.add(clutchCover);
    clutchGeo.dispose();

    const nutGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]
    ], 6);
    for (let i = 0; i < 2; i++) {
        const nut = makeMesh(`bar_mount_nut_${i}`, nutGeo, matBrass);
        nut.position.set(-hx * 1.15, L.engY1 - 0.072 * S - i * 0.048 * S, 0.012 * S);
        nut.rotation.z = Math.PI * 0.5;
        animGroup.add(nut);
    }
    nutGeo.dispose();

    const decalMat = makeCanvasDecal('mat_saw_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.glow;
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - 20, h * 0.28);
            ctx2d.lineTo(i - 52, h * 0.28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RIP-65', w * 0.5, h * 0.62, w - 64);
        ctx2d.fillStyle = pal.glow;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('HEAVY DUTY', w * 0.5, h * 0.84, w - 64);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('clutch_brand_decal', clutchCover, decalMat, [0.115 * S, 0.062 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.025 * S], parent: animGroup
    });

    // Exhaust Muffler (-X / +Z Front-Lower Right)
    const mufflerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.088 * S, 0.012 * S, 2, 2.4));
    const muffler = markNamedPart(makeMesh('exhaust_muffler', mufflerGeo, matChain));
    muffler.position.set(-hx * 0.66, L.engY1 - 0.048 * S, hz * 0.86);
    animGroup.add(muffler);
    mufflerGeo.dispose();

    const pipeGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.032 * S], [0.010 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const pipe = makeMesh(`exhaust_port_${i}`, pipeGeo, matSteel);
        pipe.position.set(-hx * 0.92, L.engY1 - 0.032 * S - i * 0.032 * S, hz * 0.92);
        pipe.rotation.z = Math.PI * 0.5;
        animGroup.add(pipe);
    }
    pipeGeo.dispose();

    // 3. Wrap-Around Tubular Front Handle (grip_offhand)
    const handlePts = [
        [-hx * 0.94, L.frontHandleY - 0.02 * S, hz * 0.42],
        [-hx * 1.24, L.frontHandleY + 0.01 * S, -hz * 0.18],
        [-hx * 1.12, L.frontHandleY + 0.015 * S, L.frontHandleTopZ + 0.016 * S],
        [0, L.frontHandleY, L.frontHandleTopZ],
        [hx * 1.12, L.frontHandleY - 0.01 * S, L.frontHandleTopZ + 0.018 * S],
        [hx * 1.26, L.frontHandleY - 0.02 * S, -hz * 0.12],
        [hx * 0.92, L.frontHandleY - 0.03 * S, hz * 0.46]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 28, 10, { profile: 'round' });
    const frontHandle = markNamedPart(makeMesh('front_wrap_handle', handleGeo, matSteel));
    animGroup.add(frontHandle);
    handleGeo.dispose();

    const sleeveGeo = makeTaperedTube([
        [-hx * 0.78, L.frontHandleY + 0.008 * S, L.frontHandleTopZ + 0.006 * S],
        [0, L.frontHandleY, L.frontHandleTopZ],
        [hx * 0.78, L.frontHandleY - 0.005 * S, L.frontHandleTopZ + 0.006 * S]
    ], L.rHandle * 1.32, 14, 10, { profile: 'round' });
    const handleSleeve = makeMesh('front_handle_grip_sleeve', sleeveGeo, matGrip);
    animGroup.add(handleSleeve);
    sleeveGeo.dispose();

    const bossGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.022 * S, 0.024 * S], [0, 0.026 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const boss = makeMesh(`handle_mount_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matGrip);
        boss.position.set(sx * hx * 0.90, L.frontHandleY - 0.025 * S, hz * 0.44);
        boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(boss);
    }
    bossGeo.dispose();

    // 4. Optional Structure Assembly: Chain-Brake Handguard Paddle, Bucking Spikes & Heat Cage
    if (hasGuardAndSpikes) {
        const brakePivot = markNamedPart(mountPivotAtLocal('brake_guard_pivot', animGroup, [0, L.engY1 - 0.022 * S, -hz * 0.74], {
            role: 'hinge_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 12] }
        }));
        const guardPaddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, -0.010 * S],
            [-0.024 * S, 0.026 * S],
            [-0.128 * S, 0.078 * S],
            [-0.148 * S, 0.056 * S],
            [-0.105 * S, 0.018 * S],
            [-0.020 * S, -0.018 * S]
        ], hx * 2.15, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
        brakePivot.add(makeMesh('chain_brake_paddle', guardPaddleGeo, matTrim));
        guardPaddleGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.012 * S],
            [0.058 * S, 0.004 * S],
            [0.022 * S, 0.022 * S],
            [0.066 * S, 0.044 * S],
            [0.020 * S, 0.060 * S],
            [0.054 * S, 0.082 * S],
            [0, 0.088 * S]
        ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.16);
        for (const sx of [-1, 1]) {
            const spike = markNamedPart(makeMesh(`bucking_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matSteel));
            spike.position.set(sx * (L.barThickX * 0.92), L.engY1 - 0.018 * S, L.barWBase * 0.36);
            animGroup.add(spike);
        }
        spikeGeo.dispose();

        makeStrutBetween('muffler_heat_bar_1',
            [-hx * 0.95, L.engY1 - 0.095 * S, hz * 1.12],
            [-hx * 0.38, L.engY1 - 0.095 * S, hz * 1.12],
            0.006 * S, matSteel, { parent: animGroup, embed: 0.010 * S }
        );
        makeStrutBetween('muffler_heat_bar_2',
            [-hx * 0.95, L.engY1 - 0.012 * S, hz * 1.12],
            [-hx * 0.38, L.engY1 - 0.012 * S, hz * 1.12],
            0.006 * S, matSteel, { parent: animGroup, embed: 0.010 * S }
        );
    }

    // 5. Tapered Steel Guide Bar, Rotating Nose Sprocket & Chunky Saw Chain
    const barZBase = L.barWBase * 0.5;
    const barZTip = L.barWTip * 0.5;
    const noseCenterY = L.barTipY - L.rNose;
    const barPts = [
        [-barZBase, L.barBaseY - 0.03 * S],
        [barZBase, L.barBaseY - 0.03 * S],
        [barZTip, noseCenterY]
    ];
    for (let i = 1; i <= 7; i++) {
        const ang = (i / 8) * Math.PI;
        barPts.push([Math.cos(ang) * barZTip, noseCenterY + Math.sin(ang) * L.rNose]);
    }
    barPts.push([-barZTip, noseCenterY]);

    const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barPts, L.barThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const guideBar = markNamedPart(makeMesh('chainsaw_guide_bar', barGeo, matSteel));
    animGroup.add(guideBar);
    barGeo.dispose();

    const inlayLen = L.barLen * 0.62;
    const inlayGeo = makeRoundedBox(L.barThickX + 0.007 * S, inlayLen, L.barWTip * 0.44, 0.005 * S, 2, 2.5);
    const barInlay = makeMesh('guide_bar_inlay', inlayGeo, matTrim);
    barInlay.position.set(0, L.barBaseY + L.barLen * 0.44, 0);
    animGroup.add(barInlay);
    inlayGeo.dispose();

    const barGlowGeo = makeRoundedBox(L.barThickX + 0.010 * S, inlayLen * 0.72, 0.012 * S, 0.003 * S, 2, 2.4);
    const barGlow = makeMesh('guide_bar_glow_strip', barGlowGeo, matGlow, false);
    barGlow.position.set(0, L.barBaseY + L.barLen * 0.44, 0);
    animGroup.add(barGlow);
    barGlowGeo.dispose();

    const sprocketPivot = markNamedPart(mountPivotAtLocal('chain_sprocket_pivot', animGroup, [0, noseCenterY, 0], {
        role: 'rotary_mechanism', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rSprocketOuter = L.rNose * 1.12;
    const rSprocketInner = L.rNose * 0.84;
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, rSprocketOuter, rSprocketInner, 0.48),
        L.barThickX * 0.56, 0.003 * S, { axis: 'x', bevelSegments: 1 }
    ), 0.14);
    sprocketPivot.add(makeMesh('nose_sprocket_gear', cogGeo, matChain));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -L.barThickX * 0.64], [0.022 * S, -L.barThickX * 0.64],
        [0.022 * S, L.barThickX * 0.64], [0, L.barThickX * 0.64]
    ], 12);
    const sprocketHub = makeMesh('nose_sprocket_hub', hubGeo, matBrass);
    sprocketHub.rotation.z = -Math.PI * 0.5;
    sprocketPivot.add(sprocketHub);
    hubGeo.dispose();

    // Continuous Chain Track & Chunky Beveled Cutter Teeth
    const chainOff = 0.010 * S;
    const chainPts = [
        [0, L.barBaseY, barZBase + chainOff],
        [0, noseCenterY, barZTip + chainOff]
    ];
    for (let i = 1; i <= 7; i++) {
        const ang = (i / 8) * Math.PI;
        chainPts.push([0, noseCenterY + Math.sin(ang) * (L.rNose + chainOff), Math.cos(ang) * (barZTip + chainOff)]);
    }
    chainPts.push([0, noseCenterY, -(barZTip + chainOff)]);
    chainPts.push([0, L.barBaseY, -(barZBase + chainOff)]);

    const chainTrackGeo = makeTaperedTube(chainPts, 0.011 * S, 36, 6, {
        profile: 'rect', aspect: 1.15, normalHint: [1, 0, 0]
    });
    const chainTrack = markNamedPart(makeMesh('saw_chain_track', chainTrackGeo, matChain));
    animGroup.add(chainTrack);
    chainTrackGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.014 * S],
        [0.028 * S, -0.006 * S],
        [0.022 * S, 0.016 * S],
        [0, 0.014 * S]
    ], 0.017 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }), 0.18);

    const edgeCount = Math.max(5, Math.round(L.barLen / (0.088 * S)));
    for (let i = 0; i < edgeCount; i++) {
        const t = (i + 0.5) / edgeCount;
        const ty = L.barBaseY + t * (noseCenterY - L.barBaseY);
        const tz = (barZBase + (barZTip - barZBase) * t) + chainOff * 0.6;

        const toothF = makeMesh(`chain_tooth_f_${i}`, toothGeo, matSteel);
        toothF.position.set(0, ty, tz);
        animGroup.add(toothF);

        const toothB = makeMesh(`chain_tooth_b_${i}`, toothGeo, matSteel);
        toothB.position.set(0, ty, -tz);
        toothB.rotation.y = Math.PI;
        toothB.rotation.x = Math.PI;
        animGroup.add(toothB);
    }

    for (let i = 0; i < 4; i++) {
        const ang = ((i + 0.5) / 4) * Math.PI;
        const ty = noseCenterY + Math.sin(ang) * (L.rNose + chainOff * 0.55);
        const tz = Math.cos(ang) * (barZTip + chainOff * 0.55);
        const toothN = makeMesh(`chain_tooth_nose_${i}`, toothGeo, matSteel);
        toothN.position.set(0, ty, tz);
        toothN.rotation.x = -ang;
        animGroup.add(toothN);
    }
    toothGeo.dispose();

    // Chunky Domed Rivets on Cowling
    const rRivet = 0.009 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const rivetCoords = [
        [hx * 0.98, L.engY1 - 0.036 * S, -hz * 0.58],
        [hx * 0.98, L.engY1 - 0.036 * S, hz * 0.58],
        [-hx * 0.98, L.engY0 + 0.042 * S, -hz * 0.54],
        [-hx * 0.98, L.engY0 + 0.042 * S, hz * 0.54]
    ];
    for (const [idx, pos] of rivetCoords.entries()) {
        const riv = makeMesh(`cowling_rivet_${idx}`, rivetGeo, matBrass);
        riv.position.set(pos[0], pos[1], pos[2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 6. Standard Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.frontHandleY, L.frontHandleTopZ], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.barTipY + 0.022 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_chainsaw_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}