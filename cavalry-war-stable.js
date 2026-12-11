// Asset: cavalry_war_stable | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Role: Medieval military cavalry war stable diorama with twin stall bays, hayloft hoist dormer, farrier forge chimney, and paddock.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'cavalry_war_stable',
    name: 'Cavalry War Stable',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'stable', 'cavalry', 'medieval', 'military', 'barracks', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_iron', options: ['royal_iron', 'crimson_lancer', 'verdant_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.3 },
        hasArmoryRackAndPaddock: { type: 'boolean', group: 'structure', default: true },
        hasHayloftDormer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Iron Stable', values: { colorway: 'royal_iron', accentColor: '', footprintWidth: 5.4, hasArmoryRackAndPaddock: true, hasHayloftDormer: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Post Stable', values: { colorway: 'royal_iron', accentColor: '', footprintWidth: 4.8, hasArmoryRackAndPaddock: false, hasHayloftDormer: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Lancer Stables', values: { colorway: 'crimson_lancer', accentColor: '', footprintWidth: 6.0, hasArmoryRackAndPaddock: true, hasHayloftDormer: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Stables', values: { colorway: 'verdant_ranger', accentColor: '#FF9E2C', footprintWidth: 5.1, hasArmoryRackAndPaddock: true, hasHayloftDormer: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Courtyard Barn', values: { colorway: 'crimson_lancer', accentColor: '#D4A24C', footprintWidth: 5.7, hasArmoryRackAndPaddock: false, hasHayloftDormer: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_warhorse_steed', 'medieval_blacksmith_forge', 'knight_training_dummies', 'cavalry_supply_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_iron', 'crimson_lancer', 'verdant_ranger'], 'royal_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.8, 6.0, 5.4);
    const hasArmoryRackAndPaddock = options.hasArmoryRackAndPaddock !== undefined ? Boolean(options.hasArmoryRackAndPaddock) : true;
    const hasHayloftDormer = options.hasHayloftDormer !== undefined ? Boolean(options.hasHayloftDormer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasArmoryRackAndPaddock, hasHayloftDormer, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_iron: { plaster: '#EDE4D3', timber: '#6B4423', timberDark: '#4D3018', stone: '#767E8A', roof: '#344966', banner: '#2A5CAA', brass: '#D4A24C', glow: '#FF9E2C' },
        crimson_lancer: { plaster: '#F1E7D8', timber: '#5C371E', timberDark: '#3F2413', stone: '#6E737D', roof: '#7D2E38', banner: '#B83240', brass: '#DEB054', glow: '#FF9A2E' },
        verdant_ranger: { plaster: '#EAE5D6', timber: '#5E3E22', timberDark: '#422B16', stone: '#6A7570', roof: '#2D5E43', banner: '#367D52', brass: '#CCA04A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallH = 2.68 * S;
    const wallD = 3.45 * S;
    const plinthH = 0.24 * S;
    const yardH = 0.06 * S;
    const hallZ = -0.48 * S;
    const wallBaseY = plinthH + yardH - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const pitchH = 1.92 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH,
        plinthD: 5.35 * S,
        yardW: (footprintWidth + 0.98) * S,
        yardH,
        yardD: 4.96 * S,
        wallW,
        wallH,
        wallD,
        wallTaper: roleProfile.wallTaper || 0.94,
        hallZ,
        wallBaseY,
        roofW: (footprintWidth + 0.96) * S,
        roofD: 4.35 * S,
        pitchH,
        roofThick: 0.17 * S,
        roofSag: 0.11 * S,
        roofBaseY,
        stallOffsetX: footprintWidth * 0.235 * S,
        stallW: 1.44 * S,
        stallH: 1.88 * S,
        hasArmoryRackAndPaddock,
        hasHayloftDormer
    });

    const matPlaster = makeMat('mat_stable_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_stable_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matTimberDark = makeMat('mat_stable_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.78, metalness: 0.03 });
    const matStone = makeMat('mat_stable_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
    const matYard = makeMat('mat_stable_yard', 'stone_mineral', { color: '#8A7B67', roughness: 0.90, metalness: 0.01 });
    const matRoof = makeMat('mat_stable_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_stable_banner', 'cloth_accent', { color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matHay = makeMat('mat_stable_hay', 'cloth_accent', { color: '#D6AE54', roughness: 0.85, metalness: 0.01, microKind: 'woven_basket' });
    const matIron = makeMat('mat_stable_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_stable_steel', 'metal_hardware', { color: '#AEB8C4', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_stable_brass', 'secondary_trim', { color: pal.brass, roughness: 0.25, metalness: 0.57, hdrMetalness: 0.90 });
    const matInterior = makeMat('mat_stable_interior', 'secondary_trim', { color: '#241B15', roughness: 0.92, metalness: 0.01 });
    const matWater = makeMat('mat_stable_water', 'glass_clear', { color: '#4EAAD6', roughness: 0.10, metalness: 0.14 });
    const matGrass = makeMat('mat_stable_grass', 'primary_surface', { color: '#54A344', roughness: 0.84, metalness: 0.02 });
    const matLanternGlow = makeMat('mat_stable_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stable_plaster) matByName.mat_stable_plaster.color.set(p.plaster);
        if (matByName.mat_stable_timber) matByName.mat_stable_timber.color.set(p.timber);
        if (matByName.mat_stable_timber_dark) matByName.mat_stable_timber_dark.color.set(p.timberDark);
        if (matByName.mat_stable_stone) matByName.mat_stable_stone.color.set(p.stone);
        if (matByName.mat_stable_roof) matByName.mat_stable_roof.color.set(p.roof);
        if (matByName.mat_stable_banner) matByName.mat_stable_banner.color.set(p.banner);
        if (matByName.mat_stable_brass) matByName.mat_stable_brass.color.set(p.brass);
        if (matByName.mat_stable_lantern_glow) {
            matByName.mat_stable_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_stable_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_stable_lantern_glow, g, 1.55);
        }
    });

    // 1. Plinth & Stepped Courtyard Pad
    const plinth = markNamedPart(makeMesh('stable_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPad = makeMesh('stable_yard_pad', makeRoundedBox(L.yardW, L.yardH, L.yardD, 0.04 * S, 2, 2.5), matYard);
    yardPad.position.set(0, L.plinthH + L.yardH * 0.5 - 0.008 * S, 0);
    animGroup.add(yardPad);

    const yardTopY = L.plinthH + L.yardH - 0.008 * S;

    // 2. Main Tapered Stable Hall & Heavy Stone Dado
    const wallMesh = markNamedPart(makeMesh('stable_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, L.hallZ);
    animGroup.add(wallMesh);

    const dadoH = 0.78 * S;
    const stoneDado = markNamedPart(makeMesh('stable_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, dadoH, L.wallD + 0.12 * S, 0.05 * S, 2, 2.45, 0.97), matStone));
    stoneDado.position.set(0, L.wallBaseY + dadoH * 0.5, L.hallZ);
    animGroup.add(stoneDado);

    // Corner & Bay Timber Posts + Tie Beams
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.06 * S, 0.24 * S, 0.03 * S, 1, 2.6));
    const postXs = [-L.wallW * 0.48, 0, L.wallW * 0.48];
    for (const px of postXs) {
        for (const sz of [-1, 1]) {
            const tag = px < -0.1 ? 'r' : px > 0.1 ? 'l' : 'c';
            const post = makeMesh(`stable_post_${tag}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(px, L.wallBaseY + L.wallH * 0.5, L.hallZ + sz * (L.wallD * 0.48));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.24 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`stable_tie_beam_${sz > 0 ? 'f' : 'b'}`, tieBeamGeo, matTimber);
        beam.position.set(0, L.wallBaseY + L.wallH - 0.12 * S, L.hallZ + sz * (L.wallD * 0.47));
        animGroup.add(beam);
    }
    tieBeamGeo.dispose();

    // 3. Twin Recessed Horse Stall Bays (Front +Z)
    const frontWallZ = L.hallZ + L.wallD * 0.5;
    const stallFrameGeo = makeRecessedPanel(L.stallW, L.stallH, 0.26 * S, 0.12 * S, 0.18 * S, 0.02 * S);
    const stallBackGeo = makeRoundedBox(L.stallW - 0.26 * S, L.stallH - 0.22 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    const lowerDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stallW - 0.26 * S, L.stallH * 0.54, 0.09 * S, 0.02 * S, 1, 2.5));
    const mangerGeo = makeRoundedBox(0.56 * S, 0.16 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const hingeGeo = makeRoundedBox(0.28 * S, 0.06 * S, 0.04 * S, 0.01 * S, 1, 2.6);

    for (const [side, sx] of [['l', L.stallOffsetX], ['r', -L.stallOffsetX]]) {
        const stallFrame = markNamedPart(makeMesh(`stable_stall_bay_${side}`, stallFrameGeo, matTimber));
        stallFrame.position.set(sx, L.wallBaseY + L.stallH * 0.5, frontWallZ + 0.05 * S);
        animGroup.add(stallFrame);

        const stallBack = makeMesh(`stable_stall_interior_${side}`, stallBackGeo, matInterior, false);
        stallBack.position.set(sx, L.wallBaseY + L.stallH * 0.5, frontWallZ - 0.02 * S);
        animGroup.add(stallBack);

        const lowerDoor = makeMesh(`stable_stall_door_${side}`, lowerDoorGeo, matTimberDark);
        lowerDoor.position.set(sx, L.wallBaseY + L.stallH * 0.28, frontWallZ + 0.08 * S);
        animGroup.add(lowerDoor);

        // Diagonal cross-brace on lower stall door
        makeStrutBetween(
            `stall_door_brace_${side}`,
            [sx - (L.stallW * 0.34), L.wallBaseY + 0.14 * S, frontWallZ + 0.125 * S],
            [sx + (L.stallW * 0.34), L.wallBaseY + L.stallH * 0.48, frontWallZ + 0.125 * S],
            0.036 * S, matTimber, { parent: animGroup, embed: 0.015 * S }
        );

        // Twin iron strap hinges + brass latch
        for (const hy of [L.wallBaseY + 0.26 * S, L.wallBaseY + L.stallH * 0.42]) {
            const h = makeMesh(`stall_hinge_${side}_${hy > L.wallBaseY + 0.5 * S ? 't' : 'b'}`, hingeGeo, matIron);
            h.position.set(sx - L.stallW * 0.28, hy, frontWallZ + 0.135 * S);
            animGroup.add(h);
        }
        const latch = makeMesh(`stall_latch_${side}`, makeRoundedBox(0.11 * S, 0.14 * S, 0.05 * S, 0.02 * S, 1, 2.5), matBrass);
        latch.position.set(sx + L.stallW * 0.32, L.wallBaseY + L.stallH * 0.42, frontWallZ + 0.138 * S);
        animGroup.add(latch);

        // Upper iron stall bars
        for (let b = -1; b <= 1; b++) {
            makeStrutBetween(
                `stall_bar_${side}_${b + 2}`,
                [sx + b * 0.28 * S, L.wallBaseY + L.stallH * 0.54, frontWallZ + 0.05 * S],
                [sx + b * 0.28 * S, L.wallBaseY + L.stallH - 0.12 * S, frontWallZ + 0.05 * S],
                0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
        }

        // Feed manger shelf on lower door lip
        const manger = makeMesh(`stall_manger_${side}`, mangerGeo, matTimber);
        manger.position.set(sx, L.wallBaseY + L.stallH * 0.52, frontWallZ + 0.18 * S);
        animGroup.add(manger);
        const mangerHay = makeMesh(`stall_manger_hay_${side}`, makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.85, seed: side === 'l' ? 11 : 29 }), matHay);
        mangerHay.position.set(sx, L.wallBaseY + L.stallH * 0.59, frontWallZ + 0.18 * S);
        animGroup.add(mangerHay);
    }
    stallFrameGeo.dispose(); stallBackGeo.dispose(); lowerDoorGeo.dispose(); mangerGeo.dispose(); hingeGeo.dispose();

    // Front Eaves Overhang Porch Canopy over Stall Bays
    const frontCanopy = markNamedPart(makeMesh('stable_stall_canopy', makeRoundedBox(L.wallW * 0.94, 0.12 * S, 0.78 * S, 0.03 * S, 2, 2.45), matRoof));
    frontCanopy.position.set(0, L.wallBaseY + L.stallH + 0.24 * S, frontWallZ + 0.36 * S);
    frontCanopy.rotation.x = 0.24;
    animGroup.add(frontCanopy);

    for (const bx of [-L.wallW * 0.42, 0, L.wallW * 0.42]) {
        const tag = bx < -0.1 ? 'r' : bx > 0.1 ? 'l' : 'c';
        makeStrutBetween(
            `canopy_brace_${tag}`,
            [bx, L.wallBaseY + L.stallH - 0.26 * S, frontWallZ],
            [bx, L.wallBaseY + L.stallH + 0.16 * S, frontWallZ + 0.62 * S],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 4. Flared Main Gable Roof (ridgeAxis: 'x') + Gables + Ridge Finials
    const roofMesh = markNamedPart(makeMesh('stable_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, L.hallZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('stable_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.24 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, L.hallZ);
    animGroup.add(ridgeBeam);

    // Brass cavalry ridge finials on both X ends
    const finialPts = [[0, 0], [0.09 * S, 0.02 * S], [0.11 * S, 0.14 * S], [0.05 * S, 0.24 * S], [0.07 * S, 0.34 * S], [0, 0.46 * S]];
    const finialGeo = makeLatheProfile(finialPts, 10);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`stable_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.roofW * 0.5 + 0.04 * S), L.roofBaseY + L.pitchH + 0.14 * S, L.hallZ);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Left & Right Gable Walls matched strictly to evalFlaredRoofY(..., 'x')
    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`stable_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(sgn * (L.wallW * 0.45), L.roofBaseY, L.hallZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // 5. Back Facade (-Z) & Side Walls Detail (4-View Polish)
    const backWallZ = L.hallZ - L.wallD * 0.5;
    const rearDoor = markNamedPart(makeMesh('stable_rear_feed_door', makeRecessedPanel(1.36 * S, 1.78 * S, 0.24 * S, 0.11 * S, 0.15 * S, 0.02 * S), matTimber));
    rearDoor.position.set(0, L.wallBaseY + 0.89 * S, backWallZ - 0.04 * S);
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    const rearWinGeo = makeRecessedPanel(0.76 * S, 0.64 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.015 * S);
    const rearGlassGeo = makeRoundedBox(0.56 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winY = L.wallBaseY + 1.82 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    for (const sgn of [-1, 1]) {
        const rw = makeMesh(`stable_rear_win_${sgn > 0 ? 'l' : 'r'}`, rearWinGeo, matTimber);
        rw.position.set(sgn * (L.wallW * 0.30), winY, L.hallZ - (L.wallD * 0.5 * taperWin + 0.03 * S));
        rw.rotation.y = Math.PI;
        const rg = makeMesh(`stable_rear_glass_${sgn > 0 ? 'l' : 'r'}`, rearGlassGeo, matLanternGlow, false);
        rg.position.set(sgn * (L.wallW * 0.30), winY, L.hallZ - (L.wallD * 0.5 * taperWin + 0.01 * S));
        animGroup.add(rw, rg);
    }
    rearWinGeo.dispose(); rearGlassGeo.dispose();

    // Rear stacked supply crate & hay bale tucked against rear dado (clamped inside plinth)
    const rearCrateZ = Math.max(-L.plinthD * 0.5 + 0.44 * S, backWallZ - 0.38 * S);
    const rearCrate = makeMesh('stable_rear_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.56 * S, 0.58 * S, 0.03 * S, 1, 2.5)), matTimber);
    rearCrate.position.set(L.wallW * 0.30, yardTopY + 0.26 * S, rearCrateZ);
    rearCrate.rotation.y = 0.06;
    animGroup.add(rearCrate);

    // 6. Hero Asymmetric Left-Side Farrier Forge Chimney & Anvil (-X)
    const chimX = -(L.wallW * 0.5 + 0.18 * S);
    const chimZ = L.hallZ - 0.42 * S;
    const chimH = L.wallH + L.pitchH + 0.38 * S;
    const chimney = markNamedPart(makeMesh('stable_farrier_chimney', makeRoundedBox(0.74 * S, chimH, 0.82 * S, 0.05 * S, 2, 2.45, 0.86), matStone));
    chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('stable_chimney_cap', makeRoundedBox(0.86 * S, 0.18 * S, 0.94 * S, 0.04 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, L.wallBaseY + chimH + 0.05 * S, chimZ);
    animGroup.add(chimney, chimCap);

    // Farrier anvil on stump beside forge base (clamped inside plinth -X)
    const anvilX = Math.max(-L.plinthW * 0.5 + 0.42 * S, chimX - 0.02 * S);
    const anvilZ = L.hallZ + 0.68 * S;
    const stumpGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.19 * S, 0.44 * S], [0, 0.44 * S]], 10);
    const anvilStump = makeMesh('farrier_anvil_stump', stumpGeo, matTimberDark);
    anvilStump.position.set(anvilX, yardTopY - 0.01 * S, anvilZ);
    const anvilBody = makeMesh('farrier_anvil', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.46 * S, 0.03 * S, 2, 2.4, 1.15)), matIron);
    anvilBody.position.set(anvilX, yardTopY + 0.52 * S, anvilZ);
    animGroup.add(anvilStump, anvilBody);
    stumpGeo.dispose();

    // 7. Structure Knob A: Hayloft Dormer + Hoist Crane & Suspended Hay Bale
    if (L.hasHayloftDormer) {
        const dormerW = 1.48 * S;
        const dormerH = 1.12 * S;
        const dormerD = 1.38 * S;
        const dormerY = L.roofBaseY + 0.62 * S;
        const dormerZ = frontWallZ - 0.12 * S;

        const dormerBody = markNamedPart(makeMesh('hayloft_dormer_body', makeRoundedBox(dormerW, dormerH, dormerD, 0.04 * S, 2, 2.5), matPlaster));
        dormerBody.position.set(0, dormerY + dormerH * 0.5, dormerZ);
        animGroup.add(dormerBody);

        const dormerRoof = makeMesh('hayloft_dormer_roof', makeFlaredRoof(dormerW + 0.44 * S, 0.72 * S, dormerD + 0.42 * S, 0.12 * S, 0.05 * S, { ridgeAxis: 'z' }), matRoof);
        dormerRoof.position.set(0, dormerY + dormerH - 0.04 * S, dormerZ + 0.04 * S);
        animGroup.add(dormerRoof);

        const loftDoor = makeMesh('hayloft_shutter_door', makeRecessedPanel(0.92 * S, 0.86 * S, 0.18 * S, 0.09 * S, 0.12 * S, 0.016 * S), matTimber);
        loftDoor.position.set(0, dormerY + 0.48 * S, dormerZ + dormerD * 0.5 + 0.02 * S);
        animGroup.add(loftDoor);

        const loftGlow = makeMesh('hayloft_slit_glow', makeRoundedBox(0.54 * S, 0.32 * S, 0.04 * S, 0.01 * S, 1, 2.6), matLanternGlow, false);
        loftGlow.position.set(0, dormerY + 0.52 * S, dormerZ + dormerD * 0.5 + 0.02 * S);
        animGroup.add(loftGlow);

        // Hoist beam, angled brace, pulley wheel, rope, and hay bale
        const beamY = dormerY + dormerH + 0.36 * S;
        const beamEndZ = dormerZ + dormerD * 0.5 + 0.72 * S;
        const hoistBeam = markNamedPart(makeMesh('hayloft_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 1.12 * S, 0.025 * S, 1, 2.5)), matTimber));
        hoistBeam.position.set(0, beamY, dormerZ + dormerD * 0.5 + 0.24 * S);
        animGroup.add(hoistBeam);

        makeStrutBetween('hayloft_hoist_brace', [0, dormerY + dormerH - 0.05 * S, dormerZ + dormerD * 0.5], [0, beamY - 0.04 * S, beamEndZ - 0.16 * S], 0.038 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

        const pulleyGeo = makeLatheProfile([[0, -0.04 * S], [0.13 * S, -0.04 * S], [0.11 * S, 0], [0.13 * S, 0.04 * S], [0, 0.04 * S]], 12);
        const pulley = makeMesh('hayloft_pulley', pulleyGeo, matIron);
        pulley.position.set(0, beamY - 0.16 * S, beamEndZ - 0.10 * S);
        pulley.rotation.z = Math.PI * 0.5;
        animGroup.add(pulley);
        pulleyGeo.dispose();

        const baleY = beamY - 0.72 * S;
        makeStrutBetween('hayloft_hoist_rope', [0, beamY - 0.14 * S, beamEndZ - 0.10 * S], [0, baleY + 0.18 * S, beamEndZ - 0.10 * S], 0.018 * S, matHay, { parent: animGroup, embed: 0.02 * S });

        const hoistBale = makeMesh('hayloft_bale', makeRoundedBox(0.56 * S, 0.36 * S, 0.42 * S, 0.05 * S, 2, 2.4), matHay);
        hoistBale.position.set(0, baleY, beamEndZ - 0.10 * S);
        hoistBale.rotation.y = 0.18;
        animGroup.add(hoistBale);
    }

    // 8. Front Wall Carriage Lanterns + Hanging Cavalry Sign + Heraldry Plaque
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.13 * S, 0.02 * S], [0.08 * S, 0.12 * S], [0, 0.18 * S]], 8);
    const lanternCoreGeo = makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    const lanternY = L.wallBaseY + 1.98 * S;
    for (const [tag, lx, lz, dirZ] of [
        ['fl', L.wallW * 0.44, frontWallZ, 1],
        ['fr', -L.wallW * 0.44, frontWallZ, 1],
        ['bk', -L.wallW * 0.16, backWallZ, -1]
    ]) {
        const armEndZ = lz + dirZ * 0.34 * S;
        makeStrutBetween(`lantern_bracket_${tag}`, [lx, lanternY + 0.16 * S, lz], [lx, lanternY + 0.16 * S, armEndZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`lantern_chain_${tag}`, [lx, lanternY + 0.16 * S, armEndZ - dirZ * 0.04 * S], [lx, lanternY + 0.04 * S, armEndZ - dirZ * 0.04 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron);
        lCap.position.set(lx, lanternY + 0.02 * S, armEndZ - dirZ * 0.04 * S);
        const lCore = makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matLanternGlow, false);
        lCore.position.set(lx, lanternY - 0.08 * S, armEndZ - dirZ * 0.04 * S);
        animGroup.add(lCap, lCore);
    }
    lanternCapGeo.dispose(); lanternCoreGeo.dispose();

    // Central Front Heraldic Cavalry Crest Plaque + 512px Motif Decal
    const crestPlaque = markNamedPart(makeMesh('stable_heraldry_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.72 * S, 0.10 * S, 0.03 * S, 2, 2.5)), matTimber));
    crestPlaque.position.set(0, L.wallBaseY + 2.28 * S, frontWallZ + 0.10 * S);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_stable_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.banner, primaryColor: pal.brass, accentColor: pal.roof });
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = Math.round(w * 0.045);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, Math.PI * 0.22, Math.PI * 0.78, true);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('stable_crest_decal', crestPlaque, heraldryMat, [0.54 * S, 0.56 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Hanging Cavalry Signboard on Front-Left Corner Post
    const signX = L.wallW * 0.48;
    const signArmZ = frontWallZ + 0.68 * S;
    makeStrutBetween('sign_bracket_arm', [signX, L.wallBaseY + 2.38 * S, frontWallZ], [signX, L.wallBaseY + 2.38 * S, signArmZ + 0.18 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const signBoard = markNamedPart(makeMesh('stable_sign_board', makeRoundedBox(0.10 * S, 0.48 * S, 0.64 * S, 0.02 * S, 2, 2.5), matTimber));
    signBoard.position.set(signX, L.wallBaseY + 1.94 * S, frontWallZ + 0.48 * S);
    animGroup.add(signBoard);
    for (const dz of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, L.wallBaseY + 2.38 * S, frontWallZ + 0.48 * S + dz], [signX, L.wallBaseY + 2.16 * S, frontWallZ + 0.48 * S + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    mountSurfaceDecal('stable_sign_decal_l', signBoard, heraldryMat, [0.46 * S, 0.38 * S], { face: '+x', surfaceOffset: 0.006 * S, parent: animGroup });

    // 9. Structure Knob B: Paddock Corral, Water Trough, War Banner & Cavalry Lance Rack
    if (L.hasArmoryRackAndPaddock) {
        // Front-Left Paddock Rail (clamped strictly inside plinth bounds)
        const railZ = L.plinthD * 0.5 - 0.44 * S;
        const pPostXs = [-L.wallW * 0.44, -L.wallW * 0.18, L.wallW * 0.06];
        const pPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.94 * S, 0.14 * S, 0.025 * S, 1, 2.5));
        for (const [pi, px] of pPostXs.entries()) {
            const pp = makeMesh(`paddock_post_${pi + 1}`, pPostGeo, matTimber);
            pp.position.set(px, yardTopY + 0.45 * S, railZ);
            pp.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(pp);
        }
        pPostGeo.dispose();

        for (const ry of [yardTopY + 0.38 * S, yardTopY + 0.74 * S]) {
            makeStrutBetween(`paddock_rail_${ry > yardTopY + 0.55 * S ? 't' : 'b'}`, [pPostXs[0], ry, railZ], [pPostXs[2], ry, railZ], 0.042 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }

        // Stone Horse Water Trough with Glossy Water Surface
        const troughX = -L.wallW * 0.31;
        const troughZ = railZ - 0.48 * S;
        const trough = markNamedPart(makeMesh('paddock_water_trough', makeRecessedPanel(1.12 * S, 0.48 * S, 0.54 * S, 0.09 * S, 0.30 * S, 0.025 * S, { upAxis: '+y' }), matStone));
        trough.position.set(troughX, yardTopY + 0.23 * S, troughZ);
        animGroup.add(trough);

        const waterSurface = makeMesh('paddock_trough_water', makeRoundedBox(0.90 * S, 0.06 * S, 0.34 * S, 0.015 * S, 1, 2.6), matWater, false);
        waterSurface.position.set(troughX, yardTopY + 0.36 * S, troughZ);
        animGroup.add(waterSurface);

        // Courtyard Hay Bale + Feed Barrel
        const yardBale = makeMesh('paddock_hay_bale', makeRoundedBox(0.68 * S, 0.42 * S, 0.46 * S, 0.05 * S, 2, 2.4), matHay);
        yardBale.position.set(-L.wallW * 0.04, yardTopY + 0.20 * S, troughZ - 0.06 * S);
        yardBale.rotation.y = -0.22;
        animGroup.add(yardBale);

        const barrelGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.25 * S, 0.30 * S], [0.20 * S, 0.62 * S], [0, 0.62 * S]], 12);
        const barrel = makeMesh('paddock_feed_barrel', barrelGeo, matTimberDark);
        barrel.position.set(L.wallW * 0.40, yardTopY - 0.01 * S, railZ - 0.54 * S);
        animGroup.add(barrel);
        barrelGeo.dispose();

        // Front-Right Cavalry War-Banner Mast + Skinned Pennant (flag_war_banner)
        const poleX = Math.min(L.plinthW * 0.5 - 0.44 * S, L.wallW * 0.44);
        const poleZ = railZ - 0.08 * S;
        const poleH = 3.55 * S;
        const poleBase = makeMesh('banner_pole_base', makeRoundedBox(0.38 * S, 0.26 * S, 0.38 * S, 0.04 * S, 2, 2.5), matStone);
        poleBase.position.set(poleX, yardTopY + 0.12 * S, poleZ);
        animGroup.add(poleBase);

        makeStrutBetween('banner_mast_pole', [poleX, yardTopY + 0.18 * S, poleZ], [poleX, yardTopY + poleH, poleZ], [0.052 * S, 0.038 * S], matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('banner_crossbar', [poleX - 0.34 * S, yardTopY + poleH - 0.22 * S, poleZ + 0.04 * S], [poleX + 0.34 * S, yardTopY + poleH - 0.22 * S, poleZ + 0.04 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const poleSpearGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.04 * S], [0.04 * S, 0.14 * S], [0, 0.32 * S]], 8);
        const poleSpear = makeMesh('banner_pole_finial', poleSpearGeo, matBrass);
        poleSpear.position.set(poleX, yardTopY + poleH - 0.02 * S, poleZ);
        animGroup.add(poleSpear);
        poleSpearGeo.dispose();

        const flagPivot = mountPivotAtLocal('flag_war_banner_pivot', animGroup, [poleX, yardTopY + poleH - 0.24 * S, poleZ + 0.05 * S], {
            role: 'cloth_flag', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        });
        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.38 * S, 0.018 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.58,
            curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('flag_war_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag_banner', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

        // Right-Side Cavalry Lance & Shield Armory Rack (+X)
        const rackX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.wallW * 0.5 + 0.26 * S);
        const rackFrame = markNamedPart(makeMesh('armory_lance_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 1.24 * S, 1.56 * S, 0.03 * S, 1, 2.5)), matTimber));
        rackFrame.position.set(rackX, yardTopY + 0.60 * S, L.hallZ + 0.08 * S);
        animGroup.add(rackFrame);

        const lanceGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.02 * S], [0.068 * S, 0.32 * S], [0.048 * S, 0.42 * S], [0.028 * S, 1.85 * S], [0, 2.28 * S]], 8);
        for (const [li, lz] of [-0.46 * S, 0, 0.46 * S].entries()) {
            const lance = makeMesh(`cavalry_lance_${li + 1}`, lanceGeo, li === 1 ? matBrass : matSteel);
            lance.position.set(rackX + 0.06 * S, yardTopY + 0.08 * S, L.hallZ + 0.08 * S + lz);
            lance.rotation.z = -0.10;
            animGroup.add(lance);
        }
        lanceGeo.dispose();

        const rackShield = makeMesh('armory_kite_shield', makeBeveledExtrude([[0, -0.34 * S], [0.22 * S, -0.04 * S], [0.24 * S, 0.26 * S], [0, 0.32 * S], [-0.24 * S, 0.26 * S], [-0.22 * S, -0.04 * S]], 0.06 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.03 * S }), matBanner);
        rackShield.position.set(rackX + 0.18 * S, yardTopY + 0.64 * S, L.hallZ + 0.08 * S);
        animGroup.add(rackShield);
    }

    // 10. Grounded Plinth Shrubbery Accents (Clamped Inside Plinth)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, -L.plinthW * 0.5 + 0.48 * S, L.plinthD * 0.5 - 0.52 * S],
        [2, L.plinthW * 0.5 - 0.48 * S, -L.plinthD * 0.5 + 0.52 * S]
    ]) {
        const bush = makeMesh(`stable_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, yardTopY + 0.15 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 11. Standard Building Sockets (Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, yardTopY, frontWallZ + 0.65 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.18 * S, L.hallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.wallBaseY + 2.28 * S, frontWallZ + 0.16 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });
    addSocket('mount_point_1', animGroup, [-L.wallW * 0.30, yardTopY + 0.78 * S, L.plinthD * 0.5 - 0.44 * S], [0, 0, 0], { accepts: ['reins_anchor', 'character_rider'] });

    // 12. Analytical Physics Colliders (3 primitives)
    addAutoCollider(plinth, { name: 'col_stable_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallMesh, stoneDado], { name: 'col_stable_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_stable_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}