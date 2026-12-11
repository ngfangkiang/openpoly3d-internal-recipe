// Asset: hedgerow_maze_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m manicured hedgerow maze wall with stone plinth, topiary crowns, climbing roses, and garden lantern.
// Grid-locked seamless X-mating faces (x = ±1.000m) with shared world-height AO and 4-view diorama detail.

export const meta = {
    id: 'hedgerow_maze_wall',
    name: 'Hedgerow Maze Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'garden_maze_barrier'],
    sceneTags: ['hedge', 'maze', 'garden', 'topiary', 'wall', 'fence', 'modular', 'estate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_boxwood', options: ['royal_boxwood', 'autumn_copper', 'frost_yew'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.2, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'arched_crest', options: ['arched_crest', 'flat_clipped', 'topiary_spheres'] },
        hasGardenLantern: { type: 'boolean', group: 'structure', default: true },
        hasRoseVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Boxwood Maze Wall',
            values: { colorway: 'royal_boxwood', accentColor: '', wallHeight: 2.6, topTrimStyle: 'arched_crest', hasGardenLantern: true, hasRoseVines: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Clipped Hedge',
            values: { colorway: 'royal_boxwood', accentColor: '', wallHeight: 2.0, topTrimStyle: 'flat_clipped', hasGardenLantern: false, hasRoseVines: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Topiary Estate Wall',
            values: { colorway: 'royal_boxwood', accentColor: '#E85D75', wallHeight: 3.2, topTrimStyle: 'topiary_spheres', hasGardenLantern: true, hasRoseVines: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Lantern Maze',
            values: { colorway: 'frost_yew', accentColor: '#FF9E2C', wallHeight: 2.8, topTrimStyle: 'arched_crest', hasGardenLantern: true, hasRoseVines: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Autumn Copper Topiary',
            values: { colorway: 'autumn_copper', accentColor: '#FFB347', wallHeight: 2.4, topTrimStyle: 'topiary_spheres', hasGardenLantern: false, hasRoseVines: true, nightMode: false }
        }
    },
    relatedAssets: ['hedgerow_maze_corner', 'hedgerow_maze_arch_gate', 'garden_topiary_fountain', 'wrought_iron_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_boxwood', 'autumn_copper', 'frost_yew'], 'royal_boxwood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.0, 3.2, 2.6);
    const topTrimStyle = pick(options.topTrimStyle, ['arched_crest', 'flat_clipped', 'topiary_spheres'], 'arched_crest');
    const hasGardenLantern = options.hasGardenLantern !== undefined ? Boolean(options.hasGardenLantern) : true;
    const hasRoseVines = options.hasRoseVines !== undefined ? Boolean(options.hasRoseVines) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasGardenLantern, hasRoseVines, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_boxwood: {
            hedge: '#38763C',
            hedgeLight: '#56A846',
            hedgeDeep: '#26532B',
            stone: '#9AA0A8',
            stoneTrim: '#7A828E',
            soil: '#5A3A22',
            iron: '#343B44',
            brass: '#D4A24C',
            blossom: '#D94B64',
            flame: '#FF9E2C'
        },
        autumn_copper: {
            hedge: '#8C4E27',
            hedgeLight: '#C27438',
            hedgeDeep: '#5C3118',
            stone: '#A89B8C',
            stoneTrim: '#847667',
            soil: '#4B311E',
            iron: '#3A3634',
            brass: '#D8A348',
            blossom: '#F2B138',
            flame: '#FF9E2C'
        },
        frost_yew: {
            hedge: '#2F5E56',
            hedgeLight: '#4C8B7E',
            hedgeDeep: '#1E3F3A',
            stone: '#9DA9B5',
            stoneTrim: '#758291',
            soil: '#4A433D',
            iron: '#2E3642',
            brass: '#C9A86A',
            blossom: '#D8EBF5',
            flame: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_boxwood;
    const blossomHex = resolveHex(accentColor, pal.blossom);
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH: 0.30,
        plinthCapH: 0.07,
        plinthD: 0.62,
        plinthCapD: 0.68,
        baseTrimH: 0.22,
        upperTrimH: 0.16,
        crownH: 0.14,
        hedgeD: 0.52,
        hedgeTrimD: 0.58,
        hedgeUpperD: 0.57,
        crownD: 0.46,
        pierW: 0.32,
        pierH: 0.96,
        pierD: 0.70,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const hedgeBaseY = L.plinthH + L.plinthCapH;
    const hedgeCoreStartY = hedgeBaseY + L.baseTrimH;
    const hedgeCoreEndY = L.wallH - L.crownH - L.upperTrimH;
    const hedgeCoreH = Math.max(0.60, hedgeCoreEndY - hedgeCoreStartY);
    const upperTrimY = hedgeCoreEndY + L.upperTrimH * 0.5;
    const topDeckY = L.wallH - L.crownH;

    const matHedge = makeMat('mat_hedge_main', 'primary_surface', {
        color: pal.hedge, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.45,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matHedgeLight = makeMat('mat_hedge_light', 'secondary_trim', {
        color: pal.hedgeLight, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.38,
        aoYRange: [0, L.wallH]
    });
    const matHedgeDeep = makeMat('mat_hedge_deep', 'secondary_trim', {
        color: pal.hedgeDeep, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'bark', normalScale: 0.40,
        aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matStoneTrim = makeMat('mat_plinth_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matSoil = makeMat('mat_garden_soil', 'wood_natural', {
        color: pal.soil, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'bark', normalScale: 0.35
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_garden_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBlossom = makeMat('mat_rose_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_maze_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        const cx = w * 0.5;
        const cy = h * 0.42;
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = 5;
        for (const r of [18, 34, 50]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0.25, Math.PI * 1.85);
            ctx.stroke();
        }
        ctx.fillStyle = '#E6BD6A';
        ctx.beginPath();
        ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F5E6C4';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LABYRINTH IV', cx, h * 0.80, w - 56);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_boxwood;
        const bHex = rHex(applied.accentColor, p.blossom);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_hedge_main) matByName.mat_hedge_main.color.set(p.hedge);
        if (matByName.mat_hedge_light) matByName.mat_hedge_light.color.set(p.hedgeLight);
        if (matByName.mat_hedge_deep) matByName.mat_hedge_deep.color.set(p.hedgeDeep);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_plinth_trim) matByName.mat_plinth_trim.color.set(p.stoneTrim);
        if (matByName.mat_garden_soil) matByName.mat_garden_soil.color.set(p.soil);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_garden_brass) matByName.mat_garden_brass.color.set(p.brass);
        if (matByName.mat_rose_blossom) matByName.mat_rose_blossom.color.set(bHex);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(fHex);
            setDayEmissive(matByName.mat_lantern_flame, fHex, 0.30);
            setNightEmissive(matByName.mat_lantern_flame, fHex, 1.65);
        }
    });

    // ---- Tier 1: Stone Plinth, Kerb & Central Pier ----
    const plinthBase = markNamedPart(makeMesh(
        'stone_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCap = markNamedPart(makeMesh(
        'stone_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.plinthCapH, L.plinthCapD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] })),
        matStoneTrim
    ));
    plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5, 0);
    animGroup.add(plinthCap);

    const soilBed = makeMesh(
        'garden_soil_bed',
        makeRoundedBox(L.wallW - 0.04, 0.04, L.hedgeD + 0.02, 0.008, 1, 2.4),
        matSoil
    );
    soilBed.position.set(0, hedgeBaseY + 0.012, 0);
    animGroup.add(soilBed);

    const ashlarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.14, 0.024, 0.008, 1, 2.5));
    const ashlarCoords = [
        [-0.72, 0.14, L.plinthD * 0.5 + 0.008],
        [-0.36, 0.16, L.plinthD * 0.5 + 0.008],
        [0.38, 0.14, L.plinthD * 0.5 + 0.008],
        [0.72, 0.16, L.plinthD * 0.5 + 0.008],
        [-0.70, 0.16, -(L.plinthD * 0.5 + 0.008)],
        [-0.34, 0.13, -(L.plinthD * 0.5 + 0.008)],
        [0.36, 0.16, -(L.plinthD * 0.5 + 0.008)],
        [0.72, 0.14, -(L.plinthD * 0.5 + 0.008)]
    ];
    for (let i = 0; i < ashlarCoords.length; i++) {
        const block = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matStoneTrim);
        block.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const centerPier = markNamedPart(makeMesh(
        'center_stone_pier',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.016, 2, L.smoothness)),
        matStone
    ));
    centerPier.position.set(0, L.pierH * 0.5, 0);
    animGroup.add(centerPier);

    const centerPierCap = markNamedPart(makeMesh(
        'center_pier_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.06, 0.07, L.pierD + 0.06, 0.014, 2, L.smoothness)),
        matStoneTrim
    ));
    centerPierCap.position.set(0, L.pierH + 0.035, 0);
    animGroup.add(centerPierCap);

    const backMedallionGeo = makeLatheProfile([
        [0, 0], [0.095, 0], [0.095, 0.018], [0.072, 0.032], [0.035, 0.036], [0, 0.038]
    ], 14);
    const backMedallion = makeMesh('pier_back_medallion', backMedallionGeo, matStoneTrim);
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, 0.64, -(L.pierD * 0.5 - 0.005));
    animGroup.add(backMedallion);
    backMedallionGeo.dispose();

    const backRingGeo = new THREE.TorusGeometry(0.052, 0.010, 6, 12);
    const backRing = makeMesh('pier_back_ring', backRingGeo, matIron);
    backRing.position.set(0, 0.57, -(L.pierD * 0.5 + 0.026));
    animGroup.add(backRing);
    backRingGeo.dispose();

    // ---- Tier 2: Clipped Hedge Core, Niches & Organic Foliage Clusters ----
    const hedgeBaseTrim = markNamedPart(makeMesh(
        'hedge_base_trim',
        makeRoundedBox(L.wallW, L.baseTrimH, L.hedgeTrimD, 0.022, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matHedgeDeep
    ));
    hedgeBaseTrim.position.set(0, hedgeBaseY + L.baseTrimH * 0.5, 0);
    animGroup.add(hedgeBaseTrim);

    const hedgeCore = markNamedPart(makeMesh(
        'hedge_core_wall',
        makeRoundedBox(L.wallW, hedgeCoreH, L.hedgeD, 0.024, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matHedge
    ));
    hedgeCore.position.set(0, hedgeCoreStartY + hedgeCoreH * 0.5, 0);
    animGroup.add(hedgeCore);

    const hedgeUpperTrim = markNamedPart(makeMesh(
        'hedge_upper_trim',
        makeRoundedBox(L.wallW, L.upperTrimH, L.hedgeUpperD, 0.020, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matHedgeLight
    ));
    hedgeUpperTrim.position.set(0, upperTrimY, 0);
    animGroup.add(hedgeUpperTrim);

    const nicheH = Math.min(1.02, hedgeCoreH * 0.68);
    const nicheY = Math.max(L.pierH + 0.14, hedgeCoreStartY + hedgeCoreH * 0.52);
    const nicheFrontGeo = makeRecessedPanel(0.46, nicheH, 0.068, 0.055, 0.042, 0.010, { upAxis: '+z' });
    const nicheBackGeo = makeRecessedPanel(0.46, nicheH, 0.068, 0.055, 0.042, 0.010, { upAxis: '-z' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nf = markNamedPart(makeMesh(`hedge_niche_front_${tag}`, nicheFrontGeo, matHedgeDeep));
        nf.position.set(sgn * 0.56, nicheY, L.hedgeD * 0.5 + 0.012);
        animGroup.add(nf);

        const nb = makeMesh(`hedge_niche_back_${tag}`, nicheBackGeo, matHedgeDeep);
        nb.position.set(sgn * 0.56, nicheY, -(L.hedgeD * 0.5 + 0.012));
        animGroup.add(nb);
    }
    nicheFrontGeo.dispose();
    nicheBackGeo.dispose();

    const tuftSpecs = [
        [-0.78, hedgeCoreStartY + hedgeCoreH * 0.25, L.hedgeD * 0.5 - 0.02, 0.14, true],
        [-0.30, hedgeCoreStartY + hedgeCoreH * 0.78, L.hedgeD * 0.5 - 0.02, 0.13, false],
        [0.28, hedgeCoreStartY + hedgeCoreH * 0.74, L.hedgeD * 0.5 - 0.02, 0.14, true],
        [0.78, hedgeCoreStartY + hedgeCoreH * 0.30, L.hedgeD * 0.5 - 0.02, 0.13, false],
        [-0.76, hedgeCoreStartY + hedgeCoreH * 0.76, L.hedgeD * 0.5 - 0.02, 0.12, true],
        [0.76, hedgeCoreStartY + hedgeCoreH * 0.78, L.hedgeD * 0.5 - 0.02, 0.12, false],
        [-0.76, hedgeCoreStartY + hedgeCoreH * 0.32, -(L.hedgeD * 0.5 - 0.02), 0.14, true],
        [-0.28, hedgeCoreStartY + hedgeCoreH * 0.72, -(L.hedgeD * 0.5 - 0.02), 0.13, false],
        [0.32, hedgeCoreStartY + hedgeCoreH * 0.76, -(L.hedgeD * 0.5 - 0.02), 0.13, true],
        [0.78, hedgeCoreStartY + hedgeCoreH * 0.28, -(L.hedgeD * 0.5 - 0.02), 0.14, false],
        [0.0, hedgeCoreStartY + hedgeCoreH * 0.84, -(L.hedgeD * 0.5 - 0.02), 0.12, true]
    ];
    for (let i = 0; i < tuftSpecs.length; i++) {
        const [tx, ty, tz, rTuft, isLight] = tuftSpecs[i];
        const blobGeo = makeSmoothBlob(rTuft, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8,
            scaleX: 1.15, scaleY: 0.86, scaleZ: 0.72, seed: 400 + i * 19
        });
        const tuft = makeMesh(`hedge_foliage_tuft_${i + 1}`, blobGeo, isLight ? matHedgeLight : matHedge);
        tuft.position.set(tx, ty, tz);
        tuft.rotation.set((rand() - 0.5) * 0.18, (rand() - 0.5) * 0.24, (rand() - 0.5) * 0.18);
        animGroup.add(tuft);
        blobGeo.dispose();
    }

    const mossCoords = [
        [-0.78, 0.04, L.plinthD * 0.5 + 0.015],
        [0.74, 0.04, L.plinthD * 0.5 + 0.015],
        [-0.72, 0.04, -(L.plinthD * 0.5 + 0.015)],
        [0.78, 0.04, -(L.plinthD * 0.5 + 0.015)]
    ];
    for (let i = 0; i < mossCoords.length; i++) {
        const mGeo = makeSmoothBlob(0.085, {
            wSeg: 7, hSeg: 5, amp: 0.18, freq: 3.1,
            scaleX: 1.45, scaleY: 0.48, scaleZ: 0.92, seed: 710 + i * 13
        });
        const moss = makeMesh(`base_moss_clump_${i + 1}`, mGeo, matHedgeLight);
        moss.position.set(mossCoords[i][0], mossCoords[i][1], mossCoords[i][2]);
        animGroup.add(moss);
        mGeo.dispose();
    }

    // ---- Tier 3: Top Trim & Topiary Crown ----
    if (topTrimStyle === 'flat_clipped') {
        const flatCrown = markNamedPart(makeMesh(
            'hedge_flat_crown',
            makeRoundedBox(L.wallW, L.crownH, L.crownD, 0.022, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
            matHedge
        ));
        flatCrown.position.set(0, topDeckY + L.crownH * 0.5, 0);
        animGroup.add(flatCrown);

        const topXs = [-0.66, -0.22, 0.24, 0.68];
        for (let i = 0; i < topXs.length; i++) {
            const cGeo = makeSmoothBlob(0.11, {
                wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6,
                scaleX: 1.55, scaleY: 0.46, scaleZ: 1.12, seed: 820 + i * 17
            });
            const cushion = makeMesh(`crown_leaf_cushion_${i + 1}`, cGeo, i % 2 === 0 ? matHedgeLight : matHedge);
            cushion.position.set(topXs[i], L.wallH - 0.015, (i % 2 === 0 ? 1 : -1) * 0.03);
            animGroup.add(cushion);
            cGeo.dispose();
        }
    } else if (topTrimStyle === 'arched_crest') {
        const archCrown = markNamedPart(makeMesh(
            'hedge_base_crown_rail',
            makeRoundedBox(L.wallW, L.crownH * 0.55, L.crownD, 0.018, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
            matHedge
        ));
        archCrown.position.set(0, topDeckY + L.crownH * 0.275, 0);
        animGroup.add(archCrown);

        const archPts = [
            [-0.64, 0.0],
            [-0.52, 0.13],
            [-0.28, 0.22],
            [0.0, 0.26],
            [0.28, 0.22],
            [0.52, 0.13],
            [0.64, 0.0]
        ];
        const archGeo = makeBeveledExtrude(archPts, L.crownD - 0.06, 0.024, {
            axis: 'z', cornerRadius: 0.035, bevelSegments: 2
        });
        const archCrest = markNamedPart(makeMesh('hedge_arched_crest', archGeo, matHedgeLight));
        archCrest.position.set(0, topDeckY + L.crownH * 0.45, 0);
        animGroup.add(archCrest);
        archGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.085, 0], [0.085, 0.04], [0.055, 0.065],
            [0.078, 0.125], [0.062, 0.175], [0.022, 0.215], [0, 0.235]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fBase = makeMesh(`crest_finial_base_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.06, 0.18, 0.010, 1, 2.5)), matStoneTrim);
            fBase.position.set(sgn * 0.76, topDeckY + L.crownH * 0.55 + 0.02, 0);
            animGroup.add(fBase);

            const finial = markNamedPart(makeMesh(`crest_stone_finial_${tag}`, finialGeo, matStone));
            finial.position.set(sgn * 0.76, topDeckY + L.crownH * 0.55 + 0.045, 0);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        const topCrestTuft = makeMesh(
            'crest_center_tuft',
            makeSmoothBlob(0.115, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 901 }),
            matHedgeLight
        );
        topCrestTuft.position.set(0, topDeckY + L.crownH * 0.45 + 0.24, 0);
        animGroup.add(topCrestTuft);
    } else {
        const sphereRail = markNamedPart(makeMesh(
            'hedge_topiary_rail',
            makeRoundedBox(L.wallW, L.crownH * 0.65, L.crownD, 0.018, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
            matHedge
        ));
        sphereRail.position.set(0, topDeckY + L.crownH * 0.325, 0);
        animGroup.add(sphereRail);

        const railTopY = topDeckY + L.crownH * 0.65;
        const pedGeo = makeLatheProfile([
            [0, 0], [0.11, 0], [0.11, 0.04], [0.075, 0.08], [0.095, 0.12], [0, 0.12]
        ], 12);
        const collarGeo = new THREE.TorusGeometry(0.078, 0.014, 6, 14);
        const topiaryLayout = [
            [-0.68, 0.165, false],
            [0.0, 0.215, true],
            [0.68, 0.165, false]
        ];
        for (let i = 0; i < topiaryLayout.length; i++) {
            const [ox, rOrb, isHero] = topiaryLayout[i];
            const ped = makeMesh(`topiary_pedestal_${i + 1}`, pedGeo, matStoneTrim);
            ped.position.set(ox, railTopY - 0.01, 0);
            animGroup.add(ped);

            const collar = makeMesh(`topiary_brass_collar_${i + 1}`, collarGeo, matBrass);
            collar.rotation.x = Math.PI * 0.5;
            collar.position.set(ox, railTopY + 0.105, 0);
            animGroup.add(collar);

            const orbGeo = makeSmoothBlob(rOrb, {
                wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2,
                scaleX: 1.02, scaleY: 0.96, scaleZ: 1.02, seed: 940 + i * 29
            });
            const orb = markNamedPart(makeMesh(`topiary_sphere_${i + 1}`, orbGeo, isHero ? matHedgeLight : matHedge));
            orb.position.set(ox, railTopY + 0.10 + rOrb * 0.88, 0);
            animGroup.add(orb);
            orbGeo.dispose();

            if (isHero) {
                const miniGeo = makeSmoothBlob(0.095, {
                    wSeg: 8, hSeg: 6, amp: 0.11, freq: 3.0,
                    scaleX: 1.0, scaleY: 1.08, scaleZ: 1.0, seed: 999
                });
                const miniOrb = makeMesh('topiary_hero_finial_orb', miniGeo, matHedgeLight);
                miniOrb.position.set(0, railTopY + 0.10 + rOrb * 1.72 + 0.06, 0);
                animGroup.add(miniOrb);
                miniGeo.dispose();
            }
        }
        pedGeo.dispose();
        collarGeo.dispose();
    }

    // ---- Optional Structure 1: Wrought-Iron Garden Lantern & Brass Plaque ----
    if (hasGardenLantern) {
        const plaqueFrame = markNamedPart(makeMesh(
            'maze_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.026, 0.008, 1, 2.6)),
            matBrass
        ));
        plaqueFrame.position.set(0, 0.62, L.pierD * 0.5 + 0.008);
        animGroup.add(plaqueFrame);

        mountSurfaceDecal('maze_plaque_emblem', plaqueFrame, matPlaqueDecal, [0.20, 0.20], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const lanternY = Math.min(L.wallH - 0.52, Math.max(1.38, L.pierH + 0.48));
        const plateZ = L.hedgeD * 0.5 + 0.010;
        const backPlate = makeMesh(
            'lantern_backplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.26, 0.028, 0.008, 1, 2.6)),
            matIron
        );
        backPlate.position.set(0, lanternY, plateZ);
        animGroup.add(backPlate);

        const armPts = [
            [0, lanternY - 0.08, plateZ],
            [0, lanternY + 0.02, plateZ + 0.08],
            [0, lanternY + 0.14, plateZ + 0.18],
            [0, lanternY + 0.12, plateZ + 0.28]
        ];
        const armGeo = makeTaperedTube(armPts, [0.016, 0.014, 0.013, 0.012], 12, 8);
        const lanternArm = markNamedPart(makeMesh('lantern_scroll_arm', armGeo, matIron));
        animGroup.add(lanternArm);
        armGeo.dispose();

        const brace = makeStrutBetween(
            'lantern_arm_brace',
            [0, lanternY - 0.09, plateZ + 0.006],
            [0, lanternY + 0.09, plateZ + 0.18],
            0.009, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
        );
        void brace;

        const lanZ = plateZ + 0.28;
        const lanTopY = lanternY + 0.10;
        const capGeo = makeLatheProfile([
            [0, 0], [0.092, 0], [0.074, 0.045], [0.036, 0.085], [0.018, 0.11], [0, 0.12]
        ], 8);
        const lanCap = markNamedPart(makeMesh('lantern_roof_cap', capGeo, matIron));
        lanCap.position.set(0, lanTopY - 0.09, lanZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0], [0.024, 0.015], [0.068, 0.05], [0.072, 0.072], [0, 0.072]
        ], 8);
        const lanBase = makeMesh('lantern_bottom_cup', baseGeo, matIron);
        lanBase.position.set(0, lanTopY - 0.30, lanZ);
        animGroup.add(lanBase);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.064, 0.145], [0, 0.145]
        ], 8);
        const lanGlass = makeMesh('lantern_glass_body', glassGeo, matGlass, false);
        lanGlass.position.set(0, lanTopY - 0.23, lanZ);
        animGroup.add(lanGlass);
        glassGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const rTop = 0.068;
            const rBot = 0.056;
            makeStrutBetween(
                `lantern_cage_rib_${i + 1}`,
                [Math.cos(ang) * rBot, lanTopY - 0.235, lanZ + Math.sin(ang) * rBot],
                [Math.cos(ang) * rTop, lanTopY - 0.085, lanZ + Math.sin(ang) * rTop],
                0.006, matIron, { embed: 0.008, radialSeg: 5, parent: animGroup }
            );
        }

        const flameMesh = markNamedPart(makeMesh(
            'lantern_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.032, 0)),
            matFlame,
            false
        ));
        flameMesh.scale.set(0.85, 1.35, 0.85);
        flameMesh.position.set(0, lanTopY - 0.16, lanZ);
        animGroup.add(flameMesh);
    }

    // ---- Optional Structure 2: Climbing Rose Vines & Vinyl Blossoms ----
    if (hasRoseVines) {
        const vineDefs = [
            {
                name: 'rose_vine_front_l',
                pts: [
                    [-0.80, hedgeBaseY + 0.10, L.hedgeD * 0.5 + 0.006],
                    [-0.68, hedgeBaseY + hedgeCoreH * 0.42, L.hedgeD * 0.5 + 0.012],
                    [-0.42, hedgeBaseY + hedgeCoreH * 0.74, L.hedgeD * 0.5 + 0.010],
                    [-0.24, upperTrimY + 0.02, L.hedgeUpperD * 0.5 + 0.008]
                ]
            },
            {
                name: 'rose_vine_front_r',
                pts: [
                    [0.78, hedgeBaseY + 0.14, L.hedgeD * 0.5 + 0.006],
                    [0.64, hedgeBaseY + hedgeCoreH * 0.48, L.hedgeD * 0.5 + 0.012],
                    [0.38, hedgeBaseY + hedgeCoreH * 0.80, L.hedgeD * 0.5 + 0.010]
                ]
            },
            {
                name: 'rose_vine_back_c',
                pts: [
                    [-0.66, hedgeBaseY + 0.18, -(L.hedgeD * 0.5 + 0.006)],
                    [-0.22, hedgeBaseY + hedgeCoreH * 0.52, -(L.hedgeD * 0.5 + 0.012)],
                    [0.34, hedgeBaseY + hedgeCoreH * 0.78, -(L.hedgeD * 0.5 + 0.010)],
                    [0.70, upperTrimY, -(L.hedgeUpperD * 0.5 + 0.008)]
                ]
            }
        ];
        for (const vd of vineDefs) {
            const vGeo = makeTaperedTube(vd.pts, [0.016, 0.014, 0.012, 0.009], 12, 6);
            const vine = makeMesh(vd.name, vGeo, matSoil);
            animGroup.add(vine);
            vGeo.dispose();
        }

        const blossomSpots = [
            [-0.74, hedgeBaseY + 0.28, L.hedgeD * 0.5 + 0.024],
            [-0.58, hedgeBaseY + hedgeCoreH * 0.56, L.hedgeD * 0.5 + 0.026],
            [-0.32, hedgeBaseY + hedgeCoreH * 0.84, L.hedgeD * 0.5 + 0.024],
            [0.72, hedgeBaseY + 0.34, L.hedgeD * 0.5 + 0.024],
            [0.54, hedgeBaseY + hedgeCoreH * 0.60, L.hedgeD * 0.5 + 0.026],
            [0.34, upperTrimY + 0.01, L.hedgeUpperD * 0.5 + 0.022],
            [-0.56, hedgeBaseY + 0.36, -(L.hedgeD * 0.5 + 0.024)],
            [-0.14, hedgeBaseY + hedgeCoreH * 0.58, -(L.hedgeD * 0.5 + 0.026)],
            [0.42, hedgeBaseY + hedgeCoreH * 0.80, -(L.hedgeD * 0.5 + 0.024)],
            [0.68, upperTrimY, -(L.hedgeUpperD * 0.5 + 0.022)]
        ];
        const petalGeo = makeSmoothBlob(0.044, {
            wSeg: 7, hSeg: 5, amp: 0.22, freq: 3.6,
            scaleX: 1.08, scaleY: 1.05, scaleZ: 0.62, seed: 615
        });
        for (let i = 0; i < blossomSpots.length; i++) {
            const [bx, by, bz] = blossomSpots[i];
            const bloom = makeMesh(`rose_blossom_${i + 1}`, petalGeo, matBlossom);
            bloom.position.set(bx, by, bz);
            bloom.rotation.set(0, 0, (rand() - 0.5) * 1.4);
            animGroup.add(bloom);
        }
        petalGeo.dispose();
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, Math.min(L.wallH - 0.5, 1.5), L.hedgeD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, {
        name: 'col_hedgerow_wall',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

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