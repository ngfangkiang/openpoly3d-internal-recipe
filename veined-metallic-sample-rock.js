// Asset: veined_metallic_sample_rock | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Sculpted chiseled basalt/slate mineral specimen with 3D metallic veins, crystalline ore nuggets, and optional field survey tag.

export const meta = {
    id: 'veined_metallic_sample_rock',
    name: 'Veined Metallic Sample Rock',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['geology_scatter', 'mineral_node', 'equippable_sockets'],
    sceneTags: ['rock', 'ore', 'mineral', 'sample', 'metallic', 'veined', 'geology', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_gold', options: ['basalt_gold', 'slate_copper', 'obsidian_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.48, max: 0.98, step: 0.05 },
        veinRichness: { type: 'select', group: 'structure', default: 'abundant', options: ['sparse', 'abundant', 'rich_nuggets'] },
        hasSampleTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Basalt Gold Specimen',
            values: { colorway: 'basalt_gold', accentColor: '', rockHeight: 0.72, veinRichness: 'abundant', hasSampleTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Small Copper Cobble',
            values: { colorway: 'slate_copper', accentColor: '', rockHeight: 0.48, veinRichness: 'sparse', hasSampleTag: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Grand Motherlode Sample',
            values: { colorway: 'basalt_gold', accentColor: '', rockHeight: 0.98, veinRichness: 'rich_nuggets', hasSampleTag: true, nightMode: false, scale: 1.3 }
        },
        night_or_state: {
            label: 'Luminescent Cobalt Ore',
            values: { colorway: 'obsidian_cobalt', accentColor: '#00E5FF', rockHeight: 0.78, veinRichness: 'rich_nuggets', hasSampleTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Copper Outcrop',
            values: { colorway: 'slate_copper', accentColor: '#FF9E2C', rockHeight: 0.62, veinRichness: 'abundant', hasSampleTag: false, nightMode: false, scale: 1.15 }
        }
    },
    relatedAssets: ['geology_field_sample_case', 'quartz_crystal_outcrop', 'portable_ore_assay_scanner', 'layered_sedimentary_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeImplicitBlob, makeSmoothBlob, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_gold', 'slate_copper', 'obsidian_cobalt'], 'basalt_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.48, 0.98, 0.72);
    const veinRichness = pick(options.veinRichness, ['sparse', 'abundant', 'rich_nuggets'], 'abundant');
    const hasSampleTag = options.hasSampleTag !== undefined ? Boolean(options.hasSampleTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, veinRichness, hasSampleTag, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        basalt_gold: {
            host: '#3D434D',
            fracture: '#565F6D',
            soil: '#4B443E',
            vein: '#D9A74A',
            nugget: '#EAC260',
            glow: '#FFAE38',
            tagCode: 'AU-04M'
        },
        slate_copper: {
            host: '#495463',
            fracture: '#647182',
            soil: '#544B44',
            vein: '#CC7447',
            nugget: '#E08A5B',
            glow: '#FF7E3B',
            tagCode: 'CU-19S'
        },
        obsidian_cobalt: {
            host: '#2E323C',
            fracture: '#454B5C',
            soil: '#3B3944',
            vein: '#6C9ED6',
            nugget: '#9AC0EA',
            glow: '#00E5FF',
            tagCode: 'CO-72X'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rockH: rockHeight * S,
        rockW: 0.78 * S,
        rockD: 0.68 * S,
        moundH: 0.11 * S,
        moundW: 0.96 * S,
        moundD: 0.86 * S,
        rockCenterY: (0.06 + rockHeight * 0.44) * S,
        rVeinMain: 0.024 * S,
        rVeinSub: 0.016 * S,
        rTrace: 0.009 * S,
        rNugget: 0.048 * S,
        rStake: 0.014 * S,
        stakeX: -0.40 * S,
        stakeZ: 0.30 * S,
        stakeTopY: 0.31 * S,
        plaqueW: 0.22 * S,
        plaqueH: 0.12 * S,
        plaqueD: 0.022 * S,
        rCorePlug: 0.036 * S
    });

    const matHost = makeMat('mat_rock_host', 'stone_mineral', {
        color: pal.host,
        roughness: 0.90,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.54,
        aoTop: 1.03
    });
    const matFracture = makeMat('mat_rock_fracture', 'stone_mineral', {
        color: pal.fracture,
        roughness: 0.78,
        metalness: 0.08,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.62,
        aoTop: 1.05
    });
    const matSoil = makeMat('mat_rock_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.92,
        metalness: 0.01,
        microKind: 'stone',
        aoBottom: 0.48,
        aoTop: 0.96
    });
    const matVein = makeMat('mat_vein_metal', 'metal_hardware', {
        color: pal.vein,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        aoBottom: 0.72,
        aoTop: 1.06
    });
    const matNugget = makeMat('mat_nugget_polished', 'metal_hardware', {
        color: pal.nugget,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoBottom: 0.78,
        aoTop: 1.08
    });
    const matTrace = makeMat('mat_vein_trace', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.22,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matSteel = makeMat('mat_tag_steel', 'metal_hardware', {
        color: '#9BA6B4',
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_tag_brass', 'secondary_trim', {
        color: '#C99A44',
        roughness: 0.30,
        metalness: 0.52,
        hdrMetalness: 0.84
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rock_host) matByName.mat_rock_host.color.set(p.host);
        if (matByName.mat_rock_fracture) matByName.mat_rock_fracture.color.set(p.fracture);
        if (matByName.mat_rock_soil) matByName.mat_rock_soil.color.set(p.soil);
        if (matByName.mat_vein_metal) matByName.mat_vein_metal.color.set(p.vein);
        if (matByName.mat_nugget_polished) matByName.mat_nugget_polished.color.set(p.nugget);
        if (matByName.mat_vein_trace) {
            matByName.mat_vein_trace.color.set(g);
            setDayEmissive(matByName.mat_vein_trace, g, 0.14);
            setNightEmissive(matByName.mat_vein_trace, g, 1.35);
        }
    });

    // Primary Grounded Scree & Gravel Bed
    const moundGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(0.46 * S, {
            wSeg: lodSeg(12, 8),
            hSeg: lodSeg(8, 6),
            amp: 0.08,
            freq: 2.4,
            scaleX: L.moundW / (0.92 * S),
            scaleY: L.moundH / (0.86 * S),
            scaleZ: L.moundD / (0.92 * S),
            seed: 11
        })),
        0.08,
        0.26
    );
    const moundMesh = markNamedPart(makeMesh('sample_scree_mound', moundGeo, matSoil));
    moundMesh.position.set(0, L.moundH * 0.46, 0);
    animGroup.add(moundMesh);

    // Hero Chiseled Host Boulder (Implicit Blob -> Faceted -> Convex Edge Highlight)
    const hRatio = L.rockH / (0.72 * S);
    const heroRawGeo = makeImplicitBlob([
        { op: 'add', pos: [0.0, 0.02 * S, 0.0], rx: 0.34 * S, ry: 0.31 * S * hRatio, rz: 0.30 * S },
        { op: 'add', pos: [-0.14 * S, -0.07 * S * hRatio, 0.08 * S], rx: 0.24 * S, ry: 0.22 * S * hRatio, rz: 0.22 * S },
        { op: 'add', pos: [0.16 * S, -0.06 * S * hRatio, -0.06 * S], rx: 0.25 * S, ry: 0.23 * S * hRatio, rz: 0.22 * S },
        { op: 'add', pos: [0.04 * S, 0.17 * S * hRatio, -0.03 * S], rx: 0.21 * S, ry: 0.19 * S * hRatio, rz: 0.19 * S },
        { op: 'add', pos: [-0.08 * S, 0.10 * S * hRatio, -0.14 * S], rx: 0.20 * S, ry: 0.18 * S * hRatio, rz: 0.18 * S },
        { op: 'sub', pos: [0.24 * S, 0.16 * S * hRatio, 0.20 * S], r: 0.14 * S },
        { op: 'sub', pos: [-0.25 * S, 0.19 * S * hRatio, -0.18 * S], r: 0.13 * S }
    ], {
        resolution: lodSeg(18, 13),
        blend: 0.11 * S,
        noiseAmp: 0.028 * S,
        noiseFreq: 2.9,
        creaseAO: 0.16,
        seed: 23
    });
    const heroBoulderGeo = bakeConvexEdgeHighlight(makeFaceted(heroRawGeo), 0.14, 0.22);
    const heroBoulder = markNamedPart(makeMesh('sample_rock_hero', heroBoulderGeo, matHost));
    heroBoulder.position.set(0, L.rockCenterY, 0);
    animGroup.add(heroBoulder);

    // Secondary Cleavage Shoulder (Rear-Left Asymmetric Massing)
    const shoulderGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(0.22 * S, {
            wSeg: lodSeg(9, 7),
            hSeg: lodSeg(7, 5),
            amp: 0.12,
            freq: 2.6,
            scaleX: 1.18,
            scaleY: 0.88 * hRatio,
            scaleZ: 0.96,
            seed: 37
        })),
        0.13,
        0.24
    );
    const shoulderMesh = markNamedPart(makeMesh('rock_cleavage_shoulder', shoulderGeo, matFracture));
    shoulderMesh.position.set(-0.22 * S, L.rockCenterY - 0.08 * S * hRatio, -0.14 * S);
    shoulderMesh.rotation.set(0.14, 0.42, 0.18);
    animGroup.add(shoulderMesh);

    // Secondary Front-Right Fracture Ledge
    const ledgeGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(0.19 * S, {
            wSeg: lodSeg(9, 7),
            hSeg: lodSeg(7, 5),
            amp: 0.14,
            freq: 3.1,
            scaleX: 1.15,
            scaleY: 0.72 * hRatio,
            scaleZ: 1.05,
            seed: 51
        })),
        0.14,
        0.24
    );
    const ledgeMesh = markNamedPart(makeMesh('rock_fracture_ledge', ledgeGeo, matFracture));
    ledgeMesh.position.set(0.21 * S, L.moundH + 0.13 * S * hRatio, 0.15 * S);
    ledgeMesh.rotation.set(-0.12, -0.35, -0.14);
    animGroup.add(ledgeMesh);

    // Grounded Scree Rubble Stones (360-degree Perimeter)
    const screeSpecs = [
        [0.34, 0.05, 0.24, 0.078, 1.25, 0.62, 0.95, 0.2, 0.7],
        [-0.30, 0.05, -0.26, 0.085, 1.18, 0.68, 1.08, -0.15, 1.4],
        [0.14, 0.045, -0.32, 0.072, 1.3, 0.58, 0.88, 0.18, 2.2],
        [-0.12, 0.045, 0.34, 0.068, 1.15, 0.55, 0.92, -0.1, 0.5],
        [0.39, 0.04, -0.08, 0.064, 1.1, 0.6, 1.05, 0.12, 1.9]
    ];
    for (let i = 0; i < screeSpecs.length; i++) {
        const [sx, sy, sz, rStone, scX, scY, scZ, rx, ry] = screeSpecs[i];
        const chipGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(rStone * S, {
                wSeg: 7,
                hSeg: 5,
                amp: 0.16,
                scaleX: scX,
                scaleY: scY,
                scaleZ: scZ,
                seed: 60 + i * 7
            })),
            0.10,
            0.25
        );
        const chip = makeMesh(`scree_chip_${i + 1}`, chipGeo, i % 2 === 0 ? matHost : matFracture);
        chip.position.set(sx * S, sy * S, sz * S);
        chip.rotation.set(rx + (rand() - 0.5) * 0.12, ry + (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.14);
        animGroup.add(chip);
    }

    // 3D Sculpted Metallic Veins (Hugging Front, Crown, Flanks, and Rear)
    const yBase = L.moundH + 0.04 * S;
    const yMid = L.rockCenterY;
    const yTop = L.rockCenterY + 0.28 * S * hRatio;

    const primaryVeinDefs = [
        {
            name: 'vein_primary_front',
            pts: [
                [-0.24 * S, yBase + 0.04 * S, 0.22 * S],
                [-0.10 * S, yMid - 0.04 * S, 0.28 * S],
                [0.05 * S, yMid + 0.09 * S, 0.25 * S],
                [0.10 * S, yTop - 0.02 * S, 0.11 * S],
                [0.06 * S, yTop + 0.03 * S, -0.05 * S],
                [0.16 * S, yMid + 0.08 * S, -0.22 * S]
            ],
            radii: [L.rVeinMain * 0.65, L.rVeinMain * 1.15, L.rVeinMain * 1.25, L.rVeinMain * 1.05, L.rVeinMain * 0.9, L.rVeinMain * 0.55]
        },
        {
            name: 'vein_branch_right',
            pts: [
                [0.04 * S, yMid + 0.06 * S, 0.24 * S],
                [0.20 * S, yMid - 0.01 * S, 0.21 * S],
                [0.31 * S, yMid - 0.08 * S, 0.09 * S],
                [0.28 * S, yBase + 0.09 * S, -0.08 * S]
            ],
            radii: [L.rVeinSub * 0.9, L.rVeinMain * 1.05, L.rVeinSub * 1.0, L.rVeinSub * 0.6]
        },
        {
            name: 'vein_rear_crest',
            pts: [
                [-0.29 * S, yMid - 0.06 * S, -0.11 * S],
                [-0.18 * S, yMid + 0.11 * S, -0.23 * S],
                [-0.03 * S, yTop - 0.01 * S, -0.18 * S],
                [0.12 * S, yMid + 0.12 * S, -0.21 * S],
                [0.24 * S, yMid - 0.05 * S, -0.18 * S]
            ],
            radii: [L.rVeinSub * 0.65, L.rVeinMain * 0.95, L.rVeinMain * 1.1, L.rVeinSub * 1.0, L.rVeinSub * 0.6]
        }
    ];

    for (const v of primaryVeinDefs) {
        const vGeo = bakeConvexEdgeHighlight(
            makeTaperedTube(v.pts, v.radii, lodSeg(14, 10), lodSeg(7, 6), {
                profile: 'd_trim',
                ridge: 0.28,
                capEnds: true
            }),
            0.12,
            0.25
        );
        const vMesh = markNamedPart(makeMesh(v.name, vGeo, matVein));
        animGroup.add(vMesh);
    }

    if (veinRichness !== 'sparse') {
        const secondaryVeinDefs = [
            {
                name: 'vein_sub_left',
                pts: [
                    [-0.12 * S, yMid - 0.02 * S, 0.26 * S],
                    [-0.27 * S, yMid + 0.02 * S, 0.15 * S],
                    [-0.31 * S, yMid + 0.05 * S, -0.02 * S],
                    [-0.24 * S, yBase + 0.11 * S, -0.16 * S]
                ],
                radii: [L.rVeinSub * 0.85, L.rVeinSub * 1.05, L.rVeinSub * 0.9, L.rVeinSub * 0.55]
            },
            {
                name: 'vein_sub_crown',
                pts: [
                    [-0.14 * S, yTop - 0.06 * S, 0.06 * S],
                    [-0.04 * S, yTop + 0.03 * S, 0.02 * S],
                    [0.08 * S, yTop + 0.02 * S, -0.04 * S]
                ],
                radii: [L.rVeinSub * 0.65, L.rVeinSub * 1.0, L.rVeinSub * 0.7]
            },
            {
                name: 'vein_sub_ledge',
                pts: [
                    [0.14 * S, yBase + 0.05 * S, 0.24 * S],
                    [0.24 * S, yBase + 0.13 * S, 0.22 * S],
                    [0.31 * S, yBase + 0.10 * S, 0.12 * S]
                ],
                radii: [L.rVeinSub * 0.6, L.rVeinSub * 0.95, L.rVeinSub * 0.6]
            }
        ];
        for (const v of secondaryVeinDefs) {
            const vGeo = bakeConvexEdgeHighlight(
                makeTaperedTube(v.pts, v.radii, lodSeg(11, 8), 6, {
                    profile: 'd_trim',
                    ridge: 0.24,
                    capEnds: true
                }),
                0.10,
                0.26
            );
            animGroup.add(makeMesh(v.name, vGeo, matVein));
        }
    }

    // Localized Luminescent Trace Fissures (<= 10% Accent Area)
    const traceDefs = [
        [
            [-0.08 * S, yMid - 0.02 * S, 0.29 * S],
            [0.05 * S, yMid + 0.10 * S, 0.26 * S],
            [0.10 * S, yTop - 0.01 * S, 0.12 * S]
        ],
        [
            [-0.16 * S, yMid + 0.12 * S, -0.24 * S],
            [-0.02 * S, yTop, -0.19 * S],
            [0.11 * S, yMid + 0.13 * S, -0.22 * S]
        ]
    ];
    for (let ti = 0; ti < traceDefs.length; ti++) {
        const tGeo = makeTaperedTube(traceDefs[ti], [L.rTrace * 0.7, L.rTrace * 1.1, L.rTrace * 0.7], 9, 6, {
            profile: 'round',
            capEnds: true
        });
        animGroup.add(makeMesh(`vein_trace_seam_${ti + 1}`, tGeo, matTrace, false));
    }

    // Exposed Crystalline Metallic Ore Nuggets (Embedded Along Vein Junctions)
    const allNuggets = [
        [0.06, yMid + 0.08 * S, 0.25, 1.05, 0.3, 0.4, 0.2],
        [-0.09, yMid - 0.03 * S, 0.27, 0.88, -0.2, 0.8, 0.3],
        [-0.02, yTop + 0.01 * S, -0.15, 0.95, 0.4, -0.5, 0.15],
        [0.24, yMid - 0.03 * S, 0.16, 0.86, -0.35, 0.6, -0.25],
        [-0.24, yMid + 0.04 * S, 0.12, 0.82, 0.25, -0.7, 0.3],
        [0.14, yMid + 0.09 * S, -0.21, 0.90, -0.25, 0.35, -0.2],
        [0.08, yTop + 0.03 * S, 0.06, 0.92, 0.18, 0.9, -0.15],
        [-0.21, yMid + 0.09 * S, -0.19, 0.78, 0.3, 0.2, 0.4],
        [0.29, yBase + 0.12 * S, 0.02, 0.80, -0.2, 1.1, 0.2],
        [-0.17, yBase + 0.12 * S, 0.21, 0.74, 0.22, -0.4, -0.3]
    ];
    const nuggetCount = veinRichness === 'sparse' ? 3 : (veinRichness === 'abundant' ? 6 : 10);
    const nuggetCubeGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeRoundedBox(L.rNugget * 1.55, L.rNugget * 1.35, L.rNugget * 1.45, 0.008 * S, 1, 2.2)),
        0.16,
        0.22
    );
    const nuggetPrismGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeLatheProfile([
            [0, -L.rNugget * 0.75],
            [L.rNugget * 0.72, -L.rNugget * 0.55],
            [L.rNugget * 0.84, L.rNugget * 0.25],
            [L.rNugget * 0.48, L.rNugget * 0.78],
            [0, L.rNugget * 1.05]
        ], 6)),
        0.16,
        0.22
    );
    for (let ni = 0; ni < nuggetCount; ni++) {
        const [nx, ny, nz, sc, rx, ry, rz] = allNuggets[ni];
        const nMesh = makeMesh(`metallic_nugget_${ni + 1}`, ni % 2 === 0 ? nuggetCubeGeo : nuggetPrismGeo, matNugget);
        nMesh.position.set(nx * S, ny, nz * S);
        nMesh.rotation.set(rx, ry, rz);
        nMesh.scale.setScalar(sc);
        animGroup.add(nMesh);
    }
    nuggetCubeGeo.dispose();
    nuggetPrismGeo.dispose();

    // Optional Field Geology Sample Hardware (Core-Drill Plug + Survey Stake & Specimen Plaque)
    if (hasSampleTag) {
        // Geological Core-Sample Extraction Collar (Upper-Right Front Facet)
        const collarGeo = makeLatheProfile([
            [0, -0.025 * S],
            [L.rCorePlug, -0.025 * S],
            [L.rCorePlug * 1.08, 0.012 * S],
            [L.rCorePlug * 0.86, 0.024 * S],
            [0, 0.024 * S]
        ], lodSeg(14, 10));
        const collarMesh = markNamedPart(makeMesh('sample_core_collar', collarGeo, matBrass));
        collarMesh.position.set(0.18 * S, L.rockCenterY + 0.14 * S * hRatio, 0.17 * S);
        collarMesh.rotation.set(0.72, 0.48, -0.35);
        animGroup.add(collarMesh);

        const coreRecessGeo = makeLatheProfile([
            [0, 0],
            [L.rCorePlug * 0.62, 0],
            [L.rCorePlug * 0.62, 0.016 * S],
            [0, 0.016 * S]
        ], lodSeg(12, 8));
        const coreRecess = makeMesh('sample_core_plug', coreRecessGeo, matSteel);
        coreRecess.position.set(0.18 * S, L.rockCenterY + 0.14 * S * hRatio, 0.17 * S);
        coreRecess.rotation.set(0.72, 0.48, -0.35);
        coreRecess.translateY(0.014 * S);
        animGroup.add(coreRecess);

        // Field Survey Stake Driven Into Front-Left Scree Bed
        makeStrutBetween(
            'sample_survey_stake',
            [L.stakeX, 0.02 * S, L.stakeZ],
            [L.stakeX, L.stakeTopY, L.stakeZ],
            L.rStake,
            matSteel,
            { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        );

        const stakeFootGeo = makeLatheProfile([
            [0, 0],
            [L.rStake * 2.4, 0],
            [L.rStake * 2.0, 0.028 * S],
            [L.rStake * 1.2, 0.042 * S],
            [0, 0.042 * S]
        ], 10);
        const stakeFoot = makeMesh('sample_stake_collar', stakeFootGeo, matBrass);
        stakeFoot.position.set(L.stakeX, L.moundH * 0.56, L.stakeZ);
        animGroup.add(stakeFoot);

        // Tilted Brass Specimen Plaque Mounted on Stake Top
        const plaqueGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.008 * S, 2, 2.4),
            0.10,
            0.24
        );
        const plaqueMesh = markNamedPart(makeMesh('sample_specimen_plaque', plaqueGeo, matBrass));
        plaqueMesh.position.set(L.stakeX, L.stakeTopY + 0.02 * S, L.stakeZ + 0.018 * S);
        plaqueMesh.rotation.set(-0.34, 0.24, 0);
        animGroup.add(plaqueMesh);

        const rivetGeo = makeLatheProfile([
            [0, 0],
            [0.008 * S, 0],
            [0.008 * S, 0.006 * S],
            [0.005 * S, 0.010 * S],
            [0, 0.010 * S]
        ], 8);
        for (const sgn of [-1, 1]) {
            const riv = makeMesh(`plaque_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sgn * (L.plaqueW * 0.41), 0, L.plaqueD * 0.45);
            riv.rotation.x = Math.PI * 0.5;
            plaqueMesh.add(riv);
        }
        rivetGeo.dispose();

        // 512x256px Crisp Geology Specimen Label Decal
        const plaqueDecalMat = makeCanvasDecal('mat_sample_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E232B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.vein;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);

            ctx2d.fillStyle = pal.vein;
            ctx2d.fillRect(28, 30, 118, 38);
            ctx2d.fillStyle = '#181C22';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('SAMPLE', 38, 58, 100);

            ctx2d.fillStyle = '#F2F5F8';
            ctx2d.font = 'bold 54px monospace';
            ctx2d.fillText(pal.tagCode, 30, 146, w - 60);

            ctx2d.fillStyle = '#9FB0C4';
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('METALLIC VEIN ORE', 30, 194, w - 60);

            for (let k = 0; k < 10; k++) {
                ctx2d.fillStyle = k % 2 === 0 ? '#E8EEF4' : pal.vein;
                ctx2d.fillRect(30 + k * 44, 214, 34, 14);
            }
        }, { width: 512, height: 256, roughness: 0.34, metalness: 0.14, transparent: false });

        animGroup.updateMatrixWorld(true);
        mountSurfaceDecal('sample_plaque_label', plaqueMesh, plaqueDecalMat, [L.plaqueW * 0.80, L.plaqueH * 0.78], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });

        // Lower-Right Brass Caliper Reference Clip
        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.036 * S, 0.055 * S, 0.008 * S, 2, 2.4), 0.10, 0.25);
        const clipMesh = makeMesh('sample_caliper_clip', clipGeo, matSteel);
        clipMesh.position.set(0.31 * S, L.moundH + 0.15 * S * hRatio, 0.21 * S);
        clipMesh.rotation.set(0.15, -0.45, -0.22);
        animGroup.add(clipMesh);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.rockCenterY + 0.30 * S * hRatio, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status'],
        provides: 'pickup'
    });
    addSocket('front_entry', animGroup, [0, L.moundH * 0.5, L.moundD * 0.52], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_impact']
    });
    addAutoCollider(heroBoulder, { name: 'col_sample_rock_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(moundMesh, { name: 'col_sample_scree_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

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