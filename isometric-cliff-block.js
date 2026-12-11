// Asset: isometric_cliff_block | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2m x 2m grid-locked vinyl diorama isometric cliff block with layered strata, turf lip, and top focal props.

export const meta = {
    id: 'isometric_cliff_block',
    name: 'Isometric Cliff Block',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_terrain', 'walkable_plateau', 'night_beacon'],
    sceneTags: ['isometric', 'cliff', 'terrain', 'block', 'modular', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_highland', options: ['emerald_highland', 'red_canyon', 'frost_fjord', 'volcanic_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.0, max: 2.2, step: 0.2 },
        topFeature: { type: 'select', group: 'structure', default: 'shrine_lantern', options: ['shrine_lantern', 'crystal_outcrop', 'bare_meadow'] },
        hasCliffVinesAndLedges: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Emerald Highland Cliff',
            values: { colorway: 'emerald_highland', accentColor: '', cliffHeight: 1.6, topFeature: 'shrine_lantern', hasCliffVinesAndLedges: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Meadow Step',
            values: { colorway: 'emerald_highland', accentColor: '', cliffHeight: 1.0, topFeature: 'bare_meadow', hasCliffVinesAndLedges: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Canyon Crystal Bluff',
            values: { colorway: 'red_canyon', accentColor: '', cliffHeight: 2.2, topFeature: 'crystal_outcrop', hasCliffVinesAndLedges: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Frost Lantern Cliff',
            values: { colorway: 'frost_fjord', accentColor: '#00E5FF', cliffHeight: 1.8, topFeature: 'shrine_lantern', hasCliffVinesAndLedges: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Volcanic Basalt Spire Block',
            values: { colorway: 'volcanic_basalt', accentColor: '#FF9E2C', cliffHeight: 2.0, topFeature: 'crystal_outcrop', hasCliffVinesAndLedges: false, nightMode: false }
        }
    },
    relatedAssets: [
        'isometric_waterfall_cliff',
        'isometric_stone_stairs_block',
        'isometric_grass_meadow_tile',
        'isometric_bridge_ravine_block'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeFlaredRoof, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_highland', 'red_canyon', 'frost_fjord', 'volcanic_basalt'], 'emerald_highland');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 1.0, 2.2, 1.6);
    const topFeature = pick(options.topFeature, ['shrine_lantern', 'crystal_outcrop', 'bare_meadow'], 'shrine_lantern');
    const hasCliffVinesAndLedges = options.hasCliffVinesAndLedges !== undefined ? Boolean(options.hasCliffVinesAndLedges) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cliffHeight, topFeature, hasCliffVinesAndLedges, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        emerald_highland: {
            bedrock: '#565E6B', cliff: '#7A828E', soil: '#8C6242', turf: '#56A846',
            foliage: '#3D8C40', wood: '#8E5E36', iron: '#3A414A', glow: '#FF9E2C',
            foliageTip: '#8ED462'
        },
        red_canyon: {
            bedrock: '#6E3B2B', cliff: '#B35D3E', soil: '#964B32', turf: '#D49E5A',
            foliage: '#6F8F46', wood: '#7A4F2E', iron: '#443B38', glow: '#FFB74D',
            foliageTip: '#A3BC68'
        },
        frost_fjord: {
            bedrock: '#4A586B', cliff: '#6E7F94', soil: '#6B7482', turf: '#E6F1FA',
            foliage: '#467A72', wood: '#6A5240', iron: '#34404E', glow: '#00E5FF',
            foliageTip: '#8CE0D4'
        },
        volcanic_basalt: {
            bedrock: '#2D3038', cliff: '#454A54', soil: '#3C3536', turf: '#5E595C',
            foliage: '#4B574A', wood: '#573F32', iron: '#2A2D33', glow: '#FF6B2C',
            foliageTip: '#7E8A6E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_highland;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        cliffH: cliffHeight,
        bedrockH: cliffHeight * 0.28,
        turfH: 0.20,
        soilH: 0.14,
        strataH: cliffHeight - cliffHeight * 0.28 - 0.20 - 0.14,
        turfTopY: cliffHeight,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.55, 2.4)
    });

    const matBedrock = makeMat('mat_cliff_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.cliffH], weathering: roleProfile.weatheringPreset
    });
    const matCliff = makeMat('mat_cliff_stone', 'stone_mineral', {
        color: pal.cliff, roughness: 0.86, metalness: 0.03, aoYRange: [0, L.cliffH], weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_cliff_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.01, aoYRange: [0, L.cliffH]
    });
    const matTurf = makeMat('mat_cliff_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.80, metalness: 0.02, aoYRange: [L.cliffH - 0.36, L.cliffH + 0.04]
    });
    const matFoliage = makeMat('mat_cliff_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.76, metalness: 0.02
    });
    const matWood = makeMat('mat_cliff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'bark'
    });
    const matIron = makeMat('mat_cliff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matEmissive = makeMat('mat_cliff_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 41, baseColor: pal.foliage, tipColor: pal.foliageTip
    });
    const matGrassCard = makeMat('mat_cliff_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.52
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_highland;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cliff_bedrock) matByName.mat_cliff_bedrock.color.set(p.bedrock);
        if (matByName.mat_cliff_stone) matByName.mat_cliff_stone.color.set(p.cliff);
        if (matByName.mat_cliff_soil) matByName.mat_cliff_soil.color.set(p.soil);
        if (matByName.mat_cliff_turf) matByName.mat_cliff_turf.color.set(p.turf);
        if (matByName.mat_cliff_foliage) matByName.mat_cliff_foliage.color.set(p.foliage);
        if (matByName.mat_cliff_wood) matByName.mat_cliff_wood.color.set(p.wood);
        if (matByName.mat_cliff_iron) matByName.mat_cliff_iron.color.set(p.iron);
        if (matByName.mat_cliff_glow) {
            matByName.mat_cliff_glow.color.set(g);
            setDayEmissive(matByName.mat_cliff_glow, g, 0.28);
            setNightEmissive(matByName.mat_cliff_glow, g, 1.55);
        }
    });

    // 1. Primary Massing: 2.000m x 2.000m Grid-Locked Stepped Strata Core
    const bedrockMesh = markNamedPart(makeMesh(
        'cliff_bedrock_base',
        makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matBedrock
    ));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);

    const strataBaseY = L.bedrockH - 0.012;
    const strataMesh = markNamedPart(makeMesh(
        'cliff_strata_core',
        makeRoundedBox(L.tileW - 0.024, L.strataH + 0.024, L.tileD - 0.024, 0.024, { segments: 2, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matCliff
    ));
    strataMesh.position.set(0, strataBaseY + (L.strataH + 0.024) * 0.5, 0);
    animGroup.add(strataMesh);

    const soilBaseY = L.cliffH - L.turfH - L.soilH;
    const soilMesh = markNamedPart(makeMesh(
        'cliff_soil_band',
        makeRoundedBox(L.tileW - 0.048, L.soilH + 0.02, L.tileD - 0.048, 0.020, { segments: 2, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    soilMesh.position.set(0, soilBaseY + L.soilH * 0.5, 0);
    animGroup.add(soilMesh);

    const turfCap = markNamedPart(makeMesh(
        'cliff_turf_cap',
        makeRoundedBox(L.tileW - 0.008, L.turfH, L.tileD - 0.008, 0.036, { segments: 2, smoothness: 2.45, flatAxes: ['x', 'z'] }),
        matTurf
    ));
    turfCap.position.set(0, L.cliffH - L.turfH * 0.5, 0);
    animGroup.add(turfCap);

    // Sculpted scalloped overhanging turf lip cushions along all 4 sides (strictly within +-0.992m)
    const lipSpecs = [
        [-0.50, 0.942, 0.56, 0.14, 0.092, 0],
        [0.14, 0.944, 0.48, 0.16, 0.088, 0],
        [0.64, 0.942, 0.40, 0.12, 0.086, 0],
        [0.942, -0.34, 0.54, 0.15, 0.090, Math.PI * 0.5],
        [0.942, 0.42, 0.48, 0.13, 0.088, Math.PI * 0.5],
        [-0.942, -0.40, 0.50, 0.14, 0.088, Math.PI * 0.5],
        [-0.942, 0.36, 0.52, 0.16, 0.090, Math.PI * 0.5],
        [-0.22, -0.942, 0.62, 0.15, 0.090, 0],
        [0.48, -0.942, 0.50, 0.13, 0.086, 0]
    ];
    for (let i = 0; i < lipSpecs.length; i++) {
        const [lx, lz, lw, lh, ld, lry] = lipSpecs[i];
        const lip = makeMesh(
            `cliff_turf_lip_${i + 1}`,
            makeRoundedBox(lw, lh, ld, 0.034, 2, 2.35),
            matTurf
        );
        lip.position.set(lx, L.cliffH - L.turfH - lh * 0.24, lz);
        lip.rotation.y = lry;
        animGroup.add(lip);
    }

    // 2. Secondary Geological Relief: Chiseled Cliff Buttress Ribs on All 4 Sides (strictly inside +-0.994m)
    const buttressSpecs = [
        { x: -0.58, z: 0.92, w: 0.36, h: L.strataH * 0.92, d: 0.14, ry: 0, mat: matCliff },
        { x: 0.48, z: 0.925, w: 0.42, h: L.strataH * 0.80, d: 0.13, ry: 0, mat: matBedrock },
        { x: 0.92, z: -0.44, w: 0.38, h: L.strataH * 0.86, d: 0.14, ry: Math.PI * 0.5, mat: matCliff },
        { x: 0.925, z: 0.38, w: 0.34, h: L.strataH * 0.72, d: 0.13, ry: Math.PI * 0.5, mat: matBedrock },
        { x: -0.92, z: 0.28, w: 0.40, h: L.strataH * 0.84, d: 0.14, ry: Math.PI * 0.5, mat: matCliff },
        { x: -0.32, z: -0.92, w: 0.44, h: L.strataH * 0.88, d: 0.14, ry: 0, mat: matBedrock },
        { x: 0.46, z: -0.925, w: 0.34, h: L.strataH * 0.74, d: 0.13, ry: 0, mat: matCliff }
    ];
    for (let i = 0; i < buttressSpecs.length; i++) {
        const b = buttressSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w, b.h, b.d, 0.022, 1, 2.2, 0.86)), 0.14, 0.32);
        const buttress = makeMesh(`cliff_buttress_${i + 1}`, bGeo, b.mat);
        buttress.position.set(b.x, L.bedrockH + b.h * 0.48, b.z);
        buttress.rotation.y = b.ry;
        animGroup.add(buttress);
    }

    // 3. Top Plateau Stepping Flagstones & Vinyl Shrubs / Grass Tufts (strictly inside +-0.86m)
    const flagSpecs = [
        [-0.36, 0.48, 0.36, 0.28, 0.16],
        [0.06, 0.32, 0.32, 0.26, -0.22],
        [-0.14, -0.02, 0.34, 0.26, 0.10],
        [0.24, 0.56, 0.24, 0.20, 0.34]
    ];
    for (let i = 0; i < flagSpecs.length; i++) {
        const [fx, fz, fw, fd, fry] = flagSpecs[i];
        const slab = makeMesh(
            `top_flagstone_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(fw, 0.062, fd, 0.020, 2, 2.3), 0.10, 0.35),
            matCliff
        );
        slab.position.set(fx, L.turfTopY + 0.008, fz);
        slab.rotation.y = fry;
        animGroup.add(slab);
    }

    const bushCoords = [
        [-0.64, -0.58, 0.24, 1.18, 0.82, 1.10],
        [-0.44, -0.70, 0.18, 1.10, 0.78, 1.05],
        [-0.72, -0.34, 0.16, 1.08, 0.76, 1.08]
    ];
    for (let i = 0; i < bushCoords.length; i++) {
        const [bx, bz, rBush, sx, sy, sz] = bushCoords[i];
        const bush = makeMesh(
            `top_bush_${i + 1}`,
            makeSmoothBlob(rBush, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 10 + i * 7 }),
            matFoliage
        );
        bush.position.set(bx, L.turfTopY + rBush * sy * 0.62, bz);
        animGroup.add(bush);
    }

    const tuftCoords = [
        [-0.62, 0.62], [0.68, 0.44], [-0.70, 0.08], [0.62, -0.64]
    ];
    for (let i = 0; i < tuftCoords.length; i++) {
        const tuft = makeGroundFoliageClump(`top_grass_tuft_${i + 1}`, matGrassCard, {
            blades: 5, width: 0.18, height: 0.16, tiltDeg: 22
        });
        tuft.position.set(tuftCoords[i][0], L.turfTopY - 0.015, tuftCoords[i][1]);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }

    // 4. Optional Cliffside Vines, Strata Ledges & Mineral Buds (structure knob)
    if (hasCliffVinesAndLedges) {
        const ledgeSpecs = [
            { x: -0.06, y: L.bedrockH + L.strataH * 0.56, z: 0.935, w: 0.46, h: 0.12, d: 0.11, ry: 0 },
            { x: 0.935, y: L.bedrockH + L.strataH * 0.42, z: -0.02, w: 0.42, h: 0.11, d: 0.11, ry: Math.PI * 0.5 },
            { x: 0.04, y: L.bedrockH + L.strataH * 0.50, z: -0.935, w: 0.44, h: 0.11, d: 0.11, ry: 0 }
        ];
        for (let i = 0; i < ledgeSpecs.length; i++) {
            const lg = ledgeSpecs[i];
            const ledge = makeMesh(
                `cliff_strata_ledge_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(lg.w, lg.h, lg.d, 0.022, 1, 2.3), 0.12, 0.35),
                matBedrock
            );
            ledge.position.set(lg.x, lg.y, lg.z);
            ledge.rotation.y = lg.ry;
            animGroup.add(ledge);
        }

        const vineConfigs = [
            { pts: [[-0.24, L.cliffH - 0.18, 0.955], [-0.21, L.cliffH - 0.44, 0.972], [-0.26, L.cliffH - 0.72, 0.968], [-0.22, Math.max(0.18, L.cliffH - 0.96), 0.962]] },
            { pts: [[0.26, L.cliffH - 0.18, 0.955], [0.29, L.cliffH - 0.40, 0.972], [0.24, Math.max(0.24, L.cliffH - 0.68), 0.966]] },
            { pts: [[0.955, L.cliffH - 0.18, 0.12], [0.972, L.cliffH - 0.46, 0.15], [0.966, Math.max(0.22, L.cliffH - 0.78), 0.10]] },
            { pts: [[-0.08, L.cliffH - 0.18, -0.955], [-0.11, L.cliffH - 0.48, -0.972], [-0.06, Math.max(0.22, L.cliffH - 0.78), -0.966]] }
        ];
        for (let i = 0; i < vineConfigs.length; i++) {
            const vGeo = makeTaperedTube(vineConfigs[i].pts, [0.024, 0.020, 0.015, 0.008], 10, 6);
            const vine = makeMesh(`cliff_vine_${i + 1}`, vGeo, matFoliage);
            animGroup.add(vine);
        }

        const budGeo = makeFaceted(makeLatheProfile([[0, 0], [0.045, 0.04], [0.032, 0.11], [0, 0.15]], 6));
        const bud1 = makeMesh('cliff_mineral_bud_1', budGeo, matEmissive, false);
        bud1.position.set(-0.04, L.bedrockH + L.strataH * 0.56 + 0.03, 0.945);
        bud1.rotation.set(0.25, 0.2, -0.18);
        const bud2 = makeMesh('cliff_mineral_bud_2', budGeo, matEmissive, false);
        bud2.position.set(0.945, L.bedrockH + L.strataH * 0.42 + 0.03, 0.02);
        bud2.rotation.set(-0.18, 0.3, -0.24);
        animGroup.add(bud1, bud2);
    }

    // 5. Hero Top Feature (structure knob: shrine_lantern | crystal_outcrop | bare_meadow)
    if (topFeature === 'shrine_lantern') {
        const shrineGrp = markNamedPart(makeGroup('cliff_lantern_shrine'));
        shrineGrp.position.set(0.36, L.turfTopY, -0.26);
        animGroup.add(shrineGrp);

        const basePlinth = markNamedPart(makeMesh(
            'shrine_stone_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.20, 0.54, 0.028, 2, 2.4), 0.12, 0.35),
            matBedrock
        ));
        basePlinth.position.set(0, 0.08, 0);
        shrineGrp.add(basePlinth);

        const stepCap = makeMesh(
            'shrine_step_cap',
            makeRoundedBox(0.42, 0.09, 0.42, 0.022, 2, 2.4),
            matCliff
        );
        stepCap.position.set(0, 0.20, 0);
        shrineGrp.add(stepCap);

        const pillar = makeMesh(
            'shrine_timber_post',
            makeRoundedBox(0.16, 0.46, 0.16, 0.024, 2, 2.5),
            matWood
        );
        pillar.position.set(0, 0.44, 0);
        shrineGrp.add(pillar);

        const lanternDeck = makeMesh(
            'shrine_lantern_deck',
            makeRoundedBox(0.36, 0.07, 0.36, 0.018, 2, 2.4),
            matBedrock
        );
        lanternDeck.position.set(0, 0.68, 0);
        shrineGrp.add(lanternDeck);

        const lanternCore = markNamedPart(makeMesh(
            'shrine_lantern_core',
            makeRoundedBox(0.20, 0.22, 0.20, 0.028, 2, 2.4),
            matEmissive,
            false
        ));
        lanternCore.position.set(0, 0.81, 0);
        shrineGrp.add(lanternCore);

        const cagePostGeo = makeRoundedBox(0.036, 0.25, 0.036, 0.008, 1, 2.6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cp = makeMesh(`shrine_cage_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cagePostGeo, matIron);
                cp.position.set(sx * 0.125, 0.81, sz * 0.125);
                shrineGrp.add(cp);
            }
        }
        cagePostGeo.dispose();

        const shrineRoof = markNamedPart(makeMesh(
            'shrine_flared_roof',
            makeFlaredRoof(0.56, 0.24, 0.56, 0.065, 0.035, { ridgeAxis: 'x' }),
            matBedrock
        ));
        shrineRoof.position.set(0, 0.92, 0);
        shrineGrp.add(shrineRoof);

        const finialGeo = makeLatheProfile([[0, 0], [0.055, 0.02], [0.042, 0.08], [0.018, 0.13], [0, 0.16]], 10);
        const finial = makeMesh('shrine_roof_finial', finialGeo, matIron);
        finial.position.set(0, 1.15, 0);
        shrineGrp.add(finial);

        const plaqueMat = makeCanvasDecal('mat_shrine_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B424D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#F2E5C8';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PASS', w * 0.5, h * 0.36, w - 72);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.26, h * 0.66);
            ctx2d.lineTo(w * 0.5, h * 0.54);
            ctx2d.lineTo(w * 0.74, h * 0.66);
            ctx2d.stroke();
        }, { width: 256, height: 256, roughness: 0.42, metalness: 0.16 });
        mountSurfaceDecal('shrine_plinth_plaque', basePlinth, plaqueMat, [0.22, 0.13], {
            face: '+z', surfaceOffset: 0.005, parent: shrineGrp
        });

        // Cliff-edge timber safety rail on front-left quadrant (strictly inside +-0.86m)
        const postL = makeMesh('rail_post_l', makeRoundedBox(0.085, 0.38, 0.085, 0.018, 1, 2.5), matWood);
        postL.position.set(-0.76, L.turfTopY + 0.16, 0.76);
        const postR = makeMesh('rail_post_r', makeRoundedBox(0.085, 0.36, 0.085, 0.018, 1, 2.5), matWood);
        postR.position.set(-0.22, L.turfTopY + 0.15, 0.76);
        animGroup.add(postL, postR);
        makeStrutBetween('rail_top_beam', [-0.76, L.turfTopY + 0.28, 0.76], [-0.22, L.turfTopY + 0.27, 0.76], 0.028, matWood, { parent: animGroup, embed: 0.025 });
        makeStrutBetween('rail_mid_beam', [-0.76, L.turfTopY + 0.14, 0.76], [-0.22, L.turfTopY + 0.14, 0.76], 0.022, matWood, { parent: animGroup, embed: 0.025 });

        addCollider({
            name: 'col_shrine_lantern', type: 'box', parentNode: animGroup,
            center: [0.36, L.turfTopY + 0.58, -0.26], halfExtents: [0.30, 0.58, 0.30], layer: 'prop'
        });
    } else if (topFeature === 'crystal_outcrop') {
        const crystalGrp = markNamedPart(makeGroup('cliff_crystal_cluster'));
        crystalGrp.position.set(0.28, L.turfTopY, -0.22);
        animGroup.add(crystalGrp);

        const craterGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.05, 0], r: 0.34 },
            { op: 'add', pos: [0.22, 0.03, 0.12], r: 0.20 },
            { op: 'add', pos: [-0.20, 0.03, -0.14], r: 0.22 },
            { op: 'sub', pos: [0, 0.26, 0], r: 0.24 }
        ], { resolution: 14, noiseAmp: 0.025, seed: 19 })), 0.14, 0.32);
        const crater = markNamedPart(makeMesh('crystal_stone_crater', craterGeo, matBedrock));
        crater.position.set(0, 0.02, 0);
        crystalGrp.add(crater);

        const spireSpecs = [
            { x: 0.0, z: 0.0, rBase: 0.12, h: 0.78, rx: 0.08, rz: -0.06 },
            { x: 0.16, z: 0.10, rBase: 0.085, h: 0.54, rx: 0.24, rz: -0.26 },
            { x: -0.14, z: 0.12, rBase: 0.080, h: 0.48, rx: 0.22, rz: 0.28 },
            { x: -0.10, z: -0.15, rBase: 0.075, h: 0.44, rx: -0.26, rz: 0.18 },
            { x: 0.14, z: -0.12, rBase: 0.068, h: 0.38, rx: -0.20, rz: -0.24 }
        ];
        for (let i = 0; i < spireSpecs.length; i++) {
            const sp = spireSpecs[i];
            const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [sp.rBase, 0.04], [sp.rBase * 0.84, sp.h * 0.72], [0, sp.h]
            ], 6)), 0.16, 0.30);
            const spire = makeMesh(`crystal_spire_${i + 1}`, spireGeo, matEmissive, false);
            spire.position.set(sp.x, -0.02, sp.z);
            spire.rotation.set(sp.rx, i * 0.9, sp.rz);
            crystalGrp.add(spire);
        }

        // Secondary trail cairn on opposite quadrant for balanced isometric silhouette
        const cairnSpecs = [[0.22, 0.10, 0.20, 0.04], [0.16, 0.08, 0.15, 0.12], [0.10, 0.06, 0.10, 0.18]];
        for (let i = 0; i < cairnSpecs.length; i++) {
            const [cw, ch, cd, cy] = cairnSpecs[i];
            const stone = makeMesh(`cairn_stone_${i + 1}`, makeRoundedBox(cw, ch, cd, 0.025, 2, 2.3), matCliff);
            stone.position.set(-0.48, L.turfTopY + cy, 0.26);
            stone.rotation.y = i * 0.55;
            animGroup.add(stone);
        }

        addCollider({
            name: 'col_crystal_cluster', type: 'box', parentNode: animGroup,
            center: [0.28, L.turfTopY + 0.38, -0.22], halfExtents: [0.34, 0.38, 0.34], layer: 'prop'
        });
    } else {
        // bare_meadow: open traversable plateau with corner boulder & trail marker post
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.12, 0], r: 0.24 },
            { op: 'add', pos: [0.18, 0.08, 0.08], r: 0.16 }
        ], { resolution: 12, noiseAmp: 0.02, seed: 31 })), 0.12, 0.34);
        const cornerRock = markNamedPart(makeMesh('meadow_corner_boulder', rockGeo, matCliff));
        cornerRock.position.set(-0.54, L.turfTopY - 0.02, -0.46);
        animGroup.add(cornerRock);

        const markerPost = markNamedPart(makeMesh('meadow_trail_post', makeRoundedBox(0.10, 0.42, 0.10, 0.020, 1, 2.5), matWood));
        markerPost.position.set(0.58, L.turfTopY + 0.18, -0.50);
        const markerCap = makeMesh('meadow_trail_cap', makeRoundedBox(0.14, 0.05, 0.14, 0.012, 1, 2.5), matIron);
        markerCap.position.set(0.58, L.turfTopY + 0.39, -0.50);
        const markerGem = makeMesh('meadow_trail_gem', makeFaceted(new THREE.OctahedronGeometry(0.042, 0)), matEmissive, false);
        markerGem.position.set(0.58, L.turfTopY + 0.45, -0.50);
        animGroup.add(markerPost, markerCap, markerGem);
    }

    // 6. Standard Sockets & Analytical Terrain Collider
    addSocket('tile_center', animGroup, [0, L.turfTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('front_entry', animGroup, [0, L.turfTopY, 0.92], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_cliff_block', type: 'box', parentNode: animGroup,
        center: [0, L.cliffH * 0.5, 0], halfExtents: [1.0, L.cliffH * 0.5, 1.0], layer: 'terrain'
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