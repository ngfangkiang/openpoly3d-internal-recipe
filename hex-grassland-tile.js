// Asset: hex_grassland_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z 1.732m hex grassland diorama with dual-strata skirt, stepped meadow terraces,
// miniature vinyl grove, spring pool, and toggleable stepping-stone path & wayfarer milestone.

export const meta = {
    id: 'hex_grassland_tile',
    name: 'Hex Grassland Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'grassland', 'plains', 'meadow', 'strategy', 'nature', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'golden_harvest', 'autumn_steppe'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        featureCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasMilestoneAndPath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Spring Meadow Plains',
            values: { colorway: 'spring_meadow', accentColor: '', elevationLevel: 2, featureCount: 4, hasMilestoneAndPath: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Flat Meadow',
            values: { colorway: 'spring_meadow', accentColor: '', elevationLevel: 1, featureCount: 2, hasMilestoneAndPath: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Harvest Terraces',
            values: { colorway: 'golden_harvest', accentColor: '', elevationLevel: 4, featureCount: 6, hasMilestoneAndPath: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lanternlit Autumn Ridge',
            values: { colorway: 'autumn_steppe', accentColor: '#FF9E2C', elevationLevel: 3, featureCount: 5, hasMilestoneAndPath: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wild Untamed Steppe',
            values: { colorway: 'golden_harvest', accentColor: '#FFD166', elevationLevel: 3, featureCount: 4, hasMilestoneAndPath: false, nightMode: false }
        }
    },
    relatedAssets: ['hex_forest_grove_tile', 'hex_river_crossing_tile', 'hex_wheat_farm_tile', 'hex_stone_watchtower_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_meadow', 'golden_harvest', 'autumn_steppe'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const featureCount = clampInt(options.featureCount, 2, 6, 4);
    const hasMilestoneAndPath = options.hasMilestoneAndPath !== undefined ? Boolean(options.hasMilestoneAndPath) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, featureCount, hasMilestoneAndPath, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        spring_meadow: {
            bedrock: '#525964',
            soil: '#7E5A3B',
            grass: '#56A846',
            grassAlt: '#48963B',
            canopy: '#2E7D44',
            canopyLight: '#68B84E',
            rock: '#7A828E',
            wood: '#8C5C34',
            brass: '#D4A24C',
            water: '#4EAAD8',
            blossom: '#FFF1A8',
            glow: '#FF9E2C'
        },
        golden_harvest: {
            bedrock: '#544F4B',
            soil: '#8A6038',
            grass: '#8FAE3E',
            grassAlt: '#7B9B34',
            canopy: '#4E7D34',
            canopyLight: '#B8A83C',
            rock: '#827E78',
            wood: '#946236',
            brass: '#D9A74E',
            water: '#4C9EC4',
            blossom: '#FFD166',
            glow: '#FFB347'
        },
        autumn_steppe: {
            bedrock: '#4A4952',
            soil: '#6E4932',
            grass: '#7B8F3D',
            grassAlt: '#9C7A36',
            canopy: '#B85A34',
            canopyLight: '#D48A3B',
            rock: '#73767E',
            wood: '#734828',
            brass: '#C99642',
            water: '#3E82A8',
            blossom: '#F4A261',
            glow: '#FF8C32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        rHex: 1.0,
        bedrockDepth: 0.34,
        soilDepth: 0.06,
        capDepth: 0.04,
        tierH,
        topY,
        elevationLevel,
        featureCount,
        hasMilestoneAndPath: hasMilestoneAndPath ? 1 : 0,
        apothemSafe: 0.72
    });

    const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, weathering: weatherMode
    });
    const matSoil = makeMat('mat_hex_soil', 'secondary_trim', {
        color: pal.soil, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cork'
    });
    const matGrass = makeMat('mat_hex_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matGrassTuft = makeMat('mat_hex_grass_tuft', 'primary_surface', {
        color: pal.grassAlt, roughness: 0.80, metalness: 0.02, aoMode: 'warm'
    });
    const matCanopy = makeMat('mat_hex_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matCanopyLight = makeMat('mat_hex_canopy_light', 'primary_surface', {
        color: pal.canopyLight, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04, weathering: weatherMode
    });
    const matWood = makeMat('mat_hex_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'bark'
    });
    const matBrass = makeMat('mat_hex_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_hex_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14, surfaceFinish: 'glossy'
    });
    const matBlossom = makeMat('mat_hex_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_hex_lantern_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.45, depthWrite: false
    });
    const matLanternCore = makeMat('mat_hex_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_hex_milestone_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: '#69717D',
            primaryColor: '#E8DEC8',
            accentColor: pal.brass,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.78, metalness: 0.08, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_soil) matByName.mat_hex_soil.color.set(p.soil);
        if (matByName.mat_hex_grass) matByName.mat_hex_grass.color.set(p.grass);
        if (matByName.mat_hex_grass_tuft) matByName.mat_hex_grass_tuft.color.set(p.grassAlt);
        if (matByName.mat_hex_canopy) matByName.mat_hex_canopy.color.set(p.canopy);
        if (matByName.mat_hex_canopy_light) matByName.mat_hex_canopy_light.color.set(p.canopyLight);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_hex_wood) matByName.mat_hex_wood.color.set(p.wood);
        if (matByName.mat_hex_brass) matByName.mat_hex_brass.color.set(p.brass);
        if (matByName.mat_hex_water) matByName.mat_hex_water.color.set(p.water);
        if (matByName.mat_hex_blossom) matByName.mat_hex_blossom.color.set(b);
        if (matByName.mat_hex_lantern_core) {
            matByName.mat_hex_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_hex_lantern_core, g, 0.25);
            setNightEmissive(matByName.mat_hex_lantern_core, g, 1.65);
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

    const hexApothemDist = (x, z) => Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);

    const tierRadii = [];
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        tierRadii.push(L.rHex * (0.80 - (lv - 1) * 0.14));
    }

    const evalSurfaceY = (x, z) => {
        const d = hexApothemDist(x, z);
        for (let lv = L.elevationLevel - 1; lv >= 1; lv--) {
            const rTier = tierRadii[lv - 1];
            const innerApothem = rTier * 0.965 * 0.8660254 - 0.03;
            if (d <= innerApothem) return lv * L.tierH;
        }
        return 0;
    };

    const bedrockGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.bedrockDepth, 0.014, { axis: 'y', bevelSegments: 2 });
    const bedrockMesh = markNamedPart(makeMesh('hex_bedrock_skirt', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, -0.40 + L.bedrockDepth * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const soilGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.992), L.soilDepth, 0.010, { axis: 'y', bevelSegments: 1 });
    const soilMesh = markNamedPart(makeMesh('hex_soil_collar', soilGeo, matSoil));
    soilMesh.position.set(0, -0.05, 0);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_grass_cap', capGeo, matGrass));
    capMesh.position.set(0, -L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = tierRadii[lv - 1];
        const cliffGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH, 0.014, { axis: 'y', bevelSegments: 1 }));
        const cliffMesh = markNamedPart(makeMesh(`hex_terrace_cliff_${lv}`, cliffGeo, matRock));
        cliffMesh.position.set(0, (lv - 1) * L.tierH + L.tierH * 0.5 - 0.016, 0);
        animGroup.add(cliffMesh);
        cliffGeo.dispose();

        const turfGeo = makeBeveledExtrude(makeHexPts(rTier * 0.965), 0.036, 0.010, { axis: 'y', bevelSegments: 2 });
        const turfMesh = markNamedPart(makeMesh(`hex_terrace_turf_${lv}`, turfGeo, matGrass));
        turfMesh.position.set(0, lv * L.tierH - 0.018, 0);
        animGroup.add(turfMesh);
        turfGeo.dispose();
    }

    const poolPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rx = 0.145 + (i % 2) * 0.022;
        const rz = 0.115 + ((i + 1) % 2) * 0.018;
        poolPts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
    }
    const poolX = -0.34;
    const poolZ = -0.34;
    const poolY = evalSurfaceY(poolX, poolZ);
    const poolRimGeo = makeBeveledExtrude(poolPts, 0.034, 0.008, { axis: 'y', bevelSegments: 1 });
    const poolRim = markNamedPart(makeMesh('hex_spring_rim', poolRimGeo, matRock));
    poolRim.position.set(poolX, poolY + 0.004, poolZ);
    poolRim.rotation.y = 0.42;
    animGroup.add(poolRim);
    poolRimGeo.dispose();

    const waterPts = poolPts.map(([px, pz]) => [px * 0.80, pz * 0.80]);
    const waterGeo = makeBeveledExtrude(waterPts, 0.022, 0.004, { axis: 'y', bevelSegments: 1 });
    const waterMesh = markNamedPart(makeMesh('hex_spring_water', waterGeo, matWater, false));
    waterMesh.position.set(poolX, poolY + 0.014, poolZ);
    waterMesh.rotation.y = 0.42;
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const trunkGeo = makeLatheProfile([
        [0, 0],
        [0.036, 0],
        [0.032, 0.03],
        [0.024, 0.10],
        [0.020, 0.16],
        [0, 0.16]
    ], 8);
    const canopyMainGeo = makeSmoothBlob(0.125, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.0, seed: 11 });
    const canopyTopGeo = makeSmoothBlob(0.088, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.95, scaleZ: 0.98, seed: 23 });

    const treeSpots = [
        { x: -0.44, z: 0.22, s: 1.08, yaw: 0.3 },
        { x: -0.26, z: 0.42, s: 0.88, yaw: 1.9 },
        { x: 0.44, z: -0.26, s: 0.96, yaw: 3.6 }
    ];
    const activeTreeCount = L.featureCount >= 4 ? 3 : 2;
    for (let i = 0; i < activeTreeCount; i++) {
        const sp = treeSpots[i];
        const ty = evalSurfaceY(sp.x, sp.z);
        const trk = markNamedPart(makeMesh(`hex_meadow_trunk_${i + 1}`, trunkGeo, matWood));
        trk.position.set(sp.x, ty - 0.020, sp.z);
        trk.scale.set(sp.s, sp.s, sp.s);
        trk.rotation.set((rand() - 0.5) * 0.07, sp.yaw, (rand() - 0.5) * 0.07);
        animGroup.add(trk);

        const canA = markNamedPart(makeMesh(`hex_meadow_canopy_${i + 1}`, canopyMainGeo, i % 2 === 0 ? matCanopy : matCanopyLight));
        canA.position.set(sp.x, ty + 0.145 * sp.s, sp.z);
        canA.scale.set(sp.s, sp.s, sp.s);
        canA.rotation.y = sp.yaw;
        animGroup.add(canA);

        const canB = makeMesh(`hex_meadow_crown_${i + 1}`, canopyTopGeo, i % 2 === 0 ? matCanopyLight : matCanopy);
        canB.position.set(sp.x + 0.032 * sp.s, ty + 0.225 * sp.s, sp.z - 0.022 * sp.s);
        canB.scale.set(sp.s, sp.s, sp.s);
        canB.rotation.y = sp.yaw + 1.1;
        animGroup.add(canB);
    }
    trunkGeo.dispose();
    canopyMainGeo.dispose();
    canopyTopGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.088, 0)));
    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.044, 0));
    const boulderCoords = [
        [-0.50, -0.18, 1.12, 0.72, 0.94],
        [0.48, 0.16, 1.05, 0.68, 0.88],
        [0.14, -0.52, 0.96, 0.64, 0.86]
    ];
    for (let i = 0; i < boulderCoords.length; i++) {
        const [bx, bz, sx, sy, sz] = boulderCoords[i];
        const by = evalSurfaceY(bx, bz);
        const bMesh = makeMesh(`hex_meadow_boulder_${i + 1}`, boulderGeo, matRock);
        bMesh.position.set(bx, by + 0.022, bz);
        bMesh.scale.set(sx, sy, sz);
        bMesh.rotation.set((rand() - 0.5) * 0.24, i * 1.35 + 0.4, (rand() - 0.5) * 0.20);
        animGroup.add(bMesh);
    }
    const pebbleCoords = [
        [-0.18, -0.44], [-0.46, -0.34], [0.52, -0.06], [0.30, 0.44]
    ];
    for (let p = 0; p < pebbleCoords.length; p++) {
        const [px, pz] = pebbleCoords[p];
        const py = evalSurfaceY(px, pz);
        const peb = makeMesh(`hex_meadow_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(px, py + 0.010, pz);
        peb.scale.set(1.1, 0.58, 0.92);
        peb.rotation.y = p * 1.2 + 0.3;
        animGroup.add(peb);
    }
    boulderGeo.dispose();
    pebbleGeo.dispose();

    const tuftCoords = [
        [0.24, 0.26], [-0.22, -0.18], [0.28, -0.22],
        [-0.36, 0.02], [0.06, 0.46], [-0.08, -0.38]
    ];
    const bloomGeo = makeSmoothBlob(0.024, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1, seed: 5 });
    for (let f = 0; f < L.featureCount; f++) {
        const [fx, fz] = tuftCoords[f % tuftCoords.length];
        const fy = evalSurfaceY(fx, fz);
        const tuft = makeGroundFoliageClump(`hex_grass_tuft_${f + 1}`, matGrassTuft, {
            blades: 5, width: 0.032, height: 0.078, tiltDeg: 26, shadow: false
        });
        tuft.position.set(fx, fy - 0.012, fz);
        tuft.rotation.y = f * 1.1 + rand() * 0.5;
        animGroup.add(tuft);

        const bloom = makeMesh(`hex_wildflower_${f + 1}`, bloomGeo, matBlossom, false);
        bloom.position.set(fx + 0.026, fy + 0.036, fz - 0.018);
        bloom.rotation.y = f * 0.9;
        animGroup.add(bloom);
    }
    bloomGeo.dispose();

    if (hasMilestoneAndPath) {
        const stoneGeo = makeRoundedBox(0.115, 0.032, 0.085, 0.012, { segments: 2, smoothness: 2.3 });
        const pathCoords = [
            [0.04, 0.56, 0.12],
            [0.10, 0.39, -0.18],
            [0.18, 0.22, -0.32],
            [0.28, 0.04, -0.22],
            [0.36, -0.14, 0.16]
        ];
        for (let s = 0; s < pathCoords.length; s++) {
            const [sx, sz, syaw] = pathCoords[s];
            const sy = evalSurfaceY(sx, sz);
            const st = makeMesh(`hex_stepping_stone_${s + 1}`, stoneGeo, matRock);
            st.position.set(sx, sy + 0.004, sz);
            st.rotation.set((rand() - 0.5) * 0.04, syaw, (rand() - 0.5) * 0.04);
            animGroup.add(st);
        }
        stoneGeo.dispose();

        const msX = 0.26;
        const msZ = 0.16;
        const msY = evalSurfaceY(msX, msZ);
        const msPlinthGeo = makeRoundedBox(0.145, 0.042, 0.145, 0.010, { segments: 2, smoothness: 2.4 });
        const msPlinth = markNamedPart(makeMesh('hex_milestone_plinth', msPlinthGeo, matBedrock));
        msPlinth.position.set(msX, msY + 0.008, msZ);
        msPlinth.rotation.y = -0.35;
        animGroup.add(msPlinth);
        msPlinthGeo.dispose();

        const msBodyGeo = makeRoundedBox(0.112, 0.20, 0.088, 0.014, { segments: 2, smoothness: 2.3, taper: 0.82 });
        const msBody = markNamedPart(makeMesh('hex_milestone_obelisk', msBodyGeo, matRock));
        msBody.position.set(msX, msY + 0.115, msZ);
        msBody.rotation.y = -0.35;
        animGroup.add(msBody);
        msBodyGeo.dispose();

        mountSurfaceDecal('hex_milestone_plaque', msBody, plaqueDecalMat, [0.068, 0.068], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.01]
        });

        const collarGeo = makeLatheProfile([
            [0, 0],
            [0.052, 0],
            [0.056, 0.012],
            [0.044, 0.024],
            [0, 0.024]
        ], 10);
        const collar = makeMesh('hex_lantern_collar', collarGeo, matBrass);
        collar.position.set(msX, msY + 0.208, msZ);
        animGroup.add(collar);
        collarGeo.dispose();

        const coreGeo = makeSmoothBlob(0.024, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9 });
        const coreMesh = markNamedPart(makeMesh('hex_lantern_core', coreGeo, matLanternCore, false));
        coreMesh.position.set(msX, msY + 0.258, msZ);
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0],
            [0.036, 0],
            [0.042, 0.032],
            [0.034, 0.064],
            [0, 0.064]
        ], 10);
        const glassMesh = makeMesh('hex_lantern_glass', glassGeo, matGlass, false);
        glassMesh.position.set(msX, msY + 0.228, msZ);
        animGroup.add(glassMesh);
        glassGeo.dispose();

        const roofGeo = makeLatheProfile([
            [0, 0],
            [0.056, 0],
            [0.046, 0.016],
            [0.016, 0.038],
            [0.012, 0.052],
            [0, 0.056]
        ], 10);
        const roofMesh = makeMesh('hex_lantern_cap', roofGeo, matBrass);
        roofMesh.position.set(msX, msY + 0.288, msZ);
        animGroup.add(roofMesh);
        roofGeo.dispose();

        const postGeo = makeLatheProfile([
            [0, 0],
            [0.024, 0],
            [0.021, 0.11],
            [0.025, 0.125],
            [0.016, 0.14],
            [0, 0.14]
        ], 8);
        const pAx = -0.10;
        const pAz = -0.50;
        const pBx = 0.20;
        const pBz = -0.44;
        const pAy = evalSurfaceY(pAx, pAz);
        const pBy = evalSurfaceY(pBx, pBz);

        const postA = markNamedPart(makeMesh('hex_fence_post_1', postGeo, matWood));
        postA.position.set(pAx, pAy - 0.018, pAz);
        const postB = markNamedPart(makeMesh('hex_fence_post_2', postGeo, matWood));
        postB.position.set(pBx, pBy - 0.018, pBz);
        animGroup.add(postA, postB);
        postGeo.dispose();

        makeStrutBetween('hex_fence_rail_top', [pAx, pAy + 0.088, pAz], [pBx, pBy + 0.088, pBz], 0.012, matWood, {
            embed: 0.016, radialSeg: 6, parent: animGroup
        });
        makeStrutBetween('hex_fence_rail_bot', [pAx, pAy + 0.044, pAz], [pBx, pBy + 0.044, pBz], 0.011, matWood, {
            embed: 0.016, radialSeg: 6, parent: animGroup
        });
    } else {
        const dewBaseGeo = makeLatheProfile([
            [0, 0],
            [0.046, 0],
            [0.038, 0.026],
            [0, 0.026]
        ], 8);
        const dewX = 0.24;
        const dewZ = 0.18;
        const dewY = evalSurfaceY(dewX, dewZ);
        const dewBase = markNamedPart(makeMesh('hex_meadow_cairn_base', dewBaseGeo, matBrass));
        dewBase.position.set(dewX, dewY - 0.008, dewZ);
        animGroup.add(dewBase);
        dewBaseGeo.dispose();

        const dewOrbGeo = makeSmoothBlob(0.028, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
        const dewOrb = markNamedPart(makeMesh('hex_meadow_dew_orb', dewOrbGeo, matLanternCore, false));
        dewOrb.position.set(dewX, dewY + 0.036, dewZ);
        animGroup.add(dewOrb);
        dewOrbGeo.dispose();
    }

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