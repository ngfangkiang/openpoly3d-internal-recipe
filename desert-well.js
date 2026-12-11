// Asset: desert_well | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Vinyl-chibi sandstone oasis well with articulated rotary windlass, bucket, 3 canopy styles & desert diorama props.
// Archetype: #15 nature_structure | Rig: static_diorama (+ autonomous winch_pivot)

export const meta = {
    id: 'desert_well',
    name: 'Desert Oasis Well',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interactive_winch', 'water_source', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['well', 'desert', 'oasis', 'sandstone', 'water', 'structure', 'arid_desert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunstone_ochre', options: ['sunstone_ochre', 'terracotta_oasis', 'moonlit_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wellRadius: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.1 },
        canopyStyle: { type: 'select', group: 'structure', default: 'cloth_awning', options: ['cloth_awning', 'palm_thatch', 'open_frame'] },
        hasOasisProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunstone Oasis Well',
            values: { colorway: 'sunstone_ochre', accentColor: '', wellRadius: 1.05, canopyStyle: 'cloth_awning', hasOasisProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Frontier Well',
            values: { colorway: 'sunstone_ochre', accentColor: '', wellRadius: 0.85, canopyStyle: 'open_frame', hasOasisProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Thatched Oasis',
            values: { colorway: 'terracotta_oasis', accentColor: '', wellRadius: 1.25, canopyStyle: 'palm_thatch', hasOasisProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Night Well',
            values: { colorway: 'moonlit_sand', accentColor: '#FF9E2C', wellRadius: 1.15, canopyStyle: 'cloth_awning', hasOasisProps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Thatched Desert Shrine',
            values: { colorway: 'terracotta_oasis', accentColor: '#00E5FF', wellRadius: 0.95, canopyStyle: 'palm_thatch', hasOasisProps: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['desert_caravan_tent', 'oasis_date_palm', 'terracotta_amphora_cluster', 'sandstone_market_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeFlaredRoof, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunstone_ochre', 'terracotta_oasis', 'moonlit_sand'], 'sunstone_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wellRadius = clamp(options.wellRadius, 0.85, 1.25, 1.05);
    const canopyStyle = pick(options.canopyStyle, ['cloth_awning', 'palm_thatch', 'open_frame'], 'cloth_awning');
    const hasOasisProps = options.hasOasisProps !== undefined ? Boolean(options.hasOasisProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wellRadius, canopyStyle, hasOasisProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunstone_ochre: {
            sandstone: '#D6B27C', sandstoneDark: '#B38B56', sand: '#E6CA92',
            timber: '#7A4E2B', awning: '#C94B38', thatch: '#C8A45E',
            terracotta: '#B95A3A', water: '#2EA8B8', cactus: '#4D8E4A',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        terracotta_oasis: {
            sandstone: '#CFA074', sandstoneDark: '#A8784E', sand: '#DFBA82',
            timber: '#6A4123', awning: '#2E7D8C', thatch: '#BFA058',
            terracotta: '#C8643B', water: '#24B4A8', cactus: '#3F8646',
            brass: '#D8AA52', glow: '#FFAE38'
        },
        moonlit_sand: {
            sandstone: '#C5B194', sandstoneDark: '#9A886E', sand: '#D4C3A4',
            timber: '#5C3D26', awning: '#3A5A8C', thatch: '#B29B6C',
            terracotta: '#A65644', water: '#2889A8', cactus: '#427A54',
            brass: '#CFA150', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunstone_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWell = wellRadius * S;
    const wallThick = 0.24 * S;
    const rInner = rWell - wallThick;
    const rPlinth = rWell + 0.94 * S;
    const plinthH = 0.20 * S;
    const rApron = rWell + 0.38 * S;
    const apronH = 0.06 * S;
    const curbBaseY = plinthH + apronH - 0.02 * S;
    const curbH = 0.90 * S;
    const curbTopY = curbBaseY + curbH;
    const copingH = 0.14 * S;
    const copingTopY = curbTopY + copingH - 0.02 * S;
    const postX = rWell - wallThick * 0.45;
    const postW = 0.18 * S;
    const postH = 1.62 * S;
    const postTopY = copingTopY + postH;
    const winchY = copingTopY + 0.84 * S;
    const roofW = postX * 2 + 0.94 * S;
    const roofD = rWell * 2 + 0.64 * S;
    const pitchH = 0.72 * S;

    const L = strictLayout({
        S, rWell, wallThick, rInner, rPlinth, plinthH, rApron, apronH,
        curbBaseY, curbH, curbTopY, copingH, copingTopY,
        waterY: curbTopY - 0.24 * S,
        postX, postW, postH, postTopY,
        beamW: postX * 2 + 0.56 * S,
        winchY, rDrum: 0.10 * S,
        rBucket: 0.19 * S, bucketH: 0.34 * S, bucketBotY: copingTopY + 0.02 * S,
        roofBaseY: postTopY - 0.04 * S, roofW, roofD, pitchH,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.12) * S
    });

    const matSandstone = makeMat('mat_well_sandstone', 'stone_mineral', { color: pal.sandstone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneDark = makeMat('mat_well_stone_dark', 'stone_mineral', { color: pal.sandstoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matSand = makeMat('mat_well_sand', 'primary_surface', { color: pal.sand, roughness: 0.91, metalness: 0.01 });
    const matTimber = makeMat('mat_well_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRope = makeMat('mat_well_rope', 'secondary_trim', { color: '#C6A672', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matAwning = makeMat('mat_well_awning', 'cloth_accent', { color: pal.awning, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matThatch = makeMat('mat_well_thatch', 'secondary_trim', { color: pal.thatch, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matTerracotta = makeMat('mat_well_terracotta', 'secondary_trim', { color: pal.terracotta, roughness: 0.64, metalness: 0.03 });
    const matCactus = makeMat('mat_well_cactus', 'primary_surface', { color: pal.cactus, roughness: 0.46, metalness: 0.03 });
    const matIron = makeMat('mat_well_iron', 'metal_hardware', { color: '#383E46', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_well_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_well_water', 'glass_clear', { color: pal.water, roughness: 0.10, metalness: 0.14 });
    const matGlow = makeMat('mat_well_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunstone_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_well_sandstone) matByName.mat_well_sandstone.color.set(p.sandstone);
        if (matByName.mat_well_stone_dark) matByName.mat_well_stone_dark.color.set(p.sandstoneDark);
        if (matByName.mat_well_sand) matByName.mat_well_sand.color.set(p.sand);
        if (matByName.mat_well_timber) matByName.mat_well_timber.color.set(p.timber);
        if (matByName.mat_well_awning) matByName.mat_well_awning.color.set(p.awning);
        if (matByName.mat_well_thatch) matByName.mat_well_thatch.color.set(p.thatch);
        if (matByName.mat_well_terracotta) matByName.mat_well_terracotta.color.set(p.terracotta);
        if (matByName.mat_well_water) matByName.mat_well_water.color.set(p.water);
        if (matByName.mat_well_cactus) matByName.mat_well_cactus.color.set(p.cactus);
        if (matByName.mat_well_brass) matByName.mat_well_brass.color.set(p.brass);
        if (matByName.mat_well_lantern_glow) {
            matByName.mat_well_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_well_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_well_lantern_glow, g, 1.85);
        }
    });

    // 1. Stepped Desert Plinth, Flagstone Apron & Sand Drifts
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.85],
        [L.rPlinth * 0.93, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('well_sand_plinth', plinthGeo, matSand));
    animGroup.add(plinthMesh);

    const apronGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rApron, L.plinthH - 0.01 * S],
        [L.rApron * 0.97, L.plinthH + L.apronH],
        [0, L.plinthH + L.apronH]
    ], 20);
    const apronMesh = markNamedPart(makeMesh('well_stone_apron', apronGeo, matStoneDark));
    animGroup.add(apronMesh);

    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.06 * S, 0.34 * S, 0.02 * S, 2, 2.4));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const rad = L.rApron + 0.22 * S;
        const slab = makeMesh(`plinth_flagstone_${i + 1}`, slabGeo, i % 2 === 0 ? matSandstone : matStoneDark);
        slab.position.set(Math.sin(ang) * rad, L.plinthH + 0.018 * S, Math.cos(ang) * rad);
        slab.rotation.set((rand() - 0.5) * 0.04, ang + (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.04);
        animGroup.add(slab);
    }
    slabGeo.dispose();

    const driftGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.45, scaleY: 0.30, scaleZ: 0.95 });
    for (const [di, ang] of [[1, 0.95], [2, 2.75], [3, 4.85]]) {
        const dr = L.rPlinth - 0.52 * S;
        const drift = makeMesh(`sand_drift_${di}`, driftGeo, matSand);
        drift.position.set(Math.sin(ang) * dr, L.plinthH + 0.02 * S, Math.cos(ang) * dr);
        drift.rotation.y = ang + 0.4;
        animGroup.add(drift);
    }
    driftGeo.dispose();

    // 2. Battered Hollow Sandstone Well Curb, Coping, Relief Quoins & Deep Oasis Water
    const curbGeo = makeLatheProfile([
        [L.rInner, L.curbBaseY],
        [L.rWell, L.curbBaseY],
        [L.rWell * 0.97, L.curbBaseY + L.curbH * 0.5],
        [L.rWell * 0.93, L.curbTopY],
        [L.rInner, L.curbTopY],
        [L.rInner, L.curbBaseY]
    ], 24);
    const curbMesh = markNamedPart(makeMesh('well_stone_curb', curbGeo, matSandstone));
    animGroup.add(curbMesh);

    const copingGeo = makeLatheProfile([
        [L.rInner - 0.03 * S, L.curbTopY - 0.02 * S],
        [L.rWell * 0.98, L.curbTopY - 0.02 * S],
        [L.rWell * 1.01, L.curbTopY + L.copingH * 0.45],
        [L.rWell * 0.97, L.copingTopY],
        [L.rInner - 0.01 * S, L.copingTopY],
        [L.rInner - 0.04 * S, L.curbTopY + L.copingH * 0.45],
        [L.rInner - 0.03 * S, L.curbTopY - 0.02 * S]
    ], 24);
    const copingMesh = markNamedPart(makeMesh('well_coping_rim', copingGeo, matStoneDark));
    animGroup.add(copingMesh);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.14 * S, 0.03 * S, 2, 2.45));
    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2 + 0.31;
        if (Math.abs(Math.sin(ang)) < 0.24) continue;
        const row = i % 2;
        const qY = L.curbBaseY + (row === 0 ? 0.24 : 0.58) * L.curbH;
        const qRad = L.rWell * (row === 0 ? 0.97 : 0.945) + 0.01 * S;
        const quoin = makeMesh(`curb_quoin_${i + 1}`, quoinGeo, row === 0 ? matStoneDark : matSandstone);
        quoin.position.set(Math.sin(ang) * qRad, qY, Math.cos(ang) * qRad);
        quoin.rotation.set((rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.05);
        animGroup.add(quoin);
    }
    quoinGeo.dispose();

    const waterGeo = makeLatheProfile([
        [0, L.curbBaseY + 0.04 * S],
        [L.rInner + 0.02 * S, L.curbBaseY + 0.04 * S],
        [L.rInner + 0.02 * S, L.waterY],
        [0, L.waterY]
    ], 20);
    const waterMesh = markNamedPart(makeMesh('well_water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);

    const rippleGeo = makeLatheProfile([
        [L.rInner * 0.36, L.waterY - 0.004 * S],
        [L.rInner * 0.52, L.waterY + 0.010 * S],
        [L.rInner * 0.66, L.waterY - 0.004 * S],
        [L.rInner * 0.36, L.waterY - 0.004 * S]
    ], 20);
    animGroup.add(makeMesh('well_water_ripple', rippleGeo, matWater, false));

    // Front & Back Carved Hieroglyphic Plaques (512px Civilization Motif)
    const motifMat = makeCanvasDecal('mat_well_hieroglyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.sandstoneDark, primaryColor: pal.sand, accentColor: pal.brass
        });
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.14 });

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.52 * S, 0.12 * S, 0.025 * S, 2, 2.5));
    const frontPlaque = markNamedPart(makeMesh('well_front_plaque', plaqueGeo, matStoneDark));
    frontPlaque.position.set(0, L.curbBaseY + L.curbH * 0.48, L.rWell * 0.95 + 0.02 * S);
    animGroup.add(frontPlaque);
    mountSurfaceDecal('well_front_motif', frontPlaque, motifMat, [0.44 * S, 0.42 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const backPlaque = makeMesh('well_back_plaque', plaqueGeo, matStoneDark);
    backPlaque.position.set(0, L.curbBaseY + L.curbH * 0.48, -(L.rWell * 0.95 + 0.02 * S));
    animGroup.add(backPlaque);
    mountSurfaceDecal('well_back_motif', backPlaque, motifMat, [0.44 * S, 0.42 * S], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });
    plaqueGeo.dispose();

    // 3. Twin Timber Support Posts, Iron Shoes, Knee Braces & Crossbeam
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH + 0.06 * S, L.postW, 0.03 * S, 2, 2.45, 0.92));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.08 * S, 0.16 * S, L.postW + 0.08 * S, 0.02 * S, 2, 2.5));
    const bandGeo = makeRoundedBox(L.postW + 0.04 * S, 0.07 * S, L.postW + 0.04 * S, 0.015 * S, 1, 2.5);
    const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const frameNodes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`well_post_${tag}`, postGeo, matTimber));
        post.position.set(px, L.copingTopY + L.postH * 0.5 - 0.03 * S, 0);
        const shoe = makeMesh(`well_post_shoe_${tag}`, shoeGeo, matIron);
        shoe.position.set(px, L.copingTopY + 0.05 * S, 0);
        const band = makeMesh(`well_post_band_${tag}`, bandGeo, matIron);
        band.position.set(px, L.winchY, 0);
        animGroup.add(post, shoe, band);
        frameNodes.push(post);

        for (const rz of [-1, 1]) {
            const riv = makeMesh(`post_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
            riv.position.set(px, L.winchY, rz * (L.postW * 0.5 + 0.02 * S));
            animGroup.add(riv);
        }

        makeStrutBetween(
            `post_knee_brace_${tag}`,
            [px, L.postTopY - 0.42 * S, 0],
            [px - sgn * 0.36 * S, L.postTopY - 0.06 * S, 0],
            0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }
    postGeo.dispose(); shoeGeo.dispose(); bandGeo.dispose(); rivetGeo.dispose();

    const crossBeam = markNamedPart(makeMesh(
        'well_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.45)),
        matTimber
    ));
    crossBeam.position.set(0, L.postTopY - 0.05 * S, 0);
    animGroup.add(crossBeam);
    frameNodes.push(crossBeam);

    // 4. Articulated Winch / Windlass Pivot, Rope & Hanging Wooden Bucket
    const winchPivot = mountPivotAtLocal('winch_pivot', animGroup, [0, L.winchY, 0], {
        role: 'winch_drum', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    markNamedPart(winchPivot);

    const drumHalfL = L.postX - L.postW * 0.25;
    const drumGeo = makeLatheProfile([
        [0, -drumHalfL],
        [L.rDrum * 0.65, -drumHalfL],
        [L.rDrum, -drumHalfL + 0.08 * S],
        [L.rDrum * 0.94, 0],
        [L.rDrum, drumHalfL - 0.08 * S],
        [L.rDrum * 0.65, drumHalfL],
        [0, drumHalfL]
    ], 16);
    const drumMesh = markNamedPart(makeMesh('winch_drum', drumGeo, matTimber));
    drumMesh.rotation.z = -Math.PI * 0.5;
    winchPivot.add(drumMesh);

    const coilHalfL = Math.min(0.28 * S, drumHalfL * 0.48);
    const coilPts = [[0, -coilHalfL]];
    const coilSteps = 10;
    for (let k = 0; k <= coilSteps; k++) {
        const t = k / coilSteps;
        const yv = -coilHalfL + t * coilHalfL * 2;
        const rib = L.rDrum + 0.036 * S + Math.sin(t * Math.PI * 6) * 0.010 * S;
        coilPts.push([rib, yv]);
    }
    coilPts.push([0, coilHalfL]);
    const ropeCoilMesh = makeMesh('winch_rope_coil', makeLatheProfile(coilPts, 16), matRope);
    ropeCoilMesh.rotation.z = -Math.PI * 0.5;
    winchPivot.add(ropeCoilMesh);

    // Crank assembly extending outside the right (-X) post
    const crankOuterX = -(L.postX + 0.28 * S);
    makeStrutBetween('winch_crank_axle', [-drumHalfL + 0.04 * S, 0, 0], [crankOuterX, 0, 0], 0.028 * S, matIron, { parent: winchPivot, embed: 0.02 * S });
    makeStrutBetween('winch_crank_arm', [crankOuterX, 0, 0], [crankOuterX, -0.24 * S, 0.08 * S], 0.026 * S, matIron, { parent: winchPivot, embed: 0.015 * S });
    const handleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0.01 * S], [0.038 * S, 0.09 * S], [0.030 * S, 0.17 * S], [0, 0.18 * S]
    ], 12);
    const crankHandle = markNamedPart(makeMesh('winch_crank_handle', handleGeo, matTimber));
    crankHandle.position.set(crankOuterX, -0.24 * S, 0.08 * S);
    crankHandle.rotation.z = Math.PI * 0.5;
    winchPivot.add(crankHandle);

    // Taut Drop Rope + Wooden Bucket with Iron Hoops & Bail
    const bucketTopY = L.bucketBotY + L.bucketH;
    const bailApexY = bucketTopY + 0.14 * S;
    makeStrutBetween('well_drop_rope', [0, L.winchY - L.rDrum * 0.85, 0], [0, bailApexY, 0], 0.018 * S, matRope, { parent: animGroup, embed: 0.02 * S });

    const bucketGeo = makeLatheProfile([
        [0, L.bucketBotY],
        [L.rBucket * 0.78, L.bucketBotY],
        [L.rBucket, bucketTopY],
        [L.rBucket * 0.88, bucketTopY],
        [L.rBucket * 0.68, L.bucketBotY + 0.05 * S],
        [0, L.bucketBotY + 0.05 * S]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('well_wood_bucket', bucketGeo, matTimber));
    animGroup.add(bucketMesh);

    const bucketWaterGeo = makeLatheProfile([
        [0, L.bucketBotY + 0.06 * S],
        [L.rBucket * 0.84, L.bucketBotY + 0.06 * S],
        [L.rBucket * 0.84, bucketTopY - 0.06 * S],
        [0, bucketTopY - 0.06 * S]
    ], 14);
    animGroup.add(makeMesh('bucket_water_fill', bucketWaterGeo, matWater, false));

    for (const [hi, frac] of [[1, 0.25], [2, 0.78]]) {
        const hy = L.bucketBotY + L.bucketH * frac;
        const rHoop = L.rBucket * (0.78 + 0.22 * frac) + 0.012 * S;
        const hoopGeo = makeLatheProfile([
            [rHoop - 0.016 * S, hy - 0.022 * S],
            [rHoop, hy - 0.022 * S],
            [rHoop, hy + 0.022 * S],
            [rHoop - 0.016 * S, hy + 0.022 * S],
            [rHoop - 0.016 * S, hy - 0.022 * S]
        ], 16);
        animGroup.add(makeMesh(`bucket_hoop_${hi}`, hoopGeo, matIron));
    }

    const bailGeo = makeTaperedTube([
        [-L.rBucket * 0.94, bucketTopY - 0.02 * S, 0],
        [-L.rBucket * 0.82, bucketTopY + 0.09 * S, 0],
        [0, bailApexY, 0],
        [L.rBucket * 0.82, bucketTopY + 0.09 * S, 0],
        [L.rBucket * 0.94, bucketTopY - 0.02 * S, 0]
    ], 0.014 * S, 12, 8);
    animGroup.add(makeMesh('bucket_iron_bail', bailGeo, matIron));

    // 5. Canopy Variants (cloth_awning | palm_thatch | open_frame)
    let canopyTopY = L.postTopY + 0.16 * S;
    if (canopyStyle === 'cloth_awning') {
        const awningGeo = makeFlaredRoof(L.roofW, L.pitchH, L.roofD, 0.08 * S, L.roofSag, { ridgeAxis: 'x' });
        const awningMesh = markNamedPart(makeMesh('well_cloth_awning', awningGeo, matAwning));
        awningMesh.position.set(0, L.roofBaseY, 0);
        animGroup.add(awningMesh);
        frameNodes.push(awningMesh);

        const ridgePole = makeMesh('awning_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.24 * S, 0.11 * S, 0.12 * S, 0.025 * S, 2, 2.5)), matTimber);
        ridgePole.position.set(0, L.roofBaseY + L.pitchH + 0.04 * S, 0);
        animGroup.add(ridgePole);

        const valanceGeo = makeRoundedBox(L.roofW * 0.98, 0.16 * S, 0.05 * S, 0.015 * S, 2, 2.4);
        for (const sz of [-1, 1]) {
            const val = makeMesh(`awning_valance_${sz > 0 ? 'f' : 'b'}`, valanceGeo, matAwning);
            val.position.set(0, L.roofBaseY - 0.05 * S, sz * (L.roofD * 0.49));
            animGroup.add(val);
            for (const sx of [-1, 1]) {
                makeStrutBetween(
                    `awning_rafter_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * L.postX, L.postTopY - 0.05 * S, 0],
                    [sx * (L.roofW * 0.42), L.roofBaseY + 0.02 * S, sz * (L.roofD * 0.46)],
                    0.036 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
                );
            }
        }
        valanceGeo.dispose();
        canopyTopY = L.roofBaseY + L.pitchH + 0.12 * S;
    } else if (canopyStyle === 'palm_thatch') {
        const thatchPitch = L.pitchH * 1.18;
        const thatchGeo = makeFlaredRoof(L.roofW * 1.06, thatchPitch, L.roofD * 1.06, 0.18 * S, L.roofSag * 0.65, { ridgeAxis: 'x' });
        const thatchMesh = markNamedPart(makeMesh('well_palm_thatch_roof', thatchGeo, matThatch));
        thatchMesh.position.set(0, L.roofBaseY - 0.02 * S, 0);
        animGroup.add(thatchMesh);
        frameNodes.push(thatchMesh);

        const ridgeCap = makeMesh('thatch_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 1.08, 0.18 * S, 0.24 * S, 0.05 * S, 2, 2.4)), matThatch);
        ridgeCap.position.set(0, L.roofBaseY + thatchPitch + 0.06 * S, 0);
        animGroup.add(ridgeCap);

        const tieGeo = makeRoundedBox(0.14 * S, 0.14 * S, L.roofD * 0.78, 0.025 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const tie = makeMesh(`thatch_gable_tie_${sx > 0 ? 'l' : 'r'}`, tieGeo, matTimber);
            tie.position.set(sx * L.postX, L.roofBaseY + 0.05 * S, 0);
            animGroup.add(tie);
        }
        tieGeo.dispose();
        canopyTopY = L.roofBaseY + thatchPitch + 0.16 * S;
    } else {
        const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.12 * S, 0.12 * S, 0.12 * S, 0.02 * S, 2, 2.5));
        for (const sz of [-1, 1]) {
            const hdr = makeMesh(`pergola_header_${sz > 0 ? 'f' : 'b'}`, headerGeo, matTimber);
            hdr.position.set(0, L.postTopY + 0.06 * S, sz * (L.rWell * 0.42));
            animGroup.add(hdr);
        }
        headerGeo.dispose();

        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.08 * S, L.rWell * 1.15, 0.02 * S, 1, 2.5));
        for (let i = 0; i < 5; i++) {
            const sx = -L.postX + (i / 4) * L.postX * 2;
            const slat = makeMesh(`pergola_slat_${i + 1}`, slatGeo, matTimber);
            slat.position.set(sx, L.postTopY + 0.13 * S, 0);
            animGroup.add(slat);
        }
        slatGeo.dispose();
        canopyTopY = L.postTopY + 0.18 * S;
    }

    // 6. Hero Asymmetric Oasis Props (Watering Trough, Amphorae, Brass Lantern & Desert Scrub)
    if (hasOasisProps) {
        // Carved Sandstone Watering Trough (+X, +Z quadrant, clamped inside plinth)
        const trX = L.rWell + 0.34 * S;
        const trZ = 0.34 * S;
        const trough = markNamedPart(makeMesh(
            'oasis_water_trough',
            makeRecessedPanel(0.56 * S, 0.28 * S, 0.38 * S, 0.06 * S, 0.16 * S, 0.02 * S, { upAxis: '+y' }),
            matSandstone
        ));
        trough.position.set(trX, L.plinthH + 0.12 * S, trZ);
        trough.rotation.y = -0.52;
        animGroup.add(trough);

        const troughWater = makeMesh('trough_water_fill', makeRoundedBox(0.42 * S, 0.04 * S, 0.24 * S, 0.01 * S, 1, 2.5), matWater, false);
        troughWater.position.set(trX, L.plinthH + 0.19 * S, trZ);
        troughWater.rotation.y = -0.52;
        animGroup.add(troughWater);

        // Twin Terracotta Amphorae (-X, +Z quadrant, non-overlapping footprints inside plinth)
        const tallJarGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.18 * S, 0.18 * S], [0.19 * S, 0.34 * S],
            [0.09 * S, 0.46 * S], [0.11 * S, 0.54 * S], [0.08 * S, 0.54 * S], [0.07 * S, 0.44 * S], [0, 0.42 * S]
        ], 16);
        const tallJar = markNamedPart(makeMesh('oasis_amphora_tall', tallJarGeo, matTerracotta));
        tallJar.position.set(-(L.rWell + 0.34 * S), L.plinthH - 0.01 * S, 0.30 * S);
        tallJar.rotation.z = 0.04;
        animGroup.add(tallJar);

        const roundJarGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.21 * S, 0.14 * S], [0.18 * S, 0.28 * S],
            [0.09 * S, 0.36 * S], [0.11 * S, 0.41 * S], [0.08 * S, 0.41 * S], [0, 0.34 * S]
        ], 16);
        const roundJar = makeMesh('oasis_amphora_round', roundJarGeo, matTerracotta);
        roundJar.position.set(-(L.rWell + 0.12 * S), L.plinthH - 0.01 * S, 0.64 * S);
        roundJar.rotation.z = -0.05;
        animGroup.add(roundJar);

        // Hanging Brass Desert Lantern on Left (+X) Post
        const lanX = L.postX + 0.32 * S;
        const lanHookY = L.copingTopY + 1.24 * S;
        const lanZ = 0.12 * S;
        makeStrutBetween('lantern_bracket_arm', [L.postX, lanHookY, 0], [lanX, lanHookY, lanZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_bracket_brace', [L.postX, lanHookY - 0.22 * S, 0], [L.postX + 0.18 * S, lanHookY, lanZ * 0.55], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [lanX, lanHookY, lanZ], [lanX, lanHookY - 0.16 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanBaseY = lanHookY - 0.46 * S;
        const lanCapGeo = makeLatheProfile([
            [0, 0.22 * S], [0.12 * S, 0.22 * S], [0.08 * S, 0.29 * S], [0.03 * S, 0.32 * S], [0, 0.32 * S]
        ], 12);
        const lanFootGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.11 * S, 0.05 * S], [0, 0.05 * S]
        ], 12);
        const lanCoreGeo = makeLatheProfile([
            [0, 0.04 * S], [0.085 * S, 0.05 * S], [0.095 * S, 0.14 * S], [0.085 * S, 0.23 * S], [0, 0.23 * S]
        ], 12);
        const lanCap = markNamedPart(makeMesh('oasis_lantern_cap', lanCapGeo, matBrass));
        const lanFoot = makeMesh('oasis_lantern_foot', lanFootGeo, matBrass);
        const lanCore = markNamedPart(makeMesh('oasis_lantern_core', lanCoreGeo, matGlow, false));
        lanCap.position.set(lanX, lanBaseY, lanZ);
        lanFoot.position.set(lanX, lanBaseY, lanZ);
        lanCore.position.set(lanX, lanBaseY, lanZ);
        animGroup.add(lanCap, lanFoot, lanCore);

        // Back-3/4 Desert Succulent Clump & Chiseled Sandstone Boulders
        const cacX = L.rWell + 0.36 * S;
        const cacZ = -0.44 * S;
        const cacMain = makeMesh('oasis_cactus_main', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 0.92, scaleY: 1.55, scaleZ: 0.88 }), matCactus);
        cacMain.position.set(cacX, L.plinthH + 0.20 * S, cacZ);
        const cacPup = makeMesh('oasis_cactus_pup', makeSmoothBlob(0.13 * S, { wSeg: 8, hSeg: 7, amp: 0.09, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.92 }), matCactus);
        cacPup.position.set(cacX - 0.16 * S, L.plinthH + 0.13 * S, cacZ - 0.10 * S);
        cacPup.rotation.z = 0.22;
        animGroup.add(cacMain, cacPup);

        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.22 * S, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0 })));
        const rockBack = makeMesh('desert_boulder_back', rockGeo, matStoneDark);
        rockBack.position.set(-(L.rWell + 0.34 * S), L.plinthH + 0.10 * S, -0.46 * S);
        rockBack.rotation.y = 0.75;
        animGroup.add(rockBack);
        rockGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rApron + 0.26 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, canopyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, curbMesh, copingMesh], { name: 'col_well_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(frameNodes, { name: 'col_well_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}