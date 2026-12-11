// Asset: rts_foundry | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS Heavy Foundry: armored production hall, recessed vehicle bay, spinning roof exhaust turbine, twin smokestacks, and toggleable molten smelter annex.
export const meta = {
    id: 'rts_foundry',
    name: 'RTS Heavy Foundry',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'production_facility'],
    sceneTags: ['building', 'rts', 'foundry', 'factory', 'smelter', 'industrial', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_amber', options: ['iron_amber', 'cobalt_alliance', 'crimson_dominion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasSmelterAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Amber Foundry', values: { colorway: 'iron_amber', accentColor: '', footprintWidth: 4.8, hasSmelterAnnex: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Forge', values: { colorway: 'iron_amber', accentColor: '', footprintWidth: 4.2, hasSmelterAnnex: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alliance Heavy Works', values: { colorway: 'cobalt_alliance', accentColor: '', footprintWidth: 5.4, hasSmelterAnnex: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Smelter', values: { colorway: 'crimson_dominion', accentColor: '#FF6A1A', footprintWidth: 5.1, hasSmelterAnnex: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Assembly Bay', values: { colorway: 'cobalt_alliance', accentColor: '#00E5FF', footprintWidth: 5.1, hasSmelterAnnex: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_ore_refinery', 'rts_power_generator', 'rts_turret_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_amber', 'cobalt_alliance', 'crimson_dominion'], 'iron_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hasSmelterAnnex = options.hasSmelterAnnex !== undefined ? Boolean(options.hasSmelterAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSmelterAnnex, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_amber: { armor: '#5A6470', trim: '#383F48', concrete: '#777F88', steel: '#B4C0CC', hazard: '#E2A42B', glow: '#FF7E24' },
        cobalt_alliance: { armor: '#355D8C', trim: '#2E3744', concrete: '#76808C', steel: '#BCC8D4', hazard: '#E5B43B', glow: '#00E5FF' },
        crimson_dominion: { armor: '#8A343C', trim: '#34363D', concrete: '#6F737A', steel: '#AEB6C0', hazard: '#E0922B', glow: '#FF5E1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const annexShiftX = hasSmelterAnnex ? -0.46 * S : 0;
    const hallW = (hasSmelterAnnex ? footprintWidth - 1.15 : footprintWidth - 0.35) * S;

    const L = strictLayout({
        S,
        hasSmelterAnnex,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.28 * S,
        plinthD: 4.65 * S,
        hallX: annexShiftX,
        hallW,
        hallH: 2.55 * S,
        hallD: 3.35 * S,
        wallTaper: 0.93,
        roofDeckH: 0.24 * S,
        clerestoryH: 0.68 * S,
        bayW: 1.72 * S,
        bayH: 1.66 * S,
        bayD: 0.56 * S,
        rStackTall: 0.34 * S,
        rStackShort: 0.26 * S,
        stackTallH: 2.35 * S,
        stackShortH: 1.68 * S,
        rFan: 0.44 * S,
        rVat: 0.56 * S
    });

    const matConcrete = makeMat('mat_foundry_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_foundry_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.16, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_foundry_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.34, microKind: 'metal'
    });
    const matSteel = makeMat('mat_foundry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_foundry_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matGlass = makeMat('mat_foundry_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16
    });
    const matMolten = makeMat('mat_foundry_molten', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foundry_armor) matByName.mat_foundry_armor.color.set(p.armor);
        if (matByName.mat_foundry_trim) matByName.mat_foundry_trim.color.set(p.trim);
        if (matByName.mat_foundry_concrete) matByName.mat_foundry_concrete.color.set(p.concrete);
        if (matByName.mat_foundry_steel) matByName.mat_foundry_steel.color.set(p.steel);
        if (matByName.mat_foundry_hazard) matByName.mat_foundry_hazard.color.set(p.hazard);
        if (matByName.mat_foundry_molten) {
            matByName.mat_foundry_molten.color.set(g);
            setDayEmissive(matByName.mat_foundry_molten, g, 0.55);
            setNightEmissive(matByName.mat_foundry_molten, g, 1.65);
        }
    });

    // 1. Foundation Plinth & Front Entry Ramp
    const plinth = markNamedPart(makeMesh('foundry_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curbPad = makeMesh('foundry_plinth_pad', makeRoundedBox(L.plinthW - 0.24 * S, 0.08 * S, L.plinthD - 0.24 * S, 0.03 * S, 2, 2.5), matTrim);
    curbPad.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(curbPad);

    const deckY = L.plinthH + 0.06 * S;
    const rampPts = [[-0.36 * S, 0], [0.36 * S, 0], [0.36 * S, 0.08 * S], [-0.36 * S, L.plinthH + 0.05 * S]];
    const rampGeo = makeBeveledExtrude(rampPts, L.bayW + 0.24 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const entryRamp = markNamedPart(makeMesh('foundry_entry_ramp', rampGeo, matConcrete));
    entryRamp.position.set(L.hallX, 0, L.plinthD * 0.5 - 0.36 * S);
    animGroup.add(entryRamp);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.14 * S, 0.03 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const bollard = makeMesh(`foundry_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
        bollard.position.set(L.hallX + sgn * (L.bayW * 0.5 + 0.24 * S), deckY + 0.16 * S, L.plinthD * 0.5 - 0.34 * S);
        animGroup.add(bollard);
    }
    bollardGeo.dispose();

    // 2. Main Armored Foundry Hall & Reinforced Corner Buttresses
    const hallBaseY = deckY - 0.02 * S;
    const hallBody = markNamedPart(makeMesh('foundry_main_hall', makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.09 * S, 2, 2.45, L.wallTaper), matArmor));
    hallBody.position.set(L.hallX, hallBaseY + L.hallH * 0.5, 0);
    animGroup.add(hallBody);

    const hallDado = makeMesh('foundry_armor_dado', makeRoundedBox(L.hallW + 0.10 * S, 0.52 * S, L.hallD + 0.10 * S, 0.06 * S, 2, 2.5), matTrim);
    hallDado.position.set(L.hallX, hallBaseY + 0.26 * S, 0);
    animGroup.add(hallDado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.hallH + 0.08 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`foundry_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            b.position.set(L.hallX + sx * (L.hallW * 0.48), hallBaseY + L.hallH * 0.5, sz * (L.hallD * 0.48));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 3. Front Recessed Vehicle / Unit Production Bay & Overhead Gantry
    const bayZ = L.hallD * 0.5 + 0.14 * S;
    const bayVestibule = markNamedPart(makeMesh('foundry_bay_vestibule', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.16 * S, 0.40 * S, 0.025 * S), matTrim));
    bayVestibule.position.set(L.hallX, hallBaseY + L.bayH * 0.5, bayZ);
    animGroup.add(bayVestibule);

    const bayGlowStrip = makeMesh('foundry_bay_furnace_glow', makeRoundedBox(L.bayW - 0.36 * S, 0.22 * S, 0.06 * S, 0.015 * S, 1, 2.5), matMolten, false);
    bayGlowStrip.position.set(L.hallX, hallBaseY + L.bayH - 0.28 * S, bayZ - 0.06 * S);
    animGroup.add(bayGlowStrip);

    const bayLintel = markNamedPart(makeMesh('foundry_bay_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.36 * S, 0.42 * S, 0.46 * S, 0.04 * S, 2, 2.5)), matArmor));
    bayLintel.position.set(L.hallX, hallBaseY + L.bayH + 0.18 * S, bayZ + 0.08 * S);
    animGroup.add(bayLintel);

    const beaconGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.05 * S], [0.065 * S, 0.06 * S], [0.065 * S, 0.14 * S], [0, 0.16 * S]], 12);
    for (const sgn of [-1, 1]) {
        const bc = makeMesh(`foundry_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, matMolten, false);
        bc.position.set(L.hallX + sgn * (L.bayW * 0.5 + 0.04 * S), hallBaseY + L.bayH + 0.38 * S, bayZ + 0.18 * S);
        animGroup.add(bc);
    }
    beaconGeo.dispose();

    const gantryZ = bayZ + 0.34 * S;
    const gantryTopY = hallBaseY + L.bayH + 0.56 * S;
    const gantryBeam = markNamedPart(makeMesh('foundry_gantry_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.72 * S, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.5)), matHazard));
    gantryBeam.position.set(L.hallX, gantryTopY, gantryZ);
    animGroup.add(gantryBeam);

    for (const sgn of [-1, 1]) {
        const gx = L.hallX + sgn * (L.bayW * 0.5 + 0.26 * S);
        makeStrutBetween(`gantry_post_${sgn > 0 ? 'l' : 'r'}`, [gx, deckY, gantryZ], [gx, gantryTopY, gantryZ], 0.065 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`gantry_tie_${sgn > 0 ? 'l' : 'r'}`, [gx, gantryTopY, gantryZ], [gx, gantryTopY, L.hallD * 0.45], 0.05 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
    }
    const hoistTrolley = makeMesh('foundry_hoist_trolley', makeRoundedBox(0.42 * S, 0.22 * S, 0.28 * S, 0.03 * S, 2, 2.5), matTrim);
    hoistTrolley.position.set(L.hallX + 0.22 * S, gantryTopY - 0.14 * S, gantryZ);
    animGroup.add(hoistTrolley);

    // 4. Stepped Roof Deck, Clerestory Furnace Monitor & Control Viewport
    const roofY = hallBaseY + L.hallH - 0.04 * S;
    const roofDeck = markNamedPart(makeMesh('foundry_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW * 0.96, L.roofDeckH, L.hallD * 0.96, 0.06 * S, 2, 2.5)), matTrim));
    roofDeck.position.set(L.hallX, roofY + L.roofDeckH * 0.5, 0);
    animGroup.add(roofDeck);

    const roofTopY = roofY + L.roofDeckH;
    const clereW = L.hallW * 0.64;
    const clereD = L.hallD * 0.46;
    const clerestory = markNamedPart(makeMesh('foundry_clerestory_hood', makeRoundedBox(clereW, L.clerestoryH, clereD, 0.07 * S, 2, 2.45, 0.88), matArmor));
    clerestory.position.set(L.hallX - 0.12 * S, roofTopY + L.clerestoryH * 0.5 - 0.02 * S, 0.18 * S);
    animGroup.add(clerestory);

    const ventGlowGeo = makeRoundedBox(clereW * 0.72, 0.16 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const vg = makeMesh(`foundry_roof_vent_glow_${sz > 0 ? 'f' : 'b'}`, ventGlowGeo, matMolten, false);
        vg.position.set(L.hallX - 0.12 * S, roofTopY + L.clerestoryH * 0.52, 0.18 * S + sz * (clereD * 0.47));
        animGroup.add(vg);
    }
    ventGlowGeo.dispose();

    const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, clereD * 0.98, 0.025 * S, 1, 2.5));
    for (let i = -1; i <= 1; i++) {
        const rib = makeMesh(`foundry_roof_rib_${i + 2}`, roofRibGeo, matSteel);
        rib.position.set(L.hallX - 0.12 * S + i * (clereW * 0.30), roofTopY + L.clerestoryH + 0.02 * S, 0.18 * S);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    const ctrlCab = markNamedPart(makeMesh('foundry_control_pod', makeRecessedPanel(0.92 * S, 0.56 * S, 0.44 * S, 0.08 * S, 0.12 * S, 0.02 * S), matTrim));
    ctrlCab.position.set(L.hallX - L.hallW * 0.24, roofTopY + 0.26 * S, L.hallD * 0.36);
    animGroup.add(ctrlCab);
    const ctrlGlass = makeMesh('foundry_control_glass', makeRoundedBox(0.72 * S, 0.34 * S, 0.05 * S, 0.01 * S, 1, 2.6), matGlass, false);
    ctrlGlass.position.set(L.hallX - L.hallW * 0.24, roofTopY + 0.26 * S, L.hallD * 0.36 + 0.14 * S);
    animGroup.add(ctrlGlass);

    // 5. Spinning Roof Exhaust Turbine (rotor_pivot)
    const fanX = L.hallX + L.hallW * 0.28;
    const fanZ = -L.hallD * 0.22;
    const shroudGeo = makeLatheProfile([
        [0, 0], [L.rFan + 0.12 * S, 0], [L.rFan + 0.12 * S, 0.22 * S],
        [L.rFan + 0.04 * S, 0.26 * S], [L.rFan - 0.02 * S, 0.22 * S], [L.rFan - 0.02 * S, 0.06 * S], [0, 0.06 * S]
    ], 20);
    const fanShroud = markNamedPart(makeMesh('foundry_turbine_shroud', shroudGeo, matTrim));
    fanShroud.position.set(fanX, roofTopY - 0.02 * S, fanZ);
    animGroup.add(fanShroud);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [fanX, roofTopY + 0.14 * S, fanZ], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'y' }
    });
    const hubGeo = makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.12 * S, 0.04 * S], [0.07 * S, 0.09 * S], [0, 0.10 * S]], 12);
    rotorPivot.add(makeMesh('foundry_turbine_hub', hubGeo, matHazard));

    const bladeGeo = makeRoundedBox(L.rFan * 0.78, 0.03 * S, 0.13 * S, 0.01 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`foundry_turbine_blade_${b + 1}`, bladeGeo, matSteel);
        blade.position.set(Math.cos(ang) * (L.rFan * 0.44), 0, Math.sin(ang) * (L.rFan * 0.44));
        blade.rotation.set(0.32, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 6. Twin Heavy Smokestacks (Rear-Right Hero Asymmetry)
    const stackTallX = L.hallX - L.hallW * 0.34;
    const stackTallZ = -L.hallD * 0.28;
    const stackShortX = stackTallX + 0.74 * S;
    const stackShortZ = -L.hallD * 0.34;

    const buildSmokestack = (name, sx, sz, rBase, height) => {
        const rTop = rBase * 0.78;
        const stackGeo = makeLatheProfile([
            [0, 0], [rBase * 1.18, 0], [rBase * 1.14, 0.22 * S], [rBase, 0.28 * S],
            [rBase * 0.90, height * 0.55], [rTop, height * 0.86],
            [rTop * 1.18, height * 0.92], [rTop * 1.14, height],
            [rTop * 0.78, height], [rTop * 0.74, height - 0.18 * S], [0, height - 0.18 * S]
        ], 18);
        const mesh = markNamedPart(makeMesh(name, stackGeo, matTrim));
        mesh.position.set(sx, roofTopY - 0.06 * S, sz);
        animGroup.add(mesh);

        const collarGeo = makeLatheProfile([
            [0, 0], [rBase * 1.06, 0], [rBase * 1.06, 0.12 * S], [0, 0.12 * S]
        ], 16);
        const collar = makeMesh(`${name}_band`, collarGeo, matHazard);
        collar.position.set(sx, roofTopY + height * 0.62, sz);
        animGroup.add(collar);

        const emberGeo = makeLatheProfile([[0, 0], [rTop * 0.68, 0], [rTop * 0.64, 0.06 * S], [0, 0.07 * S]], 12);
        const ember = makeMesh(`${name}_ember`, emberGeo, matMolten, false);
        ember.position.set(sx, roofTopY + height - 0.20 * S, sz);
        animGroup.add(ember);
    };

    buildSmokestack('foundry_stack_tall', stackTallX, stackTallZ, L.rStackTall, L.stackTallH);
    buildSmokestack('foundry_stack_short', stackShortX, stackShortZ, L.rStackShort, L.stackShortH);
    makeStrutBetween('foundry_stack_bridge', [stackTallX, roofTopY + 1.15 * S, stackTallZ], [stackShortX, roofTopY + 1.15 * S, stackShortZ], 0.07 * S, matSteel, { parent: animGroup, embed: 0.06 * S });

    // 7. Back-3/4 Polish: Rear Radiator Bank, Coolant Pipes & Ore Hopper
    const rearZ = -(L.hallD * 0.5 + 0.08 * S);
    const rearRadiator = markNamedPart(makeMesh('foundry_rear_radiator', makeRecessedPanel(1.56 * S, 1.12 * S, 0.28 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matTrim));
    rearRadiator.position.set(L.hallX - 0.36 * S, hallBaseY + 1.48 * S, rearZ);
    animGroup.add(rearRadiator);

    const finGeo = makeRoundedBox(1.30 * S, 0.06 * S, 0.08 * S, 0.01 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`foundry_rad_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(L.hallX - 0.36 * S, hallBaseY + 1.16 * S + f * 0.21 * S, rearZ - 0.04 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const hopperX = L.hallX + L.hallW * 0.26;
    const hopperZ = -(L.hallD * 0.5 + 0.30 * S);
    const rearHopper = markNamedPart(makeMesh('foundry_rear_hopper', makeRoundedBox(0.96 * S, 0.78 * S, 0.62 * S, 0.04 * S, 2, 2.4, 1.14), matArmor));
    rearHopper.position.set(hopperX, deckY + 0.38 * S, hopperZ);
    animGroup.add(rearHopper);

    const oreChunkGeo = makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.05 }));
    const oreChunk = makeMesh('foundry_ore_pile', oreChunkGeo, matSteel);
    oreChunk.position.set(hopperX, deckY + 0.76 * S, hopperZ);
    animGroup.add(oreChunk);

    for (const dx of [-0.28 * S, 0.28 * S]) {
        makeStrutBetween(`foundry_rear_pipe_${dx > 0 ? 'l' : 'r'}`, [L.hallX - 0.36 * S + dx, deckY + 0.26 * S, rearZ - 0.14 * S], [L.hallX - 0.36 * S + dx, hallBaseY + 0.96 * S, rearZ - 0.14 * S], 0.065 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
    }

    // 8. Left (-X) Flank Transformer & Armored Conduit
    const sideWallX = L.hallX - L.hallW * 0.5 - 0.22 * S;
    const sideBox = markNamedPart(makeMesh('foundry_transformer_box', makeRecessedPanel(0.46 * S, 1.08 * S, 1.12 * S, 0.07 * S, 0.10 * S, 0.02 * S, { upAxis: '-x' }), matTrim));
    sideBox.position.set(sideWallX, deckY + 0.54 * S, 0.18 * S);
    animGroup.add(sideBox);
    makeStrutBetween('foundry_side_conduit', [sideWallX + 0.06 * S, deckY + 1.06 * S, 0.18 * S], [L.hallX - L.hallW * 0.44, hallBaseY + 2.02 * S, 0.18 * S], 0.055 * S, matSteel, { parent: animGroup, embed: 0.04 * S });

    // 9. Toggleable Structure Knob: +X Molten Smelter Annex vs Armored Supply Bay
    const smelterGroup = [];
    if (hasSmelterAnnex) {
        const annexX = Math.min(L.plinthW * 0.5 - L.rVat - 0.22 * S, L.hallX + L.hallW * 0.5 + 0.72 * S);
        const annexZ = 0.26 * S;

        const vatBaseGeo = makeLatheProfile([
            [0, 0], [L.rVat * 1.12, 0], [L.rVat * 1.06, 0.22 * S], [L.rVat * 0.96, 0.36 * S],
            [L.rVat * 1.04, 0.92 * S], [L.rVat * 1.14, 1.16 * S], [L.rVat * 0.88, 1.16 * S],
            [L.rVat * 0.82, 0.92 * S], [0, 0.92 * S]
        ], 20);
        const vatBase = markNamedPart(makeMesh('smelter_crucible_vat', vatBaseGeo, matTrim));
        vatBase.position.set(annexX, deckY - 0.02 * S, annexZ);
        animGroup.add(vatBase);
        smelterGroup.push(vatBase);

        const vatRingGeo = makeLatheProfile([[0, 0], [L.rVat * 1.08, 0], [L.rVat * 1.08, 0.12 * S], [0, 0.12 * S]], 20);
        const vatRing = makeMesh('smelter_vat_collar', vatRingGeo, matHazard);
        vatRing.position.set(annexX, deckY + 0.54 * S, annexZ);
        animGroup.add(vatRing);

        const poolGeo = makeLatheProfile([[0, 0], [L.rVat * 0.80, 0], [L.rVat * 0.78, 0.08 * S], [0, 0.10 * S]], 16);
        const moltenPool = markNamedPart(makeMesh('smelter_molten_pool', poolGeo, matMolten, false));
        moltenPool.position.set(annexX, deckY + 0.94 * S, annexZ);
        animGroup.add(moltenPool);

        const chuteStart = [L.hallX + L.hallW * 0.44, hallBaseY + 1.54 * S, annexZ];
        const chuteEnd = [annexX - 0.18 * S, deckY + 1.14 * S, annexZ];
        makeStrutBetween('smelter_pour_chute', chuteStart, chuteEnd, [0.14 * S, 0.11 * S], matSteel, { parent: animGroup, embed: 0.06 * S });

        const craneX = annexX + 0.06 * S;
        const craneZ = -0.82 * S;
        const cranePost = markNamedPart(makeMesh('smelter_crane_post', makeRoundedBox(0.32 * S, 2.15 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.86), matArmor));
        cranePost.position.set(craneX, deckY + 1.06 * S, craneZ);
        animGroup.add(cranePost);
        smelterGroup.push(cranePost);

        const boomTip = [annexX, deckY + 2.08 * S, annexZ];
        makeStrutBetween('smelter_crane_boom', [craneX, deckY + 2.02 * S, craneZ], boomTip, 0.085 * S, matHazard, { parent: animGroup, embed: 0.05 * S });
        makeStrutBetween('smelter_crane_brace', [craneX, deckY + 1.44 * S, craneZ], [annexX, deckY + 2.04 * S, (craneZ + annexZ) * 0.5], 0.055 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('smelter_ladle_chain', boomTip, [annexX, deckY + 1.48 * S, annexZ], 0.024 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

        const ladleGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.22 * S, 0.26 * S], [0.16 * S, 0.26 * S], [0.14 * S, 0.08 * S], [0, 0.08 * S]], 14);
        const ladle = makeMesh('smelter_ladle', ladleGeo, matSteel);
        ladle.position.set(annexX, deckY + 1.24 * S, annexZ);
        animGroup.add(ladle);

        makeStrutBetween('smelter_duct_pipe', [craneX, deckY + 1.66 * S, craneZ], [L.hallX + L.hallW * 0.42, roofTopY + 0.14 * S, craneZ], 0.11 * S, matTrim, { parent: animGroup, embed: 0.06 * S });
    } else {
        const sideWinX = L.hallX + L.hallW * 0.5 + 0.04 * S;
        const sideBay = makeMesh('foundry_side_intake', makeRecessedPanel(0.24 * S, 0.96 * S, 1.26 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '+x' }), matTrim);
        sideBay.position.set(sideWinX, hallBaseY + 1.38 * S, 0.08 * S);
        animGroup.add(sideBay);

        const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.54 * S, 0.04 * S, 2, 2.5));
        const crateX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.hallX + L.hallW * 0.5 + 0.34 * S);
        for (const [ci, cz] of [[1, 0.42 * S], [2, -0.32 * S]]) {
            const crate = makeMesh(`foundry_supply_crate_${ci}`, crateGeo, ci === 1 ? matHazard : matSteel);
            crate.position.set(crateX, deckY + 0.20 * S, cz);
            animGroup.add(crate);
        }
        crateGeo.dispose();
    }

    // 10. High-Res 512px Faction & Hazard Decals
    const lintelDecalMat = makeCanvasDecal('mat_foundry_lintel_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262B32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let x = -h; x < w + h; x += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 26, h);
            ctx2d.lineTo(x + 26 + h * 0.45, h - 42);
            ctx2d.lineTo(x + h * 0.45, h - 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = '900 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FOUNDRY-01', w * 0.5, h * 0.38, w * 0.86);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('foundry_bay_sign', bayLintel, lintelDecalMat, [L.bayW * 0.84, 0.28 * S], {
        face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    const emblemDecalMat = makeCanvasDecal('mat_foundry_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.hazard, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('foundry_side_emblem', sideBox, emblemDecalMat, [0.56 * S, 0.56 * S], {
        face: '-x', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 11. Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.hallX, deckY, L.plinthD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.hallX - 0.12 * S, roofTopY + L.clerestoryH + 0.08 * S, 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [stackTallX, roofTopY + L.stackTallH + 0.04 * S, stackTallZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_trail'] });
    addSocket('pipe_port_rear', animGroup, [L.hallX - 0.36 * S, deckY + 0.46 * S, rearZ - 0.24 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, hallBody, roofDeck, clerestory], { name: 'col_foundry_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([bayVestibule, gantryBeam], { name: 'col_foundry_bay', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (smelterGroup.length > 0) {
        addAutoCollider(smelterGroup, { name: 'col_foundry_smelter', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}