// Asset: desert_market_stall | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center
// Miniature vinyl_chibi bazaar stall with tapered adobe wall, draped canopy, spice counter & brass lantern.

export const meta = {
    id: 'desert_market_stall',
    name: 'Desert Market Stall',
    pack: 'arabian_bazaar',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['market', 'stall', 'bazaar', 'desert', 'arabian', 'shop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saffron_indigo', options: ['saffron_indigo', 'terracotta_teal', 'crimson_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.2, step: 0.3 },
        awningStyle: { type: 'select', group: 'structure', default: 'striped_canopy', options: ['striped_canopy', 'arched_pergola'] },
        hasSpiceDisplayAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Saffron Indigo Bazaar',
            values: { colorway: 'saffron_indigo', accentColor: '', stallWidth: 3.6, awningStyle: 'striped_canopy', hasSpiceDisplayAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Oasis Kiosk',
            values: { colorway: 'terracotta_teal', accentColor: '', stallWidth: 3.0, awningStyle: 'striped_canopy', hasSpiceDisplayAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Pergola Emporium',
            values: { colorway: 'crimson_gold', accentColor: '', stallWidth: 4.2, awningStyle: 'arched_pergola', hasSpiceDisplayAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Night Souk',
            values: { colorway: 'saffron_indigo', accentColor: '#FF9E2C', stallWidth: 3.6, awningStyle: 'arched_pergola', hasSpiceDisplayAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Open Spice Canopy',
            values: { colorway: 'terracotta_teal', accentColor: '#FFBE42', stallWidth: 3.9, awningStyle: 'striped_canopy', hasSpiceDisplayAndLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arabian_spice_cart', 'desert_oasis_well', 'bazaar_carpet_merchant', 'sandstone_arch_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saffron_indigo', 'terracotta_teal', 'crimson_gold'], 'saffron_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallWidth = clamp(options.stallWidth, 3.0, 4.2, 3.6);
    const awningStyle = pick(options.awningStyle, ['striped_canopy', 'arched_pergola'], 'striped_canopy');
    const hasSpiceDisplayAndLantern = options.hasSpiceDisplayAndLantern !== undefined ? Boolean(options.hasSpiceDisplayAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallWidth, awningStyle, hasSpiceDisplayAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        saffron_indigo: {
            sand: '#DFC08D', adobe: '#E9CFA0', timber: '#7A4B2A',
            clothA: '#D97B29', clothB: '#284B7A', trimCloth: '#F5E6C8',
            terracotta: '#B95A38', brass: '#D4A24C', glow: '#FF9E2C'
        },
        terracotta_teal: {
            sand: '#D9B987', adobe: '#E6CAA0', timber: '#6D4226',
            clothA: '#1F7A7A', clothB: '#C75233', trimCloth: '#F6E9D2',
            terracotta: '#A84E32', brass: '#CFA049', glow: '#FFBE42'
        },
        crimson_gold: {
            sand: '#E2C391', adobe: '#EDD6AE', timber: '#5D351E',
            clothA: '#A92B3A', clothB: '#E0A63A', trimCloth: '#FFF2D6',
            terracotta: '#B55336', brass: '#DDB052', glow: '#FFA834'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saffron_indigo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH1 = 0.16 * S;
    const plinthH2 = 0.08 * S;
    const plinthTotalH = plinthH1 + plinthH2;
    const stallW = stallWidth * S;
    const stallD = 2.15 * S;
    const postHFront = 2.08 * S;
    const postHRear = 2.46 * S;
    const roofSlope = Math.atan2(postHRear - postHFront, stallD);
    const counterW = stallW * 0.72;
    const counterH = 0.86 * S;
    const counterD = 0.68 * S;
    const counterX = -0.14 * S;
    const counterZ = stallD * 0.24;

    const L = strictLayout({
        S,
        plinthW: stallW + 0.96 * S,
        plinthD: stallD + 1.05 * S,
        plinthH1,
        plinthH2,
        plinthTotalH,
        stallW,
        stallD,
        postHFront,
        postHRear,
        postThick: 0.15 * S,
        roofSlope,
        roofMidY: plinthTotalH + (postHFront + postHRear) * 0.5 + 0.14 * S,
        roofTopY: plinthTotalH + postHRear + (awningStyle === 'arched_pergola' ? 0.56 * S : 0.24 * S),
        backWallH: 1.52 * S,
        backWallD: 0.28 * S,
        backWallZ: -stallD * 0.48,
        counterW,
        counterH,
        counterD,
        counterX,
        counterZ,
        counterTopY: plinthTotalH + counterH + 0.04 * S
    });

    const matSand = makeMat('mat_stall_sandstone', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matAdobe = makeMat('mat_stall_adobe', 'primary_surface', {
        color: pal.adobe, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matTimber = makeMat('mat_stall_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03
    });
    const matClothA = makeMat('mat_stall_cloth_a', 'cloth_accent', {
        color: pal.clothA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClothB = makeMat('mat_stall_cloth_b', 'cloth_accent', {
        color: pal.clothB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClothTrim = makeMat('mat_stall_cloth_trim', 'secondary_trim', {
        color: pal.trimCloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTerracotta = makeMat('mat_stall_terracotta', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.56, metalness: 0.04
    });
    const matWoven = makeMat('mat_stall_woven', 'secondary_trim', {
        color: '#C79B59', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_stall_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSpiceGold = makeMat('mat_stall_spice_gold', 'primary_surface', { color: '#E8A825', roughness: 0.88, metalness: 0.0 });
    const matSpiceRed = makeMat('mat_stall_spice_red', 'primary_surface', { color: '#C83E2B', roughness: 0.88, metalness: 0.0 });
    const matSpiceMint = makeMat('mat_stall_spice_mint', 'primary_surface', { color: '#4B8E5B', roughness: 0.88, metalness: 0.0 });
    const matLanternGlow = makeMat('mat_stall_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saffron_indigo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stall_sandstone) matByName.mat_stall_sandstone.color.set(p.sand);
        if (matByName.mat_stall_adobe) matByName.mat_stall_adobe.color.set(p.adobe);
        if (matByName.mat_stall_timber) matByName.mat_stall_timber.color.set(p.timber);
        if (matByName.mat_stall_cloth_a) matByName.mat_stall_cloth_a.color.set(p.clothA);
        if (matByName.mat_stall_cloth_b) matByName.mat_stall_cloth_b.color.set(p.clothB);
        if (matByName.mat_stall_cloth_trim) matByName.mat_stall_cloth_trim.color.set(p.trimCloth);
        if (matByName.mat_stall_terracotta) matByName.mat_stall_terracotta.color.set(p.terracotta);
        if (matByName.mat_stall_brass) matByName.mat_stall_brass.color.set(p.brass);
        if (matByName.mat_stall_lantern_glow) {
            matByName.mat_stall_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_stall_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_stall_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Sandstone Diorama Plinth
    const plinthBase = markNamedPart(makeMesh(
        'stall_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.06 * S, 2, 2.4),
        matSand
    ));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh(
        'stall_plinth_deck',
        makeRoundedBox(L.plinthW - 0.18 * S, L.plinthH2 + 0.02 * S, L.plinthD - 0.18 * S, 0.03 * S, 2, 2.5),
        matAdobe
    ));
    plinthDeck.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthDeck);

    // Woven entry rug on the right side of the stall floor
    const entryRug = makeMesh(
        'stall_entry_rug',
        makeRoundedBox(1.12 * S, 0.032 * S, 0.78 * S, 0.01 * S, 1, 2.4),
        matClothB
    );
    entryRug.position.set(L.stallW * 0.28, L.plinthTotalH + 0.012 * S, L.stallD * 0.34);
    entryRug.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(entryRug);

    const rugBorder = makeMesh(
        'stall_entry_rug_trim',
        makeRoundedBox(0.92 * S, 0.016 * S, 0.58 * S, 0.006 * S, 1, 2.5),
        matClothA
    );
    rugBorder.position.set(entryRug.position.x, L.plinthTotalH + 0.026 * S, entryRug.position.z);
    rugBorder.rotation.y = entryRug.rotation.y;
    animGroup.add(rugBorder);

    // 2. Tapered Adobe Back Wall with Front Storage Niche & Rear Detail
    const backWall = markNamedPart(makeMesh(
        'stall_adobe_back_wall',
        makeRoundedBox(L.stallW - 0.16 * S, L.backWallH, L.backWallD, 0.05 * S, 2, 2.45, 0.92),
        matAdobe
    ));
    backWall.position.set(0, L.plinthTotalH + L.backWallH * 0.5 - 0.02 * S, L.backWallZ);
    animGroup.add(backWall);

    const backWallCap = makeMesh(
        'stall_adobe_parapet_cap',
        makeRoundedBox(L.stallW - 0.04 * S, 0.11 * S, L.backWallD + 0.08 * S, 0.03 * S, 2, 2.45),
        matSand
    );
    backWallCap.position.set(0, L.plinthTotalH + L.backWallH + 0.02 * S, L.backWallZ);
    animGroup.add(backWallCap);

    // Front recessed spice-jar alcove proud of tapered back wall
    const backAlcove = markNamedPart(makeMesh(
        'stall_back_alcove',
        makeRecessedPanel(1.36 * S, 0.86 * S, 0.16 * S, 0.09 * S, 0.10 * S, 0.02 * S),
        matTimber
    ));
    backAlcove.position.set(L.counterX, L.plinthTotalH + 0.96 * S, L.backWallZ + L.backWallD * 0.5 + 0.04 * S);
    animGroup.add(backAlcove);

    // Shelf board inside alcove + 3 colorful spice jars
    const alcoveShelf = makeMesh(
        'stall_alcove_shelf',
        makeRoundedBox(1.14 * S, 0.05 * S, 0.16 * S, 0.012 * S, 1, 2.5),
        matTimber
    );
    alcoveShelf.position.set(L.counterX, L.plinthTotalH + 0.86 * S, L.backWallZ + L.backWallD * 0.5 + 0.08 * S);
    animGroup.add(alcoveShelf);

    const smallJarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.088 * S, 0.06 * S], [0.082 * S, 0.14 * S],
        [0.046 * S, 0.19 * S], [0.056 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    const jarMats = [matTerracotta, matClothB, matBrass];
    for (let i = 0; i < 3; i++) {
        const jar = makeMesh(`stall_shelf_jar_${i + 1}`, smallJarGeo, jarMats[i % jarMats.length]);
        jar.position.set(L.counterX + (i - 1) * 0.30 * S, L.plinthTotalH + 0.88 * S, L.backWallZ + L.backWallD * 0.5 + 0.09 * S);
        animGroup.add(jar);
    }
    smallJarGeo.dispose();

    // Rear wall architectural buttresses & mosaic plaque (Back-3/4 visual polish)
    const rearButtressGeo = makeRoundedBox(0.18 * S, L.backWallH - 0.12 * S, 0.16 * S, 0.03 * S, 1, 2.4, 0.86);
    for (const sgn of [-1, 1]) {
        const buttress = makeMesh(`stall_rear_buttress_${sgn > 0 ? 'l' : 'r'}`, rearButtressGeo, matSand);
        buttress.position.set(sgn * (L.stallW * 0.26), L.plinthTotalH + (L.backWallH - 0.12 * S) * 0.5 - 0.02 * S, L.backWallZ - L.backWallD * 0.5 - 0.04 * S);
        animGroup.add(buttress);
    }
    rearButtressGeo.dispose();

    const rearMotifMat = makeCanvasDecal('mat_stall_rear_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.sand, primaryColor: pal.clothB, accentColor: pal.brass });
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.12 });
    mountSurfaceDecal('stall_rear_mosaic_decal', backWall, rearMotifMat, [0.78 * S, 0.78 * S], {
        face: '-z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Rear supply crate on plinth behind back wall (clamped inside plinth)
    const rearCrate = makeMesh(
        'stall_rear_supply_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.44 * S, 0.36 * S, 0.03 * S, 1, 2.5)),
        matTimber
    );
    rearCrate.position.set(-L.stallW * 0.12, L.plinthTotalH + 0.21 * S, L.backWallZ - L.backWallD * 0.5 - 0.22 * S);
    rearCrate.rotation.y = 0.06;
    animGroup.add(rearCrate);

    // 3. Four Carved Timber Corner Posts, Stone Plinth Collars, Beams & Braces
    const postBaseCollarGeo = makeRoundedBox(L.postThick + 0.09 * S, 0.24 * S, L.postThick + 0.09 * S, 0.03 * S, 1, 2.5, 0.88);
    const postBandGeo = makeRoundedBox(L.postThick + 0.032 * S, 0.08 * S, L.postThick + 0.032 * S, 0.012 * S, 1, 2.5);
    const postCoords = [
        ['fl', L.stallW * 0.46, L.stallD * 0.46, L.postHFront],
        ['fr', -L.stallW * 0.46, L.stallD * 0.46, L.postHFront],
        ['rl', L.stallW * 0.46, -L.stallD * 0.46, L.postHRear],
        ['rr', -L.stallW * 0.46, -L.stallD * 0.46, L.postHRear]
    ];
    for (const [tag, px, pz, pH] of postCoords) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick, pH + 0.04 * S, L.postThick, 0.025 * S, 1, 2.5));
        const post = markNamedPart(makeMesh(`stall_post_${tag}`, postGeo, matTimber));
        post.position.set(px, L.plinthTotalH + pH * 0.5 - 0.02 * S, pz);
        animGroup.add(post);
        postGeo.dispose();

        const collar = makeMesh(`stall_post_collar_${tag}`, postBaseCollarGeo, matSand);
        collar.position.set(px, L.plinthTotalH + 0.11 * S, pz);
        animGroup.add(collar);

        const band = makeMesh(`stall_post_brass_${tag}`, postBandGeo, matBrass);
        band.position.set(px, L.plinthTotalH + pH - 0.22 * S, pz);
        animGroup.add(band);
    }
    postBaseCollarGeo.dispose();
    postBandGeo.dispose();

    // Horizontal lintel beams & side rafters
    const frontBeamY = L.plinthTotalH + L.postHFront - 0.04 * S;
    const rearBeamY = L.plinthTotalH + L.postHRear - 0.04 * S;

    const frontBeam = markNamedPart(makeMesh(
        'stall_front_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.28 * S, 0.14 * S, 0.14 * S, 0.025 * S, 1, 2.5)),
        matTimber
    ));
    frontBeam.position.set(0, frontBeamY, L.stallD * 0.46);
    animGroup.add(frontBeam);

    const rearBeam = makeMesh(
        'stall_rear_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.28 * S, 0.14 * S, 0.14 * S, 0.025 * S, 1, 2.5)),
        matTimber
    );
    rearBeam.position.set(0, rearBeamY, -L.stallD * 0.46);
    animGroup.add(rearBeam);

    for (const sgn of [-1, 1]) {
        const px = sgn * L.stallW * 0.46;
        makeStrutBetween(
            `stall_side_rafter_${sgn > 0 ? 'l' : 'r'}`,
            [px, rearBeamY + 0.06 * S, -L.stallD * 0.56],
            [px, frontBeamY + 0.06 * S, L.stallD * 0.58],
            0.058 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            `stall_front_brace_${sgn > 0 ? 'l' : 'r'}`,
            [px, frontBeamY - 0.36 * S, L.stallD * 0.46],
            [px - sgn * 0.36 * S, frontBeamY - 0.02 * S, L.stallD * 0.46],
            0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 4. Canopy / Awning Structure (Responds to awningStyle knob)
    const canopySpanW = L.stallW + 0.56 * S;
    const canopySpanD = L.stallD + 0.66 * S;
    const canopyCenterY = (frontBeamY + rearBeamY) * 0.5 + 0.12 * S;

    if (awningStyle === 'striped_canopy') {
        const stripeCount = 7;
        const stripeW = canopySpanW / stripeCount;
        for (let i = 0; i < stripeCount; i++) {
            const sx = -canopySpanW * 0.5 + (i + 0.5) * stripeW;
            const isA = i % 2 === 0;
            const stripGeo = makeRoundedBox(stripeW - 0.008 * S, 0.085 * S, canopySpanD, 0.024 * S, 2, 2.4);
            const strip = makeMesh(`stall_canopy_stripe_${i + 1}`, stripGeo, isA ? matClothA : matClothB);
            strip.position.set(sx, canopyCenterY + (isA ? 0.006 * S : 0), 0.04 * S);
            strip.rotation.x = L.roofSlope;
            animGroup.add(strip);
            stripGeo.dispose();

            // Hanging scalloped front valance tab per stripe
            const tabGeo = makeBeveledExtrude([
                [-stripeW * 0.46, 0], [stripeW * 0.46, 0],
                [stripeW * 0.42, -0.22 * S], [0, -0.32 * S], [-stripeW * 0.42, -0.22 * S]
            ], 0.036 * S, 0.01 * S, { cornerRadius: 0.015 * S });
            const tab = makeMesh(`stall_valance_tab_${i + 1}`, tabGeo, isA ? matClothA : matClothB);
            tab.position.set(sx, frontBeamY + 0.03 * S, L.stallD * 0.46 + 0.36 * S);
            tab.rotation.x = -0.10;
            animGroup.add(tab);
            tabGeo.dispose();
        }

        // Top-down visual detail: wooden cross-pole & brass finials along canopy crest
        const topCrestPole = markNamedPart(makeMesh(
            'stall_canopy_crest_pole',
            makeRoundedBox(canopySpanW + 0.24 * S, 0.08 * S, 0.08 * S, 0.025 * S, 1, 2.5),
            matTimber
        ));
        topCrestPole.position.set(0, rearBeamY + 0.16 * S, -L.stallD * 0.44);
        animGroup.add(topCrestPole);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.045 * S, 0.01 * S], [0.062 * S, 0.06 * S], [0.03 * S, 0.12 * S], [0, 0.16 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`stall_crest_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sgn * (canopySpanW * 0.5 + 0.12 * S), rearBeamY + 0.16 * S, -L.stallD * 0.44);
            fin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(fin);
        }
        finialGeo.dispose();
    } else {
        // Arched Pergola: curved vaulted ribs + central draped cloth sheet + side wooden purlins
        const ribCount = 4;
        const archLift = 0.44 * S;
        for (let r = 0; r < ribCount; r++) {
            const rz = -L.stallD * 0.46 + (r / (ribCount - 1)) * L.stallD * 0.94;
            const tZ = (rz + L.stallD * 0.46) / (L.stallD * 0.94);
            const baseY = rearBeamY * (1 - tZ) + frontBeamY * tZ + 0.06 * S;
            const pts = [];
            for (let k = 0; k <= 8; k++) {
                const u = k / 8;
                const x = -canopySpanW * 0.5 + u * canopySpanW;
                const y = baseY + Math.sin(u * Math.PI) * archLift;
                pts.push([x, y, rz]);
            }
            const ribGeo = makeTaperedTube(pts, 0.048 * S, 14, 8, { profile: 'rect', aspect: 1.25 });
            const rib = makeMesh(`stall_pergola_rib_${r + 1}`, ribGeo, matTimber);
            animGroup.add(rib);
            ribGeo.dispose();
        }

        // Central draped bazaar cloth over the vaulted pergola
        const drapeGeo = makeSubdividedSheet(canopySpanW * 0.72, canopySpanD * 0.96, 0.045 * S, {
            segX: 14, segY: 12, curveZ: -0.34 * S, pleatAmp: 0.022 * S, pleatCount: 6, centered: true
        });
        const drape = markNamedPart(makeMesh('stall_pergola_drape', drapeGeo, matClothA));
        drape.position.set(0, canopyCenterY + archLift * 0.74, 0.02 * S);
        drape.rotation.x = Math.PI * 0.5 + L.roofSlope;
        animGroup.add(drape);
        drapeGeo.dispose();

        // Decorative trim runner stripe down center of pergola drape
        const runnerGeo = makeSubdividedSheet(canopySpanW * 0.24, canopySpanD * 0.98, 0.048 * S, {
            segX: 8, segY: 10, curveZ: -0.06 * S, pleatAmp: 0.012 * S, pleatCount: 3, centered: true
        });
        const runner = makeMesh('stall_pergola_runner', runnerGeo, matClothB);
        runner.position.set(0, canopyCenterY + archLift * 0.88, 0.02 * S);
        runner.rotation.x = Math.PI * 0.5 + L.roofSlope;
        animGroup.add(runner);
        runnerGeo.dispose();

        // Side wooden pergola slats for top-down and 3/4 silhouette interest
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `stall_pergola_purlin_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * canopySpanW * 0.42, rearBeamY + 0.16 * S, -L.stallD * 0.52],
                [sgn * canopySpanW * 0.42, frontBeamY + 0.16 * S, L.stallD * 0.54],
                0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    // 5. Merchant Display Counter & Front Motif Plaque
    const counterBody = markNamedPart(makeMesh(
        'stall_counter_body',
        makeRecessedPanel(L.counterW, L.counterH, L.counterD, 0.09 * S, 0.09 * S, 0.02 * S),
        matTimber
    ));
    counterBody.position.set(L.counterX, L.plinthTotalH + L.counterH * 0.5 - 0.01 * S, L.counterZ);
    animGroup.add(counterBody);

    const counterTop = markNamedPart(makeMesh(
        'stall_counter_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.16 * S, 0.09 * S, L.counterD + 0.14 * S, 0.025 * S, 2, 2.5)),
        matTimber
    ));
    counterTop.position.set(L.counterX, L.counterTopY - 0.045 * S, L.counterZ);
    animGroup.add(counterTop);

    // Front counter bazaar crest plaque via mountSurfaceDecal
    const counterPlaqueMat = makeCanvasDecal('mat_stall_counter_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.clothB, primaryColor: pal.brass, accentColor: pal.clothA });
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('stall_counter_crest_decal', counterBody, counterPlaqueMat, [0.92 * S, 0.46 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 6. Countertop Goods: 3 Spice Bowls + Mounds, Folded Cloth Bolts & Brass Ewer
    const rBowl = 0.16 * S;
    const bowlGeo = makeLatheProfile([
        [0, 0], [rBowl * 0.58, 0], [rBowl * 0.94, 0.05 * S], [rBowl, 0.11 * S],
        [rBowl * 0.86, 0.115 * S], [rBowl * 0.72, 0.04 * S], [0, 0.03 * S]
    ], 14);
    const spiceConeGeo = makeSmoothBlob(rBowl * 0.76, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
    const spiceMats = [matSpiceGold, matSpiceRed, matSpiceMint];
    for (let i = 0; i < 3; i++) {
        const bx = L.counterX - L.counterW * 0.28 + i * 0.38 * S;
        const bz = L.counterZ + (i % 2 === 0 ? 0.05 * S : -0.05 * S);
        const bowl = makeMesh(`stall_spice_bowl_${i + 1}`, bowlGeo, matTerracotta);
        bowl.position.set(bx, L.counterTopY - 0.008 * S, bz);
        animGroup.add(bowl);

        const spice = makeMesh(`stall_spice_mound_${i + 1}`, spiceConeGeo, spiceMats[i]);
        spice.position.set(bx, L.counterTopY + 0.085 * S, bz);
        animGroup.add(spice);
    }
    bowlGeo.dispose();
    spiceConeGeo.dispose();

    // Brass ewer / pitcher on right side of counter
    const ewerGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.042 * S, 0.04 * S], [0.095 * S, 0.13 * S],
        [0.086 * S, 0.21 * S], [0.036 * S, 0.28 * S], [0.054 * S, 0.34 * S],
        [0.025 * S, 0.37 * S], [0, 0.38 * S]
    ], 14);
    const brassEwer = markNamedPart(makeMesh('stall_brass_ewer', ewerGeo, matBrass));
    brassEwer.position.set(L.counterX + L.counterW * 0.32, L.counterTopY - 0.008 * S, L.counterZ - 0.06 * S);
    animGroup.add(brassEwer);
    ewerGeo.dispose();

    const ewerHandleGeo = makeTaperedTube([
        [0.035 * S, 0.29 * S, 0], [0.115 * S, 0.26 * S, 0], [0.125 * S, 0.18 * S, 0], [0.082 * S, 0.13 * S, 0]
    ], 0.012 * S, 10, 6);
    const ewerHandle = makeMesh('stall_brass_ewer_handle', ewerHandleGeo, matBrass);
    ewerHandle.position.copy(brassEwer.position);
    animGroup.add(ewerHandle);
    ewerHandleGeo.dispose();

    // Stacked folded fabric bolts on counter
    const boltGeo1 = makeRoundedBox(0.36 * S, 0.10 * S, 0.22 * S, 0.028 * S, 1, 2.4);
    const boltGeo2 = makeRoundedBox(0.32 * S, 0.09 * S, 0.19 * S, 0.025 * S, 1, 2.4);
    const bolt1 = makeMesh('stall_cloth_bolt_1', boltGeo1, matClothB);
    bolt1.position.set(L.counterX + L.counterW * 0.10, L.counterTopY + 0.042 * S, L.counterZ - 0.08 * S);
    bolt1.rotation.y = 0.14;
    const bolt2 = makeMesh('stall_cloth_bolt_2', boltGeo2, matClothTrim);
    bolt2.position.set(bolt1.position.x + 0.01 * S, L.counterTopY + 0.13 * S, bolt1.position.z);
    bolt2.rotation.y = -0.09;
    animGroup.add(bolt1, bolt2);
    boltGeo1.dispose();
    boltGeo2.dispose();

    // Grounded terracotta amphora & woven fruit basket inside plinth bounds
    const rJar = 0.21 * S;
    const amphoraGeo = makeLatheProfile([
        [0, 0], [rJar * 0.56, 0], [rJar * 0.96, 0.22 * S], [rJar, 0.42 * S],
        [rJar * 0.52, 0.58 * S], [rJar * 0.62, 0.68 * S], [rJar * 0.46, 0.70 * S], [0, 0.66 * S]
    ], 14);
    const amphora = markNamedPart(makeMesh('stall_front_amphora', amphoraGeo, matTerracotta));
    amphora.position.set(-L.stallW * 0.38, L.plinthTotalH - 0.015 * S, L.stallD * 0.42);
    animGroup.add(amphora);
    amphoraGeo.dispose();

    const basketGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.24 * S, 0.18 * S], [0.25 * S, 0.30 * S],
        [0.21 * S, 0.30 * S], [0.16 * S, 0.08 * S], [0, 0.06 * S]
    ], 14);
    const basket = makeMesh('stall_woven_basket', basketGeo, matWoven);
    basket.position.set(L.stallW * 0.36, L.plinthTotalH - 0.012 * S, L.stallD * 0.10);
    animGroup.add(basket);
    basketGeo.dispose();

    const melonGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.0 });
    for (const [mi, dx, dz, dy] of [[1, -0.06 * S, 0.04 * S, 0.26 * S], [2, 0.07 * S, -0.03 * S, 0.28 * S], [3, 0, 0.02 * S, 0.34 * S]]) {
        const melon = makeMesh(`stall_basket_fruit_${mi}`, melonGeo, mi === 2 ? matSpiceGold : matSpiceMint);
        melon.position.set(basket.position.x + dx, L.plinthTotalH + dy, basket.position.z + dz);
        animGroup.add(melon);
    }
    melonGeo.dispose();

    // 7. Hero Asymmetric Accents: Hanging Brass Lantern, Rolled Carpets & Overhead Bazaar Sign
    if (hasSpiceDisplayAndLantern) {
        const lanPostX = L.stallW * 0.46;
        const lanPostZ = L.stallD * 0.46;
        const lanTipX = lanPostX + 0.34 * S;
        const lanBracketY = frontBeamY - 0.14 * S;

        makeStrutBetween(
            'stall_lantern_arm',
            [lanPostX, lanBracketY, lanPostZ],
            [lanTipX + 0.04 * S, lanBracketY, lanPostZ + 0.06 * S],
            0.022 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'stall_lantern_brace',
            [lanPostX, lanBracketY - 0.26 * S, lanPostZ],
            [lanTipX - 0.12 * S, lanBracketY, lanPostZ + 0.04 * S],
            0.016 * S, matBrass, { parent: animGroup, embed: 0.025 * S }
        );
        makeStrutBetween(
            'stall_lantern_chain',
            [lanTipX, lanBracketY, lanPostZ + 0.05 * S],
            [lanTipX, lanBracketY - 0.24 * S, lanPostZ + 0.05 * S],
            0.011 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
        );

        const lanCenterY = lanBracketY - 0.42 * S;
        const rLantern = 0.12 * S;
        const lanCapGeo = makeLatheProfile([
            [0, 0], [rLantern * 1.15, 0], [rLantern * 0.85, 0.06 * S], [rLantern * 0.32, 0.13 * S], [0, 0.18 * S]
        ], 8);
        const lanCap = markNamedPart(makeMesh('stall_brass_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanTipX, lanCenterY + 0.08 * S, lanPostZ + 0.05 * S);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanBaseGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.42, 0.03 * S], [rLantern * 1.05, 0.09 * S], [0, 0.09 * S]
        ], 8);
        const lanBase = makeMesh('stall_brass_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanTipX, lanCenterY - 0.17 * S, lanPostZ + 0.05 * S);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlowGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.72, 0.01 * S], [rLantern * 0.82, 0.08 * S], [rLantern * 0.72, 0.16 * S], [0, 0.17 * S]
        ], 8);
        const lanGlow = markNamedPart(makeMesh('stall_brass_lantern_core', lanGlowGeo, matLanternGlow, false));
        lanGlow.position.set(lanTipX, lanCenterY - 0.08 * S, lanPostZ + 0.05 * S);
        animGroup.add(lanGlow);
        lanGlowGeo.dispose();

        // Rolled bazaar carpets leaning against left-side timber rack (clamped strictly inside plinth)
        const rRug = 0.085 * S;
        const rugGeo = makeLatheProfile([
            [0, 0], [rRug, 0.01 * S], [rRug, 1.04 * S], [0, 1.05 * S]
        ], 12);
        const rugConfigs = [
            [-L.stallW * 0.48 - 0.16 * S, -0.08 * S, 0.14, 0.08, matClothA],
            [-L.stallW * 0.48 - 0.24 * S, 0.10 * S, 0.18, -0.06, matClothB]
        ];
        for (let i = 0; i < rugConfigs.length; i++) {
            const [rx, rz, tiltZ, tiltX, rMat] = rugConfigs[i];
            const roll = makeMesh(`stall_rolled_carpet_${i + 1}`, rugGeo, rMat);
            roll.position.set(rx, L.plinthTotalH - 0.015 * S, rz);
            roll.rotation.set(tiltX, 0, tiltZ);
            animGroup.add(roll);
        }
        rugGeo.dispose();

        // Overhead hanging wooden bazaar sign suspended from front lintel with twin chains
        const signX = -L.stallW * 0.18;
        const signBoard = markNamedPart(makeMesh(
            'stall_hanging_sign',
            makeRoundedBox(0.86 * S, 0.34 * S, 0.06 * S, 0.016 * S, 1, 2.5),
            matTimber
        ));
        signBoard.position.set(signX, frontBeamY - 0.36 * S, L.stallD * 0.46);
        animGroup.add(signBoard);

        for (const dx of [-0.28 * S, 0.28 * S]) {
            makeStrutBetween(
                `stall_sign_chain_${dx > 0 ? 'l' : 'r'}`,
                [signX + dx, frontBeamY - 0.05 * S, L.stallD * 0.46],
                [signX + dx, frontBeamY - 0.20 * S, L.stallD * 0.46],
                0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
            );
        }

        const signDecalMat = makeCanvasDecal('mat_stall_sign_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.timber, primaryColor: pal.brass, accentColor: pal.clothA });
        }, { width: 512, height: 256, roughness: 0.40, metalness: 0.18 });
        mountSurfaceDecal('stall_sign_face_front', signBoard, signDecalMat, [0.76 * S, 0.26 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTotalH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [L.counterX, L.counterTopY, L.counterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthBase, { name: 'col_stall_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([backWall, counterBody], { name: 'col_stall_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_stall_canopy',
        type: 'box',
        parentNode: animGroup,
        center: [0, canopyCenterY, 0.04 * S],
        rot: [L.roofSlope, 0, 0],
        halfExtents: [canopySpanW * 0.5, 0.18 * S, canopySpanD * 0.5],
        layer: 'architecture'
    });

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