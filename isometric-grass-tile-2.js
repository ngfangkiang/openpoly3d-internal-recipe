// Asset: isometric_grass_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m x 2.000m locked isometric diorama grass tile with tri-strata bedrock/loam/turf base,
// scalloped fringe lobes, sculpted vinyl grass tufts, wildflowers, stepping stones, and carved garden lantern.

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
    affordances: ['modular_terrain_tile', 'ground_walkable', 'equippable_sockets'],
    sceneTags: ['isometric', 'grass', 'tile', 'terrain', 'meadow', 'modular', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 35, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'autumn_clover', 'mossy_glade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileHeight: { type: 'number', group: 'proportion', default: 0.52, min: 0.36, max: 0.76, step: 0.04 },
        tuftCount: { type: 'number', group: 'structure', default: 6, min: 3, max: 9, step: 1 },
        hasStonePathAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Spring Meadow Path', values: { colorway: 'spring_meadow', accentColor: '', tileHeight: 0.52, tuftCount: 6, hasStonePathAndLantern: true, nightMode: false } },
        compact_min: { label: 'Low Open Turf', values: { colorway: 'spring_meadow', accentColor: '', tileHeight: 0.36, tuftCount: 3, hasStonePathAndLantern: false, nightMode: false } },
        grand_max: { label: 'Deep Mossy Glade', values: { colorway: 'mossy_glade', accentColor: '', tileHeight: 0.76, tuftCount: 9, hasStonePathAndLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Glade', values: { colorway: 'mossy_glade', accentColor: '#FF9E2C', tileHeight: 0.56, tuftCount: 7, hasStonePathAndLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Autumn Clover Block', values: { colorway: 'autumn_clover', accentColor: '#FF6B4A', tileHeight: 0.64, tuftCount: 5, hasStonePathAndLantern: false, nightMode: false } }
    },
    relatedAssets: ['isometric_dirt_path_tile', 'isometric_stream_bridge_tile', 'isometric_oak_grove_tile', 'isometric_stone_cliff_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_meadow', 'autumn_clover', 'mossy_glade'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileHeight = clamp(options.tileHeight, 0.36, 0.76, 0.52);
    const tuftCount = clampInt(options.tuftCount, 3, 9, 6);
    const hasStonePathAndLantern = options.hasStonePathAndLantern !== undefined ? Boolean(options.hasStonePathAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileHeight, tuftCount, hasStonePathAndLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spring_meadow: {
            bedrock: '#525A66', soil: '#7D5336', turf: '#56A846', mound: '#69BC52',
            blade: '#3E8E3A', stone: '#8B939E', pebble: '#687382', flower: '#FFF4D6',
            glow: '#FF9E2C', brass: '#D4A24C'
        },
        autumn_clover: {
            bedrock: '#4D4B54', soil: '#73482E', turf: '#8CA33D', mound: '#A8B84A',
            blade: '#6B8232', stone: '#8E8880', pebble: '#6B655E', flower: '#FF7E5F',
            glow: '#FFAE38', brass: '#D49E48'
        },
        mossy_glade: {
            bedrock: '#3F4A52', soil: '#5E4634', turf: '#3C8C4E', mound: '#4CA45E',
            blade: '#2B6E3E', stone: '#76848A', pebble: '#55646B', flower: '#C6F2FF',
            glow: '#58E6D9', brass: '#CFA052'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);
    const flowerHex = resolveHex(accentColor, pal.flower);

    const turfH = 0.115;
    const bedrockH = tileHeight * 0.34;
    const soilTopY = tileHeight - turfH;
    const soilH = Math.max(0.08, soilTopY - bedrockH);
    const L = strictLayout({
        tileSize: 2.0,
        soilSize: 1.972,
        tileHeight,
        bedrockH,
        soilH,
        soilTopY,
        turfH,
        topY: tileHeight,
        tuftCount,
        hasStonePathAndLantern
    });

    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        aoYRange: [0, L.tileHeight]
    });
    const matSoil = makeMat('mat_tile_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        aoYRange: [0, L.tileHeight]
    });
    const matTurf = makeMat('mat_tile_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.82, metalness: 0.02,
        aoYRange: [L.soilTopY - 0.05, L.topY + 0.12]
    });
    const matMound = makeMat('mat_tile_mound', 'primary_surface', {
        color: pal.mound, roughness: 0.78, metalness: 0.02
    });
    const matBlade = makeMat('mat_tile_blade', 'primary_surface', {
        color: pal.blade, roughness: 0.74, metalness: 0.02, aoBottom: 0.56
    });
    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matPebble = makeMat('mat_tile_river_pebble', 'secondary_trim', {
        color: pal.pebble, roughness: 0.24, metalness: 0.08
    });
    const matFlower = makeMat('mat_tile_flower', 'cloth_accent', {
        color: flowerHex, roughness: 0.44, metalness: 0.02
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_tile_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        const f = rHex(applied.accentColor, p.flower);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_soil) matByName.mat_tile_soil.color.set(p.soil);
        if (matByName.mat_tile_turf) matByName.mat_tile_turf.color.set(p.turf);
        if (matByName.mat_tile_mound) matByName.mat_tile_mound.color.set(p.mound);
        if (matByName.mat_tile_blade) matByName.mat_tile_blade.color.set(p.blade);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_river_pebble) matByName.mat_tile_river_pebble.color.set(p.pebble);
        if (matByName.mat_tile_flower) matByName.mat_tile_flower.color.set(f);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_lantern_glow) {
            matByName.mat_tile_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_tile_lantern_glow, g, 1.50);
        }
    });

    const bedrockGeo = makeRoundedBox(L.tileSize, L.bedrockH, L.tileSize, 0.016, {
        segments: 1, smoothness: roleProfile.smoothness || 2.5, flatAxes: ['x', 'z']
    });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);

    const soilGeo = makeRoundedBox(L.soilSize, L.soilH + 0.016, L.soilSize, 0.016, {
        segments: 1, smoothness: 2.45, flatAxes: ['x', 'z']
    });
    const soilMesh = markNamedPart(makeMesh('tile_subsoil_layer', soilGeo, matSoil));
    soilMesh.position.set(0, L.bedrockH + L.soilH * 0.5, 0);
    animGroup.add(soilMesh);

    const turfGeo = makeRoundedBox(L.tileSize, L.turfH, L.tileSize, 0.030, {
        segments: 2, smoothness: 2.38, flatAxes: ['x', 'z']
    });
    const turfMesh = markNamedPart(makeMesh('tile_turf_cap', turfGeo, matTurf));
    turfMesh.position.set(0, L.soilTopY + L.turfH * 0.5, 0);
    animGroup.add(turfMesh);

    const moundGeo = makeRoundedBox(1.52, 0.044, 1.52, 0.020, 2, 2.35);
    const moundMesh = markNamedPart(makeMesh('tile_meadow_mound', moundGeo, matMound));
    moundMesh.position.set(0.04, L.topY - 0.008, 0.03);
    animGroup.add(moundMesh);

    const lobeGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.55 });
    const sideSpecs = [
        [0, 0.935, 0, -0.44], [0, 0.935, 0, 0.42],
        [0, -0.935, Math.PI, -0.40], [0, -0.935, Math.PI, 0.46],
        [0.935, 0, Math.PI * 0.5, -0.42], [0.935, 0, Math.PI * 0.5, 0.44],
        [-0.935, 0, -Math.PI * 0.5, -0.46], [-0.935, 0, -Math.PI * 0.5, 0.40]
    ];
    for (let i = 0; i < sideSpecs.length; i++) {
        const [sx, sz, ry, along] = sideSpecs[i];
        const lobe = makeMesh(`turf_fringe_lobe_${i + 1}`, lobeGeo, i % 2 === 0 ? matTurf : matBlade);
        const px = sx !== 0 ? sx : along;
        const pz = sz !== 0 ? sz : along;
        lobe.position.set(px, L.soilTopY - 0.006, pz);
        lobe.rotation.y = ry;
        animGroup.add(lobe);
    }
    lobeGeo.dispose();

    const strataPebGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.048, 0)));
    const soilMidY = L.bedrockH + L.soilH * 0.48;
    for (let i = 0; i < sideSpecs.length; i++) {
        const [sx, sz, ry, along] = sideSpecs[i];
        const px = sx !== 0 ? Math.sign(sx) * 0.968 : -along * 0.92;
        const pz = sz !== 0 ? Math.sign(sz) * 0.968 : -along * 0.92;
        const sp = makeMesh(`soil_strata_stone_${i + 1}`, strataPebGeo, i % 2 === 0 ? matStone : matBedrock);
        sp.position.set(px, soilMidY + (i % 2 === 0 ? 0.015 : -0.018), pz);
        sp.scale.set(1.25, 0.72, 0.75);
        sp.rotation.set(0.2, ry + (rand() - 0.5) * 0.3, -0.15);
        animGroup.add(sp);
    }
    strataPebGeo.dispose();

    const bladePts = [
        [-0.026, 0], [0.026, 0], [0.020, 0.09], [0.006, 0.19], [-0.014, 0.21], [-0.022, 0.10]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.016, 0.004, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 });
    const petalGeo = makeSmoothBlob(0.032, { wSeg: 7, hSeg: 5, amp: 0.06, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.35 });
    const budGeo = makeSmoothBlob(0.018, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.0 });

    const tuftAnchors = [
        [0.58, -0.54], [-0.62, 0.14], [0.64, 0.08], [-0.14, 0.64],
        [0.16, -0.64], [-0.64, -0.16], [0.36, 0.66], [-0.26, -0.62], [0.66, -0.22]
    ];
    for (let t = 0; t < L.tuftCount; t++) {
        const [tx, tz] = tuftAnchors[t % tuftAnchors.length];
        for (let b = 0; b < 3; b++) {
            const ang = (b / 3) * Math.PI * 2 + t * 0.7;
            const bMesh = makeMesh(`grass_blade_${t + 1}_${b + 1}`, bladeGeo, b === 0 ? matMound : matBlade);
            bMesh.position.set(tx + Math.cos(ang) * 0.03, L.topY - 0.015, tz + Math.sin(ang) * 0.03);
            bMesh.rotation.set(0.22 + (rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.20);
            const hScale = 0.80 + (b % 3) * 0.18 + (t % 2) * 0.10;
            bMesh.scale.set(1.0, hScale, 1.0);
            animGroup.add(bMesh);
        }
        if (t % 2 === 0) {
            const fl = makeMesh(`meadow_flower_${t + 1}`, petalGeo, matFlower);
            fl.position.set(tx + 0.05, L.topY + 0.055, tz - 0.04);
            fl.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
            const bud = makeMesh(`meadow_flower_core_${t + 1}`, budGeo, matGlow, false);
            bud.position.set(tx + 0.05, L.topY + 0.072, tz - 0.04);
            animGroup.add(fl, bud);
        }
    }
    bladeGeo.dispose();
    petalGeo.dispose();
    budGeo.dispose();

    const riverPebGeo = makeSmoothBlob(0.055, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.32, scaleY: 0.56, scaleZ: 1.05 });
    const riverPebPos = [[0.28, -0.34], [0.38, -0.26], [-0.34, 0.36], [0.18, 0.44]];
    for (let p = 0; p < riverPebPos.length; p++) {
        const [px, pz] = riverPebPos[p];
        const rp = makeMesh(`glossy_river_pebble_${p + 1}`, riverPebGeo, matPebble);
        rp.position.set(px, L.topY + 0.014, pz);
        rp.rotation.y = p * 1.1;
        animGroup.add(rp);
    }
    riverPebGeo.dispose();

    const dewGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
    const dewMesh = makeMesh('meadow_dew_crystal', dewGeo, matGlow, false);
    dewMesh.position.set(0.32, L.topY + 0.042, -0.30);
    dewMesh.scale.set(0.85, 1.35, 0.85);
    dewMesh.rotation.set(0.14, 0.5, -0.12);
    animGroup.add(dewMesh);
    dewGeo.dispose();

    if (L.hasStonePathAndLantern) {
        const stepSpecs = [
            { name: 'stepping_stone_1', x: -0.46, z: 0.46, w: 0.34, d: 0.28, ry: 0.36 },
            { name: 'stepping_stone_2', x: 0.02, z: 0.04, w: 0.42, d: 0.36, ry: -0.22 },
            { name: 'stepping_stone_3', x: 0.48, z: -0.36, w: 0.34, d: 0.28, ry: 0.44 }
        ];
        let centerStone = null;
        for (const st of stepSpecs) {
            const stGeo = bakeConvexEdgeHighlight(makeRoundedBox(st.w, 0.056, st.d, 0.018, 2, 2.35));
            const stMesh = markNamedPart(makeMesh(st.name, stGeo, matStone));
            stMesh.position.set(st.x, L.topY + 0.008, st.z);
            stMesh.rotation.set((rand() - 0.5) * 0.04, st.ry, (rand() - 0.5) * 0.04);
            animGroup.add(stMesh);
            if (st.name === 'stepping_stone_2') centerStone = stMesh;
        }

        if (centerStone) {
            const stoneCarvingMat = makeCanvasDecal('mat_stone_carving_decal', (ctx2d, w, h) => {
                ctx2d.clearRect(0, 0, w, h);
                ctx2d.strokeStyle = '#5B636E';
                ctx2d.lineWidth = 14;
                ctx2d.beginPath();
                ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
                ctx2d.stroke();
                ctx2d.fillStyle = '#56A846';
                for (let k = 0; k < 4; k++) {
                    ctx2d.save();
                    ctx2d.translate(w * 0.5, h * 0.5);
                    ctx2d.rotate(k * Math.PI * 0.5 + Math.PI * 0.25);
                    ctx2d.beginPath();
                    ctx2d.ellipse(0, -w * 0.14, w * 0.08, w * 0.15, 0, 0, Math.PI * 2);
                    ctx2d.fill();
                    ctx2d.restore();
                }
                ctx2d.fillStyle = '#D4A24C';
                ctx2d.beginPath();
                ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
                ctx2d.fill();
            }, { width: 512, height: 512, roughness: 0.72, metalness: 0.06, clipCircle: true });
            mountSurfaceDecal('stepping_stone_medallion', centerStone, stoneCarvingMat, [0.22, 0.22], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
            });
        }

        const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.14, 0)));
        const boulderSpecs = [
            [-0.58, -0.52, 1.15, 0.78, 1.05, 0.4],
            [-0.38, -0.60, 0.78, 0.65, 0.82, 1.2],
            [0.54, 0.48, 0.96, 0.68, 0.88, -0.6]
        ];
        for (let i = 0; i < boulderSpecs.length; i++) {
            const [bx, bz, sx, sy, sz, ry] = boulderSpecs[i];
            const bMesh = makeMesh(`corner_boulder_${i + 1}`, boulderGeo, i === 1 ? matBedrock : matStone);
            bMesh.position.set(bx, L.topY + 0.055 * sy, bz);
            bMesh.scale.set(sx, sy, sz);
            bMesh.rotation.y = ry;
            animGroup.add(bMesh);
        }
        boulderGeo.dispose();

        const mossGeo = makeSmoothBlob(0.14, { wSeg: 9, hSeg: 7, amp: 0.10, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15 });
        const mossMesh = makeMesh('corner_moss_cushion', mossGeo, matMound);
        mossMesh.position.set(0.46, L.topY + 0.065, 0.56);
        animGroup.add(mossMesh);
        mossGeo.dispose();

        const lanX = -0.52;
        const lanZ = -0.44;
        const lanBase = markNamedPart(makeMesh('garden_lantern_base', makeRoundedBox(0.28, 0.075, 0.28, 0.018, 2, 2.45), matStone));
        lanBase.position.set(lanX, L.topY + 0.026, lanZ);
        animGroup.add(lanBase);

        const pillarProfile = [
            [0, 0], [0.068, 0], [0.054, 0.045], [0.046, 0.18], [0.064, 0.22], [0, 0.22]
        ];
        const lanPillar = makeMesh('garden_lantern_pillar', makeLatheProfile(pillarProfile, 10), matStone);
        lanPillar.position.set(lanX, L.topY + 0.055, lanZ);
        animGroup.add(lanPillar);

        const lanDeck = makeMesh('garden_lantern_deck', makeRoundedBox(0.24, 0.046, 0.24, 0.012, 1, 2.5), matStone);
        lanDeck.position.set(lanX, L.topY + 0.292, lanZ);
        animGroup.add(lanDeck);

        const lanCore = markNamedPart(makeMesh('garden_lantern_core', makeRoundedBox(0.125, 0.135, 0.125, 0.020, 1, 2.4), matGlow, false));
        lanCore.position.set(lanX, L.topY + 0.376, lanZ);
        animGroup.add(lanCore);

        const mullionGeo = makeRoundedBox(0.032, 0.145, 0.032, 0.008, 1, 2.5);
        for (const [mi, mx, mz] of [[1, -0.074, -0.074], [2, 0.074, -0.074], [3, -0.074, 0.074], [4, 0.074, 0.074]]) {
            const mul = makeMesh(`garden_lantern_mullion_${mi}`, mullionGeo, matStone);
            mul.position.set(lanX + mx, L.topY + 0.380, lanZ + mz);
            animGroup.add(mul);
        }
        mullionGeo.dispose();

        const lanRoof = markNamedPart(makeMesh('garden_lantern_roof', makeRoundedBox(0.32, 0.095, 0.32, 0.022, 2, 2.4, 0.36), matStone));
        lanRoof.position.set(lanX, L.topY + 0.492, lanZ);
        animGroup.add(lanRoof);

        const finialProfile = [
            [0, 0], [0.044, 0], [0.048, 0.024], [0.020, 0.062], [0.008, 0.082], [0, 0.088]
        ];
        const lanFinial = makeMesh('garden_lantern_finial', makeLatheProfile(finialProfile, 10), matBrass);
        lanFinial.position.set(lanX, L.topY + 0.534, lanZ);
        animGroup.add(lanFinial);
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_isometric_grass_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}