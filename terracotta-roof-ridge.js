// Asset: terracotta_roof_ridge | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.000m seamless terracotta barrel-tile roof ridge with exposed rafters, mortar crown, optional cresting/dormer vent, and eave gutters.
export const meta = {
    id: 'terracotta_roof_ridge',
    name: 'Terracotta Roof Ridge',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'pitched_ridge'],
    sceneTags: ['terracotta', 'roof', 'ridge', 'modular', 'mediterranean', 'tiles', 'architecture'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tuscan_terracotta', options: ['tuscan_terracotta', 'sunbleached_ochre', 'aged_verdigris_clay'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 0.75, min: 0.55, max: 1.05, step: 0.1 },
        tileCourses: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        ridgeStyle: { type: 'select', group: 'structure', default: 'classic_barrel', options: ['classic_barrel', 'ornate_crest', 'dormer_vent'] },
        hasGutterAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tuscan Barrel Ridge', values: { colorway: 'tuscan_terracotta', accentColor: '', roofPitch: 0.75, tileCourses: 3, ridgeStyle: 'classic_barrel', hasGutterAndLantern: true, nightMode: false } },
        compact_min: { label: 'Low Bare Ridge', values: { colorway: 'tuscan_terracotta', accentColor: '', roofPitch: 0.55, tileCourses: 2, ridgeStyle: 'classic_barrel', hasGutterAndLantern: false, nightMode: false } },
        grand_max: { label: 'Steep Ornate Crest', values: { colorway: 'sunbleached_ochre', accentColor: '', roofPitch: 1.05, tileCourses: 4, ridgeStyle: 'ornate_crest', hasGutterAndLantern: true, nightMode: false } },
        night_or_state: { label: 'Lit Dormer Night', values: { colorway: 'tuscan_terracotta', accentColor: '#FF9E2C', roofPitch: 0.85, tileCourses: 3, ridgeStyle: 'dormer_vent', hasGutterAndLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Verdigris Vent Ridge', values: { colorway: 'aged_verdigris_clay', accentColor: '#4FD1C5', roofPitch: 0.95, tileCourses: 3, ridgeStyle: 'dormer_vent', hasGutterAndLantern: false, nightMode: false } }
    },
    relatedAssets: ['terracotta_roof_eave', 'terracotta_roof_hip_corner', 'stucco_arch_wall_2m', 'wrought_iron_balcony_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tuscan_terracotta', 'sunbleached_ochre', 'aged_verdigris_clay'], 'tuscan_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.55, 1.05, 0.75);
    const tileCourses = clampInt(options.tileCourses, 2, 4, 3);
    const ridgeStyle = pick(options.ridgeStyle, ['classic_barrel', 'ornate_crest', 'dormer_vent'], 'classic_barrel');
    const hasGutterAndLantern = options.hasGutterAndLantern !== undefined ? Boolean(options.hasGutterAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, tileCourses, ridgeStyle, hasGutterAndLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tuscan_terracotta: { clay: '#C85A38', clayAlt: '#A34125', mortar: '#D8CCB8', timber: '#7A5030', metal: '#46413C', glow: '#FF9E2C' },
        sunbleached_ochre: { clay: '#D48248', clayAlt: '#B36332', mortar: '#E2D6C0', timber: '#8C623B', metal: '#5A4D3E', glow: '#FFB84D' },
        aged_verdigris_clay: { clay: '#B66348', clayAlt: '#78846E', mortar: '#C9C2B2', timber: '#5C4330', metal: '#3B524E', glow: '#4FD1C5' }
    };
    const pal = PALETTES[colorway] || PALETTES.tuscan_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roofD = 1.64;
    const halfD = roofD * 0.5;
    const eaveY = 0.14;
    const ridgeY = eaveY + roofPitch;
    const slopeAngle = Math.atan2(roofPitch, halfD);
    const slopeLen = Math.hypot(halfD, roofPitch);

    const L = strictLayout({
        spanX: 2.0,
        roofD,
        halfD,
        eaveY,
        pitchH: roofPitch,
        ridgeY,
        totalH: ridgeY + 0.34,
        deckThick: 0.056,
        slopeAngle,
        slopeLen,
        tileCols: 7,
        courses: tileCourses,
        beamH: 0.14,
        beamD: 0.16,
        rafterCount: 5,
        rRidgeCap: 0.095,
        rFinial: 0.062,
        rLantern: 0.068
    });

    const matClay = makeMat('mat_ridge_terracotta', 'primary_surface', {
        color: pal.clay, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matClayAlt = makeMat('mat_ridge_clay_alt', 'secondary_trim', {
        color: pal.clayAlt, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matMortar = makeMat('mat_ridge_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matTimber = makeMat('mat_ridge_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matMetal = makeMat('mat_ridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_ridge_glass', 'glass_clear', {
        color: '#FFE8C2', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_ridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tuscan_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ridge_terracotta) matByName.mat_ridge_terracotta.color.set(p.clay);
        if (matByName.mat_ridge_clay_alt) matByName.mat_ridge_clay_alt.color.set(p.clayAlt);
        if (matByName.mat_ridge_mortar) matByName.mat_ridge_mortar.color.set(p.mortar);
        if (matByName.mat_ridge_timber) matByName.mat_ridge_timber.color.set(p.timber);
        if (matByName.mat_ridge_metal) matByName.mat_ridge_metal.color.set(p.metal);
        if (matByName.mat_ridge_glow) {
            matByName.mat_ridge_glow.color.set(g);
            setDayEmissive(matByName.mat_ridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_ridge_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Timber Wall Plates, Ridge Beam & Fascia
    const wallPlateGeo = makeRoundedBox(L.spanX, L.beamH, L.beamD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const eaveBeamF = markNamedPart(makeMesh('eave_beam_front', wallPlateGeo, matTimber));
    eaveBeamF.position.set(0, L.beamH * 0.5, L.halfD - L.beamD * 0.5 - 0.05);
    const eaveBeamB = markNamedPart(makeMesh('eave_beam_back', wallPlateGeo, matTimber));
    eaveBeamB.position.set(0, L.beamH * 0.5, -(L.halfD - L.beamD * 0.5 - 0.05));
    animGroup.add(eaveBeamF, eaveBeamB);
    wallPlateGeo.dispose();

    const ridgeBeamGeo = makeRoundedBox(L.spanX, 0.13, 0.13, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const ridgeBeam = markNamedPart(makeMesh('timber_ridge_beam', ridgeBeamGeo, matTimber));
    ridgeBeam.position.set(0, L.ridgeY - 0.065, 0);
    animGroup.add(ridgeBeam);
    ridgeBeamGeo.dispose();

    // Underside exposed rafters & collar ties (inset inside |x| <= 0.94m)
    const collarY = L.eaveY + L.pitchH * 0.54;
    const collarSpanZ = (L.halfD - 0.10) * 2 * (1 - 0.54) + 0.14;
    const collarGeo = makeRoundedBox(0.072, 0.078, collarSpanZ, 0.008, 1, 2.5);
    const rafterGeo = makeRoundedBox(0.068, 0.088, L.slopeLen - 0.06, 0.008, 1, 2.5);
    for (let i = 0; i < L.rafterCount; i++) {
        const rx = -0.84 + (i / (L.rafterCount - 1)) * 1.68;
        const tie = makeMesh(`collar_tie_${i + 1}`, collarGeo, matTimber);
        tie.position.set(rx, collarY, 0);
        animGroup.add(tie);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const raf = makeMesh(`rafter_${tag}_${i + 1}`, rafterGeo, matTimber);
            raf.position.set(rx, L.eaveY + L.pitchH * 0.5 - 0.048, sgn * L.halfD * 0.5);
            raf.rotation.x = sgn * L.slopeAngle;
            animGroup.add(raf);
        }
    }
    collarGeo.dispose();
    rafterGeo.dispose();

    // 2. Sloped Roof Sheathing, Eave Fascia & Terracotta Barrel Tile Courses
    const deckGeo = makeRoundedBox(L.spanX, L.deckThick, L.slopeLen + 0.06, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const fasciaGeo = makeRoundedBox(L.spanX, 0.095, 0.042, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });

    const tileW = 0.215;
    const tileCourseLen = (L.slopeLen - 0.06) / L.courses + 0.055;
    const archPts = [
        [-tileW * 0.5, 0],
        [-tileW * 0.44, 0.046],
        [-tileW * 0.22, 0.082],
        [0, 0.092],
        [tileW * 0.22, 0.082],
        [tileW * 0.44, 0.046],
        [tileW * 0.5, 0],
        [tileW * 0.36, 0],
        [tileW * 0.26, 0.042],
        [0, 0.056],
        [-tileW * 0.26, 0.042],
        [-tileW * 0.36, 0]
    ];
    const barrelTileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, tileCourseLen, 0.007, {
        axis: 'z', cornerRadius: 0.004, cornerSegments: 1, bevelSegments: 1
    }));
    const panBoardGeo = makeRoundedBox(tileW * 0.84, 0.022, tileCourseLen * 0.94, 0.005, 1, 2.5);

    let frontFasciaMesh = null;
    const colSpan = 1.92;
    const colStep = colSpan / L.tileCols;

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'front' : 'back';
        const slopeGroup = makeGroup(`roof_slope_${sideTag}`);
        slopeGroup.position.set(0, L.eaveY + L.pitchH * 0.5, sgn * L.halfD * 0.5);
        slopeGroup.rotation.x = sgn * L.slopeAngle;
        animGroup.add(slopeGroup);

        const deck = markNamedPart(makeMesh(`roof_deck_${sideTag}`, deckGeo, matTimber));
        slopeGroup.add(deck);

        const fascia = markNamedPart(makeMesh(`eave_fascia_${sideTag}`, fasciaGeo, matTimber));
        fascia.position.set(0, -0.022, sgn * (L.slopeLen * 0.5 + 0.026));
        slopeGroup.add(fascia);
        if (sgn > 0) frontFasciaMesh = fascia;

        for (let r = 0; r < L.courses; r++) {
            const frac = (r + 0.5) / L.courses;
            const zCourse = sgn * (-L.slopeLen * 0.5 + 0.05 + frac * (L.slopeLen - 0.06));
            const yLift = L.deckThick * 0.5 + 0.006 + (L.courses - 1 - r) * 0.010;

            for (let c = 0; c < L.tileCols; c++) {
                const tx = -colSpan * 0.5 + (c + 0.5) * colStep;
                const useAlt = ((r + c) % 3 === 0) || (rand() > 0.72);
                const tileMat = useAlt ? matClayAlt : matClay;

                const pan = makeMesh(`tile_pan_${sideTag}_${r + 1}_${c + 1}`, panBoardGeo, useAlt ? matClay : matClayAlt);
                pan.position.set(tx, L.deckThick * 0.5 + 0.004, zCourse);
                slopeGroup.add(pan);

                const tile = makeMesh(`tile_barrel_${sideTag}_${r + 1}_${c + 1}`, barrelTileGeo, tileMat);
                tile.position.set(tx, yLift, zCourse);
                tile.rotation.x = -sgn * 0.042 + (rand() - 0.5) * 0.024;
                tile.rotation.z = (rand() - 0.5) * 0.032;
                slopeGroup.add(tile);
            }
        }
    }
    deckGeo.dispose();
    fasciaGeo.dispose();
    barrelTileGeo.dispose();
    panBoardGeo.dispose();

    // 3. Lime-Mortar Ridge Bed & Overlapping Terracotta Crown Ridge Caps
    const mortarBedGeo = makeRoundedBox(L.spanX, 0.072, 0.24, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const mortarBed = markNamedPart(makeMesh('ridge_mortar_bed', mortarBedGeo, matMortar));
    mortarBed.position.set(0, L.ridgeY + 0.028, 0);
    animGroup.add(mortarBed);
    mortarBedGeo.dispose();

    const ridgeCapCount = 7;
    const ridgeCapSpan = 1.94;
    const ridgeCapLen = ridgeCapSpan / ridgeCapCount + 0.038;
    const ridgeArchPts = [
        [-0.145, 0],
        [-0.132, 0.058],
        [-0.075, 0.112],
        [0, 0.128],
        [0.075, 0.112],
        [0.132, 0.058],
        [0.145, 0],
        [0.105, 0],
        [0.082, 0.058],
        [0, 0.082],
        [-0.082, 0.058],
        [-0.105, 0]
    ];
    const ridgeCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ridgeArchPts, ridgeCapLen, 0.008, {
        axis: 'x', cornerRadius: 0.005, cornerSegments: 1, bevelSegments: 1
    }));
    const collarRingGeo = makeRoundedBox(0.028, 0.125, 0.295, 0.008, 1, 2.5);

    for (let i = 0; i < ridgeCapCount; i++) {
        const cx = -ridgeCapSpan * 0.5 + (i + 0.5) * (ridgeCapSpan / ridgeCapCount);
        const cap = markNamedPart(makeMesh(`ridge_cap_${i + 1}`, ridgeCapGeo, i % 2 === 0 ? matClay : matClayAlt));
        cap.position.set(cx, L.ridgeY + 0.032 + (i % 2) * 0.006, 0);
        cap.rotation.z = 0.028 + (rand() - 0.5) * 0.018;
        animGroup.add(cap);

        if (i < ridgeCapCount - 1) {
            const seamX = cx + (ridgeCapSpan / ridgeCapCount) * 0.5;
            const mortarJoint = makeMesh(`ridge_mortar_joint_${i + 1}`, collarRingGeo, matMortar);
            mortarJoint.position.set(seamX, L.ridgeY + 0.072, 0);
            animGroup.add(mortarJoint);
        }
    }
    ridgeCapGeo.dispose();
    collarRingGeo.dispose();

    // 4. Structure Variations: Ornate Terracotta Cresting vs Dormer Vent + Rear Flue
    if (ridgeStyle === 'ornate_crest') {
        const crestPts = [
            [-0.085, 0], [-0.072, 0.075], [-0.095, 0.125], [-0.042, 0.165],
            [0, 0.215], [0.042, 0.165], [0.095, 0.125], [0.072, 0.075], [0.085, 0]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.044, 0.007, {
            axis: 'z', cornerRadius: 0.008, cornerSegments: 2, bevelSegments: 1
        }));
        const claspGeo = makeRoundedBox(0.056, 0.048, 0.275, 0.008, 1, 2.6);
        for (let i = 0; i < 5; i++) {
            const fx = -0.68 + i * 0.34;
            const crest = markNamedPart(makeMesh(`ridge_crest_fin_${i + 1}`, crestGeo, i % 2 === 0 ? matClay : matClayAlt));
            crest.position.set(fx, L.ridgeY + 0.132, 0);
            animGroup.add(crest);
            const clasp = makeMesh(`ridge_bronze_clasp_${i + 1}`, claspGeo, matMetal);
            clasp.position.set(fx, L.ridgeY + 0.118, 0);
            animGroup.add(clasp);
        }
        crestGeo.dispose();
        claspGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.052, 0.01], [0.042, 0.055], [L.rFinial, 0.115],
            [0.036, 0.165], [0.022, 0.22], [0, 0.255]
        ], 12);
        for (const [idx, ex] of [[1, -0.88], [2, 0.88]]) {
            const fin = markNamedPart(makeMesh(`ridge_end_finial_${idx}`, finialGeo, matMetal));
            fin.position.set(ex, L.ridgeY + 0.125, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    } else if (ridgeStyle === 'dormer_vent') {
        const dormerX = -0.24;
        const dormerW = 0.56;
        const dormerH = 0.44;
        const dormerD = 0.42;
        const dormerBaseY = L.eaveY + L.pitchH * 0.36;
        const dormerZ = L.halfD * 0.44;

        const dormerBody = markNamedPart(makeMesh('dormer_body', makeRoundedBox(dormerW, dormerH, dormerD, 0.014, 1, 2.5), matMortar));
        dormerBody.position.set(dormerX, dormerBaseY + dormerH * 0.36, dormerZ);
        animGroup.add(dormerBody);

        const louverFrame = markNamedPart(makeMesh('dormer_louver_frame', makeRecessedPanel(dormerW - 0.10, dormerH * 0.68, 0.10, 0.048, 0.072, 0.008), matTimber));
        louverFrame.position.set(dormerX, dormerBaseY + dormerH * 0.42, dormerZ + dormerD * 0.5 + 0.012);
        animGroup.add(louverFrame);

        const ventGlow = makeMesh('dormer_vent_glow', makeRoundedBox(dormerW - 0.22, dormerH * 0.44, 0.02, 0.004, 1, 2.4), matGlow, false);
        ventGlow.position.set(dormerX, dormerBaseY + dormerH * 0.42, dormerZ + dormerD * 0.5 + 0.004);
        animGroup.add(ventGlow);

        const slatGeo = makeRoundedBox(dormerW - 0.21, 0.022, 0.046, 0.004, 1, 2.4);
        for (let s = 0; s < 3; s++) {
            const slat = makeMesh(`dormer_slat_${s + 1}`, slatGeo, matTimber);
            slat.position.set(dormerX, dormerBaseY + dormerH * 0.29 + s * 0.068, dormerZ + dormerD * 0.5 + 0.036);
            slat.rotation.x = 0.38;
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const hoodHalfW = dormerW * 0.58;
        const hoodRoofGeo = makeRoundedBox(hoodHalfW, 0.044, dormerD + 0.14, 0.010, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const hTag = sgn > 0 ? 'l' : 'r';
            const hood = makeMesh(`dormer_hood_${hTag}`, hoodRoofGeo, matClay);
            hood.position.set(dormerX + sgn * (hoodHalfW * 0.42), dormerBaseY + dormerH * 0.88, dormerZ + 0.02);
            hood.rotation.z = -sgn * 0.44;
            animGroup.add(hood);
        }
        hoodRoofGeo.dispose();

        const hoodCap = makeMesh('dormer_hood_cap', makeRoundedBox(0.11, 0.072, dormerD + 0.16, 0.020, 1, 2.4), matClayAlt);
        hoodCap.position.set(dormerX, dormerBaseY + dormerH * 1.00, dormerZ + 0.02);
        animGroup.add(hoodCap);

        // Rear-slope asymmetric terracotta chimney flue stack for back_34 & top_down silhouette
        const flueX = 0.42;
        const flueZ = -L.halfD * 0.36;
        const flueBaseY = L.eaveY + L.pitchH * 0.55;
        const flueStack = markNamedPart(makeMesh('rear_flue_stack', makeRoundedBox(0.28, 0.48, 0.28, 0.016, 1, 2.5), matMortar));
        flueStack.position.set(flueX, flueBaseY + 0.14, flueZ);
        const flueCollar = makeMesh('rear_flue_collar', makeRoundedBox(0.34, 0.065, 0.34, 0.014, 1, 2.5), matClayAlt);
        flueCollar.position.set(flueX, flueBaseY + 0.38, flueZ);
        const fluePotGeo = makeLatheProfile([[0, 0], [0.095, 0.0], [0.088, 0.16], [0.112, 0.19], [0.072, 0.21], [0, 0.21]], 10);
        const fluePot = markNamedPart(makeMesh('rear_flue_pot', fluePotGeo, matClay));
        fluePot.position.set(flueX, flueBaseY + 0.40, flueZ);
        animGroup.add(flueStack, flueCollar, fluePot);
        fluePotGeo.dispose();
    } else {
        // Classic barrel iron saddle straps for subtle metallic roughness contrast
        const strapGeo = makeRoundedBox(0.036, 0.142, 0.305, 0.008, 1, 2.6);
        for (const [idx, sx] of [[1, -0.56], [2, 0.0], [3, 0.56]]) {
            const strap = makeMesh(`ridge_iron_strap_${idx}`, strapGeo, matMetal);
            strap.position.set(sx, L.ridgeY + 0.082, 0);
            animGroup.add(strap);
        }
        strapGeo.dispose();
    }

    // 5. Optional Hammered Bronze Eave Gutters & Asymmetric Front Eave Lantern
    if (hasGutterAndLantern) {
        const gutterGeo = makeRoundedBox(1.988, 0.066, 0.092, 0.022, 1, 2.4);
        const bracketGeo = makeRoundedBox(0.032, 0.095, 0.135, 0.006, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const gTag = sgn > 0 ? 'front' : 'back';
            const gutter = markNamedPart(makeMesh(`eave_gutter_${gTag}`, gutterGeo, matMetal));
            gutter.position.set(0, L.eaveY - 0.038, sgn * (L.halfD + 0.048));
            animGroup.add(gutter);
            for (let b = 0; b < 4; b++) {
                const bx = -0.78 + b * 0.52;
                const br = makeMesh(`gutter_bracket_${gTag}_${b + 1}`, bracketGeo, matMetal);
                br.position.set(bx, L.eaveY - 0.042, sgn * (L.halfD + 0.006));
                animGroup.add(br);
            }
        }
        gutterGeo.dispose();
        bracketGeo.dispose();

        const lanX = 0.58;
        const lanZ = L.halfD + 0.14;
        const lanY = L.eaveY - 0.06;
        const hookGeo = makeTaperedTube([
            [lanX, L.eaveY + 0.01, L.halfD - 0.06],
            [lanX, L.eaveY + 0.02, L.halfD + 0.06],
            [lanX, lanY + 0.05, lanZ]
        ], [0.016, 0.014, 0.011], 10, 6);
        const hook = markNamedPart(makeMesh('eave_lantern_hook', hookGeo, matMetal));
        animGroup.add(hook);
        hookGeo.dispose();

        const lanCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.18, 0.015], [L.rLantern * 0.72, 0.068], [0.022, 0.095], [0, 0.105]], 8);
        const lanCap = markNamedPart(makeMesh('eave_lantern_cap', lanCapGeo, matMetal));
        lanCap.position.set(lanX, lanY - 0.045, lanZ);
        const lanBase = makeMesh('eave_lantern_base', makeRoundedBox(L.rLantern * 1.45, 0.028, L.rLantern * 1.45, 0.008, 1, 2.5), matMetal);
        lanBase.position.set(lanX, lanY - 0.175, lanZ);
        const lanGlass = makeMesh('eave_lantern_glass', makeRoundedBox(L.rLantern * 1.25, 0.12, L.rLantern * 1.25, 0.012, 1, 2.4), matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.105, lanZ);
        const lanCore = markNamedPart(makeMesh('eave_lantern_core', makeRoundedBox(0.036, 0.062, 0.036, 0.012, 1, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanY - 0.105, lanZ);
        animGroup.add(lanCap, lanBase, lanGlass, lanCore);
        lanCapGeo.dispose();
    }

    // 6. Artisan Terracotta Kiln-Stamp Plaque Decal on Front Eave Fascia
    const decalMat = makeCanvasDecal('mat_ridge_kiln_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#52341E';
        ctx.fillRect(8, 18, w - 16, h - 36);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 24, w - 28, h - 48);
        ctx.fillStyle = '#F3DFC1';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TERRACOTTA', w * 0.5, h * 0.5, w - 44);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });

    if (frontFasciaMesh) {
        mountSurfaceDecal('decal_kiln_stamp', frontFasciaMesh, decalMat, [0.26, 0.065], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.36, 0], conformToSurface: 'auto'
        });
    }

    // 7. Standard Modular 2m Snap Sockets & OBB Pitched-Roof Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_roof'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_roof'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeY + 0.14, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_roof_slope_front', type: 'box', parentNode: animGroup,
        center: [0, L.eaveY + L.pitchH * 0.5 + 0.04, L.halfD * 0.5],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.spanX * 0.5, 0.09, L.slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_back', type: 'box', parentNode: animGroup,
        center: [0, L.eaveY + L.pitchH * 0.5 + 0.04, -L.halfD * 0.5],
        rot: [-L.slopeAngle, 0, 0],
        halfExtents: [L.spanX * 0.5, 0.09, L.slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_eave_base', type: 'box', parentNode: animGroup,
        center: [0, L.beamH * 0.5, 0],
        halfExtents: [L.spanX * 0.5, L.beamH * 0.5, L.halfD],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}