// Asset: decorative_metal_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked snap grid) | Rig: static_diorama
// Wrought-iron decorative fence with ashlar stone plinth, piers, filigree frieze & optional pier lanterns.

export const meta = {
    id: 'decorative_metal_fence',
    name: 'Decorative Metal Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence', 'night_lantern'],
    sceneTags: ['fence', 'wrought_iron', 'metal', 'decorative', 'boundary', 'estate', 'modular', 'lantern'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wrought_obsidian', options: ['wrought_obsidian', 'verdigris_estate', 'gilded_palace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.9, min: 1.5, max: 2.3, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spear_scroll', options: ['spear_scroll', 'fleur_arch', 'flat_modern'] },
        hasPierLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Estate Wrought Iron',
            values: { colorway: 'wrought_obsidian', accentColor: '', wallHeight: 1.9, picketCount: 7, topTrimStyle: 'spear_scroll', hasPierLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Modern Barrier',
            values: { colorway: 'wrought_obsidian', accentColor: '', wallHeight: 1.5, picketCount: 5, topTrimStyle: 'flat_modern', hasPierLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Gilded Palace',
            values: { colorway: 'gilded_palace', accentColor: '#FFD166', wallHeight: 2.3, picketCount: 9, topTrimStyle: 'fleur_arch', hasPierLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Night',
            values: { colorway: 'wrought_obsidian', accentColor: '#FF9E2C', wallHeight: 1.9, picketCount: 7, topTrimStyle: 'fleur_arch', hasPierLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Verdigris Garden Rail',
            values: { colorway: 'verdigris_estate', accentColor: '#5EEAD4', wallHeight: 2.1, picketCount: 7, topTrimStyle: 'spear_scroll', hasPierLanterns: false, nightMode: false }
        }
    },
    relatedAssets: [
        'wrought_iron_estate_gate',
        'stone_garden_pillar_corner',
        'victorian_cast_iron_lamp_post',
        'hedgerow_stone_planter_wall'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wrought_obsidian', 'verdigris_estate', 'gilded_palace'], 'wrought_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.5, 2.3, 1.9);
    const rawPickets = clampInt(options.picketCount, 5, 9, 7);
    const picketCount = rawPickets % 2 === 0 ? rawPickets + 1 : rawPickets;
    const topTrimStyle = pick(options.topTrimStyle, ['spear_scroll', 'fleur_arch', 'flat_modern'], 'spear_scroll');
    const hasPierLanterns = options.hasPierLanterns !== undefined ? Boolean(options.hasPierLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, topTrimStyle, hasPierLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        wrought_obsidian: { stone: '#7C838E', trim: '#5B626E', iron: '#2C313A', brass: '#D4A24C', glass: '#B9E2F5', glow: '#FF9E2C' },
        verdigris_estate: { stone: '#9A9689', trim: '#706E63', iron: '#345954', brass: '#C49A52', glass: '#C6EFEA', glow: '#5EEAD4' },
        gilded_palace: { stone: '#D5CBB8', trim: '#ABA08C', iron: '#262B36', brass: '#E2B44B', glass: '#DCEEFF', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.wrought_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pierW = 0.22;
    const plinthH = clamp(wallHeight * 0.24, 0.36, 0.52, 0.44);
    const copingH = 0.056;
    const pierH = wallHeight - (hasPierLanterns ? 0.34 : 0.16);
    const railLowY = plinthH + copingH + 0.10;
    const railTopY = wallHeight - (topTrimStyle === 'flat_modern' ? 0.10 : 0.22);
    const railFriezeY = railTopY - 0.18;

    const L = strictLayout({
        fenceW: 2.0,
        wallH: wallHeight,
        pierW,
        pierD: 0.34,
        pierH,
        pierCenterX: 1.0 - pierW * 0.5,
        pierCapW: pierW - 0.008,
        innerSpan: 2.0 - pierW * 2,
        plinthH,
        plinthD: 0.24,
        copingH,
        copingD: 0.284,
        railLowY,
        railFriezeY,
        railTopY,
        railThick: 0.036,
        railDepth: 0.044,
        picketW: 0.024,
        picketD: 0.024,
        picketCount,
        rMedallion: 0.115,
        rOrb: 0.068,
        rBulb: 0.038
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_fence_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_fence_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_fence_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.iron, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.42
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wrought_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.25);
            setNightEmissive(matByName.mat_fence_glow, g, 1.65);
        }
    });

    // 1. Stone Plinth Wall & Coping (spans strictly between inner pier faces, zero X-overlap)
    const plinthGeo = makeRoundedBox(L.innerSpan, L.plinthH, L.plinthD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const plinthMesh = markNamedPart(makeMesh('fence_plinth_main', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan, L.copingH, L.copingD, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] }));
    const copingMesh = markNamedPart(makeMesh('fence_plinth_coping', copingGeo, matTrim));
    copingMesh.position.set(0, L.plinthH + L.copingH * 0.5, 0);
    animGroup.add(copingMesh);
    copingGeo.dispose();

    const recessW = L.innerSpan - 0.16;
    const recessH = Math.max(0.18, L.plinthH - 0.14);
    const recessFGeo = makeRecessedPanel(recessW, recessH, 0.036, 0.042, 0.016, 0.006, { face: '+z' });
    const recessF = markNamedPart(makeMesh('fence_plinth_recess_f', recessFGeo, matTrim));
    recessF.position.set(0, L.plinthH * 0.5, L.plinthD * 0.5 + 0.012);
    animGroup.add(recessF);
    recessFGeo.dispose();

    const recessBGeo = makeRecessedPanel(recessW, recessH, 0.036, 0.042, 0.016, 0.006, { face: '-z' });
    const recessB = markNamedPart(makeMesh('fence_plinth_recess_b', recessBGeo, matTrim));
    recessB.position.set(0, L.plinthH * 0.5, -(L.plinthD * 0.5 + 0.012));
    animGroup.add(recessB);
    recessBGeo.dispose();

    const ashlarSpecs = [
        [-0.48, L.plinthH * 0.36, L.plinthD * 0.5 + 0.010, 0.22, 0.08],
        [0.44, L.plinthH * 0.64, L.plinthD * 0.5 + 0.010, 0.20, 0.08],
        [-0.36, L.plinthH * 0.62, -(L.plinthD * 0.5 + 0.010), 0.24, 0.08],
        [0.50, L.plinthH * 0.34, -(L.plinthD * 0.5 + 0.010), 0.18, 0.08]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.018, 0.005, 1, smooth);
        const aMesh = makeMesh(`plinth_ashlar_${i + 1}`, aGeo, matStone);
        aMesh.position.set(ax, ay, az);
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // 2. Left & Right Structural Stone Piers (flush at x = ±1.000m; moldings & caps inset |x| <= 0.996m)
    const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const pierBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, 0.14, L.pierD + 0.044, 0.014, 2, smooth));
    const pierNeckGeo = makeRoundedBox(L.pierCapW, 0.064, L.pierD + 0.032, 0.010, 1, smooth);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, 0.082, L.pierD + 0.056, 0.014, 2, smooth));
    const pierPedGeo = makeRoundedBox(L.pierCapW - 0.036, 0.052, L.pierD - 0.02, 0.010, 1, smooth);

    const orbGeo = makeLatheProfile([
        [0, 0.0], [0.052, 0.0], [0.052, 0.016], [0.028, 0.032],
        [L.rOrb * 0.85, 0.064], [L.rOrb, 0.098], [L.rOrb * 0.82, 0.132],
        [0.022, 0.156], [0.012, 0.172], [0, 0.184]
    ], 12);

    const lanternHoodGeo = makeLatheProfile([
        [0, 0.0], [0.092, 0.0], [0.086, 0.018], [0.060, 0.048],
        [0.030, 0.086], [0.018, 0.106], [0.024, 0.122], [0.010, 0.142], [0, 0.154]
    ], 8);
    const lanternPedGeo = makeLatheProfile([
        [0, 0.0], [0.068, 0.0], [0.064, 0.018], [0.044, 0.036], [0.058, 0.056], [0, 0.056]
    ], 8);
    const lanternGlassGeo = makeRoundedBox(0.118, 0.145, 0.118, 0.012, 1, 2.4);
    const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBulb, 0));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierCenterX;

        const pier = markNamedPart(makeMesh(`fence_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.pierH * 0.5, 0);
        animGroup.add(pier);

        const pBase = makeMesh(`pier_base_${tag}`, pierBaseGeo, matTrim);
        pBase.position.set(px, 0.07, 0);
        animGroup.add(pBase);

        const pNeck = makeMesh(`pier_neck_${tag}`, pierNeckGeo, matTrim);
        pNeck.position.set(px, L.pierH - 0.14, 0);
        animGroup.add(pNeck);

        const pCap = markNamedPart(makeMesh(`pier_cap_${tag}`, pierCapGeo, matTrim));
        pCap.position.set(px, L.pierH + 0.041, 0);
        animGroup.add(pCap);

        const pedY = L.pierH + 0.082;
        const pPed = makeMesh(`pier_finial_base_${tag}`, pierPedGeo, matStone);
        pPed.position.set(px, pedY + 0.026, 0);
        animGroup.add(pPed);

        const mountTopY = pedY + 0.052;
        if (hasPierLanterns) {
            const lPed = markNamedPart(makeMesh(`lantern_pedestal_${tag}`, lanternPedGeo, matIron));
            lPed.position.set(px, mountTopY - 0.008, 0);
            animGroup.add(lPed);

            const glassCenterY = mountTopY + 0.048 + 0.072;
            const lGlass = markNamedPart(makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false));
            lGlass.position.set(px, glassCenterY, 0);
            animGroup.add(lGlass);

            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
            lCore.position.set(px, glassCenterY, 0);
            animGroup.add(lCore);

            const cornerOff = 0.062;
            const cageBotY = mountTopY + 0.040;
            const cageTopY = glassCenterY + 0.076;
            for (const [ci, [cx, cz]] of [[-cornerOff, -cornerOff], [cornerOff, -cornerOff], [cornerOff, cornerOff], [-cornerOff, cornerOff]].entries()) {
                makeStrutBetween(`lantern_rib_${tag}_${ci + 1}`, [px + cx, cageBotY, cz], [px + cx, cageTopY, cz], 0.007, matIron, {
                    embed: 0.010, radialSeg: 6, parent: animGroup
                });
            }

            const lHood = markNamedPart(makeMesh(`lantern_hood_${tag}`, lanternHoodGeo, matIron));
            lHood.position.set(px, cageTopY - 0.008, 0);
            animGroup.add(lHood);

            const lBrassRing = makeMesh(`lantern_collar_${tag}`, makeRoundedBox(0.136, 0.018, 0.136, 0.006, 1, 2.5), matBrass);
            lBrassRing.position.set(px, cageBotY + 0.006, 0);
            animGroup.add(lBrassRing);
        } else {
            const orb = markNamedPart(makeMesh(`pier_orb_${tag}`, orbGeo, matIron));
            orb.position.set(px, mountTopY - 0.008, 0);
            animGroup.add(orb);

            const orbBand = makeMesh(`pier_orb_band_${tag}`, makeRoundedBox(0.112, 0.018, 0.112, 0.006, 1, 2.5), matBrass);
            orbBand.position.set(px, mountTopY + 0.004, 0);
            animGroup.add(orbBand);
        }
    }
    pierGeo.dispose();
    pierBaseGeo.dispose();
    pierNeckGeo.dispose();
    pierCapGeo.dispose();
    pierPedGeo.dispose();
    orbGeo.dispose();
    lanternHoodGeo.dispose();
    lanternPedGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();

    // 3. Wrought-Iron Horizontal Rails (embedded 20mm into both stone piers)
    const railSpan = L.innerSpan + 0.04;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, L.railThick, L.railDepth, 0.006, 1, 2.6));
    const railLow = markNamedPart(makeMesh('rail_lower', railGeo, matIron));
    railLow.position.set(0, L.railLowY, 0);
    animGroup.add(railLow);

    const railFrieze = markNamedPart(makeMesh('rail_frieze', railGeo, matIron));
    railFrieze.position.set(0, L.railFriezeY, 0);
    animGroup.add(railFrieze);

    const railTop = markNamedPart(makeMesh('rail_upper', railGeo, matIron));
    railTop.position.set(0, L.railTopY, 0);
    animGroup.add(railTop);
    railGeo.dispose();

    // Decorative brass mounting rosettes where rails anchor into piers
    const rosetteGeo = makeRoundedBox(0.024, 0.068, 0.068, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.innerSpan * 0.5 - 0.006);
        for (const [ri, ry] of [L.railLowY, L.railTopY].entries()) {
            const ros = makeMesh(`rail_rosette_${tag}_${ri + 1}`, rosetteGeo, matBrass);
            ros.position.set(rx, ry, 0);
            animGroup.add(ros);
        }
    }
    rosetteGeo.dispose();

    // 4. Vertical Wrought-Iron Pickets, Forged Brass Collars & Style-Driven Finials
    const spearPts = [[0, 0.16], [0.026, 0.075], [0.015, 0.048], [0.022, 0.028], [0.012, 0], [-0.012, 0], [-0.022, 0.028], [-0.015, 0.048], [-0.026, 0.075]];
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearPts, 0.018, 0.004, { axis: 'z', cornerRadius: 0.003 }));
    const fleurGeo = makeLatheProfile([
        [0, 0.0], [0.016, 0.0], [0.022, 0.022], [0.012, 0.046],
        [0.030, 0.088], [0.018, 0.132], [0.006, 0.178], [0, 0.194]
    ], 8);
    const capFinialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.034, 0.036, 0.006, 1, 2.5));
    const collarGeo = makeRoundedBox(0.038, 0.034, 0.038, 0.006, 1, 2.4);

    const picketBaseY = L.plinthH + L.copingH - 0.014;
    const picketSpacing = L.innerSpan / (L.picketCount + 1);
    const picketXs = [];

    for (let i = 0; i < L.picketCount; i++) {
        const px = -L.innerSpan * 0.5 + picketSpacing * (i + 1);
        picketXs.push(px);
        const normFromCenter = Math.abs(px) / (L.innerSpan * 0.5);
        const archLift = topTrimStyle === 'fleur_arch' ? (1.0 - normFromCenter * normFromCenter) * 0.14 : 0.0;
        const pTopY = L.railTopY + (topTrimStyle === 'flat_modern' ? 0.04 : 0.06) + archLift;
        const pH = pTopY - picketBaseY;

        const pGeo = makeRoundedBox(L.picketW, pH, L.picketD, 0.004, 1, 2.4);
        const pMesh = makeMesh(`fence_picket_${i + 1}`, pGeo, matIron);
        pMesh.position.set(px, picketBaseY + pH * 0.5, 0);
        animGroup.add(pMesh);
        pGeo.dispose();

        const collarY = (L.railLowY + L.railFriezeY) * 0.5;
        const cMesh = makeMesh(`picket_collar_${i + 1}`, collarGeo, matBrass);
        cMesh.position.set(px, collarY, 0);
        animGroup.add(cMesh);

        const finGeo = topTrimStyle === 'fleur_arch' ? fleurGeo : (topTrimStyle === 'spear_scroll' ? spearGeo : capFinialGeo);
        const finMat = topTrimStyle === 'fleur_arch' && i === Math.floor(L.picketCount * 0.5) ? matBrass : matIron;
        const fMesh = makeMesh(`picket_finial_${i + 1}`, finGeo, finMat);
        fMesh.position.set(px, pTopY - 0.008, 0);
        animGroup.add(fMesh);
    }
    spearGeo.dispose();
    fleurGeo.dispose();
    capFinialGeo.dispose();
    collarGeo.dispose();

    // 5. Frieze Filigree & Decorative Style Features (Scrolls, Arch Rail, Geometric Inlays, Heraldic Medallion)
    const friezeMidY = (L.railFriezeY + L.railTopY) * 0.5;
    const friezeHalfH = (L.railTopY - L.railFriezeY) * 0.5 - 0.014;

    if (topTrimStyle === 'flat_modern') {
        const geomGeo = makeRoundedBox(0.088, friezeHalfH * 1.45, 0.020, 0.005, 1, 2.4);
        for (let i = 0; i < picketXs.length - 1; i++) {
            const mx = (picketXs[i] + picketXs[i + 1]) * 0.5;
            const inlay = makeMesh(`frieze_inlay_${i + 1}`, geomGeo, i % 2 === 0 ? matBrass : matIron);
            inlay.position.set(mx, friezeMidY, 0);
            animGroup.add(inlay);
        }
        geomGeo.dispose();
    } else {
        const rRing = Math.min(friezeHalfH * 0.88, picketSpacing * 0.34);
        const ringGeo = new THREE.TorusGeometry(rRing, 0.009, 6, 14);
        for (let i = 0; i < picketXs.length - 1; i++) {
            const mx = (picketXs[i] + picketXs[i + 1]) * 0.5;
            const ring = makeMesh(`frieze_ring_${i + 1}`, ringGeo, matIron);
            ring.position.set(mx, friezeMidY, 0);
            animGroup.add(ring);
        }
        ringGeo.dispose();

        // Twin S-scroll volutes flanking the center medallion
        const midBandY = (L.railLowY + L.railFriezeY) * 0.5;
        const scrollSpanX = Math.min(0.46, L.innerSpan * 0.32);
        const scrollHalfH = Math.min(0.24, (L.railFriezeY - L.railLowY) * 0.30);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const scrollPts = [
                [sgn * (L.rMedallion * 0.88), midBandY + scrollHalfH * 0.22, 0],
                [sgn * (L.rMedallion + scrollSpanX * 0.34), midBandY + scrollHalfH * 0.88, 0],
                [sgn * (L.rMedallion + scrollSpanX * 0.78), midBandY + scrollHalfH * 0.42, 0],
                [sgn * (L.rMedallion + scrollSpanX * 0.58), midBandY - scrollHalfH * 0.12, 0],
                [sgn * (L.rMedallion + scrollSpanX * 0.84), midBandY - scrollHalfH * 0.62, 0],
                [sgn * (L.rMedallion + scrollSpanX * 0.32), midBandY - scrollHalfH * 0.88, 0],
                [sgn * (L.rMedallion * 0.88), midBandY - scrollHalfH * 0.22, 0]
            ];
            const sGeo = makeTaperedTube(scrollPts, 0.011, 18, 6, { capEnds: true });
            const sMesh = markNamedPart(makeMesh(`fence_scroll_${tag}`, sGeo, matIron));
            animGroup.add(sMesh);
            sGeo.dispose();
        }

        if (topTrimStyle === 'fleur_arch') {
            const archPts = [];
            const archSamples = 11;
            for (let k = 0; k < archSamples; k++) {
                const u = -1 + (2 * k) / (archSamples - 1);
                const ax = u * (L.innerSpan * 0.5 + 0.015);
                const ay = L.railTopY + (1.0 - u * u) * 0.16;
                archPts.push([ax, ay, 0]);
            }
            const archGeo = makeTaperedTube(archPts, 0.016, 20, 8, { capEnds: true });
            const archMesh = markNamedPart(makeMesh('fence_crest_arch', archGeo, matIron));
            animGroup.add(archMesh);
            archGeo.dispose();
        }

        // Central Heraldic Medallion with Dual-Side Canvas Crest Decal
        const discPts = [];
        const discSegs = 18;
        for (let k = 0; k < discSegs; k++) {
            const a = (k / discSegs) * Math.PI * 2;
            discPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
        }
        const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(discPts, 0.036, 0.008, { axis: 'z', cornerRadius: 0.004 }));
        const medMesh = markNamedPart(makeMesh('fence_crest_medallion', medGeo, matBrass));
        medMesh.position.set(0, midBandY, 0);
        animGroup.add(medMesh);
        medGeo.dispose();

        const decalSize = L.rMedallion * 1.56;
        mountSurfaceDecal('fence_crest_decal_f', medMesh, decalCrestMat, [decalSize, decalSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('fence_crest_decal_b', medMesh, decalCrestMat, [decalSize, decalSize], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    // 6. Modular 2m Snap Sockets & Analytical Physics Collider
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