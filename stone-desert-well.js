// Asset: stone_desert_well | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'stone_desert_well',
    name: 'Stone Desert Well',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_source', 'night_lantern', 'interactive_winch', 'equippable_sockets'],
    sceneTags: ['well', 'desert', 'oasis', 'stone', 'sandstone', 'arid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_sandstone', options: ['sun_sandstone', 'terracotta_oasis', 'moonlit_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wellRadius: { type: 'number', group: 'proportion', default: 0.86, min: 0.74, max: 0.98, step: 0.06 },
        hasCanopyRoof: { type: 'boolean', group: 'structure', default: true },
        hasOasisProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sun Sandstone Well',
            values: { colorway: 'sun_sandstone', accentColor: '', wellRadius: 0.86, hasCanopyRoof: true, hasOasisProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dry Frontier Well',
            values: { colorway: 'sun_sandstone', accentColor: '', wellRadius: 0.74, hasCanopyRoof: false, hasOasisProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Oasis Pavilion',
            values: { colorway: 'terracotta_oasis', accentColor: '', wellRadius: 0.98, hasCanopyRoof: true, hasOasisProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Lantern Well',
            values: { colorway: 'moonlit_limestone', accentColor: '#FF9E2C', wellRadius: 0.92, hasCanopyRoof: true, hasOasisProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Sky Oasis Well',
            values: { colorway: 'terracotta_oasis', accentColor: '#FF9E2C', wellRadius: 0.80, hasCanopyRoof: false, hasOasisProps: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['sandstone_market_stall', 'desert_palm_tree', 'adobe_watchtower', 'oasis_tent_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSubdividedSheet, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_sandstone', 'terracotta_oasis', 'moonlit_limestone'], 'sun_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wellRadius = clamp(options.wellRadius, 0.74, 0.98, 0.86);
    const hasCanopyRoof = options.hasCanopyRoof !== undefined ? Boolean(options.hasCanopyRoof) : true;
    const hasOasisProps = options.hasOasisProps !== undefined ? Boolean(options.hasOasisProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wellRadius, hasCanopyRoof, hasOasisProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_sandstone: {
            stone: '#D8B480', stoneTrim: '#B58A54', sand: '#E2C285', timber: '#7A4E2A',
            cloth: '#C94A38', roof: '#B95835', water: '#28A6B5', glow: '#FF9E2C'
        },
        terracotta_oasis: {
            stone: '#CFA076', stoneTrim: '#A46D48', sand: '#DFBA7C', timber: '#683E22',
            cloth: '#2C7B7A', roof: '#A6452B', water: '#24B0A8', glow: '#FFAD33'
        },
        moonlit_limestone: {
            stone: '#C9C4B8', stoneTrim: '#989488', sand: '#D4C5A2', timber: '#5E4432',
            cloth: '#355A8A', roof: '#6A5B52', water: '#2D9BB8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_sandstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: (wellRadius + 0.76) * S,
        plinthH: 0.20 * S,
        rApron: (wellRadius + 0.34) * S,
        apronH: 0.08 * S,
        rWellOuter: wellRadius * S,
        rWellInner: (wellRadius - 0.22) * S,
        wellH: 0.90 * S,
        postH: (hasCanopyRoof ? 1.54 : 1.00) * S,
        postThick: 0.16 * S,
        winchOffsetY: 0.66 * S,
        rDrum: 0.085 * S,
        rBucketTop: 0.175 * S,
        rBucketBot: 0.132 * S,
        bucketH: 0.30 * S,
        roofW: (wellRadius * 2 + 0.88) * S,
        roofD: (wellRadius * 2 + 0.76) * S,
        pitchH: 0.78 * S,
        roofThick: 0.11 * S,
        roofSag: Math.min(0.08, roleProfile.roofSag || 0.06) * S
    });

    const matStone = makeMat('mat_well_sandstone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneTrim = makeMat('mat_well_stone_trim', 'secondary_trim', { color: pal.stoneTrim, roughness: 0.84, metalness: 0.02, microKind: 'stone' });
    const matSand = makeMat('mat_well_sand', 'primary_surface', { color: pal.sand, roughness: 0.90, metalness: 0.0 });
    const matTimber = makeMat('mat_well_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02 });
    const matCloth = makeMat('mat_well_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_well_terracotta', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.04, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_well_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_well_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_well_rope', 'wood_natural', { color: '#C6A46C', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matWater = makeMat('mat_well_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.16,
        emissive: '#18889A', emissiveIntensity: nightMode ? 0.22 : 0.04,
        dayEmissive: '#18889A', dayEmissiveIntensity: 0.04,
        nightEmissive: '#1FD1D8', nightEmissiveIntensity: 0.22
    });
    const matCactus = makeMat('mat_well_cactus', 'primary_surface', { color: '#4E8E46', roughness: 0.66, metalness: 0.02 });
    const matBlossom = makeMat('mat_well_blossom', 'cloth_accent', { color: '#E86A58', roughness: 0.54, metalness: 0.02 });
    const matGlow = makeMat('mat_well_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_sandstone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_well_sandstone) matByName.mat_well_sandstone.color.set(p.stone);
        if (matByName.mat_well_stone_trim) matByName.mat_well_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_well_sand) matByName.mat_well_sand.color.set(p.sand);
        if (matByName.mat_well_timber) matByName.mat_well_timber.color.set(p.timber);
        if (matByName.mat_well_cloth) matByName.mat_well_cloth.color.set(p.cloth);
        if (matByName.mat_well_terracotta) matByName.mat_well_terracotta.color.set(p.roof);
        if (matByName.mat_well_water) {
            matByName.mat_well_water.color.set(p.water);
            setDayEmissive(matByName.mat_well_water, '#18889A', 0.04);
            setNightEmissive(matByName.mat_well_water, '#1FD1D8', 0.22);
        }
        if (matByName.mat_well_lantern_glow) {
            matByName.mat_well_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_well_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_well_lantern_glow, g, 1.55);
        }
    });

    // 1. Desert Sand Plinth & Stepped Flagstone Apron
    const plinthProfile = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.45],
        [L.rPlinth * 0.96, L.plinthH * 0.92],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('well_sand_plinth', makeLatheProfile(plinthProfile, 16), matSand));
    animGroup.add(plinth);

    const apronBaseY = L.plinthH - 0.015 * S;
    const apronTopY = apronBaseY + L.apronH;
    const apronProfile = [
        [0, apronBaseY],
        [L.rApron * 1.03, apronBaseY],
        [L.rApron, apronTopY - 0.015 * S],
        [L.rApron * 0.97, apronTopY],
        [0, apronTopY]
    ];
    const apron = markNamedPart(makeMesh('well_stone_apron', makeLatheProfile(apronProfile, 12), matStoneTrim));
    animGroup.add(apron);

    // 2. Hollow Cylindrical Sandstone Well Curb & Oasis Water
    const wellBaseY = apronTopY - 0.02 * S;
    const wellTopY = wellBaseY + L.wellH;
    const curbProfile = [
        [0, wellBaseY],
        [L.rWellOuter * 1.07, wellBaseY],
        [L.rWellOuter * 1.01, wellBaseY + 0.14 * S],
        [L.rWellOuter * 0.95, wellTopY - 0.12 * S],
        [L.rWellOuter * 1.03, wellTopY - 0.09 * S],
        [L.rWellOuter * 1.03, wellTopY],
        [L.rWellInner, wellTopY],
        [L.rWellInner * 0.98, wellBaseY + 0.22 * S],
        [0, wellBaseY + 0.22 * S]
    ];
    const wellCurb = markNamedPart(makeMesh('well_stone_curb', makeLatheProfile(curbProfile, 16), matStone));
    animGroup.add(wellCurb);

    const waterY = wellBaseY + 0.36 * S;
    const waterProfile = [
        [0, waterY - 0.04 * S],
        [L.rWellInner + 0.018 * S, waterY - 0.04 * S],
        [L.rWellInner + 0.018 * S, waterY],
        [L.rWellInner * 0.65, waterY + 0.008 * S],
        [0, waterY + 0.004 * S]
    ];
    const waterSurface = markNamedPart(makeMesh('well_water_surface', makeLatheProfile(waterProfile, 14), matWater, false));
    animGroup.add(waterSurface);

    // Chunky staggered vinyl masonry blocks around exterior curb
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.14 * S, 0.032 * S, 2, 2.4));
    for (let row = 0; row < 2; row++) {
        const count = 10;
        const rowY = wellBaseY + (row === 0 ? 0.26 : 0.56) * S;
        const rRow = L.rWellOuter * (row === 0 ? 0.98 : 0.95);
        for (let i = 0; i < count; i++) {
            const ang = ((i + (row === 1 ? 0.5 : 0)) / count) * Math.PI * 2;
            const bx = Math.sin(ang) * rRow;
            const bz = Math.cos(ang) * rRow;
            const block = makeMesh(`well_block_${row}_${i}`, blockGeo, (i + row) % 3 === 0 ? matStoneTrim : matStone);
            block.position.set(bx, rowY, bz);
            block.rotation.set((rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.06);
            animGroup.add(block);
        }
    }
    blockGeo.dispose();

    // Thick chamfered coping stones on top rim
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.11 * S, 0.30 * S, 0.028 * S, 2, 2.45));
    const copingCount = 8;
    const rCoping = (L.rWellOuter + L.rWellInner) * 0.5 + 0.02 * S;
    for (let i = 0; i < copingCount; i++) {
        const ang = (i / copingCount) * Math.PI * 2;
        const cap = makeMesh(`well_coping_${i}`, copingGeo, i % 2 === 0 ? matStoneTrim : matStone);
        cap.position.set(Math.sin(ang) * rCoping, wellTopY + 0.045 * S, Math.cos(ang) * rCoping);
        cap.rotation.set(0, ang, (rand() - 0.5) * 0.03);
        animGroup.add(cap);
    }
    copingGeo.dispose();

    // Front Hieroglyphic Keystone Plaque + 512px Civilization Motif Decal
    const keystone = markNamedPart(makeMesh('well_front_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.44 * S, 0.14 * S, 0.026 * S, 2, 2.4)), matStoneTrim));
    keystone.position.set(0, wellBaseY + 0.46 * S, L.rWellOuter + 0.035 * S);
    animGroup.add(keystone);

    const motifMat = makeCanvasDecal('mat_well_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stoneTrim, primaryColor: '#E6B84C', accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.14 });
    mountSurfaceDecal('well_keystone_decal', keystone, motifMat, [0.30 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Twin Timber Support Posts, Stone Collars & Iron Straps
    const postX = L.rWellOuter - 0.04 * S;
    const postBaseY = wellTopY - 0.16 * S;
    const postTopY = wellTopY + L.postH;
    const postTotalH = postTopY - postBaseY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick, postTotalH, L.postThick, 0.026 * S, 2, 2.5, 0.94));
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick + 0.10 * S, 0.18 * S, L.postThick + 0.10 * S, 0.028 * S, 2, 2.45));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick + 0.035 * S, 0.07 * S, L.postThick + 0.035 * S, 0.012 * S, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * postX;
        const post = markNamedPart(makeMesh(`well_post_${tag}`, postGeo, matTimber));
        post.position.set(px, postBaseY + postTotalH * 0.5, 0);
        const foot = makeMesh(`well_post_foot_${tag}`, footingGeo, matStoneTrim);
        foot.position.set(px, wellTopY + 0.06 * S, 0);
        const strapLow = makeMesh(`well_post_strap_low_${tag}`, strapGeo, matIron);
        strapLow.position.set(px, wellTopY + 0.24 * S, 0);
        const strapMid = makeMesh(`well_post_strap_mid_${tag}`, strapGeo, matIron);
        strapMid.position.set(px, wellTopY + L.winchOffsetY, 0);
        animGroup.add(post, foot, strapLow, strapMid);

        if (!hasCanopyRoof) {
            const finial = makeMesh(`well_post_finial_${tag}`, makeLatheProfile([
                [0, 0], [0.095 * S, 0], [0.08 * S, 0.05 * S], [0.065 * S, 0.11 * S], [0, 0.15 * S]
            ], 10), matBrass);
            finial.position.set(px, postTopY - 0.015 * S, 0);
            animGroup.add(finial);
        }
    }
    postGeo.dispose();
    footingGeo.dispose();
    strapGeo.dispose();

    // 4. Articulated Winch Mechanism (winch_pivot) & Hanging Bucket (bucket_pivot)
    const winchY = wellTopY + L.winchOffsetY;
    const winchPivot = mountPivotAtLocal('winch_pivot', animGroup, [0, winchY, 0], {
        role: 'crank_rotor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });

    const drumSpan = (postX - L.postThick * 0.45) * 2;
    const drumGeo = makeLatheProfile([
        [0, -drumSpan * 0.5],
        [L.rDrum * 1.15, -drumSpan * 0.5],
        [L.rDrum * 1.15, -drumSpan * 0.44],
        [L.rDrum, -drumSpan * 0.42],
        [L.rDrum, drumSpan * 0.42],
        [L.rDrum * 1.15, drumSpan * 0.44],
        [L.rDrum * 1.15, drumSpan * 0.5],
        [0, drumSpan * 0.5]
    ], 14);
    const drumMesh = markNamedPart(makeMesh('well_winch_drum', drumGeo, matTimber));
    drumMesh.rotation.z = -Math.PI * 0.5;
    winchPivot.add(drumMesh);

    const ropeCoilSpan = drumSpan * 0.46;
    const ropeCoilPts = [[0, -ropeCoilSpan * 0.5]];
    for (let k = 0; k <= 8; k++) {
        const u = k / 8;
        const yv = -ropeCoilSpan * 0.5 + u * ropeCoilSpan;
        const rv = L.rDrum + (k % 2 === 0 ? 0.022 : 0.036) * S;
        ropeCoilPts.push([rv, yv]);
    }
    ropeCoilPts.push([0, ropeCoilSpan * 0.5]);
    const ropeCoil = makeMesh('well_rope_coil', makeLatheProfile(ropeCoilPts, 14), matRope);
    ropeCoil.rotation.z = -Math.PI * 0.5;
    winchPivot.add(ropeCoil);

    const axleSpan = (postX + L.postThick * 0.58) * 2;
    const axleGeo = makeLatheProfile([
        [0, -axleSpan * 0.5], [0.032 * S, -axleSpan * 0.5], [0.032 * S, axleSpan * 0.5], [0, axleSpan * 0.5]
    ], 10);
    const axleMesh = makeMesh('well_winch_axle', axleGeo, matIron);
    axleMesh.rotation.z = -Math.PI * 0.5;
    winchPivot.add(axleMesh);

    // Forged crank arm + wooden handle on +X side
    const crankX = postX + L.postThick * 0.56;
    const crankArm = makeStrutBetween('well_crank_arm', [crankX, 0, 0], [crankX + 0.04 * S, 0.24 * S, 0.06 * S], 0.024 * S, matIron, { parent: winchPivot, embed: 0.015 * S });
    markNamedPart(crankArm);
    const handleGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.036 * S, 0.08 * S], [0.034 * S, 0.18 * S], [0.024 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);
    const crankHandle = makeMesh('well_crank_handle', handleGeo, matTimber);
    crankHandle.position.set(crankX + 0.03 * S, 0.24 * S, 0.06 * S);
    crankHandle.rotation.z = -Math.PI * 0.5;
    winchPivot.add(crankHandle);

    // Hanging Rope & Banded Wooden Water Bucket
    const bucketPivot = mountPivotAtLocal('bucket_pivot', animGroup, [0, winchY - L.rDrum * 0.85, 0], {
        role: 'pendulum_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-18, 18] }
    });

    const ropeDrop = 0.26 * S;
    const hangRope = makeMesh('well_hanging_rope', makeTaperedTube([[0, 0.04 * S, 0], [0, -ropeDrop, 0]], 0.018 * S, 6, 8), matRope);
    bucketPivot.add(hangRope);

    const bailTopY = -ropeDrop;
    const bucketTopY = bailTopY - 0.14 * S;
    const bucketBotY = bucketTopY - L.bucketH;
    const bucketProfile = [
        [0, bucketBotY],
        [L.rBucketBot, bucketBotY],
        [L.rBucketTop, bucketTopY],
        [L.rBucketTop - 0.026 * S, bucketTopY],
        [L.rBucketBot - 0.022 * S, bucketBotY + 0.04 * S],
        [0, bucketBotY + 0.04 * S]
    ];
    const bucketMesh = markNamedPart(makeMesh('well_wooden_bucket', makeLatheProfile(bucketProfile, 14), matTimber));
    bucketPivot.add(bucketMesh);

    const bucketWaterY = bucketTopY - 0.055 * S;
    const bucketWater = makeMesh('well_bucket_water', makeLatheProfile([
        [0, bucketWaterY - 0.02 * S], [L.rBucketTop - 0.024 * S, bucketWaterY - 0.02 * S],
        [L.rBucketTop - 0.024 * S, bucketWaterY], [0, bucketWaterY + 0.004 * S]
    ], 12), matWater, false);
    bucketPivot.add(bucketWater);

    for (const [hi, frac] of [[1, 0.24], [2, 0.78]]) {
        const hy = bucketBotY + L.bucketH * frac;
        const rHoop = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * frac + 0.009 * S;
        const hoop = makeMesh(`well_bucket_hoop_${hi}`, makeLatheProfile([
            [rHoop - 0.012 * S, hy - 0.016 * S], [rHoop, hy - 0.016 * S],
            [rHoop, hy + 0.016 * S], [rHoop - 0.012 * S, hy + 0.016 * S]
        ], 14), matIron);
        bucketPivot.add(hoop);
    }

    const bailPts = [
        [-L.rBucketTop, bucketTopY - 0.01 * S, 0],
        [-L.rBucketTop * 0.78, bailTopY - 0.02 * S, 0],
        [0, bailTopY + 0.01 * S, 0],
        [L.rBucketTop * 0.78, bailTopY - 0.02 * S, 0],
        [L.rBucketTop, bucketTopY - 0.01 * S, 0]
    ];
    const bucketBail = makeMesh('well_bucket_bail', makeTaperedTube(bailPts, 0.012 * S, 10, 6), matIron);
    bucketPivot.add(bucketBail);

    // 5. Optional Flared Desert Canopy Roof & Cloth Valance
    let roofMesh = null;
    if (hasCanopyRoof) {
        const tieBeamY = postTopY - 0.08 * S;
        const tieBeam = makeMesh('well_tie_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.22 * S, 0.14 * S, 0.16 * S, 0.024 * S, 2, 2.5)), matTimber);
        tieBeam.position.set(0, tieBeamY, 0);
        animGroup.add(tieBeam);

        for (const sgn of [-1, 1]) {
            const px = sgn * postX;
            makeStrutBetween(`well_knee_brace_${sgn > 0 ? 'l' : 'r'}`, [px, tieBeamY - 0.36 * S, 0], [px - sgn * 0.34 * S, tieBeamY, 0], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }

        const roofBaseY = tieBeamY + 0.04 * S;
        roofMesh = markNamedPart(makeMesh('well_canopy_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('well_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.15 * S, 0.17 * S, 0.03 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.04 * S, 0);
        animGroup.add(ridgeBeam);

        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`well_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([
                [0, 0], [0.065 * S, 0], [0.08 * S, 0.06 * S], [0.04 * S, 0.12 * S], [0, 0.16 * S]
            ], 10), matBrass);
            cap.position.set(sgn * (L.roofW * 0.5 + 0.06 * S), roofBaseY + L.pitchH + 0.04 * S, 0);
            cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(cap);
        }

        const gHalfD = L.roofD * 0.42;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`well_roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
            g.position.set(sgn * (postX - 0.02 * S), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        // Draped desert cloth valance along front & back eaves
        const valanceGeo = makeSubdividedSheet(L.roofW - 0.18 * S, 0.24 * S, 0.028 * S, {
            segX: 12, segY: 3, pleatAmp: 0.022 * S, pleatCount: 6, centered: false
        });
        for (const sz of [-1, 1]) {
            const val = makeMesh(`well_cloth_valance_${sz > 0 ? 'f' : 'b'}`, valanceGeo, matCloth);
            val.position.set(0, roofBaseY + 0.02 * S, sz * (L.roofD * 0.46));
            if (sz < 0) val.rotation.y = Math.PI;
            animGroup.add(val);
        }
        valanceGeo.dispose();
    }

    // 6. Hero Asymmetric Oasis Props (Clamped strictly inside plinth radius)
    if (hasOasisProps) {
        // A. Hanging Brass Desert Lantern on Right Post (-X, +Z)
        const lx = -postX - 0.05 * S;
        const lBracketY = wellTopY + 0.84 * S;
        const lz = 0.28 * S;
        makeStrutBetween('lantern_bracket_arm', [-postX, lBracketY, 0], [lx - 0.16 * S, lBracketY, lz], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_bracket_brace', [-postX, lBracketY - 0.20 * S, 0], [lx - 0.08 * S, lBracketY, lz * 0.65], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lanX = lx - 0.15 * S;
        makeStrutBetween('lantern_chain', [lanX, lBracketY, lz], [lanX, lBracketY - 0.14 * S, lz], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanTopY = lBracketY - 0.14 * S;
        const lanCap = makeMesh('well_lantern_cap', makeLatheProfile([
            [0, lanTopY], [0.05 * S, lanTopY - 0.04 * S], [0.115 * S, lanTopY - 0.09 * S], [0.115 * S, lanTopY - 0.11 * S], [0, lanTopY - 0.11 * S]
        ], 8), matBrass);
        lanCap.position.set(lanX, 0, lz);
        const lanCore = markNamedPart(makeMesh('well_lantern_glass', makeLatheProfile([
            [0, lanTopY - 0.29 * S], [0.072 * S, lanTopY - 0.29 * S], [0.082 * S, lanTopY - 0.11 * S], [0, lanTopY - 0.11 * S]
        ], 8), matGlow, false));
        lanCore.position.set(lanX, 0, lz);
        const lanBase = makeMesh('well_lantern_base', makeLatheProfile([
            [0, lanTopY - 0.34 * S], [0.095 * S, lanTopY - 0.31 * S], [0.105 * S, lanTopY - 0.285 * S], [0, lanTopY - 0.285 * S]
        ], 8), matBrass);
        lanBase.position.set(lanX, 0, lz);
        animGroup.add(lanCap, lanCore, lanBase);

        // B. Sculpted Terracotta Water Amphora (Front-Left +X, +Z)
        const ampX = L.rWellOuter + 0.34 * S;
        const ampZ = 0.42 * S;
        const amphoraGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.18 * S, 0.14 * S], [0.20 * S, 0.28 * S],
            [0.13 * S, 0.42 * S], [0.085 * S, 0.48 * S], [0.115 * S, 0.54 * S],
            [0.09 * S, 0.55 * S], [0.068 * S, 0.46 * S], [0, 0.44 * S]
        ], 14);
        const amphora = markNamedPart(makeMesh('well_terracotta_amphora', amphoraGeo, matRoof));
        amphora.position.set(ampX, L.plinthH - 0.015 * S, ampZ);
        amphora.rotation.set(0.05, 0.4, -0.06);
        animGroup.add(amphora);

        for (const hs of [-1, 1]) {
            const hPts = [
                [hs * 0.09 * S, 0.48 * S, 0],
                [hs * 0.22 * S, 0.43 * S, 0],
                [hs * 0.21 * S, 0.31 * S, 0],
                [hs * 0.17 * S, 0.26 * S, 0]
            ];
            const ampHandle = makeMesh(`amphora_handle_${hs > 0 ? 'l' : 'r'}`, makeTaperedTube(hPts, 0.018 * S, 8, 6), matRoof);
            amphora.add(ampHandle);
        }

        // C. Carved Sandstone Watering Trough (Front-Right -X, +Z)
        const troughX = -(L.rWellOuter + 0.26 * S);
        const troughZ = 0.52 * S;
        const trough = markNamedPart(makeMesh('well_water_trough', makeRecessedPanel(0.56 * S, 0.28 * S, 0.36 * S, 0.06 * S, 0.16 * S, 0.02 * S, { upAxis: '+y' }), matStoneTrim));
        trough.position.set(troughX, L.plinthH + 0.12 * S, troughZ);
        trough.rotation.y = 0.42;
        const troughWater = makeMesh('well_trough_water', makeRoundedBox(0.42 * S, 0.04 * S, 0.22 * S, 0.01 * S, 1, 2.5), matWater, false);
        troughWater.position.set(0, 0.05 * S, 0);
        trough.add(troughWater);
        animGroup.add(trough);

        // D. Desert Prickly-Pear Cactus & Chiseled Sandstone Boulders (Back-Left & Back-Right for 360° polish)
        const cacX = L.rWellOuter + 0.22 * S;
        const cacZ = -0.58 * S;
        const cacBase = markNamedPart(makeMesh('oasis_cactus_base', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.05, scaleY: 1.45, scaleZ: 0.65 }), matCactus));
        cacBase.position.set(cacX, L.plinthH + 0.20 * S, cacZ);
        cacBase.rotation.y = -0.5;
        const cacPadL = makeMesh('oasis_cactus_pad_l', makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.35, scaleZ: 0.58 }), matCactus);
        cacPadL.position.set(cacX + 0.12 * S, L.plinthH + 0.46 * S, cacZ - 0.04 * S);
        cacPadL.rotation.set(0.08, -0.35, -0.38);
        const cacPadR = makeMesh('oasis_cactus_pad_r', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.58 }), matCactus);
        cacPadR.position.set(cacX - 0.10 * S, L.plinthH + 0.42 * S, cacZ + 0.05 * S);
        cacPadR.rotation.set(-0.08, -0.6, 0.42);
        const cacBud = makeMesh('oasis_cactus_blossom', makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.08 }), matBlossom);
        cacBud.position.set(cacX + 0.16 * S, L.plinthH + 0.62 * S, cacZ - 0.05 * S);
        animGroup.add(cacBase, cacPadL, cacPadR, cacBud);
    }

    // Back-side desert sandstone rocks (always present for 360° back-3/4 silhouette interest)
    const rockGeoA = makeFaceted(makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.05, seed: 11 }));
    const rockA = makeMesh('desert_boulder_rear_r', rockGeoA, matStoneTrim);
    rockA.position.set(-(L.rWellOuter + 0.20 * S), L.plinthH + 0.09 * S, -0.52 * S);
    rockA.rotation.set(0.12, 0.8, -0.08);
    const rockGeoB = makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 29 }));
    const rockB = makeMesh('desert_boulder_rear_l', rockGeoB, matStone);
    rockB.position.set(-(L.rWellOuter + 0.02 * S), L.plinthH + 0.06 * S, -0.74 * S);
    rockB.rotation.set(-0.08, 1.4, 0.1);
    animGroup.add(rockA, rockB);

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, apronTopY, L.rWellOuter + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    const roofSocketY = hasCanopyRoof ? (postTopY - 0.04 * S + L.pitchH + 0.14 * S) : (postTopY + 0.16 * S);
    addSocket('roof_mount', animGroup, [0, roofSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('bucket_slot', bucketPivot, [0, bucketWaterY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_well_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wellCurb, { name: 'col_well_curb', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (roofMesh) {
        addAutoCollider(roofMesh, { name: 'col_well_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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