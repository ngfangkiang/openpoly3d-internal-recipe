// Asset: mech_arm_cannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'mech_arm_cannon',
    name: 'Mech Arm Cannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'cannon', 'mech', 'arm_cannon', 'scifi', 'trooper', 'ranged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        shroudWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.19, max: 0.30, step: 0.02 },
        hasSidePods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Valkyrie Plasma Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, shroudWidth: 0.24, hasSidePods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pulse Blaster', values: { rarity: 'rare', accentColor: '', barrelLength: 0.42, shroudWidth: 0.19, hasSidePods: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Siege Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.72, shroudWidth: 0.30, hasSidePods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Ion Mode', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.60, shroudWidth: 0.24, hasSidePods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Rail Striker', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.66, shroudWidth: 0.22, hasSidePods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_assault_mech', 'plasma_energy_cell', 'tactical_mech_shield', 'ion_beam_bolt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.42, 0.72, 0.56);
    const shroudWidth = clamp(options.shroudWidth, 0.19, 0.30, 0.24);
    const hasSidePods = options.hasSidePods !== undefined ? Boolean(options.hasSidePods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, shroudWidth, hasSidePods, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#D6DEE8', trim: '#3D4858', barrel: '#A8B5C4', brass: '#C49A4A', grip: '#2B3038', glow: '#2F81F7' },
        epic: { armor: '#4A556E', trim: '#282E3A', barrel: '#B8C4D4', brass: '#D4A24C', grip: '#232730', glow: '#A371F7' },
        legendary: { armor: '#EEF2F7', trim: '#323A46', barrel: '#B8C4D0', brass: '#D4A24C', grip: '#2C313A', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shroudW: shroudWidth * S,
        receiverW: shroudWidth * 0.76 * S,
        receiverH: 0.175 * S,
        receiverLen: 0.38 * S,
        receiverY: 0.120 * S,
        receiverZ: 0.045 * S,
        cuffZ: -0.215 * S,
        cuffLen: 0.22 * S,
        rCuffOuter: shroudWidth * 0.42 * S,
        rCuffInner: shroudWidth * 0.30 * S,
        rGrip: 0.025 * S,
        gripH: 0.145 * S,
        barrelY: 0.125 * S,
        barrelBaseZ: 0.205 * S,
        barrelLen: barrelLength * S,
        rBarrelBase: 0.056 * S,
        rBarrelMid: 0.046 * S,
        rMuzzleOuter: 0.066 * S,
        recoilStroke: 0.075 * S,
        foregripY: -0.012 * S,
        foregripZ: 0.185 * S,
        railTopY: 0.258 * S,
        railCenterZ: 0.075 * S,
        coreY: 0.202 * S,
        coreZ: 0.075 * S,
        hasSidePods
    });

    const matArmor = makeMat('mat_mac_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_mac_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matBarrel = makeMat('mat_mac_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_mac_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_mac_grip', 'cloth_accent', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_mac_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_mac_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mac_armor) matByName.mat_mac_armor.color.set(p.armor);
        if (matByName.mat_mac_trim) matByName.mat_mac_trim.color.set(p.trim);
        if (matByName.mat_mac_barrel) matByName.mat_mac_barrel.color.set(p.barrel);
        if (matByName.mat_mac_brass) matByName.mat_mac_brass.color.set(p.brass);
        if (matByName.mat_mac_grip) matByName.mat_mac_grip.color.set(p.grip);
        if (matByName.mat_mac_core) {
            matByName.mat_mac_core.color.set(g);
            setDayEmissive(matByName.mat_mac_core, g, 0.40);
            setNightEmissive(matByName.mat_mac_core, g, 1.50);
        }
    });

    // ---- 1. Ergonomic Internal Grip at [0, 0, 0] & Forearm Gauntlet Collar ----
    const gripProfile = [
        [0, -L.gripH * 0.54],
        [L.rGrip * 1.15, -L.gripH * 0.54],
        [L.rGrip * 1.24, -L.gripH * 0.42],
        [L.rGrip * 0.96, -L.gripH * 0.24],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.94, L.gripH * 0.28],
        [L.rGrip * 1.18, L.gripH * 0.50],
        [0, L.gripH * 0.50]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 14, [1.0, 1.0, 1.22]);
    const gripMesh = markNamedPart(makeMesh('cannon_grip_core', gripGeo, matGrip));
    gripMesh.position.set(0, 0, 0);
    gripMesh.rotation.x = -0.18;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.5, 0.028 * S, L.rGrip * 3.1, 0.008 * S, 2, 2.5));
    const pommelMesh = makeMesh('cannon_grip_pommel', pommelGeo, matBrass);
    pommelMesh.position.set(0, -L.gripH * 0.52, -0.014 * S);
    pommelMesh.rotation.x = -0.18;
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.088 * S],
        [0.095 * S, -0.082 * S],
        [0.125 * S, 0.038 * S],
        [0.098 * S, 0.050 * S],
        [0.078 * S, -0.056 * S],
        [-0.026 * S, -0.062 * S]
    ], 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const guardMesh = makeMesh('cannon_trigger_guard', guardGeo, matTrim);
    guardMesh.position.set(0, 0, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const cuffProfile = [
        [0, -L.cuffLen * 0.5],
        [L.rCuffInner * 0.92, -L.cuffLen * 0.5],
        [L.rCuffOuter * 0.92, -L.cuffLen * 0.46],
        [L.rCuffOuter * 1.04, -L.cuffLen * 0.25],
        [L.rCuffOuter * 0.98, L.cuffLen * 0.20],
        [L.rCuffOuter * 1.12, L.cuffLen * 0.44],
        [L.rCuffOuter * 1.06, L.cuffLen * 0.50],
        [0, L.cuffLen * 0.50]
    ];
    const cuffGeo = makeLatheProfile(cuffProfile, 16);
    const cuffMesh = markNamedPart(makeMesh('cannon_forearm_cuff', cuffGeo, matTrim));
    cuffMesh.position.set(0, L.receiverY, L.cuffZ);
    cuffMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const cuffRingGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rCuffOuter * 1.14, -0.018 * S],
        [L.rCuffOuter * 1.20, 0],
        [L.rCuffOuter * 1.14, 0.018 * S],
        [0, 0.018 * S]
    ], 16);
    const cuffRing = makeMesh('cannon_cuff_collar_ring', cuffRingGeo, matBrass);
    cuffRing.position.set(0, L.receiverY, L.cuffZ - L.cuffLen * 0.34);
    cuffRing.rotation.x = Math.PI * 0.5;
    animGroup.add(cuffRing);
    cuffRingGeo.dispose();

    const clampTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.72, 0.044 * S, L.cuffLen * 0.82, 0.014 * S, 2, 2.5));
    const clampTop = makeMesh('cannon_cuff_pad_top', clampTopGeo, matArmor);
    clampTop.position.set(0, L.receiverY + L.rCuffOuter * 0.88, L.cuffZ + 0.01 * S);
    animGroup.add(clampTop);
    clampTopGeo.dispose();

    const clampBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.64, 0.036 * S, L.cuffLen * 0.76, 0.012 * S, 2, 2.5));
    const clampBot = makeMesh('cannon_cuff_pad_bot', clampBotGeo, matGrip);
    clampBot.position.set(0, L.receiverY - L.rCuffOuter * 0.84, L.cuffZ + 0.01 * S);
    animGroup.add(clampBot);
    clampBotGeo.dispose();

    const rearVentGeo = makeRecessedPanel(0.056 * S, 0.046 * S, 0.024 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
    for (const sx of [-1, 1]) {
        const vent = makeMesh(`cannon_rear_vent_${sx > 0 ? 'l' : 'r'}`, rearVentGeo, matBarrel);
        vent.position.set(sx * (L.rCuffOuter * 0.44), L.receiverY + 0.012 * S, L.cuffZ - L.cuffLen * 0.5 - 0.004 * S);
        animGroup.add(vent);

        makeStrutBetween(
            `cannon_guard_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.022 * S, -0.056 * S, -0.010 * S],
            [sx * (L.rCuffOuter * 0.52), L.receiverY - L.rCuffOuter * 0.72, L.cuffZ - 0.02 * S],
            0.011 * S, matTrim, { embed: 0.016 * S, parent: animGroup }
        );
    }
    rearVentGeo.dispose();

    // ---- 2. Inner Receiver Core & Sculpted Armored Outer Shroud ----
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverLen, 0.028 * S, 2, 2.65), 0.12);
    const receiverMesh = markNamedPart(makeMesh('cannon_receiver_core', recGeo, matTrim));
    receiverMesh.position.set(0, L.receiverY, L.receiverZ);
    animGroup.add(receiverMesh);
    recGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.165 * S, 0.068 * S],
        [0.245 * S, 0.062 * S],
        [0.275 * S, 0.140 * S],
        [0.220 * S, 0.212 * S],
        [0.020 * S, 0.222 * S],
        [-0.145 * S, 0.210 * S],
        [-0.185 * S, 0.148 * S]
    ], L.shroudW, 0.018 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }), 0.14);
    const shroudMesh = markNamedPart(makeMesh('cannon_upper_shroud', shroudGeo, matArmor));
    shroudMesh.position.set(0, 0, 0);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    const lowerChinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.84, 0.068 * S, 0.26 * S, 0.016 * S, 2, 2.5));
    const lowerChin = makeMesh('cannon_lower_shroud', lowerChinGeo, matArmor);
    lowerChin.position.set(0, 0.056 * S, 0.135 * S);
    animGroup.add(lowerChin);
    lowerChinGeo.dispose();

    for (const sx of [-1, 1]) {
        const intakeGeo = makeRecessedPanel(0.024 * S, 0.066 * S, 0.145 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const intake = makeMesh(`cannon_side_intake_${sx > 0 ? 'l' : 'r'}`, intakeGeo, matTrim);
        intake.position.set(sx * (L.shroudW * 0.50 + 0.006 * S), 0.138 * S, 0.125 * S);
        animGroup.add(intake);
        intakeGeo.dispose();
    }

    // ---- 3. Top Optic Rail, Foregrip & Telemetry Display Housing ----
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.026 * S, 0.185 * S, 0.006 * S, 2, 2.4));
    const railBase = markNamedPart(makeMesh('cannon_optic_rail_base', railBaseGeo, matBarrel));
    railBase.position.set(0, L.railTopY - 0.022 * S, L.railCenterZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = makeRoundedBox(0.066 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const lug = makeMesh(`cannon_rail_lug_${i + 1}`, lugGeo, matTrim);
        lug.position.set(0, L.railTopY - 0.006 * S, L.railCenterZ - 0.066 * S + i * 0.044 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const foregripGeo = makeLatheProfile([
        [0, -0.052 * S],
        [0.022 * S, -0.052 * S],
        [0.026 * S, -0.036 * S],
        [0.020 * S, 0.010 * S],
        [0.028 * S, 0.048 * S],
        [0, 0.048 * S]
    ], 12);
    const foregrip = markNamedPart(makeMesh('cannon_foregrip_bar', foregripGeo, matGrip));
    foregrip.position.set(0, L.foregripY + 0.006 * S, L.foregripZ);
    foregrip.rotation.x = 0.22;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    const hudBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.032 * S, 0.088 * S, 0.008 * S, 2, 2.5));
    const hudBox = markNamedPart(makeMesh('cannon_telemetry_housing', hudBoxGeo, matTrim));
    hudBox.position.set(0, 0.224 * S, -0.095 * S);
    animGroup.add(hudBox);
    hudBoxGeo.dispose();

    const hudDecalMat = makeCanvasDecal('mat_mac_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 52px monospace';
        ctx2d.fillText('ION-98', 36, 90, w - 72);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#334455';
            ctx2d.fillRect(36 + i * 74, 128, 56, 48);
        }
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CHARGE 100%', 36, 224, w - 72);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('cannon_hud_decal', hudBox, hudDecalMat, [0.096 * S, 0.064 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const badgeMat = makeCanvasDecal('mat_mac_badge_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('MK-IV', 44, 118, w - 88);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(44, 146, w - 88, 18);
    }, { width: 256, height: 200, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('cannon_unit_badge', lowerChin, badgeMat, [0.078 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.04 * S, 0], parent: animGroup
    });

    // ---- 4. Dorsal Reactor Core (core_pivot) ----
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.125 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`cannon_reactor_frame_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBrass);
        rib.position.set(sx * 0.056 * S, L.coreY + 0.004 * S, L.coreZ);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.16);
    const crystalMesh = makeMesh('cannon_core_crystal', crystalGeo, matCore, false);
    crystalMesh.scale.set(0.85, 0.85, 1.35);
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.038 * S, 0.006 * S, 8, 16);
    const coreRing = makeMesh('cannon_core_ring', coreRingGeo, matBrass, false);
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const glassGeo = makeRoundedBox(0.088 * S, 0.040 * S, 0.105 * S, 0.016 * S, 2, 2.4);
    const reactorGlass = makeMesh('cannon_reactor_glass', glassGeo, matGlass, false);
    reactorGlass.position.set(0, L.coreY + 0.014 * S, L.coreZ);
    animGroup.add(reactorGlass);
    glassGeo.dispose();

    // ---- 5. Recoiling Heavy Barrel Assembly (prismatic_slide strictly -Z) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelBaseZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const barrelProfile = [
        [0, -0.065 * S],
        [L.rBarrelBase * 1.15, -0.065 * S],
        [L.rBarrelBase * 1.18, 0.08 * S],
        [L.rBarrelMid * 1.04, 0.10 * S],
        [L.rBarrelMid, L.barrelLen * 0.72],
        [L.rMuzzleOuter * 0.94, L.barrelLen * 0.78],
        [L.rMuzzleOuter, L.barrelLen * 0.94],
        [L.rMuzzleOuter * 0.88, L.barrelLen],
        [L.rBarrelMid * 0.68, L.barrelLen],
        [L.rBarrelMid * 0.64, L.barrelLen - 0.028 * S],
        [0, L.barrelLen - 0.028 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 18);
    const barrelMesh = markNamedPart(makeMesh('cannon_main_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilOffset.add(barrelMesh);
    barrelGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrelMid * 2.55, L.rBarrelMid * 2.55, 0.036 * S, 0.012 * S, 2, 2.5));
    for (let i = 0; i < 3; i++) {
        const zPos = L.barrelLen * (0.24 + i * 0.22);
        const collar = makeMesh(`cannon_barrel_collar_${i + 1}`, collarGeo, i === 1 ? matBrass : matTrim);
        collar.position.set(0, 0, zPos);
        recoilOffset.add(collar);
    }
    collarGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.barrelLen * 0.62, -0.016 * S],
        [L.barrelLen - 0.012 * S, -0.016 * S],
        [L.barrelLen - 0.028 * S, 0.032 * S],
        [L.barrelLen * 0.68, 0.026 * S]
    ], 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const finTop = markNamedPart(makeMesh('cannon_muzzle_fin_top', finGeo, matArmor));
    finTop.position.set(0, L.rMuzzleOuter * 0.94, 0);
    recoilOffset.add(finTop);

    const finBot = markNamedPart(makeMesh('cannon_muzzle_fin_bot', finGeo, matArmor));
    finBot.position.set(0, -L.rMuzzleOuter * 0.94, 0);
    finBot.rotation.z = Math.PI;
    recoilOffset.add(finBot);
    finGeo.dispose();

    const accelGeo = makeRoundedBox(0.014 * S, 0.022 * S, L.barrelLen * 0.56, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`cannon_plasma_rail_${sx > 0 ? 'l' : 'r'}`, accelGeo, matCore, false);
        rail.position.set(sx * (L.rBarrelMid * 1.16), 0, L.barrelLen * 0.44);
        recoilOffset.add(rail);
    }
    accelGeo.dispose();

    // ---- 6. Chunky 1.8x Brass Rivets (Vinyl Chibi Hardware) ----
    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const rivetPositions = [
        [L.shroudW * 0.50, 0.185 * S, -0.06 * S],
        [-L.shroudW * 0.50, 0.185 * S, -0.06 * S],
        [L.shroudW * 0.50, 0.185 * S, 0.19 * S],
        [-L.shroudW * 0.50, 0.185 * S, 0.19 * S],
        [L.shroudW * 0.34, 0.214 * S, 0.18 * S],
        [-L.shroudW * 0.34, 0.214 * S, 0.18 * S]
    ];
    for (let i = 0; i < rivetPositions.length; i++) {
        const riv = makeMesh(`cannon_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(rivetPositions[i][0], rivetPositions[i][1], rivetPositions[i][2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // ---- 7. Hero Asymmetry: Side Capacitor Pod (+X) & Coolant Drum (-X) ----
    if (L.hasSidePods) {
        const podX = L.shroudW * 0.50 + 0.042 * S;
        const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.105 * S, 0.155 * S, 0.016 * S, 2, 2.5));
        const podHousing = markNamedPart(makeMesh('cannon_capacitor_pod', podHousingGeo, matArmor));
        podHousing.position.set(podX, 0.132 * S, -0.015 * S);
        animGroup.add(podHousing);
        podHousingGeo.dispose();

        const bracketGeo = makeRoundedBox(0.056 * S, 0.064 * S, 0.11 * S, 0.008 * S, 2, 2.4);
        const bracket = makeMesh('cannon_pod_bracket', bracketGeo, matTrim);
        bracket.position.set(L.shroudW * 0.50 + 0.004 * S, 0.132 * S, -0.015 * S);
        animGroup.add(bracket);
        bracketGeo.dispose();

        const cellGeo = makeLatheProfile([
            [0, -0.022 * S],
            [0.018 * S, -0.022 * S],
            [0.020 * S, 0.016 * S],
            [0.014 * S, 0.026 * S],
            [0, 0.028 * S]
        ], 12);
        for (let i = 0; i < 3; i++) {
            const cell = makeMesh(`cannon_capacitor_cell_${i + 1}`, cellGeo, i === 1 ? matCore : matBrass);
            cell.position.set(podX + 0.006 * S, 0.132 * S + (i - 1) * 0.032 * S, 0.064 * S);
            cell.rotation.x = Math.PI * 0.5;
            animGroup.add(cell);
        }
        cellGeo.dispose();

        const antGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.035 * S, 0],
            [0.025 * S, 0],
            [-0.015 * S, 0.115 * S],
            [-0.045 * S, 0.105 * S]
        ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
        const antMesh = makeMesh('cannon_sensor_fin', antGeo, matTrim);
        antMesh.position.set(podX - 0.010 * S, 0.175 * S, -0.055 * S);
        animGroup.add(antMesh);
        antGeo.dispose();

        const drumX = -(L.shroudW * 0.50 + 0.048 * S);
        const drumGeo = makeLatheProfile([
            [0, -0.048 * S],
            [0.052 * S, -0.048 * S],
            [0.058 * S, -0.034 * S],
            [0.058 * S, 0.034 * S],
            [0.052 * S, 0.048 * S],
            [0, 0.048 * S]
        ], 16);
        const drumMesh = markNamedPart(makeMesh('cannon_coolant_drum', drumGeo, matTrim));
        drumMesh.position.set(drumX, 0.108 * S, -0.018 * S);
        drumMesh.rotation.z = Math.PI * 0.5;
        animGroup.add(drumMesh);
        drumGeo.dispose();

        const drumCapGeo = makeLatheProfile([
            [0, -0.010 * S],
            [0.040 * S, -0.010 * S],
            [0.034 * S, 0.012 * S],
            [0, 0.014 * S]
        ], 14);
        const drumCap = makeMesh('cannon_coolant_drum_cap', drumCapGeo, matBrass);
        drumCap.position.set(drumX - 0.050 * S, 0.108 * S, -0.018 * S);
        drumCap.rotation.z = Math.PI * 0.5;
        animGroup.add(drumCap);
        drumCapGeo.dispose();

        const conduitGeo = makeTaperedTube([
            [drumX + 0.010 * S, 0.062 * S, -0.018 * S],
            [drumX + 0.018 * S, 0.032 * S, 0.048 * S],
            [-(L.shroudW * 0.36), 0.052 * S, 0.105 * S]
        ], [0.013 * S, 0.012 * S, 0.013 * S], 12, 8);
        const conduit = makeMesh('cannon_feed_conduit', conduitGeo, matGrip);
        animGroup.add(conduit);
        conduitGeo.dispose();
    }

    // ---- 8. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilOffset, [0, 0, L.barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.004 * S, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([receiverMesh, shroudMesh, cuffMesh], {
        name: 'col_cannon_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(recoilOffset, {
        name: 'col_cannon_barrel', type: 'capsule', axis: 'z', parentNode: recoilOffset, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}