// Asset: hex_canyon_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top (+Z, 1.732m flat-to-flat) stratified canyon gorge hex with stepped mesas, optional stream/footbridge & desert diorama details.

export const meta = {
    id: 'hex_canyon_tile',
    name: 'Hex Canyon Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness', 'canyon_gorge'],
    sceneTags: ['hex', 'tile', 'strategy', 'canyon', 'mesa', 'gorge', 'desert', 'arid', 'bridge'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_rock_mesa', options: ['red_rock_mesa', 'ochre_badlands', 'obsidian_gorge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        featureCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasBridgeAndStream: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Red Rock Gorge', values: { colorway: 'red_rock_mesa', accentColor: '', elevationLevel: 2, featureCount: 4, hasBridgeAndStream: true, nightMode: false } },
        compact_min: { label: 'Low Dry Arroyo', values: { colorway: 'ochre_badlands', accentColor: '', elevationLevel: 1, featureCount: 2, hasBridgeAndStream: false, nightMode: false } },
        grand_max: { label: 'Grand Canyon Spire', values: { colorway: 'red_rock_mesa', accentColor: '', elevationLevel: 4, featureCount: 6, hasBridgeAndStream: true, nightMode: false } },
        night_or_state: { label: 'Twilight Gorge Crossing', values: { colorway: 'obsidian_gorge', accentColor: '#FF9E2C', elevationLevel: 3, featureCount: 5, hasBridgeAndStream: true, nightMode: true } },
        alt_silhouette: { label: 'Dry Badlands Pass', values: { colorway: 'ochre_badlands', accentColor: '#00E5FF', elevationLevel: 3, featureCount: 4, hasBridgeAndStream: false, nightMode: false } }
    },
    relatedAssets: ['hex_oasis_tile', 'hex_desert_dune_tile', 'hex_mesa_fortress_tile', 'hex_river_crossing_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_rock_mesa', 'ochre_badlands', 'obsidian_gorge'], 'red_rock_mesa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const featureCount = clampInt(options.featureCount, 2, 6, 4);
    const hasBridgeAndStream = options.hasBridgeAndStream !== undefined ? Boolean(options.hasBridgeAndStream) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, featureCount, hasBridgeAndStream, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'hex_tile', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_rock_mesa: {
            bedrock: '#4A3A35', cap: '#D49B6A', cliffA: '#B85A3A', cliffB: '#D9824C',
            wood: '#8C5E35', hardware: '#4A4E57', foliage: '#4E8C4A', water: '#2FA6B8', glow: '#FF9E2C'
        },
        ochre_badlands: {
            bedrock: '#4D463E', cap: '#E0C086', cliffA: '#C79248', cliffB: '#E2B46E',
            wood: '#7E5430', hardware: '#525861', foliage: '#6D8C42', water: '#3B9CA8', glow: '#FFAE3B'
        },
        obsidian_gorge: {
            bedrock: '#2B2D36', cap: '#5A555E', cliffA: '#45404C', cliffB: '#6E5A58',
            wood: '#634329', hardware: '#3A414A', foliage: '#3B6E5C', water: '#2A7FA6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_rock_mesa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.125;
    const gorgeBaseY = (elevationLevel - 1) * 0.032;
    const bridgeDeckY = gorgeBaseY + tierH + 0.018;
    const topY = hasBridgeAndStream ? bridgeDeckY + 0.016 : gorgeBaseY + 0.022;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        lowerSkirtDepth: 0.26,
        upperCapDepth: 0.14,
        tierH,
        gorgeBaseY,
        bridgeDeckY,
        topY,
        elevationLevel,
        featureCount,
        hasBridgeAndStream
    });

    const matBedrock = makeMat('mat_canyon_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCap = makeMat('mat_canyon_floor', 'primary_surface', {
        color: pal.cap, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCliffA = makeMat('mat_canyon_cliff_a', 'stone_mineral', {
        color: pal.cliffA, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCliffB = makeMat('mat_canyon_cliff_b', 'secondary_trim', {
        color: pal.cliffB, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_canyon_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_canyon_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matFoliage = makeMat('mat_canyon_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const matWater = makeMat('mat_canyon_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14
    });
    const matGlow = makeMat('mat_canyon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSunburstDecal = makeCanvasDecal('mat_canyon_sunburst', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.cliffA, primaryColor: pal.cap, accentColor: glowHex, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_rock_mesa;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canyon_bedrock) matByName.mat_canyon_bedrock.color.set(p.bedrock);
        if (matByName.mat_canyon_floor) matByName.mat_canyon_floor.color.set(p.cap);
        if (matByName.mat_canyon_cliff_a) matByName.mat_canyon_cliff_a.color.set(p.cliffA);
        if (matByName.mat_canyon_cliff_b) matByName.mat_canyon_cliff_b.color.set(p.cliffB);
        if (matByName.mat_canyon_wood) matByName.mat_canyon_wood.color.set(p.wood);
        if (matByName.mat_canyon_hardware) matByName.mat_canyon_hardware.color.set(p.hardware);
        if (matByName.mat_canyon_foliage) matByName.mat_canyon_foliage.color.set(p.foliage);
        if (matByName.mat_canyon_water) matByName.mat_canyon_water.color.set(p.water);
        if (matByName.mat_canyon_glow) {
            matByName.mat_canyon_glow.color.set(g);
            setDayEmissive(matByName.mat_canyon_glow, g, 0.35);
            setNightEmissive(matByName.mat_canyon_glow, g, 1.55);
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

    const clampHexPt = (x, z, maxApothem = 0.73) => {
        const d = Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);
        if (d <= maxApothem || d < 1e-6) return [x, z];
        const s = maxApothem / d;
        return [x * s, z * s];
    };

    const scalePolyAround = (pts, cx, cz, factor, maxApothem) =>
        pts.map(([x, z]) => clampHexPt(cx + (x - cx) * factor, cz + (z - cz) * factor, maxApothem));

    // Dual-strata Pointy-Top (+Z) hex base: dark bedrock (-0.40..-0.14m) + desert sandstone cap (-0.14..0.00m)
    const bedrockGeo = makeBeveledExtrude(makeHexPts(L.R), L.lowerSkirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const bedrockMesh = markNamedPart(makeMesh('hex_canyon_bedrock', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, -L.skirtDepth + L.lowerSkirtDepth * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.upperCapDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_canyon_cap', capGeo, matCap));
    capMesh.position.set(0, -L.upperCapDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Central canyon gorge floor slab rising gently with elevationLevel
    const gorgeFloorPts = [
        [-0.24, -0.60], [0.22, -0.58], [0.25, -0.10], [0.20, 0.58], [-0.22, 0.60], [-0.26, 0.08]
    ].map(([x, z]) => clampHexPt(x, z, 0.72));
    const gorgeFloorH = L.gorgeBaseY + 0.044;
    const gorgeFloorGeo = makeBeveledExtrude(gorgeFloorPts, gorgeFloorH, 0.008, { axis: 'y', bevelSegments: 1 });
    const gorgeFloorMesh = markNamedPart(makeMesh('hex_gorge_floor', gorgeFloorGeo, matCap));
    gorgeFloorMesh.position.set(0, gorgeFloorH * 0.5 - 0.022, 0);
    animGroup.add(gorgeFloorMesh);
    gorgeFloorGeo.dispose();

    // Asymmetric West (-X) and East (+X) stepped stratified sandstone canyon mesas
    const westBase = [
        [-0.73, 0.00], [-0.70, -0.34], [-0.42, -0.54], [-0.19, -0.42],
        [-0.23, -0.06], [-0.18, 0.26], [-0.36, 0.52], [-0.68, 0.34]
    ];
    const eastBase = [
        [0.23, 0.02], [0.19, -0.44], [0.44, -0.52], [0.70, -0.32],
        [0.73, 0.04], [0.66, 0.36], [0.38, 0.54], [0.18, 0.36]
    ];

    const westLevels = L.elevationLevel;
    const eastLevels = Math.max(1, L.elevationLevel - (L.elevationLevel >= 3 ? 1 : 0));

    for (let lv = 0; lv < westLevels; lv++) {
        const shrink = Math.max(0.46, 1.0 - lv * 0.14);
        const pts = scalePolyAround(westBase, -0.48, -0.02, shrink, 0.73 - lv * 0.02);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.tierH + 0.018, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`canyon_west_mesa_${lv + 1}`, tGeo, lv % 2 === 0 ? matCliffA : matCliffB));
        tMesh.position.set(0, L.gorgeBaseY + (lv + 0.5) * L.tierH - 0.008, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    for (let lv = 0; lv < eastLevels; lv++) {
        const shrink = Math.max(0.48, 1.0 - lv * 0.15);
        const pts = scalePolyAround(eastBase, 0.48, 0.03, shrink, 0.73 - lv * 0.02);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.tierH + 0.018, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`canyon_east_mesa_${lv + 1}`, tGeo, lv % 2 === 0 ? matCliffB : matCliffA));
        tMesh.position.set(0, L.gorgeBaseY + (lv + 0.5) * L.tierH - 0.008, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const westTopY = L.gorgeBaseY + westLevels * L.tierH;
    const eastTopY = L.gorgeBaseY + eastLevels * L.tierH;

    // Hero sandstone spire / butte hoodoo on tall canyons (elevationLevel >= 3)
    if (L.elevationLevel >= 3) {
        const spireBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.065, 0.105, 0.16, 7)));
        const spireCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.11, 0.072, 0.075, 7)));
        const spireBase = markNamedPart(makeMesh('canyon_hoodoo_pillar', spireBaseGeo, matCliffA));
        spireBase.position.set(-0.48, westTopY + 0.065, -0.06);
        const spireCap = markNamedPart(makeMesh('canyon_hoodoo_cap', spireCapGeo, matCliffB));
        spireCap.position.set(-0.48, westTopY + 0.165, -0.06);
        spireCap.rotation.y = 0.35;
        animGroup.add(spireBase, spireCap);
        spireBaseGeo.dispose();
        spireCapGeo.dispose();
    }

    // Carved waystone monolith with sunburst motif decal on West mesa shelf
    const waystoneGeo = makeRoundedBox(0.105, 0.21, 0.075, 0.014, 2);
    const waystoneMesh = markNamedPart(makeMesh('canyon_waystone', waystoneGeo, matCliffB));
    waystoneMesh.position.set(-0.46, westTopY + 0.085, 0.14);
    animGroup.add(waystoneMesh);
    waystoneGeo.dispose();
    mountSurfaceDecal('canyon_waystone_motif', waystoneMesh, matSunburstDecal, [0.072, 0.072], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Optional canyon stream + wooden suspension footbridge with warm trail lanterns
    if (L.hasBridgeAndStream) {
        const streamPts = [
            [-0.03, L.gorgeBaseY + 0.022, -0.62],
            [0.05, L.gorgeBaseY + 0.022, -0.30],
            [-0.02, L.gorgeBaseY + 0.022, 0.02],
            [-0.06, L.gorgeBaseY + 0.022, 0.34],
            [0.02, L.gorgeBaseY + 0.022, 0.62]
        ];
        const streamGeo = makeTaperedTube(streamPts, [0.065, 0.085, 0.078, 0.088, 0.062], 18, 8, {
            profile: 'ribbon', aspect: 0.18, normalHint: [0, 1, 0]
        });
        const streamMesh = markNamedPart(makeMesh('canyon_stream_water', streamGeo, matWater, false));
        animGroup.add(streamMesh);
        streamGeo.dispose();

        const postGeo = makeRoundedBox(0.038, 0.18, 0.038, 0.008, 1);
        const postCoords = [
            [-0.27, -0.095], [-0.27, 0.095], [0.27, -0.095], [0.27, 0.095]
        ];
        for (let i = 0; i < postCoords.length; i++) {
            const [px, pz] = postCoords[i];
            const post = makeMesh(`canyon_bridge_post_${i + 1}`, postGeo, matWood);
            post.position.set(px, L.bridgeDeckY + 0.04, pz);
            animGroup.add(post);
        }
        postGeo.dispose();

        for (const [si, sz] of [[1, -0.078], [2, 0.078]]) {
            const beamGeo = makeTaperedTube([
                [-0.29, L.bridgeDeckY - 0.012, sz],
                [0, L.bridgeDeckY + 0.002, sz],
                [0.29, L.bridgeDeckY - 0.012, sz]
            ], 0.018, 10, 6);
            animGroup.add(makeMesh(`canyon_bridge_beam_${si}`, beamGeo, matWood));
            beamGeo.dispose();

            const ropeGeo = makeTaperedTube([
                [-0.27, L.bridgeDeckY + 0.105, sz * 1.18],
                [0, L.bridgeDeckY + 0.072, sz * 1.18],
                [0.27, L.bridgeDeckY + 0.105, sz * 1.18]
            ], 0.009, 10, 6);
            animGroup.add(makeMesh(`canyon_bridge_rope_${si}`, ropeGeo, matHardware));
            ropeGeo.dispose();
        }

        const plankGeo = makeRoundedBox(0.074, 0.022, 0.195, 0.005, 1);
        for (let p = 0; p < 5; p++) {
            const px = -0.18 + p * 0.09;
            const archLift = (1 - Math.abs(px) / 0.24) * 0.009;
            const plank = markNamedPart(makeMesh(`canyon_bridge_plank_${p + 1}`, plankGeo, matWood));
            plank.position.set(px, L.bridgeDeckY + archLift, 0);
            plank.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, 0);
            animGroup.add(plank);
        }
        plankGeo.dispose();

        const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
        const lanCapGeo = makeRoundedBox(0.044, 0.018, 0.044, 0.005, 1);
        for (const [li, lx, lz] of [[1, -0.27, 0.095], [2, 0.27, -0.095]]) {
            const lCore = markNamedPart(makeMesh(`canyon_lantern_core_${li}`, lanCoreGeo, matGlow, false));
            lCore.position.set(lx, L.bridgeDeckY + 0.145, lz);
            const lCap = makeMesh(`canyon_lantern_cap_${li}`, lanCapGeo, matHardware);
            lCap.position.set(lx, L.bridgeDeckY + 0.172, lz);
            animGroup.add(lCore, lCap);
        }
        lanCoreGeo.dispose();
        lanCapGeo.dispose();
    } else {
        // Dry canyon trail marker cairn along the gorge pass
        const cairnGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.058, 0)));
        const cairnSpecs = [
            [0.09, L.gorgeBaseY + 0.032, -0.18, 1.15, 0.55, 1.05],
            [0.09, L.gorgeBaseY + 0.072, -0.18, 0.85, 0.50, 0.82],
            [0.09, L.gorgeBaseY + 0.104, -0.18, 0.55, 0.45, 0.55]
        ];
        for (let ci = 0; ci < cairnSpecs.length; ci++) {
            const [cx, cy, cz, sx, sy, sz] = cairnSpecs[ci];
            const st = makeMesh(`canyon_trail_cairn_${ci + 1}`, cairnGeo, ci % 2 === 0 ? matCliffA : matCliffB);
            st.position.set(cx, cy, cz);
            st.scale.set(sx, sy, sz);
            st.rotation.y = ci * 0.7;
            animGroup.add(st);
        }
        cairnGeo.dispose();
    }

    // Canyon boulders, gorge scree & stylized saguaro/scrub accents driven by featureCount
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.095, 0)));
    const boulderAnchors = [
        [-0.30, -0.36, L.gorgeBaseY + L.tierH],
        [0.32, 0.34, L.gorgeBaseY + L.tierH],
        [-0.14, 0.44, L.gorgeBaseY + 0.015],
        [0.14, -0.44, L.gorgeBaseY + 0.015],
        [0.44, -0.22, eastTopY],
        [-0.56, 0.24, westTopY]
    ];
    for (let i = 0; i < L.featureCount; i++) {
        const [bx, bz, by] = boulderAnchors[i % boulderAnchors.length];
        const [cx, cz] = clampHexPt(bx, bz, 0.68);
        const bMesh = makeMesh(`canyon_boulder_${i + 1}`, boulderGeo, i % 2 === 0 ? matCliffA : matBedrock);
        bMesh.position.set(cx, by + 0.025, cz);
        bMesh.scale.set(1.1 + (i % 2) * 0.22, 0.68, 0.92);
        bMesh.rotation.set((rand() - 0.5) * 0.2, i * 1.1, (rand() - 0.5) * 0.2);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.052, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.22;
        const [px, pz] = clampHexPt(Math.cos(pa) * 0.58, Math.sin(pa) * 0.58, 0.71);
        const peb = makeMesh(`canyon_scree_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matCliffB : matBedrock);
        peb.position.set(px, 0.01, pz);
        peb.scale.set(1.15, 0.52, 0.88);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Desert scrub & chunky vinyl saguaro cacti perched cleanly on mesas
    const scrubGeo = makeSmoothBlob(0.072, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05 });
    const cactusStemGeo = makeRoundedBox(0.044, 0.16, 0.044, 0.018, 2);
    const cactusArmGeo = makeRoundedBox(0.032, 0.075, 0.032, 0.012, 2);
    const plantSpots = [
        [0.46, 0.18, eastTopY, true],
        [-0.36, -0.34, L.gorgeBaseY + L.tierH, false],
        [0.48, -0.28, eastTopY, false],
        [-0.54, 0.18, westTopY, true]
    ];
    const plantCount = Math.min(plantSpots.length, 2 + Math.floor(L.featureCount / 2));
    for (let i = 0; i < plantCount; i++) {
        const [fx, fz, fy, isCactus] = plantSpots[i];
        const [cx, cz] = clampHexPt(fx, fz, 0.67);
        if (isCactus) {
            const stem = makeMesh(`canyon_cactus_stem_${i + 1}`, cactusStemGeo, matFoliage);
            stem.position.set(cx, fy + 0.062, cz);
            const arm = makeMesh(`canyon_cactus_arm_${i + 1}`, cactusArmGeo, matFoliage);
            arm.position.set(cx + (i % 2 === 0 ? 0.032 : -0.032), fy + 0.088, cz);
            arm.rotation.z = i % 2 === 0 ? -0.38 : 0.38;
            animGroup.add(stem, arm);
        } else {
            const bush = makeMesh(`canyon_desert_scrub_${i + 1}`, scrubGeo, matFoliage);
            bush.position.set(cx, fy + 0.025, cz);
            animGroup.add(bush);
        }
    }
    scrubGeo.dispose();
    cactusStemGeo.dispose();
    cactusArmGeo.dispose();

    // Localized mineral geode crystals tucked into canyon gorge walls (<= 10% accent)
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    const shardSpots = [
        [-0.19, L.gorgeBaseY + 0.055, -0.24],
        [0.19, L.gorgeBaseY + 0.06, 0.24],
        [-0.18, L.gorgeBaseY + 0.05, 0.30]
    ];
    for (let k = 0; k < shardSpots.length; k++) {
        const [sx, sy, sz] = shardSpots[k];
        const sh = makeMesh(`canyon_geode_crystal_${k + 1}`, shardGeo, matGlow, false);
        sh.position.set(sx, sy, sz);
        sh.scale.set(0.7, 1.35, 0.7);
        sh.rotation.set(0.2, k * 1.3, sx < 0 ? -0.45 : 0.45);
        animGroup.add(sh);
    }
    shardGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_canyon_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}