// Asset: thatched_beach_hut | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stilt beach hut with flared palm-thatch roof, bamboo veranda, compass plaque, and optional surfboard/tiki torch.

export const meta = {
    id: 'thatched_beach_hut',
    name: 'Thatched Beach Hut',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'hut', 'beach', 'tropical', 'island', 'thatch', 'tiki', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lagoon_bamboo', options: ['lagoon_bamboo', 'coral_sunset', 'hibiscus_tiki'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.6, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'layered_thatch', options: ['layered_thatch', 'wide_palapa'] },
        hasSurfboardAndTorch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lagoon Stilt Hut', values: { colorway: 'lagoon_bamboo', accentColor: '', footprintWidth: 4.0, roofStyle: 'layered_thatch', hasSurfboardAndTorch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Castaway Shack', values: { colorway: 'lagoon_bamboo', accentColor: '', footprintWidth: 3.4, roofStyle: 'layered_thatch', hasSurfboardAndTorch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Resort Palapa', values: { colorway: 'coral_sunset', accentColor: '', footprintWidth: 4.6, roofStyle: 'wide_palapa', hasSurfboardAndTorch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Tiki Torch Twilight', values: { colorway: 'hibiscus_tiki', accentColor: '#FF9E2C', footprintWidth: 4.0, roofStyle: 'wide_palapa', hasSurfboardAndTorch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Palapa', values: { colorway: 'coral_sunset', accentColor: '#00E5FF', footprintWidth: 4.3, roofStyle: 'wide_palapa', hasSurfboardAndTorch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_palm_cluster', 'tiki_surf_shack_bar', 'wooden_beach_pier', 'island_treasure_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lagoon_bamboo', 'coral_sunset', 'hibiscus_tiki'], 'lagoon_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.4, 4.6, 4.0);
    const roofStyle = pick(options.roofStyle, ['layered_thatch', 'wide_palapa'], 'layered_thatch');
    const hasSurfboardAndTorch = options.hasSurfboardAndTorch !== undefined ? Boolean(options.hasSurfboardAndTorch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasSurfboardAndTorch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lagoon_bamboo: {
            sand: '#E4C78D', thatch: '#D6A856', thatchCap: '#C2913E',
            bamboo: '#C9985A', darkWood: '#764E2D', rattan: '#B68449',
            accent: '#1FA6A0', foliage: '#3D9456', glow: '#FF9E2C'
        },
        coral_sunset: {
            sand: '#E8C496', thatch: '#D99E4E', thatchCap: '#BD7E34',
            bamboo: '#C48A52', darkWood: '#6E4326', rattan: '#A97442',
            accent: '#E8634B', foliage: '#4B9B4E', glow: '#FFAE38'
        },
        hibiscus_tiki: {
            sand: '#DEC08A', thatch: '#C89B4C', thatchCap: '#AD7E35',
            bamboo: '#B8844A', darkWood: '#5A3820', rattan: '#9A6938',
            accent: '#D9436B', foliage: '#2E804B', glow: '#FF9626'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lagoon_bamboo;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isWidePalapa = roofStyle === 'wide_palapa';

    const wallW = footprintWidth * S;
    const wallD = 2.75 * S;
    const deckW = (footprintWidth + 0.52) * S;
    const deckD = 4.05 * S;
    const cabinZ = -0.46 * S;
    const roofCenterZ = 0.04 * S;
    const plinthH = 0.24 * S;
    const stiltH = 0.56 * S;
    const deckH = 0.16 * S;
    const deckTopY = plinthH + stiltH + deckH;
    const wallH = 2.18 * S;
    const roofW = (footprintWidth + (isWidePalapa ? 1.55 : 1.08)) * S;
    const roofD = (isWidePalapa ? 5.15 : 4.72) * S;
    const pitchH = (isWidePalapa ? 1.58 : 1.76) * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH,
        plinthD: 5.25 * S,
        stiltH,
        deckW,
        deckH,
        deckD,
        deckY: plinthH + stiltH + deckH * 0.5,
        deckTopY,
        cabinZ,
        wallW,
        wallH,
        wallD,
        wallTaper: Math.min(0.94, roleProfile.wallTaper || 0.93),
        verandaFrontZ: deckD * 0.5,
        roofCenterZ,
        roofW,
        roofD,
        pitchH,
        roofThick: 0.22 * S,
        roofSag: (isWidePalapa ? 0.15 : 0.11) * S
    });

    const matSand = makeMat('mat_hut_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.01 });
    const matThatch = makeMat('mat_hut_thatch', 'primary_surface', { color: pal.thatch, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matThatchCap = makeMat('mat_hut_thatch_cap', 'secondary_trim', { color: pal.thatchCap, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matBamboo = makeMat('mat_hut_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.68, metalness: 0.02 });
    const matDarkWood = makeMat('mat_hut_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02 });
    const matRattan = makeMat('mat_hut_rattan', 'secondary_trim', { color: pal.rattan, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matAccent = makeMat('mat_hut_accent', 'cloth_accent', { color: pal.accent, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_hut_cream', 'cloth_accent', { color: '#FFF4DE', roughness: 0.52, metalness: 0.02, microKind: 'cloth_fold' });
    const matFoliage = makeMat('mat_hut_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.58, metalness: 0.02 });
    const matBrass = makeMat('mat_hut_brass', 'metal_hardware', { color: '#C89844', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_hut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lagoon_bamboo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_sand) matByName.mat_hut_sand.color.set(p.sand);
        if (matByName.mat_hut_thatch) matByName.mat_hut_thatch.color.set(p.thatch);
        if (matByName.mat_hut_thatch_cap) matByName.mat_hut_thatch_cap.color.set(p.thatchCap);
        if (matByName.mat_hut_bamboo) matByName.mat_hut_bamboo.color.set(p.bamboo);
        if (matByName.mat_hut_dark_wood) matByName.mat_hut_dark_wood.color.set(p.darkWood);
        if (matByName.mat_hut_rattan) matByName.mat_hut_rattan.color.set(p.rattan);
        if (matByName.mat_hut_accent) matByName.mat_hut_accent.color.set(p.accent);
        if (matByName.mat_hut_foliage) matByName.mat_hut_foliage.color.set(p.foliage);
        if (matByName.mat_hut_glow) {
            matByName.mat_hut_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_glow, g, 0.22);
            setNightEmissive(matByName.mat_hut_glow, g, 1.55);
        }
    });

    // 1. Sand island plinth & driftwood stilt foundation
    const plinth = markNamedPart(makeMesh(
        'hut_sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35),
        matSand
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stiltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.105 * S, L.stiltH * 0.5], [0.098 * S, L.stiltH + 0.08 * S], [0, L.stiltH + 0.08 * S]
    ], 10));
    const stiltXs = [-L.deckW * 0.42, 0, L.deckW * 0.42];
    const stiltZs = [-L.deckD * 0.42, 0, L.deckD * 0.42];
    for (const [ix, sx] of stiltXs.entries()) {
        for (const [iz, sz] of stiltZs.entries()) {
            if (ix === 1 && iz === 1) continue;
            const stilt = makeMesh(`hut_stilt_${ix}_${iz}`, stiltGeo, matDarkWood);
            stilt.position.set(sx, L.plinthH - 0.04 * S, sz);
            stilt.rotation.set((rand() - 0.5) * 0.04, 0, (rand() - 0.5) * 0.04);
            animGroup.add(stilt);
        }
    }
    stiltGeo.dispose();

    // Cross-bracing under stilts
    makeStrutBetween('hut_under_brace_l', [-L.deckW * 0.42, L.plinthH + 0.06 * S, -L.deckD * 0.42], [-L.deckW * 0.42, L.plinthH + L.stiltH - 0.04 * S, L.deckD * 0.42], 0.045 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('hut_under_brace_r', [L.deckW * 0.42, L.plinthH + 0.06 * S, L.deckD * 0.42], [L.deckW * 0.42, L.plinthH + L.stiltH - 0.04 * S, -L.deckD * 0.42], 0.045 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });

    // Raised timber veranda deck
    const deck = markNamedPart(makeMesh(
        'hut_veranda_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.045 * S, 2, 2.45)),
        matDarkWood
    ));
    deck.position.set(0, L.deckY, 0);
    animGroup.add(deck);

    // Front veranda steps (strictly inside plinth bounds, stepped with zero Z-fighting)
    const stepW = 1.18 * S;
    const step1 = makeMesh('hut_step_upper', makeRoundedBox(stepW, 0.14 * S, 0.34 * S, 0.03 * S, 1, 2.5), matBamboo);
    step1.position.set(0, L.plinthH + L.stiltH * 0.66, L.verandaFrontZ + 0.15 * S);
    const step2 = makeMesh('hut_step_lower', makeRoundedBox(stepW + 0.08 * S, 0.14 * S, 0.36 * S, 0.03 * S, 1, 2.5), matBamboo);
    step2.position.set(0, L.plinthH + L.stiltH * 0.32, L.verandaFrontZ + 0.41 * S);
    animGroup.add(step1, step2);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`hut_stair_stringer_${sgn > 0 ? 'l' : 'r'}`, [sgn * (stepW * 0.44), L.deckY, L.verandaFrontZ - 0.04 * S], [sgn * (stepW * 0.46), L.plinthH - 0.02 * S, L.verandaFrontZ + 0.56 * S], 0.048 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });
    }

    // 2. Tapered woven bamboo cabin walls & dado skirt
    const wallBaseY = L.deckTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh(
        'hut_cabin_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper),
        matBamboo
    ));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.cabinZ);
    animGroup.add(wallMesh);

    const dadoH = 0.56 * S;
    const dadoSkirt = makeMesh(
        'hut_rattan_dado',
        makeRoundedBox(L.wallW + 0.08 * S, dadoH, L.wallD + 0.08 * S, 0.05 * S, 2, 2.5, 0.98),
        matRattan
    );
    dadoSkirt.position.set(0, wallBaseY + dadoH * 0.5, L.cabinZ);
    animGroup.add(dadoSkirt);

    // Corner bamboo columns on cabin
    const rCol = 0.085 * S;
    const cornerColGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rCol * 1.12, 0], [rCol, L.wallH * 0.5], [rCol * 0.94, L.wallH + 0.08 * S], [0, L.wallH + 0.08 * S]
    ], 10));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`hut_cabin_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerColGeo, matDarkWood);
            col.position.set(sx * (L.wallW * 0.48), wallBaseY, L.cabinZ + sz * (L.wallD * 0.48));
            animGroup.add(col);
        }
    }
    cornerColGeo.dispose();

    // Veranda bamboo posts & lashing collars
    const verandaPostH = L.wallH + 0.14 * S;
    const rPost = 0.078 * S;
    const verandaPostGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rPost * 1.1, 0], [rPost, verandaPostH * 0.5], [rPost * 0.95, verandaPostH], [0, verandaPostH]
    ], 10));
    const lashGeo = makeLatheProfile([
        [0, -0.05 * S], [rPost * 1.28, -0.05 * S], [rPost * 1.34, 0], [rPost * 1.28, 0.05 * S], [0, 0.05 * S]
    ], 10);
    const frontPostXs = [-L.deckW * 0.45, -stepW * 0.58, stepW * 0.58, L.deckW * 0.45];
    const frontPostZ = L.verandaFrontZ - 0.14 * S;
    for (const [pi, px] of frontPostXs.entries()) {
        const vp = makeMesh(`hut_veranda_post_${pi + 1}`, verandaPostGeo, matBamboo);
        vp.position.set(px, wallBaseY, frontPostZ);
        animGroup.add(vp);
        const lashTop = makeMesh(`hut_post_lash_top_${pi + 1}`, lashGeo, matRattan);
        lashTop.position.set(px, wallBaseY + L.wallH - 0.12 * S, frontPostZ);
        const lashBot = makeMesh(`hut_post_lash_bot_${pi + 1}`, lashGeo, matRattan);
        lashBot.position.set(px, wallBaseY + 0.72 * S, frontPostZ);
        animGroup.add(lashTop, lashBot);
    }
    verandaPostGeo.dispose();
    lashGeo.dispose();

    // Front veranda eaves lintel beam
    const verandaBeam = makeMesh('hut_veranda_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.18 * S, 0.15 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matDarkWood);
    verandaBeam.position.set(0, wallBaseY + L.wallH - 0.08 * S, frontPostZ);
    animGroup.add(verandaBeam);

    // Veranda railings with vertical balusters (zero floating rails)
    const railTopY = wallBaseY + 0.72 * S;
    const railLowY = wallBaseY + 0.24 * S;
    for (const sgn of [-1, 1]) {
        const rxOuter = sgn * L.deckW * 0.45;
        const rxInner = sgn * stepW * 0.58;
        makeStrutBetween(`hut_front_rail_top_${sgn > 0 ? 'l' : 'r'}`, [rxOuter, railTopY, frontPostZ], [rxInner, railTopY, frontPostZ], 0.036 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`hut_front_rail_low_${sgn > 0 ? 'l' : 'r'}`, [rxOuter, railLowY, frontPostZ], [rxInner, railLowY, frontPostZ], 0.028 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        const midX = (rxOuter + rxInner) * 0.5;
        makeStrutBetween(`hut_front_baluster_${sgn > 0 ? 'l' : 'r'}`, [midX, wallBaseY, frontPostZ], [midX, railTopY, frontPostZ], 0.024 * S, matRattan, { parent: animGroup, embed: 0.02 * S });

        const sideStartZ = L.cabinZ + L.wallD * 0.46;
        makeStrutBetween(`hut_side_rail_top_${sgn > 0 ? 'l' : 'r'}`, [rxOuter, railTopY, sideStartZ], [rxOuter, railTopY, frontPostZ], 0.036 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`hut_side_rail_low_${sgn > 0 ? 'l' : 'r'}`, [rxOuter, railLowY, sideStartZ], [rxOuter, railLowY, frontPostZ], 0.028 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        for (const frac of [0.33, 0.67]) {
            const bz = sideStartZ + (frontPostZ - sideStartZ) * frac;
            makeStrutBetween(`hut_side_baluster_${sgn > 0 ? 'l' : 'r'}_${Math.round(frac * 10)}`, [rxOuter, wallBaseY, bz], [rxOuter, railTopY, bz], 0.024 * S, matRattan, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 3. Recessed front doorway & tropical louvered windows (all 4 facades detailed)
    const doorX = -0.32 * S;
    const doorZ = L.cabinZ + L.wallD * 0.5 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh(
        'hut_front_door',
        makeRecessedPanel(1.00 * S, 1.66 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S),
        matDarkWood
    ));
    doorFrame.position.set(doorX, wallBaseY + 0.84 * S, doorZ);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('hut_door_leaf', makeRoundedBox(0.76 * S, 1.44 * S, 0.06 * S, 0.016 * S, 1, 2.5), matRattan);
    doorPanel.position.set(doorX, wallBaseY + 0.84 * S, doorZ - 0.02 * S);
    const doorSlit = makeMesh('hut_door_window_glow', makeRoundedBox(0.42 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    doorSlit.position.set(doorX, wallBaseY + 1.24 * S, doorZ + 0.01 * S);
    const doorKnob = makeMesh('hut_door_knob', makeSmoothBlob(0.05 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(doorX + 0.28 * S, wallBaseY + 0.78 * S, doorZ + 0.05 * S);
    animGroup.add(doorPanel, doorSlit, doorKnob);

    const winFrameGeo = makeRecessedPanel(0.78 * S, 0.76 * S, 0.18 * S, 0.08 * S, 0.11 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.56 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.92 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winAwningGeo = makeRoundedBox(0.88 * S, 0.07 * S, 0.44 * S, 0.02 * S, 1, 2.4);
    const winY = wallBaseY + 1.26 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [
        [1, L.wallW * 0.25, L.cabinZ + L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, 0, L.cabinZ - (L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.03 * S, L.cabinZ, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), L.cabinZ, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`hut_win_frame_${wi}`, winFrameGeo, matDarkWood);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`hut_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`hut_win_sill_${wi}`, winSillGeo, matBamboo);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.39 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        const wa = makeMesh(`hut_win_shutter_awning_${wi}`, winAwningGeo, matRattan);
        wa.position.set(wx + Math.sin(ry) * 0.16 * S, winY + 0.44 * S, wz + Math.cos(ry) * 0.16 * S);
        wa.rotation.set(0, ry, 0);
        wa.rotateX(0.42);
        animGroup.add(wf, wg, ws, wa);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();
    winAwningGeo.dispose();

    // 4. Flared palm-thatch roof (ridgeAxis: 'x' for front-facing +Z hut) & exact gable infill
    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh(
        'hut_flared_thatch_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matThatch
    ));
    roofMesh.position.set(0, roofBaseY, L.roofCenterZ);
    animGroup.add(roofMesh);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gzCabin = -gHalfD + (k / 8) * gHalfD * 2;
        const gzRoofLocal = (L.cabinZ + gzCabin) - L.roofCenterZ;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gzRoofLocal, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gzCabin, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`hut_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matRattan);
        gMesh.position.set(sgn * (L.wallW * 0.44), roofBaseY, L.cabinZ);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    const ridgePole = makeMesh(
        'hut_bamboo_ridge_pole',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.24 * S, 0.20 * S, 0.22 * S, 0.05 * S, 2, 2.4)),
        matDarkWood
    );
    ridgePole.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.roofCenterZ);
    animGroup.add(ridgePole);

    // Crossed bamboo gable scissor finials at both ends of ridge
    for (const sgn of [-1, 1]) {
        const fx = sgn * (L.roofW * 0.48);
        makeStrutBetween(`hut_ridge_finial_a_${sgn > 0 ? 'l' : 'r'}`, [fx, roofBaseY + L.pitchH - 0.16 * S, L.roofCenterZ - 0.28 * S], [fx, roofBaseY + L.pitchH + 0.34 * S, L.roofCenterZ + 0.22 * S], 0.038 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`hut_ridge_finial_b_${sgn > 0 ? 'l' : 'r'}`, [fx, roofBaseY + L.pitchH - 0.16 * S, L.roofCenterZ + 0.28 * S], [fx, roofBaseY + L.pitchH + 0.34 * S, L.roofCenterZ - 0.22 * S], 0.038 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
    }

    // Structure knob: layered_thatch crown cap vs wide_palapa eaves rafters
    if (roofStyle === 'layered_thatch') {
        const capW = L.roofW * 0.86;
        const capD = L.roofD * 0.44;
        const capPitchH = 0.62 * S;
        const thatchCap = markNamedPart(makeMesh(
            'hut_thatch_crown_cap',
            makeFlaredRoof(capW, capPitchH, capD, 0.16 * S, 0.06 * S, { ridgeAxis: 'x' }),
            matThatchCap
        ));
        thatchCap.position.set(0, roofBaseY + L.pitchH - 0.44 * S, L.roofCenterZ);
        animGroup.add(thatchCap);
    } else {
        for (const px of frontPostXs) {
            makeStrutBetween(`hut_palapa_rafter_${Math.round(px * 100)}`, [px, wallBaseY + L.wallH - 0.42 * S, frontPostZ], [px, roofBaseY + 0.04 * S, frontPostZ + 0.44 * S], 0.038 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        }
    }

    // 5. 512px Maritime Compass Motif plaque mounted over front veranda entrance
    const plaqueMesh = markNamedPart(makeMesh(
        'hut_entrance_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.56 * S, 0.09 * S, 0.025 * S, 2, 2.5)),
        matDarkWood
    ));
    plaqueMesh.position.set(0, wallBaseY + L.wallH - 0.14 * S, frontPostZ + 0.11 * S);
    animGroup.add(plaqueMesh);

    const crestMat = makeCanvasDecal('mat_hut_compass_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.darkWood, primaryColor: '#F4D06F', accentColor: pal.accent });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('hut_compass_decal', plaqueMesh, crestMat, [0.46 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 6. Grounded diorama storytelling (veranda mat, rear rain barrel, sand foliage & pebbles)
    const matBase = makeMesh('hut_veranda_mat', makeRoundedBox(1.10 * S, 0.035 * S, 0.72 * S, 0.012 * S, 1, 2.5), matAccent);
    matBase.position.set(0.55 * S, L.deckTopY + 0.02 * S, L.verandaFrontZ - 0.62 * S);
    const matStripe = makeMesh('hut_veranda_mat_stripe', makeRoundedBox(1.06 * S, 0.02 * S, 0.22 * S, 0.008 * S, 1, 2.5), matCream);
    matStripe.position.set(0.55 * S, L.deckTopY + 0.038 * S, L.verandaFrontZ - 0.62 * S);
    animGroup.add(matBase, matStripe);

    // Back-3/4 detail: bamboo rain barrel & rear shelf
    const rBarrel = 0.28 * S;
    const barrelMesh = markNamedPart(makeMesh(
        'hut_rear_rain_barrel',
        makeLatheProfile([
            [0, 0], [rBarrel * 0.88, 0], [rBarrel, 0.36 * S], [rBarrel * 0.92, 0.72 * S], [0, 0.72 * S]
        ], 12),
        matDarkWood
    ));
    barrelMesh.position.set(-L.wallW * 0.34, L.plinthH - 0.02 * S, -L.deckD * 0.48 - 0.24 * S);
    const barrelRing = makeMesh('hut_barrel_hoop', makeLatheProfile([
        [0, -0.03 * S], [rBarrel * 1.04, -0.03 * S], [rBarrel * 1.04, 0.03 * S], [0, 0.03 * S]
    ], 12), matBrass);
    barrelRing.position.set(-L.wallW * 0.34, L.plinthH + 0.34 * S, -L.deckD * 0.48 - 0.24 * S);
    animGroup.add(barrelMesh, barrelRing);

    // Tropical vinyl foliage bushes & sand pebbles clamped strictly inside plinth
    const bushGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.82, scaleZ: 1.15 });
    const bushCoords = [
        [1, -L.plinthW * 0.38, L.plinthD * 0.32],
        [2, L.plinthW * 0.38, -L.plinthD * 0.34],
        [3, -L.plinthW * 0.36, -L.plinthD * 0.34]
    ];
    for (const [bi, bx, bz] of bushCoords) {
        const bush = makeMesh(`hut_tropical_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        bush.rotation.y = bi * 1.1;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.1 });
    for (const [pi, px, pz] of [[1, stepW * 0.72, L.verandaFrontZ + 0.36 * S], [2, -stepW * 0.74, L.verandaFrontZ + 0.42 * S]]) {
        const peb = makeMesh(`hut_sand_pebble_${pi}`, pebbleGeo, matRattan);
        peb.position.set(px, L.plinthH + 0.04 * S, pz);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 7. Hero asymmetric props (surfboard, tiki torch, hanging lantern, coconut crate)
    if (hasSurfboardAndTorch) {
        // Leaning surfboard on right front veranda post
        const surfPts = [
            [0, -0.84 * S], [0.16 * S, -0.78 * S], [0.24 * S, -0.35 * S],
            [0.25 * S, 0.18 * S], [0.18 * S, 0.62 * S], [0, 0.86 * S],
            [-0.18 * S, 0.62 * S], [-0.25 * S, 0.18 * S], [-0.24 * S, -0.35 * S], [-0.16 * S, -0.78 * S]
        ];
        const surfBoard = markNamedPart(makeMesh(
            'hut_surfboard',
            makeBeveledExtrude(surfPts, 0.065 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S }),
            matAccent
        ));
        surfBoard.position.set(L.deckW * 0.44 + 0.14 * S, L.plinthH + 0.80 * S, frontPostZ + 0.12 * S);
        surfBoard.rotation.set(-0.18, -0.26, 0.14);
        animGroup.add(surfBoard);

        const surfStripe = makeMesh('hut_surfboard_stripe', makeRoundedBox(0.08 * S, 1.42 * S, 0.02 * S, 0.008 * S, 1, 2.5), matCream);
        surfStripe.position.set(0, 0, 0.042 * S);
        surfBoard.add(surfStripe);

        // Front-left tiki torch clamped inside plinth
        const torchX = -L.plinthW * 0.36;
        const torchZ = L.verandaFrontZ + 0.24 * S;
        const torchH = 1.62 * S;
        const torchPole = markNamedPart(makeMesh(
            'hut_tiki_torch_pole',
            makeLatheProfile([[0, 0], [0.065 * S, 0], [0.052 * S, torchH], [0, torchH]], 8),
            matBamboo
        ));
        torchPole.position.set(torchX, L.plinthH - 0.03 * S, torchZ);
        const torchCup = makeMesh(
            'hut_tiki_torch_cup',
            makeLatheProfile([[0, 0], [0.06 * S, 0], [0.14 * S, 0.24 * S], [0.11 * S, 0.28 * S], [0, 0.24 * S]], 10),
            matRattan
        );
        torchCup.position.set(torchX, L.plinthH + torchH - 0.06 * S, torchZ);
        const torchFlame = makeMesh(
            'hut_tiki_torch_flame',
            makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 8, amp: 0.12, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85 }),
            matGlow,
            false
        );
        torchFlame.position.set(torchX, L.plinthH + torchH + 0.26 * S, torchZ);
        animGroup.add(torchPole, torchCup, torchFlame);

        // Hanging veranda tiki lantern physically chained to front lintel beam
        const lantX = L.deckW * 0.28;
        const lantTopY = wallBaseY + L.wallH - 0.14 * S;
        const lantY = lantTopY - 0.36 * S;
        makeStrutBetween('hut_lantern_chain', [lantX, lantTopY, frontPostZ], [lantX, lantY + 0.12 * S, frontPostZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        const lantCap = makeMesh('hut_lantern_cap', makeLatheProfile([[0, 0], [0.15 * S, 0], [0.08 * S, 0.10 * S], [0, 0.11 * S]], 10), matBrass);
        lantCap.position.set(lantX, lantY + 0.08 * S, frontPostZ);
        const lantCore = makeMesh('hut_lantern_core', makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.04 * S, 1, 2.4), matGlow, false);
        lantCore.position.set(lantX, lantY - 0.04 * S, frontPostZ);
        animGroup.add(lantCap, lantCore);

        // Veranda coconut crate with 3 coconuts
        const crateX = -L.deckW * 0.32;
        const crateZ = L.verandaFrontZ - 0.56 * S;
        const crate = makeMesh('hut_coconut_crate', makeRecessedPanel(0.46 * S, 0.32 * S, 0.42 * S, 0.05 * S, 0.20 * S, 0.015 * S, { upAxis: '+y' }), matDarkWood);
        crate.position.set(crateX, L.deckTopY + 0.15 * S, crateZ);
        animGroup.add(crate);
        const rCoco = 0.075 * S;
        const cocoGeo = makeSmoothBlob(rCoco, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0 });
        for (const [ci, dx, dz] of [[1, -0.08 * S, -0.04 * S], [2, 0.08 * S, -0.05 * S], [3, 0, 0.08 * S]]) {
            const coco = makeMesh(`hut_coconut_${ci}`, cocoGeo, matRattan);
            coco.position.set(crateX + dx, L.deckTopY + 0.26 * S, crateZ + dz);
            animGroup.add(coco);
        }
        cocoGeo.dispose();
    }

    // 8. Standard sockets & analytical colliders
    const roofPeakY = roofBaseY + L.pitchH + (roofStyle === 'layered_thatch' ? 0.34 : 0.20) * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.verandaFrontZ + 0.62 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY, L.roofCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.28, wallBaseY + 1.48 * S, L.cabinZ + L.wallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, deck, wallMesh], { name: 'col_hut_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_hut_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}