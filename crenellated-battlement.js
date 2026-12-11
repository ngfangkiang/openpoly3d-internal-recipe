// Asset: crenellated_battlement | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2m castle parapet wall with machicolation corbels, customizable merlons, arrow slit, and rear timber wall-walk.
export const meta = {
    id: 'crenellated_battlement',
    name: 'Crenellated Battlement',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'defensive_parapet', 'walkable_allure', 'tiling_wall'],
    sceneTags: ['castle', 'battlement', 'crenellation', 'parapet', 'medieval', 'modular', 'fortress', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_granite', options: ['castle_granite', 'sandstone_citadel', 'obsidian_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        merlonCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        copingStyle: { type: 'select', group: 'structure', default: 'saddleback', options: ['saddleback', 'flat_bevel', 'stepped_crown'] },
        hasBrazierAndShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Fortress Parapet',
            values: { colorway: 'castle_granite', accentColor: '', wallHeight: 3.0, merlonCount: 2, copingStyle: 'saddleback', hasBrazierAndShield: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Curtain Wall',
            values: { colorway: 'castle_granite', accentColor: '', wallHeight: 2.6, merlonCount: 2, copingStyle: 'flat_bevel', hasBrazierAndShield: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Citadel',
            values: { colorway: 'sandstone_citadel', accentColor: '', wallHeight: 3.4, merlonCount: 3, copingStyle: 'stepped_crown', hasBrazierAndShield: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Night Watch',
            values: { colorway: 'obsidian_keep', accentColor: '#FF9E2C', wallHeight: 3.0, merlonCount: 3, copingStyle: 'saddleback', hasBrazierAndShield: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Royal Crowned Bastion',
            values: { colorway: 'sandstone_citadel', accentColor: '#C93B4B', wallHeight: 3.2, merlonCount: 2, copingStyle: 'stepped_crown', hasBrazierAndShield: true, nightMode: false }
        }
    },
    relatedAssets: ['castle_corner_watchtower', 'fortress_portcullis_gate', 'medieval_wooden_stair_allure', 'fortress_wall_corner_90'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_granite', 'sandstone_citadel', 'obsidian_keep'], 'castle_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const merlonCount = clampInt(options.merlonCount, 2, 3, 2);
    const copingStyle = pick(options.copingStyle, ['saddleback', 'flat_bevel', 'stepped_crown'], 'saddleback');
    const hasBrazierAndShield = options.hasBrazierAndShield !== undefined ? Boolean(options.hasBrazierAndShield) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, merlonCount, copingStyle, hasBrazierAndShield, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        castle_granite: {
            stone: '#7A828E', trim: '#5B6370', darkStone: '#3E444E',
            wood: '#8A5E37', darkWood: '#5D3C20', iron: '#353C45', brass: '#D4A24C',
            heraldry: '#2F6FD6', flame: '#FF9E2C'
        },
        sandstone_citadel: {
            stone: '#C6AA80', trim: '#9A805A', darkStone: '#5A4A36',
            wood: '#7E532E', darkWood: '#56361D', iron: '#3D4148', brass: '#DEB156',
            heraldry: '#C93B4B', flame: '#FF9E2C'
        },
        obsidian_keep: {
            stone: '#484E59', trim: '#323740', darkStone: '#21252C',
            wood: '#5C3D28', darkWood: '#3F281A', iron: '#2A2F38', brass: '#C99642',
            heraldry: '#6B3FA0', flame: '#FF7B2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_granite;
    const flameHex = resolveHex(accentColor, pal.flame);
    const heraldryHex = resolveHex(accentColor, pal.heraldry);

    const dadoH = 0.44;
    const dadoCapH = 0.08;
    const stringH = 0.14;
    const breastH = 0.42;
    const merlonH = 0.44;
    const copingH = 0.10;
    const parapetTotalH = breastH + merlonH + copingH;
    const stringY = wallHeight - parapetTotalH - stringH;
    const shaftY0 = dadoH + dadoCapH;
    const shaftH = stringY - shaftY0;
    const deckTopY = stringY + stringH;
    const merlonBaseY = deckTopY + breastH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.52,
        dadoH,
        dadoCapH,
        shaftY0,
        shaftH,
        stringY,
        stringH,
        deckTopY,
        breastH,
        merlonBaseY,
        merlonH,
        copingH,
        merlonCount,
        walkD: 0.66,
        railH: 0.78,
        parapetZ: 0.17,
        parapetD: 0.34
    });

    const matStone = makeMat('mat_bat_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_bat_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_bat_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_bat_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matDarkWood = makeMat('mat_bat_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_bat_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_bat_ember', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_bat_shield_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: heraldryHex,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5'
        });
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.14, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_bat_stone) matByName.mat_bat_stone.color.set(p.stone);
        if (matByName.mat_bat_trim) matByName.mat_bat_trim.color.set(p.trim);
        if (matByName.mat_bat_dark_stone) matByName.mat_bat_dark_stone.color.set(p.darkStone);
        if (matByName.mat_bat_wood) matByName.mat_bat_wood.color.set(p.wood);
        if (matByName.mat_bat_dark_wood) matByName.mat_bat_dark_wood.color.set(p.darkWood);
        if (matByName.mat_bat_iron) matByName.mat_bat_iron.color.set(p.iron);
        if (matByName.mat_bat_brass) matByName.mat_bat_brass.color.set(p.brass);
        if (matByName.mat_bat_ember) {
            matByName.mat_bat_ember.color.set(f);
            setDayEmissive(matByName.mat_bat_ember, f, 0.35);
            setNightEmissive(matByName.mat_bat_ember, f, 1.65);
        }
    });

    // --- 1. Primary Structural Tiers (2.000m locked X mating faces via flatAxes: ['x']) ---
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const dadoCap = makeMesh(
        'wall_dado_molding',
        makeRoundedBox(L.wallW, L.dadoCapH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    );
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    const wallShaft = markNamedPart(makeMesh(
        'wall_shaft_main',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    wallShaft.position.set(0, L.shaftY0 + L.shaftH * 0.5, 0);
    animGroup.add(wallShaft);

    const stringcourse = markNamedPart(makeMesh(
        'parapet_stringcourse',
        makeRoundedBox(L.wallW, L.stringH, L.wallD + 0.12, 0.016, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }),
        matTrim
    ));
    stringcourse.position.set(0, L.stringY + L.stringH * 0.5, 0.04);
    animGroup.add(stringcourse);

    const breastwork = markNamedPart(makeMesh(
        'parapet_breastwork',
        makeRoundedBox(L.wallW, L.breastH, L.parapetD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    breastwork.position.set(0, L.deckTopY + L.breastH * 0.5, L.parapetZ);
    animGroup.add(breastwork);

    // --- 2. Machicolation Corbels (Front +Z overhang supports) ---
    const corbelPts = [
        [-0.04, 0.01],
        [0.14, 0.01],
        [0.14, -0.07],
        [0.09, -0.07],
        [0.09, -0.15],
        [0.04, -0.15],
        [0.04, -0.24],
        [-0.04, -0.24]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.14, 0.008, { axis: 'x', cornerRadius: 0.006 }));
    const corbelXs = [-0.74, -0.25, 0.25, 0.74];
    for (let i = 0; i < corbelXs.length; i++) {
        const corbel = markNamedPart(makeMesh(`machicolation_corbel_${i + 1}`, corbelGeo, matTrim));
        corbel.position.set(corbelXs[i], L.stringY, L.wallD * 0.5 - 0.02);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // --- 3. Crenellated Merlons & Coping Caps (Seamless 2m pitch) ---
    const pitch = L.wallW / L.merlonCount;
    const merlonW = L.merlonCount === 2 ? 0.60 : 0.42;
    const merlonD = L.parapetD - 0.02;
    const capW = merlonW + 0.05;
    const capD = merlonD + 0.06;

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH, merlonD, 0.016, 2, 2.4));
    let capGeoPrimary = null;
    let capGeoUpper = null;

    if (copingStyle === 'saddleback') {
        const gablePts = [
            [-capD * 0.5, 0],
            [capD * 0.5, 0],
            [capD * 0.5, 0.032],
            [0.025, L.copingH + 0.015],
            [-0.025, L.copingH + 0.015],
            [-capD * 0.5, 0.032]
        ];
        capGeoPrimary = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, capW, 0.010, { axis: 'x', cornerRadius: 0.006 }));
    } else if (copingStyle === 'flat_bevel') {
        capGeoPrimary = bakeConvexEdgeHighlight(makeRoundedBox(capW, L.copingH, capD, 0.016, 2, 2.4));
    } else {
        capGeoPrimary = bakeConvexEdgeHighlight(makeRoundedBox(capW, L.copingH * 0.56, capD, 0.012, 2, 2.4));
        capGeoUpper = bakeConvexEdgeHighlight(makeRoundedBox(capW - 0.08, L.copingH * 0.58, capD - 0.07, 0.012, 2, 2.4));
    }

    for (let i = 0; i < L.merlonCount; i++) {
        const mx = -L.wallW * 0.5 + pitch * (i + 0.5);
        const merlon = markNamedPart(makeMesh(`merlon_body_${i + 1}`, merlonGeo, matStone));
        merlon.position.set(mx, L.merlonBaseY + L.merlonH * 0.5, L.parapetZ);
        animGroup.add(merlon);

        if (copingStyle === 'saddleback') {
            const cap = markNamedPart(makeMesh(`merlon_cap_${i + 1}`, capGeoPrimary, matTrim));
            cap.position.set(mx, L.merlonBaseY + L.merlonH - 0.004, L.parapetZ);
            animGroup.add(cap);
        } else if (copingStyle === 'flat_bevel') {
            const cap = markNamedPart(makeMesh(`merlon_cap_${i + 1}`, capGeoPrimary, matTrim));
            cap.position.set(mx, L.merlonBaseY + L.merlonH + L.copingH * 0.5, L.parapetZ);
            animGroup.add(cap);
        } else {
            const capLow = markNamedPart(makeMesh(`merlon_cap_${i + 1}`, capGeoPrimary, matTrim));
            capLow.position.set(mx, L.merlonBaseY + L.merlonH + L.copingH * 0.28, L.parapetZ);
            const capTop = makeMesh(`merlon_crown_${i + 1}`, capGeoUpper, matTrim);
            capTop.position.set(mx, L.merlonBaseY + L.merlonH + L.copingH * 0.56 + L.copingH * 0.29, L.parapetZ);
            animGroup.add(capLow, capTop);
        }

        if (L.merlonCount === 2) {
            const loopSlit = makeMesh(
                `merlon_loophole_${i + 1}`,
                makeRecessedPanel(0.11, 0.24, 0.036, 0.028, 0.026, 0.005, { face: '+z' }),
                matDarkStone
            );
            loopSlit.position.set(mx, L.merlonBaseY + L.merlonH * 0.52, L.parapetZ + merlonD * 0.5 + 0.016);
            animGroup.add(loopSlit);
        }
    }
    merlonGeo.dispose();
    if (capGeoPrimary) capGeoPrimary.dispose();
    if (capGeoUpper) capGeoUpper.dispose();

    // --- 4. Front Arrow Slit & Deterministic Relief Ashlar Masonry ---
    const slitH = Math.min(0.76, L.shaftH * 0.64);
    const slitY = L.shaftY0 + L.shaftH * 0.52;
    const frontSlit = markNamedPart(makeMesh(
        'wall_arrow_slit_frame',
        makeRecessedPanel(0.28, slitH, 0.09, 0.07, 0.068, 0.010, { face: '+z' }),
        matTrim
    ));
    frontSlit.position.set(0, slitY, L.wallD * 0.5 + 0.030);
    animGroup.add(frontSlit);

    const slitDarkSlot = makeMesh(
        'wall_arrow_slit_back',
        makeRoundedBox(0.065, slitH - 0.16, 0.020, 0.005, 1, 2.4),
        matDarkStone
    );
    slitDarkSlot.position.set(0, slitY, L.wallD * 0.5 + 0.018);
    animGroup.add(slitDarkSlot);

    const slitCross = makeMesh(
        'wall_arrow_slit_crossbar',
        makeRoundedBox(0.18, 0.052, 0.022, 0.005, 1, 2.4),
        matDarkStone
    );
    slitCross.position.set(0, slitY + slitH * 0.14, L.wallD * 0.5 + 0.020);
    animGroup.add(slitCross);

    const ashlarSpecs = [
        [-0.76, L.shaftY0 + L.shaftH * 0.24, L.wallD * 0.5 + 0.010, 0.28, 0.14],
        [0.72, L.shaftY0 + L.shaftH * 0.30, L.wallD * 0.5 + 0.010, 0.24, 0.13],
        [-0.68, L.shaftY0 + L.shaftH * 0.78, L.wallD * 0.5 + 0.010, 0.26, 0.12],
        [0.74, L.shaftY0 + L.shaftH * 0.76, L.wallD * 0.5 + 0.010, 0.25, 0.13],
        [-0.70, L.shaftY0 + L.shaftH * 0.56, -L.wallD * 0.5 - 0.010, 0.26, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.007, 1, 2.4), matTrim);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(stone);
    }

    // --- 5. Rear Wall-Walk / Allure Deck, Cantilever Timber Braces & Railing (-Z) ---
    const deckCenterZ = -L.wallD * 0.5 - L.walkD * 0.5;
    const deckSlab = markNamedPart(makeMesh(
        'walkway_deck_slab',
        makeRoundedBox(L.wallW, L.stringH, L.walkD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    deckSlab.position.set(0, L.stringY + L.stringH * 0.5, deckCenterZ);
    animGroup.add(deckSlab);

    const plankGeo = makeRoundedBox(L.wallW, 0.032, 0.17, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const plankZs = [-L.wallD * 0.5 - 0.12, -L.wallD * 0.5 - 0.32, -L.wallD * 0.5 - 0.52];
    for (let i = 0; i < plankZs.length; i++) {
        const plank = makeMesh(`walkway_plank_${i + 1}`, plankGeo, i === 1 ? matDarkWood : matWood);
        plank.position.set(0, L.deckTopY + 0.016, plankZs[i]);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const rearCurb = makeMesh(
        'walkway_curb_rear',
        makeRoundedBox(L.wallW, 0.075, 0.08, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matDarkWood
    );
    rearCurb.position.set(0, L.deckTopY + 0.0375, -L.wallD * 0.5 - L.walkD + 0.045);
    animGroup.add(rearCurb);

    const beamGeo = makeRoundedBox(0.11, 0.12, L.walkD + 0.06, 0.012, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * 0.64;
        const beam = makeMesh(`walkway_beam_${tag}`, beamGeo, matDarkWood);
        beam.position.set(bx, L.stringY - 0.055, deckCenterZ + 0.02);
        animGroup.add(beam);

        makeStrutBetween(
            `walkway_brace_${tag}`,
            [bx, L.stringY - 0.52, -L.wallD * 0.5 + 0.02],
            [bx, L.stringY - 0.04, -L.wallD * 0.5 - L.walkD + 0.10],
            [0.046, 0.046],
            matWood,
            { embed: 0.03, radialSeg: 6, parent: animGroup }
        );

        const wallBracket = makeMesh(`walkway_corbel_${tag}`, makeRoundedBox(0.16, 0.14, 0.10, 0.010, 1, 2.4), matTrim);
        wallBracket.position.set(bx, L.stringY - 0.54, -L.wallD * 0.5 - 0.02);
        animGroup.add(wallBracket);
    }
    beamGeo.dispose();

    const rearRecess = makeMesh(
        'wall_rear_firing_bay',
        makeRecessedPanel(0.42, slitH * 0.85, 0.08, 0.06, 0.058, 0.010, { face: '-z' }),
        matTrim
    );
    rearRecess.position.set(0, slitY, -L.wallD * 0.5 - 0.025);
    animGroup.add(rearRecess);

    // Rear safety timber railing (continuous 2m rails)
    const railZ = -L.wallD * 0.5 - L.walkD + 0.05;
    const postGeo = makeRoundedBox(0.085, L.railH, 0.085, 0.012, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = makeMesh(`walkway_rail_post_${tag}`, postGeo, matDarkWood);
        post.position.set(sgn * 0.70, L.deckTopY + L.railH * 0.5, railZ);
        animGroup.add(post);
    }
    postGeo.dispose();

    const topRail = markNamedPart(makeMesh(
        'walkway_rail_top',
        makeRoundedBox(L.wallW, 0.068, 0.075, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWood
    ));
    topRail.position.set(0, L.deckTopY + L.railH - 0.04, railZ);
    animGroup.add(topRail);

    const midRail = makeMesh(
        'walkway_rail_mid',
        makeRoundedBox(L.wallW, 0.048, 0.052, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWood
    );
    midRail.position.set(0, L.deckTopY + L.railH * 0.48, railZ);
    animGroup.add(midRail);

    // --- 6. Optional Hero Props: Heraldic Shield + Front Brazier + Rear Watch Lantern ---
    if (hasBrazierAndShield) {
        // Asymmetric Heraldic Heater Shield on front-left (+Z)
        const shieldPts = [
            [-0.19, 0.22],
            [0.19, 0.22],
            [0.19, 0.02],
            [0.12, -0.14],
            [0.0, -0.25],
            [-0.12, -0.14],
            [-0.19, 0.02]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.036, 0.010, { axis: 'z', cornerRadius: 0.014 }));
        const shieldMesh = markNamedPart(makeMesh('facade_heraldic_shield', shieldGeo, matBrass));
        shieldMesh.position.set(-0.54, slitY + 0.04, L.wallD * 0.5 + 0.024);
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        mountSurfaceDecal('facade_shield_crest_decal', shieldMesh, matShieldDecal, [0.28, 0.34], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.015]
        });

        const shieldBoss = makeMesh('facade_shield_boss', new THREE.SphereGeometry(0.032, 8, 6), matIron);
        shieldBoss.scale.set(1, 1, 0.55);
        shieldBoss.position.set(-0.54, slitY + 0.06, L.wallD * 0.5 + 0.046);
        animGroup.add(shieldBoss);

        // Front-right Forged Iron Wall Brazier (+Z)
        const brazierX = 0.56;
        const brazierY = slitY + 0.08;
        const brazierZ = L.wallD * 0.5 + 0.14;

        const wallPlate = makeMesh('brazier_wall_plate', makeRoundedBox(0.09, 0.22, 0.03, 0.008, 1, 2.5), matIron);
        wallPlate.position.set(brazierX, brazierY - 0.04, L.wallD * 0.5 + 0.010);
        animGroup.add(wallPlate);

        makeStrutBetween(
            'brazier_arm_strut',
            [brazierX, brazierY - 0.11, L.wallD * 0.5 + 0.01],
            [brazierX, brazierY - 0.01, brazierZ],
            [0.016, 0.014],
            matIron,
            { embed: 0.015, radialSeg: 6, parent: animGroup }
        );

        const basketPts = [
            [0.0, 0.0],
            [0.045, 0.015],
            [0.095, 0.09],
            [0.115, 0.16],
            [0.098, 0.165],
            [0.072, 0.08],
            [0.0, 0.04]
        ];
        const basketMesh = markNamedPart(makeMesh('brazier_iron_basket', makeLatheProfile(basketPts, 8), matIron));
        basketMesh.position.set(brazierX, brazierY - 0.02, brazierZ);
        animGroup.add(basketMesh);

        const emberGeo = makeFaceted(new THREE.DodecahedronGeometry(0.068, 0));
        const emberCore = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matEmber, false));
        emberCore.scale.set(1.0, 1.25, 1.0);
        emberCore.position.set(brazierX, brazierY + 0.13, brazierZ);
        animGroup.add(emberCore);
        emberGeo.dispose();

        // Rear Walkway Watch Lantern on left rail post (-Z)
        const lanternX = 0.70;
        const lanternTopY = L.deckTopY + L.railH + 0.28;
        const lanternPostExt = makeMesh('rear_lantern_mast', makeRoundedBox(0.055, 0.30, 0.055, 0.008, 1, 2.4), matIron);
        lanternPostExt.position.set(lanternX, L.deckTopY + L.railH + 0.13, railZ);
        animGroup.add(lanternPostExt);

        const lanternCap = makeMesh('rear_lantern_cap', makeLatheProfile([[0, 0.08], [0.085, 0.0], [0, 0.0]], 6), matIron);
        lanternCap.position.set(lanternX, lanternTopY + 0.05, railZ);
        animGroup.add(lanternCap);

        const lanternGlow = makeMesh('rear_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.048, 0)), matEmber, false);
        lanternGlow.scale.set(0.9, 1.25, 0.9);
        lanternGlow.position.set(lanternX, lanternTopY, railZ);
        animGroup.add(lanternGlow);
    }

    // --- 7. Modular 2m Sockets & Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, slitY, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'shield'] });
    addSocket('top_stack', animGroup, [0, L.deckTopY + 0.032, deckCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([dadoMesh, wallShaft, stringcourse, breastwork], {
        name: 'col_battlement_wall', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([deckSlab, topRail], {
        name: 'col_battlement_walkway', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}