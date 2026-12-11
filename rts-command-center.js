// Asset: rts_command_center | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS headquarters with recessed docking bay, armored command bridge, rotating radar dish, and modular reactor/defense wings.

export const meta = {
    id: 'rts_command_center',
    name: 'RTS Command Center',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_radar', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'command_center', 'hq', 'base', 'scifi', 'military', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_steel', options: ['terran_steel', 'vanguard_olive', 'crimson_dominion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasCommsAndSilo: { type: 'boolean', group: 'structure', default: true },
        hasDefensePods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terran Steel HQ', values: { colorway: 'terran_steel', accentColor: '', footprintWidth: 5.4, hasCommsAndSilo: true, hasDefensePods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Outpost', values: { colorway: 'vanguard_olive', accentColor: '', footprintWidth: 4.8, hasCommsAndSilo: false, hasDefensePods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dominion Citadel', values: { colorway: 'crimson_dominion', accentColor: '', footprintWidth: 6.2, hasCommsAndSilo: true, hasDefensePods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Alert', values: { colorway: 'terran_steel', accentColor: '#00E5FF', footprintWidth: 5.4, hasCommsAndSilo: true, hasDefensePods: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fortified Bastion', values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', footprintWidth: 5.8, hasCommsAndSilo: false, hasDefensePods: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_plasma_turret', 'rts_barracks_module', 'rts_ore_refinery', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_steel', 'vanguard_olive', 'crimson_dominion'], 'terran_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.8, 6.2, 5.4);
    const hasCommsAndSilo = options.hasCommsAndSilo !== undefined ? Boolean(options.hasCommsAndSilo) : true;
    const hasDefensePods = options.hasDefensePods !== undefined ? Boolean(options.hasDefensePods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasCommsAndSilo, hasDefensePods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_steel: { hull: '#A9B6C4', armor: '#434C58', faction: '#2F6FD6', concrete: '#757D87', metal: '#C2CDD8', glow: '#00E5FF' },
        vanguard_olive: { hull: '#8B967E', armor: '#3D453B', faction: '#D49A3A', concrete: '#7A7B73', metal: '#B5BEC4', glow: '#FF9E2C' },
        crimson_dominion: { hull: '#8C8E96', armor: '#363942', faction: '#C93B4B', concrete: '#6A6E75', metal: '#BAC4CE', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 4.2 * S;
    const plinthW = wallW + 1.55 * S;
    const plinthD = wallD + 1.45 * S;
    const plinthH = 0.24 * S;
    const deckH = 0.14 * S;
    const wallBaseY = plinthH + deckH - 0.02 * S;
    const lowerH = 2.05 * S;
    const lowerTopY = wallBaseY + lowerH;
    const upperW = wallW * 0.68;
    const upperD = wallD * 0.64;
    const upperH = 1.28 * S;
    const upperBaseY = lowerTopY - 0.04 * S;
    const bridgeTopY = upperBaseY + upperH;
    const radarX = upperW * 0.22;
    const radarZ = -upperD * 0.16;
    const pedH = 0.44 * S;
    const rotorY = bridgeTopY + pedH + 0.06 * S;
    const padX = -upperW * 0.22;
    const padZ = upperD * 0.08;
    const exhaustTopY = lowerTopY + 0.52 * S;

    const L = strictLayout({
        S, wallW, wallD, plinthW, plinthD, plinthH, deckH,
        wallBaseY, lowerH, lowerTopY, upperW, upperD, upperH, upperBaseY, bridgeTopY,
        radarX, radarZ, pedH, rotorY, padX, padZ, exhaustTopY,
        rPedestal: 0.34 * S, rDish: 0.72 * S, rSilo: 0.42 * S, rExhaust: 0.16 * S, rMast: 0.075 * S, rPod: 0.28 * S,
        taperLow: 0.92, taperUp: 0.90
    });

    const matConcrete = makeMat('mat_hq_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_hq_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.50, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_hq_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, microKind: 'panel_lines'
    });
    const matFaction = makeMat('mat_hq_faction', 'secondary_trim', {
        color: pal.faction, roughness: 0.42, metalness: 0.12
    });
    const matMetal = makeMat('mat_hq_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_hq_dark_iron', 'metal_hardware', {
        color: '#2E343D', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_hq_glass', 'glass_clear', {
        color: '#7AC8F0', roughness: 0.12, metalness: 0.22, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_hq_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hq_concrete) matByName.mat_hq_concrete.color.set(p.concrete);
        if (matByName.mat_hq_hull) matByName.mat_hq_hull.color.set(p.hull);
        if (matByName.mat_hq_armor) matByName.mat_hq_armor.color.set(p.armor);
        if (matByName.mat_hq_faction) matByName.mat_hq_faction.color.set(p.faction);
        if (matByName.mat_hq_metal) matByName.mat_hq_metal.color.set(p.metal);
        if (matByName.mat_hq_emissive) {
            matByName.mat_hq_emissive.color.set(g);
            setDayEmissive(matByName.mat_hq_emissive, g, 0.30);
            setNightEmissive(matByName.mat_hq_emissive, g, 1.55);
        }
    });

    // 1. Stepped Foundation Plinth & Front Vehicle Ramp
    const plinthBase = markNamedPart(makeMesh('hq_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matConcrete));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeck = makeMesh('hq_plinth_deck', makeRoundedBox(L.plinthW - 0.30 * S, L.deckH, L.plinthD - 0.30 * S, 0.06 * S, 2, 2.5), matArmor);
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthDeck);

    const rampPts = [
        [0, 0],
        [0.72 * S, 0],
        [0.14 * S, L.plinthH + L.deckH - 0.02 * S],
        [0, L.plinthH + L.deckH - 0.02 * S]
    ];
    const entryRamp = markNamedPart(makeMesh('hq_entry_ramp', makeBeveledExtrude(rampPts, 1.85 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S }), matConcrete));
    entryRamp.position.set(0, 0, L.plinthD * 0.5 - 0.22 * S);
    animGroup.add(entryRamp);

    // 2. Primary Mass: Lower Armored Command Bunker & Corner Buttresses
    const lowerBunker = markNamedPart(makeMesh('hq_lower_bunker', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.lowerH, L.wallD, 0.14 * S, 2, 2.35, L.taperLow)), matHull));
    lowerBunker.position.set(0, L.wallBaseY + L.lowerH * 0.5, 0);
    animGroup.add(lowerBunker);

    const baseSkirt = makeMesh('hq_armor_skirt', makeRoundedBox(L.wallW + 0.18 * S, 0.42 * S, L.wallD + 0.18 * S, 0.08 * S, 2, 2.5), matArmor);
    baseSkirt.position.set(0, L.wallBaseY + 0.21 * S, 0);
    animGroup.add(baseSkirt);

    const roofCollar = makeMesh('hq_lower_roof_collar', makeRoundedBox(L.wallW * 0.90, 0.16 * S, L.wallD * 0.90, 0.05 * S, 2, 2.5), matArmor);
    roofCollar.position.set(0, L.lowerTopY + 0.04 * S, 0);
    animGroup.add(roofCollar);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, L.lowerH * 0.92, 0.54 * S, 0.07 * S, 2, 2.4, 0.80));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`hq_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matArmor);
            b.position.set(sx * (L.wallW * 0.47), L.wallBaseY + L.lowerH * 0.46, sz * (L.wallD * 0.47));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    const stripeGeo = makeRoundedBox(L.wallW * 0.62, 0.16 * S, 0.06 * S, 0.02 * S, 1, 2.6);
    const stripeZ = L.wallD * 0.5 * (1 - (1 - L.taperLow) * 0.72) + 0.02 * S;
    for (const sz of [-1, 1]) {
        const st = makeMesh(`hq_faction_band_${sz > 0 ? 'f' : 'b'}`, stripeGeo, matFaction);
        st.position.set(0, L.wallBaseY + L.lowerH * 0.76, sz * stripeZ);
        animGroup.add(st);
    }
    stripeGeo.dispose();

    // 3. Front Recessed Docking Bay (+Z) & Blast Doors
    const bayW = 1.92 * S;
    const bayH = 1.42 * S;
    const bayD = 0.40 * S;
    const bayRecess = 0.24 * S;
    const bayBotY = L.wallBaseY + 0.02 * S;
    const zFrontAtBayBot = L.wallD * 0.5 * (1 - (1 - L.taperLow) * ((bayBotY - L.wallBaseY) / L.lowerH));
    const bayCenterZ = zFrontAtBayBot + (bayD * 0.5 - (bayD - bayRecess)) + 0.04 * S;
    const bayFrame = markNamedPart(makeMesh('hq_bay_frame', makeRecessedPanel(bayW, bayH, bayD, 0.18 * S, bayRecess, 0.03 * S), matArmor));
    bayFrame.position.set(0, bayBotY + bayH * 0.5, bayCenterZ);
    animGroup.add(bayFrame);

    const doorLeafGeo = makeRoundedBox(0.74 * S, 1.06 * S, 0.08 * S, 0.02 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`hq_bay_door_${sgn > 0 ? 'l' : 'r'}`, doorLeafGeo, matMetal);
        leaf.position.set(sgn * 0.40 * S, bayBotY + 0.55 * S, bayCenterZ + bayD * 0.5 - bayRecess + 0.05 * S);
        animGroup.add(leaf);
    }
    doorLeafGeo.dispose();

    const bayBeacon = makeMesh('hq_bay_beacon', makeRoundedBox(1.36 * S, 0.09 * S, 0.08 * S, 0.02 * S, 1, 2.6), matGlow, false);
    bayBeacon.position.set(0, bayBotY + bayH - 0.10 * S, bayCenterZ + bayD * 0.5 + 0.02 * S);
    animGroup.add(bayBeacon);

    const bayCanopy = makeMesh('hq_bay_canopy', makeRoundedBox(2.14 * S, 0.14 * S, 0.52 * S, 0.03 * S, 2, 2.45), matArmor);
    bayCanopy.position.set(0, bayBotY + bayH + 0.06 * S, bayCenterZ + 0.14 * S);
    animGroup.add(bayCanopy);

    // 4. Side Intake Louvers (+X / -X) & Rear Bulkhead + Exhaust Stacks (-Z)
    const sideLouverX = L.wallW * 0.5 * (1 - (1 - L.taperLow) * 0.45) + 0.08 * S;
    const louverL = makeMesh('hq_side_louver_l', makeRecessedPanel(0.24 * S, 0.96 * S, 1.56 * S, 0.12 * S, 0.12 * S, 0.02 * S, { upAxis: '+x' }), matArmor);
    louverL.position.set(sideLouverX, L.wallBaseY + 1.02 * S, 0.10 * S);
    const louverR = makeMesh('hq_side_louver_r', makeRecessedPanel(0.24 * S, 0.96 * S, 1.56 * S, 0.12 * S, 0.12 * S, 0.02 * S, { upAxis: '-x' }), matArmor);
    louverR.position.set(-sideLouverX, L.wallBaseY + 1.02 * S, 0.10 * S);
    animGroup.add(louverL, louverR);

    const finGeo = makeRoundedBox(0.05 * S, 0.07 * S, 1.24 * S, 0.012 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        for (let fi = 0; fi < 3; fi++) {
            const fin = makeMesh(`hq_louver_fin_${sgn > 0 ? 'l' : 'r'}_${fi}`, finGeo, matDarkIron);
            fin.position.set(sgn * (sideLouverX + 0.05 * S), L.wallBaseY + (0.78 + fi * 0.24) * S, 0.10 * S);
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    const rearZ = -(L.wallD * 0.5 * (1 - (1 - L.taperLow) * 0.42) + 0.10 * S);
    const rearHatch = markNamedPart(makeMesh('hq_rear_service_bay', makeRecessedPanel(1.42 * S, 1.08 * S, 0.26 * S, 0.14 * S, 0.14 * S, 0.025 * S, { upAxis: '-z' }), matArmor));
    rearHatch.position.set(0, L.wallBaseY + 0.78 * S, rearZ);
    animGroup.add(rearHatch);

    const rearGlow = makeMesh('hq_rear_diag_strip', makeRoundedBox(0.96 * S, 0.12 * S, 0.05 * S, 0.015 * S, 1, 2.6), matGlow, false);
    rearGlow.position.set(0, L.wallBaseY + 1.08 * S, rearZ - 0.08 * S);
    animGroup.add(rearGlow);

    const exGeo = makeLatheProfile([
        [0, 0], [L.rExhaust * 1.18, 0], [L.rExhaust * 1.18, 0.20 * S],
        [L.rExhaust * 0.92, 0.26 * S], [L.rExhaust * 0.88, 1.56 * S],
        [L.rExhaust * 1.06, 1.62 * S], [L.rExhaust * 1.06, 1.78 * S],
        [L.rExhaust * 0.72, 1.78 * S], [L.rExhaust * 0.72, 1.66 * S], [0, 1.66 * S]
    ], 12);
    for (const [ei, exX] of [[-0.55 * S], [0.55 * S]].map((v, i) => [i, v[0]])) {
        const exZ = -L.wallD * 0.5 - 0.14 * S;
        const stack = makeMesh(`hq_exhaust_stack_${ei === 0 ? 'r' : 'l'}`, exGeo, matDarkIron);
        stack.position.set(exX, L.exhaustTopY - 1.78 * S, exZ);
        animGroup.add(stack);
        makeStrutBetween(`hq_exhaust_brace_${ei}`, [exX, L.lowerTopY - 0.35 * S, exZ + 0.04 * S], [exX, L.lowerTopY - 0.35 * S, -L.wallD * 0.44], 0.055 * S, matMetal, { parent: animGroup, embed: 0.03 * S });
    }
    exGeo.dispose();

    // 5. Secondary Mass: Upper Command Bridge, Visor Glass & Rooftop Pad
    const upperBridge = markNamedPart(makeMesh('hq_upper_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.12 * S, 2, 2.35, L.taperUp)), matHull));
    upperBridge.position.set(0, L.upperBaseY + L.upperH * 0.5, -0.10 * S);
    animGroup.add(upperBridge);

    const bridgeTrim = makeMesh('hq_bridge_roof_trim', makeRoundedBox(L.upperW * 0.92, 0.14 * S, L.upperD * 0.92, 0.04 * S, 2, 2.5), matArmor);
    bridgeTrim.position.set(0, L.bridgeTopY + 0.02 * S, -0.10 * S);
    animGroup.add(bridgeTrim);

    const visorZ = -0.10 * S + L.upperD * 0.5 * (1 - (1 - L.taperUp) * 0.55) + 0.06 * S;
    const bridgeFrame = markNamedPart(makeMesh('hq_bridge_visor_frame', makeRecessedPanel(L.upperW * 0.72, 0.62 * S, 0.24 * S, 0.09 * S, 0.14 * S, 0.02 * S), matArmor));
    bridgeFrame.position.set(0, L.upperBaseY + L.upperH * 0.60, visorZ);
    animGroup.add(bridgeFrame);

    const bridgeGlow = makeMesh('hq_bridge_console_glow', makeRoundedBox(L.upperW * 0.52, 0.26 * S, 0.05 * S, 0.015 * S, 1, 2.6), matGlow, false);
    bridgeGlow.position.set(0, L.upperBaseY + L.upperH * 0.58, visorZ + 0.01 * S);
    animGroup.add(bridgeGlow);

    const bridgeGlass = markNamedPart(makeMesh('hq_bridge_glass', makeRoundedBox(L.upperW * 0.58, 0.42 * S, 0.06 * S, 0.02 * S, 1, 2.6), matGlass, false));
    bridgeGlass.position.set(0, L.upperBaseY + L.upperH * 0.60, visorZ + 0.07 * S);
    animGroup.add(bridgeGlass);

    const bridgeBrow = makeMesh('hq_bridge_brow', makeRoundedBox(L.upperW * 0.80, 0.11 * S, 0.36 * S, 0.025 * S, 2, 2.5), matFaction);
    bridgeBrow.position.set(0, L.upperBaseY + L.upperH * 0.94, visorZ + 0.08 * S);
    animGroup.add(bridgeBrow);

    const roofHatch = makeMesh('hq_roof_pad_plate', makeRoundedBox(1.18 * S, 0.09 * S, 1.18 * S, 0.04 * S, 2, 2.5), matArmor);
    roofHatch.position.set(L.padX, L.bridgeTopY + 0.08 * S, L.padZ);
    animGroup.add(roofHatch);

    // 6. Rotating Tactical Radar Dish (rotary_mechanism Contract — 360° Clear)
    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.18, 0], [L.rPedestal * 1.12, 0.12 * S],
        [L.rPedestal * 0.86, 0.18 * S], [L.rPedestal * 0.82, L.pedH], [0, L.pedH]
    ], 14);
    const radarPed = markNamedPart(makeMesh('hq_radar_pedestal', pedGeo, matArmor));
    radarPed.position.set(L.radarX, L.bridgeTopY + 0.04 * S, L.radarZ);
    animGroup.add(radarPed);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.radarX, L.rotorY, L.radarZ], {
        role: 'radar_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));

    const turntable = makeMesh('radar_turntable', makeRoundedBox(0.46 * S, 0.18 * S, 0.46 * S, 0.04 * S, 2, 2.5), matMetal);
    turntable.position.set(0, 0.06 * S, 0);
    rotorPivot.add(turntable);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`radar_yoke_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.16 * S, 0.10 * S, -0.04 * S], [sgn * 0.20 * S, 0.52 * S, -0.10 * S], 0.036 * S, matDarkIron, { parent: rotorPivot, embed: 0.02 * S });
    }

    const dishGroup = new THREE.Group();
    dishGroup.name = 'radar_dish_tilt_offset';
    dishGroup.position.set(0, 0.56 * S, -0.06 * S);
    dishGroup.rotation.x = -0.34;
    rotorPivot.add(dishGroup);

    const dishGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.02 * S], [0.50 * S, 0.10 * S], [L.rDish, 0.26 * S],
        [L.rDish, 0.31 * S], [0.48 * S, 0.16 * S], [0.20 * S, 0.08 * S], [0, 0.07 * S]
    ], 16);
    const dishMesh = markNamedPart(makeMesh('hq_radar_dish', dishGeo, matHull));
    dishMesh.rotation.x = Math.PI * 0.5;
    dishGroup.add(dishMesh);

    const dishBack = makeMesh('hq_radar_back_housing', makeRoundedBox(0.36 * S, 0.36 * S, 0.18 * S, 0.04 * S, 2, 2.5), matArmor);
    dishBack.position.set(0, 0, -0.06 * S);
    dishGroup.add(dishBack);

    const feedHorn = makeMesh('hq_radar_feed_horn', makeRoundedBox(0.11 * S, 0.11 * S, 0.24 * S, 0.025 * S, 1, 2.6), matMetal);
    feedHorn.position.set(0, 0, 0.44 * S);
    dishGroup.add(feedHorn);

    const feedBeacon = makeMesh('hq_radar_beacon', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.6), matGlow, false);
    feedBeacon.position.set(0, 0, 0.56 * S);
    dishGroup.add(feedBeacon);

    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + Math.PI / 6;
        makeStrutBetween(`radar_feed_strut_${k}`, [Math.cos(ang) * L.rDish * 0.78, Math.sin(ang) * L.rDish * 0.78, 0.20 * S], [0, 0, 0.44 * S], 0.018 * S, matMetal, { parent: dishGroup, embed: 0.02 * S });
    }

    // 7. 512px Civilization/Tactical Decals (Front HQ Plaque & Rooftop Pad)
    const hqSignMat = makeCanvasDecal('mat_hq_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.armor, primaryColor: pal.faction, accentColor: glowHex });
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HQ-01', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.18 });
    mountSurfaceDecal('hq_front_plaque', bayCanopy, hqSignMat, [1.08 * S, 0.54 * S], {
        face: '+z', offsetUV: [0, 0.34 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const padDecalMat = makeCanvasDecal('mat_hq_pad_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.faction;
        ctx2d.lineWidth = 26;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.setLineDash([28, 20]);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 180px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H', w * 0.5, h * 0.52, w * 0.45);
    }, { width: 512, height: 512, roughness: 0.58, metalness: 0.08, clipCircle: true });
    mountSurfaceDecal('hq_top_pad_decal', roofHatch, padDecalMat, [1.02 * S, 1.02 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.010 * S, parent: animGroup
    });

    // 8. Hero Asymmetric Accents: Reactor Silo (-X) & Tactical Comms Mast (+X, -Z)
    if (hasCommsAndSilo) {
        const siloX = -(L.wallW * 0.5 + L.rSilo * 0.85);
        const siloZ = -0.35 * S;
        const clampedSiloX = Math.max(-(L.plinthW * 0.5 - L.rSilo - 0.12 * S), siloX);
        const siloH = 1.88 * S;
        const siloGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.08, 0], [L.rSilo * 1.08, 0.18 * S],
            [L.rSilo, 0.24 * S], [L.rSilo, siloH - 0.28 * S],
            [L.rSilo * 0.84, siloH - 0.08 * S], [L.rSilo * 0.48, siloH], [0, siloH]
        ], 14);
        const siloMesh = markNamedPart(makeMesh('hq_reactor_silo', siloGeo, matMetal));
        siloMesh.position.set(clampedSiloX, L.wallBaseY, siloZ);
        animGroup.add(siloMesh);

        const siloGlow = makeMesh('hq_silo_core_gauge', makeRoundedBox(0.14 * S, 0.86 * S, 0.14 * S, 0.03 * S, 1, 2.6), matGlow, false);
        siloGlow.position.set(clampedSiloX - L.rSilo * 0.88, L.wallBaseY + 0.96 * S, siloZ);
        animGroup.add(siloGlow);

        for (const py of [0.58 * S, 1.32 * S]) {
            makeStrutBetween(`hq_silo_pipe_${py > S ? 'top' : 'bot'}`, [clampedSiloX + L.rSilo * 0.65, L.wallBaseY + py, siloZ], [-(L.wallW * 0.44), L.wallBaseY + py, siloZ], 0.08 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S });
        }

        const mastX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.wallW * 0.5 + 0.36 * S);
        const mastZ = -L.wallD * 0.34;
        const mastH = 3.85 * S;
        const mastBase = makeMesh('hq_comms_mast_base', makeRoundedBox(0.42 * S, 0.36 * S, 0.42 * S, 0.04 * S, 2, 2.5), matArmor);
        mastBase.position.set(mastX, L.wallBaseY + 0.18 * S, mastZ);
        animGroup.add(mastBase);

        makeStrutBetween('hq_comms_mast_pole', [mastX, L.wallBaseY + 0.30 * S, mastZ], [mastX, L.wallBaseY + mastH, mastZ], [L.rMast, L.rMast * 0.45], matMetal, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('hq_comms_mast_brace', [mastX, L.wallBaseY + 1.55 * S, mastZ], [L.wallW * 0.44, L.wallBaseY + 1.35 * S, mastZ], 0.04 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S });

        for (const [ci, cy, cw] of [[1, 2.65 * S, 0.58 * S], [2, 3.25 * S, 0.42 * S]]) {
            const cross = makeMesh(`hq_comms_crossarm_${ci}`, makeRoundedBox(cw, 0.06 * S, 0.08 * S, 0.015 * S, 1, 2.6), matDarkIron);
            cross.position.set(mastX, L.wallBaseY + cy, mastZ);
            animGroup.add(cross);
        }
        const mastTip = makeMesh('hq_comms_beacon', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.03 * S, 1, 2.6), matGlow, false);
        mastTip.position.set(mastX, L.wallBaseY + mastH + 0.04 * S, mastZ);
        animGroup.add(mastTip);
    }

    // 9. Optional Corner Perimeter Defense Pods (Clamped Inside Plinth)
    if (hasDefensePods) {
        const podX = Math.min(L.plinthW * 0.5 - L.rPod - 0.16 * S, L.wallW * 0.5 + 0.32 * S);
        const podZ = Math.min(L.plinthD * 0.5 - L.rPod - 0.16 * S, L.wallD * 0.5 + 0.24 * S);
        const podBaseGeo = makeLatheProfile([
            [0, 0], [L.rPod * 1.12, 0], [L.rPod * 1.05, 0.44 * S], [L.rPod * 0.82, 0.54 * S], [0, 0.54 * S]
        ], 12);
        const podHeadGeo = makeRoundedBox(0.42 * S, 0.30 * S, 0.46 * S, 0.05 * S, 2, 2.45);
        for (const sgn of [-1, 1]) {
            const px = sgn * podX;
            const pBase = makeMesh(`hq_def_pod_base_${sgn > 0 ? 'l' : 'r'}`, podBaseGeo, matArmor);
            pBase.position.set(px, L.wallBaseY, podZ);
            const pHead = markNamedPart(makeMesh(`hq_def_pod_head_${sgn > 0 ? 'l' : 'r'}`, podHeadGeo, matFaction));
            pHead.position.set(px, L.wallBaseY + 0.66 * S, podZ);
            const pEye = makeMesh(`hq_def_pod_sensor_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.06 * S, 0.02 * S, 1, 2.6), matGlow, false);
            pEye.position.set(px, L.wallBaseY + 0.68 * S, podZ + 0.22 * S);
            animGroup.add(pBase, pHead, pEye);
            makeStrutBetween(`hq_def_pod_barrel_${sgn > 0 ? 'l' : 'r'}`, [px, L.wallBaseY + 0.62 * S, podZ + 0.18 * S], [px, L.wallBaseY + 0.62 * S, podZ + 0.44 * S], 0.036 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S });
        }
        podBaseGeo.dispose();
        podHeadGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.deckH, L.wallD * 0.5 + 0.40 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.padX, L.bridgeTopY + 0.13 * S, L.padZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.wallW * 0.5 + 0.12 * S, L.wallBaseY + 0.72 * S, 0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [-0.55 * S, L.exhaustTopY + 0.02 * S, -L.wallD * 0.5 - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([plinthBase, lowerBunker], { name: 'col_hq_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([upperBridge, radarPed], { name: 'col_hq_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_hq_radar', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}