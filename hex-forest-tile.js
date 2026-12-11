// Asset: hex_forest_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z Hex Strategy Forest Tile (1.732m flat-to-flat, y=0 mating plane, -0.40m dual-strata skirt)
// Features stepped mossy terraces, mixed broadleaf/pine vinyl groves, optional clearing trail & runestone shrine.

export const meta = {
    id: 'hex_forest_tile',
    name: 'Hex Forest Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness', 'forest_cover'],
    sceneTags: ['hex', 'tile', 'strategy', 'forest', 'woods', 'elven', 'biome', 'nature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_summer', options: ['emerald_summer', 'autumn_amber', 'winter_pine', 'mystic_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        treeCount: { type: 'number', group: 'structure', default: 5, min: 2, max: 8, step: 1 },
        hasClearingPath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Woodland Grove', values: { season: 'emerald_summer', accentColor: '', elevationLevel: 2, treeCount: 5, hasClearingPath: true, nightMode: false } },
        compact_min: { label: 'Low Wild Glade', values: { season: 'emerald_summer', accentColor: '', elevationLevel: 1, treeCount: 2, hasClearingPath: false, nightMode: false } },
        grand_max: { label: 'Autumn Highland Canopy', values: { season: 'autumn_amber', accentColor: '', elevationLevel: 4, treeCount: 8, hasClearingPath: true, nightMode: false } },
        night_or_state: { label: 'Twilight Rune Forest', values: { season: 'mystic_twilight', accentColor: '#00E5FF', elevationLevel: 3, treeCount: 6, hasClearingPath: true, nightMode: true } },
        alt_silhouette: { label: 'Frosted Pine Ridge', values: { season: 'winter_pine', accentColor: '#FF9E2C', elevationLevel: 3, treeCount: 4, hasClearingPath: false, nightMode: false } }
    },
    relatedAssets: ['hex_mountain_tile', 'hex_river_crossing_tile', 'hex_meadow_plains_tile', 'hex_ancient_ruins_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeGroundFoliageClump,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_summer', 'autumn_amber', 'winter_pine', 'mystic_twilight'], 'emerald_summer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const treeCount = clampInt(options.treeCount, 2, 8, 5);
    const hasClearingPath = options.hasClearingPath !== undefined ? Boolean(options.hasClearingPath) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, elevationLevel, treeCount, hasClearingPath, nightMode });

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
        emerald_summer: {
            bedrock: '#464C56', soil: '#6B4E35', cap: '#56A846', rock: '#7A828E',
            bark: '#7B5232', foliageDark: '#2E6F40', foliageBright: '#58B34C',
            mushroom: '#D9483B', brass: '#D4A24C', water: '#52B4D8', glow: '#66FF99'
        },
        autumn_amber: {
            bedrock: '#4A4348', soil: '#6E472B', cap: '#7E913B', rock: '#7D7872',
            bark: '#6A4326', foliageDark: '#C45B2C', foliageBright: '#E89B35',
            mushroom: '#C93B4B', brass: '#D4A24C', water: '#589AB5', glow: '#FF9E2C'
        },
        winter_pine: {
            bedrock: '#495566', soil: '#5A555C', cap: '#E8F2FA', rock: '#7E8E9E',
            bark: '#5E4638', foliageDark: '#2A594A', foliageBright: '#DDEAF4',
            mushroom: '#B84A58', brass: '#C4A564', water: '#8FD3F4', glow: '#7EE8FF'
        },
        mystic_twilight: {
            bedrock: '#343648', soil: '#4A3B52', cap: '#36755D', rock: '#5A6075',
            bark: '#4F3B4A', foliageDark: '#23595C', foliageBright: '#47A896',
            mushroom: '#C84B9E', brass: '#C9A45C', water: '#469DC9', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_summer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        rOuter: 1.0,
        skirtDepth: 0.40,
        bedrockDepth: 0.34,
        capDepth: 0.068,
        tierH,
        topY,
        maxApothem: 0.74,
        elevationLevel,
        treeCount,
        hasClearingPath
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matCap = makeMat('mat_hex_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.85, metalness: 0.02
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matBark = makeMat('mat_hex_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matFoliageDark = makeMat('mat_hex_foliage_dark', 'primary_surface', {
        color: pal.foliageDark, roughness: 0.78, metalness: 0.02
    });
    const matFoliageBright = makeMat('mat_hex_foliage_bright', 'cloth_accent', {
        color: pal.foliageBright, roughness: 0.74, metalness: 0.02
    });
    const matMushroom = makeMat('mat_hex_mushroom', 'secondary_trim', {
        color: pal.mushroom, roughness: 0.36, metalness: 0.04
    });
    const matCream = makeMat('mat_hex_cream', 'organic_skin', {
        color: '#FFF2DC', roughness: 0.52, metalness: 0.02
    });
    const matBrass = makeMat('mat_hex_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matWater = makeMat('mat_hex_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.84, depthWrite: false
    });
    const matGlow = makeMat('mat_hex_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });
    const matRuneDecal = makeCanvasDecal('mat_hex_rune_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: 'rgba(0,0,0,0)',
            primaryColor: glowHex,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, {
        size: 256, roughness: 0.32, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_summer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_cap) matByName.mat_hex_cap.color.set(p.cap);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_hex_bark) matByName.mat_hex_bark.color.set(p.bark);
        if (matByName.mat_hex_foliage_dark) matByName.mat_hex_foliage_dark.color.set(p.foliageDark);
        if (matByName.mat_hex_foliage_bright) matByName.mat_hex_foliage_bright.color.set(p.foliageBright);
        if (matByName.mat_hex_mushroom) matByName.mat_hex_mushroom.color.set(p.mushroom);
        if (matByName.mat_hex_brass) matByName.mat_hex_brass.color.set(p.brass);
        if (matByName.mat_hex_water) matByName.mat_hex_water.color.set(p.water);
        if (matByName.mat_hex_glow) {
            matByName.mat_hex_glow.color.set(g);
            setDayEmissive(matByName.mat_hex_glow, g, 0.30);
            setNightEmissive(matByName.mat_hex_glow, g, 1.60);
        }
        if (matByName.mat_hex_rune_decal) {
            setDayEmissive(matByName.mat_hex_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_hex_rune_decal, g, 1.25);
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

    const clampToHex = (x, z, rProp) => {
        const limit = Math.max(0.18, L.maxApothem - rProp);
        const d = hexApothemDist(x, z);
        if (d <= limit || d < 1e-5) return [x, z];
        const k = limit / d;
        return [x * k, z * k];
    };

    const tierRadius = (lv) => L.rOuter * (0.80 - (lv - 1) * 0.12);

    const getGroundY = (x, z, rFoot = 0.04) => {
        const d = hexApothemDist(x, z);
        for (let lv = L.elevationLevel - 1; lv >= 1; lv--) {
            if (d <= tierRadius(lv) * SQRT3_HALF - rFoot) return lv * L.tierH;
        }
        return 0;
    };

    const bedrockGeo = makeBeveledExtrude(makeHexPts(L.rOuter), L.bedrockDepth, 0.014, { axis: 'y', bevelSegments: 2 });
    const bedrockMesh = markNamedPart(makeMesh('hex_bedrock_skirt', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, -L.skirtDepth + L.bedrockDepth * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rOuter * 0.995), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_forest_cap', capGeo, matCap));
    capMesh.position.set(0, -L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = tierRadius(lv);
        const cliffH = L.tierH - 0.008;
        const cliffGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), cliffH, 0.012, { axis: 'y', bevelSegments: 1 }));
        const cliffMesh = markNamedPart(makeMesh(`hex_cliff_terrace_${lv}`, cliffGeo, matRock));
        cliffMesh.position.set(0, (lv - 1) * L.tierH - 0.016 + cliffH * 0.5, 0);
        animGroup.add(cliffMesh);
        cliffGeo.dispose();

        const turfH = 0.032;
        const turfGeo = makeBeveledExtrude(makeHexPts(rTier * 1.012), turfH, 0.010, { axis: 'y', bevelSegments: 2 });
        const turfMesh = markNamedPart(makeMesh(`hex_terrace_turf_${lv}`, turfGeo, matCap));
        turfMesh.position.set(0, lv * L.tierH - turfH * 0.5, 0);
        animGroup.add(turfMesh);
        turfGeo.dispose();
    }

    const trunkGeo = makeLatheProfile([
        [0, 0], [0.056, 0], [0.044, 0.035], [0.030, 0.14], [0.024, 0.24], [0, 0.24]
    ], 8);
    const pineTierGeo = makeLatheProfile([
        [0, 0], [0.145, 0.01], [0.135, 0.035], [0.072, 0.125], [0.016, 0.195], [0, 0.205]
    ], 8);
    const oakPuffGeo = makeSmoothBlob(0.135, { wSeg: 9, hSeg: 7, amp: 0.11, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.04 });

    const treeSlots = [
        [-0.44, -0.26, 1.15, 'oak'],
        [0.42, -0.30, 1.12, 'pine'],
        [-0.48, 0.26, 1.02, 'pine'],
        [0.46, 0.24, 1.05, 'oak'],
        [-0.14, -0.52, 0.96, 'pine'],
        [0.24, -0.50, 0.92, 'oak'],
        [-0.28, 0.48, 0.94, 'oak'],
        [0.28, 0.46, 0.90, 'pine']
    ];

    for (let i = 0; i < L.treeCount; i++) {
        const [rawX, rawZ, tScale, kind] = treeSlots[i % treeSlots.length];
        const rCanopy = 0.155 * tScale;
        const [tx, tz] = clampToHex(rawX, rawZ, rCanopy);
        const gy = getGroundY(tx, tz, 0.05);
        const tiltX = (rand() - 0.5) * 0.09;
        const tiltZ = (rand() - 0.5) * 0.09;
        const yaw = rand() * Math.PI * 2;

        const trunk = markNamedPart(makeMesh(`hex_tree_trunk_${i + 1}`, trunkGeo, matBark));
        trunk.position.set(tx, gy - 0.025, tz);
        trunk.scale.set(tScale, tScale * (kind === 'oak' ? 1.05 : 0.92), tScale);
        trunk.rotation.set(tiltX, yaw, tiltZ);
        animGroup.add(trunk);

        if (kind === 'oak') {
            const cMain = makeMesh(`hex_oak_canopy_main_${i + 1}`, oakPuffGeo, matFoliageDark);
            cMain.position.set(tx, gy + 0.24 * tScale, tz);
            cMain.scale.set(1.06 * tScale, 1.02 * tScale, 1.04 * tScale);
            cMain.rotation.set(tiltX, yaw, tiltZ);
            animGroup.add(cMain);

            const cCrown = makeMesh(`hex_oak_canopy_crown_${i + 1}`, oakPuffGeo, matFoliageBright);
            cCrown.position.set(tx + Math.cos(yaw) * 0.04 * tScale, gy + 0.34 * tScale, tz + Math.sin(yaw) * 0.04 * tScale);
            cCrown.scale.set(0.76 * tScale, 0.78 * tScale, 0.76 * tScale);
            animGroup.add(cCrown);

            const cSide = makeMesh(`hex_oak_canopy_side_${i + 1}`, oakPuffGeo, i % 2 === 0 ? matFoliageBright : matFoliageDark);
            cSide.position.set(tx - Math.cos(yaw) * 0.055 * tScale, gy + 0.21 * tScale, tz - Math.sin(yaw) * 0.055 * tScale);
            cSide.scale.set(0.66 * tScale, 0.64 * tScale, 0.66 * tScale);
            animGroup.add(cSide);
        } else {
            const tierSpecs = [
                { dy: 0.11, sXZ: 1.08, sY: 0.95, mat: matFoliageDark },
                { dy: 0.22, sXZ: 0.84, sY: 0.92, mat: matFoliageDark },
                { dy: 0.33, sXZ: 0.58, sY: 0.94, mat: matFoliageBright }
            ];
            for (const [ti, ts] of tierSpecs.entries()) {
                const bough = makeMesh(`hex_pine_tier_${i + 1}_${ti + 1}`, pineTierGeo, ts.mat);
                bough.position.set(tx, gy + ts.dy * tScale, tz);
                bough.scale.set(ts.sXZ * tScale, ts.sY * tScale, ts.sXZ * tScale);
                bough.rotation.set(tiltX * 0.8, yaw + ti * 0.6, tiltZ * 0.8);
                animGroup.add(bough);
            }
        }
    }
    trunkGeo.dispose();
    pineTierGeo.dispose();
    oakPuffGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11, 0)));
    const bushGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    const budGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
    const mushStemGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.012, 0.042], [0, 0.045]], 6);
    const mushCapGeo = makeLatheProfile([[0, 0], [0.042, 0.004], [0.038, 0.022], [0.018, 0.036], [0, 0.038]], 8);

    const rockCoords = [
        [-0.56, -0.02, 1.10],
        [0.54, -0.04, 1.00],
        [0.08, -0.58, 0.95],
        [-0.08, 0.56, 0.88],
        [0.34, 0.42, 0.82]
    ];
    for (const [ri, [rx, rz, rs]] of rockCoords.entries()) {
        const [cx, cz] = clampToHex(rx, rz, 0.11 * rs);
        const gy = getGroundY(cx, cz, 0.05);
        const rMesh = makeMesh(`hex_moss_boulder_${ri + 1}`, rockGeo, ri % 2 === 0 ? matRock : matBedrock);
        rMesh.position.set(cx, gy + 0.02 * rs, cz);
        rMesh.scale.set(1.15 * rs, 0.68 * rs, 0.94 * rs);
        rMesh.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.3);
        animGroup.add(rMesh);
    }

    const bushCoords = [
        [-0.36, -0.08],
        [0.36, 0.08],
        [-0.22, -0.38],
        [0.22, 0.36]
    ];
    for (const [bi, [bx, bz]] of bushCoords.entries()) {
        const [cx, cz] = clampToHex(bx, bz, 0.09);
        const gy = getGroundY(cx, cz, 0.04);
        const bMesh = makeMesh(`hex_forest_bush_${bi + 1}`, bushGeo, bi % 2 === 0 ? matFoliageBright : matFoliageDark);
        bMesh.position.set(cx, gy + 0.032, cz);
        bMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(bMesh);

        const fern = makeGroundFoliageClump(`hex_fern_clump_${bi + 1}`, matFoliageBright, {
            blades: 5, width: 0.038, height: 0.085, tiltDeg: 34
        });
        fern.position.set(cx + (bi % 2 === 0 ? 0.05 : -0.05), gy - 0.008, cz + 0.04);
        animGroup.add(fern);
    }

    if (L.hasClearingPath) {
        const stepGeo = makeRoundedBox(0.14, 0.034, 0.11, 0.012, { segments: 2, smoothness: 2.3 });
        const stepCoords = [
            [-0.04, 0.54, 0.12],
            [0.05, 0.32, -0.18],
            [-0.03, -0.26, 0.22],
            [0.06, -0.46, -0.10]
        ];
        for (const [si, [sx, sz, sRot]] of stepCoords.entries()) {
            const [cx, cz] = clampToHex(sx, sz, 0.08);
            const gy = getGroundY(cx, cz, 0.04);
            const st = makeMesh(`hex_stepping_stone_${si + 1}`, stepGeo, matRock);
            st.position.set(cx, gy + 0.004, cz);
            st.rotation.y = sRot;
            animGroup.add(st);
        }
        stepGeo.dispose();

        const [runeX, runeZ] = clampToHex(-0.24, -0.14, 0.10);
        const runeY = getGroundY(runeX, runeZ, 0.05);
        const runePts = [
            [-0.068, 0], [0.068, 0], [0.058, 0.18], [0.022, 0.26], [-0.022, 0.26], [-0.058, 0.18]
        ];
        const runeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(runePts, 0.072, 0.012, { axis: 'z', bevelSegments: 2 }));
        const runeMesh = markNamedPart(makeMesh('hex_waystone_rune', runeGeo, matRock));
        runeMesh.position.set(runeX, runeY - 0.018, runeZ);
        runeMesh.rotation.y = 0.42;
        animGroup.add(runeMesh);
        runeGeo.dispose();

        mountSurfaceDecal('hex_waystone_glyph', runeMesh, matRuneDecal, [0.085, 0.14], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.01], conformToSurface: 'auto'
        });

        const collarGeo = makeRoundedBox(0.148, 0.028, 0.088, 0.008, { segments: 2, smoothness: 2.2 });
        const collar = makeMesh('hex_waystone_collar', collarGeo, matBrass);
        collar.position.set(runeX, runeY + 0.02, runeZ);
        collar.rotation.y = 0.42;
        animGroup.add(collar);
        collarGeo.dispose();

        const lanternCore = makeMesh('hex_waystone_crystal', budGeo, matGlow, false);
        lanternCore.position.set(runeX, runeY + 0.265, runeZ);
        lanternCore.scale.set(0.88, 1.35, 0.88);
        animGroup.add(lanternCore);

        const [logX, logZ] = clampToHex(0.24, 0.14, 0.16);
        const logY = getGroundY(logX, logZ, 0.05);
        const logGeo = makeLatheProfile([[0, -0.14], [0.046, -0.14], [0.042, 0], [0.038, 0.14], [0, 0.14]], 8);
        const logMesh = markNamedPart(makeMesh('hex_fallen_log', logGeo, matBark));
        logMesh.position.set(logX, logY + 0.026, logZ);
        logMesh.rotation.set(0.06, -0.52, Math.PI * 0.5);
        animGroup.add(logMesh);
        logGeo.dispose();
    } else {
        const [pondX, pondZ] = clampToHex(0.18, 0.12, 0.20);
        const pondY = getGroundY(pondX, pondZ, 0.08);
        const pondPts = [
            [-0.16, -0.06], [-0.08, -0.14], [0.10, -0.12], [0.17, 0.02], [0.09, 0.13], [-0.11, 0.11]
        ];
        const rimGeo = makeBeveledExtrude(pondPts, 0.032, 0.010, { axis: 'y', bevelSegments: 2 });
        const rimMesh = markNamedPart(makeMesh('hex_spring_rim', rimGeo, matRock));
        rimMesh.position.set(pondX, pondY + 0.004, pondZ);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const waterPts = pondPts.map(([px, pz]) => [px * 0.84, pz * 0.84]);
        const waterGeo = makeBeveledExtrude(waterPts, 0.016, 0.004, { axis: 'y', bevelSegments: 1 });
        const waterMesh = markNamedPart(makeMesh('hex_spring_water', waterGeo, matWater, false));
        waterMesh.position.set(pondX, pondY + 0.016, pondZ);
        animGroup.add(waterMesh);
        waterGeo.dispose();
    }

    const mushCoords = [
        [0.22, -0.14, 1.05],
        [0.28, -0.08, 0.78]
    ];
    for (const [mi, [mx, mz, ms]] of mushCoords.entries()) {
        const [cx, cz] = clampToHex(mx, mz, 0.05);
        const gy = getGroundY(cx, cz, 0.03);
        const stem = makeMesh(`hex_toadstool_stem_${mi + 1}`, mushStemGeo, matCream);
        stem.position.set(cx, gy - 0.006, cz);
        stem.scale.setScalar(ms);
        const cap = makeMesh(`hex_toadstool_cap_${mi + 1}`, mushCapGeo, matMushroom);
        cap.position.set(cx, gy + 0.032 * ms, cz);
        cap.scale.setScalar(ms);
        cap.rotation.set((rand() - 0.5) * 0.22, 0, (rand() - 0.5) * 0.22);
        animGroup.add(stem, cap);
    }

    const glowCoords = [
        [-0.30, 0.26],
        [0.34, -0.22],
        [-0.12, -0.34]
    ];
    for (const [gi, [gx, gz]] of glowCoords.entries()) {
        const [cx, cz] = clampToHex(gx, gz, 0.05);
        const gy = getGroundY(cx, cz, 0.03);
        const bud = makeMesh(`hex_glow_bud_${gi + 1}`, budGeo, matGlow, false);
        bud.position.set(cx, gy + 0.024, cz);
        bud.scale.set(0.75, 1.15, 0.75);
        bud.rotation.set(0.18, gi * 1.4, -0.15);
        animGroup.add(bud);
    }

    rockGeo.dispose();
    bushGeo.dispose();
    budGeo.dispose();
    mushStemGeo.dispose();
    mushCapGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_forest_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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