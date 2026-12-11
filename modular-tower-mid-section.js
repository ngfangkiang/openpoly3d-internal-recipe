// Asset: modular_tower_mid_section | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m-grid stackable fortress tower mid-section with 3-tier masonry, recessed windows, corner quoins, and optional buttresses & sconces.

export const meta = {
    id: 'modular_tower_mid_section',
    name: 'Modular Tower Mid Section',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'vertical_stackable', 'tiling_wall', 'tower_facade'],
    sceneTags: ['tower', 'modular', 'medieval', 'fortress', 'stone', 'architecture', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_granite', options: ['fortress_granite', 'sandstone_citadel', 'obsidian_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        windowStyle: { type: 'select', group: 'structure', default: 'lancet_bars', options: ['lancet_bars', 'twin_arch', 'shuttered_bay'] },
        hasButtress: { type: 'boolean', group: 'structure', default: true },
        hasWallLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Keep Mid',
            values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 3.0, windowStyle: 'lancet_bars', hasButtress: true, hasWallLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Shaft',
            values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 2.6, windowStyle: 'lancet_bars', hasButtress: false, hasWallLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Twin-Arch Citadel',
            values: { colorway: 'sandstone_citadel', accentColor: '', wallHeight: 3.4, windowStyle: 'twin_arch', hasButtress: true, hasWallLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Watch Night',
            values: { colorway: 'obsidian_keep', accentColor: '#FF9E2C', wallHeight: 3.0, windowStyle: 'twin_arch', hasButtress: true, hasWallLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Shuttered Sandstone Bay',
            values: { colorway: 'sandstone_citadel', accentColor: '#3B8C5A', wallHeight: 3.2, windowStyle: 'shuttered_bay', hasButtress: false, hasWallLanterns: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_tower_base',
        'modular_tower_battlement_top',
        'modular_castle_wall_2m',
        'modular_wall_gatehouse'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_granite', 'sandstone_citadel', 'obsidian_keep'], 'fortress_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const windowStyle = pick(options.windowStyle, ['lancet_bars', 'twin_arch', 'shuttered_bay'], 'lancet_bars');
    const hasButtress = options.hasButtress !== undefined ? Boolean(options.hasButtress) : true;
    const hasWallLanterns = options.hasWallLanterns !== undefined ? Boolean(options.hasWallLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, windowStyle, hasButtress, hasWallLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        fortress_granite: {
            stone: '#7A828E',
            trim: '#565E6B',
            wood: '#7A5230',
            iron: '#363C46',
            brass: '#C99A49',
            glass: '#6BA7C9',
            glow: '#FF9E2C',
            banner: '#C93B4B'
        },
        sandstone_citadel: {
            stone: '#C9B18A',
            trim: '#967E5A',
            wood: '#6E4726',
            iron: '#3D3B38',
            brass: '#D4A24C',
            glass: '#7CC0D8',
            glow: '#FFB14A',
            banner: '#2F6FD6'
        },
        obsidian_keep: {
            stone: '#4B505C',
            trim: '#353A44',
            wood: '#523622',
            iron: '#2A2F38',
            brass: '#B8893E',
            glass: '#5D8AA8',
            glow: '#00E5FF',
            banner: '#8A2B4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_granite;
    const glowHex = resolveHex(accentColor, pal.glow);
    const bannerHex = resolveHex(accentColor, pal.banner);

    const dadoH = 0.44;
    const corniceH = 0.24;
    const shaftH = wallHeight - dadoH - corniceH;
    const winW = windowStyle === 'twin_arch' ? 0.84 : (windowStyle === 'shuttered_bay' ? 0.62 : 0.68);
    const winH = Math.min(1.36, shaftH * 0.60);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        coreD: 1.84,
        shaftD: 1.80,
        shaftHalfZ: 0.90,
        dadoH,
        corniceH,
        shaftH,
        winW,
        winH,
        winCenterY: dadoH + shaftH * 0.50,
        plaqueX: -0.59,
        plaqueY: dadoH + shaftH * 0.78,
        lanternX: 0.59,
        lanternY: dadoH + shaftH * 0.42
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_tower_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_tower_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.14,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.52 : 0.04,
        dayEmissive: pal.glass,
        dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.52,
        nightUseAccent: true
    });
    const matLantern = makeMat('mat_tower_lantern', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_tower_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: bannerHex,
            accentColor: pal.brass,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.52,
        metalness: 0.16
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_granite;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_wood) matByName.mat_tower_wood.color.set(p.wood);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_glass) {
            matByName.mat_tower_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_tower_glass, p.glass, 0.04);
            setNightEmissive(matByName.mat_tower_glass, gHex, 0.52);
        }
        if (matByName.mat_tower_lantern) {
            matByName.mat_tower_lantern.color.set(gHex);
            setDayEmissive(matByName.mat_tower_lantern, gHex, 0.28);
            setNightEmissive(matByName.mat_tower_lantern, gHex, 1.45);
        }
    });

    // 1. Primary Massing: 3-Tier Architectural Shell (Dado -> Shaft -> Cornice) locked strictly to X = +-1.000m
    const dadoMesh = markNamedPart(makeMesh(
        'tower_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.coreD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.14, 0.06, 0.012, 1, 2.5));
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.09, 0.055, 0.012, 1, 2.5));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const plinth = makeMesh(`tower_plinth_${zTag}`, plinthGeo, matTrim);
        plinth.position.set(0, 0.07, zSgn * (L.coreD * 0.5 + 0.02));
        animGroup.add(plinth);

        const cap = makeMesh(`tower_dado_cap_${zTag}`, dadoCapGeo, matTrim);
        cap.position.set(0, L.dadoH - 0.045, zSgn * (L.coreD * 0.5 + 0.018));
        animGroup.add(cap);
    }
    plinthGeo.dispose();
    dadoCapGeo.dispose();

    const shaftMesh = markNamedPart(makeMesh(
        'tower_shaft_core',
        makeRoundedBox(L.wallW, L.shaftH, L.shaftD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    shaftMesh.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'tower_cornice_main',
        makeRoundedBox(L.wallW, L.corniceH, L.coreD + 0.08, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // 2. Top-Down Floor Deck & Access Hatch Detail (flush within y <= L.wallH for seamless stacking)
    const deckBorder = markNamedPart(makeMesh(
        'tower_top_deck_border',
        makeRecessedPanel(1.52, 0.06, 1.40, 0.14, 0.036, 0.010, { upAxis: '+y' }),
        matStone
    ));
    deckBorder.position.set(0, L.wallH - 0.028, 0);
    animGroup.add(deckBorder);

    const plankGeo = makeRoundedBox(1.16, 0.024, 0.28, 0.006, 1, 2.4);
    for (let pi = 0; pi < 3; pi++) {
        const plank = makeMesh(`tower_top_plank_${pi + 1}`, plankGeo, matWood);
        plank.position.set(0, L.wallH - 0.016, -0.32 + pi * 0.32);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const hatchRing = makeMesh('tower_top_hatch_ring', new THREE.TorusGeometry(0.055, 0.012, 6, 12), matIron);
    hatchRing.rotation.x = Math.PI * 0.5;
    hatchRing.position.set(0.32, L.wallH - 0.002, 0.16);
    animGroup.add(hatchRing);

    // 3. Corner Quoins (strictly inboard of |x| <= 0.985m to protect 2.000m grid lock)
    const quoinRows = 4;
    const quoinStepY = (L.shaftH - 0.22) / quoinRows;
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, Math.min(0.24, quoinStepY * 0.62), 0.065, 0.010, 1, 2.5));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'r' : 'l';
            for (let qi = 0; qi < quoinRows; qi++) {
                const isWide = qi % 2 === 0;
                const q = makeMesh(`tower_quoin_${zTag}${xTag}_${qi + 1}`, quoinGeo, matTrim);
                q.scale.set(isWide ? 1.0 : 0.78, 1.0, 1.0);
                q.position.set(
                    xSgn * (isWide ? 0.875 : 0.895),
                    L.dadoH + 0.18 + qi * quoinStepY,
                    zSgn * (L.shaftHalfZ + 0.022)
                );
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    // 4. Machicolation Corbel Brackets under Cornice (Front + Back)
    const corbelPts = [[0, 0], [0.09, 0], [0.09, 0.18], [0.03, 0.18], [0, 0.07]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.12, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    const corbelXs = [-0.72, -0.24, 0.24, 0.72];
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (let ci = 0; ci < corbelXs.length; ci++) {
            const corbel = makeMesh(`tower_corbel_${zTag}_${ci + 1}`, corbelGeo, matTrim);
            corbel.position.set(corbelXs[ci], L.wallH - L.corniceH - 0.17, zSgn * (L.shaftHalfZ + 0.01));
            if (zSgn < 0) corbel.rotation.y = Math.PI;
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    // 5. Recessed Front & Back Windows (3 structural variants via windowStyle)
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.14, 0.085, 0.13, 0.012, 1, 2.5));
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.09, 0.10], [0.09, 0.10], [0.06, -0.10], [-0.06, -0.10]], 0.11, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const frameGeo = makeRecessedPanel(L.winW, L.winH, 0.16, 0.085, 0.11, 0.012);
    const glassGeo = makeRoundedBox(L.winW - 0.16, L.winH - 0.16, 0.024, 0.004, 1, 2.2);

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const winFrame = markNamedPart(makeMesh(`tower_window_frame_${zTag}`, frameGeo, matTrim));
        winFrame.position.set(0, L.winCenterY, zSgn * (L.shaftHalfZ + 0.065));
        if (zSgn < 0) winFrame.rotation.y = Math.PI;
        animGroup.add(winFrame);

        const glass = makeMesh(`tower_window_glass_${zTag}`, glassGeo, matGlass, false);
        glass.position.set(0, L.winCenterY, zSgn * (L.shaftHalfZ + 0.055));
        animGroup.add(glass);

        const sill = makeMesh(`tower_window_sill_${zTag}`, sillGeo, matTrim);
        sill.position.set(0, L.winCenterY - L.winH * 0.5 - 0.032, zSgn * (L.shaftHalfZ + 0.058));
        animGroup.add(sill);

        const keystone = makeMesh(`tower_window_keystone_${zTag}`, keystoneGeo, matTrim);
        keystone.position.set(0, L.winCenterY + L.winH * 0.5 + 0.03, zSgn * (L.shaftHalfZ + 0.095));
        animGroup.add(keystone);

        if (windowStyle === 'lancet_bars') {
            const vBarGeo = new THREE.CylinderGeometry(0.013, 0.013, L.winH - 0.14, 8);
            for (const bx of [-0.11, 0.11]) {
                const bTag = bx < 0 ? 'l' : 'r';
                const bar = makeMesh(`tower_win_bar_${zTag}_${bTag}`, vBarGeo, matIron);
                bar.position.set(bx, L.winCenterY, zSgn * (L.shaftHalfZ + 0.098));
                animGroup.add(bar);
            }
            vBarGeo.dispose();

            const hBarGeo = new THREE.CylinderGeometry(0.012, 0.012, L.winW - 0.14, 8);
            const hBar = makeMesh(`tower_win_crossbar_${zTag}`, hBarGeo, matIron);
            hBar.rotation.z = Math.PI * 0.5;
            hBar.position.set(0, L.winCenterY + 0.08, zSgn * (L.shaftHalfZ + 0.112));
            animGroup.add(hBar);
            hBarGeo.dispose();
        } else if (windowStyle === 'twin_arch') {
            const mullion = makeMesh(`tower_win_mullion_${zTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.winH - 0.12, 0.10, 0.010, 1, 2.5)), matTrim);
            mullion.position.set(0, L.winCenterY, zSgn * (L.shaftHalfZ + 0.098));
            animGroup.add(mullion);

            const transom = makeMesh(`tower_win_transom_${zTag}`, makeRoundedBox(L.winW - 0.14, 0.068, 0.075, 0.008, 1, 2.4), matTrim);
            transom.position.set(0, L.winCenterY + 0.12, zSgn * (L.shaftHalfZ + 0.092));
            animGroup.add(transom);
        } else if (windowStyle === 'shuttered_bay') {
            const shutterW = 0.27;
            const shutterGeo = makeRoundedBox(shutterW, L.winH - 0.10, 0.042, 0.008, 1, 2.4);
            const strapGeo = makeRoundedBox(shutterW * 0.82, 0.046, 0.054, 0.005, 1, 2.6);
            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'r' : 'l';
                const pivotX = sgn * (L.winW * 0.5 - 0.03);
                const openAng = sgn * zSgn * 1.08;
                const shutter = makeMesh(`tower_shutter_${zTag}_${sTag}`, shutterGeo, matWood);
                const cx = pivotX + sgn * Math.cos(1.08) * (shutterW * 0.5);
                const cz = zSgn * (L.shaftHalfZ + 0.115 + Math.sin(1.08) * (shutterW * 0.5));
                shutter.position.set(cx, L.winCenterY, cz);
                shutter.rotation.y = -openAng;
                animGroup.add(shutter);

                const strap = makeMesh(`tower_shutter_strap_${zTag}_${sTag}`, strapGeo, matIron);
                strap.position.set(cx, L.winCenterY + 0.24, cz);
                strap.rotation.y = -openAng;
                animGroup.add(strap);
            }
            shutterGeo.dispose();
            strapGeo.dispose();
        }
    }
    frameGeo.dispose();
    glassGeo.dispose();
    sillGeo.dispose();
    keystoneGeo.dispose();

    // 6. Deterministic Protruding Ashlar Masonry Accent Blocks (Anti-Tiling Relief)
    const ashlarSpecs = [
        [-0.56, L.dadoH + 0.26, 1],
        [0.54, L.dadoH + L.shaftH * 0.78, 1],
        [0.56, L.dadoH + 0.24, -1],
        [-0.54, L.dadoH + L.shaftH * 0.72, -1],
        [-0.58, L.dadoH + L.shaftH * 0.22, -1],
        [0.58, L.dadoH + L.shaftH * 0.86, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.12, 0.028, 0.008, 1, 2.4);
    for (let ai = 0; ai < ashlarSpecs.length; ai++) {
        const [ax, ay, azSgn] = ashlarSpecs[ai];
        const block = makeMesh(`tower_ashlar_${ai + 1}`, ashlarGeo, matTrim);
        block.position.set(ax, ay, azSgn * (L.shaftHalfZ + 0.008));
        block.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 7. Asymmetric Front Heraldic Medallion Plaque + Canvas Decal
    const plaqueMesh = markNamedPart(makeMesh(
        'tower_heraldry_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.25, 0.25, 0.046, 0.012, 2, 2.4)),
        matBrass
    ));
    plaqueMesh.position.set(L.plaqueX, L.plaqueY, L.shaftHalfZ + 0.018);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('tower_heraldry_decal', plaqueMesh, matHeraldry, [0.20, 0.20], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 8. Optional Stepped Corner Buttresses (structure toggle, strictly inside |x| <= 0.98m)
    if (hasButtress) {
        const lowerButH = L.dadoH + L.shaftH * 0.44;
        const upperButH = L.shaftH * 0.46;
        const lowerButGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, lowerButH, 0.16, 0.014, 1, 2.5));
        const upperButGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, upperButH, 0.11, 0.012, 1, 2.5));
        const capSlopeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.16, 0], [0.10, 0.12], [0, 0.12]], 0.22, 0.008, { axis: 'x', cornerRadius: 0.008 }));

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (const xSgn of [-1, 1]) {
                const xTag = xSgn > 0 ? 'r' : 'l';
                const bx = xSgn * 0.87;
                const low = markNamedPart(makeMesh(`tower_buttress_low_${zTag}${xTag}`, lowerButGeo, matTrim));
                low.position.set(bx, lowerButH * 0.5, zSgn * (L.shaftHalfZ + 0.07));
                animGroup.add(low);

                const cap = makeMesh(`tower_buttress_cap_${zTag}${xTag}`, capSlopeGeo, matStone);
                cap.position.set(bx, lowerButH, zSgn * (L.shaftHalfZ - 0.01));
                if (zSgn < 0) cap.rotation.y = Math.PI;
                animGroup.add(cap);

                const up = makeMesh(`tower_buttress_up_${zTag}${xTag}`, upperButGeo, matTrim);
                up.position.set(bx, lowerButH + 0.10 + upperButH * 0.5, zSgn * (L.shaftHalfZ + 0.045));
                animGroup.add(up);
            }
        }
        lowerButGeo.dispose();
        upperButGeo.dispose();
        capSlopeGeo.dispose();
    }

    // 9. Optional Wrought-Iron Wall Lantern Sconces (Front + Back)
    if (hasWallLanterns) {
        const plateGeo = makeRoundedBox(0.08, 0.18, 0.026, 0.006, 1, 2.5);
        const armGeo = makeRoundedBox(0.036, 0.036, 0.16, 0.006, 1, 2.5);
        const capGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.056, 0.035], [0.024, 0.085], [0, 0.10]], 8);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));
        const baseCupGeo = makeLatheProfile([[0, 0], [0.048, 0.015], [0.056, 0.042], [0, 0.042]], 8);

        const lanternPlacements = [
            ['fl', -L.lanternX, L.lanternY, 1],
            ['fr', L.lanternX, L.lanternY, 1],
            ['br', L.lanternX, L.lanternY, -1]
        ];
        for (const [tag, lx, ly, zSgn] of lanternPlacements) {
            const plate = makeMesh(`lantern_plate_${tag}`, plateGeo, matIron);
            plate.position.set(lx, ly, zSgn * (L.shaftHalfZ + 0.010));
            animGroup.add(plate);

            const arm = makeMesh(`lantern_arm_${tag}`, armGeo, matIron);
            arm.position.set(lx, ly + 0.04, zSgn * (L.shaftHalfZ + 0.085));
            animGroup.add(arm);

            const baseCup = makeMesh(`lantern_cup_${tag}`, baseCupGeo, matIron);
            baseCup.position.set(lx, ly - 0.10, zSgn * (L.shaftHalfZ + 0.145));
            animGroup.add(baseCup);

            const core = makeMesh(`lantern_core_${tag}`, coreGeo, matLantern, false);
            core.position.set(lx, ly - 0.02, zSgn * (L.shaftHalfZ + 0.145));
            animGroup.add(core);

            const hood = makeMesh(`lantern_hood_${tag}`, capGeo, matBrass);
            hood.position.set(lx, ly + 0.032, zSgn * (L.shaftHalfZ + 0.145));
            animGroup.add(hood);
        }
        plateGeo.dispose();
        armGeo.dispose();
        capGeo.dispose();
        coreGeo.dispose();
        baseCupGeo.dispose();
    }

    // 10. Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('wall_mount', animGroup, [L.lanternX, L.plaqueY, L.shaftHalfZ + 0.01], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_tower_mid_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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