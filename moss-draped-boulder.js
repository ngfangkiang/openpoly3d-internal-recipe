// Asset: moss_draped_boulder | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Porous implicit-blob granite boulder on a grounded forest soil mound with plush layered moss drapes, creeping vines, quartz veins, and asymmetric toadstool/rune cluster.
// Hierarchy: anim_root -> static_diorama (terrain + foliage colliders, front_entry & roof_mount sockets).

export const meta = {
    id: 'moss_draped_boulder',
    name: 'Moss Draped Boulder',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['boulder', 'rock', 'moss', 'forest', 'nature', 'scatter', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_granite', options: ['emerald_granite', 'autumn_slate', 'twilight_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderWidth: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        mossCoverage: { type: 'select', group: 'structure', default: 'lush_draped', options: ['light_cap', 'lush_draped', 'overgrown_vines'] },
        hasForestCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Moss Boulder',
            values: { colorway: 'emerald_granite', accentColor: '', boulderWidth: 1.25, mossCoverage: 'lush_draped', hasForestCluster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Trail Stone',
            values: { colorway: 'emerald_granite', accentColor: '', boulderWidth: 0.95, mossCoverage: 'light_cap', hasForestCluster: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Overgrown Ancient Monolith',
            values: { colorway: 'autumn_slate', accentColor: '', boulderWidth: 1.55, mossCoverage: 'overgrown_vines', hasForestCluster: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Twilight Spore Boulder',
            values: { colorway: 'twilight_basalt', accentColor: '#00E5FF', boulderWidth: 1.25, mossCoverage: 'overgrown_vines', hasForestCluster: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Autumn Crag',
            values: { colorway: 'autumn_slate', accentColor: '#FF9E2C', boulderWidth: 1.4, mossCoverage: 'lush_draped', hasForestCluster: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ancient_oak_stump', 'glowing_forest_mushrooms', 'mossy_stepping_stones', 'forest_fern_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_granite', 'autumn_slate', 'twilight_basalt'], 'emerald_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderWidth = clamp(options.boulderWidth, 0.95, 1.55, 1.25);
    const mossCoverage = pick(options.mossCoverage, ['light_cap', 'lush_draped', 'overgrown_vines'], 'lush_draped');
    const hasForestCluster = options.hasForestCluster !== undefined ? Boolean(options.hasForestCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderWidth, mossCoverage, hasForestCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        emerald_granite: {
            stone: '#7B848E',
            stoneDark: '#57606B',
            earth: '#654935',
            moss: '#4D9B45',
            mossLight: '#7CC252',
            vine: '#4B5E32',
            cap: '#D85A4A',
            stem: '#F2E7D3',
            quartz: '#CBE8F6',
            glow: '#9EFF6B'
        },
        autumn_slate: {
            stone: '#747882',
            stoneDark: '#4E535D',
            earth: '#5F412C',
            moss: '#6A8F3A',
            mossLight: '#A8B844',
            vine: '#694A2E',
            cap: '#E07B39',
            stem: '#F4E8D4',
            quartz: '#F5DFC0',
            glow: '#FF9E2C'
        },
        twilight_basalt: {
            stone: '#525B6B',
            stoneDark: '#39404E',
            earth: '#433A46',
            moss: '#357D6A',
            mossLight: '#58B49B',
            vine: '#324B4A',
            cap: '#7B5CC2',
            stem: '#E4E2F2',
            quartz: '#9EE2F8',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wRatio = boulderWidth / 1.25;
    const L = strictLayout({
        S,
        wRatio,
        rockW: boulderWidth * S,
        rockH: 0.94 * S * (0.88 + 0.12 * wRatio),
        rockD: 1.08 * S * (0.9 + 0.1 * wRatio),
        moundRx: (boulderWidth * 0.72 + 0.16) * S,
        moundRz: (1.08 * 0.68 + 0.16) * S,
        moundH: 0.18 * S,
        crownTopY: 0.98 * S * (0.88 + 0.12 * wRatio),
        hasDrapes: mossCoverage !== 'light_cap' ? 1 : 0,
        hasVines: mossCoverage === 'overgrown_vines' ? 1 : 0,
        hasCluster: hasForestCluster ? 1 : 0
    });

    const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone',
        weathering: 'subtle',
        aoBottom: 0.54
    });
    const matStoneDark = makeMat('mat_boulder_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.91,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.48
    });
    const matEarth = makeMat('mat_boulder_earth', 'secondary_trim', {
        color: pal.earth,
        roughness: 0.92,
        metalness: 0.01,
        aoBottom: 0.46
    });
    const matMoss = makeMat('mat_moss_primary', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth',
        aoBottom: 0.56
    });
    const matMossLight = makeMat('mat_moss_highlight', 'cloth_accent', {
        color: pal.mossLight,
        roughness: 0.78,
        metalness: 0.02,
        aoBottom: 0.62
    });
    const matVine = makeMat('mat_vine_wood', 'wood_natural', {
        color: pal.vine,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'bark'
    });
    const matMushroomCap = makeMat('mat_mushroom_cap', 'organic_skin', {
        color: pal.cap,
        roughness: 0.34,
        metalness: 0.06,
        clearcoat: 0.35,
        clearcoatRoughness: 0.28
    });
    const matMushroomStem = makeMat('mat_mushroom_stem', 'secondary_trim', {
        color: pal.stem,
        roughness: 0.62,
        metalness: 0.02
    });
    const matQuartz = makeMat('mat_quartz_vein', 'glass_clear', {
        color: pal.quartz,
        roughness: 0.14,
        metalness: 0.22,
        hdrMetalness: 0.46
    });
    const matSporeGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256,
        baseColor: pal.moss,
        tipColor: pal.mossLight
    });
    const matFern = makeMat('mat_fern_leaf', 'primary_surface', {
        color: '#FFFFFF',
        map: fernTex,
        alphaTest: 0.35,
        roughness: 0.72,
        metalness: 0.02,
        side: THREE.DoubleSide,
        aoBottom: 0.48
    });

    const runeDecalMat = makeCanvasDecal('mat_boulder_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark,
            primaryColor: glowHex,
            accentColor: pal.mossLight,
            transparentBg: true
        });
    }, {
        width: 512,
        height: 512,
        roughness: 0.42,
        metalness: 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
        if (matByName.mat_boulder_stone_dark) matByName.mat_boulder_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_boulder_earth) matByName.mat_boulder_earth.color.set(p.earth);
        if (matByName.mat_moss_primary) matByName.mat_moss_primary.color.set(p.moss);
        if (matByName.mat_moss_highlight) matByName.mat_moss_highlight.color.set(p.mossLight);
        if (matByName.mat_vine_wood) matByName.mat_vine_wood.color.set(p.vine);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.cap);
        if (matByName.mat_mushroom_stem) matByName.mat_mushroom_stem.color.set(p.stem);
        if (matByName.mat_quartz_vein) matByName.mat_quartz_vein.color.set(p.quartz);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.18);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
        if (matByName.mat_boulder_rune_decal) {
            setDayEmissive(matByName.mat_boulder_rune_decal, g, 0.08);
            setNightEmissive(matByName.mat_boulder_rune_decal, g, 1.15);
        }
    });

    const coreRockGroup = makeGroup('boulder_core_group');
    animGroup.add(coreRockGroup);

    const earthGeo = makeSmoothBlob(1.0, {
        wSeg: 16,
        hSeg: 10,
        amp: 0.07,
        freq: 2.1,
        scaleX: L.moundRx,
        scaleY: L.moundH * 0.55,
        scaleZ: L.moundRz,
        seed: 101
    });
    const earthMound = markNamedPart(makeMesh('boulder_earth_mound', earthGeo, matEarth));
    earthMound.position.set(0, L.moundH * 0.52, 0);
    animGroup.add(earthMound);

    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.44 * L.rockH, 0.02 * L.rockD], rx: 0.48 * L.rockW, ry: 0.46 * L.rockH, rz: 0.46 * L.rockD },
        { op: 'add', pos: [-0.22 * L.rockW, 0.56 * L.rockH, -0.06 * L.rockD], rx: 0.34 * L.rockW, ry: 0.38 * L.rockH, rz: 0.34 * L.rockD },
        { op: 'add', pos: [0.24 * L.rockW, 0.36 * L.rockH, 0.08 * L.rockD], rx: 0.30 * L.rockW, ry: 0.30 * L.rockH, rz: 0.32 * L.rockD },
        { op: 'add', pos: [0.05 * L.rockW, 0.42 * L.rockH, -0.24 * L.rockD], rx: 0.32 * L.rockW, ry: 0.34 * L.rockH, rz: 0.28 * L.rockD },
        { op: 'sub', pos: [0.34 * L.rockW, 0.72 * L.rockH, 0.24 * L.rockD], r: 0.22 * S },
        { op: 'sub', pos: [-0.36 * L.rockW, 0.24 * L.rockH, 0.36 * L.rockD], r: 0.16 * S }
    ], { resolution: 24, blend: 0.14 * S, noiseAmp: 0.028 * S, noiseFreq: 2.4, creaseAO: 0.34, seed: 202 })), 0.14, 0.38);
    const heroRock = markNamedPart(makeMesh('boulder_hero_rock', heroRockGeo, matStone));
    heroRock.position.set(0, L.moundH * 0.34, 0);
    coreRockGroup.add(heroRock);

    const companionSpecs = [
        ['boulder_flank_stone_l', -0.44 * L.rockW, 0.19 * L.rockH, 0.22 * L.rockD, 0.26 * L.rockW, 0.22 * L.rockH, 0.24 * L.rockD, 0.12, -0.18, 11],
        ['boulder_flank_stone_r', 0.42 * L.rockW, 0.17 * L.rockH, -0.18 * L.rockD, 0.24 * L.rockW, 0.20 * L.rockH, 0.25 * L.rockD, -0.09, 0.24, 22],
        ['boulder_rear_buttress', -0.12 * L.rockW, 0.24 * L.rockH, -0.42 * L.rockD, 0.30 * L.rockW, 0.26 * L.rockH, 0.24 * L.rockD, 0.08, 0.15, 33]
    ];
    for (const [cName, cx, cy, cz, sx, sy, sz, rx, rz, cSeed] of companionSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0, {
            wSeg: 9,
            hSeg: 7,
            amp: 0.12,
            freq: 2.3,
            scaleX: sx,
            scaleY: sy,
            scaleZ: sz,
            seed: cSeed
        })), 0.12, 0.4);
        const cMesh = markNamedPart(makeMesh(cName, cGeo, matStoneDark));
        cMesh.position.set(cx, cy + L.moundH * 0.28, cz);
        cMesh.rotation.set(rx + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.5, rz + (rand() - 0.5) * 0.08);
        coreRockGroup.add(cMesh);
    }

    const crownSpecs = [
        ['moss_crown_main', -0.10 * L.rockW, 0.87 * L.rockH, -0.02 * L.rockD, 0.40 * L.rockW, 0.14 * L.rockH, 0.38 * L.rockD, matMoss, 41],
        ['moss_crown_shoulder_r', 0.22 * L.rockW, 0.64 * L.rockH, 0.08 * L.rockD, 0.26 * L.rockW, 0.11 * L.rockH, 0.27 * L.rockD, matMossLight, 42],
        ['moss_crown_rear', 0.04 * L.rockW, 0.74 * L.rockH, -0.22 * L.rockD, 0.28 * L.rockW, 0.12 * L.rockH, 0.24 * L.rockD, matMoss, 43],
        ['moss_base_tuft_l', -0.34 * L.rockW, 0.34 * L.rockH, 0.24 * L.rockD, 0.16 * L.rockW, 0.075 * L.rockH, 0.15 * L.rockD, matMossLight, 44],
        ['moss_base_tuft_r', 0.36 * L.rockW, 0.31 * L.rockH, -0.16 * L.rockD, 0.15 * L.rockW, 0.07 * L.rockH, 0.16 * L.rockD, matMoss, 45]
    ];
    for (const [mName, mx, my, mz, sx, sy, sz, mMat, mSeed] of crownSpecs) {
        const mGeo = makeSmoothBlob(1.0, {
            wSeg: 12,
            hSeg: 9,
            amp: 0.11,
            freq: 2.6,
            scaleX: sx,
            scaleY: sy,
            scaleZ: sz,
            seed: mSeed
        });
        const mMesh = markNamedPart(makeMesh(mName, mGeo, mMat));
        mMesh.position.set(mx, my + L.moundH * 0.22, mz);
        mMesh.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.12);
        animGroup.add(mMesh);
    }

    if (L.hasDrapes) {
        const drapeSpecs = [
            {
                name: 'moss_drape_front_l',
                pts: [
                    [-0.14 * L.rockW, 0.88 * L.rockH, 0.16 * L.rockD],
                    [-0.16 * L.rockW, 0.74 * L.rockH, 0.34 * L.rockD],
                    [-0.18 * L.rockW, 0.52 * L.rockH, 0.43 * L.rockD],
                    [-0.15 * L.rockW, 0.31 * L.rockH, 0.42 * L.rockD]
                ],
                radii: [0.095 * S, 0.105 * S, 0.088 * S, 0.052 * S],
                nHint: [0, 0, 1],
                mat: matMossLight
            },
            {
                name: 'moss_drape_front_r',
                pts: [
                    [0.14 * L.rockW, 0.72 * L.rockH, 0.20 * L.rockD],
                    [0.18 * L.rockW, 0.58 * L.rockH, 0.36 * L.rockD],
                    [0.17 * L.rockW, 0.39 * L.rockH, 0.41 * L.rockD],
                    [0.14 * L.rockW, 0.24 * L.rockH, 0.39 * L.rockD]
                ],
                radii: [0.085 * S, 0.092 * S, 0.076 * S, 0.048 * S],
                nHint: [0, 0, 1],
                mat: matMoss
            },
            {
                name: 'moss_drape_side_l',
                pts: [
                    [-0.26 * L.rockW, 0.84 * L.rockH, -0.04 * L.rockD],
                    [-0.43 * L.rockW, 0.68 * L.rockH, -0.02 * L.rockD],
                    [-0.47 * L.rockW, 0.47 * L.rockH, 0.03 * L.rockD],
                    [-0.44 * L.rockW, 0.28 * L.rockH, 0.08 * L.rockD]
                ],
                radii: [0.088 * S, 0.094 * S, 0.078 * S, 0.046 * S],
                nHint: [-1, 0, 0],
                mat: matMoss
            },
            {
                name: 'moss_drape_side_r',
                pts: [
                    [0.24 * L.rockW, 0.66 * L.rockH, -0.02 * L.rockD],
                    [0.40 * L.rockW, 0.52 * L.rockH, -0.04 * L.rockD],
                    [0.44 * L.rockW, 0.35 * L.rockH, -0.08 * L.rockD],
                    [0.40 * L.rockW, 0.22 * L.rockH, -0.10 * L.rockD]
                ],
                radii: [0.078 * S, 0.082 * S, 0.068 * S, 0.042 * S],
                nHint: [1, 0, 0],
                mat: matMossLight
            },
            {
                name: 'moss_drape_back',
                pts: [
                    [0.02 * L.rockW, 0.78 * L.rockH, -0.22 * L.rockD],
                    [0.05 * L.rockW, 0.62 * L.rockH, -0.39 * L.rockD],
                    [0.04 * L.rockW, 0.43 * L.rockH, -0.45 * L.rockD],
                    [0.00 * L.rockW, 0.26 * L.rockH, -0.43 * L.rockD]
                ],
                radii: [0.095 * S, 0.102 * S, 0.084 * S, 0.050 * S],
                nHint: [0, 0, -1],
                mat: matMoss
            }
        ];

        for (let di = 0; di < drapeSpecs.length; di++) {
            const d = drapeSpecs[di];
            const dPts = d.pts.map(([x, y, z]) => [x, y + L.moundH * 0.22, z]);
            const drapeGeo = makeTaperedTube(dPts, d.radii, 12, 8, {
                profile: 'd_trim',
                aspect: 0.52,
                normalHint: d.nHint,
                capEnds: true
            });
            const drapeMesh = markNamedPart(makeMesh(d.name, drapeGeo, d.mat));
            animGroup.add(drapeMesh);

            const tipPt = dPts[dPts.length - 1];
            const tipGeo = makeSmoothBlob(0.062 * S, {
                wSeg: 8,
                hSeg: 6,
                amp: 0.12,
                scaleX: 1.15,
                scaleY: 0.88,
                scaleZ: 1.05,
                seed: 60 + di
            });
            const tipMesh = makeMesh(`${d.name}_tip`, tipGeo, d.mat);
            tipMesh.position.set(tipPt[0], tipPt[1] - 0.015 * S, tipPt[2]);
            animGroup.add(tipMesh);
        }
    }

    if (L.hasVines) {
        const vinePaths = [
            [
                [-0.48 * L.rockW, L.moundH * 0.48, 0.34 * L.rockD],
                [-0.42 * L.rockW, 0.34 * L.rockH, 0.36 * L.rockD],
                [-0.31 * L.rockW, 0.56 * L.rockH, 0.34 * L.rockD],
                [-0.14 * L.rockW, 0.78 * L.rockH, 0.24 * L.rockD],
                [0.08 * L.rockW, 0.86 * L.rockH, 0.08 * L.rockD]
            ],
            [
                [0.48 * L.rockW, L.moundH * 0.48, 0.24 * L.rockD],
                [0.44 * L.rockW, 0.30 * L.rockH, 0.16 * L.rockD],
                [0.36 * L.rockW, 0.52 * L.rockH, 0.08 * L.rockD],
                [0.24 * L.rockW, 0.68 * L.rockH, -0.08 * L.rockD],
                [0.06 * L.rockW, 0.76 * L.rockH, -0.20 * L.rockD]
            ],
            [
                [-0.22 * L.rockW, L.moundH * 0.48, -0.48 * L.rockD],
                [-0.20 * L.rockW, 0.36 * L.rockH, -0.46 * L.rockD],
                [-0.14 * L.rockW, 0.62 * L.rockH, -0.34 * L.rockD],
                [-0.08 * L.rockW, 0.84 * L.rockH, -0.16 * L.rockD]
            ]
        ];
        const budGeo = makeSmoothBlob(0.042 * S, { wSeg: 7, hSeg: 6, amp: 0.1, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0, seed: 88 });
        for (let vi = 0; vi < vinePaths.length; vi++) {
            const vGeo = makeTaperedTube(vinePaths[vi], [0.028 * S, 0.024 * S, 0.020 * S, 0.015 * S, 0.011 * S].slice(0, vinePaths[vi].length), 14, 7, {
                profile: 'round',
                capEnds: true
            });
            const vMesh = markNamedPart(makeMesh(`creeping_vine_${vi + 1}`, vGeo, matVine));
            animGroup.add(vMesh);

            const midPt = vinePaths[vi][2];
            const bud = makeMesh(`vine_leaf_bud_${vi + 1}`, budGeo, matMossLight);
            bud.position.set(midPt[0], midPt[1] + 0.018 * S, midPt[2]);
            bud.rotation.y = vi * 1.1;
            animGroup.add(bud);
        }
        budGeo.dispose();
    }

    const rCrystal = 0.042 * S;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [rCrystal * 0.92, 0.02 * S],
        [rCrystal, 0.14 * S],
        [rCrystal * 0.76, 0.21 * S],
        [0, 0.27 * S]
    ], 6)), 0.18, 0.35);
    const crystalSpecs = [
        ['quartz_shard_1', 0.34 * L.rockW, 0.42 * L.rockH, 0.22 * L.rockD, 0.48, 0.35, -0.62, 1.05],
        ['quartz_shard_2', 0.38 * L.rockW, 0.38 * L.rockH, 0.16 * L.rockD, 0.32, 0.75, -0.82, 0.78],
        ['quartz_shard_3', -0.28 * L.rockW, 0.46 * L.rockH, -0.26 * L.rockD, -0.54, -0.45, 0.56, 0.92]
    ];
    for (const [qName, qx, qy, qz, rx, ry, rz, qScale] of crystalSpecs) {
        const qMesh = markNamedPart(makeMesh(qName, crystalGeo, matQuartz));
        qMesh.position.set(qx, qy + L.moundH * 0.2, qz);
        qMesh.rotation.set(rx, ry, rz);
        qMesh.scale.setScalar(qScale);
        animGroup.add(qMesh);
    }
    crystalGeo.dispose();

    const pebbleSpecs = [
        ['boulder_pebble_1', 0.20 * L.moundRx, 0.66 * L.moundRz, 0.095 * S, 0.055 * S, 0.08 * S, 71],
        ['boulder_pebble_2', -0.56 * L.moundRx, 0.48 * L.moundRz, 0.085 * S, 0.05 * S, 0.075 * S, 72],
        ['boulder_pebble_3', 0.58 * L.moundRx, -0.42 * L.moundRz, 0.10 * S, 0.06 * S, 0.085 * S, 73],
        ['boulder_pebble_4', -0.34 * L.moundRx, -0.64 * L.moundRz, 0.09 * S, 0.052 * S, 0.08 * S, 74]
    ];
    for (const [pName, px, pz, sx, sy, sz, pSeed] of pebbleSpecs) {
        const pGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed });
        const pMesh = makeMesh(pName, pGeo, matStone);
        pMesh.position.set(px, L.moundH * 0.46 + sy * 0.35, pz);
        pMesh.rotation.y = rand() * Math.PI;
        animGroup.add(pMesh);
    }

    if (L.hasCluster) {
        const mushSpecs = [
            { name: 'mushroom_hero', x: 0.44 * L.rockW, z: 0.34 * L.rockD, h: 0.24 * S, rCap: 0.115 * S, leanX: 0.03 * S, leanZ: 0.02 * S, hasSpores: true },
            { name: 'mushroom_mid', x: 0.55 * L.rockW, z: 0.24 * L.rockD, h: 0.17 * S, rCap: 0.082 * S, leanX: 0.025 * S, leanZ: -0.015 * S, hasSpores: true },
            { name: 'mushroom_small', x: 0.36 * L.rockW, z: 0.44 * L.rockD, h: 0.12 * S, rCap: 0.060 * S, leanX: -0.015 * S, leanZ: 0.02 * S, hasSpores: false }
        ];
        const sporeGeo = makeSmoothBlob(0.015 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.1, scaleY: 0.7, scaleZ: 1.1, seed: 91 });

        for (const m of mushSpecs) {
            const baseY = L.moundH * 0.42;
            const stemPts = [
                [m.x, baseY - 0.03 * S, m.z],
                [m.x + m.leanX * 0.5, baseY + m.h * 0.52, m.z + m.leanZ * 0.5],
                [m.x + m.leanX, baseY + m.h, m.z + m.leanZ]
            ];
            const stemGeo = makeTaperedTube(stemPts, [m.rCap * 0.32, m.rCap * 0.24, m.rCap * 0.20], 8, 8, { capEnds: true });
            const stemMesh = makeMesh(`${m.name}_stem`, stemGeo, matMushroomStem);
            animGroup.add(stemMesh);

            const capGeo = makeLatheProfile([
                [0, -0.015 * S],
                [m.rCap * 0.82, -0.012 * S],
                [m.rCap, 0.015 * S],
                [m.rCap * 0.88, m.rCap * 0.48],
                [m.rCap * 0.46, m.rCap * 0.74],
                [0, m.rCap * 0.82]
            ], 12);
            const capMesh = markNamedPart(makeMesh(`${m.name}_cap`, capGeo, matMushroomCap));
            capMesh.position.set(m.x + m.leanX, baseY + m.h - 0.012 * S, m.z + m.leanZ);
            capMesh.rotation.set(m.leanZ * 1.4, 0, -m.leanX * 1.4);
            animGroup.add(capMesh);

            if (m.hasSpores) {
                for (const [si, sx, sy, sz] of [
                    [1, m.rCap * 0.42, m.rCap * 0.52, m.rCap * 0.36],
                    [2, -m.rCap * 0.38, m.rCap * 0.48, m.rCap * 0.32],
                    [3, 0.0, m.rCap * 0.58, -m.rCap * 0.40]
                ]) {
                    const spot = makeMesh(`${m.name}_spore_${si}`, sporeGeo, matSporeGlow, false);
                    spot.position.set(sx, sy, sz);
                    capMesh.add(spot);
                }
            }
        }
        sporeGeo.dispose();

        const runeSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.36 * S, 0.10 * S, 0.028 * S, 2, 2.4, 0.86), 0.14, 0.4);
        const runeSlab = markNamedPart(makeMesh('boulder_rune_stone', runeSlabGeo, matStoneDark));
        runeSlab.position.set(-0.34 * L.rockW, L.moundH * 0.45 + 0.15 * S, 0.44 * L.rockD);
        runeSlab.rotation.set(-0.08, -0.26, 0.06);
        animGroup.add(runeSlab);

        mountSurfaceDecal('boulder_rune_sigil', runeSlab, runeDecalMat, [0.19 * S, 0.22 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: runeSlab
        });

        const fernSpecs = [
            ['forest_fern_front_r', 0.24 * L.rockW, 0.48 * L.rockD, 0.24 * S, 0.26 * S, 0.35],
            ['forest_fern_side_l', -0.54 * L.rockW, -0.06 * L.rockD, 0.22 * S, 0.24 * S, 1.85],
            ['forest_fern_back', 0.26 * L.rockW, -0.46 * L.rockD, 0.24 * S, 0.25 * S, 3.6]
        ];
        for (const [fName, fx, fz, fw, fh, fyRot] of fernSpecs) {
            const fern = markNamedPart(makeGroundFoliageClump(fName, matFern, {
                blades: 5,
                width: fw,
                height: fh,
                tiltDeg: 32
            }));
            fern.position.set(fx, L.moundH * 0.44, fz);
            fern.rotation.y = fyRot;
            animGroup.add(fern);
        }
    }

    addSocket('front_entry', animGroup, [0, L.moundH * 0.5, L.moundRz + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [-0.08 * L.rockW, L.crownTopY + L.moundH * 0.18, -0.02 * L.rockD], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider(coreRockGroup, { name: 'col_boulder_core', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(earthMound, { name: 'col_boulder_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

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