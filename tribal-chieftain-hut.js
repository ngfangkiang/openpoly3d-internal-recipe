// Asset: tribal_chieftain_hut | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi tribal chieftain lodge with battered clay drum, multi-tiered thatch dome,
// carved porch vestibule, tribal crest decal, rear amphorae, and optional totem pole & ceremonial brazier.

export const meta = {
    id: 'tribal_chieftain_hut',
    name: 'Tribal Chieftain Hut',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'hut', 'tribal', 'chieftain', 'savanna', 'thatch', 'village', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ochre_savanna', options: ['ochre_savanna', 'terracotta_sun', 'indigo_shaman'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hutRadius: { type: 'number', group: 'proportion', default: 2.15, min: 1.85, max: 2.45, step: 0.15 },
        roofTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasTotemAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ochre Chieftain Lodge', values: { colorway: 'ochre_savanna', accentColor: '', hutRadius: 2.15, roofTiers: 2, hasTotemAndBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Humble Elder Hut', values: { colorway: 'ochre_savanna', accentColor: '', hutRadius: 1.85, roofTiers: 1, hasTotemAndBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Kraal', values: { colorway: 'terracotta_sun', accentColor: '', hutRadius: 2.45, roofTiers: 3, hasTotemAndBrazier: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Firelit Shaman Lodge', values: { colorway: 'indigo_shaman', accentColor: '#FF9E2C', hutRadius: 2.15, roofTiers: 3, hasTotemAndBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Council Hut', values: { colorway: 'terracotta_sun', accentColor: '#FF6B35', hutRadius: 2.30, roofTiers: 1, hasTotemAndBrazier: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['savanna_acacia_tree', 'tribal_totem_pillar', 'savanna_camp_firepit', 'tribal_war_drum'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ochre_savanna', 'terracotta_sun', 'indigo_shaman'], 'ochre_savanna');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hutRadius = clamp(options.hutRadius, 1.85, 2.45, 2.15);
    const roofTiers = clampInt(options.roofTiers, 1, 3, 2);
    const hasTotemAndBrazier = options.hasTotemAndBrazier !== undefined ? Boolean(options.hasTotemAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hutRadius, roofTiers, hasTotemAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ochre_savanna: {
            clay: '#D49A62', earth: '#8C623D', stone: '#8B7968', thatch: '#C8A15A',
            timber: '#5E3B22', cloth: '#B83A2D', bone: '#EFE5CE', brass: '#D4A24C',
            grass: '#7B943B', glow: '#FF9E2C'
        },
        terracotta_sun: {
            clay: '#C86D4A', earth: '#7C4D36', stone: '#7E6E64', thatch: '#D6AE62',
            timber: '#4E2F1B', cloth: '#D98A2B', bone: '#F4EBD7', brass: '#DFAA44',
            grass: '#8A983E', glow: '#FF8C24'
        },
        indigo_shaman: {
            clay: '#C4A582', earth: '#6D5846', stone: '#686E78', thatch: '#B89658',
            timber: '#4A3122', cloth: '#2D4D8C', bone: '#EFE8D8', brass: '#CFA04A',
            grass: '#5F8242', glow: '#FFAE36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ochre_savanna;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        roofTiers,
        hasTotemAndBrazier,
        rWall: hutRadius * S,
        rPlinth: (hutRadius + 1.18) * S,
        plinthH: 0.28 * S,
        rStone: (hutRadius + 0.24) * S,
        stoneH: 0.34 * S,
        wallH: 2.35 * S,
        wallTaper: Math.min(0.92, Math.max(0.86, roleProfile.wallTaper || 0.89)),
        rRoofBase: (hutRadius + 0.68) * S,
        roofH: (2.05 + (roofTiers - 1) * 0.26) * S,
        porchDepth: 0.82 * S,
        porchW: 1.56 * S,
        doorW: 1.16 * S,
        doorH: 1.72 * S,
        rShield: 0.42 * S,
        rTotem: 0.19 * S,
        rBowl: 0.28 * S
    });

    const matClay = makeMat('mat_hut_clay', 'primary_surface', { color: pal.clay, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matEarth = makeMat('mat_hut_earth', 'stone_mineral', { color: pal.earth, roughness: 0.91, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_hut_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone' });
    const matThatch = makeMat('mat_hut_thatch', 'primary_surface', { color: pal.thatch, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matTimber = makeMat('mat_hut_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matCloth = makeMat('mat_hut_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBone = makeMat('mat_hut_bone', 'secondary_trim', { color: pal.bone, roughness: 0.44, metalness: 0.05, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_hut_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matGrass = makeMat('mat_hut_grass', 'primary_surface', { color: pal.grass, roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_hut_hearth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ochre_savanna;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_clay) matByName.mat_hut_clay.color.set(p.clay);
        if (matByName.mat_hut_earth) matByName.mat_hut_earth.color.set(p.earth);
        if (matByName.mat_hut_stone) matByName.mat_hut_stone.color.set(p.stone);
        if (matByName.mat_hut_thatch) matByName.mat_hut_thatch.color.set(p.thatch);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_hut_cloth) matByName.mat_hut_cloth.color.set(p.cloth);
        if (matByName.mat_hut_grass) matByName.mat_hut_grass.color.set(p.grass);
        if (matByName.mat_hut_hearth_glow) {
            matByName.mat_hut_hearth_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_hearth_glow, g, 0.22);
            setNightEmissive(matByName.mat_hut_hearth_glow, g, 1.50);
        }
    });

    // 1. Stepped Earthen Plinth & Stone Foundation Collar
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.98, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.96, L.plinthH * 0.82],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], 18);
    const plinthMesh = markNamedPart(makeMesh('hut_earth_plinth', plinthGeo, matEarth));
    animGroup.add(plinthMesh);

    const wallBaseY = L.plinthH - 0.02 * S;
    const stoneRingGeo = makeLatheProfile([
        [0, 0],
        [L.rStone, 0],
        [L.rStone * 0.99, L.stoneH * 0.72],
        [L.rStone * 0.94, L.stoneH],
        [0, L.stoneH]
    ], 18);
    const stoneRing = markNamedPart(makeMesh('hut_stone_ring', stoneRingGeo, matStone));
    stoneRing.position.set(0, wallBaseY, 0);
    animGroup.add(stoneRing);

    // 2. Battered Cylindrical Mud-Clay Drum & Timber Ribs
    const rWallTop = L.rWall * L.wallTaper;
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rWall, 0],
        [L.rWall * 1.015, L.wallH * 0.34],
        [L.rWall * 0.965, L.wallH * 0.72],
        [rWallTop, L.wallH],
        [0, L.wallH]
    ], 22);
    const clayDrum = markNamedPart(makeMesh('hut_clay_drum', drumGeo, matClay));
    clayDrum.position.set(0, wallBaseY + 0.02 * S, 0);
    animGroup.add(clayDrum);

    const dadoGeo = makeLatheProfile([
        [0, 0],
        [L.rWall + 0.055 * S, 0],
        [L.rWall + 0.048 * S, 0.56 * S],
        [L.rWall + 0.015 * S, 0.62 * S],
        [0, 0.62 * S]
    ], 20);
    const mudDado = makeMesh('hut_mud_dado', dadoGeo, matEarth);
    mudDado.position.set(0, wallBaseY + L.stoneH - 0.04 * S, 0);
    animGroup.add(mudDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH + 0.06 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    const postAngles = [0.58, 1.18, 1.82, 2.48, 3.14, -2.48, -1.82, -1.18, -0.58];
    const wallSlope = Math.atan2(L.rWall - rWallTop, L.wallH);
    for (let i = 0; i < postAngles.length; i++) {
        const ang = postAngles[i];
        const rMid = (L.rWall + rWallTop) * 0.5 + 0.01 * S;
        const post = makeMesh(`hut_timber_post_${i + 1}`, postGeo, matTimber);
        post.position.set(Math.sin(ang) * rMid, wallBaseY + L.wallH * 0.5, Math.cos(ang) * rMid);
        post.rotation.y = ang;
        post.rotateX(-wallSlope);
        animGroup.add(post);
    }
    postGeo.dispose();

    const eaveBeamGeo = makeLatheProfile([
        [0, 0],
        [rWallTop + 0.10 * S, 0],
        [rWallTop + 0.13 * S, 0.11 * S],
        [rWallTop + 0.09 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 20);
    const eaveRingBeam = makeMesh('hut_eave_ring_beam', eaveBeamGeo, matTimber);
    eaveRingBeam.position.set(0, wallBaseY + L.wallH - 0.14 * S, 0);
    animGroup.add(eaveRingBeam);

    // 3. Multi-Tiered Layered Thatch Dome Roof & Chieftain Horn Finial
    const roofBaseY = wallBaseY + L.wallH - 0.10 * S;
    const buildThatchTier = (idx, yBot, rBot, hTier, rTop) => {
        const lipH = 0.18 * S;
        const tGeo = makeLatheProfile([
            [0, 0],
            [rBot * 0.90, 0],
            [rBot, lipH * 0.45],
            [rBot * 0.99, lipH],
            [rBot * 0.78, hTier * 0.38],
            [rBot * 0.48 + rTop * 0.42, hTier * 0.72],
            [rTop, hTier],
            [0, hTier]
        ], 22);
        const tierMesh = markNamedPart(makeMesh(`hut_thatch_tier_${idx}`, tGeo, matThatch));
        tierMesh.position.set(0, yBot, 0);
        animGroup.add(tierMesh);

        const rBand = rTop + 0.04 * S;
        const bandGeo = makeLatheProfile([
            [0, 0],
            [rBand, 0],
            [rBand + 0.04 * S, 0.06 * S],
            [rBand, 0.12 * S],
            [0, 0.12 * S]
        ], 18);
        const bandMesh = makeMesh(`hut_thatch_band_${idx}`, bandGeo, matCloth);
        bandMesh.position.set(0, yBot + hTier - 0.08 * S, 0);
        animGroup.add(bandMesh);
    };

    const mainTopR = L.roofTiers > 1 ? L.rRoofBase * 0.46 : 0.22 * S;
    const mainH = L.roofTiers === 1 ? L.roofH : L.roofH * 0.56;
    buildThatchTier(1, roofBaseY, L.rRoofBase, mainH, mainTopR);

    let apexY = roofBaseY + mainH;
    if (L.roofTiers >= 2) {
        const y2 = roofBaseY + mainH - 0.22 * S;
        const r2Bot = mainTopR + 0.42 * S;
        const h2 = L.roofTiers === 2 ? L.roofH * 0.54 : L.roofH * 0.36;
        const r2Top = L.roofTiers === 2 ? 0.22 * S : L.rRoofBase * 0.28;
        buildThatchTier(2, y2, r2Bot, h2, r2Top);
        apexY = y2 + h2;
    }
    if (L.roofTiers >= 3) {
        const y3 = apexY - 0.18 * S;
        const r3Bot = L.rRoofBase * 0.28 + 0.30 * S;
        const h3 = L.roofH * 0.30;
        buildThatchTier(3, y3, r3Bot, h3, 0.20 * S);
        apexY = y3 + h3;
    }

    const finialBaseGeo = makeLatheProfile([
        [0, 0],
        [0.32 * S, 0],
        [0.36 * S, 0.12 * S],
        [0.24 * S, 0.26 * S],
        [0, 0.26 * S]
    ], 14);
    const finialBase = markNamedPart(makeMesh('hut_crown_finial_base', finialBaseGeo, matTimber));
    finialBase.position.set(0, apexY - 0.08 * S, 0);
    animGroup.add(finialBase);

    const spireGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.18 * S, 0.14 * S],
        [0.10 * S, 0.34 * S],
        [0.13 * S, 0.44 * S],
        [0.03 * S, 0.72 * S],
        [0, 0.76 * S]
    ], 12);
    const crownSpire = makeMesh('hut_crown_spire', spireGeo, matBrass);
    crownSpire.position.set(0, apexY + 0.14 * S, 0);
    animGroup.add(crownSpire);

    for (const sgn of [-1, 1]) {
        const hornPts = [
            [sgn * 0.08 * S, apexY + 0.22 * S, 0],
            [sgn * 0.34 * S, apexY + 0.24 * S, 0.04 * S],
            [sgn * 0.56 * S, apexY + 0.42 * S, 0.08 * S],
            [sgn * 0.62 * S, apexY + 0.66 * S, 0.04 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.068 * S, 0.056 * S, 0.038 * S, 0.012 * S], 12, 8, { capEnds: true });
        const horn = makeMesh(`hut_crown_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone);
        animGroup.add(horn);
    }

    // Asymmetric Smoke Vent on Upper Rear-Left Slope (Top-Down & Back-3/4 Focal)
    const ventX = -L.rRoofBase * 0.34;
    const ventZ = -L.rRoofBase * 0.32;
    const ventY = roofBaseY + mainH * 0.52;
    const smokeVent = markNamedPart(makeMesh('hut_smoke_vent_chimney', makeRoundedBox(0.38 * S, 0.64 * S, 0.38 * S, 0.05 * S, 2, 2.5, 0.86), matClay));
    smokeVent.position.set(ventX, ventY + 0.16 * S, ventZ);
    const ventCap = makeMesh('hut_smoke_vent_cap', makeRoundedBox(0.50 * S, 0.12 * S, 0.50 * S, 0.03 * S, 1, 2.5), matTimber);
    ventCap.position.set(ventX, ventY + 0.50 * S, ventZ);
    animGroup.add(smokeVent, ventCap);

    // 4. Front Ceremonial Porch, Deep Recessed Entryway & Tribal Crest Decal
    const doorZ = L.rWall + 0.04 * S;
    const doorVestibule = markNamedPart(makeMesh(
        'hut_door_vestibule',
        makeRecessedPanel(L.doorW, L.doorH, 0.34 * S, 0.14 * S, 0.22 * S, 0.025 * S),
        matTimber
    ));
    doorVestibule.position.set(0, wallBaseY + L.doorH * 0.5 + 0.04 * S, doorZ);
    animGroup.add(doorVestibule);

    const doorGlow = makeMesh('hut_door_hearth_glow', makeRoundedBox(L.doorW - 0.30 * S, L.doorH - 0.28 * S, 0.06 * S, 0.015 * S, 1, 2.6), matGlow, false);
    doorGlow.position.set(0, wallBaseY + L.doorH * 0.5 + 0.04 * S, doorZ - 0.04 * S);
    animGroup.add(doorGlow);

    const porchFrontZ = L.rWall + L.porchDepth;
    const porchPostH = 1.98 * S;
    const porchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, porchPostH, 0.18 * S, 0.03 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.porchW * 0.46);
        const pPost = markNamedPart(makeMesh(`hut_porch_post_${sgn > 0 ? 'l' : 'r'}`, porchPostGeo, matTimber));
        pPost.position.set(px, wallBaseY + porchPostH * 0.5 - 0.02 * S, porchFrontZ);
        animGroup.add(pPost);

        makeStrutBetween(
            `hut_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [px, wallBaseY + 1.44 * S, L.rWall - 0.04 * S],
            [px, wallBaseY + 1.88 * S, porchFrontZ],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }
    porchPostGeo.dispose();

    const porchLintel = markNamedPart(makeMesh(
        'hut_porch_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.porchW + 0.34 * S, 0.24 * S, 0.24 * S, 0.04 * S, 2, 2.5)),
        matTimber
    ));
    porchLintel.position.set(0, wallBaseY + porchPostH + 0.04 * S, porchFrontZ);
    animGroup.add(porchLintel);

    const porchAwning = markNamedPart(makeMesh(
        'hut_porch_awning',
        makeRoundedBox(L.porchW + 0.44 * S, 0.14 * S, L.porchDepth + 0.58 * S, 0.04 * S, 2, 2.4),
        matCloth
    ));
    porchAwning.position.set(0, wallBaseY + porchPostH + 0.24 * S, L.rWall + L.porchDepth * 0.52);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    const crestPlaque = makeMesh(
        'hut_lintel_crest_plaque',
        makeRoundedBox(0.56 * S, 0.44 * S, 0.08 * S, 0.02 * S, 2, 2.5),
        matBone
    );
    crestPlaque.position.set(0, wallBaseY + porchPostH + 0.06 * S, porchFrontZ + 0.14 * S);
    animGroup.add(crestPlaque);

    const crestDecalMat = makeCanvasDecal('mat_hut_tribal_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.bone, primaryColor: pal.cloth, accentColor: pal.timber
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('hut_tribal_crest_decal', crestPlaque, crestDecalMat, [0.44 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Twin Hanging Porch Ritual Lanterns
    const lanternGeo = makeLatheProfile([
        [0, 0],
        [0.09 * S, 0.02 * S],
        [0.12 * S, 0.12 * S],
        [0.10 * S, 0.22 * S],
        [0.05 * S, 0.26 * S],
        [0, 0.26 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const lx = sgn * (L.porchW * 0.46 + 0.22 * S);
        const lyTop = wallBaseY + porchPostH - 0.02 * S;
        const lyBot = lyTop - 0.36 * S;
        makeStrutBetween(
            `hut_lantern_chain_${sgn > 0 ? 'l' : 'r'}`,
            [lx, lyTop, porchFrontZ],
            [lx, lyBot + 0.12 * S, porchFrontZ],
            0.015 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
        );
        const lantern = makeMesh(`hut_porch_lantern_${sgn > 0 ? 'l' : 'r'}`, lanternGeo, matGlow, false);
        lantern.position.set(lx, lyBot - 0.12 * S, porchFrontZ);
        animGroup.add(lantern);
    }
    lanternGeo.dispose();

    // Non-Overlapping Stepped Entry Stones (Clamped strictly inside plinth)
    const step1Z = Math.min(L.rPlinth - 0.34 * S, porchFrontZ + 0.12 * S);
    const step1 = makeMesh('hut_entry_step_1', makeRoundedBox(1.32 * S, 0.16 * S, 0.44 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(0, L.plinthH + 0.06 * S, step1Z - 0.20 * S);
    const step2 = makeMesh('hut_entry_step_2', makeRoundedBox(1.14 * S, 0.12 * S, 0.36 * S, 0.03 * S, 2, 2.5), matStone);
    step2.position.set(0, L.plinthH + 0.04 * S, step1Z + 0.20 * S);
    animGroup.add(step1, step2);

    // 5. Side & Back Recessed Tribal Windows (4-View Completeness)
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.72 * S, 0.20 * S, 0.08 * S, 0.11 * S, 0.018 * S);
    const winGlowGeo = makeRoundedBox(0.50 * S, 0.54 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.80 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.38 * S;
    const rAtWin = L.rWall * (1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH));
    for (const [wi, ang] of [[1, Math.PI * 0.5], [2, -Math.PI * 0.5], [3, Math.PI]]) {
        const wx = Math.sin(ang) * (rAtWin + 0.03 * S);
        const wz = Math.cos(ang) * (rAtWin + 0.03 * S);
        const wf = makeMesh(`hut_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ang;
        wf.rotateX(-wallSlope);
        const wg = makeMesh(`hut_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ang) * 0.01 * S, winY, wz + Math.cos(ang) * 0.01 * S);
        wg.rotation.y = ang;
        wg.rotateX(-wallSlope);
        const ws = makeMesh(`hut_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ang) * 0.04 * S, winY - 0.37 * S, wz + Math.cos(ang) * 0.04 * S);
        ws.rotation.y = ang;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlowGeo.dispose(); winSillGeo.dispose();

    // 6. Rear Storytelling Props & Plinth Savanna Scatter (All Clamped Inside Plinth)
    const amphoraGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.24 * S, 0.22 * S],
        [0.22 * S, 0.42 * S],
        [0.11 * S, 0.56 * S],
        [0.15 * S, 0.64 * S],
        [0.09 * S, 0.64 * S],
        [0, 0.58 * S]
    ], 14);
    const rScatter = Math.min(L.rPlinth - 0.38 * S, L.rWall + 0.52 * S);
    const rearAmphora = markNamedPart(makeMesh('hut_rear_amphora', amphoraGeo, matCloth));
    rearAmphora.position.set(Math.sin(2.55) * rScatter, L.plinthH - 0.02 * S, Math.cos(2.55) * rScatter);
    animGroup.add(rearAmphora);

    const basketGeo = makeLatheProfile([
        [0, 0],
        [0.22 * S, 0],
        [0.28 * S, 0.24 * S],
        [0.25 * S, 0.40 * S],
        [0, 0.38 * S]
    ], 14);
    const rearBasket = makeMesh('hut_rear_basket', basketGeo, matThatch);
    rearBasket.position.set(Math.sin(2.15) * rScatter, L.plinthH - 0.02 * S, Math.cos(2.15) * rScatter);
    animGroup.add(rearBasket);

    const grassGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.74, scaleZ: 1.1 });
    const grassAngles = [1.35, 2.88, -2.05, -1.25];
    for (let i = 0; i < grassAngles.length; i++) {
        const ga = grassAngles[i];
        const tuft = makeMesh(`hut_grass_tuft_${i + 1}`, grassGeo, matGrass);
        tuft.position.set(Math.sin(ga) * rScatter, L.plinthH + 0.12 * S, Math.cos(ga) * rScatter);
        tuft.rotation.y = ga + (rand() - 0.5) * 0.5;
        animGroup.add(tuft);
    }
    grassGeo.dispose();

    const rockRaw = makeSmoothBlob(0.26 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.05 });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rockRaw));
    for (const [ri, ra] of [[1, -2.65], [2, 1.85]]) {
        const rock = makeMesh(`hut_savanna_boulder_${ri}`, rockGeo, matStone);
        rock.position.set(Math.sin(ra) * rScatter, L.plinthH + 0.10 * S, Math.cos(ra) * rScatter);
        rock.rotation.set((rand() - 0.5) * 0.15, ra, (rand() - 0.5) * 0.15);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 7. Hero Asymmetric Structure: Carved Chieftain Totem Pole, Ceremonial Brazier & War Shield
    if (L.hasTotemAndBrazier) {
        const rProp = Math.min(L.rPlinth - 0.44 * S, L.rWall + 0.62 * S);

        // Front-Right Carved Chieftain Totem Pole
        const totemAng = -0.68;
        const tx = Math.sin(totemAng) * rProp;
        const tz = Math.cos(totemAng) * rProp;
        const totemH = 2.55 * S;

        const totemBase = makeMesh('hut_totem_base', makeRoundedBox(0.46 * S, 0.22 * S, 0.46 * S, 0.04 * S, 2, 2.5), matStone);
        totemBase.position.set(tx, L.plinthH + 0.09 * S, tz);
        animGroup.add(totemBase);

        const totemShaftGeo = makeLatheProfile([
            [0, 0],
            [L.rTotem * 1.12, 0],
            [L.rTotem, totemH * 0.45],
            [L.rTotem * 1.08, totemH * 0.76],
            [L.rTotem * 0.92, totemH],
            [0, totemH]
        ], 12);
        const totemShaft = markNamedPart(makeMesh('hut_totem_pole', totemShaftGeo, matTimber));
        totemShaft.position.set(tx, L.plinthH + 0.16 * S, tz);
        animGroup.add(totemShaft);

        const totemMask = makeMesh('hut_totem_mask', makeRoundedBox(0.36 * S, 0.56 * S, 0.28 * S, 0.05 * S, 2, 2.4), matClay);
        totemMask.position.set(tx, L.plinthH + 1.92 * S, tz + 0.08 * S);
        totemMask.rotation.y = totemAng * 0.5;
        animGroup.add(totemMask);

        const totemDecalMat = makeCanvasDecal('mat_totem_face', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.clay, primaryColor: pal.bone, accentColor: pal.cloth
            });
        }, { width: 512, height: 512, roughness: 0.50, metalness: 0.08 });
        mountSurfaceDecal('hut_totem_face_decal', totemMask, totemDecalMat, [0.28 * S, 0.44 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        const wingPts = [[0, -0.14 * S], [0.52 * S, 0.04 * S], [0.58 * S, 0.22 * S], [0.18 * S, 0.20 * S], [0, 0.14 * S]];
        const wingGeo = makeBeveledExtrude(wingPts, 0.08 * S, 0.02 * S, { cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`hut_totem_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matCloth);
            wing.position.set(tx, L.plinthH + 2.02 * S, tz);
            wing.rotation.y = totemAng * 0.5 + (sgn < 0 ? Math.PI : 0);
            animGroup.add(wing);
        }
        wingGeo.dispose();

        // Front-Left Ceremonial Fire Brazier
        const brazAng = 0.68;
        const bx = Math.sin(brazAng) * rProp;
        const bz = Math.cos(brazAng) * rProp;

        const brazPedestal = markNamedPart(makeMesh('hut_brazier_pedestal', makeRoundedBox(0.52 * S, 0.56 * S, 0.52 * S, 0.05 * S, 2, 2.5, 0.84), matStone));
        brazPedestal.position.set(bx, L.plinthH + 0.26 * S, bz);
        animGroup.add(brazPedestal);

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [L.rBowl * 0.55, 0],
            [L.rBowl * 1.15, 0.16 * S],
            [L.rBowl, 0.28 * S],
            [L.rBowl * 0.82, 0.26 * S],
            [0, 0.14 * S]
        ], 14);
        const brazBowl = makeMesh('hut_brazier_bowl', bowlGeo, matBrass);
        brazBowl.position.set(bx, L.plinthH + 0.52 * S, bz);
        animGroup.add(brazBowl);

        const emberGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
        const brazEmbers = makeMesh('hut_brazier_embers', emberGeo, matGlow, false);
        brazEmbers.position.set(bx, L.plinthH + 0.72 * S, bz);
        animGroup.add(brazEmbers);

        // Chieftain War Shield & Crossed Spears Mounted on Front-Left Wall Drum
        const shAng = 0.88;
        const shY = wallBaseY + 1.32 * S;
        const rAtShield = L.rWall * (1 - (1 - L.wallTaper) * ((shY - wallBaseY) / L.wallH));
        const sx = Math.sin(shAng) * (rAtShield + 0.08 * S);
        const sz = Math.cos(shAng) * (rAtShield + 0.08 * S);

        const shieldGeo = makeLatheProfile([
            [0, 0],
            [L.rShield, 0],
            [L.rShield * 0.94, 0.06 * S],
            [L.rShield * 0.55, 0.11 * S],
            [0, 0.13 * S]
        ], 16);
        shieldGeo.rotateX(Math.PI * 0.5);
        const warShield = markNamedPart(makeMesh('hut_war_shield', shieldGeo, matCloth));
        warShield.position.set(sx, shY, sz);
        warShield.rotation.y = shAng;
        warShield.rotateX(-wallSlope);
        animGroup.add(warShield);

        const shieldDecalMat = makeCanvasDecal('mat_war_shield_emblem', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.cloth, primaryColor: pal.bone, accentColor: pal.brass
            });
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.44, metalness: 0.16 });
        mountSurfaceDecal('hut_war_shield_decal', warShield, shieldDecalMat, [L.rShield * 1.56, L.rShield * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });

        const txDir = Math.cos(shAng);
        const tzDir = -Math.sin(shAng);
        for (const sgn of [-1, 1]) {
            const dx = txDir * 0.52 * S * sgn;
            const dz = tzDir * 0.52 * S * sgn;
            makeStrutBetween(
                `hut_war_spear_${sgn > 0 ? 'l' : 'r'}`,
                [sx - dx, shY - 0.68 * S, sz - dz],
                [sx + dx, shY + 0.72 * S, sz + dz],
                0.028 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    // Standard Building Hardware Interface: Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, porchFrontZ + 0.32 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, apexY + 0.88 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, wallBaseY + porchPostH + 0.06 * S, porchFrontZ + 0.22 * S], [0, 0, 0], {
        accepts: ['shield', 'prop_small']
    });

    addAutoCollider([plinthMesh, clayDrum], { name: 'col_hut_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([finialBase, smokeVent], { name: 'col_hut_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([doorVestibule, porchLintel, porchAwning], { name: 'col_hut_porch', type: 'box', parentNode: animGroup, layer: 'architecture' });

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