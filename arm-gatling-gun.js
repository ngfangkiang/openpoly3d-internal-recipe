// Asset: arm_gatling_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky sci-fi forearm-mounted rotary gatling cannon with recoil slide, spinning barrel cluster, and optional ammo drum.

export const meta = {
    id: 'arm_gatling_gun',
    name: 'Arm Gatling Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'rotary_barrels', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'gatling', 'minigun', 'arm_cannon', 'scifi', 'cyber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        barrelCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasAmmoDrum: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Rotary Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, barrelCount: 6, hasAmmoDrum: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Wrist Vulcan', values: { rarity: 'rare', accentColor: '', barrelLength: 0.36, barrelCount: 4, hasAmmoDrum: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Minigun', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.62, barrelCount: 8, hasAmmoDrum: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Plasma Gatling', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.52, barrelCount: 6, hasAmmoDrum: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Assault Octo-Shredder', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.44, barrelCount: 8, hasAmmoDrum: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_vanguard_trooper', 'tactical_ammo_drum', 'plasma_shield_gauntlet', 'mecha_shoulder_missile_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.62, 0.48);
    const rawCount = clampInt(options.barrelCount, 4, 8, 6);
    const barrelCount = rawCount <= 5 ? 4 : (rawCount >= 7 ? 8 : 6);
    const hasAmmoDrum = options.hasAmmoDrum !== undefined ? Boolean(options.hasAmmoDrum) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, barrelCount, hasAmmoDrum, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#4E5D6C', barrel: '#B8C4D0', brass: '#A89A78', frame: '#2E343E', grip: '#2B2F36', pad: '#4A382B', glow: '#2F81F7' },
        epic: { armor: '#3B3F58', barrel: '#BCC6D8', brass: '#C89B4C', frame: '#252834', grip: '#282630', pad: '#3E2D38', glow: '#A371F7' },
        legendary: { armor: '#3D5245', barrel: '#C6D2DE', brass: '#D4A24C', frame: '#2B3038', grip: '#2A2D33', pad: '#5A3A22', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelLen: barrelLength * S,
        barrelCount,
        hasAmmoDrum: hasAmmoDrum ? 1 : 0,
        rGrip: 0.022 * S,
        gripLen: 0.145 * S,
        cuffZRear: -0.27 * S,
        cuffZFront: 0.04 * S,
        cuffW: 0.165 * S,
        cuffH: 0.150 * S,
        cuffCenterY: 0.055 * S,
        barrelCenterY: 0.078 * S,
        recW: 0.205 * S,
        recH: 0.185 * S,
        recZRear: -0.02 * S,
        recZFront: 0.26 * S,
        recMidZ: 0.12 * S,
        recoilPivotZ: 0.245 * S,
        recoilStroke: 0.045 * S,
        rCluster: (barrelCount === 8 ? 0.058 : (barrelCount === 4 ? 0.044 : 0.052)) * S,
        rBarrel: (barrelCount === 8 ? 0.0135 : (barrelCount === 4 ? 0.0175 : 0.0155)) * S,
        rSpindle: 0.022 * S,
        rDrum: 0.088 * S,
        drumLen: 0.155 * S,
        carryTopY: 0.248 * S,
        carryZ: 0.115 * S,
        receiverTopY: 0.172 * S
    });

    const matArmor = makeMat('mat_gat_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBarrel = makeMat('mat_gat_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_gat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFrame = makeMat('mat_gat_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_gat_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matPad = makeMat('mat_gat_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matCore = makeMat('mat_gat_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gat_armor) matByName.mat_gat_armor.color.set(p.armor);
        if (matByName.mat_gat_barrel) matByName.mat_gat_barrel.color.set(p.barrel);
        if (matByName.mat_gat_brass) matByName.mat_gat_brass.color.set(p.brass);
        if (matByName.mat_gat_frame) matByName.mat_gat_frame.color.set(p.frame);
        if (matByName.mat_gat_pad) matByName.mat_gat_pad.color.set(p.pad);
        if (matByName.mat_gat_core) {
            matByName.mat_gat_core.color.set(g);
            setDayEmissive(matByName.mat_gat_core, g, 0.38);
            setNightEmissive(matByName.mat_gat_core, g, 1.55);
        }
    });

    // 1. Internal Ergonomic Pistol Grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S * 0.82, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'gatling_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.036 * S], [0.068 * S, 0.030 * S], [0.072 * S, -0.028 * S],
        [0.012 * S, -0.044 * S], [0.012 * S, -0.030 * S], [0.056 * S, -0.018 * S],
        [0.054 * S, 0.018 * S], [0.012 * S, 0.022 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = makeMesh('gatling_trigger_guard', triggerGuardGeo, matFrame);
    triggerGuard.position.set(0, -0.006 * S, 0);
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerGeo = makeRoundedBox(0.012 * S, 0.032 * S, 0.016 * S, 0.004 * S, 2, 2.3);
    const triggerMesh = makeMesh('gatling_trigger', triggerGeo, matBrass);
    triggerMesh.position.set(0, 0.008 * S, 0.036 * S);
    triggerMesh.rotation.x = 0.28;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Forearm Gauntlet Cuff & Rear Arm Cradle (strictly behind grip z < 0)
    const cuffLen = L.cuffZFront - L.cuffZRear;
    const cuffMidZ = (L.cuffZRear + L.cuffZFront) * 0.5;
    const cuffShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cuffW, L.cuffH * 0.58, cuffLen, 0.022 * S, 2, 2.55, 0.92), 0.14);
    const cuffUpper = markNamedPart(makeMesh('forearm_gauntlet_upper', cuffShellGeo, matArmor));
    cuffUpper.position.set(0, L.cuffCenterY + L.cuffH * 0.26, cuffMidZ);
    animGroup.add(cuffUpper);
    cuffShellGeo.dispose();

    const cuffBridgeGeo = makeRoundedBox(L.cuffW * 0.86, 0.042 * S, cuffLen * 0.84, 0.010 * S, 2, 2.4);
    const cuffBridge = makeMesh('forearm_cradle_core', cuffBridgeGeo, matFrame);
    cuffBridge.position.set(0, L.cuffCenterY + 0.014 * S, cuffMidZ + 0.012 * S);
    animGroup.add(cuffBridge);
    cuffBridgeGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [L.cuffZRear + 0.015 * S, L.cuffCenterY - 0.048 * S],
            [L.cuffZFront + 0.02 * S, L.cuffCenterY - 0.036 * S],
            [L.cuffZFront + 0.02 * S, L.cuffCenterY + 0.056 * S],
            [L.cuffZRear + 0.03 * S, L.cuffCenterY + 0.064 * S],
            [L.cuffZRear, L.cuffCenterY + 0.020 * S]
        ], 0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
        const sideCheek = makeMesh(`forearm_cheek_${sx > 0 ? 'l' : 'r'}`, sideCheekGeo, matArmor);
        sideCheek.position.set(sx * (L.cuffW * 0.44), 0, 0);
        animGroup.add(sideCheek);
        sideCheekGeo.dispose();

        makeStrutBetween(
            `forearm_hydraulic_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.cuffW * 0.50), L.cuffCenterY + 0.018 * S, L.cuffZRear + 0.045 * S],
            [sx * (L.recW * 0.46), L.barrelCenterY - 0.010 * S, L.recZRear + 0.045 * S],
            [0.012 * S, 0.014 * S], matBarrel, { embed: 0.014 * S, parent: animGroup }
        );
    }

    const rearCollarGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.072 * S, 0.014 * S],
        [0.072 * S, 0.036 * S], [0.056 * S, 0.046 * S], [0, 0.046 * S]
    ], lodSeg(18, 12), [1.08, 1.0, 0.94]);
    const rearCollar = markNamedPart(makeMesh('forearm_rear_collar', rearCollarGeo, matPad));
    rearCollar.rotation.x = Math.PI * 0.5;
    rearCollar.position.set(0, L.cuffCenterY + 0.012 * S, L.cuffZRear - 0.016 * S);
    animGroup.add(rearCollar);
    rearCollarGeo.dispose();

    const rearCapGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.048 * S, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(16, 10));
    const rearCap = makeMesh('forearm_cuff_interior', rearCapGeo, matFrame);
    rearCap.rotation.x = Math.PI * 0.5;
    rearCap.position.set(0, L.cuffCenterY + 0.012 * S, L.cuffZRear - 0.022 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const strapZList = [L.cuffZRear + 0.065 * S, L.cuffZRear + 0.165 * S];
    for (const [idx, sz] of strapZList.entries()) {
        const strapGeo = makeTaperedTube([
            [-L.cuffW * 0.44, L.cuffCenterY - 0.024 * S, sz],
            [-L.cuffW * 0.34, L.cuffCenterY - 0.074 * S, sz],
            [0, L.cuffCenterY - 0.086 * S, sz],
            [L.cuffW * 0.34, L.cuffCenterY - 0.074 * S, sz],
            [L.cuffW * 0.44, L.cuffCenterY - 0.024 * S, sz]
        ], 0.014 * S, lodSeg(14, 8), lodSeg(8, 6), { profile: 'strap', aspect: 0.38, normalHint: [0, 0, 1] });
        animGroup.add(makeMesh(`forearm_wrist_strap_${idx + 1}`, strapGeo, matPad));
        strapGeo.dispose();

        const claspGeo = makeRoundedBox(0.034 * S, 0.016 * S, 0.026 * S, 0.004 * S, 2, 2.3);
        const clasp = makeMesh(`forearm_strap_buckle_${idx + 1}`, claspGeo, matBrass);
        clasp.position.set(0, L.cuffCenterY - 0.088 * S, sz);
        animGroup.add(clasp);
        claspGeo.dispose();
    }

    // 3. Main Armored Receiver & Drive Motor Chassis (+Z forward of grip)
    const recLen = L.recZFront - L.recZRear;
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, recLen, 0.024 * S, 2, 2.60), 0.15);
    const receiverMesh = markNamedPart(makeMesh('gatling_receiver_body', recGeo, matArmor));
    receiverMesh.position.set(0, L.barrelCenterY, L.recMidZ);
    animGroup.add(receiverMesh);
    recGeo.dispose();

    const motorBeltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW + 0.018 * S, L.recH * 0.44, recLen * 0.42, 0.014 * S, 2, 2.5), 0.12);
    const motorBelt = makeMesh('receiver_armor_band', motorBeltGeo, matFrame);
    motorBelt.position.set(0, L.barrelCenterY + 0.012 * S, L.recZFront - recLen * 0.28);
    animGroup.add(motorBelt);
    motorBeltGeo.dispose();

    const frontBulkheadGeo = makeLatheProfile([
        [0, 0], [L.rCluster + L.rBarrel + 0.026 * S, 0],
        [L.rCluster + L.rBarrel + 0.032 * S, 0.018 * S],
        [L.rCluster + L.rBarrel + 0.022 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(20, 14));
    const frontBulkhead = markNamedPart(makeMesh('receiver_breech_collar', frontBulkheadGeo, matBrass));
    frontBulkhead.rotation.x = Math.PI * 0.5;
    frontBulkhead.position.set(0, L.barrelCenterY, L.recZFront - 0.018 * S);
    animGroup.add(frontBulkhead);
    frontBulkheadGeo.dispose();

    // Recessed Side Cooling Vents (+X and -X)
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.024 * S, L.recH * 0.50, recLen * 0.42, 0.014 * S, 0.014 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sx * (L.recW * 0.5 + 0.004 * S), L.barrelCenterY - 0.014 * S, L.recMidZ - 0.042 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Top Armored Shroud & Rear Heat-Shield Cowling (stays strictly on rear 36% of barrel length)
    const shroudLen = L.barrelLen * 0.36;
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.recW * 0.44, 0.018 * S], [-L.recW * 0.34, 0.072 * S],
        [L.recW * 0.34, 0.072 * S], [L.recW * 0.44, 0.018 * S],
        [L.recW * 0.34, 0.018 * S], [L.recW * 0.26, 0.050 * S],
        [-L.recW * 0.26, 0.050 * S], [-L.recW * 0.34, 0.018 * S]
    ], shroudLen, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const barrelShroud = markNamedPart(makeMesh('barrel_heat_shroud', shroudGeo, matArmor));
    barrelShroud.position.set(0, L.barrelCenterY + (L.rCluster + L.rBarrel - 0.006 * S), L.recZFront + shroudLen * 0.44);
    animGroup.add(barrelShroud);
    shroudGeo.dispose();

    // Top Stabilizer Carry Handle (provides offhand grip & classic minigun silhouette)
    const carryPts = [
        [0, L.receiverTopY - 0.012 * S, L.recZRear + 0.045 * S],
        [0, L.carryTopY, L.recZRear + 0.068 * S],
        [0, L.carryTopY, L.recZFront - 0.045 * S],
        [0, L.receiverTopY - 0.012 * S, L.recZFront - 0.022 * S]
    ];
    const carryGeo = makeTaperedTube(carryPts, 0.018 * S, lodSeg(16, 10), lodSeg(10, 8), {
        profile: 'd_trim', aspect: 0.85, normalHint: [0, 1, 0]
    });
    const carryHandle = markNamedPart(makeMesh('gatling_carry_handle', carryGeo, matFrame));
    animGroup.add(carryHandle);
    carryGeo.dispose();

    const carryGripGeo = makeRoundedBox(0.036 * S, 0.034 * S, 0.115 * S, 0.010 * S, 2, 2.4);
    const carryGrip = makeMesh('gatling_carry_grip', carryGripGeo, matGrip);
    carryGrip.position.set(0, L.carryTopY, L.carryZ);
    animGroup.add(carryGrip);
    carryGripGeo.dispose();

    // Asymmetric +X Laser Targeter Pod (Hero Asymmetry)
    const laserPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.125 * S, 0.010 * S, 2, 2.5), 0.12);
    const laserPod = markNamedPart(makeMesh('side_targeter_pod', laserPodGeo, matFrame));
    laserPod.position.set(L.recW * 0.5 + 0.016 * S, L.barrelCenterY + 0.046 * S, L.recZFront - 0.055 * S);
    animGroup.add(laserPod);
    laserPodGeo.dispose();

    const laserLensGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(12, 8));
    const laserLens = makeMesh('side_targeter_lens', laserLensGeo, matCore, false);
    laserLens.rotation.x = Math.PI * 0.5;
    laserLens.position.set(L.recW * 0.5 + 0.016 * S, L.barrelCenterY + 0.046 * S, L.recZFront + 0.004 * S);
    animGroup.add(laserLens);
    laserLensGeo.dispose();

    // 4. Focal Energy Core (core_pivot) inside Recessed Upper-Rear Reactor Bay
    const reactorBezelGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.012 * S], [0.034 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(16, 10));
    const reactorBezel = makeMesh('reactor_core_bezel', reactorBezelGeo, matBrass);
    reactorBezel.rotation.x = -Math.PI * 0.5;
    reactorBezel.position.set(0, L.barrelCenterY + 0.042 * S, L.recZRear + 0.006 * S);
    animGroup.add(reactorBezel);
    reactorBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelCenterY + 0.042 * S, L.recZRear - 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    corePivot.add(makeMesh('gatling_reactor_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    // 5. 512px Tactical Holographic Ammo Counter Decal on Receiver +X Plate
    const hudDecalMat = makeCanvasDecal('mat_gat_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 96px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('999', w * 0.5, h * 0.42, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText(`MK-${barrelCount} ROTARY`, w * 0.5, h * 0.78, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.20, metalness: 0.15, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_ammo_counter', receiverMesh, hudDecalMat, [0.105 * S, 0.052 * S], {
        face: '+x', offsetUV: [0.055 * S, 0.018 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Chunky Rivets on Receiver & Forearm Gauntlet
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, rz] of [L.recZRear + 0.032 * S, L.recZFront - 0.032 * S].entries()) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recW * 0.50), L.barrelCenterY + 0.062 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 7. Recoil Slide Carriage (prismatic_slide strictly -Z backward) -> Rotary Barrel Cluster
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelCenterY, L.recoilPivotZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1], defaultOpenRatio: 0
    }));

    const barrelPivot = markNamedPart(mountPivotAtLocal('barrel_cluster_pivot', recoilPivot, [0, 0, 0], {
        role: 'rotary_barrel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Central Drive Spindle (closed watertight lathe along +Z)
    const spindleGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSpindle, -0.02 * S], [L.rSpindle, L.barrelLen * 0.90],
        [L.rSpindle * 0.72, L.barrelLen * 0.96], [0, L.barrelLen * 0.98]
    ], lodSeg(14, 10));
    const spindle = makeMesh('rotary_drive_spindle', spindleGeo, matFrame);
    spindle.rotation.x = Math.PI * 0.5;
    barrelPivot.add(spindle);
    spindleGeo.dispose();

    // Multi-Barrel Array (4 / 6 / 8 barrels)
    const singleBarrelGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rBarrel * 1.18, -0.025 * S], [L.rBarrel * 1.18, 0.06 * S],
        [L.rBarrel, 0.075 * S], [L.rBarrel, L.barrelLen - 0.045 * S],
        [L.rBarrel * 1.24, L.barrelLen - 0.035 * S], [L.rBarrel * 1.24, L.barrelLen - 0.008 * S],
        [L.rBarrel * 0.82, L.barrelLen], [0, L.barrelLen]
    ], lodSeg(12, 8));
    for (let i = 0; i < barrelCount; i++) {
        const ang = (i / barrelCount) * Math.PI * 2;
        const bx = Math.cos(ang) * L.rCluster;
        const by = Math.sin(ang) * L.rCluster;
        const bMesh = makeMesh(`gatling_barrel_${i + 1}`, singleBarrelGeo, matBarrel);
        bMesh.rotation.x = Math.PI * 0.5;
        bMesh.position.set(bx, by, 0);
        barrelPivot.add(bMesh);
    }
    singleBarrelGeo.dispose();

    // 3 Barrel Clamp Discs (breech, mid-cooling, muzzle stabilizer)
    const clampR = L.rCluster + L.rBarrel + 0.011 * S;
    const clampZList = [0.045 * S, L.barrelLen * 0.52, L.barrelLen - 0.078 * S];
    for (const [idx, cz] of clampZList.entries()) {
        const thick = (idx === 2 ? 0.032 : 0.026) * S;
        const discGeo = makeLatheProfile([
            [0, 0], [clampR, 0], [clampR + 0.004 * S, thick * 0.25],
            [clampR + 0.004 * S, thick * 0.75], [clampR, thick], [0, thick]
        ], lodSeg(18, 12));
        const disc = makeMesh(`barrel_clamp_ring_${idx + 1}`, discGeo, idx === 1 ? matFrame : matBrass);
        disc.rotation.x = Math.PI * 0.5;
        disc.position.set(0, 0, cz);
        barrelPivot.add(disc);
        discGeo.dispose();
    }

    // Localized Emissive Heat Ring on Mid Clamp (stays <= 10% emissive budget)
    const heatRingGeo = new THREE.TorusGeometry(clampR + 0.004 * S, 0.0055 * S, 6, lodSeg(18, 12));
    const heatRing = makeMesh('barrel_heat_accent_ring', heatRingGeo, matCore, false);
    heatRing.position.set(0, 0, L.barrelLen * 0.52 + 0.013 * S);
    barrelPivot.add(heatRing);
    heatRingGeo.dispose();

    // 8. Optional Side-Underslung Rotary Ammo Drum + Curved Feed Chute (hasAmmoDrum)
    if (hasAmmoDrum) {
        const drumX = -L.recW * 0.5 - L.rDrum * 0.62;
        const drumY = L.barrelCenterY - L.recH * 0.34;
        const drumZ = L.recMidZ + 0.015 * S;

        const drumGeo = makeLatheProfile([
            [0, -L.drumLen * 0.5], [L.rDrum * 0.88, -L.drumLen * 0.5],
            [L.rDrum, -L.drumLen * 0.42], [L.rDrum, L.drumLen * 0.42],
            [L.rDrum * 0.88, L.drumLen * 0.5], [0, L.drumLen * 0.5]
        ], lodSeg(20, 14));
        const ammoDrum = markNamedPart(makeMesh('ammo_drum_cylinder', drumGeo, matArmor));
        ammoDrum.rotation.x = Math.PI * 0.5;
        ammoDrum.position.set(drumX, drumY, drumZ);
        animGroup.add(ammoDrum);
        drumGeo.dispose();

        for (const sz of [-1, 1]) {
            const bandGeo = makeLatheProfile([
                [0, 0], [L.rDrum + 0.007 * S, 0], [L.rDrum + 0.007 * S, 0.022 * S], [0, 0.022 * S]
            ], lodSeg(18, 12));
            const band = makeMesh(`ammo_drum_band_${sz > 0 ? 'f' : 'b'}`, bandGeo, matFrame);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(drumX, drumY, drumZ + sz * (L.drumLen * 0.32) - 0.011 * S);
            animGroup.add(band);
            bandGeo.dispose();
        }

        const drumDecalMat = makeCanvasDecal('mat_gat_drum_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#222730';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 32px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('20MM', w * 0.5, h * 0.24, w * 0.55);
        }, { width: 256, height: 256, roughness: 0.26, metalness: 0.25, clipCircle: true });
        const decalDiam = L.rDrum * 1.56;
        mountSurfaceDecal('ammo_drum_cap_decal', ammoDrum, drumDecalMat, [decalDiam, decalDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Curved Armored Ammo Feed Chute into Receiver -X Side
        const chutePts = [
            [drumX + L.rDrum * 0.55, drumY + L.rDrum * 0.48, drumZ],
            [drumX + L.rDrum * 0.92, drumY + L.rDrum * 0.92, drumZ + 0.012 * S],
            [-L.recW * 0.42, L.barrelCenterY + 0.006 * S, drumZ + 0.018 * S]
        ];
        const chuteGeo = makeTaperedTube(chutePts, 0.024 * S, lodSeg(10, 8), lodSeg(8, 6), {
            profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1]
        });
        animGroup.add(makeMesh('ammo_feed_chute', chuteGeo, matBrass));
        chuteGeo.dispose();

        makeStrutBetween(
            'ammo_drum_mount_strut',
            [drumX + L.rDrum * 0.40, drumY + 0.010 * S, drumZ - 0.032 * S],
            [-L.recW * 0.38, L.barrelCenterY - 0.042 * S, drumZ - 0.032 * S],
            [0.016 * S, 0.016 * S], matFrame, { embed: 0.016 * S, parent: animGroup }
        );
    }

    // 9. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.carryTopY, L.carryZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilPivot, [0, 0, L.barrelLen + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.receiverTopY + 0.008 * S, L.recMidZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_gatling_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelPivot, { name: 'col_gatling_barrels', type: 'capsule', axis: 'z', parentNode: barrelPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}