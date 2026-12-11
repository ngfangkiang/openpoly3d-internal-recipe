// Asset: festival_takoyaki_stall | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Japanese matsuri takoyaki yatai stall with flared tiled roof, griddle, noren & chochin lanterns.

export const meta = {
    id: 'festival_takoyaki_stall',
    name: 'Festival Takoyaki Stall',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'stall', 'yatai', 'takoyaki', 'festival', 'matsuri', 'japanese', 'feudal_japan', 'vinyl_chibi'],
    region: ['jp'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matsuri_crimson', options: ['matsuri_crimson', 'indigo_noren', 'matcha_yatai'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_tile', options: ['flared_tile', 'cedar_gable'] },
        hasLanternsAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Matsuri Crimson Yatai', values: { colorway: 'matsuri_crimson', accentColor: '', stallWidth: 3.4, roofStyle: 'flared_tile', hasLanternsAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Side Stall', values: { colorway: 'indigo_noren', accentColor: '', stallWidth: 2.8, roofStyle: 'cedar_gable', hasLanternsAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Festival Pavilion', values: { colorway: 'matsuri_crimson', accentColor: '#FF9E2C', stallWidth: 4.0, roofStyle: 'flared_tile', hasLanternsAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Market Lanterns', values: { colorway: 'indigo_noren', accentColor: '#FF9E2C', stallWidth: 3.7, roofStyle: 'flared_tile', hasLanternsAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Matcha Cedar Booth', values: { colorway: 'matcha_yatai', accentColor: '#FFBE42', stallWidth: 3.4, roofStyle: 'cedar_gable', hasLanternsAndBanner: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['festival_ramen_cart', 'matsuri_lantern_arch', 'shrine_torii_gate', 'wooden_festival_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matsuri_crimson', 'indigo_noren', 'matcha_yatai'], 'matsuri_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallWidth = clamp(options.stallWidth, 2.8, 4.0, 3.4);
    const roofStyle = pick(options.roofStyle, ['flared_tile', 'cedar_gable'], 'flared_tile');
    const hasLanternsAndBanner = options.hasLanternsAndBanner !== undefined ? Boolean(options.hasLanternsAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallWidth, roofStyle, hasLanternsAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        matsuri_crimson: {
            woodMain: '#A67244', woodDark: '#6A4224', roof: '#364354', cloth: '#C93B4B',
            clothTrim: '#FFF5E1', stone: '#7C838C', lantern: '#FF5A42', glow: '#FF9E2C', brass: '#D4A24C'
        },
        indigo_noren: {
            woodMain: '#9B6B40', woodDark: '#593A22', roof: '#2E3A4A', cloth: '#294C7A',
            clothTrim: '#F6EFE0', stone: '#757D87', lantern: '#F26B4E', glow: '#FFB040', brass: '#D8AB54'
        },
        matcha_yatai: {
            woodMain: '#B28252', woodDark: '#6E4A2B', roof: '#3B5C47', cloth: '#3B7A57',
            clothTrim: '#FAF2E1', stone: '#818782', lantern: '#F57A3D', glow: '#FFBE42', brass: '#CFA049'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.matsuri_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isFlared = roofStyle === 'flared_tile';
    const L = strictLayout({
        S,
        isFlared: isFlared ? 1 : 0,
        hasLanternsAndBanner: hasLanternsAndBanner ? 1 : 0,
        plinthW: (stallWidth + 1.15) * S,
        plinthH: 0.18 * S,
        plinthD: 3.15 * S,
        stallW: stallWidth * S,
        stallD: 2.05 * S,
        counterH: 0.96 * S,
        counterTopThick: 0.10 * S,
        postH: 2.38 * S,
        postSize: 0.16 * S,
        roofW: (stallWidth + (isFlared ? 0.92 : 0.62)) * S,
        roofD: (isFlared ? 2.95 : 2.65) * S,
        pitchH: (isFlared ? 1.12 : 0.96) * S,
        roofThick: 0.14 * S,
        roofSag: (isFlared ? 0.14 : 0.04) * S,
        rLantern: 0.17 * S,
        rBall: 0.044 * S,
        rPole: 0.026 * S,
        rBasket: 0.23 * S
    });

    const matStone = makeMat('mat_stall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_stall_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_stall_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
    });
    const matRoof = makeMat('mat_stall_roof', 'primary_surface', {
        color: isFlared ? pal.roof : pal.woodDark,
        roughness: isFlared ? 0.56 : 0.70, metalness: isFlared ? 0.06 : 0.02,
        microKind: isFlared ? 'roof_tiles' : 'wood'
    });
    const matCloth = makeMat('mat_stall_noren', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCream = makeMat('mat_stall_cream', 'secondary_trim', {
        color: pal.clothTrim, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_stall_iron', 'metal_hardware', {
        color: '#343A42', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stall_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBasket = makeMat('mat_stall_basket', 'wood_natural', {
        color: '#B88A52', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matTako = makeMat('mat_stall_takoyaki', 'organic_skin', {
        color: '#D98A3E', roughness: 0.44, metalness: 0.04
    });
    const matSauce = makeMat('mat_stall_sauce', 'secondary_trim', {
        color: '#4A2216', roughness: 0.14, metalness: 0.08
    });
    const matCeramic = makeMat('mat_stall_ceramic', 'secondary_trim', {
        color: '#F2E7D3', roughness: 0.22, metalness: 0.06
    });
    const matBottleRed = makeMat('mat_stall_bottle_red', 'cloth_accent', {
        color: '#C83A32', roughness: 0.30, metalness: 0.04
    });
    const matLantern = makeMat('mat_stall_lantern_glow', 'emissive_core', {
        color: pal.lantern, roughness: 0.20, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEmber = makeMat('mat_stall_griddle_ember', 'emissive_core', {
        color: '#E05626', roughness: 0.26, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matsuri_crimson;
        const g = rHex(applied.accentColor, p.glow);
        const flaredNow = applied.roofStyle !== 'cedar_gable';
        if (matByName.mat_stall_wood) matByName.mat_stall_wood.color.set(p.woodMain);
        if (matByName.mat_stall_wood_dark) matByName.mat_stall_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stall_roof) matByName.mat_stall_roof.color.set(flaredNow ? p.roof : p.woodDark);
        if (matByName.mat_stall_noren) matByName.mat_stall_noren.color.set(p.cloth);
        if (matByName.mat_stall_cream) matByName.mat_stall_cream.color.set(p.clothTrim);
        if (matByName.mat_stall_stone) matByName.mat_stall_stone.color.set(p.stone);
        if (matByName.mat_stall_brass) matByName.mat_stall_brass.color.set(p.brass);
        if (matByName.mat_stall_lantern_glow) {
            matByName.mat_stall_lantern_glow.color.set(p.lantern);
            setDayEmissive(matByName.mat_stall_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_stall_lantern_glow, g, 1.55);
        }
        if (matByName.mat_stall_griddle_ember) {
            setDayEmissive(matByName.mat_stall_griddle_ember, g, 0.20);
            setNightEmissive(matByName.mat_stall_griddle_ember, g, 1.25);
        }
    });

    // 1. Cobblestone Diorama Plinth
    const plinth = markNamedPart(makeMesh('stall_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorY = L.plinthH - 0.015 * S;
    const deckStep = makeMesh('stall_wood_deck', makeRoundedBox(L.stallW + 0.16 * S, 0.08 * S, L.stallD + 0.14 * S, 0.025 * S, 2, 2.5), matWoodDark);
    deckStep.position.set(0, floorY + 0.04 * S, -0.06 * S);
    animGroup.add(deckStep);

    const baseY = floorY + 0.065 * S;

    // 2. Counter Cabinet Body & Open Rear Workspace
    const frontWallZ = L.stallD * 0.42;
    const counterFront = markNamedPart(makeMesh(
        'stall_counter_front',
        makeRecessedPanel(L.stallW - 0.18 * S, L.counterH, 0.26 * S, 0.11 * S, 0.08 * S, 0.02 * S, { face: '+z' }),
        matWood
    ));
    counterFront.position.set(0, baseY + L.counterH * 0.5, frontWallZ - 0.12 * S);
    animGroup.add(counterFront);

    // Side counter skirts (left & right)
    const sideSkirtGeo = makeRecessedPanel(0.20 * S, L.counterH, L.stallD - 0.34 * S, 0.09 * S, 0.06 * S, 0.018 * S, { face: '+x' });
    const sideSkirtL = makeMesh('stall_side_wall_l', sideSkirtGeo, matWood);
    sideSkirtL.position.set(L.stallW * 0.5 - 0.14 * S, baseY + L.counterH * 0.5, -0.06 * S);
    const sideSkirtRGeo = makeRecessedPanel(0.20 * S, L.counterH, L.stallD - 0.34 * S, 0.09 * S, 0.06 * S, 0.018 * S, { face: '-x' });
    const sideSkirtR = makeMesh('stall_side_wall_r', sideSkirtRGeo, matWood);
    sideSkirtR.position.set(-(L.stallW * 0.5 - 0.14 * S), baseY + L.counterH * 0.5, -0.06 * S);
    animGroup.add(sideSkirtL, sideSkirtR);
    sideSkirtGeo.dispose();

    // Inner lower storage shelf (visible from back-3/4 view)
    const innerShelf = makeMesh('stall_rear_shelf', makeRoundedBox(L.stallW - 0.40 * S, 0.07 * S, L.stallD * 0.46, 0.02 * S, 2, 2.5), matWoodDark);
    innerShelf.position.set(0, baseY + 0.38 * S, frontWallZ - 0.44 * S);
    animGroup.add(innerShelf);

    // Main counter top slab & overhanging front serving ledge
    const counterTopY = baseY + L.counterH + L.counterTopThick * 0.5 - 0.015 * S;
    const counterTop = markNamedPart(makeMesh(
        'stall_counter_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.14 * S, L.counterTopThick, 0.92 * S, 0.03 * S, 2, 2.5)),
        matWood
    ));
    counterTop.position.set(0, counterTopY, frontWallZ - 0.12 * S);
    animGroup.add(counterTop);

    // Front customer serving ledge stepped cleanly forward
    const serveLedge = makeMesh('stall_serving_ledge', makeRoundedBox(L.stallW - 0.24 * S, 0.075 * S, 0.28 * S, 0.022 * S, 2, 2.5), matWoodDark);
    serveLedge.position.set(0, counterTopY - 0.03 * S, frontWallZ + 0.42 * S);
    animGroup.add(serveLedge);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ledge_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.stallW * 0.34), baseY + L.counterH * 0.58, frontWallZ - 0.02 * S],
            [sgn * (L.stallW * 0.34), counterTopY - 0.05 * S, frontWallZ + 0.46 * S],
            0.032 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // 3. Four Corner Timber Posts, Beams & Knee Braces
    const postX = L.stallW * 0.47;
    const postZf = frontWallZ - 0.06 * S;
    const postZb = -L.stallD * 0.46;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.postH, L.postSize, 0.028 * S, 2, 2.55));
    const collarGeo = makeRoundedBox(L.postSize + 0.05 * S, 0.14 * S, L.postSize + 0.05 * S, 0.022 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const [tagZ, pz] of [['f', postZf], ['b', postZb]]) {
            const p = makeMesh(`stall_post_${sx > 0 ? 'l' : 'r'}_${tagZ}`, postGeo, matWoodDark);
            p.position.set(sx * postX, baseY + L.postH * 0.5, pz);
            const c = makeMesh(`stall_post_base_${sx > 0 ? 'l' : 'r'}_${tagZ}`, collarGeo, matIron);
            c.position.set(sx * postX, baseY + 0.07 * S, pz);
            animGroup.add(p, c);
        }
    }
    postGeo.dispose();
    collarGeo.dispose();

    const beamY = baseY + L.postH - 0.08 * S;
    const frontBeam = markNamedPart(makeMesh('stall_front_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.34 * S, 0.15 * S, 0.16 * S, 0.025 * S, 2, 2.5)), matWoodDark));
    frontBeam.position.set(0, beamY, postZf);
    const backBeam = makeMesh('stall_back_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.34 * S, 0.15 * S, 0.16 * S, 0.025 * S, 2, 2.5)), matWoodDark);
    backBeam.position.set(0, beamY, postZb);
    animGroup.add(frontBeam, backBeam);

    const sideBeamGeo = makeRoundedBox(0.14 * S, 0.14 * S, (postZf - postZb) + 0.28 * S, 0.022 * S, 2, 2.5);
    const rearRail = makeMesh('stall_rear_rail', makeRoundedBox(L.stallW - 0.16 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5), matWood);
    rearRail.position.set(0, baseY + 0.92 * S, postZb);
    animGroup.add(rearRail);
    for (const sx of [-1, 1]) {
        const sb = makeMesh(`stall_side_beam_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matWoodDark);
        sb.position.set(sx * postX, beamY - 0.03 * S, (postZf + postZb) * 0.5);
        animGroup.add(sb);
        makeStrutBetween(
            `knee_brace_f_${sx > 0 ? 'l' : 'r'}`,
            [sx * postX, beamY - 0.44 * S, postZf],
            [sx * (postX - 0.38 * S), beamY, postZf],
            0.036 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S }
        );
        makeStrutBetween(
            `knee_brace_b_${sx > 0 ? 'l' : 'r'}`,
            [sx * postX, beamY - 0.40 * S, postZb],
            [sx * (postX - 0.36 * S), beamY, postZb],
            0.034 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S }
        );
    }
    sideBeamGeo.dispose();

    // 4. Flared East Asian Roof, Gables & Ridge Finials
    const roofCenterZ = (postZf + postZb) * 0.5 + 0.06 * S;
    const roofBaseY = beamY + 0.04 * S;
    const roofMesh = markNamedPart(makeMesh(
        'stall_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, roofBaseY, roofCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh(
        'stall_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + (isFlared ? 0.18 : 0.06) * S, 0.18 * S, 0.20 * S, 0.035 * S, 2, 2.5)),
        isFlared ? matRoof : matWoodDark
    ));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, roofCenterZ);
    animGroup.add(ridgeBeam);

    // Gable infills computed strictly from evalFlaredRoofY(..., 'x') + 0.03m embed
    const gHalfD = (postZf - postZb) * 0.5;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gzLocal = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(postX, gzLocal - 0.06 * S, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gzLocal, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.13 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.018 * S });
    for (const sx of [-1, 1]) {
        const gable = makeMesh(`stall_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCream);
        gable.position.set(sx * postX, roofBaseY, (postZf + postZb) * 0.5);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Structure knob variation: ornamental upturned finials & eaves fascia rafters for flared_tile
    if (isFlared) {
        const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.08 * S, 0], [0.10 * S, 0], [0.14 * S, 0.22 * S], [0.02 * S, 0.28 * S], [-0.08 * S, 0.14 * S]],
            0.14 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.015 * S }
        ));
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sx * (L.roofW * 0.5 + 0.04 * S), roofBaseY + L.pitchH + 0.08 * S, roofCenterZ);
            if (sx < 0) fin.rotation.y = Math.PI;
            animGroup.add(fin);
        }
        finialGeo.dispose();

        // Front decorative eaves plaque with civilization wadang motif
        const fasciaBoard = makeMesh('stall_fascia_plaque', makeRoundedBox(0.96 * S, 0.34 * S, 0.08 * S, 0.02 * S, 2, 2.5), matWoodDark);
        fasciaBoard.position.set(0, beamY + 0.22 * S, postZf + 0.14 * S);
        animGroup.add(fasciaBoard);

        const wadangMat = makeCanvasDecal('mat_stall_wadang_sign', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: pal.woodDark, primaryColor: pal.clothTrim, accentColor: pal.cloth
            });
            ctx2d.fillStyle = pal.clothTrim;
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TAKOYAKI', w * 0.5, h * 0.52, w * 0.78);
        }, { width: 512, height: 256, roughness: 0.38, metalness: 0.10 });
        mountSurfaceDecal('stall_fascia_decal', fasciaBoard, wadangMat, [0.84 * S, 0.26 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    // 5. Pleated Hanging Noren Curtain & Bamboo Cross-Rod
    const norenRodY = beamY - 0.16 * S;
    const norenRodZ = postZf + 0.06 * S;
    makeStrutBetween(
        'noren_bamboo_rod',
        [-postX + 0.06 * S, norenRodY, norenRodZ],
        [postX - 0.06 * S, norenRodY, norenRodZ],
        L.rPole, matBasket, { parent: animGroup, embed: 0.03 * S }
    );
    const norenCount = stallWidth >= 3.6 ? 4 : 3;
    const norenSpan = (L.stallW - 0.52 * S);
    const panelGap = 0.07 * S;
    const panelW = (norenSpan - panelGap * (norenCount - 1)) / norenCount;
    const panelH = 0.46 * S;
    const norenGeo = makeSubdividedSheet(panelW, panelH, 0.022 * S, {
        segX: 6, segY: 5, topWidthRatio: 0.98, bottomWidthRatio: 1.03,
        curveZ: 0.02 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
    });
    const norenEmblemMat = makeCanvasDecal('mat_stall_noren_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.clothTrim;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.clothTrim;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.cloth;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.44, h * 0.43, w * 0.032, 0, Math.PI * 2);
        ctx2d.arc(w * 0.56, h * 0.43, w * 0.032, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.clothTrim;
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TAKO', w * 0.5, h * 0.72, w * 0.56);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02, clipCircle: true });

    for (let i = 0; i < norenCount; i++) {
        const nx = -norenSpan * 0.5 + panelW * 0.5 + i * (panelW + panelGap);
        const np = makeMesh(`stall_noren_panel_${i + 1}`, norenGeo, matCloth);
        np.position.set(nx, norenRodY + 0.01 * S, norenRodZ);
        animGroup.add(np);
        if (i === Math.floor(norenCount / 2)) {
            mountSurfaceDecal('noren_center_emblem', np, norenEmblemMat, [panelW * 0.62, panelW * 0.62], {
                face: '+z', shape: 'circle', offsetUV: [0, -panelH * 0.52], surfaceOffset: 0.008 * S, parent: animGroup
            });
        }
    }
    norenGeo.dispose();

    // 6. Cast-Iron Takoyaki Griddle, Sizzling Balls & Culinary Counter Props
    const counterSurfaceY = counterTopY + L.counterTopThick * 0.5;
    const griddleX = -0.34 * S;
    const griddleZ = frontWallZ - 0.14 * S;
    const griddleBase = markNamedPart(makeMesh(
        'takoyaki_griddle_base',
        makeRecessedPanel(0.96 * S, 0.14 * S, 0.56 * S, 0.07 * S, 0.05 * S, 0.016 * S, { face: '+y' }),
        matIron
    ));
    griddleBase.position.set(griddleX, counterSurfaceY + 0.06 * S, griddleZ);
    animGroup.add(griddleBase);

    const emberStrip = makeMesh('griddle_ember_glow', makeRoundedBox(0.76 * S, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5), matEmber, false);
    emberStrip.position.set(griddleX, counterSurfaceY + 0.042 * S, griddleZ + 0.27 * S);
    animGroup.add(emberStrip);

    // 12 plump takoyaki balls in 4x3 grid + glossy sauce caps
    const takoGeo = makeSmoothBlob(L.rBall, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0 });
    const sauceCapGeo = makeSmoothBlob(L.rBall * 0.68, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0 });
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 4; col++) {
            const bx = griddleX + (col - 1.5) * 0.175 * S;
            const bz = griddleZ + (row - 1) * 0.135 * S;
            const ball = makeMesh(`takoyaki_ball_${row}_${col}`, takoGeo, matTako);
            ball.position.set(bx, counterSurfaceY + 0.115 * S, bz);
            animGroup.add(ball);
            if ((row + col) % 2 === 0) {
                const cap = makeMesh(`takoyaki_sauce_${row}_${col}`, sauceCapGeo, matSauce, false);
                cap.position.set(bx, counterSurfaceY + 0.148 * S, bz);
                animGroup.add(cap);
            }
        }
    }

    // Wooden takoyaki turning picks resting beside griddle
    makeStrutBetween(
        'takoyaki_pick_1',
        [griddleX + 0.56 * S, counterSurfaceY + 0.025 * S, griddleZ - 0.16 * S],
        [griddleX + 0.62 * S, counterSurfaceY + 0.025 * S, griddleZ + 0.18 * S],
        0.012 * S, matWoodDark, { parent: animGroup, embed: 0.005 * S }
    );

    // Serving boat tray on front customer ledge with 3 freshly glazed takoyaki
    const boatX = 0.42 * S;
    const boatZ = frontWallZ + 0.42 * S;
    const boatY = counterTopY + 0.015 * S;
    const boatTray = markNamedPart(makeMesh('takoyaki_serving_boat', makeRoundedBox(0.32 * S, 0.05 * S, 0.18 * S, 0.02 * S, 2, 2.4, 1.18), matBasket));
    boatTray.position.set(boatX, boatY + 0.015 * S, boatZ);
    boatTray.rotation.y = -0.14;
    animGroup.add(boatTray);
    for (const dx of [-0.08 * S, 0, 0.08 * S]) {
        const sb = makeMesh(`served_tako_${dx > 0 ? 'l' : dx < 0 ? 'r' : 'c'}`, takoGeo, matTako);
        sb.position.set(boatX + dx, boatY + 0.055 * S, boatZ);
        const sc = makeMesh(`served_sauce_${dx > 0 ? 'l' : dx < 0 ? 'r' : 'c'}`, sauceCapGeo, matSauce, false);
        sc.position.set(boatX + dx, boatY + 0.088 * S, boatZ);
        animGroup.add(sb, sc);
    }
    takoGeo.dispose();
    sauceCapGeo.dispose();

    // Ceramic batter pitcher & condiment squeeze bottles (watertight lathe profiles)
    const pitcherGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.115 * S, 0.08 * S], [0.085 * S, 0.18 * S],
        [0.095 * S, 0.24 * S], [0.072 * S, 0.24 * S], [0, 0.21 * S]
    ], 12);
    const pitcher = makeMesh('batter_pitcher', pitcherGeo, matCeramic);
    pitcher.position.set(griddleX + 0.86 * S, counterSurfaceY - 0.008 * S, griddleZ - 0.08 * S);
    animGroup.add(pitcher);

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.15 * S], [0.042 * S, 0.18 * S],
        [0.016 * S, 0.23 * S], [0, 0.235 * S]
    ], 10);
    const sauceBottle = makeMesh('condiment_sauce_bottle', bottleGeo, matBottleRed);
    sauceBottle.position.set(griddleX + 1.06 * S, counterSurfaceY - 0.008 * S, griddleZ + 0.08 * S);
    const mayoBottle = makeMesh('condiment_mayo_bottle', bottleGeo, matCeramic);
    mayoBottle.position.set(griddleX + 1.20 * S, counterSurfaceY - 0.008 * S, griddleZ - 0.02 * S);
    animGroup.add(sauceBottle, mayoBottle);
    bottleGeo.dispose();

    // Front counter menu decal plaque
    const menuPlaque = makeMesh('stall_front_menu_board', makeRoundedBox(0.84 * S, 0.42 * S, 0.06 * S, 0.016 * S, 2, 2.5), matWoodDark);
    menuPlaque.position.set(-0.56 * S, baseY + L.counterH * 0.52, frontWallZ + 0.02 * S);
    animGroup.add(menuPlaque);
    const menuDecalMat = makeCanvasDecal('mat_stall_menu_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.clothTrim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.cloth;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.cloth;
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HOT TAKOYAKI', w * 0.5, 92, w * 0.84);
        ctx2d.fillStyle = '#3A281A';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('6 PCS  -  500 YEN', w * 0.5, 178, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.02 });
    mountSurfaceDecal('stall_menu_face', menuPlaque, menuDecalMat, [0.74 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 7. Rear Workspace Bowls & Left Asymmetric Ingredient Basket + Crate (Clamped to Plinth)
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.115 * S, 0.08 * S], [0.105 * S, 0.095 * S], [0, 0.02 * S]
    ], 12);
    for (let b = 0; b < 3; b++) {
        const bowl = makeMesh(`rear_ceramic_bowl_${b + 1}`, bowlGeo, matCeramic);
        bowl.position.set(-0.52 * S + b * 0.02 * S, baseY + 0.41 * S + b * 0.048 * S, frontWallZ - 0.44 * S);
        animGroup.add(bowl);
    }
    bowlGeo.dispose();

    const basketX = Math.min(L.plinthW * 0.5 - L.rBasket - 0.08 * S, L.stallW * 0.5 + 0.24 * S);
    const basketZ = -0.18 * S;
    const basketGeo = makeLatheProfile([
        [0, 0], [L.rBasket * 0.82, 0], [L.rBasket, 0.34 * S], [L.rBasket * 0.92, 0.38 * S], [0, 0.32 * S]
    ], 12);
    const basket = markNamedPart(makeMesh('ingredient_basket', basketGeo, matBasket));
    basket.position.set(basketX, floorY, basketZ);
    animGroup.add(basket);
    basketGeo.dispose();

    const crate = makeMesh('supply_crate', makeRecessedPanel(0.46 * S, 0.34 * S, 0.42 * S, 0.05 * S, 0.04 * S, 0.015 * S, { face: '+x' }), matWood);
    crate.position.set(basketX, floorY + 0.17 * S, Math.max(-L.plinthD * 0.5 + 0.28 * S, basketZ - 0.48 * S));
    crate.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(crate);

    // 8. Structure Knob: Hanging Chochin Paper Lanterns, Side Nobori Banner & Customer Stool
    if (hasLanternsAndBanner) {
        const lanternGeo = makeLatheProfile([
            [0, -0.22 * S], [0.08 * S, -0.22 * S], [L.rLantern, -0.10 * S],
            [L.rLantern * 1.04, 0], [L.rLantern, 0.10 * S], [0.08 * S, 0.22 * S], [0, 0.22 * S]
        ], 14);
        const capGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0, 0.045 * S]
        ], 12);
        const lanternY = beamY - 0.38 * S;
        const lanternZ = postZf + 0.22 * S;
        for (const sx of [-1, 1]) {
            const lx = sx * (postX - 0.06 * S);
            makeStrutBetween(
                `lantern_hanger_${sx > 0 ? 'l' : 'r'}`,
                [lx, beamY, postZf + 0.04 * S],
                [lx, lanternY + 0.22 * S, lanternZ],
                0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
            const lan = markNamedPart(makeMesh(`chochin_lantern_${sx > 0 ? 'l' : 'r'}`, lanternGeo, matLantern));
            lan.position.set(lx, lanternY, lanternZ);
            const capTop = makeMesh(`lantern_cap_top_${sx > 0 ? 'l' : 'r'}`, capGeo, matWoodDark);
            capTop.position.set(lx, lanternY + 0.20 * S, lanternZ);
            const capBot = makeMesh(`lantern_cap_bot_${sx > 0 ? 'l' : 'r'}`, capGeo, matWoodDark);
            capBot.position.set(lx, lanternY - 0.245 * S, lanternZ);
            animGroup.add(lan, capTop, capBot);
        }
        lanternGeo.dispose();
        capGeo.dispose();

        // Asymmetric right-side festival Nobori banner stand (clamped strictly inside plinth)
        const bannerX = Math.max(-L.plinthW * 0.5 + 0.26 * S, -(L.stallW * 0.5 + 0.24 * S));
        const bannerZ = Math.min(L.plinthD * 0.5 - 0.28 * S, frontWallZ + 0.28 * S);
        const standBase = makeMesh('nobori_stand_base', makeRoundedBox(0.38 * S, 0.14 * S, 0.38 * S, 0.03 * S, 2, 2.5, 0.88), matStone);
        standBase.position.set(bannerX, floorY + 0.07 * S, bannerZ);
        animGroup.add(standBase);

        const poleTopY = floorY + 2.48 * S;
        makeStrutBetween('nobori_pole_vert', [bannerX, floorY + 0.08 * S, bannerZ], [bannerX, poleTopY, bannerZ], L.rPole, matBasket, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('nobori_pole_arm', [bannerX, poleTopY - 0.05 * S, bannerZ], [bannerX - 0.56 * S, poleTopY - 0.05 * S, bannerZ], L.rPole * 0.78, matBasket, { parent: animGroup, embed: 0.02 * S });

        const flagMesh = markNamedPart(makeMesh(
            'nobori_banner_cloth',
            makeSubdividedSheet(0.50 * S, 1.34 * S, 0.02 * S, {
                segX: 5, segY: 7, topWidthRatio: 1.0, bottomWidthRatio: 0.96,
                curveZ: 0.035 * S, pleatAmp: 0.015 * S, pleatCount: 2, centered: false
            }),
            matCloth
        ));
        flagMesh.position.set(bannerX - 0.28 * S, poleTopY - 0.05 * S, bannerZ);
        animGroup.add(flagMesh);

        // Wooden customer stool tucked neatly in front of serving ledge
        const stoolX = 0.62 * S;
        const stoolZ = Math.min(L.plinthD * 0.5 - 0.24 * S, frontWallZ + 0.64 * S);
        const stoolSeatY = floorY + 0.44 * S;
        const stoolSeat = markNamedPart(makeMesh('customer_stool_seat', makeRoundedBox(0.36 * S, 0.07 * S, 0.32 * S, 0.025 * S, 2, 2.4), matWood));
        stoolSeat.position.set(stoolX, stoolSeatY, stoolZ);
        animGroup.add(stoolSeat);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `stool_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [stoolX + sx * 0.11 * S, stoolSeatY - 0.02 * S, stoolZ + sz * 0.09 * S],
                    [stoolX + sx * 0.14 * S, floorY, stoolZ + sz * 0.12 * S],
                    0.024 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
                );
            }
        }
    }

    // 9. Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, roofCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0.42 * S, counterTopY + 0.04 * S, frontWallZ + 0.42 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_takoyaki_stall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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