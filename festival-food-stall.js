// Asset: festival_food_stall | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Miniature vinyl-chibi matsuri festival food stall with flared timber roof, noren curtains, griddle counter, and paper lanterns.
// Static diorama with dual roof silhouettes, night lantern glow, 512px festival motifs, and blind-plug sockets.

export const meta = {
    id: 'festival_food_stall',
    name: 'Festival Food Stall',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'stall', 'festival', 'food', 'market', 'japan', 'matsuri', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matsuri_crimson', options: ['matsuri_crimson', 'indigo_night', 'matcha_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_tile', options: ['flared_tile', 'canopy_awning'] },
        hasLanternsAndStools: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Matsuri Crimson Stall',
            values: { colorway: 'matsuri_crimson', accentColor: '', footprintWidth: 3.4, roofStyle: 'flared_tile', hasLanternsAndStools: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Street Canopy',
            values: { colorway: 'matsuri_crimson', accentColor: '', footprintWidth: 2.8, roofStyle: 'canopy_awning', hasLanternsAndStools: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Festival Pavilion',
            values: { colorway: 'matcha_gold', accentColor: '', footprintWidth: 4.0, roofStyle: 'flared_tile', hasLanternsAndStools: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Market Lanterns',
            values: { colorway: 'indigo_night', accentColor: '#FF9E2C', footprintWidth: 3.7, roofStyle: 'flared_tile', hasLanternsAndStools: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Matcha Awning Kiosk',
            values: { colorway: 'matcha_gold', accentColor: '#FF6B4A', footprintWidth: 3.4, roofStyle: 'canopy_awning', hasLanternsAndStools: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['paper_lantern_post', 'festival_ramen_bowl', 'wooden_market_cart', 'shrine_torii_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matsuri_crimson', 'indigo_night', 'matcha_gold'], 'matsuri_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 2.8, 4.0, 3.4);
    const roofStyle = pick(options.roofStyle, ['flared_tile', 'canopy_awning'], 'flared_tile');
    const hasLanternsAndStools = options.hasLanternsAndStools !== undefined ? Boolean(options.hasLanternsAndStools) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasLanternsAndStools, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        matsuri_crimson: {
            wood: '#9C6B3F', darkWood: '#5A3620', stone: '#78808C', roof: '#344154',
            cloth: '#C93B4B', clothAlt: '#FFF4E0', ceramic: '#E8EDF2', glow: '#FF9E2C'
        },
        indigo_night: {
            wood: '#8A5E3B', darkWood: '#462C1E', stone: '#68717D', roof: '#2A3548',
            cloth: '#2B4C8C', clothAlt: '#F5EBD6', ceramic: '#DCE6F0', glow: '#FFB340'
        },
        matcha_gold: {
            wood: '#A67546', darkWood: '#5C3B22', stone: '#7B827C', roof: '#375447',
            cloth: '#3B7A57', clothAlt: '#FFF2D6', ceramic: '#EFE6D5', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.matsuri_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.22 * S,
        plinthD: 3.65 * S,
        deckW: (footprintWidth + 0.42) * S,
        deckH: 0.14 * S,
        deckD: 2.38 * S,
        deckZ: -0.18 * S,
        stallW: footprintWidth * S,
        stallD: 2.02 * S,
        postH: 2.32 * S,
        postSize: 0.15 * S,
        counterH: 0.94 * S,
        counterD: 0.72 * S,
        counterZ: 0.42 * S,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 2.86 * S,
        pitchH: 1.05 * S,
        roofThick: 0.13 * S,
        roofSag: (roleProfile.roofSag || 0.12) * S
    });

    const matStone = makeMat('mat_stall_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matWood = makeMat('mat_stall_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_stall_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.70, metalness: 0.03 });
    const matRoof = makeMat('mat_stall_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_stall_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matClothAlt = makeMat('mat_stall_cloth_alt', 'cloth_accent', { color: pal.clothAlt, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_stall_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_stall_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_stall_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.22, metalness: 0.05 });
    const matFood = makeMat('mat_stall_food', 'organic_skin', { color: '#E09543', roughness: 0.44, metalness: 0.02 });
    const matLantern = makeMat('mat_stall_lantern', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.34, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEmber = makeMat('mat_stall_ember', 'emissive_core', {
        color: '#4B1F16', roughness: 0.68, metalness: 0.04,
        emissive: '#FF5A1F', emissiveIntensity: nightMode ? 1.30 : 0.42,
        dayEmissive: '#FF5A1F', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FF5A1F', nightEmissiveIntensity: 1.30
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matsuri_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stall_wood) matByName.mat_stall_wood.color.set(p.wood);
        if (matByName.mat_stall_darkwood) matByName.mat_stall_darkwood.color.set(p.darkWood);
        if (matByName.mat_stall_stone) matByName.mat_stall_stone.color.set(p.stone);
        if (matByName.mat_stall_roof) matByName.mat_stall_roof.color.set(p.roof);
        if (matByName.mat_stall_cloth) matByName.mat_stall_cloth.color.set(p.cloth);
        if (matByName.mat_stall_cloth_alt) matByName.mat_stall_cloth_alt.color.set(p.clothAlt);
        if (matByName.mat_stall_ceramic) matByName.mat_stall_ceramic.color.set(p.ceramic);
        if (matByName.mat_stall_lantern) {
            setDayEmissive(matByName.mat_stall_lantern, g, 0.26);
            setNightEmissive(matByName.mat_stall_lantern, g, 1.55);
        }
        if (matByName.mat_stall_ember) {
            setDayEmissive(matByName.mat_stall_ember, '#FF5A1F', 0.42);
            setNightEmissive(matByName.mat_stall_ember, '#FF5A1F', 1.30);
        }
    });

    const plinth = markNamedPart(makeMesh('stall_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckBaseY = L.plinthH - 0.02 * S;
    const deck = markNamedPart(makeMesh('stall_timber_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5), matDarkWood));
    deck.position.set(0, deckBaseY + L.deckH * 0.5, L.deckZ);
    animGroup.add(deck);

    const floorY = deckBaseY + L.deckH;
    const postHalfX = L.stallW * 0.5 - L.postSize * 0.6;
    const postFrontZ = L.deckZ + L.stallD * 0.5 - L.postSize * 0.6;
    const postBackZ = L.deckZ - L.stallD * 0.5 + L.postSize * 0.6;
    const eavesY = floorY + L.postH;

    const footGeo = makeRoundedBox(L.postSize + 0.08 * S, 0.16 * S, L.postSize + 0.08 * S, 0.03 * S, 1, 2.5);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.postH + 0.04 * S, L.postSize, 0.026 * S, 1, 2.55));
    for (const [sx, tagX] of [[-1, 'r'], [1, 'l']]) {
        for (const [pz, tagZ] of [[postFrontZ, 'f'], [postBackZ, 'b']]) {
            const px = sx * postHalfX;
            const foot = makeMesh(`post_foot_${tagX}_${tagZ}`, footGeo, matStone);
            foot.position.set(px, floorY + 0.06 * S, pz);
            const post = makeMesh(`stall_post_${tagX}_${tagZ}`, postGeo, matDarkWood);
            post.position.set(px, floorY + L.postH * 0.5, pz);
            animGroup.add(foot, post);
        }
    }
    footGeo.dispose();
    postGeo.dispose();

    const beamFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.24 * S, 0.14 * S, 0.16 * S, 0.025 * S, 1, 2.55));
    for (const [bz, tag] of [[postFrontZ, 'front'], [postBackZ, 'back']]) {
        const beam = makeMesh(`eaves_beam_${tag}`, beamFBGeo, matDarkWood);
        beam.position.set(0, eavesY - 0.04 * S, bz);
        animGroup.add(beam);
    }
    beamFBGeo.dispose();

    const beamSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, L.stallD + 0.18 * S, 0.024 * S, 1, 2.55));
    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
        const beam = makeMesh(`eaves_beam_${tag}`, beamSideGeo, matDarkWood);
        beam.position.set(sx * postHalfX, eavesY - 0.05 * S, L.deckZ);
        animGroup.add(beam);
    }
    beamSideGeo.dispose();

    for (const [sx, tagX] of [[-1, 'r'], [1, 'l']]) {
        for (const [pz, tagZ] of [[postFrontZ, 'f'], [postBackZ, 'b']]) {
            makeStrutBetween(
                `knee_brace_${tagX}_${tagZ}`,
                [sx * postHalfX, eavesY - 0.44 * S, pz],
                [sx * (postHalfX - 0.34 * S), eavesY - 0.06 * S, pz],
                0.036 * S, matWood, { parent: animGroup, embed: 0.025 * S }
            );
        }
    }

    const counterW = L.stallW - 0.18 * S;
    const counterBase = markNamedPart(makeMesh('stall_counter_base', makeRoundedBox(counterW, L.counterH, L.counterD, 0.04 * S, 2, 2.5, 0.96), matWood));
    counterBase.position.set(0, floorY + L.counterH * 0.5 - 0.015 * S, L.counterZ);
    animGroup.add(counterBase);

    const slatCount = Math.max(4, Math.round(footprintWidth * 1.6));
    const slatGeo = makeRoundedBox(0.06 * S, L.counterH - 0.12 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < slatCount; i++) {
        const t = slatCount > 1 ? i / (slatCount - 1) : 0.5;
        const sx = (t - 0.5) * (counterW - 0.28 * S);
        const slat = makeMesh(`counter_slat_${i + 1}`, slatGeo, matDarkWood);
        slat.position.set(sx, floorY + L.counterH * 0.5, L.counterZ + L.counterD * 0.5 + 0.012 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const counterTopH = 0.11 * S;
    const counterTopW = counterW + 0.24 * S;
    const counterTopD = L.counterD + 0.26 * S;
    const counterTopY = floorY + L.counterH + counterTopH * 0.5 - 0.02 * S;
    const counterTop = markNamedPart(makeMesh('stall_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(counterTopW, counterTopH, counterTopD, 0.03 * S, 2, 2.5)), matDarkWood));
    counterTop.position.set(0, counterTopY, L.counterZ + 0.06 * S);
    animGroup.add(counterTop);

    const counterSurfaceY = counterTopY + counterTopH * 0.5;

    const frontPlaque = markNamedPart(makeMesh('counter_front_plaque', makeRoundedBox(1.18 * S, 0.44 * S, 0.06 * S, 0.02 * S, 2, 2.5), matDarkWood));
    frontPlaque.position.set(0, floorY + L.counterH * 0.52, L.counterZ + L.counterD * 0.5 + 0.042 * S);
    animGroup.add(frontPlaque);

    const plaqueDecalMat = makeCanvasDecal('mat_stall_banner_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cloth;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8BE5C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 104px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MATSURI', w * 0.5, h * 0.44, w - 80);
        ctx2d.fillStyle = '#F6D172';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.fillText('STREET GRILL', w * 0.5, h * 0.74, w - 90);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });
    mountSurfaceDecal('counter_plaque_art', frontPlaque, plaqueDecalMat, [1.06 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const backWallH = 1.18 * S;
    const backWallW = L.stallW - 0.14 * S;
    const backWall = markNamedPart(makeMesh('stall_back_wainscot', makeRoundedBox(backWallW, backWallH, 0.14 * S, 0.03 * S, 2, 2.5), matWood));
    backWall.position.set(0, floorY + backWallH * 0.5 - 0.015 * S, postBackZ);
    animGroup.add(backWall);

    const backTrimGeo = makeRoundedBox(backWallW + 0.06 * S, 0.08 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    const backRailTop = makeMesh('back_wall_rail_top', backTrimGeo, matDarkWood);
    backRailTop.position.set(0, floorY + backWallH, postBackZ);
    animGroup.add(backRailTop);
    backTrimGeo.dispose();

    const backShelf = makeMesh('stall_back_prep_shelf', makeRecessedPanel(backWallW * 0.76, 0.48 * S, 0.30 * S, 0.05 * S, 0.22 * S, 0.015 * S, { face: '+z' }), matDarkWood);
    backShelf.position.set(0, floorY + backWallH + 0.46 * S, postBackZ + 0.14 * S);
    animGroup.add(backShelf);

    for (const sx of [-0.62, 0, 0.62]) {
        const backBrace = makeMesh(`back_exterior_rib_${sx < 0 ? 'r' : sx > 0 ? 'l' : 'c'}`, makeRoundedBox(0.08 * S, backWallH - 0.10 * S, 0.05 * S, 0.014 * S, 1, 2.5), matDarkWood);
        backBrace.position.set(sx * (backWallW * 0.5), floorY + backWallH * 0.5, postBackZ - 0.085 * S);
        animGroup.add(backBrace);
    }

    const griddleX = -L.stallW * 0.22;
    const griddleZ = L.counterZ + 0.03 * S;
    const griddleFrame = markNamedPart(makeMesh('stall_griddle_frame', makeRecessedPanel(0.92 * S, 0.16 * S, 0.56 * S, 0.06 * S, 0.08 * S, 0.015 * S, { face: '+y' }), matIron));
    griddleFrame.position.set(griddleX, counterSurfaceY + 0.065 * S, griddleZ);
    animGroup.add(griddleFrame);

    const emberBed = makeMesh('griddle_ember_bed', makeRoundedBox(0.76 * S, 0.05 * S, 0.42 * S, 0.012 * S, 1, 2.5), matEmber, false);
    emberBed.position.set(griddleX, counterSurfaceY + 0.085 * S, griddleZ);
    animGroup.add(emberBed);

    const griddlePlate = makeMesh('griddle_iron_plate', makeRoundedBox(0.84 * S, 0.04 * S, 0.48 * S, 0.012 * S, 1, 2.5), matIron);
    griddlePlate.position.set(griddleX, counterSurfaceY + 0.135 * S, griddleZ);
    animGroup.add(griddlePlate);

    const snackGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
    for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 3; col++) {
            const snack = makeMesh(`griddle_snack_${row * 3 + col + 1}`, snackGeo, matFood);
            snack.position.set(griddleX + (col - 1) * 0.18 * S, counterSurfaceY + 0.18 * S, griddleZ + (row - 0.5) * 0.17 * S);
            animGroup.add(snack);
        }
    }
    snackGeo.dispose();

    const potX = L.stallW * 0.16;
    const potZ = L.counterZ + 0.02 * S;
    const potProfile = [
        [0, 0], [0.16 * S, 0], [0.22 * S, 0.06 * S], [0.23 * S, 0.20 * S],
        [0.25 * S, 0.24 * S], [0.21 * S, 0.25 * S], [0, 0.25 * S]
    ];
    const brothPot = markNamedPart(makeMesh('stall_broth_pot', makeLatheProfile(potProfile, 14), matIron));
    brothPot.position.set(potX, counterSurfaceY - 0.01 * S, potZ);
    animGroup.add(brothPot);

    const lidProfile = [[0, 0], [0.22 * S, 0], [0.20 * S, 0.05 * S], [0.05 * S, 0.07 * S], [0.06 * S, 0.12 * S], [0, 0.12 * S]];
    const potLid = makeMesh('broth_pot_lid', makeLatheProfile(lidProfile, 14), matWood);
    potLid.position.set(potX + 0.04 * S, counterSurfaceY + 0.23 * S, potZ - 0.02 * S);
    potLid.rotation.z = -0.14;
    animGroup.add(potLid);

    const bowlProfile = [[0, 0], [0.065 * S, 0], [0.072 * S, 0.025 * S], [0.115 * S, 0.075 * S], [0.12 * S, 0.095 * S], [0, 0.095 * S]];
    const bowlGeo = makeLatheProfile(bowlProfile, 12);
    for (let bi = 0; bi < 3; bi++) {
        const bowl = makeMesh(`counter_bowl_${bi + 1}`, bowlGeo, matCeramic);
        bowl.position.set(L.stallW * 0.34, counterSurfaceY - 0.01 * S + bi * 0.068 * S, L.counterZ + 0.12 * S);
        animGroup.add(bowl);
    }
    bowlGeo.dispose();

    const bottleProfile = [[0, 0], [0.036 * S, 0], [0.040 * S, 0.11 * S], [0.018 * S, 0.15 * S], [0.022 * S, 0.18 * S], [0, 0.18 * S]];
    const bottleGeo = makeLatheProfile(bottleProfile, 10);
    for (let ci = 0; ci < 3; ci++) {
        const bottle = makeMesh(`condiment_bottle_${ci + 1}`, bottleGeo, ci === 1 ? matCloth : matCeramic);
        bottle.position.set(L.stallW * 0.30 + (ci - 1) * 0.095 * S, counterSurfaceY - 0.01 * S, L.counterZ - 0.14 * S);
        animGroup.add(bottle);
    }
    bottleGeo.dispose();

    const norenRodY = eavesY - 0.14 * S;
    const norenRodZ = postFrontZ + 0.11 * S;
    makeStrutBetween('noren_curtain_rod', [-postHalfX - 0.06 * S, norenRodY, norenRodZ], [postHalfX + 0.06 * S, norenRodY, norenRodZ], 0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    const crestMat = makeCanvasDecal('mat_noren_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.clothAlt, primaryColor: pal.cloth, accentColor: '#D4A24C' });
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.05, clipCircle: true });

    const norenCount = 4;
    const norenSpanW = L.stallW - 0.24 * S;
    const norenGap = 0.07 * S;
    const norenPanelW = (norenSpanW - (norenCount - 1) * norenGap) / norenCount;
    const norenH = 0.50 * S;
    const norenGeo = makeSubdividedSheet(norenPanelW, norenH, 0.022 * S, {
        segX: 4, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
        curveZ: 0.03 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
    });
    for (let ni = 0; ni < norenCount; ni++) {
        const nx = -norenSpanW * 0.5 + norenPanelW * 0.5 + ni * (norenPanelW + norenGap);
        const panel = makeMesh(`noren_panel_${ni + 1}`, norenGeo, ni % 2 === 0 ? matCloth : matClothAlt);
        panel.position.set(nx, norenRodY + 0.01 * S, norenRodZ);
        animGroup.add(panel);
        if (ni === 1 || ni === 2) {
            mountSurfaceDecal(`noren_crest_${ni}`, panel, crestMat, [Math.min(norenPanelW * 0.68, 0.34 * S), Math.min(norenPanelW * 0.68, 0.34 * S)], {
                face: '+z', shape: 'circle', offsetUV: [0, -0.02 * S], surfaceOffset: 0.018 * S, parent: animGroup
            });
        }
    }
    norenGeo.dispose();

    let roofTopY = eavesY + L.pitchH;
    if (roofStyle === 'flared_tile') {
        const roofBaseY = eavesY - 0.04 * S;
        const roofMesh = markNamedPart(makeMesh('stall_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, L.deckZ);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('stall_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.20 * S, 0.035 * S, 2, 2.5)), matDarkWood);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.deckZ);
        animGroup.add(ridgeBeam);
        roofTopY = roofBaseY + L.pitchH + 0.16 * S;

        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.26 * S, 0.18 * S, 0.03 * S, 2, 2.4, 0.78));
        for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
            const finial = makeMesh(`ridge_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(sx * (L.roofW * 0.5 + 0.04 * S), roofBaseY + L.pitchH + 0.18 * S, L.deckZ);
            finial.rotation.z = -sx * 0.18;
            animGroup.add(finial);
        }
        finialGeo.dispose();

        const gHalfD = L.stallD * 0.48;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.stallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
            const gable = makeMesh(`stall_gable_${tag}`, gableGeo, matWood);
            gable.position.set(sx * (postHalfX - 0.02 * S), roofBaseY, L.deckZ);
            animGroup.add(gable);
        }
        gableGeo.dispose();
    } else {
        const awningSlope = 0.24;
        const awningBaseY = eavesY + 0.24 * S;
        const awningDeck = markNamedPart(makeMesh('stall_canopy_awning', makeRoundedBox(L.roofW, 0.12 * S, L.roofD, 0.04 * S, 2, 2.4), matCloth));
        awningDeck.position.set(0, awningBaseY, L.deckZ + 0.04 * S);
        awningDeck.rotation.x = awningSlope;
        animGroup.add(awningDeck);

        const stripeCount = 5;
        const stripeW = (L.roofW - 0.22 * S) / (stripeCount * 2 - 1);
        const stripeGeo = makeRoundedBox(stripeW, 0.035 * S, L.roofD - 0.06 * S, 0.012 * S, 1, 2.5);
        for (let si = 0; si < stripeCount; si++) {
            const sx = -L.roofW * 0.5 + 0.11 * S + stripeW * 0.5 + si * stripeW * 2;
            const stripe = makeMesh(`awning_stripe_${si + 1}`, stripeGeo, matClothAlt);
            stripe.position.set(sx, awningBaseY + 0.062 * S, L.deckZ + 0.04 * S);
            stripe.rotation.x = awningSlope;
            animGroup.add(stripe);
        }
        stripeGeo.dispose();

        for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
            makeStrutBetween(
                `awning_rear_prop_${tag}`,
                [sx * postHalfX, eavesY - 0.02 * S, postBackZ],
                [sx * postHalfX, awningBaseY + Math.sin(awningSlope) * (L.roofD * 0.36), postBackZ],
                0.05 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S }
            );
        }
        roofTopY = awningBaseY + Math.sin(awningSlope) * (L.roofD * 0.5) + 0.08 * S;
    }

    const crateX = Math.max(-(L.plinthW * 0.5 - 0.36 * S), -(L.deckW * 0.5 - 0.32 * S));
    const crateZ = Math.max(-(L.plinthD * 0.5 - 0.38 * S), postBackZ - 0.42 * S);
    const supplyCrate = markNamedPart(makeMesh('back_supply_crate', makeRoundedBox(0.56 * S, 0.44 * S, 0.50 * S, 0.03 * S, 2, 2.5), matWood));
    supplyCrate.position.set(crateX, L.plinthH + 0.20 * S, crateZ);
    supplyCrate.rotation.y = 0.18;
    animGroup.add(supplyCrate);

    const kegProfile = [[0, 0], [0.16 * S, 0], [0.21 * S, 0.14 * S], [0.22 * S, 0.26 * S], [0.17 * S, 0.42 * S], [0, 0.42 * S]];
    const backKeg = makeMesh('back_sake_keg', makeLatheProfile(kegProfile, 12), matClothAlt);
    backKeg.position.set(crateX + 0.54 * S, L.plinthH - 0.015 * S, crateZ + 0.04 * S);
    animGroup.add(backKeg);

    if (hasLanternsAndStools) {
        const lanternProfile = [
            [0, 0], [0.09 * S, 0], [0.10 * S, 0.04 * S], [0.19 * S, 0.12 * S],
            [0.21 * S, 0.24 * S], [0.19 * S, 0.36 * S], [0.10 * S, 0.44 * S],
            [0.09 * S, 0.48 * S], [0, 0.48 * S]
        ];
        const lanternGeo = makeLatheProfile(lanternProfile, 14);
        const capGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.05 * S], [0, 0.05 * S]], 12);

        const poleX = Math.min(L.plinthW * 0.5 - 0.34 * S, postHalfX + 0.38 * S);
        const poleZ = Math.min(L.plinthD * 0.5 - 0.42 * S, postFrontZ + 0.36 * S);
        const poleH = L.postH + 0.58 * S;
        const lanternPole = markNamedPart(makeMesh('festival_lantern_pole', makeRoundedBox(0.11 * S, poleH, 0.11 * S, 0.025 * S, 1, 2.5), matDarkWood));
        lanternPole.position.set(poleX, L.plinthH + poleH * 0.5 - 0.02 * S, poleZ);
        animGroup.add(lanternPole);

        const armY = L.plinthH + poleH - 0.16 * S;
        const armTipZ = Math.min(L.plinthD * 0.5 - 0.24 * S, poleZ + 0.44 * S);
        makeStrutBetween('lantern_pole_arm', [poleX, armY, poleZ - 0.08 * S], [poleX, armY, armTipZ], 0.036 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_pole_brace', [poleX, armY - 0.34 * S, poleZ], [poleX, armY, poleZ + 0.28 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const heroLanternY = armY - 0.62 * S;
        makeStrutBetween('hero_lantern_cord', [poleX, armY, armTipZ - 0.06 * S], [poleX, heroLanternY + 0.46 * S, armTipZ - 0.06 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const heroLantern = markNamedPart(makeMesh('hero_chochin_lantern', lanternGeo, matLantern, false));
        heroLantern.position.set(poleX, heroLanternY, armTipZ - 0.06 * S);
        const heroCapTop = makeMesh('hero_lantern_cap_top', capGeo, matIron);
        heroCapTop.position.set(poleX, heroLanternY + 0.44 * S, armTipZ - 0.06 * S);
        const heroCapBot = makeMesh('hero_lantern_cap_bot', capGeo, matIron);
        heroCapBot.position.set(poleX, heroLanternY - 0.01 * S, armTipZ - 0.06 * S);
        animGroup.add(heroLantern, heroCapTop, heroCapBot);

        for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
            const lx = sx * (postHalfX - 0.26 * S);
            const lz = postFrontZ + 0.24 * S;
            const ly = eavesY - 0.60 * S;
            makeStrutBetween(`eaves_lantern_cord_${tag}`, [lx, eavesY - 0.04 * S, lz], [lx, ly + 0.34 * S, lz], 0.01 * S, matIron, { parent: animGroup, embed: 0.015 * S });
            const eLantern = makeMesh(`eaves_lantern_${tag}`, lanternGeo, matLantern, false);
            eLantern.position.set(lx, ly, lz);
            eLantern.scale.set(0.72, 0.72, 0.72);
            animGroup.add(eLantern);
        }
        lanternGeo.dispose();
        capGeo.dispose();

        const stoolZ = Math.min(L.plinthD * 0.5 - 0.34 * S, L.counterZ + L.counterD * 0.5 + 0.56 * S);
        const stoolH = 0.48 * S;
        const seatGeo = makeLatheProfile([[0, 0], [0.21 * S, 0], [0.22 * S, 0.04 * S], [0.20 * S, 0.07 * S], [0, 0.07 * S]], 12);
        for (const [si, sx] of [[1, -0.58 * S], [2, 0.46 * S]]) {
            const clampedX = clamp(sx, -(L.plinthW * 0.5 - 0.32 * S), L.plinthW * 0.5 - 0.32 * S, sx);
            const seat = markNamedPart(makeMesh(`customer_stool_${si}`, seatGeo, matWood));
            seat.position.set(clampedX, L.plinthH + stoolH - 0.06 * S, stoolZ);
            animGroup.add(seat);
            for (let li = 0; li < 4; li++) {
                const ang = (li + 0.5) * Math.PI * 0.5;
                makeStrutBetween(
                    `stool_${si}_leg_${li + 1}`,
                    [clampedX + Math.cos(ang) * 0.13 * S, L.plinthH + stoolH - 0.04 * S, stoolZ + Math.sin(ang) * 0.13 * S],
                    [clampedX + Math.cos(ang) * 0.18 * S, L.plinthH - 0.015 * S, stoolZ + Math.sin(ang) * 0.18 * S],
                    0.026 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S }
                );
            }
        }
        seatGeo.dispose();

        const menuX = Math.max(-(L.plinthW * 0.5 - 0.38 * S), -(postHalfX + 0.34 * S));
        const menuZ = Math.min(L.plinthD * 0.5 - 0.40 * S, postFrontZ + 0.30 * S);
        const menuBoard = markNamedPart(makeMesh('side_menu_board', makeRoundedBox(0.56 * S, 0.78 * S, 0.08 * S, 0.02 * S, 2, 2.5), matDarkWood));
        menuBoard.position.set(menuX, L.plinthH + 0.42 * S, menuZ);
        menuBoard.rotation.set(-0.16, 0.38, 0);
        animGroup.add(menuBoard);

        const menuBackLeg = makeMesh('side_menu_back_leg', makeRoundedBox(0.46 * S, 0.74 * S, 0.05 * S, 0.015 * S, 1, 2.5), matWood);
        menuBackLeg.position.set(menuX - 0.09 * S, L.plinthH + 0.40 * S, menuZ - 0.22 * S);
        menuBackLeg.rotation.set(0.20, 0.38, 0);
        animGroup.add(menuBackLeg);

        const menuDecalMat = makeCanvasDecal('mat_menu_board_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.cloth;
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = pal.cloth;
            ctx2d.font = 'bold 54px serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('MENU', w * 0.5, 86, w - 64);
            ctx2d.fillStyle = '#3A281E';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('TAKOYAKI', w * 0.5, 178, w - 64);
            ctx2d.fillText('RAMEN BOWL', w * 0.5, 250, w - 64);
            ctx2d.fillText('YAKITORI', w * 0.5, 322, w - 64);
        }, { width: 256, height: 384, roughness: 0.54, metalness: 0.04 });
        mountSurfaceDecal('side_menu_graphic', menuBoard, menuDecalMat, [0.46 * S, 0.66 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.02 * S, L.deckZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, counterSurfaceY + 0.01 * S, L.counterZ + 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_stall_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_stall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}