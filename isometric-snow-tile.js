// Asset: isometric_snow_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m grid-locked isometric winter diorama tile with stepped snow terraces, frozen pond, vinyl pines & lantern post.

export const meta = {
    id: 'isometric_snow_tile',
    name: 'Isometric Snow Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_tile', 'isometric_diorama', 'walkable_surface'],
    sceneTags: ['isometric', 'snow', 'tile', 'winter', 'arctic', 'tundra', 'terrain', 'diorama'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 35, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_frost', options: ['alpine_frost', 'aurora_glacier', 'pine_thaw'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        pineCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alpine Frost Tile', values: { colorway: 'alpine_frost', accentColor: '', elevationLevel: 2, pineCount: 3, hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Flat Snow Clearing', values: { colorway: 'alpine_frost', accentColor: '', elevationLevel: 1, pineCount: 0, hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'Aurora Summit Ridge', values: { colorway: 'aurora_glacier', accentColor: '', elevationLevel: 3, pineCount: 4, hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Lantern Frost Night', values: { colorway: 'aurora_glacier', accentColor: '#FF9E2C', elevationLevel: 2, pineCount: 2, hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Thaw Steppe Bluff', values: { colorway: 'pine_thaw', accentColor: '#00E5FF', elevationLevel: 3, pineCount: 2, hasLanternPost: false, nightMode: false } }
    },
    relatedAssets: ['isometric_frozen_bridge_tile', 'arctic_pine_grove_cluster', 'winter_trail_cabin', 'glacial_crystal_outcrop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_frost', 'aurora_glacier', 'pine_thaw'], 'alpine_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 3, 2);
    const pineCount = clampInt(options.pineCount, 0, 4, 3);
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, pineCount, hasLanternPost, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway, season: 'winter'
    });

    const PALETTES = {
        alpine_frost: {
            bedrock: '#4A5568', subsoil: '#6B7A8C', snow: '#EEF5FB', boulder: '#7A8899',
            ice: '#8FD3F4', pondBed: '#355A78', pine: '#2E6F40', wood: '#8A5E3B',
            brass: '#D4A24C', crystal: '#66E3FF', lantern: '#FF9E2C'
        },
        aurora_glacier: {
            bedrock: '#3C485E', subsoil: '#5A6D8A', snow: '#E6F2FC', boulder: '#6C809E',
            ice: '#72DDF7', pondBed: '#28466B', pine: '#255F56', wood: '#734E34',
            brass: '#C99B52', crystal: '#00E5FF', lantern: '#FFB347'
        },
        pine_thaw: {
            bedrock: '#54504E', subsoil: '#7A6857', snow: '#F4F7FA', boulder: '#83878C',
            ice: '#9AD8EB', pondBed: '#3E6070', pine: '#3A7D44', wood: '#9C6B3F',
            brass: '#D4A24C', crystal: '#7BE0FF', lantern: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_frost;
    const lanternHex = resolveHex(accentColor, pal.lantern);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const tileW = 2.0;
    const tileD = 2.0;
    const bedrockH = 0.34;
    const subsoilH = 0.10;
    const snowCapH = 0.12;
    const capBaseY = bedrockH + subsoilH - 0.03;
    const deckY = capBaseY + snowCapH;
    const tierH = 0.22;
    const terrace1TopY = deckY + tierH;
    const terrace2TopY = terrace1TopY + tierH;

    const L = strictLayout({
        tileW, tileD, bedrockH, subsoilH, snowCapH, capBaseY, deckY,
        tierH, terrace1TopY, terrace2TopY, elevationLevel, pineCount, hasLanternPost
    });

    const smooth = roleProfile.smoothness || 2.38;
    const matBedrock = makeMat('mat_snow_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matSubsoil = makeMat('mat_snow_subsoil', 'stone_mineral', {
        color: pal.subsoil, roughness: 0.88, metalness: 0.02
    });
    const matSnow = makeMat('mat_snow_cap', 'primary_surface', {
        color: pal.snow, roughness: 0.86, metalness: 0.02, aoMode: 'cool', aoBottom: 0.78, aoTop: 1.0
    });
    const matBoulder = makeMat('mat_frost_boulder', 'stone_mineral', {
        color: pal.boulder, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matPondBed = makeMat('mat_pond_bed', 'secondary_trim', {
        color: pal.pondBed, roughness: 0.72, metalness: 0.04
    });
    const matIce = makeMat('mat_frozen_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.10,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
    });
    const matPine = makeMat('mat_winter_pine', 'primary_surface', {
        color: pal.pine, roughness: 0.80, metalness: 0.02, aoBottom: 0.62, aoTop: 1.0
    });
    const matWood = makeMat('mat_timber_post', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'bark'
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.85
    });
    const matCrystal = makeMat('mat_frost_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.12,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.25,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.16, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.70 : 0.35,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_trail_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#734B2E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(44, h * 0.5);
        ctx.lineTo(156, h * 0.5);
        ctx.lineTo(156, h * 0.30);
        ctx.lineTo(212, h * 0.5);
        ctx.lineTo(156, h * 0.70);
        ctx.lineTo(156, h * 0.5);
        ctx.fill();
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText('NORTH', w * 0.48, h * 0.28, w * 0.72);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_frost;
        const cHex = rHex(applied.accentColor, p.crystal);
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_snow_bedrock) matByName.mat_snow_bedrock.color.set(p.bedrock);
        if (matByName.mat_snow_subsoil) matByName.mat_snow_subsoil.color.set(p.subsoil);
        if (matByName.mat_snow_cap) matByName.mat_snow_cap.color.set(p.snow);
        if (matByName.mat_frost_boulder) matByName.mat_frost_boulder.color.set(p.boulder);
        if (matByName.mat_pond_bed) matByName.mat_pond_bed.color.set(p.pondBed);
        if (matByName.mat_frozen_ice) matByName.mat_frozen_ice.color.set(p.ice);
        if (matByName.mat_winter_pine) matByName.mat_winter_pine.color.set(p.pine);
        if (matByName.mat_timber_post) matByName.mat_timber_post.color.set(p.wood);
        if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
        if (matByName.mat_frost_crystal) {
            matByName.mat_frost_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_frost_crystal, cHex, 0.25);
            setNightEmissive(matByName.mat_frost_crystal, cHex, 1.35);
        }
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(lHex);
            setDayEmissive(matByName.mat_lantern_glow, lHex, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, lHex, 1.70);
        }
    });

    // 1. Primary Dual-Strata 2.0m x 2.0m Isometric Plinth
    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.032, { segments: 2, smoothness: smooth, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const subsoilGeo = makeRoundedBox(L.tileW - 0.028, L.subsoilH, L.tileD - 0.028, 0.024, { segments: 2, smoothness: smooth });
    const subsoilMesh = markNamedPart(makeMesh('tile_subsoil_band', subsoilGeo, matSubsoil));
    subsoilMesh.position.set(0, L.bedrockH + L.subsoilH * 0.5 - 0.015, 0);
    animGroup.add(subsoilMesh);
    subsoilGeo.dispose();

    const capGeo = makeRoundedBox(L.tileW - 0.014, L.snowCapH, L.tileD - 0.014, 0.044, { segments: 3, smoothness: 2.48 });
    const capMesh = markNamedPart(makeMesh('tile_snow_cap', capGeo, matSnow));
    capMesh.position.set(0, L.capBaseY + L.snowCapH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const quoinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11, 0)));
    const cornerCoords = [[-0.86, 0.16, 0.86], [0.86, 0.18, 0.86], [0.86, 0.15, -0.86], [-0.86, 0.19, -0.86]];
    for (let i = 0; i < cornerCoords.length; i++) {
        const [qx, qy, qz] = cornerCoords[i];
        const qMesh = makeMesh(`tile_skirt_stone_${i + 1}`, quoinGeo, i % 2 === 0 ? matBoulder : matSubsoil);
        qMesh.position.set(qx, qy, qz);
        qMesh.scale.set(1.15, 0.88, 1.15);
        qMesh.rotation.set(0.12 * (i - 1), i * 1.1, 0.08);
        animGroup.add(qMesh);
    }
    quoinGeo.dispose();

    // 2. Stepped Alpine Snow Terraces (elevationLevel 2 & 3)
    const terraceNodes = [];
    if (L.elevationLevel >= 2) {
        const t1RockGeo = makeRoundedBox(1.04, L.tierH - 0.02, 1.00, 0.045, { segments: 2, smoothness: smooth, taper: 0.94 });
        const t1Rock = markNamedPart(makeMesh('tile_terrace_1_rock', t1RockGeo, matBoulder));
        t1Rock.position.set(-0.26, L.deckY + (L.tierH - 0.02) * 0.5 - 0.03, -0.24);
        animGroup.add(t1Rock);
        terraceNodes.push(t1Rock);
        t1RockGeo.dispose();

        const t1SnowGeo = makeRoundedBox(1.00, 0.08, 0.96, 0.034, { segments: 3, smoothness: 2.50 });
        const t1Snow = markNamedPart(makeMesh('tile_terrace_1_snow', t1SnowGeo, matSnow));
        t1Snow.position.set(-0.26, L.terrace1TopY - 0.04, -0.24);
        animGroup.add(t1Snow);
        terraceNodes.push(t1Snow);
        t1SnowGeo.dispose();
    }
    if (L.elevationLevel >= 3) {
        const t2RockGeo = makeRoundedBox(0.66, L.tierH - 0.02, 0.64, 0.04, { segments: 2, smoothness: smooth, taper: 0.92 });
        const t2Rock = markNamedPart(makeMesh('tile_terrace_2_rock', t2RockGeo, matBoulder));
        t2Rock.position.set(-0.36, L.terrace1TopY + (L.tierH - 0.02) * 0.5 - 0.03, -0.34);
        animGroup.add(t2Rock);
        terraceNodes.push(t2Rock);
        t2RockGeo.dispose();

        const t2SnowGeo = makeRoundedBox(0.62, 0.075, 0.60, 0.03, { segments: 3, smoothness: 2.50 });
        const t2Snow = markNamedPart(makeMesh('tile_terrace_2_snow', t2SnowGeo, matSnow));
        t2Snow.position.set(-0.36, L.terrace2TopY - 0.037, -0.34);
        animGroup.add(t2Snow);
        terraceNodes.push(t2Snow);
        t2SnowGeo.dispose();
    }

    // 3. Frozen Ice Pond & Cushioned Snowbanks (Front-Right Quadrant)
    const pondBedGeo = makeLatheProfile([[0, 0], [0.38, 0], [0.40, 0.028], [0, 0.028]], 16, [1.18, 1.0, 0.92]);
    const pondBed = markNamedPart(makeMesh('tile_ice_pond_bed', pondBedGeo, matPondBed));
    pondBed.position.set(0.32, L.deckY - 0.012, 0.34);
    animGroup.add(pondBed);
    pondBedGeo.dispose();

    const iceGeo = makeLatheProfile([[0, 0], [0.35, 0], [0.36, 0.02], [0, 0.02]], 16, [1.16, 1.0, 0.90]);
    const iceMesh = markNamedPart(makeMesh('tile_ice_surface', iceGeo, matIce, false));
    iceMesh.position.set(0.32, L.deckY + 0.008, 0.34);
    animGroup.add(iceMesh);
    iceGeo.dispose();

    const rimBlobGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.55, scaleY: 0.42, scaleZ: 0.92, seed: 11 });
    const rimSpecs = [
        [0.02, 0.56, 0.45],
        [0.64, 0.52, -0.55],
        [0.68, 0.14, 1.35],
        [0.24, 0.06, 0.12]
    ];
    for (let i = 0; i < rimSpecs.length; i++) {
        const [rx, rz, rotY] = rimSpecs[i];
        const rim = makeMesh(`tile_pond_snowbank_${i + 1}`, rimBlobGeo, matSnow);
        rim.position.set(rx, L.deckY + 0.015, rz);
        rim.rotation.y = rotY;
        animGroup.add(rim);
    }
    rimBlobGeo.dispose();

    // 4. Faceted Frost Boulders, Crystals, Stepping Stones & Snowdrifts
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.15, 0)));
    const boulderSpecs = [
        [0.44, L.deckY + 0.04, -0.58, [1.15, 0.85, 0.95]],
        [-0.64, L.deckY + 0.03, 0.52, [0.95, 0.72, 1.05]],
        [0.70, L.deckY + 0.03, -0.34, [0.80, 0.66, 0.82]]
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const [bx, by, bz, sc] = boulderSpecs[i];
        const bMesh = makeMesh(`tile_frost_boulder_${i + 1}`, boulderGeo, matBoulder);
        bMesh.position.set(bx, by, bz);
        bMesh.scale.set(sc[0], sc[1], sc[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.25, i * 1.35, (rand() - 0.5) * 0.25);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.078, 0)));
    const crystalY = L.elevationLevel >= 3 ? L.terrace2TopY : (L.elevationLevel >= 2 ? L.terrace1TopY : L.deckY);
    const crystalSpecs = [
        [-0.18, crystalY + 0.06, -0.14, [0.62, 1.55, 0.62], [0.18, 0.4, -0.14]],
        [-0.08, crystalY + 0.04, -0.22, [0.50, 1.15, 0.50], [-0.22, 1.2, 0.16]],
        [0.56, L.deckY + 0.05, -0.50, [0.55, 1.35, 0.55], [0.14, 2.1, -0.20]]
    ];
    for (let i = 0; i < crystalSpecs.length; i++) {
        const [cx, cy, cz, sc, rot] = crystalSpecs[i];
        const cMesh = makeMesh(`tile_frost_crystal_${i + 1}`, crystalGeo, matCrystal, false);
        cMesh.position.set(cx, cy, cz);
        cMesh.scale.set(sc[0], sc[1], sc[2]);
        cMesh.rotation.set(rot[0], rot[1], rot[2]);
        animGroup.add(cMesh);
    }
    crystalGeo.dispose();

    const stepGeo = makeRoundedBox(0.22, 0.048, 0.16, 0.018, { segments: 2, smoothness: 2.3 });
    const stepCoords = [[-0.56, 0.68, 0.28], [-0.34, 0.52, -0.18], [-0.12, 0.34, 0.34], [0.10, -0.06, -0.22]];
    for (let i = 0; i < stepCoords.length; i++) {
        const [sx, sz, sRot] = stepCoords[i];
        const st = makeMesh(`tile_step_stone_${i + 1}`, stepGeo, matBoulder);
        st.position.set(sx, L.deckY + 0.008, sz);
        st.rotation.y = sRot;
        animGroup.add(st);
    }
    stepGeo.dispose();

    const driftGeo = makeSmoothBlob(0.18, { wSeg: 10, hSeg: 7, amp: 0.09, scaleX: 1.45, scaleY: 0.45, scaleZ: 1.0, seed: 29 });
    const drift1 = makeMesh('tile_snowdrift_1', driftGeo, matSnow);
    drift1.position.set(-0.56, L.deckY + 0.018, 0.26);
    drift1.rotation.y = 0.42;
    const drift2 = makeMesh('tile_snowdrift_2', driftGeo, matSnow);
    drift2.position.set(0.28, L.deckY + 0.016, -0.64);
    drift2.rotation.y = -0.35;
    animGroup.add(drift1, drift2);
    driftGeo.dispose();

    const shrubGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.1, seed: 41 });
    const shrub1 = makeMesh('tile_frost_shrub_1', shrubGeo, matPine);
    shrub1.position.set(-0.30, L.deckY + 0.04, 0.66);
    const shrub2 = makeMesh('tile_frost_shrub_2', shrubGeo, matPine);
    shrub2.position.set(0.68, L.deckY + 0.04, -0.10);
    animGroup.add(shrub1, shrub2);
    shrubGeo.dispose();

    // 5. Snow-Dusted Vinyl Pine Trees (pineCount: 0..4)
    if (L.pineCount > 0) {
        const pineSlots = [
            { x: -0.44, z: -0.44, s: 1.08, baseY: L.elevationLevel >= 3 ? L.terrace2TopY : (L.elevationLevel >= 2 ? L.terrace1TopY : L.deckY) },
            { x: 0.04, z: -0.56, s: 0.92, baseY: L.elevationLevel >= 2 ? L.terrace1TopY : L.deckY },
            { x: 0.58, z: -0.56, s: 0.98, baseY: L.deckY },
            { x: -0.60, z: 0.08, s: 0.86, baseY: L.elevationLevel >= 2 ? L.terrace1TopY : L.deckY }
        ];
        const trunkGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.044, 0.10], [0.036, 0.24], [0, 0.24]], 8);
        const tierBotGeo = makeLatheProfile([[0, 0], [0.22, 0.02], [0.19, 0.08], [0.06, 0.26], [0, 0.28]], 10);
        const tierMidGeo = makeLatheProfile([[0, 0], [0.17, 0.02], [0.14, 0.07], [0.045, 0.22], [0, 0.24]], 10);
        const tierTopGeo = makeLatheProfile([[0, 0], [0.11, 0.015], [0.085, 0.06], [0.02, 0.18], [0, 0.20]], 10);
        const capMidGeo = makeSmoothBlob(0.115, { wSeg: 9, hSeg: 6, amp: 0.08, scaleX: 1.18, scaleY: 0.42, scaleZ: 1.18, seed: 7 });
        const capTopGeo = makeSmoothBlob(0.075, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 1.05, scaleY: 0.65, scaleZ: 1.05, seed: 13 });

        for (let i = 0; i < L.pineCount; i++) {
            const sl = pineSlots[i];
            const ps = sl.s;
            const y0 = sl.baseY - 0.028;
            const tiltX = (rand() - 0.5) * 0.06;
            const tiltZ = (rand() - 0.5) * 0.06;

            const trk = makeMesh(`tile_pine_trunk_${i + 1}`, trunkGeo, matWood);
            trk.position.set(sl.x, y0, sl.z);
            trk.scale.set(ps, ps, ps);
            trk.rotation.set(tiltX, i * 0.9, tiltZ);

            const bBot = makeMesh(`tile_pine_bough_bot_${i + 1}`, tierBotGeo, matPine);
            bBot.position.set(sl.x, y0 + 0.15 * ps, sl.z);
            bBot.scale.set(ps, ps, ps);
            bBot.rotation.set(tiltX, i * 1.1, tiltZ);

            const bMid = makeMesh(`tile_pine_bough_mid_${i + 1}`, tierMidGeo, matPine);
            bMid.position.set(sl.x, y0 + 0.32 * ps, sl.z);
            bMid.scale.set(ps, ps, ps);
            bMid.rotation.set(tiltX, i * 1.4, tiltZ);

            const bTop = makeMesh(`tile_pine_bough_top_${i + 1}`, tierTopGeo, matPine);
            bTop.position.set(sl.x, y0 + 0.47 * ps, sl.z);
            bTop.scale.set(ps, ps, ps);
            bTop.rotation.set(tiltX, i * 1.8, tiltZ);

            const sMid = makeMesh(`tile_pine_snow_mid_${i + 1}`, capMidGeo, matSnow);
            sMid.position.set(sl.x, y0 + 0.44 * ps, sl.z);
            sMid.scale.set(ps, ps, ps);

            const sTop = makeMesh(`tile_pine_snow_top_${i + 1}`, capTopGeo, matSnow);
            sTop.position.set(sl.x, y0 + 0.63 * ps, sl.z);
            sTop.scale.set(ps, ps, ps);

            animGroup.add(trk, bBot, bMid, bTop, sMid, sTop);
        }
        trunkGeo.dispose(); tierBotGeo.dispose(); tierMidGeo.dispose();
        tierTopGeo.dispose(); capMidGeo.dispose(); capTopGeo.dispose();
    }

    // 6. Hero Asymmetric Focal Accent: Cozy Timber Trail Lantern Post
    if (L.hasLanternPost) {
        const lx = 0.46;
        const lz = -0.14;
        const ly = L.deckY;

        const basePlinthGeo = makeRoundedBox(0.18, 0.08, 0.18, 0.02, { segments: 2, smoothness: 2.3 });
        const basePlinth = markNamedPart(makeMesh('lantern_base_plinth', basePlinthGeo, matBoulder));
        basePlinth.position.set(lx, ly + 0.025, lz);
        animGroup.add(basePlinth);
        basePlinthGeo.dispose();

        const postGeo = makeRoundedBox(0.075, 0.62, 0.075, 0.015, { segments: 2, smoothness: 2.3 });
        const postMesh = markNamedPart(makeMesh('lantern_post_shaft', postGeo, matWood));
        postMesh.position.set(lx, ly + 0.34, lz);
        animGroup.add(postMesh);
        postGeo.dispose();

        const armGeo = makeRoundedBox(0.28, 0.058, 0.062, 0.012, { segments: 2, smoothness: 2.3 });
        const armMesh = markNamedPart(makeMesh('lantern_cross_arm', armGeo, matWood));
        armMesh.position.set(lx + 0.08, ly + 0.61, lz);
        animGroup.add(armMesh);
        armGeo.dispose();

        makeStrutBetween('lantern_diag_brace', [lx + 0.02, ly + 0.45, lz], [lx + 0.16, ly + 0.60, lz], [0.018, 0.018], matWood, { embed: 0.02, parent: animGroup });
        makeStrutBetween('lantern_chain_link', [lx + 0.18, ly + 0.59, lz], [lx + 0.18, ly + 0.50, lz], [0.010, 0.010], matBrass, { embed: 0.015, parent: animGroup });

        const capLatheGeo = makeLatheProfile([[0, 0], [0.078, 0], [0.056, 0.042], [0.018, 0.064], [0, 0.068]], 8);
        const lCap = markNamedPart(makeMesh('lantern_brass_cap', capLatheGeo, matBrass));
        lCap.position.set(lx + 0.18, ly + 0.45, lz);
        animGroup.add(lCap);
        capLatheGeo.dispose();

        const coreGeo = makeRoundedBox(0.088, 0.105, 0.088, 0.018, { segments: 2, smoothness: 2.4 });
        const lCore = markNamedPart(makeMesh('lantern_core_glow', coreGeo, matLanternGlow, false));
        lCore.position.set(lx + 0.18, ly + 0.40, lz);
        animGroup.add(lCore);
        coreGeo.dispose();

        const floorGeo = makeRoundedBox(0.11, 0.028, 0.11, 0.008, { segments: 2, smoothness: 2.3 });
        const lFloor = markNamedPart(makeMesh('lantern_brass_base', floorGeo, matBrass));
        lFloor.position.set(lx + 0.18, ly + 0.34, lz);
        animGroup.add(lFloor);
        floorGeo.dispose();

        const postCapSnowGeo = makeSmoothBlob(0.052, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.05, seed: 19 });
        const postCapSnow = makeMesh('lantern_snow_cap', postCapSnowGeo, matSnow);
        postCapSnow.position.set(lx + 0.02, ly + 0.655, lz);
        animGroup.add(postCapSnow);
        postCapSnowGeo.dispose();

        const signGeo = makeRoundedBox(0.24, 0.11, 0.026, 0.006, { segments: 2, smoothness: 2.2 });
        const signBoard = markNamedPart(makeMesh('lantern_sign_board', signGeo, matWood));
        signBoard.position.set(lx - 0.06, ly + 0.46, lz + 0.048);
        signBoard.rotation.y = 0.22;
        animGroup.add(signBoard);
        signGeo.dispose();

        mountSurfaceDecal('lantern_sign_decal', signBoard, matSignDecal, [0.21, 0.09], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_terrain_tile'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_terrain_tile'] });

    addCollider({
        name: 'col_tile_base', type: 'box', parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0], halfExtents: [L.tileW * 0.5, L.deckY * 0.5, L.tileD * 0.5], layer: 'terrain'
    });
    if (terraceNodes.length > 0) {
        addAutoCollider(terraceNodes, { name: 'col_tile_terrace', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}