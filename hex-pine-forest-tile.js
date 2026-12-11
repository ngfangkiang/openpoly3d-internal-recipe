// Asset: hex_pine_forest_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z Hex Strategy Tile (1.732m flat-to-flat, y=0 mating plane, -0.40m bedrock skirt)
// Layered vinyl-chibi pine grove, stepped moss/stone terraces, forest trail lantern & woodland scatter

export const meta = {
    id: 'hex_pine_forest_tile',
    name: 'Hex Pine Forest Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'strategy', 'forest', 'pine', 'woods', 'nature', 'biome'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_summer', options: ['emerald_summer', 'autumn_amber', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        treeCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasForestTrail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Pine Grove', values: { season: 'emerald_summer', accentColor: '', elevationLevel: 2, treeCount: 5, hasForestTrail: true, nightMode: false } },
        compact_min: { label: 'Lowland Clearing', values: { season: 'emerald_summer', accentColor: '', elevationLevel: 1, treeCount: 3, hasForestTrail: false, nightMode: false } },
        grand_max: { label: 'Autumn Highland Woods', values: { season: 'autumn_amber', accentColor: '', elevationLevel: 4, treeCount: 7, hasForestTrail: true, nightMode: false } },
        night_or_state: { label: 'Winter Lantern Dusk', values: { season: 'winter_frost', accentColor: '#FF9E2C', elevationLevel: 2, treeCount: 6, hasForestTrail: true, nightMode: true } },
        alt_silhouette: { label: 'Wild Autumn Ridge', values: { season: 'autumn_amber', accentColor: '#FF9E2C', elevationLevel: 3, treeCount: 4, hasForestTrail: false, nightMode: false } }
    },
    relatedAssets: ['hex_mountain_pass_tile', 'hex_river_crossing_tile', 'hex_lumber_camp_tile', 'hex_watchtower_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeRoundedBox,
        makeFaceted, makeGroundFoliageClump, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_summer', 'autumn_amber', 'winter_frost'], 'emerald_summer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const treeCount = clampInt(options.treeCount, 3, 7, 5);
    const hasForestTrail = options.hasForestTrail !== undefined ? Boolean(options.hasForestTrail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, elevationLevel, treeCount, hasForestTrail, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        emerald_summer: {
            bedrock: '#464D56', cap: '#529E44', rock: '#76808B', bark: '#6E4726',
            pineDeep: '#245B38', pineCrown: '#3B844E', wood: '#9C6B3F',
            mushroom: '#C93B4B', stem: '#F2E6D0', brass: '#D4A24C', glow: '#FF9E2C'
        },
        autumn_amber: {
            bedrock: '#49454A', cap: '#8A8B3E', rock: '#7B746D', bark: '#5F3B20',
            pineDeep: '#2F643E', pineCrown: '#C46B2E', wood: '#8F5B32',
            mushroom: '#D85A36', stem: '#F5E7CE', brass: '#D4A24C', glow: '#FFB347'
        },
        winter_frost: {
            bedrock: '#465464', cap: '#E8F2FA', rock: '#788A9C', bark: '#593F2E',
            pineDeep: '#24524E', pineCrown: '#CFE3EE', wood: '#836148',
            mushroom: '#B94658', stem: '#EFE8DC', brass: '#CFA45A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_summer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        tierH,
        topY,
        elevationLevel,
        treeCount,
        hasForestTrail: hasForestTrail ? 1 : 0
    });

    const weather = roleProfile.weatheringPreset || 'subtle';
    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: weather
    });
    const matCap = makeMat('mat_hex_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.85, metalness: 0.02, aoMode: 'warm'
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone', weathering: weather
    });
    const matBark = makeMat('mat_pine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matPineDeep = makeMat('mat_pine_deep', 'primary_surface', {
        color: pal.pineDeep, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matPineCrown = makeMat('mat_pine_crown', 'secondary_trim', {
        color: pal.pineCrown, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matWood = makeMat('mat_wood_trim', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matMushroom = makeMat('mat_mushroom_cap', 'cloth_accent', {
        color: pal.mushroom, roughness: 0.36, metalness: 0.04
    });
    const matStem = makeMat('mat_mushroom_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.62, metalness: 0.02
    });
    const matBrass = makeMat('mat_metal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_summer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_cap) matByName.mat_hex_cap.color.set(p.cap);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_pine_bark) matByName.mat_pine_bark.color.set(p.bark);
        if (matByName.mat_pine_deep) matByName.mat_pine_deep.color.set(p.pineDeep);
        if (matByName.mat_pine_crown) matByName.mat_pine_crown.color.set(p.pineCrown);
        if (matByName.mat_wood_trim) matByName.mat_wood_trim.color.set(p.wood);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.mushroom);
        if (matByName.mat_mushroom_stem) matByName.mat_mushroom_stem.color.set(p.stem);
        if (matByName.mat_metal_brass) matByName.mat_metal_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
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

    const hexDist = (x, z) => Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);
    const tierRadius = (lv) => L.R * (0.84 - (lv - 1) * 0.13);
    const evalGroundY = (x, z, margin = 0.05) => {
        const d = hexDist(x, z);
        for (let lv = L.elevationLevel - 1; lv >= 1; lv--) {
            if (d <= tierRadius(lv) * 0.8660254 - margin) return lv * L.tierH;
        }
        return 0;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.990), 0.06, 0.014, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matCap));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = tierRadius(lv);
        const rockTierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.018, 0.014, { axis: 'y', bevelSegments: 2 }));
        const rockTierMesh = markNamedPart(makeMesh(`hex_terrace_rock_${lv}`, rockTierGeo, matRock));
        rockTierMesh.position.set(0, (lv - 0.5) * L.tierH - 0.008, 0);
        animGroup.add(rockTierMesh);
        rockTierGeo.dispose();

        const mossTierGeo = makeBeveledExtrude(makeHexPts(rTier * 0.968), 0.036, 0.010, { axis: 'y', bevelSegments: 2 });
        const mossTierMesh = markNamedPart(makeMesh(`hex_terrace_cap_${lv}`, mossTierGeo, matCap));
        mossTierMesh.position.set(0, lv * L.tierH - 0.014, 0);
        animGroup.add(mossTierMesh);
        mossTierGeo.dispose();
    }

    const buildBoughGeo = (rBot, rTop, h) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [rBot * 0.70, 0.004],
        [rBot, h * 0.14],
        [rBot * 0.84, h * 0.38],
        [rBot * 0.56, h * 0.68],
        [rTop, h * 0.94],
        [0, h]
    ], 10)));

    const buildTrunkGeo = (rBot, rTop, h) => makeLatheProfile([
        [0, 0],
        [rBot * 1.32, 0],
        [rBot * 1.04, h * 0.18],
        [rBot * 0.86, h * 0.55],
        [rTop, h],
        [0, h]
    ], 8);

    const treeSlots = [
        { x: -0.34, z: -0.26, s: 1.18, tiers: 4 },
        { x: 0.32, z: -0.24, s: 1.02, tiers: 3 },
        { x: -0.36, z: 0.24, s: 0.92, tiers: 3 },
        { x: 0.36, z: 0.22, s: 1.08, tiers: 4 },
        { x: 0.02, z: -0.44, s: 0.96, tiers: 3 },
        { x: -0.14, z: 0.44, s: 0.82, tiers: 3 },
        { x: 0.48, z: -0.02, s: 0.86, tiers: 3 }
    ];

    for (let i = 0; i < L.treeCount; i++) {
        const slot = treeSlots[i];
        const gy = evalGroundY(slot.x, slot.z, 0.08);
        const s = slot.s;
        const trunkH = 0.22 * s;
        const rTrunk = 0.036 * s;
        const tiltX = (rand() - 0.5) * 0.07;
        const tiltZ = (rand() - 0.5) * 0.07;
        const yaw = rand() * Math.PI * 2;

        const tGeo = buildTrunkGeo(rTrunk, rTrunk * 0.58, trunkH);
        const trunk = markNamedPart(makeMesh(`pine_trunk_${i + 1}`, tGeo, matBark));
        trunk.position.set(slot.x, gy - 0.018, slot.z);
        trunk.rotation.set(tiltX, yaw, tiltZ);
        animGroup.add(trunk);
        tGeo.dispose();

        let curY = gy + trunkH * 0.54;
        for (let t = 0; t < slot.tiers; t++) {
            const frac = t / (slot.tiers - 1);
            const rBot = (0.155 - frac * 0.072) * s;
            const rTop = t === slot.tiers - 1 ? 0.008 : rBot * 0.28;
            const bH = (0.155 - frac * 0.022) * s;
            const bGeo = buildBoughGeo(rBot, rTop, bH);
            const isTopCrown = t >= slot.tiers - 1 || (slot.tiers === 4 && t === 2);
            const bMesh = makeMesh(`pine_bough_${i + 1}_${t + 1}`, bGeo, isTopCrown ? matPineCrown : matPineDeep);
            bMesh.position.set(slot.x + tiltZ * (curY - gy) * 0.35, curY, slot.z - tiltX * (curY - gy) * 0.35);
            bMesh.rotation.set(tiltX * 0.7, yaw + t * 0.52, tiltZ * 0.7);
            animGroup.add(bMesh);
            bGeo.dispose();
            curY += bH * 0.62;
        }
    }

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.105, 0)));
    const boulderSlots = [
        [-0.50, -0.04, 1.15, 0.68, 0.95],
        [0.18, 0.42, 0.95, 0.62, 0.88],
        [-0.18, -0.50, 0.85, 0.58, 0.92],
        [0.44, -0.34, 0.82, 0.64, 0.78]
    ];
    for (let i = 0; i < boulderSlots.length; i++) {
        const [bx, bz, sx, sy, sz] = boulderSlots[i];
        const by = evalGroundY(bx, bz, 0.05);
        const bMesh = makeMesh(`forest_boulder_${i + 1}`, rockGeo, matRock);
        bMesh.position.set(bx, by + 0.024 * sy, bz);
        bMesh.scale.set(sx, sy, sz);
        bMesh.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.3);
        animGroup.add(bMesh);
    }
    rockGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.048, 0));
    for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2 + 0.35;
        const pr = 0.58 + (p % 2) * 0.06;
        const px = Math.cos(pa) * pr;
        const pz = Math.sin(pa) * pr;
        const py = evalGroundY(px, pz, 0.03);
        const peb = makeMesh(`hex_edge_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(px, py + 0.010, pz);
        peb.scale.set(1.15, 0.52, 0.88);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const fernSlots = [
        [-0.22, -0.10, 0.14],
        [0.24, -0.06, 0.13],
        [-0.08, 0.28, 0.12],
        [0.26, 0.34, 0.11]
    ];
    for (let f = 0; f < fernSlots.length; f++) {
        const [fx, fz, fh] = fernSlots[f];
        const fy = evalGroundY(fx, fz, 0.04);
        const fern = makeGroundFoliageClump(`forest_fern_${f + 1}`, f % 2 === 0 ? matPineDeep : matPineCrown, {
            blades: 6, width: 0.042, height: fh, tiltDeg: 32
        });
        fern.position.set(fx, fy - 0.012, fz);
        fern.rotation.y = f * 1.15;
        animGroup.add(fern);
    }

    const mushCapGeo = makeLatheProfile([
        [0, 0], [0.020, 0.002], [0.026, 0.009], [0.022, 0.020], [0.010, 0.026], [0, 0.028]
    ], 10);
    const mushStemGeo = makeLatheProfile([
        [0, 0], [0.009, 0], [0.007, 0.014], [0.006, 0.026], [0, 0.026]
    ], 8);
    const mushSlots = [
        [-0.24, -0.20, 1.05],
        [-0.20, -0.24, 0.78],
        [0.22, 0.16, 0.92]
    ];
    for (let m = 0; m < mushSlots.length; m++) {
        const [mx, mz, ms] = mushSlots[m];
        const my = evalGroundY(mx, mz, 0.03);
        const st = makeMesh(`woodland_mushroom_stem_${m + 1}`, mushStemGeo, matStem);
        st.position.set(mx, my - 0.006, mz);
        st.scale.setScalar(ms);
        const cp = makeMesh(`woodland_mushroom_cap_${m + 1}`, mushCapGeo, matMushroom);
        cp.position.set(mx, my + 0.016 * ms, mz);
        cp.scale.setScalar(ms);
        cp.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
        animGroup.add(st, cp);
    }
    mushCapGeo.dispose();
    mushStemGeo.dispose();

    if (hasForestTrail) {
        const stoneGeo = makeRoundedBox(0.11, 0.026, 0.085, 0.010, { segments: 2, smoothness: 2.2 });
        const trailPts = [
            [-0.14, 0.56, 0.25],
            [-0.08, 0.36, -0.18],
            [-0.02, 0.16, 0.12],
            [0.08, -0.14, -0.28],
            [0.16, -0.36, 0.20]
        ];
        for (let s = 0; s < trailPts.length; s++) {
            const [sx, sz, sRot] = trailPts[s];
            const sy = evalGroundY(sx, sz, 0.04);
            const stMesh = makeMesh(`trail_stepping_stone_${s + 1}`, stoneGeo, matRock);
            stMesh.position.set(sx, sy + 0.004, sz);
            stMesh.rotation.y = sRot;
            animGroup.add(stMesh);
        }
        stoneGeo.dispose();

        const stX = -0.18;
        const stZ = 0.08;
        const stY = evalGroundY(stX, stZ, 0.05);
        const stumpGeo = makeLatheProfile([
            [0, 0], [0.068, 0], [0.052, 0.026], [0.048, 0.075], [0, 0.075]
        ], 10);
        const stump = markNamedPart(makeMesh('forest_cut_stump', stumpGeo, matBark));
        stump.position.set(stX, stY - 0.012, stZ);
        animGroup.add(stump);
        stumpGeo.dispose();

        const stumpTopGeo = makeLatheProfile([
            [0, 0], [0.042, 0], [0.042, 0.008], [0, 0.008]
        ], 10);
        const stumpTop = makeMesh('forest_stump_rings', stumpTopGeo, matWood);
        stumpTop.position.set(stX, stY + 0.061, stZ);
        animGroup.add(stumpTop);
        stumpTopGeo.dispose();

        const postX = 0.18;
        const postZ = 0.06;
        const postY = evalGroundY(postX, postZ, 0.05);
        const postGeo = makeRoundedBox(0.028, 0.24, 0.028, 0.006, { segments: 2, smoothness: 2.2 });
        const post = markNamedPart(makeMesh('trail_lantern_post', postGeo, matWood));
        post.position.set(postX, postY + 0.105, postZ);
        animGroup.add(post);
        postGeo.dispose();

        const armGeo = makeRoundedBox(0.085, 0.020, 0.022, 0.005, { segments: 2, smoothness: 2.2 });
        const arm = makeMesh('trail_lantern_arm', armGeo, matWood);
        arm.position.set(postX - 0.032, postY + 0.210, postZ);
        animGroup.add(arm);
        armGeo.dispose();

        const capLGeo = makeLatheProfile([
            [0, 0], [0.032, 0], [0.024, 0.016], [0.008, 0.026], [0, 0.028]
        ], 8);
        const lCap = makeMesh('trail_lantern_cap', capLGeo, matBrass);
        lCap.position.set(postX - 0.064, postY + 0.184, postZ);
        animGroup.add(lCap);
        capLGeo.dispose();

        const lGlassGeo = makeLatheProfile([
            [0, 0], [0.022, 0], [0.024, 0.024], [0.020, 0.046], [0, 0.046]
        ], 8);
        const lGlass = makeMesh('trail_lantern_glass', lGlassGeo, matGlass, false);
        lGlass.position.set(postX - 0.064, postY + 0.140, postZ);
        animGroup.add(lGlass);
        lGlassGeo.dispose();

        const lCoreGeo = makeLatheProfile([
            [0, 0], [0.012, 0.004], [0.013, 0.018], [0.008, 0.030], [0, 0.032]
        ], 8);
        const lCore = markNamedPart(makeMesh('trail_lantern_core', lCoreGeo, matGlow, false));
        lCore.position.set(postX - 0.064, postY + 0.146, postZ);
        animGroup.add(lCore);
        lCoreGeo.dispose();

        const lBaseGeo = makeLatheProfile([
            [0, 0], [0.026, 0], [0.024, 0.012], [0, 0.012]
        ], 8);
        const lBase = makeMesh('trail_lantern_base', lBaseGeo, matBrass);
        lBase.position.set(postX - 0.064, postY + 0.130, postZ);
        animGroup.add(lBase);
        lBaseGeo.dispose();
    } else {
        const rx = 0.16;
        const rz = -0.06;
        const ry = evalGroundY(rx, rz, 0.05);
        const runeStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11, 0.22, 0.075, 0.018, { segments: 2, taper: 0.72 })));
        const runeStone = markNamedPart(makeMesh('forest_runestone', runeStoneGeo, matRock));
        runeStone.position.set(rx, ry + 0.095, rz);
        runeStone.rotation.set(0.05, -0.45, -0.06);
        animGroup.add(runeStone);
        runeStoneGeo.dispose();

        const glyphGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
        const glyph = markNamedPart(makeMesh('forest_runestone_core', glyphGeo, matGlow, false));
        glyph.position.set(rx - 0.014, ry + 0.115, rz + 0.026);
        glyph.scale.set(0.75, 1.35, 0.65);
        glyph.rotation.y = -0.45;
        animGroup.add(glyph);
        glyphGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}