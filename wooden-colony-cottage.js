// Asset: wooden_colony_cottage | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Vinyl-chibi colonial timber cottage with flared shingle roof, covered porch, recessed windows & asymmetric stone hearth

export const meta = {
    id: 'wooden_colony_cottage',
    name: 'Wooden Colony Cottage',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'cottage', 'colony', 'wooden', 'house', 'settlement', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_pine', options: ['cedar_pine', 'birch_moss', 'charred_spruce'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'shingle_gable', options: ['shingle_gable', 'steep_chalet', 'dormer_lodge'] },
        hasChimneyAndWoodpile: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Colony Cottage',
            values: { colorway: 'cedar_pine', accentColor: '', footprintWidth: 4.2, roofStyle: 'shingle_gable', hasChimneyAndWoodpile: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Frontier Hut',
            values: { colorway: 'birch_moss', accentColor: '', footprintWidth: 3.6, roofStyle: 'shingle_gable', hasChimneyAndWoodpile: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Dormer Lodge',
            values: { colorway: 'charred_spruce', accentColor: '', footprintWidth: 4.8, roofStyle: 'dormer_lodge', hasChimneyAndWoodpile: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Hearthlit Night Cabin',
            values: { colorway: 'cedar_pine', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'dormer_lodge', hasChimneyAndWoodpile: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Steep Chalet Homestead',
            values: { colorway: 'birch_moss', accentColor: '#FFB347', footprintWidth: 4.5, roofStyle: 'steep_chalet', hasChimneyAndWoodpile: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['colony_timber_granary', 'colony_watchtower', 'colony_woodcutter_bench', 'colony_stone_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_pine', 'birch_moss', 'charred_spruce'], 'cedar_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['shingle_gable', 'steep_chalet', 'dormer_lodge'], 'shingle_gable');
    const hasChimneyAndWoodpile = options.hasChimneyAndWoodpile !== undefined ? Boolean(options.hasChimneyAndWoodpile) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasChimneyAndWoodpile, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_pine: { wall: '#A67244', timber: '#684122', stone: '#7C848E', roof: '#465B4B', cloth: '#B84A39', grass: '#5BA347', glow: '#FF9E2C' },
        birch_moss: { wall: '#C9A97E', timber: '#6F4E32', stone: '#868B8E', roof: '#3E6B52', cloth: '#3A6EA5', grass: '#67B24E', glow: '#FFB347' },
        charred_spruce: { wall: '#7C573A', timber: '#472E1B', stone: '#686F78', roof: '#3E4A5C', cloth: '#C47B2B', grass: '#4D8E42', glow: '#FF9426' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pitchFactor = roofStyle === 'steep_chalet' ? 2.15 : 1.72;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: 4.85 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.15 * S,
        wallTaper: 0.94,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.02 * S,
        pitchH: pitchFactor * S,
        roofThick: 0.17 * S,
        roofSag: (roofStyle === 'steep_chalet' ? 0.13 : 0.09) * S,
        porchW: 1.76 * S,
        porchD: 0.92 * S,
        porchX: -0.42 * S
    });

    const matWallWood = makeMat('mat_cottage_wall', 'wood_natural', { color: pal.wall, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matTimber = makeMat('mat_cottage_timber', 'secondary_trim', { color: pal.timber, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matStone = makeMat('mat_cottage_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_cottage_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_cottage_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matGrass = makeMat('mat_cottage_grass', 'primary_surface', { color: pal.grass, roughness: 0.86, metalness: 0.02 });
    const matIron = makeMat('mat_cottage_iron', 'metal_hardware', { color: '#393F48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_cottage_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_cottage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cottage_wall) matByName.mat_cottage_wall.color.set(p.wall);
        if (matByName.mat_cottage_timber) matByName.mat_cottage_timber.color.set(p.timber);
        if (matByName.mat_cottage_stone) matByName.mat_cottage_stone.color.set(p.stone);
        if (matByName.mat_cottage_roof) matByName.mat_cottage_roof.color.set(p.roof);
        if (matByName.mat_cottage_cloth) matByName.mat_cottage_cloth.color.set(p.cloth);
        if (matByName.mat_cottage_grass) matByName.mat_cottage_grass.color.set(p.grass);
        if (matByName.mat_cottage_glow) {
            matByName.mat_cottage_glow.color.set(g);
            setDayEmissive(matByName.mat_cottage_glow, g, 0.20);
            setNightEmissive(matByName.mat_cottage_glow, g, 1.45);
        }
    });

    // 1. Diorama Plinth & Stone Foundation
    const plinth = markNamedPart(makeMesh('cottage_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfH = 0.06 * S;
    const turfPad = makeMesh('cottage_turf_pad', makeRoundedBox(L.plinthW - 0.16 * S, turfH, L.plinthD - 0.16 * S, 0.03 * S, 2, 2.4), matGrass);
    turfPad.position.set(0, L.plinthH + turfH * 0.5 - 0.015 * S, 0);
    animGroup.add(turfPad);

    const groundY = L.plinthH + turfH - 0.015 * S;
    const wallBaseY = groundY - 0.02 * S;

    const stoneDado = markNamedPart(makeMesh('cottage_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.44 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.45), matStone));
    stoneDado.position.set(0, wallBaseY + 0.22 * S, 0);
    animGroup.add(stoneDado);

    // 2. Tapered Timber Cabin Body & Corner Framing
    const wallMesh = markNamedPart(makeMesh('cottage_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matWallWood));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const midTaper = 1 - (1 - L.wallTaper) * 0.5;
    const beltCourse = makeMesh('cottage_timber_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * midTaper + 0.09 * S, 0.12 * S, L.wallD * midTaper + 0.09 * S, 0.025 * S, 1, 2.5)), matTimber);
    beltCourse.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(beltCourse);

    const eaveCourse = makeMesh('cottage_eave_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * L.wallTaper + 0.10 * S, 0.14 * S, L.wallD * L.wallTaper + 0.10 * S, 0.025 * S, 1, 2.5)), matTimber);
    eaveCourse.position.set(0, wallBaseY + L.wallH - 0.08 * S, 0);
    animGroup.add(eaveCourse);

    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.035 * S, 1, 2.55));
    const quoinGeo = makeRoundedBox(0.28 * S, 0.46 * S, 0.28 * S, 0.04 * S, 1, 2.45);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`cottage_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTimber);
            post.position.set(sx * (L.wallW * 0.475), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.475));
            const quoin = makeMesh(`cottage_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
            quoin.position.set(sx * (L.wallW * 0.485), wallBaseY + 0.23 * S, sz * (L.wallD * 0.485));
            animGroup.add(post, quoin);
        }
    }
    cornerPostGeo.dispose();
    quoinGeo.dispose();

    // 3. Flared Wood-Shingle Roof (ridgeAxis: 'x') & Matching Gables
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('cottage_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('cottage_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0.02 * S], [0.11 * S, 0.09 * S], [0.06 * S, 0.16 * S], [0.08 * S, 0.22 * S], [0, 0.27 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`cottage_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matTimber);
        fin.position.set(sgn * (L.roofW * 0.5 + 0.07 * S), roofBaseY + L.pitchH + 0.05 * S, 0);
        fin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const atticFrameGeo = makeLatheProfile([
        [0, 0], [0.26 * S, 0], [0.26 * S, 0.08 * S], [0.20 * S, 0.09 * S], [0, 0.09 * S]
    ], 12);
    const atticGlassGeo = makeLatheProfile([
        [0, 0], [0.19 * S, 0], [0.19 * S, 0.03 * S], [0, 0.03 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const gx = sgn * (L.wallW * 0.445);
        const gable = makeMesh(`cottage_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWallWood);
        gable.position.set(gx, roofBaseY, 0);
        const trussBar = makeMesh(`cottage_gable_beam_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.12 * S, gHalfD * 1.45, 0.02 * S, 1, 2.5), matTimber);
        trussBar.position.set(gx + sgn * 0.08 * S, roofBaseY + L.pitchH * 0.34, 0);
        const af = makeMesh(`cottage_attic_frame_${sgn > 0 ? 'l' : 'r'}`, atticFrameGeo, matTimber);
        af.position.set(gx + sgn * 0.07 * S, roofBaseY + L.pitchH * 0.56, 0);
        af.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const ag = makeMesh(`cottage_attic_glass_${sgn > 0 ? 'l' : 'r'}`, atticGlassGeo, matGlow, false);
        ag.position.set(gx + sgn * 0.14 * S, roofBaseY + L.pitchH * 0.56, 0);
        ag.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(gable, trussBar, af, ag);
    }
    gableGeo.dispose();
    atticFrameGeo.dispose();
    atticGlassGeo.dispose();

    // Structural Roof Style Variants
    if (roofStyle === 'dormer_lodge') {
        const dormX = 0.62 * S;
        const dormZ = L.wallD * 0.30;
        const dormBaseY = roofBaseY + L.pitchH * 0.36;
        const dormBody = markNamedPart(makeMesh('cottage_dormer_body', makeRoundedBox(1.06 * S, 0.88 * S, 1.15 * S, 0.04 * S, 2, 2.45), matWallWood));
        dormBody.position.set(dormX, dormBaseY + 0.34 * S, dormZ);
        const dormRoof = makeMesh('cottage_dormer_roof', makeFlaredRoof(1.38 * S, 0.52 * S, 1.42 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
        dormRoof.position.set(dormX, dormBaseY + 0.72 * S, dormZ + 0.04 * S);
        const dormWin = makeMesh('cottage_dormer_win', makeRecessedPanel(0.66 * S, 0.56 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S), matTimber);
        dormWin.position.set(dormX, dormBaseY + 0.38 * S, dormZ + 0.56 * S);
        const dormGlow = makeMesh('cottage_dormer_glow', makeRoundedBox(0.50 * S, 0.40 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        dormGlow.position.set(dormX, dormBaseY + 0.38 * S, dormZ + 0.58 * S);
        animGroup.add(dormBody, dormRoof, dormWin, dormGlow);
    } else if (roofStyle === 'steep_chalet') {
        for (const sx of [-L.wallW * 0.34, 0, L.wallW * 0.34]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `chalet_eave_brace_${sx > 0 ? 'l' : sx < 0 ? 'r' : 'c'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx, wallBaseY + L.wallH - 0.52 * S, sz * (L.wallD * 0.47)],
                    [sx, roofBaseY + 0.06 * S, sz * (L.roofD * 0.45)],
                    0.05 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
                );
            }
        }
    }

    // 4. Front Covered Porch, Steps & Recessed Colony Door (+Z)
    const porchDeckH = 0.24 * S;
    const porchZCenter = L.wallD * 0.5 + L.porchD * 0.5 - 0.04 * S;
    const porchDeck = markNamedPart(makeMesh('cottage_porch_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.porchW, porchDeckH, L.porchD, 0.035 * S, 2, 2.5)), matTimber));
    porchDeck.position.set(L.porchX, groundY + porchDeckH * 0.5 - 0.02 * S, porchZCenter);
    animGroup.add(porchDeck);

    const step1Z = porchZCenter + L.porchD * 0.5 + 0.14 * S;
    const step2Z = step1Z + 0.22 * S;
    const step1 = makeMesh('cottage_porch_step_1', makeRoundedBox(1.16 * S, 0.13 * S, 0.26 * S, 0.025 * S, 1, 2.5), matTimber);
    step1.position.set(L.porchX, groundY + 0.065 * S - 0.01 * S, step1Z);
    const step2 = makeMesh('cottage_porch_step_2', makeRoundedBox(1.08 * S, 0.06 * S, 0.24 * S, 0.02 * S, 1, 2.5), matStone);
    step2.position.set(L.porchX, groundY + 0.02 * S, step2Z);
    animGroup.add(step1, step2);

    const doorBaseY = groundY + porchDeckH - 0.03 * S;
    const doorFrame = markNamedPart(makeMesh('cottage_front_door_frame', makeRecessedPanel(1.04 * S, 1.66 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.porchX, doorBaseY + 0.83 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('cottage_front_door_panel', makeRoundedBox(0.80 * S, 1.44 * S, 0.05 * S, 0.015 * S, 1, 2.5), matWallWood);
    doorPanel.position.set(L.porchX, doorBaseY + 0.82 * S, L.wallD * 0.5 + 0.04 * S);
    const doorKnob = makeMesh('cottage_door_handle', makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
    doorKnob.position.set(L.porchX + 0.28 * S, doorBaseY + 0.78 * S, L.wallD * 0.5 + 0.09 * S);
    animGroup.add(doorPanel, doorKnob);

    for (const [hi, hy] of [[1, doorBaseY + 0.44 * S], [2, doorBaseY + 1.20 * S]]) {
        const hinge = makeMesh(`cottage_door_hinge_${hi}`, makeRoundedBox(0.32 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.5), matIron);
        hinge.position.set(L.porchX - 0.22 * S, hy, L.wallD * 0.5 + 0.075 * S);
        animGroup.add(hinge);
    }

    const porchPostH = 1.72 * S;
    const porchFrontZ = porchZCenter + L.porchD * 0.5 - 0.10 * S;
    for (const sgn of [-1, 1]) {
        const px = L.porchX + sgn * (L.porchW * 0.5 - 0.12 * S);
        const pPost = makeMesh(`cottage_porch_post_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, porchPostH, 0.14 * S, 0.025 * S, 1, 2.5)), matTimber);
        pPost.position.set(px, doorBaseY + porchPostH * 0.5, porchFrontZ);
        animGroup.add(pPost);
        makeStrutBetween(`porch_knee_brace_${sgn > 0 ? 'l' : 'r'}`, [px, doorBaseY + 1.38 * S, porchFrontZ], [px, doorBaseY + 1.66 * S, L.wallD * 0.5], 0.04 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
    }

    // Side Porch Rail with Balusters (right side of porch, clear of steps)
    const railX = L.porchX - (L.porchW * 0.5 - 0.12 * S);
    const railTop = makeMesh('cottage_porch_rail_top', makeRoundedBox(0.08 * S, 0.07 * S, L.porchD - 0.14 * S, 0.015 * S, 1, 2.5), matTimber);
    railTop.position.set(railX, doorBaseY + 0.62 * S, porchZCenter);
    animGroup.add(railTop);
    for (const bz of [-0.22 * S, 0.0 * S, 0.22 * S]) {
        const bal = makeMesh(`cottage_porch_baluster_${bz < 0 ? '1' : bz > 0 ? '3' : '2'}`, makeRoundedBox(0.055 * S, 0.60 * S, 0.055 * S, 0.01 * S, 1, 2.5), matTimber);
        bal.position.set(railX, doorBaseY + 0.31 * S, porchZCenter + bz);
        animGroup.add(bal);
    }

    const porchRoof = markNamedPart(makeMesh('cottage_porch_roof', makeRoundedBox(L.porchW + 0.28 * S, 0.12 * S, L.porchD + 0.34 * S, 0.03 * S, 2, 2.4), matRoof));
    porchRoof.position.set(L.porchX, doorBaseY + porchPostH + 0.08 * S, porchZCenter + 0.05 * S);
    porchRoof.rotation.x = 0.24;
    animGroup.add(porchRoof);

    // 512px Colony Emblem Plaque mounted cleanly on lintel above door
    const colonyCrestMat = makeCanvasDecal('mat_colony_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.15 });
    mountSurfaceDecal('cottage_lintel_plaque', doorFrame, colonyCrestMat, [0.42 * S, 0.42 * S], { face: '+z', offsetUV: [0, 0.56 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // 5. Recessed Windows, Shutters, Muntins & Planter Box (4-View Detail)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.82 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.98 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.78 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const muntinVGeo = makeRoundedBox(0.05 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const muntinHGeo = makeRoundedBox(0.64 * S, 0.05 * S, 0.05 * S, 0.01 * S, 1, 2.5);

    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const frontWinX = L.wallW * 0.26;
    const winSpecs = [
        [1, frontWinX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ, true],
        [2, -L.wallW * 0.12, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ, true],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0.15 * S, Math.PI * 0.5, -slopeX, false],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.18 * S, -Math.PI * 0.5, -slopeX, false]
    ];
    for (const [wi, wx, wz, ry, tilt, hasShutters] of winSpecs) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const tx = Math.cos(ry), tz = -Math.sin(ry);
        const wf = makeMesh(`cottage_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`cottage_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.02 * S, winY, wz + nz * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`cottage_win_muntin_v_${wi}`, muntinVGeo, matTimber);
        mv.position.set(wx + nx * 0.055 * S, winY, wz + nz * 0.055 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`cottage_win_muntin_h_${wi}`, muntinHGeo, matTimber);
        mh.position.set(wx + nx * 0.062 * S, winY, wz + nz * 0.062 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`cottage_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + nx * 0.04 * S, winY - 0.42 * S, wz + nz * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);

        if (hasShutters) {
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`cottage_shutter_${wi}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matCloth);
                sh.position.set(wx + tx * sgn * 0.54 * S + nx * 0.04 * S, winY, wz + tz * sgn * 0.54 * S + nz * 0.04 * S);
                sh.rotation.set(0, ry, 0);
                sh.rotateX(tilt);
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();
    shutterGeo.dispose(); muntinVGeo.dispose(); muntinHGeo.dispose();

    // Front Window Flower Planter Box
    const planterZ = L.wallD * 0.5 * taperAtWin + 0.14 * S;
    const planterBox = makeMesh('cottage_window_planter', makeRoundedBox(0.86 * S, 0.22 * S, 0.22 * S, 0.025 * S, 1, 2.5), matTimber);
    planterBox.position.set(frontWinX, winY - 0.54 * S, planterZ);
    animGroup.add(planterBox);
    const flowerGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.9, scaleZ: 1.1 });
    for (const [fi, dx] of [[1, -0.24 * S], [2, 0], [3, 0.24 * S]]) {
        const fl = makeMesh(`cottage_planter_foliage_${fi}`, flowerGeo, fi === 2 ? matCloth : matGrass);
        fl.position.set(frontWinX + dx, winY - 0.40 * S, planterZ);
        animGroup.add(fl);
    }
    flowerGeo.dispose();

    // Back-3/4 Polish: Rainwater Barrel (watertight Lathe) + Back Awning Shelf
    const barrelX = L.wallW * 0.30;
    const barrelZ = -(L.wallD * 0.5 + 0.34 * S);
    const barrelMesh = markNamedPart(makeMesh('cottage_rain_barrel', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.27 * S, 0.28 * S], [0.26 * S, 0.48 * S], [0.22 * S, 0.64 * S], [0, 0.64 * S]
    ], 14), matTimber));
    barrelMesh.position.set(barrelX, groundY - 0.015 * S, barrelZ);
    animGroup.add(barrelMesh);
    const hoopGeo = makeLatheProfile([
        [0, 0], [0.275 * S, 0], [0.275 * S, 0.045 * S], [0, 0.045 * S]
    ], 14);
    for (const [hi, hy] of [[1, 0.16 * S], [2, 0.44 * S]]) {
        const hoop = makeMesh(`cottage_barrel_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(barrelX, groundY + hy, barrelZ);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    // 6. Hero Asymmetric Accents: Stone Hearth Chimney, Firewood Lean-To & Hanging Lantern
    const chimX = -(L.wallW * 0.46 + 0.14 * S);
    const chimZ = -L.wallD * 0.16;
    const chimTopY = roofBaseY + L.pitchH + 0.42 * S;
    if (hasChimneyAndWoodpile) {
        const chimH = chimTopY - wallBaseY;
        const hearthBase = makeMesh('cottage_hearth_base', makeRoundedBox(0.76 * S, 1.12 * S, 1.04 * S, 0.06 * S, 2, 2.45, 0.90), matStone);
        hearthBase.position.set(chimX, wallBaseY + 0.56 * S, chimZ);
        const chimShaft = markNamedPart(makeMesh('cottage_chimney_shaft', makeRoundedBox(0.56 * S, chimH, 0.62 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
        chimShaft.position.set(chimX + 0.04 * S, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('cottage_chimney_cap', makeRoundedBox(0.74 * S, 0.16 * S, 0.78 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX + 0.04 * S, chimTopY + 0.04 * S, chimZ);
        const chimPot = makeMesh('cottage_chimney_pot', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.16 * S, 0.24 * S], [0.19 * S, 0.30 * S], [0, 0.30 * S]
        ], 10), matCloth);
        chimPot.position.set(chimX + 0.04 * S, chimTopY + 0.10 * S, chimZ);
        animGroup.add(hearthBase, chimShaft, chimCap, chimPot);

        // Right-Side Covered Firewood Rack (clamped inside plinth)
        const rackX = L.wallW * 0.5 + 0.28 * S;
        const rackZ = -0.35 * S;
        const rackRoof = makeMesh('cottage_woodpile_roof', makeRoundedBox(0.68 * S, 0.08 * S, 1.18 * S, 0.02 * S, 1, 2.5), matRoof);
        rackRoof.position.set(rackX, groundY + 1.02 * S, rackZ);
        rackRoof.rotation.z = -0.28;
        animGroup.add(rackRoof);
        for (const sz of [-0.48 * S, 0.48 * S]) {
            const rPost = makeMesh(`cottage_woodpile_post_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.08 * S, 0.96 * S, 0.08 * S, 0.015 * S, 1, 2.5), matTimber);
            rPost.position.set(rackX + 0.22 * S, groundY + 0.46 * S, rackZ + sz);
            animGroup.add(rPost);
        }
        const logGeo = makeLatheProfile([
            [0, -0.24 * S], [0.095 * S, -0.23 * S], [0.10 * S, 0], [0.095 * S, 0.23 * S], [0, 0.24 * S]
        ], 8);
        const logOffsets = [
            [-0.24 * S, 0.10 * S], [0, 0.10 * S], [0.24 * S, 0.10 * S],
            [-0.12 * S, 0.26 * S], [0.12 * S, 0.26 * S], [0, 0.42 * S]
        ];
        for (const [li, [lz, ly]] of logOffsets.entries()) {
            const log = makeMesh(`cottage_firewood_${li + 1}`, logGeo, li % 2 === 0 ? matWallWood : matTimber);
            log.position.set(rackX, groundY + ly, rackZ + lz);
            log.rotation.z = Math.PI * 0.5 + (rand() - 0.5) * 0.06;
            log.rotation.y = (rand() - 0.5) * 0.08;
            animGroup.add(log);
        }
        logGeo.dispose();

        // Porch Hanging Iron Lantern (bridged with bracket + chain)
        const lantX = L.porchX + L.porchW * 0.5 - 0.12 * S;
        const lantZ = porchFrontZ + 0.14 * S;
        makeStrutBetween('lantern_arm', [lantX, doorBaseY + 1.54 * S, porchFrontZ], [lantX, doorBaseY + 1.54 * S, lantZ + 0.08 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [lantX, doorBaseY + 1.54 * S, lantZ + 0.04 * S], [lantX, doorBaseY + 1.38 * S, lantZ + 0.04 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lantCap = makeMesh('cottage_lantern_cap', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.09 * S, 0.07 * S], [0, 0.11 * S]
        ], 8), matBrass);
        lantCap.position.set(lantX, doorBaseY + 1.30 * S, lantZ + 0.04 * S);
        const lantCore = makeMesh('cottage_lantern_core', makeRoundedBox(0.13 * S, 0.17 * S, 0.13 * S, 0.03 * S, 1, 2.5), matGlow, false);
        lantCore.position.set(lantX, doorBaseY + 1.22 * S, lantZ + 0.04 * S);
        const lantBase = makeMesh('cottage_lantern_base', makeRoundedBox(0.15 * S, 0.04 * S, 0.15 * S, 0.015 * S, 1, 2.5), matIron);
        lantBase.position.set(lantX, doorBaseY + 1.12 * S, lantZ + 0.04 * S);
        animGroup.add(lantCap, lantCore, lantBase);
    }

    // 7. Organic Plinth Bushes & Stepping Stones (clamped inside plinth)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.22, scaleY: 0.80, scaleZ: 1.10 });
    const maxBushX = L.plinthW * 0.5 - 0.42 * S;
    const maxBushZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [bi, bx, bz, sc] of [
        [1, Math.min(L.wallW * 0.48, maxBushX), Math.min(L.wallD * 0.5 + 0.34 * S, maxBushZ), 1.0],
        [2, -Math.min(L.wallW * 0.48, maxBushX), Math.min(L.wallD * 0.5 + 0.30 * S, maxBushZ), 0.88],
        [3, -Math.min(L.wallW * 0.36, maxBushX), -Math.min(L.wallD * 0.5 + 0.34 * S, maxBushZ), 0.94]
    ]) {
        const bush = makeMesh(`cottage_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, groundY + 0.16 * S * sc, bz);
        bush.scale.setScalar(sc);
        bush.rotation.y = rand() * Math.PI * 2;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 8. Standard Sockets & Physics Colliders
    addSocket('front_entry', animGroup, [L.porchX, groundY, step2Z + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [frontWinX, winY - 0.38 * S, planterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (hasChimneyAndWoodpile) {
        addSocket('vfx_exhaust', animGroup, [chimX + 0.04 * S, chimTopY + 0.42 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    addAutoCollider([plinth, stoneDado, wallMesh, porchDeck], { name: 'col_cottage_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_cottage_roof_f', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, L.roofD * 0.25],
        rot: [roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.6, roofSlopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_cottage_roof_b', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, -L.roofD * 0.25],
        rot: [-roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.6, roofSlopeLen * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}