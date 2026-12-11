// Asset: argent_ballista_energy_bow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'argent_ballista_energy_bow',
    name: 'Argent Ballista Energy Bow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'ballista', 'energy_bow', 'crossbow', 'scifi', 'argent', 'ranged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.08 },
        limbSpan: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.05 },
        hasOpticSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Argent Siege Ballista',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.78, limbSpan: 0.86, hasOpticSight: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Recurve Arbalest',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.62, limbSpan: 0.66, hasOpticSight: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Titan Rail Ballista',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.94, limbSpan: 1.06, hasOpticSight: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Nightbow',
            values: { rarity: 'epic', accentColor: '#FF3B30', barrelLength: 0.86, limbSpan: 0.92, hasOpticSight: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Iron-Sight Heavy Prod',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.70, limbSpan: 1.00, hasOpticSight: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['argent_bolt_projectile', 'sentinel_power_armor', 'argent_aegis_shield', 'energy_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVolumetricShellPair, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.62, 0.94, 0.78);
    const limbSpan = clamp(options.limbSpan, 0.66, 1.06, 0.86);
    const hasOpticSight = options.hasOpticSight !== undefined ? Boolean(options.hasOpticSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, limbSpan, hasOpticSight, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { armor: '#9EB0C2', trim: '#5B6978', core: '#2A303A', grip: '#252930', leather: '#4C3626', glow: '#00E5FF' },
        epic: { armor: '#4B5263', trim: '#8F6AD6', core: '#20242E', grip: '#22252C', leather: '#3F2D3E', glow: '#FF3B6B' },
        legendary: { armor: '#B8C2CC', trim: '#D4A24C', core: '#2B3038', grip: '#23272F', leather: '#5A3A22', glow: '#FF4A2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLen = barrelLength * S;
    const limbHalfSpan = limbSpan * 0.5 * S;
    const receiverBotY = 0.068 * S;
    const receiverH = 0.148 * S;
    const receiverMidY = receiverBotY + receiverH * 0.5;
    const receiverTopY = receiverBotY + receiverH;
    const barrelY = receiverMidY + 0.018 * S;
    const riserZ = barrelLen * 0.66;
    const muzzleZ = barrelLen + 0.04 * S;

    const L = strictLayout({
        S,
        barrelLen,
        limbHalfSpan,
        hasOpticSight: hasOpticSight ? 1 : 0,
        rGrip: 0.027 * S,
        gripH: 0.155 * S,
        receiverW: 0.088 * S,
        receiverH,
        receiverBotY,
        receiverMidY,
        receiverTopY,
        receiverRearZ: -0.14 * S,
        receiverFrontZ: riserZ,
        barrelY,
        riserZ,
        muzzleZ,
        stockRearZ: -0.35 * S,
        offhandZ: barrelLen * 0.36,
        camZ: riserZ - 0.15 * S,
        rCam: 0.044 * S,
        coreY: receiverMidY - 0.006 * S,
        coreZ: 0.13 * S,
        rCore: 0.036 * S,
        sledgeZ: 0.25 * S,
        recoilStroke: 0.11 * S,
        limbSplitY: 0.052 * S,
        railOffsetX: 0.042 * S
    });

    const matArmor = makeMat('mat_ballista_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ballista_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_ballista_core', 'primary_surface', {
        color: pal.core, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_ballista_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matLeather = makeMat('mat_ballista_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_ballista_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEnergy = makeMat('mat_ballista_energy', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_ballista_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: 0.26, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matEnergy, { pulseHz: 1.35, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ballista_armor) matByName.mat_ballista_armor.color.set(p.armor);
        if (matByName.mat_ballista_trim) matByName.mat_ballista_trim.color.set(p.trim);
        if (matByName.mat_ballista_core) matByName.mat_ballista_core.color.set(p.core);
        if (matByName.mat_ballista_leather) matByName.mat_ballista_leather.color.set(p.leather);
        if (matByName.mat_ballista_energy) {
            matByName.mat_ballista_energy.color.set(g);
            setDayEmissive(matByName.mat_ballista_energy, g, 0.42);
            setNightEmissive(matByName.mat_ballista_energy, g, 1.55);
        }
        if (matByName.mat_ballista_halo) {
            matByName.mat_ballista_halo.color.set(g);
            setDayEmissive(matByName.mat_ballista_halo, g, 0.28);
            setNightEmissive(matByName.mat_ballista_halo, g, 1.15);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0]) & Trigger Assembly
    const gripGroup = markNamedPart(makeGroup('ballista_grip_assembly'));
    const gripLatheGeo = makeLatheProfile([
        [0, -0.088 * S],
        [L.rGrip * 1.15, -0.084 * S],
        [L.rGrip * 1.02, -0.055 * S],
        [L.rGrip * 0.96, 0.0],
        [L.rGrip * 1.06, 0.052 * S],
        [L.rGrip * 1.18, 0.086 * S],
        [0, 0.090 * S]
    ], 14, [0.84, 1.0, 1.18]);
    const gripShaft = makeMesh('grip_shaft', gripLatheGeo, matGrip);
    gripShaft.rotation.x = -0.22;
    gripGroup.add(gripShaft);
    gripLatheGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -0.058 * S, 0.052 * S, {
        turns: 3.5, thickness: 0.005 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('grip_leather_wrap', wrapGeo, matLeather);
    gripWrap.scale.set(0.84, 1.0, 1.18);
    gripWrap.rotation.x = -0.22;
    gripGroup.add(gripWrap);
    wrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.032 * S, 0.072 * S, 0.009 * S, 2, 2.4));
    const gripPommel = makeMesh('grip_pommel_cap', pommelGeo, matTrim);
    gripPommel.position.set(0, -0.094 * S, -0.018 * S);
    gripPommel.rotation.x = -0.22;
    gripGroup.add(gripPommel);
    pommelGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, 0.078 * S],
        [0.095 * S, 0.078 * S],
        [0.092 * S, 0.014 * S],
        [0.018 * S, -0.006 * S],
        [0.012 * S, 0.012 * S],
        [0.074 * S, 0.026 * S],
        [0.076 * S, 0.064 * S],
        [0.015 * S, 0.064 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const trigGuard = makeMesh('trigger_guard', trigGuardGeo, matCore);
    gripGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = makeRoundedBox(0.014 * S, 0.038 * S, 0.018 * S, 0.004 * S, 2, 2.2);
    const triggerShoe = makeMesh('trigger_shoe', triggerGeo, matTrim);
    triggerShoe.position.set(0, 0.044 * S, 0.048 * S);
    triggerShoe.rotation.x = 0.28;
    gripGroup.add(triggerShoe);
    triggerGeo.dispose();
    animGroup.add(gripGroup);

    // 2. Heavy Buttstock & Cheek Rest (strictly z < 0)
    const stockGroup = markNamedPart(makeGroup('ballista_buttstock'));
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.10 * S, L.receiverTopY - 0.012 * S],
        [-0.33 * S, L.receiverTopY - 0.024 * S],
        [-0.34 * S, L.receiverBotY - 0.065 * S],
        [-0.25 * S, L.receiverBotY - 0.058 * S],
        [-0.14 * S, L.receiverBotY + 0.008 * S],
        [-0.08 * S, L.receiverBotY + 0.012 * S]
    ], 0.064 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.12);
    const stockBody = makeMesh('stock_chassis', stockGeo, matCore);
    stockGroup.add(stockBody);
    stockGeo.dispose();

    const buttpadGeo = makeRoundedBox(0.072 * S, 0.185 * S, 0.034 * S, 0.012 * S, 2, 2.3);
    const buttpad = makeMesh('stock_buttpad', buttpadGeo, matGrip);
    buttpad.position.set(0, L.receiverMidY - 0.034 * S, L.stockRearZ + 0.006 * S);
    stockGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.034 * S, 0.155 * S, 0.010 * S, 2, 2.5));
    const cheekRest = makeMesh('stock_cheek_rest', cheekRestGeo, matArmor);
    cheekRest.position.set(0, L.receiverTopY - 0.006 * S, -0.215 * S);
    stockGroup.add(cheekRest);
    cheekRestGeo.dispose();

    const stockTrimGeo = makeRoundedBox(0.078 * S, 0.026 * S, 0.12 * S, 0.006 * S, 2, 2.4);
    const stockTrim = makeMesh('stock_lower_brace', stockTrimGeo, matTrim);
    stockTrim.position.set(0, L.receiverBotY - 0.026 * S, -0.22 * S);
    stockTrim.rotation.x = 0.28;
    stockGroup.add(stockTrim);
    stockTrimGeo.dispose();
    animGroup.add(stockGroup);

    // 3. Main Receiver Spine, Side Armor Cheek Plates & Recessed Heat Vents
    const receiverLen = L.receiverFrontZ - L.receiverRearZ;
    const receiverCenterZ = (L.receiverRearZ + L.receiverFrontZ) * 0.5;
    const coreSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.receiverW, L.receiverH, receiverLen, 0.016 * S, 2, 2.55
    ));
    const coreSpine = markNamedPart(makeMesh('receiver_core_spine', coreSpineGeo, matCore));
    coreSpine.position.set(0, L.receiverMidY, receiverCenterZ);
    animGroup.add(coreSpine);
    coreSpineGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.11 * S, L.receiverBotY + 0.018 * S],
        [L.riserZ - 0.04 * S, L.receiverBotY + 0.012 * S],
        [L.riserZ - 0.01 * S, L.receiverTopY - 0.018 * S],
        [0.02 * S, L.receiverTopY + 0.004 * S],
        [-0.12 * S, L.receiverTopY - 0.014 * S]
    ], 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);

    const cheekMeshes = [];
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = makeMesh(`receiver_armor_plate_${tag}`, cheekGeo, matArmor);
        cheek.position.set(sx * (L.receiverW * 0.5 + 0.007 * S), 0, 0);
        animGroup.add(cheek);
        cheekMeshes.push(cheek);

        const ventGeo = makeRecessedPanel(
            0.020 * S, 0.068 * S, 0.145 * S, 0.012 * S, 0.011 * S, 0.004 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        );
        const vent = makeMesh(`receiver_heat_vent_${tag}`, ventGeo, matTrim);
        vent.position.set(sx * (L.receiverW * 0.5 + 0.020 * S), L.receiverMidY + 0.004 * S, 0.28 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }
    cheekGeo.dispose();

    const underguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.042 * S, L.riserZ - 0.08 * S, 0.010 * S, 2, 2.4));
    const underguard = markNamedPart(makeMesh('receiver_handguard_lower', underguardGeo, matArmor));
    underguard.position.set(0, L.receiverBotY - 0.014 * S, (0.10 * S + L.riserZ) * 0.5);
    animGroup.add(underguard);
    underguardGeo.dispose();

    const foregripGeo = makeRoundedBox(0.048 * S, 0.088 * S, 0.062 * S, 0.012 * S, 2, 2.4);
    const foregrip = markNamedPart(makeMesh('foregrip_offhand', foregripGeo, matGrip));
    foregrip.position.set(0, L.receiverBotY - 0.064 * S, L.offhandZ);
    foregrip.rotation.x = 0.24;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    // 4. Twin Magnetic Accelerator Rails (zero-obstruction +Z bore corridor)
    const railLen = L.muzzleZ - 0.12 * S;
    const railCenterZ = (0.12 * S + L.muzzleZ) * 0.5;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, railLen, 0.008 * S, 2, 2.5));
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.026 * S],
        [0.095 * S, -0.016 * S],
        [0.115 * S, 0.004 * S],
        [0.072 * S, 0.028 * S],
        [0, 0.024 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
    const conduitGeo = makeRoundedBox(0.010 * S, 0.012 * S, railLen * 0.82, 0.003 * S, 2, 2.2);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`accelerator_rail_${tag}`, railGeo, matArmor));
        rail.position.set(sx * L.railOffsetX, L.barrelY, railCenterZ);
        animGroup.add(rail);

        const prong = makeMesh(`muzzle_prong_${tag}`, prongGeo, matTrim);
        prong.position.set(sx * (L.railOffsetX + 0.004 * S), L.barrelY, L.muzzleZ - 0.115 * S);
        animGroup.add(prong);

        const conduit = makeMesh(`rail_energy_strip_${tag}`, conduitGeo, matEnergy, false);
        conduit.position.set(sx * (L.railOffsetX - 0.014 * S), L.barrelY, railCenterZ);
        animGroup.add(conduit);
    }
    railGeo.dispose();
    prongGeo.dispose();
    conduitGeo.dispose();

    const lowerBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railOffsetX * 2.1, 0.026 * S, 0.10 * S, 0.006 * S, 2, 2.4));
    const lowerBridge = makeMesh('muzzle_lower_yoke', lowerBridgeGeo, matCore);
    lowerBridge.position.set(0, L.barrelY - 0.036 * S, L.muzzleZ - 0.075 * S);
    animGroup.add(lowerBridge);
    lowerBridgeGeo.dispose();

    // 5. Forward Riser Yoke, Twin Split-Limb Ballista Prods, Rotary Cams & Energy Bowstring
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.11 * S, -0.045 * S],
        [0.11 * S, -0.045 * S],
        [0.145 * S, 0.018 * S],
        [0.085 * S, 0.068 * S],
        [-0.085 * S, 0.068 * S],
        [-0.145 * S, 0.018 * S]
    ], 0.142 * S, 0.010 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const riserMesh = markNamedPart(makeMesh('ballista_riser_yoke', riserGeo, matTrim));
    riserMesh.position.set(0, L.barrelY, L.riserZ);
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const camGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rCam * 0.92, -0.016 * S],
        [L.rCam, -0.009 * S],
        [L.rCam * 0.72, 0.0],
        [L.rCam, 0.009 * S],
        [L.rCam * 0.92, 0.016 * S],
        [0, 0.016 * S]
    ], 16);
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const spanX = sx * L.limbHalfSpan;
        const limbPts = [
            [sx * 0.082 * S, L.riserZ + 0.025 * S],
            [sx * (L.limbHalfSpan * 0.48), L.riserZ + 0.008 * S],
            [sx * (L.limbHalfSpan * 0.88), L.camZ + 0.042 * S],
            [spanX, L.camZ],
            [sx * (L.limbHalfSpan * 0.82), L.camZ - 0.024 * S],
            [sx * (L.limbHalfSpan * 0.44), L.riserZ - 0.048 * S],
            [sx * 0.072 * S, L.riserZ - 0.036 * S]
        ];
        const limbPtsOrdered = sx > 0 ? limbPts : [...limbPts].reverse();
        const limbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            limbPtsOrdered, 0.028 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 }
        ), 0.14);

        for (const sy of [-1, 1]) {
            const vTag = sy > 0 ? 'upper' : 'lower';
            const limbMesh = markNamedPart(makeMesh(`ballista_limb_${vTag}_${tag}`, limbGeo, matArmor));
            limbMesh.position.set(0, L.barrelY + sy * L.limbSplitY, 0);
            animGroup.add(limbMesh);
        }
        limbGeo.dispose();

        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.132 * S, 0.086 * S, 0.012 * S, 2, 2.5));
        const pocket = makeMesh(`limb_pocket_shroud_${tag}`, shieldGeo, matCore);
        pocket.position.set(sx * (L.limbHalfSpan * 0.28), L.barrelY, L.riserZ - 0.012 * S);
        pocket.rotation.y = -sx * 0.24;
        animGroup.add(pocket);
        shieldGeo.dispose();

        const forkStrut = makeStrutBetween(
            `cam_fork_axle_${tag}`,
            [spanX, L.barrelY - L.limbSplitY, L.camZ],
            [spanX, L.barrelY + L.limbSplitY, L.camZ],
            0.013 * S, matTrim, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
        );
        markNamedPart(forkStrut);

        const camWheel = markNamedPart(makeMesh(`rotary_cam_${tag}`, camGeo, matCore));
        camWheel.position.set(spanX, L.barrelY, L.camZ);
        animGroup.add(camWheel);

        const camGlowGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const camGlow = makeMesh(`cam_emitter_${tag}`, camGlowGeo, matEnergy, false);
        camGlow.position.set(spanX, L.barrelY, L.camZ - 0.022 * S);
        animGroup.add(camGlow);
        camGlowGeo.dispose();

        const energyString = makeStrutBetween(
            `argent_bowstring_${tag}`,
            [spanX, L.barrelY, L.camZ - 0.016 * S],
            [sx * 0.022 * S, L.barrelY, L.sledgeZ - 0.048 * S],
            0.0065 * S, matEnergy, { embed: 0.010 * S, radialSeg: 8, shadow: false, parent: animGroup }
        );
        markNamedPart(energyString);

        for (const sy of [-1, 1]) {
            const riv = makeMesh(`riser_rivet_${tag}_${sy > 0 ? 'u' : 'd'}`, rivetGeo, matArmor);
            riv.position.set(sx * 0.092 * S, L.barrelY + sy * 0.052 * S, L.riserZ + 0.048 * S);
            animGroup.add(riv);
        }
    }
    camGeo.dispose();
    rivetGeo.dispose();

    // 6. Standard Energy Core (`core_pivot`) with Volumetric Aura
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    const corePair = makeVolumetricShellPair('argent_core_crystal', coreGeo, matEnergy, matHalo, {
        coreScale: 0.78, gltfSafeOpaqueCore: true
    });
    corePivot.add(corePair.group);
    coreGeo.dispose();

    // 7. Prismatic Recoil Sledge & Primed Argent Energy Bolt (`recoil_slide_pivot`, slides -Z only)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.sledgeZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const sledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.108 * S, 0.008 * S, 2, 2.4));
    const sledgeMesh = makeMesh('draw_sledge_block', sledgeGeo, matTrim);
    sledgeMesh.position.set(0, -0.006 * S, -0.020 * S);
    recoilPivot.add(sledgeMesh);
    sledgeGeo.dispose();

    const boltLen = Math.max(0.24 * S, L.muzzleZ - L.sledgeZ - 0.04 * S);
    const boltShaftGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S, 0.004 * S],
        [0.010 * S, boltLen * 0.74],
        [0.022 * S, boltLen * 0.80],
        [0.004 * S, boltLen],
        [0, boltLen]
    ], 10);
    const boltMesh = makeMesh('argent_plasma_bolt', boltShaftGeo, matEnergy, false);
    boltMesh.rotation.x = Math.PI * 0.5;
    boltMesh.position.set(0, 0.004 * S, -0.012 * S);
    recoilPivot.add(boltMesh);
    boltShaftGeo.dispose();

    // 8. Structure Knob: Elevated Holographic Optic Sight (adds/removes meshes)
    if (hasOpticSight) {
        const opticGroup = markNamedPart(makeGroup('ballista_optic_assembly'));
        const railRiserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.028 * S, 0.195 * S, 0.006 * S, 2, 2.4));
        const railRiser = makeMesh('optic_rail_base', railRiserGeo, matCore);
        railRiser.position.set(0, L.receiverTopY + 0.008 * S, 0.08 * S);
        opticGroup.add(railRiser);
        railRiserGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.042 * S, 0],
            [0.042 * S, 0],
            [0.046 * S, 0.058 * S],
            [0.026 * S, 0.078 * S],
            [-0.026 * S, 0.078 * S],
            [-0.046 * S, 0.058 * S]
        ], 0.095 * S, 0.005 * S, {
            axis: 'z',
            cornerRadius: 0.008 * S,
            bevelSegments: 2,
            holes: [[
                [-0.028 * S, 0.016 * S],
                [0.028 * S, 0.016 * S],
                [0.030 * S, 0.054 * S],
                [0.018 * S, 0.064 * S],
                [-0.018 * S, 0.064 * S],
                [-0.030 * S, 0.054 * S]
            ]]
        }), 0.14);
        const opticHood = makeMesh('optic_armored_hood', hoodGeo, matArmor);
        opticHood.position.set(0, L.receiverTopY + 0.018 * S, 0.075 * S);
        opticGroup.add(opticHood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.056 * S, 0.046 * S, 0.008 * S, 0.003 * S, 2, 2.2);
        const opticLens = makeMesh('optic_holo_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, L.receiverTopY + 0.058 * S, 0.082 * S);
        opticGroup.add(opticLens);
        lensGeo.dispose();

        const dialGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.2);
        const opticDial = makeMesh('optic_windage_dial', dialGeo, matTrim);
        opticDial.position.set(-0.046 * S, L.receiverTopY + 0.044 * S, 0.075 * S);
        opticGroup.add(opticDial);
        dialGeo.dispose();
        animGroup.add(opticGroup);
    }

    // 9. 512px Receiver Telemetry & Argent Crest Decals
    const badgeMat = makeCanvasDecal('mat_ballista_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 30, w - 56, 26);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARGENT-09', w * 0.5, h * 0.54, w - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CHARGE 100%', w * 0.5, h * 0.78, w - 52);
    }, {
        width: 512, height: 256, roughness: 0.24, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    if (cheekMeshes[0]) {
        mountSurfaceDecal('receiver_telemetry_r', cheekMeshes[0], badgeMat, [0.145 * S, 0.072 * S], {
            face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [-0.04 * S, 0.0], parent: animGroup
        });
    }
    if (cheekMeshes[1]) {
        mountSurfaceDecal('receiver_telemetry_l', cheekMeshes[1], badgeMat, [0.145 * S, 0.072 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.04 * S, 0.0], parent: animGroup
        });
    }

    // 10. Strongly-Bound Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.receiverBotY - 0.064 * S, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('optic_rail', animGroup, [0, L.receiverTopY + (hasOpticSight ? 0.098 * S : 0.004 * S), 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'tool']
    });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.015 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });

    addCollider({
        name: 'col_ballista_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.receiverMidY, (L.stockRearZ + L.muzzleZ) * 0.5],
        halfExtents: [0.075 * S, 0.14 * S, (L.muzzleZ - L.stockRearZ) * 0.5],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_ballista_limbs',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.barrelY, (L.camZ + L.riserZ) * 0.5],
        halfExtents: [L.limbHalfSpan + 0.03 * S, L.limbSplitY + 0.04 * S, 0.12 * S],
        layer: 'equipment'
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