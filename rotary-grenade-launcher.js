// Asset: rotary_grenade_launcher | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rotary_grenade_launcher',
    name: 'Rotary Grenade Launcher',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'rotary_drum', 'recoil_slide'],
    sceneTags: ['weapon', 'grenade_launcher', 'firearm', 'ranged', 'scifi', 'trooper', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.46, step: 0.04 },
        drumScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.16, step: 0.05 },
        hasReflexSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical 6-Shot MGL', values: { rarity: 'epic', accentColor: '', barrelLength: 0.34, drumScale: 1.0, hasReflexSight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Breacher Stubby', values: { rarity: 'rare', accentColor: '', barrelLength: 0.26, drumScale: 0.86, hasReflexSight: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Drum', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.46, drumScale: 1.16, hasReflexSight: true, nightMode: false, scale: 1.14 } },
        night_or_state: { label: 'Night Ops Plasma', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.38, drumScale: 1.04, hasReflexSight: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Striker', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.30, drumScale: 1.12, hasReflexSight: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['scifi_trooper_hero', 'tactical_frag_grenade', 'ballistic_riot_shield', 'ammo_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.26, 0.46, 0.34);
    const drumScale = clamp(options.drumScale, 0.86, 1.16, 1.0);
    const hasReflexSight = options.hasReflexSight !== undefined ? Boolean(options.hasReflexSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, drumScale, hasReflexSight, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#4D5B66', metal: '#8E99A8', dark: '#2E3440', grip: '#2B3038', accent: '#C8A24A', warhead: '#D4A24C', glow: '#2F81F7' },
        epic: { body: '#3B4856', metal: '#A8B4C2', dark: '#262C36', grip: '#252930', accent: '#D4A24C', warhead: '#E88A2E', glow: '#00E5FF' },
        legendary: { body: '#424A3E', metal: '#B8C4D0', dark: '#2B3036', grip: '#2C2824', accent: '#D9A74A', warhead: '#E0483E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const drumR = 0.088 * drumScale * S;
    const chamberRingR = drumR * 0.56;
    const barrelY = 0.148 * S;
    const drumZ = 0.168 * S;
    const drumLen = 0.156 * S;
    const barrelStartZ = drumZ + drumLen * 0.5 + 0.022 * S;
    const barrelLen = barrelLength * S;
    const railTopY = barrelY + 0.068 * S;

    const L = strictLayout({
        S,
        gripLen: 0.155 * S,
        rGrip: 0.023 * S,
        recW: 0.088 * S,
        recH: 0.098 * S,
        recL: 0.168 * S,
        recY: 0.118 * S,
        recZ: 0.008 * S,
        barrelY,
        rBarrelOuter: 0.036 * S,
        rBarrelBore: 0.024 * S,
        barrelStartZ,
        barrelLen,
        barrelMaxZ: barrelStartZ + barrelLen,
        rDrum: drumR,
        rChamberRing: chamberRingR,
        rChamber: drumR * 0.34,
        drumLen,
        drumZ,
        drumY: barrelY - chamberRingR,
        railTopY,
        stockEndZ: -0.305 * S,
        foregripZ: barrelStartZ + barrelLen * 0.44,
        foregripY: barrelY - 0.118 * S,
        coreY: barrelY + 0.034 * S,
        coreZ: 0.012 * S,
        rRivet: 0.0085 * S
    });

    const matBody = makeMat('mat_gl_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_gl_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matDark = makeMat('mat_gl_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_gl_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_gl_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWarhead = makeMat('mat_gl_warhead', 'secondary_trim', {
        color: pal.warhead, roughness: 0.36, metalness: 0.22
    });
    const matLens = makeMat('mat_gl_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gl_body) matByName.mat_gl_body.color.set(p.body);
        if (matByName.mat_gl_metal) matByName.mat_gl_metal.color.set(p.metal);
        if (matByName.mat_gl_dark) matByName.mat_gl_dark.color.set(p.dark);
        if (matByName.mat_gl_accent) matByName.mat_gl_accent.color.set(p.accent);
        if (matByName.mat_gl_warhead) matByName.mat_gl_warhead.color.set(p.warhead);
        if (matByName.mat_gl_glow) {
            matByName.mat_gl_glow.color.set(g);
            setDayEmissive(matByName.mat_gl_glow, g, 0.35);
            setNightEmissive(matByName.mat_gl_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matDark, gem: matAccent }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'launcher_pistol_grip'
    });
    gripRes.group.rotation.x = 0.20;
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Receiver Core, Trigger Guard & Controls
    const lowerRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.90, L.recH * 0.68, L.recL * 0.92, 0.014 * S, 2, 2.55));
    const lowerRec = markNamedPart(makeMesh('launcher_lower_receiver', lowerRecGeo, matDark));
    lowerRec.position.set(0, L.recY - 0.022 * S, L.recZ);
    animGroup.add(lowerRec);
    lowerRecGeo.dispose();

    const upperRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH * 0.86, L.recL, 0.016 * S, 2, 2.55));
    const upperRec = markNamedPart(makeMesh('launcher_upper_receiver', upperRecGeo, matBody));
    upperRec.position.set(0, L.recY + 0.026 * S, L.recZ + 0.008 * S);
    animGroup.add(upperRec);
    upperRecGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, 0.056 * S], [0.098 * S, 0.056 * S], [0.098 * S, 0.022 * S],
        [0.082 * S, 0.002 * S], [0.014 * S, 0.002 * S], [0.014 * S, 0.015 * S],
        [0.072 * S, 0.015 * S], [0.084 * S, 0.028 * S], [0.084 * S, 0.044 * S],
        [0.014 * S, 0.044 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const trigGuard = makeMesh('launcher_trigger_guard', trigGuardGeo, matDark);
    trigGuard.position.set(0, 0.012 * S, 0.005 * S);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.036 * S, 0.052 * S], [0.050 * S, 0.052 * S], [0.044 * S, 0.024 * S], [0.030 * S, 0.026 * S]
    ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }));
    const trigger = makeMesh('launcher_trigger', trigGeo, matAccent);
    trigger.position.set(0, 0.014 * S, 0.008 * S);
    animGroup.add(trigger);
    trigGeo.dispose();

    const selGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.036 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const sel = makeMesh(`launcher_selector_${sx > 0 ? 'l' : 'r'}`, selGeo, matAccent);
        sel.position.set(sx * (L.recW * 0.48), L.recY - 0.018 * S, L.recZ - 0.028 * S);
        animGroup.add(sel);
    }
    selGeo.dispose();

    // 3. Top Structural Bridge, Picatinny Rail & Front Yoke
    const bridgeLen = L.drumLen + 0.105 * S;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, 0.036 * S, bridgeLen, 0.010 * S, 2, 2.5));
    const topBridge = markNamedPart(makeMesh('launcher_top_bridge', bridgeGeo, matBody));
    topBridge.position.set(0, L.barrelY + 0.046 * S, L.drumZ + 0.010 * S);
    animGroup.add(topBridge);
    bridgeGeo.dispose();

    const railLen = bridgeLen + 0.06 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, railLen, 0.004 * S, 2, 2.4));
    const topRail = markNamedPart(makeMesh('launcher_top_rail', railGeo, matDark));
    topRail.position.set(0, L.railTopY, L.drumZ - 0.005 * S);
    animGroup.add(topRail);
    railGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.008 * S, 0.012 * S, 0.002 * S, 2, 2.3));
    for (let i = 0; i < 6; i++) {
        const lug = makeMesh(`launcher_rail_lug_${i + 1}`, lugGeo, matMetal);
        lug.position.set(0, L.railTopY + 0.006 * S, (L.drumZ - 0.115 * S) + i * 0.044 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.96, L.rDrum * 1.42, 0.062 * S, 0.014 * S, 2, 2.55));
    const frontYoke = markNamedPart(makeMesh('launcher_front_yoke', yokeGeo, matBody));
    frontYoke.position.set(0, L.drumY + L.rDrum * 0.34, L.barrelStartZ + 0.008 * S);
    animGroup.add(frontYoke);
    yokeGeo.dispose();

    const underSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.62, 0.034 * S, L.drumLen + 0.075 * S, 0.010 * S, 2, 2.45));
    const underSpine = makeMesh('launcher_under_spine', underSpineGeo, matDark);
    underSpine.position.set(0, L.drumY - L.rDrum - 0.012 * S, L.drumZ + 0.006 * S);
    animGroup.add(underSpine);
    underSpineGeo.dispose();

    // 4. Articulated 6-Chamber Rotary Grenade Drum (drum_pivot)
    const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumY, L.drumZ], {
        role: 'rotary_drum', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));

    const drumCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.drumLen * 0.52], [L.rDrum * 0.42, -L.drumLen * 0.52],
        [L.rDrum * 0.46, -L.drumLen * 0.44], [L.rDrum * 0.46, L.drumLen * 0.44],
        [L.rDrum * 0.42, L.drumLen * 0.52], [0, L.drumLen * 0.52]
    ], 16));
    const drumCore = makeMesh('launcher_drum_core', drumCoreGeo, matDark);
    drumCore.rotation.x = Math.PI * 0.5;
    drumPivot.add(drumCore);
    drumCoreGeo.dispose();

    const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rDrum * 0.96, -0.012 * S], [L.rDrum * 1.02, -0.006 * S],
        [L.rDrum * 1.02, 0.006 * S], [L.rDrum * 0.96, 0.012 * S], [0, 0.012 * S]
    ], 18));
    for (const [idx, zOff] of [-L.drumLen * 0.44, L.drumLen * 0.44].entries()) {
        const ring = makeMesh(`launcher_drum_ring_${idx === 0 ? 'rear' : 'front'}`, collarRingGeo, matMetal);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, 0, zOff);
        drumPivot.add(ring);
    }
    collarRingGeo.dispose();

    const chamberGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.drumLen * 0.48], [L.rChamber * 0.94, -L.drumLen * 0.48],
        [L.rChamber, -L.drumLen * 0.40], [L.rChamber, L.drumLen * 0.40],
        [L.rChamber * 0.94, L.drumLen * 0.48], [0, L.drumLen * 0.48]
    ], 12));
    const warheadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rChamber * 0.72, 0], [L.rChamber * 0.72, 0.012 * S],
        [L.rChamber * 0.56, 0.026 * S], [L.rChamber * 0.22, 0.036 * S], [0, 0.038 * S]
    ], 10));
    for (let i = 0; i < 6; i++) {
        const ang = Math.PI * 0.5 + (i * Math.PI * 2) / 6;
        const cx = Math.cos(ang) * L.rChamberRing;
        const cy = Math.sin(ang) * L.rChamberRing;

        const ch = makeMesh(`launcher_drum_chamber_${i + 1}`, chamberGeo, matDark);
        ch.rotation.x = Math.PI * 0.5;
        ch.position.set(cx, cy, 0);
        drumPivot.add(ch);

        const nose = makeMesh(`launcher_grenade_nose_${i + 1}`, warheadGeo, matWarhead);
        nose.rotation.x = Math.PI * 0.5;
        nose.position.set(cx, cy, L.drumLen * 0.40);
        drumPivot.add(nose);
    }
    chamberGeo.dispose();
    warheadGeo.dispose();

    // 5. Recoil Barrel Assembly (recoil_slide_pivot -> strictly -Z recoil stroke)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.045 * S, 0] }, defaultOpenRatio: 0
    }));

    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rBarrelOuter * 1.12, -0.024 * S],
        [L.rBarrelOuter * 1.12, L.barrelLen * 0.22],
        [L.rBarrelOuter, L.barrelLen * 0.26],
        [L.rBarrelOuter, L.barrelLen * 0.84],
        [L.rBarrelOuter * 1.16, L.barrelLen * 0.88],
        [L.rBarrelOuter * 1.18, L.barrelLen * 0.96],
        [L.rBarrelOuter * 1.06, L.barrelLen],
        [L.rBarrelBore, L.barrelLen],
        [L.rBarrelBore, L.barrelLen - 0.052 * S],
        [0, L.barrelLen - 0.052 * S]
    ], 18));
    const barrelMesh = markNamedPart(makeMesh('launcher_barrel', barrelGeo, matMetal));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const muzzleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rBarrelOuter * 1.24, -0.016 * S], [L.rBarrelOuter * 1.28, -0.008 * S],
        [L.rBarrelOuter * 1.28, 0.008 * S], [L.rBarrelOuter * 1.24, 0.016 * S], [0, 0.016 * S]
    ], 16));
    const muzzleCollar = makeMesh('launcher_muzzle_collar', muzzleCollarGeo, matAccent);
    muzzleCollar.rotation.x = Math.PI * 0.5;
    muzzleCollar.position.set(0, 0, L.barrelLen * 0.91);
    recoilPivot.add(muzzleCollar);
    muzzleCollarGeo.dispose();

    // 6. Lower Handguard Shroud with Recessed Side Vents & Vertical Foregrip
    const shroudLen = L.barrelLen * 0.62;
    const shroudW = L.rBarrelOuter * 2.15;
    const shroudH = 0.064 * S;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(shroudW, shroudH, shroudLen, 0.012 * S, 2, 2.5));
    const frontShroud = markNamedPart(makeMesh('launcher_handguard_shroud', shroudGeo, matBody));
    frontShroud.position.set(0, L.barrelY - 0.044 * S, L.barrelStartZ + shroudLen * 0.5 + 0.018 * S);
    animGroup.add(frontShroud);
    shroudGeo.dispose();

    const ventPanelLGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.018 * S, shroudH * 0.62, shroudLen * 0.72, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '+x' }));
    const ventPanelL = makeMesh('launcher_vent_l', ventPanelLGeo, matDark);
    ventPanelL.position.set(shroudW * 0.5 + 0.005 * S, frontShroud.position.y, frontShroud.position.z);
    animGroup.add(ventPanelL);
    ventPanelLGeo.dispose();

    const ventPanelRGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.018 * S, shroudH * 0.62, shroudLen * 0.72, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '-x' }));
    const ventPanelR = makeMesh('launcher_vent_r', ventPanelRGeo, matDark);
    ventPanelR.position.set(-(shroudW * 0.5 + 0.005 * S), frontShroud.position.y, frontShroud.position.z);
    animGroup.add(ventPanelR);
    ventPanelRGeo.dispose();

    const foregripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.056 * S], [0.022 * S, -0.056 * S], [0.025 * S, -0.044 * S],
        [0.021 * S, -0.012 * S], [0.024 * S, 0.032 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]
    ], 12));
    const foregrip = markNamedPart(makeMesh('launcher_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.foregripY, L.foregripZ);
    animGroup.add(foregrip);
    foregripGeo.dispose();

    const foreCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.054 * S, 0.006 * S, 2, 2.4));
    const foreCollar = makeMesh('launcher_foregrip_mount', foreCollarGeo, matMetal);
    foreCollar.position.set(0, L.foregripY + 0.046 * S, L.foregripZ);
    animGroup.add(foreCollar);
    foreCollarGeo.dispose();

    // 7. Collapsible Tactical Buttstock (strictly z < 0)
    const stockTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.23 * S], [0, 0.23 * S]
    ], 12));
    const stockTube = markNamedPart(makeMesh('launcher_stock_tube', stockTubeGeo, matMetal));
    stockTube.rotation.x = Math.PI * 0.5;
    stockTube.position.set(0, L.barrelY - 0.012 * S, L.stockEndZ + 0.025 * S);
    animGroup.add(stockTube);
    stockTubeGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.042 * S, 0.145 * S, 0.014 * S, 2, 2.55));
    const cheekRest = makeMesh('launcher_stock_cheek', cheekGeo, matBody);
    cheekRest.position.set(0, L.barrelY + 0.014 * S, L.stockEndZ + 0.115 * S);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.105 * S], [0.016 * S, -0.092 * S], [0.028 * S, 0.034 * S],
        [-0.018 * S, 0.044 * S], [-0.038 * S, 0.022 * S]
    ], 0.056 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }));
    const buttpad = markNamedPart(makeMesh('launcher_stock_buttpad', buttpadGeo, matGrip));
    buttpad.position.set(0, L.barrelY - 0.016 * S, L.stockEndZ + 0.022 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    makeStrutBetween('launcher_stock_brace', [0, L.barrelY - 0.094 * S, L.stockEndZ + 0.038 * S], [0, L.recY - 0.036 * S, -0.045 * S], [0.014 * S, 0.016 * S], matDark, { embed: 0.012 * S, parent: animGroup });

    // 8. Reflex Sight & Folding Backup Sight (Structural Knob)
    if (hasReflexSight) {
        const opticZ = L.drumZ - 0.022 * S;
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.096 * S, 0.005 * S, 2, 2.45));
        const opticBase = markNamedPart(makeMesh('launcher_optic_base', opticBaseGeo, matDark));
        opticBase.position.set(0, L.railTopY + 0.014 * S, opticZ);
        animGroup.add(opticBase);
        opticBaseGeo.dispose();

        const hoodWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.052 * S, 0.062 * S, 0.003 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const wall = makeMesh(`launcher_optic_wall_${sx > 0 ? 'l' : 'r'}`, hoodWallGeo, matBody);
            wall.position.set(sx * 0.024 * S, L.railTopY + 0.046 * S, opticZ);
            animGroup.add(wall);
        }
        hoodWallGeo.dispose();

        const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.012 * S, 0.064 * S, 0.004 * S, 2, 2.45));
        const hoodTop = makeMesh('launcher_optic_hood_top', hoodTopGeo, matBody);
        hoodTop.position.set(0, L.railTopY + 0.072 * S, opticZ);
        animGroup.add(hoodTop);
        hoodTopGeo.dispose();

        const lensGeo = makeRoundedBox(0.038 * S, 0.040 * S, 0.006 * S, 0.002 * S, 2, 2.2);
        const opticLens = makeMesh('launcher_optic_lens', lensGeo, matLens, false);
        opticLens.position.set(0, L.railTopY + 0.046 * S, opticZ + 0.014 * S);
        animGroup.add(opticLens);
        lensGeo.dispose();

        const retGeo = new THREE.OctahedronGeometry(0.006 * S, 0);
        const reticle = makeMesh('launcher_optic_reticle', retGeo, matGlow, false);
        reticle.position.set(0, L.railTopY + 0.046 * S, opticZ + 0.014 * S);
        animGroup.add(reticle);
        retGeo.dispose();
    }

    // 9. Energy Charge Core (core_pivot) & Chunky Hardware Rivets
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    corePivot.add(makeMesh('launcher_charge_core', coreGeo, matGlow, false));
    coreGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, pos] of [
            [L.recY + 0.048 * S, L.recZ - 0.056 * S],
            [L.recY + 0.048 * S, L.recZ + 0.068 * S],
            [L.drumY + L.rDrum * 0.62, L.barrelStartZ + 0.010 * S]
        ].entries()) {
            const riv = makeMesh(`launcher_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matAccent);
            riv.position.set(sx * (L.recW * 0.49), pos[0], pos[1]);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 10. 512px Holographic Ammo Counter (+X) & Caliber Stencil (-X) Decals
    const ammoDecalMat = makeCanvasDecal('mat_gl_ammo_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 124px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('06 / 06', w * 0.5, h * 0.42, w - 48);
        ctx2d.fillStyle = pal.accent;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('40MM HE-FRAG', w * 0.5, h * 0.78, w - 48);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('launcher_ammo_hud', upperRec, ammoDecalMat, [0.096 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const stencilMat = makeCanvasDecal('mat_gl_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(10, 10, w - 20, 26);
        ctx2d.fillRect(10, h - 36, w - 20, 26);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MGL-40', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });
    mountSurfaceDecal('launcher_caliber_stencil', upperRec, stencilMat, [0.092 * S, 0.046 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 11. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilPivot, [0, 0, L.barrelLen + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.008 * S, L.drumZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_launcher_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_launcher_grip', type: 'box', parentNode: animGroup,
        center: [0, 0, 0], halfExtents: [0.032 * S, 0.085 * S, 0.036 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}