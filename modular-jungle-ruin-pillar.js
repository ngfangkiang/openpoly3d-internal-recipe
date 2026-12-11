// Asset: modular_jungle_ruin_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-Locked 2.000m Seamless Colonnade Pillar

export const meta = {
    id: 'modular_jungle_ruin_pillar',
    name: 'Modular Jungle Ruin Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'ruin_colonnade'],
    sceneTags: ['jungle', 'ruin', 'pillar', 'temple', 'modular', 'dungeon', 'ancient', 'mossy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_limestone', options: ['mossy_limestone', 'sandstone_temple', 'obsidian_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        pillarStyle: { type: 'select', group: 'structure', default: 'carved_drum', options: ['carved_drum', 'stepped_monolith', 'twin_colonnade'] },
        hasJungleVines: { type: 'boolean', group: 'structure', default: true },
        hasBrazierSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Jungle Pillar',
            values: { colorway: 'mossy_limestone', accentColor: '', wallHeight: 3.0, pillarStyle: 'carved_drum', hasJungleVines: true, hasBrazierSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Monolith',
            values: { colorway: 'sandstone_temple', accentColor: '', wallHeight: 2.6, pillarStyle: 'stepped_monolith', hasJungleVines: false, hasBrazierSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Twin Colonnade',
            values: { colorway: 'mossy_limestone', accentColor: '#2EE59D', wallHeight: 3.4, pillarStyle: 'twin_colonnade', hasJungleVines: true, hasBrazierSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Ruin Sanctuary',
            values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', wallHeight: 3.2, pillarStyle: 'carved_drum', hasJungleVines: false, hasBrazierSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Obsidian Jade Shrine',
            values: { colorway: 'obsidian_jade', accentColor: '#00E5FF', wallHeight: 2.8, pillarStyle: 'stepped_monolith', hasJungleVines: true, hasBrazierSconces: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_jungle_ruin_arch', 'modular_jungle_ruin_wall', 'mesoamerican_jade_brazier', 'overgrown_temple_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeTaperedTube, wrapRibbonOnSurface,
        makeGroundFoliageClump, bakeConvexEdgeHighlight,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_limestone', 'sandstone_temple', 'obsidian_jade'], 'mossy_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const pillarStyle = pick(options.pillarStyle, ['carved_drum', 'stepped_monolith', 'twin_colonnade'], 'carved_drum');
    const hasJungleVines = options.hasJungleVines !== undefined ? Boolean(options.hasJungleVines) : true;
    const hasBrazierSconces = options.hasBrazierSconces !== undefined ? Boolean(options.hasBrazierSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, pillarStyle, hasJungleVines, hasBrazierSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mossy_limestone: {
            stone: '#777F76',
            trim: '#545D55',
            vine: '#5D432C',
            foliage: '#3F8245',
            moss: '#4E8F47',
            bronze: '#B88940',
            jade: '#2C9E76',
            glow: '#FF9E2C'
        },
        sandstone_temple: {
            stone: '#C2A478',
            trim: '#8C704B',
            vine: '#66482B',
            foliage: '#4C8A3F',
            moss: '#6B8F45',
            bronze: '#C9963E',
            jade: '#2E9A84',
            glow: '#FF9E2C'
        },
        obsidian_jade: {
            stone: '#484E58',
            trim: '#323842',
            vine: '#4D3827',
            foliage: '#2D6F4B',
            moss: '#3A7D56',
            bronze: '#C8A14B',
            jade: '#28B89A',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.56,
        plinthBaseH: 0.24,
        plinthStepH: 0.14,
        lintelBeamH: 0.26,
        lintelCrownH: 0.12,
        footBaseH: 0.22,
        capitalH: 0.28,
        pillarW: 0.56,
        pillarD: 0.50,
        rShaft: 0.26,
        rTwinCol: 0.165,
        twinOffsetX: 0.48
    });

    const plinthTopY = L.plinthBaseH + L.plinthStepH;
    const lintelBotY = L.wallH - L.lintelBeamH - L.lintelCrownH;
    const shaftBotY = plinthTopY + L.footBaseH;
    const shaftTopY = lintelBotY - L.capitalH;
    const shaftH = Math.max(0.9, shaftTopY - shaftBotY);

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.90,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.85,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matVine = makeMat('mat_jungle_vine', 'wood_natural', {
        color: pal.vine,
        roughness: 0.76,
        metalness: 0.02,
        microTexture: true,
        microKind: 'bark'
    });
    const matFoliage = makeMat('mat_jungle_foliage', 'organic_skin', {
        color: pal.foliage,
        roughness: 0.62,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matMoss = makeMat('mat_ruin_moss', 'organic_skin', {
        color: pal.moss,
        roughness: 0.72,
        metalness: 0.01,
        aoMode: 'warm'
    });
    const matBronze = makeMat('mat_temple_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matJade = makeMat('mat_temple_jade', 'glass_clear', {
        color: pal.jade,
        roughness: 0.14,
        metalness: 0.12
    });
    const matGlow = makeMat('mat_ruin_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const glyphDecalMat = makeCanvasDecal('mat_ruin_glyph_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: '#3E463F',
            primaryColor: '#B88940',
            accentColor: '#2C9E76',
            transparentBg: true
        });
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#2C9E76';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        roughness: 0.52,
        metalness: 0.22,
        alphaTest: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_jungle_vine) matByName.mat_jungle_vine.color.set(p.vine);
        if (matByName.mat_jungle_foliage) matByName.mat_jungle_foliage.color.set(p.foliage);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_temple_bronze) matByName.mat_temple_bronze.color.set(p.bronze);
        if (matByName.mat_temple_jade) matByName.mat_temple_jade.color.set(p.jade);
        if (matByName.mat_ruin_glow) {
            matByName.mat_ruin_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_glow, g, 0.28);
            setNightEmissive(matByName.mat_ruin_glow, g, 1.60);
        }
    });

    // 1. Continuous 2.000m Seamless Stylobate Plinth (flatAxes: ['x'] locks x = ±1.000m)
    const plinthBase = markNamedPart(makeMesh(
        'plinth_base',
        makeRoundedBox(L.wallW, L.plinthBaseH, L.wallD + 0.14, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthStep = markNamedPart(makeMesh(
        'plinth_step_upper',
        makeRoundedBox(L.wallW, L.plinthStepH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    plinthStep.position.set(0, L.plinthBaseH + L.plinthStepH * 0.5, 0);
    animGroup.add(plinthStep);

    // Flanking low temple curb blocks inboard of x = ±0.99m
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.16, 0.34, 0.014, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = makeMesh(`wing_curb_${tag}`, curbGeo, matTrim);
        curb.position.set(sgn * 0.78, plinthTopY + 0.07, 0);
        curb.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.03);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 2. Hero Pillar Assembly (3 structural silhouettes)
    const buildColumnUnit = (prefix, cx, rCol, isTwin) => {
        const baseW = isTwin ? rCol * 2.55 : L.pillarW + 0.14;
        const baseD = isTwin ? rCol * 2.45 : L.pillarD + 0.12;

        const footBlock = markNamedPart(makeMesh(
            `${prefix}_foot_base`,
            bakeConvexEdgeHighlight(makeRoundedBox(baseW, L.footBaseH, baseD, 0.018, 2, 2.4)),
            matTrim
        ));
        footBlock.position.set(cx, plinthTopY + L.footBaseH * 0.5 - 0.012, 0);
        animGroup.add(footBlock);

        const collarGeo = makeLatheProfile([
            [0, 0.0],
            [rCol * 1.18, 0.0],
            [rCol * 1.16, 0.045],
            [rCol * 1.04, 0.09],
            [rCol * 1.08, 0.12],
            [rCol * 0.96, 0.15],
            [0, 0.15]
        ], lodSeg(14, 10));
        const footCollar = makeMesh(`${prefix}_foot_collar`, collarGeo, matStone);
        footCollar.position.set(cx, shaftBotY - 0.025, 0);
        animGroup.add(footCollar);
        collarGeo.dispose();

        if (pillarStyle === 'stepped_monolith') {
            const monoW = isTwin ? rCol * 1.95 : L.pillarW;
            const monoD = isTwin ? rCol * 1.85 : L.pillarD;
            const monoShaft = markNamedPart(makeMesh(
                `${prefix}_monolith_shaft`,
                makeRoundedBox(monoW, shaftH + 0.04, monoD, 0.024, { segments: 2, smoothness: 2.35, taper: 0.90 }),
                matStone
            ));
            monoShaft.position.set(cx, shaftBotY + shaftH * 0.5, 0);
            animGroup.add(monoShaft);

            const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, shaftH - 0.08, 0.085, 0.012, 1, 2.5));
            const rxOff = monoW * 0.45;
            const rzOff = monoD * 0.45;
            const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
            for (let i = 0; i < corners.length; i++) {
                const rib = makeMesh(`${prefix}_corner_rib_${i + 1}`, ribGeo, matTrim);
                rib.position.set(cx + corners[i][0] * rxOff, shaftBotY + shaftH * 0.5, corners[i][1] * rzOff);
                animGroup.add(rib);
            }
            ribGeo.dispose();

            for (const fSgn of [1, -1]) {
                const fTag = fSgn > 0 ? 'front' : 'back';
                const niche = makeMesh(
                    `${prefix}_recess_${fTag}`,
                    makeRecessedPanel(monoW * 0.56, shaftH * 0.54, 0.08, 0.055, 0.04, 0.010, { face: fSgn > 0 ? '+z' : '-z' }),
                    matTrim
                );
                niche.position.set(cx, shaftBotY + shaftH * 0.5, fSgn * (monoD * 0.5 + 0.008));
                animGroup.add(niche);

                const inlay = makeMesh(
                    `${prefix}_jade_inlay_${fTag}`,
                    makeFaceted(makeRoundedBox(monoW * 0.16, shaftH * 0.34, 0.026, 0.008, 1, 2.2)),
                    matJade
                );
                inlay.position.set(cx, shaftBotY + shaftH * 0.5, fSgn * (monoD * 0.5 + 0.014));
                animGroup.add(inlay);
            }
        } else {
            // Carved cylindrical stone drum stack (for carved_drum & twin_colonnade)
            const drumCount = 3;
            const segH = shaftH / drumCount;
            for (let dIdx = 0; dIdx < drumCount; dIdx++) {
                const t0 = dIdx / drumCount;
                const t1 = (dIdx + 1) / drumCount;
                const rBot = rCol * (1.02 - t0 * 0.10);
                const rTop = rCol * (1.02 - t1 * 0.10);
                const rBelly = (rBot + rTop) * 0.525;
                const drumGeo = makeLatheProfile([
                    [0, 0],
                    [rBot * 0.94, 0],
                    [rBot, segH * 0.08],
                    [rBelly, segH * 0.50],
                    [rTop, segH * 0.92],
                    [rTop * 0.94, segH],
                    [0, segH]
                ], lodSeg(16, 10));
                const drum = markNamedPart(makeMesh(`${prefix}_drum_${dIdx + 1}`, drumGeo, dIdx % 2 === 0 ? matStone : matTrim));
                drum.position.set(cx, shaftBotY + dIdx * segH - 0.008, 0);
                drum.rotation.y = dIdx * 0.28 + (rand() - 0.5) * 0.06;
                animGroup.add(drum);
                drumGeo.dispose();
            }

            // Sculpted vertical stone flutes / relief bands around drums
            const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(rCol * 0.24, shaftH * 0.88, rCol * 0.24, 0.012, 1, 2.4));
            for (let fi = 0; fi < 4; fi++) {
                const ang = fi * Math.PI * 0.5 + Math.PI * 0.25;
                const flute = makeMesh(`${prefix}_flute_${fi + 1}`, fluteGeo, matTrim);
                flute.position.set(cx + Math.cos(ang) * rCol * 0.86, shaftBotY + shaftH * 0.5, Math.sin(ang) * rCol * 0.86);
                flute.rotation.y = -ang;
                animGroup.add(flute);
            }
            fluteGeo.dispose();

            // Front & back recessed glyph shrines on middle drum
            for (const fSgn of [1, -1]) {
                const fTag = fSgn > 0 ? 'front' : 'back';
                const tablet = makeMesh(
                    `${prefix}_recess_${fTag}`,
                    makeRecessedPanel(rCol * 1.05, shaftH * 0.34, 0.085, 0.045, 0.04, 0.009, { face: fSgn > 0 ? '+z' : '-z' }),
                    matTrim
                );
                tablet.position.set(cx, shaftBotY + shaftH * 0.52, fSgn * (rCol * 0.95 + 0.012));
                animGroup.add(tablet);

                const gem = makeMesh(
                    `${prefix}_jade_inlay_${fTag}`,
                    makeFaceted(new THREE.OctahedronGeometry(rCol * 0.22, 0)),
                    matJade
                );
                gem.scale.set(0.75, 1.35, 0.45);
                gem.position.set(cx, shaftBotY + shaftH * 0.52, fSgn * (rCol * 0.95 + 0.022));
                animGroup.add(gem);
            }
        }

        // Mid-shaft bronze collar ring
        const midBandGeo = makeLatheProfile([
            [0, 0],
            [rCol * 1.12, 0],
            [rCol * 1.16, 0.035],
            [rCol * 1.12, 0.07],
            [0, 0.07]
        ], lodSeg(14, 10));
        const midBand = makeMesh(`${prefix}_mid_band`, midBandGeo, matBronze);
        midBand.position.set(cx, shaftBotY + shaftH * 0.5 - 0.035, 0);
        animGroup.add(midBand);
        midBandGeo.dispose();

        // Stepped Mesoamerican Capital
        const capW1 = isTwin ? rCol * 2.55 : L.pillarW + 0.14;
        const capD1 = isTwin ? rCol * 2.35 : L.pillarD + 0.10;
        const capLower = markNamedPart(makeMesh(
            `${prefix}_capital_lower`,
            bakeConvexEdgeHighlight(makeRoundedBox(capW1, L.capitalH * 0.52, capD1, 0.016, 1, 2.4)),
            matTrim
        ));
        capLower.position.set(cx, shaftTopY + L.capitalH * 0.26 - 0.010, 0);
        animGroup.add(capLower);

        const capW2 = isTwin ? rCol * 3.10 : L.pillarW + 0.34;
        const capD2 = isTwin ? rCol * 2.70 : L.pillarD + 0.18;
        const capUpper = markNamedPart(makeMesh(
            `${prefix}_capital_upper`,
            bakeConvexEdgeHighlight(makeRoundedBox(capW2, L.capitalH * 0.54, capD2, 0.018, 2, 2.4)),
            matStone
        ));
        capUpper.position.set(cx, lintelBotY - L.capitalH * 0.25 + 0.010, 0);
        animGroup.add(capUpper);
    };

    if (pillarStyle === 'twin_colonnade') {
        buildColumnUnit('pillar_l', L.twinOffsetX, L.rTwinCol, true);
        buildColumnUnit('pillar_r', -L.twinOffsetX, L.rTwinCol, true);

        // Central carved temple tie-beam & hanging jade medallion between twin columns
        const tieBeam = markNamedPart(makeMesh(
            'colonnade_tie_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.twinOffsetX * 2.0, 0.18, 0.24, 0.014, 1, 2.4)),
            matTrim
        ));
        tieBeam.position.set(0, shaftTopY - 0.22, 0);
        animGroup.add(tieBeam);

        const centralOrb = makeMesh('colonnade_jade_orb', makeFaceted(new THREE.OctahedronGeometry(0.11, 1)), matJade);
        centralOrb.position.set(0, shaftTopY - 0.44, 0);
        animGroup.add(centralOrb);

        makeStrutBetween('colonnade_orb_chain', [0, shaftTopY - 0.26, 0], [0, shaftTopY - 0.36, 0], 0.022, matBronze, { embed: 0.02, parent: animGroup });
    } else {
        buildColumnUnit('pillar', 0, L.rShaft, false);

        // Sculpted Mesoamerican corbel brackets supporting overhead lintel
        const corbelPts = [
            [-0.14, 0.18], [0.16, 0.18], [0.16, 0.06],
            [0.06, 0.06], [0.06, -0.06], [-0.04, -0.06],
            [-0.04, -0.18], [-0.14, -0.18]
        ];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.36, 0.012, { axis: 'z', cornerRadius: 0.010 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const corbel = markNamedPart(makeMesh(`corbel_bracket_${tag}`, corbelGeo, matTrim));
            corbel.position.set(sgn * 0.44, lintelBotY - 0.16, 0);
            if (sgn < 0) corbel.rotation.y = Math.PI;
            animGroup.add(corbel);
        }
        corbelGeo.dispose();
    }

    // 3. Continuous 2.000m Carved Architrave / Lintel Entablature (flatAxes: ['x'])
    const lintelMain = markNamedPart(makeMesh(
        'lintel_main_beam',
        makeRoundedBox(L.wallW, L.lintelBeamH, L.wallD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    lintelMain.position.set(0, lintelBotY + L.lintelBeamH * 0.5, 0);
    animGroup.add(lintelMain);

    const lintelCrown = markNamedPart(makeMesh(
        'lintel_crown_slab',
        makeRoundedBox(L.wallW, L.lintelCrownH, L.wallD + 0.12, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    lintelCrown.position.set(0, L.wallH - L.lintelCrownH * 0.5, 0);
    animGroup.add(lintelCrown);

    // Top-down coping relief strips inboard of x = ±0.92m
    const copingGeo = makeRoundedBox(0.56, 0.036, 0.28, 0.010, 1, 2.4);
    for (const [ci, cx] of [[1, -0.58], [2, 0.0], [3, 0.58]]) {
        const coping = makeMesh(`lintel_top_coping_${ci}`, copingGeo, matStone);
        coping.position.set(cx, L.wallH + 0.008, 0);
        coping.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(coping);
    }
    copingGeo.dispose();

    // Front & Back Carved Temple Keystones + Surface Glyph Decals
    const keystonePts = [[-0.19, 0.16], [0.19, 0.16], [0.14, -0.15], [-0.14, -0.15]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.08, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    for (const fSgn of [1, -1]) {
        const fTag = fSgn > 0 ? 'front' : 'back';
        const keystone = markNamedPart(makeMesh(`lintel_keystone_${fTag}`, keystoneGeo, matTrim));
        keystone.position.set(0, lintelBotY + L.lintelBeamH * 0.52, fSgn * (L.wallD * 0.5 + 0.018));
        animGroup.add(keystone);

        mountSurfaceDecal(`glyph_decal_${fTag}`, keystone, glyphDecalMat, [0.22, 0.22], {
            face: fSgn > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }
    keystoneGeo.dispose();

    // Frieze dentil blocks (front & back, strictly within |x| <= 0.86m)
    const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.095, 0.055, 0.008, 1, 2.4));
    const dentilXs = [-0.76, -0.46, 0.46, 0.76];
    let dentilIdx = 0;
    for (const fSgn of [1, -1]) {
        for (const dx of dentilXs) {
            dentilIdx += 1;
            const dMesh = makeMesh(`lintel_dentil_${dentilIdx}`, dentilGeo, matTrim);
            dMesh.position.set(dx, lintelBotY + L.lintelBeamH * 0.55, fSgn * (L.wallD * 0.5 + 0.020));
            animGroup.add(dMesh);
        }
    }
    dentilGeo.dispose();

    // Protruding weathered ashlar relief stones on plinth & lintel (front & back)
    const ashlarSpecs = [
        [-0.64, L.plinthBaseH * 0.52, L.wallD * 0.5 + 0.068],
        [0.58, L.plinthBaseH * 0.52, L.wallD * 0.5 + 0.068],
        [-0.32, L.plinthBaseH + L.plinthStepH * 0.5, L.wallD * 0.5 + 0.022],
        [0.44, L.plinthBaseH * 0.52, -(L.wallD * 0.5 + 0.068)],
        [-0.56, L.plinthBaseH * 0.52, -(L.wallD * 0.5 + 0.068)],
        [0.28, lintelBotY + L.lintelBeamH * 0.45, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.11, 0.032, 0.009, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const aMesh = makeMesh(`ashlar_relief_${i + 1}`, ashlarGeo, matStone);
        aMesh.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        aMesh.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05);
        animGroup.add(aMesh);
    }
    ashlarGeo.dispose();

    // 4. Optional Jungle Vines, Moss Cushions & Tropical Foliage
    if (hasJungleVines) {
        const vineTargetX = pillarStyle === 'twin_colonnade' ? L.twinOffsetX : 0;
        const rVineHost = pillarStyle === 'twin_colonnade' ? L.rTwinCol : (pillarStyle === 'stepped_monolith' ? L.pillarW * 0.54 : L.rShaft);
        const wrapGeo = wrapRibbonOnSurface(
            (y, t) => rVineHost * (1.03 - t * 0.07),
            shaftBotY + 0.06,
            shaftTopY - 0.06,
            { turns: 1.65, samples: 32, thickness: 0.038, width: 0.044, embed: 0.008, startDeg: 25, profile: 'round' }
        );
        const mainVine = markNamedPart(makeMesh('jungle_vine_wrap', wrapGeo, matVine));
        mainVine.position.set(vineTargetX, 0, 0);
        animGroup.add(mainVine);
        wrapGeo.dispose();

        // Draped hanging liana tendril descending from the lintel on the opposite side
        const drapeX = pillarStyle === 'twin_colonnade' ? -L.twinOffsetX : -0.62;
        const drapePts = [
            [drapeX, lintelBotY + 0.08, L.wallD * 0.46],
            [drapeX + 0.05, lintelBotY - 0.34, L.wallD * 0.50],
            [drapeX - 0.04, lintelBotY - 0.78, L.wallD * 0.46],
            [drapeX + 0.02, lintelBotY - 1.18, L.wallD * 0.42]
        ];
        const drapeGeo = makeTaperedTube(drapePts, [0.026, 0.022, 0.016, 0.008], 16, 6);
        const drapeVine = makeMesh('jungle_vine_drape', drapeGeo, matVine);
        animGroup.add(drapeVine);
        drapeGeo.dispose();

        // Moss cushions nestled along plinth, capital, and lintel top (all |x| <= 0.86m)
        const mossSpots = [
            [-0.68, plinthTopY + 0.04, 0.20, 0.18, 0.07, 0.14],
            [0.64, plinthTopY + 0.04, -0.18, 0.16, 0.06, 0.13],
            [0.36, L.wallH + 0.02, 0.12, 0.22, 0.07, 0.16],
            [-0.42, L.wallH + 0.02, -0.10, 0.19, 0.06, 0.15],
            [vineTargetX + rVineHost * 0.65, shaftTopY - 0.02, 0.16, 0.14, 0.06, 0.12]
        ];
        for (let mi = 0; mi < mossSpots.length; mi++) {
            const ms = mossSpots[mi];
            const mossGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.8, scaleX: ms[3], scaleY: ms[4], scaleZ: ms[5], seed: 101 + mi * 17 });
            const mossMesh = makeMesh(`ruin_moss_patch_${mi + 1}`, mossGeo, matMoss);
            mossMesh.position.set(ms[0], ms[1], ms[2]);
            animGroup.add(mossMesh);
            mossGeo.dispose();
        }

        // Lush tropical fern/frond clumps at base & lintel overhang
        const fernSpots = [
            [-0.72, plinthTopY - 0.01, 0.22, 0.28, 0.30, 0.2],
            [0.70, plinthTopY - 0.01, 0.18, 0.26, 0.26, -0.4],
            [-0.54, L.wallH - 0.02, 0.16, 0.24, 0.22, 0.7]
        ];
        for (let fi = 0; fi < fernSpots.length; fi++) {
            const fs = fernSpots[fi];
            const clump = makeGroundFoliageClump(`jungle_fern_${fi + 1}`, matFoliage, {
                blades: 7,
                width: fs[3],
                height: fs[4],
                tiltDeg: 38
            });
            clump.position.set(fs[0], fs[1], fs[2]);
            clump.rotation.y = fs[5];
            animGroup.add(clump);
        }
    }

    // 5. Optional Temple Bronze Brazier Sconces & Glowing Rune Accents
    if (hasBrazierSconces) {
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.045, 0],
            [0.055, 0.03],
            [0.115, 0.09],
            [0.125, 0.125],
            [0.095, 0.125],
            [0.085, 0.095],
            [0, 0.085]
        ], lodSeg(12, 8));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));

        const sconceMounts = pillarStyle === 'twin_colonnade'
            ? [
                { tag: 'l', x: L.twinOffsetX, z: L.rTwinCol + 0.13, dirZ: 1 },
                { tag: 'r', x: -L.twinOffsetX, z: L.rTwinCol + 0.13, dirZ: 1 }
            ]
            : [
                { tag: 'front', x: 0, z: (pillarStyle === 'stepped_monolith' ? L.pillarD * 0.5 : L.rShaft) + 0.15, dirZ: 1 },
                { tag: 'back', x: 0, z: -((pillarStyle === 'stepped_monolith' ? L.pillarD * 0.5 : L.rShaft) + 0.15), dirZ: -1 }
            ];

        const sconceY = shaftBotY + shaftH * 0.70;
        for (const sm of sconceMounts) {
            const wallZ = sm.z - sm.dirZ * 0.16;
            const plate = makeMesh(`brazier_plate_${sm.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.20, 0.045, 0.010, 1, 2.4)), matBronze);
            plate.position.set(sm.x, sconceY - 0.04, wallZ);
            animGroup.add(plate);

            makeStrutBetween(
                `brazier_arm_${sm.tag}`,
                [sm.x, sconceY - 0.08, wallZ],
                [sm.x, sconceY + 0.02, sm.z],
                0.020,
                matBronze,
                { embed: 0.025, parent: animGroup }
            );

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${sm.tag}`, bowlGeo, matBronze));
            bowl.position.set(sm.x, sconceY, sm.z);
            animGroup.add(bowl);

            const flame = makeMesh(`brazier_flame_${sm.tag}`, flameGeo, matGlow, false);
            flame.scale.set(0.82, 1.38, 0.82);
            flame.position.set(sm.x, sconceY + 0.155, sm.z);
            animGroup.add(flame);
        }
        bowlGeo.dispose();
        flameGeo.dispose();

        // Subtle glowing rune crystal embedded into front & back keystone center
        const runeGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        for (const fSgn of [1, -1]) {
            const fTag = fSgn > 0 ? 'front' : 'back';
            const runeCore = makeMesh(`keystone_rune_${fTag}`, runeGeo, matGlow, false);
            runeCore.scale.set(0.85, 1.25, 0.45);
            runeCore.position.set(0, lintelBotY + L.lintelBeamH * 0.52, fSgn * (L.wallD * 0.5 + 0.062));
            animGroup.add(runeCore);
        }
        runeGeo.dispose();
    }

    // 6. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'modular_wall'] });

    addAutoCollider([plinthBase, plinthStep], { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lintelMain, lintelCrown], { name: 'col_lintel_beam', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_pillar_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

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