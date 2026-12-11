// Asset: wrought_fence_rail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m wrought-iron & ashlar plinth fence rail with configurable height, pickets, top scrollwork, and post lanterns.
// Zero-dependency modular recipe compiled via scripts/pack.mjs.

export const meta = {
    id: 'wrought_fence_rail',
    name: 'Wrought Fence Rail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'wrought_iron', 'railing', 'modular', 'estate', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'estate_obsidian', options: ['estate_obsidian', 'patina_verdigris', 'gilded_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spear_scroll', options: ['spear_scroll', 'fleur_crest', 'flat_modern'] },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Estate Spear Scroll',
            values: { colorway: 'estate_obsidian', accentColor: '', fenceHeight: 1.6, picketCount: 9, topTrimStyle: 'spear_scroll', hasPostLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Modern Rail',
            values: { colorway: 'estate_obsidian', accentColor: '', fenceHeight: 1.2, picketCount: 7, topTrimStyle: 'flat_modern', hasPostLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Gilded Crest',
            values: { colorway: 'gilded_manor', accentColor: '', fenceHeight: 2.0, picketCount: 11, topTrimStyle: 'fleur_crest', hasPostLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Night',
            values: { colorway: 'estate_obsidian', accentColor: '#FF9E2C', fenceHeight: 1.6, picketCount: 9, topTrimStyle: 'fleur_crest', hasPostLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Verdigris Garden Rail',
            values: { colorway: 'patina_verdigris', accentColor: '#3FB950', fenceHeight: 1.8, picketCount: 7, topTrimStyle: 'spear_scroll', hasPostLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['wrought_iron_estate_gate', 'stone_boundary_pillar', 'victorian_street_lantern', 'courtyard_cobble_path'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['estate_obsidian', 'patina_verdigris', 'gilded_manor'], 'estate_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.2, 2.0, 1.6);
    const picketCount = clampInt(options.picketCount, 7, 11, 9);
    const topTrimStyle = pick(options.topTrimStyle, ['spear_scroll', 'fleur_crest', 'flat_modern'], 'spear_scroll');
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasPostLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        estate_obsidian: {
            stone: '#767E8A', stoneTrim: '#58606C', iron: '#2C323B', brass: '#D4A24C',
            glass: '#B8E2F4', glow: '#FF9E2C', crestBg: '#3A414A'
        },
        patina_verdigris: {
            stone: '#8B897E', stoneTrim: '#6A695E', iron: '#344B48', brass: '#7FA896',
            glass: '#C4ECE0', glow: '#3FB950', crestBg: '#2F4441'
        },
        gilded_manor: {
            stone: '#C6BBA8', stoneTrim: '#9E917D', iron: '#262A30', brass: '#E2B354',
            glass: '#FCEFD2', glow: '#FFB84D', crestBg: '#3B3429'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.estate_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        plinthH: clamp(fenceHeight * 0.24, 0.30, 0.44, 0.38),
        plinthD: 0.26,
        capH: 0.056,
        postW: 0.192,
        postD: 0.212,
        postX: 0.896,
        postH: fenceHeight - 0.04,
        railBotY: clamp(fenceHeight * 0.24, 0.30, 0.44, 0.38) + 0.13,
        railMidY: fenceHeight - 0.34,
        railTopY: fenceHeight - 0.12,
        railH: 0.036,
        railD: 0.044,
        rPicket: 0.013,
        rCollar: 0.022,
        rScroll: 0.0085,
        lanternH: 0.24,
        lanternW: 0.148,
        picketCount
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.fenceH], weathering: roleProfile.weatheringPreset
    });
    const matStoneTrim = makeMat('mat_fence_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.fenceH], weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fence_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.crestBg;
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.62, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.38, h * 0.48);
        ctx.closePath();
        ctx.fillStyle = pal.brass;
        ctx.fill();
        ctx.fillStyle = pal.crestBg;
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', w * 0.5, h * 0.5, w * 0.28);
    }, { width: 256, height: 160, roughness: 0.44, metalness: 0.38, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.estate_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_stone_trim) matByName.mat_fence_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.28);
            setNightEmissive(matByName.mat_fence_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Masonry Plinth & Coping
    const plinthBase = markNamedPart(makeMesh(
        'plinth_base',
        makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCap = markNamedPart(makeMesh(
        'plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.004, L.capH, L.plinthD + 0.044, 0.014, 1, 2.5)),
        matStoneTrim
    ));
    plinthCap.position.set(0, L.plinthH + L.capH * 0.5 - 0.008, 0);
    animGroup.add(plinthCap);

    const recessW = 1.46;
    const recessH = Math.max(0.16, L.plinthH - 0.12);
    const recessGeoF = makeRecessedPanel(recessW, recessH, 0.032, 0.036, 0.014, 0.006, { upAxis: '+z' });
    const recessF = markNamedPart(makeMesh('plinth_recess_f', recessGeoF, matStoneTrim));
    recessF.position.set(0, L.plinthH * 0.5, L.plinthD * 0.5 + 0.006);
    animGroup.add(recessF);
    recessGeoF.dispose();

    const recessGeoB = makeRecessedPanel(recessW, recessH, 0.032, 0.036, 0.014, 0.006, { upAxis: '-z' });
    const recessB = markNamedPart(makeMesh('plinth_recess_b', recessGeoB, matStoneTrim));
    recessB.position.set(0, L.plinthH * 0.5, -(L.plinthD * 0.5 + 0.006));
    animGroup.add(recessB);
    recessGeoB.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, Math.min(0.16, recessH - 0.04), 0.022, 0.006, 1, 2.6));
    const plaqueF = markNamedPart(makeMesh('plinth_plaque_f', plaqueGeo, matBrass));
    plaqueF.position.set(0, L.plinthH * 0.5, L.plinthD * 0.5 + 0.016);
    animGroup.add(plaqueF);
    const plaqueB = markNamedPart(makeMesh('plinth_plaque_b', plaqueGeo, matBrass));
    plaqueB.position.set(0, L.plinthH * 0.5, -(L.plinthD * 0.5 + 0.016));
    animGroup.add(plaqueB);
    plaqueGeo.dispose();

    const decalH = Math.min(0.12, recessH - 0.07);
    mountSurfaceDecal('estate_crest_decal_f', plaqueF, matCrestDecal, [0.19, decalH], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('estate_crest_decal_b', plaqueB, matCrestDecal, [0.19, decalH], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const ashlarGeo = makeRoundedBox(0.18, 0.072, 0.022, 0.006, 1, 2.4);
    const ashlarPos = [
        [-0.52, L.plinthH * 0.62, L.plinthD * 0.5 + 0.005],
        [0.48, L.plinthH * 0.36, L.plinthD * 0.5 + 0.005],
        [-0.44, L.plinthH * 0.38, -(L.plinthD * 0.5 + 0.005)],
        [0.54, L.plinthH * 0.60, -(L.plinthD * 0.5 + 0.005)]
    ];
    for (let i = 0; i < ashlarPos.length; i++) {
        const stone = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matStoneTrim);
        stone.position.set(ashlarPos[i][0], ashlarPos[i][1], ashlarPos[i][2]);
        animGroup.add(stone);
    }
    ashlarGeo.dispose();

    // 2. End Structural Posts (Inset <= 0.998m for Zero Inter-Tile Z-Fighting)
    const postStartY = L.plinthH + L.capH - 0.018;
    const postShaftH = L.postH - postStartY;
    const postBaseGeo = makeRoundedBox(L.postW, 0.068, L.postD, 0.010, 1, 2.5);
    const postShaftGeo = makeRoundedBox(L.postW - 0.028, postShaftH, L.postD - 0.028, 0.012, 1, 2.5);
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.008, 0.052, L.postD - 0.008, 0.010, 1, 2.6));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.004, 0.058, L.postD + 0.008, 0.012, 1, 2.6));
    const finialLatheGeo = makeLatheProfile([
        [0, 0], [0.052, 0], [0.056, 0.022], [0.032, 0.044], [0.046, 0.082],
        [0.038, 0.116], [0.014, 0.145], [0, 0.162]
    ], 12);
    const hoodLatheGeo = makeLatheProfile([
        [0, 0], [0.088, 0], [0.072, 0.024], [0.042, 0.066], [0.018, 0.096], [0, 0.118]
    ], 12);
    const lanternCoreGeo = makeLatheProfile([
        [0, 0], [0.028, 0.012], [0.034, 0.054], [0.022, 0.096], [0, 0.114]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const pBase = makeMesh(`post_base_${tag}`, postBaseGeo, matStoneTrim);
        pBase.position.set(px, postStartY + 0.034, 0);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`post_shaft_${tag}`, postShaftGeo, matStone));
        pShaft.position.set(px, postStartY + postShaftH * 0.5, 0);
        animGroup.add(pShaft);

        const pCollar = makeMesh(`post_collar_${tag}`, postCollarGeo, matIron);
        pCollar.position.set(px, L.railMidY, 0);
        animGroup.add(pCollar);

        const pCap = markNamedPart(makeMesh(`post_cap_${tag}`, postCapGeo, matStoneTrim));
        pCap.position.set(px, L.postH + 0.021, 0);
        animGroup.add(pCap);

        const capTopY = L.postH + 0.048;
        if (hasPostLantern) {
            const lBase = makeMesh(`lantern_base_${tag}`, makeRoundedBox(0.116, 0.032, 0.116, 0.008, 1, 2.5), matIron);
            lBase.position.set(px, capTopY + 0.010, 0);
            animGroup.add(lBase);

            const lGlassH = L.lanternH - 0.11;
            const lGlass = markNamedPart(makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.104, lGlassH, 0.104, 0.010, 1, 2.2), matGlass, false));
            lGlass.position.set(px, capTopY + 0.024 + lGlassH * 0.5, 0);
            animGroup.add(lGlass);

            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
            lCore.position.set(px, capTopY + 0.032, 0);
            animGroup.add(lCore);

            const halfCage = 0.056;
            const cageBotY = capTopY + 0.020;
            const cageTopY = capTopY + 0.026 + lGlassH;
            for (let ci = 0; ci < 4; ci++) {
                const sx = ci % 2 === 0 ? -1 : 1;
                const sz = ci < 2 ? -1 : 1;
                makeStrutBetween(
                    `lantern_cage_${tag}_${ci + 1}`,
                    [px + sx * halfCage, cageBotY, sz * halfCage],
                    [px + sx * (halfCage + 0.008), cageTopY, sz * (halfCage + 0.008)],
                    0.0075, matIron, { embed: 0.008, radialSeg: 6, parent: animGroup }
                );
            }

            const lHood = markNamedPart(makeMesh(`lantern_hood_${tag}`, hoodLatheGeo, matIron));
            lHood.position.set(px, cageTopY - 0.006, 0);
            animGroup.add(lHood);
        } else {
            const pFinial = markNamedPart(makeMesh(`post_finial_${tag}`, finialLatheGeo, matBrass));
            pFinial.position.set(px, capTopY - 0.008, 0);
            animGroup.add(pFinial);
        }
    }
    postBaseGeo.dispose();
    postShaftGeo.dispose();
    postCollarGeo.dispose();
    postCapGeo.dispose();
    finialLatheGeo.dispose();
    hoodLatheGeo.dispose();
    lanternCoreGeo.dispose();

    // 3. Horizontal Wrought Iron Rails & Clamping Brackets
    const innerSpanW = L.postX * 2 - L.postW + 0.06;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.railH, L.railD, 0.008, 1, 2.6));
    const railDefs = [
        ['rail_bottom', L.railBotY],
        ['rail_mid', L.railMidY],
        ['rail_top', L.railTopY]
    ];
    for (const [rName, rY] of railDefs) {
        const rail = markNamedPart(makeMesh(rName, railGeo, matIron));
        rail.position.set(0, rY, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.062, 0.068, 0.008, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.postX - L.postW * 0.5 - 0.004);
        for (const [bi, by] of [['bot', L.railBotY], ['top', L.railTopY]]) {
            const br = makeMesh(`rail_bracket_${tag}_${bi}`, bracketGeo, matBrass);
            br.position.set(bx, by, 0);
            animGroup.add(br);
            for (const fz of [-1, 1]) {
                const rv = makeMesh(`rail_rivet_${tag}_${bi}_${fz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
                rv.position.set(bx, by, fz * 0.036);
                animGroup.add(rv);
            }
        }
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    // 4. Vertical Pickets, Collars & Top Trim Silhouettes
    const picketClearSpan = L.postX * 2 - L.postW - 0.14;
    const picketBotY = L.plinthH + L.capH - 0.022;
    const picketTopY = topTrimStyle === 'flat_modern' ? L.railTopY + 0.010 : L.railTopY + 0.056;
    const picketH = picketTopY - picketBotY;

    const picketGeo = new THREE.CylinderGeometry(L.rPicket, L.rPicket * 1.08, picketH, 8);
    const collarGeo = makeLatheProfile([
        [0, -0.022], [L.rCollar, -0.018], [L.rCollar * 1.15, 0], [L.rCollar, 0.018], [0, 0.022]
    ], 8);

    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.128], [0.032, 0.054], [0.018, 0.018], [0.024, 0],
        [-0.024, 0], [-0.018, 0.018], [-0.032, 0.054]
    ], 0.024, 0.006, { axis: 'z', cornerRadius: 0.004 }));

    const fleurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.148], [0.024, 0.088], [0.048, 0.072], [0.040, 0.032], [0.020, 0.014], [0.028, 0],
        [-0.028, 0], [-0.020, 0.014], [-0.040, 0.032], [-0.048, 0.072], [-0.024, 0.088]
    ], 0.026, 0.006, { axis: 'z', cornerRadius: 0.004 }));

    const flatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.026, 0.038, 0.006, 1, 2.6));

    const picketXs = [];
    for (let i = 0; i < L.picketCount; i++) {
        const t = L.picketCount === 1 ? 0.5 : i / (L.picketCount - 1);
        const px = -picketClearSpan * 0.5 + t * picketClearSpan;
        picketXs.push(px);

        const pMesh = makeMesh(`fence_picket_${i + 1}`, picketGeo, matIron);
        pMesh.position.set(px, picketBotY + picketH * 0.5, 0);
        animGroup.add(pMesh);

        const cMesh = makeMesh(`picket_collar_${i + 1}`, collarGeo, matBrass);
        cMesh.position.set(px, L.railMidY - 0.046, 0);
        animGroup.add(cMesh);

        if (topTrimStyle === 'spear_scroll') {
            const sp = makeMesh(`picket_spear_${i + 1}`, spearGeo, i % 2 === 0 ? matBrass : matIron);
            sp.position.set(px, picketTopY - 0.012, 0);
            animGroup.add(sp);
        } else if (topTrimStyle === 'fleur_crest') {
            const fl = makeMesh(`picket_fleur_${i + 1}`, fleurGeo, matBrass);
            fl.position.set(px, picketTopY - 0.012, 0);
            animGroup.add(fl);
        } else {
            const fc = makeMesh(`picket_cap_${i + 1}`, flatCapGeo, matBrass);
            fc.position.set(px, picketTopY + 0.004, 0);
            animGroup.add(fc);
        }
    }
    picketGeo.dispose();
    collarGeo.dispose();
    spearGeo.dispose();
    fleurGeo.dispose();
    flatCapGeo.dispose();

    // 5. Upper Frieze Ornamentation (between rail_mid and rail_top)
    const friezeMidY = (L.railMidY + L.railTopY) * 0.5;
    const friezeH = L.railTopY - L.railMidY - L.railH;
    const bayW = picketXs.length > 1 ? picketXs[1] - picketXs[0] : 0.20;

    if (topTrimStyle === 'spear_scroll') {
        const halfBay = bayW * 0.42;
        const halfH = friezeH * 0.44;
        const sPts = [
            [-halfBay, -halfH, 0],
            [-halfBay * 0.72, -halfH * 0.92, 0],
            [-halfBay * 0.25, -halfH * 0.20, 0],
            [halfBay * 0.25, halfH * 0.20, 0],
            [halfBay * 0.72, halfH * 0.92, 0],
            [halfBay, halfH, 0]
        ];
        const scrollGeo = makeTaperedTube(sPts, L.rScroll, 10, 6, { capEnds: true });
        for (let i = 0; i < picketXs.length - 1; i++) {
            const cx = (picketXs[i] + picketXs[i + 1]) * 0.5;
            const sc = makeMesh(`frieze_scroll_${i + 1}`, scrollGeo, matIron);
            sc.position.set(cx, friezeMidY, 0);
            if (i % 2 === 1) sc.rotation.y = Math.PI;
            animGroup.add(sc);
        }
        scrollGeo.dispose();
    } else if (topTrimStyle === 'fleur_crest') {
        const rRing = Math.min(friezeH * 0.44, bayW * 0.44);
        const ringGeo = new THREE.TorusGeometry(rRing, 0.0095, 6, 14);
        for (let i = 0; i < picketXs.length - 1; i++) {
            const cx = (picketXs[i] + picketXs[i + 1]) * 0.5;
            const rg = makeMesh(`frieze_ring_${i + 1}`, ringGeo, i === Math.floor((picketXs.length - 1) / 2) ? matBrass : matIron);
            rg.position.set(cx, friezeMidY, 0);
            animGroup.add(rg);
        }
        ringGeo.dispose();

        const crestPts = [];
        for (let k = 0; k <= 8; k++) {
            const ang = Math.PI * (k / 8);
            crestPts.push([-Math.cos(ang) * 0.34, Math.sin(ang) * 0.18, 0]);
        }
        const crestArch = markNamedPart(makeMesh(
            'center_crest_arch',
            makeTaperedTube(crestPts, 0.015, 12, 8, { capEnds: true }),
            matIron
        ));
        crestArch.position.set(0, L.railTopY - 0.006, 0);
        animGroup.add(crestArch);

        const crestBadge = markNamedPart(makeMesh(
            'center_crest_badge',
            bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, 0.072], [0.058, 0], [0, -0.072], [-0.058, 0]
            ], 0.028, 0.006, { axis: 'z', cornerRadius: 0.006 })),
            matBrass
        ));
        crestBadge.position.set(0, L.railTopY + 0.088, 0);
        animGroup.add(crestBadge);
    } else {
        const sqSize = Math.min(friezeH * 0.78, bayW * 0.72);
        const sqGeo = makeRecessedPanel(sqSize, sqSize, 0.026, 0.016, 0.010, 0.004, { upAxis: '+z' });
        for (let i = 0; i < picketXs.length - 1; i++) {
            const cx = (picketXs[i] + picketXs[i + 1]) * 0.5;
            const sq = makeMesh(`frieze_frame_${i + 1}`, sqGeo, matIron);
            sq.position.set(cx, friezeMidY, 0);
            animGroup.add(sq);
        }
        sqGeo.dispose();
    }

    // 6. Standard 2.0m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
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