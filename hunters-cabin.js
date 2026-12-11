// Asset: hunters_cabin | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi rustic timber hunter's cabin on a rounded stone plinth with notched log walls,
// flared shingle roof, deep recessed porch & windows, river-stone chimney, firewood rack, and hunting sign.

export const meta = {
    id: 'hunters_cabin',
    name: "Hunter's Cabin",
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'cabin', 'hunter', 'lodge', 'timber', 'forest', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_hearth', options: ['pine_hearth', 'snowy_trapper', 'autumn_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'shingle_gable', options: ['shingle_gable', 'mossy_steep'] },
        hasPorchAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pine Hearth Cabin',
            values: { colorway: 'pine_hearth', accentColor: '', footprintWidth: 4.4, roofStyle: 'shingle_gable', hasPorchAndChimney: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost',
            values: { colorway: 'pine_hearth', accentColor: '', footprintWidth: 3.8, roofStyle: 'shingle_gable', hasPorchAndChimney: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ranger Lodge',
            values: { colorway: 'autumn_ranger', accentColor: '', footprintWidth: 5.0, roofStyle: 'mossy_steep', hasPorchAndChimney: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Cabin',
            values: { colorway: 'snowy_trapper', accentColor: '#FF9E2C', footprintWidth: 4.4, roofStyle: 'mossy_steep', hasPorchAndChimney: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Steep Forest Hut',
            values: { colorway: 'autumn_ranger', accentColor: '#FFBE42', footprintWidth: 4.7, roofStyle: 'mossy_steep', hasPorchAndChimney: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['campfire_cooking_pot', 'wooden_archery_target', 'forest_pine_cluster', 'hunting_hound_companion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_hearth', 'snowy_trapper', 'autumn_ranger'], 'pine_hearth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofStyle = pick(options.roofStyle, ['shingle_gable', 'mossy_steep'], 'shingle_gable');
    const hasPorchAndChimney = options.hasPorchAndChimney !== undefined ? Boolean(options.hasPorchAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasPorchAndChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pine_hearth: {
            log: '#8C5C34', timber: '#5B3A1E', plaster: '#E8DCC8', stone: '#767E89',
            roof: '#3B5C47', foliage: '#3E8248', cloth: '#B84A39', glow: '#FF9E2C'
        },
        snowy_trapper: {
            log: '#785134', timber: '#4B3220', plaster: '#EBF0F4', stone: '#6D7784',
            roof: '#DCE7F2', foliage: '#2E6248', cloth: '#9E3842', glow: '#FFA834'
        },
        autumn_ranger: {
            log: '#9A6436', timber: '#603B1D', plaster: '#EFE2CC', stone: '#7C7A72',
            roof: '#7B3E2E', foliage: '#C26B2E', cloth: '#3B6E52', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pine_hearth;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isSteep = roofStyle === 'mossy_steep';

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.25) * S,
        plinthH: 0.26 * S,
        plinthD: 5.0 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.35 * S,
        wallTaper: roleProfile.wallTaper ? clamp(roleProfile.wallTaper, 0.92, 0.95, 0.94) : 0.94,
        roofW: (footprintWidth + 0.96) * S,
        roofD: 4.35 * S,
        pitchH: (isSteep ? 2.18 : 1.76) * S,
        roofThick: 0.16 * S,
        roofSag: (isSteep ? 0.14 : 0.09) * S,
        doorX: -0.42 * S,
        porchW: 1.76 * S,
        porchD: 0.78 * S,
        porchH: 0.12 * S
    });

    const matLog = makeMat('mat_cabin_log', 'wood_natural', { color: pal.log, roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matTimber = makeMat('mat_cabin_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matPlaster = makeMat('mat_cabin_chink', 'secondary_trim', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matStone = makeMat('mat_cabin_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02 });
    const matRoof = makeMat('mat_cabin_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matFoliage = makeMat('mat_cabin_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.85, metalness: 0.02 });
    const matCloth = makeMat('mat_cabin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_cabin_iron', 'metal_hardware', { color: '#373D46', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_cabin_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_hearth;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cabin_log) matByName.mat_cabin_log.color.set(p.log);
        if (matByName.mat_cabin_timber) matByName.mat_cabin_timber.color.set(p.timber);
        if (matByName.mat_cabin_chink) matByName.mat_cabin_chink.color.set(p.plaster);
        if (matByName.mat_cabin_stone) matByName.mat_cabin_stone.color.set(p.stone);
        if (matByName.mat_cabin_roof) matByName.mat_cabin_roof.color.set(p.roof);
        if (matByName.mat_cabin_foliage) matByName.mat_cabin_foliage.color.set(p.foliage);
        if (matByName.mat_cabin_cloth) matByName.mat_cabin_cloth.color.set(p.cloth);
        if (matByName.mat_cabin_glow) {
            matByName.mat_cabin_glow.color.set(g);
            setDayEmissive(matByName.mat_cabin_glow, g, 0.20);
            setNightEmissive(matByName.mat_cabin_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('cabin_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('cabin_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matLog));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = markNamedPart(makeMesh('cabin_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.52 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5), matStone));
    stoneDado.position.set(0, wallBaseY + 0.26 * S, 0);
    animGroup.add(stoneDado);

    const courseCount = 5;
    for (let i = 0; i < courseCount; i++) {
        const frac = (i + 0.5) / courseCount;
        const cy = wallBaseY + 0.54 * S + frac * (L.wallH - 0.64 * S);
        const tAtY = 1 - (1 - L.wallTaper) * ((cy - wallBaseY) / L.wallH);
        const courseW = L.wallW * tAtY + 0.34 * S;
        const courseD = L.wallD * tAtY + 0.34 * S;
        const logBarX = makeMesh(`cabin_log_beam_x_${i + 1}`, makeRoundedBox(courseW, 0.22 * S, L.wallD * tAtY + 0.05 * S, 0.07 * S, 2, 2.35), i % 2 === 0 ? matLog : matTimber);
        logBarX.position.set(0, cy, 0);
        const logBarZ = makeMesh(`cabin_log_beam_z_${i + 1}`, makeRoundedBox(L.wallW * tAtY + 0.05 * S, 0.20 * S, courseD, 0.07 * S, 2, 2.35), i % 2 === 0 ? matTimber : matLog);
        logBarZ.position.set(0, cy + 0.09 * S, 0);
        animGroup.add(logBarX, logBarZ);
    }

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.06 * S, 0.24 * S, 0.04 * S, 2, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`cabin_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(sx * (L.wallW * 0.475), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.475));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('cabin_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('cabin_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.24 * S, 0.26 * S, 0.05 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const ridgeBandGeo = makeRoundedBox(0.10 * S, 0.27 * S, 0.29 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const band = makeMesh(`ridge_iron_band_${sgn > 0 ? 'l' : 'r'}`, ridgeBandGeo, matIron);
        band.position.set(sgn * (L.roofW * 0.46), roofBaseY + L.pitchH + 0.06 * S, 0);
        animGroup.add(band);
    }
    ridgeBandGeo.dispose();

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = markNamedPart(makeMesh(`cabin_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster));
        gable.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(gable);
        const beamH = evalFlaredRoofY(L.wallW * 0.46, 0, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') * 0.48;
        const gableTie = makeMesh(`gable_tie_beam_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.22 * S, 0.14 * S, L.wallD * 0.62, 0.02 * S, 1, 2.5), matTimber);
        gableTie.position.set(sgn * (L.wallW * 0.46), roofBaseY + beamH, 0);
        animGroup.add(gableTie);
    }
    gableGeo.dispose();

    if (isSteep) {
        const mossGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.5, scaleY: 0.55, scaleZ: 1.15 });
        for (const [mi, mx, mz] of [[1, -0.95 * S, 0.92 * S], [2, 0.72 * S, 1.18 * S], [3, -0.55 * S, -1.02 * S]]) {
            const my = roofBaseY + evalFlaredRoofY(mx, mz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.05 * S;
            const moss = makeMesh(`roof_moss_puff_${mi}`, mossGeo, matFoliage);
            moss.position.set(mx, my, mz);
            moss.rotation.set(mz > 0 ? 0.48 : -0.48, (rand() - 0.5) * 0.4, 0);
            animGroup.add(moss);
        }
        mossGeo.dispose();

        const ventGeo = makeRecessedPanel(0.16 * S, 0.46 * S, 0.46 * S, 0.06 * S, 0.08 * S, 0.015 * S, { upAxis: '+x' });
        const ventL = makeMesh('gable_attic_vent_l', ventGeo, matTimber);
        ventL.position.set(L.wallW * 0.48, roofBaseY + L.pitchH * 0.52, 0);
        const ventR = makeMesh('gable_attic_vent_r', makeRecessedPanel(0.16 * S, 0.46 * S, 0.46 * S, 0.06 * S, 0.08 * S, 0.015 * S, { upAxis: '-x' }), matTimber);
        ventR.position.set(-L.wallW * 0.48, roofBaseY + L.pitchH * 0.52, 0);
        animGroup.add(ventL, ventR);
        ventGeo.dispose();
    }

    const porchDeckY = L.plinthH + L.porchH * 0.5 - 0.01 * S;
    const porchCenterZ = L.wallD * 0.5 + L.porchD * 0.46;
    const porchDeck = markNamedPart(makeMesh('cabin_porch_deck', makeRoundedBox(L.porchW, L.porchH, L.porchD, 0.03 * S, 2, 2.5), matTimber));
    porchDeck.position.set(L.doorX, porchDeckY, porchCenterZ);
    animGroup.add(porchDeck);

    const stepZ = Math.min(L.plinthD * 0.5 - 0.20 * S, porchCenterZ + L.porchD * 0.5 + 0.14 * S);
    const frontStep = makeMesh('cabin_front_step', makeRoundedBox(1.16 * S, 0.10 * S, 0.34 * S, 0.03 * S, 2, 2.45), matStone);
    frontStep.position.set(L.doorX, L.plinthH + 0.04 * S, stepZ);
    animGroup.add(frontStep);

    const doorFrame = markNamedPart(makeMesh('cabin_front_door', makeRecessedPanel(1.06 * S, 1.66 * S, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const hingeGeo = makeRoundedBox(0.32 * S, 0.07 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    for (const [hi, hy] of [['top', 1.30 * S], ['bot', 0.52 * S]]) {
        const hinge = makeMesh(`door_iron_hinge_${hi}`, hingeGeo, matIron);
        hinge.position.set(L.doorX - 0.26 * S, wallBaseY + hy, L.wallD * 0.5 + 0.08 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const handleKnob = makeMesh('door_brass_handle', makeLatheProfile([[0, -0.04 * S], [0.045 * S, -0.02 * S], [0.055 * S, 0], [0.045 * S, 0.02 * S], [0, 0.04 * S]], 10), matBrass);
    handleKnob.position.set(L.doorX + 0.28 * S, wallBaseY + 0.90 * S, L.wallD * 0.5 + 0.09 * S);
    animGroup.add(handleKnob);

    const porchAwning = markNamedPart(makeMesh('cabin_porch_awning', makeRoundedBox(L.porchW + 0.20 * S, 0.13 * S, L.porchD + 0.22 * S, 0.035 * S, 2, 2.4), matRoof));
    porchAwning.position.set(L.doorX, wallBaseY + 1.94 * S, porchCenterZ + 0.05 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    const porchColGeo = makeRoundedBox(0.14 * S, 1.82 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    const porchPostZ = porchCenterZ + L.porchD * 0.36;
    for (const sgn of [-1, 1]) {
        const px = L.doorX + sgn * (L.porchW * 0.42);
        const pCol = makeMesh(`porch_column_${sgn > 0 ? 'l' : 'r'}`, porchColGeo, matTimber);
        pCol.position.set(px, porchDeckY + 0.92 * S, porchPostZ);
        animGroup.add(pCol);
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [px, wallBaseY + 1.44 * S, L.wallD * 0.5], [px, wallBaseY + 1.82 * S, porchPostZ], 0.04 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }
    porchColGeo.dispose();

    const railX = L.doorX + L.porchW * 0.42;
    const sideRail = makeMesh('porch_side_rail', makeRoundedBox(0.08 * S, 0.08 * S, L.porchD * 0.78, 0.02 * S, 1, 2.5), matTimber);
    sideRail.position.set(railX, porchDeckY + 0.62 * S, porchCenterZ - 0.04 * S);
    animGroup.add(sideRail);
    for (let bi = 0; bi < 3; bi++) {
        const bz = L.wallD * 0.5 + 0.16 * S + bi * 0.20 * S;
        makeStrutBetween(`porch_baluster_${bi + 1}`, [railX, porchDeckY + 0.02 * S, bz], [railX, porchDeckY + 0.62 * S, bz], 0.024 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }

    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.05 * S, 0.66 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.64 * S, 0.05 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const winY = wallBaseY + 1.44 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 1.05 * S, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, -0.35 * S, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.03 * S, 0.35 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), 0.15 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`cabin_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`cabin_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`cabin_win_mullion_v_${wi}`, mullionVGeo, matTimber);
        mv.position.set(wx + Math.sin(ry) * 0.055 * S, winY, wz + Math.cos(ry) * 0.055 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`cabin_win_mullion_h_${wi}`, mullionHGeo, matTimber);
        mh.position.set(wx + Math.sin(ry) * 0.068 * S, winY, wz + Math.cos(ry) * 0.068 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`cabin_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose();

    const crestMat = makeCanvasDecal('mat_cabin_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.cloth });
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = Math.round(w * 0.028);
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.64);
        ctx2d.lineTo(w * 0.34, h * 0.36);
        ctx2d.moveTo(w * 0.5, h * 0.64);
        ctx2d.lineTo(w * 0.66, h * 0.36);
        ctx2d.moveTo(w * 0.40, h * 0.47);
        ctx2d.lineTo(w * 0.28, h * 0.44);
        ctx2d.moveTo(w * 0.60, h * 0.47);
        ctx2d.lineTo(w * 0.72, h * 0.44);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('cabin_lintel_crest', doorFrame, crestMat, [0.46 * S, 0.46 * S], {
        face: '+z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const stumpX = clamp(-L.wallW * 0.26, -(L.plinthW * 0.5 - 0.40 * S), L.plinthW * 0.5 - 0.40 * S, -1.1 * S);
    const stumpZ = clamp(-(L.wallD * 0.5 + 0.42 * S), -(L.plinthD * 0.5 - 0.35 * S), -L.wallD * 0.5 - 0.28 * S, -2.05 * S);
    const chopStump = markNamedPart(makeMesh('cabin_chop_stump', makeLatheProfile([[0, 0], [0.25 * S, 0], [0.23 * S, 0.18 * S], [0.21 * S, 0.42 * S], [0, 0.42 * S]], 12), matLog));
    chopStump.position.set(stumpX, L.plinthH - 0.02 * S, stumpZ);
    const axeHead = makeMesh('cabin_camp_axe_head', makeRoundedBox(0.18 * S, 0.13 * S, 0.05 * S, 0.015 * S, 1, 2.5), matIron);
    axeHead.position.set(stumpX + 0.02 * S, L.plinthH + 0.43 * S, stumpZ);
    axeHead.rotation.z = -0.35;
    const axeHandle = makeMesh('cabin_camp_axe_handle', makeRoundedBox(0.045 * S, 0.48 * S, 0.045 * S, 0.012 * S, 1, 2.5), matTimber);
    axeHandle.position.set(stumpX + 0.16 * S, L.plinthH + 0.58 * S, stumpZ);
    axeHandle.rotation.z = -0.68;
    animGroup.add(chopStump, axeHead, axeHandle);

    const peltRoll = makeMesh('cabin_porch_pelt_roll', makeLatheProfile([[0, -0.32 * S], [0.11 * S, -0.30 * S], [0.11 * S, 0.30 * S], [0, 0.32 * S]], 12), matCloth);
    peltRoll.rotation.z = Math.PI * 0.5;
    peltRoll.position.set(L.doorX - 0.35 * S, porchDeckY + 0.15 * S, porchCenterZ + 0.08 * S);
    animGroup.add(peltRoll);

    let chimneyTopPos = null;
    if (hasPorchAndChimney) {
        const chimX = L.wallW * 0.34;
        const chimZ = -L.wallD * 0.24;
        const chimH = L.wallH + L.pitchH + 0.46 * S;
        const chimney = markNamedPart(makeMesh('cabin_stone_chimney', makeRoundedBox(0.76 * S, chimH, 0.76 * S, 0.06 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('cabin_chimney_cap', makeRoundedBox(0.92 * S, 0.16 * S, 0.92 * S, 0.04 * S, 2, 2.5), matStone);
        const chimCapY = wallBaseY + chimH + 0.04 * S;
        chimCap.position.set(chimX, chimCapY, chimZ);
        const chimHood = makeMesh('cabin_chimney_hood', makeRoundedBox(0.84 * S, 0.08 * S, 0.84 * S, 0.025 * S, 2, 2.4), matIron);
        chimHood.position.set(chimX, chimCapY + 0.30 * S, chimZ);
        animGroup.add(chimney, chimCap, chimHood);
        for (const sx of [-0.30 * S, 0.30 * S]) {
            for (const sz of [-0.30 * S, 0.30 * S]) {
                makeStrutBetween(`chimney_hood_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [chimX + sx, chimCapY + 0.05 * S, chimZ + sz], [chimX + sx, chimCapY + 0.28 * S, chimZ + sz], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            }
        }
        chimneyTopPos = [chimX, chimCapY + 0.38 * S, chimZ];

        const rackX = -(L.wallW * 0.5 + 0.24 * S);
        const rackZ = -0.58 * S;
        const rackClampedX = Math.max(-(L.plinthW * 0.5 - 0.28 * S), rackX);
        const rackFrameF = makeMesh('firewood_rack_post_f', makeRoundedBox(0.38 * S, 0.96 * S, 0.09 * S, 0.02 * S, 1, 2.5), matTimber);
        rackFrameF.position.set(rackClampedX, L.plinthH + 0.46 * S, rackZ + 0.46 * S);
        const rackFrameB = makeMesh('firewood_rack_post_b', makeRoundedBox(0.38 * S, 0.96 * S, 0.09 * S, 0.02 * S, 1, 2.5), matTimber);
        rackFrameB.position.set(rackClampedX, L.plinthH + 0.46 * S, rackZ - 0.46 * S);
        const rackRoof = makeMesh('firewood_rack_roof', makeRoundedBox(0.50 * S, 0.08 * S, 1.12 * S, 0.02 * S, 1, 2.45), matRoof);
        rackRoof.position.set(rackClampedX - 0.02 * S, L.plinthH + 0.96 * S, rackZ);
        rackRoof.rotation.z = 0.22;
        animGroup.add(rackFrameF, rackFrameB, rackRoof);

        const firewoodGeo = makeLatheProfile([[0, -0.18 * S], [0.095 * S, -0.17 * S], [0.095 * S, 0.17 * S], [0, 0.18 * S]], 8);
        for (const [fi, fy, fz] of [
            [1, 0.11 * S, -0.24 * S], [2, 0.11 * S, 0], [3, 0.11 * S, 0.24 * S],
            [4, 0.28 * S, -0.12 * S], [5, 0.28 * S, 0.12 * S], [6, 0.44 * S, 0]
        ]) {
            const fw = makeMesh(`firewood_log_${fi}`, firewoodGeo, fi % 2 === 0 ? matLog : matTimber);
            fw.rotation.set(0, (rand() - 0.5) * 0.08, Math.PI * 0.5);
            fw.position.set(rackClampedX, L.plinthH + fy, rackZ + fz);
            animGroup.add(fw);
        }
        firewoodGeo.dispose();

        const bracketX = Math.min(L.plinthW * 0.5 - 0.36 * S, 1.26 * S);
        const bracketY = wallBaseY + 2.12 * S;
        const bracketZEnd = Math.min(L.plinthD * 0.5 - 0.22 * S, L.wallD * 0.5 + 0.68 * S);
        makeStrutBetween('hunter_sign_arm', [bracketX, bracketY, L.wallD * 0.5 - 0.02 * S], [bracketX, bracketY, bracketZEnd], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('hunter_sign_brace', [bracketX, bracketY - 0.32 * S, L.wallD * 0.5 - 0.02 * S], [bracketX, bracketY, L.wallD * 0.5 + 0.32 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const signZ = L.wallD * 0.5 + 0.34 * S;
        const signBoard = markNamedPart(makeMesh('hunter_sign_board', makeRoundedBox(0.09 * S, 0.42 * S, 0.52 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(bracketX, bracketY - 0.42 * S, signZ);
        animGroup.add(signBoard);
        for (const dz of [-0.15 * S, 0.15 * S]) {
            makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [bracketX, bracketY, signZ + dz], [bracketX, bracketY - 0.22 * S, signZ + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const signDecalMat = makeCanvasDecal('mat_hunter_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.timber;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = Math.round(w * 0.05);
            ctx2d.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LODGE', w * 0.5, h * 0.52, w * 0.76);
        }, { width: 256, height: 256, roughness: 0.45, metalness: 0.10 });
        mountSurfaceDecal('hunter_sign_face_r', signBoard, signDecalMat, [0.44 * S, 0.34 * S], { face: '+x', surfaceOffset: 0.006 * S, parent: animGroup });
        mountSurfaceDecal('hunter_sign_face_l', signBoard, signDecalMat, [0.44 * S, 0.34 * S], { face: '-x', surfaceOffset: 0.006 * S, parent: animGroup });

        const lantZ = bracketZEnd - 0.06 * S;
        makeStrutBetween('lantern_chain', [bracketX, bracketY, lantZ], [bracketX, bracketY - 0.20 * S, lantZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lantCap = makeMesh('porch_lantern_cap', makeLatheProfile([[0, 0], [0.12 * S, 0], [0.06 * S, 0.09 * S], [0, 0.11 * S]], 8), matIron);
        lantCap.position.set(bracketX, bracketY - 0.26 * S, lantZ);
        const lantCore = markNamedPart(makeMesh('porch_lantern_core', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.03 * S, 1, 2.4), matGlow, false));
        lantCore.position.set(bracketX, bracketY - 0.36 * S, lantZ);
        const lantBase = makeMesh('porch_lantern_base', makeRoundedBox(0.17 * S, 0.06 * S, 0.17 * S, 0.02 * S, 1, 2.5), matBrass);
        lantBase.position.set(bracketX, bracketY - 0.47 * S, lantZ);
        animGroup.add(lantCap, lantCore, lantBase);
    }

    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.1 });
    const rockGeo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.1 });
    const maxPropX = L.plinthW * 0.5 - 0.42 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [bi, bx, bz] of [
        [1, clamp(1.42 * S, -maxPropX, maxPropX, 1.4 * S), clamp(L.wallD * 0.5 + 0.34 * S, -maxPropZ, maxPropZ, 1.9 * S)],
        [2, clamp(-1.58 * S, -maxPropX, maxPropX, -1.5 * S), clamp(L.wallD * 0.5 + 0.30 * S, -maxPropZ, maxPropZ, 1.9 * S)],
        [3, clamp(1.36 * S, -maxPropX, maxPropX, 1.3 * S), clamp(-(L.wallD * 0.5 + 0.36 * S), -maxPropZ, maxPropZ, -1.9 * S)]
    ]) {
        const bush = makeMesh(`cabin_pine_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.18 * S, bz);
        animGroup.add(bush);
    }
    for (const [ri, rx, rz] of [
        [1, clamp(1.75 * S, -maxPropX, maxPropX, 1.7 * S), clamp(L.wallD * 0.5 + 0.22 * S, -maxPropZ, maxPropZ, 1.8 * S)],
        [2, clamp(-1.72 * S, -maxPropX, maxPropX, -1.7 * S), clamp(-(L.wallD * 0.5 + 0.28 * S), -maxPropZ, maxPropZ, -1.8 * S)]
    ]) {
        const rock = makeMesh(`cabin_plinth_rock_${ri}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + 0.08 * S, rz);
        animGroup.add(rock);
    }
    bushGeo.dispose(); rockGeo.dispose();

    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + L.porchH, porchCenterZ + L.porchD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.19 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.doorX + 0.85 * S, wallBaseY + 1.48 * S, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    if (chimneyTopPos) {
        addSocket('vfx_exhaust', animGroup, chimneyTopPos, [0, 0, 0], { accepts: ['vfx_status'] });
    }

    addAutoCollider([plinth, wallMesh, stoneDado], { name: 'col_cabin_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const slopeAngle = Math.atan2(L.pitchH, L.roofD * 0.5);
    const slopeHalfD = Math.hypot(L.pitchH, L.roofD * 0.5) * 0.5;
    addCollider({
        name: 'col_roof_front', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, roofBaseY + L.pitchH * 0.5, L.roofD * 0.25],
        rot: [slopeAngle, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.6, slopeHalfD]
    });
    addCollider({
        name: 'col_roof_back', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, roofBaseY + L.pitchH * 0.5, -L.roofD * 0.25],
        rot: [-slopeAngle, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.6, slopeHalfD]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}