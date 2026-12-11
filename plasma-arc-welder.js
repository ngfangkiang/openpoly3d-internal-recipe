// Asset: plasma_arc_welder | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi industrial plasma arc welder with zeroed grip-center origin (+Z muzzle)
// Features: sliding heat shroud (prismatic_slide), spinning plasma core (core_pivot), optional canister & roll-cage

export const meta = {
    id: 'plasma_arc_welder',
    name: 'Plasma Arc Welder',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'energy_core', 'industrial_tool'],
    sceneTags: ['weapon', 'welder', 'plasma', 'tool', 'scifi', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'cobalt_spec', 'crimson_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.02 },
        shroudWidth: { type: 'number', group: 'proportion', default: 0.15, min: 0.12, max: 0.19, step: 0.01 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_rig', options: ['compact_torch', 'full_rig', 'heavy_cage'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Industrial Rig', values: { colorway: 'hazard_amber', accentColor: '', barrelLength: 0.36, shroudWidth: 0.15, attachmentStyle: 'full_rig', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Torch', values: { colorway: 'cobalt_spec', accentColor: '', barrelLength: 0.26, shroudWidth: 0.12, attachmentStyle: 'compact_torch', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Cage Cutter', values: { colorway: 'crimson_forge', accentColor: '', barrelLength: 0.48, shroudWidth: 0.19, attachmentStyle: 'heavy_cage', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overclocked Night Arc', values: { colorway: 'cobalt_spec', accentColor: '#00E5FF', barrelLength: 0.38, shroudWidth: 0.16, attachmentStyle: 'full_rig', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Forge Welder', values: { colorway: 'crimson_forge', accentColor: '#FF9E2C', barrelLength: 0.32, shroudWidth: 0.18, attachmentStyle: 'heavy_cage', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_engineer_trooper', 'plasma_cell_pickup', 'industrial_tool_chest', 'welding_visor_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'cobalt_spec', 'crimson_forge'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.26, 0.48, 0.36);
    const shroudWidth = clamp(options.shroudWidth, 0.12, 0.19, 0.15);
    const attachmentStyle = pick(options.attachmentStyle, ['compact_torch', 'full_rig', 'heavy_cage'], 'full_rig');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, shroudWidth, attachmentStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        hazard_amber: { body: '#E59824', frame: '#363D47', steel: '#B8C4D0', brass: '#D49442', grip: '#2A2F36', glow: '#00E5FF', canister: '#D4A24C' },
        cobalt_spec: { body: '#2F6FD6', frame: '#2E3440', steel: '#C2CEDB', brass: '#CFA052', grip: '#262B33', glow: '#00E5FF', canister: '#526278' },
        crimson_forge: { body: '#C93B4B', frame: '#343840', steel: '#B4BFC9', brass: '#D98C3E', grip: '#2B2D32', glow: '#FF9E2C', canister: '#4E545E' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCanister = attachmentStyle === 'full_rig' || attachmentStyle === 'heavy_cage';
    const hasTopCage = attachmentStyle === 'heavy_cage';

    const gripLen = 0.20 * S;
    const barrelY = gripLen * 0.5 + 0.068 * S;
    const receiverBackZ = -0.055 * S;
    const receiverFrontZ = 0.205 * S;
    const barrelStartZ = receiverFrontZ - 0.022 * S;
    const barrelLen = barrelLength * S;
    const barrelTipZ = barrelStartZ + barrelLen;
    const muzzleZ = barrelTipZ + 0.044 * S;
    const shroudW = shroudWidth * S;
    const receiverH = 0.145 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.026 * S,
        barrelY,
        shroudW,
        receiverH,
        receiverBackZ,
        receiverFrontZ,
        rearBackZ: -0.175 * S,
        rearW: shroudW * 0.84,
        coreZ: 0.075 * S,
        chamberLen: 0.115 * S,
        rCore: 0.030 * S,
        barrelStartZ,
        barrelLen,
        barrelTipZ,
        muzzleZ,
        rBarrel: 0.028 * S,
        slideRestZ: receiverFrontZ + barrelLen * 0.24,
        recoilStroke: Math.min(0.055 * S, barrelLen * 0.18),
        prongOffsetX: 0.036 * S,
        canisterZ: 0.175 * S,
        canisterY: barrelY - receiverH * 0.5 - 0.058 * S,
        rCanister: 0.046 * S,
        canisterLen: 0.195 * S,
        railTopY: barrelY + receiverH * 0.5 + 0.026 * S,
        cageTopY: barrelY + receiverH * 0.5 + 0.088 * S
    });

    const matBody = makeMat('mat_welder_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', aoMode: 'warm'
    });
    const matFrame = makeMat('mat_welder_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.78
    });
    const matSteel = makeMat('mat_welder_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_welder_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_welder_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matHose = makeMat('mat_welder_hose', 'secondary_trim', {
        color: '#252A30', roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matCanister = makeMat('mat_welder_canister', 'primary_surface', {
        color: pal.canister, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.72
    });
    const matCeramic = makeMat('mat_welder_ceramic', 'stone_mineral', {
        color: '#E8E4DC', roughness: 0.62, metalness: 0.02
    });
    const matGlass = makeMat('mat_welder_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matPlasma = makeMat('mat_welder_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_welder_body) matByName.mat_welder_body.color.set(p.body);
        if (matByName.mat_welder_frame) matByName.mat_welder_frame.color.set(p.frame);
        if (matByName.mat_welder_canister) matByName.mat_welder_canister.color.set(p.canister);
        if (matByName.mat_welder_plasma) {
            matByName.mat_welder_plasma.color.set(g);
            setDayEmissive(matByName.mat_welder_plasma, g, 0.45);
            setNightEmissive(matByName.mat_welder_plasma, g, 1.55);
        }
    });

    // 1. Ergonomic Grip & Trigger Assembly (Centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matFrame, gem: matPlasma }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'welder_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.52, 0.042 * S, 0.095 * S, 0.012 * S, 2, 2.4));
    const gripCollar = makeMesh('grip_receiver_collar', gripCollarGeo, matFrame);
    gripCollar.position.set(0, L.gripLen * 0.5 + 0.008 * S, 0.012 * S);
    animGroup.add(gripCollar);
    gripCollarGeo.dispose();

    const triggerGuardGeo = makeTaperedTube([
        [0, -0.048 * S, 0.018 * S],
        [0, -0.054 * S, 0.092 * S],
        [0, 0.005 * S, 0.118 * S],
        [0, L.barrelY - L.receiverH * 0.42, 0.098 * S]
    ], 0.011 * S, lodSeg(14, 8), lodSeg(8, 6), { profile: 'rect', aspect: 1.35 });
    const triggerGuard = markNamedPart(makeMesh('welder_trigger_guard', triggerGuardGeo, matFrame));
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.022 * S, -0.006 * S], [0.028 * S, -0.046 * S], [0.010 * S, -0.052 * S], [0.004 * S, -0.022 * S]
    ], 0.018 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const triggerMesh = markNamedPart(makeMesh('welder_trigger', triggerGeo, matBrass));
    triggerMesh.position.set(0, L.gripLen * 0.5 - 0.012 * S, 0.058 * S);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Rear Power Manifold (z < 0) with Back-3/4 Vent Detail
    const rearLen = L.receiverBackZ - L.rearBackZ + 0.024 * S;
    const rearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearW, L.receiverH * 0.88, rearLen, 0.018 * S, 2, 2.45));
    const rearManifold = markNamedPart(makeMesh('rear_power_manifold', rearGeo, matFrame));
    rearManifold.position.set(0, L.barrelY - 0.006 * S, (L.rearBackZ + L.receiverBackZ) * 0.5 + 0.010 * S);
    animGroup.add(rearManifold);
    rearGeo.dispose();

    const rearVentGeo = makeRecessedPanel(L.rearW * 0.68, L.receiverH * 0.50, 0.022 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
    const rearVent = makeMesh('rear_exhaust_vent', rearVentGeo, matSteel);
    rearVent.position.set(0, L.barrelY - 0.006 * S, L.rearBackZ - 0.004 * S);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearW * 0.56, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.3));
    const rearLatch = makeMesh('rear_battery_latch', latchGeo, matBody);
    rearLatch.position.set(0, L.barrelY + L.receiverH * 0.44, L.rearBackZ + 0.042 * S);
    animGroup.add(rearLatch);
    latchGeo.dispose();

    const rearLedGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`rear_status_led_${sx > 0 ? 'l' : 'r'}`, rearLedGeo, matPlasma, false);
        led.position.set(sx * L.rearW * 0.26, L.barrelY + L.receiverH * 0.30, L.rearBackZ - 0.002 * S);
        animGroup.add(led);
    }
    rearLedGeo.dispose();

    // 3. Sculpted Main Receiver Body & Recessed Side Vents
    const recGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.receiverBackZ, -L.receiverH * 0.46],
        [L.receiverFrontZ - 0.022 * S, -L.receiverH * 0.48],
        [L.receiverFrontZ, -L.receiverH * 0.28],
        [L.receiverFrontZ, L.receiverH * 0.34],
        [L.receiverFrontZ - 0.035 * S, L.receiverH * 0.50],
        [L.receiverBackZ + 0.020 * S, L.receiverH * 0.50],
        [L.receiverBackZ, L.receiverH * 0.30]
    ], L.shroudW, 0.014 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.14);
    const receiverMesh = markNamedPart(makeMesh('welder_receiver', recGeo, matBody));
    receiverMesh.position.set(0, L.barrelY, 0);
    animGroup.add(receiverMesh);
    recGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.54, 0.028 * S, (L.receiverFrontZ - L.receiverBackZ) * 0.78, 0.008 * S, 2, 2.4));
    const topSpine = makeMesh('receiver_top_rail', spineGeo, matFrame);
    topSpine.position.set(0, L.barrelY + L.receiverH * 0.50 + 0.008 * S, L.coreZ);
    animGroup.add(topSpine);
    spineGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.020 * S, L.receiverH * 0.42, 0.095 * S, 0.009 * S, 0.011 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const ventMesh = makeMesh(`receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        ventMesh.position.set(sx * (L.shroudW * 0.5 + 0.004 * S), L.barrelY - 0.018 * S, L.coreZ + 0.022 * S);
        animGroup.add(ventMesh);
        ventGeo.dispose();
    }

    // 4. Plasma Containment Chamber & Spinning Energy Core (core_pivot)
    const chamberY = L.barrelY + L.receiverH * 0.24;
    const rGlass = L.rCore * 1.48;
    const glassGeo = makeLatheProfile([
        [0, -L.chamberLen * 0.5],
        [rGlass, -L.chamberLen * 0.5],
        [rGlass, L.chamberLen * 0.5],
        [0, L.chamberLen * 0.5]
    ], lodSeg(18, 12));
    const chamberGlass = markNamedPart(makeMesh('plasma_chamber_glass', glassGeo, matGlass, false));
    chamberGlass.rotation.x = Math.PI * 0.5;
    chamberGlass.position.set(0, chamberY, L.coreZ);
    animGroup.add(chamberGlass);
    glassGeo.dispose();

    const collarRingGeo = makeLatheProfile([
        [0, -0.016 * S], [rGlass * 1.18, -0.016 * S], [rGlass * 1.24, 0], [rGlass * 1.18, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(16, 10));
    for (const sz of [-1, 1]) {
        const ring = makeMesh(`chamber_collar_${sz > 0 ? 'f' : 'b'}`, collarRingGeo, matSteel);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, chamberY, L.coreZ + sz * (L.chamberLen * 0.5));
        animGroup.add(ring);
    }
    collarRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, chamberY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    crystalGeo.scale(0.82, 0.82, 1.55);
    corePivot.add(makeMesh('plasma_core_crystal', crystalGeo, matPlasma, false));
    crystalGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 0.92, 0.005 * S, 6, lodSeg(14, 10));
    for (const sz of [-1, 1]) {
        const band = makeMesh(`core_stabilizer_${sz > 0 ? 'f' : 'b'}`, coreBandGeo, matBrass);
        band.position.set(0, 0, sz * 0.026 * S);
        corePivot.add(band);
    }
    coreBandGeo.dispose();

    // 5. Asymmetric Hero Accents: Left Telemetry Screen + Right HV Copper Jumper
    const screenBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.064 * S, 0.088 * S, 0.006 * S, 2, 2.3));
    const screenBox = markNamedPart(makeMesh('telemetry_housing_l', screenBoxGeo, matFrame));
    screenBox.position.set(L.shroudW * 0.5 + 0.008 * S, L.barrelY + 0.026 * S, L.coreZ - 0.036 * S);
    animGroup.add(screenBox);
    screenBoxGeo.dispose();

    const hudMat = makeCanvasDecal('mat_welder_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('ARC 4.8kV', 22, 68, w - 44);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('TEMP 920C', 22, 114, w - 44);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 4 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(22 + i * 34, 138, 24, 34);
        }
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.22, metalness: 0.08,
        emissive: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('telemetry_screen_decal', screenBox, hudMat, [0.072 * S, 0.050 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const jumperGeo = makeTaperedTube([
        [-L.rearW * 0.44, L.barrelY - 0.012 * S, L.rearBackZ + 0.045 * S],
        [-L.shroudW * 0.56, L.barrelY + 0.018 * S, L.coreZ - 0.025 * S],
        [-L.shroudW * 0.56, L.barrelY + 0.026 * S, L.receiverFrontZ - 0.032 * S],
        [-L.shroudW * 0.42, L.barrelY + 0.010 * S, L.receiverFrontZ - 0.012 * S]
    ], 0.010 * S, lodSeg(14, 8), lodSeg(8, 6));
    const jumperCable = makeMesh('hv_copper_jumper_r', jumperGeo, matBrass);
    animGroup.add(jumperCable);
    jumperGeo.dispose();

    // 6. Sliding Heat Shroud (prismatic_slide along -Z, zero bore obstruction)
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.slideRestZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const slideOffset = makeOffsetGroup(slidePivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const shroudLen = Math.min(L.barrelLen * 0.52, L.muzzleZ - L.slideRestZ - 0.08 * S);
    const slideShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.84, L.receiverH * 0.62, shroudLen, 0.014 * S, 2, 2.4));
    const slideShroud = makeMesh('heat_shroud_body', slideShroudGeo, matBody);
    slideShroud.position.set(0, 0.006 * S, 0);
    slideOffset.add(slideShroud);
    slideShroudGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.94, L.receiverH * 0.68, 0.018 * S, 0.005 * S, 2, 2.3));
    for (let i = -1; i <= 1; i++) {
        const fin = makeMesh(`cooling_fin_${i + 2}`, finGeo, matFrame);
        fin.position.set(0, 0.006 * S, i * (shroudLen * 0.28));
        slideOffset.add(fin);
    }
    finGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rBarrel * 1.48, 0.009 * S, 8, lodSeg(16, 10));
    for (let i = 0; i < 2; i++) {
        const coil = makeMesh(`induction_coil_${i + 1}`, coilGeo, matBrass);
        coil.position.set(0, 0, shroudLen * 0.5 + (0.016 + i * 0.024) * S);
        slideOffset.add(coil);
    }
    coilGeo.dispose();

    // 7. Barrel, Ceramic Insulator & Twin Off-Axis Arc Prongs (Clear +Z Bore Corridor)
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.18, 0],
        [L.rBarrel * 1.18, L.barrelLen * 0.16],
        [L.rBarrel, L.barrelLen * 0.22],
        [L.rBarrel, L.barrelLen * 0.66],
        [L.rBarrel * 1.24, L.barrelLen * 0.70],
        [L.rBarrel * 1.24, L.barrelLen * 0.84],
        [L.rBarrel * 0.90, L.barrelLen * 0.90],
        [L.rBarrel * 0.72, L.barrelLen],
        [0, L.barrelLen]
    ], lodSeg(18, 12));
    const barrelMesh = markNamedPart(makeMesh('plasma_barrel', barrelGeo, matSteel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const insGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.32, 0], [L.rBarrel * 1.38, 0.018 * S], [L.rBarrel * 1.32, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(16, 10));
    const insulator = makeMesh('ceramic_insulator_collar', insGeo, matCeramic);
    insulator.rotation.x = Math.PI * 0.5;
    insulator.position.set(0, L.barrelY, L.barrelTipZ - 0.072 * S);
    animGroup.add(insulator);
    insGeo.dispose();

    const emitterRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.64, 0.007 * S, 8, lodSeg(16, 10));
    const emitterRing = makeMesh('plasma_emitter_ring', emitterRingGeo, matPlasma, false);
    emitterRing.position.set(0, L.barrelY, L.barrelTipZ - 0.002 * S);
    animGroup.add(emitterRing);
    emitterRingGeo.dispose();

    const prongBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.036 * S, 0.006 * S, 2, 2.3));
    const prongTipGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.006 * S, 0.022 * S], [0, 0.026 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pBase = makeMesh(`arc_prong_mount_${tag}`, prongBaseGeo, matCeramic);
        pBase.position.set(sx * L.prongOffsetX, L.barrelY, L.barrelTipZ - 0.028 * S);
        animGroup.add(pBase);

        const prongArmGeo = makeTaperedTube([
            [sx * L.prongOffsetX, L.barrelY, L.barrelTipZ - 0.022 * S],
            [sx * (L.prongOffsetX + 0.010 * S), L.barrelY, L.barrelTipZ + 0.006 * S],
            [sx * (L.prongOffsetX * 0.72), L.barrelY, L.muzzleZ - 0.020 * S]
        ], [0.011 * S, 0.009 * S, 0.007 * S], lodSeg(10, 6), lodSeg(8, 6));
        animGroup.add(makeMesh(`arc_electrode_arm_${tag}`, prongArmGeo, matBrass));
        prongArmGeo.dispose();

        const tip = makeMesh(`arc_electrode_tip_${tag}`, prongTipGeo, matPlasma, false);
        tip.rotation.x = Math.PI * 0.5;
        tip.position.set(sx * (L.prongOffsetX * 0.72), L.barrelY, L.muzzleZ - 0.024 * S);
        animGroup.add(tip);
    }
    prongBaseGeo.dispose();
    prongTipGeo.dispose();

    // 8. Optional Structure: Pressurized Plasma Gas Canister & Braided Hose
    if (hasCanister) {
        const canGeo = makeLatheProfile([
            [0, -L.canisterLen * 0.5],
            [L.rCanister * 0.82, -L.canisterLen * 0.5],
            [L.rCanister, -L.canisterLen * 0.36],
            [L.rCanister, L.canisterLen * 0.36],
            [L.rCanister * 0.78, L.canisterLen * 0.48],
            [L.rCanister * 0.42, L.canisterLen * 0.52],
            [0, L.canisterLen * 0.52]
        ], lodSeg(18, 12));
        const canisterMesh = markNamedPart(makeMesh('plasma_gas_canister', canGeo, matCanister));
        canisterMesh.rotation.x = Math.PI * 0.5;
        canisterMesh.position.set(0, L.canisterY, L.canisterZ);
        animGroup.add(canisterMesh);
        canGeo.dispose();

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCanister * 2.18, 0.048 * S, 0.024 * S, 0.006 * S, 2, 2.3));
        for (const sz of [-1, 1]) {
            const clampMesh = makeMesh(`canister_clamp_${sz > 0 ? 'f' : 'b'}`, strapGeo, matFrame);
            clampMesh.position.set(0, L.canisterY + L.rCanister * 0.78, L.canisterZ + sz * (L.canisterLen * 0.24));
            animGroup.add(clampMesh);
        }
        strapGeo.dispose();

        const valveGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, lodSeg(12, 8));
        const valveWheel = makeMesh('canister_valve_wheel', valveGeo, matBrass);
        valveWheel.position.set(0, L.canisterY, L.canisterZ + L.canisterLen * 0.54);
        animGroup.add(valveWheel);
        valveGeo.dispose();

        const gaugeBossGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0, 0.018 * S]
        ], lodSeg(14, 10));
        const gaugeBoss = makeMesh('pressure_gauge_boss', gaugeBossGeo, matBrass);
        gaugeBoss.rotation.z = -Math.PI * 0.5;
        gaugeBoss.position.set(L.rCanister * 0.82, L.canisterY + 0.006 * S, L.canisterZ - 0.022 * S);
        animGroup.add(gaugeBoss);
        gaugeBossGeo.dispose();

        const dialMat = makeCanvasDecal('mat_welder_pressure_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#2E3440';
            ctx2d.lineWidth = 10;
            ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.2, Math.PI * 0.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#1E242B';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + w * 0.26, cy - h * 0.16);
            ctx2d.stroke();
            ctx2d.fillStyle = '#2E3440';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('PSI', cx - 26, cy + 54, 80);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.05 });
        mountSurfaceDecal('pressure_gauge_decal', gaugeBoss, dialMat, [0.042 * S, 0.042 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const hoseGeo = makeTaperedTube([
            [0, L.canisterY, L.canisterZ - L.canisterLen * 0.44],
            [-0.042 * S, L.canisterY - 0.022 * S, 0.025 * S],
            [-0.052 * S, L.barrelY - 0.088 * S, -0.085 * S],
            [-0.022 * S, L.barrelY - 0.036 * S, L.rearBackZ + 0.042 * S]
        ], 0.013 * S, lodSeg(16, 10), lodSeg(8, 6));
        const feedHose = markNamedPart(makeMesh('plasma_feed_hose', hoseGeo, matHose));
        animGroup.add(feedHose);
        hoseGeo.dispose();
    }

    // 9. Optional Structure: Heavy Roll-Cage Carry Arch & Blast Deflectors
    if (hasTopCage) {
        const cageGeo = makeTaperedTube([
            [0, L.barrelY + L.receiverH * 0.44, L.rearBackZ + 0.048 * S],
            [0, L.cageTopY, L.rearBackZ + 0.095 * S],
            [0, L.cageTopY, L.receiverFrontZ - 0.028 * S],
            [0, L.barrelY + L.receiverH * 0.42, L.receiverFrontZ + 0.008 * S]
        ], 0.015 * S, lodSeg(16, 10), lodSeg(8, 6), { profile: 'rect', aspect: 1.45 });
        const cageArch = markNamedPart(makeMesh('heavy_roll_cage', cageGeo, matFrame));
        animGroup.add(cageArch);
        cageGeo.dispose();

        const carryWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.034 * S, 0.135 * S, 0.010 * S, 2, 2.4));
        const carryWrap = makeMesh('cage_carry_grip', carryWrapGeo, matGrip);
        carryWrap.position.set(0, L.cageTopY, L.coreZ);
        animGroup.add(carryWrap);
        carryWrapGeo.dispose();

        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.042 * S], [0.085 * S, -0.032 * S], [0.095 * S, 0.034 * S], [0.012 * S, 0.046 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
        for (const sx of [-1, 1]) {
            const shield = makeMesh(`side_blast_deflector_${sx > 0 ? 'l' : 'r'}`, shieldGeo, matBody);
            shield.position.set(sx * (L.shroudW * 0.5 + 0.016 * S), L.barrelY + 0.006 * S, L.receiverFrontZ - 0.068 * S);
            animGroup.add(shield);
        }
        shieldGeo.dispose();
    }

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, hasTopCage ? L.cageTopY + 0.020 * S : L.railTopY, L.coreZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([receiverMesh, barrelMesh, rearManifold], { name: 'col_welder_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(gripRes.group, { name: 'col_welder_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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