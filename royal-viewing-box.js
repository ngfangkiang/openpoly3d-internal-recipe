// Asset: royal_viewing_box | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Elevated medieval tournament royal viewing pavilion with flared canopy, twin thrones, heraldic banners, and lantern sconces.
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'royal_viewing_box',
    name: 'Royal Viewing Box',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'seating_platform'],
    sceneTags: ['building', 'pavilion', 'royal', 'viewing_box', 'tournament', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'royal_sapphire', 'emerald_court'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        hasHeraldicBanners: { type: 'boolean', group: 'structure', default: true },
        hasLanternSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Crown Box', values: { colorway: 'crimson_gold', accentColor: '', footprintWidth: 4.8, hasHeraldicBanners: true, hasLanternSconces: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Stand', values: { colorway: 'crimson_gold', accentColor: '', footprintWidth: 4.0, hasHeraldicBanners: false, hasLanternSconces: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Pavilion', values: { colorway: 'royal_sapphire', accentColor: '', footprintWidth: 5.6, hasHeraldicBanners: true, hasLanternSconces: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Gala Box', values: { colorway: 'emerald_court', accentColor: '#FF9E2C', footprintWidth: 4.8, hasHeraldicBanners: false, hasLanternSconces: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Banner Gallery', values: { colorway: 'royal_sapphire', accentColor: '#FFBE42', footprintWidth: 5.2, hasHeraldicBanners: true, hasLanternSconces: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['jousting_tilt_barrier', 'medieval_heraldic_tent', 'royal_throne_chair', 'tournament_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'royal_sapphire', 'emerald_court'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.6, 4.8);
    const hasHeraldicBanners = options.hasHeraldicBanners !== undefined ? Boolean(options.hasHeraldicBanners) : true;
    const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasHeraldicBanners, hasLanternSconces, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gold: { velvet: '#A82638', roof: '#8A2433', timber: '#6E4726', stone: '#7C838E', trim: '#D9A74A', glow: '#FF9E2C' },
        royal_sapphire: { velvet: '#2757B8', roof: '#244278', timber: '#5C3B22', stone: '#818996', trim: '#E0B454', glow: '#FFAD3B' },
        emerald_court: { velvet: '#276B4B', roof: '#20523B', timber: '#634124', stone: '#76807C', trim: '#D6A84C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthHVal = 0.24 * S;
    const stageHVal = 1.04 * S;
    const stageBaseYVal = plinthHVal - 0.02 * S;
    const deckYVal = stageBaseYVal + stageHVal;
    const deckThickVal = 0.16 * S;
    const deckTopYVal = deckYVal + deckThickVal - 0.02 * S;
    const pillarHVal = 2.38 * S;
    const eaveYVal = deckTopYVal + pillarHVal;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 0.96) * S,
        plinthH: plinthHVal,
        plinthD: 4.50 * S,
        stageW: footprintWidth * S,
        stageH: stageHVal,
        stageD: 2.58 * S,
        stageZ: 0.22 * S,
        stageBaseY: stageBaseYVal,
        deckW: (footprintWidth + 0.24) * S,
        deckH: deckThickVal,
        deckD: 2.82 * S,
        deckY: deckYVal,
        deckTopY: deckTopYVal,
        pillarH: pillarHVal,
        eaveY: eaveYVal,
        railH: 0.82 * S,
        roofW: (footprintWidth + 1.02) * S,
        roofD: 3.58 * S,
        pitchH: 1.62 * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.12) * S,
        stairX: -footprintWidth * 0.16 * S,
        stairW: 1.18 * S,
        hasHeraldicBanners,
        hasLanternSconces
    });

    const matStone = makeMat('mat_royal_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matTimber = makeMat('mat_royal_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matVelvet = makeMat('mat_royal_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_royal_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_royal_brass', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_royal_iron', 'metal_hardware', { color: '#383E48', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matCream = makeMat('mat_royal_cream', 'secondary_trim', { color: '#F2E7D3', roughness: 0.72, metalness: 0.02 });
    const matFoliage = makeMat('mat_royal_foliage', 'primary_surface', { color: '#4B9B42', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_royal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_royal_velvet) matByName.mat_royal_velvet.color.set(p.velvet);
        if (matByName.mat_royal_roof) matByName.mat_royal_roof.color.set(p.roof);
        if (matByName.mat_royal_timber) matByName.mat_royal_timber.color.set(p.timber);
        if (matByName.mat_royal_stone) matByName.mat_royal_stone.color.set(p.stone);
        if (matByName.mat_royal_brass) matByName.mat_royal_brass.color.set(p.trim);
        if (matByName.mat_royal_glow) {
            matByName.mat_royal_glow.color.set(g);
            setDayEmissive(matByName.mat_royal_glow, g, 0.18);
            setNightEmissive(matByName.mat_royal_glow, g, 1.55);
        }
    });

    // --- 1. Plinth & Tapered Stone Viewing Stage ---
    const plinth = markNamedPart(makeMesh('royal_box_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stageCore = markNamedPart(makeMesh('royal_box_stage', makeRoundedBox(L.stageW, L.stageH, L.stageD, 0.06 * S, 2, 2.45, 0.95), matStone));
    stageCore.position.set(0, L.stageBaseY + L.stageH * 0.5, L.stageZ);
    animGroup.add(stageCore);

    const stageFrontZ = L.stageZ + L.stageD * 0.5;
    const stageRearZ = L.stageZ - L.stageD * 0.5;

    // Front undercroft stone buttresses & recessed heraldic bays (proud of tapered wall)
    const bayCount = 3;
    const baySpan = (L.stageW - 0.64 * S) / bayCount;
    const bayPanelGeo = makeRecessedPanel(baySpan * 0.80, L.stageH * 0.68, 0.16 * S, 0.09 * S, 0.065 * S, 0.018 * S);
    for (let bi = 0; bi < bayCount; bi++) {
        const bx = -L.stageW * 0.5 + 0.32 * S + baySpan * (bi + 0.5);
        const bay = makeMesh(`stage_front_bay_${bi + 1}`, bayPanelGeo, matCream);
        bay.position.set(bx, L.stageBaseY + L.stageH * 0.48, stageFrontZ + 0.03 * S);
        animGroup.add(bay);
    }
    bayPanelGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.stageH * 0.94, 0.24 * S, 0.03 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const bt = makeMesh(`stage_buttress_${sgn > 0 ? 'l' : 'r'}`, buttressGeo, matStone);
        bt.position.set(sgn * (L.stageW * 0.47), L.stageBaseY + L.stageH * 0.47, stageFrontZ + 0.02 * S);
        animGroup.add(bt);
    }
    buttressGeo.dispose();

    // Timber overhanging deck & velvet carpet
    const deckMesh = markNamedPart(makeMesh('royal_box_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.45)), matTimber));
    deckMesh.position.set(0, L.deckY + L.deckH * 0.5 - 0.02 * S, L.stageZ);
    animGroup.add(deckMesh);

    const carpetMesh = markNamedPart(makeMesh('royal_box_carpet', makeRoundedBox(L.stageW * 0.78, 0.032 * S, L.stageD * 0.76, 0.012 * S, 1, 2.5), matVelvet));
    carpetMesh.position.set(0, L.deckTopY + 0.012 * S, L.stageZ + 0.04 * S);
    animGroup.add(carpetMesh);

    // --- 2. Rear Ceremonial Entry Stairs (clamped inside plinth -Z) ---
    const stepCount = 4;
    const totalRise = L.deckTopY - L.plinthH;
    const stepRise = totalRise / stepCount;
    const stepRun = 0.22 * S;
    for (let si = 0; si < stepCount; si++) {
        const sH = totalRise - si * stepRise;
        const sZ = stageRearZ - stepRun * (si + 0.5) + 0.02 * S;
        const sW = L.stairW - si * 0.012 * S;
        const step = makeMesh(`rear_stair_step_${si + 1}`, makeRoundedBox(sW, sH, stepRun + 0.015 * S, 0.025 * S, 1, 2.5), matStone);
        step.position.set(L.stairX, L.plinthH + sH * 0.5 - 0.01 * S, sZ);
        animGroup.add(step);
    }
    const stairEndZ = stageRearZ - stepRun * stepCount;
    const cheekPts = [
        [0, 0],
        [stepRun * stepCount + 0.08 * S, 0],
        [stepRun * stepCount + 0.08 * S, stepRise * 1.15],
        [0, totalRise + 0.14 * S]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, 0.14 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`rear_stair_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
        cheek.position.set(L.stairX + sgn * (L.stairW * 0.5 + 0.07 * S), L.plinthH - 0.01 * S, stageRearZ + 0.02 * S);
        cheek.rotation.y = Math.PI;
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // --- 3. Four Corner Carved Pillars, Rear Paneled Backboard & Balustrades ---
    const postX = L.stageW * 0.45;
    const postFrontZ = L.stageZ + L.stageD * 0.44;
    const postRearZ = L.stageZ - L.stageD * 0.44;

    const pillarShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.pillarH, 0.22 * S, 0.035 * S, 2, 2.5));
    const pillarBaseGeo = makeRoundedBox(0.30 * S, 0.18 * S, 0.30 * S, 0.03 * S, 2, 2.45);
    const pillarCapGeo = makeRoundedBox(0.32 * S, 0.16 * S, 0.32 * S, 0.03 * S, 2, 2.45);
    for (const [tag, px, pz] of [
        ['fl', postX, postFrontZ],
        ['fr', -postX, postFrontZ],
        ['bl', postX, postRearZ],
        ['br', -postX, postRearZ]
    ]) {
        const pShaft = markNamedPart(makeMesh(`royal_pillar_${tag}`, pillarShaftGeo, matTimber));
        pShaft.position.set(px, L.deckTopY + L.pillarH * 0.5 - 0.02 * S, pz);
        const pBase = makeMesh(`royal_pillar_base_${tag}`, pillarBaseGeo, matStone);
        pBase.position.set(px, L.deckTopY + 0.08 * S, pz);
        const pCap = makeMesh(`royal_pillar_cap_${tag}`, pillarCapGeo, matBrass);
        pCap.position.set(px, L.eaveY - 0.09 * S, pz);
        animGroup.add(pShaft, pBase, pCap);
    }
    pillarShaftGeo.dispose(); pillarBaseGeo.dispose(); pillarCapGeo.dispose();

    // Top perimeter tie beams
    const frontHeader = makeMesh('pavilion_header_front', bakeConvexEdgeHighlight(makeRoundedBox(postX * 2 + 0.28 * S, 0.22 * S, 0.20 * S, 0.03 * S, 2, 2.5)), matTimber);
    frontHeader.position.set(0, L.eaveY - 0.10 * S, postFrontZ);
    const rearHeader = makeMesh('pavilion_header_rear', bakeConvexEdgeHighlight(makeRoundedBox(postX * 2 + 0.28 * S, 0.22 * S, 0.20 * S, 0.03 * S, 2, 2.5)), matTimber);
    rearHeader.position.set(0, L.eaveY - 0.10 * S, postRearZ);
    animGroup.add(frontHeader, rearHeader);

    const sideHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, (postFrontZ - postRearZ) - 0.16 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const sh = makeMesh(`pavilion_header_${sgn > 0 ? 'l' : 'r'}`, sideHeaderGeo, matTimber);
        sh.position.set(sgn * postX, L.eaveY - 0.10 * S, L.stageZ);
        animGroup.add(sh);
    }
    sideHeaderGeo.dispose();

    // Rear paneled backboard wall (leaves stair doorway open on -X side)
    const backWallLeftX = L.stairX + L.stairW * 0.5 + 0.12 * S;
    const backWallW = Math.max(0.95 * S, (postX - 0.10 * S) - backWallLeftX);
    const backWallCenterX = backWallLeftX + backWallW * 0.5;
    const backWall = markNamedPart(makeMesh('royal_rear_screen', makeRecessedPanel(backWallW, L.pillarH * 0.86, 0.18 * S, 0.12 * S, 0.06 * S, 0.02 * S), matTimber));
    backWall.position.set(backWallCenterX, L.deckTopY + L.pillarH * 0.43 - 0.01 * S, postRearZ);
    animGroup.add(backWall);

    const backPanelTapestry = makeMesh('royal_rear_tapestry', makeRoundedBox(backWallW * 0.72, L.pillarH * 0.62, 0.04 * S, 0.01 * S, 1, 2.5), matVelvet);
    backPanelTapestry.position.set(backWallCenterX, L.deckTopY + L.pillarH * 0.44, postRearZ + 0.04 * S);
    animGroup.add(backPanelTapestry);

    // Turned balustrade lathe geometry (watertight closed ends)
    const balH = L.railH - 0.16 * S;
    const rBal = 0.042 * S;
    const balGeo = makeLatheProfile([
        [0, 0], [rBal * 1.15, 0], [rBal * 1.15, balH * 0.14], [rBal * 0.68, balH * 0.24],
        [rBal * 1.18, balH * 0.48], [rBal * 0.65, balH * 0.74], [rBal * 1.12, balH * 0.88],
        [rBal * 1.12, balH], [0, balH]
    ], 10);

    // Front balustrade rails + balusters
    const frontSpan = postX * 2 - 0.20 * S;
    const frontRailTop = markNamedPart(makeMesh('balustrade_front_top', bakeConvexEdgeHighlight(makeRoundedBox(frontSpan, 0.10 * S, 0.16 * S, 0.025 * S, 2, 2.5)), matBrass));
    frontRailTop.position.set(0, L.deckTopY + L.railH, postFrontZ);
    const frontRailBot = makeMesh('balustrade_front_bot', makeRoundedBox(frontSpan, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTimber);
    frontRailBot.position.set(0, L.deckTopY + 0.05 * S, postFrontZ);
    animGroup.add(frontRailTop, frontRailBot);

    const frontBalCount = Math.max(6, Math.round(frontSpan / (0.42 * S)));
    for (let i = 0; i < frontBalCount; i++) {
        const bx = -frontSpan * 0.44 + (i / (frontBalCount - 1)) * frontSpan * 0.88;
        const b = makeMesh(`baluster_front_${i + 1}`, balGeo, matCream);
        b.position.set(bx, L.deckTopY + 0.09 * S, postFrontZ);
        animGroup.add(b);
    }

    // Side balustrades
    const sideSpan = (postFrontZ - postRearZ) - 0.20 * S;
    const sideRailTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, sideSpan, 0.025 * S, 2, 2.5));
    const sideRailBotGeo = makeRoundedBox(0.12 * S, 0.10 * S, sideSpan, 0.02 * S, 1, 2.5);
    const sideBalCount = 5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const st = makeMesh(`balustrade_side_top_${tag}`, sideRailTopGeo, matBrass);
        st.position.set(sgn * postX, L.deckTopY + L.railH, L.stageZ);
        const sb = makeMesh(`balustrade_side_bot_${tag}`, sideRailBotGeo, matTimber);
        sb.position.set(sgn * postX, L.deckTopY + 0.05 * S, L.stageZ);
        animGroup.add(st, sb);
        for (let i = 0; i < sideBalCount; i++) {
            const bz = postRearZ + 0.30 * S + (i / (sideBalCount - 1)) * (sideSpan - 0.40 * S);
            const b = makeMesh(`baluster_${tag}_${i + 1}`, balGeo, matCream);
            b.position.set(sgn * postX, L.deckTopY + 0.09 * S, bz);
            animGroup.add(b);
        }
    }
    sideRailTopGeo.dispose(); sideRailBotGeo.dispose(); balGeo.dispose();

    // Front central heraldic drapery & 512px crest decal
    const drapeW = 1.24 * S, drapeH = 0.86 * S;
    const frontDrape = markNamedPart(makeMesh('royal_front_drape', makeRoundedBox(drapeW, drapeH, 0.09 * S, 0.025 * S, 2, 2.4), matVelvet));
    frontDrape.position.set(0, L.deckTopY + L.railH * 0.52, postFrontZ + 0.10 * S);
    animGroup.add(frontDrape);

    const drapeTrim = makeMesh('royal_front_drape_trim', makeRoundedBox(drapeW + 0.06 * S, 0.08 * S, 0.11 * S, 0.02 * S, 1, 2.5), matBrass);
    drapeTrim.position.set(0, L.deckTopY + L.railH * 0.52 - drapeH * 0.46, postFrontZ + 0.10 * S);
    animGroup.add(drapeTrim);

    const heraldryMat = makeCanvasDecal('mat_royal_heraldry_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.velvet,
            primaryColor: pal.trim,
            accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('royal_box_heraldry_crest', frontDrape, heraldryMat, [0.68 * S, 0.68 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // --- 4. Interior Twin Royal Thrones & Asymmetric Herald's Side Table ---
    const daisH = 0.10 * S;
    const dais = makeMesh('royal_throne_dais', makeRoundedBox(2.26 * S, daisH, 1.12 * S, 0.03 * S, 2, 2.45), matTimber);
    dais.position.set(0.08 * S, L.deckTopY + daisH * 0.5 - 0.01 * S, L.stageZ - 0.18 * S);
    animGroup.add(dais);

    const throneY = L.deckTopY + daisH - 0.01 * S;
    const throneBaseGeo = makeRoundedBox(0.76 * S, 0.42 * S, 0.68 * S, 0.04 * S, 2, 2.4);
    const throneCushGeo = makeRoundedBox(0.64 * S, 0.14 * S, 0.56 * S, 0.045 * S, 2, 2.35);
    const throneBackGeo = makeRoundedBox(0.74 * S, 1.06 * S, 0.16 * S, 0.045 * S, 2, 2.4);
    const throneBackPadGeo = makeRoundedBox(0.56 * S, 0.84 * S, 0.08 * S, 0.035 * S, 2, 2.35);
    const throneArmGeo = makeRoundedBox(0.11 * S, 0.24 * S, 0.62 * S, 0.03 * S, 2, 2.45);
    const throneCrownGeo = makeRoundedBox(0.42 * S, 0.18 * S, 0.12 * S, 0.03 * S, 2, 2.45);

    for (const [ti, tx] of [[1, -0.46 * S], [2, 0.62 * S]]) {
        const tz = L.stageZ - 0.18 * S;
        const tBase = markNamedPart(makeMesh(`royal_throne_${ti}`, throneBaseGeo, matTimber));
        tBase.position.set(tx, throneY + 0.21 * S, tz);
        const tCush = makeMesh(`royal_throne_cushion_${ti}`, throneCushGeo, matVelvet);
        tCush.position.set(tx, throneY + 0.44 * S, tz + 0.02 * S);
        const tBack = makeMesh(`royal_throne_back_${ti}`, throneBackGeo, matTimber);
        tBack.position.set(tx, throneY + 0.86 * S, tz - 0.26 * S);
        const tPad = makeMesh(`royal_throne_pad_${ti}`, throneBackPadGeo, matVelvet);
        tPad.position.set(tx, throneY + 0.88 * S, tz - 0.18 * S);
        const tCrown = makeMesh(`royal_throne_crown_${ti}`, throneCrownGeo, matBrass);
        tCrown.position.set(tx, throneY + 1.44 * S, tz - 0.26 * S);
        animGroup.add(tBase, tCush, tBack, tPad, tCrown);
        for (const asgn of [-1, 1]) {
            const arm = makeMesh(`royal_throne_arm_${ti}_${asgn > 0 ? 'l' : 'r'}`, throneArmGeo, matTimber);
            arm.position.set(tx + asgn * 0.34 * S, throneY + 0.50 * S, tz);
            animGroup.add(arm);
        }
    }
    throneBaseGeo.dispose(); throneCushGeo.dispose(); throneBackGeo.dispose();
    throneBackPadGeo.dispose(); throneArmGeo.dispose(); throneCrownGeo.dispose();

    // Asymmetric side goblet table + brass chalice on +X interior
    const tableX = postX - 0.54 * S, tableZ = L.stageZ + 0.42 * S;
    const rTab = 0.22 * S;
    const tableGeo = makeLatheProfile([
        [0, 0], [rTab * 0.82, 0], [rTab * 0.78, 0.06 * S], [rTab * 0.26, 0.14 * S],
        [rTab * 0.22, 0.54 * S], [rTab * 1.05, 0.60 * S], [rTab * 1.05, 0.66 * S], [0, 0.66 * S]
    ], 12);
    const sideTable = markNamedPart(makeMesh('royal_goblet_table', tableGeo, matTimber));
    sideTable.position.set(tableX, L.deckTopY - 0.01 * S, tableZ);
    animGroup.add(sideTable);
    tableGeo.dispose();

    const rCup = 0.058 * S;
    const chaliceGeo = makeLatheProfile([
        [0, 0], [rCup * 0.75, 0], [rCup * 0.24, 0.06 * S], [rCup * 0.22, 0.11 * S],
        [rCup * 1.0, 0.16 * S], [rCup * 1.12, 0.24 * S], [0, 0.24 * S]
    ], 10);
    const chalice = makeMesh('royal_chalice', chaliceGeo, matBrass);
    chalice.position.set(tableX, L.deckTopY + 0.64 * S, tableZ);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    // --- 5. Asymmetric Plinth Accents (Clamped strictly inside plinth footprint) ---
    const brazierX = -Math.min(L.stageW * 0.38, L.plinthW * 0.5 - 0.48 * S);
    const brazierZ = Math.min(stageFrontZ + 0.36 * S, L.plinthD * 0.5 - 0.42 * S);
    const rBraz = 0.24 * S;
    const brazierGeo = makeLatheProfile([
        [0, 0], [rBraz * 0.96, 0], [rBraz * 0.86, 0.14 * S], [rBraz * 0.48, 0.26 * S],
        [rBraz * 0.44, 0.58 * S], [rBraz * 1.12, 0.74 * S], [rBraz * 1.20, 0.86 * S], [0, 0.86 * S]
    ], 12);
    const brazierPedestal = markNamedPart(makeMesh('royal_brazier_pedestal', brazierGeo, matIron));
    brazierPedestal.position.set(brazierX, L.plinthH - 0.02 * S, brazierZ);
    animGroup.add(brazierPedestal);
    brazierGeo.dispose();

    const emberCore = makeMesh('royal_brazier_embers', makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.05, scaleY: 0.68, scaleZ: 1.05 }), matGlow, false);
    emberCore.position.set(brazierX, L.plinthH + 0.84 * S, brazierZ);
    animGroup.add(emberCore);

    const planterX = Math.min(L.stageW * 0.38, L.plinthW * 0.5 - 0.52 * S);
    const planterZ = Math.min(stageFrontZ + 0.36 * S, L.plinthD * 0.5 - 0.44 * S);
    const planterBox = markNamedPart(makeMesh('royal_planter_box', makeRoundedBox(0.58 * S, 0.42 * S, 0.54 * S, 0.04 * S, 2, 2.45), matStone));
    planterBox.position.set(planterX, L.plinthH + 0.19 * S, planterZ);
    const topiaryBush = makeMesh('royal_topiary_bush', makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.05, scaleY: 1.18, scaleZ: 1.05 }), matFoliage);
    topiaryBush.position.set(planterX, L.plinthH + 0.58 * S, planterZ);
    animGroup.add(planterBox, topiaryBush);

    // --- 6. Grand Flared Pavilion Canopy Roof, Gables & Crown Finials ---
    const roofBaseY = L.eaveY - 0.04 * S;
    const roofMesh = markNamedPart(makeMesh('royal_canopy_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.stageZ);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('royal_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matBrass));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, L.stageZ);
    animGroup.add(ridgeBeam);

    // Gable pediments strictly conformed to flared roof ('x' ridge axis)
    const gHalfD = (postFrontZ - postRearZ) * 0.52;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`royal_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCream);
        g.position.set(sgn * (postX - 0.02 * S), roofBaseY, L.stageZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Three lathe-turned brass crown finials along ridge
    const rFin = 0.095 * S;
    const finialGeo = makeLatheProfile([
        [0, 0], [rFin * 1.05, 0], [rFin * 0.90, 0.12 * S], [rFin * 0.42, 0.22 * S],
        [rFin * 1.15, 0.38 * S], [rFin * 0.36, 0.56 * S], [rFin * 0.12, 0.86 * S], [0, 0.92 * S]
    ], 12);
    for (const [ftag, fx, sc] of [['c', 0, 1.15], ['l', L.roofW * 0.44, 0.85], ['r', -L.roofW * 0.44, 0.85]]) {
        const fin = makeMesh(`royal_roof_finial_${ftag}`, finialGeo, matBrass);
        fin.position.set(fx, roofBaseY + L.pitchH + 0.12 * S, L.stageZ);
        fin.scale.set(sc, sc, sc);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // --- 7. Structure Knob A: Heraldic Canopy Valance & Corner Pennant Flagpoles ---
    if (L.hasHeraldicBanners) {
        const valY = roofBaseY - 0.16 * S;
        const frontValance = markNamedPart(makeMesh('royal_valance_front', makeRoundedBox(L.roofW * 0.92, 0.26 * S, 0.08 * S, 0.02 * S, 2, 2.4), matVelvet));
        frontValance.position.set(0, valY, L.stageZ + L.roofD * 0.46);
        const rearValance = makeMesh('royal_valance_rear', makeRoundedBox(L.roofW * 0.92, 0.26 * S, 0.08 * S, 0.02 * S, 2, 2.4), matVelvet);
        rearValance.position.set(0, valY, L.stageZ - L.roofD * 0.46);
        animGroup.add(frontValance, rearValance);

        const bannerGeo = makeSubdividedSheet(0.46 * S, 1.12 * S, 0.028 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.06 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const rPole = 0.032 * S;
        const poleTopGeo = makeLatheProfile([[0, 0], [rPole * 1.6, 0.06 * S], [rPole * 0.4, 0.24 * S], [0, 0.28 * S]], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (postX + 0.20 * S);
            const pz = postFrontZ + 0.18 * S;
            makeStrutBetween(`flagpole_bracket_top_${tag}`, [sgn * postX, L.eaveY - 0.28 * S, postFrontZ], [px, L.eaveY - 0.28 * S, pz], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`flagpole_bracket_bot_${tag}`, [sgn * postX, L.eaveY - 1.10 * S, postFrontZ], [px, L.eaveY - 1.10 * S, pz], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`royal_flagpole_${tag}`, [px, L.deckTopY + L.railH * 0.5, pz], [px, L.eaveY + 1.05 * S, pz], rPole, matTimber, { parent: animGroup, embed: 0.02 * S });

            const tip = makeMesh(`flagpole_tip_${tag}`, poleTopGeo, matBrass);
            tip.position.set(px, L.eaveY + 1.03 * S, pz);
            const crossbar = makeMesh(`banner_crossbar_${tag}`, makeRoundedBox(0.54 * S, 0.045 * S, 0.045 * S, 0.012 * S, 1, 2.5), matBrass);
            crossbar.position.set(px, L.eaveY + 0.88 * S, pz + 0.06 * S);
            const banner = markNamedPart(makeMesh(`royal_pennant_banner_${tag}`, bannerGeo, matVelvet));
            banner.position.set(px, L.eaveY + 0.86 * S, pz + 0.06 * S);
            animGroup.add(tip, crossbar, banner);
        }
        bannerGeo.dispose(); poleTopGeo.dispose();
    }

    // --- 8. Structure Knob B: Ornate Wrought-Iron & Brass Lantern Sconces ---
    if (L.hasLanternSconces) {
        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0.02 * S], [0.11 * S, 0.08 * S], [0.03 * S, 0.16 * S], [0, 0.18 * S]
        ], 8);
        const lanCoreGeo = makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.025 * S, 1, 2.5);
        const lanBaseGeo = makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.015 * S, 1, 2.5);
        const lanY = L.deckTopY + 1.62 * S;

        for (const [ltag, lx, lz, outZ] of [
            ['fl', postX, postFrontZ, 0.28 * S],
            ['fr', -postX, postFrontZ, 0.28 * S],
            ['bl', postX, postRearZ, -0.26 * S],
            ['br', -postX, postRearZ, -0.26 * S]
        ]) {
            makeStrutBetween(`sconce_arm_${ltag}`, [lx, lanY + 0.16 * S, lz], [lx, lanY + 0.16 * S, lz + outZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`sconce_brace_${ltag}`, [lx, lanY - 0.12 * S, lz], [lx, lanY + 0.14 * S, lz + outZ * 0.72], 0.018 * S, matIron, { parent: animGroup, embed: 0.025 * S });
            const lCore = markNamedPart(makeMesh(`royal_lantern_core_${ltag}`, lanCoreGeo, matGlow, false));
            lCore.position.set(lx, lanY - 0.04 * S, lz + outZ);
            const lCap = makeMesh(`royal_lantern_cap_${ltag}`, lanCapGeo, matBrass);
            lCap.position.set(lx, lanY + 0.08 * S, lz + outZ);
            const lBase = makeMesh(`royal_lantern_base_${ltag}`, lanBaseGeo, matIron);
            lBase.position.set(lx, lanY - 0.18 * S, lz + outZ);
            animGroup.add(lCore, lCap, lBase);
        }
        lanCapGeo.dispose(); lanCoreGeo.dispose(); lanBaseGeo.dispose();
    }

    // --- 9. Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [L.stairX, L.plinthH, Math.max(stairEndZ - 0.10 * S, -L.plinthD * 0.5 + 0.10 * S)], [0, Math.PI, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.20 * S, L.stageZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('seat_point_1', animGroup, [-0.46 * S, throneY + 0.52 * S, L.stageZ - 0.16 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver'] });
    addSocket('seat_point_2', animGroup, [0.62 * S, throneY + 0.52 * S, L.stageZ - 0.16 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver'] });

    addAutoCollider([plinth, stageCore, deckMesh], { name: 'col_royal_box_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, ridgeBeam], { name: 'col_royal_box_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_royal_box_pavilion',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY + L.pillarH * 0.5, L.stageZ],
        halfExtents: [L.stageW * 0.5, L.pillarH * 0.5, L.stageD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}