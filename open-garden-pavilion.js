// Asset: open_garden_pavilion | Pack: nature | OpenPoly3D V1.0 Recipe
// Open-air vinyl-chibi garden pavilion with stepped stone plinth, flared timber eaves,
// built-in benches, tea table centerpiece, hanging paper lantern, and stone water basin.

export const meta = {
    id: 'open_garden_pavilion',
    name: 'Open Garden Pavilion',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'open_shelter', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['pavilion', 'gazebo', 'garden', 'park', 'nature', 'shelter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_slate', options: ['cedar_slate', 'vermilion_jade', 'ivory_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pavilionSpan: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'double_tier', options: ['single_flared', 'double_tier'] },
        hasLanternAndGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Slate Pavilion', values: { colorway: 'cedar_slate', accentColor: '', pavilionSpan: 4.4, roofStyle: 'double_tier', hasLanternAndGarden: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Garden Gazebo', values: { colorway: 'ivory_sage', accentColor: '', pavilionSpan: 3.6, roofStyle: 'single_flared', hasLanternAndGarden: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vermilion Pavilion', values: { colorway: 'vermilion_jade', accentColor: '', pavilionSpan: 5.2, roofStyle: 'double_tier', hasLanternAndGarden: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Night Pavilion', values: { colorway: 'vermilion_jade', accentColor: '#FF9E2C', pavilionSpan: 4.8, roofStyle: 'double_tier', hasLanternAndGarden: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Eave Tea Gazebo', values: { colorway: 'ivory_sage', accentColor: '#FFBE42', pavilionSpan: 4.4, roofStyle: 'single_flared', hasLanternAndGarden: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_garden_lantern', 'arched_garden_bridge', 'koi_pond_rockery', 'ornamental_cherry_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_slate', 'vermilion_jade', 'ivory_sage'], 'cedar_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pavilionSpan = clamp(options.pavilionSpan, 3.6, 5.2, 4.4);
    const roofStyle = pick(options.roofStyle, ['single_flared', 'double_tier'], 'double_tier');
    const hasLanternAndGarden = options.hasLanternAndGarden !== undefined ? Boolean(options.hasLanternAndGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pavilionSpan, roofStyle, hasLanternAndGarden, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_slate: {
            timber: '#8C5832', deckWood: '#A87448', stone: '#7C8490', stoneTrim: '#98A0AC',
            roof: '#3B4F66', blossom: '#F59BB0', glow: '#FF9E2C', motifBg: '#5C3820'
        },
        vermilion_jade: {
            timber: '#B53832', deckWood: '#7A4F2C', stone: '#7D8288', stoneTrim: '#A4A9B0',
            roof: '#2E6B5E', blossom: '#FFD166', glow: '#FF9E2C', motifBg: '#7E2420'
        },
        ivory_sage: {
            timber: '#EFE6D5', deckWood: '#B98D60', stone: '#868C94', stoneTrim: '#B2B8BF',
            roof: '#4D785B', blossom: '#F4A6B8', glow: '#FFBE42', motifBg: '#3D5E48'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const deckH = 0.18 * S;
    const deckTopY = plinthH + deckH - 0.02 * S;
    const colH = 2.52 * S;
    const roofBaseY = deckTopY + colH - 0.06 * S;
    const pitchH = (roofStyle === 'double_tier' ? 1.18 : 1.52) * S;

    const L = strictLayout({
        S,
        plinthW: (pavilionSpan + 1.24) * S,
        plinthD: (pavilionSpan + 1.24) * S,
        plinthH,
        deckW: (pavilionSpan + 0.34) * S,
        deckD: (pavilionSpan + 0.34) * S,
        deckH,
        deckTopY,
        postHalf: pavilionSpan * 0.43 * S,
        colW: 0.24 * S,
        colH,
        colBaseW: 0.36 * S,
        colBaseH: 0.20 * S,
        railH: 0.78 * S,
        entryHalfW: 0.78 * S,
        roofBaseY,
        roofW: (pavilionSpan + 1.22) * S,
        roofD: (pavilionSpan + 1.22) * S,
        pitchH,
        roofThick: 0.15 * S,
        roofSag: Math.max(0.12, roleProfile.roofSag || 0.13) * S,
        upperDrumW: pavilionSpan * 0.50 * S,
        upperDrumH: 0.54 * S,
        upperRoofW: pavilionSpan * 0.78 * S,
        upperRoofD: pavilionSpan * 0.78 * S,
        upperPitchH: 0.96 * S,
        isDoubleTier: roofStyle === 'double_tier' ? 1 : 0,
        hasGardenProps: hasLanternAndGarden ? 1 : 0
    });

    const matStone = makeMat('mat_pav_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matStoneTrim = makeMat('mat_pav_stone_trim', 'secondary_trim', { color: pal.stoneTrim, roughness: 0.84, metalness: 0.03 });
    const matTimber = makeMat('mat_pav_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matDeck = makeMat('mat_pav_deck', 'wood_natural', { color: pal.deckWood, roughness: 0.76, metalness: 0.02 });
    const matRoof = makeMat('mat_pav_roof', 'primary_surface', { color: pal.roof, roughness: 0.54, metalness: 0.08, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_pav_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_pav_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matFoliage = makeMat('mat_pav_foliage', 'primary_surface', { color: '#4E9E46', roughness: 0.82, metalness: 0.02 });
    const matBlossom = makeMat('mat_pav_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.62, metalness: 0.02 });
    const matCeramic = makeMat('mat_pav_ceramic', 'secondary_trim', { color: '#F5EFE4', roughness: 0.34, metalness: 0.04 });
    const matWater = makeMat('mat_pav_water', 'glass_clear', { color: '#3A8CA8', roughness: 0.12, metalness: 0.14 });
    const matGlow = makeMat('mat_pav_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pav_timber) matByName.mat_pav_timber.color.set(p.timber);
        if (matByName.mat_pav_deck) matByName.mat_pav_deck.color.set(p.deckWood);
        if (matByName.mat_pav_stone) matByName.mat_pav_stone.color.set(p.stone);
        if (matByName.mat_pav_stone_trim) matByName.mat_pav_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_pav_roof) matByName.mat_pav_roof.color.set(p.roof);
        if (matByName.mat_pav_blossom) matByName.mat_pav_blossom.color.set(p.blossom);
        if (matByName.mat_pav_lantern_glow) {
            matByName.mat_pav_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pav_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_pav_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Plinth, Timber Deck & Front Entry Steps
    const plinth = markNamedPart(makeMesh('pavilion_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('pavilion_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.5), matDeck));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(deck);

    const stepLower = makeMesh('pavilion_step_lower', makeRoundedBox(1.56 * S, 0.13 * S, 0.42 * S, 0.03 * S, 2, 2.5), matStoneTrim);
    stepLower.position.set(0, L.plinthH + 0.05 * S, L.deckD * 0.5 + 0.22 * S);
    const stepUpper = makeMesh('pavilion_step_upper', makeRoundedBox(1.42 * S, 0.14 * S, 0.28 * S, 0.03 * S, 2, 2.5), matStoneTrim);
    stepUpper.position.set(0, L.deckTopY - 0.07 * S, L.deckD * 0.5 + 0.06 * S);
    animGroup.add(stepLower, stepUpper);

    // 2. Corner Columns, Stone Bases & Brass Collars
    const colBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colBaseW, L.colBaseH, L.colBaseW, 0.04 * S, 2, 2.5, 0.88));
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colW, 0.05 * S, 2, 2.4, 0.94));
    const collarGeo = makeRoundedBox(L.colW + 0.05 * S, 0.09 * S, L.colW + 0.05 * S, 0.02 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.postHalf;
            const cz = sz * L.postHalf;

            const cb = makeMesh(`pav_col_base_${tag}`, colBaseGeo, matStoneTrim);
            cb.position.set(cx, L.deckTopY + L.colBaseH * 0.5 - 0.02 * S, cz);
            const col = markNamedPart(makeMesh(`pav_column_${tag}`, colGeo, matTimber));
            col.position.set(cx, L.deckTopY + L.colH * 0.5 - 0.02 * S, cz);
            const collar = makeMesh(`pav_col_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(cx, L.deckTopY + L.colH - 0.28 * S, cz);
            animGroup.add(cb, col, collar);
        }
    }
    colBaseGeo.dispose(); colGeo.dispose(); collarGeo.dispose();

    // 3. Upper Tie Beams & Knee Braces (X and Z beams offset in Y & thickness to avoid coplanar overlap)
    const beamSpan = L.postHalf * 2 - L.colW * 0.5;
    const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamSpan, 0.22 * S, 0.20 * S, 0.03 * S, 2, 2.5));
    const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, beamSpan, 0.03 * S, 2, 2.5));
    const beamY = L.roofBaseY - 0.10 * S;
    for (const sz of [-1, 1]) {
        const bx = makeMesh(`pav_tie_beam_${sz > 0 ? 'f' : 'b'}`, beamXGeo, matTimber);
        bx.position.set(0, beamY, sz * L.postHalf);
        animGroup.add(bx);
    }
    for (const sx of [-1, 1]) {
        const bz = makeMesh(`pav_tie_beam_${sx > 0 ? 'l' : 'r'}`, beamZGeo, matTimber);
        bz.position.set(sx * L.postHalf, beamY - 0.015 * S, 0);
        animGroup.add(bz);
    }
    beamXGeo.dispose(); beamZGeo.dispose();

    const braceDrop = 0.52 * S;
    const braceReach = 0.54 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.postHalf;
            const cz = sz * L.postHalf;
            makeStrutBetween(
                `pav_brace_x_${tag}`,
                [cx, beamY - braceDrop, cz],
                [cx - sx * braceReach, beamY - 0.04 * S, cz],
                0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
            makeStrutBetween(
                `pav_brace_z_${tag}`,
                [cx, beamY - braceDrop, cz],
                [cx, beamY - 0.05 * S, cz - sz * braceReach],
                0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    // 4. Open Balustrade Railings & Built-in Timber Benches
    const balusterGeo = makeRoundedBox(0.065 * S, L.railH - 0.08 * S, 0.065 * S, 0.014 * S, 1, 2.5);
    const buildRailSpan = (idPrefix, isAlongX, fixedCoord, startCoord, endCoord, balCount) => {
        const spanLen = Math.abs(endCoord - startCoord);
        const midCoord = (startCoord + endCoord) * 0.5;
        const topGeo = makeRoundedBox(isAlongX ? spanLen : 0.12 * S, 0.09 * S, isAlongX ? 0.12 * S : spanLen, 0.02 * S, 2, 2.5);
        const botGeo = makeRoundedBox(isAlongX ? spanLen : 0.09 * S, 0.08 * S, isAlongX ? 0.09 * S : spanLen, 0.018 * S, 1, 2.5);
        const topRail = makeMesh(`${idPrefix}_top`, topGeo, matTimber);
        const botRail = makeMesh(`${idPrefix}_bot`, botGeo, matTimber);
        if (isAlongX) {
            topRail.position.set(midCoord, L.deckTopY + L.railH, fixedCoord);
            botRail.position.set(midCoord, L.deckTopY + 0.15 * S, fixedCoord);
        } else {
            topRail.position.set(fixedCoord, L.deckTopY + L.railH, midCoord);
            botRail.position.set(fixedCoord, L.deckTopY + 0.15 * S, midCoord);
        }
        animGroup.add(topRail, botRail);
        topGeo.dispose(); botGeo.dispose();

        for (let i = 1; i <= balCount; i++) {
            const t = i / (balCount + 1);
            const c = startCoord + (endCoord - startCoord) * t;
            const b = makeMesh(`${idPrefix}_bal_${i}`, balusterGeo, matTimber);
            b.position.set(
                isAlongX ? c : fixedCoord,
                L.deckTopY + (L.railH + 0.04 * S) * 0.5,
                isAlongX ? fixedCoord : c
            );
            animGroup.add(b);
        }
    };

    const innerSpan = L.postHalf - L.colW * 0.45;
    buildRailSpan('pav_rail_back', true, -L.postHalf, -innerSpan, innerSpan, 6);
    buildRailSpan('pav_rail_left', false, L.postHalf, -innerSpan, innerSpan, 6);
    buildRailSpan('pav_rail_right', false, -L.postHalf, -innerSpan, innerSpan, 6);
    if (innerSpan - L.entryHalfW > 0.35 * S) {
        const entryPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.railH + 0.14 * S, 0.14 * S, 0.025 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const pEnd = sx * L.entryHalfW;
            const pStart = sx * innerSpan;
            buildRailSpan(`pav_rail_front_${sx > 0 ? 'l' : 'r'}`, true, L.postHalf, Math.min(pStart, pEnd), Math.max(pStart, pEnd), 2);
            const ep = makeMesh(`pav_entry_newel_${sx > 0 ? 'l' : 'r'}`, entryPostGeo, matTimber);
            ep.position.set(pEnd, L.deckTopY + (L.railH + 0.14 * S) * 0.5 - 0.02 * S, L.postHalf);
            animGroup.add(ep);
        }
        entryPostGeo.dispose();
    }
    balusterGeo.dispose();

    // Built-in Benches (Back and Left interior)
    const benchH = 0.44 * S;
    const benchD = 0.46 * S;
    const benchLen = L.postHalf * 1.48;
    const benchLegGeo = makeRoundedBox(0.10 * S, benchH - 0.04 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    const backBench = markNamedPart(makeMesh('pav_bench_back', makeRoundedBox(benchLen, 0.08 * S, benchD, 0.02 * S, 2, 2.5), matDeck));
    backBench.position.set(0, L.deckTopY + benchH, -L.postHalf + benchD * 0.5 + 0.12 * S);
    animGroup.add(backBench);
    for (const sx of [-1, 1]) {
        const leg = makeMesh(`pav_bench_back_leg_${sx > 0 ? 'l' : 'r'}`, benchLegGeo, matTimber);
        leg.position.set(sx * (benchLen * 0.38), L.deckTopY + (benchH - 0.04 * S) * 0.5 - 0.02 * S, -L.postHalf + benchD * 0.5 + 0.12 * S);
        animGroup.add(leg);
    }
    const sideBenchLen = L.postHalf * 1.15;
    const leftBench = makeMesh('pav_bench_left', makeRoundedBox(benchD, 0.08 * S, sideBenchLen, 0.02 * S, 2, 2.5), matDeck);
    leftBench.position.set(L.postHalf - benchD * 0.5 - 0.12 * S, L.deckTopY + benchH, 0.16 * S);
    animGroup.add(leftBench);
    const sideLegGeo = makeRoundedBox(0.34 * S, benchH - 0.04 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const leg = makeMesh(`pav_bench_left_leg_${sz > 0 ? 'f' : 'b'}`, sideLegGeo, matTimber);
        leg.position.set(L.postHalf - benchD * 0.5 - 0.12 * S, L.deckTopY + (benchH - 0.04 * S) * 0.5 - 0.02 * S, 0.16 * S + sz * (sideBenchLen * 0.36));
        animGroup.add(leg);
    }
    benchLegGeo.dispose(); sideLegGeo.dispose();

    // 5. Lower Flared Roof, Gable Infill & Ridge
    const roofColliderNodes = [];
    const roofLower = markNamedPart(makeMesh('pavilion_roof_lower', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofLower.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofLower);
    roofColliderNodes.push(roofLower);

    const gHalfD = L.postHalf * 0.98;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.postHalf * 0.96, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`pav_gable_lower_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
        g.position.set(sgn * (L.postHalf - 0.02 * S), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const lowerRidgeY = L.roofBaseY + L.pitchH + 0.06 * S;
    const ridgeLower = makeMesh('pav_ridge_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.96, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeLower.position.set(0, lowerRidgeY, 0);
    animGroup.add(ridgeLower);
    const capGeo = makeRoundedBox(0.18 * S, 0.28 * S, 0.26 * S, 0.04 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`pav_ridge_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(sgn * (L.roofW * 0.48), lowerRidgeY + 0.06 * S, 0);
        cap.rotation.z = -sgn * 0.22;
        animGroup.add(cap);
    }
    capGeo.dispose();

    // 6. Optional Double-Tier Clerestory & Upper Flared Roof + Finial
    let finialBaseY = lowerRidgeY + 0.08 * S;
    if (L.isDoubleTier) {
        const drumBaseY = L.roofBaseY + L.pitchH - 0.16 * S;
        const upperDrum = markNamedPart(makeMesh('pavilion_upper_drum', makeRoundedBox(L.upperDrumW, L.upperDrumH, L.upperDrumW * 0.88, 0.05 * S, 2, 2.5, 0.94), matTimber));
        upperDrum.position.set(0, drumBaseY + L.upperDrumH * 0.5, 0);
        animGroup.add(upperDrum);

        const clerestoryFrameGeo = makeRecessedPanel(L.upperDrumW * 0.56, L.upperDrumH * 0.54, 0.14 * S, 0.05 * S, 0.08 * S, 0.015 * S);
        const clerestoryGlowGeo = makeRoundedBox(L.upperDrumW * 0.42, L.upperDrumH * 0.36, 0.04 * S, 0.01 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const cf = makeMesh(`pav_clerestory_frame_${sz > 0 ? 'f' : 'b'}`, clerestoryFrameGeo, matTimber);
            cf.position.set(0, drumBaseY + L.upperDrumH * 0.52, sz * (L.upperDrumW * 0.44 + 0.02 * S));
            cf.rotation.y = sz > 0 ? 0 : Math.PI;
            const cg = makeMesh(`pav_clerestory_glow_${sz > 0 ? 'f' : 'b'}`, clerestoryGlowGeo, matGlow, false);
            cg.position.set(0, drumBaseY + L.upperDrumH * 0.52, sz * (L.upperDrumW * 0.44 + 0.03 * S));
            animGroup.add(cf, cg);
        }
        clerestoryFrameGeo.dispose(); clerestoryGlowGeo.dispose();

        const upperRoofBaseY = drumBaseY + L.upperDrumH - 0.04 * S;
        const roofUpper = markNamedPart(makeMesh('pavilion_roof_upper', makeFlaredRoof(L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofThick * 0.88, L.roofSag * 0.92, { ridgeAxis: 'x' }), matRoof));
        roofUpper.position.set(0, upperRoofBaseY, 0);
        animGroup.add(roofUpper);
        roofColliderNodes.push(roofUpper);

        const ugHalfD = L.upperDrumW * 0.42;
        const uGablePts = [[-ugHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -ugHalfD + (k / 6) * ugHalfD * 2;
            const gy = evalFlaredRoofY(L.upperDrumW * 0.48, gz, L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofSag * 0.92, 'x') + 0.03 * S;
            uGablePts.push([gz, gy]);
        }
        uGablePts.push([ugHalfD, -0.02 * S]);
        const uGableGeo = makeBeveledExtrude(uGablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const ug = makeMesh(`pav_gable_upper_${sgn > 0 ? 'l' : 'r'}`, uGableGeo, matTimber);
            ug.position.set(sgn * (L.upperDrumW * 0.46), upperRoofBaseY, 0);
            animGroup.add(ug);
        }
        uGableGeo.dispose();

        const upperRidgeY = upperRoofBaseY + L.upperPitchH + 0.05 * S;
        const ridgeUpper = makeMesh('pav_ridge_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.upperRoofW * 0.92, 0.16 * S, 0.18 * S, 0.035 * S, 2, 2.5)), matTimber);
        ridgeUpper.position.set(0, upperRidgeY, 0);
        animGroup.add(ridgeUpper);
        finialBaseY = upperRidgeY + 0.06 * S;
    }

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.16 * S, 0.08 * S],
        [0.09 * S, 0.15 * S],
        [0.15 * S, 0.28 * S],
        [0.11 * S, 0.38 * S],
        [0.05 * S, 0.48 * S],
        [0.08 * S, 0.56 * S],
        [0.025 * S, 0.68 * S],
        [0, 0.72 * S]
    ], 16);
    const finial = markNamedPart(makeMesh('pavilion_finial', finialGeo, matBrass));
    finial.position.set(0, finialBaseY - 0.02 * S, 0);
    animGroup.add(finial);

    // 7. Front Carved Lintel Plaque + 512px Civilization Motif Decal
    const lintelPlaque = markNamedPart(makeMesh('pavilion_lintel_plaque', makeRoundedBox(1.24 * S, 0.36 * S, 0.10 * S, 0.025 * S, 2, 2.5), matTimber));
    lintelPlaque.position.set(0, beamY - 0.04 * S, L.postHalf + 0.12 * S);
    animGroup.add(lintelPlaque);

    const motifMat = makeCanvasDecal('mat_pav_lintel_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.motifBg, primaryColor: '#E6B84C', accentColor: pal.roof
        });
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('pavilion_lintel_motif', lintelPlaque, motifMat, [1.06 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 8. Interior Tea Table & Hero Asymmetric Lantern + Stone Garden Accents
    let tableTopY = L.deckTopY;
    if (L.hasGardenProps) {
        const tblH = 0.54 * S;
        const tblW = 1.04 * S;
        const tblD = 0.74 * S;
        const tableTop = markNamedPart(makeMesh('pav_tea_table_top', makeRoundedBox(tblW, 0.08 * S, tblD, 0.025 * S, 2, 2.45), matTimber));
        tableTop.position.set(-0.18 * S, L.deckTopY + tblH, -0.06 * S);
        animGroup.add(tableTop);
        tableTopY = L.deckTopY + tblH + 0.04 * S;

        const tLegGeo = makeRoundedBox(0.08 * S, tblH - 0.02 * S, 0.08 * S, 0.018 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tl = makeMesh(`pav_table_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tLegGeo, matTimber);
                tl.position.set(-0.18 * S + sx * (tblW * 0.38), L.deckTopY + (tblH - 0.02 * S) * 0.5 - 0.015 * S, -0.06 * S + sz * (tblD * 0.34));
                animGroup.add(tl);
            }
        }
        tLegGeo.dispose();

        const potGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.13 * S, 0.07 * S], [0.11 * S, 0.15 * S],
            [0.06 * S, 0.18 * S], [0.075 * S, 0.21 * S], [0.025 * S, 0.24 * S], [0, 0.25 * S]
        ], 14);
        const teapot = makeMesh('pav_teapot', potGeo, matCeramic);
        teapot.position.set(-0.24 * S, tableTopY - 0.008 * S, -0.08 * S);
        animGroup.add(teapot);

        const cupGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.048 * S, 0.045 * S], [0.044 * S, 0.065 * S], [0, 0.065 * S]
        ], 12);
        for (const [ci, cx, cz] of [[1, 0.06 * S, 0.08 * S], [2, -0.02 * S, -0.20 * S]]) {
            const cup = makeMesh(`pav_teacup_${ci}`, cupGeo, matCeramic);
            cup.position.set(cx, tableTopY - 0.006 * S, cz);
            animGroup.add(cup);
        }
        cupGeo.dispose();

        // Hero Asymmetric Hanging Lantern on Front-Right Eave (-X, +Z)
        const lantX = -L.postHalf - 0.36 * S;
        const lantZ = L.postHalf + 0.36 * S;
        const lantAnchorY = L.roofBaseY + 0.02 * S;
        makeStrutBetween('pav_lantern_arm', [-L.postHalf, beamY, L.postHalf], [lantX, lantAnchorY, lantZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('pav_lantern_chain', [lantX, lantAnchorY, lantZ], [lantX, lantAnchorY - 0.34 * S, lantZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lantCenterY = lantAnchorY - 0.56 * S;
        const lantCap = makeMesh('pav_lantern_cap', makeRoundedBox(0.32 * S, 0.08 * S, 0.32 * S, 0.02 * S, 2, 2.4), matIron);
        lantCap.position.set(lantX, lantCenterY + 0.21 * S, lantZ);
        const lantCore = markNamedPart(makeMesh('pav_lantern_core', makeRoundedBox(0.24 * S, 0.36 * S, 0.24 * S, 0.06 * S, 2, 2.3), matGlow, false));
        lantCore.position.set(lantX, lantCenterY, lantZ);
        const lantBot = makeMesh('pav_lantern_base', makeRoundedBox(0.28 * S, 0.07 * S, 0.28 * S, 0.02 * S, 2, 2.4), matIron);
        lantBot.position.set(lantX, lantCenterY - 0.20 * S, lantZ);
        animGroup.add(lantCap, lantCore, lantBot);

        // Hero Asymmetric Stone Water Basin clamped strictly inside Plinth Front-Left (+X, +Z)
        const rBasin = 0.34 * S;
        const maxPlinthX = L.plinthW * 0.5 - rBasin - 0.06 * S;
        const maxPlinthZ = L.plinthD * 0.5 - rBasin - 0.06 * S;
        const basinX = Math.min(L.postHalf + 0.14 * S, maxPlinthX);
        const basinZ = Math.min(L.postHalf + 0.24 * S, maxPlinthZ);
        const basinGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.17 * S, 0.16 * S], [rBasin, 0.30 * S],
            [rBasin, 0.42 * S], [rBasin * 0.78, 0.42 * S], [rBasin * 0.72, 0.30 * S], [0, 0.28 * S]
        ], 16);
        const basin = markNamedPart(makeMesh('pav_stone_basin', basinGeo, matStoneTrim));
        basin.position.set(basinX, L.plinthH - 0.02 * S, basinZ);
        const waterGeo = makeLatheProfile([[0, 0], [rBasin * 0.74, 0], [rBasin * 0.74, 0.025 * S], [0, 0.025 * S]], 16);
        const water = makeMesh('pav_basin_water', waterGeo, matWater, false);
        water.position.set(basinX, L.plinthH + 0.34 * S, basinZ);
        animGroup.add(basin, water);

        // Lush Vinyl-Chibi Garden Shrubs & Blossoms clamped inside Plinth corners
        const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.12 });
        const blossomGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
        const bushSpots = [
            [1, -maxPlinthX + 0.04 * S, maxPlinthZ - 0.06 * S, 1.05],
            [2, maxPlinthX - 0.04 * S, -maxPlinthZ + 0.08 * S, 1.12],
            [3, -maxPlinthX + 0.08 * S, -maxPlinthZ + 0.06 * S, 0.92]
        ];
        for (const [bi, bx, bz, bScale] of bushSpots) {
            const bush = makeMesh(`pav_garden_bush_${bi}`, bushGeo, matFoliage);
            bush.position.set(bx, L.plinthH + 0.16 * S * bScale, bz);
            bush.scale.setScalar(bScale);
            bush.rotation.y = rand() * Math.PI * 2;
            animGroup.add(bush);

            const fl = makeMesh(`pav_garden_blossom_${bi}`, blossomGeo, matBlossom);
            fl.position.set(bx + 0.10 * S, L.plinthH + 0.34 * S * bScale, bz + 0.08 * S);
            animGroup.add(fl);
        }
        bushGeo.dispose(); blossomGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.deckD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, finialBaseY + 0.72 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [-0.18 * S, tableTopY, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, deck], { name: 'col_pavilion_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofColliderNodes, { name: 'col_pavilion_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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