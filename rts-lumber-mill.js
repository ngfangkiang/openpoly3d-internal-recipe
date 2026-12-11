// Asset: rts_lumber_mill | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS lumber mill with tapered half-timber millhouse, flared roof, spinning circular saw (rotor_pivot), and optional side waterwheel (gear_pivot) + log crane.

export const meta = {
    id: 'rts_lumber_mill',
    name: 'RTS Lumber Mill',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_machinery', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'rts', 'lumber_mill', 'sawmill', 'wood', 'resource', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_keep', 'emerald_grove'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasWaterwheelAndCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Timber Mill', values: { colorway: 'royal_blue', accentColor: '', footprintWidth: 4.6, hasWaterwheelAndCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frontier Saw Shack', values: { colorway: 'emerald_grove', accentColor: '', footprintWidth: 4.0, hasWaterwheelAndCrane: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Sawmill', values: { colorway: 'crimson_keep', accentColor: '', footprintWidth: 5.2, hasWaterwheelAndCrane: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Mill', values: { colorway: 'royal_blue', accentColor: '#FF9E2C', footprintWidth: 4.9, hasWaterwheelAndCrane: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dryland Logging Mill', values: { colorway: 'crimson_keep', accentColor: '#FF9E2C', footprintWidth: 4.6, hasWaterwheelAndCrane: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_barracks', 'rts_gold_mine', 'rts_watch_tower', 'rts_timber_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_blue', 'crimson_keep', 'emerald_grove'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasWaterwheelAndCrane = options.hasWaterwheelAndCrane !== undefined ? Boolean(options.hasWaterwheelAndCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasWaterwheelAndCrane, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_blue: { roof: '#2F6FD6', banner: '#2457AD', plaster: '#EFE5D4', timber: '#6E4726', warmWood: '#9C6B3F', stone: '#757E8A', glow: '#FF9E2C' },
        crimson_keep: { roof: '#B83946', banner: '#942834', plaster: '#F2E7DA', timber: '#5B3720', warmWood: '#96633B', stone: '#6C727C', glow: '#FF9E2C' },
        emerald_grove: { roof: '#2F7D52', banner: '#23613F', plaster: '#ECE6D6', timber: '#634124', warmWood: '#9E6E42', stone: '#6E7872', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallWBase = footprintWidth * 0.62;
    const deckWBase = Math.max(1.62, footprintWidth * 0.36);
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.85) * S,
        plinthH: 0.24 * S,
        plinthD: 4.8 * S,
        wallW: wallWBase * S,
        wallH: 2.45 * S,
        wallD: 3.05 * S,
        millX: -0.48 * S,
        millZ: -0.22 * S,
        roofW: (wallWBase + 0.78) * S,
        roofD: 3.85 * S,
        pitchH: 1.72 * S,
        roofThick: 0.15 * S,
        roofSag: (roleProfile.roofSag || 0.09) * S,
        deckW: deckWBase * S,
        deckD: 2.65 * S,
        deckH: 0.26 * S,
        rSaw: 0.44 * S,
        rWheel: 1.02 * S,
        rLog: 0.16 * S,
        hasWaterwheelAndCrane
    });

    const matStone = makeMat('mat_mill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matPlaster = makeMat('mat_mill_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_mill_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02 });
    const matWarmWood = makeMat('mat_mill_warm_wood', 'wood_natural', { color: pal.warmWood, roughness: 0.70, metalness: 0.02 });
    const matBark = makeMat('mat_mill_bark', 'wood_natural', { color: '#5A3B22', roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matCutWood = makeMat('mat_mill_cut_wood', 'wood_natural', { color: '#DFC08E', roughness: 0.66, metalness: 0.02 });
    const matRoof = makeMat('mat_mill_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_mill_banner', 'cloth_accent', { color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matSteel = makeMat('mat_mill_steel', 'metal_hardware', { color: '#C2CEDB', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGrass = makeMat('mat_mill_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matWater = makeMat('mat_mill_water', 'glass_clear', { color: '#45A8DC', roughness: 0.12, metalness: 0.14 });
    const matGlow = makeMat('mat_mill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_banner) matByName.mat_mill_banner.color.set(p.banner);
        if (matByName.mat_mill_plaster) matByName.mat_mill_plaster.color.set(p.plaster);
        if (matByName.mat_mill_timber) matByName.mat_mill_timber.color.set(p.timber);
        if (matByName.mat_mill_warm_wood) matByName.mat_mill_warm_wood.color.set(p.warmWood);
        if (matByName.mat_mill_glow) {
            matByName.mat_mill_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_glow, g, 0.22);
            setNightEmissive(matByName.mat_mill_glow, g, 1.45);
        }
    });

    // 1. Plinth & Stepped Stone Curb
    const plinth = markNamedPart(makeMesh('mill_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPad = makeMesh('mill_yard_pad', makeRoundedBox(L.plinthW - 0.22 * S, 0.06 * S, L.plinthD - 0.22 * S, 0.03 * S, 1, 2.5), matWarmWood);
    yardPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(yardPad);

    // 2. Main Millhouse Structure
    const wallBaseY = L.plinthH + 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('mill_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, 0.94), matPlaster));
    wallMesh.position.set(L.millX, wallBaseY + L.wallH * 0.5, L.millZ);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('mill_stone_dado', makeRoundedBox(L.wallW + 0.08 * S, 0.56 * S, L.wallD + 0.08 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(L.millX, wallBaseY + 0.28 * S, L.millZ);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`mill_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(L.millX + sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, L.millZ + sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const tieBeamGeo = makeRoundedBox(L.wallW + 0.10 * S, 0.14 * S, 0.16 * S, 0.025 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tb = makeMesh(`mill_tie_beam_${sz > 0 ? 'f' : 'b'}`, tieBeamGeo, matTimber);
        tb.position.set(L.millX, wallBaseY + L.wallH * 0.88, L.millZ + sz * (L.wallD * 0.48));
        animGroup.add(tb);
    }
    tieBeamGeo.dispose();

    // 3. Flared Roof, Ridge Beam, Gables & Stone Chimney
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('mill_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.millX, roofBaseY, L.millZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('mill_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(L.millX, roofBaseY + L.pitchH + 0.05 * S, L.millZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`mill_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(L.millX + sgn * (L.wallW * 0.45), roofBaseY, L.millZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const chimX = L.millX - L.wallW * 0.28;
    const chimZ = L.millZ - L.wallD * 0.24;
    const chimH = L.wallH + L.pitchH + 0.36 * S;
    const chimney = markNamedPart(makeMesh('mill_chimney', makeRoundedBox(0.62 * S, chimH, 0.62 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
    chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('mill_chimney_cap', makeRoundedBox(0.76 * S, 0.16 * S, 0.76 * S, 0.04 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
    animGroup.add(chimney, chimCap);

    // 4. Front Workshop Entry, Awning, Hanging Lantern & Guild Crest
    const frontWallZ = L.millZ + L.wallD * 0.5;
    const doorX = L.millX - 0.24 * S;
    const doorFrame = markNamedPart(makeMesh('mill_front_door', makeRecessedPanel(1.02 * S, 1.66 * S, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.83 * S, frontWallZ + 0.04 * S);
    animGroup.add(doorFrame);

    const porchRoof = makeMesh('mill_porch_awning', makeRoundedBox(1.46 * S, 0.11 * S, 0.66 * S, 0.03 * S, 2, 2.4), matRoof);
    porchRoof.position.set(doorX, wallBaseY + 1.82 * S, frontWallZ + 0.30 * S);
    porchRoof.rotation.x = 0.26;
    animGroup.add(porchRoof);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `mill_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [doorX + sgn * 0.56 * S, wallBaseY + 1.34 * S, frontWallZ - 0.02 * S],
            [doorX + sgn * 0.56 * S, wallBaseY + 1.74 * S, frontWallZ + 0.52 * S],
            0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const lanternX = doorX + 0.76 * S;
    const lanternY = wallBaseY + 1.56 * S;
    const lanternZ = frontWallZ + 0.24 * S;
    makeStrutBetween('mill_lantern_arm', [lanternX, lanternY + 0.22 * S, frontWallZ - 0.02 * S], [lanternX, lanternY + 0.22 * S, lanternZ + 0.04 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('mill_lantern_chain', [lanternX, lanternY + 0.22 * S, lanternZ], [lanternX, lanternY + 0.09 * S, lanternZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    const lanternCap = makeMesh('mill_lantern_cap', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.09 * S, lanternZ);
    const lanternCore = markNamedPart(makeMesh('mill_lantern_core', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlow, false));
    lanternCore.position.set(lanternX, lanternY - 0.03 * S, lanternZ);
    animGroup.add(lanternCap, lanternCore);

    const crestMat = makeCanvasDecal('mat_mill_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('mill_lintel_crest', doorFrame, crestMat, [0.42 * S, 0.42 * S], { face: '+z', offsetUV: [0, 0.54 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // 5. Recessed Taper-Aligned Windows (Front, Back & Side)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.80 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.44 * S;
    const taperAtWin = 1 - 0.06 * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * 0.06, L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * 0.06, L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.millX + L.wallW * 0.26, L.millZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.millX + 0.22 * S, L.millZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.millX - (L.wallW * 0.5 * taperAtWin + 0.02 * S), L.millZ + 0.68 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`mill_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`mill_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`mill_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.40 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    // 6. Open-Air Sawing Deck & Spinning Circular Saw (rotor_pivot)
    const deckX = L.millX + L.wallW * 0.5 + L.deckW * 0.5 - 0.06 * S;
    const deckZ = L.millZ + 0.16 * S;
    const deckFloorY = wallBaseY + L.deckH * 0.5;
    const deckFloor = markNamedPart(makeMesh('mill_saw_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5), matWarmWood));
    deckFloor.position.set(deckX, deckFloorY, deckZ);
    animGroup.add(deckFloor);

    const canopyH = 2.02 * S;
    const deckPostGeo = makeRoundedBox(0.16 * S, canopyH, 0.16 * S, 0.025 * S, 1, 2.5);
    const outerDeckX = deckX + L.deckW * 0.44;
    for (const sz of [-1, 1]) {
        const dp = makeMesh(`mill_deck_post_${sz > 0 ? 'f' : 'b'}`, deckPostGeo, matTimber);
        dp.position.set(outerDeckX, wallBaseY + L.deckH + canopyH * 0.5 - 0.04 * S, deckZ + sz * (L.deckD * 0.43));
        animGroup.add(dp);
    }
    deckPostGeo.dispose();

    const leanRoof = markNamedPart(makeMesh('mill_saw_canopy', makeRoundedBox(L.deckW + 0.34 * S, 0.13 * S, L.deckD + 0.42 * S, 0.03 * S, 2, 2.4), matRoof));
    leanRoof.position.set(deckX + 0.04 * S, wallBaseY + L.deckH + canopyH + 0.08 * S, deckZ);
    leanRoof.rotation.z = -0.24;
    animGroup.add(leanRoof);

    const benchTopY = wallBaseY + L.deckH + 0.62 * S;
    const sawBench = markNamedPart(makeMesh('mill_saw_bench', makeRoundedBox(0.96 * S, 0.62 * S, 1.78 * S, 0.04 * S, 2, 2.5), matTimber));
    sawBench.position.set(deckX, wallBaseY + L.deckH + 0.30 * S, deckZ);
    animGroup.add(sawBench);

    const railGeo = makeRoundedBox(0.06 * S, 0.06 * S, 1.74 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`mill_saw_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matIron);
        rail.position.set(deckX + sx * 0.34 * S, benchTopY + 0.02 * S, deckZ);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const sawAxleY = benchTopY + 0.02 * S;
    const sawAxleX = deckX - 0.04 * S;
    const sawDriveBox = makeMesh('mill_saw_drive_box', makeRoundedBox(0.32 * S, 0.34 * S, 0.36 * S, 0.03 * S, 2, 2.5), matIron);
    sawDriveBox.position.set(sawAxleX - 0.34 * S, sawAxleY - 0.06 * S, deckZ);
    animGroup.add(sawDriveBox);
    makeStrutBetween('mill_saw_axle', [sawAxleX - 0.36 * S, sawAxleY, deckZ], [sawAxleX + 0.10 * S, sawAxleY, deckZ], 0.038 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [sawAxleX, sawAxleY, deckZ], {
        role: 'saw_blade',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 90, spinAxis: 'x' }
    });
    const sawBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rSaw, L.rSaw * 0.84, 0.45), 0.036 * S, 0.008 * S, { axis: 'x' }));
    const sawBlade = markNamedPart(makeMesh('mill_saw_blade', sawBladeGeo, matSteel));
    const sawHub = makeMesh('mill_saw_hub', makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 12), matBrass);
    sawHub.rotation.z = -Math.PI * 0.5;
    rotorPivot.add(sawBlade, sawHub);

    // Log feeding on the saw carriage
    const makeLogGeo = (len, r) => makeLatheProfile([
        [0, -len * 0.5], [r * 0.94, -len * 0.5], [r, -len * 0.46],
        [r * 0.98, 0], [r, len * 0.46], [r * 0.94, len * 0.5], [0, len * 0.5]
    ], 12);
    const activeLogGeo = makeLogGeo(1.42 * S, L.rLog);
    const activeLog = markNamedPart(makeMesh('mill_carriage_log', activeLogGeo, matBark));
    activeLog.rotation.x = Math.PI * 0.5;
    activeLog.position.set(deckX + 0.14 * S, benchTopY + L.rLog * 0.92, deckZ + 0.18 * S);
    animGroup.add(activeLog);
    const cutCapGeo = makeLatheProfile([[0, -0.015 * S], [L.rLog * 0.84, -0.015 * S], [L.rLog * 0.84, 0.015 * S], [0, 0.015 * S]], 12);
    const cutCap = makeMesh('mill_log_cut_cap', cutCapGeo, matCutWood);
    cutCap.rotation.x = Math.PI * 0.5;
    cutCap.position.set(deckX + 0.14 * S, benchTopY + L.rLog * 0.92, deckZ + 0.89 * S);
    animGroup.add(cutCap);

    // 7. Rear Cut-Plank Stack (back_34 polish) & Vinyl Bushes
    const plankGeo = makeRoundedBox(1.18 * S, 0.11 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    const rearRackZ = L.millZ - L.wallD * 0.5 - 0.32 * S;
    for (let row = 0; row < 3; row++) {
        const pl = makeMesh(`mill_rear_plank_${row + 1}`, plankGeo, row % 2 === 0 ? matCutWood : matWarmWood);
        pl.position.set(L.millX + 0.32 * S + (rand() - 0.5) * 0.05 * S, wallBaseY + 0.06 * S + row * 0.115 * S, rearRackZ);
        pl.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(pl);
    }
    plankGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.08 });
    for (const [bi, bx, bz] of [
        [1, L.millX - L.wallW * 0.42, frontWallZ + 0.34 * S],
        [2, deckX + L.deckW * 0.36, L.millZ - L.wallD * 0.5 - 0.22 * S]
    ]) {
        const bush = makeMesh(`mill_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 8. Optional Side Waterwheel (gear_pivot), Millrace, Log Hoist Crane & Yard Timber Stack
    if (hasWaterwheelAndCrane) {
        const wheelX = L.millX - L.wallW * 0.5 - 0.36 * S;
        const wheelY = wallBaseY + L.rWheel + 0.16 * S;
        const wheelZ = L.millZ - 0.14 * S;

        const trough = markNamedPart(makeMesh('mill_millrace_trough', makeRecessedPanel(0.68 * S, 0.42 * S, 2.65 * S, 0.11 * S, 0.26 * S, 0.02 * S, { upAxis: '+y' }), matStone));
        trough.position.set(wheelX, wallBaseY + 0.20 * S, wheelZ);
        animGroup.add(trough);

        const waterStream = makeMesh('mill_millrace_water', makeRoundedBox(0.44 * S, 0.12 * S, 2.40 * S, 0.02 * S, 1, 2.5), matWater, false);
        waterStream.position.set(wheelX, wallBaseY + 0.22 * S, wheelZ);
        animGroup.add(waterStream);

        makeStrutBetween('mill_wheel_drive_axle', [wheelX - 0.18 * S, wheelY, wheelZ], [L.millX - L.wallW * 0.35, wheelY, wheelZ], 0.085 * S, matTimber, { parent: animGroup, embed: 0.04 * S });

        const gearPivot = mountPivotAtLocal('gear_pivot', animGroup, [wheelX, wheelY, wheelZ], {
            role: 'waterwheel',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'x' }
        });

        const rimOuterPts = [];
        const rimInnerPts = [];
        const rimSegs = 16;
        for (let i = 0; i < rimSegs; i++) {
            const a = (i / rimSegs) * Math.PI * 2;
            rimOuterPts.push([Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel]);
            rimInnerPts.push([Math.cos(a) * (L.rWheel * 0.80), Math.sin(a) * (L.rWheel * 0.80)]);
        }
        const rimGeo = makeBeveledExtrude(rimOuterPts, 0.08 * S, 0.015 * S, { axis: 'x', holes: [rimInnerPts] });
        for (const sx of [-1, 1]) {
            const rim = makeMesh(`mill_wheel_rim_${sx > 0 ? 'l' : 'r'}`, rimGeo, matTimber);
            rim.position.set(sx * 0.16 * S, 0, 0);
            gearPivot.add(rim);
        }
        rimGeo.dispose();

        const wheelHub = markNamedPart(makeMesh('mill_wheel_hub', makeLatheProfile([[0, -0.22 * S], [0.22 * S, -0.22 * S], [0.22 * S, 0.22 * S], [0, 0.22 * S]], 12), matIron));
        wheelHub.rotation.z = -Math.PI * 0.5;
        gearPivot.add(wheelHub);

        const spokeGeo = makeRoundedBox(0.08 * S, L.rWheel * 1.84, 0.10 * S, 0.018 * S, 1, 2.5);
        const paddleGeo = makeRoundedBox(0.38 * S, 0.18 * S, 0.06 * S, 0.015 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const sp = makeMesh(`mill_wheel_spoke_${i + 1}`, spokeGeo, matWarmWood);
            sp.rotation.x = (i / 4) * Math.PI;
            gearPivot.add(sp);
        }
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const pad = makeMesh(`mill_wheel_paddle_${i + 1}`, paddleGeo, matWarmWood);
            pad.position.set(0, Math.sin(ang) * (L.rWheel * 0.90), Math.cos(ang) * (L.rWheel * 0.90));
            pad.rotation.x = -ang;
            gearPivot.add(pad);
        }
        spokeGeo.dispose(); paddleGeo.dispose();

        // Front-Right Timber Stack & Hoist Crane
        const stackX = deckX + 0.05 * S;
        const stackZ = deckZ + L.deckD * 0.5 + 0.44 * S;
        const yardLogGeo = makeLogGeo(1.16 * S, 0.15 * S);
        for (const [li, dx, dy] of [
            [1, -0.17 * S, 0.15 * S],
            [2, 0.17 * S, 0.15 * S],
            [3, 0, 0.41 * S]
        ]) {
            const yl = makeMesh(`mill_yard_log_${li}`, yardLogGeo, matBark);
            yl.rotation.z = -Math.PI * 0.5;
            yl.position.set(stackX + dx, wallBaseY + dy, stackZ);
            animGroup.add(yl);
        }
        yardLogGeo.dispose();

        const craneTopY = roofBaseY + L.pitchH * 0.56;
        const craneX = L.millX + L.wallW * 0.32;
        makeStrutBetween('mill_crane_beam', [craneX, craneTopY, frontWallZ - 0.12 * S], [craneX, craneTopY, frontWallZ + 0.88 * S], 0.065 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('mill_crane_brace', [craneX, craneTopY - 0.58 * S, frontWallZ - 0.04 * S], [craneX, craneTopY, frontWallZ + 0.58 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        const pulley = makeMesh('mill_crane_pulley', makeLatheProfile([[0, -0.05 * S], [0.13 * S, -0.05 * S], [0.13 * S, 0.05 * S], [0, 0.05 * S]], 12), matIron);
        pulley.rotation.z = -Math.PI * 0.5;
        pulley.position.set(craneX, craneTopY - 0.14 * S, frontWallZ + 0.78 * S);
        animGroup.add(pulley);
        makeStrutBetween('mill_crane_rope', [craneX, craneTopY - 0.14 * S, frontWallZ + 0.78 * S], [craneX, wallBaseY + 0.42 * S, frontWallZ + 0.78 * S], 0.016 * S, matBanner, { parent: animGroup, embed: 0.02 * S });

        const chopBlock = markNamedPart(makeMesh('mill_chopping_block', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.21 * S, 0.42 * S], [0, 0.42 * S]], 10), matBark));
        chopBlock.position.set(craneX, wallBaseY, frontWallZ + 0.78 * S);
        const axeHead = makeMesh('mill_axe_head', makeRoundedBox(0.05 * S, 0.16 * S, 0.22 * S, 0.012 * S, 1, 2.5), matSteel);
        axeHead.position.set(craneX + 0.02 * S, wallBaseY + 0.46 * S, frontWallZ + 0.78 * S);
        axeHead.rotation.x = -0.35;
        makeStrutBetween('mill_axe_handle', [craneX + 0.02 * S, wallBaseY + 0.48 * S, frontWallZ + 0.74 * S], [craneX + 0.12 * S, wallBaseY + 0.88 * S, frontWallZ + 0.56 * S], 0.024 * S, matWarmWood, { parent: animGroup, embed: 0.02 * S });
        animGroup.add(chopBlock, axeHead);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.plinthH, frontWallZ + 0.36 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [L.millX, roofBaseY + L.pitchH + 0.16 * S, L.millZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [chimX, wallBaseY + chimH + 0.14 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, wallMesh, roofMesh], { name: 'col_lumber_mill_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckFloor, sawBench, leanRoof], { name: 'col_lumber_mill_saw_deck', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}