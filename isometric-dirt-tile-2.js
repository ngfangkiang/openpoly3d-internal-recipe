// Asset: isometric_dirt_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.000m x 2.000m grid-locked isometric cutaway dirt tile with multi-strata soil, fieldstones & optional trail post.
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
    affordances: ['modular_2m_terrain', 'isometric_tile', 'walkable_surface'],
    sceneTags: ['isometric', 'dirt', 'tile', 'terrain', 'modular', 'soil', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_loam', options: ['warm_loam', 'red_clay', 'ash_peat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileThickness: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.68, step: 0.08 },
        stoneClusterCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 1 },
        hasGrassAndProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Loam Dirt Tile', values: { colorway: 'warm_loam', accentColor: '', tileThickness: 0.48, stoneClusterCount: 4, hasGrassAndProps: true, nightMode: false } },
        compact_min: { label: 'Flat Bare Soil', values: { colorway: 'warm_loam', accentColor: '', tileThickness: 0.36, stoneClusterCount: 0, hasGrassAndProps: false, nightMode: false } },
        grand_max: { label: 'Deep Rocky Trail Tile', values: { colorway: 'red_clay', accentColor: '', tileThickness: 0.68, stoneClusterCount: 6, hasGrassAndProps: true, nightMode: false } },
        night_or_state: { label: 'Twilight Lantern Path', values: { colorway: 'ash_peat', accentColor: '#FF9E2C', tileThickness: 0.56, stoneClusterCount: 3, hasGrassAndProps: true, nightMode: true } },
        alt_silhouette: { label: 'Red Clay Cobble Patch', values: { colorway: 'red_clay', accentColor: '#7BE86A', tileThickness: 0.44, stoneClusterCount: 5, hasGrassAndProps: false, nightMode: false } }
    },
    relatedAssets: ['isometric_grass_tile', 'isometric_cobble_path_tile', 'isometric_water_stream_tile', 'isometric_farm_crop_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_loam', 'red_clay', 'ash_peat'], 'warm_loam');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileThickness = clamp(options.tileThickness, 0.36, 0.68, 0.48);
    const stoneClusterCount = clampInt(options.stoneClusterCount, 0, 6, 4);
    const hasGrassAndProps = options.hasGrassAndProps !== undefined ? Boolean(options.hasGrassAndProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileThickness, stoneClusterCount, hasGrassAndProps, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_loam: {
            bedrock: '#5A5F69', subsoil: '#7A5438', topsoil: '#9A6C44', mound: '#865B38',
            stone: '#7E8692', grass: '#56A846', wood: '#6E4726', iron: '#3A414A', glow: '#FF9E2C'
        },
        red_clay: {
            bedrock: '#5E5354', subsoil: '#8D4934', topsoil: '#B46546', mound: '#9B5338',
            stone: '#8C7E76', grass: '#6EA245', wood: '#643E22', iron: '#383C44', glow: '#FF9E2C'
        },
        ash_peat: {
            bedrock: '#3F454F', subsoil: '#544B46', topsoil: '#6B5E54', mound: '#5B4F46',
            stone: '#6F7782', grass: '#478C56', wood: '#573B26', iron: '#323842', glow: '#7BE86A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_loam;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockH = tileThickness * 0.34;
    const subsoilH = tileThickness * 0.40;
    const topsoilH = tileThickness - bedrockH - subsoilH;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        subW: 1.948,
        subD: 1.948,
        bedrockH,
        subsoilH,
        topsoilH,
        topY: tileThickness,
        postX: -0.64,
        postZ: -0.58,
        postH: 0.68
    });

    const matBedrock = makeMat('mat_dirt_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.topY]
    });
    const matSubsoil = makeMat('mat_dirt_subsoil', 'secondary_trim', {
        color: pal.subsoil, roughness: 0.88, metalness: 0.02, microKind: 'cork', aoYRange: [0, L.topY]
    });
    const matTopsoil = makeMat('mat_dirt_topsoil', 'primary_surface', {
        color: pal.topsoil, roughness: 0.86, metalness: 0.02, microKind: 'cork', aoYRange: [0, L.topY]
    });
    const matMound = makeMat('mat_dirt_mound', 'secondary_trim', {
        color: pal.mound, roughness: 0.88, metalness: 0.02, microKind: 'cork'
    });
    const matStone = makeMat('mat_dirt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matGrass = makeMat('mat_dirt_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.62, metalness: 0.02
    });
    const matWood = makeMat('mat_dirt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matIron = makeMat('mat_dirt_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_dirt_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const surfaceDecalMat = makeCanvasDecal('mat_dirt_surface_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.06, w * 0.5, h * 0.5, w * 0.48);
        grad.addColorStop(0, 'rgba(62, 38, 22, 0.24)');
        grad.addColorStop(0.55, 'rgba(78, 50, 30, 0.12)');
        grad.addColorStop(1, 'rgba(78, 50, 30, 0.0)');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = 'rgba(54, 34, 18, 0.22)';
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.82);
        ctx2d.quadraticCurveTo(w * 0.46, h * 0.56, w * 0.80, h * 0.24);
        ctx2d.stroke();

        for (let i = 0; i < 90; i++) {
            const px = (0.08 + ((i * 73) % 84) / 100) * w;
            const py = (0.08 + ((i * 47 + 19) % 84) / 100) * h;
            const pr = 2 + (i % 5);
            ctx2d.fillStyle = i % 3 === 0 ? 'rgba(224, 192, 152, 0.22)' : 'rgba(48, 30, 18, 0.26)';
            ctx2d.beginPath();
            ctx2d.arc(px, py, pr, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, roughness: 0.90, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_loam;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dirt_bedrock) matByName.mat_dirt_bedrock.color.set(p.bedrock);
        if (matByName.mat_dirt_subsoil) matByName.mat_dirt_subsoil.color.set(p.subsoil);
        if (matByName.mat_dirt_topsoil) matByName.mat_dirt_topsoil.color.set(p.topsoil);
        if (matByName.mat_dirt_mound) matByName.mat_dirt_mound.color.set(p.mound);
        if (matByName.mat_dirt_stone) matByName.mat_dirt_stone.color.set(p.stone);
        if (matByName.mat_dirt_grass) matByName.mat_dirt_grass.color.set(p.grass);
        if (matByName.mat_dirt_wood) matByName.mat_dirt_wood.color.set(p.wood);
        if (matByName.mat_dirt_lantern_core) {
            matByName.mat_dirt_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_dirt_lantern_core, g, 0.28);
            setNightEmissive(matByName.mat_dirt_lantern_core, g, 1.55);
        }
    });

    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const subsoilGeo = makeRoundedBox(L.subW, L.subsoilH, L.subD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const subsoilMesh = markNamedPart(makeMesh('tile_subsoil_strata', subsoilGeo, matSubsoil));
    subsoilMesh.position.set(0, L.bedrockH + L.subsoilH * 0.5, 0);
    animGroup.add(subsoilMesh);
    subsoilGeo.dispose();

    const topsoilGeo = makeRoundedBox(L.tileW, L.topsoilH, L.tileD, 0.018, { segments: 2, smoothness: 2.45, flatAxes: ['x', 'z'] });
    const topsoilMesh = markNamedPart(makeMesh('tile_topsoil_cap', topsoilGeo, matTopsoil));
    topsoilMesh.position.set(0, L.bedrockH + L.subsoilH + L.topsoilH * 0.5, 0);
    animGroup.add(topsoilMesh);
    topsoilGeo.dispose();

    mountSurfaceDecal('dirt_wear_decal', topsoilMesh, surfaceDecalMat, [1.74, 1.74], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    const strataStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052, 0)));
    const strataMidY = L.bedrockH + L.subsoilH * 0.5;
    const sideSpecs = [
        [-0.48, strataMidY + 0.01, 0.968], [0.42, strataMidY - 0.02, 0.968],
        [-0.36, strataMidY - 0.01, -0.968], [0.52, strataMidY + 0.02, -0.968],
        [0.968, strataMidY + 0.01, -0.44], [0.968, strataMidY - 0.02, 0.38],
        [-0.968, strataMidY - 0.01, 0.46], [-0.968, strataMidY + 0.02, -0.34]
    ];
    for (let i = 0; i < sideSpecs.length; i++) {
        const [sx, sy, sz] = sideSpecs[i];
        const st = makeMesh(`strata_embed_stone_${i + 1}`, strataStoneGeo, i % 2 === 0 ? matStone : matBedrock);
        st.position.set(sx, sy, sz);
        st.scale.set(Math.abs(sx) > 0.9 ? 0.50 : 1.25, 0.68, Math.abs(sz) > 0.9 ? 0.50 : 1.25);
        st.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.5, (rand() - 0.5) * 0.25);
        animGroup.add(st);
    }
    strataStoneGeo.dispose();

    const moundGeo = makeSmoothBlob(0.32, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.45, scaleY: 0.14, scaleZ: 1.12, seed: 11 });
    const moundSpecs = [
        [-0.42, 0.44, 0.4, 1.05], [0.48, -0.36, -0.6, 0.95],
        [-0.22, -0.48, 0.9, 0.82], [0.36, 0.52, -0.2, 0.76]
    ];
    for (let i = 0; i < moundSpecs.length; i++) {
        const [mx, mz, mRot, mScale] = moundSpecs[i];
        const mound = markNamedPart(makeMesh(`dirt_soil_mound_${i + 1}`, moundGeo, i % 2 === 0 ? matMound : matTopsoil));
        mound.position.set(mx, L.topY - 0.014, mz);
        mound.scale.set(mScale, 1.0, mScale);
        mound.rotation.y = mRot;
        animGroup.add(mound);
    }
    moundGeo.dispose();

    const clodGeo = makeFaceted(new THREE.DodecahedronGeometry(0.048, 0));
    const clodSpots = [
        [-0.76, 0.14], [-0.56, 0.72], [-0.12, 0.78], [0.28, 0.68],
        [0.74, 0.22], [0.76, -0.24], [0.34, -0.74], [-0.24, -0.76]
    ];
    for (let i = 0; i < clodSpots.length; i++) {
        const [cx, cz] = clodSpots[i];
        const clod = makeMesh(`dirt_surface_clod_${i + 1}`, clodGeo, i % 3 === 0 ? matStone : matMound);
        clod.position.set(cx, L.topY + 0.008, cz);
        clod.scale.set(1.15 + (i % 2) * 0.25, 0.45, 0.92 + (i % 3) * 0.12);
        clod.rotation.set((rand() - 0.5) * 0.12, i * 0.85, (rand() - 0.5) * 0.12);
        animGroup.add(clod);
    }
    clodGeo.dispose();

    if (stoneClusterCount > 0) {
        const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.115, 0)));
        const chipRockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.062, 0)));
        const clusterSpots = [
            [0.58, -0.56, 1.12], [-0.58, 0.54, 0.96], [0.64, 0.46, 0.88],
            [-0.14, 0.62, 0.82], [0.16, -0.64, 0.90], [-0.72, -0.14, 0.78]
        ];
        for (let i = 0; i < stoneClusterCount; i++) {
            const [rx, rz, rS] = clusterSpots[i];
            const rock = markNamedPart(makeMesh(`fieldstone_hero_${i + 1}`, heroRockGeo, i % 2 === 0 ? matStone : matBedrock));
            rock.position.set(rx, L.topY + 0.036 * rS, rz);
            rock.scale.set(1.18 * rS, 0.62 * rS, 0.94 * rS);
            rock.rotation.set((rand() - 0.5) * 0.14, i * 1.15, (rand() - 0.5) * 0.14);
            animGroup.add(rock);

            const chip = makeMesh(`fieldstone_chip_${i + 1}`, chipRockGeo, matStone);
            chip.position.set(rx + (i % 2 === 0 ? -0.11 : 0.11), L.topY + 0.018, rz + 0.08);
            chip.scale.set(1.08, 0.52, 0.88);
            chip.rotation.y = i * 1.6;
            animGroup.add(chip);
        }
        heroRockGeo.dispose();
        chipRockGeo.dispose();
    }

    if (hasGrassAndProps) {
        const flagPts = [[-0.22, -0.15], [0.20, -0.18], [0.25, 0.12], [-0.16, 0.18]];
        const flagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flagPts, 0.056, 0.012, { axis: 'y', cornerRadius: 0.04, bevelSegments: 1 }));
        for (const [fi, fx, fz, fRot] of [[1, 0.14, 0.24, 0.22], [2, -0.16, -0.18, -0.35]]) {
            const flag = markNamedPart(makeMesh(`dirt_stepping_slate_${fi}`, flagGeo, matStone));
            flag.position.set(fx, L.topY + 0.008, fz);
            flag.rotation.set((rand() - 0.5) * 0.04, fRot, (rand() - 0.5) * 0.04);
            animGroup.add(flag);
        }
        flagGeo.dispose();

        const tuftGeo = makeSmoothBlob(0.14, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.22, scaleY: 0.68, scaleZ: 1.08, seed: 23 });
        const tuftSpots = [
            [-0.72, -0.44, 0.95], [-0.50, -0.72, 0.82],
            [0.66, 0.62, 1.02], [0.50, 0.72, 0.76]
        ];
        for (let i = 0; i < tuftSpots.length; i++) {
            const [gx, gz, gS] = tuftSpots[i];
            const tuft = markNamedPart(makeMesh(`dirt_grass_tuft_${i + 1}`, tuftGeo, matGrass));
            tuft.position.set(gx, L.topY + 0.048 * gS, gz);
            tuft.scale.set(gS, gS, gS);
            tuft.rotation.y = i * 1.4;
            animGroup.add(tuft);
        }
        tuftGeo.dispose();

        const postMesh = markNamedPart(makeMesh('trail_milepost', makeRoundedBox(0.11, L.postH, 0.11, 0.016, 2, 2.5, 0.90), matWood));
        postMesh.position.set(L.postX, L.topY + L.postH * 0.5 - 0.03, L.postZ);
        animGroup.add(postMesh);

        const postCollar = makeMesh('trail_post_collar', makeRoundedBox(0.128, 0.055, 0.128, 0.010, 1, 2.6), matIron);
        postCollar.position.set(L.postX, L.topY + L.postH - 0.12, L.postZ);
        animGroup.add(postCollar);

        const armLen = 0.28;
        const postArm = markNamedPart(makeMesh('trail_lantern_arm', makeRoundedBox(armLen, 0.056, 0.056, 0.010, 1, 2.5), matWood));
        postArm.position.set(L.postX + armLen * 0.42, L.topY + L.postH - 0.11, L.postZ);
        animGroup.add(postArm);

        const lanternX = L.postX + armLen * 0.78;
        const lanternTopY = L.topY + L.postH - 0.14;
        makeStrutBetween('lantern_hang_link', [lanternX, lanternTopY + 0.02, L.postZ], [lanternX, lanternTopY - 0.07, L.postZ], 0.010, matIron, { parent: animGroup, embed: 0.012 });

        const capGeo = makeLatheProfile([[0, 0.048], [0.022, 0.044], [0.072, 0.0], [0.064, -0.012], [0, -0.012]], 10);
        const lanternCap = markNamedPart(makeMesh('trail_lantern_cap', capGeo, matIron));
        lanternCap.position.set(lanternX, lanternTopY - 0.095, L.postZ);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const coreGeo = makeLatheProfile([[0, 0.045], [0.042, 0.042], [0.046, 0.0], [0.036, -0.045], [0, -0.045]], 10);
        const lanternCore = markNamedPart(makeMesh('trail_lantern_core', coreGeo, matGlow, false));
        lanternCore.position.set(lanternX, lanternTopY - 0.15, L.postZ);
        animGroup.add(lanternCore);
        coreGeo.dispose();

        const baseGeo = makeLatheProfile([[0, 0.012], [0.054, 0.012], [0.044, -0.016], [0, -0.018]], 10);
        const lanternBase = makeMesh('trail_lantern_base', baseGeo, matIron);
        lanternBase.position.set(lanternX, lanternTopY - 0.20, L.postZ);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const stemGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.012, 0.046], [0, 0.048]], 8);
        const mushCapGeo = makeLatheProfile([[0, 0.032], [0.038, 0.018], [0.044, 0.0], [0, 0.0]], 10);
        for (const [mi, mx, mz, mS] of [[1, L.postX + 0.14, L.postZ + 0.08, 1.0], [2, L.postX + 0.09, L.postZ + 0.15, 0.72]]) {
            const stem = makeMesh(`dirt_mushroom_stem_${mi}`, stemGeo, matTopsoil);
            stem.position.set(mx, L.topY - 0.008, mz);
            stem.scale.set(mS, mS, mS);
            const mCap = makeMesh(`dirt_mushroom_cap_${mi}`, mushCapGeo, matGlow, false);
            mCap.position.set(mx, L.topY + 0.036 * mS, mz);
            mCap.scale.set(mS, mS, mS);
            animGroup.add(stem, mCap);
        }
        stemGeo.dispose();
        mushCapGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_dirt_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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