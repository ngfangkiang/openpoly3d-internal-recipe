// Asset: tribal_thatched_hut | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi circular tribal thatched hut diorama with multi-tiered conical palm roof, recessed woven porch, and asymmetric totem & hanging tiki lantern.
// Contracts: static_diorama | bottom-only | sockets: front_entry, roof_mount, wall_mount | colliders: 2 boxes

export const meta = {
    id: 'tribal_thatched_hut',
    name: 'Tribal Thatched Hut',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'hut', 'tribal', 'thatch', 'tropical', 'village', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_palm', options: ['sunlit_palm', 'crimson_ochre', 'jade_lagoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hutRadius: { type: 'number', group: 'proportion', default: 1.65, min: 1.4, max: 1.95, step: 0.05 },
        roofStyle: { type: 'select', group: 'structure', default: 'tiered_cone', options: ['tiered_cone', 'domed_thatch', 'steep_peak'] },
        hasTotemAndTorch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunlit Palm Hut', values: { colorway: 'sunlit_palm', accentColor: '', hutRadius: 1.65, roofStyle: 'tiered_cone', hasTotemAndTorch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Beach Shelter', values: { colorway: 'sunlit_palm', accentColor: '', hutRadius: 1.4, roofStyle: 'domed_thatch', hasTotemAndTorch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Chief Ceremonial Lodge', values: { colorway: 'crimson_ochre', accentColor: '', hutRadius: 1.95, roofStyle: 'steep_peak', hasTotemAndTorch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Lagoon Hut', values: { colorway: 'jade_lagoon', accentColor: '#FF9E2C', hutRadius: 1.75, roofStyle: 'tiered_cone', hasTotemAndTorch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Domed Pavilion', values: { colorway: 'crimson_ochre', accentColor: '#FF9E2C', hutRadius: 1.8, roofStyle: 'domed_thatch', hasTotemAndTorch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tiki_totem_pillar', 'tropical_palm_cluster', 'tribal_campfire_pit', 'woven_canoe_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_palm', 'crimson_ochre', 'jade_lagoon'], 'sunlit_palm');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hutRadius = clamp(options.hutRadius, 1.4, 1.95, 1.65);
    const roofStyle = pick(options.roofStyle, ['tiered_cone', 'domed_thatch', 'steep_peak'], 'tiered_cone');
    const hasTotemAndTorch = options.hasTotemAndTorch !== undefined ? Boolean(options.hasTotemAndTorch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hutRadius, roofStyle, hasTotemAndTorch, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunlit_palm: { plaster: '#E8D5B7', thatch: '#C89B54', bamboo: '#9C6B3F', darkWood: '#5D3A21', stone: '#767D86', earth: '#B89563', cloth: '#C94A38', clay: '#B55B3C', foliage: '#489844', glow: '#FF9E2C' },
        crimson_ochre: { plaster: '#E6CCB0', thatch: '#B88442', bamboo: '#86542F', darkWood: '#4C2D1A', stone: '#6D6E76', earth: '#A88254', cloth: '#A82E36', clay: '#9E4630', foliage: '#3E8640', glow: '#FF8C24' },
        jade_lagoon: { plaster: '#E4DFC8', thatch: '#C2A25E', bamboo: '#8F6A42', darkWood: '#4E3A26', stone: '#6A777B', earth: '#C4AF82', cloth: '#2B8C7E', clay: '#A86246', foliage: '#3B9E5C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunlit_palm;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roofPitchMult = roofStyle === 'steep_peak' ? 1.28 : (roofStyle === 'domed_thatch' ? 0.84 : 1.0);
    const rWallVal = hutRadius * S;
    const plinthHVal = 0.24 * S;
    const deckHVal = 0.14 * S;
    const deckTopYVal = plinthHVal + deckHVal;
    const wallHVal = 1.92 * S;
    const eavesYVal = deckTopYVal + wallHVal - 0.08 * S;
    const roofHVal = 2.05 * S * roofPitchMult;

    const L = strictLayout({
        S,
        rPlinth: rWallVal + 0.88 * S,
        plinthH: plinthHVal,
        rDeck: rWallVal + 0.24 * S,
        deckH: deckHVal,
        deckTopY: deckTopYVal,
        rWall: rWallVal,
        wallH: wallHVal,
        eavesY: eavesYVal,
        rRoof: rWallVal + 0.72 * S,
        roofH: roofHVal,
        doorW: 1.04 * S,
        doorH: 1.56 * S,
        doorD: 0.42 * S,
        rPost: 0.085 * S
    });

    const matPlaster = makeMat('mat_hut_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, aoMode: 'warm' });
    const matThatch = makeMat('mat_hut_thatch', 'primary_surface', { color: pal.thatch, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket', aoMode: 'warm' });
    const matBamboo = makeMat('mat_hut_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matDarkWood = makeMat('mat_hut_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.74, metalness: 0.03, microKind: 'bark' });
    const matStone = makeMat('mat_hut_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03 });
    const matEarth = makeMat('mat_hut_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02, aoMode: 'warm' });
    const matCloth = makeMat('mat_hut_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matClay = makeMat('mat_hut_clay', 'secondary_trim', { color: pal.clay, roughness: 0.48, metalness: 0.04 });
    const matBrass = makeMat('mat_hut_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matFoliage = makeMat('mat_hut_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.76, metalness: 0.02 });
    const matGlow = makeMat('mat_hut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_palm;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_plaster) matByName.mat_hut_plaster.color.set(p.plaster);
        if (matByName.mat_hut_thatch) matByName.mat_hut_thatch.color.set(p.thatch);
        if (matByName.mat_hut_bamboo) matByName.mat_hut_bamboo.color.set(p.bamboo);
        if (matByName.mat_hut_darkwood) matByName.mat_hut_darkwood.color.set(p.darkWood);
        if (matByName.mat_hut_stone) matByName.mat_hut_stone.color.set(p.stone);
        if (matByName.mat_hut_earth) matByName.mat_hut_earth.color.set(p.earth);
        if (matByName.mat_hut_cloth) matByName.mat_hut_cloth.color.set(p.cloth);
        if (matByName.mat_hut_clay) matByName.mat_hut_clay.color.set(p.clay);
        if (matByName.mat_hut_foliage) matByName.mat_hut_foliage.color.set(p.foliage);
        if (matByName.mat_hut_glow) {
            matByName.mat_hut_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_glow, g, 0.20);
            setNightEmissive(matByName.mat_hut_glow, g, 1.5);
        }
    });

    const segDrum = lodSeg(24, 16);
    const segSmall = lodSeg(12, 8);

    const plinth = markNamedPart(makeMesh('hut_plinth_rim', makeLatheProfile([
        [0, 0], [L.rPlinth * 0.98, 0], [L.rPlinth, 0.05 * S],
        [L.rPlinth * 0.99, L.plinthH - 0.04 * S], [L.rPlinth * 0.95, L.plinthH], [0, L.plinthH]
    ], segDrum), matStone));
    animGroup.add(plinth);

    const earthMound = makeMesh('hut_earth_mound', makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rPlinth - 0.08 * S, L.plinthH - 0.02 * S],
        [L.rPlinth - 0.12 * S, L.plinthH + 0.035 * S], [0, L.plinthH + 0.045 * S]
    ], segDrum), matEarth);
    animGroup.add(earthMound);

    const bambooDeck = markNamedPart(makeMesh('hut_bamboo_deck', makeLatheProfile([
        [0, L.plinthH + 0.01 * S], [L.rDeck, L.plinthH + 0.01 * S],
        [L.rDeck + 0.02 * S, L.deckTopY - 0.03 * S], [L.rDeck - 0.03 * S, L.deckTopY], [0, L.deckTopY]
    ], segDrum), matBamboo));
    animGroup.add(bambooDeck);

    const step1 = makeMesh('hut_step_1', makeRoundedBox(0.96 * S, 0.11 * S, 0.34 * S, 0.03 * S, 2, 2.4), matStone);
    step1.position.set(0, L.plinthH + 0.07 * S, L.rWall + 0.42 * S);
    const step2 = makeMesh('hut_step_2', makeRoundedBox(0.84 * S, 0.08 * S, 0.28 * S, 0.025 * S, 2, 2.4), matStone);
    step2.position.set(0.03 * S, L.plinthH + 0.05 * S, L.rWall + 0.67 * S);
    step2.rotation.y = 0.06;
    animGroup.add(step1, step2);

    const wallDrum = markNamedPart(makeMesh('hut_wall_drum', makeLatheProfile([
        [0, L.deckTopY - 0.04 * S],
        [L.rWall, L.deckTopY - 0.04 * S],
        [L.rWall * 0.99, L.deckTopY + L.wallH * 0.22],
        [L.rWall * 0.955, L.deckTopY + L.wallH * 0.65],
        [L.rWall * 0.92, L.deckTopY + L.wallH],
        [0, L.deckTopY + L.wallH]
    ], segDrum), matPlaster));
    animGroup.add(wallDrum);

    const wallDado = makeMesh('hut_wall_dado', makeLatheProfile([
        [0, L.deckTopY - 0.02 * S],
        [L.rWall + 0.035 * S, L.deckTopY - 0.02 * S],
        [L.rWall + 0.025 * S, L.deckTopY + 0.42 * S],
        [L.rWall - 0.02 * S, L.deckTopY + 0.46 * S],
        [0, L.deckTopY + 0.46 * S]
    ], segDrum), matDarkWood);
    animGroup.add(wallDado);

    const lashingLow = makeMesh('hut_lashing_low', makeLatheProfile([
        [L.rWall * 0.96, L.deckTopY + 0.44 * S],
        [L.rWall + 0.055 * S, L.deckTopY + 0.47 * S],
        [L.rWall + 0.055 * S, L.deckTopY + 0.55 * S],
        [L.rWall * 0.96, L.deckTopY + 0.58 * S]
    ], segDrum), matBamboo);
    const lashingHigh = makeMesh('hut_lashing_high', makeLatheProfile([
        [L.rWall * 0.90, L.eavesY - 0.14 * S],
        [L.rWall * 0.965, L.eavesY - 0.11 * S],
        [L.rWall * 0.965, L.eavesY - 0.02 * S],
        [L.rWall * 0.90, L.eavesY + 0.01 * S]
    ], segDrum), matBamboo);
    animGroup.add(lashingLow, lashingHigh);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.wallH + 0.08 * S, L.rPost * 2, 0.025 * S, 1, 2.5));
    const postCount = 8;
    for (let i = 0; i < postCount; i++) {
        const ang = (i + 0.5) * (Math.PI * 2 / postCount);
        const px = Math.sin(ang) * (L.rWall * 0.965);
        const pz = Math.cos(ang) * (L.rWall * 0.965);
        const post = makeMesh(`hut_post_${i}`, postGeo, matBamboo);
        post.position.set(px, L.deckTopY + L.wallH * 0.48, pz);
        post.rotation.y = ang;
        post.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(post);
    }
    postGeo.dispose();

    const roofGroup = makeGroup('hut_roof_assembly');
    animGroup.add(roofGroup);

    const makeThatchTier = (name, yBot, yTop, rBot, rTop, flareBulge) => {
        const yMid = yBot + (yTop - yBot) * 0.46;
        const rMid = (rBot + rTop) * 0.5 + flareBulge;
        const geo = makeLatheProfile([
            [0, yBot + 0.05 * S],
            [rBot * 0.82, yBot + 0.02 * S],
            [rBot, yBot],
            [rBot * 0.985, yBot + 0.10 * S],
            [rMid, yMid],
            [rTop, yTop - 0.04 * S],
            [rTop * 0.88, yTop],
            [0, yTop]
        ], segDrum);
        const mesh = markNamedPart(makeMesh(name, geo, matThatch));
        roofGroup.add(mesh);
        return mesh;
    };

    const bulgeFactor = roofStyle === 'domed_thatch' ? 0.22 * S : (roofStyle === 'steep_peak' ? -0.06 * S : 0.05 * S);
    makeThatchTier('hut_thatch_tier_1', L.eavesY - 0.12 * S, L.eavesY + L.roofH * 0.42, L.rRoof, L.rRoof * 0.68, bulgeFactor * 0.7);
    makeThatchTier('hut_thatch_tier_2', L.eavesY + L.roofH * 0.30, L.eavesY + L.roofH * 0.72, L.rRoof * 0.76, L.rRoof * 0.38, bulgeFactor * 0.5);
    makeThatchTier('hut_thatch_tier_3', L.eavesY + L.roofH * 0.62, L.eavesY + L.roofH, L.rRoof * 0.46, 0.14 * S, bulgeFactor * 0.25);

    const roofApexY = L.eavesY + L.roofH;
    const roofCap = markNamedPart(makeMesh('hut_roof_cap', makeLatheProfile([
        [0, roofApexY - 0.12 * S], [0.34 * S, roofApexY - 0.10 * S],
        [0.30 * S, roofApexY + 0.04 * S], [0.16 * S, roofApexY + 0.15 * S], [0, roofApexY + 0.18 * S]
    ], segSmall), matDarkWood));
    roofGroup.add(roofCap);

    const capBand = makeMesh('hut_roof_cap_band', makeLatheProfile([
        [0.29 * S, roofApexY - 0.08 * S], [0.36 * S, roofApexY - 0.05 * S],
        [0.36 * S, roofApexY + 0.01 * S], [0.29 * S, roofApexY + 0.03 * S]
    ], segSmall), matCloth);
    roofGroup.add(capBand);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `hut_finial_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * -0.14 * S, roofApexY + 0.04 * S, 0],
            [sgn * 0.32 * S, roofApexY + 0.56 * S, 0],
            [0.042 * S, 0.026 * S],
            matBamboo,
            { parent: roofGroup, embed: 0.04 * S }
        );
    }

    const doorFrameZ = L.rWall + 0.06 * S;
    const doorFrame = markNamedPart(makeMesh('hut_door_frame', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.11 * S, 0.16 * S, 0.022 * S), matDarkWood));
    doorFrame.position.set(0, L.deckTopY + L.doorH * 0.5, doorFrameZ);
    animGroup.add(doorFrame);

    const doorGlow = makeMesh('hut_door_glow', makeRoundedBox(L.doorW - 0.24 * S, L.doorH - 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    doorGlow.position.set(0, L.deckTopY + L.doorH * 0.5, doorFrameZ + L.doorD * 0.5 - 0.13 * S);
    animGroup.add(doorGlow);

    const doorCurtain = makeMesh('hut_door_curtain', makeRoundedBox(L.doorW - 0.18 * S, 0.24 * S, 0.08 * S, 0.02 * S, 2, 2.4), matCloth);
    doorCurtain.position.set(0, L.deckTopY + L.doorH - 0.14 * S, doorFrameZ + L.doorD * 0.5 - 0.05 * S);
    animGroup.add(doorCurtain);

    const porchZ = L.rWall + 0.52 * S;
    const porchTopY = L.deckTopY + L.doorH + 0.26 * S;
    const porchLintel = markNamedPart(makeMesh('hut_porch_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.38 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matDarkWood));
    porchLintel.position.set(0, porchTopY - 0.04 * S, porchZ);
    animGroup.add(porchLintel);

    const porchAwning = markNamedPart(makeMesh('hut_porch_awning', makeRoundedBox(L.doorW + 0.58 * S, 0.16 * S, 0.84 * S, 0.05 * S, 2, 2.35), matThatch));
    porchAwning.position.set(0, porchTopY + 0.14 * S, L.rWall + 0.36 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        const px = sgn * (L.doorW * 0.54);
        const pPost = makeMesh(`hut_porch_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, L.doorH + 0.24 * S, 0.14 * S, 0.03 * S, 1, 2.5), matBamboo);
        pPost.position.set(px, L.plinthH + (L.doorH + 0.24 * S) * 0.5, porchZ);
        animGroup.add(pPost);
        makeStrutBetween(
            `hut_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [px, L.deckTopY + L.doorH * 0.72, porchZ],
            [px, porchTopY + 0.06 * S, L.rWall + 0.08 * S],
            0.036 * S,
            matDarkWood,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    const shieldMat = makeCanvasDecal('mat_hut_tribal_shield', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.darkWood, primaryColor: '#E8B84A', accentColor: pal.cloth });
        ctx2d.strokeStyle = '#FFF2D6';
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('hut_lintel_shield', porchLintel, shieldMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.012 * S, offsetUV: [0, 0.02 * S], parent: animGroup
    });

    const winY = L.deckTopY + L.wallH * 0.54;
    const rWallWin = L.rWall * 0.957;
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.68 * S, 0.26 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlowGeo = makeRoundedBox(0.48 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.80 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (const [tag, ang] of [['l', Math.PI * 0.5], ['r', -Math.PI * 0.5], ['b', Math.PI]]) {
        const wf = makeMesh(`hut_win_frame_${tag}`, winFrameGeo, matDarkWood);
        wf.position.set(Math.sin(ang) * (rWallWin + 0.04 * S), winY, Math.cos(ang) * (rWallWin + 0.04 * S));
        wf.rotation.y = ang;
        const wg = makeMesh(`hut_win_glow_${tag}`, winGlowGeo, matGlow, false);
        wg.position.set(Math.sin(ang) * (rWallWin + 0.09 * S), winY, Math.cos(ang) * (rWallWin + 0.09 * S));
        wg.rotation.y = ang;
        const ws = makeMesh(`hut_win_sill_${tag}`, winSillGeo, matBamboo);
        ws.position.set(Math.sin(ang) * (rWallWin + 0.10 * S), winY - 0.34 * S, Math.cos(ang) * (rWallWin + 0.10 * S));
        ws.rotation.y = ang;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlowGeo.dispose(); winSillGeo.dispose();

    const jarGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.20 * S, 0.16 * S], [0.18 * S, 0.34 * S],
        [0.10 * S, 0.44 * S], [0.13 * S, 0.49 * S], [0, 0.49 * S]
    ], segSmall);
    for (const [ji, jAng, jSc] of [[1, 2.38, 1.0], [2, 2.66, 0.78]]) {
        const jar = makeMesh(`hut_clay_jar_${ji}`, jarGeo, matClay);
        jar.scale.setScalar(jSc);
        const jr = L.rWall + 0.34 * S;
        jar.position.set(Math.sin(jAng) * jr, L.plinthH + 0.02 * S, Math.cos(jAng) * jr);
        animGroup.add(jar);
    }
    jarGeo.dispose();

    const matAng = -2.42;
    const matDist = L.rWall + 0.36 * S;
    const rolledMat = makeMesh('hut_rolled_mat', makeRoundedBox(0.68 * S, 0.22 * S, 0.22 * S, 0.09 * S, 2, 2.3), matCloth);
    rolledMat.position.set(Math.sin(matAng) * matDist, L.plinthH + 0.13 * S, Math.cos(matAng) * matDist);
    rolledMat.rotation.y = matAng + Math.PI * 0.5;
    const matTie = makeMesh('hut_rolled_mat_tie', makeRoundedBox(0.10 * S, 0.24 * S, 0.24 * S, 0.02 * S, 1, 2.5), matBamboo);
    matTie.position.copy(rolledMat.position);
    matTie.rotation.copy(rolledMat.rotation);
    animGroup.add(rolledMat, matTie);

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.24, scaleY: 0.78, scaleZ: 1.12 });
    for (const [bi, bAng, bSc] of [[1, 1.28, 1.05], [2, -1.32, 0.95], [3, 1.88, 0.85], [4, -1.86, 1.0]]) {
        const bush = makeMesh(`hut_bush_${bi}`, bushGeo, matFoliage);
        bush.scale.setScalar(bSc);
        const br = L.rWall + 0.46 * S;
        bush.position.set(Math.sin(bAng) * br, L.plinthH + 0.16 * S, Math.cos(bAng) * br);
        bush.rotation.y = bAng;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const rockGeo = makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.05 });
    for (const [ri, rAng, rSc] of [[1, 0.96, 0.95], [2, -1.02, 1.1], [3, 3.05, 1.0]]) {
        const rock = makeMesh(`hut_rock_${ri}`, rockGeo, matStone);
        rock.scale.setScalar(rSc);
        const rr = L.rWall + 0.50 * S;
        rock.position.set(Math.sin(rAng) * rr, L.plinthH + 0.08 * S, Math.cos(rAng) * rr);
        rock.rotation.y = rAng;
        animGroup.add(rock);
    }
    rockGeo.dispose();

    if (hasTotemAndTorch) {
        const totAng = -0.66;
        const totR = L.rWall + 0.44 * S;
        const totX = Math.sin(totAng) * totR;
        const totZ = Math.cos(totAng) * totR;

        const totemBase = makeMesh('hut_totem_base', makeRoundedBox(0.44 * S, 0.22 * S, 0.44 * S, 0.04 * S, 2, 2.4), matStone);
        totemBase.position.set(totX, L.plinthH + 0.11 * S, totZ);
        totemBase.rotation.y = totAng;
        const totemShaft = markNamedPart(makeMesh('hut_totem_shaft', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 1.48 * S, 0.30 * S, 0.04 * S, 2, 2.5, 0.92)), matDarkWood));
        totemShaft.position.set(totX, L.plinthH + 0.92 * S, totZ);
        totemShaft.rotation.y = totAng;
        const totemCrown = makeMesh('hut_totem_crown', makeRoundedBox(0.46 * S, 0.20 * S, 0.36 * S, 0.04 * S, 2, 2.4), matCloth);
        totemCrown.position.set(totX, L.plinthH + 1.72 * S, totZ);
        totemCrown.rotation.y = totAng;
        animGroup.add(totemBase, totemShaft, totemCrown);

        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`hut_totem_wing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.42 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBamboo);
            const wx = totX + Math.cos(totAng) * sgn * 0.24 * S;
            const wz = totZ - Math.sin(totAng) * sgn * 0.24 * S;
            wing.position.set(wx, L.plinthH + 1.24 * S, wz);
            wing.rotation.y = totAng;
            wing.rotation.z = sgn * -0.18;
            animGroup.add(wing);
        }

        const totemFaceMat = makeCanvasDecal('mat_hut_totem_face', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.darkWood;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#F2C14E';
            ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.26, h * 0.16);
            ctx2d.fillRect(w * 0.58, h * 0.18, w * 0.26, h * 0.16);
            ctx2d.fillStyle = '#241812';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.29, h * 0.26, w * 0.06, 0, Math.PI * 2);
            ctx2d.arc(w * 0.71, h * 0.26, w * 0.06, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.cloth;
            ctx2d.fillRect(w * 0.18, h * 0.52, w * 0.64, h * 0.22);
            ctx2d.fillStyle = '#FFF2D6';
            for (let t = 0; t < 4; t++) {
                ctx2d.fillRect(w * (0.22 + t * 0.15), h * 0.55, w * 0.10, h * 0.16);
            }
        }, { width: 256, height: 512, roughness: 0.52, metalness: 0.05 });
        mountSurfaceDecal('hut_totem_face', totemShaft, totemFaceMat, [0.24 * S, 0.88 * S], {
            face: '+z', surfaceOffset: 0.008 * S, offsetUV: [0, 0.12 * S], parent: animGroup
        });

        const tAng = 0.64;
        const tR = L.rWall + 0.46 * S;
        const tX = Math.sin(tAng) * tR;
        const tZ = Math.cos(tAng) * tR;
        const armTipX = tX - Math.cos(tAng) * 0.34 * S;
        const armTipZ = tZ + Math.sin(tAng) * 0.34 * S;

        const torchPost = markNamedPart(makeMesh('hut_torch_post', makeRoundedBox(0.12 * S, 1.96 * S, 0.12 * S, 0.03 * S, 1, 2.5), matBamboo));
        torchPost.position.set(tX, L.plinthH + 0.98 * S, tZ);
        torchPost.rotation.y = tAng;
        animGroup.add(torchPost);

        makeStrutBetween('hut_torch_arm', [tX, L.plinthH + 1.86 * S, tZ], [armTipX, L.plinthH + 1.92 * S, armTipZ], 0.035 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('hut_torch_chain', [armTipX, L.plinthH + 1.90 * S, armTipZ], [armTipX, L.plinthH + 1.54 * S, armTipZ], 0.015 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const lanCap = makeMesh('hut_lantern_cap', makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.14 * S, 0.08 * S], [0, 0.12 * S]
        ], segSmall), matDarkWood);
        lanCap.position.set(armTipX, L.plinthH + 1.46 * S, armTipZ);
        const lanCore = markNamedPart(makeMesh('hut_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.04 * S, 2, 2.4), matGlow, false));
        lanCore.position.set(armTipX, L.plinthH + 1.34 * S, armTipZ);
        const lanBase = makeMesh('hut_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matBrass);
        lanBase.position.set(armTipX, L.plinthH + 1.20 * S, armTipZ);
        animGroup.add(lanCap, lanCore, lanBase);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.05 * S, L.rWall + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofApexY + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, porchTopY - 0.04 * S, porchZ + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addAutoCollider([plinth, wallDrum], { name: 'col_hut_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroup, { name: 'col_hut_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}