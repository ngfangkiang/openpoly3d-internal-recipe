// Asset: isometric_forest_tree_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Archetype: hex_tile (Pointy-Top +Z, 1.732m flat-to-flat, locked y=0 mating plane, -0.40m skirt)
// Features: Dual-strata hex plinth, stepped cliff terraces, broadleaf & pine groves, optional woodland trail & lantern

export const meta = {
    id: 'isometric_forest_tree_tile',
    name: 'Isometric Forest Tree Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'isometric', 'forest', 'tree', 'woodland', 'strategy', 'nature', 'diorama'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_spring', options: ['emerald_spring', 'golden_autumn', 'winter_pine', 'mystic_glade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        treeCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 8, step: 1 },
        hasForestPath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Woodland', values: { season: 'emerald_spring', accentColor: '', elevationLevel: 2, treeCount: 5, hasForestPath: true, nightMode: false } },
        compact_min: { label: 'Low Forest Clearing', values: { season: 'emerald_spring', accentColor: '', elevationLevel: 1, treeCount: 3, hasForestPath: false, nightMode: false } },
        grand_max: { label: 'Grand Autumn Highland', values: { season: 'golden_autumn', accentColor: '', elevationLevel: 4, treeCount: 8, hasForestPath: true, nightMode: false } },
        night_or_state: { label: 'Mystic Night Glade', values: { season: 'mystic_glade', accentColor: '#00E5FF', elevationLevel: 3, treeCount: 6, hasForestPath: true, nightMode: true } },
        alt_silhouette: { label: 'Snowy Pine Ridge', values: { season: 'winter_pine', accentColor: '#8FD3F4', elevationLevel: 3, treeCount: 7, hasForestPath: false, nightMode: false } }
    },
    relatedAssets: [
        'isometric_mountain_pass_tile',
        'isometric_river_crossing_tile',
        'isometric_meadow_farm_tile',
        'isometric_timber_camp_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeGroundFoliageClump,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_spring', 'golden_autumn', 'winter_pine', 'mystic_glade'], 'emerald_spring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const treeCount = clampInt(options.treeCount, 3, 8, 5);
    const hasForestPath = options.hasForestPath !== undefined ? Boolean(options.hasForestPath) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, elevationLevel, treeCount, hasForestPath, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway: season,
        season
    });

    const PALETTES = {
        emerald_spring: {
            bedrock: '#4A433D',
            cap: '#56A846',
            rock: '#7A828E',
            bark: '#6E4726',
            woodTrim: '#9C6B3F',
            foliageDeep: '#2E6F40',
            foliageBright: '#6BBF4E',
            water: '#5BBCE8',
            stonePath: '#9AA3AE',
            glow: '#FF9E2C'
        },
        golden_autumn: {
            bedrock: '#483B33',
            cap: '#8F9B3B',
            rock: '#7E766E',
            bark: '#5E3B20',
            woodTrim: '#9C6B3F',
            foliageDeep: '#B85428',
            foliageBright: '#E59A34',
            water: '#62A8C4',
            stonePath: '#A6998C',
            glow: '#FF9E2C'
        },
        winter_pine: {
            bedrock: '#485463',
            cap: '#EEF5FB',
            rock: '#768496',
            bark: '#5A402E',
            woodTrim: '#85644B',
            foliageDeep: '#2A594E',
            foliageBright: '#D7EBF7',
            water: '#8FD3F4',
            stonePath: '#8B98A8',
            glow: '#8FD3F4'
        },
        mystic_glade: {
            bedrock: '#383A4C',
            cap: '#3B8C6E',
            rock: '#646B7D',
            bark: '#52404A',
            woodTrim: '#7D6068',
            foliageDeep: '#24665E',
            foliageBright: '#58C4A8',
            water: '#4CC9F0',
            stonePath: '#838C9E',
            glow: '#00E5FF'
        }
    };

    const pal = PALETTES[season] || PALETTES.emerald_spring;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.13;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        bedrockDepth: 0.35,
        capDepth: 0.065,
        tierH,
        topY,
        apothemMax: 0.78
    });

    const weatherPreset = roleProfile.weatheringPreset || 'subtle';

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: weatherPreset
    });
    const matCap = makeMat('mat_hex_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.84, metalness: 0.02, aoMode: 'warm', weathering: weatherPreset
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03, microTexture: true, microKind: 'stone', weathering: weatherPreset
    });
    const matBark = makeMat('mat_tree_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'bark', weathering: weatherPreset
    });
    const matWoodTrim = makeMat('mat_wood_trim', 'wood_natural', {
        color: pal.woodTrim, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: weatherPreset
    });
    const matFoliageDeep = makeMat('mat_foliage_deep', 'primary_surface', {
        color: pal.foliageDeep, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matFoliageBright = makeMat('mat_foliage_bright', 'secondary_trim', {
        color: pal.foliageBright, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matStonePath = makeMat('mat_stone_path', 'stone_mineral', {
        color: pal.stonePath, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86
    });
    const matWater = makeMat('mat_spring_water', 'glass_clear', {
        color: pal.water, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_forest_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matWaystoneDecal = makeCanvasDecal('mat_waystone_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.68);
        ctx.quadraticCurveTo(cx + rad * 0.52, cy - rad * 0.08, cx, cy + rad * 0.56);
        ctx.quadraticCurveTo(cx - rad * 0.52, cy - rad * 0.08, cx, cy - rad * 0.68);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.45);
        ctx.lineTo(cx, cy + rad * 0.42);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.58,
        metalness: 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_spring;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_cap) matByName.mat_hex_cap.color.set(p.cap);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
        if (matByName.mat_wood_trim) matByName.mat_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_foliage_deep) matByName.mat_foliage_deep.color.set(p.foliageDeep);
        if (matByName.mat_foliage_bright) matByName.mat_foliage_bright.color.set(p.foliageBright);
        if (matByName.mat_stone_path) matByName.mat_stone_path.color.set(p.stonePath);
        if (matByName.mat_spring_water) matByName.mat_spring_water.color.set(p.water);
        if (matByName.mat_forest_glow) {
            matByName.mat_forest_glow.color.set(g);
            setDayEmissive(matByName.mat_forest_glow, g, 0.24);
            setNightEmissive(matByName.mat_forest_glow, g, 1.55);
        }
        if (matByName.mat_waystone_decal) {
            setDayEmissive(matByName.mat_waystone_decal, g, 0.08);
            setNightEmissive(matByName.mat_waystone_decal, g, 0.85);
        }
    });

    const SQRT3_HALF = 0.8660254;
    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const hexApothemDist = (x, z) => Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * SQRT3_HALF);

    const tierRadii = [];
    for (let lv = 1; lv < elevationLevel; lv++) {
        tierRadii.push(L.R * (0.80 - (lv - 1) * 0.13));
    }

    const evalTerrainY = (x, z, footMargin = 0.05) => {
        const d = hexApothemDist(x, z);
        for (let lv = elevationLevel - 1; lv >= 1; lv--) {
            const rTier = tierRadii[lv - 1];
            if (d <= rTier * SQRT3_HALF - footMargin) return lv * L.tierH;
        }
        return 0;
    };

    const settleOnTerrace = (x, z, footRadius = 0.055) => {
        let sx = x;
        let sz = z;
        const d = hexApothemDist(sx, sz);
        for (let lv = elevationLevel - 1; lv >= 1; lv--) {
            const edgeAp = tierRadii[lv - 1] * SQRT3_HALF;
            if (d > edgeAp - footRadius && d < edgeAp + footRadius * 0.9) {
                const targetD = d < edgeAp ? edgeAp - footRadius * 1.15 : edgeAp + footRadius * 1.05;
                const ratio = targetD / Math.max(d, 1e-4);
                sx *= ratio;
                sz *= ratio;
                break;
            }
        }
        const curAp = hexApothemDist(sx, sz);
        if (curAp > L.apothemMax - footRadius) {
            const clampRatio = (L.apothemMax - footRadius) / Math.max(curAp, 1e-4);
            sx *= clampRatio;
            sz *= clampRatio;
        }
        return [sx, evalTerrainY(sx, sz, footRadius * 0.85), sz];
    };

    // ---- 1. Primary Dual-Strata Hex Plinth (Exact 1.732m width, y=0 mating plane, -0.40m skirt) ----
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.bedrockDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth + L.bedrockDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matCap));
    capMesh.position.set(0, -L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // ---- 2. Stepped Cliff Terraces (Rock body + Overhanging Mossy Turf Lip) ----
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = tierRadii[lv - 1];
        const rockH = L.tierH - 0.016;
        const tRockGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeHexPts(rTier * 0.982), rockH, 0.012, { axis: 'y', bevelSegments: 1 })
        );
        const tRockMesh = markNamedPart(makeMesh(`hex_terrace_cliff_${lv}`, tRockGeo, matRock));
        tRockMesh.position.set(0, (lv - 1) * L.tierH + rockH * 0.5 - 0.01, 0);
        animGroup.add(tRockMesh);
        tRockGeo.dispose();

        const turfH = 0.036;
        const tTurfGeo = makeBeveledExtrude(makeHexPts(rTier), turfH, 0.010, { axis: 'y', bevelSegments: 2 });
        const tTurfMesh = markNamedPart(makeMesh(`hex_terrace_turf_${lv}`, tTurfGeo, matCap));
        tTurfMesh.position.set(0, lv * L.tierH - turfH * 0.5, 0);
        animGroup.add(tTurfMesh);
        tTurfGeo.dispose();
    }

    // ---- 3. Hero Woodland Grove (Broadleaf Vinyl-Chibi Oaks & Tiered Conifers) ----
    const puffGeo = makeSmoothBlob(0.115, { wSeg: 10, hSeg: 7, amp: 0.11, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.05 });
    const pineTierGeo = makeLatheProfile([
        [0, 0],
        [0.125, 0.004],
        [0.118, 0.024],
        [0.082, 0.072],
        [0.042, 0.122],
        [0, 0.155]
    ], 9);

    const TREE_SLOTS = [
        { x: -0.35, z: -0.25, kind: 'broadleaf', s: 1.18 },
        { x: 0.34, z: -0.28, kind: 'pine', s: 1.15 },
        { x: -0.43, z: 0.17, kind: 'pine', s: 1.02 },
        { x: 0.41, z: 0.19, kind: 'broadleaf', s: 1.06 },
        { x: 0.03, z: -0.50, kind: 'pine', s: 1.08 },
        { x: -0.22, z: 0.43, kind: 'broadleaf', s: 0.92 },
        { x: 0.54, z: -0.05, kind: 'pine', s: 0.94 },
        { x: -0.54, z: -0.04, kind: 'broadleaf', s: 0.90 }
    ];

    for (let i = 0; i < treeCount; i++) {
        const slot = TREE_SLOTS[i];
        const ts = slot.s;
        const [tx, ty, tz] = settleOnTerrace(slot.x, slot.z, 0.055 * ts);
        const leanX = (rand() - 0.5) * 0.035 * ts;
        const leanZ = (rand() - 0.5) * 0.035 * ts;
        const yaw = rand() * Math.PI * 2;

        if (slot.kind === 'broadleaf') {
            const trunkH = 0.24 * ts;
            const trunkGeo = makeTaperedTube(
                [[0, -0.025, 0], [leanX * 0.4, trunkH * 0.48, leanZ * 0.4], [leanX, trunkH, leanZ]],
                [0.046 * ts, 0.030 * ts, 0.020 * ts],
                6, 7
            );
            const trunkMesh = makeMesh(`forest_oak_trunk_${i + 1}`, trunkGeo, matBark);
            trunkMesh.position.set(tx, ty, tz);
            animGroup.add(trunkMesh);
            trunkGeo.dispose();

            const cBaseY = ty + trunkH;
            const mainPuff = makeMesh(`forest_oak_canopy_main_${i + 1}`, puffGeo, matFoliageDeep);
            mainPuff.position.set(tx + leanX, cBaseY + 0.065 * ts, tz + leanZ);
            mainPuff.scale.set(1.18 * ts, 1.05 * ts, 1.14 * ts);
            mainPuff.rotation.set((rand() - 0.5) * 0.14, yaw, (rand() - 0.5) * 0.14);
            animGroup.add(mainPuff);

            const sideAng = yaw + 1.1;
            const sidePuff = makeMesh(`forest_oak_canopy_side_${i + 1}`, puffGeo, matFoliageDeep);
            sidePuff.position.set(
                tx + leanX + Math.cos(sideAng) * 0.072 * ts,
                cBaseY + 0.032 * ts,
                tz + leanZ + Math.sin(sideAng) * 0.072 * ts
            );
            sidePuff.scale.set(0.86 * ts, 0.80 * ts, 0.86 * ts);
            sidePuff.rotation.y = sideAng;
            animGroup.add(sidePuff);

            const topPuff = makeMesh(`forest_oak_canopy_crown_${i + 1}`, puffGeo, matFoliageBright);
            topPuff.position.set(
                tx + leanX - Math.cos(sideAng) * 0.038 * ts,
                cBaseY + 0.135 * ts,
                tz + leanZ - Math.sin(sideAng) * 0.038 * ts
            );
            topPuff.scale.set(0.84 * ts, 0.88 * ts, 0.82 * ts);
            topPuff.rotation.set((rand() - 0.5) * 0.12, yaw + 2.1, (rand() - 0.5) * 0.12);
            animGroup.add(topPuff);
        } else {
            const trunkH = 0.15 * ts;
            const trunkGeo = makeTaperedTube(
                [[0, -0.025, 0], [leanX * 0.5, trunkH * 0.55, leanZ * 0.5], [leanX, trunkH, leanZ]],
                [0.038 * ts, 0.028 * ts, 0.018 * ts],
                5, 7
            );
            const trunkMesh = makeMesh(`forest_pine_trunk_${i + 1}`, trunkGeo, matBark);
            trunkMesh.position.set(tx, ty, tz);
            animGroup.add(trunkMesh);
            trunkGeo.dispose();

            for (let tier = 0; tier < 3; tier++) {
                const tScale = (1.16 - tier * 0.25) * ts;
                const tY = ty + trunkH * 0.72 + tier * 0.095 * ts;
                const tMat = tier === 2 ? matFoliageBright : matFoliageDeep;
                const tierMesh = makeMesh(`forest_pine_tier_${i + 1}_${tier + 1}`, pineTierGeo, tMat);
                tierMesh.position.set(tx + leanX * (0.7 + tier * 0.2), tY, tz + leanZ * (0.7 + tier * 0.2));
                tierMesh.scale.set(tScale, (1.06 + tier * 0.10) * ts, tScale);
                tierMesh.rotation.set((rand() - 0.5) * 0.08, yaw + tier * 0.55, (rand() - 0.5) * 0.08);
                animGroup.add(tierMesh);
            }
        }
    }
    puffGeo.dispose();
    pineTierGeo.dispose();

    // ---- 4. Secondary Woodland Diorama (Boulders, Spring Pool, Stump, Luminous Mushrooms & Ferns) ----
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.082, 0)));
    const BOULDERS = [
        [-0.24, -0.04, 1.15, 0.68, 0.95],
        [0.24, -0.10, 0.92, 0.62, 1.05],
        [-0.50, -0.24, 1.05, 0.72, 0.88],
        [0.48, -0.26, 0.88, 0.60, 0.92],
        [0.34, 0.42, 0.96, 0.58, 0.84]
    ];
    for (let b = 0; b < BOULDERS.length; b++) {
        const [bx, bz, sx, sy, sz] = BOULDERS[b];
        const [px, py, pz] = settleOnTerrace(bx, bz, 0.06);
        const rock = makeMesh(`forest_boulder_${b + 1}`, boulderGeo, b % 2 === 0 ? matRock : matBedrock);
        rock.position.set(px, py + 0.025 * sy, pz);
        rock.scale.set(sx, sy, sz);
        rock.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        animGroup.add(rock);
    }
    boulderGeo.dispose();

    // Forest spring puddle (provides high-gloss PBR specular contrast)
    const [poolX, poolY, poolZ] = settleOnTerrace(0.20, 0.08, 0.085);
    const poolRimGeo = makeSmoothBlob(0.105, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.18, scaleY: 0.22, scaleZ: 0.92 });
    const poolRim = makeMesh('forest_spring_rim', poolRimGeo, matRock);
    poolRim.position.set(poolX, poolY + 0.008, poolZ);
    animGroup.add(poolRim);
    poolRimGeo.dispose();

    const poolWaterGeo = makeSmoothBlob(0.086, { wSeg: 10, hSeg: 6, amp: 0.05, scaleX: 1.12, scaleY: 0.16, scaleZ: 0.86 });
    const poolWater = markNamedPart(makeMesh('forest_spring_pool', poolWaterGeo, matWater, false));
    poolWater.position.set(poolX, poolY + 0.018, poolZ);
    animGroup.add(poolWater);
    poolWaterGeo.dispose();

    // Carved woodland stump & glowing forest mushrooms
    const [stumpX, stumpY, stumpZ] = settleOnTerrace(-0.26, 0.18, 0.06);
    const stumpGeo = makeLatheProfile([
        [0, -0.018],
        [0.066, -0.018],
        [0.054, 0.018],
        [0.044, 0.062],
        [0.047, 0.072],
        [0, 0.074]
    ], 9);
    const stumpMesh = markNamedPart(makeMesh('forest_stump', stumpGeo, matBark));
    stumpMesh.position.set(stumpX, stumpY, stumpZ);
    animGroup.add(stumpMesh);
    stumpGeo.dispose();

    const mushCapGeo = makeLatheProfile([
        [0, 0],
        [0.026, 0.002],
        [0.024, 0.012],
        [0.014, 0.022],
        [0, 0.026]
    ], 8);
    const mushStemGeo = makeTaperedTube([[0, -0.01, 0], [0, 0.026, 0]], [0.008, 0.006], 4, 6);
    for (let m = 0; m < 3; m++) {
        const ma = m * 2.15 + 0.5;
        const mr = 0.062 + (m % 2) * 0.018;
        const ms = 0.82 + m * 0.18;
        const mx = stumpX + Math.cos(ma) * mr;
        const mz = stumpZ + Math.sin(ma) * mr;
        const my = evalTerrainY(mx, mz, 0.02);
        const mStem = makeMesh(`forest_mushroom_stem_${m + 1}`, mushStemGeo, matWoodTrim, false);
        mStem.position.set(mx, my, mz);
        mStem.scale.setScalar(ms);
        const mCap = makeMesh(`forest_mushroom_cap_${m + 1}`, mushCapGeo, matGlow, false);
        mCap.position.set(mx, my + 0.022 * ms, mz);
        mCap.scale.setScalar(ms);
        animGroup.add(mStem, mCap);
    }
    mushCapGeo.dispose();
    mushStemGeo.dispose();

    // Ground fern/grass tufts for 4-view richness
    const FERN_POS = [
        [-0.14, -0.34],
        [0.18, -0.36],
        [-0.38, -0.02],
        [0.36, 0.02]
    ];
    for (let f = 0; f < FERN_POS.length; f++) {
        const [fx, fy, fz] = settleOnTerrace(FERN_POS[f][0], FERN_POS[f][1], 0.045);
        const fern = makeGroundFoliageClump(`forest_fern_clump_${f + 1}`, f % 2 === 0 ? matFoliageBright : matFoliageDeep, {
            blades: 5, width: 0.042, height: 0.075, tiltDeg: 28, shadow: false
        });
        fern.position.set(fx, fy - 0.008, fz);
        fern.rotation.y = rand() * Math.PI * 2;
        animGroup.add(fern);
    }

    // ---- 5. Conditional Woodland Trail, Waystone & Lantern Post (Structure Toggle) ----
    if (hasForestPath) {
        const PATH_STONES = [
            [0.00, 0.56, 0.13, 0.09],
            [-0.04, 0.42, 0.11, 0.08],
            [0.03, 0.29, 0.12, 0.085],
            [-0.02, 0.16, 0.10, 0.08],
            [0.06, -0.22, 0.11, 0.08]
        ];
        for (let p = 0; p < PATH_STONES.length; p++) {
            const [px0, pz0, pw, pd] = PATH_STONES[p];
            const py = evalTerrainY(px0, pz0, 0.03);
            const slabGeo = makeRoundedBox(pw, 0.028, pd, 0.010, { segments: 2, smoothness: 2.3 });
            const slab = makeMesh(`forest_path_stone_${p + 1}`, slabGeo, matStonePath);
            slab.position.set(px0, py + 0.006, pz0);
            slab.rotation.y = (p % 2 === 0 ? 0.18 : -0.22) + (rand() - 0.5) * 0.15;
            animGroup.add(slab);
            slabGeo.dispose();
        }

        // Miniature wooden trail lantern post
        const [lpX, lpY, lpZ] = settleOnTerrace(0.18, 0.34, 0.05);
        const postGeo = makeTaperedTube([[0, -0.02, 0], [0, 0.26, 0]], [0.020, 0.015], 5, 7);
        const postMesh = markNamedPart(makeMesh('forest_lantern_post', postGeo, matWoodTrim));
        postMesh.position.set(lpX, lpY, lpZ);
        animGroup.add(postMesh);
        postGeo.dispose();

        const armGeo = makeTaperedTube([[0, 0, 0], [-0.085, 0.012, 0]], [0.013, 0.010], 4, 6);
        const armMesh = makeMesh('forest_lantern_arm', armGeo, matWoodTrim);
        armMesh.position.set(lpX, lpY + 0.235, lpZ);
        animGroup.add(armMesh);
        armGeo.dispose();

        const lCapGeo = makeLatheProfile([[0, 0], [0.034, 0.002], [0.022, 0.022], [0, 0.030]], 8);
        const lCap = makeMesh('forest_lantern_cap', lCapGeo, matBrass);
        lCap.position.set(lpX - 0.072, lpY + 0.212, lpZ);
        animGroup.add(lCap);
        lCapGeo.dispose();

        const lCoreGeo = makeRoundedBox(0.040, 0.052, 0.040, 0.012, { segments: 2, smoothness: 2.3 });
        const lCore = markNamedPart(makeMesh('forest_lantern_core', lCoreGeo, matGlow, false));
        lCore.position.set(lpX - 0.072, lpY + 0.188, lpZ);
        animGroup.add(lCore);
        lCoreGeo.dispose();

        const lBaseGeo = makeLatheProfile([[0, 0], [0.026, 0.004], [0.022, 0.014], [0, 0.016]], 8);
        const lBase = makeMesh('forest_lantern_base', lBaseGeo, matBrass);
        lBase.position.set(lpX - 0.072, lpY + 0.154, lpZ);
        animGroup.add(lBase);
        lBaseGeo.dispose();

        // Carved circular waystone with leaf emblem decal
        const [wsX, wsY, wsZ] = settleOnTerrace(-0.18, 0.44, 0.065);
        const wsGeo = makeLatheProfile([
            [0, -0.015],
            [0.078, -0.015],
            [0.074, 0.028],
            [0.066, 0.038],
            [0, 0.038]
        ], 12);
        const wsMesh = markNamedPart(makeMesh('forest_waystone', wsGeo, matStonePath));
        wsMesh.position.set(wsX, wsY, wsZ);
        animGroup.add(wsMesh);
        wsGeo.dispose();

        mountSurfaceDecal('forest_waystone_emblem', wsMesh, matWaystoneDecal, [0.11, 0.11], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // ---- 6. Dynamic Tile Center Socket & Analytical Colliders ----
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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