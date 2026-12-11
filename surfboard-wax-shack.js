// Asset: surfboard_wax_shack | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'surfboard_wax_shack',
    name: 'Surfboard Wax Shack',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'shack', 'surfboard', 'wax', 'beach', 'tropical', 'coastal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_coral', options: ['sunset_coral', 'lagoon_teal', 'bamboo_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'thatch_flare', options: ['thatch_flare', 'corrugated_tin'] },
        hasSurfRackAndAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunset Coral Shack',
            values: { colorway: 'sunset_coral', accentColor: '', footprintWidth: 4.2, roofStyle: 'thatch_flare', hasSurfRackAndAwning: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Wax Hut',
            values: { colorway: 'bamboo_amber', accentColor: '', footprintWidth: 3.6, roofStyle: 'thatch_flare', hasSurfRackAndAwning: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Lagoon Surf Shop',
            values: { colorway: 'lagoon_teal', accentColor: '', footprintWidth: 4.8, roofStyle: 'thatch_flare', hasSurfRackAndAwning: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Tin Shack',
            values: { colorway: 'sunset_coral', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'corrugated_tin', hasSurfRackAndAwning: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Tin Surf Outpost',
            values: { colorway: 'lagoon_teal', accentColor: '#00E5FF', footprintWidth: 4.5, roofStyle: 'corrugated_tin', hasSurfRackAndAwning: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tropical_surfboard_rack', 'beach_lifeguard_tower', 'tiki_torch_lantern', 'coconut_palm_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_coral', 'lagoon_teal', 'bamboo_amber'], 'sunset_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['thatch_flare', 'corrugated_tin'], 'thatch_flare');
    const hasSurfRackAndAwning = options.hasSurfRackAndAwning !== undefined ? Boolean(options.hasSurfRackAndAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasSurfRackAndAwning, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunset_coral: {
            wall: '#E8836B', dado: '#D9C4A4', timber: '#6E4726', deck: '#B5895A',
            thatch: '#D8B15E', tin: '#578EA1', cloth: '#E04848',
            boardA: '#FF6B5A', boardB: '#2BB8C8', boardC: '#F6C84C', glow: '#FF9E2C'
        },
        lagoon_teal: {
            wall: '#4FA4A3', dado: '#E8DFCC', timber: '#5C3C22', deck: '#AA8058',
            thatch: '#D4AF5A', tin: '#7C93A2', cloth: '#F0AE38',
            boardA: '#FF7060', boardB: '#F4CE52', boardC: '#3298D8', glow: '#FFBE44'
        },
        bamboo_amber: {
            wall: '#D8A662', dado: '#EFE4CE', timber: '#633F20', deck: '#A8784C',
            thatch: '#C99E4E', tin: '#4F7E7B', cloth: '#2D8A82',
            boardA: '#E85348', boardB: '#38B8A8', boardC: '#F2B83C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallH = 2.38 * S;
    const wallD = 3.05 * S;
    const plinthH = 0.22 * S;
    const stiltH = 0.28 * S;
    const deckH = 0.14 * S;
    const deckTopY = plinthH + stiltH + deckH - 0.04 * S;
    const wallBaseY = deckTopY - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const pitchH = (roofStyle === 'corrugated_tin' ? 1.32 : 1.62) * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH,
        plinthD: 4.95 * S,
        deckW: (footprintWidth + 0.92) * S,
        deckH,
        deckD: 4.18 * S,
        stiltH,
        deckTopY,
        wallW: footprintWidth * S,
        wallH,
        wallD,
        wallBaseY,
        wallTaper: 0.94,
        roofW: (footprintWidth + 1.12) * S,
        roofD: 4.15 * S,
        pitchH,
        roofThick: (roofStyle === 'corrugated_tin' ? 0.12 : 0.20) * S,
        roofSag: (roofStyle === 'corrugated_tin' ? 0.04 : 0.12) * S,
        roofBaseY,
        counterY: wallBaseY + 1.06 * S,
        counterW: Math.min(2.15 * S, footprintWidth * 0.54 * S),
        counterX: -0.22 * S
    });

    const matSand = makeMat('mat_shack_sand', 'stone_mineral', { color: '#E2C285', roughness: 0.90, metalness: 0.0 });
    const matRock = makeMat('mat_shack_rock', 'stone_mineral', { color: '#7D848C', roughness: 0.88, metalness: 0.02 });
    const matDeck = makeMat('mat_shack_deck', 'wood_natural', { color: pal.deck, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matWall = makeMat('mat_shack_wall', 'wood_natural', { color: pal.wall, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matDado = makeMat('mat_shack_dado', 'primary_surface', { color: pal.dado, roughness: 0.80, metalness: 0.02 });
    const matTimber = makeMat('mat_shack_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matThatch = makeMat('mat_shack_thatch', 'primary_surface', { color: pal.thatch, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matTin = makeMat('mat_shack_tin', 'metal_hardware', { color: pal.tin, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85, microKind: 'panel_lines' });
    const matCloth = makeMat('mat_shack_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matClothCream = makeMat('mat_shack_cloth_cream', 'cloth_accent', { color: '#FFF6E5', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matWax = makeMat('mat_shack_wax', 'secondary_trim', { color: '#FFF6E5', roughness: 0.44, metalness: 0.02 });
    const matBoardA = makeMat('mat_surfboard_a', 'secondary_trim', { color: pal.boardA, roughness: 0.16, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14 });
    const matBoardB = makeMat('mat_surfboard_b', 'secondary_trim', { color: pal.boardB, roughness: 0.16, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14 });
    const matBoardC = makeMat('mat_surfboard_c', 'secondary_trim', { color: pal.boardC, roughness: 0.16, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14 });
    const matBrass = makeMat('mat_shack_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_shack_iron', 'metal_hardware', { color: '#3E4650', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matFoliage = makeMat('mat_shack_foliage', 'primary_surface', { color: '#4FA048', roughness: 0.84, metalness: 0.02 });
    const matGlass = makeMat('mat_shack_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false });
    const matGlow = makeMat('mat_shack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shack_wall) matByName.mat_shack_wall.color.set(p.wall);
        if (matByName.mat_shack_dado) matByName.mat_shack_dado.color.set(p.dado);
        if (matByName.mat_shack_timber) matByName.mat_shack_timber.color.set(p.timber);
        if (matByName.mat_shack_deck) matByName.mat_shack_deck.color.set(p.deck);
        if (matByName.mat_shack_thatch) matByName.mat_shack_thatch.color.set(p.thatch);
        if (matByName.mat_shack_tin) matByName.mat_shack_tin.color.set(p.tin);
        if (matByName.mat_shack_cloth) matByName.mat_shack_cloth.color.set(p.cloth);
        if (matByName.mat_surfboard_a) matByName.mat_surfboard_a.color.set(p.boardA);
        if (matByName.mat_surfboard_b) matByName.mat_surfboard_b.color.set(p.boardB);
        if (matByName.mat_surfboard_c) matByName.mat_surfboard_c.color.set(p.boardC);
        if (matByName.mat_shack_glow) {
            matByName.mat_shack_glow.color.set(g);
            setDayEmissive(matByName.mat_shack_glow, g, 0.22);
            setNightEmissive(matByName.mat_shack_glow, g, 1.45);
        }
    });

    const sandPlinth = markNamedPart(makeMesh(
        'beach_sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35),
        matSand
    ));
    sandPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(sandPlinth);

    const deckSlab = markNamedPart(makeMesh(
        'boardwalk_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.45),
        matDeck
    ));
    deckSlab.position.set(0, L.deckTopY - L.deckH * 0.5, 0.08 * S);
    animGroup.add(deckSlab);

    const rStilt = 0.11 * S;
    const stiltGeo = makeLatheProfile([
        [0, 0], [rStilt * 1.15, 0], [rStilt, L.stiltH + 0.08 * S], [0, L.stiltH + 0.08 * S]
    ], 10);
    for (const sx of [-1, 0, 1]) {
        for (const sz of [-1, 1]) {
            const stilt = makeMesh(`deck_stilt_${sx + 1}_${sz > 0 ? 'f' : 'b'}`, stiltGeo, matTimber);
            stilt.position.set(sx * (L.deckW * 0.42), L.plinthH - 0.03 * S, 0.08 * S + sz * (L.deckD * 0.42));
            animGroup.add(stilt);
        }
    }
    stiltGeo.dispose();

    const plankGeo = makeRoundedBox(L.deckW * 0.86, 0.032 * S, 0.19 * S, 0.01 * S, 1, 2.5);
    for (let pi = 0; pi < 3; pi++) {
        const plank = makeMesh(`porch_plank_${pi + 1}`, plankGeo, matDeck);
        plank.position.set(0, L.deckTopY + 0.014 * S, L.wallD * 0.5 + (0.20 + pi * 0.21) * S);
        plank.rotation.y = (rand() - 0.5) * 0.03;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const stepW = 1.12 * S;
    const stepFrontZ = 0.08 * S + L.deckD * 0.5;
    const stepTop = makeMesh('porch_step_upper', makeRoundedBox(stepW, 0.14 * S, 0.28 * S, 0.025 * S, 2, 2.45), matTimber);
    stepTop.position.set(L.counterX, L.plinthH + 0.20 * S, Math.min(L.plinthD * 0.5 - 0.34 * S, stepFrontZ + 0.11 * S));
    const stepLow = makeMesh('porch_step_lower', makeRoundedBox(stepW + 0.10 * S, 0.13 * S, 0.26 * S, 0.025 * S, 2, 2.45), matDeck);
    stepLow.position.set(L.counterX, L.plinthH + 0.06 * S, Math.min(L.plinthD * 0.5 - 0.18 * S, stepFrontZ + 0.30 * S));
    animGroup.add(stepTop, stepLow);

    const wallMesh = markNamedPart(makeMesh(
        'shack_cabin_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper),
        matWall
    ));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoBand = makeMesh(
        'shack_lower_dado',
        makeRoundedBox(L.wallW + 0.08 * S, 0.54 * S, L.wallD + 0.08 * S, 0.045 * S, 2, 2.5),
        matDado
    );
    dadoBand.position.set(0, L.wallBaseY + 0.27 * S, 0);
    animGroup.add(dadoBand);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`shack_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const roofMat = roofStyle === 'corrugated_tin' ? matTin : matThatch;
    const roofMesh = markNamedPart(makeMesh(
        'shack_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        roofMat
    ));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh(
        'shack_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.24 * S, 0.045 * S, 2, 2.45)),
        roofStyle === 'corrugated_tin' ? matTimber : matThatch
    );
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`shack_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matDado);
        g.position.set(sgn * (L.wallW * 0.445), L.roofBaseY, 0);
        animGroup.add(g);

        const peakX = sgn * (L.roofW * 0.48);
        const peakY = L.roofBaseY + L.pitchH + 0.05 * S;
        makeStrutBetween(`gable_finial_a_${sgn > 0 ? 'l' : 'r'}`, [peakX, peakY - 0.12 * S, -0.22 * S], [peakX, peakY + 0.28 * S, 0.18 * S], 0.035 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`gable_finial_b_${sgn > 0 ? 'l' : 'r'}`, [peakX, peakY - 0.12 * S, 0.22 * S], [peakX, peakY + 0.28 * S, -0.18 * S], 0.035 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }
    gableGeo.dispose();

    if (roofStyle === 'corrugated_tin') {
        for (let ri = 0; ri < 5; ri++) {
            const rx = -L.roofW * 0.38 + (ri / 4) * (L.roofW * 0.76);
            for (const sz of [-1, 1]) {
                const yTop = L.roofBaseY + evalFlaredRoofY(rx, sz * 0.14 * S, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.65;
                const yBot = L.roofBaseY + evalFlaredRoofY(rx, sz * (L.roofD * 0.48), L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.65;
                makeStrutBetween(`tin_roof_seam_${ri + 1}_${sz > 0 ? 'f' : 'b'}`, [rx, yTop, sz * 0.14 * S], [rx, yBot, sz * (L.roofD * 0.48)], 0.026 * S, matIron, { parent: animGroup, embed: 0.015 * S });
            }
        }
    } else {
        const eaveRollGeo = makeRoundedBox(L.roofW + 0.06 * S, 0.14 * S, 0.22 * S, 0.06 * S, 2, 2.3);
        for (const sz of [-1, 1]) {
            const eaveY = L.roofBaseY + evalFlaredRoofY(0, sz * (L.roofD * 0.49), L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.02 * S;
            const roll = makeMesh(`thatch_eave_trim_${sz > 0 ? 'f' : 'b'}`, eaveRollGeo, matThatch);
            roll.position.set(0, eaveY, sz * (L.roofD * 0.49));
            animGroup.add(roll);
        }
        eaveRollGeo.dispose();
    }

    const taperAtCounter = 1 - (1 - L.wallTaper) * ((L.counterY + 0.44 * S - L.wallBaseY) / L.wallH);
    const frontWallZ = L.wallD * 0.5 * taperAtCounter;

    const counterFrame = markNamedPart(makeMesh(
        'wax_counter_window',
        makeRecessedPanel(L.counterW, 1.02 * S, 0.26 * S, 0.10 * S, 0.18 * S, 0.02 * S),
        matTimber
    ));
    counterFrame.position.set(L.counterX, L.counterY + 0.46 * S, frontWallZ + 0.08 * S);
    animGroup.add(counterFrame);

    const counterInteriorGlow = makeMesh(
        'wax_counter_glow_back',
        makeRoundedBox(L.counterW - 0.24 * S, 0.80 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matGlow,
        false
    );
    counterInteriorGlow.position.set(L.counterX, L.counterY + 0.46 * S, frontWallZ + 0.02 * S);
    animGroup.add(counterInteriorGlow);

    const counterLedge = markNamedPart(makeMesh(
        'wax_service_counter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.26 * S, 0.11 * S, 0.46 * S, 0.03 * S, 2, 2.45)),
        matTimber
    ));
    counterLedge.position.set(L.counterX, L.counterY - 0.05 * S, frontWallZ + 0.22 * S);
    animGroup.add(counterLedge);

    for (const sgn of [-1, 1]) {
        const bx = L.counterX + sgn * (L.counterW * 0.40);
        makeStrutBetween(`counter_corbel_${sgn > 0 ? 'l' : 'r'}`, [bx, L.counterY - 0.46 * S, frontWallZ], [bx, L.counterY - 0.09 * S, frontWallZ + 0.36 * S], 0.038 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
    }

    const rWaxPuck = 0.075 * S;
    const waxPuckGeo = makeLatheProfile([
        [0, 0], [rWaxPuck, 0], [rWaxPuck * 1.03, 0.025 * S], [rWaxPuck * 0.96, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const waxTopY = L.counterY + 0.002 * S;
    const waxZ = frontWallZ + 0.30 * S;
    for (let wi = 0; wi < 3; wi++) {
        const puck = makeMesh(`surf_wax_puck_${wi + 1}`, waxPuckGeo, matWax);
        puck.position.set(L.counterX - L.counterW * 0.30 + (wi === 2 ? 0.01 * S : 0), waxTopY + wi * 0.052 * S, waxZ);
        puck.rotation.y = wi * 0.55;
        animGroup.add(puck);
    }
    waxPuckGeo.dispose();

    const rJar = 0.068 * S;
    const jarGeo = makeLatheProfile([
        [0, 0], [rJar, 0], [rJar * 1.06, 0.08 * S], [rJar * 0.82, 0.14 * S], [rJar * 0.86, 0.17 * S], [0, 0.17 * S]
    ], 12);
    for (const [ji, jx, jMat] of [[1, L.counterX + L.counterW * 0.18, matGlass], [2, L.counterX + L.counterW * 0.33, matBoardB]]) {
        const jar = makeMesh(`wax_resin_jar_${ji}`, jarGeo, jMat);
        jar.position.set(jx, waxTopY, waxZ - 0.02 * S);
        animGroup.add(jar);
    }
    jarGeo.dispose();

    const waxCombPts = [[-0.08 * S, 0], [0.08 * S, 0], [0.07 * S, 0.09 * S], [-0.07 * S, 0.09 * S]];
    const waxComb = makeMesh('surf_wax_comb', makeBeveledExtrude(waxCombPts, 0.018 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.012 * S }), matBoardA);
    waxComb.position.set(L.counterX - L.counterW * 0.06, waxTopY + 0.009 * S, waxZ + 0.02 * S);
    waxComb.rotation.y = 0.32;
    animGroup.add(waxComb);

    const tipBox = makeMesh('shack_tip_box', makeRoundedBox(0.20 * S, 0.14 * S, 0.16 * S, 0.02 * S, 1, 2.5), matDado);
    tipBox.position.set(L.counterX + L.counterW * 0.03, waxTopY + 0.068 * S, waxZ - 0.08 * S);
    animGroup.add(tipBox);

    const headerSign = markNamedPart(makeMesh(
        'wax_shack_header_sign',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.34 * S, 0.44 * S, 0.10 * S, 0.025 * S, 2, 2.45)),
        matTimber
    ));
    headerSign.position.set(L.counterX, L.roofBaseY - 0.02 * S, frontWallZ + 0.16 * S);
    animGroup.add(headerSign);

    const headerDecalMat = makeCanvasDecal('mat_wax_header_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#244A5A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F6C84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WAX SHACK', w * 0.5, h * 0.40, w * 0.86);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SURF WAX · FINS · DING REPAIR', w * 0.5, h * 0.75, w * 0.86);
    }, { width: 512, height: 192, roughness: 0.40, metalness: 0.06, transparent: false });
    mountSurfaceDecal('wax_header_sign_face', headerSign, headerDecalMat, [L.counterW + 0.22 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const doorX = L.wallW * 0.31;
    const doorFrame = markNamedPart(makeMesh(
        'shack_side_door',
        makeRecessedPanel(0.84 * S, 1.62 * S, 0.22 * S, 0.09 * S, 0.15 * S, 0.018 * S),
        matTimber
    ));
    doorFrame.position.set(doorX, L.wallBaseY + 0.81 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('shack_door_knob', makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(doorX - 0.24 * S, L.wallBaseY + 0.78 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(doorKnob);

    const backWinZ = -(L.wallD * 0.5 * taperAtCounter + 0.05 * S);
    const backWinY = L.wallBaseY + 1.38 * S;
    const backWinFrame = makeMesh('shack_rear_window', makeRecessedPanel(0.92 * S, 0.82 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S), matTimber);
    backWinFrame.position.set(-0.28 * S, backWinY, backWinZ);
    backWinFrame.rotation.y = Math.PI;
    const backWinGlow = makeMesh('shack_rear_win_glow', makeRoundedBox(0.72 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    backWinGlow.position.set(-0.28 * S, backWinY, backWinZ - 0.01 * S);
    const backWinSill = makeMesh('shack_rear_win_sill', makeRoundedBox(1.04 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5), matTimber);
    backWinSill.position.set(-0.28 * S, backWinY - 0.42 * S, backWinZ - 0.04 * S);
    animGroup.add(backWinFrame, backWinGlow, backWinSill);

    const shutterGeo = makeRoundedBox(0.32 * S, 0.78 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sh = makeMesh(`rear_shutter_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matCloth);
        sh.position.set(-0.28 * S + sgn * 0.60 * S, backWinY, backWinZ - 0.06 * S);
        sh.rotation.y = sgn * 0.22;
        animGroup.add(sh);
    }
    shutterGeo.dispose();

    const showerX = L.wallW * 0.30;
    const showerZ = -L.wallD * 0.5 - 0.04 * S;
    const showerPipe = makeMesh(
        'beach_shower_pipe',
        makeTaperedTube([
            [showerX, L.wallBaseY + 0.08 * S, showerZ],
            [showerX, L.wallBaseY + 1.85 * S, showerZ - 0.06 * S],
            [showerX, L.wallBaseY + 2.04 * S, showerZ - 0.28 * S],
            [showerX, L.wallBaseY + 1.94 * S, showerZ - 0.36 * S]
        ], 0.028 * S, 14, 8),
        matBrass
    );
    const showerRose = makeMesh(
        'beach_shower_head',
        makeLatheProfile([[0, 0], [0.09 * S, 0], [0.05 * S, 0.07 * S], [0, 0.07 * S]], 10),
        matBrass
    );
    showerRose.position.set(showerX, L.wallBaseY + 1.88 * S, showerZ - 0.36 * S);
    const duckboard = makeMesh('shower_duckboard', makeRoundedBox(0.76 * S, 0.06 * S, 0.64 * S, 0.018 * S, 1, 2.5), matDeck);
    duckboard.position.set(showerX, L.deckTopY + 0.025 * S, Math.max(-L.deckD * 0.5 + 0.42 * S, showerZ - 0.34 * S));
    animGroup.add(showerPipe, showerRose, duckboard);

    const rearCrate = makeMesh('rear_wax_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.48 * S, 0.03 * S, 2, 2.5)), matTimber);
    rearCrate.position.set(-L.wallW * 0.32, L.deckTopY + 0.21 * S, Math.max(-L.deckD * 0.5 + 0.36 * S, -L.wallD * 0.5 - 0.26 * S));
    rearCrate.rotation.y = 0.14;
    animGroup.add(rearCrate);

    const sideWallX = -(L.wallW * 0.5 * taperAtCounter + 0.04 * S);
    const rPorthole = 0.34 * S;
    const portholeFrame = makeMesh(
        'side_porthole_frame',
        makeLatheProfile([
            [0, -0.06 * S], [rPorthole, -0.06 * S], [rPorthole * 1.06, 0.04 * S], [rPorthole * 0.94, 0.09 * S], [0, 0.09 * S]
        ], 16),
        matBrass
    );
    portholeFrame.position.set(sideWallX, L.wallBaseY + 1.46 * S, 0.26 * S);
    portholeFrame.rotation.z = Math.PI * 0.5;
    const portholeGlass = makeMesh(
        'side_porthole_glow',
        makeLatheProfile([[0, 0], [rPorthole * 0.74, 0], [rPorthole * 0.74, 0.03 * S], [0, 0.03 * S]], 14),
        matGlow,
        false
    );
    portholeGlass.position.set(sideWallX - 0.08 * S, L.wallBaseY + 1.46 * S, 0.26 * S);
    portholeGlass.rotation.z = Math.PI * 0.5;
    animGroup.add(portholeFrame, portholeGlass);

    const menuBoard = makeMesh('side_wax_menu_board', makeRoundedBox(0.08 * S, 0.72 * S, 0.62 * S, 0.02 * S, 2, 2.45), matTimber);
    menuBoard.position.set(sideWallX - 0.02 * S, L.wallBaseY + 1.24 * S, -0.58 * S);
    animGroup.add(menuBoard);

    const compassMat = makeCanvasDecal('mat_coastal_compass', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#244A5A', primaryColor: '#F6C84C', accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.14 });
    mountSurfaceDecal('side_menu_compass_decal', menuBoard, compassMat, [0.48 * S, 0.48 * S], {
        face: '-x', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const lanternX = Math.max(-L.plinthW * 0.5 + 0.32 * S, -L.deckW * 0.44);
    const lanternZ = Math.min(L.plinthD * 0.5 - 0.34 * S, L.deckD * 0.46 + 0.08 * S);
    const lanternPost = markNamedPart(makeMesh('harbor_lantern_post', makeRoundedBox(0.14 * S, 2.15 * S, 0.14 * S, 0.03 * S, 1, 2.5), matTimber));
    lanternPost.position.set(lanternX, L.deckTopY + 1.04 * S, lanternZ);
    animGroup.add(lanternPost);
    makeStrutBetween('harbor_lantern_arm', [lanternX, L.deckTopY + 1.98 * S, lanternZ], [lanternX, L.deckTopY + 1.98 * S, lanternZ + 0.40 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('harbor_lantern_chain', [lanternX, L.deckTopY + 1.98 * S, lanternZ + 0.34 * S], [lanternX, L.deckTopY + 1.76 * S, lanternZ + 0.34 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    const lanternCap = makeMesh('harbor_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.06 * S, 0.10 * S], [0, 0.10 * S]], 10), matBrass);
    lanternCap.position.set(lanternX, L.deckTopY + 1.68 * S, lanternZ + 0.34 * S);
    const lanternCore = makeMesh('harbor_lantern_glow', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.11 * S, 0.11 * S], [0.09 * S, 0.22 * S], [0, 0.22 * S]], 10), matGlow, false);
    lanternCore.position.set(lanternX, L.deckTopY + 1.47 * S, lanternZ + 0.34 * S);
    animGroup.add(lanternCap, lanternCore);

    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.1 });
    const rockGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.05 });
    const cornerClampX = L.plinthW * 0.5 - 0.42 * S;
    const cornerClampZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [bi, bx, bz] of [
        [1, -cornerClampX, cornerClampZ - 0.20 * S],
        [2, cornerClampX, -cornerClampZ + 0.25 * S]
    ]) {
        const bush = makeMesh(`tropical_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.18 * S, bz);
        animGroup.add(bush);
    }
    for (const [ri, rx, rz] of [
        [1, -cornerClampX + 0.32 * S, cornerClampZ - 0.08 * S],
        [2, -cornerClampX + 0.15 * S, -cornerClampZ + 0.18 * S]
    ]) {
        const rock = makeMesh(`beach_boulder_${ri}`, rockGeo, matRock);
        rock.position.set(rx, L.plinthH + 0.10 * S, rz);
        rock.rotation.y = ri * 1.1;
        animGroup.add(rock);
    }
    bushGeo.dispose();
    rockGeo.dispose();

    if (hasSurfRackAndAwning) {
        const awningW = L.counterW + 0.44 * S;
        const awningD = 0.86 * S;
        const awningY = L.counterY + 1.02 * S;
        const awningZ = frontWallZ + 0.42 * S;
        const stripeCount = 5;
        const stripeW = awningW / stripeCount;
        const stripeGeo = makeRoundedBox(stripeW - 0.008 * S, 0.09 * S, awningD, 0.025 * S, 2, 2.4);
        for (let si = 0; si < stripeCount; si++) {
            const stripe = makeMesh(`beach_awning_stripe_${si + 1}`, stripeGeo, si % 2 === 0 ? matCloth : matClothCream);
            stripe.position.set(L.counterX - awningW * 0.5 + stripeW * (si + 0.5), awningY, awningZ);
            stripe.rotation.x = 0.28;
            animGroup.add(stripe);
        }
        stripeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const ax = L.counterX + sgn * (awningW * 0.44);
            makeStrutBetween(`awning_brace_${sgn > 0 ? 'l' : 'r'}`, [ax, L.counterY + 0.56 * S, frontWallZ], [ax, awningY - 0.12 * S, awningZ + awningD * 0.38], 0.032 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
        }

        const rackX = Math.min(L.plinthW * 0.5 - 0.36 * S, L.wallW * 0.5 + 0.44 * S);
        const rackZ = 0.08 * S;
        const rackLen = 1.62 * S;
        const rackBase = markNamedPart(makeMesh('surf_rack_base', makeRoundedBox(0.46 * S, 0.10 * S, rackLen, 0.025 * S, 2, 2.45), matTimber));
        rackBase.position.set(rackX, L.plinthH + 0.04 * S, rackZ);
        const rackTopBar = makeMesh('surf_rack_top_rail', makeRoundedBox(0.10 * S, 0.10 * S, rackLen, 0.025 * S, 1, 2.5), matTimber);
        rackTopBar.position.set(rackX - 0.10 * S, L.plinthH + 1.06 * S, rackZ);
        animGroup.add(rackBase, rackTopBar);

        for (const sz of [-1, 1]) {
            const pz = rackZ + sz * (rackLen * 0.44);
            makeStrutBetween(`surf_rack_post_${sz > 0 ? 'f' : 'b'}`, [rackX - 0.12 * S, L.plinthH + 0.04 * S, pz], [rackX - 0.10 * S, L.plinthH + 1.08 * S, pz], 0.042 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
            makeStrutBetween(`surf_rack_brace_${sz > 0 ? 'f' : 'b'}`, [rackX + 0.16 * S, L.plinthH + 0.04 * S, pz], [rackX - 0.10 * S, L.plinthH + 0.88 * S, pz], 0.032 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
        }

        const boardPts = [
            [0, 0], [0.14 * S, 0.10 * S], [0.23 * S, 0.55 * S], [0.24 * S, 1.15 * S],
            [0.16 * S, 1.56 * S], [0, 1.76 * S],
            [-0.16 * S, 1.56 * S], [-0.24 * S, 1.15 * S], [-0.23 * S, 0.55 * S], [-0.14 * S, 0.10 * S]
        ];
        const boardGeo = makeBeveledExtrude(boardPts, 0.06 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.03 * S });
        const stripeBoardGeo = makeRoundedBox(0.05 * S, 1.52 * S, 0.072 * S, 0.012 * S, 1, 2.5);
        const boardMats = [matBoardA, matBoardB, matBoardC];
        for (let bi = 0; bi < 3; bi++) {
            const bz = rackZ + (bi - 1) * 0.48 * S;
            const board = markNamedPart(makeMesh(`display_surfboard_${bi + 1}`, boardGeo, boardMats[bi]));
            board.position.set(rackX + 0.02 * S, L.plinthH + 0.08 * S, bz);
            board.rotation.set(0, Math.PI * 0.5, 0.14 + (bi - 1) * 0.03);
            const centerStripe = makeMesh(`surfboard_stripe_${bi + 1}`, stripeBoardGeo, matWax);
            centerStripe.position.set(rackX + 0.02 * S - Math.sin(0.14 + (bi - 1) * 0.03) * 0.82 * S, L.plinthH + 0.08 * S + Math.cos(0.14 + (bi - 1) * 0.03) * 0.82 * S, bz);
            centerStripe.rotation.set(0, Math.PI * 0.5, 0.14 + (bi - 1) * 0.03);
            animGroup.add(board, centerStripe);
        }
        boardGeo.dispose();
        stripeBoardGeo.dispose();

        const signX = L.wallW * 0.42;
        const signArmY = L.wallBaseY + 2.08 * S;
        const signOutZ = L.wallD * 0.5 + 0.56 * S;
        makeStrutBetween('hanging_sign_bracket', [signX, signArmY, L.wallD * 0.5 - 0.04 * S], [signX, signArmY, signOutZ + 0.16 * S], 0.03 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        const hangingSign = markNamedPart(makeMesh('hanging_surf_sign', makeRoundedBox(0.09 * S, 0.36 * S, 0.68 * S, 0.03 * S, 2, 2.4), matBoardC));
        hangingSign.position.set(signX, signArmY - 0.34 * S, signOutZ - 0.12 * S);
        animGroup.add(hangingSign);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`hanging_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, signArmY, signOutZ - 0.12 * S + dz], [signX, signArmY - 0.16 * S, signOutZ - 0.12 * S + dz], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }

        const hangDecalMat = makeCanvasDecal('mat_hanging_surf_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F6C84C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#244A5A';
            ctx2d.font = 'bold 72px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OPEN', w * 0.5, h * 0.52, w * 0.84);
        }, { width: 256, height: 128, roughness: 0.38, metalness: 0.05, transparent: false });
        mountSurfaceDecal('hanging_sign_face_r', hangingSign, hangDecalMat, [0.56 * S, 0.26 * S], {
            face: '+x', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [L.counterX, L.deckTopY, L.plinthD * 0.5 - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [L.counterX, L.counterY + 0.01 * S, frontWallZ + 0.28 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([sandPlinth, deckSlab], { name: 'col_shack_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallMesh, counterLedge], { name: 'col_shack_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_shack_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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