// Asset: underbarrel_masterkey_shotgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi tactical 12-gauge underbarrel Masterkey breaching shotgun with QD Picatinny clamp & prismatic pump slide.
// Pivot: grip-center [0,0,0] | Forward/Muzzle: +Z | Rig: handheld_showcase

export const meta = {
    id: 'underbarrel_masterkey_shotgun',
    name: 'Underbarrel Masterkey Shotgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'underbarrel_attachment', 'pump_action'],
    sceneTags: ['weapon', 'shotgun', 'masterkey', 'underbarrel', 'breacher', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.46, step: 0.05 },
        hasSideSaddle: { type: 'boolean', group: 'structure', default: true },
        breacherStyle: { type: 'select', group: 'structure', default: 'standoff_teeth', options: ['flush_crown', 'standoff_teeth', 'heavy_shield'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Breacher',
            values: { rarity: 'epic', accentColor: '', barrelLength: 0.36, hasSideSaddle: true, breacherStyle: 'standoff_teeth', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Entry Key',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.26, hasSideSaddle: false, breacherStyle: 'flush_crown', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Siege Breacher',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.46, hasSideSaddle: true, breacherStyle: 'heavy_shield', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night-Ops Breacher',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.41, hasSideSaddle: true, breacherStyle: 'standoff_teeth', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Shroud Spec',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.31, hasSideSaddle: false, breacherStyle: 'heavy_shield', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_assault_rifle', 'breacher_12g_shell_box', 'cyber_trooper_operator', 'reflex_holo_optic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.26, 0.46, 0.36);
    const hasSideSaddle = options.hasSideSaddle !== undefined ? Boolean(options.hasSideSaddle) : true;
    const breacherStyle = pick(options.breacherStyle, ['flush_crown', 'standoff_teeth', 'heavy_shield'], 'standoff_teeth');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasSideSaddle, breacherStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { receiver: '#4A525E', barrel: '#343A44', hardware: '#B8C4D0', polymer: '#2B3038', shell: '#C93B4B', glow: '#2F81F7' },
        epic: { receiver: '#3A414A', barrel: '#2A2F37', hardware: '#D4A24C', polymer: '#262A30', shell: '#C93B4B', glow: '#00E5FF' },
        legendary: { receiver: '#454C56', barrel: '#2E333B', hardware: '#E2B45A', polymer: '#322923', shell: '#D94B38', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const recBackZ = -0.068 * S;
    const recFrontZ = 0.192 * S;
    const recLen = recFrontZ - recBackZ;
    const recCenterZ = (recBackZ + recFrontZ) * 0.5;
    const recW = 0.078 * S;
    const recH = 0.118 * S;
    const recCenterY = 0.106 * S;
    const barrelLen = barrelLength * S;
    const barrelY = 0.136 * S;
    const magTubeY = 0.074 * S;
    const rBarrel = 0.024 * S;
    const rBore = 0.0155 * S;
    const rMag = 0.0195 * S;
    const chokeExtra = breacherStyle === 'flush_crown' ? 0.022 * S : 0.048 * S;
    const muzzleZ = recFrontZ + barrelLen;
    const muzzleTipZ = muzzleZ + chokeExtra;
    const magFrontZ = muzzleZ - 0.032 * S;
    const pumpLen = Math.min(0.165 * S, barrelLen * 0.56);
    const pumpRestZ = recFrontZ + barrelLen * 0.44;
    const pumpStroke = Math.min(0.088 * S, Math.max(0.048 * S, pumpRestZ - recFrontZ - pumpLen * 0.5 + 0.015 * S));
    const railBaseY = recCenterY + recH * 0.5 + 0.016 * S;
    const railTopY = railBaseY + 0.024 * S;

    const L = strictLayout({
        S, recBackZ, recFrontZ, recLen, recCenterZ, recW, recH, recCenterY,
        barrelLen, barrelY, magTubeY, rBarrel, rBore, rMag,
        chokeExtra, muzzleZ, muzzleTipZ, magFrontZ,
        pumpLen, pumpRestZ, pumpStroke, railBaseY, railTopY,
        railCenterZ: recCenterZ + 0.012 * S,
        rGrip: 0.024 * S,
        rShell: 0.0115 * S
    });

    const matReceiver = makeMat('mat_mk_receiver', 'primary_surface', {
        color: pal.receiver, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBarrel = makeMat('mat_mk_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_mk_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPolymer = makeMat('mat_mk_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.80, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matShell = makeMat('mat_mk_shell', 'cloth_accent', {
        color: pal.shell, roughness: 0.46, metalness: 0.04
    });
    const matLens = makeMat('mat_mk_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.65, depthWrite: false
    });
    const matGlow = makeMat('mat_mk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mk_receiver) matByName.mat_mk_receiver.color.set(p.receiver);
        if (matByName.mat_mk_barrel) matByName.mat_mk_barrel.color.set(p.barrel);
        if (matByName.mat_mk_hardware) matByName.mat_mk_hardware.color.set(p.hardware);
        if (matByName.mat_mk_polymer) matByName.mat_mk_polymer.color.set(p.polymer);
        if (matByName.mat_mk_shell) matByName.mat_mk_shell.color.set(p.shell);
        if (matByName.mat_mk_glow) {
            matByName.mat_mk_glow.color.set(g);
            setDayEmissive(matByName.mat_mk_glow, g, 0.30);
            setNightEmissive(matByName.mat_mk_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip anchored at [0, 0, 0] + Rear Breacher Tang
    const gripGroup = markNamedPart(makeOffsetGroup(animGroup, 'grip_assembly', [-0.26, 0, 0], [0, 0, 0]));
    const gripBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.145 * S, 0.062 * S, 0.016 * S, 2, 2.5));
    const gripBody = makeMesh('weapon_pistol_grip', gripBodyGeo, matPolymer);
    gripBody.position.set(0, -0.012 * S, 0);
    gripGroup.add(gripBody);
    gripBodyGeo.dispose();

    const gripStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.118 * S, 0.018 * S, 0.008 * S, 2, 2.4));
    const gripStrap = makeMesh('weapon_grip_backstrap', gripStrapGeo, matReceiver);
    gripStrap.position.set(0, -0.010 * S, -0.028 * S);
    gripGroup.add(gripStrap);
    gripStrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.072 * S, 0.009 * S, 2, 2.5));
    const pommelCap = makeMesh('weapon_grip_pommel', pommelGeo, matHardware);
    pommelCap.position.set(0, -0.088 * S, -0.002 * S);
    gripGroup.add(pommelCap);
    pommelGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.078 * S, 0.054 * S, 0.014 * S, 2, 2.5));
    const rearTang = markNamedPart(makeMesh('weapon_rear_tang', tangGeo, matBarrel));
    rearTang.position.set(0, L.recCenterY - 0.004 * S, L.recBackZ - 0.018 * S);
    animGroup.add(rearTang);
    tangGeo.dispose();

    // 2. Main Chamfered Receiver, Ejection Port, Loading Gate & Trigger Guard
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.016 * S, 2, 2.55), 0.12);
    const receiver = markNamedPart(makeMesh('weapon_receiver', recGeo, matReceiver));
    receiver.position.set(0, L.recCenterY, L.recCenterZ);
    animGroup.add(receiver);
    recGeo.dispose();

    const ejectGeo = makeRecessedPanel(0.016 * S, 0.044 * S, 0.098 * S, 0.008 * S, 0.009 * S, 0.003 * S, { face: '+x' });
    const ejectPort = markNamedPart(makeMesh('weapon_ejection_port', ejectGeo, matBarrel));
    ejectPort.position.set(L.recW * 0.5 + 0.003 * S, L.barrelY - 0.004 * S, L.recCenterZ + 0.018 * S);
    animGroup.add(ejectPort);
    ejectGeo.dispose();

    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.072 * S, 0.004 * S, 2, 2.4));
    const boltCarrier = makeMesh('weapon_bolt_carrier', boltGeo, matHardware);
    boltCarrier.position.set(L.recW * 0.5 + 0.006 * S, L.barrelY - 0.004 * S, L.recCenterZ + 0.016 * S);
    animGroup.add(boltCarrier);
    boltGeo.dispose();

    const loadGateGeo = makeRecessedPanel(0.046 * S, 0.014 * S, 0.092 * S, 0.007 * S, 0.007 * S, 0.003 * S, { face: '-y' });
    const loadGate = makeMesh('weapon_loading_gate', loadGateGeo, matBarrel);
    loadGate.position.set(0, L.recCenterY - L.recH * 0.5 - 0.002 * S, L.recCenterZ + 0.048 * S);
    animGroup.add(loadGate);
    loadGateGeo.dispose();

    const guardPts = [
        [0.012 * S, 0.056 * S], [0.098 * S, 0.056 * S], [0.098 * S, 0.006 * S],
        [0.022 * S, -0.004 * S], [0.012 * S, 0.012 * S], [0.028 * S, 0.012 * S],
        [0.084 * S, 0.018 * S], [0.084 * S, 0.044 * S], [0.012 * S, 0.044 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }));
    const triggerGuard = markNamedPart(makeMesh('weapon_trigger_guard', guardGeo, matBarrel));
    triggerGuard.position.set(0, 0, 0);
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.046 * S, 0.050 * S], [0.062 * S, 0.050 * S], [0.052 * S, 0.018 * S], [0.038 * S, 0.022 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }));
    const triggerMesh = makeMesh('weapon_trigger', trigGeo, matHardware);
    animGroup.add(triggerMesh);
    trigGeo.dispose();

    // 3. Top Underbarrel Picatinny QD Rail Mount & Cam Levers
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.030 * S, L.recLen * 0.88, 0.007 * S, 2, 2.4));
    const railBase = markNamedPart(makeMesh('underbarrel_rail_mount', railBaseGeo, matBarrel));
    railBase.position.set(0, L.railBaseY, L.railCenterZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.014 * S, 0.022 * S, 0.003 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const zLug = L.railCenterZ - 0.072 * S + i * 0.048 * S;
        const lug = makeMesh(`rail_lug_${i + 1}`, lugGeo, matReceiver);
        lug.position.set(0, L.railBaseY + 0.016 * S, zLug);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.048 * S, 0.005 * S, 2, 2.4));
    const boltKnobGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [idx, zOff] of [-0.048 * S, 0.048 * S].entries()) {
        const lever = makeMesh(`qd_cam_lever_${idx + 1}`, leverGeo, matHardware);
        lever.position.set(-0.033 * S, L.railBaseY + 0.002 * S, L.railCenterZ + zOff);
        animGroup.add(lever);
        const knob = makeMesh(`qd_clamp_nut_${idx + 1}`, boltKnobGeo, matHardware);
        knob.position.set(0.030 * S, L.railBaseY + 0.002 * S, L.railCenterZ + zOff);
        animGroup.add(knob);
    }
    leverGeo.dispose();
    boltKnobGeo.dispose();

    // 4. Heavy 12-Gauge Barrel (Watertight Bore Recess) + Lower Magazine Tube + Clamp
    const barrelPts = [
        [0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, 0.032 * S],
        [L.rBarrel, 0.044 * S], [L.rBarrel, L.barrelLen + 0.020 * S],
        [L.rBore, L.barrelLen + 0.020 * S], [L.rBore, L.barrelLen - 0.018 * S],
        [0, L.barrelLen - 0.018 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelPts, 18, null, 38), 0.12);
    const barrelMesh = markNamedPart(makeMesh('weapon_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.recFrontZ - 0.020 * S);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const magLen = L.magFrontZ - (L.recFrontZ - 0.020 * S);
    const magPts = [
        [0, 0], [L.rMag, 0], [L.rMag, magLen - 0.024 * S],
        [L.rMag * 1.16, magLen - 0.020 * S], [L.rMag * 1.16, magLen - 0.004 * S],
        [L.rMag * 0.85, magLen], [0, magLen]
    ];
    const magGeo = bakeConvexEdgeHighlight(makeLatheProfile(magPts, 16, null, 38), 0.10);
    const magTube = markNamedPart(makeMesh('weapon_magazine_tube', magGeo, matReceiver));
    magTube.rotation.x = Math.PI * 0.5;
    magTube.position.set(0, L.magTubeY, L.recFrontZ - 0.020 * S);
    animGroup.add(magTube);
    magGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.106 * S, 0.030 * S, 0.010 * S, 2, 2.5));
    const barrelClamp = markNamedPart(makeMesh('weapon_barrel_clamp', clampGeo, matHardware));
    barrelClamp.position.set(0, (L.barrelY + L.magTubeY) * 0.5, L.magFrontZ - 0.044 * S);
    animGroup.add(barrelClamp);
    clampGeo.dispose();

    // 5. Breacher Muzzle Choke & Optional Heat Shield / Under-Pod (Zero Bore Obstruction)
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel * 1.24, 0], [L.rBarrel * 1.28, 0.016 * S],
        [L.rBarrel * 1.16, 0.024 * S], [L.rBore * 1.05, 0.024 * S], [L.rBore * 1.05, 0.004 * S], [0, 0.004 * S]
    ], 16, null, 36));
    const muzzleCollar = markNamedPart(makeMesh('weapon_muzzle_collar', collarGeo, matHardware));
    muzzleCollar.rotation.x = Math.PI * 0.5;
    muzzleCollar.position.set(0, L.barrelY, L.muzzleZ - 0.006 * S);
    animGroup.add(muzzleCollar);
    collarGeo.dispose();

    if (breacherStyle !== 'flush_crown') {
        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, 0.038 * S, 0.004 * S, 2, 2.4));
        const rTooth = L.rBarrel * 1.06;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const tooth = makeMesh(`breacher_tooth_${i + 1}`, toothGeo, matBarrel);
            tooth.position.set(Math.cos(ang) * rTooth, L.barrelY + Math.sin(ang) * rTooth, L.muzzleZ + 0.028 * S);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        const shroudLen = L.barrelLen * 0.72;
        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, shroudLen, 0.011 * S, 2, 2.5));
        const heatShield = markNamedPart(makeMesh('weapon_heat_shield', shroudGeo, matReceiver));
        heatShield.position.set(0, L.barrelY + 0.018 * S, L.recFrontZ + shroudLen * 0.5 + 0.012 * S);
        animGroup.add(heatShield);
        shroudGeo.dispose();

        const ventGeo = makeRoundedBox(0.068 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.3);
        const ventCount = breacherStyle === 'heavy_shield' ? 5 : 3;
        for (let i = 0; i < ventCount; i++) {
            const zVent = L.recFrontZ + 0.044 * S + i * ((shroudLen - 0.064 * S) / Math.max(1, ventCount - 1));
            const vent = makeMesh(`heat_shield_vent_${i + 1}`, ventGeo, matBarrel);
            vent.position.set(0, L.barrelY + 0.024 * S, zVent);
            animGroup.add(vent);
        }
        ventGeo.dispose();
    }

    if (breacherStyle === 'heavy_shield') {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.088 * S, 0.010 * S, 2, 2.5));
        const tacPod = markNamedPart(makeMesh('weapon_tactical_light_pod', podGeo, matBarrel));
        tacPod.position.set(0, L.magTubeY - 0.032 * S, L.magFrontZ - 0.048 * S);
        animGroup.add(tacPod);
        podGeo.dispose();

        const lensGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.008 * S], [0, 0.008 * S]], 12);
        const podLens = makeMesh('weapon_light_lens', lensGeo, matLens, false);
        podLens.rotation.x = Math.PI * 0.5;
        podLens.position.set(0, L.magTubeY - 0.032 * S, L.magFrontZ - 0.006 * S);
        animGroup.add(podLens);
        const podCore = makeMesh('weapon_light_emitter', lensGeo, matGlow, false);
        podCore.rotation.x = Math.PI * 0.5;
        podCore.scale.set(0.68, 0.68, 0.68);
        podCore.position.set(0, L.magTubeY - 0.032 * S, L.magFrontZ - 0.010 * S);
        animGroup.add(podCore);
        lensGeo.dispose();
    }

    // 6. Articulated Pump-Action Forend (`recoil_slide_pivot`, prismatic `-Z`)
    const pumpPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.magTubeY, L.pumpRestZ], {
        role: 'prismatic_slide', kind: 'prismatic_slide', order: 'XYZ',
        axes: ['z'], limitsMeters: { z: [-L.pumpStroke, 0] }, defaultOpenRatio: 0
    }));
    const pumpOffset = makeOffsetGroup(pumpPivot, 'pump_slide_offset', [0, 0, 0], [0, 0, 0]);

    const pumpBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, L.pumpLen, 0.015 * S, 2, 2.55));
    const pumpBody = makeMesh('weapon_pump_forend', pumpBodyGeo, matPolymer);
    pumpBody.position.set(0, -0.006 * S, 0);
    pumpOffset.add(pumpBody);
    pumpBodyGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.048 * S, 0.014 * S, 0.005 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const zRib = -L.pumpLen * 0.34 + i * (L.pumpLen * 0.225);
        const rib = makeMesh(`pump_grip_rib_${i + 1}`, ribGeo, matBarrel);
        rib.position.set(0, -0.008 * S, zRib);
        pumpOffset.add(rib);
    }
    ribGeo.dispose();

    for (const sx of [-1, 1]) {
        const barLen = L.pumpRestZ - L.recFrontZ + 0.025 * S;
        const bar = makeStrutBetween(
            `pump_action_bar_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.024 * S, 0.008 * S, -L.pumpLen * 0.42],
            [sx * 0.024 * S, 0.008 * S, -barLen],
            0.0055 * S, matHardware, { embed: 0.008 * S, radialSeg: 8, parent: pumpOffset }
        );
        bar.castShadow = true;
    }

    // 7. Side 12-Gauge Shell Saddle (`hasSideSaddle` Asymmetric Hero Accent)
    if (hasSideSaddle) {
        const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.148 * S, 0.005 * S, 2, 2.4));
        const saddlePlate = markNamedPart(makeMesh('weapon_side_saddle', saddleGeo, matPolymer));
        saddlePlate.position.set(-L.recW * 0.5 - 0.006 * S, L.recCenterY - 0.004 * S, L.recCenterZ + 0.008 * S);
        animGroup.add(saddlePlate);
        saddleGeo.dispose();

        const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rShell, 0], [L.rShell, 0.050 * S], [L.rShell * 0.86, 0.056 * S], [0, 0.056 * S]
        ], 12, null, 36));
        const brassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rShell * 1.12, 0], [L.rShell * 1.12, 0.005 * S],
            [L.rShell * 1.03, 0.006 * S], [L.rShell * 1.03, 0.020 * S], [0, 0.020 * S]
        ], 12, null, 36));
        const clipGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.020 * S, 0.004 * S, 2, 2.3);

        for (let i = 0; i < 4; i++) {
            const zShell = L.recCenterZ - 0.042 * S + i * 0.032 * S;
            const xShell = -L.recW * 0.5 - 0.020 * S;
            const hull = makeMesh(`saddle_shell_hull_${i + 1}`, hullGeo, matShell);
            hull.position.set(xShell, L.recCenterY - 0.038 * S, zShell);
            animGroup.add(hull);
            const brass = makeMesh(`saddle_shell_brass_${i + 1}`, brassGeo, matHardware);
            brass.position.set(xShell, L.recCenterY + 0.014 * S, zShell);
            animGroup.add(brass);
            const clip = makeMesh(`saddle_shell_clip_${i + 1}`, clipGeo, matBarrel);
            clip.position.set(xShell + 0.004 * S, L.recCenterY - 0.008 * S, zShell);
            animGroup.add(clip);
        }
        hullGeo.dispose();
        brassGeo.dispose();
        clipGeo.dispose();
    }

    // 8. Core Status Emitter Pod (`core_pivot`) & Night Tritium Sights
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.recW * 0.5 + 0.012 * S, L.recCenterY - 0.026 * S, L.recFrontZ - 0.042 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.056 * S, 0.006 * S, 2, 2.4));
    corePivot.add(makeMesh('status_core_housing', podHousingGeo, matBarrel));
    podHousingGeo.dispose();

    const coreGlowGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.034 * S, 0.003 * S, 2, 2.3);
    const coreGlow = makeMesh('status_core_bar', coreGlowGeo, matGlow, false);
    coreGlow.position.set(0.009 * S, 0, 0);
    corePivot.add(coreGlow);
    coreGlowGeo.dispose();

    const sightDotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const dot = makeMesh(`tritium_rear_dot_${sx > 0 ? 'l' : 'r'}`, sightDotGeo, matGlow, false);
        dot.position.set(sx * 0.018 * S, L.recCenterY + L.recH * 0.42, L.recBackZ - 0.002 * S);
        animGroup.add(dot);
    }
    sightDotGeo.dispose();

    // 9. High-Contrast Tactical Decals (Side Stencil + Rear Digital Counter)
    const stencilMat = makeCanvasDecal('mat_mk_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(22, 26, 32, 0.88)';
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('MK-12 BREACHER', 32, 92, w - 64);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 36px monospace';
        ctx2d.fillText('12 GA · UNDERBARREL', 32, 152, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(32, 184, w - 64, 16);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('receiver_side_stencil', receiver, stencilMat, [0.135 * S, 0.056 * S], {
        face: '+x', offsetUV: [0.006 * S, -0.022 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const counterMat = makeCanvasDecal('mat_mk_ammo_counter', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 64px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('04/04', w * 0.5, h * 0.68, w - 32);
    }, {
        width: 256, height: 128, roughness: 0.16, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('rear_ammo_counter', rearTang, counterMat, [0.044 * S, 0.026 * S], {
        face: '-z', offsetUV: [0, 0.010 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 10. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', pumpOffset, [0, -0.024 * S, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleTipZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_masterkey_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(pumpOffset, { name: 'col_masterkey_pump', type: 'capsule', axis: 'z', parentNode: pumpOffset, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}