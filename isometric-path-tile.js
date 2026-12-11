// Asset: isometric_path_tile | Pack: platformer | OpenPoly3D V1.0 Recipe
// 2.000m locked square isometric cobblestone path diorama tile with stratified earth skirt,
// sculpted pavers, dressed curbstones, verge foliage, and optional waystone lantern.

export const meta = {
    id: 'isometric_path_tile',
    name: 'Isometric Path Tile',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_path', 'tiling_floor'],
    sceneTags: ['isometric', 'path', 'tile', 'cobblestone', 'modular', 'diorama', 'platformer'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_cobble', options: ['meadow_cobble', 'autumn_grove', 'sandstone_oasis', 'frost_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileDepth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.68, step: 0.08 },
        pathWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.78, max: 1.14, step: 0.09 },
        pathShape: { type: 'select', group: 'structure', default: 'straight', options: ['straight', 'corner', 'crossroads'] },
        hasWaystoneLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Meadow Cobble Path', values: { colorway: 'meadow_cobble', accentColor: '', tileDepth: 0.48, pathWidth: 0.96, pathShape: 'straight', hasWaystoneLantern: true, nightMode: false } },
        compact_min: { label: 'Slim Bare Path', values: { colorway: 'meadow_cobble', accentColor: '', tileDepth: 0.36, pathWidth: 0.78, pathShape: 'straight', hasWaystoneLantern: false, nightMode: false } },
        grand_max: { label: 'Autumn Crossroads', values: { colorway: 'autumn_grove', accentColor: '', tileDepth: 0.68, pathWidth: 1.14, pathShape: 'crossroads', hasWaystoneLantern: true, nightMode: false } },
        night_or_state: { label: 'Frost Lantern Night', values: { colorway: 'frost_slate', accentColor: '#FF9E2C', tileDepth: 0.56, pathWidth: 0.96, pathShape: 'straight', hasWaystoneLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Sandstone Corner', values: { colorway: 'sandstone_oasis', accentColor: '#00E5FF', tileDepth: 0.48, pathWidth: 0.87, pathShape: 'corner', hasWaystoneLantern: true, nightMode: false } }
    },
    relatedAssets: ['isometric_stone_bridge_tile', 'isometric_water_stream_tile', 'isometric_garden_hedge_tile', 'isometric_plaza_fountain_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeFaceted, makeGroundFoliageClump, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_cobble', 'autumn_grove', 'sandstone_oasis', 'frost_slate'], 'meadow_cobble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileDepth = clamp(options.tileDepth, 0.36, 0.68, 0.48);
    const pathWidth = clamp(options.pathWidth, 0.78, 1.14, 0.96);
    const pathShape = pick(options.pathShape, ['straight', 'corner', 'crossroads'], 'straight');
    const hasWaystoneLantern = options.hasWaystoneLantern !== undefined ? Boolean(options.hasWaystoneLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileDepth, pathWidth, pathShape, hasWaystoneLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_cobble: {
            turf: '#56A846', foliage: '#3B8C5A', soil: '#7D5434', bedrock: '#4E5561',
            mortar: '#BFA988', stone: '#8A929E', curb: '#6B7380', wood: '#8C5B32',
            brass: '#D4A24C', glow: '#FF9E2C', flower: '#FFF6E5'
        },
        autumn_grove: {
            turf: '#C68438', foliage: '#A84B2A', soil: '#6B4226', bedrock: '#4B4852',
            mortar: '#C7A67B', stone: '#8E8278', curb: '#6A5E56', wood: '#6E4726',
            brass: '#D4A24C', glow: '#FF9E2C', flower: '#FFD166'
        },
        sandstone_oasis: {
            turf: '#E0BE80', foliage: '#4E9A54', soil: '#B5844E', bedrock: '#7C5D3E',
            mortar: '#D8C29D', stone: '#C9AE82', curb: '#9E825B', wood: '#7D532D',
            brass: '#D9A74A', glow: '#00E5FF', flower: '#FF8A80'
        },
        frost_slate: {
            turf: '#E6F0F8', foliage: '#4A7C7E', soil: '#64707D', bedrock: '#3B424D',
            mortar: '#9AA7B5', stone: '#768291', curb: '#55606E', wood: '#5A4332',
            brass: '#C9A45C', glow: '#00E5FF', flower: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_cobble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const turfH = 0.08;
    const soilH = (tileDepth - turfH) * 0.44;
    const bedrockH = tileDepth - turfH - soilH;
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        tileDepth,
        turfH,
        soilH,
        bedrockH,
        pathWidth,
        pathHalfW: pathWidth * 0.5,
        mortarH: 0.016,
        curbW: 0.085,
        curbH: 0.056,
        lanternX: -0.77,
        lanternZ: -0.77
    });

    const matTurf = makeMat('mat_tile_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02, aoYRange: [-L.tileDepth, 0.06]
    });
    const matSoil = makeMat('mat_tile_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.89, metalness: 0.02, aoYRange: [-L.tileDepth, 0.06]
    });
    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.92, metalness: 0.03, aoYRange: [-L.tileDepth, 0.06]
    });
    const matMortar = makeMat('mat_tile_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.90, metalness: 0.02
    });
    const matStone = makeMat('mat_tile_stone', 'secondary_trim', {
        color: pal.stone, roughness: 0.78, metalness: 0.03
    });
    const matCurb = makeMat('mat_tile_curb', 'secondary_trim', {
        color: pal.curb, roughness: 0.74, metalness: 0.04
    });
    const matFoliage = makeMat('mat_tile_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.64, metalness: 0.02
    });
    const matFlower = makeMat('mat_tile_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.48, metalness: 0.02
    });
    const matWood = makeMat('mat_tile_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_tile_glass', 'glass_clear', {
        color: '#BCE6FA', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_tile_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_tile_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4B321C';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.50);
        ctx.lineTo(w * 0.60, h * 0.50);
        ctx.lineTo(w * 0.60, h * 0.32);
        ctx.lineTo(w * 0.82, h * 0.50);
        ctx.lineTo(w * 0.60, h * 0.68);
        ctx.lineTo(w * 0.60, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('WAYPOINT', w * 0.5, h * 0.84, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_cobble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_turf) matByName.mat_tile_turf.color.set(p.turf);
        if (matByName.mat_tile_soil) matByName.mat_tile_soil.color.set(p.soil);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_mortar) matByName.mat_tile_mortar.color.set(p.mortar);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_curb) matByName.mat_tile_curb.color.set(p.curb);
        if (matByName.mat_tile_foliage) matByName.mat_tile_foliage.color.set(p.foliage);
        if (matByName.mat_tile_flower) matByName.mat_tile_flower.color.set(p.flower);
        if (matByName.mat_tile_wood) matByName.mat_tile_wood.color.set(p.wood);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_lantern_glow) {
            matByName.mat_tile_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_tile_lantern_glow, g, 1.55);
        }
    });

    // 1. Stratified 2.000m x 2.000m locked diorama base (top mating plane y = 0)
    const baseGroup = makeGroup('tile_base_strata');
    animGroup.add(baseGroup);

    const turfMesh = markNamedPart(makeMesh(
        'tile_turf_cap',
        makeRoundedBox(L.tileW, L.turfH, L.tileD, 0.008, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x', 'z'] }),
        matTurf
    ));
    turfMesh.position.set(0, -L.turfH * 0.5, 0);
    baseGroup.add(turfMesh);

    const soilMesh = markNamedPart(makeMesh(
        'tile_subsoil_layer',
        makeRoundedBox(L.tileW, L.soilH, L.tileD, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    soilMesh.position.set(0, -L.turfH - L.soilH * 0.5, 0);
    baseGroup.add(soilMesh);

    const bedrockMesh = markNamedPart(makeMesh(
        'tile_bedrock_layer',
        makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matBedrock
    ));
    bedrockMesh.position.set(0, -L.tileDepth + L.bedrockH * 0.5, 0);
    baseGroup.add(bedrockMesh);

    // 2. Mortar walkway bed (proud of y = 0 by 0.012m, non-overlapping arms)
    const pathGroup = makeGroup('tile_cobble_path');
    animGroup.add(pathGroup);

    const mortarCenterY = L.mortarH * 0.5 - 0.004;
    if (pathShape === 'straight' || pathShape === 'crossroads') {
        const mortarZ = markNamedPart(makeMesh(
            'path_mortar_z',
            makeRoundedBox(L.pathWidth, L.mortarH, L.tileD, 0.004, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
            matMortar
        ));
        mortarZ.position.set(0, mortarCenterY, 0);
        pathGroup.add(mortarZ);
    } else {
        const armLenZ = 1.0 + L.pathHalfW;
        const mortarCornerZ = markNamedPart(makeMesh(
            'path_mortar_corner_z',
            makeRoundedBox(L.pathWidth, L.mortarH, armLenZ, 0.004, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
            matMortar
        ));
        mortarCornerZ.position.set(0, mortarCenterY, 1.0 - armLenZ * 0.5);
        pathGroup.add(mortarCornerZ);
    }

    if (pathShape === 'crossroads' || pathShape === 'corner') {
        const wingLenX = 1.0 - L.pathHalfW;
        const wingSides = pathShape === 'crossroads' ? [-1, 1] : [1];
        for (const sgn of wingSides) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mortarX = makeMesh(
                `path_mortar_x_${tag}`,
                makeRoundedBox(wingLenX, L.mortarH, L.pathWidth, 0.004, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
                matMortar
            );
            mortarX.position.set(sgn * (L.pathHalfW + wingLenX * 0.5), mortarCenterY, 0);
            pathGroup.add(mortarX);
        }
    }

    // 3. Sculpted cobblestone pavers (strictly inside [-0.94, +0.94])
    const paverSpecs = [];
    const usableW = L.pathWidth - 0.14;
    const zRows = pathShape === 'corner' ? [-0.20, 0.24, 0.68] : [-0.72, -0.24, 0.24, 0.72];
    for (let r = 0; r < zRows.length; r++) {
        const zc = zRows[r];
        const stagger = (r % 2 === 0) ? 0.05 : -0.05;
        const wA = usableW * 0.48 + stagger;
        const wB = usableW - wA - 0.04;
        const xA = -usableW * 0.5 + wA * 0.5;
        const xB = usableW * 0.5 - wB * 0.5;
        paverSpecs.push({ x: xA, z: zc, w: wA, d: 0.36 });
        paverSpecs.push({ x: xB, z: zc, w: wB, d: 0.36 });
    }
    if (pathShape === 'corner' || pathShape === 'crossroads') {
        const xCols = pathShape === 'crossroads' ? [-0.72, 0.72] : [0.72];
        for (let c = 0; c < xCols.length; c++) {
            const xc = xCols[c];
            const dA = usableW * 0.46;
            const dB = usableW - dA - 0.04;
            paverSpecs.push({ x: xc, z: -usableW * 0.5 + dA * 0.5, w: 0.36, d: dA });
            paverSpecs.push({ x: xc, z: usableW * 0.5 - dB * 0.5, w: 0.36, d: dB });
        }
    }

    for (let i = 0; i < paverSpecs.length; i++) {
        const ps = paverSpecs[i];
        const ph = 0.026 + rand() * 0.006;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(ps.w, ph, ps.d, 0.014, 2, 2.3));
        const paver = makeMesh(`path_paver_${i + 1}`, pGeo, (i % 3 === 0) ? matCurb : matStone);
        paver.position.set(ps.x, ph * 0.5 + 0.002, ps.z);
        paver.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.03);
        pathGroup.add(paver);
        pGeo.dispose();
    }

    // 4. Dressed stone curbstones flanking non-opening path edges (inset within ±0.95m)
    const curbSpecs = [];
    const cOff = L.pathHalfW + L.curbW * 0.46;
    if (pathShape === 'straight') {
        for (const sgn of [-1, 1]) {
            for (const zc of [-0.64, 0.0, 0.64]) {
                curbSpecs.push({ x: sgn * cOff, z: zc, w: L.curbW, d: 0.54 });
            }
        }
    } else if (pathShape === 'corner') {
        for (const zc of [-0.14, 0.54]) {
            curbSpecs.push({ x: -cOff, z: zc, w: L.curbW, d: 0.56 });
        }
        curbSpecs.push({ x: -0.14, z: -cOff, w: 0.56, d: L.curbW });
        curbSpecs.push({ x: 0.54, z: -cOff, w: 0.56, d: L.curbW });
        curbSpecs.push({ x: cOff, z: 0.74, w: L.curbW, d: 0.34 });
        curbSpecs.push({ x: 0.74, z: cOff, w: 0.34, d: L.curbW });
    } else {
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                curbSpecs.push({ x: sx * cOff, z: sz * 0.76, w: L.curbW, d: 0.30 });
                curbSpecs.push({ x: sx * 0.76, z: sz * cOff, w: 0.30, d: L.curbW });
            }
        }
    }

    for (let i = 0; i < curbSpecs.length; i++) {
        const cs = curbSpecs[i];
        const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(cs.w, L.curbH, cs.d, 0.012, 2, 2.4));
        const curb = makeMesh(`path_curb_${i + 1}`, cGeo, matCurb);
        curb.position.set(cs.x, L.curbH * 0.5 - 0.010, cs.z);
        curb.rotation.y = (rand() - 0.5) * 0.025;
        pathGroup.add(curb);
        cGeo.dispose();
    }

    // 5. Verge grass tufts, mossy pebbles & wildflower clusters
    const vergeGroup = makeGroup('tile_verge_scatter');
    animGroup.add(vergeGroup);

    const openCorners = [];
    if (!hasWaystoneLantern) openCorners.push([-0.78, -0.74]);
    openCorners.push([0.78, -0.74], [-0.78, 0.74], [0.78, 0.74]);

    for (let i = 0; i < openCorners.length; i++) {
        const [cx, cz] = openCorners[i];
        const clump = makeGroundFoliageClump(`verge_grass_${i + 1}`, matFoliage, {
            blades: 6, width: 0.042, height: 0.13 + rand() * 0.04, tiltDeg: 24
        });
        clump.position.set(cx, -0.008, cz);
        clump.rotation.y = rand() * Math.PI * 2;
        vergeGroup.add(clump);

        const rPebble = 0.055 + rand() * 0.022;
        const rockGeo = makeSmoothBlob(rPebble, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: i + 17 });
        const rock = makeMesh(`verge_pebble_${i + 1}`, rockGeo, matStone);
        rock.position.set(cx - Math.sign(cx) * 0.08, rPebble * 0.34 - 0.012, cz + (i % 2 === 0 ? 0.07 : -0.07));
        rock.rotation.y = rand() * Math.PI;
        vergeGroup.add(rock);
        rockGeo.dispose();

        const blossomGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
        const blossom = makeMesh(`verge_blossom_${i + 1}`, blossomGeo, matFlower);
        blossom.position.set(cx + (i % 2 === 0 ? 0.06 : -0.05), 0.075, cz - 0.05);
        vergeGroup.add(blossom);
        blossomGeo.dispose();
    }

    // 6. Optional Waystone Lantern & Trail Signpost in (-X, -Z) corner
    let lanternGroup = null;
    if (hasWaystoneLantern) {
        lanternGroup = markNamedPart(makeGroup('waystone_lantern_assembly'));
        lanternGroup.position.set(L.lanternX, 0, L.lanternZ);
        animGroup.add(lanternGroup);

        const plinth = markNamedPart(makeMesh(
            'waystone_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.10, 0.22, 0.014, 2, 2.4)),
            matCurb
        ));
        plinth.position.set(0, 0.038, 0);
        lanternGroup.add(plinth);

        const pillar = markNamedPart(makeMesh(
            'waystone_pillar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.48, 0.14, 0.014, 2, 2.4, 0.84)),
            matStone
        ));
        pillar.position.set(0, 0.31, 0);
        lanternGroup.add(pillar);

        const plaque = markNamedPart(makeMesh(
            'waystone_sign_plaque',
            makeRoundedBox(0.12, 0.12, 0.024, 0.006, 1, 2.5),
            matWood
        ));
        plaque.position.set(0, 0.34, 0.072);
        lanternGroup.add(plaque);
        mountSurfaceDecal('waystone_sign_glyph', plaque, matSignDecal, [0.105, 0.105], {
            face: '+z', surfaceOffset: 0.0045, parent: lanternGroup
        });

        const collar = makeMesh(
            'waystone_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.055, 0.19, 0.010, 2, 2.5)),
            matCurb
        );
        collar.position.set(0, 0.565, 0);
        lanternGroup.add(collar);

        const glassCore = markNamedPart(makeMesh(
            'waystone_lantern_glass',
            makeRoundedBox(0.13, 0.17, 0.13, 0.012, 2, 2.4),
            matGlass,
            false
        ));
        glassCore.position.set(0, 0.675, 0);
        lanternGroup.add(glassCore);

        const glowGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));
        const glowCrystal = markNamedPart(makeMesh('waystone_glow_crystal', glowGeo, matGlow, false));
        glowCrystal.position.set(0, 0.675, 0);
        lanternGroup.add(glowCrystal);
        glowGeo.dispose();

        const postGeo = makeRoundedBox(0.018, 0.185, 0.018, 0.004, 1, 2.6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const mTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const mullion = makeMesh(`waystone_mullion_${mTag}`, postGeo, matBrass);
                mullion.position.set(sx * 0.064, 0.675, sz * 0.064);
                lanternGroup.add(mullion);
            }
        }
        postGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0, 0.0], [0.135, 0.0], [0.142, 0.025], [0.095, 0.065], [0.036, 0.115], [0.0, 0.125]
        ], 8));
        const lanternCap = markNamedPart(makeMesh('waystone_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(0, 0.76, 0);
        lanternCap.rotation.y = Math.PI * 0.125;
        lanternGroup.add(lanternCap);
        capGeo.dispose();

        const finialGeo = new THREE.SphereGeometry(0.024, 10, 8);
        const finial = makeMesh('waystone_finial', finialGeo, matBrass);
        finial.position.set(0, 0.895, 0);
        lanternGroup.add(finial);
        finialGeo.dispose();
    }

    // 7. Standard 2m modular sockets & analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, 0.028, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_tile_ground',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.tileDepth * 0.5, 0],
        halfExtents: [1.0, L.tileDepth * 0.5, 1.0],
        layer: 'terrain'
    });
    if (lanternGroup) {
        addAutoCollider(lanternGroup, { name: 'col_waystone_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}