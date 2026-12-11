// Asset: wooden_watch_platform | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Grounded vinyl-chibi timber lookout platform with battered piers, X-bracing, ladder, parapet shields, skinned pennant, and optional flared canopy + hanging signal lantern.
export const meta = {
    id: 'wooden_watch_platform',
    name: 'Wooden Watch Platform',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'lookout_deck', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['watchtower', 'platform', 'wooden', 'medieval', 'lookout', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_watch', options: ['oak_watch', 'nordic_pine', 'frontier_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.4, step: 0.2 },
        platformWidth: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.4, step: 0.2 },
        hasCanopyAndBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Watch Canopy', values: { colorway: 'oak_watch', accentColor: '', deckHeight: 2.6, platformWidth: 2.8, hasCanopyAndBeacon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Scout Stand', values: { colorway: 'nordic_pine', accentColor: '', deckHeight: 2.0, platformWidth: 2.4, hasCanopyAndBeacon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Frontier Tower', values: { colorway: 'frontier_cedar', accentColor: '', deckHeight: 3.4, platformWidth: 3.4, hasCanopyAndBeacon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Watch', values: { colorway: 'oak_watch', accentColor: '#FF9E2C', deckHeight: 2.8, platformWidth: 2.8, hasCanopyAndBeacon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Nordic Outpost', values: { colorway: 'nordic_pine', accentColor: '#00E5FF', deckHeight: 3.0, platformWidth: 3.2, hasCanopyAndBeacon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['timber_palisade_gate', 'wooden_signal_brazier', 'medieval_archery_target', 'fortified_guard_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_watch', 'nordic_pine', 'frontier_cedar'], 'oak_watch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 2.0, 3.4, 2.6);
    const platformWidth = clamp(options.platformWidth, 2.4, 3.4, 2.8);
    const hasCanopyAndBeacon = options.hasCanopyAndBeacon !== undefined ? Boolean(options.hasCanopyAndBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckHeight, platformWidth, hasCanopyAndBeacon, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_watch: { timber: '#8D5E38', darkWood: '#5E3B20', plank: '#A9784B', roof: '#46576B', cloth: '#C93B4B', stone: '#78808C', glow: '#FF9E2C' },
        nordic_pine: { timber: '#7E5A3C', darkWood: '#4E3724', plank: '#9F7A56', roof: '#34586A', cloth: '#2F6FD6', stone: '#6E7782', glow: '#FFB84D' },
        frontier_cedar: { timber: '#9B5A36', darkWood: '#64371F', plank: '#B87648', roof: '#7D3C34', cloth: '#3B8C5A', stone: '#837E75', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_watch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckW = platformWidth * S;
    const deckD = platformWidth * S;
    const deckY = deckHeight * S;
    const deckThick = 0.22 * S;
    const deckTopY = deckY + deckThick + 0.068 * S;
    const railH = 0.88 * S;
    const canopyPostH = 2.05 * S;
    const roofBaseY = deckTopY + canopyPostH;

    const L = strictLayout({
        S,
        plinthW: deckW + 1.25 * S,
        plinthD: deckD + 1.25 * S,
        plinthH: 0.24 * S,
        deckW,
        deckD,
        deckY,
        deckThick,
        deckTopY,
        postBotHalf: deckW * 0.42,
        postTopHalf: deckW * 0.37,
        railHalf: deckW * 0.455,
        railH,
        canopyPostH,
        roofBaseY,
        roofW: deckW + 0.82 * S,
        roofD: deckD + 0.82 * S,
        pitchH: 1.28 * S,
        roofThick: 0.14 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.09) * S,
        hasCanopyAndBeacon
    });

    const matTimber = makeMat('mat_watch_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matDarkWood = makeMat('mat_watch_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matPlank = makeMat('mat_watch_plank', 'wood_natural', { color: pal.plank, roughness: 0.70, metalness: 0.02 });
    const matStone = makeMat('mat_watch_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_watch_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_watch_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGrass = makeMat('mat_watch_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matIron = makeMat('mat_watch_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_watch_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_watch_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_watch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_watch_timber) matByName.mat_watch_timber.color.set(p.timber);
        if (matByName.mat_watch_dark_wood) matByName.mat_watch_dark_wood.color.set(p.darkWood);
        if (matByName.mat_watch_plank) matByName.mat_watch_plank.color.set(p.plank);
        if (matByName.mat_watch_roof) matByName.mat_watch_roof.color.set(p.roof);
        if (matByName.mat_watch_cloth) matByName.mat_watch_cloth.color.set(p.cloth);
        if (matByName.mat_watch_stone) matByName.mat_watch_stone.color.set(p.stone);
        if (matByName.mat_watch_beacon_glow) {
            matByName.mat_watch_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_watch_beacon_glow, g, 0.28);
            setNightEmissive(matByName.mat_watch_beacon_glow, g, 1.65);
        }
    });

    // 1. Grounded Plinth, Footing Pads & Corner Foliage
    const plinth = markNamedPart(makeMesh('watch_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const earthPad = makeMesh('watch_earth_pad', makeRoundedBox(L.plinthW - 0.26 * S, 0.06 * S, L.plinthD - 0.26 * S, 0.03 * S, 2, 2.5), matGrass);
    earthPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(earthPad);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.42 * S, 0.05 * S, 2, 2.5, 0.90));
    const collarGeo = makeRoundedBox(0.29 * S, 0.11 * S, 0.29 * S, 0.03 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * L.postBotHalf;
            const fz = sz * L.postBotHalf;
            const footing = makeMesh(`stone_footing_${tag}`, footGeo, matStone);
            footing.position.set(fx, L.plinthH + 0.09 * S, fz);
            animGroup.add(footing);

            makeStrutBetween(
                `timber_pillar_${tag}`,
                [fx, L.plinthH + 0.16 * S, fz],
                [sx * L.postTopHalf, L.deckY + 0.04 * S, sz * L.postTopHalf],
                [0.125 * S, 0.105 * S],
                matDarkWood,
                { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
            );

            const baseCollar = makeMesh(`pillar_collar_bot_${tag}`, collarGeo, matIron);
            baseCollar.position.set(fx * 0.99, L.plinthH + 0.24 * S, fz * 0.99);
            animGroup.add(baseCollar);
        }
    }
    footGeo.dispose();
    collarGeo.dispose();

    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    const rockGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.05 });
    for (const [idx, bx, bz] of [
        [1, L.postBotHalf + 0.30 * S, L.postBotHalf + 0.22 * S],
        [2, -L.postBotHalf - 0.28 * S, -L.postBotHalf - 0.22 * S],
        [3, L.postBotHalf + 0.26 * S, -L.postBotHalf - 0.24 * S]
    ]) {
        const bush = makeMesh(`plinth_bush_${idx}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.13 * S, bz);
        animGroup.add(bush);
    }
    for (const [idx, rx, rz] of [
        [1, -L.postBotHalf - 0.30 * S, L.postBotHalf - 0.10 * S],
        [2, L.postBotHalf - 0.12 * S, -L.postBotHalf - 0.30 * S]
    ]) {
        const rock = makeMesh(`plinth_rock_${idx}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + 0.08 * S, rz);
        animGroup.add(rock);
    }
    bushGeo.dispose();
    rockGeo.dispose();

    // 2. Mid-Level Ledgers & X-Bracing (Offset crossing struts to avoid coplanar Z-fighting)
    const midFrac = 0.48;
    const midY = L.plinthH + 0.16 * S + (L.deckY - (L.plinthH + 0.16 * S)) * midFrac;
    const midHalf = L.postBotHalf + (L.postTopHalf - L.postBotHalf) * midFrac;
    const rBeam = 0.068 * S;
    const rBrace = 0.048 * S;

    const ledgerPairs = [
        ['back', [-midHalf, midY, -midHalf], [midHalf, midY, -midHalf]],
        ['left', [midHalf, midY, -midHalf], [midHalf, midY, midHalf]],
        ['right', [-midHalf, midY, -midHalf], [-midHalf, midY, midHalf]],
        ['front', [-midHalf, midY, midHalf], [midHalf, midY, midHalf]]
    ];
    for (const [sideName, pA, pB] of ledgerPairs) {
        makeStrutBetween(`ledger_beam_${sideName}`, pA, pB, rBeam, matTimber, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
    }

    const botBraceY = L.plinthH + 0.30 * S;
    const topBraceY = L.deckY - 0.10 * S;
    const bHalf = L.postBotHalf * 0.985;
    const tHalf = L.postTopHalf * 1.01;
    const braceBays = [
        ['back', [-bHalf, botBraceY, -bHalf - 0.016 * S], [tHalf, topBraceY, -tHalf - 0.016 * S], [bHalf, botBraceY, -bHalf + 0.016 * S], [-tHalf, topBraceY, -tHalf + 0.016 * S]],
        ['left', [bHalf + 0.016 * S, botBraceY, -bHalf], [tHalf + 0.016 * S, topBraceY, tHalf], [bHalf - 0.016 * S, botBraceY, bHalf], [tHalf - 0.016 * S, topBraceY, -tHalf]],
        ['right', [-bHalf - 0.016 * S, botBraceY, -bHalf], [-tHalf - 0.016 * S, topBraceY, tHalf], [-bHalf + 0.016 * S, botBraceY, bHalf], [-tHalf + 0.016 * S, topBraceY, -tHalf]]
    ];
    for (const [bayName, a1, a2, b1, b2] of braceBays) {
        makeStrutBetween(`x_brace_${bayName}_a`, a1, a2, rBrace, matTimber, { parent: animGroup, embed: 0.035 * S, radialSeg: 6 });
        makeStrutBetween(`x_brace_${bayName}_b`, b1, b2, rBrace, matTimber, { parent: animGroup, embed: 0.035 * S, radialSeg: 6 });
    }

    // 3. Cantilevered Watch Deck, Planks & Corner Corbels
    const deckFrame = markNamedPart(makeMesh('watch_deck_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.045 * S, 2, 2.5)), matDarkWood));
    deckFrame.position.set(0, L.deckY + L.deckThick * 0.5, 0);
    animGroup.add(deckFrame);

    const plankCount = 6;
    const plankSpanZ = L.deckD * 0.90;
    const plankStepZ = plankSpanZ / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.08 * S, 0.072 * S, plankStepZ * 0.86, 0.018 * S, 2, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const pz = -plankSpanZ * 0.5 + plankStepZ * (i + 0.5);
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, matPlank);
        plank.position.set(0, L.deckY + L.deckThick + 0.032 * S, pz);
        plank.rotation.z = (rand() - 0.5) * 0.016;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `deck_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.postTopHalf, L.deckY - 0.50 * S, sz * L.postTopHalf],
                [sx * (L.deckW * 0.44), L.deckY + 0.03 * S, sz * (L.deckD * 0.44)],
                0.055 * S,
                matDarkWood,
                { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
            );
        }
    }

    // 4. Front-Left Timber Access Ladder (Grounded to Plinth)
    const ladderX = -L.deckW * 0.24;
    const ladderHalfW = 0.24 * S;
    const ladderBotZ = L.deckD * 0.5 + 0.42 * S;
    const ladderTopZ = L.deckD * 0.5 + 0.02 * S;
    const ladderBotY = L.plinthH + 0.02 * S;
    const ladderTopY = L.deckTopY + 0.14 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladderX + sgn * ladderHalfW, ladderBotY, ladderBotZ],
            [ladderX + sgn * ladderHalfW, ladderTopY, ladderTopZ],
            0.044 * S,
            matDarkWood,
            { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
        );
    }
    const rungCount = Math.max(5, Math.round(deckHeight * 2.3));
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.7) / (rungCount + 0.4);
        const ry = ladderBotY + (ladderTopY - ladderBotY) * u;
        const rz = ladderBotZ + (ladderTopZ - ladderBotZ) * u;
        makeStrutBetween(
            `ladder_rung_${r + 1}`,
            [ladderX - ladderHalfW, ry, rz],
            [ladderX + ladderHalfW, ry, rz],
            0.028 * S,
            matPlank,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
        );
    }

    // 5. Defensive Parapet, Balusters, Shields & 512px Heraldry Decal
    const railTopY = L.deckTopY + L.railH;
    const railLowY = L.deckTopY + 0.20 * S;
    const balusterGeo = makeRoundedBox(0.085 * S, L.railH - 0.04 * S, 0.085 * S, 0.02 * S, 1, 2.5);
    const fullSideLen = L.railHalf * 2 - 0.14 * S;
    const railSideGeoX = bakeConvexEdgeHighlight(makeRoundedBox(fullSideLen, 0.095 * S, 0.105 * S, 0.02 * S, 1, 2.5));
    const railSideGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.095 * S, fullSideLen, 0.02 * S, 1, 2.5));

    // Back (-Z), Left (+X), Right (-X) continuous rails
    const backRailTop = makeMesh('parapet_rail_top_back', railSideGeoX, matTimber);
    backRailTop.position.set(0, railTopY, -L.railHalf);
    const backRailLow = makeMesh('parapet_rail_low_back', railSideGeoX, matDarkWood);
    backRailLow.position.set(0, railLowY, -L.railHalf);

    const leftRailTop = makeMesh('parapet_rail_top_left', railSideGeoZ, matTimber);
    leftRailTop.position.set(L.railHalf, railTopY, 0);
    const leftRailLow = makeMesh('parapet_rail_low_left', railSideGeoZ, matDarkWood);
    leftRailLow.position.set(L.railHalf, railLowY, 0);

    const rightRailTop = makeMesh('parapet_rail_top_right', railSideGeoZ, matTimber);
    rightRailTop.position.set(-L.railHalf, railTopY, 0);
    const rightRailLow = makeMesh('parapet_rail_low_right', railSideGeoZ, matDarkWood);
    rightRailLow.position.set(-L.railHalf, railLowY, 0);
    animGroup.add(backRailTop, backRailLow, leftRailTop, leftRailLow, rightRailTop, rightRailLow);
    railSideGeoX.dispose();
    railSideGeoZ.dispose();

    // Front (+Z) partial rail leaving clean ladder entry on front-left (-X)
    const frontGapEndX = 0.04 * S;
    const frontSegW = L.railHalf - frontGapEndX - 0.04 * S;
    const frontSegCenterX = frontGapEndX + frontSegW * 0.5;
    const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontSegW, 0.095 * S, 0.105 * S, 0.02 * S, 1, 2.5));
    const frontRailTop = makeMesh('parapet_rail_top_front', frontRailGeo, matTimber);
    frontRailTop.position.set(frontSegCenterX, railTopY, L.railHalf);
    const frontRailLow = makeMesh('parapet_rail_low_front', frontRailGeo, matDarkWood);
    frontRailLow.position.set(frontSegCenterX, railLowY, L.railHalf);
    const frontGatePost = makeMesh('parapet_entry_post', makeRoundedBox(0.13 * S, L.railH + 0.12 * S, 0.13 * S, 0.025 * S, 2, 2.5), matDarkWood);
    frontGatePost.position.set(frontGapEndX, L.deckTopY + (L.railH + 0.12 * S) * 0.5 - 0.02 * S, L.railHalf);
    animGroup.add(frontRailTop, frontRailLow, frontGatePost);
    frontRailGeo.dispose();

    // Vertical balusters physically bridging deck and rails
    for (const frac of [-0.5, 0, 0.5]) {
        const posAlong = frac * (L.railHalf * 1.12);
        const bBack = makeMesh(`baluster_back_${frac}`, balusterGeo, matDarkWood);
        bBack.position.set(posAlong, L.deckTopY + L.railH * 0.5, -L.railHalf);
        const bLeft = makeMesh(`baluster_left_${frac}`, balusterGeo, matDarkWood);
        bLeft.position.set(L.railHalf, L.deckTopY + L.railH * 0.5, posAlong);
        const bRight = makeMesh(`baluster_right_${frac}`, balusterGeo, matDarkWood);
        bRight.position.set(-L.railHalf, L.deckTopY + L.railH * 0.5, posAlong);
        animGroup.add(bBack, bLeft, bRight);
    }
    const bFront = makeMesh('baluster_front_mid', balusterGeo, matDarkWood);
    bFront.position.set(frontSegCenterX, L.deckTopY + L.railH * 0.5, L.railHalf);
    animGroup.add(bFront);
    balusterGeo.dispose();

    // Parapet defensive shield boards + iron straps + front heraldic motif
    const shieldH = 0.62 * S;
    const shieldY = L.deckTopY + 0.50 * S;
    const sideShieldW = L.deckW * 0.68;
    const sideShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideShieldW, shieldH, 0.075 * S, 0.02 * S, 2, 2.5));
    const strapGeo = makeRoundedBox(sideShieldW + 0.03 * S, 0.065 * S, 0.095 * S, 0.012 * S, 1, 2.6);
    for (const [sName, sx, sz, ry] of [
        ['back', 0, -(L.railHalf + 0.068 * S), Math.PI],
        ['left', L.railHalf + 0.068 * S, 0, Math.PI * 0.5],
        ['right', -(L.railHalf + 0.068 * S), 0, -Math.PI * 0.5]
    ]) {
        const sh = makeMesh(`parapet_shield_${sName}`, sideShieldGeo, matPlank);
        sh.position.set(sx, shieldY, sz);
        sh.rotation.y = ry;
        const st = makeMesh(`parapet_strap_${sName}`, strapGeo, matIron);
        st.position.set(sx, shieldY, sz);
        st.rotation.y = ry;
        animGroup.add(sh, st);
    }
    sideShieldGeo.dispose();
    strapGeo.dispose();

    const frontShieldW = frontSegW * 0.90;
    const frontShield = markNamedPart(makeMesh('parapet_shield_front', bakeConvexEdgeHighlight(makeRoundedBox(frontShieldW, shieldH, 0.08 * S, 0.02 * S, 2, 2.5)), matPlank));
    frontShield.position.set(frontSegCenterX, shieldY, L.railHalf + 0.068 * S);
    animGroup.add(frontShield);

    const heraldryMat = makeCanvasDecal('mat_watch_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('watch_front_crest', frontShield, heraldryMat, [0.46 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 6. Storytelling Deck Props (Supply Crate, Banded Barrel, & Skinned Pennant Banner)
    const crateX = L.deckW * 0.24;
    const crateZ = -L.deckD * 0.22;
    const crate = markNamedPart(makeMesh('watch_supply_crate', makeRecessedPanel(0.48 * S, 0.44 * S, 0.48 * S, 0.06 * S, 0.04 * S, 0.015 * S, { upAxis: '+y' }), matTimber));
    crate.position.set(crateX, L.deckTopY + 0.21 * S, crateZ);
    crate.rotation.y = 0.24;
    animGroup.add(crate);

    const rBarrel = 0.19 * S;
    const barrelH = 0.56 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel * 0.84, 0], [rBarrel * 0.94, barrelH * 0.24],
        [rBarrel, barrelH * 0.50], [rBarrel * 0.94, barrelH * 0.76],
        [rBarrel * 0.84, barrelH], [0, barrelH]
    ], 14);
    const barrel = markNamedPart(makeMesh('watch_arrow_barrel', barrelGeo, matDarkWood));
    barrel.position.set(crateX - 0.52 * S, L.deckTopY - 0.01 * S, crateZ - 0.04 * S);
    animGroup.add(barrel);

    const hoopGeo = makeLatheProfile([
        [rBarrel * 0.94, 0], [rBarrel * 1.03, 0], [rBarrel * 1.03, 0.045 * S], [rBarrel * 0.94, 0.045 * S]
    ], 14);
    for (const [hi, hy] of [[1, 0.12 * S], [2, 0.40 * S]]) {
        const hoop = makeMesh(`barrel_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(crateX - 0.52 * S, L.deckTopY + hy, crateZ - 0.04 * S);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const flagPostX = -L.railHalf - 0.12 * S;
    const flagPostZ = -L.railHalf - 0.12 * S;
    const flagPoleH = (hasCanopyAndBeacon ? canopyPostH + L.pitchH * 0.75 : L.railH + 1.55 * S);
    const flagPole = markNamedPart(makeMesh('watch_flagpole', makeRoundedBox(0.08 * S, flagPoleH, 0.08 * S, 0.02 * S, 1, 2.5), matDarkWood));
    flagPole.position.set(flagPostX, L.deckTopY + flagPoleH * 0.5 - 0.02 * S, flagPostZ);
    const flagFinial = makeMesh('watch_flag_finial', makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
    flagFinial.position.set(flagPostX, L.deckTopY + flagPoleH + 0.03 * S, flagPostZ);
    animGroup.add(flagPole, flagFinial);

    const flagGeo = makeSubdividedSheet(0.86 * S, 0.42 * S, 0.028 * S, {
        segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
    });
    flagGeo.translate(0.02 * S, -0.21 * S, 0);
    const flagSkin = bindAutoSkinByAxis('watch_pennant', flagGeo, matCloth, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
    });
    flagSkin.group.position.set(flagPostX + 0.03 * S, L.deckTopY + flagPoleH - 0.24 * S, flagPostZ);

    // 7. Structure Knob Branch: Flared Timber Canopy + Hanging Signal Lantern vs. Open Outpost Newels + Brazier
    if (L.hasCanopyAndBeacon) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.canopyPostH + 0.08 * S, 0.16 * S, 0.03 * S, 2, 2.5, 0.94));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cp = makeMesh(`canopy_post_${tag}`, postGeo, matDarkWood);
                cp.position.set(sx * L.railHalf, L.deckTopY + L.canopyPostH * 0.5, sz * L.railHalf);
                animGroup.add(cp);

                makeStrutBetween(
                    `canopy_knee_x_${tag}`,
                    [sx * L.railHalf, L.roofBaseY - 0.42 * S, sz * L.railHalf],
                    [sx * (L.railHalf - 0.40 * S), L.roofBaseY, sz * L.railHalf],
                    0.042 * S,
                    matTimber,
                    { parent: animGroup, embed: 0.025 * S, radialSeg: 6 }
                );
                makeStrutBetween(
                    `canopy_knee_z_${tag}`,
                    [sx * L.railHalf, L.roofBaseY - 0.42 * S, sz * L.railHalf],
                    [sx * L.railHalf, L.roofBaseY, sz * (L.railHalf - 0.40 * S)],
                    0.042 * S,
                    matTimber,
                    { parent: animGroup, embed: 0.025 * S, radialSeg: 6 }
                );
            }
        }
        postGeo.dispose();

        const roofMesh = markNamedPart(makeMesh('watch_canopy_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('watch_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.20 * S, 0.035 * S, 2, 2.5)), matDarkWood);
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);

        const gHalfD = L.railHalf;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.railHalf, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S });
        for (const sgn of [-1, 1]) {
            const gb = makeMesh(`watch_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlank);
            gb.position.set(sgn * L.railHalf, L.roofBaseY, 0);
            animGroup.add(gb);
        }
        gableGeo.dispose();

        // Asymmetric Hanging Signal Lantern on Front-Right Canopy Post (+X, +Z)
        const lanX = L.railHalf + 0.44 * S;
        const lanZ = L.railHalf + 0.14 * S;
        const armY = L.roofBaseY - 0.16 * S;
        makeStrutBetween('lantern_bracket_arm', [L.railHalf, armY, L.railHalf], [lanX + 0.08 * S, armY, lanZ], 0.03 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween('lantern_bracket_brace', [L.railHalf, armY - 0.34 * S, L.railHalf], [lanX - 0.10 * S, armY, lanZ - 0.03 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween('lantern_chain', [lanX, armY, lanZ], [lanX, armY - 0.24 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });

        const lanCenterY = armY - 0.42 * S;
        const lanCap = makeMesh('lantern_cap', makeRoundedBox(0.26 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, 2.4, 0.65), matIron);
        lanCap.position.set(lanX, lanCenterY + 0.16 * S, lanZ);
        const lanBase = makeMesh('lantern_base', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanCenterY - 0.16 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('lantern_beacon_core', makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.03 * S, 2, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanCenterY, lanZ);
        animGroup.add(lanCap, lanBase, lanCore);
    } else {
        // Open Outpost Corner Newels + Corner Signal Brazier
        const newelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, L.railH + 0.18 * S, 0.17 * S, 0.03 * S, 2, 2.5));
        const capGeo = makeRoundedBox(0.23 * S, 0.07 * S, 0.23 * S, 0.02 * S, 1, 2.5, 0.85);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const nw = makeMesh(`corner_newel_${tag}`, newelGeo, matDarkWood);
                nw.position.set(sx * L.railHalf, L.deckTopY + (L.railH + 0.18 * S) * 0.5 - 0.02 * S, sz * L.railHalf);
                const nc = makeMesh(`corner_newel_cap_${tag}`, capGeo, matBrass);
                nc.position.set(sx * L.railHalf, L.deckTopY + L.railH + 0.17 * S, sz * L.railHalf);
                animGroup.add(nw, nc);
            }
        }
        newelGeo.dispose();
        capGeo.dispose();

        const brazX = L.railHalf;
        const brazZ = L.railHalf;
        const brazBaseY = L.deckTopY + L.railH + 0.20 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.14 * S, 0.08 * S], [0.22 * S, 0.22 * S], [0.18 * S, 0.25 * S], [0, 0.18 * S]
        ], 12);
        const bowl = markNamedPart(makeMesh('watch_signal_brazier', bowlGeo, matIron));
        bowl.position.set(brazX, brazBaseY, brazZ);
        const ember = markNamedPart(makeMesh('brazier_ember_core', makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 0.95, scaleZ: 1.0 }), matGlow, false));
        ember.position.set(brazX, brazBaseY + 0.24 * S, brazZ);
        animGroup.add(bowl, ember);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [ladderX, L.plinthH, ladderBotZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, hasCanopyAndBeacon ? (L.roofBaseY + L.pitchH + 0.16 * S) : (L.deckTopY + 0.02 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [-0.10 * S, L.deckTopY + 0.02 * S, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });

    addAutoCollider(plinth, { name: 'col_watch_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_watch_platform', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}