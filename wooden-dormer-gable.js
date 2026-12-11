// Asset: wooden_dormer_gable | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular pitched-roof section with projecting half-timbered wooden dormer gable,
// recessed leaded window alcove, hinged shutters (door_l/r_pivot), and optional flowerbox.

export const meta = {
    id: 'wooden_dormer_gable',
    name: 'Wooden Dormer Gable',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_roof'],
    sceneTags: ['dormer', 'gable', 'wood', 'roof', 'cottage', 'medieval', 'modular', 'window'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'honey_oak', options: ['honey_oak', 'alpine_cedar', 'weathered_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gablePitch: { type: 'number', group: 'proportion', default: 0.75, min: 0.55, max: 0.95, step: 0.1 },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        hasTimberTrim: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.6, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cottage Oak Dormer',
            values: { colorway: 'honey_oak', accentColor: '', gablePitch: 0.75, hasFlowerBox: true, hasTimberTrim: true, openAmount: 0.6, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Shutter Closed',
            values: { colorway: 'honey_oak', accentColor: '', gablePitch: 0.55, hasFlowerBox: false, hasTimberTrim: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Steep Alpine Cedar',
            values: { colorway: 'alpine_cedar', accentColor: '', gablePitch: 0.95, hasFlowerBox: true, hasTimberTrim: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Attic Night Glow',
            values: { colorway: 'honey_oak', accentColor: '#FF9E2C', gablePitch: 0.75, hasFlowerBox: true, hasTimberTrim: false, openAmount: 0.8, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Slate Gable',
            values: { colorway: 'weathered_slate', accentColor: '#FFB347', gablePitch: 0.85, hasFlowerBox: false, hasTimberTrim: true, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['modular_timber_wall_2m', 'modular_pitched_roof_2m', 'wooden_attic_chimney', 'cottage_bay_window'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_oak', 'alpine_cedar', 'weathered_slate'], 'honey_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gablePitch = clamp(options.gablePitch, 0.55, 0.95, 0.75);
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const hasTimberTrim = options.hasTimberTrim !== undefined ? Boolean(options.hasTimberTrim) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, gablePitch, hasFlowerBox, hasTimberTrim, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        honey_oak: {
            woodMain: '#9C6B3F', woodDark: '#6B4423', plaster: '#EFE5D1',
            shingle: '#7A4A2E', iron: '#3A414A', glow: '#FFAA3B',
            foliage: '#4E9A46', blossom: '#E85D75'
        },
        alpine_cedar: {
            woodMain: '#A8623A', woodDark: '#5E331D', plaster: '#F4EDE0',
            shingle: '#5B3E31', iron: '#363C44', glow: '#FF9E2C',
            foliage: '#3D8446', blossom: '#F2C14E'
        },
        weathered_slate: {
            woodMain: '#7E6E5E', woodDark: '#4D443C', plaster: '#D9D5CC',
            shingle: '#4D5866', iron: '#2F353D', glow: '#FFB347',
            foliage: '#4C7F54', blossom: '#8AAEE0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dormerTopY = 1.44;
    const gableApexY = dormerTopY + gablePitch;
    const totalH = gableApexY + (hasTimberTrim ? 0.34 : 0.14);

    const L = strictLayout({
        tileW: 2.0,
        baseH: 0.28,
        baseD: 1.32,
        roofFrontZ: 0.64,
        roofRearZ: -0.64,
        roofFrontY: 0.28,
        roofRearY: 1.56,
        roofSlopeLen: 1.8102,
        roofThick: 0.13,
        dormerW: 1.14,
        dormerBotY: 0.42,
        dormerTopY,
        dormerFrontZ: 0.50,
        dormerBackZ: -0.34,
        gablePitch,
        gableApexY,
        winW: 0.78,
        winH: 0.80,
        winBotY: 0.58,
        sillTopY: 0.57,
        eaveOverhangX: 0.16,
        eaveOverhangZ: 0.18,
        totalH
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matWoodMain = makeMat('mat_dormer_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matWoodDark = makeMat('mat_dormer_timber', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matPlaster = makeMat('mat_dormer_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matShingle = makeMat('mat_dormer_shingle', 'primary_surface', {
        color: pal.shingle, roughness: 0.82, metalness: 0.03,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_dormer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWindowGlow = makeMat('mat_dormer_glass', 'emissive_core', {
        color: nightMode ? glowHex : '#4A6E82',
        roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matFoliage = makeMat('mat_dormer_foliage', 'secondary_trim', {
        color: pal.foliage, roughness: 0.76, metalness: 0.02
    });
    const matBlossom = makeMat('mat_dormer_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.48, metalness: 0.02
    });

    const leadedDecalMat = makeCanvasDecal('mat_dormer_lead_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.52, w * 0.06, w * 0.5, h * 0.52, w * 0.58);
        grad.addColorStop(0, 'rgba(255, 224, 150, 0.28)');
        grad.addColorStop(1, 'rgba(24, 34, 46, 0.34)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(42, 46, 52, 0.88)';
        ctx.lineWidth = Math.max(3, w * 0.018);
        const step = w / 5;
        for (let x = -h; x < w + h; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + h, h);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + h, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(34, 38, 44, 0.95)';
        ctx.lineWidth = Math.max(6, w * 0.032);
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_oak;
        const gHex = rHex(applied.accentColor, p.glow);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_dormer_wood) matByName.mat_dormer_wood.color.set(p.woodMain);
        if (matByName.mat_dormer_timber) matByName.mat_dormer_timber.color.set(p.woodDark);
        if (matByName.mat_dormer_plaster) matByName.mat_dormer_plaster.color.set(p.plaster);
        if (matByName.mat_dormer_shingle) matByName.mat_dormer_shingle.color.set(p.shingle);
        if (matByName.mat_dormer_iron) matByName.mat_dormer_iron.color.set(p.iron);
        if (matByName.mat_dormer_foliage) matByName.mat_dormer_foliage.color.set(p.foliage);
        if (matByName.mat_dormer_blossom) matByName.mat_dormer_blossom.color.set(p.blossom);
        if (matByName.mat_dormer_glass) {
            matByName.mat_dormer_glass.color.set(isNight ? gHex : '#4A6E82');
            setDayEmissive(matByName.mat_dormer_glass, gHex, 0.08);
            setNightEmissive(matByName.mat_dormer_glass, gHex, 1.45);
        }
    });

    // ---- 1. Primary 2m Modular Pitched Roof Base (strictly flat at x = ±1.000m) ----
    const baseRoofGroup = makeGroup('base_roof_module');
    animGroup.add(baseRoofGroup);

    const kneePlinth = markNamedPart(makeMesh(
        'roof_base_plinth',
        makeRoundedBox(L.tileW, L.baseH, L.baseD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    kneePlinth.position.set(0, L.baseH * 0.5, 0);
    baseRoofGroup.add(kneePlinth);

    const rearWallH = L.roofRearY - L.baseH;
    const rearWall = markNamedPart(makeMesh(
        'roof_rear_attic_wall',
        makeRoundedBox(L.tileW, rearWallH, 0.16, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    rearWall.position.set(0, L.baseH + rearWallH * 0.5, L.roofRearZ + 0.08);
    baseRoofGroup.add(rearWall);

    // Back-3/4 timber framing & attic inspection hatch on rear wall
    const rearPlate = makeMesh(
        'rear_top_plate',
        makeRoundedBox(L.tileW - 0.006, 0.10, 0.05, 0.008, 1, smooth),
        matWoodDark
    );
    rearPlate.position.set(0, L.roofRearY - 0.06, L.roofRearZ - 0.018);
    baseRoofGroup.add(rearPlate);

    const rearStudGeo = makeRoundedBox(0.09, rearWallH - 0.08, 0.048, 0.008, 1, smooth);
    for (const [si, sx] of [-0.88, -0.34, 0.34, 0.88].entries()) {
        const stud = makeMesh(`rear_timber_stud_${si + 1}`, rearStudGeo, matWoodDark);
        stud.position.set(sx, L.baseH + rearWallH * 0.5, L.roofRearZ - 0.016);
        baseRoofGroup.add(stud);
    }
    rearStudGeo.dispose();

    const rearHatch = makeMesh(
        'rear_attic_hatch',
        makeRecessedPanel(0.56, 0.62, 0.08, 0.05, 0.045, 0.008, { upAxis: '-z' }),
        matWoodMain
    );
    rearHatch.position.set(0, L.baseH + 0.52, L.roofRearZ - 0.012);
    baseRoofGroup.add(rearHatch);

    const rearHatchLatch = makeMesh('rear_hatch_latch', makeRoundedBox(0.045, 0.11, 0.032, 0.006, 1, 2.6), matIron);
    rearHatchLatch.position.set(0.20, L.baseH + 0.52, L.roofRearZ - 0.042);
    baseRoofGroup.add(rearHatchLatch);

    // Side structural gable cheeks under main roof (inset strictly inside x in [-0.996, +0.996])
    const sideSlopePts = [[-0.64, 0.28], [0.64, 0.28], [-0.64, 1.56]];
    const sideSlopeGeo = makeBeveledExtrude(sideSlopePts, 0.12, 0.008, { axis: 'x', cornerRadius: 0.010 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`main_roof_side_frame_${tag}`, sideSlopeGeo, matWoodDark);
        sideWall.position.set(sgn * 0.92, 0, 0);
        baseRoofGroup.add(sideWall);
    }
    sideSlopeGeo.dispose();

    // Main sloped roof deck (flat X mating faces at ±1.000m)
    const slopeMidY = (L.roofFrontY + L.roofRearY) * 0.5;
    const slopeDeck = markNamedPart(makeMesh(
        'main_roof_deck',
        makeRoundedBox(L.tileW, L.roofThick, L.roofSlopeLen, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matShingle
    ));
    slopeDeck.position.set(0, slopeMidY, 0);
    slopeDeck.rotation.x = Math.PI * 0.25;
    baseRoofGroup.add(slopeDeck);

    // Stepped shingle courses along main roof slope (inset 0.01m per side to avoid inter-tile Z-fighting)
    const courseGeo = makeRoundedBox(L.tileW - 0.02, 0.042, 0.26, 0.008, 1, 2.4);
    for (let ci = 0; ci < 5; ci++) {
        const u = 0.12 + ci * 0.19;
        const cz = L.roofFrontZ * (1 - u) + L.roofRearZ * u;
        const cy = L.roofFrontY * (1 - u) + L.roofRearY * u + 0.068;
        const course = makeMesh(`main_shingle_course_${ci + 1}`, courseGeo, ci % 2 === 0 ? matShingle : matWoodMain);
        course.position.set(0, cy, cz);
        course.rotation.x = Math.PI * 0.25 - 0.06;
        baseRoofGroup.add(course);
    }
    courseGeo.dispose();

    // Front eave fascia & rear ridge beam (flat X at ±1.000m)
    const frontFascia = markNamedPart(makeMesh(
        'main_front_fascia',
        makeRoundedBox(L.tileW, 0.16, 0.10, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    frontFascia.position.set(0, 0.22, L.roofFrontZ + 0.04);
    baseRoofGroup.add(frontFascia);

    const rearRidge = markNamedPart(makeMesh(
        'main_ridge_beam',
        makeRoundedBox(L.tileW, 0.14, 0.18, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    rearRidge.position.set(0, L.roofRearY + 0.06, L.roofRearZ);
    baseRoofGroup.add(rearRidge);

    // Asymmetric iron snow-guard bracket on left roof slope (macro asymmetry accent)
    const snowBar = makeMesh('roof_snow_guard_bar', makeRoundedBox(0.32, 0.036, 0.036, 0.006, 1, 2.6), matIron);
    snowBar.position.set(-0.77, 0.62, 0.42);
    snowBar.rotation.x = Math.PI * 0.25;
    baseRoofGroup.add(snowBar);
    for (const bx of [-0.88, -0.66]) {
        const bkt = makeMesh(`roof_snow_bracket_${bx < -0.75 ? 'l' : 'r'}`, makeRoundedBox(0.032, 0.08, 0.08, 0.005, 1, 2.6), matIron);
        bkt.position.set(bx, 0.58, 0.40);
        bkt.rotation.x = Math.PI * 0.25;
        baseRoofGroup.add(bkt);
    }

    // ---- 2. Projecting Wooden Dormer Body & Recessed Window Alcove ----
    const dormerGroup = makeGroup('dormer_structure_group');
    animGroup.add(dormerGroup);

    const dormerDepth = L.dormerFrontZ - L.dormerBackZ;
    const dormerMidZ = (L.dormerFrontZ + L.dormerBackZ) * 0.5;
    const dormerBodyH = L.dormerTopY - L.dormerBotY;
    const dormerMidY = (L.dormerTopY + L.dormerBotY) * 0.5;

    // Dormer side cheek walls (embedded deeply into main roof slope)
    const cheekW = 0.14;
    const cheekGeo = makeRoundedBox(cheekW, dormerBodyH, dormerDepth, 0.012, 2, smooth);
    const postGeo = makeRoundedBox(0.11, dormerBodyH + 0.06, 0.11, 0.012, 2, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`dormer_cheek_${tag}`, cheekGeo, matPlaster));
        cheek.position.set(sgn * (L.dormerW * 0.5 - cheekW * 0.5), dormerMidY, dormerMidZ);
        dormerGroup.add(cheek);

        const cornerPost = markNamedPart(makeMesh(`dormer_corner_post_${tag}`, postGeo, matWoodDark));
        cornerPost.position.set(sgn * (L.dormerW * 0.5 - 0.035), dormerMidY + 0.01, L.dormerFrontZ - 0.02);
        dormerGroup.add(cornerPost);

        // Cheek horizontal timber siding boards
        for (let bi = 0; bi < 3; bi++) {
            const b = makeMesh(`dormer_cheek_batten_${tag}_${bi + 1}`, makeRoundedBox(0.03, 0.065, dormerDepth - 0.06, 0.006, 1, 2.5), matWoodMain);
            b.position.set(sgn * (L.dormerW * 0.5 + 0.008), L.dormerBotY + 0.22 + bi * 0.34, dormerMidZ);
            dormerGroup.add(b);
        }
    }
    cheekGeo.dispose();
    postGeo.dispose();

    // Front apron wall below window & lintel beam above window
    const apronH = L.winBotY - L.dormerBotY + 0.04;
    const frontApron = makeMesh('dormer_front_apron', makeRoundedBox(L.dormerW - 0.10, apronH, 0.22, 0.012, 1, smooth), matWoodMain);
    frontApron.position.set(0, L.dormerBotY + apronH * 0.5, L.dormerFrontZ - 0.08);
    dormerGroup.add(frontApron);

    const lintelBeam = markNamedPart(makeMesh('dormer_window_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.dormerW + 0.06, 0.12, 0.16, 0.012, 2, smooth)), matWoodDark));
    lintelBeam.position.set(0, L.dormerTopY - 0.02, L.dormerFrontZ - 0.01);
    dormerGroup.add(lintelBeam);

    // Genuine recessed window alcove (recessDepth = 0.20m, aoOccluder = false)
    const winCenterY = L.winBotY + L.winH * 0.5;
    const windowAlcove = markNamedPart(makeMesh(
        'dormer_window_alcove',
        makeRecessedPanel(L.winW + 0.12, L.winH + 0.08, 0.26, 0.065, 0.20, 0.012, { upAxis: '+z' }),
        matWoodDark
    ));
    windowAlcove.position.set(0, winCenterY, L.dormerFrontZ - 0.11);
    windowAlcove.userData.aoOccluder = false;
    dormerGroup.add(windowAlcove);

    // Backlit glass pane seated inside the recessed alcove
    const windowPane = markNamedPart(makeMesh(
        'dormer_window_pane',
        makeRoundedBox(L.winW - 0.02, L.winH - 0.04, 0.036, 0.004, 1, 2.4),
        matWindowGlow
    ));
    windowPane.position.set(0, winCenterY, L.dormerFrontZ - 0.155);
    dormerGroup.add(windowPane);

    mountSurfaceDecal('dormer_leaded_glass_decal', windowPane, leadedDecalMat, [L.winW - 0.04, L.winH - 0.06], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: dormerGroup
    });

    // Stepped wooden cross-mullions in front of glass (clear Z separation >= 0.02m)
    const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.042, L.winH - 0.03, 0.036, 0.006, 1, 2.5), matWoodMain);
    mullionV.position.set(0, winCenterY, L.dormerFrontZ - 0.112);
    const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(L.winW - 0.03, 0.042, 0.032, 0.006, 1, 2.5), matWoodMain);
    mullionH.position.set(0, winCenterY + 0.06, L.dormerFrontZ - 0.108);
    dormerGroup.add(mullionV, mullionH);

    // Chunky protruding window sill
    const windowSill = markNamedPart(makeMesh(
        'dormer_window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.20, 0.072, 0.20, 0.012, 2, smooth)),
        matWoodDark
    ));
    windowSill.position.set(0, L.sillTopY - 0.036, L.dormerFrontZ + 0.025);
    dormerGroup.add(windowSill);

    // ---- 3. Triangular Wooden Gable Tympanum & Pitched Dormer Roof ----
    const gablePts = [
        [-L.dormerW * 0.5, 0],
        [L.dormerW * 0.5, 0],
        [0, L.gablePitch]
    ];
    const gableWallGeo = makeBeveledExtrude(gablePts, dormerDepth + 0.10, 0.012, { axis: 'z', cornerRadius: 0.012 });
    const gableWall = markNamedPart(makeMesh('dormer_gable_tympanum', gableWallGeo, matWoodMain));
    gableWall.position.set(0, L.dormerTopY, dormerMidZ - 0.05);
    dormerGroup.add(gableWall);
    gableWallGeo.dispose();

    // Horizontal gable clapboard battens (front face relief)
    const battenLevels = [0.18, 0.38, 0.58];
    for (let gi = 0; gi < battenLevels.length; gi++) {
        const frac = battenLevels[gi];
        const bw = L.dormerW * (1 - frac) - 0.08;
        if (bw > 0.18) {
            const gBatten = makeMesh(`gable_clapboard_${gi + 1}`, makeRoundedBox(bw, 0.048, 0.034, 0.006, 1, 2.5), matWoodDark);
            gBatten.position.set(0, L.dormerTopY + L.gablePitch * frac, L.dormerFrontZ + 0.012);
            dormerGroup.add(gBatten);
        }
    }

    // Dormer pitched roof slabs (left & right slopes meeting at ridge, embedded into main roof)
    const halfSpanX = L.dormerW * 0.5 + L.eaveOverhangX;
    const slopeRiseY = L.gablePitch * (halfSpanX / (L.dormerW * 0.5));
    const dormerSlopeLen = Math.hypot(halfSpanX, slopeRiseY);
    const dormerSlopeAng = Math.atan2(slopeRiseY, halfSpanX);
    const dormerRoofDepth = dormerDepth + L.eaveOverhangZ + 0.24;
    const dormerRoofMidZ = L.dormerFrontZ + L.eaveOverhangZ - dormerRoofDepth * 0.5;

    const dormerSlabGeo = makeRoundedBox(dormerSlopeLen + 0.04, 0.11, dormerRoofDepth, 0.012, 2, smooth);
    const shingleTrimGeo = makeRoundedBox(dormerSlopeLen - 0.04, 0.036, dormerRoofDepth - 0.04, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rxMid = sgn * (halfSpanX * 0.5);
        const ryMid = L.gableApexY + 0.045 - slopeRiseY * 0.5;
        const slab = markNamedPart(makeMesh(`dormer_roof_slope_${tag}`, dormerSlabGeo, matShingle));
        slab.position.set(rxMid, ryMid, dormerRoofMidZ);
        slab.rotation.z = -sgn * dormerSlopeAng;
        dormerGroup.add(slab);

        const capLayer = makeMesh(`dormer_roof_shingle_layer_${tag}`, shingleTrimGeo, matWoodMain);
        capLayer.position.set(rxMid + sgn * 0.025, ryMid + 0.058, dormerRoofMidZ + 0.01);
        capLayer.rotation.z = -sgn * dormerSlopeAng;
        dormerGroup.add(capLayer);

        // Exposed rafter tails along front & side eaves
        for (let ri = 0; ri < 2; ri++) {
            const rTail = makeMesh(`dormer_rafter_tail_${tag}_${ri + 1}`, makeRoundedBox(0.14, 0.065, 0.07, 0.008, 1, 2.5), matWoodDark);
            rTail.position.set(sgn * (L.dormerW * 0.5 + 0.07), L.dormerTopY - 0.05, L.dormerFrontZ - 0.06 - ri * 0.34);
            rTail.rotation.z = -sgn * dormerSlopeAng;
            dormerGroup.add(rTail);
        }
    }
    dormerSlabGeo.dispose();
    shingleTrimGeo.dispose();

    // Dormer ridge cap beam
    const dormerRidge = markNamedPart(makeMesh(
        'dormer_ridge_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.11, dormerRoofDepth + 0.04, 0.016, 2, smooth)),
        matWoodDark
    ));
    dormerRidge.position.set(0, L.gableApexY + 0.085, dormerRoofMidZ + 0.01);
    dormerGroup.add(dormerRidge);

    // ---- 4. Conditional Ornate Timber Trim, King-Post Truss & Carved Finial ----
    if (hasTimberTrim) {
        const bargeLen = dormerSlopeLen + 0.06;
        const bargeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bargeLen, 0.13, 0.056, 0.010, 2, smooth));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const barge = markNamedPart(makeMesh(`dormer_bargeboard_${tag}`, bargeGeo, matWoodDark));
            barge.position.set(sgn * (halfSpanX * 0.5), L.gableApexY + 0.02 - slopeRiseY * 0.5, L.dormerFrontZ + L.eaveOverhangZ - 0.02);
            barge.rotation.z = -sgn * dormerSlopeAng;
            dormerGroup.add(barge);

            // Eave knee-brace corbel under lintel
            const corbel = makeMesh(`dormer_eave_corbel_${tag}`, makeRoundedBox(0.08, 0.18, 0.14, 0.010, 1, 2.5), matWoodDark);
            corbel.position.set(sgn * (L.dormerW * 0.5 + 0.02), L.dormerTopY - 0.14, L.dormerFrontZ + 0.04);
            corbel.rotation.x = -0.35;
            dormerGroup.add(corbel);
        }
        bargeGeo.dispose();

        // King-post truss & collar beam inside front gable overhang
        const kingPost = markNamedPart(makeMesh('gable_king_post', makeRoundedBox(0.085, L.gablePitch * 0.78, 0.064, 0.008, 1, smooth), matWoodDark));
        kingPost.position.set(0, L.dormerTopY + L.gablePitch * 0.44, L.dormerFrontZ + 0.075);
        dormerGroup.add(kingPost);

        const collarBeam = makeMesh('gable_collar_beam', makeRoundedBox(L.dormerW * 0.62, 0.072, 0.056, 0.008, 1, smooth), matWoodDark);
        collarBeam.position.set(0, L.dormerTopY + L.gablePitch * 0.30, L.dormerFrontZ + 0.075);
        dormerGroup.add(collarBeam);

        // Turned wooden apex finial (watertight lathe with [0, y0] and [0, y1] endpoints)
        const finialGeo = makeLatheProfile([
            [0.0, 0.0], [0.055, 0.0], [0.055, 0.05], [0.032, 0.08],
            [0.062, 0.15], [0.048, 0.21], [0.018, 0.27], [0.0, 0.30]
        ], 12, null, 45);
        const finial = markNamedPart(makeMesh('dormer_apex_finial', finialGeo, matWoodDark));
        finial.position.set(0, L.gableApexY + 0.04, L.dormerFrontZ + L.eaveOverhangZ - 0.02);
        dormerGroup.add(finial);
        finialGeo.dispose();
    }

    // ---- 5. Hinged Wooden Shutters (hinge_mechanism: door_l_pivot & door_r_pivot) ----
    const leafW = L.winW * 0.5 - 0.012;
    const leafH = L.winH - 0.02;
    const leafThick = 0.046;
    const swingRad = openAmount * 2.15;

    const shutterPanelGeo = makeRoundedBox(leafW, leafH, leafThick, 0.008, 2, smooth);
    const shutterBattenGeo = makeRoundedBox(leafW - 0.04, 0.058, leafThick + 0.020, 0.006, 1, 2.5);
    const shutterStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.68, 0.036, leafThick + 0.026, 0.005, 1, 2.7));
    const shutterPinGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.085, 8);

    for (const sgn of [-1, 1]) {
        const isLeft = sgn < 0;
        const tag = isLeft ? 'l' : 'r';
        const pivotX = sgn * (L.winW * 0.5 + 0.01);
        const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
        const limitsY = isLeft ? [-135, 0] : [0, 135];
        const openRotY = isLeft ? -swingRad : swingRad;

        const shutterPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, L.winBotY + 0.01, L.dormerFrontZ + 0.036], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const shutterOff = makeOffsetGroup(shutterPivot, `shutter_${tag}_open_offset`, { rot: [0, openRotY, 0] });

        const leafCenterX = -sgn * (leafW * 0.5 + 0.006);
        const panel = markNamedPart(makeMesh(`shutter_leaf_${tag}`, shutterPanelGeo, matWoodMain));
        panel.position.set(leafCenterX, leafH * 0.5, 0);
        shutterOff.add(panel);

        for (const [bi, by] of [[1, leafH * 0.22], [2, leafH * 0.78]]) {
            const batten = makeMesh(`shutter_batten_${tag}_${bi}`, shutterBattenGeo, matWoodDark);
            batten.position.set(leafCenterX, by, 0);
            shutterOff.add(batten);

            const strap = makeMesh(`shutter_iron_strap_${tag}_${bi}`, shutterStrapGeo, matIron);
            strap.position.set(-sgn * (leafW * 0.36), by, 0);
            shutterOff.add(strap);

            const pin = makeMesh(`shutter_hinge_pin_${tag}_${bi}`, shutterPinGeo, matIron);
            pin.position.set(0, by, 0.012);
            shutterOff.add(pin);
        }
    }
    shutterPanelGeo.dispose();
    shutterBattenGeo.dispose();
    shutterStrapGeo.dispose();
    shutterPinGeo.dispose();

    // ---- 6. Conditional Wooden Sill Flowerbox (strictly below shutter swing arc) ----
    if (hasFlowerBox) {
        const boxGroup = makeGroup('dormer_flowerbox_group');
        dormerGroup.add(boxGroup);

        const boxY = L.sillTopY - 0.165;
        const boxZ = L.dormerFrontZ + 0.115;
        const planter = markNamedPart(makeMesh(
            'flowerbox_trough',
            makeRoundedBox(L.winW + 0.08, 0.16, 0.18, 0.012, { segments: 2, smoothness: smooth, taper: 1.12 }),
            matWoodMain
        ));
        planter.position.set(0, boxY, boxZ);
        boxGroup.add(planter);

        const rim = makeMesh('flowerbox_rim', makeRoundedBox(L.winW + 0.12, 0.036, 0.21, 0.008, 1, smooth), matWoodDark);
        rim.position.set(0, boxY + 0.082, boxZ);
        boxGroup.add(rim);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const corbel = makeMesh(`flowerbox_bracket_${tag}`, makeRoundedBox(0.056, 0.14, 0.16, 0.008, 1, 2.5), matIron);
            corbel.position.set(sgn * (L.winW * 0.34), boxY - 0.09, boxZ - 0.04);
            boxGroup.add(corbel);
        }

        const foliageGeo = makeSmoothBlob(0.085, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 11 });
        const blossomGeo = makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, seed: 29 });
        const bushXs = [-0.28, -0.14, 0.0, 0.14, 0.28];
        for (let fi = 0; fi < bushXs.length; fi++) {
            const bush = makeMesh(`flowerbox_foliage_${fi + 1}`, foliageGeo, matFoliage);
            bush.position.set(bushXs[fi], boxY + 0.115 + (rand() - 0.5) * 0.018, boxZ + (rand() - 0.5) * 0.03);
            bush.rotation.y = rand() * Math.PI;
            boxGroup.add(bush);

            const flower = makeMesh(`flowerbox_blossom_${fi + 1}`, blossomGeo, matBlossom);
            flower.position.set(bushXs[fi] + (rand() - 0.5) * 0.04, boxY + 0.162, boxZ + 0.025 + (rand() - 0.5) * 0.02);
            boxGroup.add(flower);
        }
        foliageGeo.dispose();
        blossomGeo.dispose();
    }

    // ---- 7. Standard Modular Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.sillTopY, L.dormerFrontZ + 0.09], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseRoofGroup, { name: 'col_roof_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(dormerGroup, { name: 'col_dormer_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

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