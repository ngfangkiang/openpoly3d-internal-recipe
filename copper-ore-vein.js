// Asset: copper_ore_vein | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted chiseled basalt outcrop with metallic copper veins, verdigris patina, crystal sparks, and optional lodged miner's pickaxe + assay stake.

export const meta = {
    id: 'copper_ore_vein',
    name: 'Copper Ore Vein',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'harvestable_ore', 'equippable_sockets'],
    sceneTags: ['ore', 'copper', 'mineral', 'rock', 'vein', 'mining', 'resource', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'raw_copper', options: ['raw_copper', 'verdigris_patina', 'volcanic_bornite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        veinRichness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasPickaxeAndRubble: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Raw Copper Outcrop', values: { colorway: 'raw_copper', accentColor: '', veinRichness: 1.0, hasPickaxeAndRubble: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Depleted Ore Node', values: { colorway: 'raw_copper', accentColor: '', veinRichness: 0.75, hasPickaxeAndRubble: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Rich Verdigris Lode', values: { colorway: 'verdigris_patina', accentColor: '', veinRichness: 1.3, hasPickaxeAndRubble: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Bornite Vein', values: { colorway: 'volcanic_bornite', accentColor: '#FF9E2C', veinRichness: 1.15, hasPickaxeAndRubble: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Untouched Patina Seam', values: { colorway: 'verdigris_patina', accentColor: '#3FE0C5', veinRichness: 1.1, hasPickaxeAndRubble: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['iron_ore_vein', 'crystal_geode_cluster', 'mining_lantern_post', 'stone_boulder_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['raw_copper', 'verdigris_patina', 'volcanic_bornite'], 'raw_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const veinRichness = clamp(options.veinRichness, 0.75, 1.3, 1.0);
    const hasPickaxeAndRubble = options.hasPickaxeAndRubble !== undefined ? Boolean(options.hasPickaxeAndRubble) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, veinRichness, hasPickaxeAndRubble, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        raw_copper: { rock: '#666E7A', earth: '#7C6550', copper: '#D97B48', patina: '#499E8D', glow: '#FF9E2C', foliage: '#4E9448' },
        verdigris_patina: { rock: '#5C6970', earth: '#6E614E', copper: '#C97542', patina: '#3FB3A0', glow: '#4AF2D0', foliage: '#3F8A5B' },
        volcanic_bornite: { rock: '#454852', earth: '#54463F', copper: '#D16D47', patina: '#6E5A9E', glow: '#FF7B29', foliage: '#5D7A42' }
    };
    const pal = PALETTES[colorway] || PALETTES.raw_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rich: veinRichness,
        moundRx: 0.88 * S,
        moundRy: 0.16 * S,
        moundRz: 0.78 * S,
        mainH: (0.98 + 0.18 * (veinRichness - 0.75)) * S,
        mainRx: 0.56 * S,
        mainRz: 0.50 * S,
        mainTopY: (1.06 + 0.22 * (veinRichness - 0.75)) * S,
        rChunkBase: 0.135 * S * Math.pow(veinRichness, 0.65),
        rVeinTube: 0.055 * S * Math.pow(veinRichness, 0.5),
        pickLen: 0.68 * S
    });

    const matRock = makeMat('mat_ore_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.03,
        microKind: 'stone', aoMode: 'cool', aoBottom: 0.56, weathering: roleProfile.weatheringPreset
    });
    const matEarth = makeMat('mat_ore_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.92, metalness: 0.0,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.52, weathering: 'subtle'
    });
    const matCopper = makeMat('mat_ore_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
        microKind: 'metal', aoMode: 'warm', aoBottom: 0.68
    });
    const matPatina = makeMat('mat_ore_patina', 'secondary_trim', {
        color: pal.patina, roughness: 0.58, metalness: 0.14,
        microKind: 'stone', aoMode: 'cool', aoBottom: 0.64
    });
    const matGlow = makeMat('mat_ore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 42, baseColor: '#3A6E38', tipColor: pal.foliage
    });
    const matFoliage = makeMat('mat_ore_foliage', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });
    const matWood = makeMat('mat_pick_wood', 'wood_natural', {
        color: '#8C5B32', roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matIron = makeMat('mat_pick_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matLeather = makeMat('mat_pick_leather', 'cloth_accent', {
        color: '#5A3A22', roughness: 0.70, metalness: 0.03, microKind: 'leather'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.raw_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ore_rock) matByName.mat_ore_rock.color.set(p.rock);
        if (matByName.mat_ore_earth) matByName.mat_ore_earth.color.set(p.earth);
        if (matByName.mat_ore_copper) matByName.mat_ore_copper.color.set(p.copper);
        if (matByName.mat_ore_patina) matByName.mat_ore_patina.color.set(p.patina);
        if (matByName.mat_ore_glow) {
            matByName.mat_ore_glow.color.set(g);
            setDayEmissive(matByName.mat_ore_glow, g, 0.18);
            setNightEmissive(matByName.mat_ore_glow, g, 1.55);
        }
    });

    // 1. Grounded Vinyl Earth Mound Plinth (y >= 0)
    const moundGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.2,
        scaleX: L.moundRx, scaleY: L.moundRy, scaleZ: L.moundRz, seed: 11
    });
    const moundPosAttr = moundGeo.attributes.position;
    for (let i = 0; i < moundPosAttr.count; i++) {
        const py = moundPosAttr.getY(i);
        if (py < 0) moundPosAttr.setY(i, py * 0.15);
    }
    const earthMound = markNamedPart(makeMesh('ore_earth_mound', moundGeo, matEarth));
    earthMound.position.set(0, L.moundRy * 0.22, 0);
    animGroup.add(earthMound);

    // 2. Primary Chiseled Basalt Host Outcrop (makeImplicitBlob -> makeFaceted -> bakeConvexEdgeHighlight)
    const mainBlobRaw = makeImplicitBlob([
        { op: 'add', a: [-0.14 * S, 0.22 * S, -0.04 * S], b: [-0.06 * S, L.mainH * 0.84, -0.02 * S], r: [0.42 * S, 0.28 * S] },
        { op: 'add', a: [0.18 * S, 0.20 * S, 0.08 * S], b: [0.22 * S, L.mainH * 0.62, 0.04 * S], r: [0.34 * S, 0.24 * S] },
        { op: 'add', pos: [-0.04 * S, 0.34 * S, -0.22 * S], r: 0.36 * S },
        { op: 'sub', pos: [0.34 * S, L.mainH * 0.72, 0.26 * S], r: 0.24 * S, k: 0.06 * S }
    ], { resolution: 18, blend: 0.14 * S, noiseAmp: 0.032 * S, noiseFreq: 3.1, creaseAO: 0.22, seed: 19 });
    const mainRockGeo = bakeConvexEdgeHighlight(makeFaceted(mainBlobRaw), 0.16, 0.18);
    const mainBoulder = markNamedPart(makeMesh('ore_host_boulder_main', mainRockGeo, matRock));
    mainBoulder.position.set(0, 0.05 * S, 0);
    animGroup.add(mainBoulder);

    // Secondary Flanking & Rear Host Boulders (4-view silhouette richness, bottoms >= 0.03*S)
    const flankSpecs = [
        { name: 'ore_host_boulder_flank_l', pos: [0.46 * S, 0.26 * S, 0.14 * S], rx: 0.32 * S, ry: 0.28 * S, rz: 0.29 * S, rot: [0.08, 0.35, -0.18], seed: 23 },
        { name: 'ore_host_boulder_flank_r', pos: [-0.48 * S, 0.30 * S, 0.12 * S], rx: 0.34 * S, ry: 0.32 * S, rz: 0.30 * S, rot: [-0.06, -0.42, 0.15], seed: 31 },
        { name: 'ore_host_boulder_rear', pos: [0.18 * S, 0.36 * S, -0.42 * S], rx: 0.40 * S, ry: 0.38 * S, rz: 0.32 * S, rot: [0.12, 0.22, -0.09], seed: 47 }
    ];
    const rockMeshes = [mainBoulder];
    for (const fs of flankSpecs) {
        const gRaw = makeSmoothBlob(1.0, { wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.5, scaleX: fs.rx, scaleY: fs.ry, scaleZ: fs.rz, seed: fs.seed });
        const gFac = bakeConvexEdgeHighlight(makeFaceted(gRaw), 0.15, 0.2);
        const bm = markNamedPart(makeMesh(fs.name, gFac, matRock));
        bm.position.set(fs.pos[0], fs.pos[1], fs.pos[2]);
        bm.rotation.set(fs.rot[0], fs.rot[1], fs.rot[2]);
        animGroup.add(bm);
        rockMeshes.push(bm);
    }

    // 3. Sweeping Metallic Copper Vein Ribbons Embedded Across Front, Left & Back Faces
    const veinPaths = [
        {
            name: 'copper_vein_seam_front',
            pts: [
                [-0.36 * S, 0.22 * S, 0.34 * S],
                [-0.14 * S, 0.44 * S, 0.40 * S],
                [0.10 * S, 0.64 * S, 0.34 * S],
                [0.24 * S, 0.78 * S, 0.18 * S]
            ],
            radii: [L.rVeinTube * 0.75, L.rVeinTube * 1.15, L.rVeinTube * 1.0, L.rVeinTube * 0.6]
        },
        {
            name: 'copper_vein_seam_left',
            pts: [
                [0.44 * S, 0.18 * S, 0.26 * S],
                [0.48 * S, 0.38 * S, 0.04 * S],
                [0.36 * S, 0.56 * S, -0.22 * S],
                [0.18 * S, 0.70 * S, -0.34 * S]
            ],
            radii: [L.rVeinTube * 0.7, L.rVeinTube * 1.05, L.rVeinTube * 0.95, L.rVeinTube * 0.55]
        },
        {
            name: 'copper_vein_seam_back',
            pts: [
                [-0.42 * S, 0.24 * S, -0.18 * S],
                [-0.26 * S, 0.52 * S, -0.38 * S],
                [-0.04 * S, 0.78 * S, -0.34 * S],
                [0.06 * S, L.mainH * 0.92, -0.14 * S]
            ],
            radii: [L.rVeinTube * 0.7, L.rVeinTube * 1.1, L.rVeinTube * 0.95, L.rVeinTube * 0.6]
        }
    ];
    for (const vp of veinPaths) {
        const tubeRaw = makeTaperedTube(vp.pts, vp.radii, 12, 6, { profile: 'round', capEnds: true });
        const tubeGeo = bakeConvexEdgeHighlight(makeFaceted(tubeRaw), 0.18, 0.2);
        const vm = markNamedPart(makeMesh(vp.name, tubeGeo, matCopper));
        animGroup.add(vm);
    }

    // 4. Chunky Protruding Crystalline Copper Ore Clusters (8 Hero Chunks across all 4 views)
    const rPrism = L.rChunkBase;
    const prismRaw = makeLatheProfile([
        [0, 0],
        [rPrism * 0.82, 0],
        [rPrism * 1.05, rPrism * 0.65],
        [rPrism * 0.88, rPrism * 1.65],
        [rPrism * 0.42, rPrism * 2.15],
        [0, rPrism * 2.35]
    ], 6);
    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(prismRaw), 0.20, 0.18);

    const nuggetBoxRaw = makeRoundedBox(rPrism * 1.65, rPrism * 1.25, rPrism * 1.45, rPrism * 0.18, 1, 2.2, 0.84);
    const nuggetBoxGeo = bakeConvexEdgeHighlight(makeFaceted(nuggetBoxRaw), 0.18, 0.2);

    const clusterPlacements = [
        { name: 'copper_cluster_crown', pos: [-0.06 * S, L.mainH * 0.82, -0.02 * S], rot: [0.18, 0.35, -0.22], sc: [1.15, 1.22, 1.12], prism: true },
        { name: 'copper_cluster_front_main', pos: [-0.08 * S, 0.46 * S, 0.34 * S], rot: [0.92, -0.24, 0.18], sc: [1.12, 1.15, 1.08], prism: true },
        { name: 'copper_cluster_front_r', pos: [-0.34 * S, 0.32 * S, 0.28 * S], rot: [0.76, -0.68, 0.32], sc: [0.95, 0.92, 0.95], prism: false },
        { name: 'copper_cluster_flank_l', pos: [0.42 * S, 0.34 * S, 0.18 * S], rot: [0.42, 0.95, -0.68], sc: [1.02, 1.08, 0.98], prism: true },
        { name: 'copper_cluster_upper_r', pos: [-0.28 * S, 0.68 * S, 0.08 * S], rot: [0.32, -0.82, 0.56], sc: [0.92, 0.98, 0.88], prism: true },
        { name: 'copper_cluster_back_l', pos: [0.24 * S, 0.50 * S, -0.36 * S], rot: [-0.78, 0.42, -0.28], sc: [1.08, 1.12, 1.02], prism: true },
        { name: 'copper_cluster_back_r', pos: [-0.24 * S, 0.48 * S, -0.34 * S], rot: [-0.84, -0.38, 0.24], sc: [0.96, 0.94, 0.96], prism: false },
        { name: 'copper_cluster_top_rear', pos: [0.08 * S, 0.78 * S, -0.22 * S], rot: [-0.46, 0.22, -0.18], sc: [0.88, 0.96, 0.88], prism: true }
    ];
    for (const cp of clusterPlacements) {
        const cm = markNamedPart(makeMesh(cp.name, cp.prism ? prismGeo : nuggetBoxGeo, matCopper));
        cm.position.set(cp.pos[0], cp.pos[1], cp.pos[2]);
        cm.rotation.set(cp.rot[0] + (rand() - 0.5) * 0.06, cp.rot[1] + (rand() - 0.5) * 0.06, cp.rot[2]);
        cm.scale.set(cp.sc[0], cp.sc[1], cp.sc[2]);
        animGroup.add(cm);
    }

    // 5. Oxidized Verdigris / Malachite Patina Mineral Crusts (5 nestled collars)
    const patinaRaw = makeSmoothBlob(0.14 * S * Math.pow(L.rich, 0.45), {
        wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.12, seed: 53
    });
    const patinaGeo = bakeConvexEdgeHighlight(makeFaceted(patinaRaw), 0.12, 0.22);
    const patinaSpots = [
        [-0.12 * S, 0.42 * S, 0.36 * S, 0.85, -0.2, 0.1],
        [0.40 * S, 0.30 * S, 0.22 * S, 0.45, 0.85, -0.55],
        [-0.08 * S, L.mainH * 0.78, -0.02 * S, 0.14, 0.3, -0.18],
        [0.20 * S, 0.46 * S, -0.38 * S, -0.72, 0.35, -0.2],
        [-0.38 * S, 0.26 * S, 0.22 * S, 0.65, -0.6, 0.3]
    ];
    for (const [idx, sp] of patinaSpots.entries()) {
        const pm = makeMesh(`copper_patina_crust_${idx + 1}`, patinaGeo, matPatina);
        pm.position.set(sp[0], sp[1], sp[2]);
        pm.rotation.set(sp[3], sp[4], sp[5]);
        animGroup.add(pm);
    }

    // 6. Localized Glowing Mineral Crystal Sparks (<= 10% surface accent for nightMode)
    const rSpark = 0.036 * S * Math.pow(L.rich, 0.4);
    const sparkRaw = makeLatheProfile([
        [0, 0],
        [rSpark * 0.75, 0],
        [rSpark, rSpark * 1.1],
        [0, rSpark * 2.6]
    ], 5);
    const sparkGeo = makeFaceted(sparkRaw);
    const sparkSpots = [
        [0.02 * S, 0.56 * S, 0.38 * S, 0.78, 0.18, -0.14],
        [-0.18 * S, 0.38 * S, 0.39 * S, 0.88, -0.35, 0.22],
        [0.44 * S, 0.42 * S, 0.08 * S, 0.36, 0.92, -0.62],
        [-0.12 * S, 0.62 * S, -0.37 * S, -0.82, -0.24, 0.16]
    ];
    for (const [idx, sk] of sparkSpots.entries()) {
        const sm = makeMesh(`ore_mineral_spark_${idx + 1}`, sparkGeo, matGlow, false);
        sm.position.set(sk[0], sk[1], sk[2]);
        sm.rotation.set(sk[3], sk[4], sk[5]);
        animGroup.add(sm);
    }

    // 7. Grounded Slate Pebbles, Fallen Ore Nuggets & Moss Grass Tufts (Always present, y >= 0.03*S)
    const pebbleRaw = makeSmoothBlob(0.085 * S, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.05, seed: 67 });
    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(pebbleRaw), 0.12, 0.22);
    const pebbleSpots = [
        [0.58 * S, 0.07 * S, 0.42 * S, 0.4, 1.05],
        [-0.60 * S, 0.07 * S, 0.36 * S, -0.8, 0.92],
        [0.48 * S, 0.07 * S, -0.44 * S, 1.2, 1.1],
        [-0.52 * S, 0.07 * S, -0.40 * S, -1.5, 0.88]
    ];
    for (const [idx, pb] of pebbleSpots.entries()) {
        const pMesh = makeMesh(`ore_ground_pebble_${idx + 1}`, pebbleGeo, matRock);
        pMesh.position.set(pb[0], pb[1], pb[2]);
        pMesh.rotation.y = pb[3];
        pMesh.scale.setScalar(pb[4]);
        animGroup.add(pMesh);
    }

    const fallenSpots = [
        [0.28 * S, 0.08 * S, 0.54 * S, 0.3, 0.55],
        [-0.26 * S, 0.08 * S, 0.56 * S, -0.6, 0.48],
        [0.12 * S, 0.08 * S, -0.58 * S, 1.1, 0.52]
    ];
    for (const [idx, fn] of fallenSpots.entries()) {
        const nMesh = makeMesh(`ore_fallen_nugget_${idx + 1}`, nuggetBoxGeo, matCopper);
        nMesh.position.set(fn[0], fn[1], fn[2]);
        nMesh.rotation.set(0.18, fn[3], -0.14);
        nMesh.scale.setScalar(fn[4]);
        animGroup.add(nMesh);
    }

    const tuftL = makeGroundFoliageClump('ore_grass_tuft_l', matFoliage, { blades: 6, width: 0.24 * S, height: 0.20 * S, tiltDeg: 26 });
    tuftL.position.set(0.56 * S, 0.06 * S, 0.26 * S);
    const tuftR = makeGroundFoliageClump('ore_grass_tuft_r', matFoliage, { blades: 5, width: 0.22 * S, height: 0.18 * S, tiltDeg: 24 });
    tuftR.position.set(-0.56 * S, 0.06 * S, -0.22 * S);
    tuftR.rotation.y = 1.1;
    animGroup.add(tuftL, tuftR);

    // 8. Hero Asymmetric Focal Accents (Structure Knob: Lodged Miner's Pickaxe + Assay Claim Stake + Extra Nuggets)
    if (hasPickaxeAndRubble) {
        const pickGroup = new THREE.Group();
        pickGroup.name = 'miner_pickaxe_assembly';
        pickGroup.position.set(0.26 * S, L.mainH * 0.62, 0.16 * S);
        pickGroup.rotation.set(0.26, -0.45, -0.58);

        const rHandle = 0.024 * S;
        const handleGeo = makeTaperedTube(
            [[0, -0.06 * S, 0], [0, L.pickLen * 0.48, 0.008 * S], [0, L.pickLen, 0]],
            [rHandle * 1.18, rHandle * 0.94, rHandle * 1.08],
            10, 8, { profile: 'round', capEnds: true }
        );
        const handleMesh = markNamedPart(makeMesh('pickaxe_handle', handleGeo, matWood));
        pickGroup.add(handleMesh);

        const gripGeo = makeLatheProfile([
            [0, L.pickLen * 0.64],
            [rHandle * 1.24, L.pickLen * 0.65],
            [rHandle * 1.28, L.pickLen * 0.92],
            [0, L.pickLen * 0.93]
        ], 10);
        const gripMesh = makeMesh('pickaxe_leather_grip', gripGeo, matLeather);
        pickGroup.add(gripMesh);

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.4));
        const collarMesh = markNamedPart(makeMesh('pickaxe_head_collar', collarGeo, matIron));
        collarMesh.position.set(0, 0.01 * S, 0);
        pickGroup.add(collarMesh);

        const headGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [-0.24 * S, -0.09 * S, 0],
            [-0.12 * S, -0.01 * S, 0],
            [0, 0.015 * S, 0],
            [0.13 * S, -0.01 * S, 0],
            [0.24 * S, -0.08 * S, 0]
        ], [0.010 * S, 0.030 * S, 0.036 * S, 0.032 * S, 0.014 * S], 14, 6, {
            profile: 'rect', aspect: 0.72, normalHint: [0, 0, 1], capEnds: true
        }), 0.16, 0.2);
        const headMesh = markNamedPart(makeMesh('pickaxe_iron_head', headGeo, matIron));
        pickGroup.add(headMesh);
        animGroup.add(pickGroup);

        // Wooden Mining Claim Stake + 512px Copper Assay Plaque (front-left mound, clamped inside plinth)
        const stakeX = -0.46 * S, stakeZ = 0.44 * S;
        const stakeGeo = makeRoundedBox(0.068 * S, 0.46 * S, 0.068 * S, 0.014 * S, 2, 2.4, 0.86);
        const stakeMesh = markNamedPart(makeMesh('mining_claim_stake', stakeGeo, matWood));
        stakeMesh.position.set(stakeX, 0.24 * S, stakeZ);
        stakeMesh.rotation.set(0.06, 0.28, 0.08);
        animGroup.add(stakeMesh);

        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.036 * S, 0.010 * S, 2, 2.4));
        const boardMesh = markNamedPart(makeMesh('mining_assay_board', boardGeo, matWood));
        boardMesh.position.set(stakeX + 0.01 * S, 0.38 * S, stakeZ + 0.032 * S);
        boardMesh.rotation.set(0.06, 0.28, 0.04);
        animGroup.add(boardMesh);

        const assayDecalMat = makeCanvasDecal('mat_assay_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B2616';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D97B48';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.strokeStyle = '#499E8D';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(46, 46, w - 92, h - 92);
            ctx2d.fillStyle = '#F2C08D';
            ctx2d.font = 'bold 148px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('Cu 29', w * 0.5, h * 0.44, w - 120);
            ctx2d.fillStyle = '#7CE0CE';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.fillText('COPPER LODE', w * 0.5, h * 0.76, w - 120);
        }, { width: 512, height: 340, roughness: 0.36, metalness: 0.22 });
        mountSurfaceDecal('mining_assay_plaque_face', boardMesh, assayDecalMat, [0.24 * S, 0.15 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Extra chipped ore nuggets near pickaxe & claim stake
        const extraNuggets = [
            [0.44 * S, 0.08 * S, 0.44 * S, 0.7, 0.44],
            [0.14 * S, 0.08 * S, 0.62 * S, -0.4, 0.40],
            [-0.44 * S, 0.08 * S, 0.56 * S, 1.3, 0.42]
        ];
        for (const [idx, en] of extraNuggets.entries()) {
            const em = makeMesh(`ore_chipped_nugget_${idx + 1}`, nuggetBoxGeo, matCopper);
            em.position.set(en[0], en[1], en[2]);
            em.rotation.set(-0.15, en[3], 0.22);
            em.scale.setScalar(en[4]);
            animGroup.add(em);
        }
    }

    prismGeo.dispose();
    nuggetBoxGeo.dispose();
    patinaGeo.dispose();
    sparkGeo.dispose();
    pebbleGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.02 * S, L.moundRz + 0.18 * S], [0, 0, 0], { accepts: ['tool', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.mainTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_impact', animGroup, [-0.04 * S, L.mainH * 0.52, L.mainRz * 0.84], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider(rockMeshes, { name: 'col_ore_boulder_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(earthMound, { name: 'col_ore_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}