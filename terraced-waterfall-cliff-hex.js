// Asset: terraced_waterfall_cliff_hex | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z 1.732m hex terrain tile with stepped mossy rock terraces, arcing waterfall cascade,
// plunge pool, cliffside pines, and optional arched timber footbridge with glowing trail lantern.

export const meta = {
    id: 'terraced_waterfall_cliff_hex',
    name: 'Terraced Waterfall Cliffside Terrain Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'coastal_water_road', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'terrain', 'waterfall', 'cliff', 'terrace', 'river', 'nature', 'strategy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_cascade', options: ['jade_cascade', 'autumn_gorge', 'glacial_falls'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        foliageCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasWoodenFootbridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Jade Cascade Gorge',
            values: { colorway: 'jade_cascade', accentColor: '', elevationLevel: 3, foliageCount: 4, hasWoodenFootbridge: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Mossy Falls',
            values: { colorway: 'jade_cascade', accentColor: '', elevationLevel: 2, foliageCount: 2, hasWoodenFootbridge: false, nightMode: false }
        },
        grand_max: {
            label: 'Autumn Grand Cataract',
            values: { colorway: 'autumn_gorge', accentColor: '', elevationLevel: 4, foliageCount: 6, hasWoodenFootbridge: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Glacial Falls',
            values: { colorway: 'glacial_falls', accentColor: '#00E5FF', elevationLevel: 3, foliageCount: 5, hasWoodenFootbridge: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wild Autumn Cliff',
            values: { colorway: 'autumn_gorge', accentColor: '#FF9E2C', elevationLevel: 4, foliageCount: 3, hasWoodenFootbridge: false, nightMode: false }
        }
    },
    relatedAssets: [
        'stone_arch_river_hex',
        'alpine_pine_ridge_hex',
        'ancient_watchtower_hex',
        'misty_bamboo_valley_hex'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeLatheProfile, makeFaceted, makeSmoothBlob, makeGroundFoliageClump,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_cascade', 'autumn_gorge', 'glacial_falls'], 'jade_cascade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 2, 4, 3);
    const foliageCount = clampInt(options.foliageCount, 2, 6, 4);
    const hasWoodenFootbridge = options.hasWoodenFootbridge !== undefined ? Boolean(options.hasWoodenFootbridge) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, foliageCount, hasWoodenFootbridge, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        jade_cascade: {
            bedrock: '#444C56', cliff: '#6C7582', wetStone: '#3A4652',
            grass: '#56A846', foliage: '#2E6F40', foliageAlt: '#438D4C',
            water: '#2FB9D8', foam: '#E8F8FC', wood: '#8F6039', woodDark: '#5E3D22',
            glow: '#FFAE42'
        },
        autumn_gorge: {
            bedrock: '#4A4342', cliff: '#7A6C64', wetStone: '#433A38',
            grass: '#8A9A3E', foliage: '#C95B2B', foliageAlt: '#D98C32',
            water: '#36A8C4', foam: '#F2F6FA', wood: '#7D4E2D', woodDark: '#52311A',
            glow: '#FF9E2C'
        },
        glacial_falls: {
            bedrock: '#425061', cliff: '#75889E', wetStone: '#324457',
            grass: '#E4EFF7', foliage: '#2F6268', foliageAlt: '#467D80',
            water: '#4CCBF0', foam: '#F4FBFF', wood: '#786254', woodDark: '#4F3F36',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_cascade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.145;
    const grassThick = 0.024;
    const grassTopOffset = 0.014;
    const topY = (elevationLevel - 1) * tierH + grassTopOffset;

    const L = strictLayout({
        rHex: 1.0,
        skirtDepth: 0.40,
        tierH,
        grassThick,
        grassTopOffset,
        topY,
        elevationLevel,
        foliageCount,
        hasWoodenFootbridge: hasWoodenFootbridge ? 1 : 0,
        poolCenterZ: 0.47,
        poolRx: 0.35,
        poolRz: 0.18,
        poolY: 0.018
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCliff = makeMat('mat_cliff_rock', 'stone_mineral', {
        color: pal.cliff, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWetStone = makeMat('mat_wet_riverbed', 'stone_mineral', {
        color: pal.wetStone, roughness: 0.42, metalness: 0.08
    });
    const matGrass = makeMat('mat_terrace_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02
    });
    const matFoliage = makeMat('mat_pine_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.80, metalness: 0.02
    });
    const matFoliageAlt = makeMat('mat_shrub_foliage', 'cloth_accent', {
        color: pal.foliageAlt, roughness: 0.82, metalness: 0.02
    });
    const matWood = makeMat('mat_bridge_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_bridge_post', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matWater = makeMat('mat_waterfall_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.16,
        clearcoat: 0.90, clearcoatRoughness: 0.10,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.18 : 0.05,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.22
    });
    registerMaterialEffect(matWater, { scrollUV: [0, -0.45] });

    const matFoam = makeMat('mat_water_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.50, metalness: 0.02
    });
    const matHardware = makeMat('mat_lantern_metal', 'metal_hardware', {
        color: '#464F59', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_cascade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_cliff_rock) matByName.mat_cliff_rock.color.set(p.cliff);
        if (matByName.mat_wet_riverbed) matByName.mat_wet_riverbed.color.set(p.wetStone);
        if (matByName.mat_terrace_grass) matByName.mat_terrace_grass.color.set(p.grass);
        if (matByName.mat_pine_foliage) matByName.mat_pine_foliage.color.set(p.foliage);
        if (matByName.mat_shrub_foliage) matByName.mat_shrub_foliage.color.set(p.foliageAlt);
        if (matByName.mat_bridge_timber) matByName.mat_bridge_timber.color.set(p.wood);
        if (matByName.mat_bridge_post) matByName.mat_bridge_post.color.set(p.woodDark);
        if (matByName.mat_water_foam) matByName.mat_water_foam.color.set(p.foam);
        if (matByName.mat_waterfall_water) {
            matByName.mat_waterfall_water.color.set(p.water);
            setDayEmissive(matByName.mat_waterfall_water, p.water, 0.05);
            setNightEmissive(matByName.mat_waterfall_water, g, 0.22);
        }
        if (matByName.mat_accent_glow) {
            matByName.mat_accent_glow.color.set(g);
            setDayEmissive(matByName.mat_accent_glow, g, 0.36);
            setNightEmissive(matByName.mat_accent_glow, g, 1.55);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const makeTerracePts = (rBase, zFront, inset = 0) => {
        const r = rBase - inset;
        const zf = zFront - inset;
        const wFront = Math.min(r * 0.72, 0.56 - inset);
        return [
            [-wFront * 0.92, zf],
            [wFront * 0.92, zf],
            [r * 0.85, zf * 0.28],
            [r * 0.80, -r * 0.42],
            [r * 0.32, -r * 0.78],
            [-r * 0.34, -r * 0.78],
            [-r * 0.82, -r * 0.40],
            [-r * 0.86, zf * 0.25]
        ];
    };

    // 1. Primary Hex Bedrock Skirt (1.732m Pointy-Top +Z, y in [-0.40, 0.00]) & Biome Cap
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.992), 0.06, 0.012, { axis: 'y', bevelSegments: 1 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matGrass));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 2. Stepped Cliff Terraces (Rock Strata + Inset Mossy Grass Caps)
    const tierInfo = [];
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = 0.81 - (lv - 1) * 0.085;
        const zFront = 0.33 - (lv - 1) * 0.105;
        const yBot = (lv - 1) * L.tierH - 0.024;
        const yTop = lv * L.tierH;
        const depth = yTop - yBot;

        const rockGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeTerracePts(rTier, zFront, 0), depth, 0.014, { axis: 'y', bevelSegments: 1 })
        );
        const rockMesh = markNamedPart(makeMesh(`cliff_terrace_rock_${lv}`, rockGeo, matCliff));
        rockMesh.position.set(0, (yBot + yTop) * 0.5, 0);
        animGroup.add(rockMesh);
        rockGeo.dispose();

        const gGeo = makeBeveledExtrude(makeTerracePts(rTier, zFront, 0.014), L.grassThick, 0.008, { axis: 'y', bevelSegments: 1 });
        const gMesh = markNamedPart(makeMesh(`cliff_terrace_grass_${lv}`, gGeo, matGrass));
        gMesh.position.set(0, yTop + L.grassTopOffset - L.grassThick * 0.5, 0);
        animGroup.add(gMesh);
        gGeo.dispose();

        tierInfo.push({ lv, rTier, zFront, yTop: yTop + L.grassTopOffset });
    }

    // 3. Summit Spring Headpool, Stepped Waterfall Ribbons, Catch Basins & Front Plunge Pool
    const topTier = tierInfo[tierInfo.length - 1];
    const makeOvalPts = (rx, rz, segs = 12) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
        }
        return pts;
    };

    const springGeo = makeBeveledExtrude(makeOvalPts(0.16, 0.11, 10), 0.022, 0.005, { axis: 'y', bevelSegments: 1 });
    const springMesh = markNamedPart(makeMesh('summit_spring_pool', springGeo, matWater, false));
    springMesh.position.set(0.03, topTier.yTop - 0.003, topTier.zFront - 0.10);
    animGroup.add(springMesh);
    springGeo.dispose();

    const bedGeo = makeBeveledExtrude(makeOvalPts(L.poolRx + 0.035, L.poolRz + 0.03, 14), 0.016, 0.004, { axis: 'y', bevelSegments: 1 });
    const bedMesh = markNamedPart(makeMesh('plunge_pool_bed', bedGeo, matWetStone));
    bedMesh.position.set(0.02, 0.004, L.poolCenterZ);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    const poolGeo = makeBeveledExtrude(makeOvalPts(L.poolRx, L.poolRz, 14), 0.018, 0.004, { axis: 'y', bevelSegments: 1 });
    const poolMesh = markNamedPart(makeMesh('plunge_pool_water', poolGeo, matWater, false));
    poolMesh.position.set(0.02, L.poolY - 0.004, L.poolCenterZ);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    const foamGeo = makeSmoothBlob(0.052, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.05 });

    for (let i = tierInfo.length - 1; i >= 0; i--) {
        const cur = tierInfo[i];
        const lowerY = i > 0 ? tierInfo[i - 1].yTop : L.poolY;
        const lowerZ = i > 0 ? tierInfo[i - 1].zFront - 0.03 : L.poolCenterZ - 0.08;
        const xShift = 0.03 - (tierInfo.length - 1 - i) * 0.012;
        const zLip = cur.zFront;
        const wRib = 0.095 + (tierInfo.length - 1 - i) * 0.014;

        const arcPts = [
            [xShift, cur.yTop + 0.006, zLip - 0.045],
            [xShift, cur.yTop - 0.002, zLip + 0.012],
            [xShift, (cur.yTop + lowerY) * 0.5, zLip + 0.042],
            [xShift, lowerY - 0.016, Math.min(zLip + 0.056, lowerZ + 0.03)]
        ];
        const fallGeo = makeTaperedTube(arcPts, [wRib * 0.85, wRib, wRib * 1.08, wRib * 1.18], {
            profile: 'ribbon', aspect: 0.16, normalHint: [0, 0, 1],
            tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(8, 6)
        });
        const fallMesh = markNamedPart(makeMesh(`waterfall_cascade_${cur.lv}`, fallGeo, matWater, false));
        animGroup.add(fallMesh);
        fallGeo.dispose();

        if (i > 0) {
            const catchGeo = makeBeveledExtrude(makeOvalPts(wRib * 1.45, 0.068, 10), 0.018, 0.004, { axis: 'y', bevelSegments: 1 });
            const catchMesh = makeMesh(`waterfall_catch_basin_${cur.lv}`, catchGeo, matWater, false);
            catchMesh.position.set(xShift, lowerY - 0.002, zLip + 0.045);
            animGroup.add(catchMesh);
            catchGeo.dispose();
        }

        for (const [fi, fxOff] of [[-0.055, -1], [0.055, 1]].entries()) {
            const fm = makeMesh(`waterfall_foam_${cur.lv}_${fi + 1}`, foamGeo, matFoam, false);
            fm.position.set(xShift + fxOff[0], lowerY + 0.008, zLip + 0.052);
            fm.scale.set(0.95 + rand() * 0.25, 0.78 + rand() * 0.22, 0.85 + rand() * 0.25);
            fm.rotation.y = rand() * Math.PI;
            animGroup.add(fm);
        }
    }

    for (let f = 0; f < 3; f++) {
        const fm = makeMesh(`plunge_pool_foam_${f + 1}`, foamGeo, matFoam, false);
        fm.position.set(-0.08 + f * 0.095, L.poolY + 0.010, L.poolCenterZ - 0.06 + (f % 2) * 0.03);
        fm.scale.set(1.1, 0.72, 0.95);
        animGroup.add(fm);
    }
    foamGeo.dispose();

    // 4. Sculpted Cliff Buttress Boulders (Back-3/4 & Flank Detail) + Shoreline Cobbles
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.115, 0)));
    const buttressSpecs = [
        [-0.50, -0.34, 1.15, 1.05, 0.95, 0],
        [0.48, -0.32, 1.10, 0.95, 1.05, 0],
        [-0.08, -0.58, 1.25, 1.15, 0.90, 0],
        [0.24, -0.54, 0.95, 0.92, 0.88, 0],
        [-0.46, 0.12, 0.90, 0.75, 0.92, 0],
        [0.44, 0.08, 0.88, 0.72, 0.85, 0]
    ];
    buttressSpecs.forEach(([bx, bz, sx, sy, sz], idx) => {
        const bMesh = makeMesh(`cliff_buttress_rock_${idx + 1}`, boulderGeo, idx % 2 === 0 ? matCliff : matBedrock);
        bMesh.position.set(bx, 0.045 + (idx < 4 ? L.tierH * 0.35 : 0), bz);
        bMesh.scale.set(sx, sy, sz);
        bMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        animGroup.add(bMesh);
    });

    const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.058, 0)));
    const cobbleCoords = [
        [-0.34, 0.42], [-0.26, 0.58], [0.36, 0.44], [0.28, 0.60], [-0.14, 0.65], [0.14, 0.64]
    ];
    cobbleCoords.forEach(([cx, cz], idx) => {
        const cMesh = makeMesh(`shore_cobble_${idx + 1}`, cobbleGeo, idx % 2 === 0 ? matCliff : matWetStone);
        cMesh.position.set(cx, 0.016, cz);
        cMesh.scale.set(1.15, 0.55, 0.95);
        cMesh.rotation.y = idx * 1.1;
        animGroup.add(cMesh);
    });

    // Left-flank miniature stone stepping trail climbing the cliff
    const stepGeo = makeRoundedBox(0.11, 0.032, 0.085, 0.010, { segments: 1, smoothness: 2.2 });
    const stepCoords = [
        [-0.42, 0.012, 0.34],
        [-0.46, L.tierH * 0.52, 0.22],
        [-0.44, L.tierH + 0.012, 0.08],
        [-0.36, L.elevationLevel > 2 ? L.tierH * 1.55 : L.tierH + 0.012, -0.06]
    ];
    stepCoords.forEach(([sx, sy, sz], idx) => {
        const st = makeMesh(`cliff_step_stone_${idx + 1}`, stepGeo, matCliff);
        st.position.set(sx, sy, sz);
        st.rotation.y = 0.28 - idx * 0.12;
        animGroup.add(st);
    });
    boulderGeo.dispose();
    cobbleGeo.dispose();
    stepGeo.dispose();

    // 5. Cliffside Pines & Foliage Clumps (Strict Apothem Containment <= 0.72m)
    const trunkGeo = makeLatheProfile([[0, 0], [0.028, 0], [0.022, 0.07], [0.014, 0.14], [0, 0.14]], 7);
    const puffBotGeo = makeSmoothBlob(0.105, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.11, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05 });
    const puffTopGeo = makeSmoothBlob(0.072, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.11, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });

    const treeSlots = [
        { x: -0.34, z: -0.26, tierIdx: tierInfo.length - 1, sc: 1.05 },
        { x: 0.34, z: -0.24, tierIdx: Math.max(0, tierInfo.length - 2), sc: 0.96 },
        { x: -0.46, z: -0.04, tierIdx: 0, sc: 0.92 },
        { x: 0.45, z: -0.02, tierIdx: 0, sc: 0.88 },
        { x: -0.18, z: -0.44, tierIdx: tierInfo.length - 1, sc: 0.85 },
        { x: 0.22, z: -0.42, tierIdx: Math.max(0, tierInfo.length - 2), sc: 0.90 }
    ];

    for (let i = 0; i < L.foliageCount; i++) {
        const slot = treeSlots[i % treeSlots.length];
        const baseY = tierInfo[slot.tierIdx].yTop - 0.018;
        const tiltX = (rand() - 0.5) * 0.10;
        const tiltZ = (rand() - 0.5) * 0.10;

        const trk = makeMesh(`cliff_pine_trunk_${i + 1}`, trunkGeo, matWoodDark);
        trk.position.set(slot.x, baseY, slot.z);
        trk.scale.setScalar(slot.sc);
        trk.rotation.set(tiltX, rand() * Math.PI, tiltZ);
        animGroup.add(trk);

        const canMat = i % 3 === 1 ? matFoliageAlt : matFoliage;
        const cBot = makeMesh(`cliff_pine_canopy_low_${i + 1}`, puffBotGeo, canMat);
        cBot.position.set(slot.x, baseY + 0.135 * slot.sc, slot.z);
        cBot.scale.setScalar(slot.sc);
        cBot.rotation.set(tiltX, rand() * Math.PI, tiltZ);
        animGroup.add(cBot);

        const cTop = makeMesh(`cliff_pine_canopy_top_${i + 1}`, puffTopGeo, matFoliage);
        cTop.position.set(slot.x, baseY + 0.225 * slot.sc, slot.z);
        cTop.scale.setScalar(slot.sc);
        animGroup.add(cTop);
    }
    trunkGeo.dispose();
    puffBotGeo.dispose();
    puffTopGeo.dispose();

    const reedCoords = [
        [-0.36, 0.006, 0.50], [0.34, 0.006, 0.52], [-0.22, topTier.yTop - 0.010, topTier.zFront - 0.14], [0.24, topTier.yTop - 0.010, topTier.zFront - 0.12]
    ];
    reedCoords.forEach(([rx, ry, rz], idx) => {
        const clump = makeGroundFoliageClump(`river_reed_clump_${idx + 1}`, idx % 2 === 0 ? matFoliage : matFoliageAlt, {
            blades: 5, width: 0.022, height: 0.085, tiltDeg: 22
        });
        clump.position.set(rx, ry, rz);
        clump.rotation.y = idx * 1.4;
        animGroup.add(clump);
    });

    // 6. Structure Toggle: Arched Timber Footbridge + Stone Trail Lantern vs. Wild Glowing Crystal Cluster
    if (hasWoodenFootbridge) {
        const bridgeZ = L.poolCenterZ + 0.03;
        const stringerL = makeTaperedTube(
            [[-0.31, -0.005, bridgeZ - 0.045], [-0.15, 0.058, bridgeZ - 0.045], [0.02, 0.078, bridgeZ - 0.045], [0.18, 0.058, bridgeZ - 0.045], [0.33, -0.005, bridgeZ - 0.045]],
            0.014, { profile: 'rect', tubularSeg: 10, radialSeg: 6 }
        );
        const stringerR = makeTaperedTube(
            [[-0.31, -0.005, bridgeZ + 0.045], [-0.15, 0.058, bridgeZ + 0.045], [0.02, 0.078, bridgeZ + 0.045], [0.18, 0.058, bridgeZ + 0.045], [0.33, -0.005, bridgeZ + 0.045]],
            0.014, { profile: 'rect', tubularSeg: 10, radialSeg: 6 }
        );
        animGroup.add(
            markNamedPart(makeMesh('footbridge_stringer_back', stringerL, matWoodDark)),
            markNamedPart(makeMesh('footbridge_stringer_front', stringerR, matWoodDark))
        );
        stringerL.dispose();
        stringerR.dispose();

        const plankGeo = makeRoundedBox(0.068, 0.018, 0.125, 0.004, { segments: 1, smoothness: 2.2 });
        for (let p = 0; p < 6; p++) {
            const u = (p + 0.5) / 6;
            const px = -0.26 + u * 0.54;
            const arch = Math.sin(u * Math.PI);
            const py = 0.022 + arch * 0.064;
            const slope = Math.cos(u * Math.PI) * 0.26;
            const pl = makeMesh(`footbridge_plank_${p + 1}`, plankGeo, matWood);
            pl.position.set(px, py, bridgeZ);
            pl.rotation.z = slope;
            animGroup.add(pl);
        }
        plankGeo.dispose();

        const postGeo = makeRoundedBox(0.024, 0.115, 0.024, 0.005, { segments: 1, smoothness: 2.2 });
        for (const [pi, px, pz] of [[1, -0.28, bridgeZ - 0.052], [2, -0.28, bridgeZ + 0.052], [3, 0.30, bridgeZ - 0.052], [4, 0.30, bridgeZ + 0.052]]) {
            const post = makeMesh(`footbridge_post_${pi}`, postGeo, matWoodDark);
            post.position.set(px, 0.042, pz);
            animGroup.add(post);
        }
        postGeo.dispose();

        // Miniature Stone Trail Lantern perched on the right bank
        const lx = 0.38;
        const lz = 0.34;
        const lanBaseGeo = makeLatheProfile([[0, 0], [0.055, 0], [0.045, 0.025], [0.022, 0.032], [0.020, 0.115], [0.044, 0.122], [0, 0.125]], 8);
        const lanBase = markNamedPart(makeMesh('trail_lantern_pedestal', lanBaseGeo, matCliff));
        lanBase.position.set(lx, -0.012, lz);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanCoreGeo = makeRoundedBox(0.042, 0.052, 0.042, 0.008, { segments: 1, smoothness: 2.3 });
        const lanCore = markNamedPart(makeMesh('trail_lantern_glow_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lx, 0.138, lz);
        animGroup.add(lanCore);
        lanCoreGeo.dispose();

        const lanCapGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.042, 0.028], [0.016, 0.046], [0, 0.052]], 8);
        const lanCap = markNamedPart(makeMesh('trail_lantern_roof', lanCapGeo, matHardware));
        lanCap.position.set(lx, 0.162, lz);
        animGroup.add(lanCap);
        lanCapGeo.dispose();
    } else {
        const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055, 0)));
        const crysSpecs = [
            [0.34, 0.045, 0.36, 0.72, 1.55, 0.72, 0.18],
            [0.40, 0.032, 0.41, 0.58, 1.15, 0.58, -0.22],
            [-0.32, 0.038, 0.38, 0.65, 1.35, 0.65, 0.14]
        ];
        crysSpecs.forEach(([cx, cy, cz, sx, sy, sz, rz], idx) => {
            const cr = markNamedPart(makeMesh(`waterfall_spirit_crystal_${idx + 1}`, crysGeo, matGlow, false));
            cr.position.set(cx, cy, cz);
            cr.scale.set(sx, sy, sz);
            cr.rotation.set(0.12, idx * 1.3, rz);
            animGroup.add(cr);
        });
        crysGeo.dispose();
    }

    // 7. Dynamic Tile Center Socket (Tracks Actual Elevated Summit Height L.topY) & Terrain Collider
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_waterfall_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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