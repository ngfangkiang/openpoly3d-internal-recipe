// Asset: colony_wooden_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS colony wooden-framed tent shelter on timber deck & earth plinth
// Rig: static_diorama | Sockets: front_entry, roof_mount, wall_mount | Optional skinned pennant flag

export const meta = {
    id: 'colony_wooden_tent',
    name: 'Colony Wooden Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['colony', 'tent', 'wooden', 'shelter', 'rts', 'camp', 'settlement', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pioneer_ochre', options: ['pioneer_ochre', 'timber_pine', 'frontier_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasSupplyYard: { type: 'boolean', group: 'structure', default: true },
        hasPorchAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pioneer Colony Tent', values: { colorway: 'pioneer_ochre', accentColor: '', footprintWidth: 4.2, hasSupplyYard: true, hasPorchAwning: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Bivouac', values: { colorway: 'pioneer_ochre', accentColor: '', footprintWidth: 3.6, hasSupplyYard: false, hasPorchAwning: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Settler Pavilion', values: { colorway: 'frontier_crimson', accentColor: '', footprintWidth: 4.8, hasSupplyYard: true, hasPorchAwning: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Watch Tent', values: { colorway: 'timber_pine', accentColor: '#FF9E2C', footprintWidth: 4.5, hasSupplyYard: false, hasPorchAwning: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Supply Outpost Tent', values: { colorway: 'frontier_crimson', accentColor: '#FF9E2C', footprintWidth: 4.5, hasSupplyYard: true, hasPorchAwning: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['colony_watchtower', 'colony_supply_cart', 'colony_campfire_hearth', 'colony_lumber_mill'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pioneer_ochre', 'timber_pine', 'frontier_crimson'], 'pioneer_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasSupplyYard = options.hasSupplyYard !== undefined ? Boolean(options.hasSupplyYard) : true;
    const hasPorchAwning = options.hasPorchAwning !== undefined ? Boolean(options.hasPorchAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSupplyYard, hasPorchAwning, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pioneer_ochre: { canvas: '#E8D6B5', stripe: '#B85A34', timber: '#7A4E2B', plank: '#9C6B3F', earth: '#7C6C5A', grass: '#56A846', glow: '#FF9E2C' },
        timber_pine: { canvas: '#E2E4D5', stripe: '#2F6B4B', timber: '#5E3D22', plank: '#8C6239', earth: '#6D6559', grass: '#4A9642', glow: '#FFBE42' },
        frontier_crimson: { canvas: '#F0E4D2', stripe: '#9E333E', timber: '#663D22', plank: '#946238', earth: '#7A6858', grass: '#5C9E44', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.pioneer_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (footprintWidth + 1.45) * S;
    const plinthH = 0.22 * S;
    const plinthD = 4.65 * S;
    const deckW = (footprintWidth + 0.36) * S;
    const deckH = 0.16 * S;
    const deckD = 3.45 * S;
    const wallW = footprintWidth * S;
    const wallH = 1.85 * S;
    const wallD = 2.95 * S;
    const deckTopY = plinthH + deckH - 0.02 * S;
    const wallBaseY = deckTopY - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        deckW, deckH, deckD, deckTopY,
        wallW, wallH, wallD, wallBaseY,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 3.88 * S,
        pitchH: 1.72 * S,
        roofThick: 0.14 * S,
        roofSag: (roleProfile.roofSag ? Math.min(0.12, Math.max(0.08, roleProfile.roofSag)) : 0.10) * S,
        roofBaseY,
        wallTaper: 0.94,
        rPost: 0.095 * S,
        rRope: 0.018 * S,
        rStake: 0.036 * S,
        rPipe: 0.115 * S,
        rBarrel: 0.24 * S
    });

    const matEarth = makeMat('mat_tent_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02 });
    const matCanvas = makeMat('mat_tent_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_tent_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matTimber = makeMat('mat_tent_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matPlank = makeMat('mat_tent_plank', 'wood_natural', { color: pal.plank, roughness: 0.70, metalness: 0.02, microKind: 'wood' });
    const matLeather = makeMat('mat_tent_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matGrass = makeMat('mat_tent_grass', 'primary_surface', { color: pal.grass, roughness: 0.86, metalness: 0.02 });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pioneer_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_stripe) matByName.mat_tent_stripe.color.set(p.stripe);
        if (matByName.mat_tent_timber) matByName.mat_tent_timber.color.set(p.timber);
        if (matByName.mat_tent_plank) matByName.mat_tent_plank.color.set(p.plank);
        if (matByName.mat_tent_earth) matByName.mat_tent_earth.color.set(p.earth);
        if (matByName.mat_tent_grass) matByName.mat_tent_grass.color.set(p.grass);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.20);
            setNightEmissive(matByName.mat_tent_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('tent_earth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('tent_timber_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5)), matPlank));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(deck);

    const footGeo = makeRoundedBox(0.24 * S, L.deckH + 0.06 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`deck_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTimber);
            foot.position.set(sx * (L.deckW * 0.45), L.plinthH + L.deckH * 0.35 - 0.03 * S, sz * (L.deckD * 0.45));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const frontStep = makeMesh('deck_front_step', makeRoundedBox(1.56 * S, L.deckH * 0.65, 0.42 * S, 0.03 * S, 1, 2.5), matTimber);
    frontStep.position.set(0, L.plinthH + L.deckH * 0.32 - 0.02 * S, L.deckD * 0.5 + 0.19 * S);
    animGroup.add(frontStep);

    const wallMesh = markNamedPart(makeMesh('tent_canvas_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matCanvas));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const wainscot = markNamedPart(makeMesh('tent_wooden_wainscot', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.09 * S, 0.68 * S, L.wallD + 0.09 * S, 0.045 * S, 2, 2.5, 0.97)), matPlank));
    wainscot.position.set(0, L.wallBaseY + 0.34 * S, 0);
    animGroup.add(wainscot);

    const railBand = makeMesh('tent_wainscot_rail', makeRoundedBox(L.wallW + 0.15 * S, 0.10 * S, L.wallD + 0.15 * S, 0.025 * S, 1, 2.55), matTimber);
    railBand.position.set(0, L.wallBaseY + 0.69 * S, 0);
    animGroup.add(railBand);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.wallH + 0.08 * S, L.rPost * 2, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`frame_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const backZ = -(L.wallD * 0.5 * (1 - 0.06 * 0.5)) - 0.02 * S;
    makeStrutBetween('back_brace_l', [L.wallW * 0.46, L.wallBaseY + 0.68 * S, backZ], [0, L.wallBaseY + L.wallH - 0.12 * S, backZ], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('back_brace_r', [-L.wallW * 0.46, L.wallBaseY + 0.68 * S, backZ], [0, L.wallBaseY + L.wallH - 0.12 * S, backZ], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

    const roofMesh = markNamedPart(makeMesh('tent_flared_canopy', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCanvas));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('tent_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.28 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const stripeBand = makeMesh('tent_ridge_cloth_cap', makeRoundedBox(L.roofW + 0.04 * S, 0.09 * S, 0.48 * S, 0.025 * S, 1, 2.45), matStripe);
    stripeBand.position.set(0, L.roofBaseY + L.pitchH + 0.01 * S, 0);
    animGroup.add(stripeBand);

    const eaveBeamGeo = makeRoundedBox(L.roofW + 0.12 * S, 0.11 * S, 0.13 * S, 0.025 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const eb = makeMesh(`eave_purlin_${sz > 0 ? 'f' : 'b'}`, eaveBeamGeo, matTimber);
        eb.position.set(0, L.roofBaseY - 0.02 * S, sz * (L.roofD * 0.46));
        animGroup.add(eb);
    }
    eaveBeamGeo.dispose();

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
        const g = makeMesh(`tent_wooden_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlank);
        g.position.set(sgn * (L.wallW * 0.45), L.roofBaseY, 0);
        animGroup.add(g);

        const rx = sgn * (L.roofW * 0.49);
        makeStrutBetween(`gable_rafter_f_${sgn > 0 ? 'l' : 'r'}`, [rx, L.roofBaseY - 0.04 * S, L.roofD * 0.47], [rx, L.roofBaseY + L.pitchH + 0.24 * S, -0.14 * S], 0.052 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`gable_rafter_b_${sgn > 0 ? 'l' : 'r'}`, [rx, L.roofBaseY - 0.04 * S, -L.roofD * 0.47], [rx, L.roofBaseY + L.pitchH + 0.24 * S, 0.14 * S], 0.052 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }
    gableGeo.dispose();

    const entryFrame = markNamedPart(makeMesh('tent_entry_vestibule', makeRecessedPanel(1.28 * S, 1.62 * S, 0.26 * S, 0.12 * S, 0.20 * S, 0.022 * S), matTimber));
    entryFrame.position.set(0, L.wallBaseY + 0.81 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(entryFrame);

    const entryGlow = makeMesh('tent_entry_glow', makeRoundedBox(0.96 * S, 1.32 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    entryGlow.position.set(0, L.wallBaseY + 0.80 * S, L.wallD * 0.5 - 0.02 * S);
    animGroup.add(entryGlow);

    const flapGeo = makeRoundedBox(0.24 * S, 1.38 * S, 0.14 * S, 0.05 * S, 1, 2.4);
    const tieGeo = makeRoundedBox(0.28 * S, 0.09 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const flap = makeMesh(`entry_flap_${sgn > 0 ? 'l' : 'r'}`, flapGeo, matStripe);
        flap.position.set(sgn * 0.46 * S, L.wallBaseY + 0.80 * S, L.wallD * 0.5 + 0.12 * S);
        flap.rotation.z = sgn * 0.10;
        const tie = makeMesh(`flap_tie_${sgn > 0 ? 'l' : 'r'}`, tieGeo, matLeather);
        tie.position.set(sgn * 0.48 * S, L.wallBaseY + 0.72 * S, L.wallD * 0.5 + 0.13 * S);
        animGroup.add(flap, tie);
    }
    flapGeo.dispose(); tieGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_colony_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.stripe });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('tent_lintel_emblem', entryFrame, emblemMat, [0.42 * S, 0.42 * S], { face: '+z', offsetUV: [0, 0.64 * S], surfaceOffset: 0.008 * S, parent: animGroup });

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.74 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.54 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = L.wallBaseY + 1.18 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, 0, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [2, L.wallW * 0.5 * taperAtWin + 0.03 * S, 0, Math.PI * 0.5, -slopeX],
        [3, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tent_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`tent_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.38 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    const stakeGeo = makeRoundedBox(L.rStake * 2, 0.28 * S, L.rStake * 2, 0.012 * S, 1, 2.5);
    const stakeX = Math.min(L.plinthW * 0.5 - 0.16 * S, L.roofW * 0.5 + 0.12 * S);
    const stakeZ = Math.min(L.plinthD * 0.5 - 0.18 * S, L.roofD * 0.5 + 0.14 * S);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const st = makeMesh(`tent_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matTimber);
            st.position.set(sx * stakeX, L.plinthH + 0.09 * S, sz * stakeZ);
            st.rotation.set(sz * 0.22, 0, -sx * 0.22);
            animGroup.add(st);
            makeStrutBetween(
                `guy_rope_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.roofW * 0.46), L.roofBaseY - 0.02 * S, sz * (L.roofD * 0.46)],
                [sx * stakeX, L.plinthH + 0.16 * S, sz * stakeZ],
                L.rRope, matLeather, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    stakeGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.10 });
    for (const [bi, bx, bz] of [
        [1, -(L.plinthW * 0.5 - 0.46 * S), -(L.plinthD * 0.5 - 0.44 * S)],
        [2, L.plinthW * 0.5 - 0.44 * S, -(L.plinthD * 0.5 - 0.48 * S)]
    ]) {
        const bush = makeMesh(`tent_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.14 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasPorchAwning) {
        const awning = markNamedPart(makeMesh('tent_porch_awning', makeRoundedBox(1.88 * S, 0.11 * S, 0.86 * S, 0.03 * S, 2, 2.4), matStripe));
        awning.position.set(0, L.wallBaseY + 1.72 * S, L.wallD * 0.5 + 0.42 * S);
        awning.rotation.x = 0.24;
        animGroup.add(awning);

        const porchZ = Math.min(L.deckD * 0.5 - 0.12 * S, L.wallD * 0.5 + 0.72 * S);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`porch_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.78 * S, L.deckTopY - 0.02 * S, porchZ], [sgn * 0.78 * S, L.wallBaseY + 1.62 * S, porchZ], 0.052 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.78 * S, L.wallBaseY + 1.34 * S, L.wallD * 0.5], [sgn * 0.78 * S, L.wallBaseY + 1.62 * S, porchZ], 0.038 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }

        const lpX = -Math.min(L.plinthW * 0.5 - 0.48 * S, 1.38 * S);
        const lpZ = Math.min(L.plinthD * 0.5 - 0.36 * S, L.deckD * 0.5 + 0.14 * S);
        makeStrutBetween('lantern_post', [lpX, L.plinthH - 0.02 * S, lpZ], [lpX, L.plinthH + 1.68 * S, lpZ], 0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_arm', [lpX, L.plinthH + 1.56 * S, lpZ], [lpX + 0.34 * S, L.plinthH + 1.56 * S, lpZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [lpX + 0.30 * S, L.plinthH + 1.56 * S, lpZ], [lpX + 0.30 * S, L.plinthH + 1.36 * S, lpZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCap = makeMesh('lantern_cap', makeRoundedBox(0.22 * S, 0.07 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
        lanCap.position.set(lpX + 0.30 * S, L.plinthH + 1.33 * S, lpZ);
        const lanGlow = markNamedPart(makeMesh('lantern_glass', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.4), matGlow, false));
        lanGlow.position.set(lpX + 0.30 * S, L.plinthH + 1.20 * S, lpZ);
        const lanBase = makeMesh('lantern_base', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.5), matBrass);
        lanBase.position.set(lpX + 0.30 * S, L.plinthH + 1.07 * S, lpZ);
        animGroup.add(lanCap, lanGlow, lanBase);
    }

    if (hasSupplyYard) {
        const stoveX = -L.wallW * 0.28;
        const stoveZ = -L.wallD * 0.20;
        const stoveRoofY = L.roofBaseY + evalFlaredRoofY(stoveX, stoveZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
        const collar = makeMesh('stove_roof_collar', makeRoundedBox(0.36 * S, 0.18 * S, 0.36 * S, 0.04 * S, 1, 2.5), matIron);
        collar.position.set(stoveX, stoveRoofY + 0.04 * S, stoveZ);
        const pipeShaft = markNamedPart(makeMesh('stove_pipe_shaft', makeLatheProfile([[0, 0], [L.rPipe, 0], [L.rPipe, 0.96 * S], [L.rPipe * 1.16, 0.98 * S], [L.rPipe * 1.16, 1.06 * S], [0, 1.06 * S]], 12), matIron));
        pipeShaft.position.set(stoveX, stoveRoofY - 0.08 * S, stoveZ);
        const pipeCap = makeMesh('stove_pipe_cap', makeLatheProfile([[0, 0], [L.rPipe * 1.55, 0], [L.rPipe * 1.35, 0.08 * S], [0, 0.18 * S]], 12), matBrass);
        pipeCap.position.set(stoveX, stoveRoofY + 1.04 * S, stoveZ);
        animGroup.add(collar, pipeShaft, pipeCap);

        const yardX = Math.min(L.plinthW * 0.5 - 0.44 * S, L.deckW * 0.5 + 0.12 * S);
        const yardZ = Math.min(L.plinthD * 0.5 - 0.62 * S, L.deckD * 0.5 - 0.25 * S);

        const crate1 = markNamedPart(makeMesh('supply_crate_large', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.48 * S, 0.56 * S, 0.03 * S, 1, 2.5)), matPlank));
        crate1.position.set(yardX, L.plinthH + 0.23 * S, yardZ);
        crate1.rotation.y = (rand() - 0.5) * 0.12;
        const crateBand = makeMesh('supply_crate_band', makeRoundedBox(0.59 * S, 0.08 * S, 0.59 * S, 0.015 * S, 1, 2.6), matIron);
        crateBand.position.copy(crate1.position);
        crateBand.rotation.copy(crate1.rotation);

        const crate2 = makeMesh('supply_crate_small', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.38 * S, 0.025 * S, 1, 2.5)), matTimber);
        crate2.position.set(yardX - 0.03 * S, L.plinthH + 0.63 * S, yardZ + 0.02 * S);
        crate2.rotation.y = 0.22;

        const barrelH = 0.64 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 0.84, 0], [L.rBarrel, barrelH * 0.32],
            [L.rBarrel, barrelH * 0.68], [L.rBarrel * 0.84, barrelH], [0, barrelH]
        ], 12);
        const barrel = markNamedPart(makeMesh('supply_water_barrel', barrelGeo, matTimber));
        barrel.position.set(yardX - 0.04 * S, L.plinthH - 0.01 * S, yardZ - 0.62 * S);
        const hoopGeo = makeLatheProfile([[L.rBarrel * 0.99, 0], [L.rBarrel * 1.05, 0], [L.rBarrel * 1.05, 0.06 * S], [L.rBarrel * 0.99, 0.06 * S]], 12);
        for (const hy of [0.14 * S, 0.44 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, hoopGeo, matIron);
            hoop.position.set(barrel.position.x, L.plinthH + hy, barrel.position.z);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();
        animGroup.add(crate1, crateBand, crate2, barrel);

        const poleX = Math.min(L.plinthW * 0.5 - 0.30 * S, L.wallW * 0.5 + 0.34 * S);
        const poleZ = L.wallD * 0.5 + 0.16 * S;
        const poleTopY = L.roofBaseY + L.pitchH + 0.42 * S;
        makeStrutBetween('colony_flagpole', [poleX, L.plinthH - 0.02 * S, poleZ], [poleX, poleTopY, poleZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        const finial = makeMesh('flagpole_finial', makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        finial.position.set(poleX, poleTopY + 0.05 * S, poleZ);
        animGroup.add(finial);

        const flagW = 0.68 * S;
        const flagH = 0.38 * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.022 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.04 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: true
        });
        flagGeo.translate(flagW * 0.5, 0, 0);
        const flagRig = bindAutoSkinByAxis('colony_pennant_flag', flagGeo, matStripe, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup, shadow: true
        });
        flagRig.group.position.set(poleX + 0.02 * S, poleTopY - flagH * 0.56, poleZ);
    }

    addSocket('front_entry', animGroup, [0, L.deckTopY, L.deckD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 + 0.08 * S, L.wallBaseY + 1.15 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([plinth, deck, wallMesh], { name: 'col_tent_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, ridgeBeam], { name: 'col_tent_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}