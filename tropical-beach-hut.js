// Asset: tropical_beach_hut | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stilted tropical beach hut with flared thatch roof, porch bar & surf accents

export const meta = {
    id: 'tropical_beach_hut',
    name: 'Tropical Beach Hut',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'beach_hut', 'tropical', 'island', 'tiki', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_lagoon', options: ['coral_lagoon', 'sunset_tiki', 'palm_breeze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'thatch_flared', options: ['thatch_flared', 'double_tier'] },
        hasSurfDeckAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Lagoon Hut', values: { colorway: 'coral_lagoon', accentColor: '', footprintWidth: 4.2, roofStyle: 'thatch_flared', hasSurfDeckAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Shore Shack', values: { colorway: 'palm_breeze', accentColor: '', footprintWidth: 3.6, roofStyle: 'thatch_flared', hasSurfDeckAndSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Tiki Pavilion', values: { colorway: 'sunset_tiki', accentColor: '', footprintWidth: 4.8, roofStyle: 'double_tier', hasSurfDeckAndSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Cove Night', values: { colorway: 'coral_lagoon', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'double_tier', hasSurfDeckAndSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Sunset Cabana', values: { colorway: 'sunset_tiki', accentColor: '#00E5FF', footprintWidth: 4.5, roofStyle: 'thatch_flared', hasSurfDeckAndSign: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_palm_tree', 'beach_lounger_umbrella', 'wooden_pier_dock', 'tiki_torch_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_lagoon', 'sunset_tiki', 'palm_breeze'], 'coral_lagoon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['thatch_flared', 'double_tier'], 'thatch_flared');
    const hasSurfDeckAndSign = options.hasSurfDeckAndSign !== undefined ? Boolean(options.hasSurfDeckAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasSurfDeckAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coral_lagoon: {
            sand: '#E2C285', bamboo: '#C99B5E', timber: '#6E4726', thatch: '#D9A74E',
            trim: '#2FA4B8', cloth: '#E85D56', foliage: '#3B8C5A', glow: '#FF9E2C', surf: '#36B8C8'
        },
        sunset_tiki: {
            sand: '#DFBA7A', bamboo: '#B88449', timber: '#5A361E', thatch: '#C88D3B',
            trim: '#D9543B', cloth: '#F2B84B', foliage: '#2E7A48', glow: '#FF8A2B', surf: '#F26444'
        },
        palm_breeze: {
            sand: '#E6CFA0', bamboo: '#D1AC74', timber: '#75502F', thatch: '#DEC06A',
            trim: '#3B8C5A', cloth: '#3A8FD6', foliage: '#4BA356', glow: '#FFBE42', surf: '#F2D06B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_lagoon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.94;
    const deckH = 0.16 * S;
    const stiltH = 0.48 * S;
    const plinthH = 0.26 * S;
    const deckY = plinthH + stiltH;
    const deckTopY = deckY + deckH * 0.5;
    const cabinD = 3.0 * S;
    const porchD = 1.15 * S;
    const cabinCenterZ = -0.32 * S;
    const deckD = cabinD + porchD + 0.24 * S;
    const deckCenterZ = cabinCenterZ + porchD * 0.5;
    const wallH = 2.35 * S;
    const pitchH = (roofStyle === 'double_tier' ? 1.55 : 1.78) * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH,
        plinthD: (deckD + 1.15 * S),
        deckW: (footprintWidth + 0.55) * S,
        deckH,
        deckD,
        deckY,
        deckTopY,
        deckCenterZ,
        stiltH,
        wallW: footprintWidth * S,
        wallH,
        wallD: cabinD,
        cabinCenterZ,
        wallBaseY: deckTopY - 0.02 * S,
        roofW: (footprintWidth + 1.05) * S,
        roofD: deckD + 0.65 * S,
        roofCenterZ: deckCenterZ - 0.04 * S,
        pitchH,
        roofThick: 0.18 * S,
        roofSag: Math.max(0.10, roleProfile.roofSag || 0.11) * S,
        roofBaseY: deckTopY - 0.02 * S + wallH - 0.06 * S,
        wallTaper
    });

    const matSand = makeMat('mat_hut_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matBamboo = makeMat('mat_hut_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matTimber = makeMat('mat_hut_timber', 'wood_natural', { color: pal.timber, roughness: 0.70, metalness: 0.03, weathering: 'subtle' });
    const matThatch = makeMat('mat_hut_thatch', 'primary_surface', { color: pal.thatch, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', weathering: 'subtle' });
    const matTrim = makeMat('mat_hut_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.04 });
    const matCloth = makeMat('mat_hut_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_hut_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matFoliage = makeMat('mat_hut_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.66, metalness: 0.02 });
    const matRock = makeMat('mat_hut_rock', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.02 });
    const matSurf = makeMat('mat_hut_surf', 'secondary_trim', { color: pal.surf, roughness: 0.16, metalness: 0.08 });
    const matGlow = makeMat('mat_hut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_lagoon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_sand) matByName.mat_hut_sand.color.set(p.sand);
        if (matByName.mat_hut_bamboo) matByName.mat_hut_bamboo.color.set(p.bamboo);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_hut_thatch) matByName.mat_hut_thatch.color.set(p.thatch);
        if (matByName.mat_hut_trim) matByName.mat_hut_trim.color.set(p.trim);
        if (matByName.mat_hut_cloth) matByName.mat_hut_cloth.color.set(p.cloth);
        if (matByName.mat_hut_foliage) matByName.mat_hut_foliage.color.set(p.foliage);
        if (matByName.mat_hut_surf) matByName.mat_hut_surf.color.set(p.surf);
        if (matByName.mat_hut_glow) {
            matByName.mat_hut_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_glow, g, 0.20);
            setNightEmissive(matByName.mat_hut_glow, g, 1.45);
        }
    });

    // 1. Sand Plinth & Elevated Stilted Deck
    const plinth = markNamedPart(makeMesh('hut_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35, 0.94), matSand));
    plinth.position.set(0, L.plinthH * 0.5, L.deckCenterZ + 0.10 * S);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('hut_timber_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5)), matTimber));
    deck.position.set(0, L.deckY, L.deckCenterZ);
    animGroup.add(deck);

    const stiltGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.12 * S, L.stiltH * 0.25],
        [0.105 * S, L.stiltH + 0.08 * S], [0, L.stiltH + 0.08 * S]
    ], 10);
    const stiltXs = [-L.deckW * 0.43, 0, L.deckW * 0.43];
    const stiltZs = [L.deckCenterZ - L.deckD * 0.42, L.deckCenterZ + L.deckD * 0.42];
    for (const [xi, sx] of stiltXs.entries()) {
        for (const [zi, sz] of stiltZs.entries()) {
            const stilt = makeMesh(`deck_stilt_${xi}_${zi}`, stiltGeo, matTimber);
            stilt.position.set(sx, L.plinthH - 0.04 * S, sz);
            stilt.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(stilt);
        }
    }
    stiltGeo.dispose();

    // Non-overlapping front porch steps clamped strictly inside plinth
    const deckFrontZ = L.deckCenterZ + L.deckD * 0.5;
    const stepW = 1.46 * S;
    const stepX = -0.45 * S;
    const stepTop = markNamedPart(makeMesh('deck_step_upper', makeRoundedBox(stepW, 0.14 * S, 0.34 * S, 0.025 * S, 2, 2.5), matBamboo));
    stepTop.position.set(stepX, L.deckY - 0.14 * S, deckFrontZ + 0.16 * S);
    const stepBot = makeMesh('deck_step_lower', makeRoundedBox(stepW + 0.10 * S, 0.14 * S, 0.34 * S, 0.025 * S, 2, 2.5), matBamboo);
    stepBot.position.set(stepX, L.plinthH + 0.12 * S, deckFrontZ + 0.46 * S);
    animGroup.add(stepTop, stepBot);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`step_stringer_${sgn > 0 ? 'l' : 'r'}`,
            [stepX + sgn * 0.56 * S, L.plinthH - 0.02 * S, deckFrontZ + 0.54 * S],
            [stepX + sgn * 0.56 * S, L.deckY - 0.02 * S, deckFrontZ - 0.04 * S],
            0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 2. Tapered Bamboo Cabin Walls, Corner Posts & Porch Columns
    const wallMesh = markNamedPart(makeMesh('hut_cabin_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matBamboo));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, L.cabinCenterZ);
    animGroup.add(wallMesh);

    const dadoMesh = makeMesh('hut_woven_dado', makeRoundedBox(L.wallW + 0.08 * S, 0.44 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matTrim);
    dadoMesh.position.set(0, L.wallBaseY + 0.22 * S, L.cabinCenterZ);
    animGroup.add(dadoMesh);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`cabin_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.5, L.cabinCenterZ + sz * (L.wallD * 0.48));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    // Front Porch Columns + Side Balustrade Rails
    const porchPostZ = deckFrontZ - 0.14 * S;
    const porchPostX = L.deckW * 0.44;
    const porchColGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.10 * S, L.wallH * 0.5],
        [0.092 * S, L.wallH + 0.04 * S], [0, L.wallH + 0.04 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const col = makeMesh(`porch_column_${sgn > 0 ? 'l' : 'r'}`, porchColGeo, matTimber);
        col.position.set(sgn * porchPostX, L.wallBaseY, porchPostZ);
        animGroup.add(col);
    }
    porchColGeo.dispose();

    const frontEaveBeam = makeMesh('porch_eave_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.14 * S, 0.16 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matTimber);
    frontEaveBeam.position.set(0, L.wallBaseY + L.wallH - 0.06 * S, porchPostZ);
    animGroup.add(frontEaveBeam);

    // Side & Right-Front Porch Balustrades (distinct rail thickness, balusters bridge deck to rail)
    const railY = L.deckTopY + 0.72 * S;
    const wallFrontZ = L.cabinCenterZ + L.wallD * 0.5;
    for (const sgn of [-1, 1]) {
        const rx = sgn * porchPostX;
        makeStrutBetween(`porch_side_rail_${sgn > 0 ? 'l' : 'r'}`,
            [rx, railY, wallFrontZ - 0.04 * S], [rx, railY, porchPostZ],
            0.042 * S, matTrim, { parent: animGroup, embed: 0.03 * S }
        );
        for (let b = 1; b <= 3; b++) {
            const bz = wallFrontZ + (porchPostZ - wallFrontZ) * (b / 4);
            makeStrutBetween(`porch_baluster_${sgn > 0 ? 'l' : 'r'}_${b}`,
                [rx, L.deckTopY - 0.02 * S, bz], [rx, railY, bz],
                0.028 * S, matBamboo, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    // 3. Thick Flared Thatch Roof (+ Optional Double-Tier Pavilion Vent)
    const roofMesh = markNamedPart(makeMesh('hut_thatch_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matThatch));
    roofMesh.position.set(0, L.roofBaseY, L.roofCenterZ);
    animGroup.add(roofMesh);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const zInRoof = (L.cabinCenterZ + gz) - L.roofCenterZ;
        const gy = evalFlaredRoofY(L.wallW * 0.46, zInRoof, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`hut_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matBamboo);
        gable.position.set(sgn * (L.wallW * 0.45), L.roofBaseY, L.cabinCenterZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    let roofTopY = L.roofBaseY + L.pitchH + 0.08 * S;
    if (roofStyle === 'double_tier') {
        const ventW = L.wallW * 0.56;
        const ventD = L.wallD * 0.52;
        const ventH = 0.42 * S;
        const ventBaseY = L.roofBaseY + L.pitchH - 0.18 * S;
        const ventBox = markNamedPart(makeMesh('hut_vent_clerestory', makeRoundedBox(ventW, ventH, ventD, 0.04 * S, 2, 2.5, 0.94), matTimber));
        ventBox.position.set(0, ventBaseY + ventH * 0.5, L.roofCenterZ);
        const ventGlow = makeMesh('hut_vent_glow_band', makeRoundedBox(ventW + 0.03 * S, 0.14 * S, ventD + 0.03 * S, 0.02 * S, 1, 2.5), matGlow, false);
        ventGlow.position.set(0, ventBaseY + ventH * 0.56, L.roofCenterZ);
        const upperPitchH = 0.88 * S;
        const upperRoof = markNamedPart(makeMesh('hut_upper_thatch_roof', makeFlaredRoof(ventW + 0.82 * S, upperPitchH, ventD + 0.86 * S, 0.14 * S, 0.08 * S, { ridgeAxis: 'x' }), matThatch));
        upperRoof.position.set(0, ventBaseY + ventH - 0.04 * S, L.roofCenterZ);
        const upperRidge = makeMesh('hut_upper_ridge', makeRoundedBox(ventW + 0.92 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.5), matTimber);
        upperRidge.position.set(0, ventBaseY + ventH - 0.04 * S + upperPitchH + 0.04 * S, L.roofCenterZ);
        animGroup.add(ventBox, ventGlow, upperRoof, upperRidge);
        roofTopY = ventBaseY + ventH - 0.04 * S + upperPitchH + 0.16 * S;
    } else {
        const ridgeBeam = makeMesh('hut_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, L.roofCenterZ);
        animGroup.add(ridgeBeam);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`gable_finial_a_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.roofW * 0.49), L.roofBaseY + L.pitchH - 0.12 * S, L.roofCenterZ - 0.20 * S],
                [sgn * (L.roofW * 0.49), L.roofBaseY + L.pitchH + 0.34 * S, L.roofCenterZ + 0.16 * S],
                0.04 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
            );
            makeStrutBetween(`gable_finial_b_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.roofW * 0.49), L.roofBaseY + L.pitchH - 0.12 * S, L.roofCenterZ + 0.20 * S],
                [sgn * (L.roofW * 0.49), L.roofBaseY + L.pitchH + 0.34 * S, L.roofCenterZ - 0.16 * S],
                0.04 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    // 4. Deep Recessed Front Doorway & Tiki Bar Window Counter
    const doorX = -0.45 * S;
    const doorFrame = markNamedPart(makeMesh('hut_front_door', makeRecessedPanel(1.04 * S, 1.72 * S, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTrim));
    doorFrame.position.set(doorX, L.wallBaseY + 0.88 * S, wallFrontZ + 0.02 * S);
    const doorGlow = makeMesh('hut_door_inner_glow', makeRoundedBox(0.78 * S, 1.46 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    doorGlow.position.set(doorX, L.wallBaseY + 0.88 * S, wallFrontZ - 0.01 * S);
    animGroup.add(doorFrame, doorGlow);

    // Front-Right Tiki Bar Serving Window + Striped Cloth Awning + Counter
    const barX = 0.92 * S;
    const barWinY = L.wallBaseY + 1.38 * S;
    const taperAtBar = 1 - (1 - L.wallTaper) * ((barWinY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const barFrame = markNamedPart(makeMesh('hut_bar_window', makeRecessedPanel(1.16 * S, 0.86 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.018 * S), matTimber));
    barFrame.position.set(barX, barWinY, L.cabinCenterZ + L.wallD * 0.5 * taperAtBar + 0.04 * S);
    barFrame.rotation.x = -slopeZ;
    const barGlass = makeMesh('hut_bar_glow', makeRoundedBox(0.94 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    barGlass.position.set(barX, barWinY, L.cabinCenterZ + L.wallD * 0.5 * taperAtBar + 0.06 * S);
    barGlass.rotation.x = -slopeZ;
    const barCounter = markNamedPart(makeMesh('hut_bar_counter', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.11 * S, 0.44 * S, 0.025 * S, 2, 2.5)), matBamboo));
    barCounter.position.set(barX, barWinY - 0.46 * S, L.cabinCenterZ + L.wallD * 0.5 * taperAtBar + 0.20 * S);
    const awning = markNamedPart(makeMesh('hut_bar_awning', makeRoundedBox(1.38 * S, 0.10 * S, 0.66 * S, 0.03 * S, 2, 2.4), matCloth));
    awning.position.set(barX, barWinY + 0.56 * S, L.cabinCenterZ + L.wallD * 0.5 * taperAtBar + 0.30 * S);
    awning.rotation.x = 0.30;
    animGroup.add(barFrame, barGlass, barCounter, awning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`bar_awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [barX + sgn * 0.54 * S, barWinY + 0.22 * S, L.cabinCenterZ + L.wallD * 0.5 * taperAtBar],
            [barX + sgn * 0.54 * S, barWinY + 0.48 * S, L.cabinCenterZ + L.wallD * 0.5 * taperAtBar + 0.52 * S],
            0.032 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
        );
    }

    // Back & Side Shuttered Windows (360-degree Back-3/4 Polish)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.82 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = L.wallBaseY + 1.38 * S;
    for (const [wi, wx, wz, ry, tilt] of [
        [1, 0, L.cabinCenterZ - (L.wallD * 0.5 * taperAtBar + 0.03 * S), Math.PI, -slopeZ],
        [2, L.wallW * 0.5 * taperAtBar + 0.03 * S, L.cabinCenterZ, Math.PI * 0.5, -slopeX],
        [3, -(L.wallW * 0.5 * taperAtBar + 0.03 * S), L.cabinCenterZ, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`hut_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`hut_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`hut_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    // Rear Bamboo Planter Box (Back-3/4 visual anchor)
    const rearBoxZ = L.cabinCenterZ - L.wallD * 0.5 - 0.20 * S;
    const rearPlanter = makeMesh('hut_rear_planter', makeRoundedBox(1.24 * S, 0.30 * S, 0.34 * S, 0.03 * S, 2, 2.5), matTimber);
    rearPlanter.position.set(0, L.deckTopY + 0.15 * S, rearBoxZ);
    const rearFoliage = makeMesh('hut_rear_foliage', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.85, scaleY: 0.72, scaleZ: 0.85, seed: 17 }), matFoliage);
    rearFoliage.position.set(0, L.deckTopY + 0.38 * S, rearBoxZ);
    animGroup.add(rearPlanter, rearFoliage);

    // 5. 512px Civilization Motif Medallion (Maritime Compass on Front Lintel Plaque)
    const plaque = makeMesh('hut_lintel_plaque', makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.28 * S, 0.07 * S], [0.24 * S, 0.09 * S], [0, 0.09 * S]
    ], 16), matTimber);
    plaque.rotation.x = Math.PI * 0.5;
    plaque.position.set(doorX, L.wallBaseY + 1.98 * S, wallFrontZ + 0.04 * S);
    animGroup.add(plaque);

    const compassMat = makeCanvasDecal('mat_hut_compass_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.timber, primaryColor: '#F2C96B', accentColor: pal.trim });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('hut_compass_medallion', plaque, compassMat, [0.44 * S, 0.44 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Coastal Rocks & Lush Vinyl Shrubs (clamped strictly inside sand plinth)
    const rockGeo = makeSmoothBlob(0.26 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15, seed: 31 });
    const bushGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.12, seed: 42 });
    const rock1 = makeMesh('coastal_rock_l', rockGeo, matRock);
    rock1.position.set(L.plinthW * 0.38, L.plinthH + 0.10 * S, deckFrontZ + 0.28 * S);
    const bush1 = makeMesh('tropical_bush_l', bushGeo, matFoliage);
    bush1.position.set(L.plinthW * 0.36, L.plinthH + 0.24 * S, L.cabinCenterZ - L.wallD * 0.25);
    const bush2 = makeMesh('tropical_bush_r', bushGeo, matFoliage);
    bush2.position.set(-L.plinthW * 0.36, L.plinthH + 0.22 * S, deckFrontZ + 0.22 * S);
    animGroup.add(rock1, bush1, bush2);
    rockGeo.dispose(); bushGeo.dispose();

    // 6. Hero Asymmetric Accents (Surfboard, Hanging Tiki Sign & Harbor Lantern)
    if (hasSurfDeckAndSign) {
        // Sculpted Leaning Surfboard on Left Front Corner (clamped inside plinth)
        const surfPts = [
            [0, -0.82 * S], [0.17 * S, -0.64 * S], [0.23 * S, -0.10 * S],
            [0.21 * S, 0.42 * S], [0.11 * S, 0.72 * S], [0, 0.86 * S],
            [-0.11 * S, 0.72 * S], [-0.21 * S, 0.42 * S], [-0.23 * S, -0.10 * S], [-0.17 * S, -0.64 * S]
        ];
        const surfGeo = makeBeveledExtrude(surfPts, 0.065 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.03 * S });
        const surfboard = markNamedPart(makeMesh('hut_surfboard', surfGeo, matSurf));
        surfboard.position.set(-porchPostX - 0.16 * S, L.deckTopY + 0.80 * S, porchPostZ - 0.18 * S);
        surfboard.rotation.set(-0.14, 0.36, -0.10);
        animGroup.add(surfboard);

        const surfStripeMat = makeCanvasDecal('mat_surf_stripe', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(w * 0.42, 0, w * 0.16, h);
            ctx2d.fillStyle = pal.cloth;
            ctx2d.fillRect(0, h * 0.36, w, h * 0.14);
        }, { width: 256, height: 512, roughness: 0.18, metalness: 0.05 });
        mountSurfaceDecal('surfboard_stripe_decal', surfboard, surfStripeMat, [0.34 * S, 1.30 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Hanging Tiki Signboard on Right Porch Column (bridged by twin brass chains)
        const signArmX = porchPostX + 0.38 * S;
        const signArmY = L.wallBaseY + L.wallH - 0.32 * S;
        makeStrutBetween('sign_bracket_arm',
            [porchPostX, signArmY, porchPostZ],
            [signArmX + 0.28 * S, signArmY, porchPostZ],
            0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
        );
        const signBoard = markNamedPart(makeMesh('hut_tiki_signboard', makeRoundedBox(0.62 * S, 0.44 * S, 0.09 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signArmX, signArmY - 0.42 * S, porchPostZ);
        animGroup.add(signBoard);
        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'l' : 'r'}`,
                [signArmX + dx, signArmY, porchPostZ],
                [signArmX + dx, signArmY - 0.20 * S, porchPostZ],
                0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
            );
        }
        const signFaceMat = makeCanvasDecal('mat_tiki_sign_face', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.timber;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#F2C96B';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 78px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TIKI BAR', w * 0.5, h * 0.44, w - 80);
            ctx2d.fillStyle = pal.trim;
            ctx2d.fillRect(64, h * 0.68, w - 128, 22);
        }, { width: 512, height: 384, roughness: 0.42, metalness: 0.08 });
        mountSurfaceDecal('tiki_sign_front_decal', signBoard, signFaceMat, [0.54 * S, 0.36 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Hanging Harbor Lantern on Left Porch Eave
        const lantX = -porchPostX + 0.38 * S;
        const lantTopY = L.wallBaseY + L.wallH - 0.12 * S;
        makeStrutBetween('lantern_chain',
            [lantX, lantTopY + 0.04 * S, porchPostZ],
            [lantX, lantTopY - 0.22 * S, porchPostZ],
            0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
        );
        const lantCap = makeMesh('lantern_cap', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.10 * S, 0.07 * S], [0, 0.09 * S]
        ], 10), matBrass);
        lantCap.position.set(lantX, lantTopY - 0.28 * S, porchPostZ);
        const lantCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.04 * S, 2, 2.4), matGlow, false));
        lantCore.position.set(lantX, lantTopY - 0.38 * S, porchPostZ);
        const lantBase = makeMesh('lantern_base', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.5), matBrass);
        lantBase.position.set(lantX, lantTopY - 0.50 * S, porchPostZ);
        animGroup.add(lantCap, lantCore, lantBase);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.deckTopY, deckFrontZ + 0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, L.roofCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [barX, barWinY - 0.40 * S, L.cabinCenterZ + L.wallD * 0.5 * taperAtBar + 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, deck, wallMesh], { name: 'col_hut_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_hut_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}