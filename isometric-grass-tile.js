// Asset: isometric_grass_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m grid-locked vinyl_chibi isometric grass terrain tile with multi-strata plinth,
// sculpted turf clusters, mossy boulder, wildflowers, stepping-stone path, and trail lantern.

export const meta = {
    id: 'isometric_grass_tile',
    name: 'Isometric Grass Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_terrain', 'isometric_tile', 'walkable_surface'],
    sceneTags: ['isometric', 'grass', 'tile', 'terrain', 'meadow', 'modular', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 35, fillRatio: 0.74 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'autumn_gold', 'mossy_highland'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        soilDepth: { type: 'number', group: 'proportion', default: 0.44, min: 0.30, max: 0.64, step: 0.04 },
        foliageDensity: { type: 'number', group: 'structure', default: 5, min: 2, max: 7, step: 1 },
        hasSteppingPath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Spring Meadow Path', values: { season: 'spring_meadow', accentColor: '', soilDepth: 0.44, foliageDensity: 5, hasSteppingPath: true, nightMode: false } },
        compact_min: { label: 'Shallow Flat Lawn', values: { season: 'spring_meadow', accentColor: '', soilDepth: 0.30, foliageDensity: 2, hasSteppingPath: false, nightMode: false } },
        grand_max: { label: 'Deep Highland Turf', values: { season: 'mossy_highland', accentColor: '', soilDepth: 0.64, foliageDensity: 7, hasSteppingPath: true, nightMode: false } },
        night_or_state: { label: 'Firefly Lantern Dusk', values: { season: 'mossy_highland', accentColor: '#FF9E2C', soilDepth: 0.48, foliageDensity: 6, hasSteppingPath: true, nightMode: true } },
        alt_silhouette: { label: 'Autumn Wild Clearing', values: { season: 'autumn_gold', accentColor: '#FF6B4A', soilDepth: 0.52, foliageDensity: 4, hasSteppingPath: false, nightMode: false } }
    },
    relatedAssets: ['isometric_stone_path_tile', 'isometric_stream_bridge_tile', 'isometric_oak_grove_tile', 'isometric_cliff_corner_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeFaceted, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'autumn_gold', 'mossy_highland'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const soilDepth = clamp(options.soilDepth, 0.30, 0.64, 0.44);
    const foliageDensity = clampInt(options.foliageDensity, 2, 7, 5);
    const hasSteppingPath = options.hasSteppingPath !== undefined ? Boolean(options.hasSteppingPath) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, soilDepth, foliageDensity, hasSteppingPath, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_meadow: {
            bedrock: '#5B6370', soil: '#7D5436', grass: '#56A846', moss: '#3B8C4A',
            stone: '#8B94A0', wood: '#8A5B36', flower: '#FFD24C', glow: '#FF9E2C'
        },
        autumn_gold: {
            bedrock: '#524F58', soil: '#6E452B', grass: '#B68A38', moss: '#8F6428',
            stone: '#8C857B', wood: '#6E4226', flower: '#E85D4A', glow: '#FF9E2C'
        },
        mossy_highland: {
            bedrock: '#46505A', soil: '#5E4230', grass: '#3F8E52', moss: '#2C6B46',
            stone: '#727D88', wood: '#63432C', flower: '#9FE6FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);
    const flowerHex = resolveHex(accentColor, pal.flower);

    const bedrockH = Number((soilDepth * 0.36).toFixed(4));
    const loamH = Number((soilDepth * 0.44).toFixed(4));
    const capH = Number((soilDepth - bedrockH - loamH).toFixed(4));
    const L = strictLayout({
        tileSize: 2.0,
        halfSize: 1.0,
        propLimit: 0.88,
        soilDepth,
        bedrockH,
        loamH,
        capH,
        soilTopY: bedrockH + loamH,
        topY: soilDepth
    });

    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.topY], weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_tile_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.topY], microKind: 'stone'
    });
    const matGrass = makeMat('mat_tile_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.80, metalness: 0.02, aoYRange: [0, L.topY]
    });
    const matMoss = makeMat('mat_tile_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02
    });
    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03
    });
    const matWood = makeMat('mat_tile_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlower = makeMat('mat_tile_flower', 'cloth_accent', {
        color: flowerHex, roughness: 0.42, metalness: 0.04
    });
    const matGlow = makeMat('mat_tile_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        const f = rHex(applied.accentColor, p.flower);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_soil) matByName.mat_tile_soil.color.set(p.soil);
        if (matByName.mat_tile_grass) matByName.mat_tile_grass.color.set(p.grass);
        if (matByName.mat_tile_moss) matByName.mat_tile_moss.color.set(p.moss);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_wood) matByName.mat_tile_wood.color.set(p.wood);
        if (matByName.mat_tile_flower) matByName.mat_tile_flower.color.set(f);
        if (matByName.mat_tile_glow) {
            matByName.mat_tile_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_glow, g, 0.28);
            setNightEmissive(matByName.mat_tile_glow, g, 1.55);
        }
    });

    const bedrockGeo = makeRoundedBox(L.tileSize, L.bedrockH, L.tileSize, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const loamGeo = makeRoundedBox(L.tileSize, L.loamH, L.tileSize, 0.016, { segments: 2, smoothness: 2.45, flatAxes: ['x', 'z'] });
    const loamMesh = markNamedPart(makeMesh('tile_loam_strata', loamGeo, matSoil));
    loamMesh.position.set(0, L.bedrockH + L.loamH * 0.5, 0);
    animGroup.add(loamMesh);
    loamGeo.dispose();

    const capGeo = makeRoundedBox(L.tileSize, L.capH, L.tileSize, 0.022, { segments: 2, smoothness: 2.35, flatAxes: ['x', 'z'] });
    const capMesh = markNamedPart(makeMesh('tile_grass_cap', capGeo, matGrass));
    capMesh.position.set(0, L.soilTopY + L.capH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const moundGeo = makeSmoothBlob(0.54, { wSeg: 12, hSeg: 8, amp: 0.07, scaleX: 1.45, scaleY: 0.14, scaleZ: 1.38, seed: 11 });
    const moundMesh = markNamedPart(makeMesh('tile_meadow_mound', moundGeo, matGrass));
    moundMesh.position.set(-0.08, L.topY - 0.025, -0.06);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const strataRockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085, 0)));
    const strataSites = [
        [-0.96, L.bedrockH + L.loamH * 0.45, 0.34],
        [0.96, L.bedrockH + L.loamH * 0.38, -0.28],
        [0.32, L.bedrockH + L.loamH * 0.52, 0.96],
        [-0.42, L.bedrockH + L.loamH * 0.40, -0.96]
    ];
    for (let i = 0; i < strataSites.length; i++) {
        const sRock = makeMesh(`strata_embed_stone_${i + 1}`, strataRockGeo, i % 2 === 0 ? matStone : matBedrock);
        sRock.position.set(strataSites[i][0], strataSites[i][1], strataSites[i][2]);
        sRock.scale.set(0.45, 0.72, 0.95);
        sRock.rotation.set((rand() - 0.5) * 0.25, i * 1.1, (rand() - 0.5) * 0.25);
        animGroup.add(sRock);
    }
    strataRockGeo.dispose();

    const rimTuftGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.05, seed: 23 });
    const rimSpots = [
        [-0.84, 0.62], [-0.56, 0.84], [0.66, 0.84], [0.84, 0.42],
        [0.84, -0.68], [0.36, -0.84], [-0.74, -0.84], [-0.84, -0.24]
    ];
    for (let i = 0; i < rimSpots.length; i++) {
        const tuft = makeMesh(`turf_rim_cushion_${i + 1}`, rimTuftGeo, i % 2 === 0 ? matGrass : matMoss);
        tuft.position.set(rimSpots[i][0], L.topY - 0.008, rimSpots[i][1]);
        tuft.rotation.y = i * 0.75;
        animGroup.add(tuft);
    }
    rimTuftGeo.dispose();

    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.24, 0)));
    const heroBoulder = markNamedPart(makeMesh('meadow_hero_boulder', heroRockGeo, matStone));
    heroBoulder.position.set(-0.56, L.topY + 0.085, -0.48);
    heroBoulder.scale.set(1.18, 0.74, 0.96);
    heroBoulder.rotation.set(0.12, 0.55, -0.08);
    animGroup.add(heroBoulder);

    const mossCapGeo = makeSmoothBlob(0.18, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.15, scaleY: 0.42, scaleZ: 0.98, seed: 31 });
    const boulderMoss = markNamedPart(makeMesh('boulder_moss_cap', mossCapGeo, matMoss));
    boulderMoss.position.set(-0.55, L.topY + 0.21, -0.49);
    boulderMoss.rotation.y = 0.55;
    animGroup.add(boulderMoss);
    mossCapGeo.dispose();

    const sideRock = makeMesh('meadow_companion_rock', heroRockGeo, matBedrock);
    sideRock.position.set(-0.32, L.topY + 0.035, -0.66);
    sideRock.scale.set(0.55, 0.42, 0.50);
    sideRock.rotation.set(-0.1, 1.4, 0.08);
    animGroup.add(sideRock);
    heroRockGeo.dispose();

    const dewCapGeo = makeSmoothBlob(0.052, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.1, scaleY: 0.78, scaleZ: 1.1, seed: 41 });
    const stemGeo = new THREE.CylinderGeometry(0.014, 0.020, 0.06, 6);
    for (const [mi, mx, mz, sc] of [[1, -0.34, -0.36, 1.0], [2, -0.44, -0.26, 0.78]]) {
        const mStem = makeMesh(`glow_shroom_stem_${mi}`, stemGeo, matWood);
        mStem.position.set(mx, L.topY + 0.018 * sc, mz);
        mStem.scale.setScalar(sc);
        const mCap = makeMesh(`glow_shroom_cap_${mi}`, dewCapGeo, matGlow, false);
        mCap.position.set(mx, L.topY + 0.058 * sc, mz);
        mCap.scale.setScalar(sc);
        animGroup.add(mStem, mCap);
    }
    dewCapGeo.dispose();
    stemGeo.dispose();

    const bladePts = [[-0.024, 0], [0.024, 0], [0.014, 0.095], [0, 0.165], [-0.014, 0.095]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.012, 0.003, { axis: 'z', bevelSegments: 1 });
    const blossomGeo = makeSmoothBlob(0.036, { wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15, seed: 53 });
    const centerGeo = new THREE.OctahedronGeometry(0.016, 0);

    const tuftCoords = [
        [-0.68, 0.24], [0.58, 0.56], [-0.14, 0.68], [0.68, -0.06],
        [0.18, -0.66], [-0.66, -0.08], [0.34, 0.24]
    ];
    for (let i = 0; i < foliageDensity; i++) {
        const [gx, gz] = tuftCoords[i % tuftCoords.length];
        for (let b = 0; b < 3; b++) {
            const ang = b * 2.1 + i * 0.65;
            const blade = makeMesh(`grass_blade_${i + 1}_${b + 1}`, bladeGeo, b === 1 ? matMoss : matGrass);
            blade.position.set(gx + Math.cos(ang) * 0.028, L.topY - 0.012, gz + Math.sin(ang) * 0.028);
            blade.rotation.set(0.18 + (rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.16);
            blade.scale.set(1.0, 0.82 + (b % 2) * 0.28, 1.0);
            animGroup.add(blade);
        }
        if (i % 2 === 0) {
            const flStem = makeMesh(`flower_stem_${i + 1}`, bladeGeo, matMoss);
            flStem.position.set(gx + 0.05, L.topY - 0.01, gz - 0.04);
            flStem.scale.set(0.55, 0.72, 0.55);
            const flHead = makeMesh(`flower_blossom_${i + 1}`, blossomGeo, matFlower);
            flHead.position.set(gx + 0.05, L.topY + 0.115, gz - 0.04);
            const flCore = makeMesh(`flower_core_${i + 1}`, centerGeo, matBrass);
            flCore.position.set(gx + 0.05, L.topY + 0.132, gz - 0.04);
            animGroup.add(flStem, flHead, flCore);
        }
    }
    bladeGeo.dispose();
    blossomGeo.dispose();
    centerGeo.dispose();

    if (hasSteppingPath) {
        const stones = [
            { x: -0.44, z: 0.64, w: 0.36, d: 0.28, ry: 0.32 },
            { x: -0.10, z: 0.24, w: 0.44, d: 0.34, ry: -0.18 },
            { x: 0.22, z: -0.16, w: 0.38, d: 0.30, ry: 0.42 },
            { x: 0.54, z: -0.58, w: 0.34, d: 0.26, ry: -0.24 }
        ];
        let heroStoneMesh = null;
        for (let i = 0; i < stones.length; i++) {
            const st = stones[i];
            const stGeo = bakeConvexEdgeHighlight(makeRoundedBox(st.w, 0.068, st.d, 0.022, 2, 2.35));
            const stMesh = markNamedPart(makeMesh(`stepping_stone_${i + 1}`, stGeo, i % 2 === 0 ? matStone : matBedrock));
            stMesh.position.set(st.x, L.topY + 0.012, st.z);
            stMesh.rotation.set((rand() - 0.5) * 0.04, st.ry, (rand() - 0.5) * 0.04);
            animGroup.add(stMesh);
            if (i === 1) heroStoneMesh = stMesh;
            stGeo.dispose();
        }

        if (heroStoneMesh) {
            const stoneRuneMat = makeCanvasDecal('mat_stone_trail_rune', (ctx2d, w, h) => {
                ctx2d.clearRect(0, 0, w, h);
                ctx2d.strokeStyle = '#DCE4EE';
                ctx2d.lineWidth = 14;
                ctx2d.beginPath();
                ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
                ctx2d.stroke();
                ctx2d.lineWidth = 10;
                ctx2d.beginPath();
                ctx2d.moveTo(w * 0.5, h * 0.20);
                ctx2d.lineTo(w * 0.5, h * 0.80);
                ctx2d.moveTo(w * 0.20, h * 0.5);
                ctx2d.lineTo(w * 0.80, h * 0.5);
                ctx2d.stroke();
                ctx2d.fillStyle = '#D4A24C';
                ctx2d.beginPath();
                ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
                ctx2d.fill();
            }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.08 });
            mountSurfaceDecal('stepping_stone_compass', heroStoneMesh, stoneRuneMat, [0.24, 0.24], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
            });
        }

        const postX = 0.62;
        const postZ = 0.20;
        const postH = 0.52;
        const postBase = makeMesh('trail_post_plinth', makeRoundedBox(0.14, 0.07, 0.14, 0.02, 2, 2.4), matStone);
        postBase.position.set(postX, L.topY + 0.02, postZ);
        const postShaft = markNamedPart(makeMesh('trail_lantern_post', makeRoundedBox(0.068, postH, 0.068, 0.014, 2, 2.5), matWood));
        postShaft.position.set(postX, L.topY + postH * 0.5 + 0.02, postZ);
        animGroup.add(postBase, postShaft);

        makeStrutBetween(
            'trail_lantern_arm',
            [postX, L.topY + postH - 0.02, postZ],
            [postX - 0.16, L.topY + postH + 0.02, postZ],
            0.018, matBrass, { parent: animGroup, embed: 0.015 }
        );
        makeStrutBetween(
            'trail_lantern_brace',
            [postX, L.topY + postH - 0.14, postZ],
            [postX - 0.11, L.topY + postH, postZ],
            0.012, matWood, { parent: animGroup, embed: 0.014 }
        );

        const lanX = postX - 0.15;
        const lanY = L.topY + postH - 0.075;
        const lanCap = markNamedPart(makeMesh('trail_lantern_cap', makeRoundedBox(0.11, 0.032, 0.11, 0.010, 2, 2.5), matBrass));
        lanCap.position.set(lanX, lanY + 0.062, postZ);
        const lanCore = markNamedPart(makeMesh('trail_lantern_core', makeRoundedBox(0.076, 0.095, 0.076, 0.016, 2, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanY, postZ);
        const lanBase = makeMesh('trail_lantern_base', makeRoundedBox(0.095, 0.024, 0.095, 0.008, 2, 2.5), matBrass);
        lanBase.position.set(lanX, lanY - 0.056, postZ);
        animGroup.add(lanCap, lanCore, lanBase);
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.topY, 0.86], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_isometric_grass_tile',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.topY * 0.5, 0],
        halfExtents: [L.halfSize, L.topY * 0.5, L.halfSize],
        layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}