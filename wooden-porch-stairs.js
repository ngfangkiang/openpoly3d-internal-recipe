// Asset: wooden_porch_stairs | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked cozy artisan timber porch stairs with notched stringers, landing deck, railings & lantern/planter options.
// Static diorama architecture with OBB stair-ramp collider and seamless X=±1.000m mating faces.

export const meta = {
    id: 'wooden_porch_stairs',
    name: 'Wooden Porch Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'porch_entry'],
    sceneTags: ['porch', 'stairs', 'wooden', 'modular', 'cottage', 'architecture', 'entry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'weathered_pine', 'colonial_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stepCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasRailings: { type: 'boolean', group: 'structure', default: true },
        porchExtras: { type: 'select', group: 'structure', default: 'lantern_and_mat', options: ['lantern_and_mat', 'planter_boxes', 'bare_steps'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Cedar Porch', values: { colorway: 'warm_cedar', accentColor: '', stepCount: 4, hasRailings: true, porchExtras: 'lantern_and_mat', nightMode: false } },
        compact_min: { label: 'Low Bare Steps', values: { colorway: 'weathered_pine', accentColor: '', stepCount: 3, hasRailings: false, porchExtras: 'bare_steps', nightMode: false } },
        grand_max: { label: 'Grand Planter Porch', values: { colorway: 'colonial_cream', accentColor: '', stepCount: 5, hasRailings: true, porchExtras: 'planter_boxes', nightMode: false } },
        night_or_state: { label: 'Lit Evening Porch', values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', stepCount: 5, hasRailings: true, porchExtras: 'lantern_and_mat', nightMode: true } },
        alt_silhouette: { label: 'Cottage Garden Steps', values: { colorway: 'weathered_pine', accentColor: '#56A846', stepCount: 3, hasRailings: true, porchExtras: 'planter_boxes', nightMode: false } }
    },
    relatedAssets: ['timber_cottage_wall', 'wooden_porch_railing', 'cottage_front_door', 'porch_hanging_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeGroundFoliageClump, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'weathered_pine', 'colonial_cream'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stepCount = clampInt(options.stepCount, 3, 5, 4);
    const hasRailings = options.hasRailings !== undefined ? Boolean(options.hasRailings) : true;
    const porchExtras = pick(options.porchExtras, ['lantern_and_mat', 'planter_boxes', 'bare_steps'], 'lantern_and_mat');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stepCount, hasRailings, porchExtras, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: {
            woodMain: '#9C6B3F', woodDark: '#6E4726', trim: '#D8C3A5',
            stone: '#7A828E', iron: '#343A42', brass: '#D4A24C',
            matCoir: '#B88F5A', foliage: '#4E9A44', glow: '#FF9E2C'
        },
        weathered_pine: {
            woodMain: '#8C7A66', woodDark: '#5C4E41', trim: '#B9AEA0',
            stone: '#6D747E', iron: '#2F353D', brass: '#C49A52',
            matCoir: '#9F835C', foliage: '#3E8248', glow: '#FFB14A'
        },
        colonial_cream: {
            woodMain: '#8A5C38', woodDark: '#5D3C24', trim: '#EFE6D5',
            stone: '#878E99', iron: '#2C3138', brass: '#DDB055',
            matCoir: '#C29A63', foliage: '#56A846', glow: '#FFAA3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepRise = 0.18;
    const stepRun = 0.27;
    const landingY = (stepCount + 1) * stepRise;
    const landingD = 0.80;
    const stairsD = stepCount * stepRun;
    const totalD = landingD + stairsD;
    const zBack = -totalD * 0.5;
    const zLandingFront = zBack + landingD;
    const zFront = zBack + totalD;
    const railH = 0.88;
    const totalH = landingY + (hasRailings ? railH + 0.14 : (porchExtras === 'lantern_and_mat' ? 0.96 : 0.08));

    const L = strictLayout({
        moduleW: 2.0,
        stepCount,
        stepRise,
        stepRun,
        landingY,
        landingD,
        stairsD,
        totalD,
        zBack,
        zLandingFront,
        zFront,
        zLandingCenter: zBack + landingD * 0.5,
        plinthH: 0.14,
        deckThick: 0.048,
        treadThick: 0.042,
        riserThick: 0.028,
        stairW: 1.54,
        stringerThick: 0.068,
        stringerX: 0.77 + 0.034,
        postW: 0.108,
        postX: 0.88,
        railH,
        totalH,
        stairPitchRad: Math.atan2(stepRise, stepRun)
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matStone = makeMat('mat_porch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.totalH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWoodMain = makeMat('mat_porch_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.72, metalness: 0.03,
        aoYRange: [0, L.totalH], microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_porch_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02,
        aoYRange: [0, L.totalH], microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_porch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.04,
        aoYRange: [0, L.totalH], microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_porch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_porch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCoir = makeMat('mat_porch_coir', 'cloth_accent', {
        color: pal.matCoir, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matSoil = makeMat('mat_porch_soil', 'stone_mineral', {
        color: '#4E3B2B', roughness: 0.91, metalness: 0.0, microKind: 'stone'
    });
    const matFoliage = makeMat('mat_porch_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const matGlass = makeMat('mat_porch_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_porch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const welcomeDecalMat = makeCanvasDecal('mat_welcome_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#4A2F18';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 3;
        ctx.strokeRect(36, 36, w - 72, h - 72);
        ctx.fillStyle = '#3B2312';
        ctx.font = 'bold 68px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WELCOME', w * 0.5, h * 0.52, w - 110);
    }, { width: 512, height: 256, roughness: 0.86, metalness: 0.0, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_porch_wood_main) matByName.mat_porch_wood_main.color.set(p.woodMain);
        if (matByName.mat_porch_wood_dark) matByName.mat_porch_wood_dark.color.set(p.woodDark);
        if (matByName.mat_porch_trim) matByName.mat_porch_trim.color.set(p.trim);
        if (matByName.mat_porch_stone) matByName.mat_porch_stone.color.set(p.stone);
        if (matByName.mat_porch_coir) matByName.mat_porch_coir.color.set(p.matCoir);
        if (matByName.mat_porch_foliage) matByName.mat_porch_foliage.color.set(p.foliage);
        if (matByName.mat_porch_glow) {
            matByName.mat_porch_glow.color.set(g);
            setDayEmissive(matByName.mat_porch_glow, g, 0.25);
            setNightEmissive(matByName.mat_porch_glow, g, 1.55);
        }
    });

    // ---- 1. PRIMARY: 2.000m Grid-Locked Masonry Foundation & Porch Sub-Structure ----
    const plinth = markNamedPart(makeMesh(
        'porch_stone_plinth',
        makeRoundedBox(L.moduleW, L.plinthH, L.landingD - 0.02, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, L.zLandingCenter);
    animGroup.add(plinth);

    const stairFooting = markNamedPart(makeMesh(
        'stair_stone_footing',
        makeRoundedBox(L.stairW + 0.24, 0.056, 0.34, 0.014, 2, smooth),
        matStone
    ));
    stairFooting.position.set(0, 0.028, L.zFront - 0.14);
    animGroup.add(stairFooting);

    const skirtH = L.landingY - L.deckThick - L.plinthH;
    const underCore = markNamedPart(makeMesh(
        'porch_under_core',
        makeRoundedBox(L.moduleW, skirtH, L.landingD - 0.08, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    underCore.position.set(0, L.plinthH + skirtH * 0.5, L.zLandingCenter);
    animGroup.add(underCore);

    const backLattice = markNamedPart(makeMesh(
        'porch_back_lattice',
        makeRecessedPanel(1.72, Math.max(0.24, skirtH - 0.10), 0.056, 0.065, 0.032, 0.008, { upAxis: '-z' }),
        matTrim
    ));
    backLattice.position.set(0, L.plinthH + skirtH * 0.5, L.zBack + 0.03);
    animGroup.add(backLattice);

    const slatCount = 5;
    const slatGeo = makeRoundedBox(0.032, Math.max(0.16, skirtH - 0.20), 0.020, 0.004, 1, 2.4);
    for (let i = 0; i < slatCount; i++) {
        const sx = -0.64 + (1.28 * i) / (slatCount - 1);
        const slat = makeMesh(`back_lattice_slat_${i + 1}`, slatGeo, matWoodDark);
        slat.position.set(sx, L.plinthH + skirtH * 0.5, L.zBack + 0.016);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const rearLedger = markNamedPart(makeMesh(
        'porch_rear_ledger',
        makeRoundedBox(L.moduleW, 0.09, 0.054, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWoodMain
    ));
    rearLedger.position.set(0, L.landingY - L.deckThick - 0.045, L.zBack + 0.025);
    animGroup.add(rearLedger);

    const frontFascia = markNamedPart(makeMesh(
        'porch_front_fascia',
        makeRoundedBox(L.moduleW, 0.11, 0.044, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    frontFascia.position.set(0, L.landingY - L.deckThick - 0.055, L.zLandingFront - 0.022);
    animGroup.add(frontFascia);

    // ---- 2. PRIMARY: Tongue-and-Groove 2.000m Landing Deck Planks ----
    const deckPlankCount = 5;
    const plankGap = 0.006;
    const plankD = (L.landingD + 0.02 - plankGap * (deckPlankCount - 1)) / deckPlankCount;
    const deckPlankGeo = makeRoundedBox(L.moduleW, L.deckThick, plankD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (let p = 0; p < deckPlankCount; p++) {
        const pz = L.zBack + plankD * 0.5 + p * (plankD + plankGap);
        const plank = markNamedPart(makeMesh(`landing_plank_${p + 1}`, deckPlankGeo, matWoodMain));
        plank.position.set(0, L.landingY - L.deckThick * 0.5 + (p % 2 === 0 ? 0.0 : -0.0015), pz);
        animGroup.add(plank);
    }
    deckPlankGeo.dispose();

    // ---- 3. PRIMARY: Saw-Tooth Notched Stair Stringers (Left, Right, Center) ----
    const stringerPts = [];
    const zStrBack = L.zLandingFront - 0.05;
    stringerPts.push([zStrBack, L.landingY - L.deckThick]);
    for (let s = L.stepCount - 1; s >= 0; s--) {
        const zStepBack = L.zLandingFront + (L.stepCount - 1 - s) * L.stepRun;
        const zStepFront = zStepBack + L.stepRun;
        const yStepTop = (s + 1) * L.stepRise - L.treadThick + 0.004;
        stringerPts.push([zStepBack, yStepTop]);
        stringerPts.push([zStepFront, yStepTop]);
    }
    stringerPts.push([L.zFront, 0.042]);
    stringerPts.push([L.zFront - 0.22, 0.042]);
    stringerPts.push([zStrBack, Math.max(0.08, L.landingY - 0.34)]);

    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerPts, L.stringerThick, 0.008, {
        axis: 'x', cornerRadius: 0.006, bevelSegments: 2
    }));
    for (const [tag, sx] of [['l', L.stringerX], ['r', -L.stringerX], ['c', 0]]) {
        const strMesh = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matWoodDark));
        strMesh.position.set(sx, 0, 0);
        animGroup.add(strMesh);
    }
    stringerGeo.dispose();

    // Under-stair diagonal cross-bracing visible from back_34 & side views
    const braceLowZ = L.zLandingFront + L.stairsD * 0.55;
    const braceLowY = L.landingY * 0.28;
    const braceHighY = L.landingY * 0.62;
    makeStrutBetween('under_stair_brace_1', [-L.stairW * 0.42, braceLowY, braceLowZ], [L.stairW * 0.42, braceHighY, L.zLandingFront - 0.06], 0.026, matWoodDark, { embed: 0.02, parent: animGroup });
    makeStrutBetween('under_stair_brace_2', [L.stairW * 0.42, braceLowY, braceLowZ], [-L.stairW * 0.42, braceHighY, L.zLandingFront - 0.06], 0.026, matWoodDark, { embed: 0.02, parent: animGroup });

    // ---- 4. PRIMARY: Non-Overlapping Stair Treads, Risers, Brass Nose Clips & Night Glow Strips ----
    const treadFrontD = 0.145;
    const treadRearD = 0.132;
    const treadFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stairW, L.treadThick, treadFrontD, 0.009, 2, smooth));
    const treadRearGeo = makeRoundedBox(L.stairW - 0.012, L.treadThick - 0.004, treadRearD, 0.007, 1, smooth);
    const riserGeo = makeRoundedBox(L.stairW - 0.024, L.stepRise - L.treadThick + 0.014, L.riserThick, 0.005, 1, 2.5);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.016, 0.028, 0.003, 1, 2.6));
    const ledStripGeo = makeRoundedBox(L.stairW - 0.28, 0.010, 0.012, 0.003, 1, 2.2);

    for (let s = 0; s < L.stepCount; s++) {
        const yTop = (s + 1) * L.stepRise;
        const zStepBack = L.zLandingFront + (L.stepCount - 1 - s) * L.stepRun;
        const zStepFront = zStepBack + L.stepRun;
        const microTilt = (rand() - 0.5) * 0.006;

        const treadF = markNamedPart(makeMesh(`stair_tread_front_${s + 1}`, treadFrontGeo, matWoodMain));
        treadF.position.set(0, yTop - L.treadThick * 0.5, zStepFront - treadFrontD * 0.5 + 0.022);
        treadF.rotation.z = microTilt;
        animGroup.add(treadF);

        const treadR = makeMesh(`stair_tread_rear_${s + 1}`, treadRearGeo, matWoodMain);
        treadR.position.set(0, yTop - L.treadThick * 0.5 - 0.002, zStepBack + treadRearD * 0.5 + 0.004);
        animGroup.add(treadR);

        const riser = markNamedPart(makeMesh(`stair_riser_${s + 1}`, riserGeo, matTrim));
        riser.position.set(0, yTop - L.stepRise * 0.5 - 0.008, zStepFront - L.riserThick * 0.5 - 0.008);
        animGroup.add(riser);

        for (const sgn of [-1, 1]) {
            const clip = makeMesh(`tread_brass_clip_${s + 1}_${sgn > 0 ? 'l' : 'r'}`, clipGeo, matBrass);
            clip.position.set(sgn * (L.stairW * 0.5 - 0.05), yTop + 0.002, zStepFront + 0.012);
            animGroup.add(clip);
        }

        const ledStrip = makeMesh(`step_nosing_glow_${s + 1}`, ledStripGeo, matGlow, false);
        ledStrip.position.set(0, yTop - L.treadThick - 0.004, zStepFront + 0.004);
        animGroup.add(ledStrip);
    }
    treadFrontGeo.dispose();
    treadRearGeo.dispose();
    riserGeo.dispose();
    clipGeo.dispose();
    ledStripGeo.dispose();

    // ---- 5. TERTIARY: Wrought-Iron Carriage Bolts & Base Tie Plates ----
    const boltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.018, 6);
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.018, 0.14, 0.004, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tie = makeMesh(`stringer_tie_plate_${tag}`, tiePlateGeo, matIron);
        tie.position.set(sgn * L.stringerX, 0.062, L.zFront - 0.11);
        animGroup.add(tie);

        for (let b = 0; b < 3; b++) {
            const frac = (b + 0.5) / 3;
            const bz = L.zLandingFront + frac * L.stairsD * 0.78;
            const by = L.landingY * (1 - frac * 0.72) - 0.14;
            const bolt = makeMesh(`stringer_bolt_${tag}_${b + 1}`, boltGeo, matIron);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sgn * (L.stringerX + L.stringerThick * 0.5 + 0.006), Math.max(0.12, by), bz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();
    tiePlateGeo.dispose();

    // ---- 6. SECONDARY: Sculpted Wooden Handrails, Newel Posts & Balusters ----
    const capProfile = [[0, 0], [0.072, 0], [0.072, 0.022], [0.056, 0.044], [0.028, 0.064], [0, 0.076]];
    const postCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 4));
    const postBaseGeo = makeRoundedBox(L.postW + 0.024, 0.058, L.postW + 0.024, 0.008, 1, 2.5);
    const postCollarGeo = makeRoundedBox(L.postW + 0.018, 0.032, L.postW + 0.018, 0.006, 1, 2.5);

    const zRearPost = L.zBack + 0.09;
    const zMidPost = L.zLandingFront - 0.04;
    const zBotPost = L.zFront - 0.08;

    if (hasRailings) {
        const postTopYLanding = L.landingY + L.railH;
        const postTopYBot = L.stepRise + L.railH;
        const upperPostH = L.railH + 0.04;
        const botPostH = L.stepRise + L.railH;
        const upperPostGeo = makeRoundedBox(L.postW, upperPostH, L.postW, 0.012, 2, smooth);
        const botPostGeo = makeRoundedBox(L.postW, botPostH, L.postW, 0.012, 2, smooth);
        const balusterGeo = makeRoundedBox(0.034, L.railH - 0.14, 0.034, 0.006, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;

            // Rear, Mid (Landing Front), and Bottom Newel Posts
            const postSpecs = [
                { key: 'rear', pz: zRearPost, yBase: L.landingY - 0.02, h: upperPostH, topY: postTopYLanding, geo: upperPostGeo },
                { key: 'mid', pz: zMidPost, yBase: L.landingY - 0.02, h: upperPostH, topY: postTopYLanding, geo: upperPostGeo },
                { key: 'bot', pz: zBotPost, yBase: 0.04, h: botPostH, topY: postTopYBot, geo: botPostGeo }
            ];
            for (const ps of postSpecs) {
                const post = markNamedPart(makeMesh(`newel_post_${ps.key}_${tag}`, ps.geo, matTrim));
                post.position.set(px, ps.yBase + ps.h * 0.5, ps.pz);
                animGroup.add(post);

                const collar = makeMesh(`newel_collar_${ps.key}_${tag}`, postCollarGeo, matWoodMain);
                collar.position.set(px, ps.topY - 0.035, ps.pz);
                animGroup.add(collar);

                const cap = makeMesh(`newel_cap_${ps.key}_${tag}`, postCapGeo, matWoodDark);
                cap.rotation.y = Math.PI * 0.25;
                cap.position.set(px, ps.topY + 0.018, ps.pz);
                animGroup.add(cap);

                const baseTrim = makeMesh(`newel_base_${ps.key}_${tag}`, postBaseGeo, matWoodDark);
                baseTrim.position.set(px, ps.yBase + 0.035, ps.pz);
                animGroup.add(baseTrim);
            }

            // Landing Side Guardrail (Top + Bottom Shoe Rail + Balusters)
            const landRailLen = Math.abs(zMidPost - zRearPost);
            const landTopRail = markNamedPart(makeMesh(
                `landing_handrail_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.056, landRailLen, 0.014, 2, smooth)),
                matWoodMain
            ));
            landTopRail.position.set(px, postTopYLanding - 0.06, (zRearPost + zMidPost) * 0.5);
            animGroup.add(landTopRail);

            const landBotRail = makeMesh(
                `landing_shoerail_${tag}`,
                makeRoundedBox(0.056, 0.042, landRailLen, 0.008, 1, 2.5),
                matTrim
            );
            landBotRail.position.set(px, L.landingY + 0.09, (zRearPost + zMidPost) * 0.5);
            animGroup.add(landBotRail);

            for (let lb = 0; lb < 3; lb++) {
                const bz = zRearPost + (landRailLen * (lb + 1)) / 4;
                const bal = makeMesh(`landing_baluster_${tag}_${lb + 1}`, balusterGeo, matTrim);
                bal.position.set(px, L.landingY + L.railH * 0.48, bz);
                animGroup.add(bal);
            }

            // Sloped Stair Handrail + Shoe Rail + Balusters
            const dz = zBotPost - zMidPost;
            const dy = postTopYBot - postTopYLanding;
            const slopeLen = Math.hypot(dz, dy);
            const slopeAng = Math.atan2(-dy, dz);

            const stairTopRail = markNamedPart(makeMesh(
                `stair_handrail_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.058, slopeLen + 0.04, 0.015, 2, smooth)),
                matWoodMain
            ));
            stairTopRail.position.set(px, (postTopYLanding + postTopYBot) * 0.5 - 0.06, (zMidPost + zBotPost) * 0.5);
            stairTopRail.rotation.x = slopeAng;
            animGroup.add(stairTopRail);

            const stairBotRail = makeMesh(
                `stair_shoerail_${tag}`,
                makeRoundedBox(0.056, 0.042, slopeLen + 0.02, 0.008, 1, 2.5),
                matTrim
            );
            stairBotRail.position.set(px, (L.landingY + L.stepRise) * 0.5 + 0.11, (zMidPost + zBotPost) * 0.5);
            stairBotRail.rotation.x = slopeAng;
            animGroup.add(stairBotRail);

            const stairBalCount = L.stepCount + 1;
            for (let sb = 0; sb < stairBalCount; sb++) {
                const u = (sb + 1) / (stairBalCount + 1);
                const bz = zMidPost + dz * u;
                const byBot = L.landingY + (L.stepRise - L.landingY) * u + 0.10;
                const bal = makeMesh(`stair_baluster_${tag}_${sb + 1}`, balusterGeo, matTrim);
                bal.position.set(px, byBot + (L.railH - 0.14) * 0.5 - 0.02, bz);
                animGroup.add(bal);
            }
        }
        upperPostGeo.dispose();
        botPostGeo.dispose();
        balusterGeo.dispose();
    }
    postCapGeo.dispose();
    postBaseGeo.dispose();
    postCollarGeo.dispose();

    // ---- 7. TERTIARY & HERO ASYMMETRY: Porch Extras (Lantern + Welcome Mat OR Planter Boxes) ----
    if (porchExtras === 'lantern_and_mat') {
        // Welcome Mat on Landing Deck + Crisp WELCOME Decal
        const matMesh = markNamedPart(makeMesh(
            'porch_welcome_mat',
            makeRoundedBox(0.84, 0.022, 0.48, 0.008, 2, 2.4),
            matCoir
        ));
        matMesh.position.set(0.04, L.landingY + 0.008, L.zLandingCenter + 0.04);
        matMesh.rotation.y = -0.02;
        animGroup.add(matMesh);
        mountSurfaceDecal('welcome_mat_decal', matMesh, welcomeDecalMat, [0.76, 0.38], {
            face: '+y', surfaceOffset: 0.0045
        });

        // Asymmetric Wrought-Iron Porch Lantern on Left (+X) Corner
        const lanternX = L.postX;
        const lanternZ = zMidPost;
        let lanternBaseY = L.landingY + L.railH + 0.09;
        if (!hasRailings) {
            const standPost = markNamedPart(makeMesh(
                'lantern_stand_post',
                makeRoundedBox(0.088, 0.86, 0.088, 0.010, 2, smooth),
                matWoodDark
            ));
            standPost.position.set(lanternX, L.landingY + 0.41, lanternZ);
            animGroup.add(standPost);
            lanternBaseY = L.landingY + 0.84;
        }

        const lantPedestal = makeMesh('lantern_pedestal', makeRoundedBox(0.11, 0.036, 0.11, 0.006, 1, 2.6), matIron);
        lantPedestal.position.set(lanternX, lanternBaseY + 0.018, lanternZ);
        animGroup.add(lantPedestal);

        const lantGlass = markNamedPart(makeMesh(
            'lantern_glass_housing',
            makeRoundedBox(0.118, 0.165, 0.118, 0.010, 1, 2.4),
            matGlass, false
        ));
        lantGlass.position.set(lanternX, lanternBaseY + 0.115, lanternZ);
        animGroup.add(lantGlass);

        const lantCore = markNamedPart(makeMesh(
            'lantern_glow_core',
            makeLatheProfile([[0, 0], [0.026, 0.01], [0.032, 0.045], [0.018, 0.088], [0, 0.105]], 8),
            matGlow, false
        ));
        lantCore.position.set(lanternX, lanternBaseY + 0.052, lanternZ);
        animGroup.add(lantCore);

        const strutGeo = makeRoundedBox(0.014, 0.175, 0.014, 0.003, 1, 2.5);
        for (const sx of [-0.056, 0.056]) {
            for (const sz of [-0.056, 0.056]) {
                const bar = makeMesh(`lantern_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strutGeo, matIron);
                bar.position.set(lanternX + sx, lanternBaseY + 0.115, lanternZ + sz);
                animGroup.add(bar);
            }
        }
        strutGeo.dispose();

        const lantRoof = markNamedPart(makeMesh(
            'lantern_roof_cap',
            bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.105, 0], [0.095, 0.022], [0.046, 0.078], [0.018, 0.096], [0, 0.125]], 4)),
            matIron
        ));
        lantRoof.rotation.y = Math.PI * 0.25;
        lantRoof.position.set(lanternX, lanternBaseY + 0.195, lanternZ);
        animGroup.add(lantRoof);

        const lantFinial = makeMesh('lantern_brass_finial', new THREE.OctahedronGeometry(0.022, 0), matBrass);
        lantFinial.position.set(lanternX, lanternBaseY + 0.33, lanternZ);
        animGroup.add(lantFinial);
    } else if (porchExtras === 'planter_boxes') {
        const boxW = 0.26;
        const boxH = 0.26;
        const boxD = 0.30;
        const boxGeo = makeRoundedBox(boxW, boxH, boxD, 0.010, 2, smooth);
        const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW + 0.028, 0.036, boxD + 0.028, 0.008, 1, smooth));
        const soilGeo = makeRoundedBox(boxW - 0.036, 0.04, boxD - 0.036, 0.008, 1, 2.2);
        const claspGeo = makeRoundedBox(0.032, 0.024, 0.032, 0.004, 1, 2.6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 0.84;
            const pz = L.zFront - 0.18;

            const pBox = markNamedPart(makeMesh(`porch_planter_box_${tag}`, boxGeo, matWoodDark));
            pBox.position.set(px, boxH * 0.5 + 0.042, pz);
            animGroup.add(pBox);

            const pRim = makeMesh(`porch_planter_rim_${tag}`, rimGeo, matTrim);
            pRim.position.set(px, boxH + 0.042, pz);
            animGroup.add(pRim);

            const pSoil = makeMesh(`porch_planter_soil_${tag}`, soilGeo, matSoil);
            pSoil.position.set(px, boxH + 0.032, pz);
            animGroup.add(pSoil);

            const clasp = makeMesh(`porch_planter_clasp_${tag}`, claspGeo, matBrass);
            clasp.position.set(px + sgn * (boxW * 0.5 - 0.004), boxH * 0.6 + 0.042, pz + boxD * 0.5 - 0.004);
            animGroup.add(clasp);

            const clump = makeGroundFoliageClump(`planter_foliage_${tag}`, matFoliage, {
                blades: sgn > 0 ? 11 : 9,
                width: 0.052,
                height: sgn > 0 ? 0.24 : 0.19,
                tiltDeg: 28
            });
            clump.position.set(px, boxH + 0.046, pz);
            clump.rotation.y = sgn * 0.45;
            animGroup.add(clump);
        }
        boxGeo.dispose();
        rimGeo.dispose();
        soilGeo.dispose();
        claspGeo.dispose();
    }

    // ---- 8. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_porch'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_porch'] });
    addSocket('front_entry', animGroup, [0, 0, L.zFront], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.landingY, L.zLandingCenter], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_landing_deck', type: 'box', parentNode: animGroup,
        center: [0, L.landingY * 0.5, L.zLandingCenter],
        halfExtents: [L.moduleW * 0.5, L.landingY * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });

    const rampLen = Math.hypot(L.stairsD, L.landingY - L.stepRise);
    addCollider({
        name: 'col_stair_ramp', type: 'box', parentNode: animGroup,
        center: [0, L.landingY * 0.46, L.zLandingFront + L.stairsD * 0.5],
        rot: [L.stairPitchRad, 0, 0],
        halfExtents: [L.stairW * 0.5 + 0.06, 0.09, rampLen * 0.52],
        layer: 'architecture'
    });

    if (hasRailings) {
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_railing_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
                center: [sgn * L.postX, L.landingY * 0.55 + L.railH * 0.5, 0],
                halfExtents: [0.08, L.railH * 0.52, L.totalD * 0.48],
                layer: 'architecture'
            });
        }
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}