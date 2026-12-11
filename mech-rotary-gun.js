// Asset: mech_rotary_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (heavy ranged rotary cannon) | Rig: handheld_showcase

export const meta = {
    id: 'mech_rotary_gun',
    name: 'Mech Rotary Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_heavy', 'rotary_barrel', 'energy_core'],
    sceneTags: ['weapon', 'mech', 'rotary_gun', 'minigun', 'gatling', 'scifi', 'heavy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titan_olive', options: ['titan_olive', 'hazard_yellow', 'arctic_spec', 'obsidian_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.38, max: 0.72, step: 0.04 },
        barrelCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        attachmentKit: { type: 'select', group: 'structure', default: 'full_heavy', options: ['full_heavy', 'drum_only', 'compact_assault'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titan Assault Rotary', values: { colorway: 'titan_olive', accentColor: '', barrelLength: 0.54, barrelCount: 6, attachmentKit: 'full_heavy', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Quad-Carbine', values: { colorway: 'arctic_spec', accentColor: '', barrelLength: 0.38, barrelCount: 4, attachmentKit: 'compact_assault', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Octo-Vulcan', values: { colorway: 'hazard_yellow', accentColor: '', barrelLength: 0.72, barrelCount: 8, attachmentKit: 'full_heavy', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overclocked Night-Vulcan', values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', barrelLength: 0.58, barrelCount: 6, attachmentKit: 'drum_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Shredder', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', barrelLength: 0.46, barrelCount: 8, attachmentKit: 'drum_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_combat_mech', 'mech_missile_pod', 'ammo_crate_heavy', 'plasma_cell_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_olive', 'hazard_yellow', 'arctic_spec', 'obsidian_crimson'], 'titan_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.38, 0.72, 0.54);
    const rawBarrels = clampInt(options.barrelCount, 4, 8, 6);
    const barrelCount = rawBarrels <= 4 ? 4 : (rawBarrels >= 8 ? 8 : 6);
    const attachmentKit = pick(options.attachmentKit, ['full_heavy', 'drum_only', 'compact_assault'], 'full_heavy');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, barrelCount, attachmentKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        titan_olive: { armor: '#4F5D4A', trim: '#D4A24C', steel: '#B4C0CC', frame: '#333942', grip: '#2B3038', glow: '#FF9E2C', badge: '#E6B84C' },
        hazard_yellow: { armor: '#D99B26', trim: '#2E333B', steel: '#BCC6D1', frame: '#2E333B', grip: '#23272E', glow: '#00E5FF', badge: '#FFF6E5' },
        arctic_spec: { armor: '#D8E2EC', trim: '#2F6FD6', steel: '#9AA8B8', frame: '#3A424E', grip: '#2E343D', glow: '#00E5FF', badge: '#2F6FD6' },
        obsidian_crimson: { armor: '#343942', trim: '#C93B4B', steel: '#98A4B2', frame: '#242830', grip: '#1E2229', glow: '#FF3B6B', badge: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasAmmoDrum = attachmentKit === 'full_heavy' || attachmentKit === 'drum_only';
    const hasShieldPlate = attachmentKit === 'full_heavy';

    const L = strictLayout({
        S,
        gripLen: 0.16 * S,
        rGrip: 0.023 * S,
        barrelY: 0.135 * S,
        recW: 0.175 * S,
        recH: 0.165 * S,
        recL: 0.34 * S,
        recCenterZ: 0.115 * S,
        recFrontZ: 0.285 * S,
        recRearZ: -0.055 * S,
        motorLen: 0.145 * S,
        rMotor: 0.068 * S,
        barrelLen: barrelLength * S,
        rCluster: (barrelCount >= 8 ? 0.052 : (barrelCount <= 4 ? 0.038 : 0.046)) * S,
        rBarrel: (barrelCount >= 8 ? 0.0115 : (barrelCount <= 4 ? 0.0155 : 0.0135)) * S,
        rSpindle: 0.018 * S,
        recoilStroke: 0.042 * S,
        handleTopY: 0.278 * S,
        handleGripZ: 0.12 * S,
        rDrum: 0.092 * S,
        drumLen: 0.145 * S,
        drumX: -0.145 * S,
        drumY: 0.055 * S,
        drumZ: 0.135 * S,
        hasAmmoDrum,
        hasShieldPlate
    });

    const matArmor = makeMat('mat_rotary_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.30, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_rotary_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_rotary_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80
    });
    const matTrim = makeMat('mat_rotary_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_rotary_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_rotary_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_rotary_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rotary_armor) matByName.mat_rotary_armor.color.set(p.armor);
        if (matByName.mat_rotary_trim) matByName.mat_rotary_trim.color.set(p.trim);
        if (matByName.mat_rotary_steel) matByName.mat_rotary_steel.color.set(p.steel);
        if (matByName.mat_rotary_frame) matByName.mat_rotary_frame.color.set(p.frame);
        if (matByName.mat_rotary_core) {
            matByName.mat_rotary_core.color.set(g);
            setDayEmissive(matByName.mat_rotary_core, g, 0.38);
            setNightEmissive(matByName.mat_rotary_core, g, 1.55);
        }
    });

    // 1. Ergonomic Rear Grip strictly centered at [0, 0, 0] + Trigger Guard + Rear Stock Brace
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matFrame, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'weapon_main_grip'
    });
    gripRes.group.rotation.x = -0.14;
    animGroup.add(markNamedPart(gripRes.group));

    const gripBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.095 * S, 0.012 * S, 2, 2.45));
    const gripBridge = makeMesh('weapon_grip_bridge', gripBridgeGeo, matFrame);
    gripBridge.position.set(0, 0.068 * S, 0.018 * S);
    animGroup.add(gripBridge);
    gripBridgeGeo.dispose();

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.01 * S, 0.048 * S], [0.082 * S, 0.048 * S], [0.088 * S, -0.022 * S],
        [0.014 * S, -0.028 * S], [0.014 * S, -0.012 * S], [0.068 * S, -0.008 * S],
        [0.064 * S, 0.032 * S], [0.01 * S, 0.032 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    const tGuard = makeMesh('weapon_trigger_guard', tGuardGeo, matFrame);
    tGuard.position.set(0, 0.004 * S, 0);
    animGroup.add(tGuard);
    tGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.026 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.048 * S, 0.002 * S], [0.034 * S, -0.002 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }));
    const triggerMesh = makeMesh('weapon_trigger', triggerGeo, matTrim);
    triggerMesh.position.set(0, 0.004 * S, 0);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // Rear Electric Drive Motor Housing & Butt Brace (z < 0)
    const motorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMotor * 0.72, 0], [L.rMotor * 0.92, 0.016 * S],
        [L.rMotor, 0.035 * S], [L.rMotor, L.motorLen * 0.42],
        [L.rMotor * 0.90, L.motorLen * 0.48], [L.rMotor * 0.90, L.motorLen * 0.62],
        [L.rMotor * 1.04, L.motorLen * 0.68], [L.rMotor * 1.04, L.motorLen],
        [0, L.motorLen]
    ], 16), 0.12);
    const motorMesh = markNamedPart(makeMesh('weapon_drive_motor', motorGeo, matFrame));
    motorMesh.rotation.x = Math.PI * 0.5;
    motorMesh.position.set(0, L.barrelY, L.recRearZ - L.motorLen + 0.018 * S);
    animGroup.add(motorMesh);
    motorGeo.dispose();

    const rearVentGeo = makeRecessedPanel(0.088 * S, 0.088 * S, 0.028 * S, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
    const rearVent = makeMesh('weapon_motor_vent', rearVentGeo, matTrim);
    rearVent.position.set(0, L.barrelY, L.recRearZ - L.motorLen + 0.008 * S);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.175 * S, 0.075 * S], [-0.04 * S, 0.095 * S], [-0.04 * S, 0.045 * S],
        [-0.145 * S, 0.035 * S], [-0.145 * S, -0.042 * S], [-0.185 * S, -0.042 * S]
    ], 0.056 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const braceMesh = makeMesh('weapon_rear_brace', braceGeo, matArmor);
    braceMesh.position.set(0, 0.068 * S, 0);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    // 2. Main Armored Receiver Housing + Recessed Side Louvers + Top Chainsaw Handle
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.86, L.recH * 0.90, L.recL * 0.94, 0.016 * S, 2, 2.55));
    const chassisMesh = markNamedPart(makeMesh('weapon_receiver_core', chassisGeo, matFrame));
    chassisMesh.position.set(0, L.barrelY, L.recCenterZ);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const recShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recL * 0.78, 0.022 * S, 2, 2.45, 0.94), 0.14);
    const recShell = markNamedPart(makeMesh('weapon_receiver_armor', recShellGeo, matArmor));
    recShell.position.set(0, L.barrelY + 0.006 * S, L.recCenterZ + 0.012 * S);
    animGroup.add(recShell);
    recShellGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, 0.036 * S, L.recL * 0.84, 0.010 * S, 2, 2.5));
    const topCap = makeMesh('weapon_receiver_top_cap', topCapGeo, matTrim);
    topCap.position.set(0, L.barrelY + L.recH * 0.5 + 0.008 * S, L.recCenterZ + 0.006 * S);
    animGroup.add(topCap);
    topCapGeo.dispose();

    for (const sx of [-1, 1]) {
        const louverGeo = makeRecessedPanel(0.024 * S, 0.072 * S, 0.145 * S, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const louver = makeMesh(`weapon_side_louver_${sx > 0 ? 'l' : 'r'}`, louverGeo, matFrame);
        louver.position.set(sx * (L.recW * 0.5 + 0.004 * S), L.barrelY + 0.004 * S, L.recCenterZ + 0.018 * S);
        animGroup.add(louver);
        louverGeo.dispose();
    }

    // Tactical Chainsaw Top Carry Handle (hosts grip_offhand & optic_rail)
    const handleArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.recRearZ + 0.035 * S, L.barrelY + L.recH * 0.45],
        [L.recRearZ + 0.075 * S, L.handleTopY + 0.014 * S],
        [L.recFrontZ - 0.055 * S, L.handleTopY + 0.014 * S],
        [L.recFrontZ - 0.015 * S, L.barrelY + L.recH * 0.45],
        [L.recFrontZ - 0.052 * S, L.barrelY + L.recH * 0.45],
        [L.recFrontZ - 0.082 * S, L.handleTopY - 0.020 * S],
        [L.recRearZ + 0.102 * S, L.handleTopY - 0.020 * S],
        [L.recRearZ + 0.072 * S, L.barrelY + L.recH * 0.45]
    ], 0.042 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const handleArch = markNamedPart(makeMesh('weapon_carry_handle', handleArchGeo, matFrame));
    animGroup.add(handleArch);
    handleArchGeo.dispose();

    const handleGripGeo = makeLatheProfile([
        [0, -0.068 * S], [0.020 * S, -0.068 * S], [0.024 * S, -0.052 * S],
        [0.022 * S, 0], [0.024 * S, 0.052 * S], [0.020 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const handleGrip = makeMesh('weapon_offhand_grip_sleeve', handleGripGeo, matGrip);
    handleGrip.rotation.x = Math.PI * 0.5;
    handleGrip.position.set(0, L.handleTopY - 0.002 * S, L.handleGripZ);
    animGroup.add(handleGrip);
    handleGripGeo.dispose();

    const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.088 * S, 0.006 * S, 2, 2.5));
    const opticBase = makeMesh('weapon_optic_mount', opticBaseGeo, matSteel);
    opticBase.position.set(0, L.handleTopY + 0.022 * S, L.handleGripZ - 0.012 * S);
    animGroup.add(opticBase);
    opticBaseGeo.dispose();

    // 512px Receiver Tactical Telemetry Decal
    const hudDecalMat = makeCanvasDecal('mat_rotary_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.badge;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 124px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('999', w * 0.5, h * 0.42, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText(`MK-${barrelCount}V`, w * 0.5, h * 0.78, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.24, metalness: 0.20,
        transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('weapon_receiver_hud', recShell, hudDecalMat, [0.095 * S, 0.048 * S], {
        face: '+x', offsetUV: [0, 0.042 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Recoil Slide Pivot (-Z prismatic_slide) + Rotary Barrel Cluster Pivot (Z continuous spin)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.recFrontZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.025 * S], [L.rCluster + 0.036 * S, -0.025 * S],
        [L.rCluster + 0.040 * S, 0.012 * S], [L.rCluster + 0.034 * S, 0.068 * S],
        [L.rCluster + 0.024 * S, 0.088 * S], [0, 0.088 * S]
    ], 16), 0.14);
    const collarMesh = markNamedPart(makeMesh('weapon_barrel_shroud', collarGeo, matArmor));
    collarMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(collarMesh);
    collarGeo.dispose();

    const heatRingGeo = makeLatheProfile([
        [L.rCluster + 0.022 * S, 0.056 * S], [L.rCluster + 0.037 * S, 0.056 * S],
        [L.rCluster + 0.037 * S, 0.072 * S], [L.rCluster + 0.022 * S, 0.072 * S]
    ], 16);
    const heatRing = makeMesh('weapon_thermal_ring', heatRingGeo, matCore, false);
    heatRing.rotation.x = Math.PI * 0.5;
    recoilPivot.add(heatRing);
    heatRingGeo.dispose();

    for (const sy of [-1, 1]) {
        makeStrutBetween(`weapon_recoil_rod_${sy > 0 ? 'top' : 'bot'}`,
            [0, L.barrelY + sy * 0.058 * S, L.recFrontZ - 0.04 * S],
            [0, L.barrelY + sy * 0.058 * S, L.recFrontZ + 0.052 * S],
            0.009 * S, matSteel, { embed: 0.015 * S, parent: animGroup });
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', recoilPivot, [0, 0, 0], {
        role: 'rotary_barrel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleGeo = makeLatheProfile([
        [0, 0.02 * S], [L.rSpindle, 0.02 * S], [L.rSpindle, L.barrelLen * 0.92],
        [L.rSpindle * 0.72, L.barrelLen * 0.96], [0, L.barrelLen * 0.96]
    ], 12);
    const spindleMesh = makeMesh('weapon_rotor_spindle', spindleGeo, matFrame);
    spindleMesh.rotation.x = Math.PI * 0.5;
    rotorPivot.add(spindleMesh);
    spindleGeo.dispose();

    const singleBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.02 * S], [L.rBarrel * 1.18, 0.02 * S], [L.rBarrel * 1.18, L.barrelLen * 0.24],
        [L.rBarrel, L.barrelLen * 0.28], [L.rBarrel, L.barrelLen * 0.88],
        [L.rBarrel * 1.24, L.barrelLen * 0.91], [L.rBarrel * 1.24, L.barrelLen],
        [L.rBarrel * 0.68, L.barrelLen], [0, L.barrelLen - 0.012 * S]
    ], 10), 0.12);
    for (let i = 0; i < barrelCount; i++) {
        const ang = (i / barrelCount) * Math.PI * 2;
        const bMesh = makeMesh(`weapon_barrel_${i + 1}`, singleBarrelGeo, i % 2 === 0 ? matSteel : matFrame);
        bMesh.rotation.x = Math.PI * 0.5;
        bMesh.position.set(Math.cos(ang) * L.rCluster, Math.sin(ang) * L.rCluster, 0);
        rotorPivot.add(bMesh);
    }
    singleBarrelGeo.dispose();

    const clampPositions = [L.barrelLen * 0.26, L.barrelLen * 0.62, L.barrelLen * 0.86];
    const clampOuterR = L.rCluster + L.rBarrel * 1.38;
    const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [clampOuterR * 0.94, 0], [clampOuterR, 0.008 * S],
        [clampOuterR, 0.024 * S], [clampOuterR * 0.94, 0.032 * S], [0, 0.032 * S]
    ], 16), 0.14);
    for (const [idx, zPos] of clampPositions.entries()) {
        const cMesh = markNamedPart(makeMesh(`weapon_barrel_clamp_${idx + 1}`, clampGeo, idx === 2 ? matTrim : matFrame));
        cMesh.rotation.x = Math.PI * 0.5;
        cMesh.position.set(0, 0, zPos);
        rotorPivot.add(cMesh);
    }
    clampGeo.dispose();

    // 4. Energy Capacitor Core Pivot (Asymmetric +X Power Bay)
    const coreBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.088 * S, 0.092 * S, 0.010 * S, 2, 2.5));
    const coreBay = makeMesh('weapon_core_bay', coreBayGeo, matFrame);
    coreBay.position.set(L.recW * 0.5 + 0.012 * S, L.barrelY - 0.032 * S, L.recCenterZ - 0.068 * S);
    animGroup.add(coreBay);
    coreBayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.recW * 0.5 + 0.038 * S, L.barrelY - 0.032 * S, L.recCenterZ - 0.068 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('weapon_power_cell', coreCrystalGeo, matCore, false));
    coreCrystalGeo.dispose();

    // 5. Optional Heavy Ammo Drum + Brass Feed Chute (Asymmetric -X Side)
    if (L.hasAmmoDrum) {
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.drumLen * 0.5], [L.rDrum * 0.86, -L.drumLen * 0.5],
            [L.rDrum, -L.drumLen * 0.40], [L.rDrum, -L.drumLen * 0.14],
            [L.rDrum * 0.94, -L.drumLen * 0.10], [L.rDrum * 0.94, L.drumLen * 0.10],
            [L.rDrum, L.drumLen * 0.14], [L.rDrum, L.drumLen * 0.40],
            [L.rDrum * 0.86, L.drumLen * 0.5], [0, L.drumLen * 0.5]
        ], 18), 0.12);
        const drumMesh = markNamedPart(makeMesh('weapon_ammo_drum', drumGeo, matArmor));
        drumMesh.rotation.x = Math.PI * 0.5;
        drumMesh.position.set(L.drumX, L.drumY, L.drumZ);
        animGroup.add(drumMesh);
        drumGeo.dispose();

        const drumHubGeo = makeLatheProfile([
            [0, 0], [L.rDrum * 0.42, 0], [L.rDrum * 0.42, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const drumHub = makeMesh('weapon_drum_hub', drumHubGeo, matTrim);
        drumHub.rotation.x = Math.PI * 0.5;
        drumHub.position.set(L.drumX, L.drumY, L.drumZ + L.drumLen * 0.48);
        animGroup.add(drumHub);
        drumHubGeo.dispose();

        makeStrutBetween('weapon_drum_bracket',
            [L.drumX + L.rDrum * 0.55, L.drumY + 0.025 * S, L.drumZ],
            [-L.recW * 0.38, L.barrelY - 0.038 * S, L.drumZ],
            0.018 * S, matFrame, { embed: 0.018 * S, parent: animGroup });

        const chuteGeo = makeTaperedTube([
            [L.drumX + L.rDrum * 0.42, L.drumY + L.rDrum * 0.62, L.drumZ + 0.012 * S],
            [L.drumX + L.rDrum * 0.68, L.barrelY - 0.012 * S, L.drumZ + 0.018 * S],
            [-L.recW * 0.42, L.barrelY + 0.002 * S, L.drumZ + 0.018 * S]
        ], [0.024 * S, 0.026 * S, 0.024 * S], 10, 8, { profile: 'rect', aspect: 0.55 });
        animGroup.add(markNamedPart(makeMesh('weapon_ammo_chute', chuteGeo, matBrass)));
        chuteGeo.dispose();

        const drumDecalMat = makeCanvasDecal('mat_rotary_drum_badge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#222730';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.badge;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = pal.badge;
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('20MM', w * 0.5, h * 0.5, w * 0.66);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
        mountSurfaceDecal('weapon_drum_decal', drumMesh, drumDecalMat, [L.rDrum * 1.15, L.rDrum * 1.15], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 6. Optional Asymmetric Armored Blast Shield (+X Forward Receiver)
    if (L.hasShieldPlate) {
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.018 * S, -0.055 * S], [0.135 * S, -0.042 * S], [0.148 * S, 0.078 * S],
            [0.068 * S, 0.132 * S], [-0.012 * S, 0.118 * S], [-0.018 * S, 0.058 * S]
        ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        const shieldMesh = markNamedPart(makeMesh('weapon_blast_shield', shieldGeo, matArmor));
        shieldMesh.position.set(L.recW * 0.42, L.barrelY + 0.008 * S, L.recFrontZ - 0.028 * S);
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        makeStrutBetween('weapon_shield_mount',
            [L.recW * 0.36, L.barrelY + 0.015 * S, L.recFrontZ - 0.065 * S],
            [L.recW * 0.58, L.barrelY + 0.015 * S, L.recFrontZ - 0.028 * S],
            0.014 * S, matFrame, { embed: 0.014 * S, parent: animGroup });

        const shieldDecalMat = makeCanvasDecal('mat_rotary_shield_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.frame;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.badge;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.14);
            ctx2d.lineTo(w * 0.84, h * 0.52);
            ctx2d.lineTo(w * 0.66, h * 0.86);
            ctx2d.lineTo(w * 0.34, h * 0.86);
            ctx2d.lineTo(w * 0.16, h * 0.52);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#1C2026';
            ctx2d.font = 'bold 64px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('07', w * 0.5, h * 0.56, w * 0.52);
        }, { width: 256, height: 256, roughness: 0.34, metalness: 0.22 });
        mountSurfaceDecal('weapon_shield_emblem', shieldMesh, shieldDecalMat, [0.072 * S, 0.072 * S], {
            face: '+z', offsetUV: [0.015 * S, 0.010 * S], surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 7. Chunky Domed Hardware Rivets (1.6x Vinyl Chibi Scale)
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-0.075 * S, 0.105 * S]) {
            const riv = makeMesh(`weapon_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.recW * 0.50 + 0.002 * S), L.barrelY + 0.056 * S, L.recCenterZ + sz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    const muzzleZ = L.recFrontZ + L.barrelLen + 0.016 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.handleTopY - 0.002 * S, L.handleGripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.handleTopY + 0.036 * S, L.handleGripZ - 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_rotary_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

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