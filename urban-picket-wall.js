// Asset: urban_picket_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular urban masonry-and-iron picket wall with customizable finials and post lantern.
export const meta = {
    id: 'urban_picket_wall',
    name: 'Urban Picket Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['urban', 'picket', 'wall', 'fence', 'modular', 'boundary', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_brick', options: ['metro_brick', 'slate_concrete', 'brownstone_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        picketCount: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spear_finial', options: ['spear_finial', 'scroll_crest', 'flat_cap'] },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Metro Brick Spear Wall',
            values: { colorway: 'metro_brick', accentColor: '', wallHeight: 1.8, picketCount: 7, topTrimStyle: 'spear_finial', hasPostLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Concrete Flat Barrier',
            values: { colorway: 'slate_concrete', accentColor: '', wallHeight: 1.4, picketCount: 5, topTrimStyle: 'flat_cap', hasPostLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Brownstone Estate Wall',
            values: { colorway: 'brownstone_iron', accentColor: '', wallHeight: 2.2, picketCount: 9, topTrimStyle: 'spear_finial', hasPostLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Evening Scroll Wall',
            values: { colorway: 'metro_brick', accentColor: '#FF9E2C', wallHeight: 1.8, picketCount: 7, topTrimStyle: 'scroll_crest', hasPostLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Slate Scrollwork Wall',
            values: { colorway: 'slate_concrete', accentColor: '#00E5FF', wallHeight: 2.0, picketCount: 7, topTrimStyle: 'scroll_crest', hasPostLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['urban_picket_gate', 'urban_picket_corner_post', 'cast_iron_street_lamp', 'city_sidewalk_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_brick', 'slate_concrete', 'brownstone_iron'], 'metro_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.4, 2.2, 1.8);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['spear_finial', 'scroll_crest', 'flat_cap'], 'spear_finial');
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, topTrimStyle, hasPostLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        metro_brick: {
            masonry: '#8E5446',
            coping: '#9BA2AB',
            mortarTrim: '#6A6F78',
            iron: '#2E343D',
            brass: '#D4A24C',
            glass: '#BCE4F8',
            glow: '#FF9E2C',
            plaqueBg: '#252C36'
        },
        slate_concrete: {
            masonry: '#77808C',
            coping: '#AEB6C0',
            mortarTrim: '#535B66',
            iron: '#333A44',
            brass: '#C5B078',
            glass: '#C4EBF9',
            glow: '#00E5FF',
            plaqueBg: '#2A313C'
        },
        brownstone_iron: {
            masonry: '#7B5A48',
            coping: '#A9927D',
            mortarTrim: '#5A4336',
            iron: '#262A30',
            brass: '#DCA84E',
            glass: '#F4DFB6',
            glow: '#FFB347',
            plaqueBg: '#32251E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_brick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        baseD: 0.32,
        plinthH: 0.14,
        copingH: 0.08,
        dadoH: clamp(wallHeight * 0.38, 0.56, 0.80, 0.68),
        pierW: 0.28,
        pierD: 0.34,
        pierTopY: wallHeight - 0.10,
        railBotY: clamp(wallHeight * 0.38, 0.56, 0.80, 0.68) + 0.11,
        railTopY: wallHeight - 0.22,
        railSubTopY: wallHeight - 0.35,
        railD: 0.048,
        railH: 0.036,
        picketSize: 0.024,
        innerHalfW: 1.0 - 0.28,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matMasonry = makeMat('mat_picket_masonry', 'stone_mineral', {
        color: pal.masonry,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matCoping = makeMat('mat_picket_coping', 'stone_mineral', {
        color: pal.coping,
        roughness: 0.84,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrimStone = makeMat('mat_picket_trim_stone', 'secondary_trim', {
        color: pal.mortarTrim,
        roughness: 0.86,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_picket_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_picket_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_civic_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F5EDE0';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLK 04', w * 0.5, h * 0.43, w - 72);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CIVIC QUARTER', w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_brick;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_picket_masonry) matByName.mat_picket_masonry.color.set(p.masonry);
        if (matByName.mat_picket_coping) matByName.mat_picket_coping.color.set(p.coping);
        if (matByName.mat_picket_trim_stone) matByName.mat_picket_trim_stone.color.set(p.mortarTrim);
        if (matByName.mat_picket_iron) matByName.mat_picket_iron.color.set(p.iron);
        if (matByName.mat_picket_brass) matByName.mat_picket_brass.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.28);
            setNightEmissive(matByName.mat_lantern_core, g, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Masonry Base (Plinth -> Dado -> Coping)
    const basePlinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.baseD + 0.04, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrimStone
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const dadoCoreH = L.dadoH - L.plinthH - L.copingH;
    const dadoCenterY = L.plinthH + dadoCoreH * 0.5;
    const dadoWall = markNamedPart(makeMesh(
        'wall_masonry_dado',
        makeRoundedBox(L.wallW, dadoCoreH, L.baseD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matMasonry
    ));
    dadoWall.position.set(0, dadoCenterY, 0);
    animGroup.add(dadoWall);

    const wallCoping = markNamedPart(makeMesh(
        'wall_stone_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.copingH, L.baseD + 0.06, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] })),
        matCoping
    ));
    wallCoping.position.set(0, L.dadoH - L.copingH * 0.5, 0);
    animGroup.add(wallCoping);

    // Front & Back Recessed Dado Panels (proud backplane >= hostOuterZ + 0.006m, embedded >= 0.010m)
    const recessPanelW = L.wallW - L.pierW * 2 - 0.16;
    const recessPanelH = Math.max(0.24, dadoCoreH - 0.08);
    const recessFront = markNamedPart(makeMesh(
        'dado_recess_front',
        makeRecessedPanel(recessPanelW, recessPanelH, 0.036, 0.048, 0.016, 0.008, { face: '+z' }),
        matMasonry
    ));
    recessFront.position.set(0, dadoCenterY, L.baseD * 0.5 + 0.006);
    animGroup.add(recessFront);

    const recessBack = markNamedPart(makeMesh(
        'dado_recess_back',
        makeRecessedPanel(recessPanelW, recessPanelH, 0.036, 0.048, 0.016, 0.008, { face: '-z' }),
        matMasonry
    ));
    recessBack.position.set(0, dadoCenterY, -(L.baseD * 0.5 + 0.006));
    animGroup.add(recessBack);

    // Civic Quarter Address Plaque (mounted cleanly on front masonry recess)
    const plaqueBacking = markNamedPart(makeMesh(
        'civic_plaque_backing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.16, 0.022, 0.006, 1, 2.5)),
        matBrass
    ));
    plaqueBacking.position.set(0.22, dadoCenterY, L.baseD * 0.5 + 0.022);
    animGroup.add(plaqueBacking);
    mountSurfaceDecal('civic_plaque_face', plaqueBacking, plaqueDecalMat, [0.29, 0.135], {
        face: '+z',
        surfaceOffset: 0.004,
        conformToSurface: 'auto'
    });

    // Subtle Seed-Driven Ashlar Relief Bricks (inboard of |x| <= 0.65m, zero seam interference)
    const reliefBrickGeo = makeRoundedBox(0.18, 0.068, 0.020, 0.006, 1, 2.5);
    const reliefCoords = [
        [-0.44, dadoCenterY + 0.05, L.baseD * 0.5 + 0.014],
        [-0.22, dadoCenterY - 0.07, L.baseD * 0.5 + 0.014],
        [0.36, dadoCenterY + 0.06, -(L.baseD * 0.5 + 0.014)],
        [-0.30, dadoCenterY - 0.05, -(L.baseD * 0.5 + 0.014)]
    ];
    for (let i = 0; i < reliefCoords.length; i++) {
        const brick = makeMesh(`dado_relief_brick_${i + 1}`, reliefBrickGeo, i % 2 === 0 ? matTrimStone : matCoping);
        brick.position.set(reliefCoords[i][0], reliefCoords[i][1], reliefCoords[i][2]);
        brick.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(brick);
    }
    reliefBrickGeo.dispose();

    // 2. Left & Right Structural End Piers (flush at x = ±1.000m, caps inset <= 0.996m)
    const pierShaftH = L.pierTopY - L.dadoH;
    const pierCenterX = L.wallW * 0.5 - L.pierW * 0.5;
    const pierCapCenterX = pierCenterX - 0.003;
    const pierShaftGeo = makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const pierPilasterGeo = makeRoundedBox(L.pierW - 0.008, dadoCoreH, L.baseD + 0.03, 0.010, 1, L.smoothness);
    const pierCapLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, 0.052, L.pierD + 0.048, 0.012, 1, L.smoothness));
    const pierCapHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.068, 0.050, L.pierD - 0.018, 0.012, { segments: 1, smoothness: L.smoothness, taper: 0.72 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const pilaster = makeMesh(`pier_pilaster_${tag}`, pierPilasterGeo, matCoping);
        pilaster.position.set(sgn * (pierCenterX - 0.002), dadoCenterY, 0);
        animGroup.add(pilaster);

        const shaft = markNamedPart(makeMesh(`pier_shaft_${tag}`, pierShaftGeo, matMasonry));
        shaft.position.set(sgn * pierCenterX, L.dadoH + pierShaftH * 0.5, 0);
        animGroup.add(shaft);

        const capLow = markNamedPart(makeMesh(`pier_cap_lower_${tag}`, pierCapLowGeo, matCoping));
        capLow.position.set(sgn * pierCapCenterX, L.pierTopY + 0.026, 0);
        animGroup.add(capLow);

        const capHigh = makeMesh(`pier_cap_upper_${tag}`, pierCapHighGeo, matTrimStone);
        capHigh.position.set(sgn * pierCapCenterX, L.pierTopY + 0.077, 0);
        animGroup.add(capHigh);
    }
    pierShaftGeo.dispose();
    pierPilasterGeo.dispose();
    pierCapLowGeo.dispose();
    pierCapHighGeo.dispose();

    // 3. Horizontal Wrought-Iron Rails & Pier Mounting Flanges
    const railSpanW = L.wallW - L.pierW * 2 + 0.04;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, L.railH, L.railD, 0.007, 1, 2.6));
    const railPositions = [
        ['rail_bottom', L.railBotY],
        ['rail_subtop', L.railSubTopY],
        ['rail_top', L.railTopY]
    ];
    for (const [rName, rY] of railPositions) {
        const rail = markNamedPart(makeMesh(rName, railGeo, matIron));
        rail.position.set(0, rY, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const flangeGeo = makeRoundedBox(0.030, 0.088, 0.084, 0.006, 1, 2.6);
    const rivetGeo = new THREE.SphereGeometry(0.008, 6, 5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [ryTag, rY] of [['bot', L.railBotY], ['top', L.railTopY]]) {
            const flange = makeMesh(`rail_flange_${tag}_${ryTag}`, flangeGeo, matIron);
            flange.position.set(sgn * (L.innerHalfW - 0.008), rY, 0);
            animGroup.add(flange);

            const rivet = makeMesh(`rail_rivet_${tag}_${ryTag}`, rivetGeo, matBrass);
            rivet.position.set(sgn * (L.innerHalfW - 0.012), rY, 0.042);
            animGroup.add(rivet);
        }
    }
    flangeGeo.dispose();
    rivetGeo.dispose();

    // 4. Vertical Iron Pickets, Base Shoes & Structure-Driven Top Trim
    const clearSpan = L.innerHalfW * 2 - 0.14;
    const picketTopBaseY = topTrimStyle === 'flat_cap' ? L.railTopY + 0.012 : L.railTopY + 0.11;
    const picketStartY = L.dadoH - 0.016;
    const picketH = picketTopBaseY - picketStartY;

    const picketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.picketSize, picketH, L.picketSize, 0.004, 1, 2.6));
    const shoeGeo = makeRoundedBox(0.052, 0.036, 0.052, 0.006, 1, 2.5);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.020, 0], [0.024, 0.012], [0.018, 0.026], [0, 0.026]
    ], 8);
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.115], [0.032, 0.042], [0.016, 0.016], [0.022, 0],
        [-0.022, 0], [-0.016, 0.016], [-0.032, 0.042]
    ], 0.020, 0.005, { axis: 'z', cornerRadius: 0.004 }));
    const ballFinialGeo = makeLatheProfile([
        [0, 0], [0.019, 0], [0.014, 0.018], [0.026, 0.042], [0.020, 0.064], [0.008, 0.078], [0, 0.082]
    ], 10);

    for (let i = 0; i < picketCount; i++) {
        const t = picketCount === 1 ? 0.5 : i / (picketCount - 1);
        const px = -clearSpan * 0.5 + t * clearSpan;
        const isCenterHero = Math.abs(px) < 0.01;
        const extraHeroY = isCenterHero && topTrimStyle !== 'flat_cap' ? 0.032 : 0;

        const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matIron);
        picket.position.set(px, picketStartY + picketH * 0.5 + extraHeroY * 0.5, 0);
        if (extraHeroY > 0) picket.scale.y = (picketH + extraHeroY) / picketH;
        animGroup.add(picket);

        const shoe = makeMesh(`picket_shoe_${i + 1}`, shoeGeo, matIron);
        shoe.position.set(px, L.dadoH + 0.012, 0);
        animGroup.add(shoe);

        if (topTrimStyle === 'spear_finial') {
            const collar = makeMesh(`picket_collar_${i + 1}`, collarGeo, matBrass);
            collar.position.set(px, picketTopBaseY + extraHeroY - 0.010, 0);
            animGroup.add(collar);

            const spear = makeMesh(`picket_spear_${i + 1}`, spearGeo, matIron);
            spear.position.set(px, picketTopBaseY + extraHeroY + 0.008, 0);
            animGroup.add(spear);
        } else if (topTrimStyle === 'scroll_crest') {
            const finial = makeMesh(`picket_ball_${i + 1}`, ballFinialGeo, isCenterHero ? matBrass : matIron);
            finial.position.set(px, picketTopBaseY + extraHeroY - 0.006, 0);
            animGroup.add(finial);
        }
    }
    picketGeo.dispose();
    shoeGeo.dispose();
    collarGeo.dispose();
    spearGeo.dispose();
    ballFinialGeo.dispose();

    // Frieze Band Ornaments & Top-Style Specific Silhouette Meshes
    const friezeMidY = (L.railSubTopY + L.railTopY) * 0.5;
    const rFriezeRing = Math.min(0.044, (L.railTopY - L.railSubTopY) * 0.36);
    const friezeRingGeo = new THREE.TorusGeometry(rFriezeRing, 0.010, 6, 12);
    const stepX = picketCount > 1 ? clearSpan / (picketCount - 1) : clearSpan;

    for (let i = 0; i < picketCount - 1; i++) {
        const rx = -clearSpan * 0.5 + (i + 0.5) * stepX;
        const ring = makeMesh(`frieze_ring_${i + 1}`, friezeRingGeo, topTrimStyle === 'scroll_crest' ? matBrass : matIron);
        ring.position.set(rx, friezeMidY, 0);
        animGroup.add(ring);
    }
    friezeRingGeo.dispose();

    if (topTrimStyle === 'scroll_crest') {
        const crestArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.42, 0], [-0.30, 0.14], [0, 0.21], [0.30, 0.14], [0.42, 0],
            [0.34, 0], [0.24, 0.095], [0, 0.15], [-0.24, 0.095], [-0.34, 0]
        ], 0.022, 0.005, { axis: 'z', cornerRadius: 0.006 }));
        const crestArch = markNamedPart(makeMesh('fence_scroll_crest_arch', crestArchGeo, matIron));
        crestArch.position.set(0, L.railTopY + 0.008, 0);
        animGroup.add(crestArch);
        crestArchGeo.dispose();

        const crestMedallion = makeMesh('fence_crest_medallion', new THREE.TorusGeometry(0.048, 0.011, 6, 12), matBrass);
        crestMedallion.position.set(0, L.railTopY + 0.095, 0);
        animGroup.add(crestMedallion);
    } else if (topTrimStyle === 'flat_cap') {
        const flatCapBar = markNamedPart(makeMesh(
            'fence_flat_cap_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.044, 0.068, 0.008, 1, 2.6)),
            matIron
        ));
        flatCapBar.position.set(0, L.railTopY + 0.032, 0);
        animGroup.add(flatCapBar);

        const capTrimStrip = makeMesh(
            'fence_flat_cap_trim',
            makeRoundedBox(railSpanW - 0.06, 0.012, 0.074, 0.004, 1, 2.5),
            matBrass
        );
        capTrimStrip.position.set(0, L.railTopY + 0.032, 0);
        animGroup.add(capTrimStrip);
    }

    // 5. Optional Asymmetric Urban Post Lantern on Left Pier (+X)
    if (hasPostLantern) {
        const lx = pierCapCenterX;
        const lanternBaseY = L.pierTopY + 0.094;

        const lanternNeck = markNamedPart(makeMesh(
            'post_lantern_pedestal',
            makeLatheProfile([
                [0, 0], [0.064, 0], [0.054, 0.024], [0.028, 0.050],
                [0.036, 0.090], [0.066, 0.112], [0, 0.112]
            ], 10),
            matIron
        ));
        lanternNeck.position.set(lx, lanternBaseY, 0);
        animGroup.add(lanternNeck);

        const lanternGlass = markNamedPart(makeMesh(
            'post_lantern_glass',
            makeRoundedBox(0.118, 0.165, 0.118, 0.012, { segments: 1, smoothness: 2.4, taper: 1.16 }),
            matGlass,
            false
        ));
        lanternGlass.position.set(lx, lanternBaseY + 0.188, 0);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh(
            'post_lantern_core',
            makeLatheProfile([
                [0, 0], [0.024, 0.012], [0.032, 0.056], [0.022, 0.096], [0, 0.112]
            ], 8),
            matLanternCore,
            false
        ));
        lanternCore.position.set(lx, lanternBaseY + 0.130, 0);
        animGroup.add(lanternCore);

        const strutGeo = makeRoundedBox(0.016, 0.182, 0.016, 0.004, 1, 2.5);
        for (const [cx, cz] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
            const strut = makeMesh(`lantern_rib_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'p' : 'n'}`, strutGeo, matIron);
            strut.position.set(lx + cx * 0.062, lanternBaseY + 0.188, cz * 0.062);
            animGroup.add(strut);
        }
        strutGeo.dispose();

        const lanternRoof = markNamedPart(makeMesh(
            'post_lantern_roof',
            makeLatheProfile([
                [0, 0], [0.098, 0], [0.092, 0.020], [0.054, 0.062],
                [0.022, 0.088], [0.014, 0.120], [0, 0.132]
            ], 8),
            matIron
        ));
        lanternRoof.position.set(lx, lanternBaseY + 0.268, 0);
        animGroup.add(lanternRoof);

        const roofRing = makeMesh('post_lantern_collar', new THREE.TorusGeometry(0.026, 0.006, 6, 10), matBrass);
        roofRing.rotation.x = Math.PI * 0.5;
        roofRing.position.set(lx, lanternBaseY + 0.354, 0);
        animGroup.add(roofRing);
    }

    // 6. Standard 2.0m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.22, dadoCenterY, L.baseD * 0.5 + 0.024], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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