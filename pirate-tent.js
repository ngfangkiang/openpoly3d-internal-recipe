// Asset: pirate_tent | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'pirate_tent',
    name: 'Pirate Cove Tent',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['building', 'tent', 'pirate', 'camp', 'cove', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_corsair', options: ['crimson_corsair', 'navy_privateer', 'jade_buccaneer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.8, step: 0.2 },
        tentStyle: { type: 'select', group: 'structure', default: 'pavilion', options: ['pavilion', 'a_frame'] },
        hasFlagAndProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Corsair Pavilion', values: { colorway: 'crimson_corsair', accentColor: '', footprintWidth: 4.0, tentStyle: 'pavilion', hasFlagAndProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact A-Frame Camp', values: { colorway: 'crimson_corsair', accentColor: '', footprintWidth: 3.4, tentStyle: 'a_frame', hasFlagAndProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Privateer Command', values: { colorway: 'navy_privateer', accentColor: '', footprintWidth: 4.8, tentStyle: 'pavilion', hasFlagAndProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Cove Camp', values: { colorway: 'jade_buccaneer', accentColor: '#FF9E2C', footprintWidth: 4.2, tentStyle: 'pavilion', hasFlagAndProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide A-Frame Outpost', values: { colorway: 'navy_privateer', accentColor: '#FF9E2C', footprintWidth: 4.4, tentStyle: 'a_frame', hasFlagAndProps: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_rum_barrel', 'pirate_treasure_chest', 'pirate_dock_pier', 'pirate_cannon_emplaced'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeBonePivot, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_corsair', 'navy_privateer', 'jade_buccaneer'], 'crimson_corsair');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.4, 4.8, 4.0);
    const tentStyle = pick(options.tentStyle, ['pavilion', 'a_frame'], 'pavilion');
    const hasFlagAndProps = options.hasFlagAndProps !== undefined ? Boolean(options.hasFlagAndProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, tentStyle, hasFlagAndProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_corsair: { canvas: '#EFE2C8', stripe: '#B8343E', timber: '#7A5230', darkWood: '#52341C', sand: '#DFBE82', flag: '#262A30', glow: '#FF9E2C' },
        navy_privateer: { canvas: '#ECE4D2', stripe: '#2B538C', timber: '#6E4A2C', darkWood: '#492E18', sand: '#DEC088', flag: '#1F2B3D', glow: '#FFB84D' },
        jade_buccaneer: { canvas: '#EAE2CE', stripe: '#2E7858', timber: '#744F2E', darkWood: '#4C3019', sand: '#D8BA7E', flag: '#22332C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_corsair;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isAFrame = tentStyle === 'a_frame';
    const plinthHVal = 0.22 * S;
    const deckHVal = 0.08 * S;
    const wallHVal = (isAFrame ? 0.96 : 1.98) * S;
    const pitchHVal = (isAFrame ? 2.48 : 1.66) * S;
    const wallDVal = 3.1 * S;
    const roofDVal = (isAFrame ? 3.85 : 3.72) * S;

    const L = strictLayout({
        S,
        isAFrame,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: plinthHVal,
        plinthD: 4.55 * S,
        deckW: (footprintWidth + 0.52) * S,
        deckH: deckHVal,
        deckD: 3.75 * S,
        deckTopY: plinthHVal + deckHVal - 0.015 * S,
        wallW: footprintWidth * S,
        wallH: wallHVal,
        wallD: wallDVal,
        roofW: (footprintWidth + 0.72) * S,
        roofD: roofDVal,
        pitchH: pitchHVal,
        roofThick: 0.13 * S,
        roofSag: (isAFrame ? 0.14 : 0.11) * S,
        wallTaper: isAFrame ? 0.92 : 0.90
    });

    const matSand = makeMat('mat_tent_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_tent_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matDarkWood = makeMat('mat_tent_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03 });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_tent_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matFlag = makeMat('mat_tent_flag', 'cloth_accent', { color: pal.flag, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matRope = makeMat('mat_tent_rope', 'secondary_trim', { color: '#C4A26C', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', { color: '#383E46', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matInterior = makeMat('mat_tent_interior', 'secondary_trim', { color: '#261C15', roughness: 0.92, metalness: 0.0 });
    const matRock = makeMat('mat_tent_rock', 'stone_mineral', { color: '#787E86', roughness: 0.88, metalness: 0.02 });
    const matGlow = makeMat('mat_tent_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_corsair;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_stripe) matByName.mat_tent_stripe.color.set(p.stripe);
        if (matByName.mat_tent_timber) matByName.mat_tent_timber.color.set(p.timber);
        if (matByName.mat_tent_dark_wood) matByName.mat_tent_dark_wood.color.set(p.darkWood);
        if (matByName.mat_tent_sand) matByName.mat_tent_sand.color.set(p.sand);
        if (matByName.mat_tent_flag) matByName.mat_tent_flag.color.set(p.flag);
        if (matByName.mat_tent_lantern_glow) {
            matByName.mat_tent_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_tent_lantern_glow, g, 1.55);
        }
    });

    // 1. Sand Plinth & Driftwood Boardwalk Deck
    const plinth = markNamedPart(makeMesh('tent_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckBase = markNamedPart(makeMesh('tent_boardwalk_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5), matDarkWood));
    deckBase.position.set(0, L.plinthH + L.deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(deckBase);

    const plankCount = 5;
    const plankStepZ = (L.deckD - 0.28 * S) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.16 * S, 0.036 * S, plankStepZ * 0.80, 0.01 * S, 1, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.deckD * 0.5 + 0.14 * S + (i + 0.5) * plankStepZ;
        const plank = makeMesh(`tent_deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matTimber : matDarkWood);
        plank.position.set((rand() - 0.5) * 0.04 * S, L.deckTopY + 0.012 * S, pz);
        plank.rotation.y = (rand() - 0.5) * 0.035;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const entryStep = makeMesh('tent_entry_step', makeRoundedBox(1.46 * S, 0.07 * S, 0.34 * S, 0.02 * S, 1, 2.5), matTimber);
    entryStep.position.set(0, L.plinthH + 0.025 * S, L.deckD * 0.5 + 0.14 * S);
    animGroup.add(entryStep);

    // 2. Tent Canvas Walls, Corner Timber Posts & Flared Roof
    const wallBaseY = L.deckTopY - 0.015 * S;
    const wallMesh = markNamedPart(makeMesh('tent_canvas_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.4, L.wallTaper), matCanvas));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const timberSkirt = makeMesh('tent_timber_skirt', makeRoundedBox(L.wallW + 0.06 * S, 0.26 * S, L.wallD + 0.06 * S, 0.04 * S, 2, 2.5), matDarkWood);
    timberSkirt.position.set(0, wallBaseY + 0.13 * S, 0);
    animGroup.add(timberSkirt);

    const rPost = 0.085 * S;
    const postH = L.wallH + 0.12 * S;
    const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rPost * 1.12, 0], [rPost, 0.14 * S], [rPost * 0.92, postH - 0.06 * S], [rPost * 1.04, postH], [0, postH]
    ], 10));
    const bandGeo = makeLatheProfile([
        [0, 0], [rPost * 1.18, 0], [rPost * 1.18, 0.08 * S], [0, 0.08 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.49);
            const pz = sz * (L.wallD * 0.49);
            const post = makeMesh(`tent_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(px, wallBaseY, pz);
            animGroup.add(post);
            const band = makeMesh(`tent_post_band_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bandGeo, matIron);
            band.position.set(px, wallBaseY + postH * 0.72, pz);
            animGroup.add(band);
        }
    }
    postGeo.dispose();
    bandGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('tent_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matStripe));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeCapY = roofBaseY + L.pitchH + 0.06 * S;
    const ridgeBeam = markNamedPart(makeMesh('tent_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.24 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, ridgeCapY, 0);
    animGroup.add(ridgeBeam);

    const ridgeCloth = makeMesh('tent_ridge_runner', makeRoundedBox(L.roofW - 0.04 * S, 0.08 * S, 0.34 * S, 0.03 * S, 2, 2.3), matCanvas);
    ridgeCloth.position.set(0, ridgeCapY + 0.08 * S, 0);
    animGroup.add(ridgeCloth);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0], [0.09 * S, 0.06 * S], [0.07 * S, 0.13 * S], [0.095 * S, 0.19 * S], [0.03 * S, 0.25 * S], [0, 0.27 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const finial = makeMesh(`tent_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        finial.position.set(sx * (L.roofW * 0.5 + 0.11 * S), ridgeCapY, 0);
        finial.rotation.z = -sx * Math.PI * 0.5;
        animGroup.add(finial);
    }
    finialGeo.dispose();

    // Left & right gables using matching 'x' ridgeAxis
    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gable.position.set(sx * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Front & back scalloped eave trim strips
    const valenceGeo = makeRoundedBox(L.roofW - 0.10 * S, 0.18 * S, 0.06 * S, 0.02 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        const valence = makeMesh(`tent_eave_valence_${sz > 0 ? 'f' : 'b'}`, valenceGeo, matCanvas);
        valence.position.set(0, roofBaseY - 0.02 * S, sz * (L.roofD * 0.49));
        animGroup.add(valence);
    }
    valenceGeo.dispose();

    // 3. Recessed Front Entry Alcove, Tied-Back Flaps & Awning
    const entryH = (isAFrame ? 1.62 : 1.72) * S;
    const entryW = 1.26 * S;
    const entryFrame = markNamedPart(makeMesh('tent_entry_alcove', makeRecessedPanel(entryW, entryH, 0.28 * S, 0.11 * S, 0.20 * S, 0.02 * S), matTimber));
    entryFrame.position.set(0, wallBaseY + entryH * 0.5, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(entryFrame);

    const entryBack = makeMesh('tent_entry_interior', makeRoundedBox(entryW - 0.24 * S, entryH - 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5), matInterior, false);
    entryBack.position.set(0, wallBaseY + entryH * 0.5, L.wallD * 0.5 - 0.02 * S);
    animGroup.add(entryBack);

    const flapGeo = makeSubdividedSheet(0.42 * S, entryH - 0.16 * S, 0.04 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.05, bottomWidthRatio: 0.72, wrapCurvX: 1.2, pleatAmp: 0.025 * S, pleatCount: 3, centered: true
    });
    const tieGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.075 * S, 0.03 * S], [0.065 * S, 0.06 * S], [0, 0.06 * S]], 10);
    for (const sx of [-1, 1]) {
        const flap = makeMesh(`tent_entry_flap_${sx > 0 ? 'l' : 'r'}`, flapGeo, matStripe);
        flap.position.set(sx * (entryW * 0.36), wallBaseY + entryH * 0.50, L.wallD * 0.5 + 0.17 * S);
        flap.rotation.y = sx * 0.34;
        flap.rotation.z = -sx * 0.14;
        animGroup.add(flap);

        const tie = makeMesh(`tent_flap_tie_${sx > 0 ? 'l' : 'r'}`, tieGeo, matRope);
        tie.position.set(sx * (entryW * 0.44), wallBaseY + entryH * 0.42, L.wallD * 0.5 + 0.18 * S);
        tie.rotation.z = sx * 0.5;
        animGroup.add(tie);
    }
    flapGeo.dispose();
    tieGeo.dispose();

    const awningY = wallBaseY + entryH + 0.12 * S;
    const awningZ = L.wallD * 0.5 + 0.46 * S;
    const frontAwning = markNamedPart(makeMesh('tent_front_awning', makeRoundedBox(entryW + 0.62 * S, 0.10 * S, 0.88 * S, 0.03 * S, 2, 2.35), matStripe));
    frontAwning.position.set(0, awningY, awningZ);
    frontAwning.rotation.x = 0.24;
    animGroup.add(frontAwning);

    for (const sx of [-1, 1]) {
        const ax = sx * (entryW * 0.5 + 0.22 * S);
        makeStrutBetween(`tent_awning_pole_${sx > 0 ? 'l' : 'r'}`, [ax, wallBaseY, awningZ + 0.30 * S], [ax, awningY - 0.08 * S, awningZ + 0.30 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`tent_awning_brace_${sx > 0 ? 'l' : 'r'}`, [ax, awningY - 0.42 * S, L.wallD * 0.5], [ax, awningY - 0.08 * S, awningZ + 0.26 * S], 0.034 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
    }

    // 4. Maritime Compass Medallion Decal on Front Lintel Plaque
    const rPlaque = 0.23 * S;
    const plaqueGeo = makeLatheProfile([[0, 0], [rPlaque, 0], [rPlaque, 0.05 * S], [rPlaque * 0.92, 0.065 * S], [0, 0.065 * S]], 16);
    const compassPlaque = markNamedPart(makeMesh('tent_compass_plaque', plaqueGeo, matDarkWood));
    compassPlaque.position.set(0, awningY + 0.20 * S, L.wallD * 0.5 + 0.10 * S);
    compassPlaque.rotation.x = Math.PI * 0.5;
    animGroup.add(compassPlaque);

    const compassDecalMat = makeCanvasDecal('mat_tent_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.darkWood, primaryColor: '#E8BC54', accentColor: pal.stripe });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('tent_compass_medallion', compassPlaque, compassDecalMat, [rPlaque * 1.76, rPlaque * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Rear Vent Window & Side Trim (Back-3/4 Polish)
    const rearWinY = wallBaseY + Math.min(L.wallH * 0.58, 1.15 * S);
    const rearVent = makeMesh('tent_rear_vent', makeRecessedPanel(0.86 * S, 0.64 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S), matTimber);
    rearVent.position.set(0, rearWinY, -(L.wallD * 0.5 * L.wallTaper + 0.04 * S));
    rearVent.rotation.y = Math.PI;
    animGroup.add(rearVent);

    const rearGlow = makeMesh('tent_rear_vent_glow', makeRoundedBox(0.66 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    rearGlow.position.set(0, rearWinY, -(L.wallD * 0.5 * L.wallTaper + 0.02 * S));
    animGroup.add(rearGlow);

    const rearRoll = makeMesh('tent_rear_vent_roll', makeRoundedBox(0.94 * S, 0.16 * S, 0.18 * S, 0.06 * S, 2, 2.2), matStripe);
    rearRoll.position.set(0, rearWinY + 0.36 * S, -(L.wallD * 0.5 * L.wallTaper + 0.10 * S));
    animGroup.add(rearRoll);

    makeStrutBetween('tent_rear_brace_l', [-L.wallW * 0.44, wallBaseY + 0.14 * S, -L.wallD * 0.49], [-L.wallW * 0.18, wallBaseY + L.wallH - 0.12 * S, -L.wallD * 0.46], 0.042 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('tent_rear_brace_r', [L.wallW * 0.44, wallBaseY + 0.14 * S, -L.wallD * 0.49], [L.wallW * 0.18, wallBaseY + L.wallH - 0.12 * S, -L.wallD * 0.46], 0.042 * S, matDarkWood, { parent: animGroup, embed: 0.025 * S });

    // Side draped sash banners
    const sideDrapeGeo = makeSubdividedSheet(0.66 * S, 0.72 * S, 0.03 * S, { segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.85, pleatAmp: 0.02 * S, pleatCount: 2, centered: true });
    for (const sx of [-1, 1]) {
        const drape = makeMesh(`tent_side_drape_${sx > 0 ? 'l' : 'r'}`, sideDrapeGeo, matStripe);
        drape.position.set(sx * (L.wallW * 0.5 + 0.05 * S), roofBaseY - 0.34 * S, -0.15 * S);
        drape.rotation.y = sx * Math.PI * 0.5;
        animGroup.add(drape);
    }
    sideDrapeGeo.dispose();

    // 6. Clamped Guy Ropes & Wooden Stakes at All 4 Corners
    const rStake = 0.045 * S;
    const stakeGeo = makeLatheProfile([[0, 0], [rStake * 0.65, 0], [rStake, 0.24 * S], [rStake * 0.85, 0.28 * S], [0, 0.28 * S]], 8);
    const maxStakeX = L.plinthW * 0.5 - 0.16 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.16 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stX = sx * Math.min(L.roofW * 0.5 + 0.16 * S, maxStakeX);
            const stZ = sz * Math.min(L.roofD * 0.5 + 0.16 * S, maxStakeZ);
            const stake = makeMesh(`tent_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matDarkWood);
            stake.position.set(stX, L.plinthH - 0.04 * S, stZ);
            stake.rotation.z = -sx * 0.26;
            stake.rotation.x = sz * 0.22;
            animGroup.add(stake);

            makeStrutBetween(
                `tent_guy_rope_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.roofW * 0.48), roofBaseY + 0.02 * S, sz * (L.roofD * 0.48)],
                [stX, L.plinthH + 0.16 * S, stZ],
                0.016 * S, matRope, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    stakeGeo.dispose();

    // 7. Coastal Rocks Tucked Inside Plinth Footprint
    const rockGeo = makeSmoothBlob(0.22 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.1 });
    for (const [ri, rx, rz, rsc] of [
        [1, -(L.plinthW * 0.5 - 0.34 * S), L.plinthD * 0.5 - 0.32 * S, 1.0],
        [2, L.plinthW * 0.5 - 0.32 * S, -(L.plinthD * 0.5 - 0.34 * S), 0.85],
        [3, -(L.plinthW * 0.5 - 0.30 * S), -(L.plinthD * 0.5 - 0.36 * S), 0.78]
    ]) {
        const rock = makeMesh(`tent_cove_rock_${ri}`, rockGeo, matRock);
        rock.position.set(rx, L.plinthH + 0.06 * S * rsc, rz);
        rock.scale.setScalar(rsc);
        rock.rotation.y = rand() * Math.PI;
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 8. Hero Asymmetry: Pirate Flag Mast (Skinned Pennant), Hanging Harbor Lantern & Rum Barrel Cluster
    if (hasFlagAndProps) {
        const mastX = Math.min(L.wallW * 0.5 + 0.36 * S, L.plinthW * 0.5 - 0.24 * S);
        const mastZ = Math.min(L.wallD * 0.34, L.plinthD * 0.5 - 0.36 * S);
        const mastH = (L.wallH + L.pitchH + 0.95 * S);
        const rMast = 0.075 * S;
        const mastMesh = markNamedPart(makeMesh('pirate_flag_mast', makeLatheProfile([
            [0, 0], [rMast * 1.25, 0], [rMast, 0.22 * S], [rMast * 0.78, mastH - 0.12 * S], [rMast * 1.08, mastH - 0.04 * S], [0, mastH + 0.08 * S]
        ], 10), matTimber));
        mastMesh.position.set(mastX, L.plinthH - 0.03 * S, mastZ);
        animGroup.add(mastMesh);

        const mastCollar = makeMesh('pirate_mast_collar', makeLatheProfile([[0, 0], [rMast * 1.5, 0], [rMast * 1.45, 0.16 * S], [0, 0.16 * S]], 10), matIron);
        mastCollar.position.set(mastX, L.plinthH - 0.01 * S, mastZ);
        animGroup.add(mastCollar);

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [mastX + 0.04 * S, L.plinthH + mastH - 0.38 * S, mastZ], {
            role: 'cloth_flag', kind: 'skinned_bone', order: 'YXZ', axes: ['y', 'z'], limitsDeg: { y: [-30, 30], z: [-15, 15] }
        });
        const flagGeo = makeSubdividedSheet(1.24 * S, 0.62 * S, 0.024 * S, {
            segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.08 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(0.62 * S, -0.31 * S, 0);
        const flagRig = bindAutoSkinByAxis('pirate_pennant_flag', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
        });
        flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();

        // Asymmetric Harbor Lantern Post on -X Front Corner (Clamped strictly inside plinth)
        const lanX = -Math.min(L.wallW * 0.5 + 0.34 * S, L.plinthW * 0.5 - 0.28 * S);
        const lanZ = Math.min(L.wallD * 0.5 + 0.24 * S, L.plinthD * 0.5 - 0.34 * S);
        const lanPostH = 2.05 * S;
        const lanPost = markNamedPart(makeMesh('pirate_lantern_post', makeRoundedBox(0.13 * S, lanPostH, 0.13 * S, 0.025 * S, 1, 2.5), matDarkWood));
        lanPost.position.set(lanX, L.plinthH + lanPostH * 0.5 - 0.02 * S, lanZ);
        animGroup.add(lanPost);

        const armEndZ = Math.min(lanZ + 0.38 * S, L.plinthD * 0.5 - 0.18 * S);
        const armY = L.plinthH + lanPostH - 0.14 * S;
        makeStrutBetween('pirate_lantern_arm', [lanX, armY, lanZ], [lanX, armY + 0.04 * S, armEndZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('pirate_lantern_brace', [lanX, armY - 0.28 * S, lanZ], [lanX, armY + 0.02 * S, lanZ + (armEndZ - lanZ) * 0.65], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('pirate_lantern_chain', [lanX, armY + 0.03 * S, armEndZ - 0.04 * S], [lanX, armY - 0.16 * S, armEndZ - 0.04 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const rLantern = 0.13 * S;
        const lanY = armY - 0.34 * S;
        const lanCap = makeMesh('pirate_lantern_cap', makeLatheProfile([
            [0, 0], [rLantern * 1.15, 0], [rLantern * 0.85, 0.07 * S], [rLantern * 0.32, 0.13 * S], [0, 0.15 * S]
        ], 8), matIron);
        lanCap.position.set(lanX, lanY + 0.12 * S, armEndZ - 0.04 * S);
        const lanCore = markNamedPart(makeMesh('pirate_lantern_core', makeRoundedBox(rLantern * 1.32, 0.24 * S, rLantern * 1.32, 0.03 * S, 1, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanY, armEndZ - 0.04 * S);
        const lanBase = makeMesh('pirate_lantern_base', makeLatheProfile([
            [0, 0], [rLantern * 0.72, 0], [rLantern * 1.08, 0.06 * S], [0, 0.06 * S]
        ], 8), matIron);
        lanBase.position.set(lanX, lanY - 0.17 * S, armEndZ - 0.04 * S);
        animGroup.add(lanCap, lanCore, lanBase);

        // Rum Barrel & Supply Crate Cluster (Clamped inside plinth)
        const barX = -Math.min(L.wallW * 0.38, L.plinthW * 0.5 - 0.42 * S);
        const barZ = Math.min(L.wallD * 0.5 + 0.30 * S, L.plinthD * 0.5 - 0.36 * S);
        const rBarrel = 0.24 * S;
        const barH = 0.62 * S;
        const barrel = markNamedPart(makeMesh('pirate_rum_barrel', makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel * 0.96, barH * 0.25], [rBarrel, barH * 0.5], [rBarrel * 0.96, barH * 0.75], [rBarrel * 0.84, barH], [0, barH]
        ], 12), matTimber));
        barrel.position.set(barX, L.plinthH - 0.015 * S, barZ);
        animGroup.add(barrel);

        const hoopGeo = makeLatheProfile([[0, 0], [rBarrel * 1.03, 0], [rBarrel * 1.03, 0.045 * S], [0, 0.045 * S]], 12);
        for (const hy of [0.14 * S, 0.44 * S]) {
            const hoop = makeMesh(`pirate_barrel_hoop_${hy > 0.3 * S ? 't' : 'b'}`, hoopGeo, matIron);
            hoop.position.set(barX, L.plinthH + hy, barZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const crateX = Math.min(L.wallW * 0.36, L.plinthW * 0.5 - 0.44 * S);
        const crateZ = Math.min(L.wallD * 0.5 + 0.30 * S, L.plinthD * 0.5 - 0.38 * S);
        const crate = markNamedPart(makeMesh('pirate_supply_crate', makeRecessedPanel(0.54 * S, 0.46 * S, 0.54 * S, 0.06 * S, 0.04 * S, 0.015 * S), matDarkWood));
        crate.position.set(crateX, L.plinthH + 0.215 * S, crateZ);
        crate.rotation.y = -0.22;
        animGroup.add(crate);

        const anchorDecalMat = makeCanvasDecal('mat_tent_anchor_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', { bgColor: pal.darkWood, primaryColor: '#E8BC54', accentColor: pal.stripe });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
        mountSurfaceDecal('pirate_crate_emblem', crate, anchorDecalMat, [0.34 * S, 0.30 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 9. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.wallD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, ridgeCapY + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.49, wallBaseY + L.wallH * 0.62, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_pirate_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallMesh, roofMesh], { name: 'col_pirate_tent_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}