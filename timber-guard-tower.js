// Asset: timber_guard_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi medieval timber watchtower with tapered stone plinth, cantilevered hoarding deck,
// recessed entry with heraldic crest, switchable flared roof vs crenellated battlement, and skinned banner + brazier.

export const meta = {
    id: 'timber_guard_tower',
    name: 'Timber Guard Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'tower', 'watchtower', 'guard_tower', 'timber', 'medieval', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_slate', options: ['oak_slate', 'crimson_watch', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.4, max: 6.8, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'pitched', options: ['pitched', 'battlement'] },
        hasBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Slate Watchtower',
            values: { colorway: 'oak_slate', accentColor: '', towerHeight: 5.4, roofStyle: 'pitched', hasBannerAndBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Lookout',
            values: { colorway: 'nordic_pine', accentColor: '', towerHeight: 4.4, roofStyle: 'pitched', hasBannerAndBrazier: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Citadel Grand Tower',
            values: { colorway: 'crimson_watch', accentColor: '', towerHeight: 6.8, roofStyle: 'pitched', hasBannerAndBrazier: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Beacon Bastion',
            values: { colorway: 'oak_slate', accentColor: '#FF9E2C', towerHeight: 5.4, roofStyle: 'battlement', hasBannerAndBrazier: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Battlement Keep',
            values: { colorway: 'crimson_watch', accentColor: '#FFBE42', towerHeight: 6.0, roofStyle: 'battlement', hasBannerAndBrazier: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_medieval_tavern', 'wooden_palisade_wall', 'medieval_archery_target', 'iron_signal_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_slate', 'crimson_watch', 'nordic_pine'], 'oak_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 6.8, 5.4);
    const roofStyle = pick(options.roofStyle, ['pitched', 'battlement'], 'pitched');
    const hasBannerAndBrazier = options.hasBannerAndBrazier !== undefined ? Boolean(options.hasBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasBannerAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_slate: { timber: '#9C6B3F', darkWood: '#633F22', stone: '#78818D', roof: '#3D526B', banner: '#2F6FD6', brass: '#D4A24C', glow: '#FF9E2C' },
        crimson_watch: { timber: '#8F5E38', darkWood: '#52311B', stone: '#6E747E', roof: '#8E323C', banner: '#C93B4B', brass: '#E0AE4E', glow: '#FF9E2C' },
        nordic_pine: { timber: '#A87C4F', darkWood: '#5E4229', stone: '#6E787A', roof: '#2E6648', banner: '#3B8C5A', brass: '#CFA052', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const basePlinthH = 0.28 * S;
    const stoneDadoH = 0.82 * S;
    const shaftH = Math.max(2.15, towerHeight - 2.35) * S;
    const deckY = basePlinthH + shaftH - 0.04 * S;
    const deckH = 0.22 * S;
    const parapetH = 0.92 * S;
    const galleryH = 1.48 * S;

    const L = strictLayout({
        S,
        towerHeight: towerHeight * S,
        plinthW: 3.75 * S, plinthH: basePlinthH, plinthD: 3.75 * S,
        dadoW: 2.72 * S, dadoH: stoneDadoH, dadoD: 2.72 * S,
        shaftW: 2.18 * S, shaftH, shaftD: 2.18 * S, shaftTaper: 0.92,
        postHalfBot: 1.18 * S, postHalfTop: 1.04 * S,
        deckW: 3.24 * S, deckD: 3.24 * S, deckH, deckY,
        parapetH, parapetThick: 0.16 * S,
        galleryH,
        roofW: 3.92 * S, roofD: 3.92 * S, pitchH: 1.68 * S, roofThick: 0.16 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S,
        hasBannerAndBrazier: hasBannerAndBrazier ? 1 : 0
    });

    const matTimber = makeMat('mat_tower_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matDarkWood = makeMat('mat_tower_darkwood', 'secondary_trim', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matStone = makeMat('mat_tower_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_tower_banner', 'cloth_accent', { color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_darkwood) matByName.mat_tower_darkwood.color.set(p.darkWood);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.25);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    const baseGroup = [];
    const deckGroup = [];
    const roofGroup = [];

    // 1. Plinth & Stone Foundation
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseGroup.push(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const stoneDado = markNamedPart(makeMesh('tower_stone_base', makeRoundedBox(L.dadoW, L.dadoH, L.dadoD, 0.07 * S, 2, 2.45, 0.92), matStone));
    stoneDado.position.set(0, wallBaseY + L.dadoH * 0.5, 0);
    animGroup.add(stoneDado);
    baseGroup.push(stoneDado);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (let q = 0; q < 2; q++) {
                const qy = wallBaseY + 0.18 * S + q * 0.36 * S;
                const qTaper = 1 - 0.08 * ((qy - wallBaseY) / L.dadoH);
                const quoin = makeMesh(`stone_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${q}`, quoinGeo, matStone);
                quoin.position.set(sx * (L.dadoW * 0.48 * qTaper), qy, sz * (L.dadoD * 0.48 * qTaper));
                animGroup.add(quoin);
            }
        }
    }
    quoinGeo.dispose();

    // 2. Central Tapered Timber Guardroom Shaft
    const shaftMesh = markNamedPart(makeMesh('tower_timber_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, 2.45, L.shaftTaper), matTimber));
    shaftMesh.position.set(0, wallBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    baseGroup.push(shaftMesh);

    // 3. Four Stout Corner Timber Stilts + Iron Footing Shoes + Cross-Bracing
    const postTopY = L.deckY + 0.06 * S;
    const midY = wallBaseY + L.shaftH * 0.54;
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.24 * S, 0.34 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pBot = [sx * L.postHalfBot, wallBaseY, sz * L.postHalfBot];
            const pTop = [sx * L.postHalfTop, postTopY, sz * L.postHalfTop];
            const post = makeStrutBetween(`tower_corner_post_${tag}`, pBot, pTop, [0.135 * S, 0.115 * S], matDarkWood, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
            baseGroup.push(post);
            const shoe = makeMesh(`post_iron_shoe_${tag}`, shoeGeo, matIron);
            shoe.position.set(sx * L.postHalfBot, wallBaseY + 0.10 * S, sz * L.postHalfBot);
            animGroup.add(shoe);
        }
    }
    shoeGeo.dispose();

    const midHalf = L.postHalfBot + (L.postHalfTop - L.postHalfBot) * ((midY - wallBaseY) / (postTopY - wallBaseY));
    const tieBeamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(midHalf * 2 + 0.22 * S, 0.18 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    const tieBeamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, midHalf * 2 + 0.20 * S, 0.03 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const bx = makeMesh(`mid_tie_beam_z_${sgn > 0 ? 'f' : 'b'}`, tieBeamXGeo, matDarkWood);
        bx.position.set(0, midY, sgn * midHalf);
        const bz = makeMesh(`mid_tie_beam_x_${sgn > 0 ? 'l' : 'r'}`, tieBeamZGeo, matDarkWood);
        bz.position.set(sgn * midHalf, midY + 0.015 * S, 0);
        animGroup.add(bx, bz);
    }
    tieBeamXGeo.dispose();
    tieBeamZGeo.dispose();

    // Diagonal X-bracing on back, left, and right upper/lower bays (keeping front door clear)
    const braceBotY = wallBaseY + L.dadoH - 0.06 * S;
    const braceBotHalf = L.postHalfBot + (L.postHalfTop - L.postHalfBot) * ((braceBotY - wallBaseY) / (postTopY - wallBaseY));
    makeStrutBetween('brace_back_a', [-braceBotHalf, braceBotY, -braceBotHalf], [midHalf, midY, -midHalf], 0.055 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('brace_back_b', [braceBotHalf, braceBotY, -braceBotHalf], [-midHalf, midY, -midHalf], 0.055 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`brace_side_lo_${sTag}`, [sx * braceBotHalf, braceBotY, -braceBotHalf], [sx * midHalf, midY, midHalf], 0.052 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`brace_side_hi_${sTag}`, [sx * midHalf, midY, midHalf], [sx * L.postHalfTop, L.deckY - 0.12 * S, -L.postHalfTop], 0.052 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
    }
    makeStrutBetween('brace_front_hi_l', [-midHalf, midY, midHalf], [0, L.deckY - 0.10 * S, L.postHalfTop], 0.052 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('brace_front_hi_r', [midHalf, midY, midHalf], [0, L.deckY - 0.10 * S, L.postHalfTop], 0.052 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });

    // 4. Recessed Heavy Oak Entry Door + Lintel Crest + Arrow Slit Windows
    const doorH = 1.48 * S;
    const doorW = 0.96 * S;
    const doorD = 0.24 * S;
    const doorRecess = 0.14 * S;
    const doorBotY = wallBaseY + 0.06 * S;
    const zWallAtDoorBot = L.dadoD * 0.5;
    const doorCenterZ = zWallAtDoorBot + doorD * 0.5 - (doorD - doorRecess) + 0.035 * S;
    const doorFrame = markNamedPart(makeMesh('tower_entry_door', makeRecessedPanel(doorW, doorH, doorD, 0.10 * S, doorRecess, 0.02 * S), matDarkWood));
    doorFrame.position.set(0, doorBotY + doorH * 0.5, doorCenterZ);
    animGroup.add(doorFrame);

    const doorStep = makeMesh('tower_entry_step', makeRoundedBox(1.18 * S, 0.14 * S, 0.44 * S, 0.03 * S, 1, 2.5), matStone);
    doorStep.position.set(0, L.plinthH + 0.05 * S, doorCenterZ + 0.22 * S);
    animGroup.add(doorStep);

    for (const dy of [-0.34 * S, 0.28 * S]) {
        const hinge = makeMesh(`door_strap_${dy > 0 ? 'hi' : 'lo'}`, makeRoundedBox(0.56 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.6), matIron);
        hinge.position.set(-0.08 * S, doorBotY + doorH * 0.5 + dy, doorCenterZ + doorD * 0.5 - doorRecess + 0.025 * S);
        animGroup.add(hinge);
    }
    const doorRing = makeMesh('door_pull_ring', makeRoundedBox(0.10 * S, 0.10 * S, 0.05 * S, 0.025 * S, 1, 2.5), matBrass);
    doorRing.position.set(0.24 * S, doorBotY + doorH * 0.46, doorCenterZ + doorD * 0.5 - doorRecess + 0.04 * S);
    animGroup.add(doorRing);

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('tower_lintel_crest', doorFrame, heraldryMat, [0.42 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.48 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // Upper-shaft glowing arrow-slit windows (front, back, left, right)
    const slitY = midY + (L.deckY - midY) * 0.48;
    const slitTaper = 1 - (1 - L.shaftTaper) * ((slitY - wallBaseY) / L.shaftH);
    const slitFrameGeo = makeRecessedPanel(0.42 * S, 0.72 * S, 0.16 * S, 0.07 * S, 0.08 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.22 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const [idx, sx, sz, ry] of [
        [1, 0, L.shaftD * 0.5 * slitTaper + 0.05 * S, 0],
        [2, 0, -(L.shaftD * 0.5 * slitTaper + 0.05 * S), Math.PI],
        [3, L.shaftW * 0.5 * slitTaper + 0.05 * S, 0, Math.PI * 0.5],
        [4, -(L.shaftW * 0.5 * slitTaper + 0.05 * S), 0, -Math.PI * 0.5]
    ]) {
        const sf = makeMesh(`arrow_slit_frame_${idx}`, slitFrameGeo, matDarkWood);
        sf.position.set(sx, slitY, sz);
        sf.rotation.y = ry;
        const sg = makeMesh(`arrow_slit_glow_${idx}`, slitGlowGeo, matGlow, false);
        sg.position.set(sx + Math.sin(ry) * 0.02 * S, slitY, sz + Math.cos(ry) * 0.02 * S);
        sg.rotation.y = ry;
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // Exterior Timber Access Ladder (Right Side +X, leaning from plinth up to watch deck)
    const ladXBot = L.plinthW * 0.42;
    const ladXTop = L.deckW * 0.46;
    const ladZOff = 0.24 * S;
    for (const dz of [-ladZOff, ladZOff]) {
        makeStrutBetween(`ladder_stile_${dz > 0 ? 'f' : 'b'}`, [ladXBot, L.plinthH, dz], [ladXTop, L.deckY + 0.06 * S, dz], 0.036 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
    }
    const rungCount = Math.max(6, Math.round(L.shaftH / (0.42 * S)));
    for (let r = 1; r < rungCount; r++) {
        const t = r / rungCount;
        const rx = ladXBot + (ladXTop - ladXBot) * t;
        const ry = L.plinthH + (L.deckY - L.plinthH) * t;
        makeStrutBetween(`ladder_rung_${r}`, [rx, ry, -ladZOff], [rx, ry, ladZOff], 0.024 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }

    // 5. Cantilevered Watch Deck + Corbel Knee Braces + Parapet Breastwork
    const deckFloor = markNamedPart(makeMesh('tower_watch_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45), matTimber));
    deckFloor.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(deckFloor);
    deckGroup.push(deckFloor);

    const deckTrim = makeMesh('tower_deck_band', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.08 * S, 0.12 * S, L.deckD + 0.08 * S, 0.03 * S, 1, 2.5)), matDarkWood);
    deckTrim.position.set(0, L.deckY + 0.06 * S, 0);
    animGroup.add(deckTrim);

    // 8 Angled Corbel Braces under Deck Overhang
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(`corbel_x_${tag}`, [sx * L.postHalfTop, L.deckY - 0.68 * S, sz * L.postHalfTop], [sx * (L.deckW * 0.45), L.deckY + 0.02 * S, sz * L.postHalfTop], 0.068 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`corbel_z_${tag}`, [sx * L.postHalfTop, L.deckY - 0.68 * S, sz * L.postHalfTop], [sx * L.postHalfTop, L.deckY + 0.02 * S, sz * (L.deckD * 0.45)], 0.068 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        }
    }

    const deckTopY = L.deckY + L.deckH;
    const pEdge = L.deckW * 0.5 - L.parapetThick * 0.5 - 0.02 * S;
    const parapetSpan = L.deckW - 0.46 * S;
    const parapetWallXGeo = makeRoundedBox(parapetSpan, L.parapetH, L.parapetThick, 0.03 * S, 2, 2.5);
    const parapetWallZGeo = makeRoundedBox(L.parapetThick, L.parapetH, parapetSpan, 0.03 * S, 2, 2.5);
    const capXGeo = bakeConvexEdgeHighlight(makeRoundedBox(parapetSpan + 0.08 * S, 0.11 * S, L.parapetThick + 0.07 * S, 0.025 * S, 1, 2.5));
    const capZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetThick + 0.07 * S, 0.11 * S, parapetSpan + 0.08 * S, 0.025 * S, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const wZ = markNamedPart(makeMesh(`parapet_wall_${sgn > 0 ? 'f' : 'b'}`, parapetWallXGeo, matTimber));
        wZ.position.set(0, deckTopY + L.parapetH * 0.5 - 0.02 * S, sgn * pEdge);
        const cZ = makeMesh(`parapet_cap_${sgn > 0 ? 'f' : 'b'}`, capXGeo, matDarkWood);
        cZ.position.set(0, deckTopY + L.parapetH + 0.02 * S, sgn * pEdge);

        const wX = makeMesh(`parapet_wall_${sgn > 0 ? 'l' : 'r'}`, parapetWallZGeo, matTimber);
        wX.position.set(sgn * pEdge, deckTopY + L.parapetH * 0.5 - 0.02 * S, 0);
        const cX = makeMesh(`parapet_cap_${sgn > 0 ? 'l' : 'r'}`, capZGeo, matDarkWood);
        cX.position.set(sgn * pEdge, deckTopY + L.parapetH + 0.028 * S, 0);
        animGroup.add(wZ, cZ, wX, cX);
        deckGroup.push(wZ, wX);
    }
    parapetWallXGeo.dispose();
    parapetWallZGeo.dispose();
    capXGeo.dispose();
    capZGeo.dispose();

    // Decorative Shield Pavise Plates on Parapet Exteriors
    const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.62 * S, 0.07 * S, 0.02 * S, 2, 2.4, 0.88));
    const bossGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.05 * S, 0.03 * S, 1, 2.5);
    for (const [si, sx, sz, ry] of [
        [1, -0.68 * S, pEdge + L.parapetThick * 0.5 + 0.03 * S, 0],
        [2, 0.68 * S, pEdge + L.parapetThick * 0.5 + 0.03 * S, 0],
        [3, 0, -(pEdge + L.parapetThick * 0.5 + 0.03 * S), Math.PI],
        [4, pEdge + L.parapetThick * 0.5 + 0.03 * S, 0, Math.PI * 0.5],
        [5, -(pEdge + L.parapetThick * 0.5 + 0.03 * S), 0, -Math.PI * 0.5]
    ]) {
        const sh = makeMesh(`parapet_shield_${si}`, shieldGeo, matDarkWood);
        sh.position.set(sx, deckTopY + L.parapetH * 0.52, sz);
        sh.rotation.y = ry;
        const bs = makeMesh(`parapet_shield_boss_${si}`, bossGeo, matBrass);
        bs.position.set(sx + Math.sin(ry) * 0.04 * S, deckTopY + L.parapetH * 0.52, sz + Math.cos(ry) * 0.04 * S);
        bs.rotation.y = ry;
        animGroup.add(sh, bs);
    }
    shieldGeo.dispose();
    bossGeo.dispose();

    // 6. Roof Structure (`pitched` vs `battlement`)
    let roofMountY = deckTopY + L.parapetH + 0.35 * S;
    if (roofStyle === 'pitched') {
        const galPostH = L.galleryH;
        const galPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, galPostH, 0.24 * S, 0.035 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const gp = makeMesh(`gallery_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, galPostGeo, matDarkWood);
                gp.position.set(sx * pEdge, deckTopY + galPostH * 0.5 - 0.02 * S, sz * pEdge);
                animGroup.add(gp);
                deckGroup.push(gp);
            }
        }
        galPostGeo.dispose();

        const roofBaseY = deckTopY + galPostH - 0.08 * S;
        const roofMesh = markNamedPart(makeMesh('tower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);
        roofGroup.push(roofMesh);

        const ridgeBeam = makeMesh('tower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matDarkWood);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);
        roofGroup.push(ridgeBeam);

        const gHalfD = L.deckD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.deckW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gb = makeMesh(`tower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
            gb.position.set(sgn * (L.deckW * 0.44), roofBaseY, 0);
            animGroup.add(gb);
            roofGroup.push(gb);
        }
        gableGeo.dispose();

        const rFinial = 0.07 * S;
        const finialGeo = makeLatheProfile([
            [0, 0], [rFinial * 1.4, 0], [rFinial * 1.1, 0.12 * S],
            [rFinial * 1.5, 0.24 * S], [rFinial * 0.6, 0.42 * S], [0.015 * S, 0.68 * S], [0, 0.72 * S]
        ], 12);
        const finial = markNamedPart(makeMesh('tower_roof_finial', finialGeo, matIron));
        finial.position.set(0, roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(finial);
        roofGroup.push(finial);
        roofMountY = roofBaseY + L.pitchH + 0.84 * S;
    } else {
        // Open Fortified Battlement Crown (Corner Merlon Turrets + Center Watch Shelter Frame)
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 1.38 * S, 0.48 * S, 0.04 * S, 2, 2.45));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.14 * S, 0.58 * S, 0.03 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const m = markNamedPart(makeMesh(`battlement_merlon_${tag}`, merlonGeo, matDarkWood));
                m.position.set(sx * pEdge, deckTopY + 0.67 * S, sz * pEdge);
                const mc = makeMesh(`battlement_cap_${tag}`, merlonCapGeo, matRoof);
                mc.position.set(sx * pEdge, deckTopY + 1.40 * S, sz * pEdge);
                animGroup.add(m, mc);
                roofGroup.push(m, mc);
            }
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        // Mid-span crenellation teeth
        const toothGeo = makeRoundedBox(0.56 * S, 0.36 * S, 0.22 * S, 0.03 * S, 1, 2.5);
        for (const [ti, tx, tz, ry] of [
            [1, 0, pEdge, 0], [2, 0, -pEdge, 0], [3, pEdge, 0, Math.PI * 0.5], [4, -pEdge, 0, Math.PI * 0.5]
        ]) {
            const tooth = makeMesh(`battlement_tooth_${ti}`, toothGeo, matTimber);
            tooth.position.set(tx, deckTopY + L.parapetH + 0.18 * S, tz);
            tooth.rotation.y = ry;
            animGroup.add(tooth);
            roofGroup.push(tooth);
        }
        toothGeo.dispose();

        // Interior watch supply crate + wooden bench for top-down storytelling
        const deckCrate = makeMesh('deck_arrow_crate', makeRoundedBox(0.68 * S, 0.52 * S, 0.54 * S, 0.03 * S, 1, 2.5), matDarkWood);
        deckCrate.position.set(-0.58 * S, deckTopY + 0.24 * S, -0.52 * S);
        deckCrate.rotation.y = 0.22;
        animGroup.add(deckCrate);
        roofMountY = deckTopY + 1.48 * S;
    }

    // 7. Ground-Level Plinth Clutter (Strictly Clamped Inside Plinth Footprint)
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.1 });
    const bushPositions = [
        [1, -L.plinthW * 0.36, L.plinthD * 0.34],
        [2, -L.plinthW * 0.38, -L.plinthD * 0.32],
        [3, L.plinthW * 0.34, -L.plinthD * 0.36]
    ];
    for (const [bi, bx, bz] of bushPositions) {
        const bush = makeMesh(`tower_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.15 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const supplyCrate = makeMesh('plinth_supply_crate', makeRoundedBox(0.56 * S, 0.48 * S, 0.56 * S, 0.03 * S, 1, 2.5), matTimber);
    supplyCrate.position.set(L.plinthW * 0.33, L.plinthH + 0.23 * S, L.plinthD * 0.33);
    supplyCrate.rotation.y = -0.18;
    animGroup.add(supplyCrate);

    // 8. Hero Asymmetric Accents: Skinned Heraldic Banner + Signal Brazier + Hanging Watch Lantern
    let vfxEmitterPos = [0, deckTopY + L.parapetH + 0.25 * S, pEdge];
    if (hasBannerAndBrazier) {
        // Left (-X) cantilevered timber banner boom + skinned swaying flag
        const boomY = deckTopY + L.parapetH - 0.14 * S;
        const boomX0 = -pEdge;
        const boomX1 = -(pEdge + 1.02 * S);
        makeStrutBetween('banner_boom_pole', [boomX0, boomY, 0.18 * S], [boomX1, boomY, 0.18 * S], 0.042 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('banner_boom_brace', [boomX0, boomY - 0.58 * S, 0.18 * S], [boomX1 + 0.26 * S, boomY, 0.18 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [boomX1 + 0.44 * S, boomY - 0.04 * S, 0.18 * S], {
            role: 'cloth_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-18, 18] },
            idleMotion: { swayAmpDeg: 7, swayHz: 0.55 }
        });
        const flagGeo = makeSubdividedSheet(0.68 * S, 1.38 * S, 0.018 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.08 * S, pleatAmp: 0.035 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('tower_heraldic_banner', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        if (flagRig && flagRig.mesh) {
            flagRig.mesh.receiveShadow = false;
            markNamedPart(flagRig.mesh);
        }

        // Front-Left Corner Signal Brazier mounted atop parapet corner
        const brazX = -pEdge;
        const brazZ = pEdge + 0.22 * S;
        const brazY = deckTopY + L.parapetH + 0.12 * S;
        makeStrutBetween('brazier_bracket_arm', [brazX, deckTopY + L.parapetH - 0.18 * S, pEdge], [brazX, brazY, brazZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const rBrazier = 0.24 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [rBrazier * 0.42, 0], [rBrazier * 0.85, 0.10 * S],
            [rBrazier, 0.24 * S], [rBrazier * 0.86, 0.26 * S], [rBrazier * 0.62, 0.12 * S], [0, 0.10 * S]
        ], 12);
        const brazierBowl = markNamedPart(makeMesh('signal_brazier_bowl', bowlGeo, matIron));
        brazierBowl.position.set(brazX, brazY - 0.02 * S, brazZ);
        animGroup.add(brazierBowl);

        const emberGeo = makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15 });
        const embers = makeMesh('signal_brazier_embers', emberGeo, matGlow, false);
        embers.position.set(brazX, brazY + 0.18 * S, brazZ);
        animGroup.add(embers);
        vfxEmitterPos = [brazX, brazY + 0.30 * S, brazZ];

        // Front-Right Hanging Watch Lantern on Iron Crane
        const lanX = pEdge + 0.34 * S;
        const lanZ = pEdge;
        const craneY = deckTopY + (roofStyle === 'pitched' ? L.galleryH - 0.22 * S : L.parapetH + 0.46 * S);
        makeStrutBetween('lantern_crane_arm', [pEdge, craneY, lanZ], [lanX + 0.10 * S, craneY, lanZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain', [lanX, craneY, lanZ], [lanX, craneY - 0.30 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lanCap = makeMesh('watch_lantern_cap', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        lanCap.position.set(lanX, craneY - 0.32 * S, lanZ);
        const lanCore = makeMesh('watch_lantern_glow', makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.02 * S, 1, 2.5), matGlow, false);
        lanCore.position.set(lanX, craneY - 0.46 * S, lanZ);
        const lanBot = makeMesh('watch_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.015 * S, 1, 2.5), matIron);
        lanBot.position.set(lanX, craneY - 0.59 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBot);
    }

    // 9. Sockets (Building Bounded-Autonomy Protocol · Canonical SocketTag Enum)
    addSocket('front_entry', animGroup, [0, L.plinthH, doorCenterZ + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, deckTopY + L.parapetH + 0.08 * S, pEdge], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, vfxEmitterPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    // 10. Analytical Colliders (3 primitives: base, deck, roof/crown)
    addAutoCollider(baseGroup, { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(deckGroup, { name: 'col_tower_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroup, { name: 'col_tower_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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