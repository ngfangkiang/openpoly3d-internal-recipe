// Asset: thatched_drink_bar | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'thatched_drink_bar',
    name: 'Thatched Drink Bar',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tiki', 'bar', 'thatched', 'tropical', 'beach', 'stall', 'drink', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_bamboo', options: ['sunset_bamboo', 'lagoon_coral', 'pineapple_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        hasStoolsAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunset Bamboo Bar', values: { colorway: 'sunset_bamboo', accentColor: '', barWidth: 3.6, hasStoolsAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Beach Stall', values: { colorway: 'sunset_bamboo', accentColor: '', barWidth: 3.0, hasStoolsAndSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Lagoon Tiki', values: { colorway: 'lagoon_coral', accentColor: '', barWidth: 4.4, hasStoolsAndSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Lounge', values: { colorway: 'pineapple_gold', accentColor: '#FF9E2C', barWidth: 3.8, hasStoolsAndSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Coral Kiosk', values: { colorway: 'lagoon_coral', accentColor: '#00E5FF', barWidth: 4.0, hasStoolsAndSign: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_palm_cluster', 'wooden_beach_lounger', 'tiki_torch_lantern', 'coconut_drink_pitcher'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_bamboo', 'lagoon_coral', 'pineapple_gold'], 'sunset_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barWidth = clamp(options.barWidth, 3.0, 4.4, 3.6);
    const hasStoolsAndSign = options.hasStoolsAndSign !== undefined ? Boolean(options.hasStoolsAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barWidth, hasStoolsAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunset_bamboo: {
            thatch: '#D9A75A', thatchTrim: '#B8833B', bamboo: '#B5894C',
            darkWood: '#6B4226', counterTop: '#8C522B', accent: '#E85D4A',
            cushion: '#2FA4A9', sand: '#E2C285', foliage: '#3E9B4F', glow: '#FF9E2C'
        },
        lagoon_coral: {
            thatch: '#DEC17B', thatchTrim: '#B5964E', bamboo: '#A68658',
            darkWood: '#5A3A24', counterTop: '#7E4D2C', accent: '#23A6B8',
            cushion: '#F06A5E', sand: '#E8CFA0', foliage: '#2E8E5A', glow: '#FFB74D'
        },
        pineapple_gold: {
            thatch: '#E3B448', thatchTrim: '#BD8C2E', bamboo: '#C29547',
            darkWood: '#633B1E', counterTop: '#854B24', accent: '#F29F05',
            cushion: '#D94E5A', sand: '#E5C68A', foliage: '#4AA346', glow: '#FFAE34'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_bamboo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (barWidth + 1.25) * S,
        plinthH: 0.20 * S,
        plinthD: 3.85 * S,
        deckW: (barWidth + 0.55) * S,
        deckH: 0.12 * S,
        deckD: 2.85 * S,
        postSpanX: (barWidth - 0.28) * S,
        postSpanZ: 2.18 * S,
        postH: 2.48 * S,
        rPost: 0.095 * S,
        counterW: (barWidth - 0.12) * S,
        counterH: 1.04 * S,
        counterD: 0.62 * S,
        counterZ: 0.56 * S,
        backBarW: (barWidth - 0.56) * S,
        backBarH: 0.96 * S,
        backBarD: 0.50 * S,
        backBarZ: -0.76 * S,
        roofW: (barWidth + 1.05) * S,
        roofD: 3.45 * S,
        pitchH: 1.28 * S,
        roofThick: 0.22 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.12) * S,
        hasStoolsAndSign
    });

    const deckTopY = L.plinthH + L.deckH;
    const roofBaseY = deckTopY + L.postH - 0.08 * S;

    const matSand = makeMat('mat_bar_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matThatch = makeMat('mat_bar_thatch', 'primary_surface', { color: pal.thatch, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket', weathering: 'subtle' });
    const matThatchTrim = makeMat('mat_bar_thatch_trim', 'secondary_trim', { color: pal.thatchTrim, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBamboo = makeMat('mat_bar_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matRattan = makeMat('mat_bar_rattan', 'wood_natural', { color: pal.bamboo, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket' });
    const matDarkWood = makeMat('mat_bar_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matCounterTop = makeMat('mat_bar_counter_top', 'wood_natural', { color: pal.counterTop, roughness: 0.42, metalness: 0.04, microKind: 'wood' });
    const matAccent = makeMat('mat_bar_accent', 'cloth_accent', { color: pal.accent, roughness: 0.46, metalness: 0.04 });
    const matCushion = makeMat('mat_bar_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold' });
    const matFoliage = makeMat('mat_bar_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.62, metalness: 0.02 });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matRope = makeMat('mat_bar_rope', 'cloth_accent', { color: '#C8A878', roughness: 0.84, metalness: 0.01, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', { color: '#B8ECFF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matDrinkRed = makeMat('mat_bar_drink_red', 'primary_surface', { color: '#FF4F6D', roughness: 0.16, metalness: 0.04 });
    const matDrinkGold = makeMat('mat_bar_drink_gold', 'primary_surface', { color: '#FFC93C', roughness: 0.18, metalness: 0.04 });
    const matDrinkTeal = makeMat('mat_bar_drink_teal', 'primary_surface', { color: '#2DD4BF', roughness: 0.16, metalness: 0.04 });
    const matGlow = makeMat('mat_bar_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_bamboo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_thatch) matByName.mat_bar_thatch.color.set(p.thatch);
        if (matByName.mat_bar_thatch_trim) matByName.mat_bar_thatch_trim.color.set(p.thatchTrim);
        if (matByName.mat_bar_bamboo) matByName.mat_bar_bamboo.color.set(p.bamboo);
        if (matByName.mat_bar_rattan) matByName.mat_bar_rattan.color.set(p.bamboo);
        if (matByName.mat_bar_dark_wood) matByName.mat_bar_dark_wood.color.set(p.darkWood);
        if (matByName.mat_bar_counter_top) matByName.mat_bar_counter_top.color.set(p.counterTop);
        if (matByName.mat_bar_accent) matByName.mat_bar_accent.color.set(p.accent);
        if (matByName.mat_bar_cushion) matByName.mat_bar_cushion.color.set(p.cushion);
        if (matByName.mat_bar_foliage) matByName.mat_bar_foliage.color.set(p.foliage);
        if (matByName.mat_bar_sand) matByName.mat_bar_sand.color.set(p.sand);
        if (matByName.mat_bar_lantern_glow) {
            matByName.mat_bar_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bar_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_bar_lantern_glow, g, 1.55);
        }
    });

    // 1. Plinth & Boardwalk Deck
    const sandPlinth = markNamedPart(makeMesh('bar_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35), matSand));
    sandPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(sandPlinth);

    const woodDeck = markNamedPart(makeMesh('bar_wood_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.45)), matDarkWood));
    woodDeck.position.set(0, L.plinthH + L.deckH * 0.5, -0.08 * S);
    animGroup.add(woodDeck);

    const frontStep = makeMesh('bar_front_step', makeRoundedBox(1.55 * S, 0.09 * S, 0.34 * S, 0.025 * S, 2, 2.45), matBamboo);
    frontStep.position.set(0, L.plinthH + 0.045 * S, L.deckD * 0.5 - 0.08 * S + 0.16 * S);
    animGroup.add(frontStep);

    // 2. Four Segmented Bamboo Corner Posts & Roof Tie-Beams
    const postProfile = [[0, 0], [L.rPost * 1.12, 0.02 * S]];
    const nodeSegs = 4;
    for (let i = 0; i < nodeSegs; i++) {
        const y0 = (i / nodeSegs) * L.postH;
        const y1 = ((i + 1) / nodeSegs) * L.postH;
        const yMid = (y0 + y1) * 0.5;
        postProfile.push([L.rPost * 0.94, yMid]);
        postProfile.push([L.rPost * 1.09, y1 - 0.03 * S]);
        postProfile.push([L.rPost * 1.15, y1]);
    }
    postProfile.push([0, L.postH]);
    const bambooPostGeo = makeLatheProfile(postProfile, 12);
    const lashingGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rPost * 1.32, -0.05 * S],
        [L.rPost * 1.36, 0], [L.rPost * 1.32, 0.05 * S], [0, 0.055 * S]
    ], 12);

    const halfPX = L.postSpanX * 0.5;
    const halfPZ = L.postSpanZ * 0.5;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * halfPX;
            const pz = sz * halfPZ - 0.08 * S;
            const post = markNamedPart(makeMesh(`bamboo_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bambooPostGeo, matBamboo));
            post.position.set(px, deckTopY - 0.03 * S, pz);
            animGroup.add(post);

            const lashTop = makeMesh(`post_lashing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lashingGeo, matRope);
            lashTop.position.set(px, roofBaseY - 0.10 * S, pz);
            animGroup.add(lashTop);
        }
    }
    bambooPostGeo.dispose();
    lashingGeo.dispose();

    const beamY = roofBaseY - 0.10 * S;
    const beamFrontZ = halfPZ - 0.08 * S;
    const beamBackZ = -halfPZ - 0.08 * S;
    const frontBeam = markNamedPart(makeMesh('bar_eave_beam_front', makeRoundedBox(L.postSpanX + 0.52 * S, 0.14 * S, 0.15 * S, 0.035 * S, 2, 2.45), matDarkWood));
    frontBeam.position.set(0, beamY, beamFrontZ);
    const backBeam = makeMesh('bar_eave_beam_back', makeRoundedBox(L.postSpanX + 0.52 * S, 0.14 * S, 0.15 * S, 0.035 * S, 2, 2.45), matDarkWood);
    backBeam.position.set(0, beamY, beamBackZ);
    animGroup.add(frontBeam, backBeam);

    for (const sx of [-1, 1]) {
        const sideBeam = makeMesh(`bar_eave_beam_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.13 * S, 0.13 * S, L.postSpanZ + 0.42 * S, 0.03 * S, 2, 2.45), matDarkWood);
        sideBeam.position.set(sx * halfPX, beamY + 0.02 * S, -0.08 * S);
        animGroup.add(sideBeam);

        makeStrutBetween(`knee_brace_f_${sx > 0 ? 'l' : 'r'}`, [sx * halfPX, beamY - 0.46 * S, beamFrontZ], [sx * (halfPX - 0.44 * S), beamY, beamFrontZ], 0.042 * S, matBamboo, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`knee_brace_b_${sx > 0 ? 'l' : 'r'}`, [sx * halfPX, beamY - 0.46 * S, beamBackZ], [sx * (halfPX - 0.44 * S), beamY, beamBackZ], 0.042 * S, matBamboo, { parent: animGroup, embed: 0.03 * S });
    }

    // 3. Main Front Bar Counter + Side Returns + Brass Footrail
    const counterBody = markNamedPart(makeMesh('bar_counter_body', makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.05 * S, 2, 2.4, 0.94), matRattan));
    counterBody.position.set(0, deckTopY + L.counterH * 0.5 - 0.02 * S, L.counterZ);
    animGroup.add(counterBody);

    const counterPlinth = makeMesh('bar_counter_kickplate', makeRoundedBox(L.counterW + 0.06 * S, 0.14 * S, L.counterD + 0.06 * S, 0.03 * S, 2, 2.45), matDarkWood);
    counterPlinth.position.set(0, deckTopY + 0.06 * S, L.counterZ);
    animGroup.add(counterPlinth);

    const counterTopY = deckTopY + L.counterH + 0.04 * S;
    const counterTop = markNamedPart(makeMesh('bar_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.34 * S, 0.11 * S, L.counterD + 0.28 * S, 0.035 * S, 2, 2.45)), matCounterTop));
    counterTop.position.set(0, counterTopY, L.counterZ + 0.04 * S);
    animGroup.add(counterTop);

    const slatCount = Math.max(7, Math.round(barWidth * 2.5));
    const slatGeo = makeRoundedBox(0.08 * S, L.counterH - 0.20 * S, 0.06 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i < slatCount; i++) {
        const u = (i / (slatCount - 1)) * 2 - 1;
        const slat = makeMesh(`counter_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matBamboo : matDarkWood);
        slat.position.set(u * (L.counterW * 0.44), deckTopY + L.counterH * 0.5 + 0.02 * S, L.counterZ + L.counterD * 0.5 + 0.015 * S);
        slat.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const railZ = L.counterZ + L.counterD * 0.5 + 0.16 * S;
    const railY = deckTopY + 0.22 * S;
    makeStrutBetween('bar_brass_footrail', [-L.counterW * 0.44, railY, railZ], [L.counterW * 0.44, railY, railZ], 0.026 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
    for (const bx of [-L.counterW * 0.40, 0, L.counterW * 0.40]) {
        makeStrutBetween(`footrail_bracket_${bx < 0 ? 'r' : bx > 0 ? 'l' : 'c'}`, [bx, railY, L.counterZ + L.counterD * 0.45], [bx, railY, railZ], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    }

    // Side return counters (left & right)
    for (const sx of [-1, 1]) {
        const retBody = makeMesh(`bar_return_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.46 * S, L.counterH - 0.02 * S, 0.88 * S, 0.04 * S, 2, 2.4), matRattan);
        retBody.position.set(sx * (L.counterW * 0.5 - 0.23 * S), deckTopY + L.counterH * 0.5 - 0.02 * S, L.counterZ - 0.58 * S);
        const retTop = makeMesh(`bar_return_top_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.58 * S, 0.09 * S, 0.94 * S, 0.03 * S, 2, 2.45), matCounterTop);
        retTop.position.set(sx * (L.counterW * 0.5 - 0.23 * S), counterTopY - 0.01 * S, L.counterZ - 0.58 * S);
        animGroup.add(retBody, retTop);
    }

    // 4. Back Bar Credenza, Recessed Bottle Shelf & Back Wall Detail
    const backCredenza = markNamedPart(makeMesh('bar_back_credenza', makeRecessedPanel(L.backBarW, L.backBarH, L.backBarD, 0.08 * S, 0.34 * S, 0.02 * S, { face: '+z' }), matDarkWood));
    backCredenza.position.set(0, deckTopY + L.backBarH * 0.5 - 0.02 * S, L.backBarZ);
    animGroup.add(backCredenza);

    const backTopY = deckTopY + L.backBarH + 0.03 * S;
    const backTop = makeMesh('bar_back_top', makeRoundedBox(L.backBarW + 0.14 * S, 0.08 * S, L.backBarD + 0.12 * S, 0.025 * S, 2, 2.45), matCounterTop);
    backTop.position.set(0, backTopY, L.backBarZ);
    animGroup.add(backTop);

    const upperShelfY = deckTopY + 1.62 * S;
    const backWallPanel = markNamedPart(makeMesh('bar_back_lattice', makeRoundedBox(L.backBarW + 0.16 * S, 1.36 * S, 0.10 * S, 0.03 * S, 2, 2.4), matRattan));
    backWallPanel.position.set(0, deckTopY + 1.62 * S, L.backBarZ - L.backBarD * 0.5 - 0.03 * S);
    animGroup.add(backWallPanel);

    const upperShelf = makeMesh('bar_upper_bottle_shelf', makeRoundedBox(L.backBarW - 0.10 * S, 0.07 * S, 0.32 * S, 0.02 * S, 2, 2.45), matBamboo);
    upperShelf.position.set(0, upperShelfY, L.backBarZ - 0.08 * S);
    animGroup.add(upperShelf);

    for (const sx of [-0.38, 0.38]) {
        makeStrutBetween(`shelf_bracket_${sx > 0 ? 'l' : 'r'}`, [sx * L.backBarW, upperShelfY - 0.24 * S, L.backBarZ - L.backBarD * 0.48], [sx * L.backBarW, upperShelfY - 0.02 * S, L.backBarZ + 0.04 * S], 0.022 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
    }

    const underShelfStrip = makeMesh('bar_shelf_glow_strip', makeRoundedBox(L.backBarW * 0.72, 0.03 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    underShelfStrip.position.set(0, upperShelfY - 0.05 * S, L.backBarZ - 0.12 * S);
    animGroup.add(underShelfStrip);

    // Back exterior framing & rum barrel for back_34 richness
    const backPlaque = makeMesh('bar_back_shutter_frame', makeRecessedPanel(1.18 * S, 0.74 * S, 0.09 * S, 0.08 * S, 0.05 * S, 0.015 * S, { face: '-z' }), matDarkWood);
    backPlaque.position.set(0, deckTopY + 1.60 * S, L.backBarZ - L.backBarD * 0.5 - 0.09 * S);
    animGroup.add(backPlaque);

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.20 * S, 0.01 * S], [0.25 * S, 0.28 * S],
        [0.24 * S, 0.42 * S], [0.20 * S, 0.56 * S], [0, 0.57 * S]
    ], 14);
    const barrelMesh = makeMesh('bar_back_rum_barrel', barrelGeo, matDarkWood);
    barrelMesh.position.set(-L.backBarW * 0.36, deckTopY - 0.01 * S, L.backBarZ - L.backBarD * 0.5 - 0.36 * S);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // 5. Layered Flared Thatched Roof (`ridgeAxis: 'x'`) + Gables + Finials
    const thatchMain = markNamedPart(makeMesh('bar_thatched_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matThatch));
    thatchMain.position.set(0, roofBaseY, -0.08 * S);
    animGroup.add(thatchMain);

    const thatchEaveSkirt = makeMesh('bar_thatch_eave_skirt', makeFlaredRoof(L.roofW + 0.18 * S, L.pitchH * 0.34, L.roofD + 0.20 * S, 0.14 * S, L.roofSag * 0.5, { ridgeAxis: 'x' }), matThatchTrim);
    thatchEaveSkirt.position.set(0, roofBaseY - 0.09 * S, -0.08 * S);
    animGroup.add(thatchEaveSkirt);

    const ridgeBeam = markNamedPart(makeMesh('bar_roof_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.26 * S, 0.20 * S, 0.22 * S, 0.05 * S, 2, 2.4)), matDarkWood));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.09 * S, -0.08 * S);
    animGroup.add(ridgeBeam);

    // Gable infills matched to evalFlaredRoofY(..., 'x')
    const gHalfD = L.postSpanZ * 0.52;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.postSpanX * 0.5, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`bar_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matRattan);
        gable.position.set(sgn * (halfPX - 0.02 * S), roofBaseY, -0.08 * S);
        animGroup.add(gable);

        // Crossed bamboo roof finials at each gable peak
        const gx = sgn * (L.roofW * 0.48);
        const gyPeak = roofBaseY + L.pitchH + 0.10 * S;
        makeStrutBetween(`roof_finial_a_${sgn > 0 ? 'l' : 'r'}`, [gx, gyPeak - 0.18 * S, -0.32 * S], [gx, gyPeak + 0.30 * S, 0.18 * S], 0.035 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`roof_finial_b_${sgn > 0 ? 'l' : 'r'}`, [gx, gyPeak - 0.18 * S, 0.16 * S], [gx, gyPeak + 0.30 * S, -0.34 * S], 0.035 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
    }
    gableGeo.dispose();

    // 6. Front Fascia Signboard + 512px Painted Tiki Bar Decal
    const fasciaBoard = markNamedPart(makeMesh('bar_fascia_signboard', bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.44 * S, 0.10 * S, 0.03 * S, 2, 2.45)), matDarkWood));
    fasciaBoard.position.set(0, roofBaseY - 0.08 * S, L.roofD * 0.5 - 0.16 * S);
    fasciaBoard.rotation.x = -0.10;
    animGroup.add(fasciaBoard);

    const fasciaDecalMat = makeCanvasDecal('mat_tiki_fascia_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.darkWood, primaryColor: '#FFD166', accentColor: pal.accent });
        ctx2d.fillStyle = 'rgba(42, 22, 10, 0.82)';
        ctx2d.fillRect(w * 0.08, h * 0.24, w * 0.84, h * 0.52);
        ctx2d.strokeStyle = '#FFD166';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.09, h * 0.26, w * 0.82, h * 0.48);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TIKI BAR', w * 0.5, h * 0.52, w * 0.76);
    }, { width: 512, height: 192, roughness: 0.44, metalness: 0.08 });
    mountSurfaceDecal('bar_fascia_logo', fasciaBoard, fasciaDecalMat, [1.72 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // Back menu decal on back shutter frame
    const menuDecalMat = makeCanvasDecal('mat_bar_menu_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#253238';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFE082';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ISLAND DRINKS', w * 0.5, 76, w * 0.84);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('COCONUT COOLER', w * 0.5, 148, w * 0.82);
        ctx2d.fillText('MANGO SUNRISE', w * 0.5, 204, w * 0.82);
        ctx2d.fillText('LAGOON PUNCH', w * 0.5, 260, w * 0.82);
    }, { width: 512, height: 320, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('bar_back_menu_board', backPlaque, menuDecalMat, [0.96 * S, 0.54 * S], { face: '-z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup });

    // 7. Hanging Woven Tiki Lanterns Along Front Eave (Zero Floating — Bridged by Ropes)
    const rLantern = 0.115 * S;
    const lanternGlobeGeo = makeLatheProfile([
        [0, -0.14 * S], [rLantern * 0.65, -0.12 * S], [rLantern, 0],
        [rLantern * 0.65, 0.12 * S], [0, 0.14 * S]
    ], 12);
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [rLantern * 0.78, 0], [rLantern * 0.52, 0.045 * S], [0, 0.055 * S]
    ], 12);

    const lanternXs = [-L.postSpanX * 0.34, 0, L.postSpanX * 0.34];
    const lanternZ = beamFrontZ + 0.14 * S;
    const lanternY = beamY - 0.34 * S;
    for (const [li, lx] of lanternXs.entries()) {
        const yDrop = li === 1 ? lanternY - 0.04 * S : lanternY;
        makeStrutBetween(`lantern_cord_${li + 1}`, [lx, beamY, beamFrontZ + 0.06 * S], [lx, yDrop + 0.15 * S, lanternZ], 0.012 * S, matRope, { parent: animGroup, embed: 0.02 * S });
        const globe = markNamedPart(makeMesh(`bar_lantern_globe_${li + 1}`, lanternGlobeGeo, matGlow, false));
        globe.position.set(lx, yDrop, lanternZ);
        const capTop = makeMesh(`bar_lantern_cap_t_${li + 1}`, lanternCapGeo, matBrass);
        capTop.position.set(lx, yDrop + 0.12 * S, lanternZ);
        const capBot = makeMesh(`bar_lantern_cap_b_${li + 1}`, lanternCapGeo, matBrass);
        capBot.position.set(lx, yDrop - 0.12 * S, lanternZ);
        capBot.rotation.x = Math.PI;
        animGroup.add(globe, capTop, capBot);
    }
    lanternGlobeGeo.dispose();
    lanternCapGeo.dispose();

    // 8. Countertop Tropical Drinks, Fruit Bowl & Back-Shelf Bottles
    const cupY = counterTopY + 0.055 * S;
    const coconutGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0.01 * S], [0.095 * S, 0.08 * S],
        [0.088 * S, 0.15 * S], [0.068 * S, 0.17 * S], [0, 0.16 * S]
    ], 12);
    const cocoCup = markNamedPart(makeMesh('bar_coconut_drink', coconutGeo, matDarkWood));
    cocoCup.position.set(-0.68 * S, cupY - 0.008 * S, L.counterZ + 0.08 * S);
    animGroup.add(cocoCup);
    makeStrutBetween('coconut_straw', [-0.68 * S, cupY + 0.13 * S, L.counterZ + 0.08 * S], [-0.62 * S, cupY + 0.28 * S, L.counterZ + 0.12 * S], 0.011 * S, matAccent, { parent: animGroup, embed: 0.02 * S });
    coconutGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0.005 * S], [0.022 * S, 0.045 * S],
        [0.068 * S, 0.11 * S], [0.056 * S, 0.18 * S], [0.072 * S, 0.25 * S], [0, 0.24 * S]
    ], 12);
    const liquidGeo = makeLatheProfile([
        [0, 0.055 * S], [0.056 * S, 0.11 * S], [0.046 * S, 0.17 * S],
        [0.058 * S, 0.21 * S], [0, 0.21 * S]
    ], 12);
    for (const [di, dx, dz, dMat] of [
        [1, 0.42 * S, L.counterZ + 0.10 * S, matDrinkRed],
        [2, 0.72 * S, L.counterZ + 0.02 * S, matDrinkTeal]
    ]) {
        const glass = makeMesh(`bar_cocktail_glass_${di}`, glassGeo, matGlass, false);
        glass.position.set(dx, cupY - 0.006 * S, dz);
        const liq = makeMesh(`bar_cocktail_liquid_${di}`, liquidGeo, dMat);
        liq.position.set(dx, cupY - 0.006 * S, dz);
        animGroup.add(glass, liq);
    }
    glassGeo.dispose();
    liquidGeo.dispose();

    // Pineapple pitcher + fruit bowl
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.01 * S], [0.18 * S, 0.09 * S], [0.16 * S, 0.10 * S], [0, 0.06 * S]
    ], 14);
    const fruitBowl = makeMesh('bar_fruit_bowl', bowlGeo, matBamboo);
    fruitBowl.position.set(-1.12 * S, cupY - 0.008 * S, L.counterZ - 0.04 * S);
    animGroup.add(fruitBowl);
    bowlGeo.dispose();

    const fruitGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.08 });
    for (const [fi, fx, fz, fMat] of [
        [1, -1.16 * S, L.counterZ - 0.02 * S, matDrinkGold],
        [2, -1.07 * S, L.counterZ - 0.06 * S, matAccent],
        [3, -1.12 * S, L.counterZ - 0.08 * S, matFoliage]
    ]) {
        const fruit = makeMesh(`bar_fruit_${fi}`, fruitGeo, fMat);
        fruit.position.set(fx, cupY + 0.08 * S, fz);
        animGroup.add(fruit);
    }
    fruitGeo.dispose();

    // Back shelf bottles
    const rBottle = 0.048 * S;
    const bottleGeo = makeLatheProfile([
        [0, 0], [rBottle, 0.01 * S], [rBottle, 0.18 * S],
        [rBottle * 0.42, 0.25 * S], [rBottle * 0.40, 0.33 * S], [0, 0.34 * S]
    ], 10);
    const bottleMats = [matDrinkGold, matDrinkRed, matDrinkTeal, matAccent, matFoliage];
    for (let bi = 0; bi < 5; bi++) {
        const bx = ((bi - 2) / 2.2) * (L.backBarW * 0.38);
        const bottle = makeMesh(`bar_shelf_bottle_${bi + 1}`, bottleGeo, bottleMats[bi % bottleMats.length]);
        bottle.position.set(bx, upperShelfY + 0.03 * S, L.backBarZ - 0.08 * S);
        bottle.scale.y = 0.88 + (bi % 3) * 0.12;
        animGroup.add(bottle);
    }
    bottleGeo.dispose();

    // 9. Hero Asymmetry: Left Tropical Planter + Right Leaning Surfboard
    const planterX = -(L.plinthW * 0.5 - 0.36 * S);
    const planterZ = L.counterZ - 0.10 * S;
    const planterPot = markNamedPart(makeMesh('bar_tropical_planter', makeRoundedBox(0.52 * S, 0.42 * S, 0.52 * S, 0.05 * S, 2, 2.35, 1.12), matDarkWood));
    planterPot.position.set(planterX, L.plinthH + 0.20 * S, planterZ);
    animGroup.add(planterPot);

    const bushGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15 });
    const bushMain = makeMesh('bar_planter_foliage_a', bushGeo, matFoliage);
    bushMain.position.set(planterX, L.plinthH + 0.50 * S, planterZ);
    const bushTop = makeMesh('bar_planter_foliage_b', bushGeo, matFoliage);
    bushTop.position.set(planterX + 0.08 * S, L.plinthH + 0.66 * S, planterZ + 0.06 * S);
    bushTop.scale.set(0.72, 0.72, 0.72);
    animGroup.add(bushMain, bushTop);
    bushGeo.dispose();

    const surfPts = [
        [0, 0], [0.16 * S, 0.12 * S], [0.24 * S, 0.62 * S],
        [0.22 * S, 1.24 * S], [0.11 * S, 1.66 * S], [0, 1.82 * S],
        [-0.11 * S, 1.66 * S], [-0.22 * S, 1.24 * S], [-0.24 * S, 0.62 * S], [-0.16 * S, 0.12 * S]
    ];
    const surfboard = markNamedPart(makeMesh('bar_leaning_surfboard', makeBeveledExtrude(surfPts, 0.065 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S }), matAccent));
    surfboard.position.set(halfPX + 0.18 * S, deckTopY - 0.02 * S, -0.08 * S);
    surfboard.rotation.set(0.06, Math.PI * 0.46, 0.16);
    animGroup.add(surfboard);

    // 10. Structural Knob: Bamboo Bar Stools + Hanging Cocktail Sign
    if (L.hasStoolsAndSign) {
        const rStool = 0.19 * S;
        const stoolH = 0.72 * S;
        const stoolZ = L.counterZ + L.counterD * 0.5 + 0.44 * S;
        const seatGeo = makeLatheProfile([
            [0, 0], [rStool * 0.92, 0.005 * S], [rStool, 0.045 * S],
            [rStool * 0.94, 0.095 * S], [0, 0.105 * S]
        ], 14);
        const cushionGeo = makeLatheProfile([
            [0, 0], [rStool * 0.84, 0.005 * S], [rStool * 0.86, 0.04 * S],
            [rStool * 0.72, 0.065 * S], [0, 0.07 * S]
        ], 14);

        const stoolXs = [-L.counterW * 0.30, 0, L.counterW * 0.30];
        for (const [si, sx] of stoolXs.entries()) {
            const seat = markNamedPart(makeMesh(`bar_stool_seat_${si + 1}`, seatGeo, matBamboo));
            seat.position.set(sx, deckTopY + stoolH - 0.08 * S, stoolZ);
            const cush = makeMesh(`bar_stool_cushion_${si + 1}`, cushionGeo, matCushion);
            cush.position.set(sx, deckTopY + stoolH + 0.015 * S, stoolZ);
            animGroup.add(seat, cush);

            for (let li = 0; li < 4; li++) {
                const ang = (li * Math.PI * 0.5) + Math.PI * 0.25;
                const topX = sx + Math.cos(ang) * rStool * 0.56;
                const topZ = stoolZ + Math.sin(ang) * rStool * 0.56;
                const botX = sx + Math.cos(ang) * rStool * 0.86;
                const botZ = stoolZ + Math.sin(ang) * rStool * 0.86;
                makeStrutBetween(`stool_${si + 1}_leg_${li + 1}`, [botX, deckTopY - 0.015 * S, botZ], [topX, deckTopY + stoolH - 0.05 * S, topZ], 0.022 * S, matBamboo, { parent: animGroup, embed: 0.015 * S });
            }
            makeStrutBetween(`stool_${si + 1}_rung_x`, [sx - rStool * 0.62, deckTopY + 0.24 * S, stoolZ], [sx + rStool * 0.62, deckTopY + 0.24 * S, stoolZ], 0.016 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`stool_${si + 1}_rung_z`, [sx, deckTopY + 0.24 * S, stoolZ - rStool * 0.62], [sx, deckTopY + 0.24 * S, stoolZ + rStool * 0.62], 0.016 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
        }
        seatGeo.dispose();
        cushionGeo.dispose();

        // Hanging side cocktail sign on right front bamboo post
        const signArmY = beamY - 0.16 * S;
        const signArmEndX = halfPX + 0.68 * S;
        makeStrutBetween('sign_bamboo_arm', [halfPX, signArmY, beamFrontZ], [signArmEndX, signArmY, beamFrontZ], 0.032 * S, matBamboo, { parent: animGroup, embed: 0.03 * S });
        const sideSign = markNamedPart(makeMesh('bar_hanging_sign', makeRoundedBox(0.56 * S, 0.42 * S, 0.08 * S, 0.025 * S, 2, 2.45), matDarkWood));
        sideSign.position.set(halfPX + 0.38 * S, signArmY - 0.36 * S, beamFrontZ);
        animGroup.add(sideSign);
        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`sign_rope_${dx > 0 ? 'l' : 'r'}`, [halfPX + 0.38 * S + dx, signArmY, beamFrontZ], [halfPX + 0.38 * S + dx, signArmY - 0.17 * S, beamFrontZ], 0.012 * S, matRope, { parent: animGroup, embed: 0.02 * S });
        }

        const signIconMat = makeCanvasDecal('mat_bar_sign_icon', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.accent;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('COLD', w * 0.5, h * 0.36, w * 0.80);
            ctx2d.fillText('DRINKS', w * 0.5, h * 0.68, w * 0.80);
        }, { width: 256, height: 192, roughness: 0.46, metalness: 0.04 });
        mountSurfaceDecal('bar_hanging_sign_front', sideSign, signIconMat, [0.46 * S, 0.32 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('bar_hanging_sign_back', sideSign, signIconMat, [0.46 * S, 0.32 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // 11. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, L.deckD * 0.5 + 0.24 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.20 * S, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cup_slot', animGroup, [0, cupY, L.counterZ + 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([sandPlinth, woodDeck, counterBody, backCredenza], { name: 'col_bar_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_bar_roof',
        type: 'box',
        parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.52, -0.08 * S],
        halfExtents: [L.roofW * 0.5, L.pitchH * 0.56, L.roofD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}