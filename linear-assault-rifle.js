// Asset: linear_assault_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi sci-fi linear accelerator assault rifle with reciprocating bolt slide, spinning capacitor core, and modular holo optic.
export const meta = {
    id: 'linear_assault_rifle',
    name: 'Linear Assault Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'energy_core', 'optic_mount'],
    sceneTags: ['weapon', 'rifle', 'assault_rifle', 'linear', 'railgun', 'scifi', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.54, step: 0.04 },
        stockLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.32, step: 0.04 },
        hasHoloOptic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Linear Rifle', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.42, stockLength: 0.24, hasHoloOptic: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Linear Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.30, stockLength: 0.16, hasHoloOptic: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Marksman Rail Rifle', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.54, stockLength: 0.32, hasHoloOptic: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Ops', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.46, stockLength: 0.24, hasHoloOptic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron-Sight Breacher', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.38, stockLength: 0.28, hasHoloOptic: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_trooper_hero', 'tactical_ammo_crate', 'plasma_sidearm_pistol', 'orbital_drop_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.30, 0.54, 0.42);
    const stockLength = clamp(options.stockLength, 0.16, 0.32, 0.24);
    const hasHoloOptic = options.hasHoloOptic !== undefined ? Boolean(options.hasHoloOptic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, stockLength, hasHoloOptic, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#526072', chassis: '#2E343E', steel: '#B8C4D0', trim: '#8E99A8', grip: '#252930', glow: '#2F81F7' },
        epic: { body: '#3B4254', chassis: '#232732', steel: '#AEB9C8', trim: '#7A63A8', grip: '#1F222A', glow: '#FF3B6B' },
        legendary: { body: '#DCE2EA', chassis: '#2D333D', steel: '#B8C4D0', trim: '#D4A24C', grip: '#262A32', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const recStartZ = -0.055 * S;
    const recEndZ = 0.245 * S;
    const recMidZ = (recStartZ + recEndZ) * 0.5;
    const handguardLen = barrelLength * 0.76 * S;
    const handguardStartZ = recEndZ - 0.025 * S;
    const handguardEndZ = handguardStartZ + handguardLen;
    const barrelEndZ = recEndZ + barrelLength * S;
    const muzzleTipZ = barrelEndZ + 0.055 * S;

    const L = strictLayout({
        S,
        recW: 0.068 * S,
        recLowerH: 0.058 * S,
        recUpperH: 0.064 * S,
        recLowerY: 0.072 * S,
        recUpperY: 0.128 * S,
        recStartZ,
        recEndZ,
        recMidZ,
        recLen: recEndZ - recStartZ,
        upperTopY: 0.160 * S,
        railTopY: 0.174 * S,
        barrelY: 0.122 * S,
        rBarrel: 0.015 * S,
        rCoil: 0.024 * S,
        handguardStartZ,
        handguardEndZ,
        handguardLen,
        handguardW: 0.060 * S,
        handguardBotY: 0.078 * S,
        barrelEndZ,
        muzzleTipZ,
        stockLen: stockLength * S,
        stockRearZ: recStartZ - stockLength * S,
        magZ: 0.152 * S,
        foregripZ: handguardStartZ + handguardLen * 0.48,
        foregripY: 0.042 * S,
        boltY: 0.132 * S,
        boltZ: 0.105 * S,
        recoilStroke: 0.048 * S,
        hasHoloOptic
    });

    const matBody = makeMat('mat_rifle_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_rifle_chassis', 'metal_hardware', {
        color: pal.chassis, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_rifle_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_rifle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_rifle_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_rifle_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rifle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rifle_body) matByName.mat_rifle_body.color.set(p.body);
        if (matByName.mat_rifle_chassis) matByName.mat_rifle_chassis.color.set(p.chassis);
        if (matByName.mat_rifle_steel) matByName.mat_rifle_steel.color.set(p.steel);
        if (matByName.mat_rifle_trim) matByName.mat_rifle_trim.color.set(p.trim);
        if (matByName.mat_rifle_grip) matByName.mat_rifle_grip.color.set(p.grip);
        if (matByName.mat_rifle_glow) {
            matByName.mat_rifle_glow.color.set(g);
            setDayEmissive(matByName.mat_rifle_glow, g, 0.45);
            setNightEmissive(matByName.mat_rifle_glow, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (centered at [0, 0, 0]) & Trigger Assembly
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, -0.068 * S],
        [0.018 * S, -0.062 * S],
        [0.024 * S, -0.015 * S],
        [0.032 * S, 0.056 * S],
        [-0.016 * S, 0.060 * S],
        [-0.022 * S, 0.005 * S]
    ], 0.036 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const gripMesh = markNamedPart(makeMesh('rifle_pistol_grip', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.052 * S, 0.006 * S, 2, 2.5));
    const gripPommel = makeMesh('rifle_grip_pommel', gripPommelGeo, matTrim);
    gripPommel.position.set(0, -0.070 * S, -0.004 * S);
    gripPommel.rotation.x = 0.14;
    animGroup.add(gripPommel);
    gripPommelGeo.dispose();

    const triggerGuardGeo = makeTaperedTube([
        [0, 0.014 * S, 0.012 * S],
        [0, -0.002 * S, 0.044 * S],
        [0, -0.002 * S, 0.088 * S],
        [0, 0.052 * S, 0.098 * S]
    ], 0.0075 * S, 16, 8, { profile: 'rect', aspect: 1.4, normalHint: [1, 0, 0] });
    const triggerGuard = makeMesh('rifle_trigger_guard', triggerGuardGeo, matChassis);
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerGeo = makeTaperedTube([
        [0, 0.048 * S, 0.056 * S],
        [0, 0.024 * S, 0.052 * S],
        [0, 0.008 * S, 0.062 * S]
    ], [0.005 * S, 0.0045 * S, 0.0035 * S], 10, 6, { profile: 'rect', aspect: 1.5, normalHint: [1, 0, 0] });
    const triggerMesh = makeMesh('rifle_trigger', triggerGeo, matTrim);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Lower & Upper Receiver Core + Sculpted Shroud
    const lowerRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, L.recLowerH, L.recLen * 0.94, 0.010 * S, 2, 2.55));
    const lowerRec = markNamedPart(makeMesh('rifle_lower_receiver', lowerRecGeo, matChassis));
    lowerRec.position.set(0, L.recLowerY, L.recMidZ);
    animGroup.add(lowerRec);
    lowerRecGeo.dispose();

    const upperRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recUpperH, L.recLen, 0.012 * S, 2, 2.60), 0.14);
    const upperRec = markNamedPart(makeMesh('rifle_upper_receiver', upperRecGeo, matBody));
    upperRec.position.set(0, L.recUpperY, L.recMidZ);
    animGroup.add(upperRec);
    upperRecGeo.dispose();

    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.92, L.recUpperH * 1.15, 0.026 * S, 0.008 * S, 2, 2.45));
    const rearCap = makeMesh('rifle_receiver_rear_cap', rearCapGeo, matTrim);
    rearCap.position.set(0, L.recUpperY - 0.010 * S, L.recStartZ - 0.006 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    // Side recessed cooling bays (proud of upper receiver wall by >= 0.006 * S)
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.018 * S, 0.036 * S, 0.115 * S, 0.007 * S, 0.007 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`rifle_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matChassis);
        vent.position.set(sx * (L.recW * 0.5 + 0.006 * S), L.recUpperY - 0.004 * S, 0.145 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Top Picatinny / Linear Optic Rail
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, L.recLen * 1.12, 0.004 * S, 2, 2.5));
    const topRail = markNamedPart(makeMesh('rifle_top_rail', topRailGeo, matChassis));
    topRail.position.set(0, L.upperTopY + 0.006 * S, L.recMidZ + 0.035 * S);
    animGroup.add(topRail);
    topRailGeo.dispose();

    // 3. Reciprocating Linear Bolt Slide (`recoil_slide_pivot`, slides backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boltY, L.boltZ], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        slideAxis: [0, 0, 1],
        limitsMeters: { z: [-L.recoilStroke, 0] },
        defaultOpenRatio: 0
    }));
    const boltBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.06, 0.028 * S, 0.095 * S, 0.006 * S, 2, 2.5));
    recoilPivot.add(makeMesh('rifle_bolt_carrier', boltBodyGeo, matSteel));
    boltBodyGeo.dispose();

    const chargeHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4));
    const chargeHandle = makeMesh('rifle_charging_handle', chargeHandleGeo, matTrim);
    chargeHandle.position.set(L.recW * 0.5 + 0.018 * S, 0.002 * S, 0.020 * S);
    recoilPivot.add(chargeHandle);
    chargeHandleGeo.dispose();

    // 4. Dorsal Linear Capacitor Core (`core_pivot`, role: 'energy_core')
    const coreBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.062 * S, 0.006 * S, 2, 2.5));
    const coreBay = makeMesh('rifle_capacitor_collar', coreBayGeo, matTrim);
    coreBay.position.set(0, L.upperTopY - 0.002 * S, -0.015 * S);
    animGroup.add(coreBay);
    coreBayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.upperTopY + 0.016 * S, -0.015 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    corePivot.add(makeMesh('rifle_capacitor_core', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    // 5. Sculpted Buttstock (stock.z < grip 0)
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, 0.052 * S],
        [-L.stockLen + 0.015 * S, 0.048 * S],
        [-L.stockLen, -0.072 * S],
        [-L.stockLen + 0.042 * S, -0.072 * S],
        [-L.stockLen * 0.42, -0.018 * S],
        [0.015 * S, -0.006 * S]
    ], 0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const stockMesh = markNamedPart(makeMesh('rifle_buttstock', stockGeo, matBody));
    stockMesh.position.set(0, L.recLowerY + 0.028 * S, L.recStartZ);
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const cheekPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, L.stockLen * 0.56, 0.008 * S, 2, 2.5));
    const cheekPad = makeMesh('rifle_cheek_rest', cheekPadGeo, matGrip);
    cheekPad.position.set(0, L.recLowerY + 0.082 * S, L.recStartZ - L.stockLen * 0.46);
    animGroup.add(cheekPad);
    cheekPadGeo.dispose();

    const buttPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.132 * S, 0.026 * S, 0.008 * S, 2, 2.45));
    const buttPad = makeMesh('rifle_buttpad', buttPadGeo, matGrip);
    buttPad.position.set(0, L.recLowerY + 0.016 * S, L.stockRearZ - 0.008 * S);
    animGroup.add(buttPad);
    buttPadGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const slingLoop = makeMesh('rifle_sling_loop', slingGeo, matSteel);
    slingLoop.position.set(0.024 * S, L.recLowerY - 0.026 * S, L.stockRearZ + 0.022 * S);
    slingLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(slingLoop);
    slingGeo.dispose();

    // 6. Angled Power-Cell Magazine
    const magWellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.040 * S, 0.072 * S, 0.007 * S, 2, 2.5));
    const magWell = makeMesh('rifle_mag_well', magWellGeo, matChassis);
    magWell.position.set(0, L.recLowerY - 0.026 * S, L.magZ);
    animGroup.add(magWell);
    magWellGeo.dispose();

    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.145 * S, 0.056 * S, 0.007 * S, 2, 2.5));
    const magBody = markNamedPart(makeMesh('rifle_power_magazine', magGeo, matGrip));
    magBody.position.set(0, L.recLowerY - 0.082 * S, L.magZ + 0.014 * S);
    magBody.rotation.x = -0.22;
    animGroup.add(magBody);
    magGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.064 * S, 0.006 * S, 2, 2.45));
    const magBase = makeMesh('rifle_mag_baseplate', magBaseGeo, matTrim);
    magBase.position.set(0, L.recLowerY - 0.150 * S, L.magZ + 0.030 * S);
    magBase.rotation.x = -0.22;
    animGroup.add(magBase);
    magBaseGeo.dispose();

    const magGlowGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.012 * S, 0.003 * S, 2, 2.2);
    const magGlow = makeMesh('rifle_mag_charge_bar', magGlowGeo, matGlow, false);
    magGlow.position.set(0, L.recLowerY - 0.088 * S, L.magZ + 0.036 * S);
    magGlow.rotation.x = -0.22;
    animGroup.add(magGlow);
    magGlowGeo.dispose();

    // 7. Linear Handguard Shroud, Twin Accelerator Rails & Unobstructed Bore Barrel
    const hgUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW, 0.026 * S, L.handguardLen, 0.008 * S, 2, 2.60), 0.14);
    const hgUpper = markNamedPart(makeMesh('rifle_handguard_upper', hgUpperGeo, matBody));
    hgUpper.position.set(0, L.barrelY + 0.032 * S, L.handguardStartZ + L.handguardLen * 0.5);
    animGroup.add(hgUpper);
    hgUpperGeo.dispose();

    const hgLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW * 0.94, 0.030 * S, L.handguardLen * 0.94, 0.008 * S, 2, 2.55), 0.12);
    const hgLower = markNamedPart(makeMesh('rifle_handguard_lower', hgLowerGeo, matChassis));
    hgLower.position.set(0, L.handguardBotY + 0.012 * S, L.handguardStartZ + L.handguardLen * 0.47);
    animGroup.add(hgLower);
    hgLowerGeo.dispose();

    // Twin left/right linear accelerator rail bars flanking the central bore
    for (const sx of [-1, 1]) {
        const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, barrelLength * 0.92 * S, 0.004 * S, 2, 2.5));
        const railBar = makeMesh(`rifle_linear_rail_${sx > 0 ? 'l' : 'r'}`, railBarGeo, matSteel);
        railBar.position.set(sx * 0.026 * S, L.barrelY, L.recEndZ + barrelLength * 0.44 * S);
        animGroup.add(railBar);
        railBarGeo.dispose();
    }

    // Inner bore barrel (watertight lathe revolved around Y, rotated +90° X to align +Z)
    const barrelLenTotal = L.barrelEndZ - L.recEndZ + 0.03 * S;
    const barrelLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.25, 0],
        [L.rBarrel * 1.25, barrelLenTotal * 0.18],
        [L.rBarrel, barrelLenTotal * 0.22],
        [L.rBarrel, barrelLenTotal * 0.94],
        [L.rBarrel * 1.18, barrelLenTotal * 0.96],
        [L.rBarrel * 1.18, barrelLenTotal],
        [0, barrelLenTotal]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('rifle_inner_barrel', barrelLatheGeo, matSteel));
    barrelMesh.position.set(0, L.barrelY, L.recEndZ - 0.025 * S);
    barrelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(barrelMesh);
    barrelLatheGeo.dispose();

    // Electromagnetic accelerator coil collars along the linear rails
    const coilCount = 4;
    const coilCollarGeo = makeLatheProfile([
        [0, -0.009 * S],
        [L.rCoil * 1.15, -0.009 * S],
        [L.rCoil * 1.22, -0.004 * S],
        [L.rCoil * 1.22, 0.004 * S],
        [L.rCoil * 1.15, 0.009 * S],
        [0, 0.009 * S]
    ], 14);
    const coilGlowGeo = new THREE.TorusGeometry(L.rCoil * 1.08, 0.0042 * S, 6, 16);
    for (let i = 0; i < coilCount; i++) {
        const zCoil = L.handguardStartZ + L.handguardLen * (0.20 + i * 0.22);
        const collar = makeMesh(`rifle_coil_collar_${i}`, coilCollarGeo, matChassis);
        collar.position.set(0, L.barrelY, zCoil);
        collar.rotation.x = Math.PI * 0.5;
        animGroup.add(collar);

        const glowRing = makeMesh(`rifle_coil_glow_${i}`, coilGlowGeo, matGlow, false);
        glowRing.position.set(0, L.barrelY, zCoil);
        animGroup.add(glowRing);
    }
    coilCollarGeo.dispose();
    coilGlowGeo.dispose();

    // Twin-prong Linear Muzzle Brake (leaves central (0, barrelY) +Z bore 100% unobstructed)
    const muzzleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    const muzzleCollar = markNamedPart(makeMesh('rifle_muzzle_collar', muzzleCollarGeo, matTrim));
    muzzleCollar.position.set(0, L.barrelY, L.barrelEndZ - 0.006 * S);
    animGroup.add(muzzleCollar);
    muzzleCollarGeo.dispose();

    for (const sx of [-1, 1]) {
        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.036 * S, 0.056 * S, 0.005 * S, 2, 2.5));
        const prong = makeMesh(`rifle_muzzle_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matChassis);
        prong.position.set(sx * 0.024 * S, L.barrelY, L.barrelEndZ + 0.028 * S);
        animGroup.add(prong);
        prongGeo.dispose();
    }

    // 8. Angled Tactical Foregrip
    const foregripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0.022 * S],
        [0.038 * S, 0.022 * S],
        [0.022 * S, -0.044 * S],
        [-0.016 * S, -0.040 * S]
    ], 0.036 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const foregripMesh = markNamedPart(makeMesh('rifle_angled_foregrip', foregripGeo, matGrip));
    foregripMesh.position.set(0, L.handguardBotY - 0.016 * S, L.foregripZ);
    animGroup.add(foregripMesh);
    foregripGeo.dispose();

    // 9. Asymmetric -X Tactical Laser/Battery Module (Hero Asymmetry)
    const laserPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.092 * S, 0.007 * S, 2, 2.5));
    const laserPod = markNamedPart(makeMesh('rifle_side_laser_pod', laserPodGeo, matChassis));
    laserPod.position.set(-(L.handguardW * 0.5 + 0.016 * S), L.barrelY - 0.004 * S, L.handguardStartZ + L.handguardLen * 0.62);
    animGroup.add(laserPod);
    laserPodGeo.dispose();

    const laserLensGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const laserLens = makeMesh('rifle_laser_emitter', laserLensGeo, matGlow, false);
    laserLens.position.set(-(L.handguardW * 0.5 + 0.016 * S), L.barrelY - 0.004 * S, L.handguardStartZ + L.handguardLen * 0.62 + 0.046 * S);
    animGroup.add(laserLens);
    laserLensGeo.dispose();

    makeStrutBetween(
        'rifle_laser_bracket',
        [-(L.handguardW * 0.42), L.barrelY - 0.004 * S, L.handguardStartZ + L.handguardLen * 0.62],
        [-(L.handguardW * 0.5 + 0.014 * S), L.barrelY - 0.004 * S, L.handguardStartZ + L.handguardLen * 0.62],
        0.009 * S, matTrim, { embed: 0.008 * S, parent: animGroup }
    );

    // 10. Structural Knob: Modular Holographic Reflex Optic vs Backup Iron Sights
    if (L.hasHoloOptic) {
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.118 * S, 0.005 * S, 2, 2.5));
        const opticBase = markNamedPart(makeMesh('rifle_holo_base', opticBaseGeo, matChassis));
        opticBase.position.set(0, L.railTopY + 0.008 * S, 0.095 * S);
        animGroup.add(opticBase);
        opticBaseGeo.dispose();

        const opticHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.024 * S, 0],
            [0.024 * S, 0],
            [0.028 * S, 0.046 * S],
            [0.018 * S, 0.056 * S],
            [-0.018 * S, 0.056 * S],
            [-0.028 * S, 0.046 * S]
        ], 0.088 * S, 0.005 * S, {
            axis: 'z',
            cornerRadius: 0.006 * S,
            bevelSegments: 2,
            holes: [[
                [-0.016 * S, 0.010 * S],
                [0.016 * S, 0.010 * S],
                [0.018 * S, 0.040 * S],
                [-0.018 * S, 0.040 * S]
            ]]
        }), 0.14);
        const opticHood = markNamedPart(makeMesh('rifle_holo_hood', opticHoodGeo, matBody));
        opticHood.position.set(0, L.railTopY + 0.014 * S, 0.095 * S);
        animGroup.add(opticHood);
        opticHoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.005 * S, 0.002 * S, 1, 2.0);
        const lensMesh = makeMesh('rifle_holo_lens', lensGeo, matGlass, false);
        lensMesh.position.set(0, L.railTopY + 0.039 * S, 0.112 * S);
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const reticleGeo = new THREE.TorusGeometry(0.007 * S, 0.0018 * S, 6, 12);
        const reticleMesh = makeMesh('rifle_holo_reticle', reticleGeo, matGlow, false);
        reticleMesh.position.set(0, L.railTopY + 0.039 * S, 0.106 * S);
        animGroup.add(reticleMesh);
        reticleGeo.dispose();

        const dialGeo = makeLatheProfile([
            [0, -0.008 * S], [0.009 * S, -0.008 * S], [0.009 * S, 0.008 * S], [0, 0.008 * S]
        ], 10);
        const windageDial = makeMesh('rifle_holo_dial', dialGeo, matTrim);
        windageDial.position.set(-0.028 * S, L.railTopY + 0.026 * S, 0.095 * S);
        windageDial.rotation.z = Math.PI * 0.5;
        animGroup.add(windageDial);
        dialGeo.dispose();
    } else {
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.030 * S, 0.005 * S, 2, 2.4));
        const rearSight = markNamedPart(makeMesh('rifle_iron_sight_rear', rearSightGeo, matChassis));
        rearSight.position.set(0, L.railTopY + 0.014 * S, 0.018 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();

        const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.034 * S, 0.028 * S, 0.005 * S, 2, 2.4));
        const frontSight = markNamedPart(makeMesh('rifle_iron_sight_front', frontSightGeo, matTrim));
        frontSight.position.set(0, L.barrelY + 0.056 * S, L.handguardEndZ - 0.022 * S);
        animGroup.add(frontSight);
        frontSightGeo.dispose();
    }

    // 11. Tertiary Hardware Rivets & 512px Holographic Telemetry Decal
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const zPos of [0.005 * S, 0.215 * S]) {
            const riv = makeMesh(`rifle_rivet_${sx > 0 ? 'l' : 'r'}_${zPos > 0.1 * S ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.recW * 0.5 + 0.001 * S), L.recUpperY + 0.018 * S, zPos);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const hudDecalMat = makeCanvasDecal('mat_rifle_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('32', 26, h * 0.44, 150);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('LAR-09 LINEAR', 26, h * 0.78, w - 52);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#384354';
            ctx2d.fillRect(210 + b * 48, h * 0.22, 34, h * 0.36);
        }
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rifle_ammo_hud_decal', upperRec, hudDecalMat, [0.095 * S, 0.044 * S], {
        face: '+x', offsetUV: [-0.045 * S, 0.002 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 12. Standard Blind-Plug Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleTipZ + 0.005 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.004 * S, 0.095 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([upperRec, hgUpper, stockMesh, muzzleCollar], {
        name: 'col_rifle_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([gripMesh, magBody], {
        name: 'col_rifle_lower', type: 'box', parentNode: animGroup, layer: 'equipment'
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