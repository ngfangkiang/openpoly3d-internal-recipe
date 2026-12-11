// Asset: mech_arm_cannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mech_arm_cannon',
    name: 'Mech Arm Cannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'cannon', 'mech', 'arm_cannon', 'scifi', 'ranged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'crimson_titan', 'stealth_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        shroudWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.19, max: 0.30, step: 0.02 },
        hasShieldFin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Plasma Cannon', values: { colorway: 'vanguard_cobalt', accentColor: '', barrelLength: 0.56, shroudWidth: 0.24, hasShieldFin: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Wrist Blaster', values: { colorway: 'stealth_graphite', accentColor: '', barrelLength: 0.42, shroudWidth: 0.19, hasShieldFin: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Rail-Cannon', values: { colorway: 'crimson_titan', accentColor: '', barrelLength: 0.72, shroudWidth: 0.30, hasShieldFin: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharge Night Ops', values: { colorway: 'vanguard_cobalt', accentColor: '#00E5FF', barrelLength: 0.60, shroudWidth: 0.24, hasShieldFin: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Heavy Buster', values: { colorway: 'crimson_titan', accentColor: '#FF9E2C', barrelLength: 0.50, shroudWidth: 0.28, hasShieldFin: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_mech_walker', 'plasma_energy_cell', 'tactical_jetpack_wings', 'cyber_pilot_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'crimson_titan', 'stealth_graphite'], 'vanguard_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.42, 0.72, 0.56);
    const shroudWidth = clamp(options.shroudWidth, 0.19, 0.30, 0.24);
    const hasShieldFin = options.hasShieldFin !== undefined ? Boolean(options.hasShieldFin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, shroudWidth, hasShieldFin, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        vanguard_cobalt: { armor: '#2F6FD6', frame: '#3A414A', barrel: '#B8C4D0', trim: '#D4A24C', grip: '#2B3038', glow: '#00E5FF' },
        crimson_titan: { armor: '#C93B4B', frame: '#363C44', barrel: '#C4CFD9', trim: '#E5B254', grip: '#282C33', glow: '#FF9E2C' },
        stealth_graphite: { armor: '#525964', frame: '#2E333B', barrel: '#9BA7B5', trim: '#D4A24C', grip: '#23272E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rGrip = 0.024 * S;
    const rBarrel = 0.056 * S;
    const rCanister = 0.036 * S;
    const barrelY = 0.088 * S;
    const receiverW = shroudWidth * S;
    const receiverH = 0.205 * S;
    const receiverLen = 0.34 * S;
    const receiverZ = 0.16 * S;
    const receiverFrontZ = receiverZ + receiverLen * 0.5;
    const slideBarrelLen = barrelLength * 0.62 * S;
    const muzzleZ = receiverFrontZ + slideBarrelLen;

    const L = strictLayout({
        S, rGrip, rBarrel, rCanister, barrelY,
        receiverW, receiverH, receiverLen, receiverZ, receiverFrontZ,
        receiverTopY: barrelY + receiverH * 0.5,
        cuffLen: 0.24 * S, cuffW: shroudWidth * 0.86 * S, cuffH: 0.175 * S, cuffZ: -0.11 * S,
        slideBarrelLen, muzzleZ, recoilStroke: 0.068 * S,
        hasShieldFin
    });

    const matArmor = makeMat('mat_mac_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mac_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBarrel = makeMat('mat_mac_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_mac_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_mac_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCore = makeMat('mat_mac_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLens = makeMat('mat_mac_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.72, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mac_armor) matByName.mat_mac_armor.color.set(p.armor);
        if (matByName.mat_mac_frame) matByName.mat_mac_frame.color.set(p.frame);
        if (matByName.mat_mac_barrel) matByName.mat_mac_barrel.color.set(p.barrel);
        if (matByName.mat_mac_trim) matByName.mat_mac_trim.color.set(p.trim);
        if (matByName.mat_mac_core) {
            matByName.mat_mac_core.color.set(g);
            setDayEmissive(matByName.mat_mac_core, g, 0.40);
            setNightEmissive(matByName.mat_mac_core, g, 1.55);
        }
    });

    // 1. Internal Ergonomic Grip centered strictly at [0, 0, 0] + Wrist Guard
    const gripGeo = makeLatheProfile([
        [0, -0.082 * S], [L.rGrip * 1.18, -0.082 * S], [L.rGrip * 1.24, -0.068 * S],
        [L.rGrip * 0.96, -0.048 * S], [L.rGrip * 1.06, 0], [L.rGrip * 0.95, 0.048 * S],
        [L.rGrip * 1.14, 0.078 * S], [0, 0.078 * S]
    ], 14);
    const gripMesh = markNamedPart(makeMesh('cannon_grip_handle', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const triggerGuardGeo = makeBeveledExtrude([
        [0, -0.074 * S], [0.095 * S, -0.074 * S], [0.118 * S, -0.012 * S],
        [0.095 * S, 0.025 * S], [0.075 * S, 0.025 * S], [0.092 * S, -0.012 * S],
        [0.076 * S, -0.054 * S], [0, -0.054 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 });
    const triggerGuard = makeMesh('cannon_trigger_guard', triggerGuardGeo, matFrame);
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    // 2. Rear Forearm Gauntlet Cuff (-Z stock region < grip 0)
    const cuffCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cuffW * 0.84, L.cuffH * 0.82, L.cuffLen, 0.026 * S, 2, 2.5));
    const cuffCore = markNamedPart(makeMesh('gauntlet_cuff_core', cuffCoreGeo, matFrame));
    cuffCore.position.set(0, L.barrelY, L.cuffZ);
    animGroup.add(cuffCore);
    cuffCoreGeo.dispose();

    const cuffShellTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cuffW, L.cuffH * 0.56, L.cuffLen * 0.92, 0.028 * S, 2, 2.55, 0.92));
    const cuffShellTop = markNamedPart(makeMesh('gauntlet_armor_top', cuffShellTopGeo, matArmor));
    cuffShellTop.position.set(0, L.barrelY + L.cuffH * 0.24, L.cuffZ - 0.004 * S);
    animGroup.add(cuffShellTop);
    cuffShellTopGeo.dispose();

    const rearCollarGeo = makeLatheProfile([
        [0, -0.026 * S], [L.cuffW * 0.44, -0.026 * S], [L.cuffW * 0.50, -0.006 * S],
        [L.cuffW * 0.48, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const rearCollar = markNamedPart(makeMesh('gauntlet_rear_collar', rearCollarGeo, matTrim));
    rearCollar.rotation.x = Math.PI * 0.5;
    rearCollar.position.set(0, L.barrelY, L.cuffZ - L.cuffLen * 0.48);
    animGroup.add(rearCollar);
    rearCollarGeo.dispose();

    const rearVentGeo = makeRecessedPanel(L.cuffW * 0.58, L.cuffH * 0.42, 0.030 * S, 0.016 * S, 0.016 * S, 0.004 * S, { upAxis: '-z' });
    const rearVent = makeMesh('gauntlet_rear_vent', rearVentGeo, matGrip);
    rearVent.position.set(0, L.barrelY, L.cuffZ - L.cuffLen * 0.52);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    // 3. Main Armored Receiver & Inner Chassis Core
    const innerCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.80, L.receiverH * 0.86, L.receiverLen * 1.06, 0.022 * S, 2, 2.5));
    const innerCore = markNamedPart(makeMesh('receiver_inner_chassis', innerCoreGeo, matFrame));
    innerCore.position.set(0, L.barrelY, L.receiverZ);
    animGroup.add(innerCore);
    innerCoreGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverLen * 0.90, 0.030 * S, 2, 2.6, 0.94));
    const shroudMesh = markNamedPart(makeMesh('receiver_armor_shroud', shroudGeo, matArmor));
    shroudMesh.position.set(0, L.barrelY + 0.008 * S, L.receiverZ);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    // Side recessed intake louvers (world-aligned via upAxis '+x'/'-x')
    for (const sx of [-1, 1]) {
        const intakeGeo = makeRecessedPanel(0.032 * S, L.receiverH * 0.46, L.receiverLen * 0.54, 0.015 * S, 0.016 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const intake = makeMesh(`receiver_intake_${sx > 0 ? 'l' : 'r'}`, intakeGeo, matFrame);
        intake.position.set(sx * (L.receiverW * 0.48), L.barrelY - 0.006 * S, L.receiverZ);
        animGroup.add(intake);
        intakeGeo.dispose();

        const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, L.receiverLen * 0.68, 0.006 * S, 2, 2.4));
        const trimBar = makeMesh(`receiver_trim_rail_${sx > 0 ? 'l' : 'r'}`, trimBarGeo, matTrim);
        trimBar.position.set(sx * (L.receiverW * 0.50), L.barrelY + L.receiverH * 0.30, L.receiverZ);
        animGroup.add(trimBar);
        trimBarGeo.dispose();
    }

    // 4. Dorsal Reactor Bay + Spinning core_pivot + Protective Roll-Bars
    const bayHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.62, 0.056 * S, 0.145 * S, 0.014 * S, 2, 2.5));
    const bayHousing = markNamedPart(makeMesh('reactor_bay_housing', bayHousingGeo, matFrame));
    bayHousing.position.set(0, L.receiverTopY + 0.012 * S, L.receiverZ - 0.02 * S);
    animGroup.add(bayHousing);
    bayHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.receiverTopY + 0.038 * S, L.receiverZ - 0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    coreGeo.scale(0.88, 0.88, 1.35);
    corePivot.add(makeMesh('plasma_reactor_core', coreGeo, matCore, false));
    coreGeo.dispose();

    for (const sx of [-1, 1]) {
        const cageBarGeo = makeTaperedTube([
            [sx * 0.048 * S, L.receiverTopY + 0.008 * S, L.receiverZ - 0.092 * S],
            [sx * 0.054 * S, L.receiverTopY + 0.068 * S, L.receiverZ - 0.055 * S],
            [sx * 0.054 * S, L.receiverTopY + 0.068 * S, L.receiverZ + 0.022 * S],
            [sx * 0.048 * S, L.receiverTopY + 0.008 * S, L.receiverZ + 0.058 * S]
        ], 0.009 * S, 12, 8);
        animGroup.add(makeMesh(`reactor_guard_bar_${sx > 0 ? 'l' : 'r'}`, cageBarGeo, matBarrel));
        cageBarGeo.dispose();
    }

    // Top Picatinny-style optic rail
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.125 * S, 0.005 * S, 2, 2.4));
    const railMesh = markNamedPart(makeMesh('cannon_optic_rail', railGeo, matFrame));
    railMesh.position.set(0, L.receiverTopY + 0.016 * S, L.receiverZ + 0.105 * S);
    animGroup.add(railMesh);
    railGeo.dispose();

    // 5. Under-Receiver Energy Cell Canister, Foregrip (grip_offhand) & Conduit Hose
    const canisterGeo = makeLatheProfile([
        [0, -0.075 * S], [L.rCanister * 0.88, -0.075 * S], [L.rCanister, -0.058 * S],
        [L.rCanister, 0.058 * S], [L.rCanister * 0.88, 0.075 * S], [0, 0.075 * S]
    ], 14);
    const canisterMesh = markNamedPart(makeMesh('energy_cell_canister', canisterGeo, matBarrel));
    canisterMesh.rotation.x = Math.PI * 0.5;
    canisterMesh.position.set(0, L.barrelY - L.receiverH * 0.56, L.receiverZ - 0.025 * S);
    animGroup.add(canisterMesh);
    canisterGeo.dispose();

    const cellBandGeo = makeRoundedBox(L.rCanister * 2.18, 0.036 * S, 0.042 * S, 0.008 * S, 2, 2.4);
    const cellBand = makeMesh('energy_cell_clamp', cellBandGeo, matTrim);
    cellBand.position.set(0, L.barrelY - L.receiverH * 0.52, L.receiverZ - 0.025 * S);
    animGroup.add(cellBand);
    cellBandGeo.dispose();

    const foregripGeo = makeRoundedBox(0.044 * S, 0.088 * S, 0.052 * S, 0.012 * S, 2, 2.4);
    const foregripMesh = markNamedPart(makeMesh('stabilizer_foregrip', foregripGeo, matGrip));
    foregripMesh.position.set(0, -0.028 * S, L.receiverZ + 0.095 * S);
    animGroup.add(foregripMesh);
    foregripGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [-L.rCanister * 0.72, L.barrelY - L.receiverH * 0.55, L.receiverZ - 0.055 * S],
        [-L.receiverW * 0.52, L.barrelY - L.receiverH * 0.36, L.receiverZ - 0.085 * S],
        [-L.receiverW * 0.44, L.barrelY - 0.012 * S, L.cuffZ + 0.04 * S]
    ], 0.011 * S, 12, 8);
    animGroup.add(makeMesh('power_conduit_hose', hoseGeo, matGrip));
    hoseGeo.dispose();

    // 6. High-Res Canvas Decals (Telemetry HUD on +X & Unit Stencil on -X)
    const hudDecalMat = makeCanvasDecal('mat_mac_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 5; i++) {
            ctx2d.fillRect(36 + i * 38, 120, 26, 78);
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CHG 98%', w * 0.5, 84, w - 48);
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.10, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    const stencilMat = makeCanvasDecal('mat_mac_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(16, 48, w - 32, 14);
        ctx2d.fillRect(16, h - 62, w - 32, 14);
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.5, w - 44);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.08 });

    mountSurfaceDecal('receiver_hud_decal', shroudMesh, hudDecalMat, [0.095 * S, 0.068 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.036 * S], conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('receiver_unit_stencil', shroudMesh, stencilMat, [0.105 * S, 0.068 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.036 * S], conformToSurface: 'auto', parent: animGroup
    });

    // 7. Structure Knob: Asymmetric Ballistic Shield Fin (+X) & Tactical Laser Pod (-X)
    if (L.hasShieldFin) {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.14 * S, -0.065 * S], [0.16 * S, -0.045 * S], [0.19 * S, 0.035 * S],
            [0.08 * S, 0.088 * S], [-0.11 * S, 0.072 * S]
        ], 0.024 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
        const shieldFin = markNamedPart(makeMesh('asymmetric_shield_fin', finGeo, matArmor));
        shieldFin.position.set(L.receiverW * 0.55, L.barrelY + 0.022 * S, L.receiverZ + 0.02 * S);
        animGroup.add(shieldFin);
        finGeo.dispose();

        const finTrimGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.24 * S, 0.006 * S, 2, 2.4);
        const finTrim = makeMesh('shield_fin_brace', finTrimGeo, matTrim);
        finTrim.position.set(L.receiverW * 0.51, L.barrelY - 0.018 * S, L.receiverZ + 0.01 * S);
        animGroup.add(finTrim);
        finTrimGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.054 * S, 0.135 * S, 0.014 * S, 2, 2.5));
        const laserPod = markNamedPart(makeMesh('tactical_laser_pod', podGeo, matFrame));
        laserPod.position.set(-L.receiverW * 0.56, L.barrelY + 0.038 * S, L.receiverZ + 0.06 * S);
        animGroup.add(laserPod);
        podGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
        const lensMesh = makeMesh('laser_pod_lens', lensGeo, matLens, false);
        lensMesh.position.set(-L.receiverW * 0.56, L.barrelY + 0.038 * S, L.receiverZ + 0.125 * S);
        animGroup.add(lensMesh);
        lensGeo.dispose();
    }

    // Chunky 1.5x Hardware Rivets along Shroud Corners
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`shroud_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBarrel);
            riv.position.set(sx * (L.receiverW * 0.49), L.barrelY + L.receiverH * 0.42, L.receiverZ + sz * (L.receiverLen * 0.36));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 8. Recoil Slide Assembly (prismatic_slide strictly backward -Z, unobstructed +Z bore)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.receiverFrontZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const barrelGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rBarrel * 1.18, -0.055 * S], [L.rBarrel * 1.18, 0.045 * S],
        [L.rBarrel * 0.94, 0.062 * S], [L.rBarrel * 0.90, L.slideBarrelLen * 0.72],
        [L.rBarrel * 1.14, L.slideBarrelLen * 0.76], [L.rBarrel * 1.16, L.slideBarrelLen * 0.96],
        [L.rBarrel * 0.88, L.slideBarrelLen], [0, L.slideBarrelLen]
    ], 18);
    const barrelMesh = markNamedPart(makeMesh('plasma_heavy_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Glowing recessed plasma bore ring (strictly inside barrel crown, zero bore obstruction)
    const boreRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.62, 0.009 * S, 8, 16);
    const boreRing = makeMesh('muzzle_plasma_ring', boreRingGeo, matCore, false);
    boreRing.position.set(0, 0, L.slideBarrelLen - 0.004 * S);
    recoilPivot.add(boreRing);
    boreRingGeo.dispose();

    // 3 Stepped Cooling Jacket Fins along Barrel
    for (let i = 0; i < 3; i++) {
        const zFin = (0.09 + i * 0.072) * S;
        if (zFin > L.slideBarrelLen * 0.70) break;
        const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 2.55, L.rBarrel * 2.40, 0.026 * S, 0.008 * S, 2, 2.4));
        const ring = makeMesh(`barrel_cooling_fin_${i + 1}`, ringGeo, i === 1 ? matTrim : matFrame);
        ring.position.set(0, 0, zFin);
        recoilPivot.add(ring);
        ringGeo.dispose();
    }

    // Sculpted 4-Prong Muzzle Brake Lugs (clear central +Z bore corridor)
    const lugAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < lugAngles.length; i++) {
        const ang = lugAngles[i];
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.088 * S, 0.006 * S, 2, 2.4));
        const lug = makeMesh(`muzzle_brake_lug_${i + 1}`, lugGeo, matArmor);
        lug.position.set(Math.cos(ang) * L.rBarrel * 1.16, Math.sin(ang) * L.rBarrel * 1.16, L.slideBarrelLen - 0.048 * S);
        lug.rotation.z = ang;
        recoilPivot.add(lug);
        lugGeo.dispose();
    }

    // Twin Lateral Hydraulic Recoil Damper Rods
    for (const sx of [-1, 1]) {
        const rodGeo = makeTaperedTube([
            [sx * (L.rBarrel * 1.48), -0.014 * S, -0.065 * S],
            [sx * (L.rBarrel * 1.48), -0.014 * S, L.slideBarrelLen * 0.78]
        ], 0.012 * S, 8, 8);
        recoilPivot.add(makeMesh(`recoil_damper_rod_${sx > 0 ? 'l' : 'r'}`, rodGeo, matTrim));
        rodGeo.dispose();
    }

    // 9. Strongly-Bound Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, -0.028 * S, L.receiverZ + 0.095 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.receiverTopY + 0.028 * S, L.receiverZ + 0.105 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([cuffCore, shroudMesh, innerCore], { name: 'col_cannon_receiver', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(recoilPivot, { name: 'col_cannon_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}