// Asset: lumber_mill_saw_building | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi timber & stone lumber mill with covered circular saw bay, spinning saw blade (rotor_pivot),
// and optional side waterwheel (gear_pivot), stone chimney, log stack cradle, and twin-chain hanging sawmill sign.

export const meta = {
    id: 'lumber_mill_saw_building',
    name: 'Lumber Mill Saw Building',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_saw', 'waterwheel', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'lumber_mill', 'sawmill', 'medieval', 'workshop', 'woodcutting', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_cedar', options: ['pine_cedar', 'weathered_oak', 'redwood_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasWaterwheelAndChimney: { type: 'boolean', group: 'structure', default: true },
        hasLogRampAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pine Cedar Sawmill',
            values: { colorway: 'pine_cedar', accentColor: '', footprintWidth: 4.6, hasWaterwheelAndChimney: true, hasLogRampAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Saw Shed',
            values: { colorway: 'weathered_oak', accentColor: '', footprintWidth: 4.0, hasWaterwheelAndChimney: false, hasLogRampAndSign: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Timber Mill',
            values: { colorway: 'redwood_iron', accentColor: '', footprintWidth: 5.2, hasWaterwheelAndChimney: true, hasLogRampAndSign: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Mill',
            values: { colorway: 'pine_cedar', accentColor: '#FF9E2C', footprintWidth: 4.6, hasWaterwheelAndChimney: true, hasLogRampAndSign: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Yard Sawmill',
            values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', footprintWidth: 4.9, hasWaterwheelAndChimney: false, hasLogRampAndSign: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['timber_log_cart', 'stacked_lumber_pile', 'woodcutter_axe_stump', 'river_stone_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeTaperedTube,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_cedar', 'weathered_oak', 'redwood_iron'], 'pine_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasWaterwheelAndChimney = options.hasWaterwheelAndChimney !== undefined ? Boolean(options.hasWaterwheelAndChimney) : true;
    const hasLogRampAndSign = options.hasLogRampAndSign !== undefined ? Boolean(options.hasLogRampAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasWaterwheelAndChimney, hasLogRampAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        pine_cedar: {
            plaster: '#EDE2CE',
            timber: '#7A4E29',
            plank: '#A87444',
            bark: '#563922',
            cutWood: '#D9B17C',
            stone: '#767F8B',
            roof: '#3C546B',
            water: '#4EA8DE',
            glow: '#FF9E2C'
        },
        weathered_oak: {
            plaster: '#E5DFD3',
            timber: '#5C4330',
            plank: '#8E6D4F',
            bark: '#493728',
            cutWood: '#CFAF85',
            stone: '#6D737C',
            roof: '#495E4F',
            water: '#489FB5',
            glow: '#FFBA49'
        },
        redwood_iron: {
            plaster: '#F0E4D7',
            timber: '#6E3524',
            plank: '#9E5338',
            bark: '#4F281C',
            cutWood: '#DCAC7A',
            stone: '#686D76',
            roof: '#7B3236',
            water: '#52A3C9',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pine_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = roleProfile?.wallTaper || 0.94;
    const roofSag = (roleProfile?.roofSag || 0.10) * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 2.2) * S,
        plinthH: 0.28 * S,
        plinthD: 5.2 * S,
        wallW: footprintWidth * S,
        wallH: 2.60 * S,
        wallD: 2.90 * S,
        wallZ: -0.55 * S,
        wallTaper,
        porchFrontZ: 2.20 * S,
        roofW: (footprintWidth + 0.96) * S,
        roofD: 4.90 * S,
        roofZ: 0.15 * S,
        pitchH: 1.92 * S,
        roofThick: 0.16 * S,
        roofSag,
        sawX: 0.42 * S,
        sawZ: 1.56 * S,
        rSaw: 0.46 * S,
        rWheel: 0.98 * S,
        wheelW: 0.40 * S,
        hasWaterwheelAndChimney,
        hasLogRampAndSign
    });

    const matPlaster = makeMat('mat_mill_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.85, metalness: 0.02 });
    const matTimber = makeMat('mat_mill_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matPlank = makeMat('mat_mill_plank', 'wood_natural', { color: pal.plank, roughness: 0.70, metalness: 0.02 });
    const matBark = makeMat('mat_mill_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matCutWood = makeMat('mat_mill_cut_wood', 'wood_natural', { color: pal.cutWood, roughness: 0.68, metalness: 0.02 });
    const matStone = makeMat('mat_mill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_mill_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_mill_saw_steel', 'metal_hardware', { color: '#C2CDD8', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_mill_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.84 });
    const matGlow = makeMat('mat_mill_window_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_plaster) matByName.mat_mill_plaster.color.set(p.plaster);
        if (matByName.mat_mill_timber) matByName.mat_mill_timber.color.set(p.timber);
        if (matByName.mat_mill_plank) matByName.mat_mill_plank.color.set(p.plank);
        if (matByName.mat_mill_bark) matByName.mat_mill_bark.color.set(p.bark);
        if (matByName.mat_mill_cut_wood) matByName.mat_mill_cut_wood.color.set(p.cutWood);
        if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_water) matByName.mat_mill_water.color.set(p.water);
        if (matByName.mat_mill_window_glow) {
            matByName.mat_mill_window_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_window_glow, g, 0.18);
            setNightEmissive(matByName.mat_mill_window_glow, g, 1.45);
        }
    });

    // ---- 1. Foundation Plinth & Timber Deck ----
    const plinth = markNamedPart(makeMesh('mill_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckW = L.wallW + 0.18 * S;
    const deckH = 0.08 * S;
    const deckD = 1.62 * S;
    const deckY = L.plinthH + deckH * 0.5 - 0.015 * S;
    const deckZ = 1.56 * S;
    const porchDeck = markNamedPart(makeMesh('mill_porch_deck', makeRoundedBox(deckW, deckH, deckD, 0.025 * S, 2, 2.45), matPlank));
    porchDeck.position.set(0, deckY, deckZ);
    animGroup.add(porchDeck);

    // ---- 2. Main Enclosed Workshop Walls, Dado & Timber Frame ----
    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('mill_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.wallZ);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('mill_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.56 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.28 * S, L.wallZ);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`mill_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, L.wallZ + sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
        const porchCol = makeMesh(`porch_col_${sx > 0 ? 'l' : 'r'}`, postGeo, matTimber);
        porchCol.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, L.porchFrontZ);
        animGroup.add(porchCol);

        const colX = sx * (L.wallW * 0.48);
        const eavesBeam = makeMesh(`porch_eaves_beam_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, (L.porchFrontZ - (L.wallZ + L.wallD * 0.48)) + 0.18 * S, 0.025 * S, 1, 2.5)), matTimber);
        eavesBeam.position.set(colX, wallBaseY + L.wallH - 0.12 * S, (L.porchFrontZ + L.wallZ + L.wallD * 0.48) * 0.5);
        animGroup.add(eavesBeam);

        makeStrutBetween(
            `porch_knee_brace_${sx > 0 ? 'l' : 'r'}`,
            [colX, wallBaseY + L.wallH - 0.72 * S, L.porchFrontZ],
            [colX - sx * 0.60 * S, wallBaseY + L.wallH - 0.12 * S, L.porchFrontZ],
            0.055 * S,
            matTimber,
            { parent: animGroup, embed: 0.03 * S }
        );
    }
    postGeo.dispose();

    const porchHeader = makeMesh('porch_header_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.16 * S, 0.22 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matTimber);
    porchHeader.position.set(0, wallBaseY + L.wallH - 0.12 * S, L.porchFrontZ);
    animGroup.add(porchHeader);

    // ---- 3. Flared Roof, Ridge Beam, Gables & Roof Dormer ----
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('mill_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.roofZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('mill_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.roofZ);
    animGroup.add(ridgeBeam);

    const strapGeo = makeRoundedBox(0.14 * S, 0.26 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    for (const [si, sx] of [-L.roofW * 0.34, 0, L.roofW * 0.34].entries()) {
        const strap = makeMesh(`ridge_iron_strap_${si + 1}`, strapGeo, matIron);
        strap.position.set(sx, roofBaseY + L.pitchH + 0.06 * S, L.roofZ);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const gHalfD = L.roofD * 0.43;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`mill_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlank);
        g.position.set(sgn * (L.wallW * 0.46), roofBaseY, L.roofZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front-left roof vent dormer for top-down & front_34 silhouette richness
    const dormerX = -L.wallW * 0.18;
    const dormerZ = L.roofZ + 0.92 * S;
    const dormerBaseY = roofBaseY + evalFlaredRoofY(dormerX, dormerZ - L.roofZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.16 * S;
    const dormerBody = markNamedPart(makeMesh('mill_roof_dormer', makeRoundedBox(0.96 * S, 0.72 * S, 0.88 * S, 0.04 * S, 2, 2.5), matPlaster));
    dormerBody.position.set(dormerX, dormerBaseY + 0.24 * S, dormerZ);
    const dormerCap = makeMesh('mill_dormer_roof', makeRoundedBox(1.16 * S, 0.14 * S, 1.08 * S, 0.03 * S, 2, 2.4), matRoof);
    dormerCap.position.set(dormerX, dormerBaseY + 0.64 * S, dormerZ + 0.04 * S);
    dormerCap.rotation.x = 0.16;
    const dormerWin = makeMesh('mill_dormer_glass', makeRoundedBox(0.56 * S, 0.36 * S, 0.06 * S, 0.015 * S, 1, 2.6), matGlow, false);
    dormerWin.position.set(dormerX, dormerBaseY + 0.32 * S, dormerZ + 0.44 * S);
    animGroup.add(dormerBody, dormerCap, dormerWin);

    // ---- 4. Doors, Windows, Rear Loading Hatch & Lanterns ----
    const frontWallZ = L.wallZ + L.wallD * 0.5;
    const doorX = -L.wallW * 0.24;
    const doorFrame = markNamedPart(makeMesh('mill_front_door', makeRecessedPanel(1.04 * S, 1.78 * S, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.89 * S, frontWallZ + 0.04 * S);
    animGroup.add(doorFrame);

    const doorHandle = makeMesh('mill_door_pull', makeRoundedBox(0.08 * S, 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
    doorHandle.position.set(doorX + 0.30 * S, wallBaseY + 0.86 * S, frontWallZ + 0.12 * S);
    animGroup.add(doorHandle);

    const heraldryMat = makeCanvasDecal('mat_mill_lintel_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });
    mountSurfaceDecal('mill_lintel_crest', doorFrame, heraldryMat, [0.44 * S, 0.44 * S], { face: '+z', offsetUV: [0, 0.60 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // Rear loading double-hatch & stacked plank rack (back_34 detail)
    const rearWallZ = L.wallZ - L.wallD * 0.5;
    const rearHatch = markNamedPart(makeMesh('mill_rear_hatch', makeRecessedPanel(1.32 * S, 1.44 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber));
    rearHatch.position.set(0.32 * S, wallBaseY + 0.82 * S, rearWallZ - 0.04 * S);
    rearHatch.rotation.y = Math.PI;
    animGroup.add(rearHatch);

    const rearRackZ = Math.max(-(L.plinthD * 0.5 - 0.28 * S), rearWallZ - 0.32 * S);
    const rearPlankGeo = makeRoundedBox(1.18 * S, 0.10 * S, 0.36 * S, 0.018 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const rp = makeMesh(`rear_plank_stack_${k + 1}`, rearPlankGeo, matPlank);
        rp.position.set(-0.88 * S, L.plinthH + 0.06 * S + k * 0.11 * S, rearRackZ);
        rp.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(rp);
    }
    rearPlankGeo.dispose();

    // Recessed glowing windows on front, rear & -X side wall
    const winFrameGeo = makeRecessedPanel(0.80 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.60 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.92 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.52 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.22, L.wallZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.20, L.wallZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), L.wallZ, -Math.PI * 0.5, -slopeX]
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
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // Workshop Hanging Lantern (front saw bay)
    const lantX = L.wallW * 0.48 - 0.24 * S;
    const lantY = wallBaseY + L.wallH - 0.46 * S;
    makeStrutBetween('lantern_bracket_front', [L.wallW * 0.48, lantY + 0.16 * S, L.porchFrontZ], [lantX, lantY + 0.16 * S, L.porchFrontZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lantCap = makeMesh('mill_lantern_cap', makeRoundedBox(0.20 * S, 0.07 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
    lantCap.position.set(lantX, lantY + 0.10 * S, L.porchFrontZ);
    const lantCore = makeMesh('mill_lantern_glow', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.025 * S, 1, 2.5), matGlow, false);
    lantCore.position.set(lantX, lantY - 0.02 * S, L.porchFrontZ);
    animGroup.add(lantCap, lantCore);

    // ---- 5. Hero Centerpiece: Circular Saw Bench & Spinning Saw Blade (rotor_pivot) ----
    const deckTopY = L.plinthH + deckH - 0.015 * S;
    const tableW = 1.24 * S;
    const tableH = 0.78 * S;
    const tableD = 1.48 * S;
    const sawTableTopY = deckTopY + tableH;

    const sawTableTop = markNamedPart(makeMesh('saw_table_top', bakeConvexEdgeHighlight(makeRoundedBox(tableW, 0.14 * S, tableD, 0.025 * S, 2, 2.5)), matPlank));
    sawTableTop.position.set(L.sawX, sawTableTopY - 0.07 * S, L.sawZ);
    animGroup.add(sawTableTop);

    const sawSlot = makeMesh('saw_table_slot', makeRoundedBox(0.12 * S, 0.04 * S, L.rSaw * 2.15, 0.01 * S, 1, 2.6), matIron);
    sawSlot.position.set(L.sawX, sawTableTopY - 0.005 * S, L.sawZ);
    animGroup.add(sawSlot);

    const legGeo = makeRoundedBox(0.14 * S, tableH - 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const leg = makeMesh(`saw_table_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matTimber);
            leg.position.set(L.sawX + sx * (tableW * 0.42), deckTopY + (tableH - 0.08 * S) * 0.5 - 0.015 * S, L.sawZ + sz * (tableD * 0.42));
            animGroup.add(leg);
        }
    }
    legGeo.dispose();

    // Saw Blade Safety Hood (static arch clearing the spinning saw teeth)
    const rGuard = L.rSaw + 0.075 * S;
    const guardPts = [];
    for (let i = 0; i <= 8; i++) {
        const ang = -0.15 + (i / 8) * (Math.PI * 0.68);
        guardPts.push([L.sawX, sawTableTopY + Math.sin(ang) * rGuard, L.sawZ - Math.cos(ang) * rGuard]);
    }
    const sawGuard = markNamedPart(makeMesh('saw_blade_guard', makeTaperedTube(guardPts, 0.055 * S, { profile: 'rect', aspect: 0.72, tubularSeg: 14, radialSeg: 8 }), matIron));
    animGroup.add(sawGuard);
    makeStrutBetween('saw_guard_post', [L.sawX, sawTableTopY - 0.04 * S, L.sawZ - rGuard], [L.sawX, sawTableTopY + 0.12 * S, L.sawZ - rGuard * 0.96], 0.036 * S, matIron, { parent: animGroup, embed: 0.025 * S });

    // Drive Belt connecting saw arbor back to main mill workshop wall
    const sawAxleY = sawTableTopY - 0.04 * S;
    const beltPts = [
        [L.sawX + 0.34 * S, sawAxleY + 0.08 * S, L.sawZ],
        [L.sawX + 0.34 * S, sawAxleY + 0.18 * S, frontWallZ - 0.04 * S],
        [L.sawX + 0.34 * S, sawAxleY - 0.10 * S, frontWallZ - 0.04 * S],
        [L.sawX + 0.34 * S, sawAxleY - 0.08 * S, L.sawZ]
    ];
    const driveBelt = makeMesh('saw_drive_belt', makeTaperedTube(beltPts, 0.028 * S, { closed: true, profile: 'strap', aspect: 0.45, tubularSeg: 16, radialSeg: 6 }), matBark);
    animGroup.add(driveBelt);

    // Spinning Circular Saw Blade Pivot (Mandatory rotary_mechanism joint: rotor_pivot)
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [L.sawX, sawAxleY, L.sawZ], {
        role: 'saw_blade_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'x' }
    });

    const sawBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(22, L.rSaw, L.rSaw * 0.84, 0.52), 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const sawBladeMesh = markNamedPart(makeMesh('circular_saw_blade', sawBladeGeo, matSteel));
    rotorPivot.add(sawBladeMesh);

    const rHub = 0.11 * S;
    const hubGeo = makeLatheProfile([
        [0, -0.06 * S], [rHub, -0.06 * S], [rHub * 1.08, -0.03 * S],
        [rHub * 1.08, 0.03 * S], [rHub, 0.06 * S], [0, 0.06 * S]
    ], 14);
    const sawHub = makeMesh('saw_arbor_hub', hubGeo, matBrass);
    sawHub.rotation.z = -Math.PI * 0.5;
    rotorPivot.add(sawHub);

    // Active Timber Log being fed past the saw blade + freshly cut plank
    const rActiveLog = 0.15 * S;
    const activeLogGeo = makeLatheProfile([
        [0, -0.58 * S], [rActiveLog, -0.58 * S], [rActiveLog * 1.03, 0], [rActiveLog, 0.58 * S], [0, 0.58 * S]
    ], 12);
    const activeLog = markNamedPart(makeMesh('active_cut_log', activeLogGeo, matBark));
    activeLog.position.set(L.sawX - 0.24 * S, sawTableTopY + rActiveLog * 0.92, L.sawZ + 0.10 * S);
    activeLog.rotation.x = Math.PI * 0.5;
    animGroup.add(activeLog);

    const freshPlank = makeMesh('fresh_cut_plank', makeRoundedBox(0.16 * S, 0.07 * S, 1.08 * S, 0.014 * S, 1, 2.5), matCutWood);
    freshPlank.position.set(L.sawX + 0.26 * S, sawTableTopY + 0.04 * S, L.sawZ + 0.06 * S);
    animGroup.add(freshPlank);

    // ---- 6. Structure Group A: Side Waterwheel (gear_pivot), Millrace Trough & Stone Chimney ----
    if (L.hasWaterwheelAndChimney) {
        const wheelX = L.wallW * 0.5 + 0.48 * S;
        const wheelY = L.plinthH + 1.18 * S;
        const wheelZ = L.wallZ;

        // Stone Millrace Water Trough & Water Surface (strictly inside plinthW)
        const troughW = 0.96 * S;
        const troughH = 0.34 * S;
        const troughD = 2.45 * S;
        const trough = markNamedPart(makeMesh('mill_water_trough', makeRecessedPanel(troughW, troughH, troughD, 0.12 * S, 0.22 * S, 0.02 * S, { upAxis: '+y' }), matStone));
        trough.position.set(wheelX, L.plinthH + troughH * 0.5 - 0.02 * S, wheelZ);
        animGroup.add(trough);

        const waterSurface = makeMesh('mill_water_stream', makeRoundedBox(troughW - 0.26 * S, 0.08 * S, troughD - 0.26 * S, 0.015 * S, 1, 2.5), matWater, false);
        waterSurface.position.set(wheelX, L.plinthH + 0.22 * S, wheelZ);
        animGroup.add(waterSurface);

        // Overhead Timber Water Sluice Chute & Trestle Supports
        const sluiceY = wheelY + L.rWheel + 0.16 * S;
        const sluiceBody = markNamedPart(makeMesh('water_sluice_chute', makeRecessedPanel(0.42 * S, 0.22 * S, 1.38 * S, 0.06 * S, 0.14 * S, 0.015 * S, { upAxis: '+y' }), matTimber));
        sluiceBody.position.set(wheelX, sluiceY, wheelZ - 0.56 * S);
        sluiceBody.rotation.x = 0.09;
        animGroup.add(sluiceBody);

        const sluiceWater = makeMesh('sluice_water_flow', makeRoundedBox(0.28 * S, 0.06 * S, 1.24 * S, 0.01 * S, 1, 2.5), matWater, false);
        sluiceWater.position.set(wheelX, sluiceY + 0.03 * S, wheelZ - 0.56 * S);
        sluiceWater.rotation.x = 0.09;
        animGroup.add(sluiceWater);

        for (const sx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`sluice_post_${sx > 0 ? 'l' : 'r'}`, [wheelX + sx, L.plinthH - 0.02 * S, wheelZ - 1.06 * S], [wheelX + sx, sluiceY - 0.04 * S, wheelZ - 1.06 * S], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }

        // Static Mechanical Axle Shaft Bridge into Workshop Wall
        makeStrutBetween('waterwheel_axle_bridge', [L.wallW * 0.5 - 0.14 * S, wheelY, wheelZ], [wheelX + L.wheelW * 0.62, wheelY, wheelZ], 0.09 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        // Spinning Side Waterwheel Pivot (Mandatory rotary_mechanism joint: gear_pivot)
        const gearPivot = mountPivotAtLocal('gear_pivot', animGroup, [wheelX, wheelY, wheelZ], {
            role: 'waterwheel_spin',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'x' }
        });

        const rimPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            rimPts.push([0, Math.sin(a) * L.rWheel, Math.cos(a) * L.rWheel]);
        }
        const rimGeo = makeTaperedTube(rimPts, 0.065 * S, { closed: true, profile: 'rect', aspect: 0.85, tubularSeg: 24, radialSeg: 6 });
        for (const sx of [-L.wheelW * 0.42, L.wheelW * 0.42]) {
            const rim = makeMesh(`waterwheel_rim_${sx > 0 ? 'outer' : 'inner'}`, rimGeo, matTimber);
            rim.position.x = sx;
            gearPivot.add(rim);
        }
        rimGeo.dispose();

        const wheelHubGeo = makeLatheProfile([
            [0, -L.wheelW * 0.62], [0.18 * S, -L.wheelW * 0.62], [0.20 * S, 0], [0.18 * S, L.wheelW * 0.62], [0, L.wheelW * 0.62]
        ], 12);
        const wheelHub = markNamedPart(makeMesh('waterwheel_hub', wheelHubGeo, matIron));
        wheelHub.rotation.z = -Math.PI * 0.5;
        gearPivot.add(wheelHub);

        const paddleGeo = makeRoundedBox(L.wheelW + 0.06 * S, 0.06 * S, 0.28 * S, 0.014 * S, 1, 2.5);
        for (let p = 0; p < 12; p++) {
            const ang = (p / 12) * Math.PI * 2;
            const pad = makeMesh(`waterwheel_paddle_${p + 1}`, paddleGeo, matPlank);
            pad.position.set(0, Math.sin(ang) * L.rWheel, Math.cos(ang) * L.rWheel);
            pad.rotation.x = -ang;
            gearPivot.add(pad);
            if (p % 2 === 0) {
                makeStrutBetween(`waterwheel_spoke_${p + 1}`, [0, 0, 0], [0, Math.sin(ang) * (L.rWheel - 0.04 * S), Math.cos(ang) * (L.rWheel - 0.04 * S)], 0.045 * S, matTimber, { parent: gearPivot, embed: 0.02 * S });
            }
        }
        paddleGeo.dispose();

        // Asymmetric Stone Chimney on Rear-Right (-X, -Z) Corner
        const chimX = -L.wallW * 0.34;
        const chimZ = L.wallZ - L.wallD * 0.28;
        const chimH = L.wallH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('mill_stone_chimney', makeRoundedBox(0.72 * S, chimH, 0.72 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('mill_chimney_cap', makeRoundedBox(0.88 * S, 0.18 * S, 0.88 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.06 * S, chimZ);
        animGroup.add(chimney, chimCap);

        addSocket('port_a', animGroup, [wheelX, sluiceY, wheelZ - 1.24 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
        addSocket('vfx_exhaust', animGroup, [chimX, wallBaseY + chimH + 0.16 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
        addAutoCollider(gearPivot, { name: 'col_mill_waterwheel', type: 'box', parentNode: gearPivot, layer: 'mechanism' });
    }

    // ---- 7. Structure Group B: Timber Log Stack Cradle, Sawdust Bin & Hanging Sawmill Sign ----
    if (L.hasLogRampAndSign) {
        // Log Cradle & Pyramid of 5 Raw Logs on Front-Right (-X, +Z) Plinth (strictly clamped)
        const cradleX = Math.max(-(L.plinthW * 0.5 - 0.78 * S), -L.wallW * 0.36);
        const cradleZ = 1.62 * S;
        const rLog = 0.145 * S;
        const logLen = 1.18 * S;

        for (const sz of [-0.42 * S, 0.42 * S]) {
            const skid = makeMesh(`log_cradle_skid_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.98 * S, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5), matTimber);
            skid.position.set(cradleX, deckTopY + 0.04 * S, cradleZ + sz);
            animGroup.add(skid);
        }

        const logGeo = makeLatheProfile([
            [0, -logLen * 0.5], [rLog, -logLen * 0.5], [rLog * 1.03, 0], [rLog, logLen * 0.5], [0, logLen * 0.5]
        ], 12);
        const logCapGeo = makeLatheProfile([
            [0, 0], [rLog * 0.86, 0], [rLog * 0.86, 0.02 * S], [0, 0.02 * S]
        ], 10);
        const logCoords = [
            [-rLog * 2.05, rLog],
            [0, rLog],
            [rLog * 2.05, rLog],
            [-rLog * 1.02, rLog * 2.75],
            [rLog * 1.02, rLog * 2.75]
        ];
        for (const [li, [dx, dy]] of logCoords.entries()) {
            const lg = makeMesh(`stacked_log_${li + 1}`, logGeo, matBark);
            lg.position.set(cradleX + dx, deckTopY + 0.08 * S + dy, cradleZ);
            lg.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.05, 0);
            animGroup.add(lg);

            const cap = makeMesh(`stacked_log_cap_${li + 1}`, logCapGeo, matCutWood);
            cap.position.set(cradleX + dx, deckTopY + 0.08 * S + dy, cradleZ + logLen * 0.5 + 0.004 * S);
            cap.rotation.x = Math.PI * 0.5;
            animGroup.add(cap);
        }
        logGeo.dispose();
        logCapGeo.dispose();

        // Sawdust Collection Crate & Golden Sawdust Mound next to Saw Bench
        const binX = Math.min(L.plinthW * 0.5 - 0.58 * S, L.sawX + 1.06 * S);
        const binZ = L.sawZ + 0.14 * S;
        const sawdustBin = markNamedPart(makeMesh('sawdust_bin', makeRecessedPanel(0.68 * S, 0.44 * S, 0.68 * S, 0.06 * S, 0.30 * S, 0.018 * S, { upAxis: '+y' }), matPlank));
        sawdustBin.position.set(binX, deckTopY + 0.21 * S, binZ);
        const sawdustMound = makeMesh('sawdust_mound', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.15 }), matCutWood);
        sawdustMound.position.set(binX, deckTopY + 0.36 * S, binZ);
        animGroup.add(sawdustBin, sawdustMound);

        // Hanging Sawmill Signboard on Front-Right Porch Column with Twin Iron Chains & 512px Emblem
        const signX = -L.wallW * 0.48 - 0.38 * S;
        const signY = wallBaseY + L.wallH - 0.56 * S;
        const signZ = L.porchFrontZ;
        makeStrutBetween('mill_sign_bracket', [-L.wallW * 0.48, signY + 0.44 * S, signZ], [signX - 0.34 * S, signY + 0.44 * S, signZ], 0.03 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const signBoard = markNamedPart(makeMesh('mill_sign_board', makeRoundedBox(0.66 * S, 0.48 * S, 0.10 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, signY, signZ);
        animGroup.add(signBoard);

        for (const dx of [-0.19 * S, 0.19 * S]) {
            makeStrutBetween(`mill_sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX + dx, signY + 0.44 * S, signZ], [signX + dx, signY + 0.22 * S, signZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const signDecalMat = makeCanvasDecal('mat_mill_sign_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.timber;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(22, 22, w - 44, h - 44);
            // Stylized saw blade icon
            ctx2d.save();
            ctx2d.translate(w * 0.5, h * 0.44);
            ctx2d.fillStyle = '#D6E0EA';
            ctx2d.beginPath();
            for (let t = 0; t < 16; t++) {
                const a1 = (t / 16) * Math.PI * 2;
                const a2 = ((t + 0.5) / 16) * Math.PI * 2;
                const rOut = 92;
                const rIn = 72;
                if (t === 0) ctx2d.moveTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
                else ctx2d.lineTo(Math.cos(a1) * rOut, Math.sin(a1) * rOut);
                ctx2d.lineTo(Math.cos(a2) * rIn, Math.sin(a2) * rIn);
            }
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#E6B84C';
            ctx2d.beginPath();
            ctx2d.arc(0, 0, 26, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SAWMILL', w * 0.5, h * 0.84, w - 72);
        }, { width: 512, height: 384, roughness: 0.42, metalness: 0.14 });
        mountSurfaceDecal('mill_sign_front_decal', signBoard, signDecalMat, [0.58 * S, 0.40 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('mill_sign_back_decal', signBoard, signDecalMat, [0.58 * S, 0.40 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    // ---- 8. Mandatory Building Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [doorX, deckTopY, L.porchFrontZ + 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, L.roofZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_mill_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_mill_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_mill_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(sawTableTop, { name: 'col_mill_saw_bench', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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