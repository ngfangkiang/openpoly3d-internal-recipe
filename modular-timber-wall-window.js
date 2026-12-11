// Asset: modular_timber_wall_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked half-timbered cottage wall with stone dado, recessed mullioned window,
// dual hinged shutters (door_l_pivot / door_r_pivot), optional sill flower box, and 3 top trim styles.

export const meta = {
    id: 'modular_timber_wall_window',
    name: 'Modular Timber Wall Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall', 'window_sill_mount'],
    sceneTags: ['timber', 'wall', 'window', 'modular', 'cottage', 'village', 'half_timber', 'shutters'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cottage_oak', options: ['cottage_oak', 'alpine_cedar', 'tudor_charcoal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'timber_eave', options: ['timber_eave', 'cornice', 'flat_beam'] },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cottage Oak Eave',
            values: { colorway: 'cottage_oak', accentColor: '', wallHeight: 3.0, hasFlowerBox: true, topTrimStyle: 'timber_eave', openAmount: 0.75, nightMode: false }
        },
        compact_min: {
            label: 'Low Closed Wall',
            values: { colorway: 'cottage_oak', accentColor: '', wallHeight: 2.6, hasFlowerBox: false, topTrimStyle: 'flat_beam', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Alpine Cornice',
            values: { colorway: 'alpine_cedar', accentColor: '', wallHeight: 3.4, hasFlowerBox: true, topTrimStyle: 'cornice', openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Tudor Night',
            values: { colorway: 'tudor_charcoal', accentColor: '#FF9E2C', wallHeight: 3.0, hasFlowerBox: true, topTrimStyle: 'cornice', openAmount: 0.85, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tudor Half-Open',
            values: { colorway: 'tudor_charcoal', accentColor: '#E05A6D', wallHeight: 3.2, hasFlowerBox: false, topTrimStyle: 'timber_eave', openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_timber_wall_solid',
        'modular_timber_wall_door',
        'modular_timber_corner_post',
        'modular_timber_roof_gable'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
        makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cottage_oak', 'alpine_cedar', 'tudor_charcoal'], 'cottage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['timber_eave', 'cornice', 'flat_beam'], 'timber_eave');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasFlowerBox, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cottage_oak: {
            plaster: '#EDE2CE',
            stone: '#7E848C',
            stoneTrim: '#636972',
            wood: '#8F5E36',
            woodDark: '#633F22',
            shutter: '#5B7B58',
            iron: '#343A42',
            brass: '#D4A24C',
            glass: '#8FD3F4',
            glow: '#FFAE42',
            blossom: '#E85D75',
            foliage: '#4C8F43'
        },
        alpine_cedar: {
            plaster: '#F3ECE0',
            stone: '#8B857B',
            stoneTrim: '#6B655D',
            wood: '#A66C3E',
            woodDark: '#754927',
            shutter: '#9C4A3B',
            iron: '#383E46',
            brass: '#D9AD54',
            glass: '#9AD8F5',
            glow: '#FFB347',
            blossom: '#F2C14E',
            foliage: '#3D7E42'
        },
        tudor_charcoal: {
            plaster: '#E6DFD2',
            stone: '#6B717A',
            stoneTrim: '#4E545D',
            wood: '#4A382B',
            woodDark: '#33261D',
            shutter: '#3F566E',
            iron: '#2C323A',
            brass: '#CCA04A',
            glass: '#82C8EA',
            glow: '#FF9E2C',
            blossom: '#E05A6D',
            foliage: '#3B7847'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cottage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.54,
        topBeamH: 0.16,
        winW: 0.88,
        winH: 1.12,
        winBotY: 0.96,
        winTopY: 2.08,
        sillH: 0.085,
        sillD: 0.48,
        shutterW: 0.43,
        shutterH: 1.09,
        shutterD: 0.044,
        postW: 0.14,
        maxOpenRad: 2.618,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPlaster = makeMat('mat_timber_plaster', 'primary_surface', {
        color: pal.plaster,
        roughness: 0.86,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microKind: 'stone'
    });
    const matStone = makeMat('mat_timber_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.90,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matStoneTrim = makeMat('mat_timber_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim,
        roughness: 0.86,
        metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_timber_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matWoodDark = makeMat('mat_timber_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.76,
        metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matShutter = makeMat('mat_timber_shutter', 'secondary_trim', {
        color: pal.shutter,
        roughness: 0.68,
        metalness: 0.04,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_timber_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_timber_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_timber_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.18,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matWindowCore = makeMat('mat_timber_window_core', 'emissive_core', {
        color: nightMode ? glowHex : '#5E7285',
        roughness: 0.22,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matSoil = makeMat('mat_timber_soil', 'stone_mineral', {
        color: '#4B3626',
        roughness: 0.92,
        metalness: 0.0
    });
    const matFoliage = makeMat('mat_timber_foliage', 'cloth_accent', {
        color: pal.foliage,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth'
    });
    const matBlossom = makeMat('mat_timber_blossom', 'cloth_accent', {
        color: blossomHex,
        roughness: 0.52,
        metalness: 0.02
    });

    const matPlaque = makeCanvasDecal('mat_timber_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#5D3B20';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F5E8CE';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EST. 1482', w * 0.5, h * 0.52, w - 56);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cottage_oak;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.blossom);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_timber_plaster) matByName.mat_timber_plaster.color.set(p.plaster);
        if (matByName.mat_timber_stone) matByName.mat_timber_stone.color.set(p.stone);
        if (matByName.mat_timber_stone_trim) matByName.mat_timber_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_timber_wood) matByName.mat_timber_wood.color.set(p.wood);
        if (matByName.mat_timber_wood_dark) matByName.mat_timber_wood_dark.color.set(p.woodDark);
        if (matByName.mat_timber_shutter) matByName.mat_timber_shutter.color.set(p.shutter);
        if (matByName.mat_timber_iron) matByName.mat_timber_iron.color.set(p.iron);
        if (matByName.mat_timber_brass) matByName.mat_timber_brass.color.set(p.brass);
        if (matByName.mat_timber_glass) matByName.mat_timber_glass.color.set(p.glass);
        if (matByName.mat_timber_foliage) matByName.mat_timber_foliage.color.set(p.foliage);
        if (matByName.mat_timber_blossom) matByName.mat_timber_blossom.color.set(bHex);
        if (matByName.mat_timber_window_core) {
            matByName.mat_timber_window_core.color.set(isNight ? gHex : '#5E7285');
            setDayEmissive(matByName.mat_timber_window_core, gHex, 0.08);
            setNightEmissive(matByName.mat_timber_window_core, gHex, 1.35);
        }
    });

    // --- 1. Primary 2.000m Grid-Locked Structural Wall Core (Zero Coplanar Overlap) ---
    const dadoBase = markNamedPart(makeMesh(
        'wall_stone_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const apronH = L.winBotY - L.dadoH;
    const plasterApron = markNamedPart(makeMesh(
        'wall_plaster_apron',
        makeRoundedBox(L.wallW, apronH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    plasterApron.position.set(0, L.dadoH + apronH * 0.5, 0);
    animGroup.add(plasterApron);

    const sidePierW = (L.wallW - L.winW) * 0.5;
    const pierGeo = makeRoundedBox(sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matPlaster));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const headerH = L.wallH - L.topBeamH - L.winTopY;
    const wallHeader = markNamedPart(makeMesh(
        'wall_plaster_header',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    wallHeader.position.set(0, L.winTopY + headerH * 0.5, 0);
    animGroup.add(wallHeader);

    const topTieBeam = markNamedPart(makeMesh(
        'wall_top_tie_beam',
        makeRoundedBox(L.wallW, L.topBeamH, L.wallD + 0.04, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWood
    ));
    topTieBeam.position.set(0, L.wallH - L.topBeamH * 0.5, 0);
    animGroup.add(topTieBeam);

    // --- 2. Secondary Half-Timber Framing, Ashlar Relief & Top Trim Variants (All inset |x| <= 0.996m) ---
    const dadoRail = markNamedPart(makeMesh(
        'timber_dado_rail',
        makeRoundedBox(L.wallW - 0.008, 0.095, L.wallD + 0.056, 0.012, 1, L.smooth),
        matWood
    ));
    dadoRail.position.set(0, L.dadoH + 0.03, 0);
    animGroup.add(dadoRail);

    const postH = L.wallH - L.dadoH - L.topBeamH;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.wallD + 0.048, 0.014, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`timber_corner_post_${tag}`, postGeo, matWood));
        post.position.set(sgn * (L.wallW * 0.5 - L.postW * 0.5 - 0.004), L.dadoH + postH * 0.5, 0);
        animGroup.add(post);

        const basePlinth = makeMesh(
            `stone_corner_plinth_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.03, L.dadoH - 0.02, L.wallD + 0.064, 0.012, 1, L.smooth)),
            matStoneTrim
        );
        basePlinth.position.set(sgn * (L.wallW * 0.5 - L.postW * 0.5 - 0.019), (L.dadoH - 0.02) * 0.5, 0);
        animGroup.add(basePlinth);

        // Diagonal half-timber braces on upper header & lower apron (front + back)
        for (const zSign of [1, -1]) {
            const zFace = zSign * (L.wallD * 0.5 + 0.012);
            const sideTag = zSign > 0 ? 'f' : 'b';
            makeStrutBetween(
                `timber_brace_up_${tag}_${sideTag}`,
                [sgn * 0.86, L.winTopY + 0.06, zFace],
                [sgn * 0.56, L.wallH - L.topBeamH - 0.04, zFace],
                [0.036, 0.036],
                matWoodDark,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `timber_brace_low_${tag}_${sideTag}`,
                [sgn * 0.86, L.dadoH + 0.08, zFace],
                [sgn * 0.52, L.winBotY - 0.02, zFace],
                [0.034, 0.034],
                matWoodDark,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
        }
    }
    postGeo.dispose();

    // Deterministic chiseled ashlar relief blocks on front & back stone dado
    const ashlarSpecs = [
        [-0.62, 0.20, L.wallD * 0.5 + 0.022, 0.24, 0.13],
        [0.06, 0.34, L.wallD * 0.5 + 0.022, 0.28, 0.12],
        [0.58, 0.18, L.wallD * 0.5 + 0.022, 0.22, 0.13],
        [-0.28, 0.24, -(L.wallD * 0.5 + 0.022), 0.26, 0.12],
        [0.44, 0.36, -(L.wallD * 0.5 + 0.022), 0.24, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stoneBlock = makeMesh(
            `dado_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.022, 0.008, 1, 2.4)),
            matStoneTrim
        );
        stoneBlock.position.set(ax, ay, az);
        stoneBlock.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(stoneBlock);
    }

    // Top trim structural variants (strictly inset within |x| <= 0.996m)
    if (topTrimStyle === 'timber_eave') {
        const eavePts = [[-0.28, -0.06], [0.28, -0.06], [0.22, 0.06], [-0.22, 0.06]];
        const eaveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eavePts, L.wallW - 0.008, 0.012, { axis: 'x', cornerRadius: 0.010 }));
        const eaveCap = markNamedPart(makeMesh('wall_timber_eave_cap', eaveGeo, matWoodDark));
        eaveCap.position.set(0, L.wallH - 0.03, 0.04);
        animGroup.add(eaveCap);
        eaveGeo.dispose();

        const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.15, 0.14, 0.012, 1, L.smooth));
        for (const [ci, cx] of [-0.74, 0.0, 0.74].entries()) {
            const corbel = makeMesh(`eave_corbel_${ci + 1}`, corbelGeo, matWoodDark);
            corbel.position.set(cx, L.wallH - L.topBeamH - 0.06, L.wallD * 0.5 + 0.06);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'cornice') {
        const corniceMolding = markNamedPart(makeMesh(
            'wall_top_cornice',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.11, L.wallD + 0.13, 0.014, 1, L.smooth)),
            matWoodDark
        ));
        corniceMolding.position.set(0, L.wallH - 0.055, 0.015);
        animGroup.add(corniceMolding);

        const dentilGeo = makeRoundedBox(0.075, 0.065, 0.055, 0.008, 1, L.smooth);
        for (let di = 0; di < 7; di++) {
            const dx = -0.78 + di * 0.26;
            const dentil = makeMesh(`cornice_dentil_${di + 1}`, dentilGeo, matWood);
            dentil.position.set(dx, L.wallH - 0.135, L.wallD * 0.5 + 0.045);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();
    }

    // Heritage timber plaque mounted on upper header (front +Z)
    if (headerH >= 0.34) {
        const plaqueMesh = mountSurfaceDecal('header_heritage_plaque', wallHeader, matPlaque, [0.38, 0.18], {
            face: '+z',
            surfaceOffset: 0.005,
            offsetUV: [0, 0],
            conformToSurface: 'auto'
        });
        if (plaqueMesh) markNamedPart(plaqueMesh);
    }

    // --- 3. Recessed Window Bay, Casing, Sill, Glass & Mullions (Both Front & Back Detailed) ---
    const windowRecess = markNamedPart(makeMesh(
        'window_recess_frame',
        makeRecessedPanel(L.winW + 0.04, L.winH + 0.04, L.wallD + 0.048, 0.065, 0.14, 0.010, { omitBack: true }),
        matWoodDark
    ));
    windowRecess.position.set(0, L.winBotY + L.winH * 0.5, 0);
    windowRecess.userData.aoOccluder = false;
    animGroup.add(windowRecess);

    const winLintel = markNamedPart(makeMesh(
        'window_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.22, 0.11, L.wallD + 0.075, 0.014, 1, L.smooth)),
        matWoodDark
    ));
    winLintel.position.set(0, L.winTopY + 0.045, 0);
    animGroup.add(winLintel);

    const winSill = markNamedPart(makeMesh(
        'window_sill_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.24, L.sillH, L.sillD, 0.014, 2, L.smooth)),
        matWoodDark
    ));
    winSill.position.set(0, L.winBotY - L.sillH * 0.42, 0.04);
    animGroup.add(winSill);

    const sillBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.13, 0.11, 0.012, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brk = makeMesh(`window_sill_corbel_${tag}`, sillBracketGeo, matWood);
        brk.position.set(sgn * (L.winW * 0.5 - 0.04), L.winBotY - L.sillH - 0.055, L.wallD * 0.5 + 0.055);
        animGroup.add(brk);
    }
    sillBracketGeo.dispose();

    // Inner warm core + dual glass panes + stepped mullions (zero coplanar crossing)
    const winCore = markNamedPart(makeMesh(
        'window_glow_core',
        makeRoundedBox(L.winW - 0.08, L.winH - 0.08, 0.018, 0.004, 1, 2.2),
        matWindowCore,
        false
    ));
    winCore.position.set(0, L.winBotY + L.winH * 0.5, 0);
    animGroup.add(winCore);

    const glassGeo = makeRoundedBox(L.winW - 0.07, L.winH - 0.07, 0.010, 0.002, 1, 2.2);
    for (const [gi, gz] of [0.024, -0.024].entries()) {
        const gMesh = makeMesh(`window_glass_pane_${gi + 1}`, glassGeo, matGlass, false);
        gMesh.position.set(0, L.winBotY + L.winH * 0.5, gz);
        animGroup.add(gMesh);
    }
    glassGeo.dispose();

    // Center vertical mullion (z thickness 0.078) + horizontal transom (z thickness 0.066 — stepped 6mm per side)
    const mullionV = markNamedPart(makeMesh(
        'window_mullion_v',
        makeRoundedBox(0.048, L.winH - 0.04, 0.078, 0.008, 1, L.smooth),
        matWood
    ));
    mullionV.position.set(0, L.winBotY + L.winH * 0.5, 0);
    animGroup.add(mullionV);

    const mullionH = markNamedPart(makeMesh(
        'window_mullion_h',
        makeRoundedBox(L.winW - 0.04, 0.046, 0.066, 0.008, 1, L.smooth),
        matWood
    ));
    mullionH.position.set(0, L.winBotY + L.winH * 0.54, 0);
    animGroup.add(mullionH);

    const muntinGeoV = makeRoundedBox(0.020, L.winH - 0.06, 0.056, 0.004, 1, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mV = makeMesh(`window_muntin_v_${tag}`, muntinGeoV, matWoodDark);
        mV.position.set(sgn * (L.winW * 0.24), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(mV);
    }
    muntinGeoV.dispose();

    // --- 4. Dual Hinged Wooden Shutters (door_l_pivot & door_r_pivot, Zero Open-State Clipping) ---
    const hingeZ = L.wallD * 0.5 + 0.052;
    const hingeX = L.winW * 0.5 + 0.015;
    const shutterOffsets = [];

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const limDeg = sgn > 0 ? [0, 150] : [-150, 0];
        const sPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * hingeX, L.winBotY, hingeZ], {
            role: 'shutter_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: limDeg },
            defaultOpenRatio: openAmount
        }));

        const openRotY = sgn * openAmount * L.maxOpenRad;
        const sOff = makeOffsetGroup(sPivot, `shutter_${tag}_open_offset`, { rot: [0, openRotY, 0] });
        shutterOffsets.push({ tag, node: sOff });

        // Leaf extends inward toward x = 0 in closed pose (-sgn * shutterW)
        const leafCenterX = -sgn * (L.shutterW * 0.5);
        const leafPanel = markNamedPart(makeMesh(
            `shutter_leaf_${tag}`,
            makeRecessedPanel(L.shutterW, L.shutterH, L.shutterD, 0.055, 0.014, 0.008),
            matShutter
        ));
        leafPanel.position.set(leafCenterX, L.shutterH * 0.5 + 0.015, 0);
        sOff.add(leafPanel);

        // Horizontal timber cross-ledges + wrought-iron strap hinges + hinge barrels
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW * 0.72, 0.052, L.shutterD + 0.016, 0.006, 1, 2.6));
        const pinGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.095, 8);
        for (const [si, sy] of [[1, 0.24], [2, 0.86]]) {
            const strap = makeMesh(`shutter_iron_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(-sgn * (L.shutterW * 0.38), sy, 0.002);
            sOff.add(strap);

            const pin = makeMesh(`shutter_hinge_pin_${tag}_${si}`, pinGeo, matIron);
            pin.position.set(0, sy, -0.008);
            sOff.add(pin);
        }
        strapGeo.dispose();
        pinGeo.dispose();

        // Brass pull ring on inner meeting stile
        const ringGeo = new THREE.TorusGeometry(0.032, 0.008, 6, 12);
        const pullRing = makeMesh(`shutter_handle_${tag}`, ringGeo, matBrass);
        pullRing.position.set(-sgn * (L.shutterW - 0.065), L.shutterH * 0.5, L.shutterD * 0.5 + 0.012);
        sOff.add(pullRing);
        ringGeo.dispose();
    }

    // --- 5. Optional Timber Sill Flower Box (Structure Knob) ---
    if (hasFlowerBox) {
        const boxW = L.winW - 0.04;
        const boxH = 0.17;
        const boxD = 0.20;
        const boxY = L.winBotY - 0.03;
        const boxZ = L.wallD * 0.5 + 0.145;

        const planter = markNamedPart(makeMesh(
            'window_flower_box',
            bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.014, 2, L.smooth, 1.12)),
            matWood
        ));
        planter.position.set(0, boxY, boxZ);
        animGroup.add(planter);

        const soilBed = makeMesh(
            'flower_box_soil',
            makeRoundedBox(boxW - 0.045, 0.04, boxD - 0.045, 0.008, 1, 2.2),
            matSoil
        );
        soilBed.position.set(0, boxY + boxH * 0.44, boxZ);
        animGroup.add(soilBed);

        const bandGeo = makeRoundedBox(0.032, boxH + 0.012, boxD + 0.016, 0.006, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const band = makeMesh(`flower_box_iron_band_${sgn > 0 ? 'l' : 'r'}`, bandGeo, matIron);
            band.position.set(sgn * (boxW * 0.34), boxY, boxZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // Sculpted foliage tufts + vinyl blossoms
        for (const [fi, fx] of [-0.26, 0.0, 0.26].entries()) {
            const clump = makeGroundFoliageClump(`flower_box_foliage_${fi + 1}`, matFoliage, {
                blades: 7,
                width: 0.055,
                height: 0.14,
                tiltDeg: 26
            });
            clump.position.set(fx, boxY + boxH * 0.46, boxZ + (fi === 1 ? 0.01 : -0.01));
            animGroup.add(clump);
        }

        const blossomCoords = [[-0.29, 0.12, 0.03], [-0.11, 0.14, -0.02], [0.10, 0.13, 0.03], [0.28, 0.12, -0.01]];
        const rBlossom = 0.042;
        const blossomGeo = makeSmoothBlob(rBlossom, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, seed: 41 });
        for (let bi = 0; bi < blossomCoords.length; bi++) {
            const [bx, by, bz] = blossomCoords[bi];
            const bloom = makeMesh(`flower_box_blossom_${bi + 1}`, blossomGeo, matBlossom);
            bloom.position.set(bx, boxY + boxH * 0.46 + by, boxZ + bz);
            animGroup.add(bloom);
        }
        blossomGeo.dispose();
    }

    // --- 6. Standard Modular 2m Sockets & Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.02, L.wallD * 0.5 + 0.14], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0.72, L.winTopY - 0.22, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.02],
        layer: 'architecture'
    });
    for (const { tag, node } of shutterOffsets) {
        addAutoCollider(node, { name: `col_shutter_${tag}`, type: 'box', parentNode: node, layer: 'mechanism' });
    }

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