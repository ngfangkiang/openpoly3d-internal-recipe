// Asset: mech_twin_plasma_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mech_twin_plasma_rifle',
    name: 'Mech Twin Plasma Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'rifle', 'plasma', 'mech', 'scifi', 'trooper', 'twin_barrel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.52, min: 0.38, max: 0.68, step: 0.06 },
        shroudWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.13, max: 0.21, step: 0.02 },
        hasOpticScope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Twin Plasma', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.52, shroudWidth: 0.16, hasOpticScope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Plasma Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.38, shroudWidth: 0.13, hasOpticScope: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Siege Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.68, shroudWidth: 0.21, hasOpticScope: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Overcharged Night Ops', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.56, shroudWidth: 0.17, hasOpticScope: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breacher Heavy Twin', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.44, shroudWidth: 0.20, hasOpticScope: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_heavy_vanguard', 'plasma_energy_cell', 'tactical_aegis_shield', 'scifi_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.38, 0.68, 0.52);
    const shroudWidth = clamp(options.shroudWidth, 0.13, 0.21, 0.16);
    const hasOpticScope = options.hasOpticScope !== undefined ? Boolean(options.hasOpticScope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, shroudWidth, hasOpticScope, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#4B6B8A', frame: '#2E3440', barrel: '#B8C4D0', trim: '#7E8C9B', grip: '#252930', plasma: '#00E5FF' },
        epic: { armor: '#3D3B56', frame: '#242834', barrel: '#C2CCD8', trim: '#D4A24C', grip: '#22242C', plasma: '#FF3B6B' },
        legendary: { armor: '#DCE4EE', frame: '#2B313B', barrel: '#B8C4D0', trim: '#D4A24C', grip: '#242830', plasma: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const plasmaHex = resolveHex(accentColor, pal.plasma);

    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.023 * S,
        recW: shroudWidth * S,
        recH: 0.142 * S,
        recL: 0.36 * S,
        recY: 0.125 * S,
        recCenterZ: 0.11 * S,
        stockLen: 0.25 * S,
        barrelLen: barrelLength * S,
        barrelStartZ: 0.25 * S,
        barrelEndZ: (0.25 + barrelLength) * S,
        barrelY: 0.132 * S,
        barrelOffsetX: shroudWidth * 0.265 * S,
        rBarrel: 0.022 * S,
        rMuzzle: 0.030 * S,
        shroudLen: barrelLength * 0.68 * S,
        recoilStroke: 0.055 * S,
        rCanister: 0.036 * S,
        rScope: 0.029 * S,
        hasOpticScope
    });

    const matArmor = makeMat('mat_rifle_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rifle_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matBarrel = makeMat('mat_rifle_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_rifle_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_rifle_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_rifle_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matPlasma = makeMat('mat_rifle_plasma', 'emissive_core', {
        color: plasmaHex, roughness: 0.10, metalness: 0.12,
        emissive: plasmaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: plasmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: plasmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.plasma);
        if (matByName.mat_rifle_armor) matByName.mat_rifle_armor.color.set(p.armor);
        if (matByName.mat_rifle_frame) matByName.mat_rifle_frame.color.set(p.frame);
        if (matByName.mat_rifle_barrel) matByName.mat_rifle_barrel.color.set(p.barrel);
        if (matByName.mat_rifle_trim) matByName.mat_rifle_trim.color.set(p.trim);
        if (matByName.mat_rifle_grip) matByName.mat_rifle_grip.color.set(p.grip);
        if (matByName.mat_rifle_plasma) {
            matByName.mat_rifle_plasma.color.set(g);
            setDayEmissive(matByName.mat_rifle_plasma, g, 0.45);
            setNightEmissive(matByName.mat_rifle_plasma, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0]) & Trigger Assembly
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matFrame, gem: matPlasma }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'rifle_pistol_grip'
    });
    gripRes.group.rotation.x = 0.20;
    animGroup.add(markNamedPart(gripRes.group));

    const gripCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.095 * S, 0.010 * S, 2, 2.5));
    const gripCollar = makeMesh('rifle_grip_collar', gripCollarGeo, matFrame);
    gripCollar.position.set(0, 0.068 * S, 0.018 * S);
    animGroup.add(gripCollar);
    gripCollarGeo.dispose();

    const guardPts = [
        [0.015 * S, 0.058 * S], [0.115 * S, 0.058 * S], [0.125 * S, 0.012 * S],
        [0.088 * S, -0.022 * S], [0.018 * S, -0.018 * S], [0.018 * S, -0.004 * S],
        [0.080 * S, -0.008 * S], [0.106 * S, 0.016 * S], [0.098 * S, 0.044 * S], [0.015 * S, 0.044 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const trigGuard = makeMesh('rifle_trigger_guard', trigGuardGeo, matFrame);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.014 * S, 0.003 * S, 2, 2.4);
    const triggerMesh = makeMesh('rifle_trigger', triggerGeo, matTrim);
    triggerMesh.position.set(0, 0.028 * S, 0.058 * S);
    triggerMesh.rotation.x = -0.28;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Heavy Mech Buttstock (-Z rear counterweight)
    const stockGroup = markNamedPart(makeGroup('rifle_stock_assembly'));
    const stockProfile = [
        [-0.055 * S, 0.172 * S], [-0.265 * S, 0.165 * S], [-0.285 * S, 0.020 * S],
        [-0.225 * S, 0.016 * S], [-0.145 * S, 0.068 * S], [-0.055 * S, 0.078 * S]
    ];
    const stockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockProfile, L.recW * 0.56, 0.012 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    stockGroup.add(makeMesh('rifle_stock_body', stockBodyGeo, matArmor));
    stockBodyGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.62, 0.155 * S, 0.032 * S, 0.009 * S, 2, 2.5));
    const buttPad = makeMesh('rifle_butt_pad', padGeo, matGrip);
    buttPad.position.set(0, 0.094 * S, -0.282 * S);
    stockGroup.add(buttPad);
    padGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.68, 0.034 * S, 0.145 * S, 0.010 * S, 2, 2.5));
    const cheekRest = makeMesh('rifle_cheek_rest', cheekGeo, matGrip);
    cheekRest.position.set(0, 0.184 * S, -0.155 * S);
    stockGroup.add(cheekRest);
    cheekGeo.dispose();

    makeStrutBetween('rifle_stock_strut', [0, 0.048 * S, -0.225 * S], [0, 0.072 * S, -0.045 * S], 0.014 * S, matFrame, { embed: 0.015 * S, parent: stockGroup });

    const rearLedGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.4);
    const rearLed = makeMesh('rifle_rear_charge_led', rearLedGeo, matPlasma, false);
    rearLed.position.set(0, 0.168 * S, -0.268 * S);
    stockGroup.add(rearLed);
    rearLedGeo.dispose();
    animGroup.add(stockGroup);

    // 3. Main Mech Receiver Chassis & Armor Shells
    const recInnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, L.recH * 0.92, L.recL, 0.016 * S, 2, 2.55));
    const recInner = markNamedPart(makeMesh('rifle_receiver_core', recInnerGeo, matFrame));
    recInner.position.set(0, L.recY, L.recCenterZ);
    animGroup.add(recInner);
    recInnerGeo.dispose();

    const recShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH * 0.66, L.recL * 0.86, 0.018 * S, 2, 2.6), 0.15);
    const recShell = markNamedPart(makeMesh('rifle_receiver_armor', recShellGeo, matArmor));
    recShell.position.set(0, L.recY + 0.012 * S, L.recCenterZ + 0.012 * S);
    animGroup.add(recShell);
    recShellGeo.dispose();

    const lowerWellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, 0.078 * S, 0.145 * S, 0.012 * S, 2, 2.5));
    const lowerWell = makeMesh('rifle_magwell', lowerWellGeo, matFrame);
    lowerWell.position.set(0, L.recY - 0.078 * S, 0.185 * S);
    animGroup.add(lowerWell);
    lowerWellGeo.dispose();

    // Detachable Plasma Battery Cell tucked in Magwell
    const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.54, 0.095 * S, 0.088 * S, 0.012 * S, 2, 2.5));
    const cellMesh = markNamedPart(makeMesh('rifle_plasma_cell', cellGeo, matArmor));
    cellMesh.position.set(0, L.recY - 0.125 * S, 0.192 * S);
    cellMesh.rotation.x = 0.14;
    animGroup.add(cellMesh);
    cellGeo.dispose();

    const cellGlowGeo = makeRoundedBox(L.recW * 0.58, 0.022 * S, 0.056 * S, 0.004 * S, 2, 2.4);
    const cellGlow = makeMesh('rifle_cell_charge_bar', cellGlowGeo, matPlasma, false);
    cellGlow.position.set(0, L.recY - 0.132 * S, 0.194 * S);
    cellGlow.rotation.x = 0.14;
    animGroup.add(cellGlow);
    cellGlowGeo.dispose();

    // Recessed Reactor Core Bay (+Y top-mid & side vents) + Spinning core_pivot
    const bayFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.recW * 0.78, 0.036 * S, 0.118 * S, 0.016 * S, 0.020 * S, 0.005 * S, { upAxis: '+y' }));
    const bayFrame = makeMesh('rifle_reactor_bay', bayFrameGeo, matFrame);
    bayFrame.position.set(0, L.recY + L.recH * 0.44, 0.155 * S);
    animGroup.add(bayFrame);
    bayFrameGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recY + L.recH * 0.47, 0.155 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    coreCrystalGeo.scale(0.85, 0.85, 1.45);
    corePivot.add(makeMesh('rifle_plasma_core', coreCrystalGeo, matPlasma, false));
    coreCrystalGeo.dispose();

    const coreCageGeo = new THREE.TorusGeometry(0.032 * S, 0.0055 * S, 6, 14);
    for (const dz of [-0.024 * S, 0.024 * S]) {
        const ring = makeMesh(`rifle_core_ring_${dz > 0 ? 'f' : 'b'}`, coreCageGeo, matTrim);
        ring.position.set(0, 0, dz);
        corePivot.add(ring);
    }
    coreCageGeo.dispose();

    // 4. Hero Asymmetry: Left-side Holographic Telemetry Decal (+X) & Right-side Plasma Capacitor Drum (-X)
    const hudDecalMat = makeCanvasDecal('mat_rifle_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = plasmaHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('MK-IV TWIN', 28, 84, w - 56);
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('PLASMA 98%', 28, 138, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? plasmaHex : '#3A4452';
            ctx2d.fillRect(28 + i * 74, 166, 58, 48);
        }
    }, { width: 512, height: 256, roughness: 0.22, metalness: 0.20, transparent: false, dayEmissive: plasmaHex, dayEmissiveIntensity: 0.20, nightEmissive: plasmaHex, nightEmissiveIntensity: 0.90, nightUseAccent: true });
    mountSurfaceDecal('rifle_hud_screen', recShell, hudDecalMat, [0.118 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.012 * S, 0.002 * S], parent: animGroup
    });

    // Asymmetric Right-Side (-X) External Plasma Capacitor Canister
    const canGroup = markNamedPart(makeGroup('rifle_side_capacitor'));
    const canProfile = [
        [0, -0.075 * S], [L.rCanister * 0.76, -0.075 * S], [L.rCanister, -0.060 * S],
        [L.rCanister, 0.060 * S], [L.rCanister * 0.76, 0.075 * S], [0, 0.075 * S]
    ];
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile(canProfile, 14));
    canGeo.rotateX(Math.PI * 0.5);
    const canBody = makeMesh('rifle_capacitor_drum', canGeo, matTrim);
    canBody.position.set(-(L.recW * 0.5 + L.rCanister * 0.62), L.recY - 0.008 * S, 0.145 * S);
    canGroup.add(canBody);
    canGeo.dispose();

    const canBandGeo = makeRoundedBox(L.rCanister * 2.15, L.rCanister * 2.15, 0.026 * S, 0.008 * S, 2, 2.4);
    for (const dz of [-0.036 * S, 0.036 * S]) {
        const band = makeMesh(`rifle_cap_collar_${dz > 0 ? 'f' : 'b'}`, canBandGeo, matFrame);
        band.position.set(-(L.recW * 0.5 + L.rCanister * 0.62), L.recY - 0.008 * S, 0.145 * S + dz);
        canGroup.add(band);
    }
    canBandGeo.dispose();

    const canGlassGeo = makeRoundedBox(L.rCanister * 0.45, L.rCanister * 0.95, 0.044 * S, 0.006 * S, 2, 2.4);
    const canCore = makeMesh('rifle_capacitor_glow', canGlassGeo, matPlasma, false);
    canCore.position.set(-(L.recW * 0.5 + L.rCanister * 1.48), L.recY - 0.008 * S, 0.145 * S);
    canGroup.add(canCore);
    canGlassGeo.dispose();

    makeStrutBetween('rifle_cap_bracket_f', [-(L.recW * 0.46), L.recY - 0.008 * S, 0.180 * S], [-(L.recW * 0.5 + L.rCanister * 0.5), L.recY - 0.008 * S, 0.180 * S], 0.012 * S, matFrame, { embed: 0.012 * S, parent: canGroup });
    makeStrutBetween('rifle_cap_bracket_b', [-(L.recW * 0.46), L.recY - 0.008 * S, 0.110 * S], [-(L.recW * 0.5 + L.rCanister * 0.5), L.recY - 0.008 * S, 0.110 * S], 0.012 * S, matFrame, { embed: 0.012 * S, parent: canGroup });
    animGroup.add(canGroup);

    // Asymmetric Left-Side (+X) Charging Handle
    const chargeGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const chargeHandle = makeMesh('rifle_charging_handle', chargeGeo, matBarrel);
    chargeHandle.position.set(L.recW * 0.5 + 0.012 * S, L.recY + 0.042 * S, 0.018 * S);
    animGroup.add(chargeHandle);
    chargeGeo.dispose();

    // 5. Lower Handguard & Angled Offhand Foregrip (Two-Handed Stability)
    const handguardLen = L.shroudLen * 0.88;
    const handguardZ = L.barrelStartZ + handguardLen * 0.46;
    const lowerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, 0.068 * S, handguardLen, 0.014 * S, 2, 2.55));
    const lowerGuard = markNamedPart(makeMesh('rifle_lower_handguard', lowerGuardGeo, matArmor));
    lowerGuard.position.set(0, L.barrelY - 0.048 * S, handguardZ);
    animGroup.add(lowerGuard);
    lowerGuardGeo.dispose();

    const foregripZ = L.barrelStartZ + handguardLen * 0.52;
    const foregripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.105 * S, 0.048 * S, 0.012 * S, 2, 2.4));
    const foregrip = markNamedPart(makeMesh('rifle_offhand_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.barrelY - 0.118 * S, foregripZ);
    foregrip.rotation.x = -0.18;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    const foregripCapGeo = makeRoundedBox(0.052 * S, 0.020 * S, 0.062 * S, 0.006 * S, 2, 2.4);
    const foregripCap = makeMesh('rifle_foregrip_mount', foregripCapGeo, matFrame);
    foregripCap.position.set(0, L.barrelY - 0.078 * S, foregripZ - 0.006 * S);
    animGroup.add(foregripCap);
    foregripCapGeo.dispose();

    // 6. Reciprocating Twin Plasma Barrel Assembly (prismatic_slide backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, -1], limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);

    // Upper Twin-Barrel Shroud (ends strictly before barrelEndZ for zero-obstruction bore corridor)
    const shroudZ = L.barrelStartZ + L.shroudLen * 0.48;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.04, 0.088 * S, L.shroudLen, 0.016 * S, 2, 2.6), 0.15);
    const shroudMesh = markNamedPart(makeMesh('rifle_barrel_shroud', shroudGeo, matArmor));
    shroudMesh.position.set(0, L.barrelY + 0.010 * S, shroudZ);
    recoilOffset.add(shroudMesh);
    shroudGeo.dispose();

    // Recessed Side Cooling Louvers on Shroud (+X / -X)
    const ventGeoL = makeRecessedPanel(0.020 * S, 0.044 * S, L.shroudLen * 0.68, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' });
    const ventL = makeMesh('rifle_shroud_vent_l', ventGeoL, matFrame);
    ventL.position.set(L.recW * 0.52 + 0.002 * S, L.barrelY + 0.010 * S, shroudZ);
    recoilOffset.add(ventL);
    ventGeoL.dispose();

    const ventGeoR = makeRecessedPanel(0.020 * S, 0.044 * S, L.shroudLen * 0.68, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-x' });
    const ventR = makeMesh('rifle_shroud_vent_r', ventGeoR, matFrame);
    ventR.position.set(-(L.recW * 0.52 + 0.002 * S), L.barrelY + 0.010 * S, shroudZ);
    recoilOffset.add(ventR);
    ventGeoR.dispose();

    // Central Top Spine Plasma Channel between Twin Barrels (Top-Down Detail)
    const spineChannelGeo = makeRoundedBox(L.recW * 0.24, 0.018 * S, L.shroudLen * 0.78, 0.005 * S, 2, 2.4);
    const spineChannel = makeMesh('rifle_top_plasma_channel', spineChannelGeo, matPlasma, false);
    spineChannel.position.set(0, L.barrelY + 0.052 * S, shroudZ);
    recoilOffset.add(spineChannel);
    spineChannelGeo.dispose();

    // Twin Parallel Plasma Barrels + Cooling Coils + Chunky Flared Muzzle Brakes
    const barrelProfile = [
        [0, 0], [L.rBarrel, 0], [L.rBarrel, L.barrelLen * 0.74],
        [L.rBarrel * 1.18, L.barrelLen * 0.76], [L.rBarrel * 1.18, L.barrelLen * 0.84],
        [L.rMuzzle, L.barrelLen * 0.87], [L.rMuzzle, L.barrelLen * 0.98],
        [L.rBarrel * 0.72, L.barrelLen], [0, L.barrelLen]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 14), 0.14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const coilGeo = new THREE.TorusGeometry(L.rBarrel * 1.16, 0.0065 * S, 6, 14);
    const brakeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMuzzle * 2.15, L.rMuzzle * 1.65, 0.052 * S, 0.008 * S, 2, 2.5));
    const boreEmitterGeo = makeRoundedBox(L.rBarrel * 0.95, L.rBarrel * 0.95, 0.014 * S, 0.004 * S, 2, 2.4);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.barrelOffsetX;
        const barrel = markNamedPart(makeMesh(`rifle_plasma_barrel_${tag}`, barrelGeo, matBarrel));
        barrel.position.set(bx, L.barrelY, L.barrelStartZ);
        recoilOffset.add(barrel);

        const brake = makeMesh(`rifle_muzzle_brake_${tag}`, brakeCollarGeo, matFrame);
        brake.position.set(bx, L.barrelY, L.barrelEndZ - 0.042 * S);
        recoilOffset.add(brake);

        const emitter = makeMesh(`rifle_muzzle_glow_${tag}`, boreEmitterGeo, matPlasma, false);
        emitter.position.set(bx, L.barrelY, L.barrelEndZ - 0.004 * S);
        recoilOffset.add(emitter);

        for (let c = 0; c < 3; c++) {
            const cz = L.barrelStartZ + L.shroudLen + (0.028 + c * 0.032) * S;
            if (cz < L.barrelEndZ - 0.068 * S) {
                const coil = makeMesh(`rifle_coil_${tag}_${c}_${idx}`, coilGeo, c === 1 ? matPlasma : matTrim, c !== 1);
                coil.position.set(bx, L.barrelY, cz);
                recoilOffset.add(coil);
            }
        }
    }
    barrelGeo.dispose();
    coilGeo.dispose();
    brakeCollarGeo.dispose();
    boreEmitterGeo.dispose();

    // Twin-Barrel Front Bridge Clamp (connects twin barrels cleanly without crossing bore)
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelOffsetX * 2.1, 0.028 * S, 0.034 * S, 0.007 * S, 2, 2.4));
    const frontBridge = makeMesh('rifle_twin_barrel_bridge', bridgeGeo, matTrim);
    frontBridge.position.set(0, L.barrelY - L.rBarrel * 0.82, L.barrelEndZ - 0.056 * S);
    recoilOffset.add(frontBridge);
    bridgeGeo.dispose();

    // 7. Top Tactical Rail & Optional Holographic Mech Optic Scope
    const railY = L.recY + L.recH * 0.50;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.25 * S, 0.004 * S, 2, 2.4));
    const topRail = markNamedPart(makeMesh('rifle_optic_rail', railGeo, matFrame));
    topRail.position.set(0, railY, 0.045 * S);
    animGroup.add(topRail);
    railGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        for (const rz of [-0.01 * S, 0.14 * S, 0.26 * S]) {
            const riv = makeMesh(`rifle_rivet_${sgn > 0 ? 'l' : 'r'}_${Math.round(rz * 100)}`, rivetGeo, matTrim);
            riv.position.set(sgn * (L.recW * 0.505), L.recY + 0.042 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    if (L.hasOpticScope) {
        const scopeGroup = markNamedPart(makeGroup('rifle_optic_scope'));
        const scopeY = railY + 0.052 * S;
        const scopeZ = 0.035 * S;

        for (const dz of [-0.048 * S, 0.048 * S]) {
            const riserGeo = makeRoundedBox(0.046 * S, 0.042 * S, 0.026 * S, 0.006 * S, 2, 2.4);
            const riser = makeMesh(`rifle_scope_mount_${dz > 0 ? 'f' : 'b'}`, riserGeo, matFrame);
            riser.position.set(0, railY + 0.022 * S, scopeZ + dz);
            scopeGroup.add(riser);
            riserGeo.dispose();
        }

        const scopeProfile = [
            [0, -0.095 * S], [L.rScope * 0.88, -0.095 * S], [L.rScope * 0.88, -0.045 * S],
            [L.rScope * 0.72, -0.035 * S], [L.rScope * 0.72, 0.035 * S],
            [L.rScope * 1.12, 0.052 * S], [L.rScope * 1.12, 0.105 * S],
            [L.rScope * 0.82, 0.105 * S], [0, 0.098 * S]
        ];
        const scopeTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile(scopeProfile, 14), 0.14);
        scopeTubeGeo.rotateX(Math.PI * 0.5);
        const scopeTube = makeMesh('rifle_scope_body', scopeTubeGeo, matFrame);
        scopeTube.position.set(0, scopeY, scopeZ);
        scopeGroup.add(scopeTube);
        scopeTubeGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rScope * 2.35, L.rScope * 1.95, 0.095 * S, 0.010 * S, 2, 2.5));
        const scopeHood = makeMesh('rifle_scope_armor', hoodGeo, matArmor);
        scopeHood.position.set(0, scopeY + 0.006 * S, scopeZ + 0.012 * S);
        scopeGroup.add(scopeHood);
        hoodGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(L.rScope * 0.92, 12, 8);
        lensGeo.scale(1, 1, 0.35);
        const frontLens = makeMesh('rifle_scope_lens_f', lensGeo, matGlass, false);
        frontLens.position.set(0, scopeY, scopeZ + 0.102 * S);
        scopeGroup.add(frontLens);
        const rearLens = makeMesh('rifle_scope_lens_b', lensGeo, matPlasma, false);
        rearLens.position.set(0, scopeY, scopeZ - 0.094 * S);
        scopeGroup.add(rearLens);
        lensGeo.dispose();

        animGroup.add(scopeGroup);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.barrelY - 0.118 * S, foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilOffset, [0, L.barrelY, L.barrelEndZ + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, railY + 0.012 * S, 0.035 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([recInner, shroudMesh, lowerGuard], { name: 'col_rifle_chassis', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([gripRes.group, stockGroup], { name: 'col_rifle_grip_stock', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}