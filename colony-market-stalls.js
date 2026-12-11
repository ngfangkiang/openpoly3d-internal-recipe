// Asset: colony_market_stalls | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Twin-bay vinyl_chibi off-world colony market stalls with stepped deck plinth, tension/solar canopies, produce & salvage goods, and optional holo-comms pylon.
export const meta = {
    id: 'colony_market_stalls',
    name: 'Colony Market Stalls',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['colony', 'market', 'stalls', 'scifi', 'exoplanet', 'bazaar', 'outpost', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_outpost', options: ['terracotta_outpost', 'cobalt_station', 'emerald_hydroponic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        canopyStyle: { type: 'select', group: 'structure', default: 'tension_ribbed', options: ['tension_ribbed', 'solar_baffle', 'open_frame'] },
        hasHoloSignAndComms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Outpost', values: { colorway: 'terracotta_outpost', accentColor: '', stallSpan: 4.8, canopyStyle: 'tension_ribbed', hasHoloSignAndComms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Kiosk', values: { colorway: 'terracotta_outpost', accentColor: '', stallSpan: 4.0, canopyStyle: 'open_frame', hasHoloSignAndComms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Solar Bazaar', values: { colorway: 'cobalt_station', accentColor: '', stallSpan: 5.6, canopyStyle: 'solar_baffle', hasHoloSignAndComms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Neon Market', values: { colorway: 'emerald_hydroponic', accentColor: '#00E5FF', stallSpan: 4.8, canopyStyle: 'solar_baffle', hasHoloSignAndComms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Frame Trade', values: { colorway: 'cobalt_station', accentColor: '#FF9E2C', stallSpan: 5.2, canopyStyle: 'open_frame', hasHoloSignAndComms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['colony_hydroponic_pod', 'exoplanet_cargo_crate', 'colony_comm_beacon', 'scifi_market_vendor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_outpost', 'cobalt_station', 'emerald_hydroponic'], 'terracotta_outpost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallSpan = clamp(options.stallSpan, 4.0, 5.6, 4.8);
    const canopyStyle = pick(options.canopyStyle, ['tension_ribbed', 'solar_baffle', 'open_frame'], 'tension_ribbed');
    const hasHoloSignAndComms = options.hasHoloSignAndComms !== undefined ? Boolean(options.hasHoloSignAndComms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallSpan, canopyStyle, hasHoloSignAndComms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_outpost: {
            hull: '#E8DFD1', trim: '#505864', plinth: '#72635A', deck: '#8D7D72',
            awning: '#C9543B', awningAlt: '#E29848', metal: '#A8B4C0', darkMetal: '#383F49',
            crate: '#B8763C', fruitA: '#FF6B57', fruitB: '#66C958', glow: '#00E5FF', warmGlow: '#FF9E2C'
        },
        cobalt_station: {
            hull: '#E2E9F0', trim: '#3A4658', plinth: '#5C6573', deck: '#737E8F',
            awning: '#2F6FD6', awningAlt: '#4A96E8', metal: '#B8C4D0', darkMetal: '#323A45',
            crate: '#4D7EA8', fruitA: '#FF8A4C', fruitB: '#52D1A0', glow: '#00E5FF', warmGlow: '#FFB23F'
        },
        emerald_hydroponic: {
            hull: '#E5EDE6', trim: '#3D524A', plinth: '#5F6963', deck: '#78857D',
            awning: '#2F8A5B', awningAlt: '#58B372', metal: '#B2C0BA', darkMetal: '#34403B',
            crate: '#5B8C68', fruitA: '#FF708D', fruitB: '#8CE04B', glow: '#3CF5C8', warmGlow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_outpost;
    const glowHex = resolveHex(accentColor, pal.glow);
    const warmGlowHex = resolveHex(accentColor, pal.warmGlow);

    const plinthW = (stallSpan + 0.96) * S;
    const plinthH = 0.22 * S;
    const plinthD = 3.68 * S;
    const deckH = 0.08 * S;
    const deckTopY = plinthH + deckH - 0.015 * S;
    const leftW = stallSpan * 0.48 * S;
    const rightW = stallSpan * 0.34 * S;
    const gapX = stallSpan * 0.10 * S;
    const totalStallsW = leftW + rightW + gapX;
    const leftX = -totalStallsW * 0.5 + leftW * 0.5;
    const rightX = totalStallsW * 0.5 - rightW * 0.5;
    const stallD = 1.64 * S;
    const stallZ = -0.28 * S;
    const leftH = 2.48 * S;
    const rightH = 2.18 * S;
    const counterH = 0.96 * S;
    const gantryTopY = deckTopY + leftH + 0.26 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD, deckH, deckTopY,
        leftW, rightW, gapX, leftX, rightX, stallD, stallZ,
        leftH, rightH, counterH, gantryTopY,
        wallTaper: Math.min(0.95, Math.max(0.90, roleProfile.wallTaper || 0.94))
    });

    const matPlinth = makeMat('mat_colony_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
    const matDeck = makeMat('mat_colony_deck', 'primary_surface', { color: pal.deck, roughness: 0.72, metalness: 0.04, microKind: 'panel_lines' });
    const matHull = makeMat('mat_colony_hull', 'primary_surface', { color: pal.hull, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_colony_trim', 'secondary_trim', { color: pal.trim, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines' });
    const matAwning = makeMat('mat_colony_awning', 'cloth_accent', { color: pal.awning, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningAlt = makeMat('mat_colony_awning_alt', 'cloth_accent', { color: pal.awningAlt, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_colony_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkMetal = makeMat('mat_colony_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matCrate = makeMat('mat_colony_crate', 'wood_natural', { color: pal.crate, roughness: 0.68, metalness: 0.04, microKind: 'panel_lines' });
    const matSolar = makeMat('mat_colony_solar', 'glass_clear', { color: '#1F3B5C', roughness: 0.16, metalness: 0.42, hdrMetalness: 0.68 });
    const matGlass = makeMat('mat_colony_glass', 'glass_clear', {
        color: '#9BE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matFruitA = makeMat('mat_colony_fruit_a', 'organic_skin', { color: pal.fruitA, roughness: 0.44, metalness: 0.02 });
    const matFruitB = makeMat('mat_colony_fruit_b', 'organic_skin', { color: pal.fruitB, roughness: 0.46, metalness: 0.02 });
    const matGlow = makeMat('mat_colony_holo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarmLamp = makeMat('mat_colony_warm_lamp', 'emissive_core', {
        color: warmGlowHex, roughness: 0.16, metalness: 0.06,
        emissive: warmGlowHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: warmGlowHex, dayEmissiveIntensity: 0.24, nightEmissive: warmGlowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_outpost;
        const gC = rHex(applied.accentColor, p.glow);
        const gW = rHex(applied.accentColor, p.warmGlow);
        if (matByName.mat_colony_plinth) matByName.mat_colony_plinth.color.set(p.plinth);
        if (matByName.mat_colony_deck) matByName.mat_colony_deck.color.set(p.deck);
        if (matByName.mat_colony_hull) matByName.mat_colony_hull.color.set(p.hull);
        if (matByName.mat_colony_trim) matByName.mat_colony_trim.color.set(p.trim);
        if (matByName.mat_colony_awning) matByName.mat_colony_awning.color.set(p.awning);
        if (matByName.mat_colony_awning_alt) matByName.mat_colony_awning_alt.color.set(p.awningAlt);
        if (matByName.mat_colony_crate) matByName.mat_colony_crate.color.set(p.crate);
        if (matByName.mat_colony_fruit_a) matByName.mat_colony_fruit_a.color.set(p.fruitA);
        if (matByName.mat_colony_fruit_b) matByName.mat_colony_fruit_b.color.set(p.fruitB);
        if (matByName.mat_colony_holo_glow) {
            matByName.mat_colony_holo_glow.color.set(gC);
            setDayEmissive(matByName.mat_colony_holo_glow, gC, 0.28);
            setNightEmissive(matByName.mat_colony_holo_glow, gC, 1.55);
        }
        if (matByName.mat_colony_warm_lamp) {
            matByName.mat_colony_warm_lamp.color.set(gW);
            setDayEmissive(matByName.mat_colony_warm_lamp, gW, 0.24);
            setNightEmissive(matByName.mat_colony_warm_lamp, gW, 1.48);
        }
    });

    // ---- 1. Stepped Colony Deck Plinth & Corner Bollards ----
    const plinthMesh = markNamedPart(makeMesh('colony_market_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const upperDeck = markNamedPart(makeMesh('colony_upper_deck', makeRoundedBox(L.plinthW - 0.18 * S, L.deckH, L.plinthD - 0.18 * S, 0.03 * S, 2, 2.5), matDeck));
    upperDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(upperDeck);

    const entryStep = makeMesh('market_entry_ramp', makeRoundedBox(1.48 * S, 0.11 * S, 0.34 * S, 0.03 * S, 2, 2.4), matTrim);
    entryStep.position.set(0, L.plinthH * 0.42, L.plinthD * 0.5 - 0.20 * S);
    animGroup.add(entryStep);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.26 * S, 0.18 * S, 0.04 * S, 2, 2.4, 0.86));
    const bollardCapGeo = makeRoundedBox(0.12 * S, 0.04 * S, 0.12 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.plinthW * 0.5 - 0.24 * S);
            const bz = sz * (L.plinthD * 0.5 - 0.24 * S);
            const bol = makeMesh(`deck_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matTrim);
            bol.position.set(bx, L.deckTopY + 0.11 * S, bz);
            animGroup.add(bol);
            if (sz > 0) {
                const cap = makeMesh(`deck_bollard_lamp_${sx > 0 ? 'l' : 'r'}`, bollardCapGeo, matWarmLamp, false);
                cap.position.set(bx, L.deckTopY + 0.25 * S, bz);
                animGroup.add(cap);
            }
        }
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // ---- 2. Left Primary Stall: Hydroponic & Exo-Produce Kiosk ----
    const leftStallGroup = makeGroup('left_produce_stall');
    animGroup.add(leftStallGroup);

    const lCounterD = 0.86 * S;
    const lCounterZ = L.stallZ + L.stallD * 0.5 - lCounterD * 0.5;
    const lToe = makeMesh('left_counter_toe', makeRoundedBox(L.leftW - 0.10 * S, 0.14 * S, lCounterD - 0.10 * S, 0.03 * S, 1, 2.5), matDarkMetal);
    lToe.position.set(L.leftX, L.deckTopY + 0.06 * S, lCounterZ);
    leftStallGroup.add(lToe);

    const lCounterBody = markNamedPart(makeMesh('left_counter_body', makeRoundedBox(L.leftW, L.counterH - 0.14 * S, lCounterD, 0.05 * S, 2, 2.45, L.wallTaper), matHull));
    lCounterBody.position.set(L.leftX, L.deckTopY + 0.12 * S + (L.counterH - 0.14 * S) * 0.5, lCounterZ);
    leftStallGroup.add(lCounterBody);

    const lFrontBay = makeMesh('left_counter_front_bay', makeRecessedPanel(L.leftW * 0.78, 0.56 * S, 0.12 * S, 0.06 * S, 0.07 * S, 0.016 * S, { face: '+z' }), matTrim);
    lFrontBay.position.set(L.leftX, L.deckTopY + 0.48 * S, lCounterZ + lCounterD * 0.5 + 0.015 * S);
    leftStallGroup.add(lFrontBay);

    const lCounterTop = markNamedPart(makeMesh('left_counter_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.leftW + 0.14 * S, 0.11 * S, lCounterD + 0.16 * S, 0.035 * S, 2, 2.4)), matTrim));
    lCounterTop.position.set(L.leftX, L.deckTopY + L.counterH + 0.03 * S, lCounterZ + 0.03 * S);
    leftStallGroup.add(lCounterTop);

    const lBackWallD = 0.28 * S;
    const lBackWallZ = L.stallZ - L.stallD * 0.5 + lBackWallD * 0.5;
    const lBackWall = markNamedPart(makeMesh('left_rear_bulkhead', makeRoundedBox(L.leftW - 0.06 * S, L.leftH * 0.72, lBackWallD, 0.05 * S, 2, 2.45, 0.94), matHull));
    lBackWall.position.set(L.leftX, L.deckTopY + L.leftH * 0.36 - 0.015 * S, lBackWallZ);
    leftStallGroup.add(lBackWall);

    const lBackVent = makeMesh('left_rear_vent_panel', makeRecessedPanel(L.leftW * 0.62, 0.72 * S, 0.12 * S, 0.07 * S, 0.07 * S, 0.016 * S, { face: '-z' }), matTrim);
    lBackVent.position.set(L.leftX, L.deckTopY + 0.88 * S, lBackWallZ - lBackWallD * 0.5 - 0.015 * S);
    leftStallGroup.add(lBackVent);

    const lShelf = makeMesh('left_rear_shelf', makeRoundedBox(L.leftW * 0.78, 0.08 * S, 0.34 * S, 0.02 * S, 1, 2.5), matTrim);
    lShelf.position.set(L.leftX, L.deckTopY + 1.38 * S, lBackWallZ + lBackWallD * 0.5 + 0.15 * S);
    leftStallGroup.add(lShelf);

    // Left Stall Structural Stanchions
    const postBotY = L.deckTopY - 0.015 * S;
    const lPostTopY = L.deckTopY + L.leftH;
    const lPostRearY = L.deckTopY + L.leftH - 0.24 * S;
    const lFrontZ = lCounterZ + lCounterD * 0.42;
    const lRearZ = lBackWallZ;
    for (const sgn of [-1, 1]) {
        const px = L.leftX + sgn * (L.leftW * 0.45);
        const tag = sgn > 0 ? 'in' : 'out';
        makeStrutBetween(`left_post_front_${tag}`, [px, postBotY, lFrontZ], [px, lPostTopY, lFrontZ], 0.055 * S, matMetal, { parent: leftStallGroup, embed: 0.02 * S });
        makeStrutBetween(`left_post_rear_${tag}`, [px, postBotY, lRearZ], [px, lPostRearY, lRearZ], 0.055 * S, matMetal, { parent: leftStallGroup, embed: 0.02 * S });
        makeStrutBetween(`left_rafter_${tag}`, [px, lPostRearY, lRearZ - 0.18 * S], [px, lPostTopY + 0.06 * S, lFrontZ + 0.36 * S], 0.048 * S, matDarkMetal, { parent: leftStallGroup, embed: 0.02 * S });
    }
    makeStrutBetween('left_purlin_front', [L.leftX - L.leftW * 0.48, lPostTopY + 0.04 * S, lFrontZ + 0.28 * S], [L.leftX + L.leftW * 0.48, lPostTopY + 0.04 * S, lFrontZ + 0.28 * S], 0.042 * S, matMetal, { parent: leftStallGroup, embed: 0.02 * S });
    makeStrutBetween('left_purlin_rear', [L.leftX - L.leftW * 0.48, lPostRearY, lRearZ - 0.12 * S], [L.leftX + L.leftW * 0.48, lPostRearY, lRearZ - 0.12 * S], 0.042 * S, matMetal, { parent: leftStallGroup, embed: 0.02 * S });

    // Left Stall Goods: 2 Tilted Exo-Fruit Bins + Clear Stasis Terrarium
    const counterSurfaceY = L.deckTopY + L.counterH + 0.08 * S;
    const binGeo = makeRecessedPanel(0.56 * S, 0.42 * S, 0.15 * S, 0.045 * S, 0.09 * S, 0.015 * S, { face: '+y' });
    const fruitGeoA = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 7, amp: 0.10, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 11 });
    const fruitGeoB = makeSmoothBlob(0.078 * S, { wSeg: 8, hSeg: 7, amp: 0.12, scaleX: 0.94, scaleY: 1.15, scaleZ: 0.94, seed: 23 });
    for (const [bi, bxOff, matF, fGeo] of [
        [1, -L.leftW * 0.26, matFruitA, fruitGeoA],
        [2, 0.04 * S, matFruitB, fruitGeoB]
    ]) {
        const bin = makeMesh(`produce_bin_${bi}`, binGeo, matCrate);
        bin.position.set(L.leftX + bxOff, counterSurfaceY + 0.06 * S, lCounterZ + 0.06 * S);
        bin.rotation.x = 0.20;
        leftStallGroup.add(bin);
        for (let fi = 0; fi < 4; fi++) {
            const fx = ((fi % 2) - 0.5) * 0.20 * S;
            const fz = (Math.floor(fi / 2) - 0.5) * 0.14 * S;
            const fruit = makeMesh(`exo_produce_${bi}_${fi}`, fGeo, matF);
            fruit.position.set(L.leftX + bxOff + fx, counterSurfaceY + 0.12 * S - fz * 0.2, lCounterZ + 0.06 * S + fz);
            leftStallGroup.add(fruit);
        }
    }
    binGeo.dispose();
    fruitGeoA.dispose();
    fruitGeoB.dispose();

    const podBaseGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.23 * S, 0.05 * S], [0.20 * S, 0.12 * S], [0, 0.12 * S]
    ], 16);
    const podDomeGeo = makeLatheProfile([
        [0, 0], [0.19 * S, 0], [0.195 * S, 0.18 * S], [0.16 * S, 0.30 * S], [0.09 * S, 0.37 * S], [0, 0.39 * S]
    ], 16);
    const podX = L.leftX + L.leftW * 0.32;
    const podBase = makeMesh('hydro_stasis_base', podBaseGeo, matDarkMetal);
    podBase.position.set(podX, counterSurfaceY - 0.015 * S, lCounterZ - 0.02 * S);
    const podFlora = makeMesh('hydro_stasis_flora', makeSmoothBlob(0.09 * S, { wSeg: 8, hSeg: 7, amp: 0.16, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 37 }), matGlow, false);
    podFlora.position.set(podX, counterSurfaceY + 0.21 * S, lCounterZ - 0.02 * S);
    const podDome = makeMesh('hydro_stasis_dome', podDomeGeo, matGlass, false);
    podDome.position.set(podX, counterSurfaceY + 0.09 * S, lCounterZ - 0.02 * S);
    leftStallGroup.add(podBase, podFlora, podDome);
    podBaseGeo.dispose();
    podDomeGeo.dispose();

    // ---- 3. Right Secondary Stall: Tech & Rations Salvage Kiosk ----
    const rightStallGroup = makeGroup('right_salvage_stall');
    animGroup.add(rightStallGroup);

    const rCounterD = 0.80 * S;
    const rCounterZ = L.stallZ + L.stallD * 0.5 - rCounterD * 0.5 + 0.08 * S;
    const rToe = makeMesh('right_counter_toe', makeRoundedBox(L.rightW - 0.10 * S, 0.14 * S, rCounterD - 0.10 * S, 0.03 * S, 1, 2.5), matDarkMetal);
    rToe.position.set(L.rightX, L.deckTopY + 0.06 * S, rCounterZ);
    rightStallGroup.add(rToe);

    const rCounterH = L.counterH - 0.06 * S;
    const rCounterBody = markNamedPart(makeMesh('right_counter_body', makeRoundedBox(L.rightW, rCounterH - 0.14 * S, rCounterD, 0.05 * S, 2, 2.45, L.wallTaper), matHull));
    rCounterBody.position.set(L.rightX, L.deckTopY + 0.12 * S + (rCounterH - 0.14 * S) * 0.5, rCounterZ);
    rightStallGroup.add(rCounterBody);

    const rFrontBay = makeMesh('right_counter_vitrine', makeRecessedPanel(L.rightW * 0.74, 0.48 * S, 0.12 * S, 0.06 * S, 0.07 * S, 0.015 * S, { face: '+z' }), matTrim);
    rFrontBay.position.set(L.rightX, L.deckTopY + 0.46 * S, rCounterZ + rCounterD * 0.5 + 0.015 * S);
    rightStallGroup.add(rFrontBay);

    const rCounterTop = markNamedPart(makeMesh('right_counter_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.rightW + 0.14 * S, 0.10 * S, rCounterD + 0.14 * S, 0.03 * S, 2, 2.4)), matTrim));
    rCounterTop.position.set(L.rightX, L.deckTopY + rCounterH + 0.025 * S, rCounterZ + 0.02 * S);
    rightStallGroup.add(rCounterTop);

    const rBackWallZ = L.stallZ - L.stallD * 0.5 + 0.16 * S;
    const rBackWall = markNamedPart(makeMesh('right_rear_bulkhead', makeRoundedBox(L.rightW - 0.06 * S, L.rightH * 0.74, 0.26 * S, 0.05 * S, 2, 2.45, 0.94), matHull));
    rBackWall.position.set(L.rightX, L.deckTopY + L.rightH * 0.37 - 0.015 * S, rBackWallZ);
    rightStallGroup.add(rBackWall);

    const rBackPack = makeMesh('right_rear_power_box', makeRecessedPanel(L.rightW * 0.58, 0.62 * S, 0.18 * S, 0.06 * S, 0.08 * S, 0.016 * S, { face: '-z' }), matDarkMetal);
    rBackPack.position.set(L.rightX, L.deckTopY + 0.76 * S, rBackWallZ - 0.16 * S);
    rightStallGroup.add(rBackPack);

    const rPostTopY = L.deckTopY + L.rightH;
    const rPostRearY = L.deckTopY + L.rightH - 0.22 * S;
    const rFrontZ = rCounterZ + rCounterD * 0.40;
    for (const sgn of [-1, 1]) {
        const px = L.rightX + sgn * (L.rightW * 0.44);
        const tag = sgn > 0 ? 'out' : 'in';
        makeStrutBetween(`right_post_front_${tag}`, [px, postBotY, rFrontZ], [px, rPostTopY, rFrontZ], 0.05 * S, matMetal, { parent: rightStallGroup, embed: 0.02 * S });
        makeStrutBetween(`right_post_rear_${tag}`, [px, postBotY, rBackWallZ], [px, rPostRearY, rBackWallZ], 0.05 * S, matMetal, { parent: rightStallGroup, embed: 0.02 * S });
        makeStrutBetween(`right_rafter_${tag}`, [px, rPostRearY, rBackWallZ - 0.14 * S], [px, rPostTopY + 0.05 * S, rFrontZ + 0.30 * S], 0.044 * S, matDarkMetal, { parent: rightStallGroup, embed: 0.02 * S });
    }
    makeStrutBetween('right_purlin_front', [L.rightX - L.rightW * 0.46, rPostTopY + 0.03 * S, rFrontZ + 0.24 * S], [L.rightX + L.rightW * 0.46, rPostTopY + 0.03 * S, rFrontZ + 0.24 * S], 0.038 * S, matMetal, { parent: rightStallGroup, embed: 0.02 * S });
    makeStrutBetween('right_purlin_rear', [L.rightX - L.rightW * 0.46, rPostRearY, rBackWallZ - 0.10 * S], [L.rightX + L.rightW * 0.46, rPostRearY, rBackWallZ - 0.10 * S], 0.038 * S, matMetal, { parent: rightStallGroup, embed: 0.02 * S });

    // Right Stall Counter Goods: Diagnostic Terminal + Ration Canisters
    const rCounterSurfY = L.deckTopY + rCounterH + 0.075 * S;
    const posTerm = markNamedPart(makeMesh('salvage_pos_terminal', makeRoundedBox(0.38 * S, 0.30 * S, 0.22 * S, 0.035 * S, 2, 2.4, 0.88), matDarkMetal));
    posTerm.position.set(L.rightX - L.rightW * 0.22, rCounterSurfY + 0.14 * S, rCounterZ - 0.04 * S);
    posTerm.rotation.y = 0.22;
    rightStallGroup.add(posTerm);

    const termDecalMat = makeCanvasDecal('mat_terminal_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1E2E';
        ctx2d.fillRect(0, 0, w, h);
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#0D1E2E', primaryColor: glowHex, accentColor: warmGlowHex });
        ctx2d.fillStyle = '#E8FAFF';
        ctx2d.font = 'bold 40px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CREDITS 420', w * 0.5, h * 0.56, w * 0.84);
    }, { width: 256, height: 256, roughness: 0.16, metalness: 0.08, transparent: false, emissive: glowHex, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('terminal_ui_decal', posTerm, termDecalMat, [0.28 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: rightStallGroup });

    const canisterGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.10 * S, 0.04 * S], [0.10 * S, 0.24 * S],
        [0.075 * S, 0.28 * S], [0.06 * S, 0.31 * S], [0, 0.31 * S]
    ], 14);
    for (let ci = 0; ci < 3; ci++) {
        const can = makeMesh(`ration_canister_${ci + 1}`, canisterGeo, ci === 1 ? matAwningAlt : matMetal);
        can.position.set(L.rightX + L.rightW * 0.10 + ci * 0.19 * S, rCounterSurfY - 0.012 * S, rCounterZ + 0.04 * S - (ci % 2) * 0.12 * S);
        rightStallGroup.add(can);
    }
    canisterGeo.dispose();

    // ---- 4. Canopy Variants (tension_ribbed | solar_baffle | open_frame) ----
    const lRoofCenterZ = (lFrontZ + 0.28 * S + lRearZ - 0.12 * S) * 0.5;
    const lRoofSpanD = (lFrontZ + 0.28 * S) - (lRearZ - 0.12 * S);
    const lRoofCenterY = (lPostTopY + 0.04 * S + lPostRearY) * 0.5 + 0.04 * S;
    const lRoofPitch = -Math.atan2((lPostTopY + 0.04 * S) - lPostRearY, lRoofSpanD);

    const rRoofCenterZ = (rFrontZ + 0.24 * S + rBackWallZ - 0.10 * S) * 0.5;
    const rRoofSpanD = (rFrontZ + 0.24 * S) - (rBackWallZ - 0.10 * S);
    const rRoofCenterY = (rPostTopY + 0.03 * S + rPostRearY) * 0.5 + 0.04 * S;
    const rRoofPitch = -Math.atan2((rPostTopY + 0.03 * S) - rPostRearY, rRoofSpanD);

    if (canopyStyle === 'tension_ribbed') {
        const lSheetGeo = makeSubdividedSheet(L.leftW + 0.22 * S, lRoofSpanD + 0.16 * S, 0.055 * S, {
            segX: 10, segY: 6, curveZ: 0.07 * S, pleatAmp: 0.018 * S, pleatCount: 4, centered: true
        });
        const lCanopy = markNamedPart(makeMesh('left_tension_canopy', lSheetGeo, matAwning));
        lCanopy.position.set(L.leftX, lRoofCenterY + 0.05 * S, lRoofCenterZ);
        lCanopy.rotation.x = Math.PI * 0.5 + lRoofPitch;
        leftStallGroup.add(lCanopy);

        const rSheetGeo = makeSubdividedSheet(L.rightW + 0.20 * S, rRoofSpanD + 0.14 * S, 0.05 * S, {
            segX: 8, segY: 5, curveZ: 0.06 * S, pleatAmp: 0.016 * S, pleatCount: 3, centered: true
        });
        const rCanopy = markNamedPart(makeMesh('right_tension_canopy', rSheetGeo, matAwningAlt));
        rCanopy.position.set(L.rightX, rRoofCenterY + 0.045 * S, rRoofCenterZ);
        rCanopy.rotation.x = Math.PI * 0.5 + rRoofPitch;
        rightStallGroup.add(rCanopy);

        const lValance = makeMesh('left_canopy_valance', makeRoundedBox(L.leftW + 0.20 * S, 0.18 * S, 0.05 * S, 0.018 * S, 1, 2.5), matAwningAlt);
        lValance.position.set(L.leftX, lPostTopY - 0.02 * S, lFrontZ + 0.34 * S);
        leftStallGroup.add(lValance);
    } else if (canopyStyle === 'solar_baffle') {
        const baffleGeoL = bakeConvexEdgeHighlight(makeRoundedBox(L.leftW + 0.16 * S, 0.06 * S, 0.44 * S, 0.018 * S, 1, 2.5));
        const solarCellGeoL = makeRoundedBox(L.leftW - 0.04 * S, 0.024 * S, 0.34 * S, 0.008 * S, 1, 2.6);
        for (let bi = 0; bi < 4; bi++) {
            const frac = (bi + 0.5) / 4;
            const bz = (lRearZ - 0.06 * S) + frac * lRoofSpanD;
            const by = lPostRearY + frac * ((lPostTopY + 0.04 * S) - lPostRearY) + 0.06 * S;
            const frame = makeMesh(`left_solar_baffle_${bi + 1}`, baffleGeoL, matDarkMetal);
            frame.position.set(L.leftX, by, bz);
            frame.rotation.x = lRoofPitch - 0.16;
            const cell = makeMesh(`left_solar_cell_${bi + 1}`, solarCellGeoL, matSolar);
            cell.position.set(L.leftX, by + 0.026 * S, bz);
            cell.rotation.x = lRoofPitch - 0.16;
            leftStallGroup.add(frame, cell);
        }
        baffleGeoL.dispose();
        solarCellGeoL.dispose();

        const baffleGeoR = bakeConvexEdgeHighlight(makeRoundedBox(L.rightW + 0.14 * S, 0.055 * S, 0.42 * S, 0.016 * S, 1, 2.5));
        const solarCellGeoR = makeRoundedBox(L.rightW - 0.04 * S, 0.022 * S, 0.32 * S, 0.008 * S, 1, 2.6);
        for (let bi = 0; bi < 3; bi++) {
            const frac = (bi + 0.5) / 3;
            const bz = (rBackWallZ - 0.04 * S) + frac * rRoofSpanD;
            const by = rPostRearY + frac * ((rPostTopY + 0.03 * S) - rPostRearY) + 0.055 * S;
            const frame = makeMesh(`right_solar_baffle_${bi + 1}`, baffleGeoR, matDarkMetal);
            frame.position.set(L.rightX, by, bz);
            frame.rotation.x = rRoofPitch - 0.16;
            const cell = makeMesh(`right_solar_cell_${bi + 1}`, solarCellGeoR, matSolar);
            cell.position.set(L.rightX, by + 0.024 * S, bz);
            cell.rotation.x = rRoofPitch - 0.16;
            rightStallGroup.add(frame, cell);
        }
        baffleGeoR.dispose();
        solarCellGeoR.dispose();
    } else {
        for (let ti = 0; ti < 3; ti++) {
            const frac = (ti + 1) / 4;
            const bz = lRearZ + frac * (lFrontZ - lRearZ);
            const by = lPostRearY + frac * (lPostTopY - lPostRearY);
            makeStrutBetween(`left_open_truss_${ti + 1}`, [L.leftX - L.leftW * 0.45, by, bz], [L.leftX + L.leftW * 0.45, by, bz], 0.032 * S, matMetal, { parent: leftStallGroup, embed: 0.02 * S });
        }
        for (let ti = 0; ti < 2; ti++) {
            const frac = (ti + 1) / 3;
            const bz = rBackWallZ + frac * (rFrontZ - rBackWallZ);
            const by = rPostRearY + frac * (rPostTopY - rPostRearY);
            makeStrutBetween(`right_open_truss_${ti + 1}`, [L.rightX - L.rightW * 0.44, by, bz], [L.rightX + L.rightW * 0.44, by, bz], 0.030 * S, matMetal, { parent: rightStallGroup, embed: 0.02 * S });
        }
    }

    // ---- 5. Overhead Market Gantry, Signboard & Hanging String Lanterns ----
    const bridgeLeftX = L.leftX + L.leftW * 0.45;
    const bridgeRightX = L.rightX - L.rightW * 0.44;
    const bridgeY = rPostTopY - 0.08 * S;
    makeStrutBetween('market_gantry_beam_f', [bridgeLeftX, bridgeY, lFrontZ], [bridgeRightX, bridgeY, rFrontZ], 0.044 * S, matDarkMetal, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('market_gantry_beam_b', [bridgeLeftX, rPostRearY, lRearZ], [bridgeRightX, rPostRearY, rBackWallZ], 0.038 * S, matDarkMetal, { parent: animGroup, embed: 0.03 * S });

    const signHousing = markNamedPart(makeMesh('colony_market_signboard', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.44 * S, 0.14 * S, 0.03 * S, 2, 2.4)), matDarkMetal));
    signHousing.position.set(L.leftX + 0.12 * S, lPostTopY + 0.24 * S, lFrontZ + 0.16 * S);
    animGroup.add(signHousing);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`sign_mount_strut_${sgn > 0 ? 'l' : 'r'}`, [L.leftX + 0.12 * S + sgn * 0.56 * S, lPostTopY + 0.02 * S, lFrontZ + 0.16 * S], [L.leftX + 0.12 * S + sgn * 0.56 * S, lPostTopY + 0.14 * S, lFrontZ + 0.16 * S], 0.028 * S, matMetal, { parent: animGroup, embed: 0.03 * S });
    }

    const marketSignMat = makeCanvasDecal('mat_colony_market_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18222E';
        ctx2d.fillRect(0, 0, w, h);
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#18222E', primaryColor: glowHex, accentColor: warmGlowHex });
        ctx2d.fillStyle = 'rgba(18, 26, 36, 0.78)';
        ctx2d.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.64);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(w * 0.06, h * 0.18, w * 0.88, h * 0.64);
        ctx2d.fillStyle = '#F2FAFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('COLONY MARKET', w * 0.5, h * 0.54, w * 0.80);
        ctx2d.fillStyle = warmGlowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SECTOR 04 · HYDRO & TECH', w * 0.5, h * 0.74, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.22, metalness: 0.10, emissive: glowHex, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('colony_market_sign_face', signHousing, marketSignMat, [1.42 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // Hanging Warm String Lanterns under Left Front Eave
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.065 * S, 0.04 * S], [0.03 * S, 0.08 * S], [0, 0.08 * S]], 10);
    const lanternBulbGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 7, amp: 0.04, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 });
    for (let li = 0; li < 3; li++) {
        const lx = L.leftX + (li - 1) * (L.leftW * 0.32);
        const lyTop = lPostTopY + 0.02 * S;
        const lz = lFrontZ + 0.24 * S;
        makeStrutBetween(`lantern_cord_${li + 1}`, [lx, lyTop, lz], [lx, lyTop - 0.18 * S, lz], 0.010 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S });
        const lCap = makeMesh(`lantern_cap_${li + 1}`, lanternCapGeo, matDarkMetal);
        lCap.position.set(lx, lyTop - 0.24 * S, lz);
        const lBulb = makeMesh(`lantern_bulb_${li + 1}`, lanternBulbGeo, matWarmLamp, false);
        lBulb.position.set(lx, lyTop - 0.29 * S, lz);
        animGroup.add(lCap, lBulb);
    }
    lanternCapGeo.dispose();
    lanternBulbGeo.dispose();

    // ---- 6. Grounded Cargo Crate & Coolant Drum (Strictly Inside Plinth Bounds) ----
    const crateW = 0.58 * S;
    const crateX = Math.max(-L.plinthW * 0.5 + crateW * 0.5 + 0.18 * S, L.leftX - L.leftW * 0.34);
    const crateZ = Math.min(L.plinthD * 0.5 - crateW * 0.5 - 0.22 * S, lCounterZ + lCounterD * 0.5 + 0.54 * S);
    const cargoCrate = markNamedPart(makeMesh('colony_cargo_crate', bakeConvexEdgeHighlight(makeRoundedBox(crateW, 0.48 * S, 0.52 * S, 0.04 * S, 2, 2.4)), matCrate));
    cargoCrate.position.set(crateX, L.deckTopY + 0.225 * S, crateZ);
    cargoCrate.rotation.y = 0.18;
    animGroup.add(cargoCrate);

    const drumGeo = makeLatheProfile([
        [0, 0], [0.20 * S, 0], [0.22 * S, 0.05 * S], [0.21 * S, 0.24 * S],
        [0.23 * S, 0.28 * S], [0.21 * S, 0.32 * S], [0.22 * S, 0.52 * S],
        [0.19 * S, 0.58 * S], [0, 0.58 * S]
    ], 16);
    const drumX = Math.min(L.plinthW * 0.5 - 0.38 * S, L.rightX + L.rightW * 0.38);
    const drumZ = Math.min(L.plinthD * 0.5 - 0.40 * S, rCounterZ + rCounterD * 0.5 + 0.46 * S);
    const coolantDrum = makeMesh('colony_coolant_drum', drumGeo, matTrim);
    coolantDrum.position.set(drumX, L.deckTopY - 0.015 * S, drumZ);
    animGroup.add(coolantDrum);
    drumGeo.dispose();

    // ---- 7. Hero Asymmetry: Comms Relay Pylon, Holo Price Board & Side Pressurized Tanks ----
    if (hasHoloSignAndComms) {
        const pylonX = -L.plinthW * 0.5 + 0.36 * S;
        const pylonZ = -L.plinthD * 0.5 + 0.42 * S;
        const pylonH = L.leftH + 1.18 * S;
        const pylonBase = makeMesh('comms_pylon_base', makeRoundedBox(0.38 * S, 0.34 * S, 0.38 * S, 0.04 * S, 2, 2.4, 0.88), matDarkMetal);
        pylonBase.position.set(pylonX, L.deckTopY + 0.155 * S, pylonZ);
        const pylonMast = markNamedPart(makeMesh('comms_pylon_mast', makeRoundedBox(0.14 * S, pylonH, 0.14 * S, 0.03 * S, 1, 2.5, 0.72), matMetal));
        pylonMast.position.set(pylonX, L.deckTopY + pylonH * 0.5 + 0.14 * S, pylonZ);
        const pylonBeacon = makeMesh('comms_pylon_beacon', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 7, amp: 0.04 }), matGlow, false);
        pylonBeacon.position.set(pylonX, L.deckTopY + pylonH + 0.18 * S, pylonZ);
        animGroup.add(pylonBase, pylonMast, pylonBeacon);

        // Parabolic Relay Dish (watertight lathe shell + feed horn)
        const dishGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0.02 * S], [0.28 * S, 0.08 * S], [0.38 * S, 0.17 * S],
            [0.35 * S, 0.20 * S], [0.24 * S, 0.12 * S], [0.08 * S, 0.06 * S], [0, 0.05 * S]
        ], 16);
        const dishY = L.deckTopY + pylonH - 0.34 * S;
        const dish = markNamedPart(makeMesh('comms_relay_dish', dishGeo, matHull));
        dish.position.set(pylonX + 0.10 * S, dishY, pylonZ + 0.10 * S);
        dish.rotation.set(0.95, 0.45, -0.25);
        animGroup.add(dish);
        dishGeo.dispose();

        // Cantilevered Side Holo-Price Sign on Right Outer Corner (Strictly Inside Plinth)
        const priceX = L.plinthW * 0.5 - 0.34 * S;
        const priceZ = rCounterZ + 0.18 * S;
        makeStrutBetween('price_post_upright', [priceX, postBotY, priceZ], [priceX, L.deckTopY + 1.88 * S, priceZ], 0.042 * S, matDarkMetal, { parent: animGroup, embed: 0.02 * S });
        const priceBoard = markNamedPart(makeMesh('holo_price_board', makeRoundedBox(0.10 * S, 0.58 * S, 0.66 * S, 0.024 * S, 2, 2.4), matDarkMetal));
        priceBoard.position.set(priceX - 0.02 * S, L.deckTopY + 1.54 * S, priceZ);
        animGroup.add(priceBoard);

        const priceDecalMat = makeCanvasDecal('mat_holo_price_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#111B27';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = warmGlowHex;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 42px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('DAILY TRADE', w * 0.5, h * 0.28, w * 0.82);
            ctx2d.fillStyle = '#F5F9FF';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('HYDRO  15 CR', w * 0.5, h * 0.55, w * 0.82);
            ctx2d.fillText('CELLS  40 CR', w * 0.5, h * 0.78, w * 0.82);
        }, { width: 256, height: 256, roughness: 0.20, metalness: 0.08, emissive: warmGlowHex, dayEmissive: warmGlowHex, dayEmissiveIntensity: 0.20, nightEmissive: warmGlowHex, nightEmissiveIntensity: 1.20 });
        mountSurfaceDecal('holo_price_face_r', priceBoard, priceDecalMat, [0.56 * S, 0.48 * S], { face: '+x', surfaceOffset: 0.006 * S, parent: animGroup });

        // Rear Pressurized Coolant Tank Pair + Manifold Tube (Back-3/4 Focal Detail)
        const tankGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.17 * S, 0.06 * S], [0.17 * S, 0.72 * S],
            [0.13 * S, 0.82 * S], [0.06 * S, 0.86 * S], [0, 0.86 * S]
        ], 14);
        const tankZ = rBackWallZ - 0.34 * S;
        for (const [ti, dx] of [[1, -0.22 * S], [2, 0.22 * S]]) {
            const tank = makeMesh(`rear_coolant_tank_${ti}`, tankGeo, ti === 1 ? matAwning : matMetal);
            tank.position.set(L.rightX + dx, L.deckTopY - 0.015 * S, tankZ);
            animGroup.add(tank);
        }
        tankGeo.dispose();

        const pipeCurve = [
            [L.rightX - 0.22 * S, L.deckTopY + 0.82 * S, tankZ],
            [L.rightX, L.deckTopY + 0.94 * S, tankZ],
            [L.rightX + 0.22 * S, L.deckTopY + 0.82 * S, tankZ]
        ];
        const manifoldPipe = makeMesh('rear_tank_manifold', makeTaperedTube(pipeCurve, 0.028 * S, 10, 8), matDarkMetal);
        animGroup.add(manifoldPipe);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.plinthD * 0.5 - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.leftX, L.gantryTopY, lRoofCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [L.leftX - 0.08 * S, counterSurfaceY, lCounterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('wall_mount', animGroup, [L.rightX, L.deckTopY + 0.56 * S, rCounterZ + rCounterD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_market_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leftStallGroup, { name: 'col_stall_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightStallGroup, { name: 'col_stall_right', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}