// Asset: takoyaki_grill_stall | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Japanese yatai takoyaki grill stall with dimpled iron griddle,
// noren curtains, flared tiled roof / shed awning option, chochin lanterns & customer stools.

export const meta = {
    id: 'takoyaki_grill_stall',
    name: 'Takoyaki Grill Stall',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets', 'street_food_stall'],
    sceneTags: ['stall', 'takoyaki', 'yatai', 'japan', 'feudal_japan', 'food', 'market', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'festival_crimson', options: ['festival_crimson', 'indigo_yatai', 'matcha_bamboo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'tiled_gabled', options: ['tiled_gabled', 'sloped_awning'] },
        hasLanternsAndStools: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Festival Crimson Yatai',
            values: { colorway: 'festival_crimson', accentColor: '', stallWidth: 3.4, roofStyle: 'tiled_gabled', hasLanternsAndStools: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bamboo Stand',
            values: { colorway: 'matcha_bamboo', accentColor: '', stallWidth: 2.8, roofStyle: 'sloped_awning', hasLanternsAndStools: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Indigo Pavilion',
            values: { colorway: 'indigo_yatai', accentColor: '', stallWidth: 4.0, roofStyle: 'tiled_gabled', hasLanternsAndStools: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Market Lantern Glow',
            values: { colorway: 'festival_crimson', accentColor: '#FF9E2C', stallWidth: 3.1, roofStyle: 'tiled_gabled', hasLanternsAndStools: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Awning Street Stall',
            values: { colorway: 'indigo_yatai', accentColor: '#FF6B4A', stallWidth: 3.7, roofStyle: 'sloped_awning', hasLanternsAndStools: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ramen_yatai_cart', 'festival_paper_lantern', 'wooden_izakaya_stool', 'stone_torii_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['festival_crimson', 'indigo_yatai', 'matcha_bamboo'], 'festival_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallWidth = clamp(options.stallWidth, 2.8, 4.0, 3.4);
    const roofStyle = pick(options.roofStyle, ['tiled_gabled', 'sloped_awning'], 'tiled_gabled');
    const hasLanternsAndStools = options.hasLanternsAndStools !== undefined ? Boolean(options.hasLanternsAndStools) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallWidth, roofStyle, hasLanternsAndStools, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        festival_crimson: {
            woodLight: '#C8925A', woodDark: '#6A4024', stone: '#787E86',
            roof: '#38414C', noren: '#C4343D', norenTrim: '#FFF4E0',
            lantern: '#FF6B42', glow: '#FF9E2C'
        },
        indigo_yatai: {
            woodLight: '#B98755', woodDark: '#563622', stone: '#707780',
            roof: '#2E3A4A', noren: '#2A4E82', norenTrim: '#F5EFE2',
            lantern: '#FF844B', glow: '#FFB140'
        },
        matcha_bamboo: {
            woodLight: '#D2A868', woodDark: '#6E4C2A', stone: '#7E837B',
            roof: '#3A4D43', noren: '#3B7852', norenTrim: '#FFF8E8',
            lantern: '#FF914D', glow: '#FFC24A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.festival_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (stallWidth + 1.35) * S,
        plinthH: 0.22 * S,
        plinthD: 3.55 * S,
        stallW: stallWidth * S,
        stallD: 1.85 * S,
        stallZ: -0.22 * S,
        counterH: 0.92 * S,
        eaveH: 2.28 * S,
        postThick: 0.16 * S,
        roofW: (stallWidth + 0.88) * S,
        roofD: 2.95 * S,
        pitchH: 1.12 * S,
        roofThick: 0.15 * S,
        roofSag: (roleProfile.roofSag || 0.13) * S,
        grillW: 1.16 * S,
        grillH: 0.18 * S,
        grillD: 0.66 * S,
        rBall: 0.052 * S,
        rLantern: 0.145 * S,
        rFlue: 0.085 * S,
        rBarrel: 0.20 * S
    });

    const matStone = makeMat('mat_stall_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matWoodLight = makeMat('mat_stall_wood_light', 'wood_natural', { color: pal.woodLight, roughness: 0.74, metalness: 0.02 });
    const matWoodDark = makeMat('mat_stall_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.70, metalness: 0.03 });
    const matNoren = makeMat('mat_stall_noren', 'cloth_accent', { color: pal.noren, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_stall_cream', 'secondary_trim', { color: pal.norenTrim, roughness: 0.56, metalness: 0.02 });
    const matRoof = makeMat('mat_stall_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.08, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_stall_iron', 'metal_hardware', { color: '#333840', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matCopper = makeMat('mat_stall_copper', 'metal_hardware', { color: '#C87D44', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matTakoyaki = makeMat('mat_takoyaki_ball', 'organic_skin', { color: '#D4843E', roughness: 0.44, metalness: 0.02 });
    const matSauce = makeMat('mat_takoyaki_sauce', 'secondary_trim', { color: '#4A2012', roughness: 0.14, metalness: 0.05 });
    const matMayo = makeMat('mat_takoyaki_mayo', 'secondary_trim', { color: '#FFF0C2', roughness: 0.22, metalness: 0.02 });
    const matLanternGlow = makeMat('mat_lantern_paper', 'emissive_core', {
        color: pal.lantern, roughness: 0.32, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEmberGlow = makeMat('mat_grill_embers', 'emissive_core', {
        color: '#FF5A1F', roughness: 0.22, metalness: 0.02,
        emissive: '#FF5A1F', emissiveIntensity: nightMode ? 1.85 : 0.48,
        dayEmissive: '#FF5A1F', dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.festival_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stall_wood_light) matByName.mat_stall_wood_light.color.set(p.woodLight);
        if (matByName.mat_stall_wood_dark) matByName.mat_stall_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stall_stone) matByName.mat_stall_stone.color.set(p.stone);
        if (matByName.mat_stall_roof) matByName.mat_stall_roof.color.set(p.roof);
        if (matByName.mat_stall_noren) matByName.mat_stall_noren.color.set(p.noren);
        if (matByName.mat_stall_cream) matByName.mat_stall_cream.color.set(p.norenTrim);
        if (matByName.mat_lantern_paper) {
            matByName.mat_lantern_paper.color.set(p.lantern);
            setDayEmissive(matByName.mat_lantern_paper, p.lantern, 0.18);
            setNightEmissive(matByName.mat_lantern_paper, g, 1.55);
        }
        if (matByName.mat_grill_embers) {
            setDayEmissive(matByName.mat_grill_embers, '#FF5A1F', 0.48);
            setNightEmissive(matByName.mat_grill_embers, g, 1.85);
        }
    });

    const baseY = L.plinthH - 0.02 * S;
    const stallFrontZ = L.stallZ + L.stallD * 0.5;
    const stallBackZ = L.stallZ - L.stallD * 0.5;
    const counterTopY = baseY + L.counterH + 0.095 * S;
    const roofBaseY = baseY + L.eaveH - 0.05 * S;

    const plinth = markNamedPart(makeMesh(
        'stall_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const woodDeck = makeMesh(
        'stall_wood_deck',
        makeRoundedBox(L.stallW + 0.46 * S, 0.045 * S, L.stallD + 0.52 * S, 0.015 * S, 1, 2.5),
        matWoodDark
    );
    woodDeck.position.set(0, L.plinthH + 0.012 * S, L.stallZ + 0.06 * S);
    animGroup.add(woodDeck);

    const counterBody = markNamedPart(makeMesh(
        'stall_counter_body',
        makeRoundedBox(L.stallW, L.counterH, L.stallD, 0.045 * S, 2, 2.45, 0.96),
        matWoodLight
    ));
    counterBody.position.set(0, baseY + L.counterH * 0.5, L.stallZ);
    animGroup.add(counterBody);

    const frontKick = makeMesh(
        'stall_base_kickplate',
        makeRoundedBox(L.stallW + 0.08 * S, 0.16 * S, L.stallD + 0.08 * S, 0.025 * S, 1, 2.5),
        matWoodDark
    );
    frontKick.position.set(0, baseY + 0.08 * S, L.stallZ);
    animGroup.add(frontKick);

    const battenGeoF = makeRoundedBox(L.stallW - 0.18 * S, 0.065 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    for (const [bi, by] of [0.34, 0.64].entries()) {
        const bf = makeMesh(`counter_front_batten_${bi + 1}`, battenGeoF, matWoodDark);
        bf.position.set(0, baseY + by * S, stallFrontZ + 0.015 * S);
        animGroup.add(bf);
    }
    battenGeoF.dispose();

    const countertop = markNamedPart(makeMesh(
        'stall_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.24 * S, 0.11 * S, L.stallD + 0.34 * S, 0.035 * S, 2, 2.4)),
        matWoodLight
    ));
    countertop.position.set(0, baseY + L.counterH + 0.04 * S, L.stallZ + 0.10 * S);
    animGroup.add(countertop);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick, L.eaveH + 0.06 * S, L.postThick, 0.028 * S, 1, 2.55));
    const postX = L.stallW * 0.46;
    const postZF = stallFrontZ - 0.08 * S;
    const postZB = stallBackZ + 0.08 * S;
    for (const [sx, tagX] of [[-1, 'r'], [1, 'l']]) {
        for (const [sz, tagZ] of [[postZF, 'f'], [postZB, 'b']]) {
            const post = makeMesh(`stall_post_${tagX}_${tagZ}`, postGeo, matWoodDark);
            post.position.set(sx * postX, baseY + L.eaveH * 0.5, sz);
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const beamFront = makeMesh('stall_beam_front', bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.32 * S, 0.15 * S, 0.16 * S, 0.026 * S, 1, 2.5)), matWoodDark);
    beamFront.position.set(0, baseY + L.eaveH - 0.06 * S, postZF);
    const beamBack = makeMesh('stall_beam_back', bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.32 * S, 0.15 * S, 0.16 * S, 0.026 * S, 1, 2.5)), matWoodDark);
    beamBack.position.set(0, baseY + L.eaveH - 0.06 * S, postZB);
    animGroup.add(beamFront, beamBack);

    const sideBeamGeo = makeRoundedBox(0.14 * S, 0.14 * S, L.stallD + 0.24 * S, 0.024 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sb = makeMesh(`stall_beam_side_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matWoodDark);
        sb.position.set(sx * postX, baseY + L.eaveH - 0.06 * S, L.stallZ);
        animGroup.add(sb);
        makeStrutBetween(
            `knee_brace_f_${sx > 0 ? 'l' : 'r'}`,
            [sx * postX, baseY + L.eaveH - 0.48 * S, postZF],
            [sx * (postX - 0.36 * S), baseY + L.eaveH - 0.08 * S, postZF],
            0.036 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S }
        );
    }
    sideBeamGeo.dispose();

    const backUpperWall = markNamedPart(makeMesh(
        'stall_back_wall',
        makeRoundedBox(L.stallW - 0.18 * S, L.eaveH - L.counterH - 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.5),
        matWoodLight
    ));
    backUpperWall.position.set(0, baseY + L.counterH + (L.eaveH - L.counterH) * 0.5, postZB);
    animGroup.add(backUpperWall);

    const backPantryDoor = makeMesh(
        'stall_back_pantry_panel',
        makeRecessedPanel(1.18 * S, 0.66 * S, 0.12 * S, 0.08 * S, 0.06 * S, 0.015 * S, { face: '-z' }),
        matWoodDark
    );
    backPantryDoor.position.set(0.32 * S, baseY + 0.50 * S, stallBackZ - 0.02 * S);
    animGroup.add(backPantryDoor);

    const backShelf = makeMesh(
        'stall_interior_shelf',
        makeRoundedBox(L.stallW - 0.36 * S, 0.06 * S, 0.32 * S, 0.015 * S, 1, 2.5),
        matWoodDark
    );
    backShelf.position.set(0, baseY + L.counterH + 0.62 * S, postZB + 0.20 * S);
    animGroup.add(backShelf);

    const sideShelfX = -(L.stallW * 0.5 + 0.22 * S);
    const sideShelf = markNamedPart(makeMesh(
        'stall_side_prep_shelf',
        makeRoundedBox(0.38 * S, 0.07 * S, 0.92 * S, 0.02 * S, 1, 2.5),
        matWoodLight
    ));
    sideShelf.position.set(sideShelfX, baseY + L.counterH - 0.02 * S, L.stallZ + 0.05 * S);
    animGroup.add(sideShelf);
    for (const dz of [-0.30 * S, 0.30 * S]) {
        makeStrutBetween(
            `side_shelf_brace_${dz > 0 ? 'f' : 'b'}`,
            [-L.stallW * 0.48, baseY + L.counterH - 0.38 * S, L.stallZ + 0.05 * S + dz],
            [sideShelfX - 0.12 * S, baseY + L.counterH - 0.04 * S, L.stallZ + 0.05 * S + dz],
            0.028 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S }
        );
    }

    const grillX = -0.26 * S;
    const grillZ = L.stallZ + 0.04 * S;
    const grillBase = markNamedPart(makeMesh(
        'takoyaki_grill_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.grillW, L.grillH, L.grillD, 0.03 * S, 2, 2.5)),
        matIron
    ));
    grillBase.position.set(grillX, counterTopY + L.grillH * 0.5 - 0.01 * S, grillZ);
    animGroup.add(grillBase);

    const emberBay = makeMesh(
        'takoyaki_ember_bay',
        makeRecessedPanel(L.grillW * 0.72, L.grillH * 0.56, 0.08 * S, 0.025 * S, 0.04 * S, 0.008 * S, { face: '+z' }),
        matIron
    );
    emberBay.position.set(grillX, counterTopY + L.grillH * 0.48, grillZ + L.grillD * 0.5 + 0.01 * S);
    const emberCore = makeMesh(
        'takoyaki_ember_core',
        makeRoundedBox(L.grillW * 0.62, L.grillH * 0.34, 0.03 * S, 0.008 * S, 1, 2.6),
        matEmberGlow, false
    );
    emberCore.position.set(grillX, counterTopY + L.grillH * 0.48, grillZ + L.grillD * 0.5 + 0.018 * S);
    animGroup.add(emberBay, emberCore);

    const plateY = counterTopY + L.grillH + 0.012 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grillW * 0.45, 0.048 * S, L.grillD * 0.84, 0.014 * S, 1, 2.5));
    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0 });
    const sauceCapGeo = makeSmoothBlob(L.rBall * 0.72, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.42, scaleZ: 1.05 });

    for (const [pi, pxOff] of [-L.grillW * 0.24, L.grillW * 0.24].entries()) {
        const plate = makeMesh(`takoyaki_griddle_${pi + 1}`, plateGeo, matIron);
        plate.position.set(grillX + pxOff, plateY, grillZ);
        animGroup.add(plate);
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 3; c++) {
                const bx = grillX + pxOff + (c - 1) * 0.145 * S;
                const bz = grillZ + (r - 0.5) * 0.21 * S;
                const ball = makeMesh(`takoyaki_ball_${pi}_${r}_${c}`, ballGeo, matTakoyaki);
                ball.position.set(bx, plateY + 0.044 * S, bz);
                ball.rotation.y = (rand() - 0.5) * 0.6;
                animGroup.add(ball);
                if (pi === 1) {
                    const cap = makeMesh(`takoyaki_sauce_cap_${r}_${c}`, sauceCapGeo, matSauce, false);
                    cap.position.set(bx, plateY + 0.078 * S, bz);
                    animGroup.add(cap);
                }
            }
        }
    }
    plateGeo.dispose();

    const trayX = L.stallW * 0.27;
    const trayZ = L.stallZ + 0.22 * S;
    const trayGeo = makeRoundedBox(0.32 * S, 0.045 * S, 0.18 * S, 0.015 * S, 1, 2.4, 1.18);
    for (const [ti, txOff, tzOff, rotY] of [[1, 0, 0, 0.12], [2, 0.26 * S, -0.24 * S, -0.18]]) {
        const tray = makeMesh(`takoyaki_boat_tray_${ti}`, trayGeo, matWoodLight);
        tray.position.set(trayX + txOff, counterTopY + 0.016 * S, trayZ + tzOff);
        tray.rotation.y = rotY;
        animGroup.add(tray);
        for (const dx of [-0.065 * S, 0.065 * S]) {
            const tb = makeMesh(`served_takoyaki_${ti}_${dx > 0 ? 'l' : 'r'}`, ballGeo, matTakoyaki);
            tb.position.set(trayX + txOff + dx * Math.cos(rotY), counterTopY + 0.066 * S, trayZ + tzOff - dx * Math.sin(rotY));
            const tc = makeMesh(`served_sauce_${ti}_${dx > 0 ? 'l' : 'r'}`, sauceCapGeo, matSauce, false);
            tc.position.set(tb.position.x, counterTopY + 0.098 * S, tb.position.z);
            animGroup.add(tb, tc);
        }
    }
    trayGeo.dispose(); ballGeo.dispose(); sauceCapGeo.dispose();

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.14 * S],
        [0.030 * S, 0.18 * S], [0.012 * S, 0.24 * S], [0, 0.24 * S]
    ], 12);
    const sauceBottle = makeMesh('condiment_sauce_bottle', bottleGeo, matSauce);
    sauceBottle.position.set(trayX - 0.18 * S, counterTopY - 0.008 * S, L.stallZ - 0.24 * S);
    const mayoBottle = makeMesh('condiment_mayo_bottle', bottleGeo, matMayo);
    mayoBottle.position.set(trayX - 0.05 * S, counterTopY - 0.008 * S, L.stallZ - 0.28 * S);
    animGroup.add(sauceBottle, mayoBottle);
    bottleGeo.dispose();

    const pitcherGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.072 * S, 0.10 * S], [0.088 * S, 0.22 * S],
        [0.080 * S, 0.23 * S], [0.050 * S, 0.22 * S], [0, 0.20 * S]
    ], 14);
    const batterPitcher = makeMesh('batter_pitcher_chakkiri', pitcherGeo, matCopper);
    batterPitcher.position.set(grillX - L.grillW * 0.5 - 0.16 * S, counterTopY - 0.008 * S, grillZ - 0.06 * S);
    animGroup.add(batterPitcher);
    pitcherGeo.dispose();

    const hoodY = baseY + L.eaveH - 0.44 * S;
    const exhaustHood = markNamedPart(makeMesh(
        'grill_exhaust_hood',
        makeRoundedBox(L.grillW * 0.92, 0.28 * S, L.grillD * 0.96, 0.04 * S, 2, 2.45, 0.56),
        matCopper
    ));
    exhaustHood.position.set(grillX, hoodY, grillZ);
    animGroup.add(exhaustHood);

    const flueTopY = roofBaseY + (roofStyle === 'tiled_gabled' ? L.pitchH + 0.52 * S : 0.96 * S);
    const flueGeo = makeLatheProfile([
        [0, 0], [L.rFlue, 0], [L.rFlue, flueTopY - hoodY], [0, flueTopY - hoodY]
    ], 12);
    const fluePipe = markNamedPart(makeMesh('grill_chimney_flue', flueGeo, matIron));
    fluePipe.position.set(grillX, hoodY + 0.08 * S, grillZ);
    const flueCap = makeMesh(
        'grill_chimney_cap',
        makeLatheProfile([
            [0, 0], [L.rFlue * 1.95, 0], [L.rFlue * 1.85, 0.03 * S], [L.rFlue * 0.45, 0.13 * S], [0, 0.14 * S]
        ], 12),
        matCopper
    );
    flueCap.position.set(grillX, flueTopY + 0.06 * S, grillZ);
    animGroup.add(fluePipe, flueCap);
    flueGeo.dispose();

    const norenRodY = baseY + L.eaveH - 0.18 * S;
    const norenRodZ = postZF + 0.11 * S;
    makeStrutBetween(
        'noren_bamboo_rod',
        [-L.stallW * 0.46, norenRodY, norenRodZ],
        [L.stallW * 0.46, norenRodY, norenRodZ],
        0.024 * S, matWoodLight, { parent: animGroup, embed: 0.02 * S }
    );
    const norenCount = stallWidth >= 3.6 ? 5 : 4;
    const norenSpan = L.stallW * 0.84;
    const norenPanelW = (norenSpan / norenCount) - 0.045 * S;
    const norenPanelH = 0.44 * S;
    const norenGeo = makeSubdividedSheet(norenPanelW, norenPanelH, 0.022 * S, {
        segX: 5, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
        curveZ: 0.032 * S, pleatAmp: 0.01 * S, pleatCount: 2, centered: false
    });
    const norenCrestMat = makeCanvasDecal('mat_noren_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.44)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('蛸', w * 0.5, h * 0.52, w * 0.66);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.82, metalness: 0.01 });

    let centerNorenMesh = null;
    for (let i = 0; i < norenCount; i++) {
        const nx = -norenSpan * 0.5 + (i + 0.5) * (norenSpan / norenCount);
        const np = makeMesh(`noren_panel_${i + 1}`, norenGeo, matNoren);
        np.position.set(nx, norenRodY - 0.01 * S, norenRodZ);
        animGroup.add(np);
        if (i === Math.floor(norenCount / 2)) centerNorenMesh = np;
    }
    norenGeo.dispose();
    if (centerNorenMesh) {
        mountSurfaceDecal('noren_center_crest', centerNorenMesh, norenCrestMat, [norenPanelW * 0.68, norenPanelW * 0.68], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, offsetUV: [0, -0.02 * S], parent: animGroup
        });
    }

    const signMat = makeCanvasDecal('mat_takoyaki_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF4DC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B82934';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#D93B3B';
        ctx2d.beginPath();
        ctx2d.arc(104, h * 0.5, 58, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF4DC';
        ctx2d.beginPath();
        ctx2d.arc(88, h * 0.46, 10, 0, Math.PI * 2);
        ctx2d.arc(120, h * 0.46, 10, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#2B1D14';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TAKOYAKI', w * 0.60, h * 0.42, w * 0.66);
        ctx2d.fillStyle = '#B82934';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HOT OCTOPUS BALLS', w * 0.60, h * 0.72, w * 0.66);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.04, transparent: false });

    const signBoard = markNamedPart(makeMesh(
        'stall_signboard',
        bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.52 * S, 0.11 * S, 0.024 * S, 2, 2.5)),
        matWoodDark
    ));
    const signY = roofStyle === 'tiled_gabled' ? roofBaseY + 0.36 * S : roofBaseY + 0.44 * S;
    const signZ = L.stallZ + L.roofD * 0.46 + 0.04 * S;
    signBoard.position.set(0.18 * S, signY, signZ);
    signBoard.rotation.x = 0.08;
    animGroup.add(signBoard);
    mountSurfaceDecal('stall_signboard_face', signBoard, signMat, [1.40 * S, 0.42 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    if (roofStyle === 'tiled_gabled') {
        const roofMesh = markNamedPart(makeMesh(
            'stall_flared_roof',
            makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matRoof
        ));
        roofMesh.position.set(0, roofBaseY, L.stallZ);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh(
            'stall_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.22 * S, 0.038 * S, 2, 2.5)),
            matWoodDark
        );
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, L.stallZ);
        animGroup.add(ridgeBeam);

        const finialGeo = makeRoundedBox(0.16 * S, 0.28 * S, 0.22 * S, 0.035 * S, 2, 2.4, 0.68);
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matCopper);
            fin.position.set(sx * (L.roofW * 0.5 + 0.04 * S), roofBaseY + L.pitchH + 0.16 * S, L.stallZ);
            fin.rotation.z = -sx * 0.18;
            animGroup.add(fin);
        }
        finialGeo.dispose();

        const gHalfD = L.stallD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.stallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.018 * S });
        for (const sx of [-1, 1]) {
            const gable = makeMesh(`stall_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCream);
            gable.position.set(sx * (L.stallW * 0.44), roofBaseY, L.stallZ);
            animGroup.add(gable);
        }
        gableGeo.dispose();

        const wadangMat = makeCanvasDecal('mat_eaves_wadang', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: pal.roof, primaryColor: '#E8B84B', accentColor: pal.noren
            });
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.22 });
        const bossGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0, 0.06 * S]], 12);
        for (const sx of [-1, 1]) {
            const boss = makeMesh(`eave_medallion_${sx > 0 ? 'l' : 'r'}`, bossGeo, matRoof);
            boss.rotation.x = Math.PI * 0.5;
            boss.position.set(sx * (L.roofW * 0.38), roofBaseY + 0.06 * S, L.stallZ + L.roofD * 0.49);
            animGroup.add(boss);
            mountSurfaceDecal(`eave_wadang_decal_${sx > 0 ? 'l' : 'r'}`, boss, wadangMat, [0.18 * S, 0.18 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
            });
        }
        bossGeo.dispose();
    } else {
        const awningSlab = markNamedPart(makeMesh(
            'stall_sloped_awning',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, 0.14 * S, L.roofD, 0.036 * S, 2, 2.45)),
            matRoof
        ));
        awningSlab.position.set(0, roofBaseY + 0.28 * S, L.stallZ + 0.04 * S);
        awningSlab.rotation.x = -0.18;
        animGroup.add(awningSlab);

        const rafterGeo = makeRoundedBox(0.09 * S, 0.10 * S, L.roofD - 0.14 * S, 0.018 * S, 1, 2.5);
        for (let r = 0; r < 5; r++) {
            const rx = -L.roofW * 0.42 + (r / 4) * L.roofW * 0.84;
            const raf = makeMesh(`awning_rafter_${r + 1}`, rafterGeo, matWoodDark);
            raf.position.set(rx, roofBaseY + 0.18 * S, L.stallZ + 0.04 * S);
            raf.rotation.x = -0.18;
            animGroup.add(raf);
        }
        rafterGeo.dispose();

        const valance = makeMesh(
            'awning_cloth_valance',
            makeSubdividedSheet(L.roofW - 0.14 * S, 0.26 * S, 0.025 * S, {
                segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 1.02,
                curveZ: 0.025 * S, pleatAmp: 0.012 * S, pleatCount: 6, centered: false
            }),
            matNoren
        );
        valance.position.set(0, roofBaseY + 0.48 * S, L.stallZ + L.roofD * 0.49);
        animGroup.add(valance);
    }

    const backCrate = makeMesh(
        'back_charcoal_crate',
        makeRoundedBox(0.56 * S, 0.44 * S, 0.42 * S, 0.025 * S, 1, 2.5),
        matWoodDark
    );
    backCrate.position.set(-L.stallW * 0.26, L.plinthH + 0.20 * S, stallBackZ - 0.29 * S);
    backCrate.rotation.y = 0.08;
    animGroup.add(backCrate);

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.86, 0], [L.rBarrel, 0.26 * S], [L.rBarrel * 0.90, 0.52 * S], [0, 0.52 * S]
    ], 14);
    const dashiBarrel = makeMesh('back_dashi_barrel', barrelGeo, matWoodLight);
    dashiBarrel.position.set(L.stallW * 0.28, L.plinthH - 0.01 * S, stallBackZ - 0.30 * S);
    animGroup.add(dashiBarrel);
    barrelGeo.dispose();

    if (hasLanternsAndStools) {
        const lanternGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.072 * S, 0.04 * S],
            [L.rLantern * 0.92, 0.11 * S], [L.rLantern, 0.22 * S],
            [L.rLantern * 0.92, 0.33 * S], [0.072 * S, 0.40 * S],
            [0.068 * S, 0.44 * S], [0, 0.44 * S]
        ], 14);
        const capGeo = makeLatheProfile([
            [0, 0], [0.078 * S, 0], [0.078 * S, 0.045 * S], [0, 0.045 * S]
        ], 12);
        const lanternY = baseY + L.eaveH - 0.62 * S;
        const lanternZ = stallFrontZ + 0.28 * S;
        for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
            const lx = sx * (L.stallW * 0.46);
            makeStrutBetween(
                `lantern_hanger_${tag}`,
                [lx, baseY + L.eaveH - 0.02 * S, lanternZ],
                [lx, lanternY + 0.42 * S, lanternZ],
                0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
            const body = markNamedPart(makeMesh(`chochin_lantern_${tag}`, lanternGeo, matLanternGlow));
            body.position.set(lx, lanternY, lanternZ);
            const capTop = makeMesh(`chochin_cap_top_${tag}`, capGeo, matWoodDark);
            capTop.position.set(lx, lanternY + 0.41 * S, lanternZ);
            const capBot = makeMesh(`chochin_cap_bot_${tag}`, capGeo, matWoodDark);
            capBot.position.set(lx, lanternY - 0.015 * S, lanternZ);
            animGroup.add(body, capTop, capBot);
        }
        lanternGeo.dispose(); capGeo.dispose();

        const stoolSeatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.075 * S, 0.34 * S, 0.025 * S, 2, 2.45));
        const stoolH = 0.50 * S;
        const stoolZ = Math.min(stallFrontZ + 0.56 * S, L.plinthD * 0.5 - 0.28 * S);
        for (const [si, sx] of [-0.62 * S, 0.62 * S].entries()) {
            const seat = markNamedPart(makeMesh(`customer_stool_seat_${si + 1}`, stoolSeatGeo, matWoodLight));
            seat.position.set(sx, L.plinthH + stoolH, stoolZ);
            seat.rotation.y = si === 0 ? 0.07 : -0.09;
            animGroup.add(seat);
            for (const lx of [-0.12 * S, 0.12 * S]) {
                for (const lz of [-0.11 * S, 0.11 * S]) {
                    makeStrutBetween(
                        `stool_${si + 1}_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`,
                        [sx + lx, L.plinthH + stoolH - 0.02 * S, stoolZ + lz],
                        [sx + lx * 1.18, L.plinthH - 0.015 * S, stoolZ + lz * 1.18],
                        0.022 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
                    );
                }
            }
            makeStrutBetween(
                `stool_${si + 1}_brace`,
                [sx - 0.13 * S, L.plinthH + 0.18 * S, stoolZ],
                [sx + 0.13 * S, L.plinthH + 0.18 * S, stoolZ],
                0.018 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
            );
        }
        stoolSeatGeo.dispose();

        const menuX = Math.min(L.stallW * 0.5 + 0.35 * S, L.plinthW * 0.5 - 0.26 * S);
        const menuZ = stallFrontZ + 0.24 * S;
        const menuBoard = markNamedPart(makeMesh(
            'side_menu_board',
            makeRoundedBox(0.36 * S, 0.64 * S, 0.06 * S, 0.018 * S, 1, 2.5),
            matWoodDark
        ));
        menuBoard.position.set(menuX, L.plinthH + 0.31 * S, menuZ);
        menuBoard.rotation.set(-0.14, -0.32, 0);
        const menuBackProp = makeMesh(
            'side_menu_prop',
            makeRoundedBox(0.32 * S, 0.60 * S, 0.05 * S, 0.015 * S, 1, 2.5),
            matWoodDark
        );
        menuBackProp.position.set(menuX + 0.05 * S, L.plinthH + 0.30 * S, menuZ - 0.14 * S);
        menuBackProp.rotation.set(0.16, -0.32, 0);
        animGroup.add(menuBoard, menuBackProp);

        const menuMat = makeCanvasDecal('mat_menu_board_face', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2B2F36';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E8B84B';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('MENU', w * 0.5, 76, w * 0.78);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.fillText('6 PCS  500', w * 0.5, 168, w * 0.78);
            ctx2d.fillText('8 PCS  650', w * 0.5, 232, w * 0.78);
            ctx2d.fillText('NEGI  +100', w * 0.5, 296, w * 0.78);
        }, { width: 256, height: 384, roughness: 0.78, metalness: 0.02, transparent: false });
        mountSurfaceDecal('side_menu_decal', menuBoard, menuMat, [0.30 * S, 0.54 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, stallFrontZ + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + (roofStyle === 'tiled_gabled' ? L.pitchH + 0.16 * S : 0.44 * S), L.stallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0.16 * S, counterTopY, stallFrontZ + 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('wall_mount', animGroup, [postX + 0.09 * S, baseY + 1.48 * S, postZF], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_stall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(counterBody, { name: 'col_stall_counter', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}