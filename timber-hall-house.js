// Asset: timber_hall_house | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Architectural Diorama: Jettied Half-Timbered Medieval Hall House with Flared Gable Roof
// Contracts: static_diorama | bottom-center | bottom-only | 5-tier PBR | 4-view polish

export const meta = {
    id: 'timber_hall_house',
    name: 'Timber Hall House',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'hall', 'timber', 'medieval', 'village', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'burgundy_hearth', 'forest_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        roofPitch: { type: 'select', group: 'proportion', default: 'steep', options: ['standard', 'steep', 'grand'] },
        hasChimneyAndDormer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aged Oak Hall',
            values: { colorway: 'aged_oak', accentColor: '', footprintWidth: 4.8, roofPitch: 'steep', hasChimneyAndDormer: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Timber Cottage',
            values: { colorway: 'aged_oak', accentColor: '', footprintWidth: 4.0, roofPitch: 'standard', hasChimneyAndDormer: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Guild Hall',
            values: { colorway: 'burgundy_hearth', accentColor: '', footprintWidth: 5.6, roofPitch: 'grand', hasChimneyAndDormer: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Hearthlit Manor Night',
            values: { colorway: 'forest_manor', accentColor: '#FF9E2C', footprintWidth: 5.2, roofPitch: 'steep', hasChimneyAndDormer: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High-Gable Yeoman House',
            values: { colorway: 'burgundy_hearth', accentColor: '#FFBE42', footprintWidth: 4.4, roofPitch: 'grand', hasChimneyAndDormer: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['medieval_stone_well', 'timber_market_stall', 'cobblestone_lantern_post', 'medieval_oak_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak', 'burgundy_hearth', 'forest_manor'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.6, 4.8);
    const roofPitch = pick(options.roofPitch, ['standard', 'steep', 'grand'], 'steep');
    const hasChimneyAndDormer = options.hasChimneyAndDormer !== undefined ? Boolean(options.hasChimneyAndDormer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofPitch, hasChimneyAndDormer, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aged_oak: { plaster: '#F1E7D6', timber: '#6B4423', timberDark: '#4D2F18', stone: '#767E8A', roof: '#465466', banner: '#B83945', glow: '#FF9E2C' },
        burgundy_hearth: { plaster: '#F3EAE0', timber: '#59341E', timberDark: '#3F2414', stone: '#6D717A', roof: '#8A333B', banner: '#D4A24C', glow: '#FF9E2C' },
        forest_manor: { plaster: '#ECE7D9', timber: '#5E3E24', timberDark: '#422B18', stone: '#6B746F', roof: '#2E6347', banner: '#C9483B', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pitchMap = { standard: 1.65, steep: 2.05, grand: 2.38 };
    const pitchH = (pitchMap[roofPitch] || 2.05) * S;
    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.96, 0.94);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.26 * S,
        plinthD: 5.05 * S,
        padH: 0.07 * S,
        wallW: footprintWidth * S,
        groundH: 1.68 * S,
        wallD: 3.35 * S,
        upperW: (footprintWidth + 0.28) * S,
        upperH: 1.36 * S,
        upperD: 3.63 * S,
        roofW: (footprintWidth + 1.22) * S,
        roofD: 4.55 * S,
        pitchH,
        roofThick: 0.17 * S,
        roofSag: 0.11 * S,
        doorX: -0.55 * S,
        wallTaper
    });

    const matPlaster = makeMat('mat_hall_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_hall_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matTimberDark = makeMat('mat_hall_timber_dark', 'secondary_trim', { color: pal.timberDark, roughness: 0.70, metalness: 0.04, microKind: 'wood' });
    const matStone = makeMat('mat_hall_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_hall_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_hall_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGrass = makeMat('mat_hall_grass', 'primary_surface', { color: '#56A846', roughness: 0.85, metalness: 0.02 });
    const matClay = makeMat('mat_hall_clay', 'secondary_trim', { color: '#A8583B', roughness: 0.80, metalness: 0.02 });
    const matIron = makeMat('mat_hall_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_hall_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matLanternGlass = makeMat('mat_hall_lantern_glass', 'glass_clear', {
        color: '#FFF2D6', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_hall_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hall_plaster) matByName.mat_hall_plaster.color.set(p.plaster);
        if (matByName.mat_hall_timber) matByName.mat_hall_timber.color.set(p.timber);
        if (matByName.mat_hall_timber_dark) matByName.mat_hall_timber_dark.color.set(p.timberDark);
        if (matByName.mat_hall_stone) matByName.mat_hall_stone.color.set(p.stone);
        if (matByName.mat_hall_roof) matByName.mat_hall_roof.color.set(p.roof);
        if (matByName.mat_hall_banner) matByName.mat_hall_banner.color.set(p.banner);
        if (matByName.mat_hall_window_glow) {
            matByName.mat_hall_window_glow.color.set(g);
            setDayEmissive(matByName.mat_hall_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_hall_window_glow, g, 1.45);
        }
    });

    // 1. Stepped Miniature Plinth & Courtyard Pad
    const plinth = markNamedPart(makeMesh('hall_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPad = makeMesh('hall_courtyard_pad', makeRoundedBox(L.plinthW - 0.34 * S, L.padH, L.plinthD - 0.34 * S, 0.03 * S, 2, 2.45), matStone);
    yardPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.015 * S, 0);
    animGroup.add(yardPad);

    const wallBaseY = L.plinthH + L.padH - 0.03 * S;

    // 2. Ground Floor Hall & Stone Dado
    const groundWalls = markNamedPart(makeMesh('hall_ground_walls', makeRoundedBox(L.wallW, L.groundH, L.wallD, 0.05 * S, 2, 2.45, 0.96), matPlaster));
    groundWalls.position.set(0, wallBaseY + L.groundH * 0.5, 0);
    animGroup.add(groundWalls);

    const stoneDado = markNamedPart(makeMesh('hall_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.56 * S, L.wallD + 0.12 * S, 0.045 * S, 2, 2.5), matStone));
    stoneDado.position.set(0, wallBaseY + 0.27 * S, 0);
    animGroup.add(stoneDado);

    const groundPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.groundH + 0.04 * S, 0.20 * S, 0.028 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const gp = makeMesh(`ground_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, groundPostGeo, matTimberDark);
            gp.position.set(sx * (L.wallW * 0.485), wallBaseY + L.groundH * 0.5, sz * (L.wallD * 0.485));
            animGroup.add(gp);
        }
    }
    groundPostGeo.dispose();

    // 3. Jettied Upper Timber Story & Corbel Brackets
    const jettyY = wallBaseY + L.groundH - 0.04 * S;
    const bressummer = markNamedPart(makeMesh('hall_jetty_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.08 * S, 0.17 * S, L.upperD + 0.08 * S, 0.03 * S, 2, 2.5)), matTimberDark));
    bressummer.position.set(0, jettyY + 0.05 * S, 0);
    animGroup.add(bressummer);

    const corbelGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.20 * S, 0.025 * S, 1, 2.5);
    const corbelXs = [-L.wallW * 0.36, -L.wallW * 0.12, L.wallW * 0.12, L.wallW * 0.36];
    for (const sz of [-1, 1]) {
        for (const [ci, cx] of corbelXs.entries()) {
            const corbel = makeMesh(`jetty_corbel_${sz > 0 ? 'f' : 'b'}_${ci + 1}`, corbelGeo, matTimber);
            corbel.position.set(cx, jettyY - 0.10 * S, sz * (L.wallD * 0.5 + 0.04 * S));
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    const upperBaseY = jettyY + 0.10 * S;
    const upperWalls = markNamedPart(makeMesh('hall_upper_walls', makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.05 * S, 2, 2.45, L.wallTaper), matPlaster));
    upperWalls.position.set(0, upperBaseY + L.upperH * 0.5, 0);
    animGroup.add(upperWalls);

    const upperPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, L.upperH + 0.04 * S, 0.19 * S, 0.026 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const up = makeMesh(`upper_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, upperPostGeo, matTimber);
            up.position.set(sx * (L.upperW * 0.48), upperBaseY + L.upperH * 0.5, sz * (L.upperD * 0.48));
            animGroup.add(up);
        }
    }
    upperPostGeo.dispose();

    // Half-timber vertical studs and diagonal braces on front & back upper story
    const studGeo = makeRoundedBox(0.12 * S, L.upperH + 0.02 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    const upperMidTaper = 1 - (1 - L.wallTaper) * 0.5;
    for (const sz of [-1, 1]) {
        const zStud = sz * (L.upperD * 0.5 * upperMidTaper + 0.015 * S);
        const midStud = makeMesh(`upper_center_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matTimber);
        midStud.position.set(0, upperBaseY + L.upperH * 0.5, zStud);
        animGroup.add(midStud);

        for (const sx of [-1, 1]) {
            const zBot = sz * (L.upperD * 0.5 + 0.012 * S);
            const zTop = sz * (L.upperD * 0.5 * L.wallTaper + 0.012 * S);
            makeStrutBetween(
                `timber_brace_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.upperW * 0.46), upperBaseY + 0.06 * S, zBot],
                [sx * (L.upperW * 0.24), upperBaseY + L.upperH - 0.06 * S, zTop],
                0.052 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    studGeo.dispose();

    const eavesPlate = makeMesh('hall_eaves_plate', makeRoundedBox(L.upperW + 0.10 * S, 0.15 * S, L.upperD + 0.10 * S, 0.028 * S, 2, 2.5), matTimberDark);
    eavesPlate.position.set(0, upperBaseY + L.upperH - 0.02 * S, 0);
    animGroup.add(eavesPlate);

    // 4. Steep Flared Roof, Ridge Beam, Finials & Matching X-Axis Gable Walls
    const roofBaseY = upperBaseY + L.upperH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('hall_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('hall_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimberDark));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.09 * S, 0.12 * S], [0.045 * S, 0.26 * S], [0.07 * S, 0.36 * S], [0.02 * S, 0.48 * S], [0, 0.52 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const finial = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        finial.position.set(sx * (L.roofW * 0.49), roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const gHalfD = L.upperD * 0.475;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gHalfD + (k / 10) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.upperW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const kingPostGeo = makeRoundedBox(0.12 * S, L.pitchH * 0.88, 0.14 * S, 0.02 * S, 1, 2.5);
    const tieBeamGeo = makeRoundedBox(0.14 * S, 0.14 * S, L.upperD * 0.72, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const gx = sx * (L.upperW * 0.455);
        const gable = makeMesh(`hall_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(gx, roofBaseY, 0);
        const kp = makeMesh(`gable_kingpost_${sx > 0 ? 'l' : 'r'}`, kingPostGeo, matTimber);
        kp.position.set(gx + sx * 0.07 * S, roofBaseY + L.pitchH * 0.44, 0);
        const tb = makeMesh(`gable_tiebeam_${sx > 0 ? 'l' : 'r'}`, tieBeamGeo, matTimber);
        tb.position.set(gx + sx * 0.07 * S, roofBaseY + L.pitchH * 0.26, 0);
        animGroup.add(gable, kp, tb);
    }
    gableGeo.dispose();
    kingPostGeo.dispose();
    tieBeamGeo.dispose();

    // 5. Recessed Front Timber Door, Stone Steps, Porch Canopy & Iron Lantern
    const frontZ = L.wallD * 0.5;
    const doorFrame = markNamedPart(makeMesh('hall_front_door', makeRecessedPanel(1.08 * S, 1.54 * S, 0.24 * S, 0.11 * S, 0.16 * S, 0.02 * S), matTimberDark));
    doorFrame.position.set(L.doorX, wallBaseY + 0.78 * S, frontZ + 0.04 * S);
    animGroup.add(doorFrame);

    const doorHandle = makeMesh('door_ring_handle', makeRoundedBox(0.08 * S, 0.12 * S, 0.06 * S, 0.02 * S, 1, 2.4), matBrass);
    doorHandle.position.set(L.doorX + 0.26 * S, wallBaseY + 0.76 * S, frontZ + 0.06 * S);
    animGroup.add(doorHandle);

    const stepLower = makeMesh('porch_step_lower', makeRoundedBox(1.56 * S, 0.10 * S, 0.68 * S, 0.025 * S, 2, 2.4), matStone);
    stepLower.position.set(L.doorX, L.plinthH + L.padH + 0.02 * S, frontZ + 0.36 * S);
    const stepUpper = makeMesh('porch_step_upper', makeRoundedBox(1.34 * S, 0.10 * S, 0.38 * S, 0.025 * S, 2, 2.4), matStone);
    stepUpper.position.set(L.doorX, L.plinthH + L.padH + 0.11 * S, frontZ + 0.20 * S);
    animGroup.add(stepLower, stepUpper);

    const porchRoof = markNamedPart(makeMesh('hall_porch_canopy', makeFlaredRoof(1.76 * S, 0.46 * S, 0.86 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof));
    porchRoof.position.set(L.doorX, wallBaseY + 1.54 * S, frontZ + 0.38 * S);
    animGroup.add(porchRoof);

    const porchLintel = makeMesh('hall_porch_lintel', makeRoundedBox(1.54 * S, 0.18 * S, 0.16 * S, 0.024 * S, 2, 2.5), matTimberDark);
    porchLintel.position.set(L.doorX, wallBaseY + 1.52 * S, frontZ + 0.66 * S);
    animGroup.add(porchLintel);

    for (const sx of [-1, 1]) {
        const px = L.doorX + sx * 0.66 * S;
        const pPost = makeMesh(`porch_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 1.48 * S, 0.14 * S, 0.022 * S, 1, 2.5), matTimber);
        pPost.position.set(px, wallBaseY + 0.78 * S, frontZ + 0.64 * S);
        animGroup.add(pPost);
        makeStrutBetween(`porch_knee_${sx > 0 ? 'l' : 'r'}`, [px, wallBaseY + 1.18 * S, frontZ + 0.64 * S], [px - sx * 0.28 * S, wallBaseY + 1.48 * S, frontZ + 0.64 * S], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }

    const heraldryMat = makeCanvasDecal('mat_hall_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timberDark, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('hall_porch_crest', porchLintel, heraldryMat, [0.34 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Porch hanging lantern
    const lantX = L.doorX + 0.88 * S, lantY = wallBaseY + 1.42 * S, lantZ = frontZ + 0.34 * S;
    makeStrutBetween('lantern_bracket', [lantX, lantY + 0.14 * S, frontZ - 0.02 * S], [lantX, lantY + 0.14 * S, lantZ + 0.06 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [lantX, lantY + 0.14 * S, lantZ], [lantX, lantY - 0.02 * S, lantZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lantCap = makeMesh('porch_lantern_cap', makeRoundedBox(0.22 * S, 0.07 * S, 0.22 * S, 0.02 * S, 1, 2.4), matIron);
    lantCap.position.set(lantX, lantY - 0.04 * S, lantZ);
    const lantCore = makeMesh('porch_lantern_core', makeRoundedBox(0.11 * S, 0.18 * S, 0.11 * S, 0.02 * S, 1, 2.4), matGlow, false);
    lantCore.position.set(lantX, lantY - 0.15 * S, lantZ);
    const lantGlass = makeMesh('porch_lantern_glass', makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.02 * S, 1, 2.4), matLanternGlass, false);
    lantGlass.position.set(lantX, lantY - 0.15 * S, lantZ);
    const lantBase = makeMesh('porch_lantern_base', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.4), matIron);
    lantBase.position.set(lantX, lantY - 0.27 * S, lantZ);
    animGroup.add(lantCap, lantCore, lantGlass, lantBase);

    // 6. Mullioned Windows (Ground + Upper + Back + Sides)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winMullVGeo = makeRoundedBox(0.05 * S, 0.68 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    const winMullHGeo = makeRoundedBox(0.66 * S, 0.05 * S, 0.045 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    const gWinY = wallBaseY + 1.04 * S;
    const gTaper = 1 - 0.04 * ((gWinY - wallBaseY) / L.groundH);
    const uWinY = upperBaseY + L.upperH * 0.52;
    const uTaper = 1 - (1 - L.wallTaper) * 0.52;
    const uSlopeZ = Math.atan2(L.upperD * 0.5 * (1 - L.wallTaper), L.upperH);
    const uSlopeX = Math.atan2(L.upperW * 0.5 * (1 - L.wallTaper), L.upperH);

    const windowDefs = [
        [1, L.wallW * 0.24, gWinY, L.wallD * 0.5 * gTaper + 0.025 * S, 0, 0],
        [2, -L.wallW * 0.22, gWinY, -(L.wallD * 0.5 * gTaper + 0.025 * S), Math.PI, 0],
        [3, -L.upperW * 0.24, uWinY, L.upperD * 0.5 * uTaper + 0.025 * S, 0, -uSlopeZ],
        [4, L.upperW * 0.24, uWinY, L.upperD * 0.5 * uTaper + 0.025 * S, 0, -uSlopeZ],
        [5, 0, uWinY, -(L.upperD * 0.5 * uTaper + 0.025 * S), Math.PI, -uSlopeZ],
        [6, L.upperW * 0.5 * uTaper + 0.025 * S, uWinY, 0, Math.PI * 0.5, -uSlopeX],
        [7, -(L.upperW * 0.5 * uTaper + 0.025 * S), uWinY, 0, -Math.PI * 0.5, -uSlopeX]
    ];

    for (const [wi, wx, wy, wz, ry, tilt] of windowDefs) {
        const wf = makeMesh(`hall_win_frame_${wi}`, winFrameGeo, matTimberDark);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const sinY = Math.sin(ry), cosY = Math.cos(ry);
        const wg = makeMesh(`hall_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + sinY * 0.015 * S, wy, wz + cosY * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const mv = makeMesh(`hall_win_mullv_${wi}`, winMullVGeo, matTimber);
        mv.position.set(wx + sinY * 0.042 * S, wy, wz + cosY * 0.042 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);

        const mh = makeMesh(`hall_win_mullh_${wi}`, winMullHGeo, matTimber);
        mh.position.set(wx + sinY * 0.048 * S, wy, wz + cosY * 0.048 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);

        const ws = makeMesh(`hall_win_sill_${wi}`, winSillGeo, matTimberDark);
        ws.position.set(wx + sinY * 0.05 * S, wy - 0.44 * S, wz + cosY * 0.05 * S);
        ws.rotation.y = ry;

        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winMullVGeo.dispose();
    winMullHGeo.dispose();
    winSillGeo.dispose();

    // Window flower planter box under front-right ground window
    const planterX = L.wallW * 0.24, planterZ = frontZ + 0.16 * S;
    const planterBox = makeMesh('front_window_planter', makeRoundedBox(0.92 * S, 0.24 * S, 0.28 * S, 0.03 * S, 2, 2.4), matTimber);
    planterBox.position.set(planterX, gWinY - 0.56 * S, planterZ);
    animGroup.add(planterBox);
    const planterFoliageGeo = makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.85, scaleZ: 0.95 });
    for (const [fi, fx] of [-0.24 * S, 0, 0.24 * S].entries()) {
        const tuft = makeMesh(`planter_tuft_${fi + 1}`, planterFoliageGeo, matGrass);
        tuft.position.set(planterX + fx, gWinY - 0.39 * S, planterZ + 0.01 * S);
        animGroup.add(tuft);
    }
    planterFoliageGeo.dispose();

    // 7. Rear Buttresses, Rain Barrel & Clamped Courtyard Shrubs (Back-3/4 Polish)
    const buttressGeo = makeRoundedBox(0.32 * S, 1.32 * S, 0.38 * S, 0.04 * S, 2, 2.45, 0.72);
    for (const sx of [-1, 1]) {
        const but = makeMesh(`rear_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStone);
        but.position.set(sx * (L.wallW * 0.36), wallBaseY + 0.64 * S, -(L.wallD * 0.5 + 0.10 * S));
        animGroup.add(but);
    }
    buttressGeo.dispose();

    const rBarrel = 0.24 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel * 0.82, 0], [rBarrel, 0.30 * S], [rBarrel * 0.84, 0.62 * S], [0, 0.62 * S]
    ], 12);
    const barrelX = -L.wallW * 0.38, barrelZ = -(L.wallD * 0.5 + 0.34 * S);
    const rainBarrel = markNamedPart(makeMesh('rear_rain_barrel', barrelGeo, matTimber));
    rainBarrel.position.set(barrelX, wallBaseY - 0.01 * S, barrelZ);
    animGroup.add(rainBarrel);
    barrelGeo.dispose();

    const hoopGeo = makeLatheProfile([
        [rBarrel * 0.94, 0], [rBarrel * 1.03, 0], [rBarrel * 1.03, 0.05 * S], [rBarrel * 0.94, 0.05 * S], [rBarrel * 0.94, 0]
    ], 12);
    for (const [hi, hy] of [0.14 * S, 0.44 * S].entries()) {
        const hoop = makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron);
        hoop.position.set(barrelX, wallBaseY + hy, barrelZ);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const rBush = 0.28 * S;
    const bushGeo = makeSmoothBlob(rBush, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.82, scaleZ: 1.1 });
    const bushMaxX = L.plinthW * 0.5 - 0.42 * S;
    const bushMaxZ = L.plinthD * 0.5 - 0.42 * S;
    const bushCoords = [
        [Math.min(L.wallW * 0.44, bushMaxX), Math.min(frontZ + 0.40 * S, bushMaxZ)],
        [-Math.min(L.wallW * 0.46, bushMaxX), Math.min(frontZ + 0.38 * S, bushMaxZ)],
        [Math.min(L.wallW * 0.42, bushMaxX), -Math.min(frontZ + 0.36 * S, bushMaxZ)]
    ];
    for (const [bi, [bx, bz]] of bushCoords.entries()) {
        const bush = makeMesh(`courtyard_bush_${bi + 1}`, bushGeo, matGrass);
        bush.position.set(bx, wallBaseY + 0.15 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 8. Hero Asymmetric Accents: Stone Chimney, Roof Dormer, Firewood Lean-To & Guild Banner
    if (hasChimneyAndDormer) {
        const chimX = L.wallW * 0.33, chimZ = -L.wallD * 0.22;
        const chimTotalH = L.groundH + L.upperH + L.pitchH + 0.52 * S;
        const chimney = markNamedPart(makeMesh('hall_stone_chimney', makeRoundedBox(0.76 * S, chimTotalH, 0.76 * S, 0.05 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimTotalH * 0.5, chimZ);
        const chimCrown = makeMesh('hall_chimney_crown', makeRoundedBox(0.92 * S, 0.18 * S, 0.92 * S, 0.04 * S, 2, 2.5), matStone);
        chimCrown.position.set(chimX, wallBaseY + chimTotalH + 0.02 * S, chimZ);
        animGroup.add(chimney, chimCrown);

        const potGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.12 * S, 0.28 * S], [0.145 * S, 0.34 * S], [0.095 * S, 0.36 * S], [0, 0.34 * S]
        ], 10);
        for (const [pi, dx] of [-0.18 * S, 0.18 * S].entries()) {
            const pot = makeMesh(`chimney_pot_${pi + 1}`, potGeo, matClay);
            pot.position.set(chimX + dx, wallBaseY + chimTotalH + 0.09 * S, chimZ);
            animGroup.add(pot);
        }
        potGeo.dispose();

        // Front Roof Dormer (embedded into front roof slope)
        const dormX = L.upperW * 0.20;
        const dormBaseY = roofBaseY + L.pitchH * 0.36;
        const dormZ = L.roofD * 0.24;
        const dormBody = markNamedPart(makeMesh('hall_roof_dormer', makeRoundedBox(1.06 * S, 0.92 * S, 1.18 * S, 0.04 * S, 2, 2.45), matPlaster));
        dormBody.position.set(dormX, dormBaseY + 0.36 * S, dormZ - 0.22 * S);
        const dormRoof = makeMesh('hall_dormer_roof', makeFlaredRoof(1.36 * S, 0.54 * S, 1.44 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
        dormRoof.position.set(dormX, dormBaseY + 0.78 * S, dormZ - 0.22 * S);
        const dormWinFrame = makeMesh('dormer_win_frame', makeRecessedPanel(0.66 * S, 0.62 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S), matTimberDark);
        dormWinFrame.position.set(dormX, dormBaseY + 0.42 * S, dormZ + 0.36 * S);
        const dormWinGlass = makeMesh('dormer_win_glass', makeRoundedBox(0.48 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        dormWinGlass.position.set(dormX, dormBaseY + 0.42 * S, dormZ + 0.37 * S);
        animGroup.add(dormBody, dormRoof, dormWinFrame, dormWinGlass);

        // Left-Side Firewood Lean-To (clamped inside plinth)
        const leanX = -(L.wallW * 0.5 + 0.28 * S);
        const leanRoof = makeMesh('firewood_leanto_roof', makeRoundedBox(0.68 * S, 0.09 * S, 1.34 * S, 0.025 * S, 2, 2.4), matTimberDark);
        leanRoof.position.set(leanX, wallBaseY + 1.06 * S, 0.15 * S);
        leanRoof.rotation.z = 0.26;
        animGroup.add(leanRoof);
        for (const sz of [-0.52 * S, 0.82 * S]) {
            const lp = makeMesh(`leanto_post_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.10 * S, 0.98 * S, 0.10 * S, 0.02 * S, 1, 2.4), matTimber);
            lp.position.set(leanX - 0.22 * S, wallBaseY + 0.49 * S, sz);
            animGroup.add(lp);
        }
        const logGeo = makeRoundedBox(0.36 * S, 0.13 * S, 0.13 * S, 0.05 * S, 1, 2.3);
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 4; col++) {
                const log = makeMesh(`firewood_log_${row}_${col}`, logGeo, row === 0 ? matTimber : matTimberDark);
                log.position.set(leanX - 0.02 * S, wallBaseY + 0.08 * S + row * 0.12 * S, -0.26 * S + col * 0.24 * S);
                log.rotation.y = (rand() - 0.5) * 0.08;
                animGroup.add(log);
            }
        }
        logGeo.dispose();

        // Hanging Guild Banner on Front-Right Upper Jetty
        const banX = L.upperW * 0.40, banY = upperBaseY + L.upperH * 0.82, banZ = L.upperD * 0.5 + 0.16 * S;
        makeStrutBetween('banner_pole', [banX - 0.26 * S, banY, banZ], [banX + 0.26 * S, banY, banZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('banner_mount_l', [banX - 0.20 * S, banY, L.upperD * 0.5 - 0.04 * S], [banX - 0.20 * S, banY, banZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_mount_r', [banX + 0.20 * S, banY, L.upperD * 0.5 - 0.04 * S], [banX + 0.20 * S, banY, banZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const bannerCloth = markNamedPart(makeMesh('hall_guild_banner', makeSubdividedSheet(0.42 * S, 0.78 * S, 0.022 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.04 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
        }), matBanner));
        bannerCloth.position.set(banX, banY - 0.01 * S, banZ);
        animGroup.add(bannerCloth);
    }

    // 9. Standard Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + L.padH, frontZ + 0.72 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [planterX, gWinY - 0.36 * S, frontZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('wall_mount', animGroup, [L.doorX + 0.88 * S, wallBaseY + 1.56 * S, frontZ + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // 10. Low-Poly Analytical Colliders (Main Box + Pitched Roof OBBs)
    const bodyTotalH = L.plinthH + L.padH + L.groundH + L.upperH;
    addCollider({
        name: 'col_hall_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, bodyTotalH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, bodyTotalH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });

    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    for (const sz of [-1, 1]) {
        addCollider({
            name: `col_hall_roof_${sz > 0 ? 'f' : 'b'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, roofBaseY + L.pitchH * 0.5, sz * L.roofD * 0.25],
            rot: [sz * roofSlopeAng, 0, 0],
            halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
            layer: 'architecture'
        });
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