// Asset: timber_lookout_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Miniature diorama timber lookout tower with battered X-braced stilts, lookout deck, watchbox, and signal banner.

export const meta = {
    id: 'timber_lookout_tower',
    name: 'Timber Lookout Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'tower', 'lookout', 'watchtower', 'timber', 'medieval', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_slate', options: ['cedar_slate', 'pine_moss', 'oak_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.6, min: 4.4, max: 6.8, step: 0.6 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_hip', options: ['flared_hip', 'open_crenelated'] },
        hasSignalBannerAndGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cedar Watchtower', values: { colorway: 'cedar_slate', accentColor: '', towerHeight: 5.6, roofStyle: 'flared_hip', hasSignalBannerAndGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Post', values: { colorway: 'cedar_slate', accentColor: '', towerHeight: 4.4, roofStyle: 'flared_hip', hasSignalBannerAndGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Highland Keep Tower', values: { colorway: 'oak_crimson', accentColor: '', towerHeight: 6.8, roofStyle: 'flared_hip', hasSignalBannerAndGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Beacon Watch Night', values: { colorway: 'pine_moss', accentColor: '#FF9E2C', towerHeight: 6.2, roofStyle: 'flared_hip', hasSignalBannerAndGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Parapet Tower', values: { colorway: 'oak_crimson', accentColor: '#FF9E2C', towerHeight: 5.0, roofStyle: 'open_crenelated', hasSignalBannerAndGear: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'timber_palisade_gate', 'ranger_campfire_station', 'wooden_signal_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeBonePivot, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_slate', 'pine_moss', 'oak_crimson'], 'cedar_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 6.8, 5.6);
    const roofStyle = pick(options.roofStyle, ['flared_hip', 'open_crenelated'], 'flared_hip');
    const hasSignalBannerAndGear = options.hasSignalBannerAndGear !== undefined ? Boolean(options.hasSignalBannerAndGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasSignalBannerAndGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_slate: { timber: '#6E4726', plank: '#9C6B3F', stone: '#767E8A', roof: '#3E5268', banner: '#C93B4B', grass: '#56A846', glow: '#FF9E2C' },
        pine_moss: { timber: '#573B24', plank: '#8A633C', stone: '#68736E', roof: '#2E6244', banner: '#2F6FD6', grass: '#4C9A42', glow: '#FFBE42' },
        oak_crimson: { timber: '#5E3820', plank: '#A47144', stone: '#7D7975', roof: '#8A333B', banner: '#D4A24C', grass: '#619C44', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stiltRatio = 0.56;
    const L = strictLayout({
        S,
        plinthW: 3.7 * S, plinthH: 0.24 * S, plinthD: 3.9 * S,
        curbW: 3.32 * S, curbH: 0.14 * S, curbD: 3.52 * S,
        footingW: 0.56 * S, footingH: 0.34 * S,
        botHalfX: 1.18 * S, botHalfZ: 1.18 * S,
        topHalfX: 0.96 * S, topHalfZ: 0.96 * S,
        stiltH: towerHeight * stiltRatio * S,
        deckW: 2.86 * S, deckH: 0.22 * S, deckD: 2.86 * S,
        railH: 0.88 * S,
        cabinW: 1.92 * S, cabinH: 1.66 * S, cabinD: 1.72 * S, cabinZ: -0.22 * S,
        roofW: 3.36 * S, roofD: 3.36 * S, pitchH: 1.24 * S, roofThick: 0.14 * S, roofSag: (roleProfile.roofSag || 0.10) * S,
        rPostBot: 0.145 * S, rPostTop: 0.118 * S, rBrace: 0.068 * S, rBeam: 0.095 * S,
        wallTaper: roleProfile.wallTaper || 0.94
    });

    const matTimber = makeMat('mat_tower_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02 });
    const matPlank = makeMat('mat_tower_plank', 'wood_natural', { color: pal.plank, roughness: 0.70, metalness: 0.02 });
    const matStone = makeMat('mat_tower_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: '#383F48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', { color: pal.grass, roughness: 0.85, metalness: 0.02 });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_plank) matByName.mat_tower_plank.color.set(p.plank);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_grass) matByName.mat_tower_grass.color.set(p.grass);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.20);
            setNightEmissive(matByName.mat_tower_glow, g, 1.50);
        }
    });

    // 1. Stepped Stone Diorama Plinth & Corner Pier Footings
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curbY = L.plinthH - 0.015 * S;
    const plinthCurb = makeMesh('tower_plinth_curb', makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.05 * S, 2, 2.45), matStone);
    plinthCurb.position.set(0, curbY + L.curbH * 0.5, -0.06 * S);
    animGroup.add(plinthCurb);

    const baseTopY = curbY + L.curbH - 0.015 * S;
    const deckBotY = baseTopY + L.stiltH;
    const deckTopY = deckBotY + L.deckH;
    const midY = baseTopY + L.stiltH * 0.48;
    const midHalfX = L.botHalfX + (L.topHalfX - L.botHalfX) * 0.48;
    const midHalfZ = L.botHalfZ + (L.topHalfZ - L.botHalfZ) * 0.48;

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW, L.footingH, L.footingW, 0.04 * S, 2, 2.5, 0.86));
    const ironCollarGeo = makeRoundedBox(0.32 * S, 0.10 * S, 0.32 * S, 0.02 * S, 1, 2.6);
    const shaftGroup = [];

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`stone_footing_${tag}`, footingGeo, matStone);
            foot.position.set(sx * L.botHalfX, baseTopY + L.footingH * 0.5, sz * L.botHalfZ);
            animGroup.add(foot);
            shaftGroup.push(foot);

            const pBot = [sx * L.botHalfX, baseTopY + L.footingH * 0.72, sz * L.botHalfZ];
            const pTop = [sx * L.topHalfX, deckBotY + 0.04 * S, sz * L.topHalfZ];
            const post = markNamedPart(makeStrutBetween(`tower_post_${tag}`, pBot, pTop, [L.rPostBot, L.rPostTop], matTimber, { radialSeg: 8, embed: 0.04 * S, parent: animGroup }));
            shaftGroup.push(post);

            const collar = makeMesh(`post_iron_collar_${tag}`, ironCollarGeo, matIron);
            collar.position.set(sx * midHalfX, midY, sz * midHalfZ);
            animGroup.add(collar);
        }
    }
    footingGeo.dispose();
    ironCollarGeo.dispose();

    // 2. Mid-Height Tie Beams, X-Bracing & Deck Knee Braces
    const cornersMid = [
        [-midHalfX, midY, midHalfZ], [midHalfX, midY, midHalfZ],
        [midHalfX, midY, -midHalfZ], [-midHalfX, midY, -midHalfZ]
    ];
    const cornersBot = [
        [-L.botHalfX, baseTopY + L.footingH * 0.85, L.botHalfZ], [L.botHalfX, baseTopY + L.footingH * 0.85, L.botHalfZ],
        [L.botHalfX, baseTopY + L.footingH * 0.85, -L.botHalfZ], [-L.botHalfX, baseTopY + L.footingH * 0.85, -L.botHalfZ]
    ];
    const cornersTop = [
        [-L.topHalfX, deckBotY - 0.02 * S, L.topHalfZ], [L.topHalfX, deckBotY - 0.02 * S, L.topHalfZ],
        [L.topHalfX, deckBotY - 0.02 * S, -L.topHalfZ], [-L.topHalfX, deckBotY - 0.02 * S, -L.topHalfZ]
    ];

    for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        const beam = makeStrutBetween(`mid_tie_beam_${i + 1}`, cornersMid[i], cornersMid[j], L.rBeam, matTimber, { radialSeg: 6, embed: 0.03 * S, parent: animGroup });
        shaftGroup.push(beam);

        // Offset crossing diagonals along face normal to avoid coplanar Z-fighting
        const nx = (i === 1 ? 1 : i === 3 ? -1 : 0) * 0.024 * S;
        const nz = (i === 0 ? 1 : i === 2 ? -1 : 0) * 0.024 * S;

        if (i !== 0) {
            // Lower X-braces on left, right, and rear faces (front left clear for ladder access)
            makeStrutBetween(`brace_low_a_${i + 1}`, [cornersBot[i][0] + nx, cornersBot[i][1], cornersBot[i][2] + nz], [cornersMid[j][0] + nx, cornersMid[j][1], cornersMid[j][2] + nz], L.rBrace, matPlank, { radialSeg: 6, embed: 0.03 * S, parent: animGroup });
            makeStrutBetween(`brace_low_b_${i + 1}`, [cornersBot[j][0] - nx, cornersBot[j][1], cornersBot[j][2] - nz], [cornersMid[i][0] - nx, cornersMid[i][1], cornersMid[i][2] - nz], L.rBrace, matPlank, { radialSeg: 6, embed: 0.03 * S, parent: animGroup });
        }
        // Upper X-braces on all 4 faces
        makeStrutBetween(`brace_high_a_${i + 1}`, [cornersMid[i][0] + nx, cornersMid[i][1], cornersMid[i][2] + nz], [cornersTop[j][0] + nx, cornersTop[j][1], cornersTop[j][2] + nz], L.rBrace, matPlank, { radialSeg: 6, embed: 0.03 * S, parent: animGroup });
        makeStrutBetween(`brace_high_b_${i + 1}`, [cornersMid[j][0] - nx, cornersMid[j][1], cornersMid[j][2] - nz], [cornersTop[i][0] - nx, cornersTop[i][1], cornersTop[i][2] - nz], L.rBrace, matPlank, { radialSeg: 6, embed: 0.03 * S, parent: animGroup });
    }

    // Cantilevered Deck Knee Braces
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pA = [sx * (L.topHalfX + 0.03 * S), deckBotY - 0.56 * S, sz * (L.topHalfZ + 0.03 * S)];
            const pB = [sx * (L.deckW * 0.44), deckBotY + 0.02 * S, sz * (L.deckD * 0.44)];
            makeStrutBetween(`deck_knee_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pA, pB, 0.062 * S, matTimber, { radialSeg: 6, embed: 0.03 * S, parent: animGroup });
        }
    }

    // 3. Lookout Deck & Perimeter Joist Rim
    const deckRim = makeMesh('lookout_deck_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.08 * S, L.deckH * 0.72, L.deckD + 0.08 * S, 0.04 * S, 2, 2.5)), matTimber);
    deckRim.position.set(0, deckBotY + L.deckH * 0.36, 0);
    animGroup.add(deckRim);

    const deckSlab = markNamedPart(makeMesh('lookout_deck_planks', makeRoundedBox(L.deckW, L.deckH * 0.55, L.deckD, 0.035 * S, 2, 2.45), matPlank));
    deckSlab.position.set(0, deckBotY + L.deckH * 0.76, 0);
    animGroup.add(deckSlab);

    // 4. Perimeter Balustrade (avoiding co-located corner posts by height-splitting roof vs parapet mode)
    const railHalf = L.deckW * 0.455;
    const isCanopyRoof = roofStyle === 'flared_hip';
    const cornerPostH = isCanopyRoof ? (L.cabinH + 0.46 * S) : (L.railH + 0.28 * S);
    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, cornerPostH, 0.18 * S, 0.03 * S, 2, 2.5));
    const capFinialGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.04 * S], [0.065 * S, 0.11 * S], [0.02 * S, 0.16 * S], [0, 0.18 * S]], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`deck_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTimber);
            cp.position.set(sx * railHalf, deckTopY - 0.03 * S + cornerPostH * 0.5, sz * railHalf);
            animGroup.add(cp);

            if (!isCanopyRoof) {
                const cap = makeMesh(`parapet_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capFinialGeo, matBrass);
                cap.position.set(sx * railHalf, deckTopY - 0.03 * S + cornerPostH, sz * railHalf);
                animGroup.add(cap);
            }
        }
    }
    cornerPostGeo.dispose();
    capFinialGeo.dispose();

    const balusterGeo = makeRoundedBox(0.08 * S, L.railH - 0.06 * S, 0.08 * S, 0.015 * S, 1, 2.6);
    const railTopY = deckTopY + L.railH;
    const railLowY = deckTopY + 0.24 * S;

    // Front rail leaves ladder opening on right (-X side: x in [-1.10*S, -0.28*S])
    const frontRailStart = -0.18 * S;
    const frontRailEnd = railHalf - 0.07 * S;
    const frontSpan = frontRailEnd - frontRailStart;
    const frontRailTop = makeMesh('rail_front_top', makeRoundedBox(frontSpan, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5), matTimber);
    frontRailTop.position.set((frontRailStart + frontRailEnd) * 0.5, railTopY, railHalf);
    const frontRailLow = makeMesh('rail_front_low', makeRoundedBox(frontSpan, 0.08 * S, 0.09 * S, 0.018 * S, 1, 2.5), matPlank);
    frontRailLow.position.set((frontRailStart + frontRailEnd) * 0.5, railLowY, railHalf);
    animGroup.add(frontRailTop, frontRailLow);

    for (const bx of [frontRailStart + 0.05 * S, 0.34 * S, 0.82 * S]) {
        const b = makeMesh(`baluster_front_${Math.round(bx * 100)}`, balusterGeo, matPlank);
        b.position.set(bx, deckTopY + (L.railH - 0.06 * S) * 0.5, railHalf);
        animGroup.add(b);
    }

    // Left (+X), Right (-X), and Back (-Z) rails
    const sideSpan = railHalf * 2 - 0.14 * S;
    const sideRailTopGeo = makeRoundedBox(0.12 * S, 0.10 * S, sideSpan, 0.02 * S, 1, 2.5);
    const sideRailLowGeo = makeRoundedBox(0.09 * S, 0.08 * S, sideSpan, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rt = makeMesh(`rail_side_top_${sx > 0 ? 'l' : 'r'}`, sideRailTopGeo, matTimber);
        rt.position.set(sx * railHalf, railTopY, 0);
        const rl = makeMesh(`rail_side_low_${sx > 0 ? 'l' : 'r'}`, sideRailLowGeo, matPlank);
        rl.position.set(sx * railHalf, railLowY, 0);
        animGroup.add(rt, rl);
        for (const bz of [-0.66 * S, 0, 0.66 * S]) {
            const b = makeMesh(`baluster_side_${sx > 0 ? 'l' : 'r'}_${Math.round(bz * 100)}`, balusterGeo, matPlank);
            b.position.set(sx * railHalf, deckTopY + (L.railH - 0.06 * S) * 0.5, bz);
            animGroup.add(b);
        }
    }
    sideRailTopGeo.dispose();
    sideRailLowGeo.dispose();

    const backRailTop = makeMesh('rail_back_top', makeRoundedBox(sideSpan, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5), matTimber);
    backRailTop.position.set(0, railTopY, -railHalf);
    const backRailLow = makeMesh('rail_back_low', makeRoundedBox(sideSpan, 0.08 * S, 0.09 * S, 0.018 * S, 1, 2.5), matPlank);
    backRailLow.position.set(0, railLowY, -railHalf);
    animGroup.add(backRailTop, backRailLow);
    for (const bx of [-0.66 * S, 0, 0.66 * S]) {
        const b = makeMesh(`baluster_back_${Math.round(bx * 100)}`, balusterGeo, matPlank);
        b.position.set(bx, deckTopY + (L.railH - 0.06 * S) * 0.5, -railHalf);
        animGroup.add(b);
    }
    balusterGeo.dispose();

    // 5. Timber Watchbox Cabin (recessed doorway, windows, rear shutter)
    const cabinBaseY = deckTopY - 0.02 * S;
    const cabinMesh = markNamedPart(makeMesh('lookout_watchbox', makeRoundedBox(L.cabinW, L.cabinH, L.cabinD, 0.05 * S, 2, 2.45, L.wallTaper), matPlank));
    cabinMesh.position.set(0, cabinBaseY + L.cabinH * 0.5, L.cabinZ);
    animGroup.add(cabinMesh);

    const cabinTrimBot = makeMesh('watchbox_base_trim', makeRoundedBox(L.cabinW + 0.08 * S, 0.16 * S, L.cabinD + 0.08 * S, 0.03 * S, 2, 2.5), matTimber);
    cabinTrimBot.position.set(0, cabinBaseY + 0.08 * S, L.cabinZ);
    const cabinTrimTop = makeMesh('watchbox_eave_trim', makeRoundedBox(L.cabinW * L.wallTaper + 0.10 * S, 0.14 * S, L.cabinD * L.wallTaper + 0.10 * S, 0.03 * S, 2, 2.5), matTimber);
    cabinTrimTop.position.set(0, cabinBaseY + L.cabinH - 0.06 * S, L.cabinZ);
    animGroup.add(cabinTrimBot, cabinTrimTop);

    // Front Recessed Watchbox Door (vestibule depth >= 0.18*S, clear of tapered face)
    const doorH = 1.24 * S;
    const doorZ = L.cabinZ + L.cabinD * 0.5 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('watchbox_door', makeRecessedPanel(0.76 * S, doorH, 0.24 * S, 0.08 * S, 0.18 * S, 0.018 * S), matTimber));
    doorFrame.position.set(-0.34 * S, cabinBaseY + doorH * 0.5 + 0.02 * S, doorZ);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('watchbox_door_handle', makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(-0.14 * S, cabinBaseY + 0.62 * S, doorZ + 0.06 * S);
    animGroup.add(doorKnob);

    // Lookout Windows (Front-Right, Left, Right, Back shuttered)
    const winY = cabinBaseY + 1.04 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - cabinBaseY) / L.cabinH);
    const winFrameGeo = makeRecessedPanel(0.60 * S, 0.56 * S, 0.16 * S, 0.065 * S, 0.09 * S, 0.014 * S);
    const winGlowGeo = makeRoundedBox(0.44 * S, 0.40 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.70 * S, 0.07 * S, 0.20 * S, 0.018 * S, 1, 2.5);

    const winPlacements = [
        [1, 0.44 * S, L.cabinZ + L.cabinD * 0.5 * taperWin + 0.03 * S, 0, true],
        [2, L.cabinW * 0.5 * taperWin + 0.03 * S, L.cabinZ, Math.PI * 0.5, true],
        [3, -(L.cabinW * 0.5 * taperWin + 0.03 * S), L.cabinZ, -Math.PI * 0.5, true],
        [4, 0, L.cabinZ - L.cabinD * 0.5 * taperWin - 0.03 * S, Math.PI, false]
    ];
    for (const [wi, wx, wz, ry, isLit] of winPlacements) {
        const wf = makeMesh(`watchbox_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const pane = makeMesh(`watchbox_win_pane_${wi}`, winGlowGeo, isLit ? matGlow : matPlank, !isLit);
        pane.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        pane.rotation.y = ry;
        const sill = makeMesh(`watchbox_win_sill_${wi}`, winSillGeo, matTimber);
        sill.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.29 * S, wz + Math.cos(ry) * 0.04 * S);
        sill.rotation.y = ry;
        animGroup.add(wf, pane, sill);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winSillGeo.dispose();

    // 512px Medieval Heraldry Plaque on Front Cabin Fascia
    const crestMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('tower_crest_plaque', cabinMesh, crestMat, [0.42 * S, 0.42 * S], {
        face: '+z', offsetUV: [0.44 * S, -0.34 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 6. Roof Canopy OR Open Crenelated Parapet
    const cabinTopY = cabinBaseY + L.cabinH;
    let roofMountY = cabinTopY + 0.12 * S;
    const cabinNodes = [cabinMesh, deckSlab];

    if (isCanopyRoof) {
        const roofBaseY = deckTopY - 0.03 * S + cornerPostH - 0.10 * S;
        const roofMesh = markNamedPart(makeMesh('tower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);
        cabinNodes.push(roofMesh);

        const ridgeBeam = makeMesh('tower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.20 * S, 0.035 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);

        const gHalfD = L.roofD * 0.38;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.roofW * 0.42, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.018 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`tower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlank);
            g.position.set(sgn * (L.roofW * 0.39), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.06 * S, 0.14 * S], [0.09 * S, 0.22 * S], [0.02 * S, 0.34 * S], [0, 0.38 * S]], 10);
        const roofFinial = makeMesh('tower_roof_finial', finialGeo, matBrass);
        roofFinial.position.set(0, roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(roofFinial);
        finialGeo.dispose();

        roofMountY = roofBaseY + L.pitchH + 0.50 * S;
    } else {
        // Open Crenelated Timber Parapet + Cabin Flat Deck & Signal Tripod Brazier
        const cabinRoofCap = markNamedPart(makeMesh('watchbox_flat_roof', makeRoundedBox(L.cabinW + 0.24 * S, 0.14 * S, L.cabinD + 0.24 * S, 0.03 * S, 2, 2.5), matRoof));
        cabinRoofCap.position.set(0, cabinTopY + 0.04 * S, L.cabinZ);
        animGroup.add(cabinRoofCap);
        cabinNodes.push(cabinRoofCap);

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.32 * S, 0.16 * S, 0.025 * S, 1, 2.5));
        for (const bx of [0.16 * S, 0.78 * S]) {
            const m = makeMesh(`merlon_f_${Math.round(bx * 100)}`, merlonGeo, matTimber);
            m.position.set(bx, railTopY + 0.18 * S, railHalf);
            animGroup.add(m);
        }
        for (const bx of [-0.66 * S, 0, 0.66 * S]) {
            const m = makeMesh(`merlon_b_${Math.round(bx * 100)}`, merlonGeo, matTimber);
            m.position.set(bx, railTopY + 0.18 * S, -railHalf);
            animGroup.add(m);
        }
        for (const sx of [-1, 1]) {
            for (const bz of [-0.66 * S, 0, 0.66 * S]) {
                const m = makeMesh(`merlon_s_${sx > 0 ? 'l' : 'r'}_${Math.round(bz * 100)}`, merlonGeo, matTimber);
                m.position.set(sx * railHalf, railTopY + 0.18 * S, bz);
                m.rotation.y = Math.PI * 0.5;
                animGroup.add(m);
            }
        }
        merlonGeo.dispose();

        const brazierBowl = makeMesh('roof_signal_brazier', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.34 * S, 0.22 * S], [0.28 * S, 0.26 * S], [0.18 * S, 0.12 * S], [0, 0.10 * S]], 12), matIron);
        brazierBowl.position.set(0, cabinTopY + 0.11 * S, L.cabinZ);
        const brazierCoal = makeMesh('roof_brazier_embers', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleY: 0.65 }), matGlow, false);
        brazierCoal.position.set(0, cabinTopY + 0.28 * S, L.cabinZ);
        animGroup.add(brazierBowl, brazierCoal);
        roofMountY = cabinTopY + 0.42 * S;
    }

    // 7. Sloped Access Ladder (clamped strictly inside plinth footprint)
    const ladderX = -0.66 * S;
    const ladderHalfW = 0.26 * S;
    const ladderFootZ = Math.min(L.plinthD * 0.5 - 0.18 * S, L.deckD * 0.5 + 0.42 * S);
    const ladderTopZ = L.deckD * 0.5 - 0.04 * S;
    const ladderBotY = L.plinthH - 0.01 * S;
    const ladderTopY = deckTopY + 0.26 * S;

    const ladderPad = makeMesh('ladder_stone_pad', makeRoundedBox(0.84 * S, 0.10 * S, 0.52 * S, 0.025 * S, 1, 2.5), matStone);
    ladderPad.position.set(ladderX, ladderBotY + 0.04 * S, ladderFootZ);
    animGroup.add(ladderPad);

    for (const sx of [-1, 1]) {
        const lx = ladderX + sx * ladderHalfW;
        makeStrutBetween(`ladder_rail_${sx > 0 ? 'l' : 'r'}`, [lx, ladderBotY + 0.04 * S, ladderFootZ], [lx, ladderTopY, ladderTopZ], 0.042 * S, matTimber, { radialSeg: 6, embed: 0.02 * S, parent: animGroup });
    }
    const rungCount = Math.max(7, Math.round(L.stiltH / (0.36 * S)));
    for (let r = 1; r <= rungCount; r++) {
        const t = r / (rungCount + 1);
        const ry = ladderBotY + 0.04 * S + (ladderTopY - ladderBotY - 0.18 * S) * t;
        const rz = ladderFootZ + (ladderTopZ - ladderFootZ) * t;
        makeStrutBetween(`ladder_rung_${r}`, [ladderX - ladderHalfW, ry, rz], [ladderX + ladderHalfW, ry, rz], 0.028 * S, matPlank, { radialSeg: 6, embed: 0.015 * S, parent: animGroup });
    }

    // 8. Hero Asymmetric Accents: Signal Lantern Crane, Skinned Pennant Flag & Spyglass Gear
    if (hasSignalBannerAndGear) {
        // Left-side Signal Lantern Crane
        const jibY = deckTopY + 1.44 * S;
        const jibX0 = railHalf;
        const jibX1 = railHalf + 0.72 * S;
        const jibZ = 0.78 * S;
        makeStrutBetween('lantern_jib_arm', [jibX0 - 0.06 * S, jibY, jibZ], [jibX1, jibY, jibZ], 0.044 * S, matTimber, { radialSeg: 6, embed: 0.03 * S, parent: animGroup });
        makeStrutBetween('lantern_jib_brace', [jibX0, jibY - 0.44 * S, jibZ], [jibX0 + 0.48 * S, jibY, jibZ], 0.032 * S, matTimber, { radialSeg: 6, embed: 0.02 * S, parent: animGroup });

        const lanX = jibX1 - 0.10 * S;
        const lanTopY = jibY - 0.30 * S;
        makeStrutBetween('lantern_hang_chain', [lanX, jibY, jibZ], [lanX, lanTopY, jibZ], 0.015 * S, matIron, { radialSeg: 6, embed: 0.015 * S, parent: animGroup });

        const lanCap = makeMesh('signal_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.09 * S, 0.11 * S], [0, 0.14 * S]], 8), matIron);
        lanCap.position.set(lanX, lanTopY - 0.10 * S, jibZ);
        const lanGlass = makeMesh('signal_lantern_glass', makeRoundedBox(0.22 * S, 0.28 * S, 0.22 * S, 0.03 * S, 1, 2.5), matGlass, false);
        lanGlass.position.set(lanX, lanTopY - 0.24 * S, jibZ);
        const lanCore = markNamedPart(makeMesh('beacon_core', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.3 }), matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.24 * S, jibZ);
        const lanBase = makeMesh('signal_lantern_base', makeRoundedBox(0.26 * S, 0.06 * S, 0.26 * S, 0.02 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanTopY - 0.39 * S, jibZ);
        animGroup.add(lanCap, lanGlass, lanCore, lanBase);

        // Right-Front Flagpole with Skinned Pennant Banner (static_diorama flag_* contract)
        const poleX = -railHalf - 0.02 * S;
        const poleZ = -railHalf + 0.02 * S;
        const poleTopY = deckTopY + cornerPostH + 1.18 * S;
        makeStrutBetween('tower_flagpole', [poleX, deckTopY + 0.20 * S, poleZ], [poleX, poleTopY, poleZ], [0.042 * S, 0.030 * S], matTimber, { radialSeg: 8, embed: 0.04 * S, parent: animGroup });
        const poleFinial = makeMesh('flagpole_finial', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        poleFinial.position.set(poleX, poleTopY + 0.04 * S, poleZ);
        animGroup.add(poleFinial);

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [poleX, poleTopY - 0.26 * S, poleZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-35, 35], z: [-18, 18] }
        });
        const flagW = 0.96 * S, flagH = 0.44 * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.018 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72, pleatAmp: 0.028 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(flagW * 0.5, -flagH * 0.5, 0);
        const flagRig = bindAutoSkinByAxis('tower_pennant_flag', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
        });
        if (flagRig && flagRig.mesh) flagRig.mesh.receiveShadow = false;

        // Lookout Brass Spyglass on Front-Left Walkway
        const scopeX = 0.78 * S, scopeZ = railHalf - 0.16 * S;
        const scopeBase = makeMesh('spyglass_stand', makeLatheProfile([[0, 0], [0.12 * S, 0], [0.05 * S, 0.08 * S], [0.04 * S, 0.54 * S], [0, 0.56 * S]], 8), matTimber);
        scopeBase.position.set(scopeX, deckTopY - 0.01 * S, scopeZ);
        const scopeTube = markNamedPart(makeMesh('lookout_spyglass', makeLatheProfile([[0, -0.26 * S], [0.036 * S, -0.26 * S], [0.046 * S, 0.02 * S], [0.068 * S, 0.28 * S], [0, 0.28 * S]], 10), matBrass));
        scopeTube.position.set(scopeX, deckTopY + 0.56 * S, scopeZ + 0.04 * S);
        scopeTube.rotation.set(Math.PI * 0.44, 0.22, 0);
        animGroup.add(scopeBase, scopeTube);

        // Supply Barrel tucked cleanly on the Plinth under the tower
        const barrelX = 0.76 * S, barrelZ = 0.56 * S;
        const barrelMesh = makeMesh('plinth_supply_barrel', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.27 * S, 0.26 * S], [0.26 * S, 0.42 * S], [0.21 * S, 0.62 * S], [0, 0.62 * S]], 10), matPlank);
        barrelMesh.position.set(barrelX, baseTopY - 0.01 * S, barrelZ);
        const hoopGeo = makeLatheProfile([[0.255 * S, 0], [0.275 * S, 0], [0.275 * S, 0.05 * S], [0.255 * S, 0.05 * S]], 10);
        for (const hy of [0.14 * S, 0.44 * S]) {
            const hoop = makeMesh(`barrel_hoop_${Math.round(hy * 100)}`, hoopGeo, matIron);
            hoop.position.set(barrelX, baseTopY + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();
        animGroup.add(barrelMesh);
    }

    // 9. Miniature Diorama Shrubs & Moss Stones (clamped strictly inside plinth footprint)
    const rBush = 0.28 * S;
    const bushGeo = makeSmoothBlob(rBush, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.80, scaleZ: 1.12 });
    const bushSpots = [
        [1, L.plinthW * 0.5 - 0.48 * S, L.plinthD * 0.5 - 0.46 * S],
        [2, -(L.plinthW * 0.5 - 0.46 * S), -(L.plinthD * 0.5 - 0.48 * S)],
        [3, L.plinthW * 0.5 - 0.48 * S, -(L.plinthD * 0.5 - 0.52 * S)]
    ];
    for (const [bi, bx, bz] of bushSpots) {
        const bush = makeMesh(`tower_plinth_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.15 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [ladderX, L.plinthH + 0.08 * S, ladderFootZ + 0.22 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0.44 * S, railTopY + 0.05 * S, railHalf + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(cabinNodes, { name: 'col_tower_cabin', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}