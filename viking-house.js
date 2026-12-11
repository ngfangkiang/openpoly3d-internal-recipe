// Asset: viking_house | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Norse timber longhouse with flared gable roof, carved dragon finials, recessed hearth porch, and asymmetric stone chimney.
export const meta = {
    id: 'viking_house',
    name: 'Viking Nordic House',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'viking', 'nordic', 'house', 'longhouse', 'timber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fjord_pine', options: ['fjord_pine', 'frost_hearth', 'crimson_jarl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'dragon_gable', options: ['dragon_gable', 'turf_shingle'] },
        hasHearthAndShields: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fjord Dragon Longhouse',
            values: { colorway: 'fjord_pine', accentColor: '', footprintWidth: 4.8, roofStyle: 'dragon_gable', hasHearthAndShields: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Turf Cottage',
            values: { colorway: 'fjord_pine', accentColor: '', footprintWidth: 4.0, roofStyle: 'turf_shingle', hasHearthAndShields: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jarl Hall',
            values: { colorway: 'crimson_jarl', accentColor: '', footprintWidth: 5.6, roofStyle: 'dragon_gable', hasHearthAndShields: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Hearth Lit Winter Lodge',
            values: { colorway: 'frost_hearth', accentColor: '#FF9E2C', footprintWidth: 4.4, roofStyle: 'dragon_gable', hasHearthAndShields: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Turf Meadhouse',
            values: { colorway: 'crimson_jarl', accentColor: '#FF9E2C', footprintWidth: 5.2, roofStyle: 'turf_shingle', hasHearthAndShields: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['viking_longship', 'viking_watchtower', 'viking_rune_stone', 'viking_mead_barrel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fjord_pine', 'frost_hearth', 'crimson_jarl'], 'fjord_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.6, 4.8);
    const roofStyle = pick(options.roofStyle, ['dragon_gable', 'turf_shingle'], 'dragon_gable');
    const hasHearthAndShields = options.hasHearthAndShields !== undefined ? Boolean(options.hasHearthAndShields) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasHearthAndShields, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fjord_pine: {
            log: '#96653A', darkTimber: '#56361D', stone: '#737C88',
            roof: '#3C4B5C', turf: '#4E8C44', cloth: '#2D62A8', glow: '#FF9E2C'
        },
        frost_hearth: {
            log: '#8A6748', darkTimber: '#4A3628', stone: '#7D8794',
            roof: '#5A6C7D', turf: '#6C9468', cloth: '#3B7D8C', glow: '#FFB140'
        },
        crimson_jarl: {
            log: '#8C5230', darkTimber: '#472816', stone: '#686E78',
            roof: '#6E2D32', turf: '#4C7E3D', cloth: '#B8323E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fjord_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.35 * S;
    const wallH = 2.35 * S;
    const plinthW = (footprintWidth + 1.15) * S;
    const plinthD = 4.65 * S;
    const plinthH = 0.26 * S;
    const roofW = (footprintWidth + 0.92) * S;
    const roofD = 4.35 * S;
    const pitchH = 2.08 * S;
    const roofThick = 0.18 * S;
    const roofSag = 0.11 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.08 * S;
    const doorX = -0.34 * S;

    const L = strictLayout({
        S, wallW, wallD, wallH,
        plinthW, plinthD, plinthH,
        roofW, roofD, pitchH, roofThick, roofSag,
        wallBaseY, roofBaseY, doorX,
        wallTaper: roleProfile.wallTaper || 0.92,
        rShield: 0.34 * S,
        rLog: 0.075 * S,
        rLantern: 0.11 * S
    });

    const matLog = makeMat('mat_viking_log', 'wood_natural', { color: pal.log, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matDarkTimber = makeMat('mat_viking_dark_timber', 'secondary_trim', { color: pal.darkTimber, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matStone = makeMat('mat_viking_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_viking_roof', 'primary_surface', {
        color: roofStyle === 'turf_shingle' ? pal.turf : pal.roof,
        roughness: roofStyle === 'turf_shingle' ? 0.84 : 0.64,
        metalness: 0.04,
        microKind: 'roof_tiles'
    });
    const matTurf = makeMat('mat_viking_turf', 'primary_surface', { color: pal.turf, roughness: 0.86, metalness: 0.02 });
    const matCloth = makeMat('mat_viking_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIron = makeMat('mat_viking_iron', 'metal_hardware', { color: '#383F49', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_viking_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_viking_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fjord_pine;
        const g = rHex(applied.accentColor, p.glow);
        const isTurf = applied.roofStyle === 'turf_shingle';
        if (matByName.mat_viking_log) matByName.mat_viking_log.color.set(p.log);
        if (matByName.mat_viking_dark_timber) matByName.mat_viking_dark_timber.color.set(p.darkTimber);
        if (matByName.mat_viking_stone) matByName.mat_viking_stone.color.set(p.stone);
        if (matByName.mat_viking_roof) matByName.mat_viking_roof.color.set(isTurf ? p.turf : p.roof);
        if (matByName.mat_viking_turf) matByName.mat_viking_turf.color.set(p.turf);
        if (matByName.mat_viking_cloth) matByName.mat_viking_cloth.color.set(p.cloth);
        if (matByName.mat_viking_glow) {
            matByName.mat_viking_glow.color.set(g);
            setDayEmissive(matByName.mat_viking_glow, g, 0.24);
            setNightEmissive(matByName.mat_viking_glow, g, 1.50);
        }
    });

    const plinth = markNamedPart(makeMesh('viking_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallMesh = markNamedPart(makeMesh('viking_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matLog));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = markNamedPart(makeMesh('viking_stone_dado', makeRoundedBox(L.wallW + 0.14 * S, 0.54 * S, L.wallD + 0.14 * S, 0.06 * S, 2, 2.45), matStone));
    stoneDado.position.set(0, L.wallBaseY + 0.27 * S, 0);
    animGroup.add(stoneDado);

    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.06 * S, 0.24 * S, 0.035 * S, 2, 2.55));
    const quoinGeo = makeRoundedBox(0.32 * S, 0.42 * S, 0.32 * S, 0.045 * S, 2, 2.45);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`viking_post_${tag}`, cornerPostGeo, matDarkTimber);
            post.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(post);

            const quoin = makeMesh(`viking_quoin_${tag}`, quoinGeo, matStone);
            quoin.position.set(sx * (L.wallW * 0.50 + 0.02 * S), L.wallBaseY + 0.22 * S, sz * (L.wallD * 0.50 + 0.02 * S));
            quoin.rotation.y = (rand() - 0.5) * 0.06;
            animGroup.add(quoin);
        }
    }
    cornerPostGeo.dispose();
    quoinGeo.dispose();

    const midPilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH - 0.50 * S, 0.16 * S, 0.025 * S, 1, 2.6));
    for (const [tag, px, pz] of [
        ['f_l', L.wallW * 0.18, L.wallD * 0.49],
        ['b_l', L.wallW * 0.22, -L.wallD * 0.49],
        ['b_r', -L.wallW * 0.22, -L.wallD * 0.49]
    ]) {
        const pil = makeMesh(`viking_pilaster_${tag}`, midPilasterGeo, matDarkTimber);
        pil.position.set(px, L.wallBaseY + 0.52 * S + (L.wallH - 0.50 * S) * 0.5, pz);
        animGroup.add(pil);
    }
    midPilasterGeo.dispose();

    const eaveBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.34 * S, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`viking_eave_beam_${sz > 0 ? 'f' : 'b'}`, eaveBeamGeo, matDarkTimber);
        beam.position.set(0, L.wallBaseY + L.wallH - 0.06 * S, sz * (L.wallD * 0.48));
        animGroup.add(beam);
    }
    eaveBeamGeo.dispose();

    const roofMesh = markNamedPart(makeMesh('viking_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('viking_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.38 * S, 0.24 * S, 0.26 * S, 0.045 * S, 2, 2.5)), matDarkTimber));
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gHalfD + (k / 10) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`viking_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matLog);
        gable.position.set(sgn * (L.wallW * 0.44), L.roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const rafterGeo = makeRoundedBox(0.11 * S, 0.13 * S, 0.42 * S, 0.02 * S, 1, 2.5);
    const rafterCount = 5;
    for (let i = 0; i < rafterCount; i++) {
        const rx = -L.roofW * 0.38 + (i / (rafterCount - 1)) * (L.roofW * 0.76);
        for (const sz of [-1, 1]) {
            const raft = makeMesh(`viking_rafter_${sz > 0 ? 'f' : 'b'}_${i + 1}`, rafterGeo, matDarkTimber);
            raft.position.set(rx, L.roofBaseY - 0.06 * S, sz * (L.roofD * 0.47));
            raft.rotation.x = sz * 0.42;
            animGroup.add(raft);
        }
    }
    rafterGeo.dispose();

    if (roofStyle === 'dragon_gable') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gx = sgn * (L.roofW * 0.50);
            const ridgeY = L.roofBaseY + L.pitchH + 0.06 * S;
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `viking_bargeboard_${tag}_${sz > 0 ? 'f' : 'b'}`,
                    [gx, L.roofBaseY - 0.05 * S, sz * (L.roofD * 0.48)],
                    [gx, ridgeY + 0.18 * S, -sz * 0.14 * S],
                    0.065 * S, matDarkTimber, { parent: animGroup, embed: 0.04 * S }
                );
            }
            const neckPts = [
                [gx - sgn * 0.06 * S, ridgeY - 0.02 * S, 0],
                [gx + sgn * 0.24 * S, ridgeY + 0.26 * S, 0],
                [gx + sgn * 0.44 * S, ridgeY + 0.56 * S, 0],
                [gx + sgn * 0.62 * S, ridgeY + 0.48 * S, 0]
            ];
            const dragonNeck = markNamedPart(makeMesh(
                `viking_dragon_finial_${tag}`,
                makeTaperedTube(neckPts, [0.11 * S, 0.095 * S, 0.08 * S, 0.045 * S], 14, 10, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] }),
                matDarkTimber
            ));
            animGroup.add(dragonNeck);

            const crest = makeMesh(`viking_dragon_crest_${tag}`, makeRoundedBox(0.16 * S, 0.14 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
            crest.position.set(gx + sgn * 0.36 * S, ridgeY + 0.58 * S, 0);
            crest.rotation.z = -sgn * 0.35;
            animGroup.add(crest);
        }
    } else {
        const turfCapGeo = makeSmoothBlob(0.36 * S, { wSeg: 12, hSeg: 8, amp: 0.10, scaleX: 2.8, scaleY: 0.62, scaleZ: 1.15 });
        for (const [ti, tx] of [[1, -L.roofW * 0.26], [2, 0], [3, L.roofW * 0.26]]) {
            const cap = makeMesh(`viking_turf_ridge_${ti}`, turfCapGeo, matTurf);
            cap.position.set(tx, L.roofBaseY + L.pitchH + 0.16 * S, 0);
            cap.rotation.y = (rand() - 0.5) * 0.12;
            animGroup.add(cap);
        }
        turfCapGeo.dispose();

        const retainLogGeo = makeRoundedBox(L.roofW + 0.16 * S, 0.14 * S, 0.16 * S, 0.04 * S, 2, 2.4);
        for (const sz of [-1, 1]) {
            const rlog = makeMesh(`viking_turf_retainer_${sz > 0 ? 'f' : 'b'}`, retainLogGeo, matDarkTimber);
            rlog.position.set(0, L.roofBaseY + 0.06 * S, sz * (L.roofD * 0.48));
            animGroup.add(rlog);
        }
        retainLogGeo.dispose();
    }

    const doorFrame = markNamedPart(makeMesh('viking_front_door', makeRecessedPanel(1.14 * S, 1.74 * S, 0.26 * S, 0.12 * S, 0.18 * S, 0.022 * S), matDarkTimber));
    doorFrame.position.set(L.doorX, L.wallBaseY + 0.87 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    const doorHingeGeo = makeRoundedBox(0.54 * S, 0.075 * S, 0.035 * S, 0.012 * S, 1, 2.6);
    for (const [hi, hy] of [[1, L.wallBaseY + 0.52 * S], [2, L.wallBaseY + 1.24 * S]]) {
        const hinge = makeMesh(`viking_door_hinge_${hi}`, doorHingeGeo, matIron);
        hinge.position.set(L.doorX - 0.16 * S, hy, L.wallD * 0.5 + 0.045 * S);
        animGroup.add(hinge);
    }
    doorHingeGeo.dispose();

    const knockerRing = makeMesh('viking_door_ring', makeLatheProfile([
        [0, -0.025 * S], [0.065 * S, -0.025 * S], [0.075 * S, 0], [0.065 * S, 0.025 * S], [0, 0.025 * S]
    ], 12), matBrass);
    knockerRing.rotation.x = Math.PI * 0.5;
    knockerRing.position.set(L.doorX + 0.24 * S, L.wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.06 * S);
    animGroup.add(knockerRing);

    const porchZ = Math.min(L.wallD * 0.5 + 0.52 * S, L.plinthD * 0.5 - 0.16 * S);
    const porchTopY = L.wallBaseY + 1.92 * S;
    const porchAwning = markNamedPart(makeMesh('viking_porch_awning', makeFlaredRoof(1.64 * S, 0.42 * S, 0.86 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof));
    porchAwning.position.set(L.doorX, porchTopY - 0.04 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(porchAwning);

    const porchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, porchTopY - L.plinthH + 0.06 * S, 0.14 * S, 0.025 * S, 1, 2.55));
    for (const sgn of [-1, 1]) {
        const px = L.doorX + sgn * 0.66 * S;
        const pPost = makeMesh(`viking_porch_post_${sgn > 0 ? 'l' : 'r'}`, porchPostGeo, matDarkTimber);
        pPost.position.set(px, L.plinthH + (porchTopY - L.plinthH) * 0.5, porchZ);
        animGroup.add(pPost);
        makeStrutBetween(
            `viking_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [px, porchTopY - 0.42 * S, porchZ],
            [px, porchTopY - 0.02 * S, L.wallD * 0.5],
            0.038 * S, matDarkTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }
    porchPostGeo.dispose();

    const step1 = makeMesh('viking_entry_step_1', makeRoundedBox(1.42 * S, 0.12 * S, 0.44 * S, 0.025 * S, 1, 2.5), matStone);
    step1.position.set(L.doorX, L.plinthH + 0.04 * S, Math.min(L.wallD * 0.5 + 0.26 * S, L.plinthD * 0.5 - 0.26 * S));
    animGroup.add(step1);

    const lantX = L.doorX + 0.66 * S;
    const lantY = porchTopY - 0.36 * S;
    const lantZ = porchZ + 0.12 * S;
    makeStrutBetween('viking_lantern_arm', [lantX, porchTopY - 0.12 * S, porchZ], [lantX, porchTopY - 0.12 * S, lantZ + 0.06 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('viking_lantern_chain', [lantX, porchTopY - 0.12 * S, lantZ], [lantX, lantY + 0.11 * S, lantZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanternCap = makeMesh('viking_lantern_cap', makeLatheProfile([
        [0, -0.02 * S], [L.rLantern * 1.18, -0.02 * S], [L.rLantern * 0.5, 0.07 * S], [0, 0.09 * S]
    ], 8), matIron);
    lanternCap.position.set(lantX, lantY + 0.08 * S, lantZ);
    const lanternCore = markNamedPart(makeMesh('viking_lantern_core', makeRoundedBox(L.rLantern * 1.35, 0.18 * S, L.rLantern * 1.35, 0.025 * S, 1, 2.5), matGlow, false));
    lanternCore.position.set(lantX, lantY, lantZ);
    const lanternBase = makeMesh('viking_lantern_base', makeRoundedBox(L.rLantern * 1.65, 0.05 * S, L.rLantern * 1.65, 0.012 * S, 1, 2.5), matIron);
    lanternBase.position.set(lantX, lantY - 0.10 * S, lantZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    const lintelDecalMat = makeCanvasDecal('mat_viking_lintel_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkTimber, primaryColor: '#E6B84C', accentColor: pal.cloth });
        ctx2d.strokeStyle = '#FFF0C2';
        ctx2d.lineWidth = Math.round(w * 0.028);
        ctx2d.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('viking_lintel_crest', doorFrame, lintelDecalMat, [0.44 * S, 0.44 * S], {
        face: '+z', offsetUV: [0, 0.56 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.82 * S, 0.18 * S, 0.085 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winMullionGeo = makeRoundedBox(0.05 * S, 0.62 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    const winY = L.wallBaseY + 1.38 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winPlacements = [
        [1, L.wallW * 0.26, L.wallD * 0.5 * taperWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.24, -(L.wallD * 0.5 * taperWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.24, -(L.wallD * 0.5 * taperWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.wallW * 0.5 * taperWin + 0.02 * S, 0.10 * S, Math.PI * 0.5, -slopeX],
        [5, -(L.wallW * 0.5 * taperWin + 0.02 * S), 0.10 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const wf = makeMesh(`viking_win_frame_${wi}`, winFrameGeo, matDarkTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`viking_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.022 * S, winY, wz + Math.cos(ry) * 0.022 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wm = makeMesh(`viking_win_mullion_${wi}`, winMullionGeo, matDarkTimber);
        wm.position.set(wx + Math.sin(ry) * 0.045 * S, winY, wz + Math.cos(ry) * 0.045 * S);
        wm.rotation.set(0, ry, 0);
        wm.rotateX(tilt);
        const ws = makeMesh(`viking_win_sill_${wi}`, winSillGeo, matDarkTimber);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wm, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose(); winMullionGeo.dispose();

    const backButtressGeo = makeRoundedBox(0.20 * S, 1.35 * S, 0.28 * S, 0.03 * S, 1, 2.5, 0.78);
    const backButtress = makeMesh('viking_rear_buttress', backButtressGeo, matStone);
    backButtress.position.set(0, L.wallBaseY + 0.67 * S, -(L.wallD * 0.5 + 0.08 * S));
    animGroup.add(backButtress);
    backButtressGeo.dispose();

    let chimTopPos = null;
    if (hasHearthAndShields) {
        const chimX = L.wallW * 0.30;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.48 * S;
        const chimney = markNamedPart(makeMesh('viking_hearth_chimney', makeRoundedBox(0.74 * S, chimH, 0.74 * S, 0.06 * S, 2, 2.45, 0.86), matStone));
        chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
        const chimCollar = makeMesh('viking_chimney_collar', makeRoundedBox(0.86 * S, 0.16 * S, 0.86 * S, 0.04 * S, 2, 2.45), matStone);
        chimCollar.position.set(chimX, L.wallBaseY + chimH - 0.04 * S, chimZ);
        const chimFlue = makeMesh('viking_chimney_flue', makeRoundedBox(0.56 * S, 0.22 * S, 0.56 * S, 0.035 * S, 1, 2.5), matIron);
        chimFlue.position.set(chimX, L.wallBaseY + chimH + 0.10 * S, chimZ);
        animGroup.add(chimney, chimCollar, chimFlue);
        chimTopPos = [chimX, L.wallBaseY + chimH + 0.24 * S, chimZ];

        const shieldGeo = makeLatheProfile([
            [0, -0.025 * S], [L.rShield, -0.025 * S], [L.rShield, 0.025 * S], [L.rShield * 0.85, 0.04 * S], [0, 0.055 * S]
        ], 18);
        const bossGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.08 * S, 0.045 * S], [0, 0.065 * S]
        ], 12);
        const shieldDecalMat = makeCanvasDecal('mat_viking_shield_emblem', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
            ctx2d.fillStyle = pal.cloth;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.fillStyle = '#F2E5CE';
            for (let q = 0; q < 4; q++) {
                ctx2d.beginPath();
                ctx2d.moveTo(cx, cy);
                ctx2d.arc(cx, cy, rad * 0.88, q * Math.PI * 0.5, q * Math.PI * 0.5 + Math.PI * 0.25);
                ctx2d.closePath(); ctx2d.fill();
            }
            ctx2d.strokeStyle = '#383F49';
            ctx2d.lineWidth = w * 0.055;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = w * 0.022;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2); ctx2d.stroke();
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.46, metalness: 0.14 });

        const shieldY = L.wallBaseY + 1.24 * S;
        const taperSh = 1 - (1 - L.wallTaper) * ((shieldY - L.wallBaseY) / L.wallH);
        const shieldSpots = [
            [1, -L.wallW * 0.36, L.wallD * 0.5 * taperSh + 0.045 * S, 0],
            [2, L.wallW * 0.42, L.wallD * 0.5 * taperSh + 0.045 * S, 0]
        ];
        for (const [si, sx, sz, ry] of shieldSpots) {
            const sh = markNamedPart(makeMesh(`viking_wall_shield_${si}`, shieldGeo, matDarkTimber));
            sh.position.set(sx, shieldY, sz);
            sh.rotation.set(Math.PI * 0.5, ry, 0);
            animGroup.add(sh);
            const boss = makeMesh(`viking_shield_boss_${si}`, bossGeo, matBrass);
            boss.position.set(sx, shieldY, sz + 0.048 * S);
            boss.rotation.x = Math.PI * 0.5;
            animGroup.add(boss);
            mountSurfaceDecal(`viking_shield_face_${si}`, sh, shieldDecalMat, [L.rShield * 1.72, L.rShield * 1.72], {
                face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
            });
        }
        shieldGeo.dispose();
        bossGeo.dispose();

        const rackX = Math.max(-(L.plinthW * 0.5 - 0.36 * S), -(L.wallW * 0.5 + 0.24 * S));
        const rackZ = -0.35 * S;
        const rackFrameGeo = makeRoundedBox(0.32 * S, 0.54 * S, 0.07 * S, 0.015 * S, 1, 2.5);
        for (const dz of [-0.42 * S, 0.42 * S]) {
            const rf = makeMesh(`viking_woodrack_end_${dz > 0 ? 'f' : 'b'}`, rackFrameGeo, matDarkTimber);
            rf.position.set(rackX, L.plinthH + 0.25 * S, rackZ + dz);
            animGroup.add(rf);
        }
        rackFrameGeo.dispose();

        const logGeo = makeRoundedBox(L.rLog * 1.9, L.rLog * 1.9, 0.86 * S, L.rLog * 0.72, 2, 2.2);
        const logOffsets = [
            [-0.08 * S, 0.08 * S], [0.08 * S, 0.08 * S],
            [-0.07 * S, 0.22 * S], [0.07 * S, 0.22 * S],
            [0, 0.35 * S]
        ];
        for (const [li, [lx, ly]] of logOffsets.entries()) {
            const fLog = makeMesh(`viking_firewood_${li + 1}`, logGeo, matLog);
            fLog.position.set(rackX + lx, L.plinthH + ly, rackZ);
            fLog.rotation.y = (rand() - 0.5) * 0.06;
            animGroup.add(fLog);
        }
        logGeo.dispose();

        const banX = L.wallW * 0.5 * taperWin + 0.22 * S;
        const banTopY = L.wallBaseY + L.wallH - 0.26 * S;
        const banZ = -0.78 * S;
        makeStrutBetween('viking_banner_bar', [L.wallW * 0.45, banTopY, banZ], [banX + 0.26 * S, banTopY, banZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const bannerGeo = makeSubdividedSheet(0.46 * S, 1.12 * S, 0.018 * S, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.05 * S, pleatAmp: 0.016 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('viking_rune_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag_', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        bannerRig.group.position.set(banX, banTopY - 0.02 * S, banZ);
        bannerRig.group.rotation.y = Math.PI * 0.5;
        bannerRig.mesh.receiveShadow = false;
    }

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.12 });
    const rockGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.68, scaleZ: 1.05 });
    const maxPropX = L.plinthW * 0.5 - 0.36 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.36 * S;
    const greenery = [
        [1, Math.min(L.wallW * 0.44, maxPropX), Math.min(L.wallD * 0.5 + 0.28 * S, maxPropZ), bushGeo, matTurf, 0.17 * S],
        [2, -Math.min(L.wallW * 0.46, maxPropX), Math.min(L.wallD * 0.5 + 0.26 * S, maxPropZ), bushGeo, matTurf, 0.16 * S],
        [3, Math.min(L.wallW * 0.46, maxPropX), -Math.min(L.wallD * 0.5 + 0.24 * S, maxPropZ), rockGeo, matStone, 0.11 * S],
        [4, -Math.min(L.wallW * 0.44, maxPropX), -Math.min(L.wallD * 0.5 + 0.24 * S, maxPropZ), rockGeo, matStone, 0.12 * S]
    ];
    for (const [gi, gx, gz, geo, mat, gyOff] of greenery) {
        const prop = makeMesh(`viking_plinth_accent_${gi}`, geo, mat);
        prop.position.set(gx, L.plinthH + gyOff, gz);
        prop.rotation.y = rand() * Math.PI;
        animGroup.add(prop);
    }
    bushGeo.dispose();
    rockGeo.dispose();

    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, Math.min(L.wallD * 0.5 + 0.56 * S, L.plinthD * 0.5 - 0.10 * S)], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.22 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.wallW * 0.26, L.wallBaseY + 1.38 * S, L.wallD * 0.5 + 0.16 * S], [0, 0, 0], {
        accepts: ['shield', 'prop_small']
    });
    if (chimTopPos) {
        addSocket('vfx_exhaust', animGroup, chimTopPos, [0, 0, 0], {
            accepts: ['vfx_status', 'vfx_trail']
        });
    }

    addAutoCollider([plinth, wallMesh, stoneDado], { name: 'col_viking_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_viking_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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