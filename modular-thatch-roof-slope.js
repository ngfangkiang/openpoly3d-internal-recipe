// Asset: modular_thatch_roof_slope | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Seamless 2.000m modular cottage thatch roof slope with stepped reed courses, exposed oak rafters, sway rods, and optional dormer vent & hanging lantern.
export const meta = {
    id: 'modular_thatch_roof_slope',
    name: 'Modular Thatch Roof Slope',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'pitched_thatch'],
    sceneTags: ['modular', 'roof', 'thatch', 'cottage', 'village', 'medieval', 'wood', 'slope'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_wheat', options: ['golden_wheat', 'weathered_reed', 'mossy_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 1.4, min: 1.2, max: 1.8, step: 0.2 },
        thatchCourses: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasDormerLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Cottage Slope', values: { colorway: 'golden_wheat', accentColor: '', roofPitch: 1.4, thatchCourses: 4, hasDormerLantern: true, nightMode: false } },
        compact_min: { label: 'Low Bare Thatch', values: { colorway: 'golden_wheat', accentColor: '', roofPitch: 1.2, thatchCourses: 3, hasDormerLantern: false, nightMode: false } },
        grand_max: { label: 'Steep Reed Dormer', values: { colorway: 'weathered_reed', accentColor: '', roofPitch: 1.8, thatchCourses: 5, hasDormerLantern: true, nightMode: false } },
        night_or_state: { label: 'Warm Lantern Night', values: { colorway: 'golden_wheat', accentColor: '#FF9E2C', roofPitch: 1.6, thatchCourses: 4, hasDormerLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Village Roof', values: { colorway: 'mossy_cottage', accentColor: '#56A846', roofPitch: 1.6, thatchCourses: 5, hasDormerLantern: false, nightMode: false } }
    },
    relatedAssets: ['modular_timber_cottage_wall', 'modular_thatch_roof_corner', 'modular_stone_chimney_stack', 'village_oak_door_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
        makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_wheat', 'weathered_reed', 'mossy_cottage'], 'golden_wheat');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 1.2, 1.8, 1.4);
    const thatchCourses = clampInt(options.thatchCourses, 3, 5, 4);
    const hasDormerLantern = options.hasDormerLantern !== undefined ? Boolean(options.hasDormerLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, thatchCourses, hasDormerLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_wheat: {
            thatchMain: '#C99B52', thatchDark: '#9A7236', oak: '#8C5E35', darkWood: '#5E3D22',
            rope: '#B89B72', moss: '#4E823E', iron: '#3A414A', brass: '#D4A24C',
            glass: '#FFE6B8', glow: '#FF9E2C'
        },
        weathered_reed: {
            thatchMain: '#9E8C6E', thatchDark: '#73644D', oak: '#6E523A', darkWood: '#4A3626',
            rope: '#9B8A70', moss: '#557A4B', iron: '#363C44', brass: '#B89048',
            glass: '#F5DFBA', glow: '#FF9E2C'
        },
        mossy_cottage: {
            thatchMain: '#A68854', thatchDark: '#786239', oak: '#754F2D', darkWood: '#4D331C',
            rope: '#A28E6C', moss: '#478B40', iron: '#343B42', brass: '#C49A4B',
            glass: '#E3F2C4', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_wheat;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plateH = 0.24;
    const ridgeZ = -0.96;
    const plateZ = 0.84;
    const dzSpan = plateZ - ridgeZ;
    const dySpan = roofPitch - plateH;
    const slopeAngle = Math.atan2(dySpan, dzSpan);
    const slopeLen = Math.hypot(dzSpan, dySpan);

    const L = strictLayout({
        tileW: 2.0,
        roofPitch,
        plateH,
        plateD: 0.24,
        plateZ,
        ridgeZ,
        dzSpan,
        dySpan,
        slopeAngle,
        slopeLen,
        deckThick: 0.055,
        thatchBaseThick: 0.145,
        totalH: roofPitch + 0.34,
        thatchCourses,
        hasDormerLantern,
        mossScale: colorway === 'mossy_cottage' ? 1.28 : 0.92
    });

    const nY = Math.cos(L.slopeAngle);
    const nZ = Math.sin(L.slopeAngle);
    const evalSlopePos = (s, nOff = 0) => [
        0,
        L.roofPitch - s * L.dySpan + nOff * nY,
        L.ridgeZ + s * L.dzSpan + nOff * nZ
    ];

    const matThatchMain = makeMat('mat_thatch_main', 'primary_surface', {
        color: pal.thatchMain, roughness: 0.88, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket', aoYRange: [0, L.totalH]
    });
    const matThatchDark = makeMat('mat_thatch_dark', 'secondary_trim', {
        color: pal.thatchDark, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket', aoYRange: [0, L.totalH]
    });
    const matOak = makeMat('mat_timber_oak', 'wood_natural', {
        color: pal.oak, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matDarkWood = makeMat('mat_timber_dark', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matRope = makeMat('mat_rope_bind', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matMoss = makeMat('mat_moss_patch', 'secondary_trim', {
        color: pal.moss, roughness: 0.91, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.10,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_wheat;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thatch_main) matByName.mat_thatch_main.color.set(p.thatchMain);
        if (matByName.mat_thatch_dark) matByName.mat_thatch_dark.color.set(p.thatchDark);
        if (matByName.mat_timber_oak) matByName.mat_timber_oak.color.set(p.oak);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.darkWood);
        if (matByName.mat_rope_bind) matByName.mat_rope_bind.color.set(p.rope);
        if (matByName.mat_moss_patch) matByName.mat_moss_patch.color.set(p.moss);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // --- 1. Structural Timber Frame (2.000m Flat-X Mating Beams + Inboard Rafters) ---
    const wallPlate = markNamedPart(makeMesh(
        'beam_wall_plate',
        makeRoundedBox(L.tileW, L.plateH, L.plateD, 0.014, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] }),
        matOak
    ));
    wallPlate.position.set(0, L.plateH * 0.5, L.plateZ);
    animGroup.add(wallPlate);

    const ridgeBeam = markNamedPart(makeMesh(
        'beam_ridge_purlin',
        makeRoundedBox(L.tileW, 0.16, 0.16, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matOak
    ));
    ridgeBeam.position.set(0, L.roofPitch - 0.08, L.ridgeZ + 0.08);
    animGroup.add(ridgeBeam);

    const midPurlinPos = evalSlopePos(0.50, -0.09);
    const midPurlin = markNamedPart(makeMesh(
        'beam_mid_purlin',
        makeRoundedBox(L.tileW, 0.12, 0.12, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matDarkWood
    ));
    midPurlin.position.set(0, midPurlinPos[1], midPurlinPos[2]);
    midPurlin.rotation.x = L.slopeAngle;
    animGroup.add(midPurlin);

    // Solid watertight timber roof deck (exact 2.000m flat-X mating)
    const deckMid = evalSlopePos(0.54, L.deckThick * 0.5);
    const roofDeck = markNamedPart(makeMesh(
        'roof_under_deck',
        makeRoundedBox(L.tileW, L.deckThick, L.slopeLen * 1.09, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matDarkWood
    ));
    roofDeck.position.set(0, deckMid[1], deckMid[2]);
    roofDeck.rotation.x = L.slopeAngle;
    animGroup.add(roofDeck);

    // 4 Sloped Oak Rafters with protruding eave tails (strictly inboard of |x| <= 0.85m)
    const rafterXs = [-0.78, -0.26, 0.26, 0.78];
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.115, L.slopeLen * 1.13, 0.012, 1, 2.5));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112, 0.055, 0.14, 0.006, 1, 2.7));
    const rafterMid = evalSlopePos(0.54, -0.05);
    const strapPos = evalSlopePos(0.98, -0.06);

    for (let i = 0; i < rafterXs.length; i++) {
        const rx = rafterXs[i];
        const rafter = markNamedPart(makeMesh(`roof_rafter_${i + 1}`, rafterGeo, matOak));
        rafter.position.set(rx, rafterMid[1], rafterMid[2]);
        rafter.rotation.x = L.slopeAngle;
        animGroup.add(rafter);

        const strap = makeMesh(`rafter_iron_strap_${i + 1}`, strapGeo, matIron);
        strap.position.set(rx, strapPos[1], strapPos[2]);
        strap.rotation.x = L.slopeAngle;
        animGroup.add(strap);
    }
    rafterGeo.dispose();
    strapGeo.dispose();

    // Diagonal oak knee braces anchoring outer rafters to wall plate
    for (const [idx, rx] of [-0.78, 0.78].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const pMid = evalSlopePos(0.76, -0.06);
        makeStrutBetween(
            `timber_knee_brace_${tag}`,
            [rx, L.plateH * 0.55, L.plateZ - 0.04],
            [rx, pMid[1], pMid[2]],
            [0.036, 0.032], matOak, { embed: 0.018, radialSeg: 8, parent: animGroup }
        );
    }

    // --- 2. Layered Stepped Thatch Courses (2.000m Seamless Flat-X Mating) ---
    const sStart = 0.02;
    const sEnd = 1.11;
    const sTotal = sEnd - sStart;
    const courseStepS = sTotal / L.thatchCourses;
    const courseLen = (L.slopeLen * courseStepS) * 1.24;

    for (let c = 0; c < L.thatchCourses; c++) {
        const sCenter = sEnd - (c + 0.5) * courseStepS;
        const nStep = L.deckThick + L.thatchBaseThick * 0.48 + c * 0.015;
        const cPos = evalSlopePos(sCenter, nStep);
        const courseMat = c % 2 === 0 ? matThatchMain : matThatchDark;
        const courseThick = L.thatchBaseThick - c * 0.005;

        const courseMesh = markNamedPart(makeMesh(
            `thatch_course_${c + 1}`,
            makeRoundedBox(L.tileW, courseThick, courseLen, 0.046, { segments: 2, smoothness: 2.30, flatAxes: ['x'] }),
            courseMat
        ));
        courseMesh.position.set(0, cPos[1], cPos[2]);
        courseMesh.rotation.x = L.slopeAngle + 0.045;
        animGroup.add(courseMesh);

        // Horizontal hazel sway rod + hemp rope knots pinning every upper course
        if (c > 0 && c < L.thatchCourses) {
            const rodPos = evalSlopePos(sCenter + courseStepS * 0.24, nStep + courseThick * 0.46);
            const swayRod = makeMesh(
                `thatch_sway_rod_${c}`,
                makeRoundedBox(L.tileW, 0.032, 0.034, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
                matDarkWood
            );
            swayRod.position.set(0, rodPos[1], rodPos[2]);
            swayRod.rotation.x = L.slopeAngle;
            animGroup.add(swayRod);

            const knotGeo = makeRoundedBox(0.044, 0.046, 0.048, 0.014, 1, 2.3);
            for (const [ki, kx] of [-0.62, 0.0, 0.62].entries()) {
                const knot = makeMesh(`sway_rope_knot_${c}_${ki + 1}`, knotGeo, matRope);
                knot.position.set(kx, rodPos[1] + 0.004, rodPos[2] + 0.003);
                knot.rotation.set(L.slopeAngle, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.10);
                animGroup.add(knot);
            }
            knotGeo.dispose();
        }
    }

    // Thick Rolled Thatch Ridge Bolster + Hazel Ledger Pole + Cross-Spurs
    const ridgeCapPos = evalSlopePos(0.01, L.deckThick + L.thatchBaseThick + 0.025);
    const ridgeCap = markNamedPart(makeMesh(
        'thatch_ridge_cap',
        makeRoundedBox(L.tileW, 0.165, 0.24, 0.068, { segments: 2, smoothness: 2.25, flatAxes: ['x'] }),
        matThatchDark
    ));
    ridgeCap.position.set(0, ridgeCapPos[1], ridgeCapPos[2] + 0.04);
    ridgeCap.rotation.x = L.slopeAngle * 0.35;
    animGroup.add(ridgeCap);

    const ledgerPole = markNamedPart(makeMesh(
        'ridge_ledger_pole',
        makeRoundedBox(L.tileW, 0.046, 0.048, 0.016, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matOak
    ));
    ledgerPole.position.set(0, ridgeCapPos[1] + 0.088, ridgeCapPos[2] + 0.04);
    animGroup.add(ledgerPole);

    const spurGeo = makeRoundedBox(0.036, 0.18, 0.036, 0.010, 1, 2.4);
    for (const [si, sx] of [-0.72, -0.24, 0.24, 0.72].entries()) {
        const spur = makeMesh(`ridge_cross_spur_${si + 1}`, spurGeo, matDarkWood);
        spur.position.set(sx, ridgeCapPos[1] + 0.072, ridgeCapPos[2] + 0.045);
        spur.rotation.set(0.28, 0, (si % 2 === 0 ? 1 : -1) * 0.22);
        animGroup.add(spur);
    }
    spurGeo.dispose();

    // --- 3. Tertiary Organic Thatch Tufts & Moss Cushions (Strictly Inboard |x| <= 0.86m) ---
    const tuftPositions = [-0.82, -0.54, -0.26, 0.02, 0.30, 0.56, 0.80];
    for (let i = 0; i < tuftPositions.length; i++) {
        const tx = tuftPositions[i];
        const tPos = evalSlopePos(1.09, L.deckThick + 0.065 + (i % 2) * 0.012);
        const tuftGeo = makeSmoothBlob(0.068, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8,
            scaleX: 1.55, scaleY: 0.72, scaleZ: 1.35, seed: 31 + i * 7
        });
        const tuft = makeMesh(`thatch_eave_tuft_${i + 1}`, tuftGeo, i % 2 === 0 ? matThatchMain : matThatchDark);
        tuft.position.set(tx, tPos[1], tPos[2]);
        tuft.rotation.set(L.slopeAngle + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.08);
        animGroup.add(tuft);
        tuftGeo.dispose();
    }

    const mossSpecs = [
        [-0.64, 0.28, 0.082],
        [0.48, 0.36, 0.076],
        [-0.36, 0.76, 0.070],
        [0.72, 0.84, 0.066]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, ms, mr] = mossSpecs[i];
        const mPos = evalSlopePos(ms, L.deckThick + L.thatchBaseThick + 0.012);
        const mossGeo = makeSmoothBlob(mr * L.mossScale, {
            wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.1,
            scaleX: 1.45, scaleY: 0.42, scaleZ: 1.15, seed: 89 + i * 13
        });
        const moss = makeMesh(`thatch_moss_patch_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx, mPos[1], mPos[2]);
        moss.rotation.set(L.slopeAngle, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.12);
        animGroup.add(moss);
        mossGeo.dispose();
    }

    // --- 4. Optional Timber Gable Dormer Vent & Hanging Eave Lantern ---
    if (L.hasDormerLantern) {
        const dPos = evalSlopePos(0.52, L.deckThick + L.thatchBaseThick * 0.62);
        const dormerW = 0.56;
        const dormerH = 0.38;
        const dormerD = 0.48;

        const dormerBody = markNamedPart(makeMesh(
            'dormer_vent_housing',
            makeRecessedPanel(dormerW, dormerH, dormerD, 0.055, 0.10, 0.012, { face: '+z' }),
            matOak
        ));
        dormerBody.position.set(0, dPos[1] + 0.06, dPos[2] - 0.04);
        animGroup.add(dormerBody);

        // Louvered wooden slats recessed inside dormer opening
        const louverGeo = makeRoundedBox(dormerW - 0.13, 0.024, 0.036, 0.004, 1, 2.5);
        for (let lv = 0; lv < 3; lv++) {
            const louver = makeMesh(`dormer_louver_${lv + 1}`, louverGeo, matDarkWood);
            louver.position.set(0, dPos[1] - 0.01 + lv * 0.072, dPos[2] + dormerD * 0.5 - 0.09);
            louver.rotation.x = 0.42;
            animGroup.add(louver);
        }
        louverGeo.dispose();

        // Pitched timber & thatch mini-gable hood over dormer
        const gablePts = [[-0.36, 0.0], [0.0, 0.24], [0.36, 0.0], [0.30, -0.05], [0.0, 0.15], [-0.30, -0.05]];
        const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, dormerD + 0.12, 0.014, { axis: 'z', cornerRadius: 0.010 }));
        const dormerHood = markNamedPart(makeMesh('dormer_gable_hood', gableGeo, matThatchDark));
        dormerHood.position.set(0, dPos[1] + dormerH * 0.5 + 0.04, dPos[2] - 0.04);
        animGroup.add(dormerHood);
        gableGeo.dispose();

        // Carved guild-mark fascia board + 256px canvas decal
        const fasciaBoard = makeMesh('dormer_fascia_plaque', makeRoundedBox(0.30, 0.078, 0.028, 0.006, 1, 2.6), matDarkWood);
        fasciaBoard.position.set(0, dPos[1] + dormerH * 0.5 + 0.09, dPos[2] + dormerD * 0.5 + 0.02);
        animGroup.add(fasciaBoard);

        const crestDecalMat = makeCanvasDecal('mat_dormer_crest_decal', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = 6;
            ctx.strokeRect(10, 10, w - 20, h - 20);
            ctx.fillStyle = '#F5DFBA';
            ctx.font = 'bold 34px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('OAK RIDGE', w * 0.5, h * 0.52, w - 36);
        }, { width: 256, height: 64, roughness: 0.65, metalness: 0.08 });
        mountSurfaceDecal('dormer_crest_decal', fasciaBoard, crestDecalMat, [0.26, 0.062], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Asymmetric Hanging Eave Lantern suspended from right-front rafter tail
        const lx = 0.58;
        const eaveAnchor = evalSlopePos(1.04, -0.06);
        const hookTip = [lx, eaveAnchor[1] - 0.08, eaveAnchor[2] + 0.14];
        makeStrutBetween('lantern_iron_bracket', [lx, eaveAnchor[1] + 0.01, eaveAnchor[2] - 0.05], hookTip, [0.014, 0.012], matIron, { embed: 0.014, radialSeg: 6, parent: animGroup });
        makeStrutBetween('lantern_chain_rod', hookTip, [lx, hookTip[1] - 0.07, hookTip[2]], [0.009, 0.009], matIron, { embed: 0.010, radialSeg: 6, parent: animGroup });

        const lanCenterY = Math.max(0.16, hookTip[1] - 0.16);
        const lanCapGeo = makeLatheProfile([[0, 0.075], [0.032, 0.065], [0.082, 0.015], [0.085, 0.0], [0, 0.0]], 10);
        const lanCap = markNamedPart(makeMesh('eave_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lx, lanCenterY + 0.068, hookTip[2]);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanBase = makeMesh('eave_lantern_base', makeRoundedBox(0.125, 0.032, 0.125, 0.008, 1, 2.5), matIron);
        lanBase.position.set(lx, lanCenterY - 0.082, hookTip[2]);
        animGroup.add(lanBase);

        const lanGlass = markNamedPart(makeMesh('eave_lantern_glass', makeRoundedBox(0.108, 0.135, 0.108, 0.012, 1, 2.4), matGlass, false));
        lanGlass.position.set(lx, lanCenterY, hookTip[2]);
        animGroup.add(lanGlass);

        const lanCore = markNamedPart(makeMesh('eave_lantern_core', makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.35 }), matGlow, false));
        lanCore.position.set(lx, lanCenterY - 0.01, hookTip[2]);
        animGroup.add(lanCore);
    }

    // --- 5. Standard Modular 2m Sockets & Analytical OBB Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('roof_mount', animGroup, [0, ridgeCapPos[1] + 0.12, ridgeCapPos[2] + 0.04], [0, 0, 0], { accepts: ['prop_small'] });

    const slopeColCenter = evalSlopePos(0.55, L.deckThick + L.thatchBaseThick * 0.45);
    addCollider({
        name: 'col_thatch_slope_obb',
        type: 'box',
        parentNode: animGroup,
        center: [0, slopeColCenter[1], slopeColCenter[2]],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [1.0, 0.14, L.slopeLen * 0.56],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_wall_plate_beam',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plateH * 0.5, L.plateZ],
        halfExtents: [1.0, L.plateH * 0.5, L.plateD * 0.5],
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