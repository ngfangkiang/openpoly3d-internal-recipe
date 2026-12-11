// Asset: rts_troop_barracks | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical stylized vinyl-chibi RTS Troop Barracks with armored muster bay,
// configurable bunker/command roof, rear generator, rotating comms dish, and skinned rally banner.

export const meta = {
    id: 'rts_troop_barracks',
    name: 'RTS Troop Barracks',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'rts_production_building'],
    sceneTags: ['building', 'barracks', 'rts', 'military', 'base', 'bunker', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_vanguard', options: ['cobalt_vanguard', 'crimson_legion', 'olive_frontier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'bunker_gable', options: ['bunker_gable', 'command_deck'] },
        hasCommsAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Barracks', values: { colorway: 'cobalt_vanguard', accentColor: '', footprintWidth: 4.6, roofStyle: 'bunker_gable', hasCommsAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Outpost', values: { colorway: 'olive_frontier', accentColor: '', footprintWidth: 4.0, roofStyle: 'bunker_gable', hasCommsAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Garrison', values: { colorway: 'crimson_legion', accentColor: '', footprintWidth: 5.2, roofStyle: 'command_deck', hasCommsAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert HQ', values: { colorway: 'cobalt_vanguard', accentColor: '#00E5FF', footprintWidth: 4.6, roofStyle: 'command_deck', hasCommsAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bunker Bastion', values: { colorway: 'olive_frontier', accentColor: '#FF9E2C', footprintWidth: 4.9, roofStyle: 'command_deck', hasCommsAndBanner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_defense_turret', 'rts_supply_depot', 'rts_infantry_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_vanguard', 'crimson_legion', 'olive_frontier'], 'cobalt_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const roofStyle = pick(options.roofStyle, ['bunker_gable', 'command_deck'], 'bunker_gable');
    const hasCommsAndBanner = options.hasCommsAndBanner !== undefined ? Boolean(options.hasCommsAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasCommsAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cobalt_vanguard: { armor: '#C8D1DC', faction: '#2F6FD6', concrete: '#77808C', roof: '#465466', sandbag: '#C4B08A', glow: '#00E5FF', stripe: '#E8A838' },
        crimson_legion: { armor: '#CFC8C2', faction: '#C43844', concrete: '#6F737A', roof: '#4D3C42', sandbag: '#BCA786', glow: '#FF9E2C', stripe: '#F0B642' },
        olive_frontier: { armor: '#C7C9B8', faction: '#4D7843', concrete: '#7A7E75', roof: '#465242', sandbag: '#C9B48B', glow: '#FFBE42', stripe: '#E59A34' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.26 * S,
        plinthD: 5.0 * S,
        apronInset: 0.14 * S,
        apronH: 0.10 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.45 * S,
        wallTaper: 0.90,
        roofW: (footprintWidth + 0.68) * S,
        roofD: 4.05 * S,
        pitchH: 1.38 * S,
        roofThick: 0.18 * S,
        roofSag: 0.06 * S,
        deckH: 0.34 * S,
        parapetH: 0.42 * S,
        gateW: 1.56 * S,
        gateH: 1.72 * S,
        gateD: 0.34 * S,
        rTower: 0.44 * S,
        rDish: 0.46 * S,
        rStack: 0.11 * S,
        rPole: 0.045 * S,
        rBeacon: 0.075 * S
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matConcrete = makeMat('mat_barracks_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matArmor = makeMat('mat_barracks_armor', 'primary_surface', { color: pal.armor, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines' });
    const matFaction = makeMat('mat_barracks_faction', 'cloth_accent', { color: pal.faction, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_barracks_roof', 'secondary_trim', { color: pal.roof, roughness: 0.56, metalness: 0.20, microKind: 'panel_lines' });
    const matSandbag = makeMat('mat_barracks_sandbag', 'secondary_trim', { color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matSteel = makeMat('mat_barracks_steel', 'metal_hardware', { color: '#9BA7B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_barracks_dark_iron', 'metal_hardware', { color: '#39414C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_barracks_brass', 'metal_hardware', { color: pal.stripe, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_barracks_glass', 'glass_clear', { color: '#7AC4E8', roughness: 0.12, metalness: 0.22 });
    const matGlow = makeMat('mat_barracks_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barracks_armor) matByName.mat_barracks_armor.color.set(p.armor);
        if (matByName.mat_barracks_faction) matByName.mat_barracks_faction.color.set(p.faction);
        if (matByName.mat_barracks_concrete) matByName.mat_barracks_concrete.color.set(p.concrete);
        if (matByName.mat_barracks_roof) matByName.mat_barracks_roof.color.set(p.roof);
        if (matByName.mat_barracks_sandbag) matByName.mat_barracks_sandbag.color.set(p.sandbag);
        if (matByName.mat_barracks_brass) matByName.mat_barracks_brass.color.set(p.stripe);
        if (matByName.mat_barracks_glow) {
            matByName.mat_barracks_glow.color.set(g);
            setDayEmissive(matByName.mat_barracks_glow, g, 0.25);
            setNightEmissive(matByName.mat_barracks_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('barracks_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, smoothVal), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = makeMesh('barracks_apron', makeRoundedBox(L.plinthW - L.apronInset * 2, L.apronH, L.plinthD - L.apronInset * 2, 0.05 * S, 2, smoothVal), matDarkIron);
    apron.position.set(0, L.plinthH + L.apronH * 0.5 - 0.02 * S, 0);
    animGroup.add(apron);

    const wallBaseY = L.plinthH + L.apronH - 0.04 * S;
    const mainWalls = markNamedPart(makeMesh('barracks_main_hull', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, smoothVal, L.wallTaper), matArmor));
    mainWalls.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainWalls);

    const dadoH = 0.54 * S;
    const armorDado = makeMesh('barracks_armor_dado', makeRoundedBox(L.wallW + 0.12 * S, dadoH, L.wallD + 0.12 * S, 0.06 * S, 2, smoothVal, 0.96), matConcrete);
    armorDado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(armorDado);

    const factionBandH = 0.26 * S;
    const bandY = wallBaseY + L.wallH * 0.80;
    const bandTaper = 1 - (1 - L.wallTaper) * ((bandY - wallBaseY) / L.wallH);
    const factionBand = makeMesh('barracks_faction_band', makeRoundedBox(L.wallW * bandTaper + 0.10 * S, factionBandH, L.wallD * bandTaper + 0.10 * S, 0.04 * S, 2, smoothVal), matFaction);
    factionBand.position.set(0, bandY, 0);
    animGroup.add(factionBand);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.wallH + 0.08 * S, 0.38 * S, 0.05 * S, 2, smoothVal, 0.86));
    const buttressCapGeo = makeRoundedBox(0.46 * S, 0.14 * S, 0.46 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.wallW * 0.48);
            const bz = sz * (L.wallD * 0.48);
            const b = makeMesh(`barracks_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matRoof);
            b.position.set(bx, wallBaseY + (L.wallH + 0.08 * S) * 0.5, bz);
            const bc = makeMesh(`barracks_buttress_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressCapGeo, matDarkIron);
            bc.position.set(bx, wallBaseY + dadoH + 0.06 * S, bz);
            animGroup.add(b, bc);
        }
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    let roofTopY = roofBaseY + L.pitchH + 0.16 * S;
    const roofParts = [];

    if (roofStyle === 'bunker_gable') {
        const roofMesh = markNamedPart(makeMesh('barracks_gable_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);
        roofParts.push(roofMesh);

        const ridgeSpine = makeMesh('barracks_ridge_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.24 * S, 0.32 * S, 0.05 * S, 2, smoothVal)), matFaction);
        ridgeSpine.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeSpine);
        roofParts.push(ridgeSpine);

        const gHalfD = L.wallD * 0.44;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.44, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.22 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`barracks_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matArmor);
            g.position.set(sgn * (L.wallW * 0.43), roofBaseY, 0);
            animGroup.add(g);
            roofParts.push(g);
        }
        gableGeo.dispose();

        const ribGeo = makeRoundedBox(0.16 * S, 0.14 * S, L.roofD * 0.46, 0.03 * S, 1, 2.5);
        for (const rx of [-L.roofW * 0.28, 0, L.roofW * 0.28]) {
            for (const sz of [-1, 1]) {
                const rib = makeMesh(`barracks_roof_rib_${rx > 0 ? 'l' : rx < 0 ? 'r' : 'c'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matDarkIron);
                const rz = sz * L.roofD * 0.24;
                const ry = evalFlaredRoofY(rx, rz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
                rib.position.set(rx, roofBaseY + ry + 0.04 * S, rz);
                rib.rotation.x = sz * Math.atan2(L.pitchH, L.roofD * 0.5);
                animGroup.add(rib);
            }
        }
        ribGeo.dispose();

        const skylightBase = makeMesh('barracks_roof_vent', makeRecessedPanel(1.05 * S, 0.22 * S, 0.62 * S, 0.10 * S, 0.12 * S, 0.02 * S, { upAxis: '+y' }), matDarkIron);
        skylightBase.position.set(-0.35 * S, roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(skylightBase);
        roofTopY = roofBaseY + L.pitchH + 0.25 * S;
    } else {
        const deckSlab = markNamedPart(makeMesh('barracks_command_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.deckH, L.roofD, 0.07 * S, 2, smoothVal)), matRoof));
        deckSlab.position.set(0, roofBaseY + L.deckH * 0.5, 0);
        animGroup.add(deckSlab);
        roofParts.push(deckSlab);

        const deckTopY = roofBaseY + L.deckH;
        const paraT = 0.22 * S;
        const paraFront = makeMesh('barracks_parapet_f', makeRoundedBox(L.roofW - 0.16 * S, L.parapetH, paraT, 0.04 * S, 2, smoothVal), matArmor);
        paraFront.position.set(0, deckTopY + L.parapetH * 0.5 - 0.02 * S, L.roofD * 0.5 - paraT * 0.5 - 0.04 * S);
        const paraBack = makeMesh('barracks_parapet_b', makeRoundedBox(L.roofW - 0.16 * S, L.parapetH, paraT, 0.04 * S, 2, smoothVal), matArmor);
        paraBack.position.set(0, deckTopY + L.parapetH * 0.5 - 0.02 * S, -(L.roofD * 0.5 - paraT * 0.5 - 0.04 * S));
        const sideSpanD = L.roofD - paraT * 2 - 0.16 * S;
        const paraL = makeMesh('barracks_parapet_l', makeRoundedBox(paraT, L.parapetH, sideSpanD, 0.04 * S, 2, smoothVal), matArmor);
        paraL.position.set(L.roofW * 0.5 - paraT * 0.5 - 0.04 * S, deckTopY + L.parapetH * 0.5 - 0.02 * S, 0);
        const paraR = makeMesh('barracks_parapet_r', makeRoundedBox(paraT, L.parapetH, sideSpanD, 0.04 * S, 2, smoothVal), matArmor);
        paraR.position.set(-(L.roofW * 0.5 - paraT * 0.5 - 0.04 * S), deckTopY + L.parapetH * 0.5 - 0.02 * S, 0);
        animGroup.add(paraFront, paraBack, paraL, paraR);
        roofParts.push(paraFront, paraBack, paraL, paraR);

        const cupola = makeMesh('barracks_command_cupola', makeRoundedBox(L.wallW * 0.52, 0.56 * S, L.wallD * 0.48, 0.06 * S, 2, smoothVal, 0.90), matFaction);
        cupola.position.set(-0.22 * S, deckTopY + 0.26 * S, -0.08 * S);
        const skylightL = makeMesh('barracks_deck_skylight_l', makeRoundedBox(0.68 * S, 0.14 * S, 0.92 * S, 0.03 * S, 1, 2.5), matGlass);
        skylightL.position.set(-0.62 * S, deckTopY + 0.56 * S, -0.08 * S);
        const skylightR = makeMesh('barracks_deck_skylight_r', makeRoundedBox(0.68 * S, 0.14 * S, 0.92 * S, 0.03 * S, 1, 2.5), matGlass);
        skylightR.position.set(0.18 * S, deckTopY + 0.56 * S, -0.08 * S);
        animGroup.add(cupola, skylightL, skylightR);
        roofParts.push(cupola);
        roofTopY = deckTopY + 0.64 * S;
    }

    const gateZ = L.wallD * 0.5 + 0.09 * S;
    const gateFrame = markNamedPart(makeMesh('barracks_gate_frame', makeRecessedPanel(L.gateW, L.gateH, L.gateD, 0.14 * S, 0.22 * S, 0.025 * S), matDarkIron));
    gateFrame.position.set(0, wallBaseY + L.gateH * 0.5, gateZ);
    animGroup.add(gateFrame);

    const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateW * 0.40, L.gateH * 0.80, 0.08 * S, 0.02 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`barracks_blast_door_${sgn > 0 ? 'l' : 'r'}`, doorLeafGeo, matSteel);
        leaf.position.set(sgn * (L.gateW * 0.21), wallBaseY + L.gateH * 0.48, gateZ + 0.01 * S);
        animGroup.add(leaf);
    }
    doorLeafGeo.dispose();

    const gateLintel = markNamedPart(makeMesh('barracks_gate_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.34 * S, 0.42 * S, 0.36 * S, 0.04 * S, 2, smoothVal)), matFaction));
    gateLintel.position.set(0, wallBaseY + L.gateH + 0.18 * S, gateZ + 0.06 * S);
    animGroup.add(gateLintel);

    const gateHood = makeMesh('barracks_gate_hood', makeRoundedBox(L.gateW + 0.48 * S, 0.14 * S, 0.64 * S, 0.03 * S, 2, smoothVal), matRoof);
    gateHood.position.set(0, wallBaseY + L.gateH + 0.40 * S, gateZ + 0.22 * S);
    gateHood.rotation.x = 0.18;
    animGroup.add(gateHood);

    const musterRamp = makeMesh('barracks_muster_ramp', makeRoundedBox(L.gateW + 0.24 * S, 0.12 * S, 0.62 * S, 0.03 * S, 2, smoothVal), matSteel);
    musterRamp.position.set(0, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.38 * S);
    musterRamp.rotation.x = 0.09;
    animGroup.add(musterRamp);

    const beaconGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.09 * S], [L.rBeacon * 0.65, 0.15 * S], [0, 0.17 * S]], 12);
    const beaconBaseGeo = makeRoundedBox(0.18 * S, 0.08 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const bx = sgn * (L.gateW * 0.5 + 0.16 * S);
        const by = wallBaseY + L.gateH * 0.78;
        makeStrutBetween(`gate_hood_brace_${sgn > 0 ? 'l' : 'r'}`, [bx, wallBaseY + L.gateH - 0.14 * S, L.wallD * 0.5], [bx, wallBaseY + L.gateH + 0.32 * S, gateZ + 0.44 * S], 0.04 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S });
        const bb = makeMesh(`barracks_gate_beacon_base_${sgn > 0 ? 'l' : 'r'}`, beaconBaseGeo, matDarkIron);
        bb.position.set(bx, by, gateZ + 0.12 * S);
        const bg = makeMesh(`barracks_gate_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, matGlow, false);
        bg.position.set(bx, by + 0.04 * S, gateZ + 0.12 * S);
        animGroup.add(bb, bg);
    }
    beaconGeo.dispose();
    beaconBaseGeo.dispose();

    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winFrameGeo = makeRecessedPanel(0.92 * S, 0.54 * S, 0.22 * S, 0.09 * S, 0.11 * S, 0.02 * S);
    const winGlassGeo = makeRoundedBox(0.70 * S, 0.32 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winBrowGeo = makeRoundedBox(1.04 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.34, L.wallD * 0.5 * taperAtWin + 0.06 * S, 0, -slopeZ],
        [2, -L.wallW * 0.34, L.wallD * 0.5 * taperAtWin + 0.06 * S, 0, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.06 * S, 0.20 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.06 * S), 0.20 * S, -Math.PI * 0.5, -slopeX],
        [5, -L.wallW * 0.24, -(L.wallD * 0.5 * taperAtWin + 0.06 * S), Math.PI, -slopeZ]
    ]) {
        const wf = makeMesh(`barracks_slit_frame_${wi}`, winFrameGeo, matDarkIron);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barracks_slit_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.03 * S, winY, wz + Math.cos(ry) * 0.03 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wb = makeMesh(`barracks_slit_brow_${wi}`, winBrowGeo, matRoof);
        wb.position.set(wx + Math.sin(ry) * 0.05 * S, winY + 0.28 * S, wz + Math.cos(ry) * 0.05 * S);
        wb.rotation.y = ry;
        animGroup.add(wf, wg, wb);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winBrowGeo.dispose();

    const rearGenZ = -(L.wallD * 0.5 + 0.34 * S);
    const rearGenBody = markNamedPart(makeMesh('barracks_rear_generator', bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 1.18 * S, 0.56 * S, 0.06 * S, 2, smoothVal)), matRoof));
    rearGenBody.position.set(0.32 * S, wallBaseY + 0.59 * S, rearGenZ);
    const rearGenGrill = makeMesh('barracks_rear_vent_grill', makeRecessedPanel(0.44 * S, 0.62 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.015 * S, { upAxis: '-z' }), matDarkIron);
    rearGenGrill.position.set(0.74 * S, wallBaseY + 0.60 * S, rearGenZ - 0.24 * S);
    animGroup.add(rearGenBody, rearGenGrill);

    const stackH = 0.72 * S;
    const stackGeo = makeLatheProfile([[0, 0], [L.rStack, 0], [L.rStack, stackH * 0.78], [L.rStack * 1.24, stackH * 0.86], [L.rStack * 1.24, stackH], [0, stackH]], 12);
    for (const [si, sx] of [[1, 0.04 * S], [2, 0.42 * S]]) {
        const st = makeMesh(`barracks_exhaust_stack_${si}`, stackGeo, matDarkIron);
        st.position.set(sx, wallBaseY + 1.14 * S, rearGenZ);
        animGroup.add(st);
        makeStrutBetween(`barracks_coolant_pipe_${si}`, [sx, wallBaseY + 1.10 * S, rearGenZ + 0.18 * S], [sx, wallBaseY + 1.28 * S, -L.wallD * 0.45], 0.045 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    }
    stackGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_barracks_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.faction;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.66);
        ctx2d.lineTo(w * 0.30, h * 0.32);
        ctx2d.lineTo(w * 0.42, h * 0.66);
        ctx2d.lineTo(w * 0.35, h * 0.66);
        ctx2d.lineTo(w * 0.30, h * 0.48);
        ctx2d.lineTo(w * 0.25, h * 0.66);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BARRACKS 01', w * 0.46, h * 0.52, w * 0.46);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.16 });
    mountSurfaceDecal('barracks_lintel_emblem', gateLintel, emblemMat, [1.08 * S, 0.32 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const stencilMat = makeCanvasDecal('mat_barracks_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 30, 0);
            ctx2d.lineTo(i * 64 - 30, h * 0.26);
            ctx2d.lineTo(i * 64 - 60, h * 0.26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PWR UNIT A-4', w * 0.5, h * 0.62, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.14 });
    mountSurfaceDecal('barracks_rear_stencil', rearGenBody, stencilMat, [0.76 * S, 0.38 * S], { face: '-z', offsetUV: [-0.18 * S, 0], surfaceOffset: 0.008 * S, parent: animGroup });

    const bagGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.45, scaleY: 0.68, scaleZ: 0.92 });
    const bagX = Math.min(L.wallW * 0.34, L.plinthW * 0.5 - 0.56 * S);
    const bagZ = Math.min(L.wallD * 0.5 + 0.42 * S, L.plinthD * 0.5 - 0.36 * S);
    for (const [bi, dx, dy, dz, ry] of [
        [1, -0.26 * S, 0.11 * S, 0.04 * S, 0.15],
        [2, 0.22 * S, 0.11 * S, -0.02 * S, -0.18],
        [3, -0.02 * S, 0.29 * S, 0.02 * S, 0.06]
    ]) {
        const bag = makeMesh(`barracks_sandbag_${bi}`, bagGeo, matSandbag);
        bag.position.set(bagX + dx, L.plinthH + L.apronH + dy - 0.04 * S, bagZ + dz);
        bag.rotation.y = ry;
        animGroup.add(bag);
    }
    bagGeo.dispose();

    const ammoCrate = makeMesh('barracks_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.38 * S, 0.38 * S, 0.04 * S, 2, smoothVal)), matFaction);
    ammoCrate.position.set(bagX + 0.12 * S, L.plinthH + L.apronH + 0.17 * S, bagZ - 0.36 * S);
    ammoCrate.rotation.y = -0.22;
    const ammoLatch = makeMesh('barracks_ammo_latch', makeRoundedBox(0.18 * S, 0.10 * S, 0.41 * S, 0.015 * S, 1, 2.5), matBrass);
    ammoLatch.position.set(bagX + 0.12 * S, L.plinthH + L.apronH + 0.22 * S, bagZ - 0.36 * S);
    ammoLatch.rotation.y = -0.22;
    animGroup.add(ammoCrate, ammoLatch);

    const towerParts = [];
    if (hasCommsAndBanner) {
        const towerX = L.wallW * 0.34;
        const towerZ = -L.wallD * 0.26;
        const towerH = (roofStyle === 'bunker_gable' ? L.wallH + L.pitchH + 0.55 * S : L.wallH + L.deckH + 1.18 * S);
        const towerShaft = markNamedPart(makeMesh('barracks_comms_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.rTower * 2.0, towerH, L.rTower * 2.0, 0.07 * S, 2, smoothVal, 0.84)), matArmor));
        towerShaft.position.set(towerX, wallBaseY + towerH * 0.5, towerZ);
        const towerCrown = makeMesh('barracks_tower_crown', makeRoundedBox(L.rTower * 2.15, 0.24 * S, L.rTower * 2.15, 0.05 * S, 2, smoothVal), matDarkIron);
        towerCrown.position.set(towerX, wallBaseY + towerH + 0.08 * S, towerZ);
        animGroup.add(towerShaft, towerCrown);
        towerParts.push(towerShaft, towerCrown);

        const dishPivotY = wallBaseY + towerH + 0.34 * S;
        const dishPivot = mountPivotAtLocal('comms_dish_pivot', animGroup, [towerX, dishPivotY, towerZ], {
            role: 'radar_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const dishMast = makeMesh('barracks_dish_mast', makeRoundedBox(0.14 * S, 0.36 * S, 0.14 * S, 0.03 * S, 1, 2.5), matSteel);
        dishMast.position.set(0, 0, 0);
        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.26, 0.02 * S], [L.rDish * 0.66, 0.09 * S], [L.rDish, 0.22 * S],
            [L.rDish * 0.94, 0.24 * S], [L.rDish * 0.58, 0.12 * S], [L.rDish * 0.22, 0.05 * S], [0, 0.04 * S]
        ], 16);
        const dishMesh = markNamedPart(makeMesh('barracks_radar_dish', dishGeo, matArmor));
        dishMesh.position.set(0, 0.18 * S, 0.06 * S);
        dishMesh.rotation.x = 1.05;
        const dishFeed = makeMesh('barracks_dish_feed', makeRoundedBox(0.08 * S, 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
        dishFeed.position.set(0, 0.26 * S, 0.24 * S);
        dishFeed.rotation.x = 1.05;
        const beaconCore = markNamedPart(makeMesh('beacon_core', makeSmoothBlob(0.09 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false));
        beaconCore.position.set(0, 0.34 * S, 0.36 * S);
        dishPivot.add(dishMast, dishMesh, dishFeed, beaconCore);
        towerParts.push(dishMesh);

        const poleX = -(L.wallW * 0.5 + 0.26 * S);
        const poleZ = Math.min(L.wallD * 0.5 + 0.36 * S, L.plinthD * 0.5 - 0.32 * S);
        const poleH = 3.15 * S;
        const polePedestal = makeMesh('barracks_flag_pedestal', makeRoundedBox(0.32 * S, 0.26 * S, 0.32 * S, 0.04 * S, 2, smoothVal), matConcrete);
        polePedestal.position.set(poleX, L.plinthH + L.apronH + 0.09 * S, poleZ);
        const poleGeo = makeLatheProfile([[0, 0], [L.rPole * 1.35, 0], [L.rPole, poleH * 0.96], [L.rPole * 1.9, poleH * 0.98], [0, poleH]], 10);
        const flagPole = markNamedPart(makeMesh('barracks_flag_pole', poleGeo, matSteel));
        flagPole.position.set(poleX, L.plinthH + L.apronH + 0.18 * S, poleZ);
        animGroup.add(polePedestal, flagPole);

        const flagW = 0.96 * S;
        const flagH = 0.56 * S;
        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [poleX, L.plinthH + L.apronH + poleH - 0.22 * S, poleZ], {
            role: 'cloth_flag', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        });
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.024 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
            curveZ: 0.05 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: true
        });
        flagGeo.translate(flagW * 0.5 + L.rPole * 0.5, 0, 0);
        const flagSkin = bindAutoSkinByAxis('barracks_faction_banner', flagGeo, matFaction, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
        });
        if (flagSkin && flagSkin.mesh) {
            flagSkin.mesh.receiveShadow = false;
            markNamedPart(flagSkin.mesh);
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + L.apronH, L.wallD * 0.5 + 0.68 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.wallW * 0.34, wallBaseY + 1.05 * S, L.wallD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, apron, mainWalls, armorDado, gateFrame, rearGenBody], { name: 'col_barracks_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofParts, { name: 'col_barracks_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerParts.length > 0) {
        addAutoCollider(towerParts, { name: 'col_barracks_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}