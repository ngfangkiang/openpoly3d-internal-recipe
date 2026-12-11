// Asset: isometric_dirt_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Grid-locked 2.0m x 2.0m isometric vinyl diorama dirt tile with 3-strata cut-away earth, surface variants, and trail lantern marker.

export const meta = {
    id: 'isometric_dirt_tile',
    name: 'Isometric Dirt Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'isometric_terrain_tile', 'walkable_ground'],
    sceneTags: ['isometric', 'dirt', 'tile', 'terrain', 'soil', 'path', 'diorama', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 35, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'loam_meadow', options: ['loam_meadow', 'red_clay_canyon', 'wet_peat_marsh'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileHeight: { type: 'number', group: 'proportion', default: 0.56, min: 0.40, max: 0.72, step: 0.08 },
        surfaceStyle: { type: 'select', group: 'structure', default: 'natural_path', options: ['natural_path', 'tilled_furrows', 'rocky_trail'] },
        hasTrailMarker: { type: 'boolean', group: 'structure', default: true },
        hasGrassTufts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Loam Meadow Trail',
            values: { colorway: 'loam_meadow', accentColor: '', tileHeight: 0.56, surfaceStyle: 'natural_path', hasTrailMarker: true, hasGrassTufts: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Dirt Tile',
            values: { colorway: 'loam_meadow', accentColor: '', tileHeight: 0.40, surfaceStyle: 'natural_path', hasTrailMarker: false, hasGrassTufts: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Red Clay Canyon',
            values: { colorway: 'red_clay_canyon', accentColor: '', tileHeight: 0.72, surfaceStyle: 'rocky_trail', hasTrailMarker: true, hasGrassTufts: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Peat Trail',
            values: { colorway: 'wet_peat_marsh', accentColor: '#FF9E2C', tileHeight: 0.56, surfaceStyle: 'rocky_trail', hasTrailMarker: true, hasGrassTufts: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tilled Farmland Furrows',
            values: { colorway: 'loam_meadow', accentColor: '#56A846', tileHeight: 0.48, surfaceStyle: 'tilled_furrows', hasTrailMarker: false, hasGrassTufts: true, nightMode: false }
        }
    },
    relatedAssets: ['isometric_grass_tile', 'isometric_cobble_path_tile', 'isometric_river_stream_tile', 'isometric_wooden_fence_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeSmoothBlob, makeFaceted, makeLatheProfile,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['loam_meadow', 'red_clay_canyon', 'wet_peat_marsh'], 'loam_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileHeight = clamp(options.tileHeight, 0.40, 0.72, 0.56);
    const surfaceStyle = pick(options.surfaceStyle, ['natural_path', 'tilled_furrows', 'rocky_trail'], 'natural_path');
    const hasTrailMarker = options.hasTrailMarker !== undefined ? Boolean(options.hasTrailMarker) : true;
    const hasGrassTufts = options.hasGrassTufts !== undefined ? Boolean(options.hasGrassTufts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileHeight, surfaceStyle, hasTrailMarker, hasGrassTufts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        loam_meadow: {
            bedrock: '#525964',
            subsoil: '#7B5436',
            topsoil: '#9C6B3F',
            furrow: '#6E4726',
            stone: '#7A828E',
            foliage: '#56A846',
            foliageTip: '#8ED068',
            wood: '#8A5B36',
            brass: '#D4A24C',
            mushroom: '#C93B4B',
            glow: '#FF9E2C'
        },
        red_clay_canyon: {
            bedrock: '#5A4642',
            subsoil: '#9A4B34',
            topsoil: '#C26A46',
            furrow: '#7E3B28',
            stone: '#9C8B7A',
            foliage: '#6D8C42',
            foliageTip: '#A6BC65',
            wood: '#7A4F2E',
            brass: '#D4A24C',
            mushroom: '#E29E4B',
            glow: '#FF9E2C'
        },
        wet_peat_marsh: {
            bedrock: '#3C434B',
            subsoil: '#4B3E36',
            topsoil: '#645245',
            furrow: '#3E322B',
            stone: '#66717A',
            foliage: '#2E6F40',
            foliageTip: '#56A846',
            wood: '#5E422C',
            brass: '#C99A48',
            mushroom: '#D96B52',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.loam_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockH = tileHeight * 0.34;
    const subsoilH = tileHeight * 0.44;
    const topsoilH = tileHeight - bedrockH - subsoilH;

    const L = strictLayout({
        tileW: 2.0,
        tileH: tileHeight,
        bedrockH,
        subsoilH,
        topsoilH,
        subsoilW: 1.988,
        topsoilW: 1.976,
        subsoilY: bedrockH + subsoilH * 0.5,
        topsoilY: bedrockH + subsoilH + topsoilH * 0.5,
        postX: -0.58,
        postZ: -0.56,
        postH: 0.76,
        rPost: 0.052
    });

    const matBedrock = makeMat('mat_dirt_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.tileH], weathering: roleProfile.weatheringPreset
    });
    const matSubsoil = makeMat('mat_dirt_subsoil', 'primary_surface', {
        color: pal.subsoil, roughness: 0.88, metalness: 0.01, microKind: 'stone', aoYRange: [0, L.tileH]
    });
    const matTopsoil = makeMat('mat_dirt_topsoil', 'primary_surface', {
        color: pal.topsoil, roughness: 0.86, metalness: 0.01, microKind: 'stone', aoYRange: [0, L.tileH]
    });
    const matFurrow = makeMat('mat_dirt_furrow', 'secondary_trim', {
        color: pal.furrow, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matStone = makeMat('mat_dirt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.04
    });
    const matFoliage = makeMat('mat_dirt_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 42, baseColor: pal.foliage, tipColor: pal.foliageTip
    });
    const matGrassCard = makeMat('mat_dirt_grass_card', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.76, metalness: 0.01, aoBottom: 0.52
    });
    const matWood = makeMat('mat_dirt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'bark'
    });
    const matBrass = makeMat('mat_dirt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_dirt_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
    });
    const matMushroom = makeMat('mat_dirt_mushroom', 'organic_skin', {
        color: pal.mushroom, roughness: 0.42, metalness: 0.04
    });
    const matStem = makeMat('mat_dirt_stem', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.56, metalness: 0.02
    });
    const matGlass = makeMat('mat_dirt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_dirt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTrailDecal = makeCanvasDecal('mat_dirt_trail_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(24, 36, w - 48, h - 72);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 36, w - 48, h - 72);
        ctx.fillStyle = '#525964';
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.50);
        ctx.lineTo(w * 0.62, h * 0.50);
        ctx.lineTo(w * 0.62, h * 0.34);
        ctx.lineTo(w * 0.82, h * 0.50);
        ctx.lineTo(w * 0.62, h * 0.66);
        ctx.lineTo(w * 0.62, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TRAIL 04', w * 0.50, h * 0.26, w - 80);
    }, { size: 256, roughness: 0.72, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.loam_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dirt_bedrock) matByName.mat_dirt_bedrock.color.set(p.bedrock);
        if (matByName.mat_dirt_subsoil) matByName.mat_dirt_subsoil.color.set(p.subsoil);
        if (matByName.mat_dirt_topsoil) matByName.mat_dirt_topsoil.color.set(p.topsoil);
        if (matByName.mat_dirt_furrow) matByName.mat_dirt_furrow.color.set(p.furrow);
        if (matByName.mat_dirt_stone) matByName.mat_dirt_stone.color.set(p.stone);
        if (matByName.mat_dirt_foliage) matByName.mat_dirt_foliage.color.set(p.foliage);
        if (matByName.mat_dirt_wood) matByName.mat_dirt_wood.color.set(p.wood);
        if (matByName.mat_dirt_brass) matByName.mat_dirt_brass.color.set(p.brass);
        if (matByName.mat_dirt_mushroom) matByName.mat_dirt_mushroom.color.set(p.mushroom);
        if (matByName.mat_dirt_glow) {
            matByName.mat_dirt_glow.color.set(g);
            setDayEmissive(matByName.mat_dirt_glow, g, 0.30);
            setNightEmissive(matByName.mat_dirt_glow, g, 1.55);
        }
    });

    // Primary: 3-Strata 2.0m x 2.0m Isometric Cut-Away Earth Block
    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileW, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const subsoilGeo = makeRoundedBox(L.subsoilW, L.subsoilH + 0.012, L.subsoilW, 0.018, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] });
    const subsoilMesh = markNamedPart(makeMesh('tile_subsoil_layer', subsoilGeo, matSubsoil));
    subsoilMesh.position.set(0, L.subsoilY, 0);
    animGroup.add(subsoilMesh);
    subsoilGeo.dispose();

    const topsoilGeo = makeRoundedBox(L.topsoilW, L.topsoilH + 0.014, L.topsoilW, 0.028, { segments: 2, smoothness: 2.35 });
    const topsoilMesh = markNamedPart(makeMesh('tile_topsoil_cap', topsoilGeo, matTopsoil));
    topsoilMesh.position.set(0, L.topsoilY, 0);
    animGroup.add(topsoilMesh);
    topsoilGeo.dispose();

    // Cut-away strata bands & embedded geological pebbles on all 4 isometric faces (strictly inside +/- 0.998m)
    const bandGeoX = makeRoundedBox(1.88, 0.036, 0.012, 0.005, 1, 2.5);
    const bandGeoZ = makeRoundedBox(0.012, 0.036, 1.88, 0.005, 1, 2.5);
    const bandY = L.bedrockH + L.subsoilH * 0.38;
    for (const sgn of [-1, 1]) {
        const tagZ = sgn > 0 ? 'front' : 'back';
        const bandZ = makeMesh(`strata_band_${tagZ}`, bandGeoX, matFurrow);
        bandZ.position.set(0, bandY, sgn * 0.991);
        animGroup.add(bandZ);

        const tagX = sgn > 0 ? 'left' : 'right';
        const bandX = makeMesh(`strata_band_${tagX}`, bandGeoZ, matFurrow);
        bandX.position.set(sgn * 0.991, bandY, 0);
        animGroup.add(bandX);
    }
    bandGeoX.dispose();
    bandGeoZ.dispose();

    const sidePebGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052, 0)));
    const sidePebCoords = [
        [-0.48, bandY + 0.04, 0.980], [0.42, bandY - 0.05, 0.980],
        [-0.36, bandY - 0.04, -0.980], [0.54, bandY + 0.05, -0.980],
        [0.980, bandY + 0.03, -0.44], [0.980, bandY - 0.06, 0.38],
        [-0.980, bandY - 0.03, 0.50], [-0.980, bandY + 0.05, -0.32]
    ];
    for (let i = 0; i < sidePebCoords.length; i++) {
        const [px, py, pz] = sidePebCoords[i];
        const sp = makeMesh(`strata_pebble_${i + 1}`, sidePebGeo, i % 2 === 0 ? matStone : matBedrock);
        sp.position.set(px, py, pz);
        sp.scale.set(1.15, 0.65, 0.72);
        sp.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3);
        animGroup.add(sp);
    }
    sidePebGeo.dispose();

    // Secondary: Topsoil Organic Clod Undulations
    const clodGeo = makeSmoothBlob(0.24, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.24, scaleZ: 1.15, seed: 17 });
    const clodLayout = [
        [-0.42, 0.36, 1.05, 0.3],
        [0.44, -0.34, 1.12, 1.4],
        [0.18, 0.48, 0.92, 2.2],
        [-0.22, -0.38, 0.88, 0.9]
    ];
    for (let i = 0; i < clodLayout.length; i++) {
        const [cx, cz, sc, ry] = clodLayout[i];
        const clod = makeMesh(`dirt_mound_${i + 1}`, clodGeo, i % 2 === 0 ? matTopsoil : matFurrow);
        clod.position.set(cx, L.tileH - 0.016, cz);
        clod.scale.set(sc, 1.0, sc);
        clod.rotation.y = ry;
        animGroup.add(clod);
    }
    clodGeo.dispose();

    // Surface Variant Structure Geometry (strictly inside +/- 0.88m)
    const stepStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.16, 0)));
    const smallPebGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.068, 0)));

    if (surfaceStyle === 'natural_path') {
        const pathStones = [
            [-0.56, 0.52, 1.25, 0.34, 0.98, 0.35],
            [-0.14, 0.22, 1.40, 0.32, 1.08, -0.22],
            [0.24, -0.06, 1.30, 0.34, 1.02, 0.48],
            [0.58, -0.42, 1.18, 0.32, 0.94, -0.40],
            [0.48, 0.46, 0.95, 0.30, 0.86, 0.80]
        ];
        for (let i = 0; i < pathStones.length; i++) {
            const [sx, sz, kx, ky, kz, ry] = pathStones[i];
            const st = markNamedPart(makeMesh(`path_stone_${i + 1}`, stepStoneGeo, matStone));
            st.position.set(sx, L.tileH + 0.008, sz);
            st.scale.set(kx, ky, kz);
            st.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
            animGroup.add(st);
        }
    } else if (surfaceStyle === 'tilled_furrows') {
        const ridgeGeo = makeRoundedBox(1.56, 0.095, 0.26, 0.042, 2, 2.25);
        const ridgeZs = [-0.52, 0.0, 0.52];
        for (let i = 0; i < ridgeZs.length; i++) {
            const ridge = markNamedPart(makeMesh(`soil_furrow_ridge_${i + 1}`, ridgeGeo, i === 1 ? matFurrow : matTopsoil));
            ridge.position.set(0.04, L.tileH + 0.018, ridgeZs[i]);
            animGroup.add(ridge);
        }
        ridgeGeo.dispose();

        const clodBitGeo = makeSmoothBlob(0.065, { wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.2, scaleY: 0.7, scaleZ: 1.0, seed: 31 });
        const bitPos = [[-0.62, -0.26], [0.58, 0.26], [-0.28, 0.24], [0.22, -0.25], [0.68, -0.52]];
        for (let i = 0; i < bitPos.length; i++) {
            const cb = makeMesh(`tilled_clod_${i + 1}`, clodBitGeo, matFurrow);
            cb.position.set(bitPos[i][0], L.tileH + 0.012, bitPos[i][1]);
            cb.rotation.y = rand() * Math.PI;
            animGroup.add(cb);
        }
        clodBitGeo.dispose();
    } else {
        const outcropPos = [
            [-0.48, 0.44, 1.45, 0.85, 1.20, 0.4],
            [0.46, -0.44, 1.60, 1.05, 1.30, 1.2],
            [0.36, 0.34, 1.15, 0.65, 1.05, 2.1],
            [-0.12, -0.10, 1.25, 0.42, 0.96, -0.5],
            [0.64, 0.08, 0.95, 0.58, 0.88, 0.9]
        ];
        for (let i = 0; i < outcropPos.length; i++) {
            const [ox, oz, kx, ky, kz, ry] = outcropPos[i];
            const rock = markNamedPart(makeMesh(`trail_outcrop_${i + 1}`, stepStoneGeo, i % 2 === 0 ? matStone : matBedrock));
            rock.position.set(ox, L.tileH + 0.04 * ky, oz);
            rock.scale.set(kx, ky, kz);
            rock.rotation.set((rand() - 0.5) * 0.2, ry, (rand() - 0.5) * 0.2);
            animGroup.add(rock);
        }
    }

    const scatterPebbles = [
        [-0.72, 0.16], [-0.28, 0.66], [0.66, 0.22], [0.14, -0.64], [-0.08, 0.62], [0.72, -0.14]
    ];
    for (let i = 0; i < scatterPebbles.length; i++) {
        const pb = makeMesh(`surface_pebble_${i + 1}`, smallPebGeo, i % 2 === 0 ? matStone : matBedrock);
        pb.position.set(scatterPebbles[i][0], L.tileH + 0.012, scatterPebbles[i][1]);
        pb.scale.set(1.15, 0.52, 0.92);
        pb.rotation.y = rand() * Math.PI;
        animGroup.add(pb);
    }
    stepStoneGeo.dispose();
    smallPebGeo.dispose();

    // Hero Asymmetric Accent: Chunky Wooden Trail Marker Post + Hanging Brass/Glass Lantern
    if (hasTrailMarker) {
        const postBase = makeMesh('marker_stone_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.08, 0.24, 0.022, 1, 2.4)), matStone);
        postBase.position.set(L.postX, L.tileH + 0.022, L.postZ);
        animGroup.add(postBase);

        const postMesh = markNamedPart(makeMesh('marker_wood_post', makeRoundedBox(L.rPost * 2, L.postH, L.rPost * 2, 0.018, 2, 2.4, 0.90), matWood));
        postMesh.position.set(L.postX, L.tileH + L.postH * 0.5 - 0.02, L.postZ);
        animGroup.add(postMesh);

        const capGeo = makeRoundedBox(L.rPost * 2.5, 0.055, L.rPost * 2.5, 0.014, 1, 2.5);
        const postCap = makeMesh('marker_brass_cap', capGeo, matBrass);
        postCap.position.set(L.postX, L.tileH + L.postH - 0.01, L.postZ);
        animGroup.add(postCap);
        capGeo.dispose();

        const signBoard = markNamedPart(makeMesh('marker_sign_board', makeRoundedBox(0.38, 0.16, 0.036, 0.010, 1, 2.5), matWood));
        signBoard.position.set(L.postX + 0.14, L.tileH + L.postH * 0.66, L.postZ + L.rPost + 0.014);
        animGroup.add(signBoard);
        mountSurfaceDecal('marker_sign_decal', signBoard, matTrailDecal, [0.34, 0.13], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const armY = L.tileH + L.postH - 0.09;
        const armEndZ = L.postZ + 0.24;
        const armMesh = makeStrutBetween(
            'marker_lantern_arm',
            [L.postX, armY, L.postZ],
            [L.postX, armY + 0.02, armEndZ],
            [0.018, 0.014],
            matIron,
            { embedA: 0.02, embedB: 0.01, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(armMesh);

        const chainMesh = makeStrutBetween(
            'marker_lantern_chain',
            [L.postX, armY + 0.01, armEndZ - 0.02],
            [L.postX, armY - 0.09, armEndZ - 0.02],
            [0.009, 0.009],
            matIron,
            { embedA: 0.01, embedB: 0.015, radialSeg: 6, parent: animGroup }
        );
        markNamedPart(chainMesh);

        const lantY = armY - 0.18;
        const lantZ = armEndZ - 0.02;
        const lantHoodGeo = makeLatheProfile([[0, 0.055], [0.028, 0.048], [0.072, 0.008], [0.072, 0.0], [0, 0.0]], 10);
        const lantHood = makeMesh('lantern_brass_hood', lantHoodGeo, matBrass);
        lantHood.position.set(L.postX, lantY + 0.068, lantZ);
        animGroup.add(lantHood);
        lantHoodGeo.dispose();

        const lantGlassGeo = new THREE.CylinderGeometry(0.054, 0.046, 0.115, 10);
        const lantGlass = makeMesh('lantern_glass_body', lantGlassGeo, matGlass, false);
        lantGlass.position.set(L.postX, lantY + 0.012, lantZ);
        animGroup.add(lantGlass);
        lantGlassGeo.dispose();

        const lantCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));
        const lantCore = markNamedPart(makeMesh('lantern_glow_core', lantCoreGeo, matGlow, false));
        lantCore.position.set(L.postX, lantY + 0.012, lantZ);
        animGroup.add(lantCore);
        lantCoreGeo.dispose();

        const lantBaseGeo = makeLatheProfile([[0, 0.024], [0.056, 0.024], [0.062, 0.008], [0.042, 0.0], [0, 0.0]], 10);
        const lantBase = makeMesh('lantern_brass_base', lantBaseGeo, matBrass);
        lantBase.position.set(L.postX, lantY - 0.062, lantZ);
        animGroup.add(lantBase);
        lantBaseGeo.dispose();
    }

    // Tertiary: Vinyl Grass Cushions, Ground Foliage Clumps & Diorama Mushrooms
    if (hasGrassTufts) {
        const mossGeo = makeSmoothBlob(0.12, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.15, seed: 53 });
        const tuftCoords = [
            [-0.72, -0.68, 1.05],
            [-0.42, -0.70, 0.85],
            [0.68, 0.64, 1.10],
            [0.54, 0.72, 0.82],
            [-0.70, 0.62, 0.92]
        ];
        for (let i = 0; i < tuftCoords.length; i++) {
            const [gx, gz, sc] = tuftCoords[i];
            const moss = makeMesh(`moss_cushion_${i + 1}`, mossGeo, matFoliage);
            moss.position.set(gx, L.tileH + 0.008, gz);
            moss.scale.set(sc, 1.0, sc);
            moss.rotation.y = rand() * Math.PI;
            animGroup.add(moss);

            if (i < 4) {
                const clump = makeGroundFoliageClump(`grass_tuft_${i + 1}`, matGrassCard, {
                    blades: 5, width: 0.16 * sc, height: 0.18 * sc, tiltDeg: 22, shadow: false
                });
                clump.position.set(gx + 0.02, L.tileH - 0.008, gz - 0.02);
                clump.rotation.y = rand() * Math.PI;
                animGroup.add(clump);
            }
        }
        mossGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0.048], [0.026, 0.044], [0.048, 0.022], [0.052, 0.004], [0.018, 0.0], [0, 0.0]], 10);
        const stemGeo = new THREE.CylinderGeometry(0.012, 0.016, 0.056, 8);
        const mushSpots = [[-0.68, -0.34, 1.0], [-0.74, -0.26, 0.72]];
        for (let i = 0; i < mushSpots.length; i++) {
            const [mx, mz, ms] = mushSpots[i];
            const st = makeMesh(`diorama_mushroom_stem_${i + 1}`, stemGeo, matStem);
            st.position.set(mx, L.tileH + 0.020 * ms, mz);
            st.scale.setScalar(ms);
            const cp = makeMesh(`diorama_mushroom_cap_${i + 1}`, capGeo, matMushroom);
            cp.position.set(mx, L.tileH + 0.042 * ms, mz);
            cp.scale.setScalar(ms);
            cp.rotation.z = (i === 0 ? 0.10 : -0.14);
            animGroup.add(st, cp);
        }
        capGeo.dispose();
        stemGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.tileH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });

    addCollider({
        name: 'col_dirt_tile_ground',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.tileH * 0.5, 0],
        halfExtents: [1.0, L.tileH * 0.5, 1.0],
        layer: 'terrain'
    });
    if (hasTrailMarker) {
        addCollider({
            name: 'col_trail_marker_post',
            type: 'box',
            parentNode: animGroup,
            center: [L.postX + 0.04, L.tileH + L.postH * 0.5, L.postZ + 0.06],
            halfExtents: [0.22, L.postH * 0.5, 0.18],
            layer: 'prop'
        });
    }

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