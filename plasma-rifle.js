// Asset: plasma_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'plasma_rifle',
    name: 'Vanguard Plasma Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_rifle', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'rifle', 'plasma', 'scifi', 'trooper', 'firearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'holo_optic', options: ['holo_optic', 'iron_sights', 'heavy_scope'] },
        hasUnderbarrelCell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Plasma Rifle', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.42, attachmentStyle: 'holo_optic', hasUnderbarrelCell: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Plasma Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.30, attachmentStyle: 'iron_sights', hasUnderbarrelCell: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Rail Marksman', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, attachmentStyle: 'heavy_scope', hasUnderbarrelCell: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Pulse', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.46, attachmentStyle: 'holo_optic', hasUnderbarrelCell: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Striker Railgun', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.50, attachmentStyle: 'heavy_scope', hasUnderbarrelCell: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_trooper_hero', 'plasma_bolt_projectile', 'energy_cell_pickup', 'tactical_holo_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.30, 0.56, 0.42);
    const attachmentStyle = pick(options.attachmentStyle, ['holo_optic', 'iron_sights', 'heavy_scope'], 'holo_optic');
    const hasUnderbarrelCell = options.hasUnderbarrelCell !== undefined ? Boolean(options.hasUnderbarrelCell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, attachmentStyle, hasUnderbarrelCell, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { armor: '#B8C4D0', frame: '#3A414A', trim: '#7A8694', grip: '#2B3038', cable: '#3A4654', glow: '#00E5FF' },
        epic: { armor: '#4B5568', frame: '#282E38', trim: '#8F7AE6', grip: '#252830', cable: '#3C3654', glow: '#A371F7' },
        legendary: { armor: '#DCE4EC', frame: '#343B46', trim: '#D4A24C', grip: '#2E333B', cable: '#4A3A2E', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        recW: 0.086 * S,
        shroudW: 0.098 * S,
        recMinZ: -0.095 * S,
        recMaxZ: 0.190 * S,
        lowerY: 0.092 * S,
        upperY: 0.158 * S,
        barrelY: 0.146 * S,
        barrelLen: barrelLength * S,
        muzzleZ: (0.190 + barrelLength) * S,
        stockRearZ: -0.308 * S,
        foregripZ: (0.190 + Math.min(barrelLength * 0.42, 0.18)) * S,
        foregripY: 0.052 * S,
        railTopY: 0.206 * S,
        rGrip: 0.022 * S,
        rBarrel: 0.021 * S,
        rCoil: 0.036 * S,
        rScope: 0.024 * S,
        rCell: 0.028 * S,
        recoilStroke: 0.044 * S
    });

    const matArmor = makeMat('mat_wpn_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_wpn_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCable = makeMat('mat_wpn_cable', 'secondary_trim', {
        color: pal.cable, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_wpn_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matPlasma = makeMat('mat_wpn_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_armor) matByName.mat_wpn_armor.color.set(p.armor);
        if (matByName.mat_wpn_frame) matByName.mat_wpn_frame.color.set(p.frame);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_cable) matByName.mat_wpn_cable.color.set(p.cable);
        if (matByName.mat_wpn_plasma) {
            matByName.mat_wpn_plasma.color.set(g);
            setDayEmissive(matByName.mat_wpn_plasma, g, 0.42);
            setNightEmissive(matByName.mat_wpn_plasma, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (locked at grip-center [0, 0, 0]) & Trigger Assembly
    const gripPts = [
        [0, -0.072 * S], [L.rGrip * 1.16, -0.072 * S], [L.rGrip * 1.24, -0.056 * S],
        [L.rGrip * 0.98, -0.018 * S], [L.rGrip * 1.06, 0.018 * S], [L.rGrip * 0.96, 0.056 * S],
        [L.rGrip * 1.10, 0.076 * S], [0, 0.076 * S]
    ];
    const gripGeo = makeLatheProfile(gripPts, 14, [0.88, 1.0, 1.26]);
    const pistolGrip = markNamedPart(makeMesh('rifle_pistol_grip', gripGeo, matGrip));
    pistolGrip.position.set(0, -0.004 * S, -0.004 * S);
    pistolGrip.rotation.x = 0.25;
    animGroup.add(pistolGrip);
    gripGeo.dispose();

    const gripPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.062 * S, 0.007 * S, 2, 2.4));
    const gripPommel = makeMesh('rifle_grip_pommel', gripPommelGeo, matTrim);
    gripPommel.position.set(0, -0.074 * S, -0.024 * S);
    gripPommel.rotation.x = 0.25;
    animGroup.add(gripPommel);
    gripPommelGeo.dispose();

    const guardPts = [
        [0.014 * S, 0.064 * S], [0.106 * S, 0.064 * S], [0.096 * S, 0.004 * S],
        [0.020 * S, 0.004 * S], [0.028 * S, 0.018 * S], [0.084 * S, 0.018 * S],
        [0.090 * S, 0.052 * S], [0.014 * S, 0.052 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const trigGuard = makeMesh('rifle_trigger_guard', trigGuardGeo, matFrame);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.056 * S, 0.066 * S], {
        role: 'trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const trigGeo = makeBeveledExtrude([
        [-0.005 * S, 0], [0.007 * S, 0], [0.002 * S, -0.022 * S],
        [-0.010 * S, -0.036 * S], [-0.015 * S, -0.030 * S], [-0.006 * S, -0.016 * S]
    ], 0.011 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
    triggerPivot.add(makeMesh('rifle_trigger', trigGeo, matTrim));
    trigGeo.dispose();

    // 2. Sculpted Buttstock, Cheek Rest, Rubber Buttpad & Thumbhole Brace
    const stockPts = [
        [L.recMinZ + 0.022 * S, 0.168 * S], [-0.215 * S, 0.162 * S], [L.stockRearZ + 0.012 * S, 0.154 * S],
        [L.stockRearZ, 0.028 * S], [-0.245 * S, 0.022 * S], [-0.185 * S, 0.068 * S],
        [L.recMinZ + 0.016 * S, 0.072 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, 0.064 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const stockMesh = markNamedPart(makeMesh('rifle_buttstock', stockGeo, matArmor));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttpadGeo = makeRoundedBox(0.070 * S, 0.136 * S, 0.026 * S, 0.009 * S, 2, 2.5);
    const buttpad = makeMesh('rifle_buttpad', buttpadGeo, matGrip);
    buttpad.position.set(0, 0.092 * S, L.stockRearZ - 0.008 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.032 * S, 0.132 * S, 0.010 * S, 2, 2.5));
    const cheekRest = makeMesh('rifle_cheek_rest', cheekGeo, matGrip);
    cheekRest.position.set(0, 0.170 * S, -0.195 * S);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    makeStrutBetween('rifle_stock_brace', [0, 0.036 * S, -0.252 * S], [0, -0.052 * S, -0.028 * S], [0.014 * S, 0.016 * S], matFrame, { embed: 0.018 * S, parent: animGroup });

    // 3. Lower & Upper Receiver Core + Armored Shroud + Side Heat-Sink Bays
    const lowerRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, 0.076 * S, 0.285 * S, 0.014 * S, 2, 2.5));
    const lowerRec = markNamedPart(makeMesh('rifle_lower_receiver', lowerRecGeo, matFrame));
    lowerRec.position.set(0, L.lowerY, 0.048 * S);
    animGroup.add(lowerRec);
    lowerRecGeo.dispose();

    const upperRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW, 0.072 * S, 0.140 * S, 0.016 * S, 2, 2.55));
    const upperRear = markNamedPart(makeMesh('rifle_upper_shroud_rear', upperRearGeo, matArmor));
    upperRear.position.set(0, L.upperY, -0.024 * S);
    animGroup.add(upperRear);
    upperRearGeo.dispose();

    const upperFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW, 0.078 * S, 0.088 * S, 0.015 * S, 2, 2.55));
    const upperFront = markNamedPart(makeMesh('rifle_upper_shroud_front', upperFrontGeo, matArmor));
    upperFront.position.set(0, L.upperY, 0.168 * S);
    animGroup.add(upperFront);
    upperFrontGeo.dispose();

    // Recessed side heat-sink bays (proud back planes, zero Z-fighting)
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.022 * S, 0.044 * S, 0.098 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`rifle_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sx * (L.recW * 0.5 + 0.004 * S), L.lowerY + 0.006 * S, 0.042 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Top Picatinny Rail Spine bridging rear & front upper shrouds over the plasma core chamber
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.340 * S, 0.005 * S, 2, 2.4));
    const topRail = markNamedPart(makeMesh('rifle_top_rail', topRailGeo, matFrame));
    topRail.position.set(0, L.railTopY - 0.009 * S, 0.105 * S);
    animGroup.add(topRail);
    topRailGeo.dispose();

    // 4. Prismatic Recoil Breech Slide + Left-Side Charging Handle
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0.170 * S, 0.015 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);
    const slideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 1.06, 0.036 * S, 0.108 * S, 0.010 * S, 2, 2.45));
    recoilOffset.add(makeMesh('rifle_breech_slide', slideGeo, matTrim));
    slideGeo.dispose();

    const handleGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const chargeHandle = makeMesh('rifle_charging_handle', handleGeo, matGrip);
    chargeHandle.position.set(L.shroudW * 0.62, 0.002 * S, -0.012 * S);
    recoilOffset.add(chargeHandle);
    handleGeo.dispose();

    // 5. Central Plasma Containment Chamber & Spinning Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.156 * S, 0.088 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    coreCrystalGeo.scale(0.85, 0.85, 1.48);
    corePivot.add(makeMesh('rifle_plasma_core', coreCrystalGeo, matPlasma, false));
    coreCrystalGeo.dispose();

    const coreCollarGeo = makeLatheProfile([
        [0, -0.009 * S], [0.034 * S, -0.009 * S], [0.038 * S, 0], [0.034 * S, 0.009 * S], [0, 0.009 * S]
    ], 14);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`rifle_core_cap_${sz > 0 ? 'f' : 'b'}`, coreCollarGeo, matTrim);
        cap.position.set(0, 0.156 * S, 0.088 * S + sz * 0.044 * S);
        cap.rotation.x = Math.PI * 0.5;
        animGroup.add(cap);
    }
    coreCollarGeo.dispose();

    const shieldGlassGeo = makeRoundedBox(0.008 * S, 0.052 * S, 0.082 * S, 0.003 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const glassPane = makeMesh(`rifle_core_glass_${sx > 0 ? 'l' : 'r'}`, shieldGlassGeo, matGlass, false);
        glassPane.position.set(sx * (L.shroudW * 0.44), 0.156 * S, 0.088 * S);
        animGroup.add(glassPane);
    }
    shieldGlassGeo.dispose();

    // 6. Accelerator Barrel, Magnetic Coils, Upper/Lower Shrouds & Sculpted Muzzle Brake (Zero +Z Obstruction)
    const innerBarrelLen = L.barrelLen + 0.016 * S;
    const innerBarrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.15, 0], [L.rBarrel * 1.05, innerBarrelLen * 0.84],
        [L.rBarrel * 0.90, innerBarrelLen], [0, innerBarrelLen]
    ], 16);
    const innerBarrel = markNamedPart(makeMesh('rifle_plasma_barrel', innerBarrelGeo, matFrame));
    innerBarrel.position.set(0, L.barrelY, L.recMaxZ - 0.022 * S);
    innerBarrel.rotation.x = Math.PI * 0.5;
    animGroup.add(innerBarrel);
    innerBarrelGeo.dispose();

    const handguardLen = Math.max(L.barrelLen - 0.072 * S, 0.20 * S);
    const upperShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.032 * S, handguardLen, 0.009 * S, 2, 2.5));
    const upperShroud = markNamedPart(makeMesh('rifle_barrel_shroud_top', upperShroudGeo, matArmor));
    upperShroud.position.set(0, L.barrelY + 0.036 * S, L.recMaxZ + handguardLen * 0.5 - 0.010 * S);
    animGroup.add(upperShroud);
    upperShroudGeo.dispose();

    const lowerShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.034 * S, handguardLen * 0.92, 0.010 * S, 2, 2.5));
    const lowerShroud = markNamedPart(makeMesh('rifle_handguard_bottom', lowerShroudGeo, matArmor));
    lowerShroud.position.set(0, L.barrelY - 0.042 * S, L.recMaxZ + handguardLen * 0.46 - 0.010 * S);
    animGroup.add(lowerShroud);
    lowerShroudGeo.dispose();

    // Magnetic accelerator coils & localized plasma ring vents
    const coilCount = barrelLength >= 0.48 ? 4 : 3;
    const coilGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rCoil, -0.012 * S], [L.rCoil * 1.08, 0], [L.rCoil, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const glowBandGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rCoil * 0.86, -0.006 * S], [L.rCoil * 0.90, 0], [L.rCoil * 0.86, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const coilStartZ = L.recMaxZ + 0.045 * S;
    const coilSpan = Math.max(handguardLen - 0.090 * S, 0.12 * S);
    for (let i = 0; i < coilCount; i++) {
        const u = coilCount > 1 ? i / (coilCount - 1) : 0.5;
        const cz = coilStartZ + u * coilSpan;
        const coil = makeMesh(`rifle_accel_coil_${i + 1}`, coilGeo, matTrim);
        coil.position.set(0, L.barrelY, cz);
        coil.rotation.x = Math.PI * 0.5;
        animGroup.add(coil);

        if (i < coilCount - 1) {
            const gz = cz + (coilSpan / (coilCount - 1)) * 0.5;
            const gRing = makeMesh(`rifle_plasma_vent_${i + 1}`, glowBandGeo, matPlasma, false);
            gRing.position.set(0, L.barrelY, gz);
            gRing.rotation.x = Math.PI * 0.5;
            animGroup.add(gRing);
        }
    }
    coilGeo.dispose();
    glowBandGeo.dispose();

    // Sculpted Muzzle Brake / Focal Emitter (terminates cleanly at muzzleZ - 0.002*S)
    const muzzleLen = 0.068 * S;
    const muzzleZBase = L.muzzleZ - muzzleLen - 0.002 * S;
    const muzzleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.038 * S, muzzleLen * 0.25], [0.034 * S, muzzleLen * 0.72],
        [0.040 * S, muzzleLen * 0.86], [0.030 * S, muzzleLen], [0, muzzleLen]
    ], 16);
    const muzzleBrake = markNamedPart(makeMesh('rifle_muzzle_emitter', muzzleGeo, matFrame));
    muzzleBrake.position.set(0, L.barrelY, muzzleZBase);
    muzzleBrake.rotation.x = Math.PI * 0.5;
    animGroup.add(muzzleBrake);
    muzzleGeo.dispose();

    const prongPts = [
        [0, -0.022 * S], [muzzleLen * 0.85, -0.018 * S], [muzzleLen * 0.94, -0.008 * S],
        [muzzleLen * 0.94, 0.008 * S], [muzzleLen * 0.85, 0.018 * S], [0, 0.022 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const prong = makeMesh(`rifle_muzzle_fin_${sx > 0 ? 'l' : 'r'}`, prongGeo, matTrim);
        prong.position.set(sx * 0.036 * S, L.barrelY, muzzleZBase);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    // 7. Angled Foregrip + Optional Underbarrel Plasma Capacitor Cell (Structure Knob 1)
    const foregripGeo = makeLatheProfile([
        [0, -0.042 * S], [0.018 * S, -0.042 * S], [0.022 * S, -0.016 * S],
        [0.019 * S, 0.024 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]
    ], 12, [0.92, 1.0, 1.18]);
    const foregrip = markNamedPart(makeMesh('rifle_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.foregripY, L.foregripZ);
    foregrip.rotation.x = -0.18;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    if (hasUnderbarrelCell) {
        const cellGeo = makeLatheProfile([
            [0, -0.056 * S], [L.rCell * 0.92, -0.056 * S], [L.rCell, -0.042 * S],
            [L.rCell, 0.042 * S], [L.rCell * 0.92, 0.056 * S], [0, 0.056 * S]
        ], 14);
        const cellBody = markNamedPart(makeMesh('rifle_underbarrel_cell', cellGeo, matFrame));
        cellBody.position.set(0, 0.036 * S, 0.155 * S);
        cellBody.rotation.x = Math.PI * 0.5;
        animGroup.add(cellBody);
        cellGeo.dispose();

        const cellCapGeo = makeRoundedBox(0.064 * S, 0.046 * S, 0.022 * S, 0.007 * S, 2, 2.4);
        for (const sz of [-1, 1]) {
            const clampMesh = makeMesh(`rifle_cell_clamp_${sz > 0 ? 'f' : 'b'}`, cellCapGeo, matTrim);
            clampMesh.position.set(0, 0.052 * S, 0.155 * S + sz * 0.042 * S);
            animGroup.add(clampMesh);
        }
        cellCapGeo.dispose();

        const cellGlowGeo = makeRoundedBox(0.060 * S, 0.012 * S, 0.058 * S, 0.004 * S, 2, 2.3);
        const cellGlow = makeMesh('rifle_cell_charge_strip', cellGlowGeo, matPlasma, false);
        cellGlow.position.set(0, 0.036 * S, 0.155 * S);
        animGroup.add(cellGlow);
        cellGlowGeo.dispose();
    }

    // 8. Top Optic / Sight Attachment System (Structure Knob 2: holo_optic | iron_sights | heavy_scope)
    const opticZ = 0.072 * S;
    if (attachmentStyle === 'holo_optic') {
        const holoBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.118 * S, 0.006 * S, 2, 2.4));
        const holoBase = markNamedPart(makeMesh('rifle_holo_base', holoBaseGeo, matFrame));
        holoBase.position.set(0, L.railTopY + 0.008 * S, opticZ);
        animGroup.add(holoBase);
        holoBaseGeo.dispose();

        const hoodPts = [
            [-0.028 * S, 0], [0.028 * S, 0], [0.026 * S, 0.052 * S],
            [0.016 * S, 0.058 * S], [-0.016 * S, 0.058 * S], [-0.026 * S, 0.052 * S],
            [-0.018 * S, 0.044 * S], [0.018 * S, 0.044 * S], [0.018 * S, 0.008 * S], [-0.018 * S, 0.008 * S]
        ];
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.072 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
        const holoHood = markNamedPart(makeMesh('rifle_holo_hood', hoodGeo, matArmor));
        holoHood.position.set(0, L.railTopY + 0.014 * S, opticZ);
        animGroup.add(holoHood);
        hoodGeo.dispose();

        const holoLensGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.2);
        const holoLens = makeMesh('rifle_holo_lens', holoLensGeo, matGlass, false);
        holoLens.position.set(0, L.railTopY + 0.040 * S, opticZ);
        animGroup.add(holoLens);
        holoLensGeo.dispose();

        const reticleGeo = makeFaceted(new THREE.OctahedronGeometry(0.0055 * S, 0));
        const reticleDot = makeMesh('rifle_holo_reticle', reticleGeo, matPlasma, false);
        reticleDot.position.set(0, L.railTopY + 0.040 * S, opticZ + 0.005 * S);
        animGroup.add(reticleDot);
        reticleGeo.dispose();
    } else if (attachmentStyle === 'heavy_scope') {
        const scopeLen = 0.245 * S;
        const scopeY = L.railTopY + 0.044 * S;
        const scopeGeo = makeLatheProfile([
            [0, -scopeLen * 0.5], [L.rScope * 1.15, -scopeLen * 0.5], [L.rScope * 1.18, -scopeLen * 0.28],
            [L.rScope * 0.86, -scopeLen * 0.16], [L.rScope * 0.86, scopeLen * 0.18],
            [L.rScope * 1.32, scopeLen * 0.34], [L.rScope * 1.32, scopeLen * 0.5], [0, scopeLen * 0.5]
        ], 16);
        const scopeTube = markNamedPart(makeMesh('rifle_heavy_scope', scopeGeo, matFrame));
        scopeTube.position.set(0, scopeY, opticZ + 0.024 * S);
        scopeTube.rotation.x = Math.PI * 0.5;
        animGroup.add(scopeTube);
        scopeGeo.dispose();

        const ringGeo = makeRoundedBox(0.044 * S, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        for (const sz of [-1, 1]) {
            const mountRing = makeMesh(`rifle_scope_mount_${sz > 0 ? 'f' : 'b'}`, ringGeo, matTrim);
            mountRing.position.set(0, L.railTopY + 0.022 * S, opticZ + 0.024 * S + sz * 0.056 * S);
            animGroup.add(mountRing);
        }
        ringGeo.dispose();

        const lensGeo = makeLatheProfile([[0, -0.004 * S], [L.rScope * 1.14, -0.004 * S], [L.rScope * 1.14, 0.004 * S], [0, 0.004 * S]], 14);
        const frontLens = makeMesh('rifle_scope_front_lens', lensGeo, matGlass, false);
        frontLens.position.set(0, scopeY, opticZ + 0.024 * S + scopeLen * 0.5 + 0.002 * S);
        frontLens.rotation.x = Math.PI * 0.5;
        animGroup.add(frontLens);
        lensGeo.dispose();

        const dialGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 12);
        const topDial = makeMesh('rifle_scope_dial_top', dialGeo, matTrim);
        topDial.position.set(0, scopeY + L.rScope * 0.80, opticZ + 0.024 * S);
        animGroup.add(topDial);
        dialGeo.dispose();
    } else {
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.036 * S, 0.028 * S, 0.006 * S, 2, 2.4));
        const rearSight = markNamedPart(makeMesh('rifle_iron_sight_rear', rearSightGeo, matFrame));
        rearSight.position.set(0, L.railTopY + 0.014 * S, -0.026 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();

        const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.040 * S, 0.026 * S, 0.006 * S, 2, 2.4));
        const frontSight = markNamedPart(makeMesh('rifle_iron_sight_front', frontSightGeo, matArmor));
        frontSight.position.set(0, L.railTopY + 0.016 * S, 0.245 * S);
        animGroup.add(frontSight);
        frontSightGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const frontPip = makeMesh('rifle_iron_sight_pip', pipGeo, matPlasma, false);
        frontPip.position.set(0, L.railTopY + 0.034 * S, 0.245 * S);
        animGroup.add(frontPip);
        pipGeo.dispose();
    }

    // 9. Hero Asymmetry: Left-Side External Plasma Conduit + Rear Ammo HUD + Flank Serial Decal
    const conduitGeo = makeTaperedTube([
        [L.recW * 0.44, L.lowerY - 0.006 * S, 0.068 * S],
        [L.recW * 0.66, L.lowerY + 0.012 * S, 0.140 * S],
        [L.recW * 0.56, L.barrelY - 0.012 * S, 0.210 * S],
        [0.030 * S, L.barrelY - 0.014 * S, 0.248 * S]
    ], [0.009 * S, 0.011 * S, 0.010 * S, 0.008 * S], 14, 10, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('rifle_plasma_conduit', conduitGeo, matCable)));
    conduitGeo.dispose();

    const hudBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.038 * S, 0.032 * S, 0.007 * S, 2, 2.4));
    const hudBlock = markNamedPart(makeMesh('rifle_ammo_hud_housing', hudBlockGeo, matFrame));
    hudBlock.position.set(0, 0.186 * S, L.recMinZ + 0.012 * S);
    animGroup.add(hudBlock);
    hudBlockGeo.dispose();

    const ammoDecalMat = makeCanvasDecal('mat_wpn_ammo_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 148px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('98', w * 0.5, h * 0.46, w - 56);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? glowHex : '#233548';
            ctx2d.fillRect(36 + b * 74, h - 68, 58, 28);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rifle_ammo_hud_screen', hudBlock, ammoDecalMat, [0.044 * S, 0.024 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const serialDecalMat = makeCanvasDecal('mat_wpn_serial_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(8, 24, w - 16, h - 48);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(8, 24, 34, h - 48);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', 58, h * 0.44, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('PLASMA', 58, h * 0.72, w - 80);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('rifle_serial_badge', upperRear, serialDecalMat, [0.082 * S, 0.040 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY - 0.010 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.004 * S, opticZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([lowerRec, upperRear, upperFront, stockMesh, pistolGrip], {
        name: 'col_rifle_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([innerBarrel, upperShroud, lowerShroud, muzzleBrake], {
        name: 'col_rifle_barrel', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}