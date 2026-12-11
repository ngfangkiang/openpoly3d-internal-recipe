// Asset: modular_wooden_cabin_stairs | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_wooden_cabin_stairs',
    name: 'Modular Wooden Cabin Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'climbable_stairs', 'cabin_interior'],
    sceneTags: ['cabin', 'wood', 'stairs', 'modular', 'timber', 'cozy', 'lodge'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_cabin', options: ['pine_cabin', 'aged_cedar', 'nordic_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        railStyle: { type: 'select', group: 'structure', default: 'both', options: ['both', 'left_only', 'open'] },
        hasLanternAndStorage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cozy Pine Cabin Stairs',
            values: { colorway: 'pine_cabin', accentColor: '', stairHeight: 2.0, stepCount: 8, railStyle: 'both', hasLanternAndStorage: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Timber Steps',
            values: { colorway: 'pine_cabin', accentColor: '', stairHeight: 1.6, stepCount: 6, railStyle: 'open', hasLanternAndStorage: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Cedar Lodge Flight',
            values: { colorway: 'aged_cedar', accentColor: '', stairHeight: 2.4, stepCount: 10, railStyle: 'both', hasLanternAndStorage: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Cabin Night',
            values: { colorway: 'aged_cedar', accentColor: '#FF9E2C', stairHeight: 2.0, stepCount: 8, railStyle: 'left_only', hasLanternAndStorage: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Single-Rail Flight',
            values: { colorway: 'nordic_birch', accentColor: '#3B8C5A', stairHeight: 2.2, stepCount: 8, railStyle: 'left_only', hasLanternAndStorage: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_wooden_cabin_wall',
        'modular_wooden_cabin_balcony',
        'modular_wooden_cabin_doorway',
        'cozy_cabin_hearth_fireplace'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_cabin', 'aged_cedar', 'nordic_birch'], 'pine_cabin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.6, 2.4, 2.0);
    const stepCount = clampInt(options.stepCount, 6, 10, 8);
    const railStyle = pick(options.railStyle, ['both', 'left_only', 'open'], 'both');
    const hasLanternAndStorage = options.hasLanternAndStorage !== undefined ? Boolean(options.hasLanternAndStorage) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, railStyle, hasLanternAndStorage, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pine_cabin: {
            wood: '#A67242', darkWood: '#6B4424', stone: '#7C828B',
            runner: '#A8383B', runnerTrim: '#E2C285', iron: '#353B44', brass: '#D4A24C', flame: '#FF9E2C'
        },
        aged_cedar: {
            wood: '#8A5432', darkWood: '#52301B', stone: '#6B7078',
            runner: '#3B6E52', runnerTrim: '#D8B979', iron: '#2D323A', brass: '#C8923E', flame: '#FF9E2C'
        },
        nordic_birch: {
            wood: '#C8A87E', darkWood: '#7D6044', stone: '#8B929B',
            runner: '#385C8A', runnerTrim: '#EFE4D0', iron: '#3E4550', brass: '#D8B15C', flame: '#FFD07A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pine_cabin;
    const accentHex = resolveHex(accentColor, pal.flame);
    const runnerHex = accentColor ? resolveHex(accentColor, pal.runner) : pal.runner;

    const landingD = 0.46;
    const runD = 2.0 - landingD;
    const climbingSteps = stepCount - 1;
    const rise = stairHeight / stepCount;
    const runPerStep = runD / climbingSteps;
    const slopePitchRad = Math.atan2(stairHeight - rise, runD);
    const rampHypot = Math.hypot(stairHeight - rise, runD);

    const L = strictLayout({
        totalW: 2.0,
        totalD: 2.0,
        stairH: stairHeight,
        stepCount,
        climbingSteps,
        landingD,
        runD,
        rise,
        runPerStep,
        treadThick: 0.056,
        riserThick: 0.032,
        nosingZ: 0.024,
        matingRailW: 0.072,
        matingRailH: 0.13,
        stringerThick: 0.095,
        stringerX: 0.915,
        innerW: 1.74,
        railX: 0.875,
        newelW: 0.125,
        railH: 0.86,
        slopePitchRad,
        rampHypot,
        rBaluster: 0.022,
        rRod: 0.011,
        rBolt: 0.014,
        rLog: 0.056,
        rLantern: 0.088
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matWood = makeMat('mat_cabin_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, aoYRange: [0, L.stairH + L.railH]
    });
    const matDarkWood = makeMat('mat_cabin_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03, aoYRange: [0, L.stairH + L.railH]
    });
    const matStone = makeMat('mat_cabin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.stairH]
    });
    const matRunner = makeMat('mat_cabin_runner', 'cloth_accent', {
        color: runnerHex, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
    });
    const matRunnerTrim = makeMat('mat_cabin_runner_trim', 'cloth_accent', {
        color: pal.runnerTrim, roughness: 0.84, metalness: 0.02
    });
    const matIron = makeMat('mat_cabin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cabin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cabin_glass', 'glass_clear', {
        color: '#FFF2D6', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matLanternCore = makeMat('mat_cabin_lantern_core', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.04,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_cabin_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#4B2F18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8C87A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.72, h * 0.46);
        ctx.lineTo(w * 0.62, h * 0.46);
        ctx.lineTo(w * 0.78, h * 0.68);
        ctx.lineTo(w * 0.22, h * 0.68);
        ctx.lineTo(w * 0.38, h * 0.46);
        ctx.lineTo(w * 0.28, h * 0.46);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CABIN 02', w * 0.5, h * 0.88, w - 36);
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.32, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_cabin;
        const f = rHex(applied.accentColor, p.flame);
        const r = applied.accentColor ? rHex(applied.accentColor, p.runner) : p.runner;
        if (matByName.mat_cabin_timber) matByName.mat_cabin_timber.color.set(p.wood);
        if (matByName.mat_cabin_dark_wood) matByName.mat_cabin_dark_wood.color.set(p.darkWood);
        if (matByName.mat_cabin_stone) matByName.mat_cabin_stone.color.set(p.stone);
        if (matByName.mat_cabin_runner) matByName.mat_cabin_runner.color.set(r);
        if (matByName.mat_cabin_runner_trim) matByName.mat_cabin_runner_trim.color.set(p.runnerTrim);
        if (matByName.mat_cabin_iron) matByName.mat_cabin_iron.color.set(p.iron);
        if (matByName.mat_cabin_brass) matByName.mat_cabin_brass.color.set(p.brass);
        if (matByName.mat_cabin_lantern_core) {
            matByName.mat_cabin_lantern_core.color.set(f);
            setDayEmissive(matByName.mat_cabin_lantern_core, f, 0.35);
            setNightEmissive(matByName.mat_cabin_lantern_core, f, 1.75);
        }
    });

    // 1. Flush 2.000m Mating Stone Footing Rails & Rear Timber Mating Piers (flatAxes: ['x'])
    const sillGeo = makeRoundedBox(L.matingRailW, L.matingRailH, L.totalD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const rearPierGeo = makeRoundedBox(L.matingRailW, L.stairH - L.matingRailH, 0.16, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sillX = sgn * (L.totalW * 0.5 - L.matingRailW * 0.5);
        const sill = markNamedPart(makeMesh(`mating_sill_${tag}`, sillGeo, matStone));
        sill.position.set(sillX, L.matingRailH * 0.5, 0);
        animGroup.add(sill);

        const rearPier = markNamedPart(makeMesh(`mating_pier_${tag}`, rearPierGeo, matDarkWood));
        rearPier.position.set(sillX, L.matingRailH + (L.stairH - L.matingRailH) * 0.5, -L.totalD * 0.5 + 0.08);
        animGroup.add(rearPier);
    }
    sillGeo.dispose();
    rearPierGeo.dispose();

    // 2. Sculpted Sloped Outer & Center Timber Stringers (strictly inboard of x = ±0.998m)
    const strPts = [
        [0.98, 0.03],
        [0.98, L.rise * 0.92],
        [-L.totalD * 0.5 + L.landingD, L.stairH - 0.02],
        [-0.96, L.stairH - 0.02],
        [-0.96, L.stairH - 0.24],
        [-L.totalD * 0.5 + L.landingD - 0.04, L.stairH - 0.26],
        [0.64, 0.03]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(strPts, L.stringerThick, 0.012, { axis: 'x', cornerRadius: 0.014 }));
    for (const [tag, sx] of [['l', L.stringerX], ['r', -L.stringerX], ['mid', 0]]) {
        const strMesh = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matDarkWood));
        strMesh.position.set(sx, 0, 0);
        animGroup.add(strMesh);
    }
    stringerGeo.dispose();

    // 3. Treads, Bullnose Overhangs, Recessed Risers & Optional Woven Cabin Runner
    const treadW = L.innerW + 0.04;
    const riserW = L.innerW + 0.02;
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, L.treadThick, L.runPerStep + L.nosingZ, 0.012, 2, smoothVal));
    const riserGeo = makeRoundedBox(riserW, L.rise - L.treadThick + 0.018, L.riserThick, 0.006, 1, smoothVal);
    const runnerW = 0.72;
    const runnerThick = 0.012;
    const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, runnerW + 0.08, 8);
    rodGeo.rotateZ(Math.PI * 0.5);
    const rodCapGeo = new THREE.SphereGeometry(L.rRod * 1.45, 8, 6);

    for (let i = 0; i < L.climbingSteps; i++) {
        const yTop = (i + 1) * L.rise;
        const zFront = L.totalD * 0.5 - i * L.runPerStep;
        const zBack = zFront - L.runPerStep;
        const tilt = (rand() - 0.5) * 0.008;

        const tread = markNamedPart(makeMesh(`stair_tread_${i + 1}`, treadGeo, matWood));
        tread.position.set(0, yTop - L.treadThick * 0.5, (zFront + zBack) * 0.5 + L.nosingZ * 0.35);
        tread.rotation.z = tilt;
        animGroup.add(tread);

        const riser = makeMesh(`stair_riser_${i + 1}`, riserGeo, matDarkWood);
        riser.position.set(0, yTop - L.rise * 0.5 - L.treadThick * 0.35, zFront - L.riserThick * 0.5 - 0.012);
        animGroup.add(riser);

        if (hasLanternAndStorage) {
            const runTread = makeMesh(`runner_tread_${i + 1}`, makeRoundedBox(runnerW, runnerThick, L.runPerStep + 0.012, 0.004, 1, 2.2), matRunner);
            runTread.position.set(0, yTop + runnerThick * 0.45, (zFront + zBack) * 0.5 + 0.008);
            animGroup.add(runTread);

            const runEdgeL = makeMesh(`runner_trim_l_${i + 1}`, makeRoundedBox(0.045, runnerThick + 0.003, L.runPerStep + 0.010, 0.003, 1, 2.2), matRunnerTrim);
            runEdgeL.position.set(runnerW * 0.5 - 0.036, yTop + runnerThick * 0.48, (zFront + zBack) * 0.5 + 0.008);
            const runEdgeR = makeMesh(`runner_trim_r_${i + 1}`, makeRoundedBox(0.045, runnerThick + 0.003, L.runPerStep + 0.010, 0.003, 1, 2.2), matRunnerTrim);
            runEdgeR.position.set(-runnerW * 0.5 + 0.036, yTop + runnerThick * 0.48, (zFront + zBack) * 0.5 + 0.008);
            animGroup.add(runEdgeL, runEdgeR);

            const runRiser = makeMesh(`runner_riser_${i + 1}`, makeRoundedBox(runnerW, L.rise - 0.008, runnerThick, 0.003, 1, 2.2), matRunner);
            runRiser.position.set(0, yTop - L.rise * 0.5, zFront - 0.004);
            animGroup.add(runRiser);

            if (i > 0) {
                const rod = makeMesh(`stair_rod_${i + 1}`, rodGeo, matBrass);
                rod.position.set(0, yTop - L.rise + L.rRod + 0.008, zFront + 0.008);
                animGroup.add(rod);
                for (const sgn of [-1, 1]) {
                    const cap = makeMesh(`stair_rod_cap_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, rodCapGeo, matBrass);
                    cap.position.set(sgn * (runnerW * 0.5 + 0.042), yTop - L.rise + L.rRod + 0.008, zFront + 0.008);
                    animGroup.add(cap);
                }
            }
        }
    }
    treadGeo.dispose();
    riserGeo.dispose();
    rodGeo.dispose();
    rodCapGeo.dispose();

    // 4. Top Landing Deck, Top Riser & Rear Timber Under-Stair Structure (Back-3/4 Polish)
    const landingZCenter = -L.totalD * 0.5 + L.landingD * 0.5;
    const landingDeck = markNamedPart(makeMesh('top_landing_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.08, L.treadThick + 0.016, L.landingD + L.nosingZ, 0.012, 2, smoothVal)), matWood));
    landingDeck.position.set(0, L.stairH - (L.treadThick + 0.016) * 0.5, landingZCenter + L.nosingZ * 0.4);
    animGroup.add(landingDeck);

    const topRiser = makeMesh('top_landing_riser', makeRoundedBox(riserW, L.rise - L.treadThick + 0.018, L.riserThick, 0.006, 1, smoothVal), matDarkWood);
    topRiser.position.set(0, L.stairH - L.rise * 0.5 - L.treadThick * 0.35, -L.totalD * 0.5 + L.landingD - L.riserThick * 0.5 - 0.012);
    animGroup.add(topRiser);

    if (hasLanternAndStorage) {
        const landRunner = makeMesh('runner_landing', makeRoundedBox(runnerW, runnerThick, L.landingD - 0.04, 0.004, 1, 2.2), matRunner);
        landRunner.position.set(0, L.stairH + runnerThick * 0.45, landingZCenter + 0.01);
        animGroup.add(landRunner);
    }

    const rearLedger = markNamedPart(makeMesh('rear_ledger_beam', makeRoundedBox(L.innerW + 0.10, 0.14, 0.12, 0.010, 1, smoothVal), matDarkWood));
    rearLedger.position.set(0, L.stairH - 0.13, -L.totalD * 0.5 + 0.10);
    animGroup.add(rearLedger);

    const rearSill = makeMesh('rear_base_sill', makeRoundedBox(L.innerW + 0.10, L.matingRailH, 0.15, 0.010, 1, smoothVal), matStone);
    rearSill.position.set(0, L.matingRailH * 0.5, -L.totalD * 0.5 + 0.08);
    animGroup.add(rearSill);

    const postGeo = makeRoundedBox(0.11, L.stairH - 0.16, 0.11, 0.012, 1, smoothVal);
    for (const [tag, px] of [['l', 0.72], ['r', -0.72], ['mid', 0]]) {
        const pMesh = markNamedPart(makeMesh(`rear_support_post_${tag}`, postGeo, matDarkWood));
        pMesh.position.set(px, (L.stairH - 0.16) * 0.5 + 0.04, -L.totalD * 0.5 + 0.11);
        animGroup.add(pMesh);
    }
    postGeo.dispose();

    const rearWainscot = markNamedPart(makeMesh('rear_wainscot_panel', makeRecessedPanel(1.34, L.stairH * 0.46, 0.08, 0.07, 0.036, 0.008, { face: '-z' }), matWood));
    rearWainscot.position.set(0, L.stairH - L.stairH * 0.23 - 0.18, -L.totalD * 0.5 + 0.14);
    animGroup.add(rearWainscot);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_knee_brace_${tag}`, [sgn * 0.72, L.stairH - 0.58, -0.89], [sgn * 0.36, L.stairH - 0.16, -0.89], [0.038, 0.038], matDarkWood, { embed: 0.02, parent: animGroup });
        makeStrutBetween(`side_diag_brace_${tag}`, [sgn * 0.85, 0.14, -0.86], [sgn * 0.85, L.stairH * 0.52, -0.34], [0.036, 0.036], matDarkWood, { embed: 0.02, parent: animGroup });
    }

    // Forged Iron Structural Corner Brackets & Bolts
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045, 0.13, 0.13, 0.006, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bFront = makeMesh(`iron_bracket_front_${tag}`, bracketGeo, matIron);
        bFront.position.set(sgn * (L.stringerX + 0.032), 0.16, 0.82);
        const bRear = makeMesh(`iron_bracket_rear_${tag}`, bracketGeo, matIron);
        bRear.position.set(sgn * (L.stringerX + 0.032), L.stairH - 0.18, -0.68);
        const boltF = makeMesh(`iron_bolt_front_${tag}`, boltGeo, matBrass);
        boltF.position.set(sgn * (L.stringerX + 0.052), 0.16, 0.82);
        const boltR = makeMesh(`iron_bolt_rear_${tag}`, boltGeo, matBrass);
        boltR.position.set(sgn * (L.stringerX + 0.052), L.stairH - 0.18, -0.68);
        animGroup.add(bFront, bRear, boltF, boltR);
    }
    bracketGeo.dispose();
    boltGeo.dispose();

    // 5. Optional Under-Stair Firewood Cubby (Back-3/4 Focal Detail)
    if (hasLanternAndStorage) {
        const shelfH = 0.20;
        const shelfMesh = markNamedPart(makeMesh('cubby_log_shelf', makeRoundedBox(1.36, 0.048, 0.44, 0.008, 1, smoothVal), matWood));
        shelfMesh.position.set(0, shelfH, -0.66);
        animGroup.add(shelfMesh);

        const logGeo = makeFaceted(makeLatheProfile([
            [0, -0.22], [L.rLog * 0.92, -0.22], [L.rLog, -0.16], [L.rLog * 0.96, 0.0],
            [L.rLog * 1.02, 0.16], [L.rLog * 0.90, 0.22], [0, 0.22]
        ], 7));
        logGeo.rotateX(Math.PI * 0.5);
        const logRows = [
            [-0.48, 0], [-0.34, 0], [-0.20, 0], [0.20, 0], [0.34, 0], [0.48, 0],
            [-0.41, 1], [-0.27, 1], [0.27, 1], [0.41, 1], [-0.34, 2], [0.34, 2]
        ];
        for (let k = 0; k < logRows.length; k++) {
            const [lx, row] = logRows[k];
            const ly = shelfH + 0.024 + L.rLog * 0.92 + row * L.rLog * 1.65;
            const logMesh = makeMesh(`firewood_log_${k + 1}`, logGeo, k % 3 === 0 ? matWood : matDarkWood);
            logMesh.position.set(lx, ly, -0.66 + (rand() - 0.5) * 0.03);
            logMesh.rotation.y = (rand() - 0.5) * 0.08;
            logMesh.rotation.z = rand() * Math.PI;
            animGroup.add(logMesh);
        }
        logGeo.dispose();
    }

    // 6. Sculpted Cabin Balustrade, Turned Balusters & Handrails
    const activeSides = railStyle === 'both' ? [1, -1] : (railStyle === 'left_only' ? [1] : []);
    const balusterGeo = makeLatheProfile([
        [0, 0], [L.rBaluster * 1.15, 0], [L.rBaluster * 1.15, 0.08],
        [L.rBaluster * 0.72, 0.18], [L.rBaluster * 1.05, 0.40],
        [L.rBaluster * 0.68, 0.64], [L.rBaluster * 1.12, 0.78], [0, 0.78]
    ], 10);
    const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.075, -0.075], [0.075, -0.075], [0.075, 0.075], [-0.075, 0.075]
    ], 0.042, 0.012, { axis: 'y', cornerRadius: 0.014 }));
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.048, 0], [0.056, 0.036], [0.034, 0.068], [0, 0.086]
    ], 8));

    let heroNewelFrontL = null;
    for (const sgn of activeSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railX;

        const botNewelH = L.rise + L.railH + 0.06;
        const botNewelZ = 0.86;
        const botNewel = markNamedPart(makeMesh(`newel_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, botNewelH, L.newelW, 0.014, 2, smoothVal)), matDarkWood));
        botNewel.position.set(rx, botNewelH * 0.5, botNewelZ);
        animGroup.add(botNewel);
        if (sgn > 0) heroNewelFrontL = botNewel;

        const botCap = makeMesh(`newel_cap_front_${tag}`, capGeo, matWood);
        botCap.position.set(rx, botNewelH + 0.015, botNewelZ);
        const botFinial = makeMesh(`newel_finial_front_${tag}`, finialGeo, matBrass);
        botFinial.position.set(rx, botNewelH + 0.042, botNewelZ);
        animGroup.add(botCap, botFinial);

        const topNewelZ = -L.totalD * 0.5 + L.landingD + 0.02;
        const topNewelBaseY = L.stairH - 0.14;
        const topNewelH = L.railH + 0.18;
        const topNewel = markNamedPart(makeMesh(`newel_top_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, topNewelH, L.newelW, 0.014, 2, smoothVal)), matDarkWood));
        topNewel.position.set(rx, topNewelBaseY + topNewelH * 0.5, topNewelZ);
        animGroup.add(topNewel);

        const topCap = makeMesh(`newel_cap_top_${tag}`, capGeo, matWood);
        topCap.position.set(rx, topNewelBaseY + topNewelH + 0.015, topNewelZ);
        const topFinial = makeMesh(`newel_finial_top_${tag}`, finialGeo, matBrass);
        topFinial.position.set(rx, topNewelBaseY + topNewelH + 0.042, topNewelZ);
        animGroup.add(topCap, topFinial);

        const rearNewelZ = -0.90;
        const rearNewel = makeMesh(`newel_rear_${tag}`, makeRoundedBox(L.newelW * 0.88, topNewelH - 0.04, L.newelW * 0.88, 0.012, 1, smoothVal), matDarkWood);
        rearNewel.position.set(rx, topNewelBaseY + (topNewelH - 0.04) * 0.5, rearNewelZ);
        const rearCap = makeMesh(`newel_cap_rear_${tag}`, capGeo, matWood);
        rearCap.position.set(rx, topNewelBaseY + topNewelH - 0.025, rearNewelZ);
        animGroup.add(rearNewel, rearCap);

        const railBotY = L.rise + L.railH - 0.04;
        const railTopY = L.stairH + L.railH - 0.04;
        const handrailGeo = makeTaperedTube([
            [rx, railBotY, botNewelZ],
            [rx, (railBotY + railTopY) * 0.5, (botNewelZ + topNewelZ) * 0.5],
            [rx, railTopY, topNewelZ]
        ], 0.042, 14, 10, { profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0] });
        const handrail = markNamedPart(makeMesh(`handrail_slope_${tag}`, handrailGeo, matWood));
        animGroup.add(handrail);
        handrailGeo.dispose();

        const landRail = makeMesh(`handrail_landing_${tag}`, makeRoundedBox(0.082, 0.068, Math.abs(rearNewelZ - topNewelZ) + 0.06, 0.012, 1, smoothVal), matWood);
        landRail.position.set(rx, railTopY, (topNewelZ + rearNewelZ) * 0.5);
        animGroup.add(landRail);

        const balCount = Math.max(4, L.climbingSteps - 1);
        for (let b = 0; b < balCount; b++) {
            const t = (b + 1) / (balCount + 1);
            const bz = botNewelZ + (topNewelZ - botNewelZ) * t;
            const by = (L.rise + 0.04) + (L.stairH - L.rise) * t;
            const bal = makeMesh(`baluster_${tag}_${b + 1}`, balusterGeo, matWood);
            bal.position.set(rx, by - 0.02, bz);
            animGroup.add(bal);
        }
        const landBal = makeMesh(`baluster_landing_${tag}`, balusterGeo, matWood);
        landBal.position.set(rx, L.stairH - 0.02, (topNewelZ + rearNewelZ) * 0.5);
        animGroup.add(landBal);
    }
    balusterGeo.dispose();
    capGeo.dispose();
    finialGeo.dispose();

    // 7. Hero Asymmetric Cabin Lantern & Brass Cabin Crest Decal
    if (heroNewelFrontL) {
        mountSurfaceDecal('cabin_newel_crest', heroNewelFrontL, matPlaque, [0.095, 0.095], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.16], conformToSurface: 'auto', parent: animGroup
        });
    }

    if (hasLanternAndStorage) {
        const lanX = L.railX;
        const lanBaseY = (activeSides.length > 0 ? (L.rise + L.railH + 0.06) : (L.rise + 0.42));
        const lanZ = 0.86;

        if (activeSides.length === 0) {
            const stubPost = markNamedPart(makeMesh('lantern_stub_post', makeRoundedBox(0.11, 0.46, 0.11, 0.012, 1, smoothVal), matDarkWood));
            stubPost.position.set(lanX, L.rise + 0.20, lanZ);
            animGroup.add(stubPost);
        }

        const armGeo = makeTaperedTube([
            [lanX, lanBaseY - 0.06, lanZ],
            [lanX, lanBaseY + 0.18, lanZ + 0.02],
            [lanX, lanBaseY + 0.26, lanZ + 0.14],
            [lanX, lanBaseY + 0.21, lanZ + 0.20]
        ], [0.016, 0.014, 0.012, 0.011], 12, 8);
        const lanArm = markNamedPart(makeMesh('lantern_iron_bracket', armGeo, matIron));
        animGroup.add(lanArm);
        armGeo.dispose();

        const lanCenterZ = lanZ + 0.20;
        const lanCenterY = lanBaseY + 0.08;
        const lanRoofGeo = makeFaceted(makeLatheProfile([
            [0, 0.09], [0.025, 0.09], [L.rLantern * 1.18, 0.01], [L.rLantern * 1.18, -0.01], [0, -0.01]
        ], 6));
        const lanRoof = markNamedPart(makeMesh('lantern_hood', lanRoofGeo, matIron));
        lanRoof.position.set(lanX, lanCenterY + 0.075, lanCenterZ);
        animGroup.add(lanRoof);
        lanRoofGeo.dispose();

        const lanBaseGeo = makeFaceted(makeLatheProfile([
            [0, -0.03], [L.rLantern * 0.72, -0.03], [L.rLantern * 1.05, 0.01], [0, 0.01]
        ], 6));
        const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanX, lanCenterY - 0.085, lanCenterZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlass = markNamedPart(makeMesh('lantern_glass', new THREE.CylinderGeometry(L.rLantern * 0.86, L.rLantern * 0.78, 0.15, 6), matGlass, false));
        lanGlass.position.set(lanX, lanCenterY, lanCenterZ);
        animGroup.add(lanGlass);

        const lanCore = markNamedPart(makeMesh('lantern_candle_core', makeFaceted(new THREE.OctahedronGeometry(0.038, 1)), matLanternCore, false));
        lanCore.position.set(lanX, lanCenterY - 0.01, lanCenterZ);
        animGroup.add(lanCore);
    }

    // 8. Modular 2m Snap Sockets & Analytical OBB/Box Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });

    addCollider({
        name: 'col_stair_slope', type: 'box', parentNode: animGroup,
        center: [0, L.stairH * 0.44, L.landingD * 0.5],
        rot: [L.slopePitchRad, 0, 0],
        halfExtents: [1.0, 0.20, L.rampHypot * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_landing_base', type: 'box', parentNode: animGroup,
        center: [0, L.stairH * 0.5, -1.0 + L.landingD * 0.5],
        halfExtents: [1.0, L.stairH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}