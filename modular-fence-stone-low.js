// Asset: modular_fence_stone_low | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked low masonry fence) | Rig: static_diorama
// Features: seamless flat-X mating slabs, running-bond ashlar relief, 3 top trim styles, asymmetric post lantern

export const meta = {
    id: 'modular_fence_stone_low',
    name: 'Modular Low Stone Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'low_cover', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'stone', 'low', 'modular', 'boundary', 'wall', 'garden', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobble_granite', options: ['cobble_granite', 'sandstone_estate', 'mossy_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.35, step: 0.1 },
        stoneCourses: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'beveled_coping', options: ['beveled_coping', 'iron_cresting', 'mossy_cap'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Lantern Fence',
            values: { colorway: 'cobble_granite', accentColor: '', wallHeight: 1.05, stoneCourses: 3, topTrimStyle: 'beveled_coping', hasLanternPost: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Stone Wall',
            values: { colorway: 'cobble_granite', accentColor: '', wallHeight: 0.85, stoneCourses: 2, topTrimStyle: 'beveled_coping', hasLanternPost: false, nightMode: false }
        },
        grand_max: {
            label: 'Estate Iron-Crested Fence',
            values: { colorway: 'sandstone_estate', accentColor: '', wallHeight: 1.35, stoneCourses: 4, topTrimStyle: 'iron_cresting', hasLanternPost: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Iron Crest Night',
            values: { colorway: 'cobble_granite', accentColor: '#FF9E2C', wallHeight: 1.15, stoneCourses: 3, topTrimStyle: 'iron_cresting', hasLanternPost: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Cottage Wall',
            values: { colorway: 'mossy_cottage', accentColor: '#7BE86B', wallHeight: 0.95, stoneCourses: 3, topTrimStyle: 'mossy_cap', hasLanternPost: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_fence_stone_gate', 'modular_fence_stone_corner', 'modular_fence_iron_tall', 'cobblestone_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobble_granite', 'sandstone_estate', 'mossy_cottage'], 'cobble_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 0.85, 1.35, 1.05);
    const stoneCourses = clampInt(options.stoneCourses, 2, 4, 3);
    const topTrimStyle = pick(options.topTrimStyle, ['beveled_coping', 'iron_cresting', 'mossy_cap'], 'beveled_coping');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, stoneCourses, topTrimStyle, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cobble_granite: {
            stone: '#7A828E', trim: '#565E6A', blockAlt: '#8D95A1',
            iron: '#363D46', brass: '#D4A24C', moss: '#4E8F46',
            glass: '#BCE4F7', flame: '#FF9E2C', crestInk: '#3E4550'
        },
        sandstone_estate: {
            stone: '#C9AE82', trim: '#9B7F58', blockAlt: '#D8C098',
            iron: '#34383F', brass: '#DCAA4E', moss: '#6B8F4E',
            glass: '#D6EEF8', flame: '#FFB347', crestInk: '#6E5538'
        },
        mossy_cottage: {
            stone: '#6B776F', trim: '#4B574F', blockAlt: '#7E8A80',
            iron: '#30363C', brass: '#C69648', moss: '#4C9A44',
            glass: '#B8E0D4', flame: '#7BE86B', crestInk: '#37423A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cobble_granite;
    const flameHex = resolveHex(accentColor, pal.flame);
    const sm = roleProfile.smoothness || 2.45;

    const plinthH = 0.16;
    const copingH = 0.11;
    const pierExtraH = 0.15;
    const pierCapH = 0.085;
    const pierBodyH = wallHeight + pierExtraH - pierCapH;
    const pierCapTopY = wallHeight + pierExtraH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        plinthH,
        plinthD: 0.36,
        copingH,
        copingD: 0.37,
        coreH: wallHeight - plinthH - copingH,
        pierX: 0.81,
        pierW: 0.32,
        pierD: 0.42,
        pierExtraH,
        pierCapH,
        pierBodyH,
        pierCapW: 0.36,
        pierCapD: 0.46,
        pierCapTopY,
        totalStoneH: pierCapTopY + 0.12,
        spanHalfW: 0.64,
        railH: 0.34,
        stoneCourses
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.totalStoneH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_fence_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.totalStoneH], microTexture: true, microKind: 'stone'
    });
    const matBlockAlt = makeMat('mat_fence_block_alt', 'stone_mineral', {
        color: pal.blockAlt, roughness: 0.86, metalness: 0.03,
        aoYRange: [0, L.totalStoneH], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_fence_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.80, metalness: 0.01,
        microTexture: true, microKind: 'bark'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matStoneCrest = makeCanvasDecal('mat_stone_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.blockAlt, accentColor: pal.brass, transparentBg: true
        });
        ctx.fillStyle = pal.crestInk;
        ctx.font = `bold ${Math.round(h * 0.16)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD II', w * 0.5, h * 0.82, w * 0.72);
    }, {
        size: 256, roughness: 0.84, metalness: 0.06, alphaTest: 0.35, clipCircle: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobble_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_block_alt) matByName.mat_fence_block_alt.color.set(p.blockAlt);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_moss) matByName.mat_fence_moss.color.set(p.moss);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(f);
            setDayEmissive(matByName.mat_lantern_core, f, 0.28);
            setNightEmissive(matByName.mat_lantern_core, f, 1.85);
        }
    });

    // Primary: Seamless 2.000m grid-locked plinth, wall core, and coping (flatAxes: ['x'])
    const plinth = markNamedPart(makeMesh(
        'fence_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallCore = markNamedPart(makeMesh(
        'fence_wall_core',
        makeRoundedBox(L.wallW, L.coreH, L.wallD, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matStone
    ));
    wallCore.position.set(0, L.plinthH + L.coreH * 0.5, 0);
    animGroup.add(wallCore);

    const copingSlabH = topTrimStyle === 'mossy_cap' ? L.copingH * 0.68 : L.copingH;
    const copingSlab = markNamedPart(makeMesh(
        'fence_coping_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, copingSlabH, L.copingD, 0.016, { segments: 1, smoothness: sm, flatAxes: ['x'] })),
        matTrim
    ));
    copingSlab.position.set(0, L.plinthH + L.coreH + copingSlabH * 0.5, 0);
    animGroup.add(copingSlab);

    // Secondary: Twin Recessed Architectural Wall Panels (Front +Z and Back -Z for 4-view polish)
    const panelW = L.spanHalfW * 2 - 0.12;
    const panelH = Math.max(0.32, L.coreH - 0.10);
    const panelD = 0.036;
    const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.048, 0.018, 0.008);
    for (const [tag, sgnZ] of [['front', 1], ['back', -1]]) {
        const panel = markNamedPart(makeMesh(`fence_recess_${tag}`, panelGeo, matTrim));
        panel.position.set(0, L.plinthH + L.coreH * 0.5, sgnZ * (L.wallD * 0.5 + panelD * 0.5 - 0.006));
        if (sgnZ < 0) panel.rotation.y = Math.PI;
        animGroup.add(panel);
    }
    panelGeo.dispose();

    // Secondary: Left & Right Stone Piers (strictly inset within |x| <= 0.990m)
    const pierBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierBodyH, L.pierD, 0.016, 2, sm));
    const pierCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.036, L.plinthH + 0.045, L.pierD + 0.038, 0.016, 2, sm));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierCapD, 0.018, 2, sm));
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.075, 0.30, 0.018, { segments: 2, smoothness: sm, taper: 0.56 }));
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, L.pierD + 0.024, 0.012, 1, sm));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.048, L.pierD + 0.034, 0.006, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.012, 6, 5);

    let rightPierMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const pierBody = markNamedPart(makeMesh(`fence_pier_${tag}`, pierBodyGeo, matStone));
        pierBody.position.set(px, L.pierBodyH * 0.5, 0);
        animGroup.add(pierBody);
        if (tag === 'r') rightPierMesh = pierBody;

        const collar = makeMesh(`pier_collar_${tag}`, pierCollarGeo, matTrim);
        collar.position.set(px, (L.plinthH + 0.045) * 0.5, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`pier_cap_${tag}`, pierCapGeo, matTrim));
        cap.position.set(px, L.pierBodyH + L.pierCapH * 0.5, 0);
        animGroup.add(cap);

        if (!(tag === 'l' && hasLanternPost)) {
            const finial = makeMesh(`pier_finial_${tag}`, finialGeo, matBlockAlt);
            finial.position.set(px, L.pierCapTopY + 0.032, 0);
            animGroup.add(finial);
        }

        // Alternating corner quoins along pier edges
        const quoinLevels = [L.plinthH + 0.16, L.pierBodyH - 0.16];
        for (let qi = 0; qi < quoinLevels.length; qi++) {
            const qSide = qi % 2 === 0 ? -sgn : sgn;
            const quoin = makeMesh(`pier_quoin_${tag}_${qi + 1}`, quoinGeo, qi % 2 === 0 ? matBlockAlt : matTrim);
            quoin.position.set(px + qSide * (L.pierW * 0.5 - 0.042), quoinLevels[qi], 0);
            quoin.rotation.z = (rand() - 0.5) * 0.035;
            animGroup.add(quoin);
        }

        // Forged iron structural tie-plate & chunky 1.5x rivets
        const tieY = L.plinthH + L.coreH * 0.82;
        const tiePlate = makeMesh(`iron_tie_${tag}`, tiePlateGeo, matIron);
        tiePlate.position.set(px - sgn * (L.pierW * 0.5 - 0.04), tieY, 0);
        animGroup.add(tiePlate);

        for (const rz of [-1, 1]) {
            const rivet = makeMesh(`iron_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rivet.position.set(px - sgn * (L.pierW * 0.5 - 0.04), tieY, rz * (L.pierD * 0.5 + 0.017));
            animGroup.add(rivet);
        }
    }
    pierBodyGeo.dispose();
    pierCollarGeo.dispose();
    pierCapGeo.dispose();
    finialGeo.dispose();
    quoinGeo.dispose();
    tiePlateGeo.dispose();
    rivetGeo.dispose();

    // Mounted circular stone ward crest decal on right pier front face (+Z)
    if (rightPierMesh) {
        mountSurfaceDecal('pier_crest_decal', rightPierMesh, matStoneCrest, [0.20, 0.20], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, 0.06], conformToSurface: 'auto'
        });
    }

    // Secondary/Tertiary: Staggered Running-Bond Ashlar Relief Blocks (Front +Z & Back -Z)
    const courseH = panelH / L.stoneCourses;
    const blockH = Math.max(0.08, courseH * 0.72);
    const blockW = 0.27;
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(blockW, blockH, 0.028, 0.010, 1, sm));
    for (let row = 0; row < L.stoneCourses; row++) {
        const yRow = L.plinthH + 0.05 + (row + 0.5) * courseH;
        const isOffset = row % 2 === 1;
        const xPositions = isOffset ? [-0.30, 0.0, 0.30] : [-0.40, -0.10, 0.20, 0.44];
        for (const sgnZ of [1, -1]) {
            for (let ci = 0; ci < xPositions.length; ci++) {
                const bx = xPositions[ci] + (sgnZ < 0 ? -0.02 : 0.0);
                if (Math.abs(bx) > 0.46) continue;
                const matChoice = (row + ci) % 2 === 0 ? matBlockAlt : matStone;
                const block = makeMesh(`ashlar_r${row + 1}_${sgnZ > 0 ? 'f' : 'b'}_${ci + 1}`, blockGeo, matChoice);
                const relief = 0.006 + rand() * 0.008;
                block.position.set(bx, yRow, sgnZ * (L.wallD * 0.5 + 0.012 + relief));
                block.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04);
                animGroup.add(block);
            }
        }
    }
    blockGeo.dispose();

    // Structure Variant: Top Trim Style
    const copingTopY = L.plinthH + L.coreH + copingSlabH;
    if (topTrimStyle === 'beveled_coping') {
        const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.058, L.copingD - 0.05, 0.016, { segments: 2, smoothness: sm, taper: 0.74 }));
        for (const [ri, rx] of [-0.41, 0.0, 0.41].entries()) {
            const ridge = markNamedPart(makeMesh(`coping_ridge_${ri + 1}`, ridgeGeo, ri === 1 ? matBlockAlt : matTrim));
            ridge.position.set(rx, copingTopY + 0.024, 0);
            ridge.rotation.set(0, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.025);
            animGroup.add(ridge);
        }
        ridgeGeo.dispose();
    } else if (topTrimStyle === 'iron_cresting') {
        const railSpanW = L.spanHalfW * 2 + 0.04;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.030, 0.034, 0.006, 1, 2.8));
        const lowerRailY = copingTopY + 0.08;
        const upperRailY = copingTopY + L.railH - 0.05;

        const lowerRail = markNamedPart(makeMesh('crest_rail_lower', railGeo, matIron));
        lowerRail.position.set(0, lowerRailY, 0);
        const upperRail = markNamedPart(makeMesh('crest_rail_upper', railGeo, matIron));
        upperRail.position.set(0, upperRailY, 0);
        animGroup.add(lowerRail, upperRail);
        railGeo.dispose();

        const picketH = L.railH + 0.02;
        const picketGeo = makeRoundedBox(0.026, picketH, 0.026, 0.006, 1, 2.8);
        const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.075], [0.028, 0.018], [0.012, -0.025], [-0.012, -0.025], [-0.028, 0.018]],
            0.022, 0.005, { axis: 'z', cornerRadius: 0.004 }
        ));
        const picketXs = [-0.48, -0.24, 0.0, 0.24, 0.48];
        for (let pi = 0; pi < picketXs.length; pi++) {
            const px = picketXs[pi];
            const picket = makeMesh(`crest_picket_${pi + 1}`, picketGeo, matIron);
            picket.position.set(px, copingTopY + picketH * 0.5 - 0.015, 0);
            animGroup.add(picket);

            const spear = makeMesh(`crest_spear_${pi + 1}`, spearGeo, pi === 2 ? matBrass : matIron);
            spear.position.set(px, copingTopY + picketH + 0.015, 0);
            animGroup.add(spear);
        }
        picketGeo.dispose();
        spearGeo.dispose();

        for (const sgn of [-1, 1]) {
            const scrollPts = [
                [sgn * 0.02, lowerRailY + 0.02, 0],
                [sgn * 0.10, lowerRailY + 0.06, 0],
                [sgn * 0.14, (lowerRailY + upperRailY) * 0.5, 0],
                [sgn * 0.09, upperRailY - 0.04, 0],
                [sgn * 0.03, upperRailY - 0.02, 0]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, [0.010, 0.012, 0.012, 0.011, 0.009], 12, 6, { capEnds: true });
            const scroll = makeMesh(`crest_scroll_${sgn > 0 ? 'l' : 'r'}`, scrollGeo, matIron);
            animGroup.add(scroll);
            scrollGeo.dispose();
        }
    } else if (topTrimStyle === 'mossy_cap') {
        const capStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40, 0.072, L.copingD - 0.02, 0.022, 2, sm));
        for (const [ci, cx] of [-0.40, 0.02, 0.42].entries()) {
            const capStone = makeMesh(`moss_capstone_${ci + 1}`, capStoneGeo, ci === 1 ? matBlockAlt : matStone);
            capStone.position.set(cx, copingTopY + 0.028, (rand() - 0.5) * 0.015);
            capStone.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
            animGroup.add(capStone);
        }
        capStoneGeo.dispose();

        const mossSpecs = [
            [-0.46, copingTopY + 0.064, 0.05, 0.13, 0.055, 0.12],
            [0.14, copingTopY + 0.068, -0.04, 0.15, 0.060, 0.13],
            [0.81, L.pierCapTopY + 0.018, 0.11, 0.11, 0.048, 0.09],
            [-0.18, L.plinthH + 0.012, L.wallD * 0.5 + 0.018, 0.12, 0.046, 0.07]
        ];
        for (let mi = 0; mi < mossSpecs.length; mi++) {
            const [mx, my, mz, sx, sy, sz] = mossSpecs[mi];
            const blobGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + mi * 17 });
            const moss = markNamedPart(makeMesh(`moss_tuft_${mi + 1}`, blobGeo, matMoss));
            moss.position.set(mx, my, mz);
            animGroup.add(moss);
            blobGeo.dispose();
        }
    }

    // Hero Asymmetric Focal Accent: Forged-Iron Post Lantern on Left Pier Cap
    if (hasLanternPost) {
        const lanternGrp = markNamedPart(makeGroup('pier_lantern_group'));
        lanternGrp.position.set(-L.pierX, L.pierCapTopY, 0);
        animGroup.add(lanternGrp);

        const baseLatheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.015], [0.105, -0.015], [0.105, 0.025], [0.072, 0.055], [0.058, 0.105], [0.082, 0.125], [0, 0.125]
        ], 8));
        const lanternBase = makeMesh('lantern_pedestal', baseLatheGeo, matIron);
        lanternGrp.add(lanternBase);
        baseLatheGeo.dispose();

        const cageH = 0.21;
        const cageBotY = 0.125;
        const strutGeo = makeRoundedBox(0.018, cageH, 0.018, 0.004, 1, 2.8);
        const cornerOff = 0.068;
        for (const [si, [sx, sz]] of [[-1, -1], [1, -1], [1, 1], [-1, 1]].entries()) {
            const strut = makeMesh(`lantern_strut_${si + 1}`, strutGeo, matIron);
            strut.position.set(sx * cornerOff, cageBotY + cageH * 0.5, sz * cornerOff);
            lanternGrp.add(strut);
        }
        strutGeo.dispose();

        const glassGeo = makeRoundedBox(0.122, cageH - 0.018, 0.122, 0.012, 1, 2.4);
        const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(0, cageBotY + cageH * 0.5, 0);
        lanternGrp.add(lanternGlass);
        glassGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        const lanternCore = markNamedPart(makeMesh('lantern_core', coreGeo, matFlame, false));
        lanternCore.position.set(0, cageBotY + cageH * 0.48, 0);
        lanternGrp.add(lanternCore);
        coreGeo.dispose();

        const roofLatheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.0], [0.135, 0.0], [0.125, 0.025], [0.065, 0.088], [0.024, 0.125], [0, 0.135]
        ], 8));
        const lanternRoof = makeMesh('lantern_roof', roofLatheGeo, matIron);
        lanternRoof.position.set(0, cageBotY + cageH - 0.008, 0);
        lanternGrp.add(lanternRoof);
        roofLatheGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.024, 0.007, 6, 10);
        const lanternRing = makeMesh('lantern_finial_ring', ringGeo, matBrass);
        lanternRing.position.set(0, cageBotY + cageH + 0.135, 0);
        lanternGrp.add(lanternRing);
        ringGeo.dispose();
    }

    // Tertiary: Ground Pebble Accents at Pier Bases (strictly inside |x| <= 0.90)
    const pebbleSpecs = [
        [-0.56, 0.024, L.plinthD * 0.5 + 0.012, 0.055, 0.032, 0.045],
        [0.54, 0.022, -(L.plinthD * 0.5 + 0.010), 0.060, 0.030, 0.042]
    ];
    for (let pi = 0; pi < pebbleSpecs.length; pi++) {
        const [px, py, pz, sx, sy, sz] = pebbleSpecs[pi];
        const pebGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 73 + pi * 19 });
        const peb = makeMesh(`base_pebble_${pi + 1}`, pebGeo, pi === 0 ? matBlockAlt : matTrim);
        peb.position.set(px, py, pz);
        animGroup.add(peb);
        pebGeo.dispose();
    }

    // Mandatory 2.000m Modular Snap Sockets + Right Pier Pedestal Socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [L.pierX, L.pierCapTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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