// Asset: railgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'railgun',
    name: 'Electromagnetic Railgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'railgun', 'rifle', 'scifi', 'trooper', 'electromagnetic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.74, step: 0.04 },
        coilCount: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasHoloScope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Railgun', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, coilCount: 4, hasHoloScope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Carbine Railgun', values: { rarity: 'rare', accentColor: '', barrelLength: 0.42, coilCount: 2, hasHoloScope: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Railcannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.74, coilCount: 6, hasHoloScope: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.60, coilCount: 5, hasHoloScope: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Assault CQB Rail', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.50, coilCount: 3, hasHoloScope: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_trooper', 'plasma_sidearm', 'energy_power_cell', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.42, 0.74, 0.56);
    const coilCount = clampInt(options.coilCount, 2, 6, 4);
    const hasHoloScope = options.hasHoloScope !== undefined ? Boolean(options.hasHoloScope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, coilCount, hasHoloScope, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#B8C4D0', frame: '#363D48', rail: '#CFD9E4', trim: '#2F6FD6', grip: '#2C3038', glow: '#00E5FF' },
        epic: { body: '#4A5268', frame: '#262A34', rail: '#C4D0DC', trim: '#A371F7', grip: '#23262E', glow: '#FF3B6B' },
        legendary: { body: '#DCE4EC', frame: '#2E3440', rail: '#B8C4D0', trim: '#D4A24C', grip: '#2B3038', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasHoloScope: hasHoloScope ? 1 : 0,
        barrelLen: barrelLength * S,
        barrelStartZ: 0.23 * S,
        barrelY: 0.128 * S,
        recoilStroke: 0.055 * S,
        recW: 0.118 * S,
        recH: 0.124 * S,
        recL: 0.34 * S,
        recCenterZ: 0.08 * S,
        recCenterY: 0.118 * S,
        coreZ: 0.10 * S,
        railOffsetX: 0.038 * S,
        railThickX: 0.022 * S,
        railTopY: 0.194 * S,
        opticZ: 0.055 * S,
        offhandZ: 0.25 * S,
        offhandY: 0.018 * S,
        stockRearZ: -0.31 * S,
        rRiv: 0.0085 * S,
        rCore: 0.032 * S,
        rCap: 0.034 * S,
        rKnob: 0.014 * S
    });

    const matBody = makeMat('mat_rg_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rg_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matRail = makeMat('mat_rg_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_rg_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_rg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matCore = makeMat('mat_rg_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rg_body) matByName.mat_rg_body.color.set(p.body);
        if (matByName.mat_rg_frame) matByName.mat_rg_frame.color.set(p.frame);
        if (matByName.mat_rg_rail) matByName.mat_rg_rail.color.set(p.rail);
        if (matByName.mat_rg_trim) matByName.mat_rg_trim.color.set(p.trim);
        if (matByName.mat_rg_core) {
            matByName.mat_rg_core.color.set(g);
            setDayEmissive(matByName.mat_rg_core, g, 0.38);
            setNightEmissive(matByName.mat_rg_core, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip centered strictly at [0, 0, 0] + Trigger Assembly
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.095 * S], [0.016 * S, -0.092 * S], [0.042 * S, 0.056 * S],
        [0.022 * S, 0.080 * S], [-0.032 * S, 0.076 * S], [-0.048 * S, -0.022 * S]
    ], 0.052 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const gripMesh = markNamedPart(makeMesh('railgun_pistol_grip', gripGeo, matGrip));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.028 * S, 0.076 * S, 0.008 * S, 2, 2.5));
    const gripPommel = makeMesh('railgun_grip_pommel', gripPommelGeo, matFrame);
    gripPommel.position.set(0, -0.096 * S, -0.014 * S);
    animGroup.add(gripPommel);
    gripPommelGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.008 * S], [0.105 * S, 0.010 * S], [0.118 * S, 0.064 * S],
        [0.098 * S, 0.066 * S], [0.090 * S, 0.024 * S], [0.024 * S, 0.024 * S]
    ], 0.030 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    animGroup.add(makeMesh('railgun_trigger_guard', guardGeo, matFrame));
    guardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.056 * S, 0.058 * S], [0.070 * S, 0.058 * S], [0.062 * S, 0.026 * S], [0.048 * S, 0.030 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.10);
    animGroup.add(makeMesh('railgun_trigger', trigGeo, matTrim));
    trigGeo.dispose();

    // 2. Sculpted Skeletonized Stock, Cheek Riser & Rubber Buttpad (z < 0)
    const stockFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockRearZ + 0.025 * S, 0.022 * S], [-0.045 * S, 0.058 * S], [-0.045 * S, 0.168 * S],
        [-0.145 * S, 0.168 * S], [L.stockRearZ + 0.022 * S, 0.146 * S]
    ], 0.072 * S, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const stockMesh = markNamedPart(makeMesh('railgun_stock_body', stockFrameGeo, matBody));
    animGroup.add(stockMesh);
    stockFrameGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.148 * S, 0.038 * S, 0.012 * S, 2, 2.5));
    const buttpad = markNamedPart(makeMesh('railgun_buttpad', buttpadGeo, matGrip));
    buttpad.position.set(0, 0.084 * S, L.stockRearZ + 0.014 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.034 * S, 0.135 * S, 0.010 * S, 2, 2.5));
    const cheekRiser = makeMesh('railgun_cheek_riser', cheekGeo, matGrip);
    cheekRiser.position.set(0, 0.172 * S, -0.185 * S);
    animGroup.add(cheekRiser);
    cheekGeo.dispose();

    makeStrutBetween('railgun_stock_brace', [0, -0.058 * S, -0.022 * S], [0, 0.034 * S, L.stockRearZ + 0.042 * S],
        [0.015 * S, 0.018 * S], matFrame, { embed: 0.016 * S, parent: animGroup });

    // 3. Multi-Layer Hard-Surface Receiver Core, Armored Shroud & Recessed Side Vents
    const innerRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.78, L.recH * 0.88, L.recL * 0.96, 0.012 * S, 2, 2.5));
    const innerRec = markNamedPart(makeMesh('railgun_receiver_core', innerRecGeo, matFrame));
    innerRec.position.set(0, L.recCenterY, L.recCenterZ);
    animGroup.add(innerRec);
    innerRecGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0.064 * S], [0.238 * S, 0.058 * S], [0.258 * S, 0.118 * S],
        [0.232 * S, 0.186 * S], [-0.072 * S, 0.186 * S], [-0.098 * S, 0.138 * S]
    ], L.recW, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const receiverShroud = markNamedPart(makeMesh('railgun_receiver_shroud', shroudGeo, matBody));
    animGroup.add(receiverShroud);
    shroudGeo.dispose();

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.022 * S, 0.26 * S, 0.005 * S, 2, 2.6));
    const topRail = markNamedPart(makeMesh('railgun_top_rail', topRailGeo, matFrame));
    topRail.position.set(0, L.railTopY - 0.008 * S, 0.075 * S);
    animGroup.add(topRail);
    topRailGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ventGeo = makeRecessedPanel(0.024 * S, 0.058 * S, 0.115 * S, 0.009 * S, 0.010 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`railgun_side_vent_${tag}`, ventGeo, matFrame);
        vent.position.set(sx * (L.recW * 0.50 + 0.004 * S), L.recCenterY + 0.006 * S, 0.145 * S);
        animGroup.add(vent);
        ventGeo.dispose();

        const glowBarGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.084 * S, 0.003 * S, 2, 2.4);
        const glowBar = makeMesh(`railgun_vent_glow_${tag}`, glowBarGeo, matCore, false);
        glowBar.position.set(sx * (L.recW * 0.50 + 0.007 * S), L.recCenterY + 0.006 * S, 0.145 * S);
        animGroup.add(glowBar);
        glowBarGeo.dispose();
    }

    // Asymmetric right-side charging handle & capacitor diagnostic pod (Hero Asymmetry)
    const chargeKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.028 * S], [0.018 * S, 0.032 * S],
        [0.018 * S, 0.052 * S], [0.012 * S, 0.058 * S], [0, 0.058 * S]
    ], 12));
    const chargeHandle = markNamedPart(makeMesh('railgun_charge_handle', chargeKnobGeo, matTrim));
    chargeHandle.rotation.z = Math.PI * 0.5;
    chargeHandle.position.set(-L.recW * 0.46, L.recCenterY + 0.034 * S, 0.02 * S);
    animGroup.add(chargeHandle);
    chargeKnobGeo.dispose();

    // Underbarrel Capacitor Drum + Angled Offhand Foregrip
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.072 * S], [L.rCap * 0.85, -0.072 * S], [L.rCap, -0.058 * S],
        [L.rCap, 0.058 * S], [L.rCap * 0.85, 0.072 * S], [0, 0.072 * S]
    ], 14));
    const capDrum = markNamedPart(makeMesh('railgun_capacitor_drum', capGeo, matFrame));
    capDrum.rotation.x = Math.PI * 0.5;
    capDrum.position.set(0, 0.044 * S, 0.17 * S);
    animGroup.add(capDrum);
    capGeo.dispose();

    const capBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCap * 2.18, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    const capBand = makeMesh('railgun_capacitor_collar', capBandGeo, matTrim);
    capBand.position.set(0, 0.044 * S, 0.17 * S);
    animGroup.add(capBand);
    capBandGeo.dispose();

    const foregripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.034 * S, -0.036 * S], [0.024 * S, -0.022 * S], [0.048 * S, 0.042 * S],
        [-0.026 * S, 0.042 * S]
    ], 0.054 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.12);
    const foregrip = markNamedPart(makeMesh('railgun_offhand_grip', foregripGeo, matGrip));
    foregrip.position.set(0, L.offhandY + 0.012 * S, L.offhandZ);
    animGroup.add(foregrip);
    foregripGeo.dispose();

    // 4. Spinning Electromagnetic Core Pivot (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY + 0.008 * S, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 26, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreCrystalGeo.scale(0.85, 0.85, 1.45);
    corePivot.add(makeMesh('railgun_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.006 * S, 6, 12);
    corePivot.add(makeMesh('railgun_core_ring', coreRingGeo, matTrim));
    coreRingGeo.dispose();

    // 5. Prismatic Recoil Slide Pivot (`recoil_slide_pivot`) — Twin Rails, Coils & Muzzle Brake
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const railCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.94, 0.108 * S, 0.068 * S, 0.012 * S, 2, 2.5));
    const railCollar = markNamedPart(makeMesh('railgun_barrel_collar', railCollarGeo, matFrame));
    railCollar.position.set(0, 0, 0.024 * S);
    recoilPivot.add(railCollar);
    railCollarGeo.dispose();

    // Twin Parallel Electromagnetic Accelerator Rails (flanking +/-X so +Z bore corridor is 100% open)
    const railProfile = [
        [0, -0.036 * S], [L.barrelLen * 0.92, -0.028 * S], [L.barrelLen, -0.016 * S],
        [L.barrelLen, 0.020 * S], [L.barrelLen * 0.90, 0.032 * S], [0, 0.038 * S]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, L.railThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.15);

    const conduitGeo = makeRoundedBox(0.008 * S, 0.012 * S, L.barrelLen * 0.86, 0.003 * S, 2, 2.4);
    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThickX * 1.28, 0.056 * S, 0.048 * S, 0.008 * S, 2, 2.5));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const railMesh = markNamedPart(makeMesh(`railgun_rail_${tag}`, railGeo, matRail));
        railMesh.position.set(sx * L.railOffsetX, 0, 0);
        recoilPivot.add(railMesh);

        const conduit = makeMesh(`railgun_conduit_${tag}`, conduitGeo, matCore, false);
        conduit.position.set(sx * (L.railOffsetX - L.railThickX * 0.42), 0, L.barrelLen * 0.46);
        recoilPivot.add(conduit);

        const muzzleProng = markNamedPart(makeMesh(`railgun_muzzle_prong_${tag}`, prongGeo, matTrim));
        muzzleProng.position.set(sx * (L.railOffsetX + 0.003 * S), 0, L.barrelLen - 0.024 * S);
        recoilPivot.add(muzzleProng);
    }
    railGeo.dispose();
    conduitGeo.dispose();
    prongGeo.dispose();

    // Top & Bottom Structural Spine Bridges (strictly outside central bore corridor)
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.016 * S, L.barrelLen * 0.72, 0.005 * S, 2, 2.5));
    for (const sy of [-1, 1]) {
        const spine = makeMesh(`railgun_spine_${sy > 0 ? 'top' : 'bot'}`, spineGeo, matBody);
        spine.position.set(0, sy * 0.044 * S, L.barrelLen * 0.36);
        recoilPivot.add(spine);
    }
    spineGeo.dispose();

    // Dynamic Electromagnetic Accelerator Coils (driven by structure knob `coilCount`)
    const coilArchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railOffsetX * 2.55, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.5));
    const coilSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.088 * S, 0.032 * S, 0.006 * S, 2, 2.5));
    const coilStartZ = 0.095 * S;
    const coilEndZ = L.barrelLen - 0.085 * S;

    for (let i = 0; i < L.coilCount; i++) {
        const t = L.coilCount > 1 ? i / (L.coilCount - 1) : 0.5;
        const cz = coilStartZ + t * Math.max(0.06 * S, coilEndZ - coilStartZ);
        for (const sy of [-1, 1]) {
            const bridge = makeMesh(`railgun_coil_${i}_${sy > 0 ? 'top' : 'bot'}`, coilArchGeo, matFrame);
            bridge.position.set(0, sy * 0.048 * S, cz);
            recoilPivot.add(bridge);
        }
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`railgun_coil_fin_${i}_${sx > 0 ? 'l' : 'r'}`, coilSideGeo, i % 2 === 0 ? matTrim : matBody);
            fin.position.set(sx * (L.railOffsetX + 0.016 * S), 0, cz);
            recoilPivot.add(fin);
        }
    }
    coilArchGeo.dispose();
    coilSideGeo.dispose();

    // 6. Optional Holographic Rail Optic (`hasHoloScope` structure knob)
    if (hasHoloScope) {
        const scopeBaseY = L.railTopY + 0.008 * S;
        const scopeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.145 * S, 0.006 * S, 2, 2.5));
        const scopeBase = markNamedPart(makeMesh('railgun_scope_mount', scopeBaseGeo, matFrame));
        scopeBase.position.set(0, scopeBaseY, L.opticZ);
        animGroup.add(scopeBase);
        scopeBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.068 * S, 0], [0.068 * S, 0], [0.076 * S, 0.058 * S],
            [0.048 * S, 0.074 * S], [-0.048 * S, 0.074 * S], [-0.068 * S, 0.052 * S]
        ], 0.064 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
        const scopeHood = markNamedPart(makeMesh('railgun_scope_hood', hoodGeo, matBody));
        scopeHood.position.set(0, scopeBaseY + 0.006 * S, L.opticZ);
        animGroup.add(scopeHood);
        hoodGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, -0.005 * S], [0.024 * S, -0.005 * S], [0.024 * S, 0.005 * S], [0, 0.005 * S]
        ], 12);
        const lensFront = makeMesh('railgun_scope_lens_f', lensGeo, matGlass, false);
        lensFront.rotation.x = Math.PI * 0.5;
        lensFront.position.set(0, scopeBaseY + 0.044 * S, L.opticZ + 0.066 * S);
        animGroup.add(lensFront);

        const lensRear = makeMesh('railgun_scope_lens_r', lensGeo, matGlass, false);
        lensRear.rotation.x = Math.PI * 0.5;
        lensRear.position.set(0, scopeBaseY + 0.044 * S, L.opticZ - 0.062 * S);
        animGroup.add(lensRear);
        lensGeo.dispose();

        const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rKnob, 0], [L.rKnob, 0.018 * S], [L.rKnob * 0.85, 0.022 * S], [0, 0.022 * S]
        ], 10));
        const dial = makeMesh('railgun_scope_dial', dialGeo, matTrim);
        dial.rotation.z = -Math.PI * 0.5;
        dial.position.set(0.030 * S, scopeBaseY + 0.044 * S, L.opticZ);
        animGroup.add(dial);
        dialGeo.dispose();
    }

    // 7. Chunky Domed Hardware Rivets (1.6x Vinyl Chibi Detailing)
    const rivetGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const [idx, rz] of [-0.04 * S, 0.21 * S].entries()) {
            const riv = makeMesh(`railgun_rivet_${tag}_${idx}`, rivetGeo, matRail);
            riv.position.set(sx * (L.recW * 0.50), L.recCenterY + 0.044 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 8. 512px Holographic Telemetry Display Decal & Top Caution Stencil
    const hudDecalMat = makeCanvasDecal('mat_rg_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('EM-09 RAIL', 30, 78, w - 60);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('CHG 100%', 30, 146, w - 60);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 5 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(30 + b * 74, 174, 58, 44);
        }
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.12, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('railgun_hud_screen_l', receiverShroud, hudDecalMat, [0.095 * S, 0.048 * S], {
        face: '+x', offsetUV: [-0.08 * S, 0.005 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const topBadgeMat = makeCanvasDecal('mat_rg_top_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-COIL', w * 0.5, h * 0.58, w - 64);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('railgun_top_badge', stockMesh, topBadgeMat, [0.048 * S, 0.048 * S], {
        face: '+y', offsetUV: [0, -0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 9. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilPivot, [0, 0, L.barrelLen + 0.025 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.004 * S, L.opticZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_railgun_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(recoilPivot, { name: 'col_railgun_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}