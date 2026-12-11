// Asset: stone_well | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-chibi medieval stone wishing well with hollow water shaft, articulated windlass crank & bucket hoist, flared timber canopy, and day/night hanging iron lantern.
// Strict 1:1 physical meters, zeroed rest-pose pivots, 5-tier PBR roughness ladder, 4-view polish.

export const meta = {
    id: 'stone_well',
    name: 'Medieval Stone Well',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interactive_prop', 'water_source', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['well', 'stone_well', 'medieval', 'village', 'water', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_cobble', options: ['mossy_cobble', 'royal_granite', 'sandstone_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wellDiameter: { type: 'number', group: 'proportion', default: 1.7, min: 1.4, max: 2.1, step: 0.1 },
        hasRoofAndLantern: { type: 'boolean', group: 'structure', default: true },
        bucketDepth: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 0.7, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Village Well', values: { colorway: 'mossy_cobble', accentColor: '', wellDiameter: 1.7, hasRoofAndLantern: true, bucketDepth: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open Courtyard Well', values: { colorway: 'mossy_cobble', accentColor: '', wellDiameter: 1.4, hasRoofAndLantern: false, bucketDepth: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Well', values: { colorway: 'royal_granite', accentColor: '', wellDiameter: 2.1, hasRoofAndLantern: true, bucketDepth: 0.15, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Wishing Well', values: { colorway: 'royal_granite', accentColor: '#FF9E2C', wellDiameter: 1.8, hasRoofAndLantern: true, bucketDepth: 0.55, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunlit Sandstone Well', values: { colorway: 'sandstone_oasis', accentColor: '#00E5FF', wellDiameter: 1.9, hasRoofAndLantern: false, bucketDepth: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'wooden_water_trough', 'village_stone_lamp', 'medieval_market_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_cobble', 'royal_granite', 'sandstone_oasis'], 'mossy_cobble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wellDiameter = clamp(options.wellDiameter, 1.4, 2.1, 1.7);
    const hasRoofAndLantern = options.hasRoofAndLantern !== undefined ? Boolean(options.hasRoofAndLantern) : true;
    const bucketDepth = clamp(options.bucketDepth, 0.0, 0.7, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wellDiameter, hasRoofAndLantern, bucketDepth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_cobble: {
            stone: '#7D8590', stoneAlt: '#68717D', plinth: '#626A75',
            timber: '#7A4F2B', woodLight: '#A87444', roof: '#3D536B',
            iron: '#3A414A', brass: '#D4A24C', rope: '#C8A978',
            water: '#3D9AC8', moss: '#529C44', jug: '#B86242', glow: '#FF9E2C'
        },
        royal_granite: {
            stone: '#8B94A2', stoneAlt: '#6E7786', plinth: '#59616E',
            timber: '#5C3A22', woodLight: '#94633B', roof: '#8A333E',
            iron: '#333942', brass: '#E2B454', rope: '#D0B482',
            water: '#2E88C4', moss: '#478C46', jug: '#A6553E', glow: '#FF9E2C'
        },
        sandstone_oasis: {
            stone: '#C9AE84', stoneAlt: '#B39468', plinth: '#9C7E54',
            timber: '#754D2B', woodLight: '#AC7C49', roof: '#2E6B5E',
            iron: '#453F3A', brass: '#DBA74B', rope: '#D6BE92',
            water: '#28A6B8', moss: '#6A9B48', jug: '#C46A46', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_cobble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOuterTop = (wellDiameter * 0.5) * S;
    const rOuterBot = rOuterTop * 1.07;
    const rInner = rOuterTop * 0.72;
    const plinthH = 0.14 * S;
    const curbH = 0.86 * S;
    const rimY = plinthH + curbH;
    const postH = (hasRoofAndLantern ? 1.48 : 0.74) * S;
    const roofBaseY = rimY + postH - 0.10 * S;
    const axleY = rimY + 0.56 * S;

    const L = strictLayout({
        S,
        hasRoofAndLantern,
        rOuterTop,
        rOuterBot,
        rInner,
        rRimOuter: rOuterTop + 0.065 * S,
        rPlinth: rOuterBot + 0.38 * S,
        rApron: rOuterBot + 0.14 * S,
        plinthH,
        apronH: 0.14 * S,
        curbH,
        rimY,
        waterY: plinthH + 0.34 * S,
        postX: rOuterTop + 0.04 * S,
        postW: 0.16 * S,
        postH,
        axleY,
        rDrum: 0.085 * S,
        bucketH: 0.30 * S,
        rBucketBot: 0.125 * S,
        rBucketTop: 0.165 * S,
        maxDrop: 0.62 * S,
        roofBaseY,
        roofW: (wellDiameter + 0.92) * S,
        roofD: (wellDiameter + 0.86) * S,
        pitchH: 0.96 * S,
        roofThick: 0.11 * S,
        roofSag: Math.min(0.11, roleProfile.roofSag || 0.09) * S
    });

    const matStone = makeMat('mat_well_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneAlt = makeMat('mat_well_stone_alt', 'stone_mineral', { color: pal.stoneAlt, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matPlinth = makeMat('mat_well_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.90, metalness: 0.02 });
    const matTimber = makeMat('mat_well_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matWoodLight = makeMat('mat_well_wood_light', 'wood_natural', { color: pal.woodLight, roughness: 0.70, metalness: 0.03 });
    const matRoof = makeMat('mat_well_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_well_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_well_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_well_rope', 'secondary_trim', { color: pal.rope, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matMoss = makeMat('mat_well_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matJug = makeMat('mat_well_jug', 'secondary_trim', { color: pal.jug, roughness: 0.52, metalness: 0.04 });
    const matWater = makeMat('mat_well_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.28 : 0.0,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    const matGlow = makeMat('mat_well_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_cobble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
        if (matByName.mat_well_stone_alt) matByName.mat_well_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_well_plinth) matByName.mat_well_plinth.color.set(p.plinth);
        if (matByName.mat_well_timber) matByName.mat_well_timber.color.set(p.timber);
        if (matByName.mat_well_wood_light) matByName.mat_well_wood_light.color.set(p.woodLight);
        if (matByName.mat_well_roof) matByName.mat_well_roof.color.set(p.roof);
        if (matByName.mat_well_moss) matByName.mat_well_moss.color.set(p.moss);
        if (matByName.mat_well_jug) matByName.mat_well_jug.color.set(p.jug);
        if (matByName.mat_well_water) {
            matByName.mat_well_water.color.set(p.water);
            setDayEmissive(matByName.mat_well_water, p.water, 0.0);
            setNightEmissive(matByName.mat_well_water, g, 0.28);
        }
        if (matByName.mat_well_lantern_glow) {
            matByName.mat_well_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_well_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_well_lantern_glow, g, 1.55);
        }
    });

    const segs = lodSeg(16, 12);

    // 1. Stepped Stone Plinth & Base Apron
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.045 * S, L.plinthH],
        [0, L.plinthH]
    ], segs);
    const plinthMesh = markNamedPart(makeMesh('well_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);

    const apronGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rApron, L.plinthH - 0.02 * S],
        [L.rApron, L.plinthH + L.apronH * 0.68],
        [L.rApron - 0.04 * S, L.plinthH + L.apronH],
        [0, L.plinthH + L.apronH]
    ], segs);
    const apronMesh = makeMesh('well_base_apron', apronGeo, matStoneAlt);
    animGroup.add(apronMesh);

    // 2. Hollow Tapered Stone Well Curb (Watertight Closed Shell)
    const curbGeo = makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rOuterBot, L.plinthH - 0.015 * S],
        [L.rOuterTop, L.rimY - 0.08 * S],
        [L.rRimOuter, L.rimY - 0.045 * S],
        [L.rRimOuter, L.rimY],
        [L.rInner + 0.02 * S, L.rimY],
        [L.rInner, L.rimY - 0.03 * S],
        [L.rInner, L.waterY - 0.16 * S],
        [0, L.waterY - 0.16 * S]
    ], segs);
    const curbMesh = markNamedPart(makeMesh('well_stone_curb', curbGeo, matStone));
    animGroup.add(curbMesh);

    // 3. Dressed Ashlar Masonry Courses & Coping Rim Stones
    const courseCounts = [10, 10];
    const courseYs = [L.plinthH + L.apronH + 0.17 * S, L.plinthH + L.apronH + 0.45 * S];
    const stoneBlockW = (2 * Math.PI * L.rOuterTop / 10) * 0.76;
    const stoneBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(stoneBlockW, 0.22 * S, 0.13 * S, 0.028 * S, 1, 2.35));
    for (let c = 0; c < 2; c++) {
        const count = courseCounts[c];
        const yPos = courseYs[c];
        const tH = (yPos - L.plinthH) / L.curbH;
        const rWall = L.rOuterBot * (1 - tH) + L.rOuterTop * tH;
        for (let i = 0; i < count; i++) {
            const ang = ((i + c * 0.5) / count) * Math.PI * 2;
            const bMat = (i + c) % 2 === 0 ? matStone : matStoneAlt;
            const blk = makeMesh(`curb_ashlar_${c}_${i}`, stoneBlockGeo, bMat);
            const rOut = rWall - 0.018 * S + (rand() - 0.5) * 0.014 * S;
            blk.position.set(Math.sin(ang) * rOut, yPos, Math.cos(ang) * rOut);
            blk.rotation.set((rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.04);
            animGroup.add(blk);
        }
    }
    stoneBlockGeo.dispose();

    const copingCount = 10;
    const copingW = (2 * Math.PI * ((L.rRimOuter + L.rInner) * 0.5) / copingCount) * 0.84;
    const copingDepth = (L.rRimOuter - L.rInner) + 0.04 * S;
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingW, 0.095 * S, copingDepth, 0.025 * S, 1, 2.35));
    const rCopingMid = (L.rRimOuter + L.rInner) * 0.5;
    for (let i = 0; i < copingCount; i++) {
        const ang = (i / copingCount) * Math.PI * 2 + Math.PI / copingCount;
        const cap = makeMesh(`well_coping_${i}`, copingGeo, i % 2 === 0 ? matStone : matStoneAlt);
        cap.position.set(Math.sin(ang) * rCopingMid, L.rimY + 0.032 * S, Math.cos(ang) * rCopingMid);
        cap.rotation.set((rand() - 0.5) * 0.03, ang, (rand() - 0.5) * 0.03);
        animGroup.add(cap);
    }
    copingGeo.dispose();

    // 4. Shimmery Interior Water Surface & Ripples
    const waterGeo = makeLatheProfile([
        [0, 0],
        [L.rInner + 0.015 * S, 0],
        [L.rInner + 0.015 * S, 0.028 * S],
        [0, 0.028 * S]
    ], segs);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);

    const ripplePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ripplePts.push([Math.cos(a) * L.rInner * 0.48, 0, Math.sin(a) * L.rInner * 0.48]);
    }
    const rippleMesh = makeMesh('water_ripple_ring', makeTaperedTube(ripplePts, 0.012 * S, 24, 6, { closed: true }), matWater, false);
    rippleMesh.position.set(0, L.waterY + 0.03 * S, 0);
    animGroup.add(rippleMesh);

    // 5. Twin Timber Support Posts, Iron Straps & Bearing Brackets
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH + 0.22 * S, L.postW, 0.026 * S, 2, 2.5));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.04 * S, 0.085 * S, L.postW + 0.04 * S, 0.016 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.16 * S, 0.16 * S, 0.016 * S, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`well_post_${side}`, postGeo, matTimber));
        post.position.set(px, L.rimY - 0.14 * S + (L.postH + 0.22 * S) * 0.5, 0);
        animGroup.add(post);

        const strap = makeMesh(`post_iron_strap_${side}`, strapGeo, matIron);
        strap.position.set(px, L.rimY + 0.16 * S, 0);
        animGroup.add(strap);

        for (const sz of [-1, 1]) {
            const rv = makeMesh(`strap_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(px, L.rimY + 0.16 * S, sz * (L.postW * 0.5 + 0.022 * S));
            animGroup.add(rv);
        }

        const bearing = makeMesh(`windlass_bearing_${side}`, bearingGeo, matIron);
        bearing.position.set(px - sgn * (L.postW * 0.5 + 0.018 * S), L.axleY, 0);
        animGroup.add(bearing);

        if (!L.hasRoofAndLantern) {
            const cap = makeMesh(`post_finial_${side}`, makeRoundedBox(L.postW + 0.05 * S, 0.09 * S, L.postW + 0.05 * S, 0.025 * S, 1, 2.4), matWoodLight);
            cap.position.set(px, L.rimY + L.postH + 0.07 * S, 0);
            animGroup.add(cap);
        }
    }
    postGeo.dispose(); strapGeo.dispose(); rivetGeo.dispose(); bearingGeo.dispose();

    // 6. Articulated Windlass Crank Pivot (Zeroed Rest Pose + Offset Group)
    const crankAngle = bucketDepth * Math.PI * 3.5;
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0, L.axleY, 0], {
        role: 'windlass_crank',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    const crankOffset = makeOffsetGroup(crankPivot, 'crank_offset', [crankAngle, 0, 0]);

    const drumSpan = (L.postX - L.postW * 0.5) * 2 + 0.06 * S;
    const drumGeo = makeLatheProfile([
        [0, -drumSpan * 0.5],
        [L.rDrum * 0.55, -drumSpan * 0.5],
        [L.rDrum * 0.55, -drumSpan * 0.42],
        [L.rDrum, -drumSpan * 0.40],
        [L.rDrum, drumSpan * 0.40],
        [L.rDrum * 0.55, drumSpan * 0.42],
        [L.rDrum * 0.55, drumSpan * 0.5],
        [0, drumSpan * 0.5]
    ], lodSeg(14, 10));
    const drumMesh = markNamedPart(makeMesh('windlass_drum', drumGeo, matWoodLight));
    drumMesh.rotation.z = -Math.PI * 0.5;
    crankOffset.add(drumMesh);

    const coilGeo = wrapRibbonOnSurface(L.rDrum + 0.008 * S, -drumSpan * 0.26, drumSpan * 0.26, {
        turns: 5.5, samples: 44, thickness: 0.024 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'round'
    });
    const coilMesh = makeMesh('windlass_rope_coil', coilGeo, matRope);
    coilMesh.rotation.z = -Math.PI * 0.5;
    crankOffset.add(coilMesh);

    // Hero Asymmetric Forged-Iron Hand Crank on Right (-X) Side
    const crankX = -(L.postX + L.postW * 0.5 + 0.04 * S);
    makeStrutBetween('crank_axle_stub', [-(L.postX - 0.04 * S), 0, 0], [crankX - 0.04 * S, 0, 0], 0.026 * S, matIron, { parent: crankOffset, embed: 0.02 * S });
    makeStrutBetween('crank_arm', [crankX - 0.03 * S, 0, 0], [crankX - 0.03 * S, -0.24 * S, 0.08 * S], 0.022 * S, matIron, { parent: crankOffset, embed: 0.015 * S });
    const handleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.034 * S, 0.06 * S], [0.034 * S, 0.14 * S], [0.024 * S, 0.19 * S], [0, 0.19 * S]
    ], 10);
    const handleMesh = makeMesh('crank_handle', handleGeo, matWoodLight);
    handleMesh.position.set(crankX - 0.02 * S, -0.24 * S, 0.08 * S);
    handleMesh.rotation.z = Math.PI * 0.5;
    crankOffset.add(handleMesh);

    // 7. Articulated Bucket Hoist Pivot (Prismatic Slide) & Hollow Stave Bucket
    const dropDist = 0.22 * S + bucketDepth * L.maxDrop;
    const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', animGroup, [0, L.axleY, 0], {
        role: 'bucket_hoist',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-L.maxDrop, 0] }
    }));
    const bucketOffset = makeOffsetGroup(bucketPivot, 'bucket_offset', { rot: [0, 0, 0], pos: [0, -dropDist, 0] });

    const bucketTopLocalY = -0.14 * S;
    const bucketBotLocalY = bucketTopLocalY - L.bucketH;
    const bucketGeo = makeLatheProfile([
        [0, bucketBotLocalY],
        [L.rBucketBot, bucketBotLocalY],
        [L.rBucketTop, bucketTopLocalY],
        [L.rBucketTop - 0.022 * S, bucketTopLocalY],
        [L.rBucketBot - 0.020 * S, bucketBotLocalY + 0.038 * S],
        [0, bucketBotLocalY + 0.038 * S]
    ], lodSeg(14, 10));
    const bucketMesh = markNamedPart(makeMesh('well_bucket', bucketGeo, matWoodLight));
    bucketOffset.add(bucketMesh);

    const bWaterGeo = makeLatheProfile([
        [0, bucketBotLocalY + 0.18 * S],
        [L.rBucketTop * 0.84, bucketBotLocalY + 0.18 * S],
        [L.rBucketTop * 0.84, bucketBotLocalY + 0.21 * S],
        [0, bucketBotLocalY + 0.21 * S]
    ], 12);
    const bWater = makeMesh('bucket_water_fill', bWaterGeo, matWater, false);
    bucketOffset.add(bWater);

    for (const [hi, frac] of [[1, 0.24], [2, 0.76]]) {
        const yHoop = bucketBotLocalY + L.bucketH * frac;
        const rHoop = L.rBucketBot * (1 - frac) + L.rBucketTop * frac + 0.008 * S;
        const hoopPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            hoopPts.push([Math.cos(a) * rHoop, yHoop, Math.sin(a) * rHoop]);
        }
        const hoop = makeMesh(`bucket_hoop_${hi}`, makeTaperedTube(hoopPts, 0.012 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.8 }), matIron);
        bucketOffset.add(hoop);
    }

    const bailPts = [
        [-L.rBucketTop - 0.006 * S, bucketTopLocalY - 0.02 * S, 0],
        [-L.rBucketTop * 0.72, bucketTopLocalY + 0.11 * S, 0],
        [0, bucketTopLocalY + 0.15 * S, 0],
        [L.rBucketTop * 0.72, bucketTopLocalY + 0.11 * S, 0],
        [L.rBucketTop + 0.006 * S, bucketTopLocalY - 0.02 * S, 0]
    ];
    const bailMesh = makeMesh('bucket_iron_bail', makeTaperedTube(bailPts, 0.012 * S, 14, 6), matIron);
    bucketOffset.add(bailMesh);

    const claspMesh = makeMesh('bucket_rope_clasp', makeRoundedBox(0.042 * S, 0.065 * S, 0.042 * S, 0.012 * S, 1, 2.4), matBrass);
    claspMesh.position.set(0, bucketTopLocalY + 0.16 * S, 0);
    bucketOffset.add(claspMesh);

    // Taut Vertical Hoist Rope Bridging Windlass Drum to Bucket Clasp
    const ropeTopY = L.axleY - L.rDrum * 0.4;
    const ropeBotY = L.axleY - dropDist + bucketTopLocalY + 0.16 * S;
    makeStrutBetween('hoist_vertical_rope', [0, ropeTopY, 0], [0, ropeBotY, 0], 0.015 * S, matRope, { parent: animGroup, embed: 0.015 * S });

    // 8. Flared Medieval Canopy Roof, Gables, Crest Plaque & Hanging Iron Lantern
    if (L.hasRoofAndLantern) {
        const tieBeam = makeMesh('well_tie_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW + 0.12 * S, 0.15 * S, 0.16 * S, 0.025 * S, 1, 2.5)), matTimber);
        tieBeam.position.set(0, L.roofBaseY + 0.02 * S, 0);
        animGroup.add(tieBeam);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`roof_knee_brace_${side}`, [sgn * L.postX, L.roofBaseY - 0.42 * S, 0], [sgn * (L.postX - 0.36 * S), L.roofBaseY + 0.02 * S, 0], 0.042 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
        }

        const roofMesh = markNamedPart(makeMesh('well_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('well_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.15 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.04 * S, 0);
        animGroup.add(ridgeBeam);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.045 * S, 0.05 * S], [0.075 * S, 0.12 * S], [0.028 * S, 0.20 * S], [0, 0.22 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`roof_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sgn * (L.roofW * 0.5 + 0.02 * S), L.roofBaseY + L.pitchH + 0.08 * S, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();

        const gHalfD = L.roofD * 0.42;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.11 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.018 * S });
        for (const sgn of [-1, 1]) {
            const gb = makeMesh(`well_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWoodLight);
            gb.position.set(sgn * L.postX, L.roofBaseY, 0);
            animGroup.add(gb);
        }
        gableGeo.dispose();

        // Front & Back Decorative Eave Fascia Plaques + 512px Heraldry Decal
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.28 * S, 0.07 * S, 0.018 * S, 1, 2.4));
        const frontPlaque = makeMesh('well_front_plaque', plaqueGeo, matTimber);
        frontPlaque.position.set(0, L.roofBaseY + 0.08 * S, L.roofD * 0.36);
        const backPlaque = makeMesh('well_back_plaque', plaqueGeo, matTimber);
        backPlaque.position.set(0, L.roofBaseY + 0.08 * S, -L.roofD * 0.36);
        animGroup.add(frontPlaque, backPlaque);
        plaqueGeo.dispose();

        const heraldryMat = makeCanvasDecal('mat_well_heraldry', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof
            });
        }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
        mountSurfaceDecal('well_crest_front', frontPlaque, heraldryMat, [0.24 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('well_crest_back', backPlaque, heraldryMat, [0.24 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: animGroup });

        // Hero Asymmetric Hanging Iron Lantern on Left (+X, +Z) Post
        const lanX = L.postX + 0.24 * S;
        const lanZ = 0.20 * S;
        const bracketY = L.roofBaseY - 0.12 * S;
        makeStrutBetween('lantern_bracket_top', [L.postX, bracketY, 0], [lanX + 0.04 * S, bracketY, lanZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_bracket_brace', [L.postX, bracketY - 0.22 * S, 0], [lanX - 0.04 * S, bracketY, lanZ * 0.72], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [lanX, bracketY, lanZ], [lanX, bracketY - 0.18 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanGroup = makeGroup('well_hanging_lantern');
        lanGroup.position.set(lanX, bracketY - 0.32 * S, lanZ);
        const lanCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0.16 * S], [0.03 * S, 0.15 * S], [0.11 * S, 0.09 * S], [0.11 * S, 0.07 * S], [0, 0.07 * S]], 8), matIron);
        const lanBase = makeMesh('lantern_base', makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.012 * S, 1, 2.4), matIron);
        lanBase.position.set(0, -0.10 * S, 0);
        const lanCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.025 * S, 1, 2.2), matGlow, false));
        lanCore.position.set(0, -0.005 * S, 0);
        lanGroup.add(lanCap, lanBase, lanCore);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`lantern_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * 0.068 * S, -0.09 * S, sz * 0.068 * S], [sx * 0.068 * S, 0.08 * S, sz * 0.068 * S], 0.009 * S, matIron, { parent: lanGroup, embed: 0.01 * S });
            }
        }
        animGroup.add(lanGroup);
    }

    // 9. Plinth Storytelling Props: Terracotta Water Jug, Stepping Stones & Mossy Tufts (Strictly Clamped Inside Plinth)
    const jugGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.155 * S, 0.13 * S], [0.14 * S, 0.24 * S],
        [0.065 * S, 0.31 * S], [0.088 * S, 0.36 * S], [0.068 * S, 0.36 * S],
        [0.052 * S, 0.30 * S], [0, 0.28 * S]
    ], 12);
    const jugAngle = -0.68;
    const jugDist = L.rApron + 0.11 * S;
    const jugMesh = markNamedPart(makeMesh('well_terracotta_jug', jugGeo, matJug));
    jugMesh.position.set(Math.sin(jugAngle) * jugDist, L.plinthH - 0.01 * S, Math.cos(jugAngle) * jugDist);
    animGroup.add(jugMesh);

    const jugHandle = makeMesh('jug_handle', makeTaperedTube([
        [0.075 * S, 0.32 * S, 0], [0.145 * S, 0.28 * S, 0], [0.155 * S, 0.19 * S, 0], [0.13 * S, 0.14 * S, 0]
    ], 0.014 * S, 10, 6), matJug);
    jugHandle.position.copy(jugMesh.position);
    jugHandle.rotation.y = 0.5;
    animGroup.add(jugHandle);

    const mossGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15 });
    for (const [mi, mAng, mScale] of [
        [1, 0.62, 1.0],
        [2, 2.35, 1.12],
        [3, -2.15, 0.92]
    ]) {
        const mDist = L.rApron + 0.09 * S;
        const moss = makeMesh(`well_moss_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(Math.sin(mAng) * mDist, L.plinthH + 0.055 * S, Math.cos(mAng) * mDist);
        moss.scale.setScalar(mScale);
        moss.rotation.y = mAng;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const stepStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.055 * S, 0.20 * S, 0.022 * S, 1, 2.3));
    for (const [si, sx, sz, sRot] of [
        [1, 0.0, L.rApron + 0.13 * S, 0.08],
        [2, 0.28 * S, -(L.rApron + 0.12 * S), -0.18],
        [3, -0.30 * S, -(L.rApron + 0.11 * S), 0.22]
    ]) {
        const st = makeMesh(`plinth_step_stone_${si}`, stepStoneGeo, si % 2 === 0 ? matStone : matStoneAlt);
        st.position.set(sx, L.plinthH + 0.012 * S, sz);
        st.rotation.y = sRot;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    // 10. Mandatory Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.08 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.hasRoofAndLantern ? (L.roofBaseY + L.pitchH + 0.18 * S) : (L.axleY + 0.18 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [L.rOuterTop * 0.68, L.rimY + 0.08 * S, L.rOuterTop * 0.68], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthMesh, curbMesh], { name: 'col_well_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (L.hasRoofAndLantern) {
        addAutoCollider(animGroup, { name: 'col_well_full', type: 'box', parentNode: animGroup, layer: 'architecture' });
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