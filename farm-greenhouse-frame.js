// Asset: farm_greenhouse_frame | Pack: farm | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked vinyl_chibi farm greenhouse frame with switchable gable truss / hoop arch roof,
// low stone knee-walls, interior raised seedling beds, side potting corner, and warm night grow-lantern.

export const meta = {
    id: 'farm_greenhouse_frame',
    name: 'Farm Greenhouse Frame',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['farm_structure', 'grid_tile_2m', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['farm', 'greenhouse', 'frame', 'garden', 'agriculture', 'botanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_iron', options: ['cedar_iron', 'sage_victorian', 'sunlit_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        eaveHeight: { type: 'number', group: 'proportion', default: 1.38, min: 1.18, max: 1.62, step: 0.11 },
        roofStyle: { type: 'select', group: 'structure', default: 'gable_truss', options: ['gable_truss', 'hoop_arch'] },
        hasBedsAndFixtures: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Gable Greenhouse',
            values: { colorway: 'cedar_iron', accentColor: '', eaveHeight: 1.38, roofStyle: 'gable_truss', hasBedsAndFixtures: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Timber Frame',
            values: { colorway: 'sunlit_birch', accentColor: '', eaveHeight: 1.18, roofStyle: 'gable_truss', hasBedsAndFixtures: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Victorian Conservatory',
            values: { colorway: 'sage_victorian', accentColor: '', eaveHeight: 1.62, roofStyle: 'gable_truss', hasBedsAndFixtures: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Hoop House',
            values: { colorway: 'cedar_iron', accentColor: '#FF9E2C', eaveHeight: 1.49, roofStyle: 'hoop_arch', hasBedsAndFixtures: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sage Hoop Frame Only',
            values: { colorway: 'sage_victorian', accentColor: '#7CE8A5', eaveHeight: 1.29, roofStyle: 'hoop_arch', hasBedsAndFixtures: false, nightMode: false }
        }
    },
    relatedAssets: ['farm_raised_planter_bed', 'farm_wooden_watering_station', 'farm_wooden_barn_shed', 'farm_scarecrow_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_iron', 'sage_victorian', 'sunlit_birch'], 'cedar_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const eaveHeight = clamp(options.eaveHeight, 1.18, 1.62, 1.38);
    const roofStyle = pick(options.roofStyle, ['gable_truss', 'hoop_arch'], 'gable_truss');
    const hasBedsAndFixtures = options.hasBedsAndFixtures !== undefined ? Boolean(options.hasBedsAndFixtures) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, eaveHeight, roofStyle, hasBedsAndFixtures, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_iron: {
            timber: '#9C6B3F', timberDark: '#6E4726', stone: '#8B857B', soil: '#5B4532',
            iron: '#3A414A', brass: '#D4A24C', foliage: '#56A846', terracotta: '#C66A43',
            glass: '#B8E4F7', glow: '#FF9E2C'
        },
        sage_victorian: {
            timber: '#5E856B', timberDark: '#3F5D4A', stone: '#848C94', soil: '#524031',
            iron: '#343C44', brass: '#DEB158', foliage: '#4E9E52', terracotta: '#BE6444',
            glass: '#C4ECFA', glow: '#FFBE42'
        },
        sunlit_birch: {
            timber: '#C9A16B', timberDark: '#8C653A', stone: '#9B9283', soil: '#634A34',
            iron: '#48505A', brass: '#D9A74A', foliage: '#62B34B', terracotta: '#CC7348',
            glass: '#C2E8F8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileH = 0.14;
    const kneeH = 0.34;
    const sillH = 0.055;
    const roofRise = roofStyle === 'hoop_arch' ? 0.62 : 0.56;
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        tileH,
        frameHalfW: 0.78,
        frameHalfD: 0.78,
        doorHalfW: 0.32,
        kneeH,
        sillH,
        sillTopY: tileH + kneeH + sillH - 0.02,
        eaveHeight,
        eaveY: tileH + eaveHeight,
        roofRise,
        ridgeY: tileH + eaveHeight + roofRise,
        postSize: 0.095,
        pierSize: 0.16,
        kneeThick: 0.11,
        smooth: roleProfile.smoothness || 2.4
    });

    const matSoil = makeMat('mat_gh_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.02, microKind: 'stone'
    });
    const matStone = makeMat('mat_gh_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matTimber = makeMat('mat_gh_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matTimberDark = makeMat('mat_gh_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_gh_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFoliage = makeMat('mat_gh_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.62, metalness: 0.02
    });
    const matTerracotta = makeMat('mat_gh_terracotta', 'secondary_trim', {
        color: pal.terracotta, roughness: 0.58, metalness: 0.04
    });
    const matGlass = makeMat('mat_gh_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gh_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gh_timber) matByName.mat_gh_timber.color.set(p.timber);
        if (matByName.mat_gh_timber_dark) matByName.mat_gh_timber_dark.color.set(p.timberDark);
        if (matByName.mat_gh_stone) matByName.mat_gh_stone.color.set(p.stone);
        if (matByName.mat_gh_soil) matByName.mat_gh_soil.color.set(p.soil);
        if (matByName.mat_gh_iron) matByName.mat_gh_iron.color.set(p.iron);
        if (matByName.mat_gh_brass) matByName.mat_gh_brass.color.set(p.brass);
        if (matByName.mat_gh_foliage) matByName.mat_gh_foliage.color.set(p.foliage);
        if (matByName.mat_gh_terracotta) matByName.mat_gh_terracotta.color.set(p.terracotta);
        if (matByName.mat_gh_glass) matByName.mat_gh_glass.color.set(p.glass);
        if (matByName.mat_gh_lantern_glow) {
            matByName.mat_gh_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_gh_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_gh_lantern_glow, g, 1.55);
        }
    });

    // 1. Exact 2.000m x 2.000m Ground Tile Plinth + Stepping Stones
    const groundTile = markNamedPart(makeMesh(
        'gh_ground_tile',
        makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.025, { segments: 2, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    groundTile.position.set(0, L.tileH * 0.5, 0);
    animGroup.add(groundTile);

    const stepZList = [-0.56, -0.22, 0.12, 0.46, 0.78];
    for (let i = 0; i < stepZList.length; i++) {
        const sw = 0.34 + (i % 2) * 0.05;
        const sd = 0.24 + ((i + 1) % 2) * 0.03;
        const stoneStep = makeMesh(
            `gh_stepping_stone_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(sw, 0.05, sd, 0.016, 2, 2.4)),
            matStone
        );
        stoneStep.position.set((rand() - 0.5) * 0.03, L.tileH + 0.01, stepZList[i]);
        stoneStep.rotation.y = (rand() - 0.5) * 0.09;
        animGroup.add(stoneStep);
    }

    // 2. Corner Foundation Piers & Low Stone Knee-Walls (stepped widths for zero Z-fighting)
    const pierH = L.kneeH + 0.04;
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierSize, pierH, L.pierSize, 0.022, 2, 2.45));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierSize + 0.024, 0.045, L.pierSize + 0.024, 0.014, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pier = makeMesh(`gh_corner_pier_${tag}`, pierGeo, matStone);
            pier.position.set(sx * L.frameHalfW, L.tileH + pierH * 0.5 - 0.02, sz * L.frameHalfD);
            const cap = makeMesh(`gh_pier_cap_${tag}`, pierCapGeo, matTimberDark);
            cap.position.set(sx * L.frameHalfW, L.tileH + pierH - 0.01, sz * L.frameHalfD);
            animGroup.add(pier, cap);
        }
    }
    pierGeo.dispose();
    pierCapGeo.dispose();

    const sideSpan = (L.frameHalfD - L.pierSize * 0.5) * 2 + 0.02;
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kneeThick, L.kneeH, sideSpan, 0.02, 2, 2.4));
    const sideSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kneeThick + 0.034, L.sillH, sideSpan - 0.02, 0.014, 1, 2.5));
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const kw = markNamedPart(makeMesh(`gh_knee_wall_${sideTag}`, sideWallGeo, matStone));
        kw.position.set(sx * L.frameHalfW, L.tileH + L.kneeH * 0.5 - 0.02, 0);
        const ks = makeMesh(`gh_knee_sill_${sideTag}`, sideSillGeo, matTimberDark);
        ks.position.set(sx * L.frameHalfW, L.sillTopY - L.sillH * 0.5, 0);
        animGroup.add(kw, ks);
    }
    sideWallGeo.dispose();
    sideSillGeo.dispose();

    const rearSpan = (L.frameHalfW - L.pierSize * 0.5) * 2 + 0.02;
    const rearWall = markNamedPart(makeMesh(
        'gh_knee_wall_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(rearSpan, L.kneeH, L.kneeThick, 0.02, 2, 2.4)),
        matStone
    ));
    rearWall.position.set(0, L.tileH + L.kneeH * 0.5 - 0.02, -L.frameHalfD);
    const rearSill = makeMesh(
        'gh_knee_sill_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(rearSpan - 0.02, L.sillH, L.kneeThick + 0.034, 0.014, 1, 2.5)),
        matTimberDark
    );
    rearSill.position.set(0, L.sillTopY - L.sillH * 0.5, -L.frameHalfD);
    animGroup.add(rearWall, rearSill);

    const frontStubLen = L.frameHalfW - L.pierSize * 0.5 - L.doorHalfW;
    const frontStubCenterX = L.doorHalfW + frontStubLen * 0.5;
    const frontWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontStubLen + 0.01, L.kneeH, L.kneeThick, 0.02, 2, 2.4));
    const frontSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontStubLen, L.sillH, L.kneeThick + 0.034, 0.014, 1, 2.5));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fw = makeMesh(`gh_knee_wall_front_${tag}`, frontWallGeo, matStone);
        fw.position.set(sx * frontStubCenterX, L.tileH + L.kneeH * 0.5 - 0.02, L.frameHalfD);
        const fs = makeMesh(`gh_knee_sill_front_${tag}`, frontSillGeo, matTimberDark);
        fs.position.set(sx * frontStubCenterX, L.sillTopY - L.sillH * 0.5, L.frameHalfD);
        animGroup.add(fw, fs);
    }
    frontWallGeo.dispose();
    frontSillGeo.dispose();

    // 3. Primary Structural Timber Frame Posts, Eave Plates, Mullions & Iron Brackets
    const postBotY = L.sillTopY - 0.04;
    const postH = L.eaveY - postBotY + 0.02;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, postH, L.postSize, 0.018, 2, 2.5));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.022, 0.085, L.postSize + 0.022, 0.012, 1, 2.6));
    const postCoords = [
        ['fl', L.frameHalfW, L.frameHalfD],
        ['fr', -L.frameHalfW, L.frameHalfD],
        ['ml', L.frameHalfW, 0],
        ['mr', -L.frameHalfW, 0],
        ['bl', L.frameHalfW, -L.frameHalfD],
        ['br', -L.frameHalfW, -L.frameHalfD]
    ];
    for (const [tag, px, pz] of postCoords) {
        const post = markNamedPart(makeMesh(`gh_post_${tag}`, postGeo, matTimber));
        post.position.set(px, postBotY + postH * 0.5, pz);
        const botBracket = makeMesh(`gh_bracket_bot_${tag}`, bracketGeo, matIron);
        botBracket.position.set(px, L.sillTopY + 0.035, pz);
        const topBracket = makeMesh(`gh_bracket_top_${tag}`, bracketGeo, matIron);
        topBracket.position.set(px, L.eaveY - 0.045, pz);
        animGroup.add(post, botBracket, topBracket);
    }
    postGeo.dispose();
    bracketGeo.dispose();

    const jambH = L.eaveY - L.tileH + 0.01;
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, jambH, 0.085, 0.016, 2, 2.5));
    for (const sx of [-1, 1]) {
        const jamb = markNamedPart(makeMesh(`gh_door_jamb_${sx > 0 ? 'l' : 'r'}`, jambGeo, matTimberDark));
        jamb.position.set(sx * L.doorHalfW, L.tileH + jambH * 0.5 - 0.01, L.frameHalfD);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const eavePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.108, 0.09, L.frameHalfD * 2 + 0.16, 0.018, 2, 2.5));
    for (const sx of [-1, 1]) {
        const ep = markNamedPart(makeMesh(`gh_eave_plate_${sx > 0 ? 'l' : 'r'}`, eavePlateGeo, matTimberDark));
        ep.position.set(sx * L.frameHalfW, L.eaveY + 0.02, 0);
        animGroup.add(ep);
    }
    eavePlateGeo.dispose();

    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox((L.frameHalfW - 0.05) * 2, 0.082, 0.082, 0.016, 2, 2.5));
    for (const [tag, tz] of [['front', L.frameHalfD], ['rear', -L.frameHalfD]]) {
        const tb = markNamedPart(makeMesh(`gh_tie_beam_${tag}`, tieBeamGeo, matTimberDark));
        tb.position.set(0, L.eaveY - 0.005, tz);
        animGroup.add(tb);
    }
    tieBeamGeo.dispose();

    // Side & rear mid-rails + slender glazing muntins
    const midRailY = (L.sillTopY + L.eaveY) * 0.5;
    const sideBayLen = L.frameHalfD - L.postSize * 0.5;
    const sideRailGeo = makeRoundedBox(0.048, 0.048, sideBayLen - 0.02, 0.01, 1, 2.5);
    const muntinH = L.eaveY - L.sillTopY;
    const muntinGeo = makeRoundedBox(0.036, muntinH, 0.036, 0.008, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const bayZ = sz * (L.frameHalfD * 0.5);
            const mr = makeMesh(`gh_mid_rail_${sideTag}_${sz > 0 ? 'f' : 'b'}`, sideRailGeo, matTimber);
            mr.position.set(sx * L.frameHalfW, midRailY, bayZ);
            const vm = makeMesh(`gh_muntin_${sideTag}_${sz > 0 ? 'f' : 'b'}`, muntinGeo, matTimber);
            vm.position.set(sx * L.frameHalfW, L.sillTopY + muntinH * 0.5, bayZ);
            animGroup.add(mr, vm);
        }
    }
    sideRailGeo.dispose();

    const rearRail = makeMesh('gh_mid_rail_rear', makeRoundedBox(L.frameHalfW * 2 - 0.08, 0.048, 0.048, 0.01, 1, 2.5), matTimber);
    rearRail.position.set(0, midRailY, -L.frameHalfD);
    animGroup.add(rearRail);
    for (const rx of [-0.36, 0.36]) {
        const rm = makeMesh(`gh_muntin_rear_${rx > 0 ? 'l' : 'r'}`, muntinGeo, matTimber);
        rm.position.set(rx, L.sillTopY + muntinH * 0.5, -L.frameHalfD);
        animGroup.add(rm);
    }
    muntinGeo.dispose();

    // Rear diagonal cross-braces & exhaust louver frame (back_34 detail)
    makeStrutBetween('gh_rear_brace_l', [L.frameHalfW - 0.04, L.sillTopY + 0.02, -L.frameHalfD], [0.36, midRailY, -L.frameHalfD], 0.022, matTimberDark, { parent: animGroup, embed: 0.02 });
    makeStrutBetween('gh_rear_brace_r', [-L.frameHalfW + 0.04, L.sillTopY + 0.02, -L.frameHalfD], [-0.36, midRailY, -L.frameHalfD], 0.022, matTimberDark, { parent: animGroup, embed: 0.02 });
    const rearLouver = markNamedPart(makeMesh(
        'gh_rear_louver_frame',
        makeRecessedPanel(0.46, 0.32, 0.075, 0.045, 0.04, 0.01, { upAxis: '-z' }),
        matIron
    ));
    rearLouver.position.set(0, (midRailY + L.eaveY) * 0.5, -L.frameHalfD - 0.012);
    animGroup.add(rearLouver);
    for (let lv = 0; lv < 3; lv++) {
        const slat = makeMesh(`gh_rear_louver_slat_${lv + 1}`, makeRoundedBox(0.36, 0.024, 0.045, 0.006, 1, 2.5), matTimberDark);
        slat.position.set(0, (midRailY + L.eaveY) * 0.5 + (lv - 1) * 0.075, -L.frameHalfD - 0.022);
        slat.rotation.x = 0.38;
        animGroup.add(slat);
    }

    // Front doorway diagonal knee-braces
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `gh_door_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.doorHalfW, L.eaveY - 0.28, L.frameHalfD],
            [sx * (L.doorHalfW - 0.20), L.eaveY - 0.02, L.frameHalfD],
            0.022, matTimberDark, { parent: animGroup, embed: 0.02 }
        );
    }

    // Subtle translucent glass accent panes on rear-side bays so frame reads unmistakably as greenhouse
    const sideGlassH = L.eaveY - midRailY - 0.06;
    const sideGlassD = L.frameHalfD - 0.14;
    const sideGlassGeo = makeRoundedBox(0.014, sideGlassH, sideGlassD, 0.003, 1, 2.6);
    for (const sx of [-1, 1]) {
        const gp = makeMesh(`gh_glass_pane_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
        gp.position.set(sx * L.frameHalfW, (midRailY + L.eaveY) * 0.5, -L.frameHalfD * 0.5);
        animGroup.add(gp);
    }
    sideGlassGeo.dispose();

    // 4. Switchable Roof Frame Architecture: Gable Truss vs Curved Hoop Arch
    if (roofStyle === 'gable_truss') {
        const trussZList = [-L.frameHalfD, 0, L.frameHalfD];
        for (let ti = 0; ti < trussZList.length; ti++) {
            const tz = trussZList[ti];
            for (const sx of [-1, 1]) {
                makeStrutBetween(
                    `gh_rafter_${ti}_${sx > 0 ? 'l' : 'r'}`,
                    [sx * (L.frameHalfW + 0.08), L.eaveY - 0.01, tz],
                    [0, L.ridgeY, tz],
                    0.04, matTimber, { parent: animGroup, embed: 0.025 }
                );
            }
            makeStrutBetween(`gh_king_post_${ti}`, [0, L.eaveY, tz], [0, L.ridgeY, tz], 0.032, matTimberDark, { parent: animGroup, embed: 0.025 });
            if (ti === 1) {
                makeStrutBetween('gh_center_collar_tie', [-L.frameHalfW * 0.56, L.eaveY + L.roofRise * 0.42, 0], [L.frameHalfW * 0.56, L.eaveY + L.roofRise * 0.42, 0], 0.028, matTimberDark, { parent: animGroup, embed: 0.025 });
            }
            const gusset = makeMesh(`gh_ridge_gusset_${ti}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.11, 0.064, 0.012, 1, 2.5)), matIron);
            gusset.position.set(0, L.ridgeY - 0.06, tz);
            animGroup.add(gusset);
        }

        const ridgeBeam = markNamedPart(makeMesh(
            'gh_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, L.frameHalfD * 2 + 0.18, 0.018, 2, 2.5)),
            matTimberDark
        ));
        ridgeBeam.position.set(0, L.ridgeY + 0.02, 0);
        animGroup.add(ridgeBeam);

        const roofSlopeAng = Math.atan2(L.roofRise, L.frameHalfW);
        const purlinGeo = makeRoundedBox(0.052, 0.052, L.frameHalfD * 2 + 0.14, 0.01, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const frac of [0.36, 0.72]) {
                const px = sx * L.frameHalfW * frac;
                const py = L.eaveY + L.roofRise * (1 - frac) + 0.03;
                const purlin = makeMesh(`gh_purlin_${sx > 0 ? 'l' : 'r'}_${Math.round(frac * 10)}`, purlinGeo, matTimber);
                purlin.position.set(px, py, 0);
                purlin.rotation.z = -sx * roofSlopeAng;
                animGroup.add(purlin);
            }
        }
        purlinGeo.dispose();

        // Hinged roof ridge vent frame tilted open on right slope (top_down focal detail)
        const ventFrame = markNamedPart(makeMesh(
            'gh_roof_vent_frame',
            makeRecessedPanel(0.42, 0.045, 0.66, 0.048, 0.026, 0.008, { upAxis: '+y' }),
            matTimberDark
        ));
        ventFrame.position.set(0.24, L.ridgeY - 0.06, 0);
        ventFrame.rotation.z = -(roofSlopeAng - 0.24);
        const ventGlass = makeMesh('gh_roof_vent_glass', makeRoundedBox(0.30, 0.014, 0.54, 0.003, 1, 2.6), matGlass, false);
        ventGlass.position.set(0.24, L.ridgeY - 0.06, 0);
        ventGlass.rotation.z = -(roofSlopeAng - 0.24);
        animGroup.add(ventFrame, ventGlass);
        for (const dz of [-0.24, 0.24]) {
            makeStrutBetween(`gh_vent_stay_${dz > 0 ? 'f' : 'b'}`, [0.38, L.eaveY + L.roofRise * 0.52, dz], [0.40, L.ridgeY - 0.14, dz], 0.011, matIron, { parent: animGroup, embed: 0.015 });
        }
    } else {
        // Curved Hoop-House Arch Ribs + Longitudinal Purlins + Overhead Shade Slats
        const hoopZList = [-L.frameHalfD, -0.26, 0.26, L.frameHalfD];
        for (let hi = 0; hi < hoopZList.length; hi++) {
            const hz = hoopZList[hi];
            const archPts = [];
            const steps = 12;
            for (let k = 0; k <= steps; k++) {
                const ang = Math.PI * (k / steps);
                const ax = Math.cos(ang) * L.frameHalfW;
                const ay = L.eaveY - 0.01 + Math.sin(ang) * L.roofRise;
                archPts.push([ax, ay, hz]);
            }
            const hoopGeo = makeTaperedTube(archPts, 0.038, 22, 10, { profile: 'round', capEnds: true });
            const hoop = markNamedPart(makeMesh(`gh_hoop_rib_${hi + 1}`, hoopGeo, matIron));
            animGroup.add(hoop);
        }

        const spineBeam = markNamedPart(makeMesh(
            'gh_hoop_ridge_spine',
            bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.072, L.frameHalfD * 2 + 0.14, 0.016, 2, 2.5)),
            matTimberDark
        ));
        spineBeam.position.set(0, L.ridgeY + 0.015, 0);
        animGroup.add(spineBeam);

        const purlinAngles = [0.62, 1.12, Math.PI - 1.12, Math.PI - 0.62];
        const hoopPurlinGeo = makeRoundedBox(0.042, 0.042, L.frameHalfD * 2 + 0.12, 0.01, 1, 2.5);
        for (let pi = 0; pi < purlinAngles.length; pi++) {
            const a = purlinAngles[pi];
            const hp = makeMesh(`gh_hoop_purlin_${pi + 1}`, hoopPurlinGeo, matTimber);
            hp.position.set(Math.cos(a) * (L.frameHalfW + 0.025), L.eaveY + Math.sin(a) * (L.roofRise + 0.025), 0);
            hp.rotation.z = a - Math.PI * 0.5;
            animGroup.add(hp);
        }
        hoopPurlinGeo.dispose();

        // Top crown timber shade slats for top-down silhouette rhythm
        const slatGeo = makeRoundedBox(0.58, 0.024, 0.07, 0.006, 1, 2.5);
        for (let si = 0; si < 7; si++) {
            const sz = -0.66 + si * 0.22;
            const slat = makeMesh(`gh_hoop_shade_slat_${si + 1}`, slatGeo, matTimber);
            slat.position.set(0, L.ridgeY + 0.056, sz);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }

    // 5. Front Gable Botanical Header Board + 512px Canvas Decal
    const headerBoard = markNamedPart(makeMesh(
        'gh_header_sign_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.22, 0.056, 0.014, 2, 2.5)),
        matTimber
    ));
    headerBoard.position.set(0, L.eaveY + 0.11, L.frameHalfD + 0.036);
    animGroup.add(headerBoard);

    const signDecalMat = makeCanvasDecal('mat_gh_botanical_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.timberDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6C26E';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#7ED96E';
        ctx2d.beginPath();
        ctx2d.ellipse(90, h * 0.5, 34, 18, -0.55, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.ellipse(w - 90, h * 0.5, 34, 18, 0.55, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GREENHOUSE', w * 0.5, h * 0.52, w - 220);
    }, { width: 512, height: 192, roughness: 0.44, metalness: 0.08 });
    mountSurfaceDecal('gh_header_sign_decal', headerBoard, signDecalMat, [0.60, 0.18], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // 6. Hanging Brass Grow-Lantern (Localized Night Emissive Focal Accent)
    const lanternTopY = L.ridgeY - 0.06;
    const lanternY = L.eaveY - 0.12;
    const lanternZ = 0.34;
    makeStrutBetween('gh_lantern_chain', [0, lanternTopY, lanternZ], [0, lanternY + 0.10, lanternZ], 0.011, matIron, { parent: animGroup, embed: 0.018 });
    const lanternCap = makeMesh('gh_lantern_cap', makeLatheProfile([[0, 0], [0.095, 0], [0.065, 0.05], [0.025, 0.075], [0, 0.08]], 12), matBrass);
    lanternCap.position.set(0, lanternY + 0.045, lanternZ);
    const lanternCore = markNamedPart(makeMesh('gh_lantern_core', makeRoundedBox(0.11, 0.14, 0.11, 0.025, 2, 2.3), matGlow, false));
    lanternCore.position.set(0, lanternY - 0.02, lanternZ);
    const lanternBase = makeMesh('gh_lantern_base', makeRoundedBox(0.13, 0.032, 0.13, 0.01, 1, 2.5), matBrass);
    lanternBase.position.set(0, lanternY - 0.095, lanternZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // 7. Interior Raised Planter Beds, Seedlings, Potting Corner & Asymmetric Farm Accents
    if (hasBedsAndFixtures) {
        const bedSpecs = [
            { tag: 'l', x: 0.47, z: -0.04, len: 1.16, sprouts: 4 },
            { tag: 'r', x: -0.47, z: -0.18, len: 0.88, sprouts: 3 }
        ];
        const sproutGeo = makeSmoothBlob(0.11, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.15 });
        const budGeo = makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.08 });

        for (const b of bedSpecs) {
            const boxH = 0.25;
            const bedFrame = markNamedPart(makeMesh(
                `gh_planter_bed_${b.tag}`,
                makeRecessedPanel(0.38, boxH, b.len, 0.042, 0.08, 0.014, { upAxis: '+y' }),
                matTimber
            ));
            bedFrame.position.set(b.x, L.tileH + boxH * 0.5 - 0.015, b.z);
            const bedSoil = makeMesh(
                `gh_planter_soil_${b.tag}`,
                makeRoundedBox(0.28, 0.08, b.len - 0.10, 0.015, 1, 2.4),
                matSoil
            );
            bedSoil.position.set(b.x, L.tileH + boxH - 0.055, b.z);
            animGroup.add(bedFrame, bedSoil);

            for (let si = 0; si < b.sprouts; si++) {
                const sz = b.z - (b.len * 0.36) + (si / Math.max(1, b.sprouts - 1)) * (b.len * 0.72);
                const sp = makeMesh(`gh_sprout_${b.tag}_${si + 1}`, sproutGeo, matFoliage);
                sp.position.set(b.x + (rand() - 0.5) * 0.05, L.tileH + boxH + 0.045, sz);
                sp.rotation.y = rand() * Math.PI * 2;
                animGroup.add(sp);
                if (si % 2 === 0) {
                    const bud = makeMesh(`gh_produce_bud_${b.tag}_${si + 1}`, budGeo, matTerracotta);
                    bud.position.set(b.x + 0.04, L.tileH + boxH + 0.095, sz + 0.03);
                    animGroup.add(bud);
                }
            }
        }
        sproutGeo.dispose();
        budGeo.dispose();

        // Front-right interior potting shelf + twin terracotta pots (Hero Asymmetry #1)
        const benchX = -0.49, benchZ = 0.48;
        const benchTop = markNamedPart(makeMesh('gh_potting_bench', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.05, 0.34, 0.012, 2, 2.5)), matTimberDark));
        benchTop.position.set(benchX, L.tileH + 0.40, benchZ);
        animGroup.add(benchTop);
        const legGeo = makeRoundedBox(0.042, 0.40, 0.042, 0.008, 1, 2.5);
        for (const lx of [-0.13, 0.13]) {
            for (const lz of [-0.12, 0.12]) {
                const leg = makeMesh(`gh_bench_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, legGeo, matTimber);
                leg.position.set(benchX + lx, L.tileH + 0.19, benchZ + lz);
                animGroup.add(leg);
            }
        }
        legGeo.dispose();

        const potProfile = [[0, 0], [0.055, 0], [0.072, 0.11], [0.078, 0.115], [0.078, 0.14], [0.062, 0.14], [0.054, 0.11], [0, 0.11]];
        const potGeo = makeLatheProfile(potProfile, 14);
        for (const [pi, px, pz, sc] of [[1, benchX - 0.06, benchZ - 0.04, 1.0], [2, benchX + 0.07, benchZ + 0.05, 0.82]]) {
            const pot = makeMesh(`gh_terracotta_pot_${pi}`, potGeo, matTerracotta);
            pot.position.set(px, L.tileH + 0.42, pz);
            pot.scale.set(sc, sc, sc);
            animGroup.add(pot);
        }
        potGeo.dispose();

        // Exterior side rainwater barrel tucked neatly within ±0.92m footprint (Hero Asymmetry #2)
        const barrelX = 0.84, barrelZ = 0.44;
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.115, 0], [0.138, 0.14], [0.142, 0.24], [0.125, 0.38], [0.118, 0.39], [0, 0.39]
        ], 16);
        const barrel = markNamedPart(makeMesh('gh_rain_barrel', barrelGeo, matTimberDark));
        barrel.position.set(barrelX - 0.08, L.tileH - 0.01, barrelZ);
        animGroup.add(barrel);
        for (const hy of [0.11, 0.29]) {
            const hoop = makeMesh(`gh_barrel_hoop_${Math.round(hy * 100)}`, makeLatheProfile([[0.134, 0], [0.146, 0], [0.146, 0.024], [0.134, 0.024], [0.134, 0]], 16), matIron);
            hoop.position.set(barrelX - 0.08, L.tileH + hy, barrelZ);
            animGroup.add(hoop);
        }
        const tapSpout = makeMesh('gh_barrel_tap', makeRoundedBox(0.06, 0.028, 0.028, 0.006, 1, 2.5), matBrass);
        tapSpout.position.set(barrelX - 0.08, L.tileH + 0.12, barrelZ + 0.145);
        animGroup.add(tapSpout);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.tileH, 0.90], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeY + 0.08, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.tileH + 0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_gh_ground_tile', type: 'box', parentNode: animGroup,
        center: [0, L.tileH * 0.5, 0], halfExtents: [1.0, L.tileH * 0.5, 1.0], layer: 'terrain'
    });
    addCollider({
        name: 'col_gh_frame_body', type: 'box', parentNode: animGroup,
        center: [0, L.tileH + L.eaveHeight * 0.5, 0], halfExtents: [0.84, L.eaveHeight * 0.5, 0.84], layer: 'architecture'
    });
    addCollider({
        name: 'col_gh_roof_envelope', type: 'box', parentNode: animGroup,
        center: [0, L.eaveY + L.roofRise * 0.5, 0], halfExtents: [0.84, L.roofRise * 0.5, 0.86], layer: 'architecture'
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