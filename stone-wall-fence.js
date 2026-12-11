// Asset: stone_wall_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m stone wall fence with chiseled ashlar relief, stepped end pillars, and configurable top trim + lantern.

export const meta = {
    id: 'stone_wall_fence',
    name: 'Stone Wall Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['fence', 'stone', 'wall', 'boundary', 'modular', 'medieval', 'garden'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobble_slate', options: ['cobble_slate', 'sandstone_estate', 'mossy_garden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.0, max: 1.8, step: 0.1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'iron_pickets', options: ['iron_pickets', 'stone_coping', 'crenellated'] },
        hasPillarLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Estate Stone & Iron', values: { colorway: 'cobble_slate', accentColor: '', wallHeight: 1.35, topTrimStyle: 'iron_pickets', hasPillarLantern: true, nightMode: false } },
        compact_min: { label: 'Low Garden Wall', values: { colorway: 'mossy_garden', accentColor: '', wallHeight: 1.0, topTrimStyle: 'stone_coping', hasPillarLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Manor Fence', values: { colorway: 'sandstone_estate', accentColor: '', wallHeight: 1.8, topTrimStyle: 'iron_pickets', hasPillarLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Dusk', values: { colorway: 'cobble_slate', accentColor: '#FF9E2C', wallHeight: 1.4, topTrimStyle: 'iron_pickets', hasPillarLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Crenellated Keep Wall', values: { colorway: 'sandstone_estate', accentColor: '#00E5FF', wallHeight: 1.6, topTrimStyle: 'crenellated', hasPillarLantern: false, nightMode: false } }
    },
    relatedAssets: ['stone_wall_fence_corner', 'stone_wall_fence_gate', 'wrought_iron_estate_gate', 'mossy_cobblestone_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobble_slate', 'sandstone_estate', 'mossy_garden'], 'cobble_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.0, 1.8, 1.35);
    const topTrimStyle = pick(options.topTrimStyle, ['iron_pickets', 'stone_coping', 'crenellated'], 'iron_pickets');
    const hasPillarLantern = options.hasPillarLantern !== undefined ? Boolean(options.hasPillarLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasPillarLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cobble_slate: { stone: '#7A828E', trim: '#5B6370', moss: '#4C7A46', iron: '#353C46', brass: '#D4A24C', flame: '#FF9E2C' },
        sandstone_estate: { stone: '#C6AE87', trim: '#9C835E', moss: '#6B7D4A', iron: '#383C44', brass: '#D8AA52', flame: '#FF9E2C' },
        mossy_garden: { stone: '#6D7A72', trim: '#4F5C54', moss: '#4A8E48', iron: '#2F363D', brass: '#C49A48', flame: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobble_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const isIronTop = topTrimStyle === 'iron_pickets';
    const isCrenelTop = topTrimStyle === 'crenellated';
    const stoneWallH = isIronTop ? Math.max(0.68, wallHeight * 0.62) : wallHeight - 0.11;
    const railH = isIronTop ? Math.max(0.34, wallHeight - stoneWallH - 0.11) : 0.0;
    const crenelH = isCrenelTop ? 0.24 : 0.0;
    const copingTopY = stoneWallH + 0.11;
    const pillarShaftTopY = copingTopY + (isIronTop ? railH + 0.04 : (isCrenelTop ? crenelH + 0.04 : 0.12));
    const totalHeight = pillarShaftTopY + (hasPillarLantern ? 0.44 : 0.22);

    const L = strictLayout({
        wallW: 2.0,
        wallD: 0.30,
        plinthH: 0.20,
        plinthD: 0.36,
        stoneWallH,
        copingH: 0.11,
        copingD: 0.38,
        copingTopY,
        railH,
        crenelH,
        pillarX: 0.83,
        pillarBaseW: 0.30,
        pillarBaseH: 0.25,
        pillarBaseD: 0.45,
        pillarShaftW: 0.26,
        pillarShaftD: 0.41,
        pillarShaftTopY,
        pillarCapW: 0.31,
        pillarCapH: 0.08,
        pillarCapD: 0.46,
        totalHeight,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.totalHeight]
    });
    const matTrim = makeMat('mat_fence_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.85,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.totalHeight]
    });
    const matMoss = makeMat('mat_fence_moss', 'secondary_trim', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.0,
        microTexture: true,
        microKind: 'bark',
        aoYRange: [0, L.totalHeight]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#CFE9F7',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_fence_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fence_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#48505C',
            primaryColor: '#D4A24C',
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { size: 256, roughness: 0.48, metalness: 0.25, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobble_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_moss) matByName.mat_fence_moss.color.set(p.moss);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_flame) {
            matByName.mat_fence_flame.color.set(f);
            setDayEmissive(matByName.mat_fence_flame, f, 0.35);
            setNightEmissive(matByName.mat_fence_flame, f, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Masonry Tiers (flatAxes: ['x'] for seamless tiling)
    const wallPlinth = markNamedPart(makeMesh(
        'fence_wall_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    wallPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(wallPlinth);

    const coreH = L.stoneWallH - L.plinthH;
    const wallCore = markNamedPart(makeMesh(
        'fence_wall_core',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.010, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    wallCore.position.set(0, L.plinthH + coreH * 0.5, 0);
    animGroup.add(wallCore);

    const wallCoping = markNamedPart(makeMesh(
        'fence_wall_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.copingH, L.copingD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] })),
        matTrim
    ));
    wallCoping.position.set(0, L.stoneWallH + L.copingH * 0.5, 0);
    animGroup.add(wallCoping);

    // Top-down sculpted capstone joint blocks (inboard of pillars)
    const capStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.022, L.copingD - 0.04, 0.008, 2, L.smooth));
    for (const [ci, cx] of [-0.44, 0.0, 0.44].entries()) {
        const capSlab = makeMesh(`fence_coping_slab_${ci + 1}`, capStoneGeo, matStone);
        capSlab.position.set(cx, L.copingTopY + 0.007, 0);
        capSlab.rotation.y = (rand() - 0.5) * 0.03;
        animGroup.add(capSlab);
    }
    capStoneGeo.dispose();

    // 2. Front (+Z) & Back (-Z) Recessed Masonry Panels + Crest Plaque
    const panelH = Math.max(0.28, coreH - 0.14);
    const panelW = 1.18;
    const panelGeo = makeRecessedPanel(panelW, panelH, 0.048, 0.055, 0.026, 0.008);
    const panelFront = markNamedPart(makeMesh('fence_panel_front', panelGeo, matTrim));
    panelFront.position.set(0, L.plinthH + coreH * 0.5, L.wallD * 0.5 + 0.018);
    animGroup.add(panelFront);

    const panelBack = markNamedPart(makeMesh('fence_panel_back', panelGeo, matTrim));
    panelBack.position.set(0, L.plinthH + coreH * 0.5, -(L.wallD * 0.5 + 0.018));
    panelBack.rotation.y = Math.PI;
    animGroup.add(panelBack);
    panelGeo.dispose();

    // Sculpted bronze crest medallion inside front panel
    const plaqueH = Math.min(0.22, panelH * 0.56);
    const plaqueBase = markNamedPart(makeMesh(
        'fence_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueH * 1.15, plaqueH, 0.022, 0.008, 2, 2.4)),
        matBrass
    ));
    plaqueBase.position.set(0, L.plinthH + coreH * 0.5, L.wallD * 0.5 + 0.024);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('fence_crest_decal', plaqueBase, matCrestDecal, [plaqueH * 0.88, plaqueH * 0.82], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 3. Deterministic Chiseled Ashlar Relief Stones (Front & Back, strictly inboard)
    const ashlarSpecs = [
        [-0.46, 0.30, 1, 0.22, 0.11],
        [0.44, 0.68, 1, 0.24, 0.12],
        [-0.36, 0.72, 1, 0.19, 0.10],
        [0.48, 0.28, 1, 0.20, 0.11],
        [-0.44, 0.66, -1, 0.23, 0.12],
        [0.42, 0.32, -1, 0.21, 0.11],
        [-0.32, 0.30, -1, 0.18, 0.10],
        [0.36, 0.70, -1, 0.22, 0.11]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ayFrac, zSgn, aw, ah] = ashlarSpecs[i];
        const ay = L.plinthH + Math.max(0.08, Math.min(coreH - 0.08, coreH * ayFrac));
        const stone = makeMesh(
            `fence_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.028, 0.008, 1, 2.4)),
            i % 2 === 0 ? matStone : matTrim
        );
        stone.position.set(ax, ay, zSgn * (L.wallD * 0.5 + 0.009));
        stone.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05);
        animGroup.add(stone);
    }

    // 4. Stepped End Stone Pillars (inset strictly within |x| <= 0.985m for zero inter-tile Z-fighting)
    const shaftH = L.pillarShaftTopY - L.pillarBaseH;
    const pyramidH = 0.075;
    const capTopY = L.pillarShaftTopY + L.pillarCapH;
    const pyramidTopY = capTopY + pyramidH;
    const rOrb = 0.078;

    const orbLatheGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.068, 0.0],
        [0.072, 0.022],
        [0.046, 0.044],
        [rOrb, 0.095],
        [rOrb * 0.96, 0.135],
        [rOrb * 0.68, 0.172],
        [0.024, 0.194],
        [0.0, 0.204]
    ], lodSeg(18, 12));

    const rivetGeo = new THREE.SphereGeometry(0.014, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarX;

        const pBase = markNamedPart(makeMesh(
            `pillar_base_${tag}`,
            makeRoundedBox(L.pillarBaseW, L.pillarBaseH, L.pillarBaseD, 0.014, 2, L.smooth),
            matTrim
        ));
        pBase.position.set(px, L.pillarBaseH * 0.5, 0);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(
            `pillar_shaft_${tag}`,
            makeRoundedBox(L.pillarShaftW, shaftH, L.pillarShaftD, 0.012, 2, L.smooth),
            matStone
        ));
        pShaft.position.set(px, L.pillarBaseH + shaftH * 0.5, 0);
        animGroup.add(pShaft);

        const pCollar = makeMesh(
            `pillar_iron_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pillarShaftW + 0.026, 0.046, L.pillarShaftD + 0.026, 0.008, 1, 2.6)),
            matIron
        );
        pCollar.position.set(px, L.pillarShaftTopY - 0.12, 0);
        animGroup.add(pCollar);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const rivet = makeMesh(`pillar_rivet_${tag}_${zTag}`, rivetGeo, matBrass);
            rivet.position.set(px, L.pillarShaftTopY - 0.12, zSgn * (L.pillarShaftD * 0.5 + 0.016));
            animGroup.add(rivet);
        }

        const pCap = markNamedPart(makeMesh(
            `pillar_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pillarCapW, L.pillarCapH, L.pillarCapD, 0.014, 2, L.smooth)),
            matTrim
        ));
        pCap.position.set(px, L.pillarShaftTopY + L.pillarCapH * 0.5, 0);
        animGroup.add(pCap);

        const pPyramid = makeMesh(
            `pillar_pyramid_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pillarCapW - 0.04, pyramidH, L.pillarCapD - 0.04, 0.010, { segments: 2, smoothness: 2.3, taper: 0.62 })),
            matStone
        );
        pPyramid.position.set(px, capTopY + pyramidH * 0.5 - 0.006, 0);
        animGroup.add(pPyramid);

        if (hasPillarLantern && sgn > 0) {
            // Hero Asymmetric Focal Accent: Sculpted Wrought-Iron Estate Lantern on Left Pillar
            const lantBaseY = pyramidTopY - 0.012;
            const lantFoot = markNamedPart(makeMesh(
                'lantern_pedestal',
                makeRoundedBox(0.14, 0.042, 0.14, 0.010, 2, 2.4),
                matIron
            ));
            lantFoot.position.set(px, lantBaseY + 0.021, 0);
            animGroup.add(lantFoot);

            const lantRing = makeMesh(
                'lantern_brass_collar',
                makeRoundedBox(0.115, 0.022, 0.115, 0.008, 1, 2.4),
                matBrass
            );
            lantRing.position.set(px, lantBaseY + 0.048, 0);
            animGroup.add(lantRing);

            const cageBotY = lantBaseY + 0.052;
            const cageTopY = cageBotY + 0.19;
            const glassHousing = markNamedPart(makeMesh(
                'lantern_glass_housing',
                makeRoundedBox(0.118, 0.18, 0.118, 0.012, { segments: 2, smoothness: 2.2, taper: 1.18 }),
                matGlass,
                false
            ));
            glassHousing.position.set(px, cageBotY + 0.09, 0);
            animGroup.add(glassHousing);

            const flameCore = markNamedPart(makeMesh(
                'lantern_flame_core',
                makeFaceted(new THREE.OctahedronGeometry(0.042, 1)),
                matFlame,
                false
            ));
            flameCore.scale.set(0.85, 1.35, 0.85);
            flameCore.position.set(px, cageBotY + 0.088, 0);
            animGroup.add(flameCore);

            const cageCornerOffs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
            for (let ci = 0; ci < cageCornerOffs.length; ci++) {
                const [cx, cz] = cageCornerOffs[ci];
                makeStrutBetween(
                    `lantern_strut_${ci + 1}`,
                    [px + cx * 0.056, cageBotY, cz * 0.056],
                    [px + cx * 0.068, cageTopY, cz * 0.068],
                    0.010,
                    matIron,
                    { embed: 0.012, radialSeg: 6, parent: animGroup }
                );
            }

            const roofGeo = makeLatheProfile([
                [0.0, 0.0],
                [0.118, 0.0],
                [0.124, 0.018],
                [0.088, 0.058],
                [0.036, 0.098],
                [0.018, 0.125],
                [0.024, 0.145],
                [0.0, 0.165]
            ], lodSeg(8, 8));
            const lantRoof = markNamedPart(makeMesh('lantern_roof_cap', roofGeo, matIron));
            lantRoof.position.set(px, cageTopY - 0.008, 0);
            lantRoof.rotation.y = Math.PI * 0.25;
            animGroup.add(lantRoof);
            roofGeo.dispose();
        } else {
            const orb = markNamedPart(makeMesh(`pillar_finial_orb_${tag}`, orbLatheGeo, matTrim));
            orb.position.set(px, pyramidTopY - 0.012, 0);
            animGroup.add(orb);

            const brassBand = makeMesh(
                `pillar_finial_collar_${tag}`,
                makeRoundedBox(0.11, 0.022, 0.11, 0.008, 1, 2.5),
                matBrass
            );
            brassBand.position.set(px, pyramidTopY - 0.004, 0);
            animGroup.add(brassBand);
        }
    }
    orbLatheGeo.dispose();
    rivetGeo.dispose();

    // 5. Configurable Top Trim Architecture (Structure Knob: topTrimStyle)
    const spanInnerW = (L.pillarX - L.pillarShaftW * 0.5) * 2 + 0.04;
    if (isIronTop) {
        const botRailY = L.copingTopY + 0.065;
        const topRailY = L.copingTopY + L.railH - 0.065;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanInnerW, 0.032, 0.038, 0.006, 1, 2.6));
        const botRail = markNamedPart(makeMesh('fence_iron_rail_bot', railGeo, matIron));
        botRail.position.set(0, botRailY, 0);
        const topRail = markNamedPart(makeMesh('fence_iron_rail_top', railGeo, matIron));
        topRail.position.set(0, topRailY, 0);
        animGroup.add(botRail, topRail);
        railGeo.dispose();

        const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.0, 0.088],
            [0.028, 0.022],
            [0.014, 0.0],
            [-0.014, 0.0],
            [-0.028, 0.022]
        ], 0.022, 0.005, { axis: 'z', cornerRadius: 0.004 }));

        const picketCount = 7;
        const picketH = L.railH + 0.02;
        const picketGeo = makeRoundedBox(0.024, picketH, 0.024, 0.005, 1, 2.6);
        for (let i = 0; i < picketCount; i++) {
            const u = picketCount > 1 ? (i / (picketCount - 1)) * 2 - 1 : 0;
            const px = u * 0.58;
            const picket = makeMesh(`fence_iron_picket_${i + 1}`, picketGeo, matIron);
            picket.position.set(px, L.copingTopY + picketH * 0.5 - 0.012, 0);
            animGroup.add(picket);

            const spear = makeMesh(`fence_iron_spear_${i + 1}`, spearGeo, i === 3 ? matBrass : matIron);
            spear.position.set(px, L.copingTopY + picketH - 0.018, 0);
            animGroup.add(spear);
        }
        picketGeo.dispose();
        spearGeo.dispose();

        // Central wrought-iron scroll ring + brass boss
        const rScroll = Math.min(0.11, (topRailY - botRailY) * 0.38);
        const scrollGeo = new THREE.TorusGeometry(rScroll, 0.012, 8, lodSeg(20, 14));
        const scrollRing = markNamedPart(makeMesh('fence_center_scroll', scrollGeo, matIron));
        scrollRing.position.set(0, (botRailY + topRailY) * 0.5, 0);
        animGroup.add(scrollRing);
        scrollGeo.dispose();

        const bossGeo = new THREE.SphereGeometry(0.030, 10, 8);
        const bossMesh = makeMesh('fence_scroll_boss', bossGeo, matBrass);
        bossMesh.position.set(0, (botRailY + topRailY) * 0.5, 0);
        animGroup.add(bossMesh);
        bossGeo.dispose();
    } else if (isCrenelTop) {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, L.crenelH, L.wallD + 0.02, 0.012, 2, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.048, L.wallD + 0.06, 0.010, 2, L.smooth));
        for (const [mi, mx] of [-0.44, 0.0, 0.44].entries()) {
            const merlon = markNamedPart(makeMesh(`fence_merlon_${mi + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.copingTopY + L.crenelH * 0.5 - 0.01, 0);
            const mCap = makeMesh(`fence_merlon_cap_${mi + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(mx, L.copingTopY + L.crenelH + 0.01, 0);
            animGroup.add(merlon, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        const tieRingGeo = new THREE.TorusGeometry(0.045, 0.011, 8, 14);
        for (const zSgn of [-1, 1]) {
            const ring = makeMesh(`fence_tie_ring_${zSgn > 0 ? 'f' : 'b'}`, tieRingGeo, matIron);
            ring.position.set(0, L.copingTopY - 0.055, zSgn * (L.copingD * 0.5 + 0.016));
            animGroup.add(ring);
        }
        tieRingGeo.dispose();
    } else {
        // Saddleback stone coping ridge + 3 carved stone studs
        const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanInnerW - 0.04, 0.075, L.copingD - 0.12, 0.012, { segments: 2, smoothness: 2.3, taper: 0.58 }));
        const ridge = markNamedPart(makeMesh('fence_coping_ridge', ridgeGeo, matTrim));
        ridge.position.set(0, L.copingTopY + 0.032, 0);
        animGroup.add(ridge);
        ridgeGeo.dispose();

        const studGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.056, 0.0],
            [0.052, 0.025],
            [0.036, 0.058],
            [0.0, 0.072]
        ], lodSeg(14, 10));
        for (const [si, sx] of [-0.42, 0.0, 0.42].entries()) {
            const stud = makeMesh(`fence_coping_stud_${si + 1}`, studGeo, matStone);
            stud.position.set(sx, L.copingTopY + 0.062, 0);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    // 6. Organic Moss / Lichen Cushions at Plinth & Coping Joints
    const mossSpecs = [
        [-0.64, L.plinthH - 0.01, L.plinthD * 0.5 - 0.01, 0.075, 1.4, 0.55, 0.85],
        [0.62, L.plinthH - 0.01, -(L.plinthD * 0.5 - 0.01), 0.068, 1.3, 0.52, 0.82],
        [-0.58, L.copingTopY + 0.005, L.copingD * 0.5 - 0.03, 0.055, 1.5, 0.42, 0.78],
        [0.54, L.plinthH - 0.01, L.plinthD * 0.5 - 0.01, 0.058, 1.25, 0.48, 0.80]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, rMoss, sx, sy, sz] = mossSpecs[i];
        const mossGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + i * 17 });
        const moss = makeMesh(`fence_moss_tuft_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(moss);
        mossGeo.dispose();
    }

    // 7. Modular 2.0m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.copingTopY, 0], [0, 0, 0], { accepts: ['prop_small'] });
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