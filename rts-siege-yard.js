// Asset: rts_siege_yard | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS Siege Workshop & Assembly Yard with recessed rollout gate, forge hearth, rotating gantry crane, and siege ram trestle.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'rts_siege_yard',
    name: 'RTS Siege Yard',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'unit_production', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'siege', 'workshop', 'yard', 'military', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_citadel', options: ['iron_citadel', 'crimson_horde', 'royal_alliance'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        yardWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.3 },
        hasGantryCrane: { type: 'boolean', group: 'structure', default: true },
        hasBatteringRam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Citadel Yard', values: { colorway: 'iron_citadel', accentColor: '', yardWidth: 5.2, hasGantryCrane: true, hasBatteringRam: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Outpost Yard', values: { colorway: 'iron_citadel', accentColor: '', yardWidth: 4.6, hasGantryCrane: false, hasBatteringRam: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Siege Foundry', values: { colorway: 'crimson_horde', accentColor: '', yardWidth: 5.8, hasGantryCrane: true, hasBatteringRam: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Foundry', values: { colorway: 'royal_alliance', accentColor: '#FF9E2C', yardWidth: 5.2, hasGantryCrane: true, hasBatteringRam: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Timber Ram Depot', values: { colorway: 'crimson_horde', accentColor: '#FF9E2C', yardWidth: 5.5, hasGantryCrane: false, hasBatteringRam: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_keep', 'rts_watch_tower', 'rts_catapult_unit', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_citadel', 'crimson_horde', 'royal_alliance'], 'iron_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const yardWidth = clamp(options.yardWidth, 4.6, 5.8, 5.2);
    const hasGantryCrane = options.hasGantryCrane !== undefined ? Boolean(options.hasGantryCrane) : true;
    const hasBatteringRam = options.hasBatteringRam !== undefined ? Boolean(options.hasBatteringRam) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, yardWidth, hasGantryCrane, hasBatteringRam, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_citadel: { stone: '#757E8A', cobble: '#636B76', timber: '#7A5230', plank: '#9C6B3F', roof: '#3D526B', iron: '#3A414A', brass: '#D4A24C', banner: '#2F6FD6', glow: '#FF9E2C' },
        crimson_horde: { stone: '#686268', cobble: '#575258', timber: '#5E3824', plank: '#855332', roof: '#8A323C', iron: '#343942', brass: '#D69F45', banner: '#C93B4B', glow: '#FF732C' },
        royal_alliance: { stone: '#808A96', cobble: '#6C7582', timber: '#865B34', plank: '#A87747', roof: '#2E6648', iron: '#424A56', brass: '#E2B654', banner: '#3B8C5A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hallWRaw = Math.min(3.15, yardWidth * 0.56);
    const yardDRaw = 4.6;
    const L = strictLayout({
        S,
        hasGantryCrane,
        hasBatteringRam,
        plinthW: (yardWidth + 0.80) * S,
        plinthH: 0.26 * S,
        plinthD: (yardDRaw + 0.72) * S,
        deckW: (yardWidth + 0.44) * S,
        deckH: 0.08 * S,
        deckD: (yardDRaw + 0.36) * S,
        yardW: yardWidth * S,
        yardD: yardDRaw * S,
        hallW: hallWRaw * S,
        hallH: 2.38 * S,
        hallD: 3.10 * S,
        hallX: -(yardWidth * 0.5 - hallWRaw * 0.5 - 0.14) * S,
        hallZ: -0.46 * S,
        roofW: (hallWRaw + 0.66) * S,
        roofD: 3.74 * S,
        pitchH: 1.56 * S,
        roofThick: 0.16 * S,
        roofSag: clamp(roleProfile.roofSag || 0.10, 0.08, 0.14, 0.10) * S,
        wallTaper: clamp(roleProfile.wallTaper || 0.94, 0.90, 0.96, 0.94),
        craneX: (yardWidth * 0.5 - 0.78) * S,
        craneZ: -0.92 * S,
        ramX: (yardWidth * 0.5 - 0.92) * S,
        ramZ: 0.86 * S
    });

    const matStone = makeMat('mat_siege_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
    const matCobble = makeMat('mat_siege_cobble', 'stone_mineral', { color: pal.cobble, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_siege_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matPlank = makeMat('mat_siege_plank', 'wood_natural', { color: pal.plank, roughness: 0.70, metalness: 0.03 });
    const matRoof = makeMat('mat_siege_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBanner = makeMat('mat_siege_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlow = makeMat('mat_siege_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_citadel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
        if (matByName.mat_siege_cobble) matByName.mat_siege_cobble.color.set(p.cobble);
        if (matByName.mat_siege_timber) matByName.mat_siege_timber.color.set(p.timber);
        if (matByName.mat_siege_plank) matByName.mat_siege_plank.color.set(p.plank);
        if (matByName.mat_siege_roof) matByName.mat_siege_roof.color.set(p.roof);
        if (matByName.mat_siege_banner) matByName.mat_siege_banner.color.set(p.banner);
        if (matByName.mat_siege_glow) {
            matByName.mat_siege_glow.color.set(g);
            setDayEmissive(matByName.mat_siege_glow, g, 0.26);
            setNightEmissive(matByName.mat_siege_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Plinth, Cobble Assembly Deck & Rollout Apron
    const plinth = markNamedPart(makeMesh('siege_yard_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckY = L.plinthH + L.deckH * 0.5 - 0.015 * S;
    const deckTopY = L.plinthH + L.deckH - 0.015 * S;
    const deckMesh = markNamedPart(makeMesh('siege_yard_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5), matCobble));
    deckMesh.position.set(0, deckY, 0);
    animGroup.add(deckMesh);

    const rampMesh = makeMesh('siege_rollout_apron', bakeConvexEdgeHighlight(makeRoundedBox(1.86 * S, 0.14 * S, 0.92 * S, 0.03 * S, 2, 2.4)), matTimber);
    rampMesh.position.set(L.hallX, deckTopY + 0.03 * S, L.hallZ + L.hallD * 0.5 + 0.62 * S);
    rampMesh.rotation.x = 0.06;
    animGroup.add(rampMesh);

    // Fortified low perimeter wall along the right-side assembly yard (strictly clamped inside plinth)
    const wallRightX = L.deckW * 0.5 - 0.20 * S;
    const lowWallBack = makeMesh('yard_parapet_back', makeRoundedBox(L.yardW * 0.44, 0.62 * S, 0.26 * S, 0.04 * S, 2, 2.45), matStone);
    lowWallBack.position.set(L.hallX + L.hallW * 0.5 + L.yardW * 0.22 - 0.06 * S, deckTopY + 0.29 * S, -L.deckD * 0.5 + 0.22 * S);
    const lowWallRight = makeMesh('yard_parapet_right', makeRoundedBox(0.26 * S, 0.62 * S, L.deckD * 0.68, 0.04 * S, 2, 2.45), matStone);
    lowWallRight.position.set(wallRightX, deckTopY + 0.29 * S, -L.deckD * 0.10);
    animGroup.add(lowWallBack, lowWallRight);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.24 * S, 0.30 * S, 0.03 * S, 1, 2.5));
    for (let mi = 0; mi < 3; mi++) {
        const mz = -L.deckD * 0.40 + mi * (L.deckD * 0.28);
        const m = makeMesh(`yard_merlon_${mi + 1}`, merlonGeo, matStone);
        m.position.set(wallRightX, deckTopY + 0.68 * S, mz);
        animGroup.add(m);
    }
    merlonGeo.dispose();

    // 2. Main Siege Workshop Hall (Left-Offset Hero Massing)
    const wallBaseY = deckTopY - 0.02 * S;
    const hallWalls = markNamedPart(makeMesh('workshop_hall_walls', makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.07 * S, 2, 2.45, L.wallTaper), matStone));
    hallWalls.position.set(L.hallX, wallBaseY + L.hallH * 0.5, L.hallZ);
    animGroup.add(hallWalls);

    const dadoMesh = makeMesh('workshop_stone_dado', makeRoundedBox(L.hallW + 0.10 * S, 0.54 * S, L.hallD + 0.10 * S, 0.05 * S, 2, 2.5), matCobble);
    dadoMesh.position.set(L.hallX, wallBaseY + 0.27 * S, L.hallZ);
    animGroup.add(dadoMesh);

    // Chunky timber corner beams & upper tie-plate
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.hallH + 0.06 * S, 0.24 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`hall_beam_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beamGeo, matTimber);
            post.position.set(L.hallX + sx * (L.hallW * 0.47), wallBaseY + L.hallH * 0.5, L.hallZ + sz * (L.hallD * 0.47));
            animGroup.add(post);
        }
    }
    beamGeo.dispose();

    const tieCollar = makeMesh('hall_timber_collar', makeRoundedBox(L.hallW + 0.08 * S, 0.20 * S, L.hallD + 0.08 * S, 0.03 * S, 2, 2.5), matTimber);
    tieCollar.position.set(L.hallX, wallBaseY + L.hallH - 0.12 * S, L.hallZ);
    animGroup.add(tieCollar);

    // Thick Flared Roof (ridgeAxis: 'x') + Matching Beveled Gable Walls
    const roofBaseY = wallBaseY + L.hallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('workshop_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.hallX, roofBaseY, L.hallZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('workshop_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.45)), matTimber);
    ridgeBeam.position.set(L.hallX, roofBaseY + L.pitchH + 0.06 * S, L.hallZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.hallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.hallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`workshop_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlank);
        gable.position.set(L.hallX + sgn * (L.hallW * 0.44), roofBaseY, L.hallZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // 3. Double-Wide Recessed Siege Rollout Gate (+Z) + Heraldry Crest + Canopy Brow
    const gateZ = L.hallZ + L.hallD * 0.5 + 0.04 * S;
    const gateFrame = markNamedPart(makeMesh('siege_rollout_gate', makeRecessedPanel(1.76 * S, 1.72 * S, 0.30 * S, 0.14 * S, 0.22 * S, 0.025 * S), matTimber));
    gateFrame.position.set(L.hallX, wallBaseY + 0.86 * S, gateZ);
    animGroup.add(gateFrame);

    // Iron-strapped wooden gate leaves recessed inside the gate arch
    const leafGeo = makeRoundedBox(0.68 * S, 1.44 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.10 * S, 0.11 * S, 0.015 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`gate_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matPlank);
        leaf.position.set(L.hallX + sgn * 0.36 * S, wallBaseY + 0.84 * S, gateZ - 0.04 * S);
        animGroup.add(leaf);
        for (const sy of [0.46 * S, 1.18 * S]) {
            const strap = makeMesh(`gate_strap_${sgn > 0 ? 'l' : 'r'}_${sy > 0.8 * S ? 't' : 'b'}`, strapGeo, matIron);
            strap.position.set(L.hallX + sgn * 0.36 * S, wallBaseY + sy, gateZ - 0.03 * S);
            animGroup.add(strap);
        }
    }
    leafGeo.dispose(); strapGeo.dispose();

    // Gate overhanging brow & diagonal struts
    const gateBrow = makeMesh('gate_canopy_brow', makeRoundedBox(2.14 * S, 0.14 * S, 0.68 * S, 0.03 * S, 2, 2.4), matRoof);
    gateBrow.position.set(L.hallX, wallBaseY + 1.92 * S, gateZ + 0.32 * S);
    gateBrow.rotation.x = 0.24;
    animGroup.add(gateBrow);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`gate_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.hallX + sgn * 0.88 * S, wallBaseY + 1.38 * S, gateZ - 0.02 * S],
            [L.hallX + sgn * 0.88 * S, wallBaseY + 1.84 * S, gateZ + 0.54 * S],
            0.05 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // 512px Guild Crest Decal on Gate Lintel
    const crestMat = makeCanvasDecal('mat_siege_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: pal.brass, accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('gate_heraldry_crest', gateFrame, crestMat, [0.44 * S, 0.44 * S], { face: '+z', offsetUV: [0, 0.60 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // 4. Asymmetric Forge Chimney, Recessed Hearth Alcove (-X) & Back-3/4 Details (-Z)
    const chimX = L.hallX - L.hallW * 0.34;
    const chimZ = L.hallZ - L.hallD * 0.22;
    const chimH = L.hallH + L.pitchH + 0.52 * S;
    const chimney = markNamedPart(makeMesh('forge_chimney_stack', makeRoundedBox(0.76 * S, chimH, 0.76 * S, 0.06 * S, 2, 2.45, 0.86), matStone));
    chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('forge_chimney_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.20 * S, 0.94 * S, 0.04 * S, 2, 2.5)), matCobble);
    chimCap.position.set(chimX, wallBaseY + chimH + 0.06 * S, chimZ);
    const chimBand = makeMesh('forge_chimney_iron_band', makeRoundedBox(0.78 * S, 0.12 * S, 0.78 * S, 0.02 * S, 1, 2.6), matIron);
    chimBand.position.set(chimX, wallBaseY + chimH * 0.78, chimZ);
    animGroup.add(chimney, chimCap, chimBand);

    // Side Smelter Hearth Alcove (-X flank) with recessed glowing coals and bridged grate bars
    const hearthX = L.hallX - L.hallW * 0.5 - 0.06 * S;
    const hearthFrame = markNamedPart(makeMesh('forge_hearth_alcove', makeRecessedPanel(0.26 * S, 1.04 * S, 1.16 * S, 0.11 * S, 0.16 * S, 0.02 * S, { upAxis: '-x' }), matStone));
    hearthFrame.position.set(hearthX, wallBaseY + 0.56 * S, L.hallZ - 0.16 * S);
    const hearthEmbers = makeMesh('forge_hearth_embers', makeRoundedBox(0.08 * S, 0.68 * S, 0.82 * S, 0.02 * S, 1, 2.5), matGlow, false);
    hearthEmbers.position.set(hearthX - 0.02 * S, wallBaseY + 0.52 * S, L.hallZ - 0.16 * S);
    animGroup.add(hearthFrame, hearthEmbers);
    for (const dz of [-0.26 * S, 0, 0.26 * S]) {
        makeStrutBetween(`hearth_grate_${dz < 0 ? 'b' : dz > 0 ? 'f' : 'c'}`,
            [hearthX - 0.09 * S, wallBaseY + 0.16 * S, L.hallZ - 0.16 * S + dz],
            [hearthX - 0.09 * S, wallBaseY + 0.94 * S, L.hallZ - 0.16 * S + dz],
            0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // Rear & Right Workshop Windows (Back-3/4 & Yard-facing Glow)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.82 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.62 * S, 0.60 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    const winY = wallBaseY + 1.46 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.hallH);
    const winSpecs = [
        [1, L.hallX + 0.35 * S, L.hallZ - L.hallD * 0.5 * taperWin - 0.03 * S, Math.PI],
        [2, L.hallX + L.hallW * 0.5 * taperWin + 0.03 * S, L.hallZ + 0.25 * S, Math.PI * 0.5]
    ];
    for (const [wi, wx, wz, ry] of winSpecs) {
        const wf = makeMesh(`workshop_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`workshop_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.y = ry;
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose();

    // Rear timber lean-to lumber rack (-Z back wall detail)
    const rackZ = L.hallZ - L.hallD * 0.5 - 0.28 * S;
    const rackRoof = makeMesh('rear_lumber_shed_roof', makeRoundedBox(1.56 * S, 0.10 * S, 0.64 * S, 0.02 * S, 2, 2.5), matPlank);
    rackRoof.position.set(L.hallX - 0.35 * S, wallBaseY + 1.12 * S, rackZ);
    rackRoof.rotation.x = -0.22;
    animGroup.add(rackRoof);
    for (const sx of [-0.62 * S, 0.62 * S]) {
        makeStrutBetween(`rear_rack_post_${sx > 0 ? 'l' : 'r'}`,
            [L.hallX - 0.35 * S + sx, deckTopY, rackZ - 0.22 * S],
            [L.hallX - 0.35 * S + sx, wallBaseY + 1.04 * S, rackZ - 0.22 * S],
            0.05 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }
    const plankStack = makeMesh('rear_plank_stack', makeRoundedBox(1.24 * S, 0.36 * S, 0.42 * S, 0.03 * S, 1, 2.5), matPlank);
    plankStack.position.set(L.hallX - 0.35 * S, deckTopY + 0.17 * S, rackZ);
    animGroup.add(plankStack);

    // 5. Skinned Faction Banner Standard (Front-Left Corner, Clamped Inside Plinth)
    const poleX = -L.deckW * 0.5 + 0.34 * S;
    const poleZ = L.deckD * 0.5 - 0.34 * S;
    const polePlinth = makeMesh('banner_pole_socket', makeRoundedBox(0.36 * S, 0.28 * S, 0.36 * S, 0.04 * S, 2, 2.5), matStone);
    polePlinth.position.set(poleX, deckTopY + 0.12 * S, poleZ);
    const poleMesh = makeMesh('banner_pole_mast', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 3.05 * S], [0, 3.05 * S]], 10), matTimber);
    poleMesh.position.set(poleX, deckTopY + 0.18 * S, poleZ);
    const poleFinial = makeMesh('banner_pole_finial', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.3 }), matBrass);
    poleFinial.position.set(poleX, deckTopY + 3.28 * S, poleZ);
    const crossBar = makeMesh('banner_crossbar', makeRoundedBox(0.86 * S, 0.07 * S, 0.07 * S, 0.02 * S, 1, 2.5), matIron);
    crossBar.position.set(poleX + 0.40 * S, deckTopY + 2.98 * S, poleZ);
    animGroup.add(polePlinth, poleMesh, poleFinial, crossBar);

    const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [poleX + 0.42 * S, deckTopY + 2.94 * S, poleZ], {
        role: 'cloth_banner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-15, 15] }
    });
    const flagGeo = makeSubdividedSheet(0.74 * S, 1.18 * S, 0.024 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
    });
    const flagRig = bindAutoSkinByAxis('faction_banner', flagGeo, matBanner, {
        boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot, shadow: true
    });
    if (flagRig && flagRig.mesh) {
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.mesh);
    }

    // 6. Front Gate Lantern Post (Localized Night Accent, Clamped Inside Plinth)
    const lanX = L.hallX + L.hallW * 0.5 + 0.16 * S;
    const lanZ = L.hallZ + L.hallD * 0.5 + 0.56 * S;
    const lanPost = makeMesh('gate_lantern_post', makeRoundedBox(0.14 * S, 1.56 * S, 0.14 * S, 0.02 * S, 1, 2.5), matIron);
    lanPost.position.set(lanX, deckTopY + 0.76 * S, lanZ);
    const lanArm = makeMesh('gate_lantern_arm', makeRoundedBox(0.36 * S, 0.07 * S, 0.07 * S, 0.015 * S, 1, 2.5), matIron);
    lanArm.position.set(lanX + 0.14 * S, deckTopY + 1.48 * S, lanZ);
    const lanCap = makeMesh('gate_lantern_cap', makeRoundedBox(0.26 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, 2.5), matIron);
    lanCap.position.set(lanX + 0.28 * S, deckTopY + 1.38 * S, lanZ);
    const lanCore = makeMesh('gate_lantern_glow', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.4), matGlow, false);
    lanCore.position.set(lanX + 0.28 * S, deckTopY + 1.24 * S, lanZ);
    const lanBot = makeMesh('gate_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
    lanBot.position.set(lanX + 0.28 * S, deckTopY + 1.10 * S, lanZ);
    animGroup.add(lanPost, lanArm, lanCap, lanCore, lanBot);

    // 7. Structure Knob A: Articulated Rotating Siege Gantry Crane
    let cranePedestal = null;
    if (L.hasGantryCrane) {
        cranePedestal = markNamedPart(makeMesh('crane_stone_pedestal', makeRoundedBox(0.88 * S, 0.64 * S, 0.88 * S, 0.06 * S, 2, 2.45, 0.90), matStone));
        cranePedestal.position.set(L.craneX, deckTopY + 0.30 * S, L.craneZ);
        const slewRing = makeMesh('crane_slew_ring', makeLatheProfile([[0, 0], [0.36 * S, 0], [0.36 * S, 0.12 * S], [0.28 * S, 0.16 * S], [0, 0.16 * S]], 14), matIron);
        slewRing.position.set(L.craneX, deckTopY + 0.60 * S, L.craneZ);
        animGroup.add(cranePedestal, slewRing);

        const craneYaw = mountPivotAtLocal('crane_yaw_pivot', animGroup, [L.craneX, deckTopY + 0.72 * S, L.craneZ], {
            role: 'crane_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-65, 65] }
        });
        const craneHost = makeOffsetGroup(craneYaw, 'crane_yaw_offset', { rot: [0, -0.22, 0] });

        const mastMesh = markNamedPart(makeMesh('crane_timber_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 2.55 * S, 0.28 * S, 0.04 * S, 2, 2.5)), matTimber));
        mastMesh.position.set(0, 1.25 * S, 0);
        const mastCollar = makeMesh('crane_mast_collar', makeRoundedBox(0.36 * S, 0.22 * S, 0.36 * S, 0.03 * S, 1, 2.5), matIron);
        mastCollar.position.set(0, 2.28 * S, 0);
        craneHost.add(mastMesh, mastCollar);

        // Boom jib reaching forward (+Z) over assembly yard & rear counterweight tail (-Z)
        makeStrutBetween('crane_jib_boom', [0, 1.56 * S, -0.58 * S], [0, 2.66 * S, 1.48 * S], 0.11 * S, matTimber, { parent: craneHost, embed: 0.04 * S });
        makeStrutBetween('crane_jib_brace', [0, 0.88 * S, 0.04 * S], [0, 2.04 * S, 0.82 * S], 0.075 * S, matTimber, { parent: craneHost, embed: 0.04 * S });
        makeStrutBetween('crane_tension_rod', [0, 2.48 * S, 0], [0, 2.66 * S, 1.38 * S], 0.024 * S, matIron, { parent: craneHost, embed: 0.03 * S });

        const counterBox = makeMesh('crane_counterweight', makeRoundedBox(0.52 * S, 0.44 * S, 0.48 * S, 0.04 * S, 2, 2.45), matStone);
        counterBox.position.set(0, 1.50 * S, -0.56 * S);
        const counterBand = makeMesh('crane_counter_band', makeRoundedBox(0.56 * S, 0.12 * S, 0.52 * S, 0.02 * S, 1, 2.6), matIron);
        counterBand.position.set(0, 1.50 * S, -0.56 * S);
        craneHost.add(counterBox, counterBand);

        // Hanging hoist cable + pulley block + forged iron hook
        const pulleyHousing = makeMesh('crane_pulley_housing', makeRoundedBox(0.20 * S, 0.24 * S, 0.22 * S, 0.03 * S, 1, 2.5), matIron);
        pulleyHousing.position.set(0, 2.58 * S, 1.44 * S);
        makeStrutBetween('crane_hoist_chain', [0, 2.50 * S, 1.44 * S], [0, 1.46 * S, 1.44 * S], 0.022 * S, matIron, { parent: craneHost, embed: 0.02 * S });
        const hookBlock = makeMesh('crane_hook_block', makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.03 * S, 1, 2.5), matBrass);
        hookBlock.position.set(0, 1.40 * S, 1.44 * S);
        const hookGeo = makeBeveledExtrude([[0, 0.12 * S], [0.06 * S, 0.04 * S], [0.08 * S, -0.06 * S], [0.02 * S, -0.14 * S], [-0.07 * S, -0.10 * S], [-0.04 * S, -0.04 * S], [0.01 * S, -0.07 * S], [0.02 * S, 0.02 * S], [-0.03 * S, 0.08 * S]], 0.05 * S, 0.01 * S, { axis: 'x' });
        const hookMesh = makeMesh('crane_forged_hook', hookGeo, matIron);
        hookMesh.position.set(0, 1.24 * S, 1.44 * S);
        craneHost.add(pulleyHousing, hookBlock, hookMesh);

        // Articulated Winch Cogwheel & Winding Drum on Crane Mast
        const winchPivot = mountPivotAtLocal('winch_gear_pivot', craneHost, [0.22 * S, 0.72 * S, 0.10 * S], {
            role: 'winch_gear', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 8, spinAxis: 'x' }
        });
        const rGearOuter = 0.28 * S;
        const rGearInner = 0.21 * S;
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, rGearOuter, rGearInner, 0.48), 0.08 * S, 0.015 * S, { axis: 'x' }));
        const cogMesh = markNamedPart(makeMesh('crane_winch_cog', cogGeo, matIron));
        const drumMesh = makeMesh('crane_winch_drum', makeLatheProfile([[0, -0.14 * S], [0.11 * S, -0.14 * S], [0.11 * S, 0.14 * S], [0, 0.14 * S]], 12), matBrass);
        drumMesh.rotation.z = -Math.PI * 0.5;
        drumMesh.position.set(-0.08 * S, 0, 0);
        winchPivot.add(cogMesh, drumMesh);
    }

    // 8. Structure Knob B: Under-Construction Battering Ram on Trestles + Siege Ammo Stack
    if (L.hasBatteringRam) {
        // Two timber A-frame trestle sawhorses
        for (const [ti, tz] of [[1, L.ramZ - 0.56 * S], [2, L.ramZ + 0.56 * S]]) {
            const topBeam = makeMesh(`ram_trestle_beam_${ti}`, makeRoundedBox(0.92 * S, 0.11 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTimber);
            topBeam.position.set(L.ramX, deckTopY + 0.58 * S, tz);
            animGroup.add(topBeam);
            for (const sx of [-1, 1]) {
                makeStrutBetween(`ram_trestle_leg_${ti}_${sx > 0 ? 'l' : 'r'}`,
                    [L.ramX + sx * 0.42 * S, deckTopY, tz],
                    [L.ramX + sx * 0.30 * S, deckTopY + 0.58 * S, tz],
                    0.048 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
            }
        }

        // Sculpted oak battering ram log + forged iron ram cap + iron collar bands
        const rLog = 0.21 * S;
        const ramLogGeo = makeLatheProfile([
            [0, -0.96 * S], [rLog * 0.88, -0.96 * S], [rLog * 0.96, -0.40 * S],
            [rLog, 0.45 * S], [rLog * 1.06, 0.78 * S], [0, 0.78 * S]
        ], 14);
        const ramLog = markNamedPart(makeMesh('siege_battering_ram_log', ramLogGeo, matPlank));
        ramLog.rotation.x = Math.PI * 0.5;
        ramLog.position.set(L.ramX, deckTopY + 0.80 * S, L.ramZ);
        animGroup.add(ramLog);

        const ramCapGeo = makeLatheProfile([
            [0, 0], [rLog * 1.12, 0], [rLog * 1.16, 0.18 * S], [rLog * 0.86, 0.34 * S], [rLog * 0.36, 0.42 * S], [0, 0.44 * S]
        ], 14);
        const ramCap = makeMesh('siege_ram_iron_head', bakeConvexEdgeHighlight(ramCapGeo), matIron);
        ramCap.rotation.x = Math.PI * 0.5;
        ramCap.position.set(L.ramX, deckTopY + 0.80 * S, L.ramZ + 0.72 * S);
        animGroup.add(ramCap);

        const bandGeo = makeLatheProfile([[0, -0.05 * S], [rLog * 1.08, -0.05 * S], [rLog * 1.08, 0.05 * S], [0, 0.05 * S]], 14);
        for (const bz of [-0.36 * S, 0.26 * S]) {
            const band = makeMesh(`siege_ram_band_${bz > 0 ? 'f' : 'b'}`, bandGeo, matBrass);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(L.ramX, deckTopY + 0.80 * S, L.ramZ + bz);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // Spare heavy iron-rimmed siege wheel leaning against the right parapet
        const rWheel = 0.44 * S;
        const wheelRim = makeMesh('spare_siege_wheel_rim', makeLatheProfile([
            [0, -0.07 * S], [rWheel, -0.07 * S], [rWheel, 0.07 * S], [0, 0.07 * S]
        ], 16), matTimber);
        const wheelTire = makeMesh('spare_siege_wheel_tire', makeLatheProfile([
            [0, -0.055 * S], [rWheel + 0.035 * S, -0.055 * S], [rWheel + 0.035 * S, 0.055 * S], [0, 0.055 * S]
        ], 16), matIron);
        const wheelHub = makeMesh('spare_siege_wheel_hub', makeLatheProfile([
            [0, -0.11 * S], [0.12 * S, -0.11 * S], [0.12 * S, 0.11 * S], [0, 0.11 * S]
        ], 12), matBrass);
        for (const part of [wheelRim, wheelTire, wheelHub]) {
            part.position.set(wallRightX - 0.24 * S, deckTopY + rWheel * 0.96, L.ramZ - 0.20 * S);
            part.rotation.set(0, 0.12, Math.PI * 0.5 - 0.22);
            animGroup.add(part);
        }

        // Pyramid of chiseled stone catapult boulders on low timber pallet (front-right corner, clamped inside plinth)
        const palX = L.ramX + 0.18 * S;
        const palZ = L.deckD * 0.5 - 0.52 * S;
        const ammoPallet = makeMesh('siege_ammo_pallet', makeRoundedBox(0.84 * S, 0.09 * S, 0.84 * S, 0.02 * S, 1, 2.5), matTimber);
        ammoPallet.position.set(palX, deckTopY + 0.04 * S, palZ);
        animGroup.add(ammoPallet);

        const rBoulder = 0.17 * S;
        const boulderGeo = makeSmoothBlob(rBoulder, { wSeg: 10, hSeg: 8, amp: 0.08, seed: 42 });
        const boulderPts = [
            [-0.17 * S, rBoulder, -0.17 * S], [0.17 * S, rBoulder, -0.17 * S],
            [-0.17 * S, rBoulder, 0.17 * S], [0.17 * S, rBoulder, 0.17 * S],
            [0, rBoulder * 2.42, 0]
        ];
        for (const [bi, [bx, by, bz]] of boulderPts.entries()) {
            const b = makeMesh(`siege_boulder_${bi + 1}`, boulderGeo, matCobble);
            b.position.set(palX + bx, deckTopY + 0.06 * S + by, palZ + bz);
            b.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
            animGroup.add(b);
        }
        boulderGeo.dispose();
    }

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.hallX, deckTopY, L.deckD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.hallX, roofBaseY + L.pitchH + 0.20 * S, L.hallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [chimX, wallBaseY + chimH + 0.18 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(plinth, { name: 'col_yard_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hallWalls, roofMesh], { name: 'col_workshop_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (cranePedestal) {
        addAutoCollider(cranePedestal, { name: 'col_crane_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}