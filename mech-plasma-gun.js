// Asset: mech_plasma_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center
// 5-layer sci-fi mech plasma rifle with core_pivot reactor, -Z recoil_slide_pivot, and 3 top-rail attachments.

export const meta = {
    id: 'mech_plasma_gun',
    name: 'Mech Plasma Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'gun', 'plasma', 'mech', 'rifle', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.38, max: 0.74, step: 0.06 },
        shroudWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'holo_optic', options: ['iron_sights', 'holo_optic', 'heavy_capacitor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Plasma Cannon',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, shroudWidth: 0.16, attachmentStyle: 'holo_optic', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Plasma Carbine',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.38, shroudWidth: 0.12, attachmentStyle: 'iron_sights', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Titan Siege Blaster',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.74, shroudWidth: 0.22, attachmentStyle: 'heavy_capacitor', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Pulse Rifle',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.62, shroudWidth: 0.16, attachmentStyle: 'holo_optic', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Reactor Rifle',
            values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.50, shroudWidth: 0.20, attachmentStyle: 'heavy_capacitor', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scifi_mech_walker', 'plasma_energy_cell', 'plasma_bolt_projectile', 'mech_shoulder_cannon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.38, 0.74, 0.56);
    const shroudWidth = clamp(options.shroudWidth, 0.12, 0.22, 0.16);
    const attachmentStyle = pick(options.attachmentStyle, ['iron_sights', 'holo_optic', 'heavy_capacitor'], 'holo_optic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, shroudWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { primary: '#5A6E82', core: '#2A303A', metal: '#B8C4D0', trim: '#D4A24C', grip: '#2B2F36', glow: '#00E5FF' },
        epic: { primary: '#444E68', core: '#242832', metal: '#A8B4C8', trim: '#C93B4B', grip: '#252830', glow: '#A371F7' },
        legendary: { primary: '#D8E0E8', core: '#2E343E', metal: '#B8C4D0', trim: '#D4A24C', grip: '#2A2E35', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const recStartZ = -0.10 * S;
    const recLen = 0.36 * S;
    const recEndZ = recStartZ + recLen;
    const barrelLenScaled = barrelLength * S;
    const muzzleZ = recEndZ + barrelLenScaled;

    const L = strictLayout({
        S,
        gripLen: 0.19 * S,
        rGrip: 0.025 * S,
        recW: shroudWidth * S,
        recH: 0.155 * S,
        recLen,
        recStartZ,
        recEndZ,
        recY: 0.135 * S,
        barrelY: 0.155 * S,
        barrelLen: barrelLenScaled,
        rBarrel: 0.028 * S,
        rCoil: 0.044 * S,
        muzzleZ,
        stockLen: 0.21 * S,
        stockY: 0.115 * S,
        coreY: 0.165 * S,
        coreZ: recStartZ + recLen * 0.56,
        rCore: 0.036 * S,
        recoilStroke: Math.min(0.085 * S, barrelLenScaled * 0.16),
        foregripY: 0.015 * S,
        foregripZ: recEndZ + barrelLenScaled * 0.34,
        railTopY: 0.228 * S,
        rCanister: 0.024 * S,
        rRivet: 0.008 * S
    });

    const matPrimary = makeMat('mat_plasma_armor', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.45,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_plasma_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_plasma_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_plasma_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_plasma_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_plasma_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_plasma_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plasma_armor) matByName.mat_plasma_armor.color.set(p.primary);
        if (matByName.mat_plasma_core) matByName.mat_plasma_core.color.set(p.core);
        if (matByName.mat_plasma_metal) matByName.mat_plasma_metal.color.set(p.metal);
        if (matByName.mat_plasma_trim) matByName.mat_plasma_trim.color.set(p.trim);
        if (matByName.mat_plasma_glow) {
            matByName.mat_plasma_glow.color.set(g);
            setDayEmissive(matByName.mat_plasma_glow, g, 0.45);
            setNightEmissive(matByName.mat_plasma_glow, g, 1.55);
        }
    });

    // ---- 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0] for socket_grip) ----
    const gripOffset = makeOffsetGroup(animGroup, 'weapon_grip_offset', { rot: [-0.22, 0, 0], pos: [0, 0, 0] });
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matCore, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'main_pistol_grip'
    });
    gripOffset.add(markNamedPart(gripRes.group));

    // Trigger guard & trigger
    const tgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.015 * S, 0.075 * S], [0.095 * S, 0.075 * S], [0.105 * S, 0.008 * S],
        [0.015 * S, -0.005 * S], [-0.012 * S, 0.012 * S]
    ], 0.022 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2,
        holes: [[[0.008 * S, 0.056 * S], [0.078 * S, 0.056 * S], [0.084 * S, 0.020 * S], [0.014 * S, 0.014 * S]][0]]
    }), 0.12);
    const tgMesh = markNamedPart(makeMesh('weapon_trigger_guard', tgGeo, matCore));
    tgMesh.position.set(0, 0, 0);
    animGroup.add(tgMesh);
    tgGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.030 * S, 0.062 * S], [0.052 * S, 0.062 * S], [0.044 * S, 0.022 * S], [0.032 * S, 0.026 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const trigMesh = makeMesh('weapon_trigger', trigGeo, matTrim);
    animGroup.add(trigMesh);
    trigGeo.dispose();

    // ---- 2. Inner Receiver Chassis & Armored Shroud (Layer 1 & 2) ----
    const recCenterZ = L.recStartZ + L.recLen * 0.5;
    const innerRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, L.recH * 0.86, L.recLen * 1.04, 0.014 * S, 2, 2.55));
    const innerRec = markNamedPart(makeMesh('receiver_inner_core', innerRecGeo, matCore));
    innerRec.position.set(0, L.recY, recCenterZ);
    animGroup.add(innerRec);
    innerRecGeo.dispose();

    // Lower armor cradle
    const lowerHullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.94, L.recH * 0.44, L.recLen * 0.92, 0.014 * S, 2, 2.55, 1.08));
    const lowerHull = markNamedPart(makeMesh('receiver_lower_shroud', lowerHullGeo, matPrimary));
    lowerHull.position.set(0, L.recY - L.recH * 0.28, recCenterZ + 0.01 * S);
    animGroup.add(lowerHull);
    lowerHullGeo.dispose();

    // Upper sculpted armor cheek cowlings (left/right, leaving open central reactor bay for core_pivot)
    const cheekHalfX = L.recW * 0.34;
    const cheekW = L.recW * 0.34;
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.recStartZ + 0.01 * S, L.recY - 0.01 * S],
        [L.recEndZ + 0.04 * S, L.recY - 0.01 * S],
        [L.recEndZ + 0.01 * S, L.recY + L.recH * 0.56],
        [L.recStartZ + 0.04 * S, L.recY + L.recH * 0.56],
        [L.recStartZ - 0.01 * S, L.recY + L.recH * 0.22]
    ], cheekW, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    for (const [idx, sx] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'r' : 'l';
        const cheek = markNamedPart(makeMesh(`receiver_armor_cheek_${sideTag}`, cheekGeo, matPrimary));
        cheek.position.set(sx * cheekHalfX, 0, 0);
        animGroup.add(cheek);

        // Recessed side heat-vent louver panel on outer cheek
        const ventGeo = makeRecessedPanel(0.016 * S, 0.046 * S, 0.115 * S, 0.009 * S, 0.008 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`receiver_vent_${sideTag}`, ventGeo, matCore);
        vent.position.set(sx * (cheekHalfX + cheekW * 0.5 + 0.006 * S), L.recY + 0.025 * S, recCenterZ - 0.065 * S);
        animGroup.add(vent);
        ventGeo.dispose();

        // Trim shoulder bolster
        const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.085 * S, 0.006 * S, 2, 2.5));
        const bolster = makeMesh(`receiver_bolster_${sideTag}`, bolsterGeo, matTrim);
        bolster.position.set(sx * (L.recW * 0.48), L.recY - 0.028 * S, L.recEndZ - 0.04 * S);
        animGroup.add(bolster);
        bolsterGeo.dispose();
    }
    cheekGeo.dispose();

    // Rear receiver bulkhead cap (detail for back_34 view)
    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, L.recH * 0.78, 0.042 * S, 0.012 * S, 2, 2.5));
    const rearCap = markNamedPart(makeMesh('receiver_rear_bulkhead', rearCapGeo, matCore));
    rearCap.position.set(0, L.recY + 0.01 * S, L.recStartZ - 0.014 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    // Top Picatinny / mounting rail bridge
    const railBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.48, 0.022 * S, L.recLen * 0.84, 0.006 * S, 2, 2.6));
    const railBridge = markNamedPart(makeMesh('receiver_top_rail', railBridgeGeo, matCore));
    railBridge.position.set(0, L.railTopY - 0.011 * S, recCenterZ + 0.01 * S);
    animGroup.add(railBridge);
    railBridgeGeo.dispose();

    // ---- 3. Armored Buttstock (Z < 0, strict Z-order) ----
    const stockRearZ = L.recStartZ - L.stockLen;
    const stockUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [stockRearZ + 0.02 * S, L.stockY + 0.045 * S],
        [L.recStartZ + 0.02 * S, L.recY + 0.048 * S],
        [L.recStartZ + 0.02 * S, L.recY - 0.018 * S],
        [stockRearZ + 0.02 * S, L.stockY - 0.068 * S]
    ], L.recW * 0.56, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const stockBody = markNamedPart(makeMesh('weapon_buttstock_body', stockUpperGeo, matPrimary));
    animGroup.add(stockBody);
    stockUpperGeo.dispose();

    // Lower stock tie-bar connecting buttstock cleanly to pistol grip heel (closed structural loop)
    makeStrutBetween('stock_lower_brace', [0, L.stockY - 0.055 * S, stockRearZ + 0.05 * S], [0, -0.062 * S, -0.02 * S], [0.015 * S, 0.013 * S], matCore, {
        embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    // Rubber recoil buttpad at rear -Z
    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.62, 0.132 * S, 0.032 * S, 0.009 * S, 2, 2.5));
    const buttpad = markNamedPart(makeMesh('weapon_buttpad', buttpadGeo, matGrip));
    buttpad.position.set(0, L.stockY - 0.012 * S, stockRearZ + 0.008 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    // ---- 4. Plasma Battery Cell Magazine (forward of trigger guard) ----
    const magGroup = makeGroup('plasma_battery_cell');
    magGroup.position.set(0, 0.012 * S, 0.145 * S);
    magGroup.rotation.x = 0.16;
    const magBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.56, 0.148 * S, 0.088 * S, 0.012 * S, 2, 2.55));
    const magBody = makeMesh('battery_cell_casing', magBodyGeo, matCore);
    magGroup.add(magBody);
    magBodyGeo.dispose();

    const magFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.64, 0.028 * S, 0.098 * S, 0.008 * S, 2, 2.5));
    const magFoot = makeMesh('battery_cell_baseplate', magFootGeo, matTrim);
    magFoot.position.set(0, -0.068 * S, 0);
    magGroup.add(magFoot);
    magFootGeo.dispose();

    const chargeStripGeo = makeRoundedBox(L.recW * 0.60, 0.072 * S, 0.022 * S, 0.004 * S, 2, 2.5);
    const chargeStrip = makeMesh('battery_charge_strip', chargeStripGeo, matGlow, false);
    chargeStrip.position.set(0, -0.005 * S, 0.012 * S);
    magGroup.add(chargeStrip);
    chargeStripGeo.dispose();
    animGroup.add(markNamedPart(magGroup));

    // ---- 5. Energy Core Reactor (core_pivot) & Protective Strut Cage ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    const coreCrystal = makeMesh('plasma_reactor_crystal', coreCrystalGeo, matGlow, false);
    coreCrystal.scale.set(0.85, 0.85, 1.35);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.006 * S, 6, 14);
    const coreRing = makeMesh('plasma_reactor_ring', coreRingGeo, matTrim);
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // 4 protective cage ribs around the reactor bay
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `reactor_cage_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.recW * 0.36), L.coreY - 0.042 * S, L.coreZ + sz * 0.042 * S],
                [sx * (L.recW * 0.26), L.coreY + 0.052 * S, L.coreZ + sz * 0.036 * S],
                0.007 * S, matMetal, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // ---- 6. Asymmetric Mech Accents (Conduit Cable +X, Coolant Canister -X) ----
    const cableGeo = makeTaperedTube([
        [L.recW * 0.30, 0.015 * S, 0.145 * S],
        [L.recW * 0.56, 0.045 * S, 0.155 * S],
        [L.recW * 0.56, L.coreY - 0.01 * S, L.coreZ],
        [L.recW * 0.34, L.coreY, L.coreZ]
    ], 0.011 * S, 14, 8, { profile: 'round' });
    const cableMesh = markNamedPart(makeMesh('plasma_conduit_cable_l', cableGeo, matGrip));
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const canLen = 0.115 * S;
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -canLen * 0.5], [L.rCanister * 0.78, -canLen * 0.5],
        [L.rCanister, -canLen * 0.36], [L.rCanister, canLen * 0.36],
        [L.rCanister * 0.78, canLen * 0.5], [0, canLen * 0.5]
    ], 12), 0.12);
    const canister = markNamedPart(makeMesh('coolant_canister_r', canGeo, matMetal));
    canister.rotation.x = Math.PI * 0.5;
    canister.position.set(-(L.recW * 0.52), L.recY - 0.015 * S, L.coreZ + 0.02 * S);
    animGroup.add(canister);
    canGeo.dispose();

    makeStrutBetween('canister_bracket_r', [-(L.recW * 0.34), L.recY - 0.015 * S, L.coreZ + 0.02 * S], [-(L.recW * 0.50), L.recY - 0.015 * S, L.coreZ + 0.02 * S], 0.012 * S, matCore, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });

    // ---- 7. Static Forward Handguard & Offhand Foregrip ----
    const hgLen = L.barrelLen * 0.52;
    const hgCenterZ = L.recEndZ + hgLen * 0.48;
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.80, 0.088 * S, hgLen, 0.012 * S, 2, 2.55, 0.90));
    const handguard = markNamedPart(makeMesh('weapon_handguard', hgGeo, matPrimary));
    handguard.position.set(0, L.barrelY - 0.056 * S, hgCenterZ);
    animGroup.add(handguard);
    hgGeo.dispose();

    const fgLen = 0.115 * S;
    const fgGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -fgLen * 0.5], [0.022 * S, -fgLen * 0.5],
        [0.026 * S, -fgLen * 0.35], [0.022 * S, 0],
        [0.026 * S, fgLen * 0.35], [0.020 * S, fgLen * 0.5], [0, fgLen * 0.5]
    ], 12), 0.10);
    const foregrip = markNamedPart(makeMesh('weapon_foregrip', fgGeo, matGrip));
    foregrip.position.set(0, L.foregripY + 0.022 * S, L.foregripZ);
    foregrip.rotation.x = 0.14;
    animGroup.add(foregrip);
    fgGeo.dispose();

    // ---- 8. Recoil Slide Assembly (recoil_slide_pivot: strictly -Z backward stroke) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.recEndZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    // Main plasma accelerator barrel (extends from z = -0.04*S to L.barrelLen, zero obstruction past muzzleZ)
    const barGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.04 * S], [L.rBarrel * 1.18, -0.04 * S],
        [L.rBarrel * 1.18, L.barrelLen * 0.38],
        [L.rBarrel * 0.96, L.barrelLen * 0.44],
        [L.rBarrel * 0.96, L.barrelLen * 0.88],
        [L.rBarrel * 1.24, L.barrelLen * 0.92],
        [L.rBarrel * 1.24, L.barrelLen],
        [L.rBarrel * 0.62, L.barrelLen],
        [L.rBarrel * 0.56, L.barrelLen - 0.022 * S],
        [0, L.barrelLen - 0.022 * S]
    ], 16), 0.14);
    const barrelMesh = markNamedPart(makeMesh('plasma_accelerator_barrel', barGeo, matCore));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barGeo.dispose();

    // Inner glowing plasma bore emitter recessed inside the muzzle (clear +Z corridor)
    const boreGlowGeo = makeLatheProfile([
        [0, L.barrelLen - 0.028 * S], [L.rBarrel * 0.52, L.barrelLen - 0.028 * S],
        [L.rBarrel * 0.52, L.barrelLen - 0.014 * S], [0, L.barrelLen - 0.014 * S]
    ], 12);
    const boreGlow = makeMesh('plasma_bore_emitter', boreGlowGeo, matGlow, false);
    boreGlow.rotation.x = Math.PI * 0.5;
    recoilPivot.add(boreGlow);
    boreGlowGeo.dispose();

    // 3 stepped magnetic containment coil rings along the barrel
    const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rCoil * 0.86, -0.016 * S],
        [L.rCoil, -0.008 * S], [L.rCoil, 0.008 * S],
        [L.rCoil * 0.86, 0.016 * S], [0, 0.016 * S]
    ], 14), 0.14);
    const glowRingGeo = new THREE.TorusGeometry(L.rCoil * 0.88, 0.005 * S, 6, 14);
    const coilFracs = [0.22, 0.48, 0.72];
    for (let i = 0; i < coilFracs.length; i++) {
        const cz = L.barrelLen * coilFracs[i];
        const coil = makeMesh(`plasma_coil_ring_${i + 1}`, coilGeo, matMetal);
        coil.rotation.x = Math.PI * 0.5;
        coil.position.set(0, 0, cz);
        recoilPivot.add(coil);

        const gRing = makeMesh(`plasma_coil_glow_${i + 1}`, glowRingGeo, matGlow, false);
        gRing.position.set(0, 0, cz + 0.020 * S);
        recoilPivot.add(gRing);
    }
    coilGeo.dispose();
    glowRingGeo.dispose();

    // Twin lateral stabilizer shroud rails flanking the barrel (strictly ending <= L.barrelLen - 0.025*S)
    const railLen = L.barrelLen * 0.86;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, railLen, 0.006 * S, 2, 2.5));
    const muzzleFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.036 * S], [0.078 * S, -0.022 * S], [0.068 * S, 0.028 * S], [0, 0.040 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const [idx, sx] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'r' : 'l';
        const sRail = markNamedPart(makeMesh(`barrel_stabilizer_rail_${sideTag}`, sideRailGeo, matPrimary));
        sRail.position.set(sx * (L.rCoil + 0.010 * S), 0.004 * S, railLen * 0.5);
        recoilPivot.add(sRail);

        const mFin = makeMesh(`muzzle_brake_fin_${sideTag}`, muzzleFinGeo, matTrim);
        mFin.position.set(sx * (L.rBarrel * 1.42), 0, L.barrelLen - 0.095 * S);
        recoilPivot.add(mFin);
    }
    sideRailGeo.dispose();
    muzzleFinGeo.dispose();

    // Upper vented barrel shroud cap
    const topShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.54, 0.026 * S, railLen * 0.88, 0.007 * S, 2, 2.55));
    const topShroud = markNamedPart(makeMesh('barrel_top_shroud', topShroudGeo, matPrimary));
    topShroud.position.set(0, L.rCoil + 0.012 * S, railLen * 0.45);
    recoilPivot.add(topShroud);
    topShroudGeo.dispose();

    // ---- 9. Structure Knob: Top-Rail Attachment Variants (adds/removes meshes) ----
    if (attachmentStyle === 'iron_sights') {
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.032 * S, 0.006 * S, 2, 2.5));
        const rearSight = markNamedPart(makeMesh('sight_iron_rear', rearSightGeo, matCore));
        rearSight.position.set(0, L.railTopY + 0.014 * S, L.recStartZ + 0.055 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();

        const frontPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.028 * S, 0.005 * S, 2, 2.5));
        const frontPost = markNamedPart(makeMesh('sight_iron_front', frontPostGeo, matTrim));
        frontPost.position.set(0, L.railTopY + 0.012 * S, L.recEndZ - 0.035 * S);
        animGroup.add(frontPost);
        frontPostGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.006 * S, 6, 6);
        const pip = makeMesh('sight_iron_glow_pip', pipGeo, matGlow, false);
        pip.position.set(0, L.railTopY + 0.026 * S, L.recEndZ - 0.035 * S);
        animGroup.add(pip);
        pipGeo.dispose();
    } else if (attachmentStyle === 'holo_optic') {
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.145 * S, 0.006 * S, 2, 2.5));
        const opticBase = markNamedPart(makeMesh('holo_optic_base', opticBaseGeo, matCore));
        opticBase.position.set(0, L.railTopY + 0.010 * S, recCenterZ + 0.015 * S);
        animGroup.add(opticBase);
        opticBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.034 * S, 0], [0.034 * S, 0], [0.028 * S, 0.056 * S], [-0.028 * S, 0.056 * S]
        ], 0.115 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2,
            holes: [[[-0.022 * S, 0.010 * S], [0.022 * S, 0.010 * S], [0.018 * S, 0.044 * S], [-0.018 * S, 0.044 * S]][0]]
        }), 0.14);
        const hood = markNamedPart(makeMesh('holo_optic_hood', hoodGeo, matPrimary));
        hood.position.set(0, L.railTopY + 0.018 * S, recCenterZ + 0.015 * S);
        animGroup.add(hood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.040 * S, 0.032 * S, 0.006 * S, 0.002 * S, 1, 2.2);
        const lens = makeMesh('holo_optic_lens', lensGeo, matGlass, false);
        lens.position.set(0, L.railTopY + 0.045 * S, recCenterZ + 0.028 * S);
        animGroup.add(lens);
        lensGeo.dispose();

        const dialGeo = makeLatheProfile([[0, -0.008 * S], [0.011 * S, -0.008 * S], [0.011 * S, 0.008 * S], [0, 0.008 * S]], 10);
        const dial = makeMesh('holo_optic_dial', dialGeo, matTrim);
        dial.rotation.z = -Math.PI * 0.5;
        dial.position.set(0.036 * S, L.railTopY + 0.036 * S, recCenterZ + 0.015 * S);
        animGroup.add(dial);
        dialGeo.dispose();
    } else if (attachmentStyle === 'heavy_capacitor') {
        const capArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [L.recStartZ + 0.03 * S, 0], [L.recEndZ - 0.02 * S, 0],
            [L.recEndZ - 0.05 * S, 0.078 * S], [L.recStartZ + 0.06 * S, 0.078 * S]
        ], 0.032 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2,
            holes: [[[L.recStartZ + 0.075 * S, 0.018 * S], [L.recEndZ - 0.065 * S, 0.018 * S], [L.recEndZ - 0.08 * S, 0.056 * S], [L.recStartZ + 0.09 * S, 0.056 * S]][0]]
        }), 0.14);
        const capArch = markNamedPart(makeMesh('capacitor_carry_arch', capArchGeo, matCore));
        capArch.position.set(0, L.railTopY - 0.004 * S, 0);
        animGroup.add(capArch);
        capArchGeo.dispose();

        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.058 * S], [0.022 * S, -0.058 * S], [0.028 * S, -0.044 * S],
            [0.028 * S, 0.044 * S], [0.022 * S, 0.058 * S], [0, 0.058 * S]
        ], 12), 0.14);
        const capBandGeo = new THREE.TorusGeometry(0.029 * S, 0.005 * S, 6, 12);
        for (const [idx, sx] of [-1, 1].entries()) {
            const sideTag = idx === 0 ? 'r' : 'l';
            const drum = markNamedPart(makeMesh(`heavy_capacitor_drum_${sideTag}`, drumGeo, matTrim));
            drum.rotation.x = Math.PI * 0.5;
            drum.position.set(sx * 0.042 * S, L.railTopY + 0.032 * S, recCenterZ + 0.01 * S);
            animGroup.add(drum);

            const cBand = makeMesh(`heavy_capacitor_glow_${sideTag}`, capBandGeo, matGlow, false);
            cBand.position.set(sx * 0.042 * S, L.railTopY + 0.032 * S, recCenterZ + 0.01 * S);
            animGroup.add(cBand);
        }
        drumGeo.dispose();
        capBandGeo.dispose();
    }

    // ---- 10. Hardware Rivets & 512px Telemetry / Rear Status Decals ----
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const rz of [L.recStartZ + 0.05 * S, L.recEndZ - 0.03 * S]) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${rz > recCenterZ ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.recW * 0.50), L.recY + 0.052 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const hudDecalMat = makeCanvasDecal('mat_plasma_telemetry_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('PLASMA-09', 36, 92, w - 72);
        ctx2d.fillStyle = '#F2A93B';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('CHG 99%', 36, 158, w - 72);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#FF3B6B';
            ctx2d.fillRect(36 + i * 74, 186, 56, 38);
        }
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_telemetry_decal', lowerHull, hudDecalMat, [0.115 * S, 0.052 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.02 * S, 0], parent: animGroup
    });

    const rearDecalMat = makeCanvasDecal('mat_plasma_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(42, 48, w - 84, 52);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.fillText('RDY', 76, 178, w - 152);
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_rear_status_decal', rearCap, rearDecalMat, [0.068 * S, 0.068 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, recCenterZ + 0.015 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([innerRec, handguard, barrelMesh, stockBody], {
        name: 'col_weapon_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([gripOffset, magGroup], {
        name: 'col_weapon_grip', type: 'box', parentNode: animGroup, layer: 'equipment'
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