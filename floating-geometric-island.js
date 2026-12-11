// Asset: floating_geometric_island | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Archetype: #9 web3d_showcase | RigClass: handheld_showcase | Pivot: center (locked)
// Faceted floating geometric island with levitating crystal core, recessed cascade pool, monolith gate, and orbital rings.

export const meta = {
    id: 'floating_geometric_island',
    name: 'Floating Geometric Island',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_sculpture', 'floating_diorama'],
    sceneTags: ['floating', 'geometric', 'island', 'abstract', 'crystal', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_sky', options: ['emerald_sky', 'sunset_terracotta', 'arctic_prism'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        islandDepth: { type: 'number', group: 'proportion', default: 0.54, min: 0.38, max: 0.72, step: 0.02 },
        orbitCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasArchGate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Sky Sanctuary',
            values: { colorway: 'emerald_sky', accentColor: '', islandDepth: 0.54, orbitCount: 2, hasArchGate: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Arctic Shard',
            values: { colorway: 'arctic_prism', accentColor: '', islandDepth: 0.38, orbitCount: 0, hasArchGate: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Terracotta Spire',
            values: { colorway: 'sunset_terracotta', accentColor: '', islandDepth: 0.72, orbitCount: 3, hasArchGate: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Luminescent Isle',
            values: { colorway: 'emerald_sky', accentColor: '#00E5FF', islandDepth: 0.56, orbitCount: 2, hasArchGate: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Terracotta Orbital Isle',
            values: { colorway: 'sunset_terracotta', accentColor: '#FF9E2C', islandDepth: 0.60, orbitCount: 1, hasArchGate: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['floating_crystal_obelisk', 'kinetic_torus_sculpture', 'geometric_prism_arch', 'orbital_gyro_sphere'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_sky', 'sunset_terracotta', 'arctic_prism'], 'emerald_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const islandDepth = clamp(options.islandDepth, 0.38, 0.72, 0.54);
    const orbitCount = clampInt(options.orbitCount, 0, 3, 2);
    const hasArchGate = options.hasArchGate !== undefined ? Boolean(options.hasArchGate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, islandDepth, orbitCount, hasArchGate, nightMode, scale: S });

    const PALETTES = {
        emerald_sky: {
            deck: '#56A846', stone: '#687382', terrace: '#DCE4EC', foliage: '#2E6F40',
            wood: '#8C5C36', metal: '#D4A24C', glass: '#6AD4F5', glow: '#00E5FF'
        },
        sunset_terracotta: {
            deck: '#D97B54', stone: '#5E5358', terrace: '#F2E5D5', foliage: '#C94B4B',
            wood: '#6E4726', metal: '#E0AE56', glass: '#7CC6E8', glow: '#FF9E2C'
        },
        arctic_prism: {
            deck: '#DDEAF4', stone: '#5A697A', terrace: '#EEF5FB', foliage: '#3B7EA1',
            wood: '#63534A', metal: '#B8C8D8', glass: '#8FD3F4', glow: '#7C6BFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_sky;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rDeck: 0.48 * S,
        deckH: 0.085 * S,
        deckTopY: 0.06 * S,
        rCragTop: 0.44 * S,
        cragDepth: islandDepth * S,
        terraceW: 0.46 * S,
        terraceH: 0.105 * S,
        terraceD: 0.34 * S,
        terraceX: -0.05 * S,
        terraceZ: -0.06 * S,
        poolW: 0.24 * S,
        poolH: 0.042 * S,
        poolD: 0.22 * S,
        poolX: 0.16 * S,
        poolZ: 0.17 * S,
        rCore: 0.105 * S,
        coreY: 0.40 * S,
        rRing1: 0.62 * S,
        rRing2: 0.72 * S,
        rRing3: 0.54 * S,
        labelY: (hasArchGate ? 0.74 : 0.62) * S
    });

    const matDeck = makeMat('mat_island_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.62, metalness: 0.04, aoBottom: 0.74, aoTop: 1.04
    });
    const matStone = makeMat('mat_island_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matTerrace = makeMat('mat_island_terrace', 'secondary_trim', {
        color: pal.terrace, roughness: 0.44, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matFoliage = makeMat('mat_island_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.48, metalness: 0.05
    });
    const matWood = makeMat('mat_island_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matMetal = makeMat('mat_island_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_island_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.76, depthWrite: false
    });
    const matGlow = makeMat('mat_island_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_sky;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_island_deck) matByName.mat_island_deck.color.set(p.deck);
        if (matByName.mat_island_stone) matByName.mat_island_stone.color.set(p.stone);
        if (matByName.mat_island_terrace) matByName.mat_island_terrace.color.set(p.terrace);
        if (matByName.mat_island_foliage) matByName.mat_island_foliage.color.set(p.foliage);
        if (matByName.mat_island_wood) matByName.mat_island_wood.color.set(p.wood);
        if (matByName.mat_island_metal) matByName.mat_island_metal.color.set(p.metal);
        if (matByName.mat_island_glass) matByName.mat_island_glass.color.set(p.glass);
        if (matByName.mat_island_glow) {
            matByName.mat_island_glow.color.set(g);
            setDayEmissive(matByName.mat_island_glow, g, 0.42);
            setNightEmissive(matByName.mat_island_glow, g, 1.55);
        }
    });

    const makePoly2D = (sides, radius, rotOffset = 0) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const a = rotOffset + (i / sides) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const deckBotY = L.deckTopY - L.deckH;

    // 1. Primary Faceted Inverted Crag Underbelly
    const cragProfile = [
        [0, -L.cragDepth],
        [0.045 * S, -L.cragDepth + 0.05 * S],
        [L.rCragTop * 0.44, -L.cragDepth * 0.56],
        [L.rCragTop * 0.80, -L.cragDepth * 0.24],
        [L.rCragTop, deckBotY + 0.025 * S],
        [0, deckBotY + 0.025 * S]
    ];
    const cragGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cragProfile, 7)));
    const cragMain = markNamedPart(makeMesh('island_crag_main', cragGeo, matStone));
    animGroup.add(cragMain);

    // Embedded Asymmetric Crag Buttress Shards
    const shardSpecs = [
        { ang: 0.45, dist: 0.25 * S, h: L.cragDepth * 0.66, rTop: 0.13 * S, yTop: deckBotY + 0.015 * S, tilt: 0.08 },
        { ang: 2.05, dist: 0.27 * S, h: L.cragDepth * 0.74, rTop: 0.14 * S, yTop: deckBotY + 0.012 * S, tilt: -0.07 },
        { ang: 3.75, dist: 0.24 * S, h: L.cragDepth * 0.58, rTop: 0.12 * S, yTop: deckBotY + 0.016 * S, tilt: 0.06 },
        { ang: 5.20, dist: 0.26 * S, h: L.cragDepth * 0.62, rTop: 0.115 * S, yTop: deckBotY + 0.014 * S, tilt: -0.06 }
    ];
    shardSpecs.forEach((sp, idx) => {
        const sProf = [
            [0, -sp.h],
            [sp.rTop * 0.52, -sp.h * 0.48],
            [sp.rTop, 0],
            [0, 0]
        ];
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(sProf, 5)));
        const shard = makeMesh(`island_crag_shard_${idx}`, sGeo, matStone);
        shard.position.set(Math.cos(sp.ang) * sp.dist, sp.yTop, Math.sin(sp.ang) * sp.dist);
        shard.rotation.set(sp.tilt + (rand() - 0.5) * 0.04, sp.ang, -sp.tilt * 0.8);
        animGroup.add(shard);
    });

    // Bottom Apex Brass Finial (Embedded into Crag Tip)
    const apexProf = [
        [0, -0.085 * S],
        [0.036 * S, -0.02 * S],
        [0.056 * S, 0.03 * S],
        [0, 0.03 * S]
    ];
    const apexFinial = markNamedPart(makeMesh('island_apex_finial', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(apexProf, 6))), matMetal));
    apexFinial.position.set(0, -L.cragDepth + 0.018 * S, 0);
    animGroup.add(apexFinial);

    // 2. Beveled Heptagonal Top Deck + Stepped Metal Rim Collar
    const deckGeo = makeBeveledExtrude(makePoly2D(7, L.rDeck, Math.PI / 14), L.deckH, 0.016 * S, {
        axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 3, smoothBevel: true
    });
    const deckMesh = markNamedPart(makeMesh('island_deck_main', deckGeo, matDeck));
    deckMesh.position.set(0, deckBotY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const rimGeo = makeBeveledExtrude(makePoly2D(7, L.rDeck * 0.94, Math.PI / 14), 0.026 * S, 0.006 * S, {
        axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2, smoothBevel: true
    });
    const rimCollar = makeMesh('island_deck_rim_collar', rimGeo, matMetal);
    rimCollar.position.set(0, deckBotY - 0.008 * S, 0);
    animGroup.add(rimCollar);

    // 3. Asymmetric Stepped Upper Terrace + Non-Overlapping Stair Slabs
    const terraceMesh = markNamedPart(makeMesh(
        'island_terrace_upper',
        makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.018 * S, 2, roleProfile.smoothness, 0.94),
        matTerrace
    ));
    const terraceTopY = L.deckTopY + L.terraceH - 0.012 * S;
    terraceMesh.position.set(L.terraceX, L.deckTopY + L.terraceH * 0.5 - 0.012 * S, L.terraceZ);
    animGroup.add(terraceMesh);

    const step1 = makeMesh('island_step_slab_1', makeRoundedBox(0.17 * S, 0.036 * S, 0.075 * S, 0.008 * S, 2, 2.4), matTerrace);
    step1.position.set(L.terraceX - 0.12 * S, L.deckTopY + 0.012 * S, L.terraceZ + L.terraceD * 0.5 + 0.048 * S);
    const step2 = makeMesh('island_step_slab_2', makeRoundedBox(0.15 * S, 0.064 * S, 0.068 * S, 0.008 * S, 2, 2.4), matTerrace);
    step2.position.set(L.terraceX - 0.12 * S, L.deckTopY + 0.026 * S, L.terraceZ + L.terraceD * 0.5 + 0.008 * S);
    animGroup.add(step1, step2);

    // 4. Front Coordinate Plaque (mountOnBounds + mountSurfaceDecal)
    const plaqueBezel = markNamedPart(makeMesh(
        'island_plaque_bezel',
        makeRoundedBox(0.22 * S, 0.066 * S, 0.028 * S, 0.008 * S, 2, 2.5),
        matMetal
    ));
    mountOnBounds(plaqueBezel, terraceMesh, '+z', 0.008 * S, [0.06 * S, -0.006 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_island_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(56, h * 0.24);
        ctx2d.lineTo(82, h * 0.50);
        ctx2d.lineTo(56, h * 0.76);
        ctx2d.lineTo(30, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('ISLE-09 // GEO', 108, h * 0.48, w - 132);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 28px monospace';
        ctx2d.fillText('ALT +420M · SYNC', 108, h * 0.78, w - 132);
    }, {
        width: 512, height: 152, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('island_plaque_face', plaqueBezel, matPlaque, [0.188 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Rear Recessed Energy Conduit (BACK 3/4 Polish)
    const rearConduit = makeMesh(
        'island_rear_conduit',
        makeRecessedPanel(0.24 * S, 0.066 * S, 0.030 * S, 0.018 * S, 0.018 * S, 0.005 * S),
        matStone
    );
    rearConduit.rotation.y = Math.PI;
    mountOnBounds(rearConduit, terraceMesh, '-z', 0.010 * S, [0, -0.004 * S, 0], animGroup);

    // 6. Recessed Geometric Pool Basin + Translucent Water + Cascade Ribbon
    const poolBasin = markNamedPart(makeMesh(
        'island_pool_recess',
        makeRecessedPanel(L.poolW, L.poolH, L.poolD, 0.022 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' }),
        matTerrace
    ));
    poolBasin.position.set(L.poolX, L.deckTopY + L.poolH * 0.5 - 0.012 * S, L.poolZ);
    animGroup.add(poolBasin);

    const poolWater = makeMesh(
        'island_pool_water',
        makeRoundedBox(L.poolW - 0.048 * S, 0.012 * S, L.poolD - 0.048 * S, 0.004 * S, 2, 2.2),
        matGlass,
        false
    );
    poolWater.position.set(L.poolX, L.deckTopY + L.poolH - 0.022 * S, L.poolZ);
    animGroup.add(poolWater);

    const cascadePts = [
        [L.poolX + 0.03 * S, L.deckTopY + L.poolH - 0.022 * S, L.poolZ + L.poolD * 0.36],
        [L.poolX + 0.06 * S, L.deckTopY + 0.012 * S, L.poolZ + L.poolD * 0.62],
        [L.poolX + 0.11 * S, L.deckTopY - 0.045 * S, L.poolZ + L.poolD * 0.88],
        [L.poolX + 0.13 * S, L.deckTopY - 0.20 * S, L.poolZ + L.poolD * 1.02],
        [L.poolX + 0.135 * S, L.deckTopY - 0.34 * S, L.poolZ + L.poolD * 1.04]
    ];
    const cascadeGeo = makeTaperedTube(
        cascadePts,
        [0.038 * S, 0.042 * S, 0.036 * S, 0.024 * S, 0.008 * S],
        16, 6,
        { profile: 'ribbon', aspect: 0.28, widthHint: [1, 0, 0] }
    );
    const cascadeMesh = markNamedPart(makeMesh('island_cascade_ribbon', cascadeGeo, matGlass, false));
    animGroup.add(cascadeMesh);

    // 7. Geometric Pine Trees (2 Asymmetric Clusters)
    const buildGeoTree = (prefix, tx, ty, tz, treeScale) => {
        const trunkH = 0.11 * S * treeScale;
        const trunkProf = [
            [0, 0],
            [0.032 * S * treeScale, 0],
            [0.022 * S * treeScale, trunkH],
            [0, trunkH]
        ];
        const trunk = makeMesh(`${prefix}_trunk`, bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(trunkProf, 6))), matWood);
        trunk.position.set(tx, ty - 0.010 * S, tz);
        animGroup.add(trunk);

        const c1Prof = [
            [0, 0],
            [0.105 * S * treeScale, 0],
            [0.018 * S * treeScale, 0.145 * S * treeScale],
            [0, 0.145 * S * treeScale]
        ];
        const c1 = makeMesh(`${prefix}_canopy_a`, bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(c1Prof, 6))), matFoliage);
        c1.position.set(tx, ty + trunkH * 0.72, tz);
        c1.rotation.y = rand() * Math.PI;
        animGroup.add(c1);

        const c2Prof = [
            [0, 0],
            [0.076 * S * treeScale, 0],
            [0, 0.135 * S * treeScale]
        ];
        const c2 = makeMesh(`${prefix}_canopy_b`, bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(c2Prof, 6))), matFoliage);
        c2.position.set(tx, ty + trunkH * 0.72 + 0.095 * S * treeScale, tz);
        c2.rotation.y = rand() * Math.PI + 0.5;
        animGroup.add(c2);
    };

    buildGeoTree('island_tree_1', -0.27 * S, L.deckTopY, 0.14 * S, 1.05);
    buildGeoTree('island_tree_2', 0.25 * S, L.deckTopY, -0.14 * S, 0.86);

    // 8. Faceted Accent Boulders on Deck
    const boulderSpecs = [
        { x: -0.28 * S, y: L.deckTopY, z: -0.18 * S, r: 0.068 * S, sx: 1.2, sy: 0.85, sz: 0.95 },
        { x: 0.03 * S, y: L.deckTopY, z: 0.32 * S, r: 0.052 * S, sx: 1.1, sy: 0.72, sz: 1.05 },
        { x: 0.30 * S, y: L.deckTopY, z: 0.02 * S, r: 0.048 * S, sx: 0.9, sy: 1.15, sz: 0.88 }
    ];
    boulderSpecs.forEach((b, idx) => {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(b.r, 0)));
        const bMesh = makeMesh(`island_boulder_${idx}`, bGeo, matStone);
        bMesh.scale.set(b.sx, b.sy, b.sz);
        bMesh.position.set(b.x, b.y + b.r * b.sy * 0.45, b.z);
        bMesh.rotation.set(rand() * 0.5, rand() * Math.PI, rand() * 0.5);
        animGroup.add(bMesh);
    });

    // 9. Grounded Core Altar Pad + Levitating Energy Core (core_pivot)
    const altarPad = markNamedPart(makeMesh(
        'island_core_pedestal',
        makeBeveledExtrude(makePoly2D(6, 0.115 * S, 0), 0.032 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }),
        matMetal
    ));
    altarPad.position.set(L.terraceX, terraceTopY + 0.010 * S, L.terraceZ);
    animGroup.add(altarPad);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.terraceX, L.coreY, L.terraceZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.85 }
    }));
    const coreCrystal = makeMesh(
        'island_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    );
    coreCrystal.scale.set(0.84, 1.38, 0.84);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const coreGimbalGeo = new THREE.TorusGeometry(L.rCore * 1.35, 0.010 * S, 8, 24);
    const coreGimbal = makeMesh('island_core_gimbal', coreGimbalGeo, matMetal);
    coreGimbal.rotation.set(Math.PI * 0.36, 0, Math.PI * 0.18);
    coreGimbal.userData.allowFloat = true;
    corePivot.add(coreGimbal);
    coreGimbalGeo.dispose();

    // 10. Optional Monolith Arch Gate + Rear Basalt Obelisk (hasArchGate structure knob)
    if (hasArchGate) {
        const pillarH = 0.42 * S;
        const pillarSpanX = 0.165 * S;
        for (const [idx, sx] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'r' : 'l';
            const px = L.terraceX + sx * pillarSpanX;
            const pillar = markNamedPart(makeMesh(
                `island_arch_pillar_${tag}`,
                makeRoundedBox(0.068 * S, pillarH, 0.072 * S, 0.012 * S, 2, 2.5, 0.86),
                matTerrace
            ));
            pillar.position.set(px, terraceTopY + pillarH * 0.5 - 0.012 * S, L.terraceZ - 0.02 * S);
            animGroup.add(pillar);

            const collar = makeMesh(
                `island_arch_collar_${tag}`,
                makeRoundedBox(0.088 * S, 0.032 * S, 0.092 * S, 0.008 * S, 2, 2.4),
                matMetal
            );
            collar.position.set(px, terraceTopY + 0.012 * S, L.terraceZ - 0.02 * S);
            animGroup.add(collar);
        }

        const lintelPts = [
            [-0.24 * S, -0.036 * S],
            [0.24 * S, -0.036 * S],
            [0.19 * S, 0.044 * S],
            [-0.19 * S, 0.044 * S]
        ];
        const lintel = markNamedPart(makeMesh(
            'island_arch_lintel',
            makeBeveledExtrude(lintelPts, 0.092 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }),
            matTerrace
        ));
        lintel.position.set(L.terraceX, terraceTopY + pillarH - 0.004 * S, L.terraceZ - 0.02 * S);
        animGroup.add(lintel);

        const obeliskProf = [
            [0, 0],
            [0.056 * S, 0],
            [0.042 * S, 0.24 * S],
            [0, 0.30 * S]
        ];
        const rearObelisk = makeMesh('island_rear_obelisk', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(obeliskProf, 4))), matStone);
        rearObelisk.position.set(L.terraceX + 0.14 * S, terraceTopY - 0.012 * S, L.terraceZ - 0.11 * S);
        rearObelisk.rotation.y = Math.PI * 0.25;
        animGroup.add(rearObelisk);
    }

    // 11. Orbital Rings & Floating Satellite Shards (orbitCount structure knob: 0..3)
    if (orbitCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, 0.04 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const r1Geo = new THREE.TorusGeometry(L.rRing1, 0.014 * S, 8, 32);
        const ring1Mesh = makeMesh('island_orbit_ring_1', r1Geo, matMetal);
        ring1Mesh.rotation.set(Math.PI * 0.42, 0, 0.26);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        r1Geo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const bead = makeMesh(`island_orbit_node_${idx}`, beadGeo, matGlow, false);
            bead.position.set(sgn * L.rRing1 * Math.cos(0.26), sgn * L.rRing1 * Math.sin(0.26) * Math.cos(Math.PI * 0.42), 0);
            bead.userData.allowFloat = true;
            ring1Pivot.add(bead);
        }
        beadGeo.dispose();
    }

    if (orbitCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, -0.04 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -9, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.65 }
        }));
        const satProf = [
            [0, -0.085 * S],
            [0.048 * S, -0.01 * S],
            [0.056 * S, 0.025 * S],
            [0, 0.045 * S]
        ];
        const satGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(satProf, 5)));
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.55;
            const sat = makeMesh(`island_satellite_shard_${i}`, satGeo, i === 0 ? matTerrace : matStone);
            sat.position.set(Math.cos(ang) * L.rRing2, (i - 1) * 0.11 * S, Math.sin(ang) * L.rRing2);
            sat.rotation.set(0.14 * (i - 1), ang, -0.10);
            sat.userData.allowFloat = true;
            ring2Pivot.add(sat);
        }
        satGeo.dispose();
    }

    if (orbitCount >= 3) {
        const ring3Pivot = markNamedPart(mountPivotAtLocal('ring_3_pivot', animGroup, [L.terraceX, L.coreY, L.terraceZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
        }));
        const r3Geo = new THREE.TorusGeometry(L.rRing3 * 0.62, 0.010 * S, 8, 28);
        const ring3Mesh = makeMesh('island_orbit_halo_3', r3Geo, matMetal);
        ring3Mesh.rotation.set(Math.PI * 0.56, 0, -0.34);
        ring3Mesh.userData.allowFloat = true;
        ring3Pivot.add(ring3Mesh);
        r3Geo.dispose();
    }

    // 12. Standard Showcase Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([cragMain, deckMesh, terraceMesh], {
        name: 'col_island_body', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider(corePivot, {
        name: 'col_island_core', type: 'sphere', parentNode: corePivot, layer: 'prop'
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