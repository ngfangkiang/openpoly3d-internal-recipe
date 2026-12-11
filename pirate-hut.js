// Asset: pirate_hut | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Pirate Cove Stilt Hut: vinyl_chibi coastal diorama on sand plinth with tapered driftwood walls,
// selectable thatch/shipwreck roof, brass portholes, twin-chain hanging sign, and skinned pennant mast.

export const meta = {
    id: 'pirate_hut',
    name: 'Pirate Cove Stilt Hut',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'pirate', 'hut', 'cove', 'maritime', 'coastal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'driftwood_rum', options: ['driftwood_rum', 'crimson_corsair', 'lagoon_smuggler'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'thatch_gable', options: ['thatch_gable', 'shipwreck_hull'] },
        hasLookoutAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Driftwood Cove Hut', values: { colorway: 'driftwood_rum', accentColor: '', footprintWidth: 4.2, roofStyle: 'thatch_gable', hasLookoutAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Smuggler Shack', values: { colorway: 'driftwood_rum', accentColor: '', footprintWidth: 3.6, roofStyle: 'thatch_gable', hasLookoutAndSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Corsair Captain Lodge', values: { colorway: 'crimson_corsair', accentColor: '', footprintWidth: 4.8, roofStyle: 'thatch_gable', hasLookoutAndSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Hull Hideout', values: { colorway: 'lagoon_smuggler', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'shipwreck_hull', hasLookoutAndSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shipwreck Bare Hull', values: { colorway: 'crimson_corsair', accentColor: '#FFBE42', footprintWidth: 4.5, roofStyle: 'shipwreck_hull', hasLookoutAndSign: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_dock_pier', 'pirate_treasure_chest', 'pirate_cannon_turret', 'pirate_palm_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['driftwood_rum', 'crimson_corsair', 'lagoon_smuggler'], 'driftwood_rum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['thatch_gable', 'shipwreck_hull'], 'thatch_gable');
    const hasLookoutAndSign = options.hasLookoutAndSign !== undefined ? Boolean(options.hasLookoutAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasLookoutAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        driftwood_rum: {
            wall: '#9A744F', timber: '#5C3C22', thatch: '#C8A45D', hullRoof: '#5A4234',
            cloth: '#B8393D', sand: '#E2C285', stone: '#6D767E', brass: '#D4A24C', glow: '#FF9E2C'
        },
        crimson_corsair: {
            wall: '#8B5A3C', timber: '#472B19', thatch: '#B88D48', hullRoof: '#6E282E',
            cloth: '#C93B4B', sand: '#DFBC7E', stone: '#616870', brass: '#DFA94A', glow: '#FF8C28'
        },
        lagoon_smuggler: {
            wall: '#8A765A', timber: '#493B2C', thatch: '#BFA76A', hullRoof: '#2D5861',
            cloth: '#2C7A7B', sand: '#E6CC94', stone: '#64767B', brass: '#D1A04E', glow: '#FFB838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.driftwood_rum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.26 * S,
        plinthD: 5.15 * S,
        deckW: (footprintWidth + 0.72) * S,
        deckH: 0.16 * S,
        deckD: 4.35 * S,
        stiltH: 0.48 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.15 * S,
        wallTaper: 0.92,
        roofW: (footprintWidth + 0.96) * S,
        roofD: 4.18 * S,
        pitchH: (roofStyle === 'shipwreck_hull' ? 1.62 : 1.84) * S,
        roofThick: 0.19 * S,
        roofSag: (roofStyle === 'shipwreck_hull' ? 0.03 : 0.13) * S,
        rPile: 0.13 * S,
        rPorthole: 0.34 * S,
        rBarrel: 0.24 * S,
        rMast: 0.095 * S,
        doorX: -0.34 * S
    });

    const deckBotY = L.plinthH + L.stiltH - 0.04 * S;
    const deckTopY = deckBotY + L.deckH;
    const wallBaseY = deckTopY - 0.02 * S;
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;

    const matSand = makeMat('mat_hut_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matStone = makeMat('mat_hut_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matWall = makeMat('mat_hut_wall', 'wood_natural', {
        color: pal.wall, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_hut_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matRoof = makeMat('mat_hut_roof', 'primary_surface', {
        color: roofStyle === 'shipwreck_hull' ? pal.hullRoof : pal.thatch,
        roughness: roofStyle === 'shipwreck_hull' ? 0.68 : 0.82,
        metalness: 0.03,
        microKind: roofStyle === 'shipwreck_hull' ? 'wood' : 'woven_basket'
    });
    const matCloth = makeMat('mat_hut_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlag = makeMat('mat_hut_flag', 'cloth_accent', {
        color: '#2A2E35', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBrass = makeMat('mat_hut_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_hut_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRope = makeMat('mat_hut_rope', 'secondary_trim', {
        color: '#C7A974', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matFlora = makeMat('mat_hut_flora', 'primary_surface', {
        color: '#4E9A44', roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_hut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.driftwood_rum;
        const g = rHex(applied.accentColor, p.glow);
        const isHull = applied.roofStyle === 'shipwreck_hull';
        if (matByName.mat_hut_sand) matByName.mat_hut_sand.color.set(p.sand);
        if (matByName.mat_hut_stone) matByName.mat_hut_stone.color.set(p.stone);
        if (matByName.mat_hut_wall) matByName.mat_hut_wall.color.set(p.wall);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_hut_roof) matByName.mat_hut_roof.color.set(isHull ? p.hullRoof : p.thatch);
        if (matByName.mat_hut_cloth) matByName.mat_hut_cloth.color.set(p.cloth);
        if (matByName.mat_hut_brass) matByName.mat_hut_brass.color.set(p.brass);
        if (matByName.mat_hut_glow) {
            matByName.mat_hut_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_glow, g, 0.24);
            setNightEmissive(matByName.mat_hut_glow, g, 1.50);
        }
    });

    // 1. Coastal Sand Plinth & Stepped Rock Rim
    const plinth = markNamedPart(makeMesh(
        'pirate_sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4),
        matSand
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const rockTrim = makeMesh(
        'pirate_rock_rim',
        makeRoundedBox(L.plinthW - 0.22 * S, 0.10 * S, L.plinthD - 0.22 * S, 0.04 * S, 2, 2.4),
        matStone
    );
    rockTrim.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(rockTrim);

    // 2. Stilt Pilings & Raised Boardwalk Deck
    const deckMesh = markNamedPart(makeMesh(
        'pirate_boardwalk_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.45)),
        matTimber
    ));
    deckMesh.position.set(0, deckBotY + L.deckH * 0.5, 0.14 * S);
    animGroup.add(deckMesh);

    const pileGeo = makeLatheProfile([
        [0, 0], [L.rPile * 1.18, 0], [L.rPile * 1.05, L.stiltH * 0.35],
        [L.rPile, L.stiltH + 0.08 * S], [0, L.stiltH + 0.08 * S]
    ], 10);
    const pileXs = [-L.deckW * 0.43, 0, L.deckW * 0.43];
    const pileZs = [-L.deckD * 0.42 + 0.14 * S, L.deckD * 0.42 + 0.14 * S];
    let pileIdx = 1;
    for (const px of pileXs) {
        for (const pz of pileZs) {
            const pile = makeMesh(`stilt_pile_${pileIdx++}`, pileGeo, matTimber);
            pile.position.set(px, L.plinthH - 0.04 * S, pz);
            pile.rotation.z = (rand() - 0.5) * 0.045;
            animGroup.add(pile);
        }
    }
    pileGeo.dispose();

    // Cross-bracing under front stilts
    makeStrutBetween(
        'stilt_cross_brace_f1',
        [-L.deckW * 0.43, L.plinthH + 0.08 * S, L.deckD * 0.42 + 0.14 * S],
        [0, deckBotY + 0.02 * S, L.deckD * 0.42 + 0.14 * S],
        0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
    );
    makeStrutBetween(
        'stilt_cross_brace_f2',
        [0, deckBotY + 0.02 * S, L.deckD * 0.42 + 0.14 * S],
        [L.deckW * 0.43, L.plinthH + 0.08 * S, L.deckD * 0.42 + 0.14 * S],
        0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
    );

    // Front timber boarding steps (strictly clamped within plinthD)
    const deckFrontZ = 0.14 * S + L.deckD * 0.5;
    const step1 = makeMesh('pirate_step_upper', makeRoundedBox(1.16 * S, 0.12 * S, 0.28 * S, 0.025 * S, 1, 2.5), matWall);
    step1.position.set(L.doorX, L.plinthH + L.stiltH * 0.62, deckFrontZ + 0.11 * S);
    const step2 = makeMesh('pirate_step_lower', makeRoundedBox(1.24 * S, 0.12 * S, 0.28 * S, 0.025 * S, 1, 2.5), matWall);
    step2.position.set(L.doorX, L.plinthH + L.stiltH * 0.24, Math.min(L.plinthD * 0.5 - 0.18 * S, deckFrontZ + 0.34 * S));
    animGroup.add(step1, step2);

    // 3. Tapered Driftwood Hut Walls & Corner Posts
    const wallMesh = markNamedPart(makeMesh(
        'pirate_hut_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper),
        matWall
    ));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, -0.06 * S);
    animGroup.add(wallMesh);

    const wallCenterZ = -0.06 * S;
    const wallDado = makeMesh(
        'pirate_wall_dado',
        makeRoundedBox(L.wallW + 0.08 * S, 0.46 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5),
        matTimber
    );
    wallDado.position.set(0, wallBaseY + 0.23 * S, wallCenterZ);
    animGroup.add(wallDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.06 * S, 0.22 * S, 0.035 * S, 1, 2.5));
    const strapGeo = makeRoundedBox(0.26 * S, 0.10 * S, 0.26 * S, 0.015 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.47);
            const pz = wallCenterZ + sz * (L.wallD * 0.47);
            const p = makeMesh(`hut_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            animGroup.add(p);

            const st = makeMesh(`hut_iron_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIron);
            st.position.set(px, wallBaseY + L.wallH * 0.82, pz);
            animGroup.add(st);
        }
    }
    postGeo.dispose();
    strapGeo.dispose();

    // 4. Flared Roof (Thatch Gable vs. Shipwreck Hull) + Gable Ends
    const roofMesh = markNamedPart(makeMesh(
        'pirate_hut_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, roofBaseY, wallCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh(
        'pirate_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)),
        matTimber
    );
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, wallCenterZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.45;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`pirate_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        g.position.set(sgn * (L.wallW * 0.43), roofBaseY, wallCenterZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    if (roofStyle === 'shipwreck_hull') {
        // Shipwreck hull ribs + projecting bowsprit spar on +X gable
        for (const rx of [-L.roofW * 0.34, 0, L.roofW * 0.34]) {
            const rib = makeMesh(
                `hull_rib_${rx === 0 ? 'c' : rx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.14 * S, 0.10 * S, L.roofD * 0.88, 0.02 * S, 1, 2.5),
                matTimber
            );
            rib.position.set(rx, roofBaseY + L.pitchH * 0.56, wallCenterZ);
            animGroup.add(rib);
        }
        makeStrutBetween(
            'shipwreck_bowsprit',
            [L.roofW * 0.36, roofBaseY + L.pitchH - 0.04 * S, wallCenterZ],
            [L.roofW * 0.5 + 0.82 * S, roofBaseY + L.pitchH + 0.36 * S, wallCenterZ],
            [0.095 * S, 0.045 * S], matTimber, { parent: animGroup, embed: 0.08 * S }
        );
    } else {
        // Crossed bamboo/driftwood thatch ridge finials at both gable ends
        for (const sgn of [-1, 1]) {
            const fx = sgn * (L.roofW * 0.46);
            makeStrutBetween(`thatch_finial_a_${sgn > 0 ? 'l' : 'r'}`, [fx, roofBaseY + L.pitchH - 0.18 * S, wallCenterZ - 0.24 * S], [fx, roofBaseY + L.pitchH + 0.36 * S, wallCenterZ + 0.20 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`thatch_finial_b_${sgn > 0 ? 'l' : 'r'}`, [fx, roofBaseY + L.pitchH - 0.18 * S, wallCenterZ + 0.24 * S], [fx, roofBaseY + L.pitchH + 0.36 * S, wallCenterZ - 0.20 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }
    }

    // 5. Recessed Front Doorway, Compass Medallion & Striped Porch Awning
    const wallFrontZ = wallCenterZ + L.wallD * 0.5;
    const doorFrame = markNamedPart(makeMesh(
        'pirate_front_door',
        makeRecessedPanel(1.04 * S, 1.66 * S, 0.26 * S, 0.10 * S, 0.18 * S, 0.02 * S),
        matTimber
    ));
    doorFrame.position.set(L.doorX, wallBaseY + 0.83 * S, wallFrontZ + 0.04 * S);
    animGroup.add(doorFrame);

    const doorRing = makeMesh('door_brass_ring', makeLatheProfile([
        [0, -0.02 * S], [0.065 * S, -0.02 * S], [0.065 * S, 0.02 * S], [0, 0.02 * S]
    ], 10), matBrass);
    doorRing.rotation.x = Math.PI * 0.5;
    doorRing.position.set(L.doorX + 0.26 * S, wallBaseY + 0.78 * S, wallFrontZ + 0.04 * S);
    animGroup.add(doorRing);

    const lintelPlaque = makeMesh('door_compass_plaque', makeRoundedBox(0.56 * S, 0.56 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    lintelPlaque.position.set(L.doorX, wallBaseY + 1.88 * S, wallFrontZ + 0.06 * S);
    animGroup.add(lintelPlaque);

    const compassMat = makeCanvasDecal('mat_pirate_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.timber, primaryColor: pal.brass, accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('hut_compass_medallion', lintelPlaque, compassMat, [0.44 * S, 0.44 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const awning = markNamedPart(makeMesh(
        'pirate_porch_awning',
        makeRoundedBox(1.58 * S, 0.10 * S, 0.78 * S, 0.03 * S, 2, 2.4),
        matCloth
    ));
    awning.position.set(L.doorX, wallBaseY + 1.78 * S, wallFrontZ + 0.42 * S);
    awning.rotation.x = 0.26;
    animGroup.add(awning);

    for (const sgn of [-1, 1]) {
        const bx = L.doorX + sgn * 0.64 * S;
        makeStrutBetween(`awning_brace_${sgn > 0 ? 'l' : 'r'}`, [bx, wallBaseY + 1.30 * S, wallFrontZ], [bx, wallBaseY + 1.70 * S, wallFrontZ + 0.68 * S], 0.038 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // 6. Brass Maritime Porthole Windows (All 4 Facades for 360° Polish)
    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rPorthole * 1.18, 0], [L.rPorthole * 1.18, 0.09 * S],
        [L.rPorthole * 0.92, 0.12 * S], [L.rPorthole * 0.86, 0.06 * S], [0, 0.06 * S]
    ], 16);
    const glassGeo = makeLatheProfile([
        [0, 0], [L.rPorthole * 0.84, 0], [L.rPorthole * 0.84, 0.08 * S], [0, 0.08 * S]
    ], 14);
    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const halfDWin = L.wallD * 0.5 * taperAtWin;
    const halfWWin = L.wallW * 0.5 * taperAtWin;

    const portholeSpecs = [
        [1, 1.02 * S, wallCenterZ + halfDWin, 0],
        [2, -0.78 * S, wallCenterZ - halfDWin, Math.PI],
        [3, 0.78 * S, wallCenterZ - halfDWin, Math.PI],
        [4, halfWWin, wallCenterZ, Math.PI * 0.5],
        [5, -halfWWin, wallCenterZ, -Math.PI * 0.5]
    ];
    for (const [wi, wx, wz, ry] of portholeSpecs) {
        const bezel = makeMesh(`porthole_bezel_${wi}`, bezelGeo, matBrass);
        bezel.position.set(wx, winY, wz);
        bezel.rotation.set(0, ry, 0);
        bezel.rotateX(Math.PI * 0.5);
        const glass = makeMesh(`porthole_glass_${wi}`, glassGeo, matGlow, false);
        glass.position.set(wx + Math.sin(ry) * 0.03 * S, winY, wz + Math.cos(ry) * 0.03 * S);
        glass.rotation.set(0, ry, 0);
        glass.rotateX(Math.PI * 0.5);
        animGroup.add(bezel, glass);
    }
    bezelGeo.dispose();
    glassGeo.dispose();

    // 7. Front & Rear Deck Props (Rum Barrels, Supply Crate, Harbor Lantern, Rope Coil)
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.84, 0], [L.rBarrel, 0.22 * S], [L.rBarrel * 1.04, 0.34 * S],
        [L.rBarrel, 0.46 * S], [L.rBarrel * 0.84, 0.66 * S], [0, 0.66 * S]
    ], 14);
    const hoopGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.06, 0], [L.rBarrel * 1.06, 0.05 * S], [0, 0.05 * S]
    ], 14);
    const barrel1X = -L.deckW * 0.36;
    const barrel1Z = deckFrontZ - 0.34 * S;
    const barrel1 = markNamedPart(makeMesh('pirate_rum_barrel_f', barrelGeo, matTimber));
    barrel1.position.set(barrel1X, deckTopY - 0.01 * S, barrel1Z);
    const hoop1 = makeMesh('rum_barrel_hoop_1', hoopGeo, matIron);
    hoop1.position.set(barrel1X, deckTopY + 0.16 * S, barrel1Z);
    const hoop2 = makeMesh('rum_barrel_hoop_2', hoopGeo, matIron);
    hoop2.position.set(barrel1X, deckTopY + 0.44 * S, barrel1Z);
    animGroup.add(barrel1, hoop1, hoop2);

    // Rear supply barrel + wooden crate for back_34 detail
    const rearDeckZ = 0.14 * S - L.deckD * 0.5 + 0.30 * S;
    const barrelRear = makeMesh('pirate_rum_barrel_b', barrelGeo, matTimber);
    barrelRear.position.set(-L.wallW * 0.28, deckTopY - 0.01 * S, rearDeckZ);
    const rearCrate = makeMesh('pirate_supply_crate', makeRoundedBox(0.56 * S, 0.48 * S, 0.50 * S, 0.03 * S, 1, 2.5), matWall);
    rearCrate.position.set(L.wallW * 0.22, deckTopY + 0.23 * S, rearDeckZ);
    rearCrate.rotation.y = 0.14;
    animGroup.add(barrelRear, rearCrate);
    barrelGeo.dispose();
    hoopGeo.dispose();

    // Coiled mooring rope on front-right deck
    const ropeCoil = makeMesh('deck_rope_coil', makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.26 * S, 0.06 * S], [0.22 * S, 0.12 * S], [0.10 * S, 0.12 * S], [0, 0.08 * S]
    ], 14), matRope);
    ropeCoil.position.set(L.deckW * 0.32, deckTopY - 0.005 * S, deckFrontZ - 0.32 * S);
    animGroup.add(ropeCoil);

    // Glowing Harbor Lantern mounted on front-left corner post
    const lanX = -L.wallW * 0.47 - 0.26 * S;
    const lanY = wallBaseY + 1.88 * S;
    const lanZ = wallFrontZ + 0.14 * S;
    makeStrutBetween('harbor_lantern_arm', [-L.wallW * 0.47, lanY + 0.14 * S, wallFrontZ - 0.06 * S], [lanX, lanY + 0.14 * S, lanZ], 0.025 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('harbor_lantern_chain', [lanX, lanY + 0.14 * S, lanZ], [lanX, lanY + 0.02 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanCap = makeMesh('harbor_lantern_cap', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.11 * S, 0.06 * S], [0.04 * S, 0.11 * S], [0, 0.12 * S]
    ], 10), matIron);
    lanCap.position.set(lanX, lanY - 0.04 * S, lanZ);
    const lanCore = makeMesh('harbor_lantern_core', makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.10 * S], [0.085 * S, 0.20 * S], [0, 0.20 * S]
    ], 10), matGlow, false);
    lanCore.position.set(lanX, lanY - 0.24 * S, lanZ);
    const lanBase = makeMesh('harbor_lantern_base', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 0.05 * S], [0, 0.05 * S]
    ], 10), matIron);
    lanBase.position.set(lanX, lanY - 0.28 * S, lanZ);
    animGroup.add(lanCap, lanCore, lanBase);

    // 8. Coastal Foliage Tufts & Beach Boulders (Strictly inside plinth bounds)
    const tuftGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.28, scaleY: 0.78, scaleZ: 1.12 });
    const rockGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15 });
    const maxPropX = L.plinthW * 0.5 - 0.42 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [ti, tx, tz] of [
        [1, Math.min(maxPropX, L.deckW * 0.44), Math.min(maxPropZ, deckFrontZ + 0.12 * S)],
        [2, -Math.min(maxPropX, L.deckW * 0.46), Math.min(maxPropZ, deckFrontZ + 0.08 * S)],
        [3, Math.min(maxPropX, L.deckW * 0.42), -Math.min(maxPropZ, L.deckD * 0.44)]
    ]) {
        const tuft = makeMesh(`coastal_tuft_${ti}`, tuftGeo, matFlora);
        tuft.position.set(tx, L.plinthH + 0.14 * S, tz);
        animGroup.add(tuft);
    }
    const boulder = makeMesh('coastal_boulder_1', rockGeo, matStone);
    boulder.position.set(-Math.min(maxPropX, L.deckW * 0.40), L.plinthH + 0.12 * S, -Math.min(maxPropZ, L.deckD * 0.44));
    animGroup.add(boulder);
    tuftGeo.dispose();
    rockGeo.dispose();

    // 9. Optional Structure Knob: Crow's-Nest Lookout Mast + Skinned Pirate Flag + Twin-Chain Hanging Sign
    if (hasLookoutAndSign) {
        const mastX = L.wallW * 0.34;
        const mastZ = wallCenterZ - L.wallD * 0.24;
        const mastH = L.wallH + L.pitchH + 1.35 * S;
        const mast = markNamedPart(makeMesh('pirate_lookout_mast', makeLatheProfile([
            [0, 0], [L.rMast * 1.18, 0], [L.rMast, mastH * 0.65], [L.rMast * 0.78, mastH], [0, mastH]
        ], 10), matTimber));
        mast.position.set(mastX, wallBaseY - 0.04 * S, mastZ);
        animGroup.add(mast);

        const nestY = roofBaseY + L.pitchH + 0.42 * S;
        const nest = markNamedPart(makeMesh('pirate_crows_nest', makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.42 * S, 0.38 * S], [0.36 * S, 0.38 * S], [0.30 * S, 0.08 * S], [0, 0.08 * S]
        ], 14), matTimber));
        nest.position.set(mastX, nestY, mastZ);
        const nestRim = makeMesh('crows_nest_iron_rim', makeLatheProfile([
            [0, 0], [0.44 * S, 0], [0.44 * S, 0.06 * S], [0, 0.06 * S]
        ], 14), matIron);
        nestRim.position.set(mastX, nestY + 0.30 * S, mastZ);
        animGroup.add(nest, nestRim);

        // Skinned pirate pennant flag billowing from mast top
        const flagGeo = makeSubdividedSheet(0.86 * S, 0.42 * S, 0.018 * S, {
            segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateZ(-Math.PI * 0.5);
        flagGeo.translate(mastX + L.rMast * 0.5, wallBaseY + mastH - 0.16 * S, mastZ);
        const flagRig = bindAutoSkinByAxis('pirate_pennant_flag', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup, ignoreGroundAlign: true
        });
        if (flagRig && flagRig.mesh) flagRig.mesh.receiveShadow = false;

        // Hanging Pirate Signboard bridged by twin iron chains
        const signX = L.wallW * 0.32;
        const signArmY = wallBaseY + 2.02 * S;
        const signZ = wallFrontZ + 0.46 * S;
        makeStrutBetween('sign_bracket_arm', [signX, signArmY, wallFrontZ - 0.06 * S], [signX, signArmY, signZ + 0.28 * S], 0.03 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('sign_bracket_strut', [signX, signArmY - 0.34 * S, wallFrontZ - 0.04 * S], [signX, signArmY, signZ - 0.04 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const signBoard = markNamedPart(makeMesh('pirate_sign_board', makeRoundedBox(0.76 * S, 0.48 * S, 0.09 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, signArmY - 0.44 * S, signZ);
        animGroup.add(signBoard);

        for (const dx of [-0.22 * S, 0.22 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX + dx, signArmY, signZ], [signX + dx, signArmY - 0.22 * S, signZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.018 * S });
        }

        const anchorMat = makeCanvasDecal('mat_pirate_anchor_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
                bgColor: pal.timber, primaryColor: pal.brass, accentColor: pal.cloth
            });
        }, { width: 512, height: 512, roughness: 0.38, metalness: 0.20 });
        mountSurfaceDecal('sign_anchor_emblem', signBoard, anchorMat, [0.42 * S, 0.38 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, deckTopY, wallFrontZ + 0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, wallCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.95 * S, wallBaseY + 0.92 * S, wallFrontZ + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addAutoCollider([plinth, deckMesh, wallMesh], { name: 'col_hut_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_hut_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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