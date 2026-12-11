// Asset: arena_tournament_pit | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Octagonal miniature diorama tournament pit with stepped stands, portcullis gatehouse, braziers & royal box.

export const meta = {
    id: 'arena_tournament_pit',
    name: 'Arena Tournament Pit',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'tournament_arena', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arena', 'tournament', 'pit', 'medieval', 'colosseum', 'fighting_ring', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'iron_cobalt', 'emerald_guild'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pitRadius: { type: 'number', group: 'proportion', default: 3.1, min: 2.6, max: 3.6, step: 0.25 },
        tierCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasRoyalBoxAndBanners: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Tournament Pit', values: { colorway: 'royal_crimson', accentColor: '', pitRadius: 3.1, tierCount: 2, hasRoyalBoxAndBanners: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Village Training Ring', values: { colorway: 'iron_cobalt', accentColor: '', pitRadius: 2.6, tierCount: 1, hasRoyalBoxAndBanners: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Colosseum Pit', values: { colorway: 'royal_crimson', accentColor: '', pitRadius: 3.6, tierCount: 3, hasRoyalBoxAndBanners: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Torchlit Championship', values: { colorway: 'emerald_guild', accentColor: '#FF9E2C', pitRadius: 3.35, tierCount: 3, hasRoyalBoxAndBanners: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Iron Gladiator Pit', values: { colorway: 'iron_cobalt', accentColor: '#D4A24C', pitRadius: 3.35, tierCount: 2, hasRoyalBoxAndBanners: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_jousting_pavilion', 'medieval_weapon_rack', 'medieval_champion_knight', 'medieval_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'iron_cobalt', 'emerald_guild'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pitRadius = clamp(options.pitRadius, 2.6, 3.6, 3.1);
    const tierCount = clampInt(options.tierCount, 1, 3, 2);
    const hasRoyalBoxAndBanners = options.hasRoyalBoxAndBanners !== undefined ? Boolean(options.hasRoyalBoxAndBanners) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pitRadius, tierCount, hasRoyalBoxAndBanners, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: { stone: '#8B9098', stoneDark: '#5A616C', sand: '#DEC18A', timber: '#7A4E2A', cloth: '#B83240', roof: '#8E2A36', brass: '#D4A24C', glow: '#FF9E2C' },
        iron_cobalt: { stone: '#7C848F', stoneDark: '#4B525E', sand: '#D7BC88', timber: '#664224', cloth: '#2E5FA8', roof: '#344B6E', brass: '#C8A458', glow: '#FFAB36' },
        emerald_guild: { stone: '#868C85', stoneDark: '#525A55', sand: '#DFC58E', timber: '#704726', cloth: '#2E7D4F', roof: '#275E42', brass: '#D8AD4E', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const TAN8 = Math.tan(Math.PI / 8);
    const COS8 = Math.cos(Math.PI / 8);
    const rPitVal = pitRadius * S;
    const parapetDVal = 0.34 * S;
    const tierDepthVal = 0.44 * S;
    const tierRiseVal = 0.34 * S;
    const rOuterWallVal = rPitVal + parapetDVal + tierCount * tierDepthVal + 0.24 * S;
    const plinthHVal = 0.28 * S;
    const sandTopYVal = plinthHVal + 0.08 * S;
    const parapetHVal = 0.78 * S;
    const outerWallHVal = parapetHVal + tierCount * tierRiseVal + 0.62 * S;

    const L = strictLayout({
        S,
        tierCount,
        hasRoyalBoxAndBanners,
        rPit: rPitVal,
        rCurb: (rPitVal + 0.08 * S) / COS8,
        parapetD: parapetDVal,
        parapetH: parapetHVal,
        tierDepth: tierDepthVal,
        tierRise: tierRiseVal,
        rOuterWall: rOuterWallVal,
        outerWallD: 0.42 * S,
        outerWallH: outerWallHVal,
        rCorner: (rOuterWallVal + 0.05 * S) / COS8,
        rPlinthVertex: (rOuterWallVal + 0.56 * S) / COS8,
        plinthH: plinthHVal,
        sandTopY: sandTopYVal,
        gateHalfSpan: 0.92 * S,
        gateTowerW: 0.72 * S,
        gateTowerH: outerWallHVal + 1.05 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofSag: roleProfile.roofSag || 0.09
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneDark = makeMat('mat_arena_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.03, weathering: 'subtle' });
    const matSand = makeMat('mat_arena_sand', 'stone_mineral', { color: pal.sand, roughness: 0.92, metalness: 0.0 });
    const matTimber = makeMat('mat_arena_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_arena_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_arena_fire_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_stone_dark) matByName.mat_arena_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_arena_sand) matByName.mat_arena_sand.color.set(p.sand);
        if (matByName.mat_arena_timber) matByName.mat_arena_timber.color.set(p.timber);
        if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
        if (matByName.mat_arena_roof) matByName.mat_arena_roof.color.set(p.roof);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
        if (matByName.mat_arena_fire_glow) {
            matByName.mat_arena_fire_glow.color.set(g);
            setDayEmissive(matByName.mat_arena_fire_glow, g, 0.35);
            setNightEmissive(matByName.mat_arena_fire_glow, g, 1.65);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthVertex, 0],
        [L.rPlinthVertex, L.plinthH - 0.05 * S],
        [L.rPlinthVertex - 0.06 * S, L.plinthH],
        [0, L.plinthH]
    ], 8);
    const plinth = markNamedPart(makeMesh('arena_plinth_base', plinthGeo, matStoneDark));
    plinth.rotation.y = Math.PI / 8;
    animGroup.add(plinth);
    plinthGeo.dispose();

    const sandGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rCurb + 0.04 * S, L.plinthH - 0.02 * S],
        [L.rCurb + 0.04 * S, L.sandTopY - 0.02 * S],
        [L.rCurb * 0.72, L.sandTopY],
        [0, L.sandTopY + 0.025 * S]
    ], 16);
    const sandFloor = markNamedPart(makeMesh('arena_sand_floor', sandGeo, matSand));
    animGroup.add(sandFloor);
    sandGeo.dispose();

    const medRadius = Math.min(1.05 * S, L.rPit * 0.36);
    const medGeo = makeLatheProfile([
        [0, L.sandTopY - 0.02 * S],
        [medRadius + 0.14 * S, L.sandTopY - 0.02 * S],
        [medRadius + 0.14 * S, L.sandTopY + 0.03 * S],
        [medRadius + 0.06 * S, L.sandTopY + 0.045 * S],
        [0, L.sandTopY + 0.045 * S]
    ], 16);
    const centerMedallion = markNamedPart(makeMesh('arena_center_medallion', medGeo, matStone));
    animGroup.add(centerMedallion);
    medGeo.dispose();

    const pitSealMat = makeCanvasDecal('mat_arena_pit_seal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.45, metalness: 0.16, clipCircle: true });
    mountSurfaceDecal('arena_pit_crest_decal', centerMedallion, pitSealMat, [medRadius * 1.72, medRadius * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const buttressGeo = makeRoundedBox(0.36 * S, L.outerWallH * 0.86, 0.28 * S, 0.04 * S, 1, 2.5, 0.84);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.46 * S, 0.04 * S, 1, 2.5));

    for (let bi = 1; bi < 8; bi++) {
        const ang = bi * Math.PI * 0.25;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);

        const rParapet = L.rPit + L.parapetD * 0.5;
        const parapetLen = 2 * rParapet * TAN8 - 0.03 * S;
        const parapet = makeMesh(`arena_parapet_bay_${bi}`, makeRoundedBox(parapetLen, L.parapetH, L.parapetD, 0.04 * S, 1, 2.45, L.wallTaper), matStone);
        parapet.position.set(sinA * rParapet, L.sandTopY + L.parapetH * 0.5 - 0.02 * S, cosA * rParapet);
        parapet.rotation.y = ang;
        animGroup.add(parapet);

        const parapetCap = makeMesh(`arena_parapet_cap_${bi}`, makeRoundedBox(parapetLen + 0.04 * S, 0.11 * S, L.parapetD + 0.08 * S, 0.03 * S, 1, 2.5), matStoneDark);
        parapetCap.position.set(sinA * rParapet, L.sandTopY + L.parapetH + 0.02 * S, cosA * rParapet);
        parapetCap.rotation.y = ang;
        animGroup.add(parapetCap);

        for (let ti = 0; ti < L.tierCount; ti++) {
            const rTier = L.rPit + L.parapetD + (ti + 0.5) * L.tierDepth;
            const tierLen = 2 * rTier * TAN8 - 0.04 * S;
            const tierTopY = L.sandTopY + L.parapetH + (ti + 0.72) * L.tierRise;
            const riserH = tierTopY - L.plinthH - 0.07 * S;

            const riser = makeMesh(`arena_tier_riser_b${bi}_t${ti + 1}`, makeRoundedBox(tierLen, riserH, L.tierDepth - 0.02 * S, 0.03 * S, 1, 2.45), matStone);
            riser.position.set(sinA * rTier, L.plinthH + riserH * 0.5 - 0.01 * S, cosA * rTier);
            riser.rotation.y = ang;
            animGroup.add(riser);

            const bench = makeMesh(`arena_tier_bench_b${bi}_t${ti + 1}`, makeRoundedBox(tierLen - 0.08 * S, 0.09 * S, L.tierDepth * 0.82, 0.02 * S, 1, 2.5), matTimber);
            bench.position.set(sinA * (rTier - 0.03 * S), tierTopY - 0.02 * S, cosA * (rTier - 0.03 * S));
            bench.rotation.y = ang;
            animGroup.add(bench);
        }

        const outerLen = 2 * L.rOuterWall * TAN8 - 0.04 * S;
        const outerWall = makeMesh(`arena_outer_wall_b${bi}`, makeRoundedBox(outerLen, L.outerWallH, L.outerWallD, 0.05 * S, 2, 2.5, L.wallTaper), matStone);
        outerWall.position.set(sinA * L.rOuterWall, L.plinthH + L.outerWallH * 0.5 - 0.02 * S, cosA * L.rOuterWall);
        outerWall.rotation.y = ang;
        animGroup.add(outerWall);

        const wallCoping = makeMesh(`arena_wall_coping_b${bi}`, makeRoundedBox(outerLen + 0.05 * S, 0.14 * S, L.outerWallD + 0.09 * S, 0.03 * S, 1, 2.5), matStoneDark);
        wallCoping.position.set(sinA * L.rOuterWall, L.plinthH + L.outerWallH + 0.04 * S, cosA * L.rOuterWall);
        wallCoping.rotation.y = ang;
        animGroup.add(wallCoping);

        if (!(L.hasRoyalBoxAndBanners && bi === 4)) {
            for (const mFrac of [-0.28, 0.28]) {
                const mOffset = outerLen * mFrac;
                const merlon = makeMesh(`arena_merlon_b${bi}_${mFrac > 0 ? 'l' : 'r'}`, merlonGeo, matStone);
                merlon.position.set(
                    sinA * L.rOuterWall + cosA * mOffset,
                    L.plinthH + L.outerWallH + 0.22 * S,
                    cosA * L.rOuterWall - sinA * mOffset
                );
                merlon.rotation.y = ang;
                animGroup.add(merlon);
            }
        }

        if (bi === 4) {
            const rearGate = markNamedPart(makeMesh('arena_rear_service_gate', makeRecessedPanel(1.18 * S, 1.32 * S, 0.26 * S, 0.12 * S, 0.18 * S, 0.025 * S), matTimber));
            rearGate.position.set(0, L.plinthH + 0.66 * S, -(L.rOuterWall + L.outerWallD * 0.5 + 0.02 * S));
            rearGate.rotation.y = Math.PI;
            animGroup.add(rearGate);
        } else {
            const buttress = makeMesh(`arena_buttress_b${bi}`, buttressGeo, matStoneDark);
            buttress.position.set(sinA * (L.rOuterWall + L.outerWallD * 0.5 + 0.06 * S), L.plinthH + L.outerWallH * 0.42, cosA * (L.rOuterWall + L.outerWallD * 0.5 + 0.06 * S));
            buttress.rotation.y = ang;
            animGroup.add(buttress);
        }
    }
    buttressGeo.dispose();
    merlonGeo.dispose();

    const pillarH = L.outerWallH + 0.34 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, pillarH, 0.62 * S, 0.06 * S, 2, 2.5, 0.92));
    const pillarCapGeo = makeRoundedBox(0.76 * S, 0.18 * S, 0.76 * S, 0.04 * S, 1, 2.5);
    const brazierBowlGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.12 * S, 0.14 * S],
        [0.28 * S, 0.24 * S],
        [0.32 * S, 0.38 * S],
        [0.24 * S, 0.38 * S],
        [0.18 * S, 0.26 * S],
        [0, 0.24 * S]
    ], 12);
    const flameGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.9, scaleY: 1.45, scaleZ: 0.9, seed: 7 });

    for (let ci = 0; ci < 8; ci++) {
        const ang = (ci + 0.5) * Math.PI * 0.25;
        const px = Math.sin(ang) * L.rCorner;
        const pz = Math.cos(ang) * L.rCorner;

        const pillar = makeMesh(`arena_corner_pillar_${ci + 1}`, pillarGeo, matStone);
        pillar.position.set(px, L.plinthH + pillarH * 0.5 - 0.02 * S, pz);
        pillar.rotation.y = ang;
        animGroup.add(pillar);

        const cap = makeMesh(`arena_corner_cap_${ci + 1}`, pillarCapGeo, matStoneDark);
        cap.position.set(px, L.plinthH + pillarH + 0.05 * S, pz);
        cap.rotation.y = ang;
        animGroup.add(cap);

        if (ci === 0 || ci === 3 || ci === 4 || ci === 7) {
            const bowl = markNamedPart(makeMesh(`arena_brazier_bowl_${ci + 1}`, brazierBowlGeo, matIron));
            bowl.position.set(px, L.plinthH + pillarH + 0.12 * S, pz);
            animGroup.add(bowl);

            const flame = makeMesh(`arena_brazier_flame_${ci + 1}`, flameGeo, matGlow, false);
            flame.position.set(px, L.plinthH + pillarH + 0.44 * S, pz);
            animGroup.add(flame);
        }
    }
    pillarGeo.dispose();
    pillarCapGeo.dispose();
    brazierBowlGeo.dispose();
    flameGeo.dispose();

    const gateZ = L.rOuterWall + 0.04 * S;
    const gateTowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateTowerW, L.gateTowerH, 0.88 * S, 0.06 * S, 2, 2.5, 0.93));
    const gateCapGeo = makeRoundedBox(L.gateTowerW + 0.16 * S, 0.22 * S, 1.04 * S, 0.04 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tower = markNamedPart(makeMesh(`arena_gate_tower_${tag}`, gateTowerGeo, matStone));
        tower.position.set(sgn * L.gateHalfSpan, L.plinthH + L.gateTowerH * 0.5 - 0.02 * S, gateZ);
        animGroup.add(tower);

        const cap = makeMesh(`arena_gate_cap_${tag}`, gateCapGeo, matStoneDark);
        cap.position.set(sgn * L.gateHalfSpan, L.plinthH + L.gateTowerH + 0.08 * S, gateZ);
        animGroup.add(cap);

        const finial = makeMesh(`arena_gate_finial_${tag}`, makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.10 * S, 0.22 * S], [0.16 * S, 0.34 * S], [0, 0.52 * S]
        ], 10), matBrass);
        finial.position.set(sgn * L.gateHalfSpan, L.plinthH + L.gateTowerH + 0.17 * S, gateZ);
        animGroup.add(finial);
    }
    gateTowerGeo.dispose();
    gateCapGeo.dispose();

    const gatePortalW = (L.gateHalfSpan * 2 - L.gateTowerW) + 0.12 * S;
    const gatePortalH = Math.min(1.68 * S, L.outerWallH - 0.12 * S);
    const gatePortal = markNamedPart(makeMesh('arena_gate_portal', makeRecessedPanel(gatePortalW, gatePortalH, 0.52 * S, 0.14 * S, 0.34 * S, 0.03 * S), matStoneDark));
    gatePortal.position.set(0, L.plinthH + gatePortalH * 0.5 - 0.01 * S, gateZ);
    animGroup.add(gatePortal);

    const gateLintelH = 0.72 * S;
    const gateLintel = markNamedPart(makeMesh('arena_gate_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.gateHalfSpan * 2 + 0.14 * S, gateLintelH, 0.74 * S, 0.05 * S, 2, 2.5)), matStone));
    gateLintel.position.set(0, L.plinthH + gatePortalH + gateLintelH * 0.5 - 0.04 * S, gateZ);
    animGroup.add(gateLintel);

    const gateLintelCap = makeMesh('arena_gate_lintel_cap', makeRoundedBox(L.gateHalfSpan * 2 + 0.24 * S, 0.14 * S, 0.86 * S, 0.03 * S, 1, 2.5), matStoneDark);
    gateLintelCap.position.set(0, L.plinthH + gatePortalH + gateLintelH + 0.02 * S, gateZ);
    animGroup.add(gateLintelCap);

    const gateCrestMat = makeCanvasDecal('mat_arena_gate_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.cloth, primaryColor: pal.brass, accentColor: pal.stoneDark });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.20 });
    mountSurfaceDecal('arena_gate_lintel_crest', gateLintel, gateCrestMat, [0.56 * S, 0.56 * S], {
        face: '+z', surfaceOffset: 0.014 * S, parent: animGroup
    });

    const portBarH = gatePortalH * 0.56;
    const portBaseY = L.plinthH + gatePortalH - portBarH * 0.5 - 0.08 * S;
    const vBarGeo = makeRoundedBox(0.05 * S, portBarH, 0.05 * S, 0.01 * S, 1, 2.6);
    for (let vi = 0; vi < 4; vi++) {
        const vx = (-0.39 + vi * 0.26) * S;
        const vBar = makeMesh(`arena_portcullis_vbar_${vi + 1}`, vBarGeo, matIron);
        vBar.position.set(vx, portBaseY, gateZ + 0.14 * S);
        animGroup.add(vBar);
    }
    vBarGeo.dispose();

    const hBarGeo = makeRoundedBox(gatePortalW - 0.22 * S, 0.055 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    for (let hi = 0; hi < 2; hi++) {
        const hBar = makeMesh(`arena_portcullis_hbar_${hi + 1}`, hBarGeo, matIron);
        hBar.position.set(0, portBaseY - 0.18 * S + hi * 0.36 * S, gateZ + 0.17 * S);
        animGroup.add(hBar);
    }
    hBarGeo.dispose();

    const step1 = makeMesh('arena_entry_step_1', makeRoundedBox(gatePortalW + 0.44 * S, 0.14 * S, 0.34 * S, 0.025 * S, 1, 2.5), matStone);
    step1.position.set(0, L.plinthH + 0.06 * S, gateZ + 0.42 * S);
    const step2 = makeMesh('arena_entry_step_2', makeRoundedBox(gatePortalW + 0.16 * S, 0.14 * S, 0.52 * S, 0.025 * S, 1, 2.5), matStone);
    step2.position.set(0, L.sandTopY + 0.04 * S, L.rPit + 0.14 * S);
    animGroup.add(step1, step2);

    const barrierGeo = makeRoundedBox(0.92 * S, 0.56 * S, 0.18 * S, 0.03 * S, 1, 2.5);
    for (const [idx, bx, bz, rotY] of [
        [1, -L.rPit * 0.42, -L.rPit * 0.28, 0.42 + (rand() - 0.5) * 0.08],
        [2, L.rPit * 0.44, L.rPit * 0.26, -0.58 + (rand() - 0.5) * 0.08]
    ]) {
        const barrier = makeMesh(`arena_pit_barrier_${idx}`, barrierGeo, matTimber);
        barrier.position.set(bx, L.sandTopY + 0.26 * S, bz);
        barrier.rotation.set((rand() - 0.5) * 0.04, rotY, (rand() - 0.5) * 0.04);
        animGroup.add(barrier);
    }
    barrierGeo.dispose();

    let roofMountPos = [0, L.plinthH + L.gateTowerH + 0.22 * S, gateZ];

    if (L.hasRoyalBoxAndBanners) {
        const boxW = Math.min(2.6 * S, 2 * L.rOuterWall * TAN8 * 0.92);
        const boxD = 1.28 * S;
        const boxBaseY = L.plinthH + L.outerWallH + 0.06 * S;
        const boxZ = -(L.rOuterWall - 0.14 * S);
        const boxPostH = 1.18 * S;
        const boxPitchH = 0.78 * S;

        const boxDeck = markNamedPart(makeMesh('arena_royal_box_deck', makeRoundedBox(boxW, 0.18 * S, boxD, 0.03 * S, 1, 2.5), matTimber));
        boxDeck.position.set(0, boxBaseY + 0.08 * S, boxZ);
        animGroup.add(boxDeck);

        const boxDrape = makeMesh('arena_royal_box_drape', makeSubdividedSheet(boxW - 0.24 * S, 0.58 * S, 0.04 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.94, curveZ: 0.04 * S, pleatAmp: 0.025 * S, pleatCount: 4, centered: false
        }), matCloth);
        boxDrape.position.set(0, boxBaseY + 0.12 * S, boxZ + boxD * 0.5 + 0.02 * S);
        animGroup.add(boxDrape);

        const rPostGeo = makeRoundedBox(0.14 * S, boxPostH, 0.14 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`arena_royal_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rPostGeo, matTimber);
                post.position.set(sx * (boxW * 0.44), boxBaseY + 0.14 * S + boxPostH * 0.5, boxZ + sz * (boxD * 0.42));
                animGroup.add(post);
            }
        }
        rPostGeo.dispose();

        const rRoofW = boxW + 0.42 * S;
        const rRoofD = boxD + 0.42 * S;
        const rRoofY = boxBaseY + 0.12 * S + boxPostH;
        const rRoof = markNamedPart(makeMesh('arena_royal_canopy_roof', makeFlaredRoof(rRoofW, boxPitchH, rRoofD, 0.12 * S, L.roofSag * S, { ridgeAxis: 'x' }), matRoof));
        rRoof.position.set(0, rRoofY, boxZ);
        animGroup.add(rRoof);

        const rRidge = makeMesh('arena_royal_ridge', makeRoundedBox(rRoofW + 0.12 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5), matBrass);
        rRidge.position.set(0, rRoofY + boxPitchH + 0.05 * S, boxZ);
        animGroup.add(rRidge);

        const gHalfD = boxD * 0.45;
        const gPts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -gHalfD + (k / 6) * gHalfD * 2;
            const gy = evalFlaredRoofY(boxW * 0.44, gz, rRoofW, boxPitchH, rRoofD, L.roofSag * S, 'x') + 0.03 * S;
            gPts.push([gz, gy]);
        }
        gPts.push([gHalfD, -0.02 * S]);
        const rGableGeo = makeBeveledExtrude(gPts, 0.12 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gMesh = makeMesh(`arena_royal_gable_${sgn > 0 ? 'l' : 'r'}`, rGableGeo, matCloth);
            gMesh.position.set(sgn * (boxW * 0.43), rRoofY, boxZ);
            animGroup.add(gMesh);
        }
        rGableGeo.dispose();

        roofMountPos = [0, rRoofY + boxPitchH + 0.16 * S, boxZ];

        const bannerSheetGeo = makeSubdividedSheet(0.42 * S, 1.05 * S, 0.03 * S, {
            segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.08 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: false
        });
        for (const [bIdx, bx, by, bz, ry] of [
            [1, L.gateHalfSpan, L.plinthH + L.gateTowerH - 0.12 * S, gateZ + 0.46 * S, 0],
            [2, -L.gateHalfSpan, L.plinthH + L.gateTowerH - 0.12 * S, gateZ + 0.46 * S, 0],
            [3, -(L.rOuterWall + 0.16 * S), L.plinthH + L.outerWallH + 1.08 * S, 0, -Math.PI * 0.5]
        ]) {
            if (bIdx === 3) {
                makeStrutBetween('arena_flank_banner_pole', [bx, L.plinthH + L.outerWallH - 0.04 * S, bz], [bx, by + 0.24 * S, bz], 0.045 * S, matIron, { parent: animGroup, embed: 0.04 * S });
                makeStrutBetween('arena_flank_banner_cross', [bx, by + 0.04 * S, bz - 0.28 * S], [bx, by + 0.04 * S, bz + 0.28 * S], 0.03 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
            } else {
                makeStrutBetween(`arena_gate_banner_cross_${bIdx}`, [bx - 0.26 * S, by + 0.04 * S, bz], [bx + 0.26 * S, by + 0.04 * S, bz], 0.03 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
            }
            const banner = markNamedPart(makeMesh(`arena_heraldic_banner_${bIdx}`, bannerSheetGeo, matCloth));
            banner.position.set(bx, by, bz);
            banner.rotation.y = ry;
            animGroup.add(banner);
        }
        bannerSheetGeo.dispose();

        const rackX = L.rPit - 0.28 * S;
        const rackBase = markNamedPart(makeMesh('arena_weapon_rack_base', makeRoundedBox(0.28 * S, 0.14 * S, 1.08 * S, 0.02 * S, 1, 2.5), matTimber));
        rackBase.position.set(rackX, L.sandTopY + 0.05 * S, 0);
        animGroup.add(rackBase);
        for (const sz of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(`arena_rack_post_${sz > 0 ? 'f' : 'b'}`, [rackX, L.sandTopY + 0.06 * S, sz], [rackX, L.sandTopY + 0.78 * S, sz], 0.04 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }
        makeStrutBetween('arena_rack_rail', [rackX, L.sandTopY + 0.62 * S, -0.46 * S], [rackX, L.sandTopY + 0.62 * S, 0.46 * S], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        for (const [sIdx, dz] of [[1, -0.22 * S], [2, 0.02 * S], [3, 0.24 * S]]) {
            makeStrutBetween(`arena_rack_spear_${sIdx}`, [rackX - 0.08 * S, L.sandTopY + 0.06 * S, dz], [rackX + 0.06 * S, L.sandTopY + 1.18 * S, dz + 0.04 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, gateZ + 0.68 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, roofMountPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.sandTopY + 0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_impact', 'vfx_status'] });

    const ringColHalf = (L.rOuterWall + 0.28 * S);
    const wallThickCol = (L.rOuterWall - L.rPit + 0.46 * S) * 0.5;
    const wallMidR = (L.rOuterWall + L.rPit) * 0.5;
    const wallMidY = L.plinthH + L.outerWallH * 0.5;

    addCollider({ name: 'col_arena_floor', type: 'box', parentNode: animGroup, center: [0, L.sandTopY * 0.5, 0], halfExtents: [ringColHalf, L.sandTopY * 0.5, ringColHalf], layer: 'terrain' });
    addCollider({ name: 'col_arena_wall_n', type: 'box', parentNode: animGroup, center: [0, wallMidY, -wallMidR], halfExtents: [ringColHalf, L.outerWallH * 0.5, wallThickCol], layer: 'architecture' });
    addCollider({ name: 'col_arena_wall_s', type: 'box', parentNode: animGroup, center: [0, wallMidY, wallMidR], halfExtents: [ringColHalf, L.outerWallH * 0.5, wallThickCol], layer: 'architecture' });
    addCollider({ name: 'col_arena_wall_e', type: 'box', parentNode: animGroup, center: [wallMidR, wallMidY, 0], halfExtents: [wallThickCol, L.outerWallH * 0.5, ringColHalf], layer: 'architecture' });
    addCollider({ name: 'col_arena_wall_w', type: 'box', parentNode: animGroup, center: [-wallMidR, wallMidY, 0], halfExtents: [wallThickCol, L.outerWallH * 0.5, ringColHalf], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}