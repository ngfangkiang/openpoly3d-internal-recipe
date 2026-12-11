// Asset: wishing_well | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stone wishing well with watertight recessed shaft, articulated windlass crank, hanging bucket, flared shingle roof, and optional lantern & ivy.
// Rig: static_diorama + autonomous windlass_pivot (X-axis crank) | Sockets: front_entry, roof_mount, interior_socket.

export const meta = {
    id: 'wishing_well',
    name: 'Medieval Wishing Well',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_source', 'rotary_crank', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['well', 'wishing_well', 'medieval', 'village', 'fantasy', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_oak', options: ['moss_oak', 'royal_slate', 'autumn_hearth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wellHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.76, max: 1.12, step: 0.06 },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled_shingle', options: ['gabled_shingle', 'hipped_spire'] },
        hasLanternAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moss Oak Well',
            values: { colorway: 'moss_oak', accentColor: '', wellHeight: 0.92, roofStyle: 'gabled_shingle', hasLanternAndVines: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Hamlet Well',
            values: { colorway: 'moss_oak', accentColor: '', wellHeight: 0.76, roofStyle: 'gabled_shingle', hasLanternAndVines: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Spire Well',
            values: { colorway: 'royal_slate', accentColor: '', wellHeight: 1.12, roofStyle: 'hipped_spire', hasLanternAndVines: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Wishing Well',
            values: { colorway: 'royal_slate', accentColor: '#FF9E2C', wellHeight: 0.98, roofStyle: 'gabled_shingle', hasLanternAndVines: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Autumn Spire Well',
            values: { colorway: 'autumn_hearth', accentColor: '#FF9E2C', wellHeight: 0.88, roofStyle: 'hipped_spire', hasLanternAndVines: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['medieval_market_stall', 'village_lantern_post', 'stone_garden_bench', 'wooden_water_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_oak', 'royal_slate', 'autumn_hearth'], 'moss_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wellHeight = clamp(options.wellHeight, 0.76, 1.12, 0.92);
    const roofStyle = pick(options.roofStyle, ['gabled_shingle', 'hipped_spire'], 'gabled_shingle');
    const hasLanternAndVines = options.hasLanternAndVines !== undefined ? Boolean(options.hasLanternAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wellHeight, roofStyle, hasLanternAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_oak: {
            stone: '#7E8690', stoneDark: '#646C76', timber: '#7A502C', timberLight: '#9E6E42',
            roof: '#4C5E73', foliage: '#529E46', water: '#3BB8D8', glow: '#FF9E2C', magic: '#4EE6FF'
        },
        royal_slate: {
            stone: '#838A96', stoneDark: '#5C6470', timber: '#5C3C24', timberLight: '#825838',
            roof: '#354A68', foliage: '#3B8C5A', water: '#38A8D8', glow: '#FFAD3B', magic: '#00E5FF'
        },
        autumn_hearth: {
            stone: '#8C8278', stoneDark: '#6A6159', timber: '#6E4224', timberLight: '#9A6338',
            roof: '#8A3E36', foliage: '#C66A2E', water: '#46B4C8', glow: '#FF9E2C', magic: '#62E2FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isSpire = roofStyle === 'hipped_spire';
    const L = strictLayout({
        S,
        plinthH: 0.20 * S,
        rPlinth: 1.42 * S,
        rWellOuter: 0.78 * S,
        rWellInner: 0.56 * S,
        wellH: wellHeight * S,
        postH: 1.32 * S,
        postW: 0.15 * S,
        postOffsetX: 0.80 * S,
        rDrum: 0.11 * S,
        rBucketTop: 0.19 * S,
        rBucketBot: 0.14 * S,
        bucketH: 0.30 * S,
        roofW: (isSpire ? 2.18 : 2.38) * S,
        roofD: (isSpire ? 2.18 : 1.92) * S,
        pitchH: (isSpire ? 1.18 : 0.88) * S,
        roofThick: 0.12 * S,
        roofSag: (roleProfile.roofSag || 0.08) * S
    });

    const matStone = makeMat('mat_well_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_well_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_well_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matTimberLight = makeMat('mat_well_timber_light', 'wood_natural', {
        color: pal.timberLight, roughness: 0.72, metalness: 0.02
    });
    const matRoof = makeMat('mat_well_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.64, metalness: 0.05, microKind: 'roof_tiles'
    });
    const matRope = makeMat('mat_well_rope', 'cloth_accent', {
        color: '#C6A372', roughness: 0.84, metalness: 0.01, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_well_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_well_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_well_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matWater = makeMat('mat_well_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14,
        emissive: pal.magic, emissiveIntensity: nightMode ? 0.55 : 0.06,
        dayEmissive: pal.magic, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.magic, nightEmissiveIntensity: 0.55
    });
    const matGlow = makeMat('mat_well_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
        if (matByName.mat_well_stone_dark) matByName.mat_well_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_well_timber) matByName.mat_well_timber.color.set(p.timber);
        if (matByName.mat_well_timber_light) matByName.mat_well_timber_light.color.set(p.timberLight);
        if (matByName.mat_well_roof) matByName.mat_well_roof.color.set(p.roof);
        if (matByName.mat_well_foliage) matByName.mat_well_foliage.color.set(p.foliage);
        if (matByName.mat_well_water) {
            matByName.mat_well_water.color.set(p.water);
            setDayEmissive(matByName.mat_well_water, p.magic, 0.06);
            setNightEmissive(matByName.mat_well_water, p.magic, 0.55);
        }
        if (matByName.mat_well_lantern_glow) {
            matByName.mat_well_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_well_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_well_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Plinth Base (Watertight Lathe)
    const plinthProfile = [
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.65],
        [L.rPlinth * 0.96, L.plinthH], [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('well_stone_plinth', makeLatheProfile(plinthProfile, 16), matStoneDark));
    animGroup.add(plinthMesh);

    const curbProfile = [
        [0, L.plinthH - 0.02 * S], [L.rWellOuter + 0.16 * S, L.plinthH - 0.02 * S],
        [L.rWellOuter + 0.14 * S, L.plinthH + 0.07 * S], [0, L.plinthH + 0.07 * S]
    ];
    const curbMesh = makeMesh('well_base_curb', makeLatheProfile(curbProfile, 16), matStone);
    animGroup.add(curbMesh);

    // 2. Watertight Recessed Stone Well Drum + Water + Wishing Coins
    const drumBaseY = L.plinthH + 0.02 * S;
    const drumTopY = drumBaseY + L.wellH;
    const shaftFloorY = drumBaseY + L.wellH * 0.36;
    const wellDrumProfile = [
        [0, drumBaseY],
        [L.rWellOuter + 0.02 * S, drumBaseY],
        [L.rWellOuter, drumBaseY + L.wellH * 0.50],
        [L.rWellOuter - 0.02 * S, drumTopY],
        [L.rWellInner, drumTopY],
        [L.rWellInner, shaftFloorY],
        [0, shaftFloorY]
    ];
    const wellDrumMesh = markNamedPart(makeMesh('well_stone_drum', makeLatheProfile(wellDrumProfile, 20), matStone));
    animGroup.add(wellDrumMesh);

    const waterY = drumBaseY + L.wellH * 0.62;
    const waterGeo = makeLatheProfile([
        [0, waterY - 0.05 * S], [L.rWellInner + 0.015 * S, waterY - 0.05 * S],
        [L.rWellInner + 0.015 * S, waterY], [0, waterY]
    ], 18);
    const waterMesh = markNamedPart(makeMesh('well_water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);

    // Coping Rim Stones & Protruding Ashlar Masonry
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.12 * S, 0.28 * S, 0.03 * S, 2, 2.4));
    const copingCount = 10;
    for (let i = 0; i < copingCount; i++) {
        const ang = (i / copingCount) * Math.PI * 2 + 0.15;
        const rCop = (L.rWellOuter + L.rWellInner) * 0.5 + (rand() - 0.5) * 0.016 * S;
        const stone = makeMesh(`well_coping_stone_${i + 1}`, copingGeo, i % 2 === 0 ? matStone : matStoneDark);
        stone.position.set(Math.cos(ang) * rCop, drumTopY + 0.04 * S, Math.sin(ang) * rCop);
        stone.rotation.set((rand() - 0.5) * 0.04, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.04);
        animGroup.add(stone);
    }
    copingGeo.dispose();

    const ashlarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.18 * S, 0.14 * S, 0.025 * S, 1, 2.45));
    const ashlarCount = 8;
    for (let i = 0; i < ashlarCount; i++) {
        const ang = (i / ashlarCount) * Math.PI * 2 + (i % 2 === 0 ? 0.2 : 0.55);
        const yRow = drumBaseY + L.wellH * (i % 2 === 0 ? 0.34 : 0.68);
        const ashlar = makeMesh(`well_ashlar_block_${i + 1}`, ashlarGeo, i % 3 === 0 ? matStoneDark : matStone);
        ashlar.position.set(Math.cos(ang) * (L.rWellOuter - 0.015 * S), yRow, Math.sin(ang) * (L.rWellOuter - 0.015 * S));
        ashlar.rotation.set(0, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.05);
        animGroup.add(ashlar);
    }
    ashlarGeo.dispose();

    const coinGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.014 * S], [0, 0.014 * S]], 10);
    for (const [ci, cx, cy, cz] of [
        [1, 0.16 * S, waterY - 0.004 * S, 0.22 * S],
        [2, -0.20 * S, waterY - 0.004 * S, 0.12 * S],
        [3, 0.18 * S, drumTopY + 0.095 * S, L.rWellOuter * 0.85]
    ]) {
        const coin = makeMesh(`wishing_coin_${ci}`, coinGeo, matBrass);
        coin.position.set(cx, cy, cz);
        animGroup.add(coin);
    }
    coinGeo.dispose();

    // 3. Timber Support Posts, Iron Straps & Knee Braces
    const postBotY = L.plinthH + 0.02 * S;
    const roofBaseY = drumTopY + L.postH;
    const postTotalH = roofBaseY - postBotY + 0.08 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postTotalH, L.postW, 0.025 * S, 2, 2.5));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.06 * S, 0.18 * S, L.postW + 0.06 * S, 0.02 * S, 1, 2.5));
    const strapGeo = makeRoundedBox(L.postW + 0.024 * S, 0.065 * S, L.postW + 0.024 * S, 0.012 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postOffsetX;
        const post = markNamedPart(makeMesh(`well_timber_post_${tag}`, postGeo, matTimber));
        post.position.set(px, postBotY + postTotalH * 0.5, 0);
        const shoe = makeMesh(`well_post_shoe_${tag}`, shoeGeo, matStoneDark);
        shoe.position.set(px, postBotY + 0.09 * S, 0);
        const strap = makeMesh(`well_post_strap_${tag}`, strapGeo, matIron);
        strap.position.set(px, drumTopY + 0.06 * S, 0);
        animGroup.add(post, shoe, strap);

        // Diagonal timber braces to roof beams
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `well_knee_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [px, roofBaseY - 0.44 * S, 0],
                [px, roofBaseY - 0.02 * S, sz * 0.44 * S],
                0.042 * S, matTimberLight, { parent: animGroup, embed: 0.025 * S }
            );
        }
    }
    postGeo.dispose(); shoeGeo.dispose(); strapGeo.dispose();

    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postOffsetX * 2 + 0.34 * S, 0.13 * S, 0.14 * S, 0.02 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`well_eave_beam_${sz > 0 ? 'f' : 'b'}`, tieBeamGeo, matTimber);
        beam.position.set(0, roofBaseY - 0.03 * S, sz * 0.46 * S);
        animGroup.add(beam);
    }
    tieBeamGeo.dispose();

    // 4. Articulated Windlass Crank Pivot (Zeroed Rest Pose) + Rope + Bucket
    const windlassY = drumTopY + L.postH * 0.48;
    const windlassPivot = mountPivotAtLocal('windlass_pivot', animGroup, [0, windlassY, 0], {
        role: 'winch_crank',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    });
    const windlassOffset = makeOffsetGroup(windlassPivot, 'windlass_offset', { rot: [0.42, 0, 0] });

    const drumSpan = L.postOffsetX * 2 - L.postW * 0.85;
    const drumGeo = makeLatheProfile([
        [0, -drumSpan * 0.5], [L.rDrum * 0.55, -drumSpan * 0.5],
        [L.rDrum, -drumSpan * 0.42], [L.rDrum, drumSpan * 0.42],
        [L.rDrum * 0.55, drumSpan * 0.5], [0, drumSpan * 0.5]
    ], 16);
    const windlassDrum = markNamedPart(makeMesh('well_windlass_drum', drumGeo, matTimberLight));
    windlassDrum.rotation.z = -Math.PI * 0.5;
    windlassOffset.add(windlassDrum);

    const coilSpan = drumSpan * 0.48;
    const ropeCoilGeo = makeLatheProfile([
        [0, -coilSpan * 0.5], [L.rDrum + 0.026 * S, -coilSpan * 0.46],
        [L.rDrum + 0.034 * S, -coilSpan * 0.22], [L.rDrum + 0.028 * S, 0],
        [L.rDrum + 0.034 * S, coilSpan * 0.22], [L.rDrum + 0.026 * S, coilSpan * 0.46],
        [0, coilSpan * 0.5]
    ], 16);
    const ropeCoil = makeMesh('well_rope_coil', ropeCoilGeo, matRope);
    ropeCoil.rotation.z = -Math.PI * 0.5;
    windlassOffset.add(ropeCoil);

    // Iron axle & hand crank on +X side
    const crankArmX = L.postOffsetX + L.postW * 0.5 + 0.08 * S;
    makeStrutBetween('well_windlass_axle', [-L.postOffsetX - 0.08 * S, 0, 0], [crankArmX, 0, 0], 0.028 * S, matIron, { parent: windlassOffset, embed: 0.015 * S });
    makeStrutBetween('well_crank_arm', [crankArmX, 0, 0], [crankArmX, 0.24 * S, 0], 0.024 * S, matIron, { parent: windlassOffset, embed: 0.015 * S });
    const handleGeo = makeLatheProfile([[0, 0], [0.030 * S, 0.01 * S], [0.036 * S, 0.09 * S], [0.030 * S, 0.17 * S], [0, 0.18 * S]], 12);
    const crankHandle = markNamedPart(makeMesh('well_crank_handle', handleGeo, matTimber));
    crankHandle.position.set(crankArmX - 0.01 * S, 0.24 * S, 0);
    crankHandle.rotation.z = -Math.PI * 0.5;
    windlassOffset.add(crankHandle);

    // Static bearing brackets on posts
    const bearingGeo = makeRoundedBox(0.05 * S, 0.16 * S, 0.16 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const br = makeMesh(`well_axle_bearing_${sgn > 0 ? 'l' : 'r'}`, bearingGeo, matIron);
        br.position.set(sgn * (L.postOffsetX + L.postW * 0.5), windlassY, 0);
        animGroup.add(br);
    }
    bearingGeo.dispose();

    // Hanging Rope & Wooden Water Bucket
    const bucketTopY = drumTopY + 0.18 * S;
    const bucketBotY = bucketTopY - L.bucketH;
    const bailApexY = bucketTopY + 0.13 * S;
    makeStrutBetween('well_drop_rope', [0, windlassY - L.rDrum * 0.5, 0], [0, bailApexY, 0], 0.018 * S, matRope, { parent: animGroup, embed: 0.015 * S });

    const bucketGeo = makeLatheProfile([
        [0, bucketBotY], [L.rBucketBot, bucketBotY], [L.rBucketTop, bucketTopY],
        [L.rBucketTop - 0.025 * S, bucketTopY], [L.rBucketBot - 0.022 * S, bucketBotY + 0.04 * S],
        [0, bucketBotY + 0.04 * S]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('well_wooden_bucket', bucketGeo, matTimberLight));
    animGroup.add(bucketMesh);

    const bucketWaterGeo = makeLatheProfile([
        [0, bucketTopY - 0.08 * S], [L.rBucketTop - 0.02 * S, bucketTopY - 0.08 * S],
        [L.rBucketTop - 0.02 * S, bucketTopY - 0.04 * S], [0, bucketTopY - 0.04 * S]
    ], 14);
    animGroup.add(makeMesh('well_bucket_water', bucketWaterGeo, matWater, false));

    for (const [hi, frac] of [[1, 0.26], [2, 0.78]]) {
        const yH = bucketBotY + L.bucketH * frac;
        const rH = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * frac + 0.008 * S;
        const hoopGeo = makeLatheProfile([
            [rH - 0.012 * S, yH - 0.016 * S], [rH, yH - 0.016 * S],
            [rH, yH + 0.016 * S], [rH - 0.012 * S, yH + 0.016 * S],
            [rH - 0.012 * S, yH - 0.016 * S]
        ], 16);
        animGroup.add(makeMesh(`well_bucket_hoop_${hi}`, hoopGeo, matIron));
    }

    const bailPts = [
        [-L.rBucketTop + 0.01 * S, bucketTopY - 0.02 * S, 0],
        [-L.rBucketTop * 0.72, bailApexY - 0.02 * S, 0],
        [0, bailApexY, 0],
        [L.rBucketTop * 0.72, bailApexY - 0.02 * S, 0],
        [L.rBucketTop - 0.01 * S, bucketTopY - 0.02 * S, 0]
    ];
    animGroup.add(makeMesh('well_bucket_bail', makeTaperedTube(bailPts, 0.012 * S, 12, 8), matIron));

    // 5. Flared Roof & Gable / Spire Structure
    const roofMesh = markNamedPart(makeMesh(
        'well_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('well_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.roofD * 0.42;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.postOffsetX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.11 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`well_roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimberLight);
        g.position.set(sgn * L.postOffsetX, roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    if (isSpire) {
        const finialBaseY = roofBaseY + L.pitchH + 0.06 * S;
        const finialGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.10 * S],
            [0.06 * S, 0.24 * S], [0.09 * S, 0.34 * S], [0.03 * S, 0.56 * S], [0, 0.62 * S]
        ], 14);
        const finial = markNamedPart(makeMesh('well_roof_finial', finialGeo, matBrass));
        finial.position.set(0, finialBaseY, 0);
        animGroup.add(finial);
    }

    // Front Eave Heraldic Crest Plaque + 512px Civilization Motif Decal
    const crestPlaque = makeMesh('well_front_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.36 * S, 0.06 * S, 0.015 * S, 2, 2.5)), matTimber);
    crestPlaque.position.set(0, roofBaseY + 0.02 * S, L.roofD * 0.44);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_well_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('well_crest_decal', crestPlaque, heraldryMat, [0.30 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 6. Hero Asymmetric Accents: Hanging Lantern + Climbing Ivy + Stepping Stones
    if (hasLanternAndVines) {
        const lanX = L.postOffsetX + 0.30 * S;
        const lanTopY = roofBaseY - 0.18 * S;
        makeStrutBetween('well_lantern_bracket', [L.postOffsetX, lanTopY, 0], [lanX + 0.06 * S, lanTopY, 0], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('well_lantern_brace', [L.postOffsetX, lanTopY - 0.20 * S, 0], [lanX - 0.04 * S, lanTopY, 0], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanCenterY = lanTopY - 0.24 * S;
        makeStrutBetween('well_lantern_chain', [lanX, lanTopY, 0], [lanX, lanCenterY + 0.11 * S, 0], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });

        const lanCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.07 * S, 0.06 * S], [0, 0.09 * S]], 8);
        const lanCap = markNamedPart(makeMesh('well_lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(lanX, lanCenterY + 0.07 * S, 0);
        const lanBase = makeMesh('well_lantern_base', makeRoundedBox(0.16 * S, 0.04 * S, 0.16 * S, 0.01 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanCenterY - 0.11 * S, 0);
        const lanCore = markNamedPart(makeMesh('well_lantern_core', makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.02 * S, 2, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanCenterY - 0.01 * S, 0);
        animGroup.add(lanCap, lanBase, lanCore);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `well_lantern_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [lanX + sx * 0.068 * S, lanCenterY - 0.10 * S, sz * 0.068 * S],
                    [lanX + sx * 0.068 * S, lanCenterY + 0.075 * S, sz * 0.068 * S],
                    0.008 * S, matIron, { parent: animGroup, embed: 0.008 * S }
                );
            }
        }

        // Climbing Ivy Puffs on -X / back-left stone flank
        const vineGeo = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05 });
        for (const [vi, vx, vy, vz, vsc] of [
            [1, -L.rWellOuter * 0.88, drumBaseY + 0.18 * S, -L.rWellOuter * 0.45, 1.15],
            [2, -L.rWellOuter * 0.94, drumBaseY + 0.46 * S, -L.rWellOuter * 0.22, 0.95],
            [3, -L.rWellOuter * 0.62, drumBaseY + 0.16 * S, L.rWellOuter * 0.72, 0.88]
        ]) {
            const vine = makeMesh(`well_ivy_clump_${vi}`, vineGeo, matFoliage);
            vine.position.set(vx, vy, vz);
            vine.scale.setScalar(vsc);
            animGroup.add(vine);
        }
        vineGeo.dispose();

        // Plinth-Clamped Stepping Stones at Front-Right
        const stepGeo = makeRoundedBox(0.38 * S, 0.07 * S, 0.28 * S, 0.022 * S, 2, 2.4);
        for (const [si, sx, sz, sry] of [[1, -0.22 * S, 1.06 * S, 0.18], [2, 0.26 * S, 1.02 * S, -0.24]]) {
            const step = makeMesh(`well_stepping_stone_${si}`, stepGeo, matStone);
            step.position.set(sx, L.plinthH + 0.025 * S, sz);
            step.rotation.y = sry;
            animGroup.add(step);
        }
        stepGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + (isSpire ? 0.68 : 0.14) * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, bucketTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, wellDrumMesh], { name: 'col_well_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_well_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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