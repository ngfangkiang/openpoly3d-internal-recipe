// Asset: wooden_porch_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m-grid modular wooden porch roof with timber posts, stone plinths, exposed rafters, and swappable roofing.
// Static diorama architecture with snap_left/snap_right mating seams and optional hanging porch lantern.

export const meta = {
    id: 'wooden_porch_roof',
    name: 'Wooden Porch Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'overhead_shelter', 'tiling_porch'],
    sceneTags: ['porch', 'roof', 'wood', 'modular', 'cottage', 'architecture', 'canopy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_cottage', options: ['cedar_cottage', 'weathered_pine', 'dark_oak_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        eaveHeight: { type: 'number', group: 'proportion', default: 2.35, min: 2.05, max: 2.65, step: 0.15 },
        roofPitch: { type: 'number', group: 'proportion', default: 0.58, min: 0.36, max: 0.80, step: 0.11 },
        shingleStyle: { type: 'select', group: 'structure', default: 'layered_shakes', options: ['layered_shakes', 'standing_battens', 'scallop_tiles'] },
        hasLanternAndBraces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Cottage Porch',
            values: { colorway: 'cedar_cottage', accentColor: '', eaveHeight: 2.35, roofPitch: 0.58, shingleStyle: 'layered_shakes', hasLanternAndBraces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Cabin Awning',
            values: { colorway: 'weathered_pine', accentColor: '', eaveHeight: 2.05, roofPitch: 0.36, shingleStyle: 'standing_battens', hasLanternAndBraces: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Manor Veranda',
            values: { colorway: 'dark_oak_manor', accentColor: '', eaveHeight: 2.65, roofPitch: 0.80, shingleStyle: 'scallop_tiles', hasLanternAndBraces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Dusk',
            values: { colorway: 'cedar_cottage', accentColor: '#FF9E2C', eaveHeight: 2.35, roofPitch: 0.69, shingleStyle: 'scallop_tiles', hasLanternAndBraces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Steep Pine Batten',
            values: { colorway: 'weathered_pine', accentColor: '#FFD166', eaveHeight: 2.20, roofPitch: 0.80, shingleStyle: 'standing_battens', hasLanternAndBraces: true, nightMode: false }
        }
    },
    relatedAssets: ['wooden_porch_railing', 'timber_cottage_wall_2m', 'stone_garden_steps_2m', 'wrought_iron_wall_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_cottage', 'weathered_pine', 'dark_oak_manor'], 'cedar_cottage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const eaveHeight = clamp(options.eaveHeight, 2.05, 2.65, 2.35);
    const roofPitch = clamp(options.roofPitch, 0.36, 0.80, 0.58);
    const shingleStyle = pick(options.shingleStyle, ['layered_shakes', 'standing_battens', 'scallop_tiles'], 'layered_shakes');
    const hasLanternAndBraces = options.hasLanternAndBraces !== undefined ? Boolean(options.hasLanternAndBraces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, eaveHeight, roofPitch, shingleStyle, hasLanternAndBraces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_cottage: {
            wood: '#9C6B3F', darkWood: '#6E4726', shingle: '#7E5232',
            stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        weathered_pine: {
            wood: '#B0895A', darkWood: '#7A5B3A', shingle: '#6B6257',
            stone: '#8C887E', iron: '#3F464F', brass: '#C99E52', glow: '#FFD166'
        },
        dark_oak_manor: {
            wood: '#6B492D', darkWood: '#462E1B', shingle: '#4B525E',
            stone: '#666E78', iron: '#2F353D', brass: '#D9A74A', glow: '#FFA940'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_cottage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const zRearEdge = -0.78;
    const zFrontEdge = 0.88;
    const runZ = zFrontEdge - zRearEdge;
    const slopeAngle = Math.atan2(roofPitch, runZ);
    const slopeLen = Math.hypot(runZ, roofPitch);
    const roofMidZ = (zRearEdge + zFrontEdge) * 0.5;
    const frontZ = 0.62;
    const rearLedgerZ = zRearEdge + 0.068;
    const headerH = 0.165;
    const headerTopY = eaveHeight + headerH * 0.5;
    const rafterH = 0.092;
    const deckThick = 0.048;
    const roofMidY = (headerTopY + rafterH * 0.5 - 0.015) + (frontZ - roofMidZ) * Math.tan(slopeAngle);
    const rearRafterY = roofMidY - (rearLedgerZ - roofMidZ) * Math.tan(slopeAngle);
    const rearLedgerY = rearRafterY - rafterH * 0.5 - 0.068;
    const ridgeTopY = roofMidY + (roofMidZ - zRearEdge) * Math.tan(slopeAngle) + rafterH * 0.5 + deckThick + 0.04;

    const L = strictLayout({
        spanW: 2.0,
        eaveH: eaveHeight,
        pitchH: roofPitch,
        zRearEdge,
        zFrontEdge,
        runZ,
        slopeAngle,
        slopeLen,
        roofMidZ,
        roofMidY,
        frontZ,
        rearLedgerZ,
        rearLedgerY,
        ridgeTopY,
        postX: 0.84,
        postW: 0.144,
        plinthH: 0.30,
        plinthW: 0.236,
        headerH,
        headerD: 0.172,
        rafterH,
        rafterW: 0.072,
        deckThick,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_porch_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.ridgeTopY]
    });
    const matDarkWood = makeMat('mat_porch_trim_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.ridgeTopY]
    });
    const matShingle = makeMat('mat_porch_shingle', 'primary_surface', {
        color: pal.shingle, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [L.eaveH - 0.1, L.ridgeTopY + 0.1]
    });
    const matStone = makeMat('mat_porch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.plinthH + 0.12]
    });
    const matIron = makeMat('mat_porch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_porch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_porch_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_porch_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_porch_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#4A2F1B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#8F6532';
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 12', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_cottage;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_porch_wood) matByName.mat_porch_wood.color.set(p.wood);
        if (matByName.mat_porch_trim_wood) matByName.mat_porch_trim_wood.color.set(p.darkWood);
        if (matByName.mat_porch_shingle) matByName.mat_porch_shingle.color.set(p.shingle);
        if (matByName.mat_porch_stone) matByName.mat_porch_stone.color.set(p.stone);
        if (matByName.mat_porch_iron) matByName.mat_porch_iron.color.set(p.iron);
        if (matByName.mat_porch_brass) matByName.mat_porch_brass.color.set(p.brass);
        if (matByName.mat_porch_lantern_glow) {
            matByName.mat_porch_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_porch_lantern_glow, gHex, 0.32);
            setNightEmissive(matByName.mat_porch_lantern_glow, gHex, 1.60);
        }
    });

    // ---- 1. Front Timber Posts & Stepped Stone Plinths ----
    const postH = L.eaveH - L.plinthH + 0.03;
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.72, L.plinthW, 0.014, 1, L.smooth));
    const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.022, L.plinthH * 0.28 + 0.012, L.plinthW - 0.022, 0.012, 1, L.smooth));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026, 0.058, L.postW + 0.026, 0.008, 1, 2.6));
    const postGeo = makeRoundedBox(L.postW, postH, L.postW, 0.014, 2, L.smooth);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.052, L.postW + 0.036, 0.010, 1, 2.5));
    const rBolt = 0.011;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.016, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const corbelPts = [
        [0, 0], [0.16, 0], [0.16, -0.06], [0.11, -0.11], [0.065, -0.22], [0.055, -0.34], [0, -0.34]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.11, 0.010, { axis: 'x', cornerRadius: 0.008 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const plinthBase = markNamedPart(makeMesh(`porch_plinth_base_${tag}`, plinthBaseGeo, matStone));
        plinthBase.position.set(px, L.plinthH * 0.36, L.frontZ);
        animGroup.add(plinthBase);

        const plinthCap = makeMesh(`porch_plinth_cap_${tag}`, plinthCapGeo, matStone);
        plinthCap.position.set(px, L.plinthH * 0.72 + L.plinthH * 0.14 - 0.004, L.frontZ);
        animGroup.add(plinthCap);

        const postShoe = makeMesh(`porch_post_shoe_${tag}`, shoeGeo, matIron);
        postShoe.position.set(px, L.plinthH + 0.022, L.frontZ);
        animGroup.add(postShoe);

        const post = markNamedPart(makeMesh(`porch_post_${tag}`, postGeo, matWood));
        post.position.set(px, L.plinthH + postH * 0.5 - 0.012, L.frontZ);
        animGroup.add(post);

        const neckCollar = makeMesh(`porch_post_collar_${tag}`, collarGeo, matDarkWood);
        neckCollar.position.set(px, L.eaveH - L.headerH * 0.5 - 0.048, L.frontZ);
        animGroup.add(neckCollar);

        const frontBolt = makeMesh(`porch_shoe_bolt_${tag}`, boltGeo, matBrass);
        frontBolt.position.set(px, L.plinthH + 0.022, L.frontZ + L.postW * 0.5 + 0.015);
        animGroup.add(frontBolt);

        const rearCorbel = markNamedPart(makeMesh(`porch_rear_corbel_${tag}`, corbelGeo, matDarkWood));
        rearCorbel.position.set(px, L.rearLedgerY - 0.045, L.zRearEdge + 0.004);
        animGroup.add(rearCorbel);

        const sideTie = makeStrutBetween(
            `porch_side_tie_${tag}`,
            [px, L.eaveH - 0.01, L.frontZ - 0.02],
            [px, L.rearLedgerY - 0.14, L.zRearEdge + 0.06],
            [0.048, 0.048], matDarkWood, { embed: 0.025, radialSeg: 8, parent: animGroup }
        );
        void sideTie;
    }
    plinthBaseGeo.dispose();
    plinthCapGeo.dispose();
    shoeGeo.dispose();
    postGeo.dispose();
    collarGeo.dispose();
    corbelGeo.dispose();

    // ---- 2. Front Header Beam, Rear Wall Ledger & Address Plaque ----
    const frontHeader = markNamedPart(makeMesh(
        'porch_front_header',
        makeRoundedBox(L.spanW, L.headerH, L.headerD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matDarkWood
    ));
    frontHeader.position.set(0, L.eaveH, L.frontZ);
    animGroup.add(frontHeader);

    const headerTrim = makeMesh(
        'porch_header_molding',
        makeRoundedBox(L.spanW, 0.036, L.headerD + 0.028, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWood
    );
    headerTrim.position.set(0, L.eaveH + L.headerH * 0.5 - 0.016, L.frontZ);
    animGroup.add(headerTrim);

    const rearLedger = markNamedPart(makeMesh(
        'porch_rear_ledger',
        makeRoundedBox(L.spanW, 0.156, 0.136, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matDarkWood
    ));
    rearLedger.position.set(0, L.rearLedgerY, L.rearLedgerZ);
    animGroup.add(rearLedger);

    const plaqueFrame = makeMesh('porch_plaque_frame', makeRecessedPanel(0.28, 0.128, 0.026, 0.016, 0.010, 0.006), matBrass);
    plaqueFrame.position.set(0, L.eaveH - 0.006, L.frontZ + L.headerD * 0.5 + 0.010);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('porch_plaque_face', plaqueFrame, matPlaqueDecal, [0.24, 0.096], {
        face: '+z', insideRecess: true, recessDepth: 0.010, surfaceOffset: 0.003, parent: animGroup
    });

    // ---- 3. Sloped Roof Assembly (Rafters, Deck, Shingles/Battens/Scallops, Fascia, Gutter) ----
    const roofSlopeGroup = makeGroup('roof_slope_assembly');
    roofSlopeGroup.position.set(0, L.roofMidY, L.roofMidZ);
    roofSlopeGroup.rotation.x = L.slopeAngle;
    animGroup.add(roofSlopeGroup);

    const rafterXs = [-0.84, -0.42, 0.0, 0.42, 0.84];
    const rafterGeo = makeRoundedBox(L.rafterW, L.rafterH, L.slopeLen - 0.03, 0.009, 1, L.smooth);
    for (let i = 0; i < rafterXs.length; i++) {
        const rafter = markNamedPart(makeMesh(`porch_rafter_${i + 1}`, rafterGeo, matDarkWood));
        rafter.position.set(rafterXs[i], 0, -0.005);
        roofSlopeGroup.add(rafter);
    }
    rafterGeo.dispose();

    const deckY = L.rafterH * 0.5 + L.deckThick * 0.5 - 0.008;
    const roofDeck = markNamedPart(makeMesh(
        'porch_roof_deck',
        makeRoundedBox(L.spanW, L.deckThick, L.slopeLen, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWood
    ));
    roofDeck.position.set(0, deckY, 0);
    roofSlopeGroup.add(roofDeck);

    const roofTopY = deckY + L.deckThick * 0.5;
    if (shingleStyle === 'layered_shakes') {
        const rows = 5;
        const rowLen = (L.slopeLen - 0.08) / rows;
        const courseGeo = makeRoundedBox(L.spanW, 0.024, rowLen + 0.045, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
        const shakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.018, rowLen + 0.032, 0.005, 1, 2.4));
        for (let r = 0; r < rows; r++) {
            const zRow = -L.slopeLen * 0.5 + 0.06 + (r + 0.5) * rowLen;
            const course = makeMesh(`porch_shake_course_${r + 1}`, courseGeo, matShingle);
            course.position.set(0, roofTopY + 0.008 + (r % 2) * 0.002, zRow);
            course.rotation.x = -0.032;
            roofSlopeGroup.add(course);

            const cols = r % 2 === 0 ? [-0.72, -0.18, 0.36, 0.80] : [-0.80, -0.34, 0.22, 0.72];
            for (let c = 0; c < cols.length; c++) {
                const shake = makeMesh(`porch_shake_${r + 1}_${c + 1}`, shakeGeo, c % 2 === 0 ? matShingle : matDarkWood);
                const jitterZ = (rand() - 0.5) * 0.016;
                shake.position.set(cols[c], roofTopY + 0.021, zRow + jitterZ);
                shake.rotation.set(-0.042, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.03);
                roofSlopeGroup.add(shake);
            }
        }
        courseGeo.dispose();
        shakeGeo.dispose();
    } else if (shingleStyle === 'standing_battens') {
        const battenCount = 9;
        const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.034, L.slopeLen - 0.03, 0.007, 1, 2.6));
        const cleatGeo = makeRoundedBox(0.066, 0.012, 0.042, 0.003, 1, 2.6);
        for (let b = 0; b < battenCount; b++) {
            const bx = -0.90 + (b / (battenCount - 1)) * 1.80;
            const batten = makeMesh(`porch_batten_${b + 1}`, battenGeo, b % 2 === 0 ? matShingle : matDarkWood);
            batten.position.set(bx, roofTopY + 0.014, 0);
            roofSlopeGroup.add(batten);
            if (b % 2 === 0) {
                const cleat = makeMesh(`porch_batten_cleat_${b + 1}`, cleatGeo, matIron);
                cleat.position.set(bx, roofTopY + 0.032, L.slopeLen * 0.36);
                roofSlopeGroup.add(cleat);
            }
        }
        battenGeo.dispose();
        cleatGeo.dispose();
    } else {
        const rows = 5;
        const rowLen = (L.slopeLen - 0.08) / rows;
        const baseCourseGeo = makeRoundedBox(L.spanW, 0.020, rowLen + 0.036, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
        const scallopPts = [
            [-0.105, 0.14], [0.105, 0.14], [0.105, -0.04],
            [0.085, -0.10], [0.04, -0.135], [0, -0.145],
            [-0.04, -0.135], [-0.085, -0.10], [-0.105, -0.04]
        ];
        const scallopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scallopPts, 0.018, 0.004, { axis: 'y', cornerRadius: 0.004 }));
        for (let r = 0; r < rows; r++) {
            const zRow = -L.slopeLen * 0.5 + 0.06 + (r + 0.5) * rowLen;
            const baseCourse = makeMesh(`porch_tile_row_${r + 1}`, baseCourseGeo, matShingle);
            baseCourse.position.set(0, roofTopY + 0.007, zRow);
            baseCourse.rotation.x = -0.028;
            roofSlopeGroup.add(baseCourse);

            const tileXs = r % 2 === 0 ? [-0.76, -0.38, 0.0, 0.38, 0.76] : [-0.57, -0.19, 0.19, 0.57];
            for (let t = 0; t < tileXs.length; t++) {
                const tile = makeMesh(`porch_scallop_${r + 1}_${t + 1}`, scallopGeo, matShingle);
                tile.position.set(tileXs[t], roofTopY + 0.020, zRow + 0.012);
                tile.rotation.x = -0.036;
                roofSlopeGroup.add(tile);
            }
        }
        baseCourseGeo.dispose();
        scallopGeo.dispose();
    }

    const frontFascia = markNamedPart(makeMesh(
        'porch_front_fascia',
        makeRoundedBox(L.spanW, L.rafterH + L.deckThick + 0.024, 0.036, 0.007, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matDarkWood
    ));
    frontFascia.position.set(0, 0.012, L.slopeLen * 0.5 + 0.008);
    roofSlopeGroup.add(frontFascia);

    const rainGutter = markNamedPart(makeMesh(
        'porch_rain_gutter',
        makeRecessedPanel(L.spanW, 0.068, 0.078, 0.010, 0.048, 0.006, { upAxis: '+y' }),
        matIron
    ));
    rainGutter.position.set(0, -0.024, L.slopeLen * 0.5 + 0.062);
    roofSlopeGroup.add(rainGutter);

    const hangerGeo = makeRoundedBox(0.026, 0.022, 0.088, 0.004, 1, 2.5);
    for (const [hi, hx] of [-0.74, 0.0, 0.74].entries()) {
        const hanger = makeMesh(`porch_gutter_hanger_${hi + 1}`, hangerGeo, matIron);
        hanger.position.set(hx, -0.056, L.slopeLen * 0.5 + 0.046);
        roofSlopeGroup.add(hanger);
    }
    hangerGeo.dispose();

    const rearFlashing = markNamedPart(makeMesh(
        'porch_rear_flashing',
        makeRoundedBox(L.spanW, 0.078, 0.042, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matIron
    ));
    rearFlashing.position.set(0, roofTopY + 0.028, -L.slopeLen * 0.5 + 0.020);
    roofSlopeGroup.add(rearFlashing);

    // ---- 4. Optional Knee Braces & Hanging Wrought-Iron Porch Lantern ----
    if (hasLanternAndBraces) {
        const gussetGeo = makeRoundedBox(0.082, 0.082, 0.022, 0.006, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;

            makeStrutBetween(
                `porch_knee_brace_in_${tag}`,
                [px - sgn * 0.04, L.eaveH - 0.44, L.frontZ],
                [px - sgn * 0.36, L.eaveH - 0.04, L.frontZ],
                [0.042, 0.042], matDarkWood, { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `porch_knee_brace_rear_${tag}`,
                [px, L.eaveH - 0.42, L.frontZ - 0.03],
                [px, L.eaveH - 0.02, L.frontZ - 0.36],
                [0.038, 0.038], matDarkWood, { embed: 0.025, radialSeg: 8, parent: animGroup }
            );

            const gusset = makeMesh(`porch_iron_gusset_${tag}`, gussetGeo, matIron);
            gusset.position.set(px, L.eaveH - 0.06, L.frontZ + L.headerD * 0.5 + 0.004);
            animGroup.add(gusset);
        }
        gussetGeo.dispose();

        const lanternGroup = makeGroup('porch_hanging_lantern');
        const lanternAnchorY = L.roofMidY - (0.28 - L.roofMidZ) * Math.tan(L.slopeAngle) - L.rafterH * 0.5 + 0.01;
        lanternGroup.position.set(0, lanternAnchorY, 0.28);
        animGroup.add(lanternGroup);

        const rCanopy = 0.056;
        const canopy = makeMesh('lantern_ceiling_rose', new THREE.CylinderGeometry(rCanopy, rCanopy * 0.72, 0.036, 10), matIron);
        canopy.position.set(0, -0.006, 0);
        lanternGroup.add(canopy);

        const rLink = 0.018;
        const linkGeo = new THREE.TorusGeometry(rLink, 0.005, 6, 10);
        for (let ci = 0; ci < 3; ci++) {
            const link = makeMesh(`lantern_chain_${ci + 1}`, linkGeo, matIron);
            link.position.set(0, -0.040 - ci * 0.028, 0);
            link.rotation.y = ci % 2 === 0 ? 0 : Math.PI * 0.5;
            lanternGroup.add(link);
        }
        linkGeo.dispose();

        const hood = markNamedPart(makeMesh('lantern_hood', new THREE.ConeGeometry(0.112, 0.088, 6), matIron));
        hood.position.set(0, -0.158, 0);
        lanternGroup.add(hood);

        const hoodTrim = makeMesh('lantern_hood_trim', new THREE.CylinderGeometry(0.032, 0.044, 0.024, 6), matBrass);
        hoodTrim.position.set(0, -0.114, 0);
        lanternGroup.add(hoodTrim);

        const lanternGlass = makeMesh('lantern_glass_body', new THREE.CylinderGeometry(0.074, 0.058, 0.165, 6), matGlass, false);
        lanternGlass.position.set(0, -0.278, 0);
        lanternGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', new THREE.OctahedronGeometry(0.036, 1), matGlow, false));
        lanternCore.position.set(0, -0.282, 0);
        lanternGroup.add(lanternCore);

        const lanternBase = makeMesh('lantern_base_cap', new THREE.CylinderGeometry(0.068, 0.042, 0.038, 6), matIron);
        lanternBase.position.set(0, -0.372, 0);
        lanternGroup.add(lanternBase);

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ang) * 0.078;
            const cz = Math.sin(ang) * 0.078;
            makeStrutBetween(
                `lantern_cage_rib_${k + 1}`,
                [cx * 1.05, -0.195, cz * 1.05],
                [cx * 0.85, -0.365, cz * 0.85],
                [0.007, 0.007], matIron, { embed: 0.012, radialSeg: 6, parent: lanternGroup }
            );
        }
    }
    boltGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.zFrontEdge], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeTopY, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_post_l', type: 'box', parentNode: animGroup,
        center: [L.postX, L.eaveH * 0.5, L.frontZ],
        halfExtents: [L.plinthW * 0.5, L.eaveH * 0.5, L.plinthW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_post_r', type: 'box', parentNode: animGroup,
        center: [-L.postX, L.eaveH * 0.5, L.frontZ],
        halfExtents: [L.plinthW * 0.5, L.eaveH * 0.5, L.plinthW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_canopy', type: 'box', parentNode: animGroup,
        center: [0, L.roofMidY + 0.03, L.roofMidZ],
        halfExtents: [L.spanW * 0.5, 0.11, L.slopeLen * 0.5 + 0.04],
        rot: [L.slopeAngle, 0, 0],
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