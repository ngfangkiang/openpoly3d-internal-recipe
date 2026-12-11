// Asset: wishing_well_roof | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi medieval wishing well with flared shingled/pavilion roof, tapered masonry curb, articulated windlass crank, bucket & night lantern.

export const meta = {
    id: 'wishing_well_roof',
    name: 'Roofed Wishing Well',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'rotary_crank'],
    sceneTags: ['wishing_well', 'well', 'roof', 'medieval', 'village', 'fantasy', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_slate', options: ['moss_slate', 'terracotta_village', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 0.95, min: 0.75, max: 1.20, step: 0.05 },
        roofStyle: { type: 'select', group: 'structure', default: 'shingle_gabled', options: ['shingle_gabled', 'bell_pavilion'] },
        hasLanternAndBucket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moss Slate Well',
            values: { colorway: 'moss_slate', accentColor: '', roofPitch: 0.95, roofStyle: 'shingle_gabled', hasLanternAndBucket: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Village Well',
            values: { colorway: 'terracotta_village', accentColor: '', roofPitch: 0.75, roofStyle: 'shingle_gabled', hasLanternAndBucket: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Well',
            values: { colorway: 'royal_cobalt', accentColor: '', roofPitch: 1.20, roofStyle: 'shingle_gabled', hasLanternAndBucket: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Wishing Well',
            values: { colorway: 'moss_slate', accentColor: '#FF9E2C', roofPitch: 1.00, roofStyle: 'shingle_gabled', hasLanternAndBucket: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bell Pavilion Well',
            values: { colorway: 'terracotta_village', accentColor: '#00E5FF', roofPitch: 1.10, roofStyle: 'bell_pavilion', hasLanternAndBucket: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['medieval_stone_fountain', 'village_market_stall', 'cobbled_town_lantern', 'wooden_water_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_slate', 'terracotta_village', 'royal_cobalt'], 'moss_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.75, 1.20, 0.95);
    const roofStyle = pick(options.roofStyle, ['shingle_gabled', 'bell_pavilion'], 'shingle_gabled');
    const hasLanternAndBucket = options.hasLanternAndBucket !== undefined ? Boolean(options.hasLanternAndBucket) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, roofPitch, roofStyle, hasLanternAndBucket, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        moss_slate: {
            stone: '#7C8591', cobble: '#636B77', roof: '#3D556E', roofTrim: '#5C7691',
            timber: '#764C2A', timberLight: '#9C6B3F', moss: '#56A846', water: '#2C8EB8', glow: '#FF9E2C'
        },
        terracotta_village: {
            stone: '#91877B', cobble: '#756C62', roof: '#B8523A', roofTrim: '#D4765A',
            timber: '#6E4524', timberLight: '#A06E42', moss: '#68A644', water: '#3498B5', glow: '#FFAE38'
        },
        royal_cobalt: {
            stone: '#838A96', cobble: '#616874', roof: '#2E589E', roofTrim: '#4E7BC4',
            timber: '#5C3B22', timberLight: '#8E623C', moss: '#4C9E58', water: '#2E96CC', glow: '#5CE1FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.18 * S;
    const apronH = 0.08 * S;
    const wellBaseY = plinthH + apronH - 0.02 * S;
    const wellH = 0.88 * S;
    const wellTopY = wellBaseY + wellH;
    const eaveY = wellTopY + 1.16 * S;
    const pitchH = roofPitch * S;
    const rPlinth = 1.42 * S;
    const rApron = 1.16 * S;
    const rWellBot = 0.84 * S;
    const rWellTop = 0.78 * S;
    const rWellInner = 0.56 * S;
    const postX = rWellTop - 0.08 * S;
    const windlassY = wellTopY + 0.58 * S;
    const waterY = wellBaseY + 0.36 * S;

    const L = strictLayout({
        S,
        plinthH,
        apronH,
        wellBaseY,
        wellH,
        wellTopY,
        eaveY,
        pitchH,
        rPlinth,
        rApron,
        rWellBot,
        rWellTop,
        rWellInner,
        postX,
        postW: 0.18 * S,
        postD: 0.20 * S,
        postH: (eaveY - wellTopY) + 0.24 * S,
        roofW: 2.38 * S,
        roofD: 2.26 * S,
        roofThick: 0.14 * S,
        roofSag: (roleProfile.roofSag || 0.09) * S,
        rPavilion: 1.38 * S,
        windlassY,
        rDrum: 0.11 * S,
        drumLen: postX * 1.82,
        waterY,
        rBucketTop: 0.19 * S,
        rBucketBot: 0.14 * S,
        bucketH: 0.28 * S,
        bucketCenterY: waterY + 0.30 * S,
        rLantern: 0.11 * S,
        hasLanternAndBucket
    });

    const matStone = makeMat('mat_well_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matCobble = makeMat('mat_well_cobble', 'stone_mineral', { color: pal.cobble, roughness: 0.90, metalness: 0.02 });
    const matTimber = makeMat('mat_well_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matTimberLight = makeMat('mat_well_timber_light', 'wood_natural', { color: pal.timberLight, roughness: 0.72, metalness: 0.02 });
    const matRoof = makeMat('mat_well_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matRoofTrim = makeMat('mat_well_roof_trim', 'secondary_trim', { color: pal.roofTrim, roughness: 0.52, metalness: 0.08, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_well_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_well_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_well_rope', 'cloth_accent', { color: '#C8A878', roughness: 0.84, metalness: 0.0, microKind: 'woven_basket' });
    const matMoss = makeMat('mat_well_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matWater = makeMat('mat_well_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.14 });
    const matLanternGlow = makeMat('mat_well_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matCoinGlow = makeMat('mat_well_coin_glow', 'emissive_core', {
        color: '#F2C64D', roughness: 0.22, metalness: 0.48,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.10,
        dayEmissive: '#F2C64D', dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
        if (matByName.mat_well_cobble) matByName.mat_well_cobble.color.set(p.cobble);
        if (matByName.mat_well_timber) matByName.mat_well_timber.color.set(p.timber);
        if (matByName.mat_well_timber_light) matByName.mat_well_timber_light.color.set(p.timberLight);
        if (matByName.mat_well_roof) matByName.mat_well_roof.color.set(p.roof);
        if (matByName.mat_well_roof_trim) matByName.mat_well_roof_trim.color.set(p.roofTrim);
        if (matByName.mat_well_moss) matByName.mat_well_moss.color.set(p.moss);
        if (matByName.mat_well_water) matByName.mat_well_water.color.set(p.water);
        if (matByName.mat_well_lantern_glow) {
            matByName.mat_well_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_well_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_well_lantern_glow, g, 1.45);
        }
        if (matByName.mat_well_coin_glow) {
            setDayEmissive(matByName.mat_well_coin_glow, '#F2C64D', 0.10);
            setNightEmissive(matByName.mat_well_coin_glow, g, 0.85);
        }
    });

    // 1. Stepped Cobble Plinth & Front Entry Step
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.04 * S],
        [L.rPlinth * 0.99, L.plinthH - 0.04 * S],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(14, 10));
    const plinthMesh = markNamedPart(makeMesh('well_plinth_base', plinthGeo, matCobble));
    animGroup.add(plinthMesh);

    const apronGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rApron, L.plinthH - 0.01 * S],
        [L.rApron * 0.98, L.plinthH + L.apronH - 0.02 * S],
        [L.rApron * 0.92, L.plinthH + L.apronH],
        [0, L.plinthH + L.apronH]
    ], lodSeg(12, 8));
    const apronMesh = makeMesh('well_plinth_apron', apronGeo, matStone);
    animGroup.add(apronMesh);

    const frontStep = makeMesh('well_front_step', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.12 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matStone);
    frontStep.position.set(0, L.plinthH + 0.05 * S, L.rApron - 0.02 * S);
    animGroup.add(frontStep);

    // 2. Hollow Tapered Stone Well Curb & Chunky Coping Stones
    const curbGeo = makeLatheProfile([
        [0, L.wellBaseY],
        [L.rWellBot, L.wellBaseY],
        [L.rWellBot + 0.03 * S, L.wellBaseY + 0.09 * S],
        [L.rWellBot - 0.01 * S, L.wellBaseY + 0.14 * S],
        [L.rWellTop, L.wellTopY - 0.12 * S],
        [L.rWellTop + 0.05 * S, L.wellTopY - 0.06 * S],
        [L.rWellTop + 0.05 * S, L.wellTopY],
        [L.rWellInner + 0.03 * S, L.wellTopY],
        [L.rWellInner, L.wellTopY - 0.04 * S],
        [L.rWellInner, L.waterY - 0.06 * S],
        [0, L.waterY - 0.06 * S]
    ], lodSeg(16, 12));
    const curbMesh = markNamedPart(makeMesh('well_stone_curb', curbGeo, matStone));
    animGroup.add(curbMesh);

    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.12 * S, 0.24 * S, 0.03 * S, 2, 2.45));
    const copingCount = 10;
    for (let i = 0; i < copingCount; i++) {
        const ang = (i / copingCount) * Math.PI * 2 + 0.15;
        const rMid = (L.rWellTop + L.rWellInner) * 0.5 + 0.02 * S;
        const cStone = makeMesh(`well_coping_stone_${i + 1}`, copingGeo, i % 2 === 0 ? matStone : matCobble);
        cStone.position.set(Math.cos(ang) * rMid, L.wellTopY + 0.03 * S, Math.sin(ang) * rMid);
        cStone.rotation.set((rand() - 0.5) * 0.04, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.04);
        animGroup.add(cStone);
    }
    copingGeo.dispose();

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.5));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.35;
        const rowY = L.wellBaseY + (0.28 + (i % 2) * 0.24) * S;
        const tH = (rowY - L.wellBaseY) / L.wellH;
        const rWall = L.rWellBot + (L.rWellTop - L.rWellBot) * tH;
        const qStone = makeMesh(`well_ashlar_stone_${i + 1}`, quoinGeo, i % 3 === 0 ? matCobble : matStone);
        qStone.position.set(Math.cos(ang) * rWall, rowY, Math.sin(ang) * rWall);
        qStone.rotation.set((rand() - 0.5) * 0.05, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.05);
        animGroup.add(qStone);
    }
    quoinGeo.dispose();

    // 3. Wishing Pool Water Surface & Shimmering Coins
    const waterGeo = makeLatheProfile([
        [0, L.waterY - 0.02 * S],
        [L.rWellInner + 0.02 * S, L.waterY - 0.02 * S],
        [L.rWellInner + 0.02 * S, L.waterY],
        [0, L.waterY]
    ], lodSeg(16, 10));
    const waterMesh = markNamedPart(makeMesh('well_water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);

    const coinGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.012 * S], [0, 0.012 * S]], 8);
    for (const [ci, cx, cz] of [
        [1, -0.18 * S, 0.24 * S],
        [2, 0.22 * S, 0.18 * S],
        [3, 0.05 * S, -0.26 * S],
        [4, -0.24 * S, -0.14 * S]
    ]) {
        const coin = makeMesh(`wishing_coin_${ci}`, coinGeo, matCoinGlow, false);
        coin.position.set(cx, L.waterY + 0.002 * S, cz);
        animGroup.add(coin);
    }
    coinGeo.dispose();

    // 4. Twin Chunky Timber Posts, Iron Shoes, Tie-Beam & Knee Braces
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.03 * S, 2, 2.5));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.05 * S, 0.22 * S, L.postD + 0.05 * S, 0.02 * S, 1, 2.5));
    const rivetGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.022 * S], [0.014 * S, 0.030 * S], [0, 0.030 * S]], 6);

    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
        const px = sx * L.postX;
        const post = markNamedPart(makeMesh(`well_post_${tag}`, postGeo, matTimber));
        post.position.set(px, L.wellTopY - 0.10 * S + L.postH * 0.5, 0);
        animGroup.add(post);

        const shoe = makeMesh(`well_post_shoe_${tag}`, shoeGeo, matIron);
        shoe.position.set(px, L.wellTopY + 0.08 * S, 0);
        animGroup.add(shoe);

        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`post_shoe_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            bolt.position.set(px, L.wellTopY + 0.10 * S, sz * (L.postD * 0.5 + 0.022 * S));
            bolt.rotation.x = sz * Math.PI * 0.5;
            animGroup.add(bolt);
        }

        // Twin knee braces connecting post to upper crossbeam
        makeStrutBetween(
            `well_knee_brace_${tag}_in`,
            [px, L.eaveY - 0.36 * S, 0],
            [px - sx * 0.34 * S, L.eaveY - 0.02 * S, 0],
            0.048 * S, matTimberLight, { parent: animGroup, embed: 0.03 * S }
        );
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `well_eave_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [px, L.eaveY - 0.32 * S, 0],
                [px, L.eaveY + 0.04 * S, sz * 0.38 * S],
                0.040 * S, matTimberLight, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }
    postGeo.dispose();
    shoeGeo.dispose();
    rivetGeo.dispose();

    const tieBeam = markNamedPart(makeMesh('well_tie_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.42 * S, 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matTimber));
    tieBeam.position.set(0, L.eaveY, 0);
    animGroup.add(tieBeam);

    // 5. Roof Assembly (Switched by roofStyle: shingle_gabled vs bell_pavilion)
    const roofApexY = L.eaveY + L.pitchH;
    const plaqueMat = makeCanvasDecal('mat_well_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.timber,
            primaryColor: '#E6B84C',
            accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18, clipCircle: true });

    if (roofStyle === 'shingle_gabled') {
        const roofMesh = markNamedPart(makeMesh(
            'well_flared_roof',
            makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matRoof
        ));
        roofMesh.position.set(0, L.eaveY - 0.02 * S, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = markNamedPart(makeMesh(
            'well_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.5)),
            matTimber
        ));
        ridgeBeam.position.set(0, roofApexY + 0.04 * S, 0);
        animGroup.add(ridgeBeam);

        // Twin turned wooden finials at ridge ends
        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.065 * S, 0],
            [0.082 * S, 0.06 * S],
            [0.045 * S, 0.12 * S],
            [0.060 * S, 0.19 * S],
            [0.018 * S, 0.28 * S],
            [0, 0.30 * S]
        ], lodSeg(10, 8));
        for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
            const fin = makeMesh(`well_ridge_finial_${tag}`, finialGeo, matBrass);
            fin.position.set(sx * (L.roofW * 0.48), roofApexY + 0.10 * S, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();

        // Watertight gable pediments matched strictly via evalFlaredRoofY(..., 'x') + 0.03*S embed
        const gHalfD = L.roofD * 0.42;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
            const gable = makeMesh(`well_gable_${tag}`, gableGeo, matTimberLight);
            gable.position.set(sx * L.postX, L.eaveY - 0.02 * S, 0);
            animGroup.add(gable);
        }
        gableGeo.dispose();

        // Chunky vinyl-chibi stepped shingle accent clusters on front (+Z) and back (-Z) slopes
        const shingleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.06 * S, 0.24 * S, 0.016 * S, 1, 2.5));
        const slopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
        for (const [si, sx, szFrac] of [
            [1, -0.58 * S, 0.26], [2, 0.46 * S, 0.34], [3, -0.12 * S, 0.18],
            [4, 0.52 * S, -0.28], [5, -0.48 * S, -0.32], [6, 0.08 * S, -0.20]
        ]) {
            const sz = szFrac * L.roofD;
            const sy = L.eaveY - 0.02 * S + evalFlaredRoofY(sx, sz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.42;
            const tile = makeMesh(`well_accent_shingle_${si}`, shingleGeo, matRoofTrim);
            tile.position.set(sx, sy, sz);
            tile.rotation.set(sz > 0 ? slopeAng : -slopeAng, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.04);
            animGroup.add(tile);
        }
        shingleGeo.dispose();

        // Front eave heraldry medallion plaque + circular decal
        const plaqueGeo = makeLatheProfile([
            [0, -0.04 * S],
            [0.20 * S, -0.04 * S],
            [0.21 * S, 0.02 * S],
            [0.18 * S, 0.04 * S],
            [0, 0.04 * S]
        ], lodSeg(14, 10));
        const plaqueMesh = markNamedPart(makeMesh('well_eave_plaque', plaqueGeo, matTimber));
        plaqueMesh.position.set(0, L.eaveY + 0.04 * S, L.roofD * 0.44);
        plaqueMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(plaqueMesh);
        mountSurfaceDecal('well_heraldry_emblem', plaqueMesh, plaqueMat, [0.32 * S, 0.32 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });
    } else {
        // Bell Pavilion Octagonal Flared Roof
        const pavGeo = makeLatheProfile([
            [0, 0],
            [L.rPavilion * 0.86, 0],
            [L.rPavilion * 1.04, 0.06 * S],
            [L.rPavilion * 0.96, 0.16 * S],
            [L.rPavilion * 0.64, L.pitchH * 0.46],
            [L.rPavilion * 0.34, L.pitchH * 0.80],
            [L.rPavilion * 0.12, L.pitchH],
            [0, L.pitchH + 0.04 * S]
        ], 8);
        const pavMesh = markNamedPart(makeMesh('well_pavilion_roof', pavGeo, matRoof));
        pavMesh.position.set(0, L.eaveY - 0.02 * S, 0);
        pavMesh.rotation.y = Math.PI / 8;
        animGroup.add(pavMesh);

        // 8 raised hip rafters along octagonal ridges
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            makeStrutBetween(
                `pavilion_hip_rib_${i + 1}`,
                [Math.cos(ang) * L.rPavilion * 0.98, L.eaveY + 0.08 * S, Math.sin(ang) * L.rPavilion * 0.98],
                [Math.cos(ang) * 0.08 * S, roofApexY + 0.02 * S, Math.sin(ang) * 0.08 * S],
                0.036 * S, matRoofTrim, { parent: animGroup, embed: 0.02 * S }
            );
        }

        // Ornate brass pavilion crown spire
        const spireGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.16 * S, 0.06 * S],
            [0.09 * S, 0.14 * S],
            [0.11 * S, 0.22 * S],
            [0.035 * S, 0.38 * S],
            [0, 0.44 * S]
        ], lodSeg(12, 8));
        const spireMesh = markNamedPart(makeMesh('well_pavilion_spire', spireGeo, matBrass));
        spireMesh.position.set(0, roofApexY, 0);
        animGroup.add(spireMesh);

        // Front heraldry medallion on tie-beam center
        const plaqueGeo = makeLatheProfile([
            [0, -0.04 * S],
            [0.18 * S, -0.04 * S],
            [0.19 * S, 0.02 * S],
            [0.16 * S, 0.04 * S],
            [0, 0.04 * S]
        ], lodSeg(14, 10));
        const plaqueMesh = markNamedPart(makeMesh('well_eave_plaque', plaqueGeo, matTimber));
        plaqueMesh.position.set(0, L.eaveY + 0.02 * S, 0.12 * S);
        plaqueMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(plaqueMesh);
        mountSurfaceDecal('well_heraldry_emblem', plaqueMesh, plaqueMat, [0.28 * S, 0.28 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    // 6. Articulated Windlass Crank Mechanism (Zeroed Rest Pose)
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.18 * S, 0.16 * S, 0.02 * S, 1, 2.5));
    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
        const bearing = makeMesh(`windlass_bearing_${tag}`, bearingGeo, matIron);
        bearing.position.set(sx * (L.postX - L.postW * 0.5 - 0.01 * S), L.windlassY, 0);
        animGroup.add(bearing);
    }
    bearingGeo.dispose();

    const windlassPivot = mountPivotAtLocal('windlass_pivot', animGroup, [0, L.windlassY, 0], {
        role: 'crank_drum',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    });

    const drumGeo = makeLatheProfile([
        [0, -L.drumLen * 0.5],
        [L.rDrum * 0.42, -L.drumLen * 0.5],
        [L.rDrum * 0.42, -L.drumLen * 0.36],
        [L.rDrum, -L.drumLen * 0.34],
        [L.rDrum * 0.94, 0],
        [L.rDrum, L.drumLen * 0.34],
        [L.rDrum * 0.42, L.drumLen * 0.36],
        [L.rDrum * 0.42, L.drumLen * 0.5],
        [0, L.drumLen * 0.5]
    ], lodSeg(12, 8));
    const drumMesh = markNamedPart(makeMesh('windlass_drum', drumGeo, matTimberLight));
    drumMesh.rotation.z = -Math.PI * 0.5;
    windlassPivot.add(drumMesh);

    const coilGeo = makeLatheProfile([
        [0, -0.22 * S],
        [L.rDrum + 0.032 * S, -0.22 * S],
        [L.rDrum + 0.044 * S, -0.10 * S],
        [L.rDrum + 0.038 * S, 0],
        [L.rDrum + 0.044 * S, 0.10 * S],
        [L.rDrum + 0.032 * S, 0.22 * S],
        [0, 0.22 * S]
    ], lodSeg(12, 8));
    const ropeCoil = makeMesh('windlass_rope_coil', coilGeo, matRope);
    ropeCoil.rotation.z = -Math.PI * 0.5;
    windlassPivot.add(ropeCoil);

    // Forged Iron Crank Arm + Turned Wooden Handle on +X Side (Hero Asymmetry)
    const crankX = L.postX + L.postW * 0.5 + 0.08 * S;
    makeStrutBetween('windlass_axle_ext', [L.drumLen * 0.42, 0, 0], [crankX, 0, 0], 0.032 * S, matIron, { parent: windlassPivot, embed: 0.02 * S });
    makeStrutBetween('windlass_crank_arm', [crankX, 0, 0], [crankX, -0.26 * S, 0.14 * S], 0.026 * S, matIron, { parent: windlassPivot, embed: 0.02 * S });
    const handleGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.044 * S, 0.08 * S],
        [0.038 * S, 0.20 * S],
        [0.026 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 10);
    const crankHandle = markNamedPart(makeMesh('windlass_crank_handle', handleGeo, matTimber));
    crankHandle.position.set(crankX - 0.01 * S, -0.26 * S, 0.14 * S);
    crankHandle.rotation.z = -Math.PI * 0.5;
    windlassPivot.add(crankHandle);

    // 7. Hero Asymmetric Accents: Suspended Oak Bucket + Forged Hanging Lantern
    if (hasLanternAndBucket) {
        const bucketTopY = L.bucketCenterY + L.bucketH * 0.5;
        const ropeTopY = L.windlassY - L.rDrum * 0.6;
        const ropeGeo = makeTaperedTube([
            [0, ropeTopY, 0.03 * S],
            [0.01 * S, (ropeTopY + bucketTopY) * 0.5, 0.02 * S],
            [0, bucketTopY + 0.12 * S, 0]
        ], 0.020 * S, 8, 8);
        const dropRope = markNamedPart(makeMesh('well_bucket_rope', ropeGeo, matRope));
        animGroup.add(dropRope);

        const bailGeo = makeTaperedTube([
            [-L.rBucketTop * 0.92, bucketTopY - 0.02 * S, 0],
            [-L.rBucketTop * 0.65, bucketTopY + 0.10 * S, 0],
            [0, bucketTopY + 0.14 * S, 0],
            [L.rBucketTop * 0.65, bucketTopY + 0.10 * S, 0],
            [L.rBucketTop * 0.92, bucketTopY - 0.02 * S, 0]
        ], 0.014 * S, 10, 6);
        const bucketBail = makeMesh('well_bucket_bail', bailGeo, matIron);
        animGroup.add(bucketBail);

        const bucketGeo = makeLatheProfile([
            [0, L.bucketCenterY - L.bucketH * 0.5],
            [L.rBucketBot, L.bucketCenterY - L.bucketH * 0.5],
            [L.rBucketTop, bucketTopY],
            [L.rBucketTop - 0.028 * S, bucketTopY],
            [L.rBucketBot - 0.024 * S, L.bucketCenterY - L.bucketH * 0.36],
            [0, L.bucketCenterY - L.bucketH * 0.36]
        ], lodSeg(12, 8));
        const bucketMesh = markNamedPart(makeMesh('well_oak_bucket', bucketGeo, matTimberLight));
        animGroup.add(bucketMesh);

        for (const [hi, hy, hr] of [
            [1, L.bucketCenterY - 0.07 * S, L.rBucketBot + 0.024 * S],
            [2, L.bucketCenterY + 0.07 * S, L.rBucketTop - 0.008 * S]
        ]) {
            const hoopGeo = makeLatheProfile([
                [hr - 0.012 * S, hy - 0.016 * S],
                [hr + 0.010 * S, hy - 0.016 * S],
                [hr + 0.010 * S, hy + 0.016 * S],
                [hr - 0.012 * S, hy + 0.016 * S]
            ], lodSeg(12, 8));
            const hoop = makeMesh(`well_bucket_hoop_${hi}`, hoopGeo, matIron);
            animGroup.add(hoop);
        }

        // Hanging Iron Lantern on Asymmetric Front-Left (+X, +Z) Scroll Bracket
        const lanX = L.postX;
        const lanZ = 0.44 * S;
        const bracketTopY = L.eaveY - 0.22 * S;
        const bracketGeo = makeTaperedTube([
            [lanX, bracketTopY - 0.20 * S, L.postD * 0.42],
            [lanX, bracketTopY - 0.04 * S, 0.24 * S],
            [lanX, bracketTopY + 0.04 * S, lanZ],
            [lanX, bracketTopY - 0.02 * S, lanZ + 0.04 * S]
        ], 0.018 * S, 10, 6);
        const lanBracket = makeMesh('well_lantern_bracket', bracketGeo, matIron);
        animGroup.add(lanBracket);

        const lanCenterY = bracketTopY - 0.26 * S;
        makeStrutBetween('well_lantern_chain', [lanX, bracketTopY + 0.01 * S, lanZ], [lanX, lanCenterY + 0.14 * S, lanZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCapGeo = makeLatheProfile([
            [0, lanCenterY + 0.08 * S],
            [L.rLantern * 1.18, lanCenterY + 0.08 * S],
            [L.rLantern * 0.72, lanCenterY + 0.15 * S],
            [0, lanCenterY + 0.18 * S]
        ], 6);
        const lanCap = markNamedPart(makeMesh('well_lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(lanX, 0, lanZ);
        animGroup.add(lanCap);

        const lanBaseGeo = makeLatheProfile([
            [0, lanCenterY - 0.13 * S],
            [L.rLantern * 0.85, lanCenterY - 0.13 * S],
            [L.rLantern * 1.05, lanCenterY - 0.08 * S],
            [0, lanCenterY - 0.08 * S]
        ], 6);
        const lanBase = makeMesh('well_lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(lanX, 0, lanZ);
        animGroup.add(lanBase);

        const lanGlassGeo = makeLatheProfile([
            [0, lanCenterY - 0.09 * S],
            [L.rLantern * 0.84, lanCenterY - 0.09 * S],
            [L.rLantern * 0.92, lanCenterY + 0.09 * S],
            [0, lanCenterY + 0.09 * S]
        ], 6);
        const lanGlass = markNamedPart(makeMesh('well_lantern_glass', lanGlassGeo, matLanternGlow, false));
        lanGlass.position.set(lanX, 0, lanZ);
        animGroup.add(lanGlass);
    }

    // 8. Plinth-Clamped Mossy Boulders & Clover Shrubs (Back-3/4 & Top-Down Polish)
    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.22, scaleY: 0.76, scaleZ: 1.08 });
    for (const [bi, bx, bz, bScale] of [
        [1, -0.82 * S, 0.56 * S, 1.0],
        [2, 0.78 * S, -0.62 * S, 1.15],
        [3, -0.62 * S, -0.76 * S, 0.85]
    ]) {
        const bush = makeMesh(`well_moss_clump_${bi}`, bushGeo, matMoss);
        bush.position.set(bx, L.plinthH + 0.10 * S, bz);
        bush.scale.setScalar(bScale);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const boulderGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.30, scaleY: 0.78, scaleZ: 1.12 });
    const boulder = makeMesh('well_accent_boulder', boulderGeo, matCobble);
    boulder.position.set(0.86 * S, L.plinthH + 0.09 * S, -0.34 * S);
    animGroup.add(boulder);

    // 9. Mandatory Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofApexY + (roofStyle === 'bell_pavilion' ? 0.44 : 0.16) * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('well_rim_l', animGroup, [0, L.wellTopY + 0.08 * S, L.rWellTop - 0.10 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_well_curb_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.wellTopY) * 0.5, 0],
        halfExtents: [L.rPlinth * 0.88, L.wellTopY * 0.5, L.rPlinth * 0.88],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_well_roof_canopy',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.eaveY + L.pitchH * 0.5, 0],
        halfExtents: [L.roofW * 0.5, L.pitchH * 0.55, L.roofD * 0.5],
        layer: 'architecture'
    });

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