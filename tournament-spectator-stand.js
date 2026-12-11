// Asset: tournament_spectator_stand | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Tiered medieval jousting grandstand with flared pavilion canopy, skinned banners & royal VIP box.

export const meta = {
    id: 'tournament_spectator_stand',
    name: 'Tournament Spectator Stand',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'seating_gallery', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['building', 'tournament', 'spectator_stand', 'grandstand', 'medieval', 'jousting', 'pavilion', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'sapphire_crown', 'emerald_tourney'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.4, max: 6.4, step: 0.5 },
        tierCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasRoyalCanopyAndBanners: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Crimson Grandstand',
            values: { colorway: 'royal_crimson', accentColor: '', standWidth: 5.4, tierCount: 3, hasRoyalCanopyAndBanners: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Open Training Bleachers',
            values: { colorway: 'sapphire_crown', accentColor: '', standWidth: 4.4, tierCount: 2, hasRoyalCanopyAndBanners: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Jousting Pavilion',
            values: { colorway: 'royal_crimson', accentColor: '#F5C542', standWidth: 6.4, tierCount: 4, hasRoyalCanopyAndBanners: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Tourney Stand',
            values: { colorway: 'emerald_tourney', accentColor: '#FF9E2C', standWidth: 4.9, tierCount: 3, hasRoyalCanopyAndBanners: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Uncovered Gallery',
            values: { colorway: 'sapphire_crown', accentColor: '#FF9E2C', standWidth: 5.9, tierCount: 4, hasRoyalCanopyAndBanners: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['jousting_tilt_barrier', 'royal_tournament_tent', 'medieval_lance_rack', 'golden_armored_steed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'sapphire_crown', 'emerald_tourney'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standWidth = clamp(options.standWidth, 4.4, 6.4, 5.4);
    const tierCount = clampInt(options.tierCount, 2, 4, 3);
    const hasRoyalCanopyAndBanners = options.hasRoyalCanopyAndBanners !== undefined ? Boolean(options.hasRoyalCanopyAndBanners) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, standWidth, tierCount, hasRoyalCanopyAndBanners, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: {
            canopy: '#B8293A', cream: '#F4EAD5', timber: '#8B5A32', darkWood: '#59371E',
            stone: '#7A828E', brass: '#D6A548', glow: '#FF9E2C'
        },
        sapphire_crown: {
            canopy: '#285BB5', cream: '#F3EFE4', timber: '#865A38', darkWood: '#52341E',
            stone: '#78808C', brass: '#DCAD4E', glow: '#FFAD3B'
        },
        emerald_tourney: {
            canopy: '#2A754A', cream: '#F2EBD9', timber: '#7E542E', darkWood: '#4C311B',
            stone: '#707A76', brass: '#D4A246', glow: '#FFB83E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierRunRaw = 0.66;
    const tierRiseRaw = 0.42;
    const frontWalkRaw = 0.72;
    const standDepthRaw = frontWalkRaw + tierCount * tierRunRaw + 0.36;

    const L = strictLayout({
        S,
        tierCount,
        hasCanopy: hasRoyalCanopyAndBanners ? 1 : 0,
        standW: standWidth * S,
        standD: standDepthRaw * S,
        plinthW: (standWidth + 1.18) * S,
        plinthH: 0.24 * S,
        plinthD: (standDepthRaw + 1.14) * S,
        turfH: 0.06 * S,
        frontApronH: 0.54 * S,
        tierRun: tierRunRaw * S,
        tierRise: tierRiseRaw * S,
        aisleW: 0.92 * S,
        colW: 0.22 * S,
        eaveClearH: 2.18 * S,
        roofW: (standWidth + 0.92) * S,
        roofD: (standDepthRaw + 0.96) * S,
        pitchH: 1.56 * S,
        roofThick: 0.14 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S
    });

    const matTimber = makeMat('mat_stand_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matDarkWood = makeMat('mat_stand_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matStone = makeMat('mat_stand_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matTurf = makeMat('mat_stand_turf', 'primary_surface', { color: '#539F44', roughness: 0.86, metalness: 0.02 });
    const matCanopyMain = makeMat('mat_stand_canopy_main', 'cloth_accent', { color: pal.canopy, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matCanopyCream = makeMat('mat_stand_canopy_cream', 'cloth_accent', { color: pal.cream, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matBanner = makeMat('mat_stand_banner', 'cloth_accent', { color: pal.canopy, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_stand_iron', 'metal_hardware', { color: '#383F49', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84 });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const heraldryMat = makeCanvasDecal('mat_stand_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.canopy, primaryColor: '#F2C94C', accentColor: pal.cream
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });

    const scrollMat = makeCanvasDecal('mat_herald_scroll', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5E7C6';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#7A4E28';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.canopy;
        ctx2d.fillRect(46, 54, w - 92, 42);
        ctx2d.fillStyle = '#F7E7C4';
        ctx2d.font = 'bold 28px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ROYAL LISTS', w * 0.5, 84, w - 110);
        ctx2d.fillStyle = '#4A311B';
        for (let r = 0; r < 5; r++) {
            const ry = 134 + r * 44;
            ctx2d.fillRect(58, ry, w - 116, 12);
        }
        ctx2d.beginPath();
        ctx2d.arc(w * 0.72, h - 78, 34, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.canopy;
        ctx2d.fill();
    }, { width: 256, height: 320, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_canopy_main) matByName.mat_stand_canopy_main.color.set(p.canopy);
        if (matByName.mat_stand_canopy_cream) matByName.mat_stand_canopy_cream.color.set(p.cream);
        if (matByName.mat_stand_banner) matByName.mat_stand_banner.color.set(p.canopy);
        if (matByName.mat_stand_timber) matByName.mat_stand_timber.color.set(p.timber);
        if (matByName.mat_stand_dark_wood) matByName.mat_stand_dark_wood.color.set(p.darkWood);
        if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.24);
            setNightEmissive(matByName.mat_stand_glow, g, 1.55);
        }
    });

    // 1. Stone-Bordered Turf Diorama Plinth
    const plinth = markNamedPart(makeMesh('stand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfDeck = makeMesh('stand_turf_pad', makeRoundedBox(L.plinthW - 0.20 * S, L.turfH, L.plinthD - 0.20 * S, 0.025 * S, 2, 2.5), matTurf);
    turfDeck.position.set(0, L.plinthH + L.turfH * 0.5 - 0.01 * S, 0);
    animGroup.add(turfDeck);

    const deckBaseY = L.plinthH + L.turfH - 0.015 * S;
    const standFrontZ = L.standD * 0.5;
    const standRearZ = -L.standD * 0.5;
    const baseDeckY = deckBaseY + L.frontApronH;
    const topTierDeckY = baseDeckY + (L.tierCount - 1) * L.tierRise;

    // 2. Under-Stand Timber Frame, Front Apron, Side Skirts & Rear Back-3/4 Structure
    const subFrameColliders = [plinth];

    const frontWalkD = 0.68 * S;
    const frontWalkDeck = markNamedPart(makeMesh('stand_front_walkway', makeRoundedBox(L.standW - 0.04 * S, 0.14 * S, frontWalkD, 0.03 * S, 2, 2.5), matTimber));
    frontWalkDeck.position.set(0, baseDeckY - 0.07 * S, standFrontZ - frontWalkD * 0.5);
    animGroup.add(frontWalkDeck);
    subFrameColliders.push(frontWalkDeck);

    const wingW = (L.standW - L.aisleW) * 0.5 - 0.04 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.aisleW * 0.5 + wingW * 0.5 + 0.02 * S);
        const apron = makeMesh(`stand_front_apron_${tag}`, makeRecessedPanel(wingW, L.frontApronH + 0.02 * S, 0.22 * S, 0.09 * S, 0.08 * S, 0.018 * S), matDarkWood);
        apron.position.set(wx, deckBaseY + L.frontApronH * 0.5, standFrontZ - 0.11 * S);
        animGroup.add(apron);
    }

    // Central Stone Entry Steps (non-overlapping stepped slabs)
    const step1 = makeMesh('stand_entry_step_1', makeRoundedBox(L.aisleW + 0.18 * S, 0.22 * S, 0.36 * S, 0.03 * S, 2, 2.4), matStone);
    step1.position.set(0, deckBaseY + 0.11 * S, standFrontZ + 0.16 * S);
    const step2 = makeMesh('stand_entry_step_2', makeRoundedBox(L.aisleW + 0.04 * S, 0.42 * S, 0.28 * S, 0.03 * S, 2, 2.4), matStone);
    step2.position.set(0, deckBaseY + 0.21 * S, standFrontZ - 0.12 * S);
    animGroup.add(step1, step2);

    // Side Stepped Stringer Walls (Left & Right) + Rear Wainscot Wall & Buttresses (Back-3/4 Detail)
    const rearWallH = (topTierDeckY - deckBaseY) + 0.86 * S;
    const rearWall = markNamedPart(makeMesh('stand_rear_wall', makeRoundedBox(L.standW - 0.16 * S, rearWallH, 0.20 * S, 0.04 * S, 2, 2.5), matDarkWood));
    rearWall.position.set(0, deckBaseY + rearWallH * 0.5, standRearZ + 0.14 * S);
    animGroup.add(rearWall);
    subFrameColliders.push(rearWall);

    // Recessed Under-Stand Storage Doors on Rear Wall (Back-3/4 Hero Interest)
    const rearDoorH = Math.min(rearWallH * 0.58, 1.38 * S);
    const rearDoorGeo = makeRecessedPanel(0.92 * S, rearDoorH, 0.18 * S, 0.09 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rd = makeMesh(`stand_rear_bay_${tag}`, rearDoorGeo, matTimber);
        rd.position.set(sgn * (L.standW * 0.24), deckBaseY + rearDoorH * 0.5 + 0.02 * S, standRearZ + 0.02 * S);
        animGroup.add(rd);
    }
    rearDoorGeo.dispose();

    // Rear Stone Buttress Piers & Horizontal Timber Tie Beams
    const rearPierCount = standWidth >= 5.2 ? 4 : 3;
    for (let i = 0; i < rearPierCount; i++) {
        const px = -L.standW * 0.44 + (i / (rearPierCount - 1)) * (L.standW * 0.88);
        const pier = makeMesh(`stand_rear_buttress_${i + 1}`, makeRoundedBox(0.28 * S, rearWallH * 0.72, 0.30 * S, 0.04 * S, 2, 2.5, 0.86), matStone);
        pier.position.set(px, deckBaseY + rearWallH * 0.36, standRearZ - 0.02 * S);
        animGroup.add(pier);
    }
    const rearBeam = makeMesh('stand_rear_crown_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.08 * S, 0.20 * S, 0.26 * S, 0.03 * S, 2, 2.5)), matTimber);
    rearBeam.position.set(0, deckBaseY + rearWallH + 0.04 * S, standRearZ + 0.14 * S);
    animGroup.add(rearBeam);

    // Side Timber Stringer Skirts & Diagonal Bracing
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.standW * 0.5 - 0.09 * S);
        const sideSkirt = makeMesh(`stand_side_skirt_${tag}`, makeRoundedBox(0.16 * S, rearWallH * 0.56, L.standD - 0.24 * S, 0.03 * S, 2, 2.5), matDarkWood);
        sideSkirt.position.set(sx, deckBaseY + rearWallH * 0.28, 0);
        animGroup.add(sideSkirt);
        makeStrutBetween(`side_xbrace_a_${tag}`, [sx, deckBaseY + 0.14 * S, standRearZ + 0.32 * S], [sx, deckBaseY + rearWallH * 0.52, standFrontZ - 0.32 * S], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`side_xbrace_b_${tag}`, [sx, deckBaseY + 0.14 * S, standFrontZ - 0.32 * S], [sx, deckBaseY + rearWallH * 0.52, standRearZ + 0.32 * S], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // 3. Tiered Spectator Bleachers, Benches, Aisle Carpet & Royal VIP Box
    const bracketGeo = makeRoundedBox(0.10 * S, 0.36 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    const benchW = (L.standW - L.aisleW - 0.26 * S) * 0.5;
    const benchGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.09 * S, 0.38 * S, 0.025 * S, 2, 2.4));

    let vipSeatY = topTierDeckY + 0.44 * S;
    let vipSeatZ = standRearZ + 0.56 * S;

    for (let t = 0; t < L.tierCount; t++) {
        const tierY = baseDeckY + t * L.tierRise;
        const tierCenterZ = standFrontZ - frontWalkD - (t + 0.5) * L.tierRun;

        const deckSlab = markNamedPart(makeMesh(`tier_deck_${t + 1}`, makeRoundedBox(L.standW - 0.18 * S, 0.12 * S, L.tierRun - 0.02 * S, 0.025 * S, 2, 2.5), matTimber));
        deckSlab.position.set(0, tierY - 0.06 * S, tierCenterZ);
        animGroup.add(deckSlab);
        subFrameColliders.push(deckSlab);

        if (t > 0) {
            const riser = makeMesh(`tier_riser_${t + 1}`, makeRoundedBox(L.standW - 0.22 * S, L.tierRise - 0.04 * S, 0.08 * S, 0.015 * S, 1, 2.6), matDarkWood);
            riser.position.set(0, tierY - L.tierRise * 0.5, tierCenterZ + L.tierRun * 0.5 - 0.03 * S);
            animGroup.add(riser);
        }

        // Left & Right Spectator Benches
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.aisleW * 0.5 + benchW * 0.5 + 0.04 * S);
            const bench = makeMesh(`tier_bench_${t + 1}_${tag}`, benchGeo, matTimber);
            bench.position.set(bx, tierY + 0.38 * S, tierCenterZ - 0.06 * S);
            animGroup.add(bench);

            for (const bOff of [-benchW * 0.36, benchW * 0.36]) {
                const br = makeMesh(`tier_bracket_${t + 1}_${tag}_${bOff > 0 ? 'a' : 'b'}`, bracketGeo, matDarkWood);
                br.position.set(bx + bOff, tierY + 0.18 * S, tierCenterZ - 0.06 * S);
                animGroup.add(br);
            }
        }

        // Central Royal Carpet Runner on Aisle Steps
        const carpetTread = makeMesh(`royal_carpet_tier_${t + 1}`, makeRoundedBox(L.aisleW - 0.18 * S, 0.035 * S, L.tierRun - 0.04 * S, 0.01 * S, 1, 2.5), matCanopyMain);
        carpetTread.position.set(0, tierY + 0.015 * S, tierCenterZ);
        const stairRod = makeMesh(`royal_stair_rod_${t + 1}`, makeRoundedBox(L.aisleW - 0.10 * S, 0.03 * S, 0.03 * S, 0.01 * S, 1, 2.6), matBrass);
        stairRod.position.set(0, tierY + 0.025 * S, tierCenterZ + L.tierRun * 0.5 - 0.04 * S);
        animGroup.add(carpetTread, stairRod);

        if (t === L.tierCount - 1) {
            vipSeatY = tierY + 0.44 * S;
            vipSeatZ = tierCenterZ - 0.04 * S;
        }
    }
    bracketGeo.dispose();
    benchGeo.dispose();

    // Central Royal VIP Throne Box on Top Tier
    const vipBase = markNamedPart(makeMesh('royal_vip_throne', makeRoundedBox(L.aisleW - 0.08 * S, 0.42 * S, 0.50 * S, 0.04 * S, 2, 2.4), matDarkWood));
    vipBase.position.set(0, topTierDeckY + 0.21 * S, vipSeatZ);
    const vipCushion = makeMesh('royal_vip_cushion', makeRoundedBox(L.aisleW - 0.18 * S, 0.12 * S, 0.44 * S, 0.04 * S, 2, 2.3), matCanopyMain);
    vipCushion.position.set(0, topTierDeckY + 0.46 * S, vipSeatZ + 0.02 * S);
    const vipBack = makeMesh('royal_vip_backrest', makeRoundedBox(L.aisleW - 0.12 * S, 0.78 * S, 0.14 * S, 0.04 * S, 2, 2.4), matCanopyMain);
    vipBack.position.set(0, topTierDeckY + 0.80 * S, vipSeatZ - 0.20 * S);
    const vipCrown = makeMesh('royal_vip_crown_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.aisleW - 0.04 * S, 0.12 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matBrass);
    vipCrown.position.set(0, topTierDeckY + 1.21 * S, vipSeatZ - 0.20 * S);
    animGroup.add(vipBase, vipCushion, vipBack, vipCrown);

    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`royal_vip_arm_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.22 * S, 0.48 * S, 0.03 * S, 2, 2.4), matBrass);
        arm.position.set(sgn * (L.aisleW * 0.5 - 0.08 * S), topTierDeckY + 0.54 * S, vipSeatZ + 0.02 * S);
        animGroup.add(arm);
    }

    // 4. Front Balustrade, Entry Newels & Heraldic Shields
    const railH = 0.82 * S;
    const railZ = standFrontZ - 0.12 * S;
    const balusterGeo = makeRoundedBox(0.08 * S, railH - 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.6);
    const shieldPts = [
        [-0.24 * S, 0.28 * S], [0.24 * S, 0.28 * S],
        [0.24 * S, -0.02 * S], [0.14 * S, -0.22 * S],
        [0, -0.32 * S], [-0.14 * S, -0.22 * S], [-0.24 * S, -0.02 * S]
    ];
    const shieldGeo = makeBeveledExtrude(shieldPts, 0.07 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const innerX = sgn * (L.aisleW * 0.5 + 0.08 * S);
        const outerX = sgn * (L.standW * 0.5 - 0.12 * S);
        const spanW = Math.abs(outerX - innerX);
        const midX = (innerX + outerX) * 0.5;

        const topRail = makeMesh(`balustrade_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.11 * S, 0.15 * S, 0.025 * S, 2, 2.5)), matTimber);
        topRail.position.set(midX, baseDeckY + railH, railZ);
        const botRail = makeMesh(`balustrade_curb_${tag}`, makeRoundedBox(spanW - 0.04 * S, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5), matDarkWood);
        botRail.position.set(midX, baseDeckY + 0.05 * S, railZ);
        animGroup.add(topRail, botRail);

        const innerNewel = makeMesh(`entry_newel_${tag}`, makeRoundedBox(0.18 * S, railH + 0.18 * S, 0.18 * S, 0.03 * S, 2, 2.5), matDarkWood);
        innerNewel.position.set(innerX, baseDeckY + (railH + 0.18 * S) * 0.5, railZ);
        const newelCap = makeMesh(`entry_newel_cap_${tag}`, makeLatheProfile([[0, 0], [0.09 * S, 0.02 * S], [0.07 * S, 0.08 * S], [0.095 * S, 0.14 * S], [0.04 * S, 0.20 * S], [0, 0.24 * S]], 12), matBrass);
        newelCap.position.set(innerX, baseDeckY + railH + 0.17 * S, railZ);
        animGroup.add(innerNewel, newelCap);

        const bCount = Math.max(3, Math.round(spanW / (0.36 * S)));
        for (let b = 1; b < bCount; b++) {
            const bx = innerX + (outerX - innerX) * (b / bCount);
            const bal = makeMesh(`baluster_${tag}_${b}`, balusterGeo, matTimber);
            bal.position.set(bx, baseDeckY + railH * 0.5, railZ);
            animGroup.add(bal);
        }

        // Front Heraldic Tournament Shield + 512px Decal
        const shield = markNamedPart(makeMesh(`heraldic_shield_${tag}`, shieldGeo, matBrass));
        shield.position.set(midX, baseDeckY + railH * 0.48, standFrontZ + 0.02 * S);
        animGroup.add(shield);
        mountSurfaceDecal(`heraldic_shield_decal_${tag}`, shield, heraldryMat, [0.38 * S, 0.46 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Side Safety Rails along Tier Slope
        makeStrutBetween(`side_slope_rail_${tag}`, [outerX, baseDeckY + railH, railZ], [outerX, topTierDeckY + railH, standRearZ + 0.16 * S], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }
    balusterGeo.dispose();
    shieldGeo.dispose();

    // 5. Grand Royal Pavilion Canopy, Stripes, Finials & Skinned Swaying Banners (Structure Toggle)
    const eaveY = topTierDeckY + L.eaveClearH;
    let roofMountY = deckBaseY + rearWallH + 0.18 * S;

    if (hasRoyalCanopyAndBanners) {
        const colBaseGeo = makeRoundedBox(L.colW + 0.12 * S, 0.22 * S, L.colW + 0.12 * S, 0.03 * S, 2, 2.5);
        const colPositions = [
            [-1, 1, 'fl', -L.standW * 0.5 + 0.12 * S, railZ],
            [1, 1, 'fr', L.standW * 0.5 - 0.12 * S, railZ],
            [-1, -1, 'rl', -L.standW * 0.5 + 0.12 * S, standRearZ + 0.16 * S],
            [1, -1, 'rr', L.standW * 0.5 - 0.12 * S, standRearZ + 0.16 * S]
        ];
        if (standWidth >= 5.2) {
            colPositions.push(
                [0, -1, 'rm', 0, standRearZ + 0.16 * S]
            );
        }

        for (const [, sz, tag, cx, cz] of colPositions) {
            const colBotY = sz > 0 ? baseDeckY - 0.04 * S : deckBaseY;
            const colH = eaveY - colBotY + 0.06 * S;
            const col = markNamedPart(makeMesh(`canopy_column_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colW, 0.03 * S, 2, 2.5)), matDarkWood));
            col.position.set(cx, colBotY + colH * 0.5, cz);
            const cBase = makeMesh(`canopy_col_base_${tag}`, colBaseGeo, matStone);
            cBase.position.set(cx, colBotY + 0.10 * S, cz);
            animGroup.add(col, cBase);
        }
        colBaseGeo.dispose();

        // Eave Perimeter Beams & Knee Braces
        for (const [bTag, bz] of [['front', railZ], ['rear', standRearZ + 0.16 * S]]) {
            const eBeam = makeMesh(`canopy_eave_beam_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.20 * S, 0.22 * S, 0.24 * S, 0.035 * S, 2, 2.5)), matTimber);
            eBeam.position.set(0, eaveY, bz);
            animGroup.add(eBeam);
        }
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.standW * 0.5 - 0.12 * S);
            const sBeam = makeMesh(`canopy_side_beam_${tag}`, makeRoundedBox(0.20 * S, 0.20 * S, L.standD - 0.16 * S, 0.03 * S, 2, 2.5), matTimber);
            sBeam.position.set(sx, eaveY - 0.02 * S, (railZ + standRearZ + 0.16 * S) * 0.5);
            animGroup.add(sBeam);
            makeStrutBetween(`canopy_brace_f_${tag}`, [sx, eaveY - 0.68 * S, railZ], [sx - sgn * 0.56 * S, eaveY - 0.04 * S, railZ], 0.055 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`canopy_brace_s_${tag}`, [sx, eaveY - 0.68 * S, railZ], [sx, eaveY - 0.04 * S, railZ - 0.56 * S], 0.055 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        }

        // Flared Pavilion Roof (ridgeAxis: 'x' for +Z front eaves)
        const roofBaseY = eaveY + 0.02 * S;
        const roofMesh = markNamedPart(makeMesh('stand_canopy_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCanopyMain));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);
        addAutoCollider(roofMesh, { name: 'col_stand_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });

        // Alternating Cream Pavilion Stripes conformed to Roof Slope (Top-Down & 3/4 Polish)
        const stripeCount = standWidth >= 5.5 ? 5 : 4;
        const stripeW = (L.roofW * 0.84) / (stripeCount * 2 - 1);
        const halfD = L.roofD * 0.48;
        const stripePts = [];
        for (let k = 0; k <= 10; k++) {
            const sz = -halfD + (k / 10) * (halfD * 2);
            const sy = evalFlaredRoofY(0, sz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.52 + 0.015 * S;
            stripePts.push([sz, sy]);
        }
        for (let k = 10; k >= 0; k--) {
            const sz = -halfD + (k / 10) * (halfD * 2);
            const sy = evalFlaredRoofY(0, sz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.20;
            stripePts.push([sz, sy]);
        }
        const stripeGeo = makeBeveledExtrude(stripePts, stripeW, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
        for (let i = 0; i < stripeCount; i++) {
            const sx = -L.roofW * 0.42 + stripeW * 0.5 + i * stripeW * 2;
            const st = makeMesh(`canopy_stripe_${i + 1}`, stripeGeo, matCanopyCream);
            st.position.set(sx, roofBaseY, 0);
            animGroup.add(st);
        }
        stripeGeo.dispose();

        // Gable End Fascia Triangles matching evalFlaredRoofY(..., 'x')
        const gHalfD = (L.standD - 0.24 * S) * 0.5;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.standW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gMesh = makeMesh(`canopy_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanopyCream);
            gMesh.position.set(sgn * (L.standW * 0.47), roofBaseY, 0);
            animGroup.add(gMesh);
        }
        gableGeo.dispose();

        // Ridge Beam & 3 Gilded Brass Spire Finials
        const ridgeBeam = makeMesh('canopy_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matBrass);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.08 * S, 0);
        animGroup.add(ridgeBeam);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.02 * S], [0.08 * S, 0.10 * S],
            [0.14 * S, 0.20 * S], [0.06 * S, 0.34 * S],
            [0.08 * S, 0.44 * S], [0.02 * S, 0.68 * S], [0, 0.74 * S]
        ], 14);
        for (const [fTag, fx] of [['l', L.roofW * 0.42], ['c', 0], ['r', -L.roofW * 0.42]]) {
            const fin = makeMesh(`canopy_finial_${fTag}`, finialGeo, matBrass);
            fin.position.set(fx, roofBaseY + L.pitchH + 0.16 * S, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
        roofMountY = roofBaseY + L.pitchH + 0.24 * S;

        // Scalloped Front Valance Pelmet & Central Heraldic Crest Plaque
        const scallopCount = Math.max(6, Math.round(L.standW / (0.64 * S)));
        const scW = (L.standW + 0.12 * S) / scallopCount;
        const scGeo = makeRoundedBox(scW - 0.04 * S, 0.28 * S, 0.06 * S, 0.025 * S, 2, 2.3);
        for (let i = 0; i < scallopCount; i++) {
            const scX = -(L.standW + 0.12 * S) * 0.5 + scW * (i + 0.5);
            const sc = makeMesh(`canopy_valance_${i + 1}`, scGeo, i % 2 === 0 ? matCanopyMain : matCanopyCream);
            sc.position.set(scX, eaveY - 0.20 * S, L.roofD * 0.47);
            animGroup.add(sc);
        }
        scGeo.dispose();

        const crestBoard = markNamedPart(makeMesh('canopy_center_crest', makeRoundedBox(0.76 * S, 0.64 * S, 0.10 * S, 0.03 * S, 2, 2.4), matBrass));
        crestBoard.position.set(0, eaveY + 0.04 * S, L.roofD * 0.49);
        animGroup.add(crestBoard);
        mountSurfaceDecal('canopy_crest_decal', crestBoard, heraldryMat, [0.60 * S, 0.50 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Twin Skinned Swaying Tournament Banners (static_diorama flag_* contract)
        const bannerW = 0.54 * S;
        const bannerH = 1.48 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.standW * 0.5 + 0.26 * S);
            const barY = eaveY - 0.22 * S;
            makeStrutBetween(`banner_rod_${tag}`, [sgn * (L.standW * 0.5 - 0.10 * S), barY, railZ], [bx + sgn * 0.34 * S, barY, railZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });

            const sheetGeo = makeSubdividedSheet(bannerW, bannerH, 0.022 * S, {
                segX: 5, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
                curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
            });
            const flagRig = bindAutoSkinByAxis(`tournament_banner_${tag}`, sheetGeo, matBanner, {
                boneCount: 3, bonePrefix: `flag_${tag}`, axis: 'y', invert: true, pinRoot: true, parent: animGroup, shadow: true
            });
            flagRig.group.position.set(bx, barY - 0.02 * S, railZ);
            flagRig.mesh.receiveShadow = false;
            sheetGeo.dispose();
        }
    } else {
        // Open-Air Variant: Chunky Corner Newel Posts with Brass Finial Caps
        const cornerCapGeo = makeLatheProfile([[0, 0], [0.12 * S, 0.02 * S], [0.09 * S, 0.10 * S], [0.13 * S, 0.18 * S], [0.04 * S, 0.28 * S], [0, 0.34 * S]], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * (L.standW * 0.5 - 0.12 * S);
            const fPost = makeMesh(`corner_post_f_${tag}`, makeRoundedBox(0.22 * S, railH + 0.28 * S, 0.22 * S, 0.03 * S, 2, 2.5), matDarkWood);
            fPost.position.set(cx, baseDeckY + (railH + 0.28 * S) * 0.5, railZ);
            const fCap = makeMesh(`corner_cap_f_${tag}`, cornerCapGeo, matBrass);
            fCap.position.set(cx, baseDeckY + railH + 0.27 * S, railZ);
            animGroup.add(fPost, fCap);
        }
        cornerCapGeo.dispose();
    }

    // 6. Hero Asymmetric Accents (Clamped Strictly Inside Plinth Footprint)
    const propHalfMargin = 0.42 * S;
    const maxPropX = L.plinthW * 0.5 - propHalfMargin;
    const maxPropZ = L.plinthD * 0.5 - propHalfMargin;

    // Left-Front (+X): Wrought-Iron Tournament Brazier on Stepped Stone Pedestal
    const brazX = Math.min(L.standW * 0.42, maxPropX);
    const brazZ = Math.min(standFrontZ + 0.30 * S, maxPropZ);
    const brazPed = markNamedPart(makeMesh('brazier_pedestal', makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.04 * S, 2, 2.5, 0.88), matStone));
    brazPed.position.set(brazX, deckBaseY + 0.21 * S, brazZ);
    const brazBowl = makeMesh('brazier_bowl', makeLatheProfile([
        [0, 0], [0.14 * S, 0.02 * S], [0.12 * S, 0.12 * S],
        [0.24 * S, 0.24 * S], [0.26 * S, 0.34 * S], [0.21 * S, 0.34 * S],
        [0.18 * S, 0.22 * S], [0, 0.20 * S]
    ], 14), matIron);
    brazBowl.position.set(brazX, deckBaseY + 0.40 * S, brazZ);
    const brazEmbers = makeMesh('brazier_embers', makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0 }), matGlow, false);
    brazEmbers.position.set(brazX, deckBaseY + 0.68 * S, brazZ);
    animGroup.add(brazPed, brazBowl, brazEmbers);

    // Right-Front (-X): Herald's Announcement Lectern with Painted Scroll Decal
    const lectX = -Math.min(L.standW * 0.40, maxPropX);
    const lectZ = Math.min(standFrontZ + 0.28 * S, maxPropZ);
    const lectBase = makeMesh('herald_lectern_base', makeRoundedBox(0.42 * S, 0.12 * S, 0.42 * S, 0.03 * S, 2, 2.5), matDarkWood);
    lectBase.position.set(lectX, deckBaseY + 0.06 * S, lectZ);
    const lectPost = makeMesh('herald_lectern_post', makeRoundedBox(0.16 * S, 0.92 * S, 0.16 * S, 0.03 * S, 2, 2.5), matTimber);
    lectPost.position.set(lectX, deckBaseY + 0.54 * S, lectZ);
    const lectDesk = markNamedPart(makeMesh('herald_lectern_desk', makeRoundedBox(0.50 * S, 0.08 * S, 0.38 * S, 0.02 * S, 2, 2.4), matDarkWood));
    lectDesk.position.set(lectX, deckBaseY + 1.02 * S, lectZ);
    lectDesk.rotation.x = 0.36;
    animGroup.add(lectBase, lectPost, lectDesk);
    mountSurfaceDecal('herald_scroll_decal', lectDesk, scrollMat, [0.36 * S, 0.28 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Twin Front Warm Lanterns (Mounted on Entry Newels or Canopy Columns for Night Mode)
    const lanternY = hasRoyalCanopyAndBanners ? eaveY - 0.48 * S : baseDeckY + railH + 0.22 * S;
    const lanternZ = standFrontZ + 0.10 * S;
    const lanternBodyGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.5);
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.14 * S, 0.02 * S], [0.10 * S, 0.08 * S], [0.03 * S, 0.14 * S], [0, 0.16 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * (hasRoyalCanopyAndBanners ? L.standW * 0.5 - 0.12 * S : L.aisleW * 0.5 + 0.08 * S);
        makeStrutBetween(`lantern_bracket_${tag}`, [lx, lanternY + 0.18 * S, railZ], [lx, lanternY + 0.18 * S, lanternZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lGlow = makeMesh(`lantern_glass_${tag}`, lanternBodyGeo, matGlow, false);
        lGlow.position.set(lx, lanternY, lanternZ);
        const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron);
        lCap.position.set(lx, lanternY + 0.12 * S, lanternZ);
        animGroup.add(lGlow, lCap);
    }
    lanternBodyGeo.dispose();
    lanternCapGeo.dispose();

    // Plump Vinyl Boxwood Bushes at Rear/Side Plinth Corners
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.18, scaleY: 0.85, scaleZ: 1.12 });
    for (const [bi, bx, bz] of [
        [1, L.plinthW * 0.5 - 0.36 * S, standRearZ + 0.20 * S],
        [2, -(L.plinthW * 0.5 - 0.36 * S), standRearZ + 0.20 * S]
    ]) {
        const bush = makeMesh(`stand_bush_${bi}`, bushGeo, matTurf);
        bush.position.set(bx, deckBaseY + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckBaseY, standFrontZ + 0.34 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('seat_vip', animGroup, [0, vipSeatY + 0.08 * S, vipSeatZ + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('brazier_fx', animGroup, [brazX, deckBaseY + 0.78 * S, brazZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(subFrameColliders, { name: 'col_stand_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });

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