// Asset: modular_tower_mid_stone | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked stackable stone tower mid-section (dado, ashlar shaft, corbel cornice, lancet window, rear embrasures, heraldic plaque)
export const meta = {
    id: 'modular_tower_mid_stone',
    name: 'Modular Stone Tower Mid-Section',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'vertical_tower_stack', 'tiling_wall'],
    sceneTags: ['tower', 'stone', 'modular', 'castle', 'fortress', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_granite', options: ['castle_granite', 'sandstone_citadel', 'mossy_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'corbel_dentil', options: ['corbel_dentil', 'machicolation', 'beveled_band'] },
        hasWallSconces: { type: 'boolean', group: 'structure', default: true },
        hasHeraldicShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Corbel Story', values: { colorway: 'castle_granite', accentColor: '', wallHeight: 3.0, topTrimStyle: 'corbel_dentil', hasWallSconces: true, hasHeraldicShield: true, nightMode: false } },
        compact_min: { label: 'Compact Bare Story', values: { colorway: 'castle_granite', accentColor: '', wallHeight: 2.6, topTrimStyle: 'beveled_band', hasWallSconces: false, hasHeraldicShield: false, nightMode: false } },
        grand_max: { label: 'Tall Machicolated Story', values: { colorway: 'sandstone_citadel', accentColor: '', wallHeight: 3.4, topTrimStyle: 'machicolation', hasWallSconces: true, hasHeraldicShield: true, nightMode: false } },
        night_or_state: { label: 'Night Watch Tower', values: { colorway: 'castle_granite', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'machicolation', hasWallSconces: true, hasHeraldicShield: false, nightMode: true } },
        alt_silhouette: { label: 'Mossy Keep Story', values: { colorway: 'mossy_keep', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'corbel_dentil', hasWallSconces: false, hasHeraldicShield: true, nightMode: false } }
    },
    relatedAssets: ['modular_tower_base_stone', 'modular_tower_top_stone', 'modular_wall_battlement_stone', 'modular_gatehouse_arch_stone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_granite', 'sandstone_citadel', 'mossy_keep'], 'castle_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['corbel_dentil', 'machicolation', 'beveled_band'], 'corbel_dentil');
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const hasHeraldicShield = options.hasHeraldicShield !== undefined ? Boolean(options.hasHeraldicShield) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallSconces, hasHeraldicShield, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.5);

    const PALETTES = {
        castle_granite: { stone: '#78808C', trim: '#535B66', wood: '#6E4726', iron: '#353B45', brass: '#D4A24C', heraldBg: '#8E2B38', glassDay: '#5C7B96', flame: '#FF9E2C' },
        sandstone_citadel: { stone: '#C4A87E', trim: '#8F7553', wood: '#6A4424', iron: '#3B3F47', brass: '#D8A94E', heraldBg: '#2B5B8E', glassDay: '#688EA6', flame: '#FF9E2C' },
        mossy_keep: { stone: '#647268', trim: '#47544C', wood: '#553B27', iron: '#2F353C', brass: '#C49A4B', heraldBg: '#2E6F40', glassDay: '#567872', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_granite;
    const glowHex = resolveHex(accentColor, pal.flame);

    const dadoH = 0.36;
    const corniceH = 0.24;
    const shaftH = wallHeight - dadoH - corniceH;
    const winH = Math.min(1.14, shaftH * 0.52);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        shaftD: 1.76,
        dadoH,
        corniceH,
        shaftH,
        winW: 0.68,
        winH,
        winY: dadoH + shaftH * 0.55,
        slitW: 0.34,
        slitH: Math.min(0.96, shaftH * 0.44),
        shieldY: dadoH + 0.21,
        quoinW: 0.22,
        quoinD: 0.16,
        hasWallSconces,
        hasHeraldicShield
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tower_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matWood = makeMat('mat_tower_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: pal.glassDay, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matFlame = makeMat('mat_tower_flame', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_granite;
        const g = rHex(applied.accentColor, p.flame);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_wood) matByName.mat_tower_wood.color.set(p.wood);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_glass) {
            matByName.mat_tower_glass.color.set(p.glassDay);
            setDayEmissive(matByName.mat_tower_glass, '#000000', 0.0);
            setNightEmissive(matByName.mat_tower_glass, g, 1.15);
        }
        if (matByName.mat_tower_flame) {
            matByName.mat_tower_flame.color.set(g);
            setDayEmissive(matByName.mat_tower_flame, g, 0.35);
            setNightEmissive(matByName.mat_tower_flame, g, 1.6);
        }
    });

    // 1. Primary 3-Tier Massing: Dado + Core Shaft + Cornice (strictly 2.000m on X)
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.shaftD + 0.06, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoBase = markNamedPart(makeMesh('tower_dado_base', dadoGeo, matTrim));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);
    dadoGeo.dispose();

    const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.056, L.shaftD + 0.10, 0.012, 1, smooth));
    const dadoLedge = markNamedPart(makeMesh('tower_dado_ledge', ledgeGeo, matTrim));
    dadoLedge.position.set(0, L.dadoH + 0.022, 0);
    animGroup.add(dadoLedge);
    ledgeGeo.dispose();

    const shaftGeo = makeRoundedBox(L.wallW, L.shaftH, L.shaftD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const shaftCore = markNamedPart(makeMesh('tower_shaft_core', shaftGeo, matStone));
    shaftCore.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftCore);
    shaftGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.shaftD + 0.12, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const corniceMain = markNamedPart(makeMesh('tower_cornice_main', corniceGeo, matTrim));
    corniceMain.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMain);
    corniceGeo.dispose();

    // Top-down interior deck detail (flush at y = L.wallH so vertical stacking stays flat)
    const deckRecessGeo = makeRecessedPanel(1.56, 0.08, 1.38, 0.12, 0.055, 0.008, { face: '+y' });
    const topDeck = markNamedPart(makeMesh('tower_top_deck', deckRecessGeo, matStone));
    topDeck.position.set(0, L.wallH - 0.036, 0);
    animGroup.add(topDeck);
    deckRecessGeo.dispose();

    const joistGeo = makeRoundedBox(1.30, 0.036, 0.09, 0.006, 1, smooth);
    for (const [ji, jz] of [[1, -0.34], [2, 0.34]]) {
        const joist = makeMesh(`tower_top_joist_${ji}`, joistGeo, matWood);
        joist.position.set(0, L.wallH - 0.044, jz);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    // 2. Corner Quoin Pilasters (4 corners x 4 alternating courses, inset |x| <= 0.996m)
    const quoinCount = 4;
    const quoinSpanH = L.shaftH - 0.14;
    const quoinStepY = quoinSpanH / quoinCount;
    const qGeoLong = bakeConvexEdgeHighlight(makeRoundedBox(L.quoinW, quoinStepY * 0.62, L.quoinD, 0.012, 1, smooth));
    const qGeoShort = bakeConvexEdgeHighlight(makeRoundedBox(L.quoinW * 0.78, quoinStepY * 0.62, L.quoinD + 0.02, 0.012, 1, smooth));
    const corners = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of corners) {
        for (let i = 0; i < quoinCount; i++) {
            const isLong = i % 2 === 0;
            const wCur = isLong ? L.quoinW : L.quoinW * 0.78;
            const dCur = isLong ? L.quoinD : L.quoinD + 0.02;
            const qm = makeMesh(`tower_quoin_${tag}_${i + 1}`, isLong ? qGeoLong : qGeoShort, matTrim);
            qm.position.set(
                sx * (L.wallW * 0.5 - wCur * 0.5 - 0.004),
                L.dadoH + 0.08 + (i + 0.5) * quoinStepY,
                sz * (L.shaftD * 0.5 - dCur * 0.5 + 0.022)
            );
            animGroup.add(qm);
        }
    }
    qGeoLong.dispose();
    qGeoShort.dispose();

    // 3. Top Trim Style Structure Variant (corbel_dentil | machicolation | beveled_band)
    const underCorniceY = L.wallH - L.corniceH;
    if (topTrimStyle === 'corbel_dentil') {
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.045, 0.075], [0.055, 0.075], [0.055, 0.01], [0.015, -0.075], [-0.045, -0.075]],
            0.12, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        const xs = [-0.66, -0.22, 0.22, 0.66];
        for (const sz of [1, -1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            for (let i = 0; i < xs.length; i++) {
                const c = makeMesh(`tower_corbel_${fTag}_${i + 1}`, corbelGeo, matTrim);
                c.position.set(xs[i], underCorniceY - 0.068, sz * (L.shaftD * 0.5 + 0.018));
                if (sz < 0) c.rotation.y = Math.PI;
                animGroup.add(c);
            }
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'machicolation') {
        const machGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.18, 0.14, 0.012, 1, smooth));
        const xs = [-0.62, 0, 0.62];
        for (const sz of [1, -1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            for (let i = 0; i < xs.length; i++) {
                const m = makeMesh(`tower_machicolation_${fTag}_${i + 1}`, machGeo, matTrim);
                m.position.set(xs[i], underCorniceY - 0.082, sz * (L.shaftD * 0.5 + 0.024));
                animGroup.add(m);
            }
        }
        machGeo.dispose();
    } else {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.088, L.shaftD + 0.056, 0.012, 1, smooth));
        const band = markNamedPart(makeMesh('tower_cornice_band', bandGeo, matTrim));
        band.position.set(0, underCorniceY - 0.044, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 4. Front (+Z) Hero Lancet Window Alcove, Iron Grille & Keystone
    const winFrameZ = L.shaftD * 0.5 + 0.012;
    const winFrameGeo = makeRecessedPanel(L.winW, L.winH, 0.16, 0.075, 0.072, 0.010, { face: '+z' });
    const frontWinFrame = markNamedPart(makeMesh('tower_front_win_frame', winFrameGeo, matTrim));
    frontWinFrame.position.set(0, L.winY, winFrameZ);
    animGroup.add(frontWinFrame);
    winFrameGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.10, 0.064, 0.12, 0.010, 1, smooth));
    const frontSill = markNamedPart(makeMesh('tower_front_win_sill', sillGeo, matTrim));
    frontSill.position.set(0, L.winY - L.winH * 0.5 - 0.022, L.shaftD * 0.5 + 0.048);
    animGroup.add(frontSill);
    sillGeo.dispose();

    const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.09, 0.085], [0.09, 0.085], [0.06, -0.085], [-0.06, -0.085]],
        0.10, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const frontKeystone = markNamedPart(makeMesh('tower_front_win_keystone', keyGeo, matTrim));
    frontKeystone.position.set(0, L.winY + L.winH * 0.5 + 0.016, L.shaftD * 0.5 + 0.052);
    animGroup.add(frontKeystone);
    keyGeo.dispose();

    const glassGeo = makeRoundedBox(L.winW - 0.16, L.winH - 0.16, 0.016, 0.004, 1, smooth);
    const frontGlass = markNamedPart(makeMesh('tower_front_win_glass', glassGeo, matGlass));
    frontGlass.position.set(0, L.winY, winFrameZ + 0.018);
    animGroup.add(frontGlass);
    glassGeo.dispose();

    const vBarGeo = makeRoundedBox(0.024, L.winH - 0.15, 0.020, 0.004, 1, 2.6);
    const frontBarV = makeMesh('tower_front_bar_v', vBarGeo, matIron);
    frontBarV.position.set(0, L.winY, winFrameZ + 0.040);
    animGroup.add(frontBarV);
    vBarGeo.dispose();

    const hBarGeo = makeRoundedBox(L.winW - 0.15, 0.020, 0.018, 0.004, 1, 2.6);
    for (const [bi, dy] of [[1, -L.winH * 0.16], [2, L.winH * 0.16]]) {
        const hb = makeMesh(`tower_front_bar_h${bi}`, hBarGeo, matIron);
        hb.position.set(0, L.winY + dy, winFrameZ + 0.058);
        animGroup.add(hb);
    }
    hBarGeo.dispose();

    // 5. Back (-Z) Facade: Central Buttress Rib, Twin Arrow-Slit Embrasures & Timber Putlog Ends
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.shaftH - 0.08, 0.12, 0.012, 1, smooth));
    const backButtress = markNamedPart(makeMesh('tower_back_buttress', buttressGeo, matTrim));
    backButtress.position.set(0, L.dadoH + L.shaftH * 0.5, -(L.shaftD * 0.5 + 0.036));
    animGroup.add(backButtress);
    buttressGeo.dispose();

    const slitFrameGeo = makeRecessedPanel(L.slitW, L.slitH, 0.14, 0.055, 0.062, 0.008, { face: '-z' });
    const slitGlassGeo = makeRoundedBox(L.slitW - 0.12, L.slitH - 0.12, 0.014, 0.003, 1, smooth);
    const putlogGeo = makeRoundedBox(0.11, 0.11, 0.12, 0.010, 1, smooth);
    for (const [idx, sx] of [[1, -0.44], [2, 0.44]]) {
        const sf = makeMesh(`tower_back_slit_${idx}`, slitFrameGeo, matTrim);
        sf.position.set(sx, L.winY - 0.04, -(L.shaftD * 0.5 + 0.010));
        const sg = makeMesh(`tower_back_slit_glass_${idx}`, slitGlassGeo, matGlass);
        sg.position.set(sx, L.winY - 0.04, -(L.shaftD * 0.5 + 0.026));
        const pl = makeMesh(`tower_back_putlog_${idx}`, putlogGeo, matWood);
        pl.position.set(sx, L.dadoH + 0.34, -(L.shaftD * 0.5 + 0.032));
        animGroup.add(sf, sg, pl);
    }
    slitFrameGeo.dispose();
    slitGlassGeo.dispose();
    putlogGeo.dispose();

    // 6. Anti-Tiling Protruding Ashlar Stone Relief (front & back, strictly inside |x| <= 0.72m)
    const ashlarSpecs = [
        [-0.56, L.dadoH + 0.36, L.shaftD * 0.5 + 0.008, 0.24, 0.13],
        [0.54, L.dadoH + 0.44, L.shaftD * 0.5 + 0.008, 0.22, 0.12],
        [-0.58, L.wallH - L.corniceH - 0.34, L.shaftD * 0.5 + 0.008, 0.20, 0.12],
        [0.58, L.wallH - L.corniceH - 0.38, L.shaftD * 0.5 + 0.008, 0.24, 0.13],
        [-0.52, L.wallH - L.corniceH - 0.32, -(L.shaftD * 0.5 + 0.008), 0.22, 0.12],
        [0.52, L.dadoH + 0.62, -(L.shaftD * 0.5 + 0.008), 0.24, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.028, 0.007, 1, smooth);
        const am = makeMesh(`tower_ashlar_${i + 1}`, aGeo, matTrim);
        am.position.set(ax, ay, az);
        am.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(am);
        aGeo.dispose();
    }

    // 7. Optional Wrought-Iron Wall Sconces (adds/removes meshes)
    if (L.hasWallSconces) {
        const brkGeo = makeRoundedBox(0.056, 0.16, 0.10, 0.008, 1, smooth);
        const cupGeo = makeRoundedBox(0.088, 0.068, 0.088, 0.010, 1, smooth);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        for (const [tag, sx] of [['l', 0.58], ['r', -0.58]]) {
            const brk = makeMesh(`tower_sconce_bracket_${tag}`, brkGeo, matIron);
            brk.position.set(sx, L.winY + 0.02, L.shaftD * 0.5 + 0.042);
            const cup = makeMesh(`tower_sconce_cup_${tag}`, cupGeo, matIron);
            cup.position.set(sx, L.winY + 0.11, L.shaftD * 0.5 + 0.072);
            const flm = makeMesh(`tower_sconce_flame_${tag}`, flameGeo, matFlame, false);
            flm.position.set(sx, L.winY + 0.19, L.shaftD * 0.5 + 0.072);
            animGroup.add(brk, cup, flm);
        }
        brkGeo.dispose();
        cupGeo.dispose();
        flameGeo.dispose();
    }

    // 8. Optional Heraldic Crest Plaque + Canvas Decal (adds/removes meshes)
    if (L.hasHeraldicShield) {
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.28, 0.042, 0.010, 1, smooth));
        const plaque = markNamedPart(makeMesh('tower_heraldic_plaque', plaqueGeo, matWood));
        plaque.position.set(0, L.shieldY, L.shaftD * 0.5 + 0.022);
        animGroup.add(plaque);
        plaqueGeo.dispose();

        const decalMat = makeCanvasDecal('mat_tower_heraldry_decal', (ctx, w, h) => {
            drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
                bgColor: pal.heraldBg, primaryColor: pal.brass, accentColor: '#FFF6E5'
            });
        }, { width: 256, height: 256, roughness: 0.52, metalness: 0.14 });
        mountSurfaceDecal('tower_heraldic_decal', plaque, decalMat, [0.24, 0.21], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const studGeo = makeRoundedBox(0.028, 0.028, 0.016, 0.006, 1, 2.5);
        for (const [si, ox, oy] of [[1, -0.13, 0.11], [2, 0.13, 0.11], [3, -0.13, -0.11], [4, 0.13, -0.11]]) {
            const stud = makeMesh(`tower_heraldic_stud_${si}`, studGeo, matBrass);
            stud.position.set(ox, L.shieldY + oy, L.shaftD * 0.5 + 0.044);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_tower'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_tower'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_tower', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_tower_mid_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}