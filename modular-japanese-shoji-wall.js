// Asset: modular_japanese_shoji_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m seamless modular Japanese shoji wall with dual bypass sliding screens, ranma transom & optional andon lantern.

export const meta = {
    id: 'modular_japanese_shoji_wall',
    name: 'Modular Japanese Shoji Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_shoji_door', 'tiling_wall'],
    sceneTags: ['japanese', 'shoji', 'wall', 'modular', 'sliding_door', 'timber', 'traditional'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_cedar', options: ['hinoki_cedar', 'yakisugi_char', 'kyoto_vermilion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        transomStyle: { type: 'select', group: 'structure', default: 'kumiko_lattice', options: ['kumiko_lattice', 'plaster_shikkui', 'open_slats'] },
        hasLanternSconce: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hinoki Shoji Wall', values: { colorway: 'hinoki_cedar', accentColor: '', wallHeight: 3.0, transomStyle: 'kumiko_lattice', hasLanternSconce: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Plaster Bay', values: { colorway: 'hinoki_cedar', accentColor: '', wallHeight: 2.6, transomStyle: 'plaster_shikkui', hasLanternSconce: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Vermilion Open', values: { colorway: 'kyoto_vermilion', accentColor: '', wallHeight: 3.4, transomStyle: 'kumiko_lattice', hasLanternSconce: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Yakisugi Lantern Night', values: { colorway: 'yakisugi_char', accentColor: '#FF9E2C', wallHeight: 3.0, transomStyle: 'open_slats', hasLanternSconce: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Charred Cedar Slats', values: { colorway: 'yakisugi_char', accentColor: '#D4A24C', wallHeight: 3.2, transomStyle: 'open_slats', hasLanternSconce: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_japanese_corner_post', 'modular_tatami_floor_tile', 'japanese_andon_floor_lamp', 'japanese_tea_low_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_cedar', 'yakisugi_char', 'kyoto_vermilion'], 'hinoki_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const transomStyle = pick(options.transomStyle, ['kumiko_lattice', 'plaster_shikkui', 'open_slats'], 'kumiko_lattice');
    const hasLanternSconce = options.hasLanternSconce !== undefined ? Boolean(options.hasLanternSconce) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, transomStyle, hasLanternSconce, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.45;

    const PALETTES = {
        hinoki_cedar: {
            woodMain: '#B07B4A', woodDark: '#6E4726', plaster: '#EDE4D3',
            stone: '#6B727D', washi: '#FBF5E6', brass: '#D4A24C',
            iron: '#343A42', lantern: '#FFAE42'
        },
        yakisugi_char: {
            woodMain: '#473D38', woodDark: '#2C2522', plaster: '#DDD6C9',
            stone: '#555B64', washi: '#F6EFE0', brass: '#C99846',
            iron: '#262B31', lantern: '#FF9E2C'
        },
        kyoto_vermilion: {
            woodMain: '#A63A2E', woodDark: '#59231D', plaster: '#F2EBD9',
            stone: '#676E78', washi: '#FDF6E8', brass: '#DFB054',
            iron: '#323740', lantern: '#FFB547'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_cedar;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.26,
        plinthH: 0.12,
        corniceH: 0.18,
        postW: 0.14,
        innerW: 1.72,
        trackH: 0.024,
        doorTopY: 2.06,
        kamoiH: 0.12,
        panelW: 0.89,
        panelD: 0.036,
        trackOffsetZ: 0.032,
        slideMax: 0.76
    });

    const doorBotY = L.plinthH + L.trackH;
    const panelH = L.doorTopY - L.trackH - doorBotY;
    const ranmaBotY = L.doorTopY + L.kamoiH;
    const ranmaTopY = L.wallH - L.corniceH;
    const ranmaH = Math.max(0.22, ranmaTopY - ranmaBotY);

    const matWood = makeMat('mat_shoji_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matWoodDark = makeMat('mat_shoji_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matPlaster = makeMat('mat_shoji_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.01,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_shoji_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matWashi = makeMat('mat_shoji_washi', 'cloth_accent', {
        color: pal.washi, roughness: 0.82, metalness: 0.0,
        microTexture: true, microKind: 'cloth',
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: lanternHex, nightEmissiveIntensity: 0.16,
        emissive: nightMode ? lanternHex : '#000000',
        emissiveIntensity: nightMode ? 0.16 : 0.0
    });
    const matBrass = makeMat('mat_shoji_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_shoji_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matLanternGlow = makeMat('mat_shoji_lantern_core', 'emissive_core', {
        color: lanternHex, roughness: 0.16, metalness: 0.02,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_shoji_mon_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.woodDark,
            primaryColor: pal.brass,
            accentColor: pal.washi,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.42, metalness: 0.25, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_cedar;
        const glow = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_shoji_wood) matByName.mat_shoji_wood.color.set(p.woodMain);
        if (matByName.mat_shoji_wood_dark) matByName.mat_shoji_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shoji_plaster) matByName.mat_shoji_plaster.color.set(p.plaster);
        if (matByName.mat_shoji_stone) matByName.mat_shoji_stone.color.set(p.stone);
        if (matByName.mat_shoji_brass) matByName.mat_shoji_brass.color.set(p.brass);
        if (matByName.mat_shoji_washi) {
            matByName.mat_shoji_washi.color.set(p.washi);
            setDayEmissive(matByName.mat_shoji_washi, '#000000', 0.0);
            setNightEmissive(matByName.mat_shoji_washi, glow, 0.16);
        }
        if (matByName.mat_shoji_lantern_core) {
            matByName.mat_shoji_lantern_core.color.set(glow);
            setDayEmissive(matByName.mat_shoji_lantern_core, glow, 0.28);
            setNightEmissive(matByName.mat_shoji_lantern_core, glow, 1.55);
        }
    });

    // 1. Primary Structural Shell (2.000m flush flat-X mating faces, stepped Z to prevent coplanar seams)
    const plinth = markNamedPart(makeMesh(
        'wall_stone_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD + 0.032, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const postH = L.wallH - L.corniceH - L.plinthH;
    const postGeo = makeRoundedBox(L.postW, postH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.016, 0.075, L.wallD + 0.018, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.postW * 0.5);
        const post = markNamedPart(makeMesh(`wall_post_${tag}`, postGeo, matWood));
        post.position.set(px, L.plinthH + postH * 0.5, 0);
        animGroup.add(post);

        const baseCollar = makeMesh(`post_shoe_${tag}`, collarGeo, matIron);
        baseCollar.position.set(px - sgn * 0.008, L.plinthH + 0.042, 0);
        animGroup.add(baseCollar);
    }
    postGeo.dispose();
    collarGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice_beam',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.044, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top cornice rafter dentils (taruki) for top-down & silhouette richness (inset strictly within |x| <= 0.94)
    const rafterGeo = makeRoundedBox(0.056, 0.048, L.wallD + 0.092, 0.008, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const rx = -0.78 + i * 0.312;
        const rafter = makeMesh(`cornice_rafter_${i + 1}`, rafterGeo, matWood);
        rafter.position.set(rx, L.wallH - 0.044, 0);
        animGroup.add(rafter);
    }
    rafterGeo.dispose();

    // Middle kamoi lintel + front/back nageshi tie-beams & brass kugikakushi nail covers
    const kamoi = markNamedPart(makeMesh(
        'wall_kamoi_lintel',
        makeRoundedBox(L.innerW, L.kamoiH, L.wallD - 0.016, 0.010, 1, smooth),
        matWoodDark
    ));
    kamoi.position.set(0, L.doorTopY + L.kamoiH * 0.5, 0);
    animGroup.add(kamoi);

    const nageshiGeo = makeRoundedBox(L.wallW - 0.024, 0.078, 0.028, 0.008, 1, smooth);
    const kugiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.046, 0.018, 0.009, 1, 2.2));
    for (const faceZ of [1, -1]) {
        const fTag = faceZ > 0 ? 'front' : 'back';
        const nageshi = makeMesh(`wall_nageshi_${fTag}`, nageshiGeo, matWood);
        nageshi.position.set(0, L.doorTopY + L.kamoiH * 0.5, faceZ * (L.wallD * 0.5 + 0.008));
        animGroup.add(nageshi);

        for (const [ki, kx] of [[-0.86, 'l'], [0.0, 'c'], [0.86, 'r']]) {
            const kugi = makeMesh(`kugikakushi_${fTag}_${kx}`, kugiGeo, matBrass);
            kugi.position.set(ki, L.doorTopY + L.kamoiH * 0.5, faceZ * (L.wallD * 0.5 + 0.024));
            kugi.rotation.z = Math.PI * 0.25;
            animGroup.add(kugi);
        }
    }
    nageshiGeo.dispose();
    kugiGeo.dispose();

    // Sliding rail guides (shikii sill tracks & upper kamoi tracks)
    const trackGeo = makeRoundedBox(L.innerW, L.trackH, 0.022, 0.004, 1, 2.5);
    for (const [ti, tz] of [['center', 0], ['front', 0.064], ['rear', -0.064]]) {
        const botRail = makeMesh(`shikii_rail_${ti}`, trackGeo, matWoodDark);
        botRail.position.set(0, L.plinthH + L.trackH * 0.5, tz);
        const topRail = makeMesh(`kamoi_rail_${ti}`, trackGeo, matWoodDark);
        topRail.position.set(0, L.doorTopY - L.trackH * 0.5, tz);
        animGroup.add(botRail, topRail);
    }
    trackGeo.dispose();

    // 2. Upper Transom (Ranma) — Structure Knob Variation
    const ranmaY = ranmaBotY + ranmaH * 0.5;
    const ranmaSill = makeMesh('ranma_frame_bot', makeRoundedBox(L.innerW, 0.032, 0.095, 0.006, 1, smooth), matWood);
    ranmaSill.position.set(0, ranmaBotY + 0.016, 0);
    const ranmaTop = makeMesh('ranma_frame_top', makeRoundedBox(L.innerW, 0.032, 0.095, 0.006, 1, smooth), matWood);
    ranmaTop.position.set(0, ranmaTopY - 0.016, 0);
    animGroup.add(ranmaSill, ranmaTop);

    const ranmaInnerH = Math.max(0.14, ranmaH - 0.064);
    if (transomStyle === 'kumiko_lattice') {
        const muntinVGeo = makeRoundedBox(0.022, ranmaInnerH, 0.036, 0.004, 1, 2.5);
        for (let i = 0; i < 7; i++) {
            const mx = -0.66 + i * 0.22;
            const mv = makeMesh(`ranma_kumiko_v_${i + 1}`, muntinVGeo, matWood);
            mv.position.set(mx, ranmaY, 0);
            animGroup.add(mv);
        }
        muntinVGeo.dispose();

        const muntinH = makeMesh('ranma_kumiko_h', makeRoundedBox(L.innerW - 0.04, 0.022, 0.044, 0.004, 1, 2.5), matWood);
        muntinH.position.set(0, ranmaY, 0);
        animGroup.add(muntinH);

        const rCrest = Math.min(0.16, ranmaInnerH * 0.42);
        const crestRing = markNamedPart(makeMesh('ranma_crest_ring', new THREE.TorusGeometry(rCrest, 0.016, 8, 20), matBrass));
        crestRing.position.set(0, ranmaY, 0);
        animGroup.add(crestRing);

        const backScreen = makeMesh('ranma_washi_screen', makeRoundedBox(L.innerW - 0.03, ranmaInnerH - 0.01, 0.010, 0.002, 1, 2.4), matWashi, false);
        backScreen.position.set(0, ranmaY, 0);
        animGroup.add(backScreen);
    } else if (transomStyle === 'plaster_shikkui') {
        const plasterBay = markNamedPart(makeMesh(
            'ranma_plaster_bay',
            makeRecessedPanel(L.innerW - 0.02, ranmaInnerH + 0.02, 0.16, 0.045, 0.055, 0.008),
            matPlaster
        ));
        plasterBay.position.set(0, ranmaY, 0);
        animGroup.add(plasterBay);
    } else {
        const slatGeo = makeRoundedBox(0.026, ranmaInnerH, 0.068, 0.005, 1, 2.4);
        for (let i = 0; i < 11; i++) {
            const sx = -0.75 + i * 0.15;
            const slat = makeMesh(`ranma_slat_${i + 1}`, slatGeo, matWood);
            slat.position.set(sx, ranmaY, 0);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }

    // 3. Dual Bypass Sliding Shoji Doors (Prismatic Slide Joints)
    const buildShojiPanel = (sideTag, parentNode) => {
        const stileW = 0.056;
        const railH = 0.056;
        const kickH = 0.42;
        const innerW = L.panelW - stileW * 2;
        const upperH = panelH - kickH - railH * 2;
        const upperCenterY = kickH + railH + upperH * 0.5;

        const stileGeo = makeRoundedBox(stileW, panelH, L.panelD, 0.006, 1, smooth);
        for (const sgn of [-1, 1]) {
            const st = makeMesh(`shoji_${sideTag}_stile_${sgn < 0 ? 'l' : 'r'}`, stileGeo, matWood);
            st.position.set(sgn * (L.panelW * 0.5 - stileW * 0.5), panelH * 0.5, 0);
            parentNode.add(st);
        }
        stileGeo.dispose();

        const railGeo = makeRoundedBox(innerW, railH, L.panelD - 0.004, 0.005, 1, smooth);
        for (const [rTag, ry] of [['bot', railH * 0.5], ['mid', kickH + railH * 0.5], ['top', panelH - railH * 0.5]]) {
            const rail = makeMesh(`shoji_${sideTag}_rail_${rTag}`, railGeo, matWood);
            rail.position.set(0, ry, 0);
            parentNode.add(rail);
        }
        railGeo.dispose();

        const kickBoard = markNamedPart(makeMesh(
            `shoji_${sideTag}_kickboard`,
            makeRoundedBox(innerW, kickH - railH, L.panelD - 0.012, 0.005, 1, smooth),
            matWoodDark
        ));
        kickBoard.position.set(0, railH + (kickH - railH) * 0.5, 0);
        parentNode.add(kickBoard);

        const washiSheet = markNamedPart(makeMesh(
            `shoji_${sideTag}_washi`,
            makeRoundedBox(innerW + 0.004, upperH + 0.004, 0.008, 0.002, 1, 2.4),
            matWashi,
            false
        ));
        washiSheet.position.set(0, upperCenterY, 0);
        parentNode.add(washiSheet);

        // Kumiko muntin grid (stepped cleanly outside washi paper in Z to prevent Z-fighting)
        const vBarGeo = makeRoundedBox(0.016, upperH, 0.022, 0.003, 1, 2.4);
        for (let i = 1; i <= 3; i++) {
            const vx = -innerW * 0.5 + (innerW * i) / 4;
            const vb = makeMesh(`shoji_${sideTag}_kumiko_v_${i}`, vBarGeo, matWood);
            vb.position.set(vx, upperCenterY, 0);
            parentNode.add(vb);
        }
        vBarGeo.dispose();

        const hBarGeo = makeRoundedBox(innerW, 0.016, 0.026, 0.003, 1, 2.4);
        for (let i = 1; i <= 4; i++) {
            const hy = kickH + railH + (upperH * i) / 5;
            const hb = makeMesh(`shoji_${sideTag}_kumiko_h_${i}`, hBarGeo, matWood);
            hb.position.set(0, hy, 0);
            parentNode.add(hb);
        }
        hBarGeo.dispose();

        // Recessed brass hikite finger pulls on both front & back faces
        const pullX = sideTag === 'l' ? -L.panelW * 0.5 + stileW + 0.055 : L.panelW * 0.5 - stileW - 0.055;
        const pullY = Math.min(0.92, kickH + 0.34);
        const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.092, 0.012, 0.008, 1, 2.3));
        for (const fz of [1, -1]) {
            const pull = makeMesh(`shoji_${sideTag}_hikite_${fz > 0 ? 'f' : 'b'}`, pullGeo, matBrass);
            pull.position.set(pullX, pullY, fz * (L.panelD * 0.5 + 0.003));
            parentNode.add(pull);
        }
        pullGeo.dispose();
    };

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-0.415, doorBotY, L.trackOffsetZ], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.slideMax] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_slide_offset', [0, 0, 0], [openAmount * L.slideMax, 0, 0]);
    buildShojiPanel('l', doorLOff);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [0.415, doorBotY, -L.trackOffsetZ], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.slideMax, 0] }, defaultOpenRatio: 0
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_slide_offset', [0, 0, 0], [0, 0, 0]);
    buildShojiPanel('r', doorROff);

    // 4. Right Pillar Carved Mon Crest Plaque + Canvas Decal
    const plaque = markNamedPart(makeMesh(
        'pillar_mon_plaque',
        makeRoundedBox(0.11, 0.14, 0.022, 0.008, 1, smooth),
        matWoodDark
    ));
    plaque.position.set(0.92, 1.66, L.wallD * 0.5 + 0.009);
    animGroup.add(plaque);
    mountSurfaceDecal('pillar_mon_decal', plaque, crestDecalMat, [0.088, 0.088], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 5. Optional Wall-Mounted Andon Lantern Sconce (Structure Knob)
    if (hasLanternSconce) {
        const lanX = -0.90;
        const lanY = 1.78;
        const lanZ = L.wallD * 0.5 + 0.135;

        const wallPlate = makeMesh('andon_wall_plate', makeRoundedBox(0.088, 0.22, 0.024, 0.008, 1, smooth), matWoodDark);
        wallPlate.position.set(lanX, lanY, L.wallD * 0.5 + 0.010);
        const arm = makeMesh('andon_bracket_arm', makeRoundedBox(0.036, 0.036, 0.14, 0.006, 1, 2.5), matIron);
        arm.position.set(lanX, lanY + 0.075, L.wallD * 0.5 + 0.075);
        const lanBase = makeMesh('andon_base', makeRoundedBox(0.132, 0.026, 0.132, 0.007, 1, smooth), matWoodDark);
        lanBase.position.set(lanX, lanY - 0.11, lanZ);
        const lanCap = markNamedPart(makeMesh('andon_cap', makeRoundedBox(0.156, 0.034, 0.156, 0.010, { segments: 1, smoothness: smooth, taper: 0.72 }), matWoodDark));
        lanCap.position.set(lanX, lanY + 0.115, lanZ);
        const lanCore = markNamedPart(makeMesh('andon_paper_core', makeRoundedBox(0.096, 0.19, 0.096, 0.010, 1, 2.4), matLanternGlow, false));
        lanCore.position.set(lanX, lanY, lanZ);
        animGroup.add(wallPlate, arm, lanBase, lanCap, lanCore);

        const strutGeo = makeRoundedBox(0.016, 0.21, 0.016, 0.004, 1, 2.4);
        for (const sx of [-0.052, 0.052]) {
            for (const sz of [-0.052, 0.052]) {
                const strut = makeMesh(`andon_strut_${sx < 0 ? 'l' : 'r'}_${sz < 0 ? 'b' : 'f'}`, strutGeo, matWood);
                strut.position.set(lanX + sx, lanY, lanZ + sz);
                animGroup.add(strut);
            }
        }
        strutGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.92, 1.38, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(cornice, { name: 'col_cornice', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLOff, { name: 'col_shoji_door_l', type: 'box', parentNode: doorLOff, layer: 'mechanism' });
    addAutoCollider(doorROff, { name: 'col_shoji_door_r', type: 'box', parentNode: doorROff, layer: 'mechanism' });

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