// Asset: isometric_castle_wall_tile | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Seamless Isometric Castle Rampart
export const meta = {
    id: 'isometric_castle_wall_tile',
    name: 'Isometric Castle Wall Tile',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'walkable_rampart', 'isometric_tile'],
    sceneTags: ['isometric', 'castle', 'wall', 'tile', 'medieval', 'battlement', 'modular', 'fortress'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_limestone', options: ['royal_limestone', 'obsidian_fortress', 'mossy_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement', options: ['battlement', 'machicolation', 'roofed_hoarding'] },
        hasBannerAndSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Battlement Wall',
            values: { colorway: 'royal_limestone', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement', hasBannerAndSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Rampart',
            values: { colorway: 'royal_limestone', accentColor: '', wallHeight: 2.6, topTrimStyle: 'battlement', hasBannerAndSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Machicolated Keep',
            values: { colorway: 'royal_limestone', accentColor: '#D4A24C', wallHeight: 3.4, topTrimStyle: 'machicolation', hasBannerAndSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Night Watch',
            values: { colorway: 'obsidian_fortress', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'machicolation', hasBannerAndSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Roofed Hoarding',
            values: { colorway: 'mossy_citadel', accentColor: '#3B8C5A', wallHeight: 3.2, topTrimStyle: 'roofed_hoarding', hasBannerAndSconces: false, nightMode: false }
        }
    },
    relatedAssets: [
        'isometric_castle_corner_tower',
        'isometric_castle_gatehouse_tile',
        'isometric_castle_stair_rampart',
        'isometric_castle_bridge_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSubdividedSheet, makeFlaredRoof, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_limestone', 'obsidian_fortress', 'mossy_citadel'], 'royal_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['battlement', 'machicolation', 'roofed_hoarding'], 'battlement');
    const hasBannerAndSconces = options.hasBannerAndSconces !== undefined ? Boolean(options.hasBannerAndSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasBannerAndSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_limestone: {
            stone: '#9AA1AA', trim: '#7A828E', darkStone: '#4B525D', wood: '#8B5E36',
            roof: '#5B4031', cloth: '#C93B4B', iron: '#383F49', brass: '#D4A24C', flame: '#FF9E2C'
        },
        obsidian_fortress: {
            stone: '#4E5460', trim: '#393E48', darkStone: '#252931', wood: '#593B26',
            roof: '#343844', cloth: '#2F6FD6', iron: '#2C313A', brass: '#C79B4B', flame: '#FF9E2C'
        },
        mossy_citadel: {
            stone: '#778279', trim: '#59645B', darkStone: '#3B443E', wood: '#6E4B2E',
            roof: '#495A42', cloth: '#3B8C5A', iron: '#353B42', brass: '#C9A458', flame: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_limestone;
    const flameHex = resolveHex(accentColor, pal.flame);
    const bannerHex = resolveHex(accentColor, pal.cloth);

    const isMach = topTrimStyle === 'machicolation';
    const isHoard = topTrimStyle === 'roofed_hoarding';
    const merlonH = isHoard ? 0.92 : 0.44;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.46,
        plinthH: 0.44,
        stringH: 0.14,
        deckY: wallHeight - 0.56,
        breastH: 0.34,
        merlonH,
        walkwayD: 0.62,
        walkwayThick: 0.10,
        buttressW: 0.26,
        buttressD: 0.14,
        buttressX: 0.78,
        aoMaxY: wallHeight + merlonH
    });

    const matStone = makeMat('mat_castle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone',
        aoYRange: [0, L.aoMaxY], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_castle_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'stone',
        aoYRange: [0, L.aoMaxY], weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_castle_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.aoMaxY]
    });
    const matWood = makeMat('mat_castle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matRoof = makeMat('mat_castle_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.76, metalness: 0.04, microKind: 'roof_tiles'
    });
    const matCloth = makeMat('mat_castle_cloth', 'cloth_accent', {
        color: bannerHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_castle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_castle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_castle_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBannerDecal = makeCanvasDecal('decal_castle_banner', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: bannerHex, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: true
        });
    }, { size: 512, roughness: 0.72, metalness: 0.06, transparent: true });

    const matShieldDecal = makeCanvasDecal('decal_castle_shield', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: bannerHex, transparentBg: true
        });
    }, { size: 256, roughness: 0.45, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_limestone;
        const f = rHex(applied.accentColor, p.flame);
        const b = rHex(applied.accentColor, p.cloth);
        if (matByName.mat_castle_stone) matByName.mat_castle_stone.color.set(p.stone);
        if (matByName.mat_castle_trim) matByName.mat_castle_trim.color.set(p.trim);
        if (matByName.mat_castle_dark_stone) matByName.mat_castle_dark_stone.color.set(p.darkStone);
        if (matByName.mat_castle_wood) matByName.mat_castle_wood.color.set(p.wood);
        if (matByName.mat_castle_roof) matByName.mat_castle_roof.color.set(p.roof);
        if (matByName.mat_castle_cloth) matByName.mat_castle_cloth.color.set(b);
        if (matByName.mat_castle_iron) matByName.mat_castle_iron.color.set(p.iron);
        if (matByName.mat_castle_brass) matByName.mat_castle_brass.color.set(p.brass);
        if (matByName.mat_castle_flame) {
            matByName.mat_castle_flame.color.set(f);
            setDayEmissive(matByName.mat_castle_flame, f, 0.30);
            setNightEmissive(matByName.mat_castle_flame, f, 1.55);
        }
    });

    // ---- Tier 1: Seamless 2.000m Base Plinth & Isometric Ground Apron ----
    const plinth = markNamedPart(makeMesh(
        'wall_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD + 0.08, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const batterGeo = makeBeveledExtrude(
        [[0, 0], [0.06, 0], [0, 0.08]],
        L.wallW - 0.012, 0.008, { axis: 'x', cornerRadius: 0.006 }
    );
    const batterFront = makeMesh('plinth_batter_front', batterGeo, matTrim);
    batterFront.position.set(0, L.plinthH, L.wallD * 0.5 + 0.01);
    const batterBack = makeMesh('plinth_batter_back', batterGeo, matTrim);
    batterBack.rotation.y = Math.PI;
    batterBack.position.set(0, L.plinthH, -L.wallD * 0.5 - 0.01);
    animGroup.add(batterFront, batterBack);
    batterGeo.dispose();

    const apronFront = makeMesh(
        'cobble_apron_front',
        makeRoundedBox(L.wallW, 0.055, 0.24, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matDarkStone
    );
    apronFront.position.set(0, 0.0275, L.wallD * 0.5 + 0.16);
    const apronBack = makeMesh(
        'cobble_apron_back',
        makeRoundedBox(L.wallW, 0.055, 0.42, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matDarkStone
    );
    apronBack.position.set(0, 0.0275, -L.wallD * 0.5 - 0.25);
    animGroup.add(apronFront, apronBack);

    const cobbleSpecs = [
        [-0.58, 0.058, L.wallD * 0.5 + 0.15, 0.22, 0.11],
        [0.44, 0.058, L.wallD * 0.5 + 0.17, 0.26, 0.10],
        [-0.36, 0.058, -L.wallD * 0.5 - 0.22, 0.24, 0.13],
        [0.52, 0.058, -L.wallD * 0.5 - 0.26, 0.22, 0.12]
    ];
    for (let i = 0; i < cobbleSpecs.length; i++) {
        const [cx, cy, cz, cw, cd] = cobbleSpecs[i];
        const stone = makeMesh(`cobble_relief_${i + 1}`, makeRoundedBox(cw, 0.026, cd, 0.008, 1, 2.3), matTrim);
        stone.position.set(cx, cy, cz);
        stone.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(stone);
    }

    // ---- Tier 2: Main Ashlar Wall Shaft, Buttresses & Arrow-Slit Embrasure ----
    const shaftBotY = L.plinthH;
    const shaftTopY = L.deckY - L.stringH;
    const shaftH = shaftTopY - shaftBotY;

    const wallCore = markNamedPart(makeMesh(
        'wall_core_main',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matStone
    ));
    wallCore.position.set(0, shaftBotY + shaftH * 0.5, 0);
    animGroup.add(wallCore);

    const buttressH = shaftH * 0.86;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW, buttressH, L.buttressD, 0.014, 2, 2.4));
    const buttressCapGeo = makeBeveledExtrude(
        [[0, 0], [L.buttressD + 0.02, 0], [0, 0.11]],
        L.buttressW + 0.02, 0.008, { axis: 'x', cornerRadius: 0.008 }
    );
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`wall_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(sgn * L.buttressX, shaftBotY + buttressH * 0.5, L.wallD * 0.5 + L.buttressD * 0.5 - 0.016);
        animGroup.add(buttress);

        const bCap = makeMesh(`wall_buttress_cap_${tag}`, buttressCapGeo, matTrim);
        bCap.position.set(sgn * L.buttressX, shaftBotY + buttressH, L.wallD * 0.5 - 0.016);
        animGroup.add(bCap);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    const embrasureY = shaftBotY + shaftH * 0.50;
    const embrasureRecess = markNamedPart(makeMesh(
        'arrow_slit_recess',
        makeRecessedPanel(0.40, 0.92, 0.08, 0.085, 0.058, 0.010, { face: '+z' }),
        matTrim
    ));
    embrasureRecess.position.set(0, embrasureY, L.wallD * 0.5 + 0.026);
    animGroup.add(embrasureRecess);

    const slitVoidV = makeMesh('arrow_slit_void_v', makeRoundedBox(0.08, 0.66, 0.018, 0.004, 1, 2.4), matDarkStone);
    slitVoidV.position.set(0, embrasureY, L.wallD * 0.5 + 0.018);
    const slitVoidH = makeMesh('arrow_slit_void_h', makeRoundedBox(0.20, 0.08, 0.020, 0.004, 1, 2.4), matDarkStone);
    slitVoidH.position.set(0, embrasureY + 0.08, L.wallD * 0.5 + 0.020);
    animGroup.add(slitVoidV, slitVoidH);

    const embrasureSill = makeMesh('embrasure_sill', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.068, 0.11, 0.010, 1, 2.5)), matTrim);
    embrasureSill.position.set(0, embrasureY - 0.49, L.wallD * 0.5 + 0.036);
    const embrasureLintel = makeMesh('embrasure_lintel', bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.082, 0.11, 0.010, 1, 2.5)), matTrim);
    embrasureLintel.position.set(0, embrasureY + 0.49, L.wallD * 0.5 + 0.036);
    animGroup.add(embrasureSill, embrasureLintel);

    const ashlarSpecs = [
        [-0.44, shaftBotY + shaftH * 0.24, L.wallD * 0.5 + 0.009, 0.26, 0.14],
        [0.44, shaftBotY + shaftH * 0.34, L.wallD * 0.5 + 0.009, 0.24, 0.13],
        [-0.42, shaftBotY + shaftH * 0.72, L.wallD * 0.5 + 0.009, 0.25, 0.14],
        [0.42, shaftBotY + shaftH * 0.78, L.wallD * 0.5 + 0.009, 0.22, 0.12],
        [-0.56, shaftBotY + shaftH * 0.30, -L.wallD * 0.5 - 0.009, 0.28, 0.14],
        [0.14, shaftBotY + shaftH * 0.48, -L.wallD * 0.5 - 0.009, 0.26, 0.15],
        [0.62, shaftBotY + shaftH * 0.26, -L.wallD * 0.5 - 0.009, 0.24, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.007, 1, 2.4), matTrim);
        block.position.set(ax, ay, az);
        animGroup.add(block);
    }

    // ---- Back-3/4 Rampart Walkway Deck, Corbels & Oak Braces ----
    const deckCenterZ = -L.wallD * 0.5 - L.walkwayD * 0.5;
    const walkwayDeck = markNamedPart(makeMesh(
        'walkway_deck_planks',
        makeRoundedBox(L.wallW, L.walkwayThick, L.walkwayD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWood
    ));
    walkwayDeck.position.set(0, L.deckY - L.walkwayThick * 0.5, deckCenterZ);
    animGroup.add(walkwayDeck);

    const walkwayCurb = makeMesh(
        'walkway_rear_curb',
        makeRoundedBox(L.wallW, 0.11, 0.09, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    );
    walkwayCurb.position.set(0, L.deckY + 0.055, -L.wallD * 0.5 - L.walkwayD + 0.045);
    animGroup.add(walkwayCurb);

    const underBeam = makeMesh(
        'walkway_edge_beam',
        makeRoundedBox(L.wallW, 0.10, 0.09, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWood
    );
    underBeam.position.set(0, L.deckY - L.walkwayThick - 0.05, -L.wallD * 0.5 - L.walkwayD + 0.07);
    animGroup.add(underBeam);

    const rearCorbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.22, 0], [0.22, 0.12], [0.10, 0.24], [0, 0.24]],
        0.14, 0.008, { axis: 'x', cornerRadius: 0.008 }
    ));
    for (const [ci, cx] of [-0.72, 0.0, 0.72].entries()) {
        const corbel = makeMesh(`rear_corbel_${ci + 1}`, rearCorbelGeo, matTrim);
        corbel.rotation.y = Math.PI;
        corbel.position.set(cx, L.deckY - L.walkwayThick - 0.24, -L.wallD * 0.5 + 0.015);
        animGroup.add(corbel);
    }
    rearCorbelGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `walkway_brace_${tag}`,
            [sgn * 0.68, L.deckY - 0.68, -L.wallD * 0.5 + 0.02],
            [sgn * 0.68, L.deckY - L.walkwayThick - 0.04, -L.wallD * 0.5 - L.walkwayD + 0.09],
            [0.045, 0.045], matWood, { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
    }

    // ---- Tier 3: Continuous Stringcourse & Parametric Crown (topTrimStyle) ----
    const stringcourse = markNamedPart(makeMesh(
        'wall_stringcourse',
        makeRoundedBox(L.wallW, L.stringH, L.wallD + 0.10, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    stringcourse.position.set(0, L.deckY - L.stringH * 0.5, 0);
    animGroup.add(stringcourse);

    const parapetZ = isMach ? 0.11 : 0.06;
    const parapetD = 0.28;
    const breastwork = markNamedPart(makeMesh(
        'parapet_breastwork',
        makeRoundedBox(L.wallW, L.breastH, parapetD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    breastwork.position.set(0, L.deckY + L.breastH * 0.5, parapetZ);
    animGroup.add(breastwork);

    if (isMach) {
        const machCorbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0], [0.16, 0], [0.22, 0.24], [0, 0.24]],
            0.13, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        for (const [mi, mx] of [-0.76, -0.26, 0.26, 0.76].entries()) {
            const mc = makeMesh(`mach_corbel_${mi + 1}`, machCorbelGeo, matTrim);
            mc.position.set(mx, L.deckY - L.stringH - 0.22, L.wallD * 0.5 - 0.02);
            animGroup.add(mc);
        }
        machCorbelGeo.dispose();

        const machApron = makeMesh(
            'mach_gallery_apron',
            makeRoundedBox(1.98, 0.12, 0.14, 0.010, 1, 2.5),
            matTrim
        );
        machApron.position.set(0, L.deckY - 0.02, L.wallD * 0.5 + 0.11);
        animGroup.add(machApron);
    }

    if (!isHoard) {
        const merlonPositions = [-0.72, 0.0, 0.72];
        const merlonW = 0.44;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH, parapetD + 0.02, 0.014, 2, 2.4));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.04, 0.075, parapetD + 0.07, 0.012, 1, 2.5));
        for (let i = 0; i < merlonPositions.length; i++) {
            const mx = merlonPositions[i];
            const merlon = markNamedPart(makeMesh(`parapet_merlon_${i + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.deckY + L.breastH + L.merlonH * 0.5, parapetZ);
            animGroup.add(merlon);

            const cap = makeMesh(`parapet_merlon_cap_${i + 1}`, capGeo, matTrim);
            cap.position.set(mx, L.deckY + L.breastH + L.merlonH + 0.0375, parapetZ);
            animGroup.add(cap);
        }
        merlonGeo.dispose();
        capGeo.dispose();

        const crenelSillGeo = makeRoundedBox(0.28, 0.055, parapetD + 0.05, 0.008, 1, 2.5);
        for (const [ci, cx] of [-0.36, 0.36].entries()) {
            const sill = makeMesh(`parapet_crenel_sill_${ci + 1}`, crenelSillGeo, matTrim);
            sill.position.set(cx, L.deckY + L.breastH + 0.0275, parapetZ);
            animGroup.add(sill);
        }
        crenelSillGeo.dispose();
    } else {
        const postH = 0.78;
        const postGeo = makeRoundedBox(0.10, postH, 0.10, 0.010, 1, 2.5);
        for (const [pi, px] of [-0.82, 0.0, 0.82].entries()) {
            const postF = makeMesh(`hoarding_post_f_${pi + 1}`, postGeo, matWood);
            postF.position.set(px, L.deckY + L.breastH + postH * 0.5, parapetZ);
            const postB = makeMesh(`hoarding_post_b_${pi + 1}`, postGeo, matWood);
            postB.position.set(px, L.deckY + postH * 0.5 + 0.12, -L.wallD * 0.5 - L.walkwayD + 0.09);
            animGroup.add(postF, postB);
        }
        postGeo.dispose();

        const hoardShutter = markNamedPart(makeMesh(
            'hoarding_timber_shutter',
            makeRoundedBox(1.94, 0.42, 0.08, 0.010, 1, 2.5),
            matWood
        ));
        hoardShutter.position.set(0, L.deckY + L.breastH + 0.24, parapetZ + 0.14);
        animGroup.add(hoardShutter);

        const roofCenterZ = (parapetZ + (-L.wallD * 0.5 - L.walkwayD + 0.09)) * 0.5 + 0.08;
        const hoardingRoof = markNamedPart(makeMesh(
            'hoarding_flared_roof',
            makeFlaredRoof(1.96, 0.42, 1.18, 0.06, 0.04, { ridgeAxis: 'x' }),
            matRoof
        ));
        hoardingRoof.position.set(0, L.deckY + L.breastH + postH - 0.06, roofCenterZ);
        animGroup.add(hoardingRoof);

        const ridgeBeam = makeMesh(
            'hoarding_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.09, 0.10, 0.012, 1, 2.5)),
            matWood
        );
        ridgeBeam.position.set(0, L.deckY + L.breastH + postH + 0.36, roofCenterZ);
        animGroup.add(ridgeBeam);
    }

    // ---- Optional Hero Details: Asymmetric Heraldic Banner, Shield Plaque & Twin Sconces ----
    if (hasBannerAndSconces) {
        const bannerX = -0.43;
        const bannerTopY = shaftTopY - 0.08;
        const bannerZ = L.wallD * 0.5 + 0.058;

        const rRod = 0.016;
        const rodGeo = new THREE.CylinderGeometry(rRod, rRod, 0.42, 8);
        const bannerRod = makeMesh('banner_crossbar', rodGeo, matIron);
        bannerRod.rotation.z = Math.PI * 0.5;
        bannerRod.position.set(bannerX, bannerTopY, bannerZ);
        animGroup.add(bannerRod);
        rodGeo.dispose();

        const rFinial = 0.026;
        const finialGeo = new THREE.SphereGeometry(rFinial, 8, 6);
        for (const sgn of [-1, 1]) {
            const finial = makeMesh(`banner_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            finial.position.set(bannerX + sgn * 0.22, bannerTopY, bannerZ);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        makeStrutBetween(
            'banner_wall_arm',
            [bannerX, bannerTopY, L.wallD * 0.5 - 0.02],
            [bannerX, bannerTopY, bannerZ],
            [0.016, 0.016], matIron, { embed: 0.01, radialSeg: 6, parent: animGroup }
        );

        const bannerH = 0.78;
        const bannerGeo = makeSubdividedSheet(0.32, bannerH, 0.016, {
            segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.022, pleatAmp: 0.008, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('heraldic_banner_cloth', bannerGeo, matCloth));
        bannerMesh.position.set(bannerX, bannerTopY - 0.015, bannerZ);
        animGroup.add(bannerMesh);

        mountSurfaceDecal('banner_heraldry_decal', bannerMesh, matBannerDecal, [0.22, 0.40], {
            face: '+z', surfaceOffset: 0.006, offsetUV: [0, 0.06], conformToSurface: 'auto', parent: animGroup
        });

        const shieldX = 0.44;
        const shieldY = shaftBotY + shaftH * 0.62;
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.14, 0.16], [0.14, 0.16], [0.13, -0.02], [0.0, -0.18], [-0.13, -0.02]],
            0.036, 0.010, { axis: 'z', cornerRadius: 0.016 }
        ));
        const shieldMesh = markNamedPart(makeMesh('heraldic_wall_shield', shieldGeo, matBrass));
        shieldMesh.position.set(shieldX, shieldY, L.wallD * 0.5 + 0.020);
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        mountSurfaceDecal('shield_crest_decal', shieldMesh, matShieldDecal, [0.20, 0.24], {
            face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
        });

        const sconceY = shaftBotY + shaftH * 0.66;
        const sconceZ = L.wallD * 0.5 + L.buttressD + 0.06;
        const bowlGeo = new THREE.CylinderGeometry(0.068, 0.038, 0.085, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.buttressX;
            const plate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.08, 0.18, 0.024, 0.008, 1, 2.5), matIron);
            plate.position.set(sx, sconceY - 0.02, L.wallD * 0.5 + L.buttressD - 0.01);
            animGroup.add(plate);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, sconceY - 0.05, L.wallD * 0.5 + L.buttressD - 0.02],
                [sx, sconceY + 0.02, sconceZ],
                [0.016, 0.014], matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
            );

            const bowl = makeMesh(`sconce_brazier_${tag}`, bowlGeo, matIron);
            bowl.position.set(sx, sconceY + 0.055, sconceZ);
            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(sx, sconceY + 0.145, sconceZ);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(bowl, flame);
        }
        bowlGeo.dispose();
        flameGeo.dispose();
    }

    // ---- Sockets & Analytical Physics Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.deckY - 0.36, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.deckY, deckCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.wallH + L.merlonH) * 0.5, 0],
        halfExtents: [L.wallW * 0.5, (L.wallH + L.merlonH) * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_walkway_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY - L.walkwayThick * 0.5, deckCenterZ],
        halfExtents: [L.wallW * 0.5, L.walkwayThick * 0.5 + 0.04, L.walkwayD * 0.5],
        layer: 'architecture'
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