// Asset: modular_stone_wall_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m seamless modular stone wall with recessed leaded-glass casement window, articulated timber shutters, and optional flower box.

export const meta = {
    id: 'modular_stone_wall_window',
    name: 'Modular Stone Wall Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall', 'window_sill_mount'],
    sceneTags: ['stone', 'wall', 'window', 'modular', 'medieval', 'architecture', 'shutters'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_keep', options: ['granite_keep', 'sandstone_manor', 'mossy_abbey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasWindowBox: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_cornice', options: ['dentil_cornice', 'battlement_crenel', 'plain_coping'] },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Keep Window',
            values: { colorway: 'granite_keep', accentColor: '', wallHeight: 3.0, hasWindowBox: true, topTrimStyle: 'dentil_cornice', openAmount: 0.35, nightMode: false }
        },
        compact_min: {
            label: 'Low Shuttered Wall',
            values: { colorway: 'granite_keep', accentColor: '', wallHeight: 2.6, hasWindowBox: false, topTrimStyle: 'plain_coping', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Battlement Window',
            values: { colorway: 'sandstone_manor', accentColor: '', wallHeight: 3.4, hasWindowBox: true, topTrimStyle: 'battlement_crenel', openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Candlelit Night Window',
            values: { colorway: 'granite_keep', accentColor: '#FF9E2C', wallHeight: 3.0, hasWindowBox: false, topTrimStyle: 'dentil_cornice', openAmount: 0.65, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Abbey Casement',
            values: { colorway: 'mossy_abbey', accentColor: '#3FB950', wallHeight: 3.2, hasWindowBox: true, topTrimStyle: 'plain_coping', openAmount: 0.8, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'modular_stone_wall_plain', 'modular_stone_wall_corner', 'modular_timber_balcony_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_keep', 'sandstone_manor', 'mossy_abbey'], 'granite_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasWindowBox = options.hasWindowBox !== undefined ? Boolean(options.hasWindowBox) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_cornice', 'battlement_crenel', 'plain_coping'], 'dentil_cornice');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasWindowBox, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_keep: {
            stone: '#7A828E', trim: '#58606D', wood: '#8C5B34', woodDark: '#5E3A20',
            iron: '#343A44', brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C',
            foliage: '#4A9342', blossom: '#E05A6D', soil: '#4B3626'
        },
        sandstone_manor: {
            stone: '#C6AE87', trim: '#9B835E', wood: '#9C6B3F', woodDark: '#6B4524',
            iron: '#3B4048', brass: '#D9AA4E', glass: '#9CD8F2', glow: '#FFB142',
            foliage: '#58A348', blossom: '#F07167', soil: '#5A412B'
        },
        mossy_abbey: {
            stone: '#66756A', trim: '#4A574E', wood: '#704D32', woodDark: '#4D331E',
            iron: '#2E353C', brass: '#C49A48', glass: '#7FC9D9', glow: '#3FB950',
            foliage: '#3D8249', blossom: '#E8B84B', soil: '#3F3022'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_keep;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        winW: 0.96,
        winBotY: 1.06,
        winTopY: 2.22,
        winH: 1.16,
        pierW: 0.52,
        shutterW: 0.468,
        shutterH: 1.12,
        shutterD: 0.042,
        sillZ: 0.018
    });

    const matStone = makeMat('mat_win_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: roleProfile.roughnessLadder.primary || 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_win_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_win_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03
    });
    const matWoodDark = makeMat('mat_win_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.76,
        metalness: 0.03
    });
    const matIron = makeMat('mat_win_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_win_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_win_glass', 'glass_clear', {
        color: nightMode ? glowHex : pal.glass,
        roughness: 0.12,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.25 : 0.04,
        dayEmissive: pal.glass,
        dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const matFlame = makeMat('mat_win_lantern_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matFoliage = makeMat('mat_win_foliage', 'cloth_accent', {
        color: pal.foliage,
        roughness: 0.78,
        metalness: 0.01
    });
    const matBlossom = makeMat('mat_win_blossom', 'cloth_accent', {
        color: pal.blossom,
        roughness: 0.52,
        metalness: 0.02
    });
    const matSoil = makeMat('mat_win_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.92,
        metalness: 0.0
    });

    const matCrest = makeCanvasDecal('mat_mason_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4B525E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.68, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.32, h * 0.5);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.72, metalness: 0.15, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_keep;
        const g = rHex(applied.accentColor, p.glow);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_win_stone) matByName.mat_win_stone.color.set(p.stone);
        if (matByName.mat_win_trim) matByName.mat_win_trim.color.set(p.trim);
        if (matByName.mat_win_wood) matByName.mat_win_wood.color.set(p.wood);
        if (matByName.mat_win_wood_dark) matByName.mat_win_wood_dark.color.set(p.woodDark);
        if (matByName.mat_win_iron) matByName.mat_win_iron.color.set(p.iron);
        if (matByName.mat_win_brass) matByName.mat_win_brass.color.set(p.brass);
        if (matByName.mat_win_foliage) matByName.mat_win_foliage.color.set(p.foliage);
        if (matByName.mat_win_blossom) matByName.mat_win_blossom.color.set(p.blossom);
        if (matByName.mat_win_soil) matByName.mat_win_soil.color.set(p.soil);
        if (matByName.mat_win_glass) {
            matByName.mat_win_glass.color.set(isNight ? g : p.glass);
            setDayEmissive(matByName.mat_win_glass, p.glass, 0.04);
            setNightEmissive(matByName.mat_win_glass, g, 1.25);
        }
        if (matByName.mat_win_lantern_core) {
            matByName.mat_win_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_win_lantern_core, g, 0.30);
            setNightEmissive(matByName.mat_win_lantern_core, g, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Wall Masonry (Non-Overlapping Slabs, flatAxes: ['x']) ----
    const bodyH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, bodyH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), bodyH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const spandrel = markNamedPart(makeMesh(
        'wall_spandrel_bot',
        makeRoundedBox(L.winW, L.winBotY, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    spandrel.position.set(0, L.winBotY * 0.5, 0);
    animGroup.add(spandrel);

    const headerH = bodyH - L.winTopY;
    const header = markNamedPart(makeMesh(
        'wall_header_top',
        makeRoundedBox(L.winW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    header.position.set(0, L.winTopY + headerH * 0.5, 0);
    animGroup.add(header);

    // ---- 2. 3-Tier Architectural Trim (Dado Plinth, Pilasters, Sill, Lintel, Cornice) ----
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW - 0.008, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.010, 0.052, L.wallD + 0.072, 0.012, 1, 2.5)),
        matTrim
    );
    dadoCap.position.set(0, L.dadoH + 0.026, 0);
    animGroup.add(dadoCap);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, L.winH + 0.14, L.wallD + 0.052, 0.014, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.winW * 0.5 + 0.075), L.winBotY + L.winH * 0.5 + 0.01, 0);
        animGroup.add(pilaster);
    }
    pilasterGeo.dispose();

    const winSill = markNamedPart(makeMesh(
        'window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.34, 0.092, L.wallD + 0.11, 0.014, 1, 2.5)),
        matTrim
    ));
    winSill.position.set(0, L.winBotY - 0.042, L.sillZ);
    animGroup.add(winSill);

    const winLintel = markNamedPart(makeMesh(
        'window_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.32, 0.11, L.wallD + 0.084, 0.014, 1, 2.5)),
        matTrim
    ));
    winLintel.position.set(0, L.winTopY + 0.055, 0);
    animGroup.add(winLintel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.115, 0.135], [0.115, 0.135], [0.082, -0.125], [-0.082, -0.125]],
        L.wallD + 0.112,
        0.012,
        { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('window_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.winTopY + 0.068, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('mason_crest_decal', keystone, matCrest, [0.12, 0.12], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Upper Cornice & Top Trim Variations (strictly locked to x in [-1.0, +1.0])
    const corniceBodyH = 0.15;
    const corniceCapH = L.corniceH - corniceBodyH;
    const corniceMain = markNamedPart(makeMesh(
        'wall_cornice_main',
        makeRoundedBox(L.wallW, corniceBodyH, L.wallD + 0.062, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMain.position.set(0, bodyH + corniceBodyH * 0.5, 0);
    animGroup.add(corniceMain);

    const corniceCap = makeMesh(
        'wall_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, corniceCapH, L.wallD + 0.098, 0.014, 1, 2.5)),
        matTrim
    );
    corniceCap.position.set(0, bodyH + corniceBodyH + corniceCapH * 0.5, 0);
    animGroup.add(corniceCap);

    if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = makeRoundedBox(0.11, 0.068, 0.048, 0.008, 1, 2.5);
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (let i = 0; i < 7; i++) {
                const dx = -0.81 + i * 0.27;
                const dentil = makeMesh(`cornice_dentil_${zTag}_${i + 1}`, dentilGeo, matTrim);
                dentil.position.set(dx, bodyH - 0.022, zSgn * (L.wallD * 0.5 + 0.018));
                animGroup.add(dentil);
            }
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'battlement_crenel') {
        const merlonGeo = makeRoundedBox(0.44, 0.24, L.wallD + 0.032, 0.014, 1, 2.5);
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.47, 0.048, L.wallD + 0.062, 0.010, 1, 2.5));
        for (const [idx, mx] of [-0.68, 0.0, 0.68].entries()) {
            const merlon = makeMesh(`battlement_merlon_${idx + 1}`, merlonGeo, matStone);
            merlon.position.set(mx, L.wallH + 0.105, 0);
            const mCap = makeMesh(`battlement_cap_${idx + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(mx, L.wallH + 0.242, 0);
            animGroup.add(merlon, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    }

    // ---- 3. Anti-Tiling Ashlar Stone Relief (Front & Back, Inboard of |x| <= 0.84) ----
    const ashlarSpecs = [
        [-0.76, 0.78, 1], [0.75, 1.32, 1], [-0.74, 1.88, 1],
        [0.74, 0.72, -1], [-0.76, 1.54, -1], [0.76, 2.12, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.135, 0.024, 0.008, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ax, ay, zSgn * (L.wallD * 0.5 + 0.004));
        block.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // ---- 4. Recessed Casement Window Frame, Mullions & Leaded Glass ----
    const winMidY = L.winBotY + L.winH * 0.5;
    const frameD = 0.24;
    const frameThick = 0.062;
    const jambGeo = makeRoundedBox(frameThick, L.winH - 0.01, frameD, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`window_jamb_${tag}`, jambGeo, matWoodDark);
        jamb.position.set(sgn * (L.winW * 0.5 - frameThick * 0.5), winMidY, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const railW = L.winW - frameThick * 2 + 0.004;
    const railGeo = makeRoundedBox(railW, frameThick, frameD, 0.008, 1, 2.5);
    for (const [rTag, ry] of [['top', L.winTopY - frameThick * 0.5], ['bot', L.winBotY + frameThick * 0.5]]) {
        const rail = makeMesh(`window_rail_${rTag}`, railGeo, matWoodDark);
        rail.position.set(0, ry, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const glassW = L.winW - frameThick * 2 + 0.01;
    const glassH = L.winH - frameThick * 2 + 0.01;
    const windowGlass = markNamedPart(makeMesh(
        'window_leaded_glass',
        makeRoundedBox(glassW, glassH, 0.026, 0.004, 1, 2.5),
        matGlass,
        false
    ));
    windowGlass.position.set(0, winMidY, 0);
    windowGlass.userData.aoOccluder = false;
    animGroup.add(windowGlass);

    // Center & cross mullions stepped cleanly proud of glass on both front (+Z) and back (-Z)
    const vMullion = makeMesh('window_mullion_v', makeRoundedBox(0.044, glassH, 0.064, 0.006, 1, 2.5), matWood);
    vMullion.position.set(0, winMidY, 0);
    const hMullion = makeMesh('window_mullion_h', makeRoundedBox(glassW, 0.044, 0.056, 0.006, 1, 2.5), matWood);
    hMullion.position.set(0, winMidY + 0.06, 0);
    animGroup.add(vMullion, hMullion);

    const leadBarVGeo = makeRoundedBox(0.014, glassH, 0.040, 0.003, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const bar = makeMesh(`window_lead_v_${sgn > 0 ? 'l' : 'r'}`, leadBarVGeo, matIron);
        bar.position.set(sgn * (glassW * 0.25), winMidY, 0);
        animGroup.add(bar);
    }
    leadBarVGeo.dispose();

    // ---- 5. Articulated Twin Timber Shutters (door_l_pivot / door_r_pivot) ----
    const maxOpenRad = 2.25;
    const hingeZ = L.wallD * 0.5 + 0.036;
    const hingeX = L.winW * 0.5 - 0.006;

    const pintleGeo = makeRoundedBox(0.048, 0.052, 0.056, 0.008, 1, 2.5);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW * 0.78, 0.056, L.shutterD + 0.016, 0.006, 1, 2.6));
    const battenGeo = makeRoundedBox(L.shutterW - 0.04, 0.088, L.shutterD + 0.014, 0.008, 1, 2.5);
    const handleGeo = new THREE.TorusGeometry(0.032, 0.008, 6, 10);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const shutterPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * hingeX, winMidY, hingeZ], {
            role: 'shutter_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 140] : [-140, 0] },
            defaultOpenRatio: openAmount
        }));

        const shutterOff = makeOffsetGroup(shutterPivot, `shutter_${tag}_offset`, {
            rot: [0, sgn * openAmount * maxOpenRad, 0]
        });

        const leafCenterX = -sgn * (L.shutterW * 0.5);
        const leaf = markNamedPart(makeMesh(
            `shutter_leaf_${tag}`,
            makeRoundedBox(L.shutterW, L.shutterH, L.shutterD, 0.010, 2, 2.5),
            matWood
        ));
        leaf.position.set(leafCenterX, 0, 0);
        shutterOff.add(leaf);

        for (const [bi, by] of [[1, -0.34], [2, 0.34]]) {
            const batten = makeMesh(`shutter_batten_${tag}_${bi}`, battenGeo, matWoodDark);
            batten.position.set(leafCenterX, by, 0);
            const strap = makeMesh(`shutter_strap_${tag}_${bi}`, strapGeo, matIron);
            strap.position.set(-sgn * (L.shutterW * 0.42), by, 0.004);
            shutterOff.add(batten, strap);

            const pintle = makeMesh(`shutter_pintle_${tag}_${bi}`, pintleGeo, matIron);
            pintle.position.set(sgn * (hingeX + 0.022), winMidY + by, hingeZ - 0.016);
            animGroup.add(pintle);
        }

        const handle = makeMesh(`shutter_handle_${tag}`, handleGeo, matBrass);
        handle.position.set(-sgn * (L.shutterW * 0.84), -0.02, L.shutterD * 0.5 + 0.014);
        shutterOff.add(handle);
    }
    pintleGeo.dispose();
    strapGeo.dispose();
    battenGeo.dispose();
    handleGeo.dispose();

    // ---- 6. Asymmetric Front Wall Lantern Sconce & Rear Interior Details ----
    const sconceX = 0.76;
    const sconceY = 1.98;
    const sconceZ = L.wallD * 0.5 + 0.068;
    const sconcePlate = makeMesh('lantern_wall_plate', makeRoundedBox(0.088, 0.20, 0.028, 0.008, 1, 2.5), matIron);
    sconcePlate.position.set(sconceX, sconceY, L.wallD * 0.5 + 0.008);
    const sconceArm = makeMesh('lantern_wall_arm', makeRoundedBox(0.036, 0.036, 0.13, 0.006, 1, 2.5), matIron);
    sconceArm.position.set(sconceX, sconceY + 0.05, L.wallD * 0.5 + 0.058);
    const lanternCap = makeMesh('lantern_cap', makeFaceted(new THREE.ConeGeometry(0.095, 0.085, 6)), matIron);
    lanternCap.position.set(sconceX, sconceY + 0.02, sconceZ + 0.035);
    const lanternBase = makeMesh('lantern_base', makeRoundedBox(0.11, 0.032, 0.11, 0.006, 1, 2.5), matIron);
    lanternBase.position.set(sconceX, sconceY - 0.13, sconceZ + 0.035);
    const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.086, 0.125, 0.086, 0.012, 1, 2.5), matFlame, false));
    lanternCore.position.set(sconceX, sconceY - 0.055, sconceZ + 0.035);
    animGroup.add(sconcePlate, sconceArm, lanternCap, lanternBase, lanternCore);

    // Back-3/4 (-Z) interior timber ledge & iron wall-tie anchor
    const rearLedge = makeMesh('rear_window_ledge', makeRoundedBox(L.winW + 0.16, 0.056, 0.11, 0.010, 1, 2.5), matWood);
    rearLedge.position.set(0, L.winBotY - 0.04, -(L.wallD * 0.5 + 0.042));
    const rearTie = makeMesh('rear_wall_tie_bar', makeRoundedBox(0.048, 0.34, 0.028, 0.006, 1, 2.5), matIron);
    rearTie.position.set(-0.74, 1.92, -(L.wallD * 0.5 + 0.010));
    const rearTieBolt = makeMesh('rear_wall_tie_bolt', makeRoundedBox(0.072, 0.072, 0.042, 0.008, 1, 2.5), matBrass);
    rearTieBolt.position.set(-0.74, 1.92, -(L.wallD * 0.5 + 0.016));
    animGroup.add(rearLedge, rearTie, rearTieBolt);

    // ---- 7. Optional Structure Knob: Timber Window Flower Box (Mounted Cleanly Below Shutter Sweep) ----
    if (hasWindowBox) {
        const boxY = L.winBotY - 0.175;
        const boxZ = L.wallD * 0.5 + 0.115;
        const boxW = 0.88;
        const boxH = 0.145;
        const boxD = 0.17;

        const flowerBox = markNamedPart(makeMesh('window_flower_box', makeRoundedBox(boxW, boxH, boxD, 0.012, 1, 2.5), matWood));
        flowerBox.position.set(0, boxY, boxZ);
        const boxRim = makeMesh('window_box_rim', makeRoundedBox(boxW + 0.032, 0.032, boxD + 0.032, 0.008, 1, 2.5), matWoodDark);
        boxRim.position.set(0, boxY + boxH * 0.5 - 0.012, boxZ);
        const boxSoil = makeMesh('window_box_soil', makeRoundedBox(boxW - 0.06, 0.026, boxD - 0.05, 0.006, 1, 2.4), matSoil);
        boxSoil.position.set(0, boxY + boxH * 0.5 - 0.004, boxZ);
        animGroup.add(flowerBox, boxRim, boxSoil);

        const bracketGeo = makeRoundedBox(0.046, 0.18, 0.16, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const brk = makeMesh(`window_box_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
            brk.position.set(sgn * 0.30, boxY - 0.075, L.wallD * 0.5 + 0.072);
            animGroup.add(brk);
        }
        bracketGeo.dispose();

        const foliageGeo = makeSmoothBlob(0.078, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.95, seed: 17 });
        for (const [idx, fx] of [-0.28, 0.0, 0.28].entries()) {
            const bush = makeMesh(`window_box_foliage_${idx + 1}`, foliageGeo, matFoliage);
            bush.position.set(fx, boxY + boxH * 0.5 + 0.034, boxZ + (idx === 1 ? 0.01 : -0.008));
            animGroup.add(bush);
        }
        foliageGeo.dispose();

        const blossomGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        for (const [idx, bx] of [-0.31, -0.11, 0.12, 0.31].entries()) {
            const flower = makeMesh(`window_box_blossom_${idx + 1}`, blossomGeo, matBlossom);
            flower.position.set(bx, boxY + boxH * 0.5 + 0.068, boxZ + (idx % 2 === 0 ? 0.026 : -0.018));
            animGroup.add(flower);
        }
        blossomGeo.dispose();
    }

    // ---- 8. Standard Sockets & Physics Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.004, L.wallD * 0.5 + 0.055], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [-0.76, 1.98, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_stone_wall_window', type: 'box', parentNode: animGroup, layer: 'architecture' });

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