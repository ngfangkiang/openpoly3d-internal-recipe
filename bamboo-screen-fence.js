// Asset: bamboo_screen_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m East Asian bamboo privacy screen fence (takegaki) with stone plinth,
// knotted palm-twine lashings, configurable top eave/coping/lattice trim, and garden lantern.

export const meta = {
    id: 'bamboo_screen_fence',
    name: 'Bamboo Screen Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'privacy_screen', 'garden_boundary'],
    sceneTags: ['bamboo', 'fence', 'screen', 'garden', 'zen', 'modular', 'boundary', 'takegaki'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fresh_jade', options: ['fresh_jade', 'weathered_straw', 'charred_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        bambooColumns: { type: 'number', group: 'structure', default: 14, min: 10, max: 18, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'eave_cap', options: ['eave_cap', 'bamboo_coping', 'open_lattice'] },
        hasGardenLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Zen Jade Eave',
            values: { colorway: 'fresh_jade', accentColor: '', wallHeight: 1.8, bambooColumns: 14, topTrimStyle: 'eave_cap', hasGardenLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Courtyard Coping',
            values: { colorway: 'weathered_straw', accentColor: '', wallHeight: 1.4, bambooColumns: 10, topTrimStyle: 'bamboo_coping', hasGardenLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Charred Cedar Eave',
            values: { colorway: 'charred_cedar', accentColor: '#FF9E2C', wallHeight: 2.2, bambooColumns: 18, topTrimStyle: 'eave_cap', hasGardenLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lattice Night',
            values: { colorway: 'fresh_jade', accentColor: '#FF9E2C', wallHeight: 2.0, bambooColumns: 16, topTrimStyle: 'open_lattice', hasGardenLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Straw Open Lattice',
            values: { colorway: 'weathered_straw', accentColor: '#76C95B', wallHeight: 1.6, bambooColumns: 12, topTrimStyle: 'open_lattice', hasGardenLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['bamboo_garden_gate', 'stone_garden_lantern', 'wooden_zen_bridge', 'cedar_courtyard_corner_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fresh_jade', 'weathered_straw', 'charred_cedar'], 'fresh_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.4, 2.2, 1.8);
    const bambooColumns = clampInt(options.bambooColumns, 10, 18, 14);
    const topTrimStyle = pick(options.topTrimStyle, ['eave_cap', 'bamboo_coping', 'open_lattice'], 'eave_cap');
    const hasGardenLantern = options.hasGardenLantern !== undefined ? Boolean(options.hasGardenLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, bambooColumns, topTrimStyle, hasGardenLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fresh_jade: {
            bambooA: '#6E9B52', bambooB: '#5B8644', timber: '#5A3E28',
            stone: '#7C838D', twine: '#242220', brass: '#CFA04E',
            moss: '#4D8B3E', glow: '#FFB14A', crestBg: '#3D2A1C'
        },
        weathered_straw: {
            bambooA: '#C6AE72', bambooB: '#B2985C', timber: '#684A2F',
            stone: '#8D867B', twine: '#2A2521', brass: '#C49444',
            moss: '#638A42', glow: '#FF9E2C', crestBg: '#4A3422'
        },
        charred_cedar: {
            bambooA: '#645446', bambooB: '#4F4237', timber: '#332A26',
            stone: '#606670', twine: '#1E1D1C', brass: '#D6A652',
            moss: '#3E7342', glow: '#FF9E2C', crestBg: '#231D1A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fresh_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH: 0.22,
        plinthD: 0.25,
        plinthCapH: 0.05,
        plinthCapD: 0.285,
        postW: 0.135,
        postD: 0.155,
        postX: 0.922,
        eaveH: topTrimStyle === 'eave_cap' ? 0.18 : (topTrimStyle === 'bamboo_coping' ? 0.11 : 0.08),
        latticeBandH: topTrimStyle === 'open_lattice' ? 0.34 : 0.0,
        innerSpanW: 1.70,
        railD: 0.036,
        railH: 0.052,
        railZ: 0.056,
        rCulmBase: Math.min(0.044, (1.66 / bambooColumns) * 0.46),
        rCoping: 0.052,
        rKnot: 0.012,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matBambooA = makeMat('mat_bamboo_primary', 'wood_natural', {
        color: pal.bambooA, roughness: 0.52, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matBambooB = makeMat('mat_bamboo_alt', 'wood_natural', {
        color: pal.bambooB, roughness: 0.56, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_timber_frame', 'secondary_trim', {
        color: pal.timber, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTwine = makeMat('mat_palm_twine', 'cloth_accent', {
        color: pal.twine, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_garden_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.01
    });
    const matLanternPaper = makeMat('mat_lantern_paper', 'emissive_core', {
        color: '#FFF5E0', roughness: 0.42, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('mat_garden_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.crestBg;
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = '#E8D8B5';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bambooA;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.43, h * 0.44, 10, 26, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.57, h * 0.44, 10, 26, 0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2E6CC';
        ctx2d.font = 'bold 28px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ZEN GARDEN', w * 0.5, h * 0.80, w - 56);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fresh_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bamboo_primary) matByName.mat_bamboo_primary.color.set(p.bambooA);
        if (matByName.mat_bamboo_alt) matByName.mat_bamboo_alt.color.set(p.bambooB);
        if (matByName.mat_timber_frame) matByName.mat_timber_frame.color.set(p.timber);
        if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
        if (matByName.mat_garden_moss) matByName.mat_garden_moss.color.set(p.moss);
        if (matByName.mat_lantern_paper) {
            setDayEmissive(matByName.mat_lantern_paper, g, 0.14);
            setNightEmissive(matByName.mat_lantern_paper, g, 1.55);
        }
    });

    // 1. Seamless 2.000m Stone Plinth Base & Stepped Cap Ledge
    const plinthCurb = markNamedPart(makeMesh(
        'stone_plinth_curb',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    plinthCurb.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthCurb);

    const plinthCapY = L.plinthH + L.plinthCapH * 0.5;
    const plinthCap = markNamedPart(makeMesh(
        'stone_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.plinthCapH, L.plinthCapD, 0.012, 2, L.smoothness)),
        matStone
    ));
    plinthCap.position.set(0, plinthCapY, 0);
    animGroup.add(plinthCap);

    // Subtle stone relief blocks on front/back plinth face
    const stoneReliefGeo = makeRoundedBox(0.32, 0.12, 0.018, 0.006, 1, 2.5);
    const reliefCoords = [[-0.56, 0.11, L.plinthD * 0.5 + 0.006], [0.42, 0.11, L.plinthD * 0.5 + 0.006], [-0.24, 0.11, -(L.plinthD * 0.5 + 0.006)]];
    for (let i = 0; i < reliefCoords.length; i++) {
        const block = makeMesh(`plinth_stone_relief_${i + 1}`, stoneReliefGeo, matStone);
        block.position.set(reliefCoords[i][0], reliefCoords[i][1], reliefCoords[i][2]);
        animGroup.add(block);
    }
    stoneReliefGeo.dispose();

    const deckTopY = L.plinthH + L.plinthCapH;
    const beamTopY = L.wallH - L.eaveH;
    const postH = beamTopY - deckTopY + 0.03;

    // 2. Left & Right Timber End Posts (strictly inset within |x| <= 0.990m)
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014, 2, L.smoothness));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.075, L.postD + 0.022, 0.010, 1, 2.6));
    const collarGeo = makeRoundedBox(L.postW + 0.016, 0.036, L.postD + 0.016, 0.008, 1, 2.6);

    let rightPostMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matTimber));
        post.position.set(px, deckTopY - 0.02 + postH * 0.5, 0);
        animGroup.add(post);
        if (sgn < 0) rightPostMesh = post;

        const shoe = makeMesh(`post_brass_shoe_${tag}`, shoeGeo, matBrass);
        shoe.position.set(px, deckTopY + 0.034, 0);
        animGroup.add(shoe);

        const collar = makeMesh(`post_top_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(px, beamTopY - 0.06, 0);
        animGroup.add(collar);
    }
    postGeo.dispose();
    shoeGeo.dispose();
    collarGeo.dispose();

    // Continuous 2.000m upper timber sleeper beam for seamless horizontal tiling
    const topSleeper = markNamedPart(makeMesh(
        'timber_top_sleeper',
        makeRoundedBox(L.wallW, 0.068, 0.132, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTimber
    ));
    topSleeper.position.set(0, beamTopY - 0.02, 0);
    animGroup.add(topSleeper);

    // 3. Vertical Bamboo Screen Culms (Lathed with Organic Internode Rings)
    const solidPanelTopY = beamTopY - 0.048 - L.latticeBandH;
    const culmH = solidPanelTopY - (deckTopY - 0.018);
    const rCulm = L.rCulmBase;
    const nodeCount = Math.max(3, Math.round(culmH / 0.34));
    const culmSeg = lodSeg(10, 8);

    const buildCulmGeo = (rScale, phaseShift) => {
        const pts = [[0, 0], [rCulm * rScale * 0.96, 0.004]];
        for (let k = 1; k <= nodeCount; k++) {
            const yNode = culmH * ((k - 0.45 + phaseShift) / nodeCount);
            if (yNode > 0.04 && yNode < culmH - 0.04) {
                pts.push([rCulm * rScale * 0.95, yNode - 0.024]);
                pts.push([rCulm * rScale * 1.11, yNode - 0.006]);
                pts.push([rCulm * rScale * 1.13, yNode]);
                pts.push([rCulm * rScale * 1.09, yNode + 0.007]);
                pts.push([rCulm * rScale * 0.96, yNode + 0.024]);
            }
        }
        pts.push([rCulm * rScale * 0.94, culmH - 0.004]);
        pts.push([0, culmH]);
        return makeLatheProfile(pts, culmSeg, null, 45);
    };

    const culmGeoA = buildCulmGeo(1.0, -0.08);
    const culmGeoB = buildCulmGeo(0.94, 0.12);
    const culmStartX = -L.innerSpanW * 0.5 + rCulm * 1.15;
    const culmEndX = L.innerSpanW * 0.5 - rCulm * 1.15;
    const culmStep = bambooColumns > 1 ? (culmEndX - culmStartX) / (bambooColumns - 1) : 0;

    for (let i = 0; i < bambooColumns; i++) {
        const cx = culmStartX + i * culmStep;
        const useAlt = i % 2 === 1;
        const culm = makeMesh(`bamboo_culm_${i + 1}`, useAlt ? culmGeoB : culmGeoA, useAlt ? matBambooB : matBambooA);
        culm.position.set(cx, deckTopY - 0.018, (rand() - 0.5) * 0.008);
        culm.rotation.set((rand() - 0.5) * 0.022, rand() * Math.PI * 2, (rand() - 0.5) * 0.022);
        animGroup.add(culm);
    }
    culmGeoA.dispose();
    culmGeoB.dispose();

    // 4. Front & Back Horizontal Split-Bamboo Crossbars (Osae-buchi) + Palm-Twine Lashings
    const railYList = [
        deckTopY + 0.16,
        deckTopY + (solidPanelTopY - deckTopY) * 0.52,
        solidPanelTopY - 0.08
    ];
    const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.04, L.railH, L.railD, 0.012, 2, 2.4));
    const knotRingGeo = new THREE.TorusGeometry(0.026, L.rKnot * 0.62, 6, 10);
    const knotTailGeo = makeRoundedBox(0.012, 0.056, 0.012, 0.004, 1, 2.4);
    const knotXs = [-0.60, -0.20, 0.20, 0.60];

    for (let rIdx = 0; rIdx < railYList.length; rIdx++) {
        const ry = railYList[rIdx];
        for (const zSgn of [-1, 1]) {
            const sideTag = zSgn > 0 ? 'front' : 'back';
            const bar = makeMesh(`bamboo_crossbar_${sideTag}_${rIdx + 1}`, crossbarGeo, rIdx === 1 ? matBambooB : matBambooA);
            bar.position.set(0, ry, zSgn * L.railZ);
            animGroup.add(bar);
        }
        for (let kIdx = 0; kIdx < knotXs.length; kIdx++) {
            const kx = knotXs[kIdx];
            const knotF = makeMesh(`twine_lashing_f_${rIdx + 1}_${kIdx + 1}`, knotRingGeo, matTwine);
            knotF.position.set(kx, ry, L.railZ + 0.008);
            knotF.rotation.set(0.22, 0, Math.PI * 0.25);
            animGroup.add(knotF);

            const knotB = makeMesh(`twine_lashing_b_${rIdx + 1}_${kIdx + 1}`, knotRingGeo, matTwine);
            knotB.position.set(kx, ry, -(L.railZ + 0.008));
            knotB.rotation.set(-0.22, 0, -Math.PI * 0.25);
            animGroup.add(knotB);

            if (rIdx === 1) {
                const tail = makeMesh(`twine_knot_tail_${kIdx + 1}`, knotTailGeo, matTwine);
                tail.position.set(kx, ry - 0.032, L.railZ + 0.022);
                tail.rotation.z = (kIdx % 2 === 0 ? 1 : -1) * 0.14;
                animGroup.add(tail);
            }
        }
    }
    crossbarGeo.dispose();
    knotRingGeo.dispose();
    knotTailGeo.dispose();

    // 5. Back-Side Structural Timber Diagonal Braces (4-View Polish for back_34)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `back_brace_strut_${tag}`,
            [sgn * (L.postX - 0.04), deckTopY + 0.04, -0.055],
            [sgn * 0.44, railYList[1], -0.055],
            [0.022, 0.020],
            matTimber,
            { embed: 0.015, radialSeg: 8, parent: animGroup }
        );
    }

    // 6. Configurable Top Trim Style (`eave_cap` | `bamboo_coping` | `open_lattice`)
    if (topTrimStyle === 'eave_cap') {
        const eavePts = [
            [-0.22, 0.0],
            [0.0, L.eaveH],
            [0.22, 0.0],
            [0.19, -0.034],
            [0.0, L.eaveH - 0.052],
            [-0.19, -0.034]
        ];
        const eaveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eavePts, L.wallW - 0.010, 0.010, {
            axis: 'x', cornerRadius: 0.008, bevelSegments: 2
        }));
        const eaveCap = markNamedPart(makeMesh('fence_eave_roof', eaveGeo, matTimber));
        eaveCap.position.set(0, beamTopY + 0.006, 0);
        animGroup.add(eaveCap);
        eaveGeo.dispose();

        const ridgeCap = markNamedPart(makeMesh(
            'fence_eave_ridge',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.046, 0.064, 0.012, 2, 2.4)),
            matBambooB
        ));
        ridgeCap.position.set(0, L.wallH - 0.012, 0);
        animGroup.add(ridgeCap);

        const rafterGeo = makeRoundedBox(0.036, 0.034, 0.34, 0.006, 1, 2.5);
        for (const rx of [-0.72, -0.36, 0.0, 0.36, 0.72]) {
            const rafter = makeMesh(`eave_rafter_${Math.round((rx + 1) * 10)}`, rafterGeo, matTimber);
            rafter.position.set(rx, beamTopY + 0.022, 0);
            animGroup.add(rafter);
        }
        rafterGeo.dispose();
    } else if (topTrimStyle === 'bamboo_coping') {
        const rCoping = L.rCoping;
        const copingLen = L.wallW - 0.010;
        const copingPts = [[0, 0], [rCoping * 0.96, 0.006]];
        for (const frac of [0.22, 0.5, 0.78]) {
            const yN = copingLen * frac;
            copingPts.push([rCoping * 0.95, yN - 0.024]);
            copingPts.push([rCoping * 1.12, yN]);
            copingPts.push([rCoping * 0.95, yN + 0.024]);
        }
        copingPts.push([rCoping * 0.96, copingLen - 0.006], [0, copingLen]);
        const copingGeo = makeLatheProfile(copingPts, lodSeg(12, 8), null, 45);
        const copingMesh = markNamedPart(makeMesh('bamboo_coping_crown', copingGeo, matBambooA));
        copingMesh.rotation.z = -Math.PI * 0.5;
        copingMesh.position.set(-copingLen * 0.5, beamTopY + rCoping * 0.78, 0);
        animGroup.add(copingMesh);
        copingGeo.dispose();

        const wrapGeo = new THREE.TorusGeometry(rCoping + 0.006, 0.010, 6, 14);
        for (const wx of [-0.74, -0.25, 0.25, 0.74]) {
            const wrap = makeMesh(`coping_twine_wrap_${Math.round((wx + 1) * 10)}`, wrapGeo, matTwine);
            wrap.rotation.y = Math.PI * 0.5;
            wrap.position.set(wx, beamTopY + rCoping * 0.78, 0);
            animGroup.add(wrap);
        }
        wrapGeo.dispose();
    } else {
        // open_lattice: airy upper yotsume-gaki bamboo window band
        const latBotY = solidPanelTopY + 0.01;
        const latTopY = beamTopY - 0.044;
        const latMidY = (latBotY + latTopY) * 0.5;
        const latH = latTopY - latBotY + 0.03;

        const latHBar = markNamedPart(makeMesh(
            'lattice_mid_rail',
            makeRoundedBox(L.innerSpanW + 0.04, 0.028, 0.028, 0.008, 1, 2.4),
            matBambooA
        ));
        latHBar.position.set(0, latMidY, 0.016);
        animGroup.add(latHBar);

        const latVGeo = makeRoundedBox(0.028, latH, 0.026, 0.008, 1, 2.4);
        const latKnotGeo = new THREE.TorusGeometry(0.020, 0.006, 6, 10);
        for (let i = 0; i < 7; i++) {
            const lx = -0.66 + i * 0.22;
            const slat = makeMesh(`lattice_vertical_${i + 1}`, latVGeo, i % 2 === 0 ? matBambooB : matBambooA);
            slat.position.set(lx, latMidY, -0.014);
            animGroup.add(slat);

            const lKnot = makeMesh(`lattice_knot_${i + 1}`, latKnotGeo, matTwine);
            lKnot.position.set(lx, latMidY, 0.012);
            lKnot.rotation.z = Math.PI * 0.25;
            animGroup.add(lKnot);
        }
        latVGeo.dispose();
        latKnotGeo.dispose();

        const topCap = markNamedPart(makeMesh(
            'lattice_top_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.056, 0.168, 0.012, 2, L.smoothness)),
            matTimber
        ));
        topCap.position.set(0, L.wallH - 0.028, 0);
        animGroup.add(topCap);
    }

    // 7. Asymmetric Hero Focal Accent: Hanging Wooden Garden Lantern (Front-Left)
    if (hasGardenLantern) {
        const lx = 0.56;
        const armY = beamTopY - 0.12;
        const armTipZ = 0.27;

        makeStrutBetween('lantern_arm_top', [lx, armY, 0.02], [lx, armY, armTipZ], [0.020, 0.016], matTimber, { embed: 0.016, radialSeg: 8, parent: animGroup });
        makeStrutBetween('lantern_arm_brace', [lx, armY - 0.15, 0.02], [lx, armY - 0.01, armTipZ - 0.07], [0.015, 0.014], matTimber, { embed: 0.014, radialSeg: 8, parent: animGroup });

        const rRing = 0.022;
        const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(rRing, 0.005, 6, 12), matBrass);
        hookRing.position.set(lx, armY - 0.032, armTipZ - 0.018);
        animGroup.add(hookRing);

        const lanCenterY = armY - 0.20;
        const lanRoof = markNamedPart(makeMesh(
            'garden_lantern_roof',
            bakeConvexEdgeHighlight(makeRoundedBox(0.185, 0.042, 0.185, 0.010, 2, 2.5, 0.62)),
            matTimber
        ));
        lanRoof.position.set(lx, lanCenterY + 0.125, armTipZ - 0.018);
        animGroup.add(lanRoof);

        const lanCore = markNamedPart(makeMesh(
            'garden_lantern_paper',
            makeRoundedBox(0.122, 0.195, 0.122, 0.014, 2, 2.4),
            matLanternPaper,
            false
        ));
        lanCore.position.set(lx, lanCenterY, armTipZ - 0.018);
        animGroup.add(lanCore);

        const lanBase = makeMesh(
            'garden_lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.156, 0.034, 0.156, 0.008, 2, 2.5)),
            matTimber
        );
        lanBase.position.set(lx, lanCenterY - 0.112, armTipZ - 0.018);
        animGroup.add(lanBase);

        const frameBarGeo = makeRoundedBox(0.016, 0.21, 0.016, 0.004, 1, 2.4);
        for (const [fx, fz] of [[-0.064, -0.064], [0.064, -0.064], [-0.064, 0.064], [0.064, 0.064]]) {
            const fb = makeMesh(`lantern_frame_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, frameBarGeo, matTimber);
            fb.position.set(lx + fx, lanCenterY, armTipZ - 0.018 + fz);
            animGroup.add(fb);
        }
        frameBarGeo.dispose();
    }

    // 8. Front-Right Post Wooden Crest Plaque + Mounted Canvas Decal
    if (rightPostMesh) {
        const plaqueMesh = markNamedPart(makeMesh(
            'garden_crest_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.108, 0.156, 0.022, 0.006, 1, 2.5)),
            matTimber
        ));
        plaqueMesh.position.set(-L.postX, deckTopY + (solidPanelTopY - deckTopY) * 0.64, L.postD * 0.5 + 0.010);
        animGroup.add(plaqueMesh);
        mountSurfaceDecal('garden_crest_decal', plaqueMesh, matCrestDecal, [0.094, 0.136], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 9. Cozy Diorama Moss Tufts Tucked Along Base Plinth (Strictly Inside Tile Bounds)
    const mossGeo = makeSmoothBlob(0.068, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleX: 1.5, scaleY: 0.52, scaleZ: 0.95, seed: 17 });
    for (const [mi, mx, mz, ms] of [[1, -0.64, L.plinthD * 0.5 + 0.014, 1.0], [2, 0.34, -(L.plinthD * 0.5 + 0.012), 0.85]]) {
        const moss = makeMesh(`plinth_moss_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, 0.024 * ms, mz);
        moss.scale.setScalar(ms);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 10. Modular 2.0m Sockets & Analytical Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, deckTopY + (solidPanelTopY - deckTopY) * 0.58, L.railZ + 0.024], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bamboo_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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