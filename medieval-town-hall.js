// Asset: medieval_town_hall | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'medieval_town_hall',
    name: 'Medieval Town Hall',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'clock_tower'],
    sceneTags: ['building', 'town_hall', 'civic', 'medieval', 'clock_tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_slate', options: ['royal_slate', 'burgundy_guild', 'emerald_shire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.4 },
        hasClockTowerAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Slate Town Hall',
            values: { colorway: 'royal_slate', accentColor: '', floors: 2, footprintWidth: 5.4, hasClockTowerAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Village Council House',
            values: { colorway: 'emerald_shire', accentColor: '', floors: 1, footprintWidth: 4.6, hasClockTowerAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Guildhall',
            values: { colorway: 'burgundy_guild', accentColor: '', floors: 2, footprintWidth: 6.2, hasClockTowerAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Civic Hall',
            values: { colorway: 'royal_slate', accentColor: '#FF9E2C', floors: 2, footprintWidth: 5.8, hasClockTowerAndBanner: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Single-Story Bell Hall',
            values: { colorway: 'burgundy_guild', accentColor: '#FFBE42', floors: 1, footprintWidth: 5.8, hasClockTowerAndBanner: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_market_stall', 'medieval_stone_fountain', 'medieval_clock_tower_guard', 'medieval_guild_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_slate', 'burgundy_guild', 'emerald_shire'], 'royal_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 1, 2, 2);
    const footprintWidth = clamp(options.footprintWidth, 4.6, 6.2, 5.4);
    const hasClockTowerAndBanner = options.hasClockTowerAndBanner !== undefined ? Boolean(options.hasClockTowerAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, hasClockTowerAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'nature_structure',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_slate: {
            plaster: '#F0E6D6', stone: '#78808C', timber: '#6B4426',
            roof: '#3B5370', banner: '#2F6FD6', brass: '#D8A64A', glow: '#FF9E2C'
        },
        burgundy_guild: {
            plaster: '#F3E9DC', stone: '#6E737D', timber: '#59351E',
            roof: '#8A303B', banner: '#C93B4B', brass: '#E0AE52', glow: '#FF9E2C'
        },
        emerald_shire: {
            plaster: '#ECE7D9', stone: '#6C7570', timber: '#5E3E24',
            roof: '#2E6648', banner: '#3B8C5A', brass: '#D4A24C', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallHBase = floors === 2 ? 3.85 : 2.55;
    const plinthHVal = 0.30 * S;
    const wallBaseYVal = plinthHVal - 0.02 * S;
    const wallHVal = wallHBase * S;
    const roofBaseYVal = wallBaseYVal + wallHVal - 0.06 * S;
    const pitchHVal = 2.05 * S;
    const wallWVal = footprintWidth * S;
    const wallDVal = 3.8 * S;
    const towerWVal = 1.48 * S;
    const towerHVal = (floors === 2 ? 6.65 : 5.35) * S;

    const L = strictLayout({
        S,
        floors,
        hasClockTowerAndBanner,
        wallTaper: roleProfile.wallTaper || 0.94,
        plinthW: (footprintWidth + 1.25) * S,
        plinthH: plinthHVal,
        plinthD: 5.45 * S,
        wallW: wallWVal,
        wallH: wallHVal,
        wallD: wallDVal,
        wallBaseY: wallBaseYVal,
        dadoH: 0.68 * S,
        roofW: (footprintWidth + 0.96) * S,
        roofD: 4.78 * S,
        pitchH: pitchHVal,
        roofThick: 0.18 * S,
        roofSag: 0.12 * S,
        roofBaseY: roofBaseYVal,
        porticoW: 2.15 * S,
        porticoD: 0.78 * S,
        porticoH: 2.22 * S,
        towerW: towerWVal,
        towerH: towerHVal,
        towerX: wallWVal * 0.34,
        towerZ: -wallDVal * 0.10,
        spireH: 1.75 * S
    });

    const matPlaster = makeMat('mat_hall_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
    });
    const matStone = makeMat('mat_hall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matTimber = makeMat('mat_hall_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matRoof = makeMat('mat_hall_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_hall_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_hall_iron', 'metal_hardware', {
        color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBanner = makeMat('mat_hall_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matFoliage = makeMat('mat_hall_foliage', 'primary_surface', {
        color: '#56A846', roughness: 0.82, metalness: 0.02
    });
    const matGlow = makeMat('mat_hall_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hall_plaster) matByName.mat_hall_plaster.color.set(p.plaster);
        if (matByName.mat_hall_stone) matByName.mat_hall_stone.color.set(p.stone);
        if (matByName.mat_hall_timber) matByName.mat_hall_timber.color.set(p.timber);
        if (matByName.mat_hall_roof) matByName.mat_hall_roof.color.set(p.roof);
        if (matByName.mat_hall_banner) matByName.mat_hall_banner.color.set(p.banner);
        if (matByName.mat_hall_brass) matByName.mat_hall_brass.color.set(p.brass);
        if (matByName.mat_hall_glow) {
            matByName.mat_hall_glow.color.set(g);
            setDayEmissive(matByName.mat_hall_glow, g, 0.20);
            setNightEmissive(matByName.mat_hall_glow, g, 1.50);
        }
    });

    const plinth = markNamedPart(makeMesh('hall_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallMesh = markNamedPart(makeMesh('hall_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneBase = markNamedPart(makeMesh('hall_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, L.dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone));
    stoneBase.position.set(0, L.wallBaseY + L.dadoH * 0.5, 0);
    animGroup.add(stoneBase);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.035 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`hall_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.475), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.475));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    if (L.floors === 2) {
        const beltY = L.wallBaseY + L.wallH * 0.52;
        const beltTaper = 1 - (1 - L.wallTaper) * ((beltY - L.wallBaseY) / L.wallH);
        const beltBeam = makeMesh('hall_timber_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.14 * S, 0.18 * S, L.wallD * beltTaper + 0.14 * S, 0.03 * S, 2, 2.5)), matTimber);
        beltBeam.position.set(0, beltY, 0);
        animGroup.add(beltBeam);
    }

    const roofMesh = markNamedPart(makeMesh('hall_main_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('hall_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const rFinial = 0.09 * S;
    const finialGeo = makeLatheProfile([
        [0, 0], [rFinial, 0.04 * S], [rFinial * 0.65, 0.18 * S],
        [rFinial * 1.15, 0.28 * S], [rFinial * 0.35, 0.44 * S], [0, 0.52 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`hall_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.5 + 0.02 * S), L.roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.465, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`hall_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.45), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const step1 = makeMesh('hall_entry_step_1', makeRoundedBox(2.24 * S, 0.12 * S, 0.72 * S, 0.03 * S, 1, 2.5), matStone);
    step1.position.set(0, L.plinthH + 0.05 * S, L.wallD * 0.5 + 0.38 * S);
    const step2 = makeMesh('hall_entry_step_2', makeRoundedBox(1.88 * S, 0.12 * S, 0.44 * S, 0.03 * S, 1, 2.5), matStone);
    step2.position.set(0, L.plinthH + 0.16 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(step1, step2);

    const doorFrame = markNamedPart(makeMesh('hall_front_door', makeRecessedPanel(1.36 * S, 1.88 * S, 0.26 * S, 0.12 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(0, L.wallBaseY + 1.06 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorMullion = makeMesh('hall_door_mullion', makeRoundedBox(0.08 * S, 1.66 * S, 0.08 * S, 0.015 * S, 1, 2.5), matIron);
    doorMullion.position.set(0, L.wallBaseY + 1.06 * S, L.wallD * 0.5 + 0.02 * S);
    animGroup.add(doorMullion);

    const ringGeo = makeLatheProfile([[0, -0.02 * S], [0.06 * S, -0.02 * S], [0.06 * S, 0.02 * S], [0, 0.02 * S]], 8);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`hall_door_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(sx * 0.24 * S, L.wallBaseY + 0.98 * S, L.wallD * 0.5 + 0.05 * S);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    const porticoZ = L.wallD * 0.5 + 0.62 * S;
    const porticoColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.porticoH, 0.20 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const col = makeMesh(`hall_portico_col_${sx > 0 ? 'l' : 'r'}`, porticoColGeo, matStone);
        col.position.set(sx * (L.porticoW * 0.44), L.plinthH + L.porticoH * 0.5 - 0.02 * S, porticoZ);
        animGroup.add(col);
        makeStrutBetween(`hall_portico_brace_${sx > 0 ? 'l' : 'r'}`, [sx * (L.porticoW * 0.44), L.plinthH + L.porticoH - 0.52 * S, L.wallD * 0.5], [sx * (L.porticoW * 0.44), L.plinthH + L.porticoH - 0.08 * S, porticoZ], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }
    porticoColGeo.dispose();

    const porticoLintel = markNamedPart(makeMesh('hall_portico_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.porticoW + 0.16 * S, 0.34 * S, 0.24 * S, 0.035 * S, 2, 2.5)), matTimber));
    porticoLintel.position.set(0, L.plinthH + L.porticoH + 0.08 * S, porticoZ);
    animGroup.add(porticoLintel);

    const porticoRoof = makeMesh('hall_portico_roof', makeFlaredRoof(L.porticoW + 0.42 * S, 0.62 * S, L.porticoD + 0.46 * S, 0.12 * S, 0.05 * S, { ridgeAxis: 'z' }), matRoof);
    porticoRoof.position.set(0, L.plinthH + L.porticoH + 0.20 * S, L.wallD * 0.5 + 0.36 * S);
    animGroup.add(porticoRoof);

    const heraldryMat = makeCanvasDecal('mat_hall_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('hall_portico_crest', porticoLintel, heraldryMat, [0.54 * S, 0.28 * S], {
        face: '+z', surfaceOffset: 0.014 * S, parent: animGroup
    });

    const lanternBodyGeo = makeRoundedBox(0.18 * S, 0.26 * S, 0.18 * S, 0.025 * S, 1, 2.4);
    const lanternCapGeo = makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const lx = sx * 0.94 * S;
        const ly = L.wallBaseY + 1.72 * S;
        const lz = L.wallD * 0.5 + 0.24 * S;
        makeStrutBetween(`hall_lantern_arm_${sx > 0 ? 'l' : 'r'}`, [lx, ly + 0.16 * S, L.wallD * 0.5 - 0.02 * S], [lx, ly + 0.16 * S, lz], 0.025 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lb = makeMesh(`hall_lantern_glow_${sx > 0 ? 'l' : 'r'}`, lanternBodyGeo, matGlow, false);
        lb.position.set(lx, ly, lz);
        const lc = makeMesh(`hall_lantern_cap_${sx > 0 ? 'l' : 'r'}`, lanternCapGeo, matIron);
        lc.position.set(lx, ly + 0.15 * S, lz);
        animGroup.add(lb, lc);
    }
    lanternBodyGeo.dispose();
    lanternCapGeo.dispose();

    const winFrameGeo = makeRecessedPanel(0.78 * S, 0.92 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [];
    const yFloor1 = L.wallBaseY + 1.48 * S;
    const t1 = 1 - (1 - L.wallTaper) * ((yFloor1 - L.wallBaseY) / L.wallH);
    const fX1 = L.wallW * 0.34;
    winSpecs.push([1, fX1, yFloor1, L.wallD * 0.5 * t1 + 0.02 * S, 0, -slopeZ]);
    winSpecs.push([2, -fX1, yFloor1, L.wallD * 0.5 * t1 + 0.02 * S, 0, -slopeZ]);
    winSpecs.push([3, L.wallW * 0.24, yFloor1, -(L.wallD * 0.5 * t1 + 0.02 * S), Math.PI, -slopeZ]);
    winSpecs.push([4, -L.wallW * 0.24, yFloor1, -(L.wallD * 0.5 * t1 + 0.02 * S), Math.PI, -slopeZ]);
    winSpecs.push([5, L.wallW * 0.5 * t1 + 0.02 * S, yFloor1, 0.42 * S, Math.PI * 0.5, -slopeX]);
    winSpecs.push([6, -(L.wallW * 0.5 * t1 + 0.02 * S), yFloor1, 0.42 * S, -Math.PI * 0.5, -slopeX]);

    if (L.floors === 2) {
        const yFloor2 = L.wallBaseY + 2.98 * S;
        const t2 = 1 - (1 - L.wallTaper) * ((yFloor2 - L.wallBaseY) / L.wallH);
        winSpecs.push([7, 0, yFloor2, L.wallD * 0.5 * t2 + 0.02 * S, 0, -slopeZ]);
        winSpecs.push([8, -fX1, yFloor2, L.wallD * 0.5 * t2 + 0.02 * S, 0, -slopeZ]);
        winSpecs.push([9, 0, yFloor2, -(L.wallD * 0.5 * t2 + 0.02 * S), Math.PI, -slopeZ]);
        winSpecs.push([10, -(L.wallW * 0.5 * t2 + 0.02 * S), yFloor2, -0.35 * S, -Math.PI * 0.5, -slopeX]);

        const balcZ = -(L.wallD * 0.5 * t2 + 0.28 * S);
        const balcDeck = makeMesh('hall_back_balcony_deck', makeRoundedBox(1.56 * S, 0.12 * S, 0.52 * S, 0.025 * S, 1, 2.5), matTimber);
        balcDeck.position.set(0, yFloor2 - 0.52 * S, balcZ);
        const balcRail = makeMesh('hall_back_balcony_rail', makeRoundedBox(1.52 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.5), matTimber);
        balcRail.position.set(0, yFloor2 - 0.08 * S, balcZ - 0.20 * S);
        animGroup.add(balcDeck, balcRail);
        for (const bx of [-0.66 * S, 0, 0.66 * S]) {
            makeStrutBetween(`hall_balc_post_${bx === 0 ? 'c' : (bx > 0 ? 'l' : 'r')}`, [bx, yFloor2 - 0.50 * S, balcZ - 0.20 * S], [bx, yFloor2 - 0.08 * S, balcZ - 0.20 * S], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
    }

    for (const [wi, wx, wy, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`hall_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`hall_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, wy, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`hall_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, wy - 0.48 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    const dormerY = L.roofBaseY + L.pitchH * 0.44;
    for (const [tag, dz, dry] of [['f', L.roofD * 0.26, 0], ['b', -L.roofD * 0.26, Math.PI]]) {
        const dBox = makeMesh(`hall_dormer_${tag}`, makeRoundedBox(0.96 * S, 0.86 * S, 0.92 * S, 0.04 * S, 1, 2.5), matPlaster);
        dBox.position.set(-0.62 * S, dormerY, dz);
        const dRoof = makeMesh(`hall_dormer_roof_${tag}`, makeFlaredRoof(1.18 * S, 0.48 * S, 1.12 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
        dRoof.position.set(-0.62 * S, dormerY + 0.36 * S, dz);
        const dGlass = makeMesh(`hall_dormer_glass_${tag}`, makeRoundedBox(0.52 * S, 0.48 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
        dGlass.position.set(-0.62 * S, dormerY + 0.04 * S, dz + Math.cos(dry) * 0.45 * S);
        animGroup.add(dBox, dRoof, dGlass);
    }

    const planterGeo = makeRoundedBox(0.84 * S, 0.34 * S, 0.44 * S, 0.04 * S, 1, 2.5);
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.38, scaleY: 0.86, scaleZ: 0.95 });
    for (const sx of [-1, 1]) {
        const px = sx * (L.porticoW * 0.5 + 0.72 * S);
        const pz = L.wallD * 0.5 + 0.42 * S;
        const planter = makeMesh(`hall_planter_${sx > 0 ? 'l' : 'r'}`, planterGeo, matStone);
        planter.position.set(px, L.plinthH + 0.15 * S, pz);
        const bush = makeMesh(`hall_shrub_${sx > 0 ? 'l' : 'r'}`, bushGeo, matFoliage);
        bush.position.set(px, L.plinthH + 0.42 * S, pz);
        animGroup.add(planter, bush);
    }
    planterGeo.dispose();
    bushGeo.dispose();

    const chimX = -L.wallW * 0.36;
    const chimZ = -L.wallD * 0.24;
    const chimH = L.wallH + L.pitchH + 0.42 * S;
    const chimney = markNamedPart(makeMesh('hall_side_chimney', makeRoundedBox(0.72 * S, chimH, 0.72 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
    chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('hall_chimney_cap', makeRoundedBox(0.88 * S, 0.20 * S, 0.88 * S, 0.04 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, L.wallBaseY + chimH + 0.04 * S, chimZ);
    animGroup.add(chimney, chimCap);

    const noticeX = -L.wallW * 0.38;
    const noticeZ = L.wallD * 0.5 + 0.44 * S;
    const noticeBoard = markNamedPart(makeMesh('hall_notice_board', makeRoundedBox(0.72 * S, 0.62 * S, 0.10 * S, 0.02 * S, 1, 2.5), matTimber));
    noticeBoard.position.set(noticeX, L.plinthH + 0.86 * S, noticeZ);
    animGroup.add(noticeBoard);
    for (const dx of [-0.28 * S, 0.28 * S]) {
        makeStrutBetween(`hall_notice_post_${dx > 0 ? 'l' : 'r'}`, [noticeX + dx, L.plinthH - 0.02 * S, noticeZ], [noticeX + dx, L.plinthH + 0.88 * S, noticeZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }
    const noticeDecalMat = makeCanvasDecal('mat_hall_notice', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5E6C8';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#7A5430';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#4A2E16';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TOWN DECREE', w * 0.5, 76, w - 64);
        for (let row = 0; row < 4; row++) {
            ctx2d.fillStyle = '#6B4A2B';
            ctx2d.fillRect(48, 108 + row * 28, w - 96 - (row % 2) * 32, 10);
        }
        ctx2d.fillStyle = '#B8323A';
        ctx2d.beginPath();
        ctx2d.arc(w - 64, h - 54, 18, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('hall_notice_parchment', noticeBoard, noticeDecalMat, [0.58 * S, 0.48 * S], {
        face: '+z', surfaceOffset: 0.010 * S, parent: animGroup
    });

    let towerShaft = null;
    if (L.hasClockTowerAndBanner) {
        const tX = L.towerX;
        const tZ = L.towerZ;
        towerShaft = markNamedPart(makeMesh('hall_clock_tower', makeRoundedBox(L.towerW, L.towerH, L.towerW, 0.07 * S, 2, 2.45, 0.92), matStone));
        towerShaft.position.set(tX, L.wallBaseY + L.towerH * 0.5, tZ);
        animGroup.add(towerShaft);

        const towerTopY = L.wallBaseY + L.towerH;
        const towerCornice = makeMesh('hall_tower_cornice', makeRoundedBox(L.towerW + 0.22 * S, 0.22 * S, L.towerW + 0.22 * S, 0.04 * S, 2, 2.5), matStone);
        towerCornice.position.set(tX, towerTopY - 0.06 * S, tZ);
        animGroup.add(towerCornice);

        const belfryH = 0.88 * S;
        const belfryDeckY = towerTopY + 0.04 * S;
        const belfryPostGeo = makeRoundedBox(0.20 * S, belfryH, 0.20 * S, 0.03 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bp = makeMesh(`hall_belfry_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, belfryPostGeo, matTimber);
                bp.position.set(tX + sx * (L.towerW * 0.36), belfryDeckY + belfryH * 0.5, tZ + sz * (L.towerW * 0.36));
                animGroup.add(bp);
            }
        }
        belfryPostGeo.dispose();

        const rBell = 0.24 * S;
        const bellGeo = makeLatheProfile([
            [0, 0], [rBell, 0.02 * S], [rBell * 0.82, 0.14 * S],
            [rBell * 0.62, 0.34 * S], [rBell * 0.42, 0.46 * S], [0, 0.50 * S]
        ], 12);
        const bellMesh = markNamedPart(makeMesh('hall_civic_bell', bellGeo, matBrass));
        bellMesh.position.set(tX, belfryDeckY + 0.22 * S, tZ);
        animGroup.add(bellMesh);
        makeStrutBetween('hall_bell_hanger', [tX, belfryDeckY + belfryH, tZ], [tX, belfryDeckY + 0.68 * S, tZ], 0.035 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const spireBaseY = belfryDeckY + belfryH - 0.04 * S;
        const spireGeo = makeLatheProfile([
            [0, 0], [L.towerW * 0.68, 0.04 * S], [L.towerW * 0.54, L.spireH * 0.28],
            [L.towerW * 0.24, L.spireH * 0.68], [0.06 * S, L.spireH * 0.94], [0, L.spireH]
        ], 4);
        const spireMesh = markNamedPart(makeMesh('hall_tower_spire', spireGeo, matRoof));
        spireMesh.rotation.y = Math.PI * 0.25;
        spireMesh.position.set(tX, spireBaseY, tZ);
        animGroup.add(spireMesh);

        const vaneY = spireBaseY + L.spireH;
        makeStrutBetween('hall_weathervane_mast', [tX, vaneY - 0.12 * S, tZ], [tX, vaneY + 0.58 * S, tZ], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const vaneArrow = makeMesh('hall_weathervane_arrow', makeRoundedBox(0.56 * S, 0.12 * S, 0.04 * S, 0.015 * S, 1, 2.5), matBrass);
        vaneArrow.position.set(tX, vaneY + 0.42 * S, tZ);
        animGroup.add(vaneArrow);

        const clockY = towerTopY - 0.88 * S;
        const rBezel = 0.48 * S;
        const bezelGeo = makeLatheProfile([
            [0, -0.06 * S], [rBezel, -0.06 * S], [rBezel, 0.06 * S], [0, 0.06 * S]
        ], 16);
        const clockMat = makeCanvasDecal('mat_hall_clock_face', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const rad = w * 0.46;
            ctx2d.fillStyle = '#FFF7E4';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#C8963E';
            ctx2d.lineWidth = 18;
            ctx2d.stroke();
            ctx2d.strokeStyle = '#2B2520';
            ctx2d.lineWidth = 8;
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * (rad * 0.74), cy + Math.sin(a) * (rad * 0.74));
                ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.88), cy + Math.sin(a) * (rad * 0.88));
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#1E1A16';
            ctx2d.lineWidth = 14;
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx - rad * 0.42, cy - rad * 0.24);
            ctx2d.stroke();
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.36);
            ctx2d.stroke();
            ctx2d.fillStyle = '#C8963E';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.12,
            dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.08,
            nightEmissive: '#FFE099', nightEmissiveIntensity: 0.95
        });

        const clockBezelF = markNamedPart(makeMesh('hall_clock_bezel_f', bezelGeo, matBrass));
        clockBezelF.rotation.x = Math.PI * 0.5;
        clockBezelF.position.set(tX, clockY, tZ + L.towerW * 0.48);
        animGroup.add(clockBezelF);
        mountSurfaceDecal('hall_clock_face_f', clockBezelF, clockMat, [rBezel * 1.76, rBezel * 1.76], {
            face: '+z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
        });

        const clockBezelL = makeMesh('hall_clock_bezel_l', bezelGeo, matBrass);
        clockBezelL.rotation.z = -Math.PI * 0.5;
        clockBezelL.position.set(tX + L.towerW * 0.48, clockY, tZ);
        animGroup.add(clockBezelL);
        mountSurfaceDecal('hall_clock_face_l', clockBezelL, clockMat, [rBezel * 1.76, rBezel * 1.76], {
            face: '+x', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
        });
        bezelGeo.dispose();

        const bannerX = L.wallW * 0.24;
        const bannerTopY = L.wallBaseY + L.wallH - 0.36 * S;
        const bannerZ = L.wallD * 0.5 + 0.16 * S;
        makeStrutBetween('hall_banner_bar', [bannerX - 0.42 * S, bannerTopY, bannerZ], [bannerX + 0.42 * S, bannerTopY, bannerZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('hall_banner_mount', [bannerX, bannerTopY, L.wallD * 0.5 - 0.04 * S], [bannerX, bannerTopY, bannerZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const bannerGeo = makeSubdividedSheet(0.68 * S, 1.28 * S, 0.018 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.82, curveZ: 0.06 * S, pleatAmp: 0.016 * S, pleatCount: 3, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('hall_civic_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup, shadow: true
        });
        bannerRig.group.position.set(bannerX, bannerTopY - 0.02 * S, bannerZ);
        bannerRig.mesh.receiveShadow = false;
        markNamedPart(bannerRig.mesh);
        for (let bi = 0; bi < bannerRig.bones.length; bi++) {
            registerJoint(bannerRig.bones[bi], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-14, 14] }
            });
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.68 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.20 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.wallW * 0.24, L.wallBaseY + 1.95 * S, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, wallMesh, stoneBase], { name: 'col_hall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_hall_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerShaft) {
        addAutoCollider(towerShaft, { name: 'col_hall_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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