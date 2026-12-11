// Asset: medieval_siege_tower_top | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Role: Armored medieval belfry assault crown with hinged grappling drawbridge, overhead winch, recessed hatch, and asymmetric brazier/banner.
// Rig: static_diorama + autonomous drawbridge_pivot, winch_pivot, and skinned war banner (banner_1..3_bone).

export const meta = {
    id: 'medieval_siege_tower_top',
    name: 'Medieval Siege Tower Top',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fortification_top', 'hinged_drawbridge', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['siege', 'tower', 'medieval', 'fortification', 'drawbridge', 'belfry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'royal_crimson', 'blackwood_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        hasCrenellationsAndBrazier: { type: 'boolean', group: 'structure', default: true },
        bridgeOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Oak Belfry Crown', values: { colorway: 'iron_oak', accentColor: '', deckWidth: 3.4, hasCrenellationsAndBrazier: true, bridgeOpen: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Assault Top', values: { colorway: 'iron_oak', accentColor: '', deckWidth: 2.8, hasCrenellationsAndBrazier: false, bridgeOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Siege Crown', values: { colorway: 'royal_crimson', accentColor: '', deckWidth: 4.0, hasCrenellationsAndBrazier: true, bridgeOpen: 0.65, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Raid Brazier Top', values: { colorway: 'blackwood_brass', accentColor: '#FF9E2C', deckWidth: 3.4, hasCrenellationsAndBrazier: true, bridgeOpen: 0.50, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Ramp Stripped Deck', values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', deckWidth: 3.7, hasCrenellationsAndBrazier: false, bridgeOpen: 0.90, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_siege_tower_base', 'medieval_battering_ram', 'medieval_castle_battlement', 'medieval_trebuchet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, makeBonePivot, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'royal_crimson', 'blackwood_brass'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckWidth = clamp(options.deckWidth, 2.8, 4.0, 3.4);
    const hasCrenellationsAndBrazier = options.hasCrenellationsAndBrazier !== undefined ? Boolean(options.hasCrenellationsAndBrazier) : true;
    const bridgeOpen = clamp(options.bridgeOpen, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckWidth, hasCrenellationsAndBrazier, bridgeOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_oak: { timber: '#8A5C34', darkTimber: '#5C3A1E', roofHide: '#4A525E', iron: '#3A414A', brass: '#D4A24C', banner: '#B8343E', ember: '#FF9E2C' },
        royal_crimson: { timber: '#96653B', darkTimber: '#5A341B', roofHide: '#6E2A32', iron: '#383F48', brass: '#E0B14E', banner: '#C93B4B', ember: '#FFB038' },
        blackwood_brass: { timber: '#543C2A', darkTimber: '#36261B', roofHide: '#353C46', iron: '#2F353E', brass: '#DCAA48', banner: '#2E5B9A', ember: '#FF8C24' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const collarH = 0.72 * S;
    const deckH = 0.24 * S;
    const deckTopY = collarH + deckH - 0.02 * S;
    const parapetH = 1.24 * S;
    const postH = 2.38 * S;
    const roofBaseY = deckTopY + postH - 0.08 * S;
    const roofPitchH = 1.12 * S;

    const L = strictLayout({
        S,
        collarW: (deckWidth - 0.56) * S,
        collarH,
        collarD: 2.52 * S,
        deckW: deckWidth * S,
        deckH,
        deckD: 3.16 * S,
        deckTopY,
        parapetH,
        parapetThick: 0.20 * S,
        postH,
        postSize: 0.22 * S,
        roofW: (deckWidth + 0.62) * S,
        roofD: 3.58 * S,
        roofPitchH,
        roofThick: 0.16 * S,
        roofSag: 0.08 * S,
        roofBaseY,
        roofTopY: roofBaseY + roofPitchH + 0.08 * S,
        bridgeW: (deckWidth - 0.76) * S,
        bridgeH: 2.18 * S,
        bridgeThick: 0.14 * S,
        winchY: deckTopY + postH - 0.26 * S,
        winchZ: 3.16 * S * 0.40,
        rDrum: 0.11 * S,
        rWheel: 0.28 * S,
        rChain: 0.022 * S,
        rBrazier: 0.24 * S,
        rMast: 0.042 * S,
        hasCrenellationsAndBrazier
    });

    const matTimber = makeMat('mat_siege_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matDarkTimber = makeMat('mat_siege_dark_timber', 'wood_natural', { color: pal.darkTimber, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matRoofHide = makeMat('mat_siege_roof_hide', 'primary_surface', { color: pal.roofHide, roughness: 0.84, metalness: 0.04, microKind: 'leather', weathering: 'subtle' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle' });
    const matBrass = makeMat('mat_siege_brass', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBanner = makeMat('mat_siege_banner', 'cloth_accent', { color: pal.banner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex, roughness: 0.18, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const heraldryMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.darkTimber, primaryColor: pal.brass, accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_siege_timber) matByName.mat_siege_timber.color.set(p.timber);
        if (matByName.mat_siege_dark_timber) matByName.mat_siege_dark_timber.color.set(p.darkTimber);
        if (matByName.mat_siege_roof_hide) matByName.mat_siege_roof_hide.color.set(p.roofHide);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_banner) matByName.mat_siege_banner.color.set(p.banner);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(g);
            setDayEmissive(matByName.mat_siege_ember, g, 0.28);
            setNightEmissive(matByName.mat_siege_ember, g, 1.65);
        }
    });

    // ---- 1. Lower Mounting Collar & Cantilever Corbels ----
    const baseCollar = markNamedPart(makeMesh('siege_base_collar', makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.05 * S, 2, 2.45, 0.96), matDarkTimber));
    baseCollar.position.set(0, L.collarH * 0.5, 0);
    animGroup.add(baseCollar);

    const collarBand = makeMesh('collar_iron_band', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW + 0.04 * S, 0.11 * S, L.collarD + 0.04 * S, 0.02 * S, 1, 2.5)), matIron);
    collarBand.position.set(0, L.collarH * 0.28, 0);
    animGroup.add(collarBand);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `corbel_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.collarW * 0.44), L.collarH * 0.22, sz * (L.collarD * 0.44)],
                [sx * (L.deckW * 0.45), L.deckTopY - L.deckH * 0.45, sz * (L.deckD * 0.44)],
                0.085 * S, matDarkTimber, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    // ---- 2. Reinforced Assault Deck & Recessed Trapdoor Hatch ----
    const assaultDeck = markNamedPart(makeMesh('siege_assault_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.45)), matTimber));
    assaultDeck.position.set(0, L.collarH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(assaultDeck);

    const deckIronTrim = makeMesh('deck_perimeter_iron', makeRoundedBox(L.deckW + 0.04 * S, 0.09 * S, L.deckD + 0.04 * S, 0.02 * S, 1, 2.5), matIron);
    deckIronTrim.position.set(0, L.deckTopY - 0.10 * S, 0);
    animGroup.add(deckIronTrim);

    const hatchPanel = markNamedPart(makeMesh('deck_ladder_hatch', makeRecessedPanel(1.04 * S, 0.10 * S, 0.96 * S, 0.11 * S, 0.05 * S, 0.015 * S, { upAxis: '+y' }), matDarkTimber));
    hatchPanel.position.set(-0.22 * S, L.deckTopY + 0.04 * S, -0.34 * S);
    animGroup.add(hatchPanel);

    const hatchRing = makeMesh('hatch_pull_ring', makeLatheProfile([[0.03 * S, -0.015 * S], [0.09 * S, -0.015 * S], [0.09 * S, 0.015 * S], [0.03 * S, 0.015 * S]], 12), matIron);
    hatchRing.position.set(-0.22 * S, L.deckTopY + 0.055 * S, -0.02 * S);
    animGroup.add(hatchRing);

    // ---- 3. Corner Timber Stanchions & Armored Parapet Bulwarks ----
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.postH, L.postSize, 0.03 * S, 2, 2.5));
    const bracketGeo = makeRoundedBox(L.postSize + 0.05 * S, 0.16 * S, L.postSize + 0.05 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.deckW * 0.45);
            const pz = sz * (L.deckD * 0.44);
            const post = makeMesh(`tower_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkTimber);
            post.position.set(px, L.deckTopY + L.postH * 0.5 - 0.02 * S, pz);
            const brk = makeMesh(`post_iron_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
            brk.position.set(px, L.deckTopY + 0.16 * S, pz);
            animGroup.add(post, brk);
        }
    }
    postGeo.dispose();
    bracketGeo.dispose();

    const sideWallLen = L.deckD * 0.86;
    const sideWallGeo = makeRoundedBox(L.parapetThick, L.parapetH, sideWallLen, 0.03 * S, 2, 2.45, 0.94);
    const sideStrapGeo = makeRoundedBox(L.parapetThick + 0.03 * S, 0.10 * S, sideWallLen - 0.06 * S, 0.015 * S, 1, 2.5);
    const slitSideGeo = makeRecessedPanel(0.14 * S, 0.56 * S, 0.34 * S, 0.06 * S, 0.08 * S, 0.012 * S, { upAxis: '+x' });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wx = sx * (L.deckW * 0.45);
        const sideWall = markNamedPart(makeMesh(`parapet_side_${tag}`, sideWallGeo, matTimber));
        sideWall.position.set(wx, L.deckTopY + L.parapetH * 0.5 - 0.02 * S, 0);
        const strapHi = makeMesh(`parapet_strap_hi_${tag}`, sideStrapGeo, matIron);
        strapHi.position.set(wx, L.deckTopY + L.parapetH * 0.78, 0);
        const strapLo = makeMesh(`parapet_strap_lo_${tag}`, sideStrapGeo, matIron);
        strapLo.position.set(wx, L.deckTopY + L.parapetH * 0.28, 0);
        animGroup.add(sideWall, strapHi, strapLo);

        for (const [si, sz] of [[-0.58 * S], [0.58 * S]].map((v, idx) => [idx + 1, v[0]])) {
            const slit = makeMesh(`arrow_slit_${tag}_${si}`, slitSideGeo, matIron);
            slit.position.set(wx + sx * (L.parapetThick * 0.48), L.deckTopY + L.parapetH * 0.54, sz);
            if (sx < 0) slit.rotation.y = Math.PI;
            animGroup.add(slit);
        }
    }
    sideWallGeo.dispose();
    sideStrapGeo.dispose();
    slitSideGeo.dispose();

    const backWallW = L.deckW * 0.86;
    const backWall = markNamedPart(makeMesh('parapet_rear_wall', makeRoundedBox(backWallW, L.parapetH + 0.18 * S, L.parapetThick, 0.03 * S, 2, 2.45, 0.94), matTimber));
    backWall.position.set(0, L.deckTopY + (L.parapetH + 0.18 * S) * 0.5 - 0.02 * S, -L.deckD * 0.44);
    animGroup.add(backWall);

    const backStrap = makeMesh('rear_wall_iron_strap', makeRoundedBox(backWallW - 0.06 * S, 0.11 * S, L.parapetThick + 0.03 * S, 0.015 * S, 1, 2.5), matIron);
    backStrap.position.set(0, L.deckTopY + L.parapetH * 0.82, -L.deckD * 0.44);
    animGroup.add(backStrap);

    mountSurfaceDecal('rear_parapet_crest', backWall, heraldryMat, [0.56 * S, 0.56 * S], {
        face: '-z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.010 * S, parent: animGroup
    });

    // Rear interior supply barrel & ladder rails (back_34 & top_down detail)
    const barrelProfile = [
        [0, 0], [0.16 * S, 0], [0.21 * S, 0.14 * S], [0.23 * S, 0.30 * S],
        [0.21 * S, 0.46 * S], [0.16 * S, 0.58 * S], [0, 0.58 * S]
    ];
    const arrowBarrel = markNamedPart(makeMesh('deck_arrow_barrel', makeLatheProfile(barrelProfile, 12), matDarkTimber));
    arrowBarrel.position.set(L.deckW * 0.26, L.deckTopY - 0.01 * S, -L.deckD * 0.24);
    animGroup.add(arrowBarrel);

    const barrelHoop = makeMesh('arrow_barrel_hoop', makeLatheProfile([[0.215 * S, 0.16 * S], [0.238 * S, 0.16 * S], [0.238 * S, 0.22 * S], [0.215 * S, 0.22 * S]], 12), matIron);
    barrelHoop.position.copy(arrowBarrel.position);
    animGroup.add(barrelHoop);

    // ---- 4. Sloped Protective Penthouse Roof & Gables ----
    const roofMesh = markNamedPart(makeMesh('siege_penthouse_roof', makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoofHide));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('roof_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matDarkTimber);
    ridgeBeam.position.set(0, L.roofTopY - 0.02 * S, 0);
    animGroup.add(ridgeBeam);

    const ridgeCap = makeMesh('roof_ridge_iron_cap', makeRoundedBox(L.roofW * 0.94, 0.06 * S, 0.26 * S, 0.015 * S, 1, 2.5), matIron);
    ridgeCap.position.set(0, L.roofTopY + 0.08 * S, 0);
    animGroup.add(ridgeCap);

    const gHalfD = L.deckD * 0.43;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.deckW * 0.44, gz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const g = makeMesh(`roof_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matDarkTimber);
        g.position.set(sx * (L.deckW * 0.43), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const frontHeader = makeMesh('front_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.94, 0.20 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matDarkTimber);
    frontHeader.position.set(0, L.roofBaseY + 0.02 * S, L.deckD * 0.44);
    animGroup.add(frontHeader);

    // ---- 5. Articulated Assault Drawbridge & Grappling Hooks ----
    const openRad = 0.08 + bridgeOpen * (Math.PI * 0.5 - 0.08);
    const drawbridgePivot = mountPivotAtLocal('drawbridge_pivot', animGroup, [0, L.deckTopY, L.deckD * 0.5], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 95] }, defaultOpenRatio: bridgeOpen
    });
    const bridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_offset', { rot: [openRad, 0, 0] });

    const bridgeSlab = markNamedPart(makeMesh('drawbridge_deck_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeThick, 0.025 * S, 2, 2.45)), matTimber));
    bridgeSlab.position.set(0, L.bridgeH * 0.5, L.bridgeThick * 0.5);
    bridgeOffset.add(bridgeSlab);

    const railGeo = makeRoundedBox(0.11 * S, L.bridgeH + 0.04 * S, L.bridgeThick + 0.04 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`drawbridge_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matIron);
        rail.position.set(sx * (L.bridgeW * 0.48), L.bridgeH * 0.5, L.bridgeThick * 0.5);
        bridgeOffset.add(rail);
    }
    railGeo.dispose();

    const battenGeo = makeRoundedBox(L.bridgeW - 0.08 * S, 0.11 * S, L.bridgeThick + 0.03 * S, 0.015 * S, 1, 2.5);
    for (const [bi, frac] of [0.22, 0.52, 0.82].entries()) {
        const batten = makeMesh(`drawbridge_batten_${bi + 1}`, battenGeo, matIron);
        batten.position.set(0, L.bridgeH * frac, L.bridgeThick * 0.5);
        bridgeOffset.add(batten);
    }
    battenGeo.dispose();

    // Grappling hooks at top lip of drawbridge
    const hookPts = [[0, 0], [0.06 * S, 0], [0.08 * S, 0.24 * S], [0.16 * S, 0.18 * S], [0.12 * S, 0.30 * S], [0.0, 0.28 * S]];
    const hookGeo = makeBeveledExtrude(hookPts, 0.045 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S });
    for (const sx of [-1, 1]) {
        const hook = makeMesh(`drawbridge_grapple_${sx > 0 ? 'l' : 'r'}`, hookGeo, matIron);
        hook.position.set(sx * (L.bridgeW * 0.36), L.bridgeH - 0.04 * S, L.bridgeThick * 0.35);
        bridgeOffset.add(hook);
    }
    hookGeo.dispose();

    // Hinge knuckles spanning deck to drawbridge
    const knuckleGeo = makeLatheProfile([[0, -0.09 * S], [0.065 * S, -0.09 * S], [0.065 * S, 0.09 * S], [0, 0.09 * S]], 10);
    for (const sx of [-1, 1]) {
        const kn = makeMesh(`drawbridge_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
        kn.rotation.z = -Math.PI * 0.5;
        kn.position.set(sx * (L.bridgeW * 0.38), L.deckTopY, L.deckD * 0.5);
        animGroup.add(kn);
    }
    knuckleGeo.dispose();

    mountSurfaceDecal('drawbridge_heraldry', bridgeSlab, heraldryMat, [0.76 * S, 0.76 * S], {
        face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.012 * S, parent: bridgeOffset
    });

    // ---- 6. Overhead Winch Windlass & Dynamic Lifting Chains ----
    const winchPivot = mountPivotAtLocal('winch_pivot', animGroup, [0, L.winchY, L.winchZ], {
        role: 'rotary_drum', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    });
    const winchLen = L.deckW * 0.86;
    const drumProfile = [
        [0, -winchLen * 0.5], [L.rDrum * 1.45, -winchLen * 0.5], [L.rDrum * 1.45, -winchLen * 0.44],
        [L.rDrum, -winchLen * 0.43], [L.rDrum, winchLen * 0.43],
        [L.rDrum * 1.45, winchLen * 0.44], [L.rDrum * 1.45, winchLen * 0.5], [0, winchLen * 0.5]
    ];
    const winchDrum = markNamedPart(makeMesh('winch_windlass_drum', makeLatheProfile(drumProfile, 14), matDarkTimber));
    winchDrum.rotation.z = -Math.PI * 0.5;
    winchPivot.add(winchDrum);

    const wheelHub = makeMesh('winch_crank_wheel', makeLatheProfile([[0, -0.04 * S], [L.rWheel, -0.04 * S], [L.rWheel, 0.04 * S], [0, 0.04 * S]], 14), matBrass);
    wheelHub.rotation.z = -Math.PI * 0.5;
    wheelHub.position.set(winchLen * 0.54, 0, 0);
    winchPivot.add(wheelHub);

    const ringLocalY = L.bridgeH * 0.78;
    const ringLocalZ = -0.02 * S;
    const ringWorldY = L.deckTopY + ringLocalY * Math.cos(openRad) - ringLocalZ * Math.sin(openRad);
    const ringWorldZ = L.deckD * 0.5 + ringLocalY * Math.sin(openRad) + ringLocalZ * Math.cos(openRad);

    for (const sx of [-1, 1]) {
        const cx = sx * (L.bridgeW * 0.42);
        makeStrutBetween(
            `drawbridge_chain_${sx > 0 ? 'l' : 'r'}`,
            [cx, L.winchY, L.winchZ],
            [cx, ringWorldY, ringWorldZ],
            L.rChain, matIron, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // ---- 7. Optional Crenellations, Asymmetric Brazier & Skinned War Banner ----
    if (L.hasCrenellationsAndBrazier) {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.36 * S, 0.44 * S, 0.025 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            for (const [mi, mz] of [-0.92 * S, 0, 0.92 * S].entries()) {
                const m = makeMesh(`pavise_merlon_${sx > 0 ? 'l' : 'r'}_${mi + 1}`, merlonGeo, matDarkTimber);
                m.position.set(sx * (L.deckW * 0.46), L.deckTopY + L.parapetH + 0.14 * S, mz);
                animGroup.add(m);
            }
        }
        merlonGeo.dispose();

        // Asymmetric Front-Left Fire Brazier (clamped strictly inside deck corner)
        const bx = L.deckW * 0.30;
        const bz = L.deckD * 0.24;
        const brazierProfile = [
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.08 * S], [0.09 * S, 0.18 * S],
            [0.10 * S, 0.46 * S], [L.rBrazier, 0.60 * S], [L.rBrazier * 1.08, 0.78 * S],
            [L.rBrazier * 0.88, 0.78 * S], [L.rBrazier * 0.72, 0.62 * S], [0, 0.62 * S]
        ];
        const brazierMesh = markNamedPart(makeMesh('siege_fire_brazier', makeLatheProfile(brazierProfile, 14), matIron));
        brazierMesh.position.set(bx, L.deckTopY - 0.01 * S, bz);
        animGroup.add(brazierMesh);

        const emberCoal = markNamedPart(makeMesh('brazier_ember_core', makeSmoothBlob(L.rBrazier * 0.72, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0 }), matEmber, false));
        emberCoal.position.set(bx, L.deckTopY + 0.72 * S, bz);
        animGroup.add(emberCoal);

        // Asymmetric Rear-Right War Banner Mast & Skinned Cloth Pennant
        const mastX = -L.deckW * 0.45;
        const mastZ = -L.deckD * 0.44;
        const mastBaseY = L.roofBaseY + 0.18 * S;
        const mastTopY = L.roofTopY + 1.18 * S;
        makeStrutBetween('war_banner_mast', [mastX, mastBaseY, mastZ], [mastX, mastTopY, mastZ], L.rMast, matDarkTimber, { parent: animGroup, embed: 0.06 * S });

        const finialGeo = makeLatheProfile([[0, 0], [0.075 * S, 0.05 * S], [0.04 * S, 0.18 * S], [0, 0.28 * S]], 10);
        const mastFinial = makeMesh('banner_mast_finial', finialGeo, matBrass);
        mastFinial.position.set(mastX, mastTopY - 0.02 * S, mastZ);
        animGroup.add(mastFinial);

        const crossBar = makeMesh('banner_crossbar', makeRoundedBox(0.66 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.5), matBrass);
        crossBar.position.set(mastX, mastTopY - 0.14 * S, mastZ - 0.04 * S);
        animGroup.add(crossBar);

        const bannerPivot = makeBonePivot('banner_pivot', animGroup, [mastX, mastTopY - 0.16 * S, mastZ - 0.04 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-15, 25], y: [-35, 35], z: [-15, 15] }
        });
        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.04 * S, 0.016 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.36,
            curveZ: -0.14 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('siege_war_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot
        });
        if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

        addSocket('vfx_emitter', animGroup, [bx, L.deckTopY + 0.82 * S, bz], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.deckD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.deckTopY + 0.02 * S, 0.18 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider([baseCollar, assaultDeck, roofMesh], { name: 'col_siege_tower_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bridgeOffset, { name: 'col_siege_drawbridge', type: 'box', parentNode: bridgeOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}