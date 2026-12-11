// Asset: rts_market_stall | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Chunky vinyl_chibi RTS economy stall with faction awning, recessed counter, hanging guild sign, skinned banner & trade goods.

export const meta = {
    id: 'rts_market_stall',
    name: 'RTS Market Stall',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'trade_post'],
    sceneTags: ['rts', 'market', 'stall', 'trade', 'building', 'economy', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_guild', options: ['azure_guild', 'crimson_caravan', 'emerald_alliance'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        awningStyle: { type: 'select', group: 'structure', default: 'striped_canopy', options: ['striped_canopy', 'double_eave'] },
        hasTradeGoodsAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Azure Guild Market',
            values: { colorway: 'azure_guild', accentColor: '', stallWidth: 4.2, awningStyle: 'striped_canopy', hasTradeGoodsAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Booth',
            values: { colorway: 'azure_guild', accentColor: '', stallWidth: 3.6, awningStyle: 'striped_canopy', hasTradeGoodsAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Caravan Bazaar',
            values: { colorway: 'crimson_caravan', accentColor: '', stallWidth: 4.8, awningStyle: 'double_eave', hasTradeGoodsAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Night Market',
            values: { colorway: 'emerald_alliance', accentColor: '#FF9E2C', stallWidth: 4.2, awningStyle: 'double_eave', hasTradeGoodsAndBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Double-Eave Trade Post',
            values: { colorway: 'crimson_caravan', accentColor: '#FFBE42', stallWidth: 4.5, awningStyle: 'double_eave', hasTradeGoodsAndBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_barracks', 'rts_supply_depot', 'rts_resource_cart', 'rts_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_guild', 'crimson_caravan', 'emerald_alliance'], 'azure_guild');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallWidth = clamp(options.stallWidth, 3.6, 4.8, 4.2);
    const awningStyle = pick(options.awningStyle, ['striped_canopy', 'double_eave'], 'striped_canopy');
    const hasTradeGoodsAndBanner = options.hasTradeGoodsAndBanner !== undefined ? Boolean(options.hasTradeGoodsAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallWidth, awningStyle, hasTradeGoodsAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_guild: { cloth: '#2F6FD6', cream: '#F5ECDC', timber: '#6E4726', plank: '#9C6B3F', stone: '#7A828E', plaster: '#EFE5D4', glow: '#FF9E2C' },
        crimson_caravan: { cloth: '#C93B4B', cream: '#FFF4E0', timber: '#5E3820', plank: '#966238', stone: '#737882', plaster: '#F2E7D8', glow: '#FFAA33' },
        emerald_alliance: { cloth: '#3B8C5A', cream: '#F2ECD8', timber: '#634324', plank: '#8F633B', stone: '#6E7A76', plaster: '#EBE6D8', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_guild;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.96, 0.94);
    const roofSagVal = clamp(roleProfile.roofSag, 0.08, 0.14, 0.11);

    const L = strictLayout({
        S,
        plinthW: (stallWidth + 1.25) * S,
        plinthH: 0.24 * S,
        plinthD: 4.30 * S,
        deckW: (stallWidth + 0.34) * S,
        deckH: 0.12 * S,
        deckD: 3.16 * S,
        stallW: stallWidth * S,
        stallD: 2.74 * S,
        wallH: 2.18 * S,
        wallTaper,
        backWallD: 0.72 * S,
        postSize: 0.20 * S,
        counterH: 0.92 * S,
        counterD: 0.62 * S,
        roofW: (stallWidth + 0.92) * S,
        roofD: 3.74 * S,
        pitchH: (awningStyle === 'double_eave' ? 1.22 : 1.38) * S,
        roofThick: 0.15 * S,
        roofSag: roofSagVal * S
    });

    const matStone = makeMat('mat_market_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matTimber = makeMat('mat_market_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matPlank = makeMat('mat_market_plank', 'wood_natural', { color: pal.plank, roughness: 0.70, metalness: 0.02 });
    const matPlaster = makeMat('mat_market_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matClothPrimary = makeMat('mat_market_cloth_primary', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matClothCream = makeMat('mat_market_cloth_cream', 'secondary_trim', { color: pal.cream, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_market_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_market_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matSack = makeMat('mat_market_sack', 'secondary_trim', { color: '#C9A878', roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matSpiceGold = makeMat('mat_market_spice_gold', 'primary_surface', { color: '#E8A838', roughness: 0.84, metalness: 0.02 });
    const matSpiceRed = makeMat('mat_market_spice_red', 'cloth_accent', { color: '#C84232', roughness: 0.84, metalness: 0.02 });
    const matSpiceHerb = makeMat('mat_market_spice_herb', 'primary_surface', { color: '#4A8C46', roughness: 0.86, metalness: 0.02 });
    const matLanternGlow = makeMat('mat_market_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_guild;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_market_cloth_primary) matByName.mat_market_cloth_primary.color.set(p.cloth);
        if (matByName.mat_market_cloth_cream) matByName.mat_market_cloth_cream.color.set(p.cream);
        if (matByName.mat_market_timber) matByName.mat_market_timber.color.set(p.timber);
        if (matByName.mat_market_plank) matByName.mat_market_plank.color.set(p.plank);
        if (matByName.mat_market_plaster) matByName.mat_market_plaster.color.set(p.plaster);
        if (matByName.mat_market_lantern_glow) {
            matByName.mat_market_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_market_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_market_lantern_glow, g, 1.50);
        }
    });

    // 1. Cobblestone plinth & stepped timber deck
    const plinth = markNamedPart(makeMesh('market_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckBaseY = L.plinthH - 0.02 * S;
    const deckTopY = deckBaseY + L.deckH;
    const deckMesh = markNamedPart(makeMesh('market_timber_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5)), matPlank));
    deckMesh.position.set(0, deckBaseY + L.deckH * 0.5, -0.08 * S);
    animGroup.add(deckMesh);

    // Front stone entry step clamped inside plinth
    const frontStep = makeMesh('market_front_step', makeRoundedBox(1.65 * S, 0.11 * S, 0.44 * S, 0.03 * S, 2, 2.45), matStone);
    frontStep.position.set(0, deckBaseY + 0.055 * S, L.deckD * 0.5 + 0.12 * S);
    animGroup.add(frontStep);

    // 2. Rear storage wall, stone dado, interior shelf & rear shuttered window (back_34 detail)
    const postHalfX = L.stallW * 0.5 - L.postSize * 0.5;
    const postHalfZ = L.stallD * 0.5 - L.postSize * 0.5;
    const backWallW = L.stallW - L.postSize * 1.4;
    const backWallZ = -postHalfZ + L.backWallD * 0.5 - 0.06 * S;

    const backWall = markNamedPart(makeMesh('market_back_wall', makeRoundedBox(backWallW, L.wallH, L.backWallD, 0.05 * S, 2, 2.45, L.wallTaper), matPlaster));
    backWall.position.set(0, deckTopY + L.wallH * 0.5 - 0.02 * S, backWallZ);
    animGroup.add(backWall);

    const stoneDado = makeMesh('market_stone_dado', makeRoundedBox(backWallW + 0.08 * S, 0.50 * S, L.backWallD + 0.08 * S, 0.04 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, deckTopY + 0.24 * S, backWallZ);
    animGroup.add(stoneDado);

    const rearShelf = makeMesh('market_rear_shelf', bakeConvexEdgeHighlight(makeRoundedBox(backWallW - 0.24 * S, 0.08 * S, 0.34 * S, 0.02 * S, 1, 2.5)), matPlank);
    rearShelf.position.set(0, deckTopY + 1.12 * S, backWallZ + L.backWallD * 0.5 + 0.12 * S);
    animGroup.add(rearShelf);

    // Rear recessed loading shutter on -Z face (offset proud of tapered rear wall)
    const shutterY = deckTopY + 1.24 * S;
    const rearTaper = 1 - (1 - L.wallTaper) * ((shutterY - deckTopY) / L.wallH);
    const rearWallFaceZ = backWallZ - L.backWallD * 0.5 * rearTaper;
    const rearShutter = markNamedPart(makeMesh('rear_storage_shutter', makeRecessedPanel(1.16 * S, 0.84 * S, 0.16 * S, 0.09 * S, 0.08 * S, 0.018 * S, { face: '-z' }), matTimber));
    rearShutter.position.set(0, shutterY, rearWallFaceZ - 0.05 * S);
    animGroup.add(rearShutter);

    const rearShutterBar = makeMesh('rear_shutter_bar', makeRoundedBox(0.92 * S, 0.07 * S, 0.05 * S, 0.012 * S, 1, 2.5), matIron);
    rearShutterBar.position.set(0, shutterY, rearWallFaceZ - 0.13 * S);
    animGroup.add(rearShutterBar);

    // 3. Four heavy timber posts, stone footings, knee braces & eave beams
    const roofBaseY = deckTopY + L.wallH - 0.06 * S;
    const postH = roofBaseY - deckTopY + 0.08 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, postH, L.postSize, 0.03 * S, 1, 2.55));
    const footGeo = makeRoundedBox(L.postSize + 0.08 * S, 0.18 * S, L.postSize + 0.08 * S, 0.03 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postHalfX;
            const pz = sz * postHalfZ;
            const post = markNamedPart(makeMesh(`stall_post_${tag}`, postGeo, matTimber));
            post.position.set(px, deckTopY + postH * 0.5 - 0.02 * S, pz);
            animGroup.add(post);

            const foot = makeMesh(`post_footing_${tag}`, footGeo, matStone);
            foot.position.set(px, deckTopY + 0.07 * S, pz);
            animGroup.add(foot);

            makeStrutBetween(
                `post_brace_${tag}`,
                [px, roofBaseY - 0.56 * S, pz],
                [px - sx * 0.48 * S, roofBaseY - 0.08 * S, pz],
                0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }
    postGeo.dispose();
    footGeo.dispose();

    const eaveFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.16 * S, 0.16 * S, 0.16 * S, 0.028 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`eave_beam_${sz > 0 ? 'f' : 'b'}`, eaveFBGeo, matTimber);
        beam.position.set(0, roofBaseY - 0.08 * S, sz * postHalfZ);
        animGroup.add(beam);
    }
    eaveFBGeo.dispose();

    const eaveLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.stallD - L.postSize * 1.1, 0.024 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const beam = makeMesh(`eave_beam_${sx > 0 ? 'l' : 'r'}`, eaveLRGeo, matTimber);
        beam.position.set(sx * postHalfX, roofBaseY - 0.14 * S, 0);
        animGroup.add(beam);
    }
    eaveLRGeo.dispose();

    // 4. Front recessed merchant counter & thick oak slab
    const counterW = L.stallW - L.postSize * 1.8;
    const counterZ = postHalfZ - 0.16 * S;
    const counterTopY = deckTopY + L.counterH + 0.04 * S;

    const counterBody = markNamedPart(makeMesh('market_counter_body', makeRecessedPanel(counterW, L.counterH, L.counterD, 0.09 * S, 0.10 * S, 0.02 * S, { face: '+z' }), matTimber));
    counterBody.position.set(0, deckTopY + L.counterH * 0.5 - 0.02 * S, counterZ);
    animGroup.add(counterBody);

    const counterTop = markNamedPart(makeMesh('market_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(counterW + 0.16 * S, 0.10 * S, L.counterD + 0.14 * S, 0.025 * S, 2, 2.5)), matPlank));
    counterTop.position.set(0, counterTopY, counterZ + 0.02 * S);
    animGroup.add(counterTop);

    const bracketGeo = makeRoundedBox(0.08 * S, 0.12 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const br = makeMesh(`counter_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
        br.position.set(sx * (counterW * 0.5 + 0.05 * S), counterTopY, counterZ + L.counterD * 0.5 + 0.04 * S);
        animGroup.add(br);
    }
    bracketGeo.dispose();

    // 512px Guild Crest Decal mounted cleanly inside counter front recess
    const guildCrestMat = makeCanvasDecal('mat_market_guild_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E8B84B', accentColor: pal.cloth });
        ctx2d.fillStyle = '#FFF4D2';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TRADE', w * 0.5, h * 0.86, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('market_counter_crest', counterBody, guildCrestMat, [0.46 * S, 0.46 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Flared Canopy Roof, Gables, Stripes / Double-Eave Clerestory & Valances
    const roofMesh = markNamedPart(makeMesh('market_canopy_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matClothCream));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('market_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.22 * S, 0.038 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    // Gable infill triangles matching evalFlaredRoofY(..., 'x') + 0.03m embed (zero eaves gaps)
    const gHalfD = L.stallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(postHalfX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`market_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
        gable.position.set(sgn * postHalfX, roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Front & back scalloped awning valances
    const valanceGeo = makeRoundedBox(L.roofW - 0.12 * S, 0.22 * S, 0.06 * S, 0.02 * S, 2, 2.4);
    const eaveY = evalFlaredRoofY(0, L.roofD * 0.48, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
    for (const sz of [-1, 1]) {
        const val = makeMesh(`canopy_valance_${sz > 0 ? 'f' : 'b'}`, valanceGeo, matClothPrimary);
        val.position.set(0, roofBaseY + eaveY - 0.08 * S, sz * (L.roofD * 0.47));
        animGroup.add(val);
    }
    valanceGeo.dispose();

    let roofTopMountY = roofBaseY + L.pitchH + 0.18 * S;

    if (awningStyle === 'striped_canopy') {
        // Bold faction-colored cloth stripes proud of roof surface (strong RTS top-down readability)
        const stripeW = L.roofW * 0.115;
        const sHalfD = L.roofD * 0.485;
        const stripePts = [];
        for (let k = 0; k <= 10; k++) {
            const gz = -sHalfD + (k / 10) * sHalfD * 2;
            const gy = evalFlaredRoofY(0, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
            stripePts.push([gz, gy + L.roofThick + 0.032 * S]);
        }
        for (let k = 10; k >= 0; k--) {
            const gz = -sHalfD + (k / 10) * sHalfD * 2;
            const gy = evalFlaredRoofY(0, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
            stripePts.push([gz, gy - 0.015 * S]);
        }
        const stripeGeo = makeBeveledExtrude(stripePts, stripeW, 0.014 * S, { axis: 'x', cornerRadius: 0.012 * S });
        for (const [idx, frac] of [-0.38, -0.19, 0, 0.19, 0.38].entries()) {
            const st = makeMesh(`canopy_stripe_${idx + 1}`, stripeGeo, matClothPrimary);
            st.position.set(frac * L.roofW, roofBaseY, 0);
            animGroup.add(st);
        }
        stripeGeo.dispose();
    } else {
        // Double-eave upper clerestory lantern cupola
        const upperW = L.roofW * 0.56;
        const upperD = L.roofD * 0.44;
        const clerestoryH = 0.44 * S;
        const clerestoryY = roofBaseY + L.pitchH - 0.04 * S;

        const clerestory = markNamedPart(makeMesh('canopy_clerestory_box', makeRoundedBox(upperW - 0.32 * S, clerestoryH, upperD - 0.30 * S, 0.03 * S, 2, 2.5), matTimber));
        clerestory.position.set(0, clerestoryY + clerestoryH * 0.5, 0);
        animGroup.add(clerestory);

        const trimGeo = makeRoundedBox(upperW - 0.24 * S, 0.14 * S, 0.06 * S, 0.015 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const trim = makeMesh(`clerestory_trim_${sz > 0 ? 'f' : 'b'}`, trimGeo, matBrass);
            trim.position.set(0, clerestoryY + clerestoryH * 0.52, sz * ((upperD - 0.30 * S) * 0.5 + 0.02 * S));
            animGroup.add(trim);
        }
        trimGeo.dispose();

        const upperPitchH = 0.62 * S;
        const upperRoofBaseY = clerestoryY + clerestoryH - 0.05 * S;
        const upperRoof = markNamedPart(makeMesh('canopy_upper_roof', makeFlaredRoof(upperW, upperPitchH, upperD, 0.12 * S, 0.06 * S, { ridgeAxis: 'x' }), matClothPrimary));
        upperRoof.position.set(0, upperRoofBaseY, 0);
        animGroup.add(upperRoof);

        const upperRidge = makeMesh('canopy_upper_ridge', bakeConvexEdgeHighlight(makeRoundedBox(upperW + 0.12 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5)), matBrass);
        upperRidge.position.set(0, upperRoofBaseY + upperPitchH + 0.05 * S, 0);
        animGroup.add(upperRidge);

        roofTopMountY = upperRoofBaseY + upperPitchH + 0.16 * S;
    }

    // 6. Twin Hanging Eave Lanterns (localized night glow <= 10%)
    const rLantern = 0.11 * S;
    const lanternCapGeo = makeLatheProfile([[0, 0], [rLantern * 1.15, 0], [rLantern * 0.65, 0.08 * S], [0, 0.11 * S]], 10);
    const lanternGlassGeo = makeLatheProfile([[0, 0], [rLantern * 0.78, 0.01 * S], [rLantern * 0.92, 0.12 * S], [rLantern * 0.78, 0.22 * S], [0, 0.23 * S]], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * (postHalfX - 0.34 * S);
        const lz = postHalfZ + 0.24 * S;
        const hookTopY = roofBaseY - 0.06 * S;
        const lanTopY = hookTopY - 0.28 * S;

        makeStrutBetween(`market_lantern_hook_${tag}`, [lx, hookTopY, postHalfZ], [lx, hookTopY, lz], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`market_lantern_chain_${tag}`, [lx, hookTopY, lz], [lx, lanTopY + 0.08 * S, lz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const cap = makeMesh(`market_lantern_cap_${tag}`, lanternCapGeo, matBrass);
        cap.position.set(lx, lanTopY, lz);
        const glass = markNamedPart(makeMesh(`market_lantern_glass_${tag}`, lanternGlassGeo, matLanternGlow, false));
        glass.position.set(lx, lanTopY - 0.22 * S, lz);
        animGroup.add(cap, glass);
    }
    lanternCapGeo.dispose();
    lanternGlassGeo.dispose();

    // 7. Hero Asymmetric Accents, Trade Goods & Skinned Faction Banner (structure knob)
    if (hasTradeGoodsAndBanner) {
        const plinthHalfW = L.plinthW * 0.5;
        const plinthHalfD = L.plinthD * 0.5;

        // 7a. Asymmetric Hanging Guild Sign on Front-Left Post (+X)
        const signArmX = postHalfX + 0.04 * S;
        const signArmY = roofBaseY - 0.36 * S;
        const signZ = postHalfZ + 0.02 * S;
        const signMidX = signArmX + 0.42 * S;

        makeStrutBetween('sign_bracket_arm', [postHalfX, signArmY, signZ], [signArmX + 0.78 * S, signArmY, signZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('market_sign_board', makeRoundedBox(0.60 * S, 0.46 * S, 0.09 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signMidX, signArmY - 0.40 * S, signZ);
        animGroup.add(signBoard);

        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'outer' : 'inner'}`, [signMidX + dx, signArmY, signZ], [signMidX + dx, signArmY - 0.18 * S, signZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.016 * S });
        }

        const coinSignMat = makeCanvasDecal('mat_market_coin_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.timber;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E8B84B';
            ctx2d.lineWidth = 24;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
            ctx2d.fillStyle = '#E8B84B';
            ctx2d.fill();
            ctx2d.fillStyle = pal.timber;
            ctx2d.font = 'bold 150px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('G', w * 0.5, h * 0.52, w * 0.44);
        }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
        mountSurfaceDecal('market_sign_face_f', signBoard, coinSignMat, [0.46 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('market_sign_face_b', signBoard, coinSignMat, [0.46 * S, 0.36 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

        // 7b. Asymmetric Faction Banner Pole + Skinned Cloth Flag on Right-Rear Plinth Corner (-X, -Z)
        const rPole = 0.048 * S;
        const poleX = Math.max(-(plinthHalfW - 0.28 * S), -(postHalfX + 0.36 * S));
        const poleZ = Math.max(-(plinthHalfD - 0.32 * S), -postHalfZ + 0.14 * S);
        const poleH = (roofTopMountY - L.plinthH) + 0.85 * S;

        const bannerPole = markNamedPart(makeMesh('faction_banner_pole', makeLatheProfile([[0, 0], [rPole * 1.45, 0], [rPole * 1.1, 0.18 * S], [rPole * 0.85, poleH], [0, poleH]], 10), matTimber));
        bannerPole.position.set(poleX, L.plinthH - 0.02 * S, poleZ);
        animGroup.add(bannerPole);

        const poleFinial = makeMesh('faction_banner_finial', makeLatheProfile([[0, 0], [0.09 * S, 0.06 * S], [0.05 * S, 0.16 * S], [0, 0.24 * S]], 10), matBrass);
        poleFinial.position.set(poleX, L.plinthH + poleH - 0.04 * S, poleZ);
        animGroup.add(poleFinial);

        const bannerTopY = L.plinthH + poleH - 0.16 * S;
        makeStrutBetween('faction_banner_crossbar', [poleX - 0.36 * S, bannerTopY, poleZ + 0.06 * S], [poleX + 0.36 * S, bannerTopY, poleZ + 0.06 * S], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const flagGeo = makeSubdividedSheet(0.58 * S, 1.24 * S, 0.028 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('faction_banner_cloth', flagGeo, matClothPrimary, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(poleX, bannerTopY - 0.02 * S, poleZ + 0.06 * S);

        // 7c. Brass Merchant Balance Scale on Counter Top
        const scaleX = -counterW * 0.26;
        const scaleZ = counterZ + 0.02 * S;
        const scaleBaseY = counterTopY + 0.04 * S;
        const scaleBase = markNamedPart(makeMesh('trade_scale_base', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.08 * S, 0.05 * S], [0.024 * S, 0.09 * S], [0.020 * S, 0.34 * S], [0, 0.37 * S]], 10), matBrass));
        scaleBase.position.set(scaleX, scaleBaseY, scaleZ);
        animGroup.add(scaleBase);

        const scaleBeam = makeMesh('trade_scale_beam', makeRoundedBox(0.38 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.5), matBrass);
        scaleBeam.position.set(scaleX, scaleBaseY + 0.31 * S, scaleZ);
        scaleBeam.rotation.z = 0.07;
        animGroup.add(scaleBeam);

        const rPan = 0.075 * S;
        const panGeo = makeLatheProfile([[0, 0], [rPan * 0.65, 0.008 * S], [rPan, 0.032 * S], [rPan * 0.88, 0.036 * S], [0, 0.012 * S]], 10);
        for (const sx of [-1, 1]) {
            const px = scaleX + sx * 0.16 * S;
            const py = scaleBaseY + 0.15 * S + sx * 0.012 * S;
            makeStrutBetween(`trade_scale_rod_${sx > 0 ? 'l' : 'r'}`, [px, scaleBaseY + 0.31 * S + sx * 0.012 * S, scaleZ], [px, py + 0.02 * S, scaleZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.01 * S });
            const pan = makeMesh(`trade_scale_pan_${sx > 0 ? 'l' : 'r'}`, panGeo, matBrass);
            pan.position.set(px, py, scaleZ);
            animGroup.add(pan);
        }
        panGeo.dispose();

        // 7d. Colorful Spice Bowls on Counter Top
        const rBowl = 0.13 * S;
        const bowlGeo = makeLatheProfile([[0, 0], [rBowl * 0.68, 0], [rBowl, 0.08 * S], [rBowl * 0.88, 0.10 * S], [rBowl * 0.72, 0.03 * S], [0, 0.02 * S]], 10);
        const spiceMoundGeo = makeSmoothBlob(rBowl * 0.76, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0 });
        for (const [bi, bxOff, matSpice] of [
            [1, 0.08 * S, matSpiceGold],
            [2, 0.38 * S, matSpiceRed],
            [3, 0.68 * S, matSpiceHerb]
        ]) {
            const bx = bxOff;
            const bz = counterZ + (bi === 2 ? -0.06 : 0.06) * S;
            const bowl = makeMesh(`spice_bowl_${bi}`, bowlGeo, matPlank);
            bowl.position.set(bx, counterTopY + 0.04 * S, bz);
            const mound = makeMesh(`spice_mound_${bi}`, spiceMoundGeo, matSpice);
            mound.position.set(bx, counterTopY + 0.11 * S, bz);
            animGroup.add(bowl, mound);
        }
        bowlGeo.dispose();
        spiceMoundGeo.dispose();

        // 7e. Stacked Trade Crates on Front-Right Plinth (clamped inside plinth)
        const crateW = 0.56 * S;
        const crateX = Math.max(-(plinthHalfW - crateW * 0.5 - 0.10 * S), -(postHalfX + 0.24 * S));
        const crateZ = Math.min(plinthHalfD - crateW * 0.5 - 0.12 * S, postHalfZ + 0.16 * S);
        const crateGeo = makeRecessedPanel(crateW, crateW, crateW, 0.065 * S, 0.04 * S, 0.015 * S, { face: '+z' });

        const crate1 = markNamedPart(makeMesh('trade_crate_1', crateGeo, matPlank));
        crate1.position.set(crateX, L.plinthH + crateW * 0.5 - 0.02 * S, crateZ);
        crate1.rotation.y = 0.14 + (rand() - 0.5) * 0.08;
        animGroup.add(crate1);

        const crate2 = makeMesh('trade_crate_2', makeRoundedBox(crateW * 0.76, crateW * 0.72, crateW * 0.76, 0.025 * S, 1, 2.5), matTimber);
        crate2.position.set(crateX + 0.03 * S, L.plinthH + crateW + crateW * 0.34 - 0.03 * S, crateZ - 0.02 * S);
        crate2.rotation.y = -0.22;
        animGroup.add(crate2);
        crateGeo.dispose();

        // 7f. Cooped Oak Barrel + Iron Hoops on Front-Left Plinth (clamped inside plinth)
        const rBarrel = 0.26 * S;
        const barrelH = 0.68 * S;
        const barrelX = Math.min(plinthHalfW - rBarrel - 0.12 * S, postHalfX + 0.24 * S);
        const barrelZ = Math.min(plinthHalfD - rBarrel - 0.14 * S, postHalfZ + 0.12 * S);
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel, barrelH * 0.35],
            [rBarrel, barrelH * 0.65], [rBarrel * 0.84, barrelH], [0, barrelH]
        ], 12);
        const barrelMesh = markNamedPart(makeMesh('trade_barrel_1', barrelGeo, matTimber));
        barrelMesh.position.set(barrelX, L.plinthH - 0.02 * S, barrelZ);
        animGroup.add(barrelMesh);

        const hoopGeo = makeLatheProfile([[rBarrel * 0.94, 0], [rBarrel * 1.03, 0], [rBarrel * 1.03, 0.045 * S], [rBarrel * 0.94, 0.045 * S]], 12);
        for (const [hi, hy] of [[1, 0.14 * S], [2, barrelH - 0.18 * S]]) {
            const hoop = makeMesh(`barrel_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(barrelX, L.plinthH + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // 7g. Plump Grain Sacks & Rear Supply Crate
        const sackGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.08, scaleY: 1.24, scaleZ: 0.96 });
        const sackNeckGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.11 * S, 0.08 * S], [0, 0.09 * S]], 8);
        for (const [si, sx, sz, tiltZ] of [
            [1, barrelX - 0.38 * S, barrelZ + 0.24 * S, 0.12],
            [2, crateX + 0.44 * S, crateZ + 0.22 * S, -0.10]
        ]) {
            const clampedX = clamp(sx, -(plinthHalfW - 0.28 * S), plinthHalfW - 0.28 * S, sx);
            const clampedZ = clamp(sz, -(plinthHalfD - 0.28 * S), plinthHalfD - 0.28 * S, sz);
            const sack = makeMesh(`grain_sack_${si}`, sackGeo, matSack);
            sack.position.set(clampedX, L.plinthH + 0.22 * S, clampedZ);
            sack.rotation.z = tiltZ;
            const neck = makeMesh(`grain_sack_neck_${si}`, sackNeckGeo, matSack);
            neck.position.set(clampedX - Math.sin(tiltZ) * 0.25 * S, L.plinthH + 0.46 * S, clampedZ);
            neck.rotation.z = tiltZ;
            animGroup.add(sack, neck);
        }
        sackGeo.dispose();
        sackNeckGeo.dispose();

        const rearCrate = makeMesh('rear_supply_crate', makeRoundedBox(0.66 * S, 0.52 * S, 0.46 * S, 0.025 * S, 1, 2.5), matPlank);
        rearCrate.position.set(0.86 * S, L.plinthH + 0.24 * S, Math.max(-(plinthHalfD - 0.32 * S), -postHalfZ - 0.34 * S));
        rearCrate.rotation.y = -0.08;
        animGroup.add(rearCrate);
    }

    // 8. Standard Sockets (Building Bounded-Autonomy Protocol) & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.deckD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, counterTopY + 0.05 * S, counterZ + 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('wall_mount', animGroup, [postHalfX + L.postSize * 0.5, roofBaseY - 0.68 * S, postHalfZ], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, deckMesh, backWall, counterBody], { name: 'col_market_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, ridgeBeam], { name: 'col_market_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });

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