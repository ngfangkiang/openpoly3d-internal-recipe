// Asset: isometric_lawn_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked isometric vinyl-chibi lawn diorama tile with dual-strata soil cutaway,
// mowed turf decal, selectable stepping-stone/timber-border/open-lawn layouts, shrubs, wildflowers & garden lantern.

export const meta = {
    id: 'isometric_lawn_tile',
    name: 'Isometric Lawn Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'isometric_tile', 'ground_surface', 'night_lantern'],
    sceneTags: ['isometric', 'lawn', 'tile', 'grass', 'garden', 'modular_terrain', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 35, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'golf_stripes', 'autumn_park', 'zen_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        baseThickness: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.52, step: 0.06 },
        pathStyle: { type: 'select', group: 'structure', default: 'stepping_stones', options: ['stepping_stones', 'timber_border', 'open_lawn'] },
        hasGardenLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Spring Stepping Lawn',
            values: { colorway: 'spring_meadow', accentColor: '', baseThickness: 0.38, pathStyle: 'stepping_stones', hasGardenLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Striped Turf',
            values: { colorway: 'golf_stripes', accentColor: '', baseThickness: 0.28, pathStyle: 'open_lawn', hasGardenLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Timber Garden',
            values: { colorway: 'spring_meadow', accentColor: '#FF6B9D', baseThickness: 0.52, pathStyle: 'timber_border', hasGardenLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Zen Moss Night',
            values: { colorway: 'zen_moss', accentColor: '#FF9E2C', baseThickness: 0.44, pathStyle: 'stepping_stones', hasGardenLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Autumn Timber Bed',
            values: { colorway: 'autumn_park', accentColor: '#FF7043', baseThickness: 0.34, pathStyle: 'timber_border', hasGardenLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['isometric_stone_path_tile', 'isometric_pond_tile', 'isometric_flowerbed_tile', 'isometric_picket_fence_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_meadow', 'golf_stripes', 'autumn_park', 'zen_moss'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const baseThickness = clamp(options.baseThickness, 0.28, 0.52, 0.38);
    const pathStyle = pick(options.pathStyle, ['stepping_stones', 'timber_border', 'open_lawn'], 'stepping_stones');
    const hasGardenLantern = options.hasGardenLantern !== undefined ? Boolean(options.hasGardenLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, baseThickness, pathStyle, hasGardenLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spring_meadow: {
            grass: '#56A846', grassLight: '#73C258', shrub: '#3B8C4A',
            soil: '#7B5438', bedrock: '#525964', stone: '#9BA3AE',
            wood: '#9C6B3F', metal: '#B89048', flower: '#FF7EA5', glow: '#FF9E2C'
        },
        golf_stripes: {
            grass: '#4CA344', grassLight: '#6EC45E', shrub: '#2F7A42',
            soil: '#6E4C34', bedrock: '#4E5661', stone: '#AEB6BF',
            wood: '#8A5E36', metal: '#C9A45A', flower: '#FFF6E5', glow: '#FFD166'
        },
        autumn_park: {
            grass: '#8BA446', grassLight: '#A8B856', shrub: '#C66A36',
            soil: '#6C472F', bedrock: '#4E4B4A', stone: '#8E8B86',
            wood: '#7A4E2D', metal: '#A67C46', flower: '#FF7043', glow: '#FF9E2C'
        },
        zen_moss: {
            grass: '#4C8B4C', grassLight: '#62A35C', shrub: '#2E6F40',
            soil: '#5E4638', bedrock: '#474F58', stone: '#808A94',
            wood: '#6E4726', metal: '#6E7A84', flower: '#F4A6B8', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spring_meadow;
    const accentHex = resolveHex(accentColor, pal.flower);
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockH = Number((baseThickness * 0.28).toFixed(4));
    const soilH = Number((baseThickness * 0.50).toFixed(4));
    const turfH = Number((baseThickness - bedrockH - soilH).toFixed(4));

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        bedrockW: 1.976,
        bedrockH,
        soilH,
        turfH,
        soilTopY: bedrockH + soilH,
        topY: baseThickness,
        safeHalf: 0.86,
        lanternX: 0.58,
        lanternZ: -0.56,
        lanternH: 0.54
    });

    const matBedrock = makeMat('mat_lawn_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.92, metalness: 0.02, aoYRange: [0, L.topY]
    });
    const matSoil = makeMat('mat_lawn_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoYRange: [0, L.topY]
    });
    const matGrass = makeMat('mat_lawn_turf', 'primary_surface', {
        color: pal.grass, roughness: 0.80, metalness: 0.02, aoYRange: [L.soilTopY, L.topY + 0.14]
    });
    const matShrub = makeMat('mat_lawn_shrub', 'primary_surface', {
        color: pal.shrub, roughness: 0.74, metalness: 0.02
    });
    const matStone = makeMat('mat_lawn_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03
    });
    const matWood = makeMat('mat_lawn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matMetal = makeMat('mat_lawn_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlower = makeMat('mat_lawn_flower', 'cloth_accent', {
        color: accentHex, roughness: 0.44, metalness: 0.04
    });
    const matLanternGlow = makeMat('mat_lawn_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, baseColor: pal.shrub, tipColor: pal.grassLight
    });
    const matTuft = makeMat('mat_lawn_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, depthWrite: true,
        side: THREE.DoubleSide, roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    const turfDecalMat = makeCanvasDecal('mat_lawn_mow_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const stripeCount = colorway === 'golf_stripes' ? 8 : 6;
        const sw = w / stripeCount;
        for (let i = 0; i < stripeCount; i++) {
            ctx2d.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 220, 0.14)' : 'rgba(18, 52, 22, 0.10)';
            ctx2d.fillRect(i * sw, 0, sw, h);
        }
        ctx2d.fillStyle = 'rgba(255, 250, 210, 0.16)';
        for (let i = 0; i < 42; i++) {
            const cx = ((i * 97 + 29) % 460) + 26;
            const cy = ((i * 151 + 43) % 460) + 26;
            const rDot = 2.5 + (i % 4) * 1.4;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rDot, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.01, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spring_meadow;
        const fl = rHex(applied.accentColor, p.flower);
        const gl = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lawn_bedrock) matByName.mat_lawn_bedrock.color.set(p.bedrock);
        if (matByName.mat_lawn_soil) matByName.mat_lawn_soil.color.set(p.soil);
        if (matByName.mat_lawn_turf) matByName.mat_lawn_turf.color.set(p.grass);
        if (matByName.mat_lawn_shrub) matByName.mat_lawn_shrub.color.set(p.shrub);
        if (matByName.mat_lawn_stone) matByName.mat_lawn_stone.color.set(p.stone);
        if (matByName.mat_lawn_wood) matByName.mat_lawn_wood.color.set(p.wood);
        if (matByName.mat_lawn_metal) matByName.mat_lawn_metal.color.set(p.metal);
        if (matByName.mat_lawn_flower) matByName.mat_lawn_flower.color.set(fl);
        if (matByName.mat_lawn_lantern_glow) {
            matByName.mat_lawn_lantern_glow.color.set(gl);
            setDayEmissive(matByName.mat_lawn_lantern_glow, gl, 0.24);
            setNightEmissive(matByName.mat_lawn_lantern_glow, gl, 1.55);
        }
    });

    const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.45;

    const bedrockMesh = markNamedPart(makeMesh(
        'tile_bedrock_base',
        makeRoundedBox(L.bedrockW, L.bedrockH, L.bedrockW, 0.014, { segments: 2, smoothness: smoothVal }),
        matBedrock
    ));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);

    const soilMesh = markNamedPart(makeMesh(
        'tile_soil_strata',
        makeRoundedBox(L.tileW, L.soilH, L.tileD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    soilMesh.position.set(0, L.bedrockH + L.soilH * 0.5, 0);
    animGroup.add(soilMesh);

    const turfMesh = markNamedPart(makeMesh(
        'tile_turf_cap',
        makeRoundedBox(L.tileW, L.turfH, L.tileD, 0.022, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matGrass
    ));
    turfMesh.position.set(0, L.soilTopY + L.turfH * 0.5, 0);
    animGroup.add(turfMesh);

    mountSurfaceDecal('tile_mow_stripes', turfMesh, turfDecalMat, [1.94, 1.94], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const soilPebbleGeo = makeSmoothBlob(0.042, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.85, seed: 11 });
    const sidePebbleSpots = [
        [-0.58, L.bedrockH + L.soilH * 0.42, 0.968],
        [0.42, L.bedrockH + L.soilH * 0.62, 0.968],
        [0.968, L.bedrockH + L.soilH * 0.38, -0.34],
        [0.968, L.bedrockH + L.soilH * 0.65, 0.52],
        [-0.968, L.bedrockH + L.soilH * 0.48, 0.28],
        [0.18, L.bedrockH + L.soilH * 0.52, -0.968]
    ];
    for (let i = 0; i < sidePebbleSpots.length; i++) {
        const sp = sidePebbleSpots[i];
        const peb = makeMesh(`soil_strata_pebble_${i + 1}`, soilPebbleGeo, matStone);
        peb.position.set(sp[0], sp[1], sp[2]);
        peb.rotation.set((rand() - 0.5) * 0.2, i * 0.7, (rand() - 0.5) * 0.2);
        animGroup.add(peb);
    }
    soilPebbleGeo.dispose();

    const moundGeo = makeSmoothBlob(0.36, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.18, scaleZ: 1.10, seed: 23 });
    for (const [mi, mx, mz, ry] of [[1, -0.46, -0.44, 0.35], [2, 0.48, 0.44, -0.52]]) {
        const mound = makeMesh(`lawn_micro_mound_${mi}`, moundGeo, matGrass);
        mound.position.set(mx, L.topY - 0.012, mz);
        mound.rotation.y = ry;
        animGroup.add(mound);
    }
    moundGeo.dispose();

    if (pathStyle === 'stepping_stones') {
        const stoneSpecs = [
            { x: -0.60, z: 0.58, sx: 0.24, sz: 0.19, ry: 0.32 },
            { x: -0.30, z: 0.26, sx: 0.22, sz: 0.18, ry: -0.18 },
            { x: 0.02, z: 0.02, sx: 0.26, sz: 0.21, ry: 0.14 },
            { x: 0.30, z: -0.24, sx: 0.21, sz: 0.17, ry: -0.28 },
            { x: 0.16, z: -0.62, sx: 0.23, sz: 0.18, ry: 0.22 }
        ];
        for (let i = 0; i < stoneSpecs.length; i++) {
            const st = stoneSpecs[i];
            const pts = [
                [-st.sx, -st.sz * 0.65],
                [-st.sx * 0.35, -st.sz],
                [st.sx * 0.55, -st.sz * 0.88],
                [st.sx, -st.sz * 0.15],
                [st.sx * 0.72, st.sz * 0.85],
                [-st.sx * 0.25, st.sz],
                [-st.sx * 0.92, st.sz * 0.45]
            ];
            const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.048, 0.010, { axis: 'y', cornerRadius: 0.04, bevelSegments: 2 }));
            const slab = markNamedPart(makeMesh(`stepping_stone_${i + 1}`, slabGeo, matStone));
            slab.position.set(st.x, L.topY + 0.008, st.z);
            slab.rotation.set((rand() - 0.5) * 0.04, st.ry, (rand() - 0.5) * 0.04);
            animGroup.add(slab);
            slabGeo.dispose();
        }
    } else if (pathStyle === 'timber_border') {
        const curbLen = 1.66;
        const curbH = 0.095;
        const curbT = 0.088;
        const curbGeoX = bakeConvexEdgeHighlight(makeRoundedBox(curbLen, curbH, curbT, 0.018, 2, 2.45));
        const curbGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(curbT, curbH, curbLen - curbT * 2, 0.018, 2, 2.45));
        for (const [ci, sz] of [[1, 0.78], [2, -0.78]]) {
            const beam = markNamedPart(makeMesh(`timber_curb_x_${ci}`, curbGeoX, matWood));
            beam.position.set(0, L.topY + curbH * 0.5 - 0.016, sz);
            animGroup.add(beam);
        }
        for (const [ci, sx] of [[1, 0.78], [2, -0.78]]) {
            const beam = markNamedPart(makeMesh(`timber_curb_z_${ci}`, curbGeoZ, matWood));
            beam.position.set(sx, L.topY + curbH * 0.5 - 0.016, 0);
            animGroup.add(beam);
        }
        curbGeoX.dispose();
        curbGeoZ.dispose();

        const pinGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.024, 0.014], [0.018, 0.026], [0, 0.032]], 10);
        for (const sx of [-0.78, 0.78]) {
            for (const sz of [-0.78, 0.78]) {
                const pin = makeMesh(`curb_corner_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matMetal);
                pin.position.set(sx, L.topY + curbH - 0.022, sz);
                animGroup.add(pin);
            }
        }
        pinGeo.dispose();
    } else {
        const riverPebGeo = makeSmoothBlob(0.068, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.05, seed: 37 });
        for (const [pi, px, pz, sc] of [[1, -0.22, 0.34, 1.0], [2, 0.32, -0.18, 0.85], [3, -0.14, -0.42, 0.75], [4, 0.24, 0.48, 0.92]]) {
            const p = makeMesh(`lawn_garden_pebble_${pi}`, riverPebGeo, matStone);
            p.position.set(px, L.topY + 0.008, pz);
            p.scale.setScalar(sc);
            p.rotation.y = pi * 1.1;
            animGroup.add(p);
        }
        riverPebGeo.dispose();
    }

    const bushSpecs = [
        { name: 'shrub_cluster_main', x: -0.60, z: -0.58, r: 0.21, sx: 1.18, sy: 0.88, sz: 1.12, seed: 41 },
        { name: 'shrub_cluster_sub_a', x: -0.40, z: -0.64, r: 0.14, sx: 1.12, sy: 0.84, sz: 1.05, seed: 47 },
        { name: 'shrub_cluster_sub_b', x: -0.66, z: -0.36, r: 0.13, sx: 1.06, sy: 0.82, sz: 1.15, seed: 53 },
        { name: 'shrub_accent_front', x: 0.62, z: 0.56, r: 0.15, sx: 1.22, sy: 0.78, sz: 1.08, seed: 59 }
    ];
    for (const b of bushSpecs) {
        const bGeo = makeSmoothBlob(b.r, { wSeg: 12, hSeg: 9, amp: 0.11, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed });
        const bush = markNamedPart(makeMesh(b.name, bGeo, matShrub));
        bush.position.set(b.x, L.topY + b.r * b.sy * 0.62 - 0.015, b.z);
        animGroup.add(bush);
        bGeo.dispose();
    }

    const tuftCoords = [
        [-0.72, 0.12], [-0.48, 0.68], [0.16, 0.64],
        [0.68, 0.18], [0.34, -0.64], [-0.14, -0.22]
    ];
    for (let i = 0; i < tuftCoords.length; i++) {
        const tuft = makeGroundFoliageClump(`lawn_grass_tuft_${i + 1}`, matTuft, {
            blades: 5, width: 0.15, height: 0.12 + (i % 3) * 0.025, tiltDeg: 26, shadow: false
        });
        tuft.position.set(tuftCoords[i][0], L.topY - 0.010, tuftCoords[i][1]);
        tuft.rotation.y = i * 1.05;
        animGroup.add(tuft);
    }

    const stemGeo = makeLatheProfile([[0, 0], [0.011, 0], [0.008, 0.075], [0, 0.080]], 8);
    const blossomGeo = makeSmoothBlob(0.036, { wSeg: 10, hSeg: 7, amp: 0.16, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.15, seed: 71 });
    const flowerSpots = [
        [-0.44, -0.44], [-0.56, -0.24], [0.50, 0.64], [0.66, 0.42], [-0.66, 0.44]
    ];
    for (let i = 0; i < flowerSpots.length; i++) {
        const fx = flowerSpots[i][0];
        const fz = flowerSpots[i][1];
        const stem = makeMesh(`wildflower_stem_${i + 1}`, stemGeo, matShrub);
        stem.position.set(fx, L.topY - 0.012, fz);
        stem.rotation.set((rand() - 0.5) * 0.14, 0, (rand() - 0.5) * 0.14);
        const blossom = makeMesh(`wildflower_blossom_${i + 1}`, blossomGeo, matFlower);
        blossom.position.set(fx, L.topY + 0.068, fz);
        blossom.rotation.y = i * 0.9;
        animGroup.add(stem, blossom);
    }
    stemGeo.dispose();
    blossomGeo.dispose();

    if (hasGardenLantern) {
        const lx = L.lanternX;
        const lz = L.lanternZ;
        const baseY = L.topY - 0.015;

        const lanternPlinth = markNamedPart(makeMesh(
            'garden_lantern_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.075, 0.22, 0.018, 2, 2.5)),
            matStone
        ));
        lanternPlinth.position.set(lx, baseY + 0.0375, lz);
        animGroup.add(lanternPlinth);

        const postGeo = makeLatheProfile([
            [0, 0], [0.072, 0], [0.066, 0.035], [0.044, 0.065],
            [0.038, 0.22], [0.062, 0.245], [0.078, 0.265], [0, 0.270]
        ], 14);
        const lanternPost = markNamedPart(makeMesh('garden_lantern_post', postGeo, matMetal));
        lanternPost.position.set(lx, baseY + 0.065, lz);
        animGroup.add(lanternPost);
        postGeo.dispose();

        const glassY = baseY + 0.335;
        const lanternCore = markNamedPart(makeMesh(
            'garden_lantern_core',
            makeRoundedBox(0.11, 0.15, 0.11, 0.022, 2, 2.4),
            matLanternGlow, false
        ));
        lanternCore.position.set(lx, glassY + 0.075, lz);
        animGroup.add(lanternCore);

        const mullionOffsets = [[-0.062, -0.062], [0.062, -0.062], [0.062, 0.062], [-0.062, 0.062]];
        for (let i = 0; i < mullionOffsets.length; i++) {
            const mo = mullionOffsets[i];
            makeStrutBetween(
                `lantern_mullion_${i + 1}`,
                [lx + mo[0], glassY - 0.008, lz + mo[1]],
                [lx + mo[0], glassY + 0.158, lz + mo[1]],
                0.011, matMetal, { parent: animGroup, embed: 0.010, radialSeg: 8 }
            );
        }

        const capGeo = makeLatheProfile([
            [0, 0], [0.118, 0], [0.112, 0.022], [0.068, 0.062],
            [0.024, 0.086], [0.028, 0.105], [0.016, 0.122], [0, 0.128]
        ], 14);
        const lanternCap = markNamedPart(makeMesh('garden_lantern_cap', capGeo, matMetal));
        lanternCap.position.set(lx, glassY + 0.152, lz);
        animGroup.add(lanternCap);
        capGeo.dispose();

        addCollider({
            name: 'col_garden_lantern',
            type: 'box',
            parentNode: animGroup,
            center: [lx, L.topY + L.lanternH * 0.5, lz],
            halfExtents: [0.12, L.lanternH * 0.5, 0.12],
            layer: 'prop'
        });
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_terrain'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_terrain'] });

    addAutoCollider([bedrockMesh, soilMesh, turfMesh], {
        name: 'col_lawn_tile_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}