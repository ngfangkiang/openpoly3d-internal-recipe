// Asset: modular_overgrown_temple_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m seamless modular overgrown temple wall with 3-tier masonry, optional relic alcove, and tiered foliage.

export const meta = {
    id: 'modular_overgrown_temple_wall',
    name: 'Modular Overgrown Temple Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'overgrown_foliage', 'carved_relief'],
    sceneTags: ['temple', 'ruins', 'overgrown', 'moss', 'wall', 'modular', 'dungeon', 'ancient'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_jade', options: ['jungle_jade', 'sunlit_sandstone', 'obsidian_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        overgrowthLevel: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'dense'] },
        hasRelicAlcove: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Jungle Temple Shrine',
            values: { colorway: 'jungle_jade', accentColor: '', wallHeight: 3.0, overgrowthLevel: 'lush', hasRelicAlcove: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Weathered Wall',
            values: { colorway: 'sunlit_sandstone', accentColor: '', wallHeight: 2.6, overgrowthLevel: 'sparse', hasRelicAlcove: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Dense Sanctuary',
            values: { colorway: 'jungle_jade', accentColor: '', wallHeight: 3.4, overgrowthLevel: 'dense', hasRelicAlcove: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Obsidian Ruins',
            values: { colorway: 'obsidian_sanctum', accentColor: '#00E5FF', wallHeight: 3.0, overgrowthLevel: 'dense', hasRelicAlcove: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sunlit Carved Relief',
            values: { colorway: 'sunlit_sandstone', accentColor: '#FF9E2C', wallHeight: 3.2, overgrowthLevel: 'lush', hasRelicAlcove: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_temple_arch_gate',
        'modular_temple_corner_pillar',
        'ancient_mossy_brazier',
        'overgrown_temple_floor_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_jade', 'sunlit_sandstone', 'obsidian_sanctum'], 'jungle_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const overgrowthLevel = pick(options.overgrowthLevel, ['sparse', 'lush', 'dense'], 'lush');
    const hasRelicAlcove = options.hasRelicAlcove !== undefined ? Boolean(options.hasRelicAlcove) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, overgrowthLevel, hasRelicAlcove, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        jungle_jade: {
            stone: '#737D76',
            trim: '#525C55',
            moss: '#4C8F44',
            mossBright: '#66AD4F',
            vine: '#5E4630',
            bronze: '#C99A49',
            glow: '#47E5A8'
        },
        sunlit_sandstone: {
            stone: '#C6AC82',
            trim: '#967D58',
            moss: '#5D8A46',
            mossBright: '#78A653',
            vine: '#6B4D31',
            bronze: '#D4A24C',
            glow: '#FF9E2C'
        },
        obsidian_sanctum: {
            stone: '#484E59',
            trim: '#323842',
            moss: '#2F6E52',
            mossBright: '#3F8C67',
            vine: '#3F352E',
            bronze: '#B8904A',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jungle_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.46,
        corniceH: 0.24,
        pilasterX: 0.74,
        pilasterW: 0.22,
        alcoveW: 0.84,
        alcoveH: Math.min(1.34, wallHeight - 1.24),
        alcoveY: 0.46 + (wallHeight - 0.70) * 0.47,
        hasRelicAlcove,
        overgrowthTier: overgrowthLevel === 'sparse' ? 1 : (overgrowthLevel === 'dense' ? 3 : 2)
    });

    const smooth = roleProfile.smoothness || 2.45;
    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const shaftCenterY = L.dadoH + shaftH * 0.5;
    const frontZ = L.wallD * 0.5;
    const backZ = -L.wallD * 0.5;

    const matStone = makeMat('mat_temple_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_temple_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_temple_moss', 'organic_skin', {
        color: pal.moss,
        roughness: 0.78,
        metalness: 0.0,
        microTexture: true,
        microKind: 'bark',
        aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_temple_leaf', 'organic_skin', {
        color: pal.mossBright,
        roughness: 0.72,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matVine = makeMat('mat_temple_vine', 'wood_natural', {
        color: pal.vine,
        roughness: 0.74,
        metalness: 0.02,
        microTexture: true,
        microKind: 'bark'
    });
    const matBronze = makeMat('mat_temple_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matGlow = makeMat('mat_temple_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGlyphDecal = makeCanvasDecal('mat_temple_glyph', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim,
            primaryColor: pal.bronze,
            accentColor: glowHex,
            transparentBg: true
        });
    }, {
        width: 256,
        height: 256,
        roughness: 0.62,
        metalness: 0.18,
        alphaTest: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_temple_stone) matByName.mat_temple_stone.color.set(p.stone);
        if (matByName.mat_temple_trim) matByName.mat_temple_trim.color.set(p.trim);
        if (matByName.mat_temple_moss) matByName.mat_temple_moss.color.set(p.moss);
        if (matByName.mat_temple_leaf) matByName.mat_temple_leaf.color.set(p.mossBright);
        if (matByName.mat_temple_vine) matByName.mat_temple_vine.color.set(p.vine);
        if (matByName.mat_temple_bronze) matByName.mat_temple_bronze.color.set(p.bronze);
        if (matByName.mat_temple_glow) {
            matByName.mat_temple_glow.color.set(g);
            setDayEmissive(matByName.mat_temple_glow, g, 0.28);
            setNightEmissive(matByName.mat_temple_glow, g, 1.55);
        }
        if (matByName.mat_temple_glyph) {
            setNightEmissive(matByName.mat_temple_glyph, g, 0.45);
        }
    });

    // 1. Primary 3-Tier Seamless 2.000m Wall Structure (flatAxes: ['x'] at x = +-1.000m)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.05, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.064, L.wallD + 0.08, 0.012, 1, smooth)),
        matTrim
    ));
    dadoCap.position.set(0, L.dadoH + 0.02, 0);
    animGroup.add(dadoCap);

    const shaftCore = markNamedPart(makeMesh(
        'wall_shaft_core',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    shaftCore.position.set(0, shaftCenterY, 0);
    animGroup.add(shaftCore);

    const dentilBand = markNamedPart(makeMesh(
        'wall_dentil_band',
        makeRoundedBox(L.wallW - 0.008, 0.088, L.wallD + 0.042, 0.010, 1, smooth),
        matTrim
    ));
    dentilBand.position.set(0, L.wallH - L.corniceH - 0.044, 0);
    animGroup.add(dentilBand);

    const corniceCrown = markNamedPart(makeMesh(
        'wall_cornice_crown',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCrown.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCrown);

    // 2. Stepped Temple Pilasters (Front & Back Buttress Symmetry)
    const pilasterH = shaftH - 0.09;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, 0.072, 0.012, 1, smooth));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.052, 0.11, 0.096, 0.012, 1, smooth));
    const pilasterBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.044, 0.12, 0.088, 0.012, 1, smooth));
    const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, shaftH - 0.04, 0.068, 0.012, 1, smooth));
    const runeInlayGeo = makeRoundedBox(0.044, 0.26, 0.018, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(px, L.dadoH + 0.045 + pilasterH * 0.5, frontZ + 0.022);
        animGroup.add(pilaster);

        const pCap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matStone);
        pCap.position.set(px, L.wallH - L.corniceH - 0.10, frontZ + 0.032);
        animGroup.add(pCap);

        const pBase = makeMesh(`wall_pilaster_base_${tag}`, pilasterBaseGeo, matStone);
        pBase.position.set(px, L.dadoH + 0.08, frontZ + 0.028);
        animGroup.add(pBase);

        const runeBar = makeMesh(`wall_rune_inlay_${tag}`, runeInlayGeo, matGlow, false);
        runeBar.position.set(px, shaftCenterY + 0.14, frontZ + 0.056);
        animGroup.add(runeBar);

        const backRib = markNamedPart(makeMesh(`wall_back_rib_${tag}`, backRibGeo, matTrim));
        backRib.position.set(px, shaftCenterY, backZ - 0.022);
        animGroup.add(backRib);
    }
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();
    pilasterBaseGeo.dispose();
    backRibGeo.dispose();
    runeInlayGeo.dispose();

    // 3. Back-Face Temple Plinth & Carved Keystone (4-View Back Polish)
    const backPlinth = markNamedPart(makeMesh(
        'wall_back_plinth',
        makeRoundedBox(1.12, 0.96, 0.056, 0.012, 1, smooth),
        matTrim
    ));
    backPlinth.position.set(0, shaftCenterY - 0.08, backZ - 0.018);
    animGroup.add(backPlinth);

    const backKeystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.12], [0.14, 0.12], [0.09, -0.12], [-0.09, -0.12]],
        0.064, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const backKeystone = makeMesh('wall_back_keystone', backKeystoneGeo, matStone);
    backKeystone.position.set(0, shaftCenterY + 0.42, backZ - 0.022);
    animGroup.add(backKeystone);
    backKeystoneGeo.dispose();

    // 4. Centerpiece Feature: Recessed Relic Alcove OR Carved Temple Relief Tablet
    if (L.hasRelicAlcove) {
        const alcoveFrame = markNamedPart(makeMesh(
            'alcove_frame',
            makeRecessedPanel(L.alcoveW, L.alcoveH, 0.14, 0.085, 0.10, 0.012),
            matTrim
        ));
        alcoveFrame.position.set(0, L.alcoveY, frontZ + 0.042);
        animGroup.add(alcoveFrame);

        const pedimentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-L.alcoveW * 0.56, 0], [L.alcoveW * 0.56, 0], [L.alcoveW * 0.36, 0.16], [-L.alcoveW * 0.36, 0.16]],
            0.155, 0.012, { axis: 'z', cornerRadius: 0.012 }
        ));
        const pediment = markNamedPart(makeMesh('alcove_pediment', pedimentGeo, matStone));
        pediment.position.set(0, L.alcoveY + L.alcoveH * 0.5 - 0.01, frontZ + 0.048);
        animGroup.add(pediment);
        pedimentGeo.dispose();

        const shelf = markNamedPart(makeMesh(
            'alcove_altar_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW - 0.12, 0.08, 0.15, 0.010, 1, smooth)),
            matStone
        ));
        const shelfTopY = L.alcoveY - L.alcoveH * 0.5 + 0.10;
        shelf.position.set(0, shelfTopY - 0.04, frontZ + 0.056);
        animGroup.add(shelf);

        const brazierProfile = [
            [0.0, 0.0], [0.10, 0.0], [0.11, 0.035], [0.055, 0.075],
            [0.065, 0.14], [0.145, 0.21], [0.16, 0.255], [0.13, 0.265],
            [0.105, 0.22], [0.0, 0.21]
        ];
        const brazierGeo = makeLatheProfile(brazierProfile, 14);
        const brazier = markNamedPart(makeMesh('alcove_brazier', brazierGeo, matBronze));
        brazier.position.set(0, shelfTopY - 0.01, frontZ + 0.064);
        animGroup.add(brazier);
        brazierGeo.dispose();

        const relicCore = markNamedPart(makeMesh(
            'alcove_relic_core',
            makeFaceted(new THREE.OctahedronGeometry(0.082, 0)),
            matGlow,
            false
        ));
        relicCore.position.set(0, shelfTopY + 0.275, frontZ + 0.064);
        animGroup.add(relicCore);

        const ringGeo = new THREE.TorusGeometry(0.052, 0.012, 6, 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const medallion = makeMesh(`alcove_bronze_ring_${tag}`, ringGeo, matBronze);
            medallion.position.set(sgn * (L.alcoveW * 0.5 - 0.042), L.alcoveY + 0.22, frontZ + 0.115);
            animGroup.add(medallion);
        }
        ringGeo.dispose();

        mountSurfaceDecal('wall_lintel_glyph_decal', shaftCore, matGlyphDecal, [0.44, 0.20], {
            face: '+z',
            surfaceOffset: 0.005,
            offsetUV: [0, (L.wallH - L.corniceH - 0.22) - shaftCenterY]
        });
    } else {
        const tablet = markNamedPart(makeMesh(
            'wall_relief_tablet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.96, 1.18, 0.078, 0.014, 1, smooth)),
            matTrim
        ));
        tablet.position.set(0, L.alcoveY, frontZ + 0.028);
        animGroup.add(tablet);

        mountSurfaceDecal('wall_relief_glyph_decal', tablet, matGlyphDecal, [0.74, 0.92], {
            face: '+z',
            surfaceOffset: 0.005
        });

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.22, 0.044, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clasp = makeMesh(`wall_tablet_clasp_${tag}`, claspGeo, matBronze);
            clasp.position.set(sgn * 0.49, L.alcoveY, frontZ + 0.056);
            animGroup.add(clasp);
        }
        claspGeo.dispose();
    }

    // 5. Anti-Tiling Weathered Ashlar Relief Stones & Top Cornice Copings (Strictly Inboard of |x| <= 0.90)
    const ashlarSpecs = [
        [-0.46, L.dadoH + 0.34, frontZ + 0.010, 0.24, 0.13],
        [0.44, L.wallH - L.corniceH - 0.28, frontZ + 0.010, 0.26, 0.12],
        [-0.86, L.dadoH + 0.96, frontZ + 0.008, 0.14, 0.16],
        [0.86, L.dadoH + 0.62, frontZ + 0.008, 0.14, 0.15],
        [-0.36, L.dadoH + 0.68, backZ - 0.010, 0.26, 0.14],
        [0.42, L.wallH - L.corniceH - 0.44, backZ - 0.010, 0.24, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.028, 0.007, 1, 2.4);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matStone);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    const copingSpecs = [
        [-0.58, 0.46, 0.055],
        [0.06, 0.52, 0.068],
        [0.64, 0.42, 0.048]
    ];
    for (let i = 0; i < copingSpecs.length; i++) {
        const [cx, cw, ch] = copingSpecs[i];
        const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(cw, ch, L.wallD + 0.03, 0.010, 1, smooth));
        const cMesh = makeMesh(`wall_top_coping_${i + 1}`, cGeo, matStone);
        cMesh.position.set(cx, L.wallH + ch * 0.5 - 0.012, 0);
        cMesh.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    // 6. Tiered Overgrowth: Gnarled Vines, Moss Cushions & Foliage Clumps (Clamped |x| <= 0.90)
    const addVine = (name, pts, radii) => {
        const vGeo = makeTaperedTube(pts, radii, 14, 6, { capEnds: true });
        const vMesh = markNamedPart(makeMesh(name, vGeo, matVine));
        animGroup.add(vMesh);
        vGeo.dispose();
    };

    const addMossPillow = (name, pos, rx, ry, rz, seedOffset) => {
        const mGeo = makeSmoothBlob(1.0, {
            wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2,
            scaleX: rx, scaleY: ry, scaleZ: rz, seed: 31 + seedOffset * 17
        });
        const mMesh = makeMesh(name, mGeo, matMoss);
        mMesh.position.set(pos[0], pos[1], pos[2]);
        animGroup.add(mMesh);
        mGeo.dispose();
    };

    // Tier 1 (Sparse+)
    addVine('vine_upper_left', [
        [-0.64, L.wallH + 0.02, -0.04],
        [-0.68, L.wallH - 0.02, frontZ + 0.045],
        [-0.78, L.wallH - 0.42, frontZ + 0.065],
        [-0.66, L.wallH - 0.92, frontZ + 0.060],
        [-0.74, L.wallH - 1.38, frontZ + 0.045]
    ], [0.028, 0.026, 0.022, 0.017, 0.010]);

    addVine('vine_base_right', [
        [0.72, 0.02, frontZ + 0.075],
        [0.64, 0.32, frontZ + 0.068],
        [0.76, 0.64, frontZ + 0.064],
        [0.68, 1.02, frontZ + 0.052]
    ], [0.032, 0.026, 0.020, 0.012]);

    addMossPillow('moss_cornice_l', [-0.56, L.wallH + 0.02, 0.08], 0.24, 0.08, 0.18, 1);
    addMossPillow('moss_dado_r', [0.58, L.dadoH + 0.03, frontZ + 0.04], 0.20, 0.07, 0.11, 2);
    addMossPillow('moss_back_top', [0.34, L.wallH + 0.02, -0.06], 0.22, 0.075, 0.16, 3);

    for (const [idx, fx, fz] of [[1, -0.62, frontZ + 0.09], [2, 0.56, backZ - 0.09]]) {
        const clump = makeGroundFoliageClump(`foliage_base_${idx}`, matLeaf, {
            blades: 7, width: 0.24, height: 0.26, tiltDeg: 28
        });
        clump.position.set(fx, 0.0, fz);
        clump.rotation.y = idx * 1.4;
        animGroup.add(clump);
    }

    // Tier 2 (Lush+)
    if (L.overgrowthTier >= 2) {
        addVine('vine_cornice_drape', [
            [0.42, L.wallH + 0.03, 0.02],
            [0.52, L.wallH - 0.04, frontZ + 0.055],
            [0.46, L.wallH - 0.54, frontZ + 0.065],
            [0.58, L.wallH - 1.06, frontZ + 0.058],
            [0.50, L.wallH - 1.56, frontZ + 0.042]
        ], [0.026, 0.024, 0.020, 0.015, 0.009]);

        addVine('vine_back_cascade', [
            [-0.44, L.wallH + 0.02, -0.04],
            [-0.52, L.wallH - 0.12, backZ - 0.055],
            [-0.38, L.wallH - 0.72, backZ - 0.060],
            [-0.48, L.wallH - 1.32, backZ - 0.046]
        ], [0.028, 0.024, 0.018, 0.010]);

        addMossPillow('moss_cornice_r', [0.46, L.wallH + 0.025, 0.09], 0.26, 0.09, 0.17, 4);
        addMossPillow('moss_dado_l', [-0.48, L.dadoH + 0.03, frontZ + 0.04], 0.22, 0.075, 0.12, 5);
        addMossPillow('moss_mid_l', [-0.74, L.alcoveY + 0.34, frontZ + 0.065], 0.14, 0.09, 0.08, 6);

        const topClump = makeGroundFoliageClump('foliage_cornice_l', matLeaf, {
            blades: 7, width: 0.28, height: 0.24, tiltDeg: 32
        });
        topClump.position.set(-0.52, L.wallH - 0.01, 0.06);
        animGroup.add(topClump);

        const baseClumpR = makeGroundFoliageClump('foliage_base_r', matLeaf, {
            blades: 7, width: 0.26, height: 0.28, tiltDeg: 26
        });
        baseClumpR.position.set(0.68, 0.0, frontZ + 0.10);
        baseClumpR.rotation.y = 0.8;
        animGroup.add(baseClumpR);
    }

    // Tier 3 (Dense)
    if (L.overgrowthTier >= 3) {
        addVine('vine_banyan_root_l', [
            [-0.82, 0.02, frontZ + 0.09],
            [-0.78, 0.56, frontZ + 0.072],
            [-0.84, 1.24, frontZ + 0.068],
            [-0.72, 1.94, frontZ + 0.070],
            [-0.64, L.wallH - 0.18, frontZ + 0.055]
        ], [0.042, 0.036, 0.030, 0.024, 0.016]);

        addVine('vine_banyan_root_r', [
            [0.82, 0.02, backZ - 0.085],
            [0.76, 0.68, backZ - 0.065],
            [0.80, 1.44, backZ - 0.062],
            [0.68, L.wallH - 0.26, backZ - 0.050]
        ], [0.038, 0.032, 0.025, 0.016]);

        addMossPillow('moss_dense_top_c', [-0.04, L.wallH + 0.035, 0.04], 0.32, 0.10, 0.19, 7);
        addMossPillow('moss_dense_back_dado', [-0.52, L.dadoH + 0.03, backZ - 0.04], 0.24, 0.08, 0.11, 8);

        const denseTopR = makeGroundFoliageClump('foliage_cornice_r', matLeaf, {
            blades: 8, width: 0.30, height: 0.28, tiltDeg: 34
        });
        denseTopR.position.set(0.44, L.wallH - 0.01, 0.04);
        denseTopR.rotation.y = 2.1;
        animGroup.add(denseTopR);

        const denseBaseC = makeGroundFoliageClump('foliage_base_center', matLeaf, {
            blades: 7, width: 0.26, height: 0.22, tiltDeg: 30
        });
        denseBaseC.position.set(-0.24, 0.0, frontZ + 0.085);
        denseBaseC.rotation.y = 1.1;
        animGroup.add(denseBaseC);
    }

    // 7. Standard Modular 2m Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH - L.corniceH - 0.20, frontZ + 0.03], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_temple_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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