// Asset: modular_japanese_wooden_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m Grid-Locked Japanese Machiya Wooden Wall) | Rig: static_diorama
// Features: 3-Tier Dado/Plaster/Eave, Recessed Kumiko Lattice, Kawara/Beam/Bamboo Trim, Night Chochin

export const meta = {
    id: 'modular_japanese_wooden_wall',
    name: 'Modular Japanese Wooden Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface', 'night_illumination'],
    sceneTags: ['japanese', 'machiya', 'wooden', 'wall', 'modular', 'edo', 'timber', 'shoji', 'kawara'],
    region: ['japan', 'east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kyoto_hinoki', options: ['kyoto_hinoki', 'yakisugi_char', 'shrine_vermilion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'kawara_eave', options: ['kawara_eave', 'timber_beam', 'bamboo_coping'] },
        hasLatticeWindow: { type: 'boolean', group: 'structure', default: true },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Kyoto Machiya Wall', values: { colorway: 'kyoto_hinoki', accentColor: '', wallHeight: 3.0, topTrimStyle: 'kawara_eave', hasLatticeWindow: true, hasLantern: true, nightMode: false } },
        compact_min: { label: 'Low Timber Partition', values: { colorway: 'kyoto_hinoki', accentColor: '', wallHeight: 2.6, topTrimStyle: 'timber_beam', hasLatticeWindow: false, hasLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Shrine Courtyard', values: { colorway: 'shrine_vermilion', accentColor: '', wallHeight: 3.4, topTrimStyle: 'kawara_eave', hasLatticeWindow: true, hasLantern: true, nightMode: false } },
        night_or_state: { label: 'Yakisugi Night Alley', values: { colorway: 'yakisugi_char', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'kawara_eave', hasLatticeWindow: true, hasLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Bamboo Garden Wall', values: { colorway: 'yakisugi_char', accentColor: '', wallHeight: 2.8, topTrimStyle: 'bamboo_coping', hasLatticeWindow: false, hasLantern: true, nightMode: false } }
    },
    relatedAssets: ['modular_japanese_corner_pillar', 'modular_japanese_shoji_gate', 'modular_japanese_engawa_floor', 'japanese_stone_toro_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kyoto_hinoki', 'yakisugi_char', 'shrine_vermilion'], 'kyoto_hinoki');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['kawara_eave', 'timber_beam', 'bamboo_coping'], 'kawara_eave');
    const hasLatticeWindow = options.hasLatticeWindow !== undefined ? Boolean(options.hasLatticeWindow) : true;
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLatticeWindow, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        kyoto_hinoki: {
            plaster: '#EDE5D4', wood: '#9E6E42', woodDark: '#634124',
            stone: '#737A82', tile: '#3D434C', bamboo: '#8B9A5B',
            iron: '#2E343C', brass: '#D4A24C', washi: '#FFF5DF', glow: '#FF9E2C'
        },
        yakisugi_char: {
            plaster: '#E2DDD2', wood: '#4A3B32', woodDark: '#2E2520',
            stone: '#646A72', tile: '#323740', bamboo: '#788652',
            iron: '#262B33', brass: '#CFA049', washi: '#FFF2D6', glow: '#FF9E2C'
        },
        shrine_vermilion: {
            plaster: '#F4EFE4', wood: '#B83D2D', woodDark: '#6B241B',
            stone: '#7B828A', tile: '#363C45', bamboo: '#8A985A',
            iron: '#2C313A', brass: '#E0B252', washi: '#FFF7E6', glow: '#FFB140'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.kyoto_hinoki;
    const glowHex = resolveHex(accentColor, pal.glow);

    const eaveH = topTrimStyle === 'kawara_eave' ? 0.34 : (topTrimStyle === 'bamboo_coping' ? 0.20 : 0.24);
    const plinthH = 0.24;
    const dadoH = 0.90;
    const railH = 0.075;
    const topBeamH = 0.12;
    const eaveBotY = wallHeight - eaveH;
    const topBeamBotY = eaveBotY - topBeamH;
    const shaftBotY = dadoH + railH;
    const shaftH = topBeamBotY - shaftBotY;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.28,
        plinthH,
        dadoH,
        railH,
        shaftBotY,
        shaftH,
        topBeamH,
        topBeamBotY,
        eaveH,
        eaveBotY,
        postW: 0.13,
        plankRows: 5,
        winW: 1.04,
        winH: Math.min(1.06, shaftH - 0.26),
        winCenterY: shaftBotY + shaftH * 0.52,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPlaster = makeMat('mat_jp_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'stone', normalScale: 0.25, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_jp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matWoodDark = makeMat('mat_jp_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.04,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_jp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTile = makeMat('mat_jp_tile', 'stone_mineral', {
        color: pal.tile, roughness: 0.56, metalness: 0.08,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.wallH]
    });
    const matBamboo = makeMat('mat_jp_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.54, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_jp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_jp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWashi = makeMat('mat_jp_washi', 'emissive_core', {
        color: pal.washi, roughness: 0.48, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matLantern = makeMat('mat_jp_lantern', 'emissive_core', {
        color: '#FFF2D4', roughness: 0.38, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_jp_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: pal.plaster
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kyoto_hinoki;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jp_plaster) matByName.mat_jp_plaster.color.set(p.plaster);
        if (matByName.mat_jp_wood) matByName.mat_jp_wood.color.set(p.wood);
        if (matByName.mat_jp_wood_dark) matByName.mat_jp_wood_dark.color.set(p.woodDark);
        if (matByName.mat_jp_stone) matByName.mat_jp_stone.color.set(p.stone);
        if (matByName.mat_jp_tile) matByName.mat_jp_tile.color.set(p.tile);
        if (matByName.mat_jp_bamboo) matByName.mat_jp_bamboo.color.set(p.bamboo);
        if (matByName.mat_jp_brass) matByName.mat_jp_brass.color.set(p.brass);
        if (matByName.mat_jp_washi) {
            matByName.mat_jp_washi.color.set(p.washi);
            setDayEmissive(matByName.mat_jp_washi, g, 0.06);
            setNightEmissive(matByName.mat_jp_washi, g, 1.15);
        }
        if (matByName.mat_jp_lantern) {
            setDayEmissive(matByName.mat_jp_lantern, g, 0.22);
            setNightEmissive(matByName.mat_jp_lantern, g, 1.65);
        }
    });

    // ---- Tier 1: Stone Plinth & Shitami-ita Clapboard Dado ----
    const plinth = markNamedPart(makeMesh(
        'wall_stone_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, L.plinthH - 0.04, 0.016, 0.008, 1, 2.4));
    for (const [bi, bx] of [[-0.62, -0.62], [0.0, 0.0], [0.62, 0.62]].entries()) {
        for (const sgnZ of [-1, 1]) {
            const tag = sgnZ > 0 ? 'f' : 'b';
            const blk = makeMesh(`plinth_stone_${tag}_${bi + 1}`, plinthBlockGeo, matStone);
            blk.position.set(bx[0] + (sgnZ > 0 ? 0.02 : -0.02), L.plinthH * 0.5, sgnZ * (L.wallD * 0.5 + 0.022));
            animGroup.add(blk);
        }
    }
    plinthBlockGeo.dispose();

    const dadoCoreH = L.dadoH - L.plinthH;
    const dadoCore = markNamedPart(makeMesh(
        'wall_dado_core',
        makeRoundedBox(L.wallW, dadoCoreH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    dadoCore.position.set(0, L.plinthH + dadoCoreH * 0.5, 0);
    animGroup.add(dadoCore);

    const dadoRail = markNamedPart(makeMesh(
        'wall_dado_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.railH, L.wallD + 0.044, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matWoodDark
    ));
    dadoRail.position.set(0, L.dadoH + L.railH * 0.5, 0);
    animGroup.add(dadoRail);

    const innerSpanW = L.wallW - L.postW * 2 - 0.016;
    const plankH = (dadoCoreH - 0.03) / L.plankRows;
    const plankGeo = makeRoundedBox(innerSpanW, plankH * 0.92, 0.016, 0.004, 1, 2.5);
    for (let r = 0; r < L.plankRows; r++) {
        const py = L.plinthH + 0.015 + (r + 0.5) * plankH;
        for (const sgnZ of [-1, 1]) {
            const tag = sgnZ > 0 ? 'f' : 'b';
            const plank = makeMesh(`wainscot_plank_${tag}_${r + 1}`, plankGeo, matWood);
            plank.position.set(0, py, sgnZ * (L.wallD * 0.5 + 0.009));
            plank.rotation.x = sgnZ * 0.06;
            animGroup.add(plank);
        }
    }
    plankGeo.dispose();

    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, dadoCoreH - 0.01, 0.014, 0.005, 1, 2.5));
    for (const [bi, bx] of [-0.46, 0.0, 0.46].entries()) {
        for (const sgnZ of [-1, 1]) {
            const tag = sgnZ > 0 ? 'f' : 'b';
            const bat = makeMesh(`wainscot_batten_${tag}_${bi + 1}`, battenGeo, matWoodDark);
            bat.position.set(bx, L.plinthH + dadoCoreH * 0.5, sgnZ * (L.wallD * 0.5 + 0.019));
            animGroup.add(bat);
        }
    }
    battenGeo.dispose();

    // ---- Tier 2: Shikkui Plaster Shaft, Hashira Posts & Lattice Window ----
    const plasterCore = markNamedPart(makeMesh(
        'wall_plaster_core',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    plasterCore.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(plasterCore);

    const postH = L.topBeamBotY - L.plinthH;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.wallD + 0.036, 0.010, 1, 2.5));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014, 0.085, L.wallD + 0.048, 0.006, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.012, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const sgnX of [-1, 1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const px = sgnX * (L.wallW * 0.5 - L.postW * 0.5 - 0.004);
        const post = markNamedPart(makeMesh(`wall_post_${tag}`, postGeo, matWoodDark));
        post.position.set(px, L.plinthH + postH * 0.5, 0);
        animGroup.add(post);

        const baseBracket = makeMesh(`post_iron_bracket_${tag}`, bracketGeo, matIron);
        baseBracket.position.set(px, L.plinthH + 0.055, 0);
        animGroup.add(baseBracket);

        const topBracket = makeMesh(`post_top_bracket_${tag}`, bracketGeo, matIron);
        topBracket.position.set(px, L.topBeamBotY - 0.055, 0);
        animGroup.add(topBracket);

        for (const sgnZ of [-1, 1]) {
            const rTag = sgnZ > 0 ? 'f' : 'b';
            const riv = makeMesh(`post_rivet_${tag}_${rTag}`, rivetGeo, matBrass);
            riv.position.set(px, L.topBeamBotY - 0.055, sgnZ * (L.wallD * 0.5 + 0.026));
            animGroup.add(riv);
        }
    }
    postGeo.dispose();
    bracketGeo.dispose();
    rivetGeo.dispose();

    const topBeam = markNamedPart(makeMesh(
        'wall_top_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.topBeamH, L.wallD + 0.048, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matWoodDark
    ));
    topBeam.position.set(0, L.topBeamBotY + L.topBeamH * 0.5, 0);
    animGroup.add(topBeam);

    mountSurfaceDecal('wall_crest_decal', topBeam, matCrestDecal, [0.095, 0.095], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    if (hasLatticeWindow) {
        const winDepth = 0.072;
        const winBorder = 0.054;
        const winRecess = 0.046;
        const innerW = L.winW - winBorder * 2;
        const innerH = L.winH - winBorder * 2;

        const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.08, 0.042, 0.096, 0.008, 1, 2.5));
        const vBarGeo = makeRoundedBox(0.022, innerH + 0.01, 0.014, 0.004, 1, 2.5);
        const hBarGeo = makeRoundedBox(innerW + 0.01, 0.022, 0.010, 0.004, 1, 2.5);
        const washiGeo = makeRoundedBox(innerW + 0.008, innerH + 0.008, 0.006, 0.002, 1, 2.2);

        for (const sgnZ of [1, -1]) {
            const fTag = sgnZ > 0 ? 'f' : 'b';
            const faceOpt = sgnZ > 0 ? '+z' : '-z';
            const winFrame = markNamedPart(makeMesh(
                `lattice_frame_${fTag}`,
                makeRecessedPanel(L.winW, L.winH, winDepth, winBorder, winRecess, 0.008, { face: faceOpt }),
                matWood
            ));
            winFrame.position.set(0, L.winCenterY, sgnZ * (L.wallD * 0.5 + winDepth * 0.5));
            animGroup.add(winFrame);

            const sill = makeMesh(`lattice_sill_${fTag}`, sillGeo, matWoodDark);
            sill.position.set(0, L.winCenterY - L.winH * 0.5 - 0.021, sgnZ * (L.wallD * 0.5 + 0.042));
            animGroup.add(sill);

            const lintel = makeMesh(`lattice_lintel_${fTag}`, sillGeo, matWoodDark);
            lintel.position.set(0, L.winCenterY + L.winH * 0.5 + 0.021, sgnZ * (L.wallD * 0.5 + 0.042));
            animGroup.add(lintel);

            const washi = makeMesh(`lattice_washi_${fTag}`, washiGeo, matWashi, false);
            washi.position.set(0, L.winCenterY, sgnZ * (L.wallD * 0.5 + 0.032));
            animGroup.add(washi);

            const vCols = 5;
            for (let c = 0; c < vCols; c++) {
                const vx = -innerW * 0.5 + ((c + 1) / (vCols + 1)) * innerW;
                const vBar = makeMesh(`kumiko_v_${fTag}_${c + 1}`, vBarGeo, matWoodDark);
                vBar.position.set(vx, L.winCenterY, sgnZ * (L.wallD * 0.5 + 0.046));
                animGroup.add(vBar);
            }
            for (const [hi, hyFrac] of [-0.25, 0.25].entries()) {
                const hBar = makeMesh(`kumiko_h_${fTag}_${hi + 1}`, hBarGeo, matWood);
                hBar.position.set(0, L.winCenterY + innerH * hyFrac, sgnZ * (L.wallD * 0.5 + 0.058));
                animGroup.add(hBar);
            }
        }
        sillGeo.dispose();
        vBarGeo.dispose();
        hBarGeo.dispose();
        washiGeo.dispose();
    } else {
        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.shaftH - 0.01, 0.026, 0.008, 1, 2.5));
        const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, 0.068, 0.022, 0.006, 1, 2.5));
        for (const sgnZ of [1, -1]) {
            const fTag = sgnZ > 0 ? 'f' : 'b';
            const stud = markNamedPart(makeMesh(`wall_center_stud_${fTag}`, studGeo, matWood));
            stud.position.set(0, L.shaftBotY + L.shaftH * 0.5, sgnZ * (L.wallD * 0.5 + 0.011));
            animGroup.add(stud);

            const nuki = makeMesh(`wall_mid_nuki_${fTag}`, crossGeo, matWoodDark);
            nuki.position.set(0, L.shaftBotY + L.shaftH * 0.54, sgnZ * (L.wallD * 0.5 + 0.008));
            animGroup.add(nuki);
        }
        studGeo.dispose();
        crossGeo.dispose();
    }

    // ---- Tier 3: Top Eave / Coping Architecture (3 Structural Modes) ----
    if (topTrimStyle === 'kawara_eave') {
        const fascia = markNamedPart(makeMesh(
            'eave_fascia_beam',
            makeRoundedBox(L.wallW, 0.055, L.wallD + 0.22, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matWoodDark
        ));
        fascia.position.set(0, L.eaveBotY + 0.0275, 0);
        animGroup.add(fascia);

        const slopeLen = 0.36;
        const slopePitch = 0.34;
        const slopeGeo = makeRoundedBox(L.wallW, 0.048, slopeLen, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
        for (const sgnZ of [1, -1]) {
            const sTag = sgnZ > 0 ? 'f' : 'b';
            const slope = markNamedPart(makeMesh(`kawara_slope_${sTag}`, slopeGeo, matTile));
            slope.position.set(0, L.eaveBotY + 0.145, sgnZ * 0.165);
            slope.rotation.x = sgnZ * slopePitch;
            animGroup.add(slope);
        }
        slopeGeo.dispose();

        const ridge = markNamedPart(makeMesh(
            'kawara_ridge_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.085, 0.115, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
            matTile
        ));
        ridge.position.set(0, L.wallH - 0.0425, 0);
        animGroup.add(ridge);

        const tileRibGeo = new THREE.CylinderGeometry(0.028, 0.030, slopeLen + 0.01, 8);
        tileRibGeo.rotateX(Math.PI * 0.5);
        const rafterGeo = makeRoundedBox(0.036, 0.042, 0.18, 0.006, 1, 2.4);
        const ribCount = 7;
        for (let i = 0; i < ribCount; i++) {
            const rx = -0.84 + (i / (ribCount - 1)) * 1.68;
            for (const sgnZ of [1, -1]) {
                const sTag = sgnZ > 0 ? 'f' : 'b';
                const rib = makeMesh(`kawara_rib_${sTag}_${i + 1}`, tileRibGeo, matTile);
                rib.position.set(rx, L.eaveBotY + 0.174, sgnZ * 0.175);
                rib.rotation.x = sgnZ * slopePitch;
                animGroup.add(rib);

                const rafter = makeMesh(`eave_rafter_${sTag}_${i + 1}`, rafterGeo, matWood);
                rafter.position.set(rx, L.eaveBotY + 0.01, sgnZ * (L.wallD * 0.5 + 0.09));
                animGroup.add(rafter);
            }
        }
        tileRibGeo.dispose();
        rafterGeo.dispose();
    } else if (topTrimStyle === 'timber_beam') {
        const subBeam = markNamedPart(makeMesh(
            'cornice_sub_beam',
            makeRoundedBox(L.wallW, 0.085, L.wallD + 0.12, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matWood
        ));
        subBeam.position.set(0, L.eaveBotY + 0.0425, 0);
        animGroup.add(subBeam);

        const capSlab = markNamedPart(makeMesh(
            'cornice_cap_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.eaveH - 0.085, L.wallD + 0.18, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
            matWoodDark
        ));
        capSlab.position.set(0, L.eaveBotY + 0.085 + (L.eaveH - 0.085) * 0.5, 0);
        animGroup.add(capSlab);

        const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.085, 0.11, 0.008, 1, 2.5));
        for (const [ci, cx] of [-0.62, 0.0, 0.62].entries()) {
            for (const sgnZ of [1, -1]) {
                const sTag = sgnZ > 0 ? 'f' : 'b';
                const corb = makeMesh(`cornice_corbel_${sTag}_${ci + 1}`, corbelGeo, matWoodDark);
                corb.position.set(cx, L.eaveBotY - 0.025, sgnZ * (L.wallD * 0.5 + 0.045));
                animGroup.add(corb);
            }
        }
        corbelGeo.dispose();
    } else {
        const baseCap = markNamedPart(makeMesh(
            'bamboo_base_cap',
            makeRoundedBox(L.wallW, 0.065, L.wallD + 0.10, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matWoodDark
        ));
        baseCap.position.set(0, L.eaveBotY + 0.0325, 0);
        animGroup.add(baseCap);

        const mainPoleGeo = new THREE.CylinderGeometry(0.068, 0.068, L.wallW - 0.004, 12);
        mainPoleGeo.rotateZ(Math.PI * 0.5);
        const mainPole = markNamedPart(makeMesh('bamboo_coping_pole', mainPoleGeo, matBamboo));
        mainPole.position.set(0, L.eaveBotY + 0.125, 0);
        animGroup.add(mainPole);
        mainPoleGeo.dispose();

        const sidePoleGeo = new THREE.CylinderGeometry(0.042, 0.042, L.wallW - 0.006, 10);
        sidePoleGeo.rotateZ(Math.PI * 0.5);
        for (const sgnZ of [1, -1]) {
            const sTag = sgnZ > 0 ? 'f' : 'b';
            const sp = makeMesh(`bamboo_side_pole_${sTag}`, sidePoleGeo, matBamboo);
            sp.position.set(0, L.eaveBotY + 0.088, sgnZ * 0.082);
            animGroup.add(sp);
        }
        sidePoleGeo.dispose();

        const knotGeo = new THREE.TorusGeometry(0.072, 0.010, 6, 14);
        knotGeo.rotateY(Math.PI * 0.5);
        for (const [ki, kx] of [-0.72, -0.24, 0.24, 0.72].entries()) {
            const knot = makeMesh(`bamboo_twine_knot_${ki + 1}`, knotGeo, matIron);
            knot.position.set(kx, L.eaveBotY + 0.125, 0);
            animGroup.add(knot);
        }
        knotGeo.dispose();
    }

    // ---- Tertiary Asymmetric Accent: Hanging Paper Chochin Lantern ----
    if (hasLantern) {
        const lx = 0.72;
        const armY = L.topBeamBotY - 0.14;
        const armZ0 = L.wallD * 0.5 + 0.01;
        const armZ1 = L.wallD * 0.5 + 0.24;

        const wallPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.18, 0.024, 0.006, 1, 2.5)),
            matIron
        ));
        wallPlate.position.set(lx, armY - 0.04, armZ0 + 0.012);
        animGroup.add(wallPlate);

        const arm = makeStrutBetween('lantern_arm', [lx, armY, armZ0], [lx, armY, armZ1], [0.014, 0.012], matIron, { embed: 0.015, parent: animGroup });
        makeStrutBetween('lantern_brace', [lx, armY - 0.11, armZ0 + 0.01], [lx, armY, armZ1 - 0.05], [0.011, 0.011], matIron, { embed: 0.015, parent: animGroup });
        void arm;

        const lanternCenterY = armY - 0.28;
        makeStrutBetween('lantern_cord', [lx, armY, armZ1 - 0.01], [lx, lanternCenterY + 0.16, armZ1 - 0.01], [0.007, 0.007], matIron, { embed: 0.012, parent: animGroup });

        const lanternGeo = makeLatheProfile([
            [0.0, -0.155], [0.058, -0.155], [0.068, -0.13], [0.105, -0.075],
            [0.118, 0.0], [0.105, 0.075], [0.068, 0.13], [0.058, 0.155], [0.0, 0.155]
        ], 14);
        const lanternBody = markNamedPart(makeMesh('chochin_lantern_body', lanternGeo, matLantern, false));
        lanternBody.position.set(lx, lanternCenterY, armZ1 - 0.01);
        animGroup.add(lanternBody);
        lanternGeo.dispose();

        const capGeo = new THREE.CylinderGeometry(0.064, 0.068, 0.026, 12);
        const topCap = makeMesh('chochin_cap_top', capGeo, matWoodDark);
        topCap.position.set(lx, lanternCenterY + 0.158, armZ1 - 0.01);
        const botCap = makeMesh('chochin_cap_bot', capGeo, matWoodDark);
        botCap.position.set(lx, lanternCenterY - 0.158, armZ1 - 0.01);
        animGroup.add(topCap, botCap);
        capGeo.dispose();
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.68, L.topBeamBotY - 0.24, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider([plinth, dadoCore, plasterCore, topBeam], { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}