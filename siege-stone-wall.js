// Asset: siege_stone_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'siege_stone_wall',
    name: 'Siege Stone Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'battlement_cover', 'tiling_wall'],
    sceneTags: ['siege', 'stone', 'wall', 'fortress', 'medieval', 'battlement', 'modular', 'castle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'granite_citadel',
            options: ['granite_citadel', 'sandstone_bastion', 'obsidian_keep']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        wallHeight: {
            type: 'number',
            group: 'proportion',
            default: 3.0,
            min: 2.6,
            max: 3.4,
            step: 0.2
        },
        topTrimStyle: {
            type: 'select',
            group: 'structure',
            default: 'crenellated',
            options: ['crenellated', 'machicolated', 'breached']
        },
        hasWallSconces: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        }
    },
    presets: {
        default_hero: {
            label: 'Granite Citadel Wall',
            values: {
                colorway: 'granite_citadel',
                accentColor: '',
                wallHeight: 3.0,
                topTrimStyle: 'crenellated',
                hasWallSconces: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Bare Rampart',
            values: {
                colorway: 'granite_citadel',
                accentColor: '',
                wallHeight: 2.6,
                topTrimStyle: 'crenellated',
                hasWallSconces: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Tall Machicolated Bastion',
            values: {
                colorway: 'sandstone_bastion',
                accentColor: '',
                wallHeight: 3.4,
                topTrimStyle: 'machicolated',
                hasWallSconces: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Lit Obsidian Siege Watch',
            values: {
                colorway: 'obsidian_keep',
                accentColor: '#FF9E2C',
                wallHeight: 3.0,
                topTrimStyle: 'machicolated',
                hasWallSconces: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Breached Siege Parapet',
            values: {
                colorway: 'sandstone_bastion',
                accentColor: '#D94A38',
                wallHeight: 3.2,
                topTrimStyle: 'breached',
                hasWallSconces: false,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'siege_gatehouse_tower',
        'wooden_battering_ram',
        'fortress_corner_bastion',
        'medieval_ballista_turret'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_citadel', 'sandstone_bastion', 'obsidian_keep'], 'granite_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'machicolated', 'breached'], 'crenellated');
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_citadel: {
            stone: '#7A828E',
            trim: '#565E6B',
            darkStone: '#434A54',
            wood: '#855A34',
            iron: '#363C45',
            brass: '#C99A48',
            crestBg: '#7A2E34',
            ember: '#FF9E2C'
        },
        sandstone_bastion: {
            stone: '#C4A87E',
            trim: '#9A7F58',
            darkStone: '#735E42',
            wood: '#784E2A',
            iron: '#3A3E46',
            brass: '#D4A24C',
            crestBg: '#2F5B8C',
            ember: '#FF8C24'
        },
        obsidian_keep: {
            stone: '#484E59',
            trim: '#353A44',
            darkStone: '#272B33',
            wood: '#5C3B24',
            iron: '#2B3038',
            brass: '#B88940',
            crestBg: '#5C2634',
            ember: '#FF6A2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_citadel;
    const emberHex = resolveHex(accentColor, pal.ember);

    const crownH = topTrimStyle === 'breached' ? 0.54 : (topTrimStyle === 'machicolated' ? 0.64 : 0.62);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        totalH: wallHeight + crownH,
        wallD: 0.54,
        dadoH: 0.52,
        corniceH: 0.22,
        pilasterX: 0.72,
        pilasterW: 0.24,
        pilasterD: 0.14,
        catwalkY: wallHeight - 0.68,
        catwalkD: 0.56,
        catwalkThick: 0.075,
        embrasureY: wallHeight * 0.52,
        embrasureW: 0.44,
        embrasureH: 0.88,
        plaqueY: wallHeight - 0.52,
        sconceY: wallHeight * 0.60,
        rRivet: 0.015
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
    const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.totalH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_siege_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.totalH], weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_siege_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.91, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_siege_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, { size: 256, roughness: 0.56, metalness: 0.14, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_citadel;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
        if (matByName.mat_siege_trim) matByName.mat_siege_trim.color.set(p.trim);
        if (matByName.mat_siege_dark_stone) matByName.mat_siege_dark_stone.color.set(p.darkStone);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(eHex);
            setDayEmissive(matByName.mat_siege_ember, eHex, 0.30);
            setNightEmissive(matByName.mat_siege_ember, eHex, 1.65);
        }
    });

    // ---- 1. PRIMARY WALL BODY (EXACT 2.000m LOCKED MATING SLABS) ----
    const coreH = L.wallH - L.corniceH;
    const wallCore = markNamedPart(makeMesh(
        'wall_core_body',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    wallCore.position.set(0, coreH * 0.5, 0);
    animGroup.add(wallCore);

    const dadoGeo = makeRoundedBox(L.wallW - 0.012, L.dadoH, 0.056, 0.012, { segments: 1, smoothness: smooth, taper: 0.92 });
    const dadoFront = markNamedPart(makeMesh('wall_dado_front', dadoGeo, matTrim));
    dadoFront.position.set(0, L.dadoH * 0.5, L.wallD * 0.5 + 0.020);
    const dadoRear = markNamedPart(makeMesh('wall_dado_rear', dadoGeo, matTrim));
    dadoRear.position.set(0, L.dadoH * 0.5, -L.wallD * 0.5 - 0.020);
    animGroup.add(dadoFront, dadoRear);
    dadoGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice_ledge',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.11, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // ---- 2. FRONT BUTTRESS PILASTERS, STRAPS & RIVETS ----
    const pilasterH = coreH - 0.04;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.pilasterD, 0.014, 1, smooth));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.036, 0.10, L.pilasterD + 0.032, 0.012, { segments: 1, smoothness: smooth, taper: 0.84 }));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.026, 0.055, L.pilasterD + 0.022, 0.008, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.022, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;
        const pz = L.wallD * 0.5 + L.pilasterD * 0.5 - 0.02;

        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, pilasterH * 0.5, pz);
        animGroup.add(pil);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matDarkStone);
        cap.position.set(px, pilasterH - 0.01, pz + 0.004);
        animGroup.add(cap);

        for (const [si, sy] of [[1, 0.72], [2, coreH - 0.42]]) {
            const strap = makeMesh(`pilaster_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(px, sy, pz);
            animGroup.add(strap);

            for (const rxOff of [-0.075, 0.075]) {
                const riv = makeMesh(`pilaster_rivet_${tag}_${si}_${rxOff > 0 ? 'a' : 'b'}`, rivetGeo, matBrass, false);
                riv.position.set(px + rxOff, sy, pz + L.pilasterD * 0.5 + 0.014);
                animGroup.add(riv);
            }
        }
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();
    strapGeo.dispose();
    rivetGeo.dispose();

    // ---- 3. FRONT RECESSED ARROW-SLIT EMBRASURE & HERALDIC PLAQUE ----
    const embrasureFrame = markNamedPart(makeMesh(
        'arrow_slit_frame',
        makeRecessedPanel(L.embrasureW, L.embrasureH, 0.15, 0.095, 0.11, 0.010, { face: '+z' }),
        matTrim
    ));
    embrasureFrame.position.set(0, L.embrasureY, L.wallD * 0.5 + 0.055);
    animGroup.add(embrasureFrame);

    const slitBack = makeMesh(
        'arrow_slit_backing',
        makeRoundedBox(L.embrasureW - 0.19, L.embrasureH - 0.19, 0.018, 0.004, 1, 2.4),
        matDarkStone,
        false
    );
    slitBack.position.set(0, L.embrasureY, L.wallD * 0.5 + 0.032);
    animGroup.add(slitBack);

    const grateV = makeMesh('arrow_slit_grate_v', makeRoundedBox(0.036, L.embrasureH - 0.20, 0.026, 0.006, 1, 2.5), matIron);
    grateV.position.set(0, L.embrasureY, L.wallD * 0.5 + 0.068);
    const grateH = makeMesh('arrow_slit_grate_h', makeRoundedBox(L.embrasureW - 0.20, 0.036, 0.026, 0.006, 1, 2.5), matIron);
    grateH.position.set(0, L.embrasureY + 0.08, L.wallD * 0.5 + 0.096);
    animGroup.add(grateV, grateH);

    const plaqueBase = markNamedPart(makeMesh(
        'heraldic_plaque_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.34, 0.048, 0.014, 1, 2.4)),
        matIron
    ));
    plaqueBase.position.set(0, L.plaqueY, L.wallD * 0.5 + 0.024);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('heraldic_crest_decal', plaqueBase, matCrestDecal, [0.24, 0.26], {
        face: '+z',
        surfaceOffset: 0.005,
        conformToSurface: 'auto'
    });

    // ---- 4. ANTI-TILING ASHLAR RELIEF STONES (FRONT & REAR) ----
    const ashlarSpecs = [
        [-0.38, 0.88, L.wallD * 0.5 + 0.010, 0.24, 0.13],
        [0.40, 1.12, L.wallD * 0.5 + 0.010, 0.22, 0.14],
        [-0.42, 1.98, L.wallD * 0.5 + 0.010, 0.26, 0.13],
        [0.36, 2.18, L.wallD * 0.5 + 0.010, 0.22, 0.12],
        [-0.62, 1.04, -L.wallD * 0.5 - 0.010, 0.28, 0.14],
        [0.54, 1.56, -L.wallD * 0.5 - 0.010, 0.26, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(
            `ashlar_relief_${i + 1}`,
            makeRoundedBox(aw, ah, 0.032, 0.008, 1, 2.4),
            i % 2 === 0 ? matTrim : matDarkStone
        );
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(block);
    }

    // ---- 5. REAR TIMBER CATWALK / CHEMIN-DE-RONDE (BACK-3/4 & TOP-DOWN POLISH) ----
    const catwalkZ = -L.wallD * 0.5 - L.catwalkD * 0.5 + 0.02;
    const catwalkDeck = markNamedPart(makeMesh(
        'rear_catwalk_deck',
        makeRoundedBox(L.wallW - 0.012, L.catwalkThick, L.catwalkD, 0.012, 1, 2.5),
        matWood
    ));
    catwalkDeck.position.set(0, L.catwalkY, catwalkZ);
    animGroup.add(catwalkDeck);

    const plankGrooveGeo = makeRoundedBox(L.wallW - 0.028, 0.016, 0.068, 0.005, 1, 2.4);
    for (let pi = 0; pi < 3; pi++) {
        const pz = catwalkZ - 0.17 + pi * 0.17;
        const plank = makeMesh(`catwalk_plank_trim_${pi + 1}`, plankGrooveGeo, matWood);
        plank.position.set(0, L.catwalkY + L.catwalkThick * 0.5 + 0.005, pz);
        animGroup.add(plank);
    }
    plankGrooveGeo.dispose();

    const joistGeo = makeRoundedBox(0.11, 0.12, L.catwalkD + 0.06, 0.012, 1, 2.5);
    const bracketXs = [-0.74, 0, 0.74];
    for (let ji = 0; ji < bracketXs.length; ji++) {
        const jx = bracketXs[ji];
        const joist = makeMesh(`catwalk_joist_${ji + 1}`, joistGeo, matWood);
        joist.position.set(jx, L.catwalkY - L.catwalkThick * 0.5 - 0.052, catwalkZ + 0.03);
        animGroup.add(joist);

        makeStrutBetween(
            `catwalk_knee_brace_${ji + 1}`,
            [jx, L.catwalkY - 0.62, -L.wallD * 0.5 + 0.02],
            [jx, L.catwalkY - 0.08, catwalkZ - L.catwalkD * 0.36],
            [0.048, 0.044],
            matWood,
            { embed: 0.025, radialSeg: 8, parent: animGroup }
        );
    }
    joistGeo.dispose();

    const railPostGeo = makeRoundedBox(0.072, 0.58, 0.072, 0.010, 1, 2.5);
    const railZ = catwalkZ - L.catwalkD * 0.5 + 0.05;
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`catwalk_rail_post_${sgn > 0 ? 'l' : 'r'}`, railPostGeo, matWood);
        post.position.set(sgn * 0.76, L.catwalkY + 0.31, railZ);
        animGroup.add(post);
    }
    railPostGeo.dispose();

    const topRail = markNamedPart(makeMesh(
        'catwalk_top_rail',
        makeRoundedBox(L.wallW - 0.016, 0.058, 0.066, 0.010, 1, 2.5),
        matWood
    ));
    topRail.position.set(0, L.catwalkY + 0.58, railZ);
    animGroup.add(topRail);

    // Asymmetric defender supply crate on left side of catwalk
    const supplyCrate = markNamedPart(makeMesh(
        'defender_ammo_crate',
        makeRoundedBox(0.34, 0.28, 0.28, 0.012, 1, 2.4),
        matWood
    ));
    supplyCrate.position.set(-0.56, L.catwalkY + L.catwalkThick * 0.5 + 0.135, catwalkZ + 0.04);
    supplyCrate.rotation.y = 0.14;
    animGroup.add(supplyCrate);

    const crateBand = makeMesh(
        'defender_crate_band',
        bakeConvexEdgeHighlight(makeRoundedBox(0.356, 0.048, 0.296, 0.006, 1, 2.6)),
        matIron
    );
    crateBand.position.copy(supplyCrate.position);
    crateBand.rotation.copy(supplyCrate.rotation);
    animGroup.add(crateBand);

    // ---- 6. BATTLEMENT CROWN (STRUCTURE KNOB: topTrimStyle) ----
    const parapetZ = L.wallD * 0.5 - 0.11;
    if (topTrimStyle === 'crenellated') {
        const breastwork = markNamedPart(makeMesh(
            'parapet_breastwork',
            makeRoundedBox(L.wallW, 0.16, 0.24, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matStone
        ));
        breastwork.position.set(0, L.wallH + 0.08, parapetZ);
        animGroup.add(breastwork);

        const merlonGeo = makeRoundedBox(0.58, 0.44, 0.25, 0.014, 1, smooth);
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.095, 0.29, 0.014, { segments: 1, smoothness: smooth, taper: 0.86 }));
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.042, 0.275, 0.006, 1, 2.6));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mx = sgn * 0.52;
            const merlon = markNamedPart(makeMesh(`battlement_merlon_${tag}`, merlonGeo, matStone));
            merlon.position.set(mx, L.wallH + 0.36, parapetZ);
            const cap = makeMesh(`battlement_capstone_${tag}`, capGeo, matTrim);
            cap.position.set(mx, L.wallH + 0.61, parapetZ);
            const clampBar = makeMesh(`battlement_clamp_${tag}`, clampGeo, matIron);
            clampBar.position.set(mx, L.wallH + 0.24, parapetZ);
            animGroup.add(merlon, cap, clampBar);
        }
        merlonGeo.dispose();
        capGeo.dispose();
        clampGeo.dispose();
    } else if (topTrimStyle === 'machicolated') {
        const corbelPts = [
            [-0.10, 0.18], [0.16, 0.18], [0.16, 0.06],
            [0.08, 0.06], [0.08, -0.06], [-0.02, -0.18], [-0.10, -0.18]
        ];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.14, 0.010, { axis: 'x', cornerRadius: 0.008 }));
        for (const [ci, cx] of [[1, -0.76], [2, -0.26], [3, 0.26], [4, 0.76]]) {
            const corbel = makeMesh(`machicolation_corbel_${ci}`, corbelGeo, matDarkStone);
            corbel.position.set(cx, L.wallH - 0.18, L.wallD * 0.5 + 0.05);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();

        const gallery = markNamedPart(makeMesh(
            'machicolated_parapet_wall',
            makeRoundedBox(L.wallW, 0.52, 0.28, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matStone
        ));
        gallery.position.set(0, L.wallH + 0.26, L.wallD * 0.5 + 0.02);
        animGroup.add(gallery);

        const galleryCap = markNamedPart(makeMesh(
            'machicolated_cap_beam',
            makeRoundedBox(L.wallW - 0.012, 0.11, 0.34, 0.014, 1, smooth),
            matWood
        ));
        galleryCap.position.set(0, L.wallH + 0.56, L.wallD * 0.5 + 0.02);
        animGroup.add(galleryCap);

        const strapTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.13, 0.36, 0.008, 1, 2.6));
        for (const sx of [-0.66, 0, 0.66]) {
            const st = makeMesh(`hoarding_strap_${sx < 0 ? 'r' : (sx > 0 ? 'l' : 'c')}`, strapTopGeo, matIron);
            st.position.set(sx, L.wallH + 0.56, L.wallD * 0.5 + 0.02);
            animGroup.add(st);
        }
        strapTopGeo.dispose();
    } else {
        // 'breached': intact left merlon, shattered right parapet, rubble at base, rear timber siege brace
        const intactMerlon = markNamedPart(makeMesh(
            'battlement_merlon_intact',
            makeRoundedBox(0.62, 0.46, 0.25, 0.014, 1, smooth),
            matStone
        ));
        intactMerlon.position.set(-0.56, L.wallH + 0.23, parapetZ);
        const intactCap = makeMesh(
            'battlement_cap_intact',
            bakeConvexEdgeHighlight(makeRoundedBox(0.66, 0.095, 0.29, 0.014, { segments: 1, smoothness: smooth, taper: 0.86 })),
            matTrim
        );
        intactCap.position.set(-0.56, L.wallH + 0.49, parapetZ);
        animGroup.add(intactMerlon, intactCap);

        const jaggedStumpGeo = makeFaceted(makeRoundedBox(0.46, 0.20, 0.23, 0.018, 1, 2.2));
        const stump = markNamedPart(makeMesh('breach_shattered_stump', jaggedStumpGeo, matDarkStone));
        stump.position.set(0.58, L.wallH + 0.09, parapetZ);
        stump.rotation.z = -0.14;
        animGroup.add(stump);
        jaggedStumpGeo.dispose();

        const breachPlank = makeMesh(
            'breach_timber_patch',
            makeRoundedBox(0.74, 0.14, 0.075, 0.010, 1, 2.4),
            matWood
        );
        breachPlank.position.set(0.34, L.wallH + 0.18, parapetZ - 0.14);
        breachPlank.rotation.z = 0.16;
        animGroup.add(breachPlank);

        makeStrutBetween(
            'breach_siege_brace_a',
            [0.24, L.catwalkY + 0.02, catwalkZ - 0.10],
            [0.42, L.wallH + 0.14, parapetZ - 0.12],
            [0.044, 0.040],
            matWood,
            { embed: 0.02, radialSeg: 8, parent: animGroup }
        );

        const rubbleSpecs = [
            [0.36, 0.095, L.wallD * 0.5 + 0.18, 0.24, 0.19, 0.20, 0.3],
            [0.62, 0.075, L.wallD * 0.5 + 0.24, 0.18, 0.15, 0.17, -0.5],
            [0.14, 0.065, L.wallD * 0.5 + 0.22, 0.16, 0.13, 0.15, 0.8],
            [0.48, 0.145, L.wallD * 0.5 + 0.12, 0.17, 0.14, 0.16, -0.2]
        ];
        for (let ri = 0; ri < rubbleSpecs.length; ri++) {
            const [rx, ry, rz, rw, rh, rd, rotY] = rubbleSpecs[ri];
            const rGeo = makeFaceted(makeRoundedBox(rw, rh, rd, 0.022, 1, 2.1));
            const rMesh = makeMesh(`breach_rubble_${ri + 1}`, rGeo, ri % 2 === 0 ? matStone : matDarkStone);
            rMesh.position.set(rx, ry, rz);
            rMesh.rotation.set(0.08 * (ri - 1), rotY, 0.06 * (ri % 2 ? 1 : -1));
            animGroup.add(rMesh);
            rGeo.dispose();
        }
    }

    // ---- 7. OPTIONAL WALL BRAZIER SCONCES (STRUCTURE KNOB: hasWallSconces) ----
    if (hasWallSconces) {
        const bowlProfile = [
            [0.0, 0.0], [0.045, 0.0], [0.062, 0.045], [0.095, 0.11],
            [0.105, 0.14], [0.082, 0.145], [0.068, 0.095], [0.0, 0.085]
        ];
        const bowlGeo = makeLatheProfile(bowlProfile, 12);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.036, 0.010, 1, 2.6));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.pilasterX;
            const szBase = L.wallD * 0.5 + L.pilasterD - 0.02;

            const plate = markNamedPart(makeMesh(`sconce_wall_plate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, L.sconceY, szBase + 0.012);
            animGroup.add(plate);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, L.sconceY - 0.05, szBase + 0.01],
                [sx, L.sconceY + 0.04, szBase + 0.16],
                [0.020, 0.018],
                matIron,
                { embed: 0.018, radialSeg: 8, parent: animGroup }
            );

            const bowl = makeMesh(`sconce_brazier_bowl_${tag}`, bowlGeo, matIron);
            bowl.position.set(sx, L.sconceY + 0.02, szBase + 0.16);
            animGroup.add(bowl);

            const ember = markNamedPart(makeMesh(`sconce_ember_core_${tag}`, emberGeo, matEmber, false));
            ember.position.set(sx, L.sconceY + 0.165, szBase + 0.16);
            ember.scale.set(1.0, 1.35, 1.0);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        plateGeo.dispose();
    } else {
        const ringGeo = new THREE.TorusGeometry(0.052, 0.013, 6, 12);
        for (const sgn of [-1, 1]) {
            const ring = makeMesh(`pilaster_tie_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matIron);
            ring.position.set(sgn * L.pilasterX, L.sconceY, L.wallD * 0.5 + L.pilasterD + 0.008);
            animGroup.add(ring);
        }
        ringGeo.dispose();
    }

    // ---- 8. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.plaqueY, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'shield'] });
    addSocket('top_stack', animGroup, [0, L.wallH, -0.04], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.totalH * 0.5, 0.02],
        halfExtents: [1.0, L.totalH * 0.5, L.wallD * 0.5 + 0.06],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_catwalk_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.catwalkY, catwalkZ],
        halfExtents: [0.99, 0.10, L.catwalkD * 0.5],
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