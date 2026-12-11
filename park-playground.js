// Asset: park_playground | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi park playground diorama with multi-deck tower, wave slide, climbing ramp,
// articulated A-frame swing wing, activity wall, fireman's pole, park lamp, and pennant flag.

export const meta = {
    id: 'park_playground',
    name: 'Sunny Park Playground',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['park_playground', 'swing_pendulum', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['playground', 'park', 'slide', 'swings', 'diorama', 'nature', 'kids', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunny_primary', options: ['sunny_primary', 'forest_lodge', 'pastel_candy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        hasSwingWing: { type: 'boolean', group: 'structure', default: true },
        hasLampAndBench: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunny Park Hero', values: { colorway: 'sunny_primary', accentColor: '', towerHeight: 1.0, hasSwingWing: true, hasLampAndBench: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Play Tower', values: { colorway: 'forest_lodge', accentColor: '', towerHeight: 0.9, hasSwingWing: false, hasLampAndBench: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Park Playset', values: { colorway: 'sunny_primary', accentColor: '', towerHeight: 1.15, hasSwingWing: true, hasLampAndBench: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Twilight Park Glow', values: { colorway: 'forest_lodge', accentColor: '#FF9E2C', towerHeight: 1.05, hasSwingWing: true, hasLampAndBench: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pastel Play Pavilion', values: { colorway: 'pastel_candy', accentColor: '#FF8A80', towerHeight: 0.95, hasSwingWing: true, hasLampAndBench: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['park_wooden_bench', 'park_cast_iron_lamp', 'park_spring_rider', 'park_sandbox_gazebo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLoftSurface, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunny_primary', 'forest_lodge', 'pastel_candy'], 'sunny_primary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.88, 1.15, 1.0);
    const hasSwingWing = options.hasSwingWing !== undefined ? Boolean(options.hasSwingWing) : true;
    const hasLampAndBench = options.hasLampAndBench !== undefined ? Boolean(options.hasLampAndBench) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSwingWing, hasLampAndBench, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunny_primary: {
            wood: '#B07B4A', woodDark: '#784E2A', stone: '#8B929B', matPad: '#C86D51',
            roof: '#D64545', slide: '#2E7DD1', accent: '#F2B830', steel: '#46505C',
            grass: '#56A846', glow: '#FF9E2C'
        },
        forest_lodge: {
            wood: '#9C6B3F', woodDark: '#613E20', stone: '#7A828C', matPad: '#7A9A6B',
            roof: '#2E6F40', slide: '#E08A2E', accent: '#E8D5A3', steel: '#3E464E',
            grass: '#47943E', glow: '#FFAE38'
        },
        pastel_candy: {
            wood: '#D6AE88', woodDark: '#9A7250', stone: '#9CA3AF', matPad: '#8BBBD9',
            roof: '#E86F82', slide: '#45B8A0', accent: '#F7D060', steel: '#5B6472',
            grass: '#68B86A', glow: '#FFBE6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunny_primary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (hasSwingWing ? 6.6 : 4.6) * S;
    const plinthD = 5.0 * S;
    const plinthH = 0.22 * S;
    const matH = 0.06 * S;
    const matTopY = plinthH + matH - 0.01 * S;
    const deckW = 1.95 * S;
    const deckD = 1.85 * S;
    const towerX = (hasSwingWing ? -1.15 : 0.35) * S;
    const towerZ = -0.55 * S;
    const deckY = matTopY + 1.32 * S * towerHeight;
    const towerPostH = 2.68 * S * towerHeight;
    const roofBaseY = matTopY + towerPostH - 0.06 * S;
    const slideLen = 1.66 * S;
    const swingEndX = towerX + deckW * 0.5 + 2.32 * S;
    const swingBeamY = matTopY + 2.34 * S * towerHeight;

    const L = strictLayout({
        S,
        plinthW, plinthD, plinthH,
        matW: plinthW - 0.36 * S, matD: plinthD - 0.36 * S, matH, matTopY,
        deckW, deckD, deckThick: 0.14 * S,
        towerX, towerZ, deckY, towerPostH, roofBaseY,
        postSize: 0.16 * S,
        roofW: deckW + 0.58 * S, roofD: deckD + 0.62 * S,
        pitchH: 1.02 * S, roofThick: 0.14 * S, roofSag: 0.08 * S,
        slideW: 0.68 * S, slideLen,
        slideStartZ: towerZ + deckD * 0.5 - 0.06 * S,
        slideEndZ: towerZ + deckD * 0.5 + slideLen,
        rampW: 0.76 * S, rampRun: 0.78 * S,
        swingEndX, swingBeamY,
        swingSpreadZ: 0.92 * S,
        rPole: 0.042 * S, rBeam: 0.052 * S, rChain: 0.014 * S, rGlobe: 0.16 * S
    });

    const matStone = makeMat('mat_pg_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRubber = makeMat('mat_pg_rubber', 'primary_surface', { color: pal.matPad, roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matTimber = makeMat('mat_pg_timber', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTimberDark = makeMat('mat_pg_timber_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matRoof = makeMat('mat_pg_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.04, microKind: 'roof_tiles' });
    const matSlide = makeMat('mat_pg_slide', 'secondary_trim', { color: pal.slide, roughness: 0.24, metalness: 0.06, clearcoat: 0.5, clearcoatRoughness: 0.18 });
    const matAccent = makeMat('mat_pg_accent', 'cloth_accent', { color: pal.accent, roughness: 0.60, metalness: 0.02, microKind: 'cloth_fold' });
    const matSteel = makeMat('mat_pg_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pg_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_pg_grass', 'primary_surface', { color: pal.grass, roughness: 0.85, metalness: 0.02 });
    const matGlow = makeMat('mat_pg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunny_primary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pg_stone) matByName.mat_pg_stone.color.set(p.stone);
        if (matByName.mat_pg_rubber) matByName.mat_pg_rubber.color.set(p.matPad);
        if (matByName.mat_pg_timber) matByName.mat_pg_timber.color.set(p.wood);
        if (matByName.mat_pg_timber_dark) matByName.mat_pg_timber_dark.color.set(p.woodDark);
        if (matByName.mat_pg_roof) matByName.mat_pg_roof.color.set(p.roof);
        if (matByName.mat_pg_slide) matByName.mat_pg_slide.color.set(p.slide);
        if (matByName.mat_pg_accent) matByName.mat_pg_accent.color.set(p.accent);
        if (matByName.mat_pg_steel) matByName.mat_pg_steel.color.set(p.steel);
        if (matByName.mat_pg_grass) matByName.mat_pg_grass.color.set(p.grass);
        if (matByName.mat_pg_glow) {
            matByName.mat_pg_glow.color.set(g);
            setDayEmissive(matByName.mat_pg_glow, g, 0.18);
            setNightEmissive(matByName.mat_pg_glow, g, 1.55);
        }
    });

    const smooth = roleProfile ? clamp(roleProfile.smoothness, 2.25, 2.55, 2.4) : 2.4;

    // 1. Plinth & Rubber Safety Mat
    const plinth = markNamedPart(makeMesh('playground_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, smooth), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const safetyMat = markNamedPart(makeMesh('playground_safety_mat', makeRoundedBox(L.matW, L.matH, L.matD, 0.025 * S, 2, smooth), matRubber));
    safetyMat.position.set(0, L.plinthH + L.matH * 0.5 - 0.01 * S, 0);
    animGroup.add(safetyMat);

    // 2. Main Play Tower Frame, Deck & Lower Cubby
    const towerNodes = [];
    const postHalfX = L.deckW * 0.5 - L.postSize * 0.5;
    const postHalfZ = L.deckD * 0.5 - L.postSize * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.towerPostH + 0.04 * S, L.postSize, 0.028 * S, 2, 2.5));
    const postCapGeo = makeRoundedBox(L.postSize + 0.04 * S, 0.07 * S, L.postSize + 0.04 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = L.towerX + sx * postHalfX;
            const pz = L.towerZ + sz * postHalfZ;
            const post = makeMesh(`tower_post_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(px, L.matTopY + L.towerPostH * 0.5 - 0.02 * S, pz);
            animGroup.add(post);
            towerNodes.push(post);
            const footing = makeMesh(`tower_post_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, postCapGeo, matSteel);
            footing.position.set(px, L.matTopY + 0.03 * S, pz);
            animGroup.add(footing);
        }
    }
    postGeo.dispose();
    postCapGeo.dispose();

    const deckMesh = markNamedPart(makeMesh('tower_deck_platform', makeRoundedBox(L.deckW - 0.04 * S, L.deckThick, L.deckD - 0.04 * S, 0.03 * S, 2, 2.45), matTimberDark));
    deckMesh.position.set(L.towerX, L.deckY, L.towerZ);
    animGroup.add(deckMesh);
    towerNodes.push(deckMesh);

    // Lower cubby bench & recessed play shop counter on right-lower wall
    const cubbyWallH = 0.62 * S;
    const cubbyBack = makeMesh('cubby_back_kickboard', makeRoundedBox(L.deckW - L.postSize * 1.6, cubbyWallH, 0.07 * S, 0.016 * S, 1, 2.5), matTimber);
    cubbyBack.position.set(L.towerX, L.matTopY + cubbyWallH * 0.5 - 0.01 * S, L.towerZ - postHalfZ);
    const cubbyBench = makeMesh('cubby_inner_bench', makeRoundedBox(L.deckW - L.postSize * 2.1, 0.07 * S, 0.34 * S, 0.018 * S, 1, 2.5), matAccent);
    cubbyBench.position.set(L.towerX, L.matTopY + 0.34 * S, L.towerZ - postHalfZ + 0.20 * S);
    const cubbyCounter = markNamedPart(makeMesh('cubby_play_counter', makeRecessedPanel(0.16 * S, 0.72 * S, 0.92 * S, 0.08 * S, 0.09 * S, 0.016 * S, { upAxis: '+x' }), matTimber));
    cubbyCounter.position.set(L.towerX + postHalfX, L.matTopY + 0.38 * S, L.towerZ + 0.06 * S);
    const cubbyLedge = makeMesh('cubby_counter_ledge', makeRoundedBox(0.26 * S, 0.06 * S, 1.04 * S, 0.018 * S, 1, 2.5), matAccent);
    cubbyLedge.position.set(L.towerX + postHalfX + 0.03 * S, L.matTopY + 0.76 * S, L.towerZ + 0.06 * S);
    animGroup.add(cubbyBack, cubbyBench, cubbyCounter, cubbyLedge);

    // Upper deck safety balustrades (rear, right, front flanking slide, left flanking ramp)
    const railTopY = L.deckY + 0.74 * S;
    const railBotY = L.deckY + 0.24 * S;
    const balH = railTopY - (L.deckY + L.deckThick * 0.45);
    const balCenterY = L.deckY + L.deckThick * 0.45 + balH * 0.5;
    const balGeo = makeRoundedBox(0.055 * S, balH, 0.055 * S, 0.012 * S, 1, 2.5);

    // Rear (-Z) balustrade
    const rearSpan = L.deckW - L.postSize * 1.4;
    const rearRailGeo = makeRoundedBox(rearSpan, 0.07 * S, 0.065 * S, 0.016 * S, 1, 2.5);
    for (const [ri, ry] of [[1, railTopY], [2, railBotY]]) {
        const r = makeMesh(`balustrade_rear_rail_${ri}`, rearRailGeo, matTimberDark);
        r.position.set(L.towerX, ry, L.towerZ - postHalfZ);
        animGroup.add(r);
    }
    rearRailGeo.dispose();
    for (let bi = -2; bi <= 2; bi++) {
        const bal = makeMesh(`balustrade_rear_picket_${bi + 3}`, balGeo, matAccent);
        bal.position.set(L.towerX + bi * 0.28 * S, balCenterY, L.towerZ - postHalfZ);
        animGroup.add(bal);
    }

    // Right (+X) balustrade
    const sideSpan = L.deckD - L.postSize * 1.4;
    const sideRailGeo = makeRoundedBox(0.065 * S, 0.07 * S, sideSpan, 0.016 * S, 1, 2.5);
    for (const [ri, ry] of [[1, railTopY], [2, railBotY]]) {
        const r = makeMesh(`balustrade_right_rail_${ri}`, sideRailGeo, matTimberDark);
        r.position.set(L.towerX + postHalfX, ry, L.towerZ);
        animGroup.add(r);
    }
    sideRailGeo.dispose();
    for (let bi = -2; bi <= 2; bi++) {
        const bal = makeMesh(`balustrade_right_picket_${bi + 3}`, balGeo, matAccent);
        bal.position.set(L.towerX + postHalfX, balCenterY, L.towerZ + bi * 0.27 * S);
        animGroup.add(bal);
    }

    // Front (+Z) side wings flanking slide opening
    const frontWingW = (L.deckW - L.slideW) * 0.5 - L.postSize * 0.65;
    const frontWingGeo = makeRoundedBox(frontWingW, 0.07 * S, 0.065 * S, 0.016 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const wx = L.towerX + sx * (L.slideW * 0.5 + frontWingW * 0.5 + 0.02 * S);
        const rail = makeMesh(`balustrade_front_wing_${sx > 0 ? 'r' : 'l'}`, frontWingGeo, matTimberDark);
        rail.position.set(wx, railTopY, L.towerZ + postHalfZ);
        const bal = makeMesh(`balustrade_front_picket_${sx > 0 ? 'r' : 'l'}`, balGeo, matAccent);
        bal.position.set(wx, balCenterY, L.towerZ + postHalfZ);
        animGroup.add(rail, bal);
    }
    frontWingGeo.dispose();

    // Left (-X) side wings flanking climbing ramp
    const leftWingD = (L.deckD - L.rampW) * 0.5 - L.postSize * 0.65;
    const leftWingGeo = makeRoundedBox(0.065 * S, 0.07 * S, leftWingD, 0.016 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const wz = L.towerZ + sz * (L.rampW * 0.5 + leftWingD * 0.5 + 0.02 * S);
        const rail = makeMesh(`balustrade_left_wing_${sz > 0 ? 'f' : 'b'}`, leftWingGeo, matTimberDark);
        rail.position.set(L.towerX - postHalfX, railTopY, wz);
        const bal = makeMesh(`balustrade_left_picket_${sz > 0 ? 'f' : 'b'}`, balGeo, matAccent);
        bal.position.set(L.towerX - postHalfX, balCenterY, wz);
        animGroup.add(rail, bal);
    }
    leftWingGeo.dispose();
    balGeo.dispose();

    // 3. Flared Canopy Roof, Gables, Welcome Signboard & Under-Canopy Lantern
    const roofMesh = markNamedPart(makeMesh('tower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.towerX, L.roofBaseY, L.towerZ);
    animGroup.add(roofMesh);
    towerNodes.push(roofMesh);

    const ridgeBeam = makeMesh('tower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.15 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matTimberDark);
    ridgeBeam.position.set(L.towerX, L.roofBaseY + L.pitchH + 0.04 * S, L.towerZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.deckD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.deckW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.018 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tower_gable_${sgn > 0 ? 'r' : 'l'}`, gableGeo, matAccent);
        g.position.set(L.towerX + sgn * (L.deckW * 0.44), L.roofBaseY, L.towerZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front Eave Welcome Signboard + 512px Decal
    const signBoard = markNamedPart(makeMesh('playground_welcome_sign', makeRoundedBox(1.36 * S, 0.34 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTimberDark));
    signBoard.position.set(L.towerX, L.roofBaseY - 0.14 * S, L.towerZ + postHalfZ + 0.11 * S);
    animGroup.add(signBoard);

    const signDecalMat = makeCanvasDecal('mat_pg_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.roof;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.accent;
        ctx2d.beginPath();
        ctx2d.arc(68, h * 0.5, 28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.arc(w - 68, h * 0.5, 28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#2E333B';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUNNY PARK', w * 0.5, h * 0.52, w - 190);
    }, { width: 512, height: 144, roughness: 0.45, metalness: 0.04 });
    mountSurfaceDecal('playground_welcome_decal', signBoard, signDecalMat, [1.22 * S, 0.26 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // Under-canopy warm lantern
    makeStrutBetween('canopy_lantern_stem', [L.towerX, L.roofBaseY + L.pitchH * 0.65, L.towerZ], [L.towerX, L.roofBaseY + 0.18 * S, L.towerZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    const canopyLanternCap = makeMesh('canopy_lantern_cap', makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.02 * S, 1, 2.5), matBrass);
    canopyLanternCap.position.set(L.towerX, L.roofBaseY + 0.18 * S, L.towerZ);
    const canopyLanternGlobe = makeMesh('canopy_lantern_globe', new THREE.SphereGeometry(L.rGlobe * 0.72, 10, 8), matGlow, false);
    canopyLanternGlobe.position.set(L.towerX, L.roofBaseY + 0.07 * S, L.towerZ);
    animGroup.add(canopyLanternCap, canopyLanternGlobe);

    // 4. Sculpted Wave Slide (+Z Front)
    const slideNodes = [];
    const sHalfW = L.slideW * 0.5;
    const sWallT = 0.07 * S;
    const sRimH = 0.17 * S;
    const sBotT = 0.07 * S;
    const slideProfile = [
        [-sHalfW, -sBotT], [sHalfW, -sBotT],
        [sHalfW + 0.02 * S, sRimH], [sHalfW - sWallT, sRimH],
        [sHalfW - sWallT, 0], [-(sHalfW - sWallT), 0],
        [-(sHalfW - sWallT), sRimH], [-(sHalfW + 0.02 * S), sRimH]
    ];
    const slidePath = [];
    const slideStations = [];
    const slideTopY = L.deckY + 0.04 * S;
    const slideBotY = L.matTopY + 0.15 * S;
    for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const pz = L.slideStartZ + t * L.slideLen;
        const drop = 0.5 - 0.5 * Math.cos(t * Math.PI);
        const wave = Math.sin(t * Math.PI * 2) * 0.075 * S * Math.sin(t * Math.PI);
        const py = slideTopY * (1 - drop) + slideBotY * drop + wave;
        slidePath.push([L.towerX, py, pz]);
        slideStations.push({ t, profile: slideProfile, scaleX: 1, scaleY: 1 });
    }
    const slideChuteGeo = makeLoftSurface(slidePath, slideStations, {
        tubularSeg: 16, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false
    });
    const slideChute = markNamedPart(makeMesh('playground_wave_slide', slideChuteGeo, matSlide));
    animGroup.add(slideChute);
    slideNodes.push(slideChute);
    slideChuteGeo.dispose();

    const slideEntryArch = makeMesh('slide_entry_hood', makeRoundedBox(L.slideW + 0.12 * S, 0.18 * S, 0.24 * S, 0.04 * S, 2, 2.4), matSlide);
    slideEntryArch.position.set(L.towerX, railTopY + 0.06 * S, L.towerZ + postHalfZ + 0.02 * S);
    animGroup.add(slideEntryArch);
    slideNodes.push(slideEntryArch);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`slide_entry_rail_${sx > 0 ? 'r' : 'l'}`,
            [L.towerX + sx * (sHalfW + 0.02 * S), L.deckY + 0.12 * S, L.towerZ + postHalfZ],
            [L.towerX + sx * (sHalfW + 0.02 * S), railTopY + 0.04 * S, L.towerZ + postHalfZ],
            0.03 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`slide_landing_leg_${sx > 0 ? 'r' : 'l'}`,
            [L.towerX + sx * (sHalfW - 0.08 * S), slideBotY - 0.02 * S, L.slideEndZ - 0.14 * S],
            [L.towerX + sx * (sHalfW - 0.08 * S), L.matTopY - 0.02 * S, L.slideEndZ - 0.14 * S],
            0.035 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    }

    // 5. Left (-X) Climbing Ramp with Sculpted Holds
    const rampTopX = L.towerX - L.deckW * 0.5 + 0.04 * S;
    const rampBotX = rampTopX - L.rampRun;
    const rampDX = rampTopX - rampBotX;
    const rampDY = L.deckY - L.matTopY;
    const rampLen = Math.hypot(rampDX, rampDY);
    const rampAngle = Math.atan2(rampDY, rampDX);
    const rampMidX = (rampTopX + rampBotX) * 0.5;
    const rampMidY = (L.deckY + L.matTopY) * 0.5;

    const rampMesh = markNamedPart(makeMesh('playground_climbing_ramp', makeRoundedBox(rampLen + 0.08 * S, 0.11 * S, L.rampW, 0.025 * S, 2, 2.45), matTimber));
    rampMesh.position.set(rampMidX, rampMidY, L.towerZ);
    rampMesh.rotation.z = rampAngle;
    animGroup.add(rampMesh);
    towerNodes.push(rampMesh);

    const holdMats = [matRoof, matSlide, matAccent];
    const holdGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.25 });
    for (let hi = 0; hi < 8; hi++) {
        const u = (hi + 0.8) / 8.8;
        const hx = rampBotX + u * rampDX;
        const hy = L.matTopY + u * rampDY;
        const hz = L.towerZ + ((hi % 2 === 0 ? -1 : 1) * 0.18 + (rand() - 0.5) * 0.06) * S;
        const nx = -Math.sin(rampAngle);
        const ny = Math.cos(rampAngle);
        const hold = makeMesh(`climbing_hold_${hi + 1}`, holdGeo, holdMats[hi % holdMats.length]);
        hold.position.set(hx + nx * 0.06 * S, hy + ny * 0.06 * S, hz);
        hold.rotation.z = rampAngle;
        animGroup.add(hold);
    }
    holdGeo.dispose();

    for (const sz of [-1, 1]) {
        makeStrutBetween(`ramp_grab_handle_${sz > 0 ? 'f' : 'b'}`,
            [L.towerX - postHalfX, L.deckY + 0.12 * S, L.towerZ + sz * (L.rampW * 0.5 + 0.02 * S)],
            [L.towerX - postHalfX, railTopY, L.towerZ + sz * (L.rampW * 0.5 + 0.02 * S)],
            0.026 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    }

    // 6. Back (-Z) Activity Spinner Panel & Fireman's Pole (Back-3/4 Polish)
    const panelZ = L.towerZ - postHalfZ - 0.09 * S;
    const discGeo = makeRoundedBox(0.18 * S, 0.18 * S, 0.07 * S, 0.04 * S, 2, 2.4);
    for (let row = 0; row < 2; row++) {
        const ry = L.matTopY + (0.64 + row * 0.34) * S;
        makeStrutBetween(`activity_rod_${row + 1}`,
            [L.towerX - 0.52 * S, ry, panelZ],
            [L.towerX + 0.52 * S, ry, panelZ],
            0.016 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        for (let col = -1; col <= 1; col++) {
            const disc = makeMesh(`activity_disc_${row + 1}_${col + 2}`, discGeo, holdMats[(row + col + 3) % 3]);
            disc.position.set(L.towerX + col * 0.30 * S, ry, panelZ);
            disc.rotation.z = (rand() - 0.5) * 0.18;
            animGroup.add(disc);
        }
    }
    discGeo.dispose();

    // Fireman's pole on back-left corner
    const poleX = L.towerX - postHalfX - 0.34 * S;
    const poleZ = L.towerZ - postHalfZ + 0.16 * S;
    const polePts = [
        [L.towerX - postHalfX, L.deckY + 0.88 * S, poleZ],
        [poleX + 0.08 * S, L.deckY + 0.88 * S, poleZ],
        [poleX, L.deckY + 0.72 * S, poleZ],
        [poleX, L.matTopY - 0.03 * S, poleZ]
    ];
    const poleGeo = makeTaperedTube(polePts, L.rPole, 14, 8);
    const firemanPole = markNamedPart(makeMesh('playground_fireman_pole', poleGeo, matSlide));
    animGroup.add(firemanPole);
    poleGeo.dispose();

    // 7. Articulated A-Frame Swing Wing (Structure Knob)
    const swingNodes = [];
    if (hasSwingWing) {
        const beamStartX = L.towerX + postHalfX;
        const crossbar = makeStrutBetween('swing_top_crossbar',
            [beamStartX, L.swingBeamY, L.towerZ],
            [L.swingEndX + 0.06 * S, L.swingBeamY, L.towerZ],
            L.rBeam, matSteel, { parent: animGroup, embed: 0.04 * S });
        swingNodes.push(crossbar);

        const apexCap = markNamedPart(makeMesh('swing_aframe_apex', makeRoundedBox(0.24 * S, 0.22 * S, 0.28 * S, 0.04 * S, 2, 2.4), matRoof));
        apexCap.position.set(L.swingEndX, L.swingBeamY, L.towerZ);
        animGroup.add(apexCap);
        swingNodes.push(apexCap);

        const legFootX = L.swingEndX + 0.22 * S;
        for (const sz of [-1, 1]) {
            const leg = makeStrutBetween(`swing_aframe_leg_${sz > 0 ? 'f' : 'b'}`,
                [L.swingEndX, L.swingBeamY, L.towerZ],
                [legFootX, L.matTopY - 0.03 * S, L.towerZ + sz * L.swingSpreadZ],
                L.rPole * 1.15, matSteel, { parent: animGroup, embed: 0.04 * S });
            swingNodes.push(leg);
        }
        const midRatio = 0.52;
        const braceX = L.swingEndX + (legFootX - L.swingEndX) * midRatio;
        const braceY = L.swingBeamY + (L.matTopY - L.swingBeamY) * midRatio;
        const braceHalfZ = L.swingSpreadZ * midRatio;
        makeStrutBetween('swing_aframe_tiebar',
            [braceX, braceY, L.towerZ - braceHalfZ],
            [braceX, braceY, L.towerZ + braceHalfZ],
            L.rPole * 0.85, matSteel, { parent: animGroup, embed: 0.03 * S });

        const chainLen = L.swingBeamY - (L.matTopY + 0.54 * S);
        const seatGeo = makeRoundedBox(0.54 * S, 0.055 * S, 0.24 * S, 0.022 * S, 2, 2.45);
        const collarGeo = makeRoundedBox(0.06 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        const swingXs = [L.towerX + L.deckW * 0.5 + 0.72 * S, L.towerX + L.deckW * 0.5 + 1.56 * S];
        const swingTags = ['l', 'r'];

        for (let si = 0; si < 2; si++) {
            const tag = swingTags[si];
            const swPivot = mountPivotAtLocal(`swing_${tag}_pivot`, animGroup, [swingXs[si], L.swingBeamY, L.towerZ], {
                role: 'swing_pendulum',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-48, 48] },
                idleMotion: { swayAmpDeg: 10, swayHz: 0.55 }
            });
            for (const cx of [-0.22 * S, 0.22 * S]) {
                const col = makeMesh(`swing_${tag}_collar_${cx > 0 ? 'r' : 'l'}`, collarGeo, matBrass);
                col.position.set(cx, 0, 0);
                swPivot.add(col);
                makeStrutBetween(`swing_${tag}_chain_${cx > 0 ? 'r' : 'l'}`,
                    [cx, 0, 0], [cx, -chainLen, 0], L.rChain, matSteel, { parent: swPivot, embed: 0.025 * S });
            }
            const seat = markNamedPart(makeMesh(`swing_${tag}_seat`, seatGeo, si === 0 ? matSlide : matRoof));
            seat.position.set(0, -chainLen, 0);
            swPivot.add(seat);
            swingNodes.push(seat);
        }
        seatGeo.dispose();
        collarGeo.dispose();
    }

    // 8. Park Lamp Post, Mini Bench & Rooftop Pennant Flag (Structure Knob)
    if (hasLampAndBench) {
        // Park Lamp Post (back-right corner, clamped inside plinth)
        const lampX = L.plinthW * 0.5 - 0.52 * S;
        const lampZ = -L.plinthD * 0.5 + 0.58 * S;
        const lampBaseY = L.matTopY;
        const lampH = 2.48 * S;

        const lampBase = makeMesh('park_lamp_pedestal', makeRoundedBox(0.28 * S, 0.34 * S, 0.28 * S, 0.05 * S, 2, 2.5, 0.72), matSteel);
        lampBase.position.set(lampX, lampBaseY + 0.15 * S, lampZ);
        animGroup.add(lampBase);
        makeStrutBetween('park_lamp_post',
            [lampX, lampBaseY + 0.28 * S, lampZ],
            [lampX, lampBaseY + lampH, lampZ],
            [0.055 * S, 0.036 * S], matSteel, { parent: animGroup, embed: 0.04 * S });
        const lampCollar = makeMesh('park_lamp_collar', makeRoundedBox(0.18 * S, 0.08 * S, 0.18 * S, 0.025 * S, 1, 2.5), matBrass);
        lampCollar.position.set(lampX, lampBaseY + lampH, lampZ);
        const lampGlobe = markNamedPart(makeMesh('park_lamp_globe', new THREE.SphereGeometry(L.rGlobe, 12, 10), matGlow, false));
        lampGlobe.position.set(lampX, lampBaseY + lampH + L.rGlobe * 0.85, lampZ);
        const lampCap = makeMesh('park_lamp_cap', makeRoundedBox(0.28 * S, 0.07 * S, 0.28 * S, 0.03 * S, 1, 2.5, 0.45), matSteel);
        lampCap.position.set(lampX, lampBaseY + lampH + L.rGlobe * 1.82, lampZ);
        animGroup.add(lampCollar, lampGlobe, lampCap);

        // Mini Park Bench (front-right, clamped inside safety mat)
        const benchX = L.plinthW * 0.5 - 1.18 * S;
        const benchZ = L.plinthD * 0.5 - 0.82 * S;
        const benchW = 1.18 * S;
        const seatY = L.matTopY + 0.38 * S;
        const legGeo = makeRoundedBox(0.08 * S, 0.40 * S, 0.38 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const leg = makeMesh(`park_bench_leg_${sx > 0 ? 'r' : 'l'}`, legGeo, matSteel);
            leg.position.set(benchX + sx * (benchW * 0.42), L.matTopY + 0.19 * S, benchZ);
            animGroup.add(leg);
            makeStrutBetween(`park_bench_backpost_${sx > 0 ? 'r' : 'l'}`,
                [benchX + sx * (benchW * 0.42), seatY - 0.02 * S, benchZ - 0.16 * S],
                [benchX + sx * (benchW * 0.42), seatY + 0.40 * S, benchZ - 0.24 * S],
                0.028 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        }
        legGeo.dispose();

        const slatGeo = makeRoundedBox(benchW, 0.048 * S, 0.14 * S, 0.015 * S, 1, 2.5);
        for (const [si, dz] of [[1, -0.09 * S], [2, 0.09 * S]]) {
            const slat = makeMesh(`park_bench_seat_${si}`, slatGeo, matTimber);
            slat.position.set(benchX, seatY, benchZ + dz);
            animGroup.add(slat);
        }
        for (const [bi, dy, dz] of [[1, 0.18 * S, -0.20 * S], [2, 0.34 * S, -0.23 * S]]) {
            const bSlat = makeMesh(`park_bench_back_${bi}`, slatGeo, matTimber);
            bSlat.position.set(benchX, seatY + dy, benchZ + dz);
            bSlat.rotation.x = 0.20;
            animGroup.add(bSlat);
        }
        slatGeo.dispose();

        // Rooftop Pennant Flag (Skinned soft cloth on roof ridge)
        const flagPoleX = L.towerX + 0.42 * S;
        const flagBaseY = L.roofBaseY + L.pitchH + 0.08 * S;
        const flagPoleH = 0.72 * S;
        makeStrutBetween('rooftop_flag_pole',
            [flagPoleX, flagBaseY, L.towerZ],
            [flagPoleX, flagBaseY + flagPoleH, L.towerZ],
            0.022 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
        const flagFinial = makeMesh('rooftop_flag_finial', new THREE.SphereGeometry(0.048 * S, 8, 6), matBrass);
        flagFinial.position.set(flagPoleX, flagBaseY + flagPoleH + 0.03 * S, L.towerZ);
        animGroup.add(flagFinial);

        const flagGeo = makeSubdividedSheet(0.62 * S, 0.26 * S, 0.016 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
            curveZ: 0.04 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(0.31 * S, -0.13 * S, 0);
        const flagRig = bindAutoSkinByAxis('rooftop_pennant_flag', flagGeo, matAccent, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(flagPoleX + 0.015 * S, flagBaseY + flagPoleH - 0.14 * S, L.towerZ);
        if (flagRig.mesh) flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();

        addSocket('seat_point_1', animGroup, [benchX, seatY + 0.03 * S, benchZ], [0, 0, 0], { accepts: ['character_rider'] });
    }

    // 9. Cloud-Puff Vinyl Park Bushes (Clamped inside Plinth)
    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.28, scaleY: 0.84, scaleZ: 1.15 });
    const bushCoords = [
        [-L.plinthW * 0.5 + 0.52 * S, -L.plinthD * 0.5 + 0.52 * S, 1.05],
        [-L.plinthW * 0.5 + 0.54 * S, L.plinthD * 0.5 - 0.56 * S, 0.92],
        [L.towerX + 0.45 * S, -L.plinthD * 0.5 + 0.50 * S, 0.88]
    ];
    for (let bi = 0; bi < bushCoords.length; bi++) {
        const [bx, bz, bs] = bushCoords[bi];
        const bush = makeMesh(`park_cloud_bush_${bi + 1}`, bushGeo, matGrass);
        bush.scale.set(bs, bs, bs);
        bush.position.set(bx, L.matTopY + 0.16 * S * bs, bz);
        bush.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 10. Mandatory Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.towerX, L.matTopY, L.slideEndZ + 0.28 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.towerX, L.roofBaseY + L.pitchH + 0.14 * S, L.towerZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, safetyMat], { name: 'col_playground_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(towerNodes, { name: 'col_playground_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(slideNodes, { name: 'col_playground_slide', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasSwingWing && swingNodes.length > 0) {
        addAutoCollider(swingNodes, { name: 'col_playground_swings', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}