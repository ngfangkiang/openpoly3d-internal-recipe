// Asset: bamboo_beach_shelter | Pack: tropical_island | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'bamboo_beach_shelter',
    name: 'Bamboo Beach Shelter',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['shelter', 'bamboo', 'beach', 'tropical', 'hut', 'island', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_thatch', options: ['sun_thatch', 'coral_lagoon', 'emerald_palm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.6, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_thatch', options: ['flared_thatch', 'tiered_palapa'] },
        hasLanternAndHammock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunlit Bamboo Hut',
            values: { colorway: 'sun_thatch', accentColor: '', footprintWidth: 4.0, roofStyle: 'flared_thatch', hasLanternAndHammock: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Shade Shelter',
            values: { colorway: 'sun_thatch', accentColor: '', footprintWidth: 3.4, roofStyle: 'flared_thatch', hasLanternAndHammock: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Coral Palapa',
            values: { colorway: 'coral_lagoon', accentColor: '', footprintWidth: 4.6, roofStyle: 'tiered_palapa', hasLanternAndHammock: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Cove',
            values: { colorway: 'emerald_palm', accentColor: '#FF9E2C', footprintWidth: 4.0, roofStyle: 'tiered_palapa', hasLanternAndHammock: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Driftwood Pavilion',
            values: { colorway: 'coral_lagoon', accentColor: '#00E5FF', footprintWidth: 4.3, roofStyle: 'flared_thatch', hasLanternAndHammock: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tropical_palm_cluster', 'wooden_beach_pier', 'tiki_torch_post', 'woven_surf_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_thatch', 'coral_lagoon', 'emerald_palm'], 'sun_thatch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.4, 4.6, 4.0);
    const roofStyle = pick(options.roofStyle, ['flared_thatch', 'tiered_palapa'], 'flared_thatch');
    const hasLanternAndHammock = options.hasLanternAndHammock !== undefined ? Boolean(options.hasLanternAndHammock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasLanternAndHammock, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_thatch: {
            sand: '#E2C285', bamboo: '#C99B52', darkWood: '#7D542C', woven: '#B68646',
            thatch: '#D6A84F', cloth: '#E05A47', surf: '#2FA4C7', foliage: '#3B8C5A', glow: '#FF9E2C'
        },
        coral_lagoon: {
            sand: '#E8CFA0', bamboo: '#C49658', darkWood: '#6E4A2A', woven: '#A87C48',
            thatch: '#C89B54', cloth: '#E86878', surf: '#F2B84B', foliage: '#369668', glow: '#FFB84D'
        },
        emerald_palm: {
            sand: '#DBC088', bamboo: '#B59B4E', darkWood: '#5E4624', woven: '#9A8442',
            thatch: '#A98A42', cloth: '#2F8F83', surf: '#E8724A', foliage: '#2E7D4A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_thatch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.25) * S,
        plinthH: 0.24 * S,
        plinthD: 4.45 * S,
        deckW: (footprintWidth + 0.16) * S,
        deckH: 0.22 * S,
        deckD: 3.15 * S,
        frameW: footprintWidth * S,
        frameD: 2.95 * S,
        postH: 2.38 * S,
        rPost: 0.115 * S,
        rLashing: 0.138 * S,
        rBeam: 0.088 * S,
        roofW: (footprintWidth + 1.05) * S,
        roofD: 4.05 * S,
        pitchH: 1.52 * S,
        roofThick: 0.20 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.12) * S,
        deckTopY: (0.24 + 0.22 - 0.03) * S
    });

    const matSand = makeMat('mat_shelter_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.01 });
    const matBamboo = makeMat('mat_shelter_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.68, metalness: 0.03 });
    const matDarkWood = makeMat('mat_shelter_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02 });
    const matWoven = makeMat('mat_shelter_woven', 'wood_natural', { color: pal.woven, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket' });
    const matThatch = makeMat('mat_shelter_thatch', 'primary_surface', { color: pal.thatch, roughness: 0.84, metalness: 0.02, microKind: 'roof_tiles' });
    const matRope = makeMat('mat_shelter_rope', 'cloth_accent', { color: '#9C7B4C', roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matCloth = makeMat('mat_shelter_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matSurf = makeMat('mat_shelter_surfboard', 'secondary_trim', { color: pal.surf, roughness: 0.34, metalness: 0.06 });
    const matFoliage = makeMat('mat_shelter_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.62, metalness: 0.02 });
    const matRock = makeMat('mat_shelter_rock', 'stone_mineral', { color: '#7D848C', roughness: 0.88, metalness: 0.02 });
    const matBrass = makeMat('mat_shelter_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_shelter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_thatch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelter_sand) matByName.mat_shelter_sand.color.set(p.sand);
        if (matByName.mat_shelter_bamboo) matByName.mat_shelter_bamboo.color.set(p.bamboo);
        if (matByName.mat_shelter_dark_wood) matByName.mat_shelter_dark_wood.color.set(p.darkWood);
        if (matByName.mat_shelter_woven) matByName.mat_shelter_woven.color.set(p.woven);
        if (matByName.mat_shelter_thatch) matByName.mat_shelter_thatch.color.set(p.thatch);
        if (matByName.mat_shelter_cloth) matByName.mat_shelter_cloth.color.set(p.cloth);
        if (matByName.mat_shelter_surfboard) matByName.mat_shelter_surfboard.color.set(p.surf);
        if (matByName.mat_shelter_foliage) matByName.mat_shelter_foliage.color.set(p.foliage);
        if (matByName.mat_shelter_glow) {
            matByName.mat_shelter_glow.color.set(g);
            setDayEmissive(matByName.mat_shelter_glow, g, 0.20);
            setNightEmissive(matByName.mat_shelter_glow, g, 1.55);
        }
    });

    const sandPlinth = markNamedPart(makeMesh('shelter_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.13 * S, 2, 2.35), matSand));
    sandPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(sandPlinth);

    const deckBaseY = L.plinthH - 0.03 * S;
    const deckFrame = markNamedPart(makeMesh('shelter_deck_frame', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45), matDarkWood));
    deckFrame.position.set(0, deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(deckFrame);

    const plankCount = 5;
    const plankD = (L.deckD - 0.22 * S) / plankCount - 0.04 * S;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.12 * S, 0.055 * S, plankD, 0.018 * S, 1, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.deckD * 0.5 + 0.11 * S + (i + 0.5) * ((L.deckD - 0.22 * S) / plankCount);
        const plank = makeMesh(`shelter_deck_plank_${i + 1}`, plankGeo, matBamboo);
        plank.position.set(0, L.deckTopY + 0.018 * S, pz);
        plank.rotation.y = (rand() - 0.5) * 0.025;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const stepW = 1.48 * S, stepH = 0.14 * S, stepD = 0.42 * S;
    const stepZ = Math.min(L.deckD * 0.5 + stepD * 0.44, L.plinthD * 0.5 - stepD * 0.5 - 0.08 * S);
    const frontStep = markNamedPart(makeMesh('shelter_front_step', bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, stepD, 0.035 * S, 2, 2.45)), matDarkWood));
    frontStep.position.set(0, deckBaseY + stepH * 0.5, stepZ);
    animGroup.add(frontStep);

    const postProfile = [
        [0, 0], [L.rPost * 1.12, 0], [L.rPost * 1.04, L.postH * 0.12],
        [L.rPost * 1.16, L.postH * 0.28], [L.rPost * 0.98, L.postH * 0.31],
        [L.rPost * 0.98, L.postH * 0.58], [L.rPost * 1.14, L.postH * 0.61],
        [L.rPost * 0.96, L.postH * 0.64], [L.rPost * 0.95, L.postH * 0.88],
        [L.rPost * 1.10, L.postH * 0.91], [L.rPost * 0.96, L.postH], [0, L.postH]
    ];
    const postGeo = makeLatheProfile(postProfile, 12);
    const lashGeo = makeLatheProfile([
        [0, -0.09 * S], [L.rLashing, -0.08 * S], [L.rLashing * 1.08, 0],
        [L.rLashing, 0.08 * S], [0, 0.09 * S]
    ], 12);

    const postX = L.frameW * 0.46;
    const postZ = L.frameD * 0.44;
    const postBaseY = L.deckTopY - 0.04 * S;
    const eavesY = postBaseY + L.postH - 0.14 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const post = markNamedPart(makeMesh(`bamboo_post_${tag}`, postGeo, matBamboo));
            post.position.set(sx * postX, postBaseY, sz * postZ);
            animGroup.add(post);

            const lash = makeMesh(`rope_lashing_${tag}`, lashGeo, matRope);
            lash.position.set(sx * postX, eavesY, sz * postZ);
            animGroup.add(lash);
        }
    }
    for (const sx of [-1, 1]) {
        const backPost = makeMesh(`bamboo_post_back_${sx > 0 ? 'l' : 'r'}`, postGeo, matBamboo);
        backPost.position.set(sx * (postX * 0.36), postBaseY, -postZ);
        animGroup.add(backPost);
    }
    postGeo.dispose();
    lashGeo.dispose();

    const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.36 * S, L.rBeam * 1.85, L.rBeam * 1.85, 0.035 * S, 2, 2.5));
    const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeam * 1.75, L.rBeam * 1.75, L.frameD + 0.36 * S, 0.035 * S, 2, 2.5));
    const beamFront = makeMesh('beam_front', beamXGeo, matBamboo);
    beamFront.position.set(0, eavesY + 0.02 * S, postZ);
    const beamBack = makeMesh('beam_back', beamXGeo, matBamboo);
    beamBack.position.set(0, eavesY + 0.02 * S, -postZ);
    const beamLeft = makeMesh('beam_left', beamZGeo, matBamboo);
    beamLeft.position.set(postX, eavesY - 0.04 * S, 0);
    const beamRight = makeMesh('beam_right', beamZGeo, matBamboo);
    beamRight.position.set(-postX, eavesY - 0.04 * S, 0);
    animGroup.add(beamFront, beamBack, beamLeft, beamRight);
    beamXGeo.dispose();
    beamZGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `brace_${tag}`,
                [sx * postX, eavesY - 0.52 * S, sz * postZ],
                [sx * (postX - 0.52 * S), eavesY + 0.02 * S, sz * postZ],
                0.042 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    const backWallH = L.postH - 0.16 * S;
    const backWall = markNamedPart(makeMesh('shelter_back_wall', makeRoundedBox(postX * 1.92, backWallH, 0.14 * S, 0.035 * S, 2, 2.45, 0.94), matWoven));
    backWall.position.set(0, postBaseY + backWallH * 0.5, -postZ + 0.02 * S);
    animGroup.add(backWall);

    const winW = 1.06 * S, winH = 0.78 * S, winD = 0.18 * S;
    const winY = postBaseY + backWallH * 0.58;
    const backWindow = markNamedPart(makeMesh('shelter_back_window', makeRecessedPanel(winW, winH, winD, 0.09 * S, 0.10 * S, 0.018 * S, { face: '-z' }), matDarkWood));
    backWindow.position.set(0, winY, -postZ - 0.05 * S);
    animGroup.add(backWindow);

    const barGeo = makeRoundedBox(0.05 * S, winH - 0.14 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    for (const [bi, bx] of [-0.24 * S, 0, 0.24 * S].entries()) {
        const bar = makeMesh(`back_win_bar_${bi + 1}`, barGeo, matBamboo);
        bar.position.set(bx, winY, -postZ - 0.08 * S);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const railH = 0.78 * S;
    const railLen = postZ * 1.88;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, railLen, 0.03 * S, 2, 2.5));
    const balusterGeo = makeRoundedBox(0.065 * S, railH + 0.04 * S, 0.065 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const rail = makeMesh(`rail_${side}`, railGeo, matBamboo);
        rail.position.set(sx * postX, postBaseY + railH, 0);
        animGroup.add(rail);
        for (const [bi, bz] of [-0.62 * S, 0, 0.62 * S].entries()) {
            const bal = makeMesh(`baluster_${side}_${bi + 1}`, balusterGeo, matDarkWood);
            bal.position.set(sx * postX, postBaseY + railH * 0.5, bz);
            animGroup.add(bal);
        }
    }
    railGeo.dispose();
    balusterGeo.dispose();

    const roofBaseY = eavesY + 0.04 * S;
    const thatchRoof = markNamedPart(makeMesh('shelter_thatch_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matThatch));
    thatchRoof.position.set(0, roofBaseY, 0);
    animGroup.add(thatchRoof);

    const gHalfD = postZ * 0.96;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gable = makeMesh(`shelter_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWoven);
        gable.position.set(sx * (postX - 0.02 * S), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const ridgePole = markNamedPart(makeMesh('shelter_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.20 * S, 0.22 * S, 0.05 * S, 2, 2.5)), matDarkWood));
    ridgePole.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgePole);

    const finialGeo = makeRoundedBox(0.10 * S, 0.58 * S, 0.10 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const fin = makeMesh(`ridge_finial_${side}`, finialGeo, matBamboo);
        fin.position.set(sx * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.18 * S, 0);
        fin.rotation.z = sx * 0.34;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const fringeGeo = makeRoundedBox(L.roofW - 0.08 * S, 0.12 * S, 0.14 * S, 0.04 * S, 2, 2.35);
    for (const sz of [-1, 1]) {
        const fringe = makeMesh(`thatch_fringe_${sz > 0 ? 'front' : 'back'}`, fringeGeo, matThatch);
        fringe.position.set(0, roofBaseY - 0.06 * S, sz * (L.roofD * 0.47));
        animGroup.add(fringe);
    }
    fringeGeo.dispose();

    let roofTopY = roofBaseY + L.pitchH + 0.16 * S;
    if (roofStyle === 'tiered_palapa') {
        const ventW = L.roofW * 0.56, ventD = L.roofD * 0.48, ventPitchH = 0.66 * S;
        const ventBaseY = roofBaseY + L.pitchH + 0.22 * S;
        const ventPostGeo = makeRoundedBox(0.09 * S, 0.36 * S, 0.09 * S, 0.025 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const vp = makeMesh(`palapa_vent_post_${sx > 0 ? 'l' : 'r'}`, ventPostGeo, matBamboo);
            vp.position.set(sx * (ventW * 0.32), ventBaseY - 0.08 * S, 0);
            animGroup.add(vp);
        }
        ventPostGeo.dispose();

        const ventRoof = markNamedPart(makeMesh('palapa_vent_roof', makeFlaredRoof(ventW, ventPitchH, ventD, 0.14 * S, 0.06 * S, { ridgeAxis: 'x' }), matThatch));
        ventRoof.position.set(0, ventBaseY, 0);
        const ventRidge = makeMesh('palapa_vent_ridge', bakeConvexEdgeHighlight(makeRoundedBox(ventW + 0.14 * S, 0.14 * S, 0.16 * S, 0.035 * S, 2, 2.5)), matDarkWood);
        ventRidge.position.set(0, ventBaseY + ventPitchH + 0.04 * S, 0);
        animGroup.add(ventRoof, ventRidge);
        roofTopY = ventBaseY + ventPitchH + 0.14 * S;
    }

    const lintelBoard = markNamedPart(makeMesh('shelter_lintel_board', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.40 * S, 0.10 * S, 0.025 * S, 2, 2.5)), matDarkWood));
    lintelBoard.position.set(0, eavesY - 0.16 * S, postZ + 0.10 * S);
    animGroup.add(lintelBoard);

    const emblemMat = makeCanvasDecal('mat_shelter_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.darkWood, primaryColor: '#F2C96B', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.15, clipCircle: true });
    mountSurfaceDecal('shelter_emblem_decal', lintelBoard, emblemMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const benchW = L.frameW * 0.62, benchD = 0.68 * S, benchSeatY = L.deckTopY + 0.44 * S;
    const benchSeat = markNamedPart(makeMesh('shelter_bench_seat', bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.10 * S, benchD, 0.025 * S, 2, 2.45)), matBamboo));
    benchSeat.position.set(-0.18 * S, benchSeatY, -postZ + 0.48 * S);
    const benchLegGeo = makeRoundedBox(0.12 * S, 0.44 * S, benchD - 0.10 * S, 0.025 * S, 1, 2.5);
    const benchLegL = makeMesh('shelter_bench_leg_l', benchLegGeo, matDarkWood);
    benchLegL.position.set(-0.18 * S + benchW * 0.38, L.deckTopY + 0.22 * S, -postZ + 0.48 * S);
    const benchLegR = makeMesh('shelter_bench_leg_r', benchLegGeo, matDarkWood);
    benchLegR.position.set(-0.18 * S - benchW * 0.38, L.deckTopY + 0.22 * S, -postZ + 0.48 * S);
    benchLegGeo.dispose();
    const benchCushion = makeMesh('shelter_bench_cushion', makeRoundedBox(benchW - 0.14 * S, 0.12 * S, benchD - 0.10 * S, 0.045 * S, 2, 2.25), matCloth);
    benchCushion.position.set(-0.18 * S, benchSeatY + 0.10 * S, -postZ + 0.48 * S);
    animGroup.add(benchSeat, benchLegL, benchLegR, benchCushion);

    const bushGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.28, scaleY: 0.78, scaleZ: 1.12 });
    const bushPos1X = Math.min(postX + 0.22 * S, L.plinthW * 0.5 - 0.46 * S);
    const bushPos1Z = Math.min(postZ + 0.34 * S, L.plinthD * 0.5 - 0.42 * S);
    const bush1 = makeMesh('tropical_bush_1', bushGeo, matFoliage);
    bush1.position.set(bushPos1X, L.plinthH + 0.16 * S, bushPos1Z);
    const bush2 = makeMesh('tropical_bush_2', bushGeo, matFoliage);
    bush2.position.set(-bushPos1X, L.plinthH + 0.15 * S, -bushPos1Z + 0.12 * S);
    bush2.rotation.y = 1.4;
    animGroup.add(bush1, bush2);
    bushGeo.dispose();

    const rockGeo = makeSmoothBlob(0.22 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05 });
    const rock1 = makeMesh('beach_rock_1', rockGeo, matRock);
    rock1.position.set(-bushPos1X + 0.14 * S, L.plinthH + 0.05 * S, bushPos1Z - 0.08 * S);
    const rock2 = makeMesh('beach_rock_2', rockGeo, matRock);
    rock2.position.set(-bushPos1X + 0.44 * S, L.plinthH + 0.04 * S, bushPos1Z + 0.08 * S);
    rock2.scale.set(0.76, 0.82, 0.78);
    rock2.rotation.y = 0.85;
    animGroup.add(rock1, rock2);
    rockGeo.dispose();

    if (hasLanternAndHammock) {
        const armEndX = -postX - 0.36 * S;
        const armY = eavesY - 0.12 * S;
        const armZ = postZ + 0.34 * S;
        makeStrutBetween('lantern_arm', [-postX, armY, postZ], [armEndX, armY + 0.06 * S, armZ], 0.038 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_brace', [-postX, armY - 0.34 * S, postZ], [armEndX + 0.14 * S, armY + 0.02 * S, armZ - 0.10 * S], 0.026 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });

        const lanternTopY = armY - 0.18 * S;
        makeStrutBetween('lantern_chain_l', [armEndX - 0.04 * S, armY + 0.05 * S, armZ], [armEndX - 0.04 * S, lanternTopY, armZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('lantern_chain_r', [armEndX + 0.04 * S, armY + 0.05 * S, armZ], [armEndX + 0.04 * S, lanternTopY, armZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.05 * S], [0.07 * S, 0.10 * S], [0, 0.11 * S]
        ], 10);
        const lanternTop = markNamedPart(makeMesh('tiki_lantern_top', lanternCapGeo, matBrass));
        lanternTop.position.set(armEndX, lanternTopY - 0.06 * S, armZ);
        const lanternBot = makeMesh('tiki_lantern_bot', makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.02 * S, 1, 2.4), matBrass);
        lanternBot.position.set(armEndX, lanternTopY - 0.38 * S, armZ);
        const lanternGlow = markNamedPart(makeMesh('tiki_lantern_glass', makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.045 * S, 2, 2.3), matGlow, false));
        lanternGlow.position.set(armEndX, lanternTopY - 0.21 * S, armZ);
        animGroup.add(lanternTop, lanternBot, lanternGlow);
        lanternCapGeo.dispose();

        const awningW = 0.72 * S, awningD = 1.62 * S;
        const sideAwning = markNamedPart(makeMesh('side_awning_cloth', makeRoundedBox(awningW, 0.07 * S, awningD, 0.025 * S, 2, 2.35), matCloth));
        sideAwning.position.set(postX + awningW * 0.44, eavesY - 0.22 * S, -0.10 * S);
        sideAwning.rotation.z = -0.32;
        animGroup.add(sideAwning);
        for (const sz of [-0.66 * S, 0.46 * S]) {
            makeStrutBetween(
                `side_awning_strut_${sz > 0 ? 'f' : 'b'}`,
                [postX, eavesY - 0.56 * S, sz],
                [postX + awningW * 0.78, eavesY - 0.32 * S, sz],
                0.028 * S, matBamboo, { parent: animGroup, embed: 0.025 * S }
            );
        }

        const surfPts = [
            [0, 0], [0.22 * S, 0.14 * S], [0.28 * S, 0.58 * S], [0.25 * S, 1.18 * S],
            [0.14 * S, 1.62 * S], [0, 1.78 * S], [-0.14 * S, 1.62 * S],
            [-0.25 * S, 1.18 * S], [-0.28 * S, 0.58 * S], [-0.22 * S, 0.14 * S]
        ];
        const surfGeo = makeBeveledExtrude(surfPts, 0.07 * S, 0.022 * S, { cornerRadius: 0.03 * S });
        const surfX = Math.min(postX + 0.34 * S, L.plinthW * 0.5 - 0.26 * S);
        const surfboard = markNamedPart(makeMesh('beach_surfboard', surfGeo, matSurf));
        surfboard.position.set(surfX, L.plinthH - 0.04 * S, -0.35 * S);
        surfboard.rotation.set(0.06, Math.PI * 0.46, 0.22);
        animGroup.add(surfboard);
        surfGeo.dispose();

        const beachMat = makeMesh('woven_beach_mat', makeRoundedBox(1.52 * S, 0.032 * S, 1.04 * S, 0.014 * S, 1, 2.5), matCloth);
        beachMat.position.set(0.32 * S, L.deckTopY + 0.056 * S, 0.36 * S);
        const stoolTop = makeMesh('coconut_stool', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.21 * S, 0.18 * S], [0.25 * S, 0.34 * S], [0, 0.34 * S]
        ], 10), matDarkWood);
        stoolTop.position.set(0.92 * S, L.deckTopY + 0.02 * S, -0.18 * S);
        const coconutCup = makeMesh('coconut_cup', makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 7, amp: 0.06, scaleY: 1.08 }), matDarkWood);
        coconutCup.position.set(0.92 * S, L.deckTopY + 0.42 * S, -0.18 * S);
        animGroup.add(beachMat, stoolTop, coconutCup);
    }

    addSocket('front_entry', animGroup, [0, L.deckTopY + 0.04 * S, stepZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0.28 * S, L.deckTopY + 0.06 * S, 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_shelter_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}