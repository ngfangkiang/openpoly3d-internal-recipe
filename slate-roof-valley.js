// Asset: slate_roof_valley | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m x 2.000m Inner-Corner Pitched Slate Roof Valley with Copper Flashing, Ridge Finial & Drainage

export const meta = {
    id: 'slate_roof_valley',
    name: 'Slate Roof Valley',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'inner_valley_corner'],
    sceneTags: ['roof', 'slate', 'valley', 'modular', 'medieval', 'architecture', 'copper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'welsh_slate', options: ['welsh_slate', 'weathered_moss', 'cathedral_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 1.2, min: 0.8, max: 1.6, step: 0.2 },
        slateRows: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasCopperDrainage: { type: 'boolean', group: 'structure', default: true },
        hasRoofLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Welsh Slate Valley',
            values: { colorway: 'welsh_slate', accentColor: '', roofPitch: 1.2, slateRows: 6, hasCopperDrainage: true, hasRoofLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Slate Valley',
            values: { colorway: 'welsh_slate', accentColor: '', roofPitch: 0.8, slateRows: 4, hasCopperDrainage: false, hasRoofLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Cathedral Valley',
            values: { colorway: 'cathedral_obsidian', accentColor: '', roofPitch: 1.6, slateRows: 8, hasCopperDrainage: true, hasRoofLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Valley',
            values: { colorway: 'welsh_slate', accentColor: '#FF9E2C', roofPitch: 1.4, slateRows: 7, hasCopperDrainage: true, hasRoofLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Cottage Valley',
            values: { colorway: 'weathered_moss', accentColor: '#3FB950', roofPitch: 1.0, slateRows: 5, hasCopperDrainage: true, hasRoofLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['slate_roof_straight_2m', 'slate_roof_hip_corner', 'slate_roof_dormer_window', 'timber_framed_wall_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['welsh_slate', 'weathered_moss', 'cathedral_obsidian'], 'welsh_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.8, 1.6, 1.2);
    const slateRows = clampInt(options.slateRows, 4, 8, 6);
    const hasCopperDrainage = options.hasCopperDrainage !== undefined ? Boolean(options.hasCopperDrainage) : true;
    const hasRoofLantern = options.hasRoofLantern !== undefined ? Boolean(options.hasRoofLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, slateRows, hasCopperDrainage, hasRoofLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        welsh_slate: {
            slateMain: '#4B5565',
            slateAlt: '#5C6779',
            ridge: '#38404C',
            timber: '#7E5432',
            timberDark: '#51351F',
            copper: '#C67D4B',
            iron: '#333943',
            glow: '#FF9E2C'
        },
        weathered_moss: {
            slateMain: '#4F5E58',
            slateAlt: '#617165',
            ridge: '#3B4742',
            timber: '#6F5036',
            timberDark: '#473322',
            copper: '#5E8E7E',
            iron: '#2F363B',
            glow: '#3FB950'
        },
        cathedral_obsidian: {
            slateMain: '#383E4A',
            slateAlt: '#485060',
            ridge: '#2A2F38',
            timber: '#63432B',
            timberDark: '#3E291A',
            copper: '#D4A24C',
            iron: '#272C34',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.welsh_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileSpan = 2.0;
    const eaveH = 0.18;
    const slopeLen = Math.hypot(tileSpan, roofPitch);
    const slopeAngle = Math.atan2(roofPitch, tileSpan);
    const diagHoriz = 1.92 * Math.SQRT2;
    const diagLen = Math.hypot(diagHoriz, roofPitch);
    const valleyPitch = Math.atan2(roofPitch, diagHoriz);

    const L = strictLayout({
        tileSpan,
        halfSpan: 1.0,
        eaveH,
        pitchH: roofPitch,
        totalH: eaveH + roofPitch,
        wallThick: 0.16,
        slopeLen,
        slopeAngle,
        diagHoriz,
        diagLen,
        valleyPitch,
        slateRows,
        hasCopperDrainage,
        hasRoofLantern,
        rFinialBase: 0.095,
        rLanternCore: 0.042
    });

    const smoothVal = Math.max(2.3, Math.min(2.65, roleProfile.smoothness || 2.5));

    const matSlateMain = makeMat('mat_slate_main', 'stone_mineral', {
        color: pal.slateMain, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matSlateAlt = makeMat('mat_slate_alt', 'stone_mineral', {
        color: pal.slateAlt, roughness: 0.89, metalness: 0.03,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matRidge = makeMat('mat_ridge_stone', 'secondary_trim', {
        color: pal.ridge, roughness: 0.78, metalness: 0.08, aoYRange: [0, L.totalH]
    });
    const matTimber = makeMat('mat_timber_main', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matTimberDark = makeMat('mat_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matCopper = makeMat('mat_copper_flashing', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.86
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('mat_mason_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B281A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8D5B5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SLATE GUILD', w * 0.5, h * 0.36, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('VALLEY · 2M', w * 0.5, h * 0.68, w - 36);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.welsh_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slate_main) matByName.mat_slate_main.color.set(p.slateMain);
        if (matByName.mat_slate_alt) matByName.mat_slate_alt.color.set(p.slateAlt);
        if (matByName.mat_ridge_stone) matByName.mat_ridge_stone.color.set(p.ridge);
        if (matByName.mat_timber_main) matByName.mat_timber_main.color.set(p.timber);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timberDark);
        if (matByName.mat_copper_flashing) matByName.mat_copper_flashing.color.set(p.copper);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.45);
        }
    });

    // 1. Primary 2.000m x 2.000m Wall-Plate & Soffit Base Deck (flat mating faces)
    const baseDeck = markNamedPart(makeMesh(
        'roof_base_deck',
        makeRoundedBox(L.tileSpan, L.eaveH, L.tileSpan, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] }),
        matTimber
    ));
    baseDeck.position.set(0, L.eaveH * 0.5, 0);
    animGroup.add(baseDeck);

    // Recessed soffit underside trim on front/left eave fascia (inset >= 0.004m from ±1.0m)
    const fasciaFront = makeMesh(
        'eave_fascia_front',
        bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.09, 0.04, 0.008, 1, smoothVal)),
        matTimberDark
    );
    fasciaFront.position.set(0, L.eaveH - 0.045, 0.974);
    animGroup.add(fasciaFront);

    const fasciaLeft = makeMesh(
        'eave_fascia_left',
        bakeConvexEdgeHighlight(makeRoundedBox(0.04, 0.09, 1.94, 0.008, 1, smoothVal)),
        matTimberDark
    );
    fasciaLeft.position.set(0.974, L.eaveH - 0.045, -0.02);
    animGroup.add(fasciaLeft);

    // 2. Rear & Right Timber-Framed Attic Backing Walls (clean back_34 detail, zero coplanar overlap)
    const backWallH = L.pitchH - 0.03;
    const rearWallZ = markNamedPart(makeMesh(
        'attic_back_wall_z',
        makeRoundedBox(1.992, backWallH, L.wallThick, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTimberDark
    ));
    rearWallZ.position.set(0, L.eaveH + backWallH * 0.5, -1.0 + L.wallThick * 0.5 + 0.004);
    animGroup.add(rearWallZ);

    const rearBayZ = makeMesh(
        'attic_recess_bay_z',
        makeRecessedPanel(1.52, Math.max(0.42, backWallH - 0.24), 0.06, 0.08, 0.04, 0.008, { face: '-z' }),
        matTimber
    );
    rearBayZ.position.set(0, L.eaveH + backWallH * 0.5, -1.0 + 0.036);
    animGroup.add(rearBayZ);

    const rearWallXLen = 2.0 - L.wallThick - 0.012;
    const rearWallX = markNamedPart(makeMesh(
        'attic_back_wall_x',
        makeRoundedBox(L.wallThick, backWallH, rearWallXLen, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matTimberDark
    ));
    rearWallX.position.set(-1.0 + L.wallThick * 0.5 + 0.004, L.eaveH + backWallH * 0.5, L.wallThick * 0.5 + 0.004);
    animGroup.add(rearWallX);

    const rearBayX = makeMesh(
        'attic_recess_bay_x',
        makeRecessedPanel(0.06, Math.max(0.42, backWallH - 0.24), 1.38, 0.08, 0.04, 0.008, { face: '-x' }),
        matTimber
    );
    rearBayX.position.set(-1.0 + 0.036, L.eaveH + backWallH * 0.5, 0.14);
    animGroup.add(rearBayX);

    // Rear attic mason guild plaque decal
    mountSurfaceDecal('attic_mason_plaque', rearWallZ, matGuildDecal, [0.46, 0.22], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0], conformToSurface: false
    });

    // Exposed Gable Verge Rafters & Vertical King/Queen Timber Posts on +X and +Z open gable edges
    const vergeRafterA = makeStrutBetween(
        'verge_rafter_left',
        [0.93, L.eaveH + 0.01, 0.93],
        [0.93, L.totalH - 0.03, -0.88],
        [0.055, 0.055],
        matTimber,
        { embed: 0.02, parent: animGroup }
    );
    const vergeRafterB = makeStrutBetween(
        'verge_rafter_front',
        [0.93, L.eaveH + 0.01, 0.93],
        [-0.88, L.totalH - 0.03, 0.93],
        [0.055, 0.055],
        matTimber,
        { embed: 0.02, parent: animGroup }
    );
    markNamedPart(vergeRafterA);
    markNamedPart(vergeRafterB);

    // Interior diagonal valley hip-beam rafter + vertical timber framing posts
    makeStrutBetween(
        'valley_support_beam',
        [0.88, L.eaveH, 0.88],
        [-0.84, L.totalH - 0.06, -0.84],
        [0.068, 0.068],
        matTimberDark,
        { embed: 0.025, parent: animGroup }
    );

    const postSpecs = [
        ['gable_post_left_mid', 0.93, 0.0, L.eaveH + L.pitchH * 0.5 - 0.02],
        ['gable_post_left_hi', 0.93, -0.52, L.eaveH + L.pitchH * 0.76 - 0.02],
        ['gable_post_front_mid', 0.0, 0.93, L.eaveH + L.pitchH * 0.5 - 0.02],
        ['gable_post_front_hi', -0.52, 0.93, L.eaveH + L.pitchH * 0.76 - 0.02]
    ];
    for (const [pName, px, pz, topY] of postSpecs) {
        const postH = Math.max(0.18, topY - L.eaveH + 0.02);
        const post = makeMesh(pName, makeRoundedBox(0.085, postH, 0.085, 0.008, 1, smoothVal), matTimber);
        post.position.set(px, L.eaveH + postH * 0.5 - 0.01, pz);
        animGroup.add(post);
    }

    // 3. Staggered Overlapping Slate Roof Courses + Timber Sheathing Deck (Slope A: z <= x, Slope B: x <= z)
    const courseStepSlope = L.slopeLen / L.slateRows;
    const slateLen = courseStepSlope * 1.16;
    const slateThick = 0.032;
    const sheathingThick = 0.042;
    const normalOffsetY = Math.cos(L.slopeAngle);
    const normalOffsetHoriz = Math.sin(L.slopeAngle);

    const slopeAGroup = markNamedPart(makeGroup('slope_a_slates'));
    const slopeBGroup = markNamedPart(makeGroup('slope_b_slates'));
    animGroup.add(slopeAGroup, slopeBGroup);

    const targetTileW = 0.34;
    for (let i = 0; i < L.slateRows; i++) {
        const t = (i + 0.5) / L.slateRows;
        const coord = 1.0 - 2.0 * t;
        const baseY = L.eaveH + L.pitchH * t;
        const spanMin = coord + 0.065;
        const spanMax = 0.988;
        const spanW = spanMax - spanMin;
        if (spanW <= 0.06) continue;

        // Solid dark timber sheathing strip seated beneath each slate course
        const sheathA = makeMesh(
            `sheathing_a_${i + 1}`,
            makeRoundedBox(spanW + 0.03, sheathingThick, courseStepSlope * 1.06, 0.005, 1, 2.4),
            matTimberDark
        );
        sheathA.position.set(
            (spanMin + spanMax) * 0.5 - 0.015,
            baseY - 0.016 * normalOffsetY,
            coord - 0.016 * normalOffsetHoriz
        );
        sheathA.rotation.x = L.slopeAngle;
        slopeAGroup.add(sheathA);

        const sheathB = makeMesh(
            `sheathing_b_${i + 1}`,
            makeRoundedBox(courseStepSlope * 1.06, sheathingThick, spanW + 0.03, 0.005, 1, 2.4),
            matTimberDark
        );
        sheathB.position.set(
            coord - 0.016 * normalOffsetHoriz,
            baseY - 0.016 * normalOffsetY,
            (spanMin + spanMax) * 0.5 - 0.015
        );
        sheathB.rotation.z = -L.slopeAngle;
        slopeBGroup.add(sheathB);

        // Shingled slate tiles with staggered bond & subtle organic tilt
        const tileCount = Math.max(1, Math.round(spanW / targetTileW));
        const actualW = (spanW - (tileCount - 1) * 0.008) / tileCount;
        const courseLift = 0.022 + (i % 2) * 0.003;

        for (let k = 0; k < tileCount; k++) {
            const centerSpan = spanMin + (k + 0.5) * (spanW / tileCount);
            const matPickA = (i + k) % 2 === 0 ? matSlateMain : matSlateAlt;
            const matPickB = (i + k + 1) % 2 === 0 ? matSlateMain : matSlateAlt;
            const microTiltA = (rand() - 0.5) * 0.038;
            const microTiltB = (rand() - 0.5) * 0.038;

            const tileA = makeMesh(
                `slate_a_${i + 1}_${k + 1}`,
                makeRoundedBox(Math.max(0.08, actualW), slateThick, slateLen, 0.007, 1, 2.5),
                matPickA
            );
            tileA.position.set(
                centerSpan,
                baseY + courseLift * normalOffsetY,
                coord + courseLift * normalOffsetHoriz
            );
            tileA.rotation.set(L.slopeAngle - 0.045 + microTiltA, 0, (rand() - 0.5) * 0.02);
            slopeAGroup.add(tileA);

            const tileB = makeMesh(
                `slate_b_${i + 1}_${k + 1}`,
                makeRoundedBox(slateLen, slateThick, Math.max(0.08, actualW), 0.007, 1, 2.5),
                matPickB
            );
            tileB.position.set(
                coord + courseLift * normalOffsetHoriz,
                baseY + courseLift * normalOffsetY,
                centerSpan
            );
            tileB.rotation.set((rand() - 0.5) * 0.02, 0, -L.slopeAngle + 0.045 + microTiltB);
            slopeBGroup.add(tileB);
        }
    }

    // 4. Hero Copper Valley Flashing Trough (Diagonal Crease from (-0.96, -0.96) to (+0.96, +0.96))
    const valleyGroup = markNamedPart(makeGroup('copper_valley_assembly'));
    valleyGroup.position.set(0, L.eaveH + L.pitchH * 0.5 + 0.018, 0);
    valleyGroup.rotation.order = 'YXZ';
    valleyGroup.rotation.set(L.valleyPitch, Math.PI * 0.25, 0);
    animGroup.add(valleyGroup);

    const valleyBed = makeMesh(
        'valley_flashing_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.026, L.diagLen, 0.007, 1, 2.6)),
        matCopper
    );
    valleyGroup.add(valleyBed);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const edgeRib = makeMesh(
            `valley_rib_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.046, L.diagLen - 0.04, 0.007, 1, 2.5)),
            matCopper
        );
        edgeRib.position.set(sgn * 0.105, 0.018, 0);
        valleyGroup.add(edgeRib);
    }

    const centerSplashBead = makeMesh(
        'valley_splash_bead',
        makeRoundedBox(0.022, 0.036, L.diagLen - 0.08, 0.006, 1, 2.5),
        matCopper
    );
    centerSplashBead.position.set(0, 0.016, 0);
    valleyGroup.add(centerSplashBead);

    const strapGeo = makeRoundedBox(0.26, 0.016, 0.038, 0.005, 1, 2.5);
    for (let s = 0; s < 4; s++) {
        const zOff = (-0.36 + s * 0.24) * L.diagLen;
        const strap = makeMesh(`valley_solder_strap_${s + 1}`, strapGeo, matIron);
        strap.position.set(0, 0.022, zOff);
        valleyGroup.add(strap);
    }
    strapGeo.dispose();

    // 5. Sculpted Overlapping Ridge Crest Tiles along z = -0.93 and x = -0.93
    const ridgeGroup = markNamedPart(makeGroup('ridge_crest_tiles'));
    animGroup.add(ridgeGroup);

    const ridgeTileGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.095, 0.15, 0.024, 1, 2.5));
    const ridgeTileGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.095, 0.30, 0.024, 1, 2.5));
    for (let r = 0; r < 6; r++) {
        const posC = -0.78 + r * 0.315;
        const capZ = makeMesh(`ridge_cap_z_${r + 1}`, ridgeTileGeoZ, matRidge);
        capZ.position.set(posC, L.totalH + 0.036 + (r % 2) * 0.004, -0.925);
        ridgeGroup.add(capZ);

        if (r > 0) {
            const capX = makeMesh(`ridge_cap_x_${r}`, ridgeTileGeoX, matRidge);
            capX.position.set(-0.925, L.totalH + 0.036 + (r % 2) * 0.004, posC);
            ridgeGroup.add(capX);
        }
    }
    ridgeTileGeoZ.dispose();
    ridgeTileGeoX.dispose();

    // 6. Optional Structure 1: Copper Rainwater Collector Hopper & Wrought-Iron Snow Guards
    if (L.hasCopperDrainage) {
        const hopperGroup = markNamedPart(makeGroup('copper_drainage_hopper'));
        hopperGroup.position.set(0.84, L.eaveH, 0.84);
        animGroup.add(hopperGroup);

        const hopperBody = makeMesh(
            'hopper_funnel_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.22, 0.22, 0.018, { segments: 2, smoothness: 2.5, taper: 1.38 })),
            matCopper
        );
        hopperBody.position.set(0, -0.02, 0);
        hopperGroup.add(hopperBody);

        const hopperRim = makeMesh(
            'hopper_top_rim',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.042, 0.28, 0.010, 1, 2.6)),
            matCopper
        );
        hopperRim.position.set(0, 0.095, 0);
        hopperGroup.add(hopperRim);

        const spoutStub = makeMesh(
            'hopper_downspout_stub',
            makeRoundedBox(0.10, 0.10, 0.10, 0.022, 1, 2.5),
            matIron
        );
        spoutStub.position.set(0, -0.13, 0);
        hopperGroup.add(spoutStub);

        // Snow-guard iron rails on lower third of Slope A and Slope B
        const sgT = 0.34;
        const sgCoord = 1.0 - 2.0 * sgT;
        const sgY = L.eaveH + L.pitchH * sgT + 0.075;

        makeStrutBetween('snow_guard_rail_a', [sgCoord + 0.18, sgY, sgCoord], [0.90, sgY, sgCoord], 0.016, matIron, { embed: 0.01, parent: animGroup });
        makeStrutBetween('snow_guard_rail_b', [sgCoord, sgY, sgCoord + 0.18], [sgCoord, sgY, 0.90], 0.016, matIron, { embed: 0.01, parent: animGroup });

        for (const pOff of [0.24, 0.84]) {
            const brA = makeMesh(`snow_guard_br_a_${Math.round(pOff * 100)}`, makeRoundedBox(0.032, 0.095, 0.045, 0.006, 1, 2.4), matIron);
            brA.position.set(Math.max(sgCoord + 0.20, pOff), sgY - 0.035, sgCoord);
            animGroup.add(brA);

            const brB = makeMesh(`snow_guard_br_b_${Math.round(pOff * 100)}`, makeRoundedBox(0.045, 0.095, 0.032, 0.006, 1, 2.4), matIron);
            brB.position.set(sgCoord, sgY - 0.035, Math.max(sgCoord + 0.20, pOff));
            animGroup.add(brB);
        }
    }

    // 7. Optional Structure 2: Copper Ridge Finial Turret & Eave Corner Inspection Lantern
    if (L.hasRoofLantern) {
        const finialGroup = markNamedPart(makeGroup('ridge_copper_finial'));
        finialGroup.position.set(-0.84, L.totalH + 0.02, -0.84);
        animGroup.add(finialGroup);

        const finialPlinth = makeMesh(
            'finial_stone_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.14, 0.24, 0.016, 1, 2.5)),
            matRidge
        );
        finialPlinth.position.set(0, 0.07, 0);
        finialGroup.add(finialPlinth);

        const spireGeo = makeLatheProfile([
            [0, 0],
            [L.rFinialBase, 0.02],
            [L.rFinialBase * 0.82, 0.12],
            [L.rFinialBase * 1.05, 0.18],
            [L.rFinialBase * 0.45, 0.34],
            [L.rFinialBase * 0.62, 0.40],
            [0.018, 0.56],
            [0, 0.60]
        ], 10);
        const finialSpire = makeMesh('finial_copper_spire', bakeConvexEdgeHighlight(spireGeo), matCopper);
        finialSpire.position.set(0, 0.13, 0);
        finialGroup.add(finialSpire);
        spireGeo.dispose();

        // Cozy storm-proof eave corner lantern mounted on an iron bracket near (+0.82, eaveH, +0.82)
        const lanternGroup = markNamedPart(makeGroup('eave_corner_lantern'));
        lanternGroup.position.set(0.82, L.eaveH + 0.12, 0.82);
        animGroup.add(lanternGroup);

        makeStrutBetween('lantern_iron_post', [0, -0.14, 0], [0, 0.24, 0], 0.018, matIron, { embed: 0.015, parent: lanternGroup });

        const lanternCage = makeMesh(
            'lantern_iron_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.14, 0.014, 1, 2.5)),
            matIron
        );
        lanternCage.position.set(0, 0.28, 0);
        lanternGroup.add(lanternCage);

        const lanternCore = makeMesh(
            'lantern_glow_core',
            makeFaceted(new THREE.OctahedronGeometry(L.rLanternCore * 1.65, 0)),
            matLanternGlow,
            false
        );
        lanternCore.position.set(0, 0.28, 0);
        lanternGroup.add(lanternCore);

        const hoodGeo = makeLatheProfile([
            [0, 0],
            [0.11, 0.01],
            [0.085, 0.06],
            [0.025, 0.11],
            [0, 0.13]
        ], 8);
        const lanternHood = makeMesh('lantern_copper_hood', bakeConvexEdgeHighlight(hoodGeo), matCopper);
        lanternHood.position.set(0, 0.35, 0);
        lanternGroup.add(lanternHood);
        hoodGeo.dispose();
    }

    // 8. Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof'] });
    addSocket('roof_mount', animGroup, [-0.5, L.totalH, -0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_roof_valley_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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