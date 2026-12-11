// Asset: moss_patch | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (static_diorama) | Vinyl Chibi Woodland Ground Scatter
// Features: Layered velvety moss cushions, river boulders, fallen bark log, toadstools & bioluminescent spores

export const meta = {
    id: 'moss_patch',
    name: 'Forest Moss Patch',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'biome_foliage', 'night_bioluminescence'],
    sceneTags: ['moss', 'patch', 'forest', 'nature', 'scatter', 'mushroom', 'fern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_spring', options: ['emerald_spring', 'autumn_amber', 'twilight_fey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        patchSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasMushroomsAndFerns: { type: 'boolean', group: 'structure', default: true },
        hasStonesAndLog: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lush Forest Patch',
            values: { season: 'emerald_spring', accentColor: '', patchSpread: 1.0, hasMushroomsAndFerns: true, hasStonesAndLog: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Moss Tuft',
            values: { season: 'emerald_spring', accentColor: '', patchSpread: 0.8, hasMushroomsAndFerns: false, hasStonesAndLog: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Woodland Mound',
            values: { season: 'autumn_amber', accentColor: '', patchSpread: 1.25, hasMushroomsAndFerns: true, hasStonesAndLog: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Fairy Moss',
            values: { season: 'twilight_fey', accentColor: '#00E5FF', patchSpread: 1.05, hasMushroomsAndFerns: true, hasStonesAndLog: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Velvety Cushion',
            values: { season: 'autumn_amber', accentColor: '#FF9E2C', patchSpread: 1.15, hasMushroomsAndFerns: true, hasStonesAndLog: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mossy_forest_boulder', 'woodland_fern_cluster', 'glowing_toadstool_ring', 'fallen_hollow_log'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_spring', 'autumn_amber', 'twilight_fey'], 'emerald_spring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const patchSpread = clamp(options.patchSpread, 0.8, 1.25, 1.0);
    const hasMushroomsAndFerns = options.hasMushroomsAndFerns !== undefined ? Boolean(options.hasMushroomsAndFerns) : true;
    const hasStonesAndLog = options.hasStonesAndLog !== undefined ? Boolean(options.hasStonesAndLog) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, patchSpread, hasMushroomsAndFerns, hasStonesAndLog, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        emerald_spring: {
            soil: '#5E4634', mossMain: '#4F9E42', mossBright: '#78C252', mossDeep: '#2F6F36',
            stone: '#7A838E', bark: '#7D5534', fernBase: '#357D3B', fernTip: '#8BD158',
            cap: '#D9483B', stem: '#F5E9D3', glow: '#9EFF4A'
        },
        autumn_amber: {
            soil: '#5A412F', mossMain: '#6A8E38', mossBright: '#9AB342', mossDeep: '#456128',
            stone: '#807D77', bark: '#6B4326', fernBase: '#7D6A2E', fernTip: '#D99E38',
            cap: '#D97B2B', stem: '#F2E2C9', glow: '#FF9E2C'
        },
        twilight_fey: {
            soil: '#3E3A4A', mossMain: '#2E8268', mossBright: '#4BB898', mossDeep: '#1E5449',
            stone: '#5E6878', bark: '#52444E', fernBase: '#266B63', fernTip: '#64D9C2',
            cap: '#6C4BC2', stem: '#E3E0F2', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_spring;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: patchSpread,
        baseRx: 0.56 * patchSpread * S,
        baseRz: 0.49 * patchSpread * S,
        baseH: 0.085 * S,
        cushionH: 0.115 * S,
        rBoulder: 0.16 * S,
        rLog: 0.044 * S,
        logLen: 0.46 * patchSpread * S,
        rDew: 0.017 * S,
        hasMushroomsAndFerns,
        hasStonesAndLog
    });

    const matSoil = makeMat('mat_moss_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMossMain = makeMat('mat_moss_primary', 'primary_surface', {
        color: pal.mossMain, roughness: 0.86, metalness: 0.02, microKind: 'cloth', aoBottom: 0.58, aoTop: 1.06
    });
    const matMossBright = makeMat('mat_moss_highlight', 'primary_surface', {
        color: pal.mossBright, roughness: 0.82, metalness: 0.02, microKind: 'cloth', aoBottom: 0.64, aoTop: 1.08
    });
    const matMossDeep = makeMat('mat_moss_deep', 'primary_surface', {
        color: pal.mossDeep, roughness: 0.88, metalness: 0.02, microKind: 'cloth', aoBottom: 0.52, aoTop: 1.0
    });
    const matStone = makeMat('mat_moss_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.74, metalness: 0.04, microKind: 'stone'
    });
    const matBark = makeMat('mat_moss_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matCap = makeMat('mat_moss_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matStem = makeMat('mat_moss_stem', 'secondary_trim', {
        color: pal.stem, roughness: 0.68, metalness: 0.02
    });
    const matDew = makeMat('mat_moss_dew', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_moss_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 31, baseColor: pal.fernBase, tipColor: pal.fernTip });
    const matFern = makeMat('mat_moss_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.68, metalness: 0.02, aoBottom: 0.48
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, seed: 57, baseColor: pal.mossDeep, tipColor: pal.mossBright });
    const matGrass = makeMat('mat_moss_grass', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });

    const capSpotMat = makeCanvasDecal('mat_moss_cap_spots', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFF6E5';
        const spots = [
            [0.50, 0.50, 0.10], [0.30, 0.36, 0.08], [0.71, 0.35, 0.075],
            [0.28, 0.64, 0.07], [0.68, 0.66, 0.085], [0.49, 0.24, 0.065], [0.51, 0.76, 0.065]
        ];
        for (const [sx, sy, sr] of spots) {
            ctx2d.beginPath();
            ctx2d.arc(sx * w, sy * h, sr * w, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_spring;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_moss_soil) matByName.mat_moss_soil.color.set(p.soil);
        if (matByName.mat_moss_primary) matByName.mat_moss_primary.color.set(p.mossMain);
        if (matByName.mat_moss_highlight) matByName.mat_moss_highlight.color.set(p.mossBright);
        if (matByName.mat_moss_deep) matByName.mat_moss_deep.color.set(p.mossDeep);
        if (matByName.mat_moss_stone) matByName.mat_moss_stone.color.set(p.stone);
        if (matByName.mat_moss_bark) matByName.mat_moss_bark.color.set(p.bark);
        if (matByName.mat_moss_cap) matByName.mat_moss_cap.color.set(p.cap);
        if (matByName.mat_moss_stem) matByName.mat_moss_stem.color.set(p.stem);
        if (matByName.mat_moss_spore_glow) {
            matByName.mat_moss_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_moss_spore_glow, g, 0.18);
            setNightEmissive(matByName.mat_moss_spore_glow, g, 1.55);
        }
    });

    // Primary: Flat-bottomed organic soil mound
    const soilGeo = makeLatheProfile([
        [0, 0],
        [0.92, 0],
        [1.0, L.baseH * 0.24],
        [0.95, L.baseH * 0.62],
        [0.74, L.baseH * 0.90],
        [0.36, L.baseH],
        [0, L.baseH]
    ], 18, [L.baseRx, 1, L.baseRz]);
    const soilMound = markNamedPart(makeMesh('moss_soil_base', soilGeo, matSoil));
    soilMound.position.set(0, 0, 0);
    animGroup.add(soilMound);

    // Primary: 7 layered vinyl_chibi moss cushions (Big-Medium-Small massing)
    const cushionSpecs = [
        { name: 'moss_cushion_center', x: -0.04, z: 0.02, r: 0.28, sx: 1.25, sy: 0.44, sz: 1.12, y: L.baseH * 0.85, mat: matMossMain, seed: 11 },
        { name: 'moss_cushion_front_l', x: 0.20, z: 0.17, r: 0.22, sx: 1.18, sy: 0.40, sz: 1.06, y: L.baseH * 0.78, mat: matMossBright, seed: 19 },
        { name: 'moss_cushion_front_r', x: -0.24, z: 0.16, r: 0.20, sx: 1.12, sy: 0.38, sz: 1.15, y: L.baseH * 0.74, mat: matMossMain, seed: 23 },
        { name: 'moss_cushion_back_l', x: 0.22, z: -0.17, r: 0.23, sx: 1.20, sy: 0.42, sz: 1.08, y: L.baseH * 0.80, mat: matMossDeep, seed: 29 },
        { name: 'moss_cushion_back_r', x: -0.20, z: -0.18, r: 0.21, sx: 1.14, sy: 0.40, sz: 1.10, y: L.baseH * 0.78, mat: matMossMain, seed: 37 },
        { name: 'moss_cushion_crown', x: 0.06, z: -0.04, r: 0.19, sx: 1.15, sy: 0.46, sz: 1.05, y: L.baseH + L.cushionH * 0.36, mat: matMossBright, seed: 43 },
        { name: 'moss_cushion_skirt_f', x: 0.02, z: 0.28, r: 0.17, sx: 1.24, sy: 0.34, sz: 0.96, y: L.baseH * 0.66, mat: matMossDeep, seed: 53 }
    ];
    for (const c of cushionSpecs) {
        const g = makeSmoothBlob(c.r * L.spread * S, { wSeg: 12, hSeg: 9, amp: 0.10, freq: 2.2, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed });
        const m = markNamedPart(makeMesh(c.name, g, c.mat));
        m.position.set(c.x * L.spread * S, Math.max(c.r * c.sy * L.spread * S + 0.008 * S, c.y), c.z * L.spread * S);
        m.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(m);
    }

    // Perimeter moss edge tufts for organic silhouette break-up
    const edgeTuftCoords = [
        [0.37, 0.04, 0.11, matMossBright, 61],
        [-0.37, -0.02, 0.12, matMossDeep, 67],
        [0.02, -0.32, 0.12, matMossBright, 71]
    ];
    for (let i = 0; i < edgeTuftCoords.length; i++) {
        const [ex, ez, er, emat, eseed] = edgeTuftCoords[i];
        const tg = makeSmoothBlob(er * L.spread * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.44, scaleZ: 1.08, seed: eseed });
        const tm = makeMesh(`moss_edge_tuft_${i + 1}`, tg, emat);
        tm.position.set(ex * L.spread * S, L.baseH * 0.64, ez * L.spread * S);
        animGroup.add(tm);
    }

    // Always-present tiny grass sprouts + glossy morning dewdrops (ensures >= 16 meshes in all presets)
    const sproutPositions = [
        [0.14 * L.spread * S, L.baseH + 0.055 * S, 0.18 * L.spread * S],
        [-0.18 * L.spread * S, L.baseH + 0.050 * S, -0.14 * L.spread * S]
    ];
    for (let i = 0; i < sproutPositions.length; i++) {
        const sp = makeGroundFoliageClump(`moss_grass_sprout_${i + 1}`, matGrass, { blades: 5, width: 0.065 * S, height: 0.11 * S, tiltDeg: 24 });
        sp.position.set(sproutPositions[i][0], sproutPositions[i][1], sproutPositions[i][2]);
        sp.rotation.y = i * 1.9 + 0.4;
        animGroup.add(sp);
    }

    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 83 });
    const dewSpots = [
        [0.08 * L.spread * S, L.baseH + L.cushionH * 0.94, -0.02 * L.spread * S],
        [0.24 * L.spread * S, L.baseH + 0.072 * S, 0.15 * L.spread * S],
        [-0.08 * L.spread * S, L.baseH + 0.095 * S, 0.11 * L.spread * S]
    ];
    for (let i = 0; i < dewSpots.length; i++) {
        const dew = makeMesh(`moss_dewdrop_${i + 1}`, dewGeo, matDew, false);
        dew.position.set(dewSpots[i][0], dewSpots[i][1], dewSpots[i][2]);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    // Structure Knob 1: Mossy river boulders, pebbles & fallen weathered bark log (Hero Asymmetry)
    if (hasStonesAndLog) {
        const boulderRaw = makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], r: L.rBoulder * 0.92 },
            { op: 'add', pos: [L.rBoulder * 0.46, -L.rBoulder * 0.14, L.rBoulder * 0.18], r: L.rBoulder * 0.68 },
            { op: 'add', pos: [-L.rBoulder * 0.36, -L.rBoulder * 0.18, -L.rBoulder * 0.22], r: L.rBoulder * 0.62 }
        ], { resolution: 14, blend: 0.05 * S, noiseAmp: 0.014 * S, seed: 97 });
        const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(boulderRaw));
        const heroBoulder = markNamedPart(makeMesh('moss_hero_boulder', boulderGeo, matStone));
        const bx = -0.20 * L.spread * S, bz = -0.06 * L.spread * S, by = L.baseH + L.rBoulder * 0.42;
        heroBoulder.position.set(bx, by, bz);
        heroBoulder.rotation.set(0.06, 0.55, -0.05);
        animGroup.add(heroBoulder);

        // Soft moss cap hugging top of hero boulder
        const capGeo = makeSmoothBlob(L.rBoulder * 0.68, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.15, scaleY: 0.36, scaleZ: 1.05, seed: 101 });
        const boulderMossCap = makeMesh('moss_boulder_cap', capGeo, matMossBright);
        boulderMossCap.position.set(bx + 0.015 * S, by + L.rBoulder * 0.66, bz + 0.01 * S);
        boulderMossCap.rotation.set(0.08, 0.3, -0.06);
        animGroup.add(boulderMossCap);

        // 3 seated river pebbles
        const pebbleSpecs = [
            [-0.31, 0.16, 0.062, 1.25, 0.62, 1.05, 107],
            [0.29, -0.14, 0.054, 1.15, 0.58, 1.10, 113],
            [-0.08, -0.26, 0.048, 1.20, 0.60, 0.95, 127]
        ];
        for (let i = 0; i < pebbleSpecs.length; i++) {
            const [px, pz, rPebble, sx, sy, sz, pseed] = pebbleSpecs[i];
            const pg = bakeConvexEdgeHighlight(makeSmoothBlob(rPebble * S, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pseed }));
            const pm = makeMesh(`moss_pebble_${i + 1}`, pg, matStone);
            pm.position.set(px * L.spread * S, L.baseH + rPebble * sy * 0.45 * S, pz * L.spread * S);
            pm.rotation.set(0.04, i * 1.1, -0.05);
            animGroup.add(pm);
        }

        // Half-buried fallen mossy twig/log (asymmetric foreground-right accent)
        const logPts = [
            [0.05 * L.spread * S, L.baseH + 0.045 * S, 0.25 * L.spread * S],
            [0.19 * L.spread * S, L.baseH + 0.055 * S, 0.17 * L.spread * S],
            [0.33 * L.spread * S, L.baseH + 0.042 * S, 0.05 * L.spread * S],
            [0.41 * L.spread * S, L.baseH + 0.025 * S, -0.06 * L.spread * S]
        ];
        const logGeo = makeTaperedTube(logPts, [L.rLog * 1.12, L.rLog, L.rLog * 0.86, L.rLog * 0.64], 14, 9, { capEnds: true });
        const logMesh = markNamedPart(makeMesh('moss_fallen_log', logGeo, matBark));
        animGroup.add(logMesh);

        const knotPts = [
            [0.24 * L.spread * S, L.baseH + 0.052 * S, 0.12 * L.spread * S],
            [0.29 * L.spread * S, L.baseH + 0.098 * S, 0.15 * L.spread * S]
        ];
        const knotMesh = makeMesh('moss_log_stub', makeTaperedTube(knotPts, [L.rLog * 0.56, L.rLog * 0.34], 6, 7, { capEnds: true }), matBark);
        animGroup.add(knotMesh);
    }

    // Structure Knob 2: Stylized toadstool cluster, fern fronds & bioluminescent spore orbs
    if (hasMushroomsAndFerns) {
        const mushSpecs = [
            { name: 'hero', x: 0.10, z: -0.10, h: 0.19, rCap: 0.092, rStem: 0.024, leanX: 0.025, leanZ: 0.015, decal: true },
            { name: 'mid', x: 0.20, z: -0.02, h: 0.13, rCap: 0.064, rStem: 0.018, leanX: 0.022, leanZ: 0.018, decal: false },
            { name: 'mini', x: 0.02, z: -0.17, h: 0.095, rCap: 0.046, rStem: 0.014, leanX: -0.014, leanZ: -0.012, decal: false }
        ];
        for (const ms of mushSpecs) {
            const mx = ms.x * L.spread * S;
            const mz = ms.z * L.spread * S;
            const baseY = L.baseH + 0.032 * S;
            const stemH = ms.h * S;
            const rCap = ms.rCap * S;
            const rStem = ms.rStem * S;
            const topX = mx + ms.leanX * S;
            const topZ = mz + ms.leanZ * S;
            const topY = baseY + stemH;

            const stemGeo = makeTaperedTube([
                [mx, baseY - 0.018 * S, mz],
                [mx + ms.leanX * 0.45 * S, baseY + stemH * 0.52, mz + ms.leanZ * 0.45 * S],
                [topX, topY + 0.012 * S, topZ]
            ], [rStem * 1.25, rStem * 0.88, rStem * 0.92], 8, 8, { capEnds: true });
            const stemMesh = makeMesh(`moss_mushroom_stem_${ms.name}`, stemGeo, matStem);
            animGroup.add(stemMesh);

            const capH = rCap * 0.78;
            const capGeo = makeLatheProfile([
                [0, 0],
                [rCap * 0.82, 0.002 * S],
                [rCap, capH * 0.24],
                [rCap * 0.92, capH * 0.58],
                [rCap * 0.58, capH * 0.90],
                [0, capH]
            ], 14);
            const capMesh = markNamedPart(makeMesh(`moss_mushroom_cap_${ms.name}`, capGeo, matCap));
            capMesh.position.set(topX, topY - 0.006 * S, topZ);
            capMesh.rotation.set(ms.leanZ * 1.4, 0, -ms.leanX * 1.4);
            animGroup.add(capMesh);

            // Bioluminescent gill collar tucked cleanly beneath cap rim
            const gillGeo = makeLatheProfile([
                [0, 0],
                [rCap * 0.68, 0],
                [rCap * 0.74, 0.010 * S],
                [0, 0.012 * S]
            ], 12);
            const gillMesh = makeMesh(`moss_mushroom_gills_${ms.name}`, gillGeo, matGlow, false);
            gillMesh.position.set(topX, topY - 0.010 * S, topZ);
            gillMesh.rotation.copy(capMesh.rotation);
            animGroup.add(gillMesh);

            if (ms.decal) {
                mountSurfaceDecal('moss_hero_cap_spots', capMesh, capSpotMat, [rCap * 1.42, rCap * 1.42], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
                });
            }
        }

        // 3 lush fern clumps tucked around the perimeter
        const fernPlacements = [
            [-0.12, 0.22, 0.22, 0.35],
            [0.24, -0.22, 0.20, 2.25],
            [-0.29, -0.18, 0.19, 4.10]
        ];
        for (let i = 0; i < fernPlacements.length; i++) {
            const [fx, fz, fh, fry] = fernPlacements[i];
            const fern = markNamedPart(makeGroundFoliageClump(`moss_fern_clump_${i + 1}`, matFern, {
                blades: 6, width: 0.14 * S, height: fh * S, tiltDeg: 38
            }));
            fern.position.set(fx * L.spread * S, L.baseH + 0.022 * S, fz * L.spread * S);
            fern.rotation.y = fry;
            animGroup.add(fern);
        }

        // 3 tiny glowing spore beads nestled in the moss (localized <= 10% night accent)
        const sporeGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 139 });
        const sporeCoords = [
            [0.15 * L.spread * S, L.baseH + 0.078 * S, -0.06 * L.spread * S],
            [0.04 * L.spread * S, L.baseH + 0.095 * S, -0.11 * L.spread * S],
            [0.25 * L.spread * S, L.baseH + 0.068 * S, -0.09 * L.spread * S]
        ];
        for (let i = 0; i < sporeCoords.length; i++) {
            const sp = makeMesh(`moss_spore_bead_${i + 1}`, sporeGeo, matGlow, false);
            sp.position.set(sporeCoords[i][0], sporeCoords[i][1], sporeCoords[i][2]);
            animGroup.add(sp);
        }
        sporeGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.baseH + L.cushionH * 0.72, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('top_stack', animGroup, [-0.20 * L.spread * S, hasStonesAndLog ? L.baseH + L.rBoulder * 1.15 : L.baseH + L.cushionH * 0.78, -0.06 * L.spread * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_moss_patch_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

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