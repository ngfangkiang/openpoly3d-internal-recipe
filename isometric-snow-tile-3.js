// Asset: isometric_snow_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m locked isometric snow diorama tile with dual-strata bedrock, sculpted snowdrifts, glossy ice pond, snow-laden pines, and trail lantern.

export const meta = {
    id: 'isometric_snow_tile',
    name: 'Isometric Snow Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_tile', 'snow_biome', 'equippable_sockets'],
    sceneTags: ['isometric', 'tile', 'snow', 'winter', 'arctic', 'terrain', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 35, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_frost', options: ['alpine_frost', 'glacial_cobalt', 'twilight_tundra'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.72, step: 0.06 },
        snowDriftHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.08, max: 0.22, step: 0.02 },
        pineCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasTrailLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alpine Frost Tile', values: { colorway: 'alpine_frost', accentColor: '', tileHeight: 0.48, snowDriftHeight: 0.14, pineCount: 2, hasTrailLantern: true, nightMode: false } },
        compact_min: { label: 'Flat Snow Clearing', values: { colorway: 'alpine_frost', accentColor: '', tileHeight: 0.36, snowDriftHeight: 0.08, pineCount: 0, hasTrailLantern: false, nightMode: false } },
        grand_max: { label: 'Deep Glacial Ridge', values: { colorway: 'glacial_cobalt', accentColor: '', tileHeight: 0.72, snowDriftHeight: 0.22, pineCount: 3, hasTrailLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Tundra', values: { colorway: 'twilight_tundra', accentColor: '#FF9E2C', tileHeight: 0.54, snowDriftHeight: 0.16, pineCount: 2, hasTrailLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Lone Pine Outcrop', values: { colorway: 'glacial_cobalt', accentColor: '#00E5FF', tileHeight: 0.60, snowDriftHeight: 0.18, pineCount: 1, hasTrailLantern: false, nightMode: false } }
    },
    relatedAssets: ['isometric_ice_pond_tile', 'isometric_pine_forest_tile', 'isometric_snow_path_tile', 'isometric_frost_bridge_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_frost', 'glacial_cobalt', 'twilight_tundra'], 'alpine_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileHeight = clamp(options.tileHeight, 0.36, 0.72, 0.48);
    const snowDriftHeight = clamp(options.snowDriftHeight, 0.08, 0.22, 0.14);
    const pineCount = clampInt(options.pineCount, 0, 3, 2);
    const hasTrailLantern = options.hasTrailLantern !== undefined ? Boolean(options.hasTrailLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileHeight, snowDriftHeight, pineCount, hasTrailLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway, season: 'winter'
    });

    const PALETTES = {
        alpine_frost: {
            bedrock: '#4D5562', permafrost: '#687485', snow: '#EEF5FB', rock: '#7A8696',
            ice: '#8FD3F4', pine: '#2E6F40', bark: '#6E4726', timber: '#8C5B34', glow: '#FF9E2C'
        },
        glacial_cobalt: {
            bedrock: '#3E4C61', permafrost: '#5A708C', snow: '#E7F3FC', rock: '#6B7F99',
            ice: '#76CBEF', pine: '#265E52', bark: '#5C3D26', timber: '#7A5233', glow: '#00E5FF'
        },
        twilight_tundra: {
            bedrock: '#3B3F52', permafrost: '#565D75', snow: '#E4ECF7', rock: '#6B7288',
            ice: '#7CBBE8', pine: '#2A5948', bark: '#593A24', timber: '#784E2E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockH = tileHeight * 0.62;
    const strataH = tileHeight - bedrockH;
    const topY = tileHeight + snowDriftHeight - 0.014;
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        baseH: tileHeight,
        bedrockH,
        strataH,
        capH: snowDriftHeight,
        topY,
        pineCount,
        hasTrailLantern
    });

    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.baseH], weathering: roleProfile.weatheringPreset
    });
    const matPermafrost = makeMat('mat_tile_permafrost', 'stone_mineral', {
        color: pal.permafrost, roughness: 0.86, metalness: 0.03, aoYRange: [0, L.baseH]
    });
    const matSnow = makeMat('mat_tile_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.82, metalness: 0.01, aoMode: 'cool'
    });
    const matRock = makeMat('mat_tile_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04
    });
    const matIce = makeMat('mat_tile_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.14, surfaceFinish: 'glossy'
    });
    const matPine = makeMat('mat_tile_pine', 'primary_surface', {
        color: pal.pine, roughness: 0.78, metalness: 0.02
    });
    const matBark = makeMat('mat_tile_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matTimber = makeMat('mat_tile_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03
    });
    const matIron = makeMat('mat_tile_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_tile_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_permafrost) matByName.mat_tile_permafrost.color.set(p.permafrost);
        if (matByName.mat_tile_snow) matByName.mat_tile_snow.color.set(p.snow);
        if (matByName.mat_tile_rock) matByName.mat_tile_rock.color.set(p.rock);
        if (matByName.mat_tile_ice) matByName.mat_tile_ice.color.set(p.ice);
        if (matByName.mat_tile_pine) matByName.mat_tile_pine.color.set(p.pine);
        if (matByName.mat_tile_bark) matByName.mat_tile_bark.color.set(p.bark);
        if (matByName.mat_tile_timber) matByName.mat_tile_timber.color.set(p.timber);
        if (matByName.mat_tile_glow) {
            matByName.mat_tile_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_glow, g, 0.32);
            setNightEmissive(matByName.mat_tile_glow, g, 1.55);
        }
    });

    // Primary 2.0m x 2.0m locked dual-strata terrain block
    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.03, { segments: 2, smoothness: 2.45, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const strataGeo = makeRoundedBox(L.tileW - 0.012, L.strataH + 0.012, L.tileD - 0.012, 0.025, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] });
    const strataMesh = markNamedPart(makeMesh('tile_permafrost_strata', strataGeo, matPermafrost));
    strataMesh.position.set(0, L.bedrockH + L.strataH * 0.5 - 0.004, 0);
    animGroup.add(strataMesh);
    strataGeo.dispose();

    const snowCapGeo = makeRoundedBox(L.tileW - 0.004, L.capH, L.tileD - 0.004, Math.min(0.055, L.capH * 0.42), { segments: 2, smoothness: 2.25 });
    const snowCapMesh = markNamedPart(makeMesh('tile_snow_cap', snowCapGeo, matSnow));
    snowCapMesh.position.set(0, L.baseH - 0.014 + L.capH * 0.5, 0);
    animGroup.add(snowCapMesh);
    snowCapGeo.dispose();

    // Chunky vinyl snow-crust pillows along the 4 edges (clamped inside +/-0.99m)
    const lipGeoX = makeRoundedBox(1.56, L.capH * 0.72, 0.14, 0.032, { segments: 2, smoothness: 2.2 });
    const lipGeoZ = makeRoundedBox(0.14, L.capH * 0.72, 1.56, 0.032, { segments: 2, smoothness: 2.2 });
    const lipY = L.baseH - 0.012 + L.capH * 0.22;
    for (const [tag, x, z, isX] of [['f', 0, 0.91, true], ['b', 0, -0.91, true], ['l', 0.91, 0, false], ['r', -0.91, 0, false]]) {
        const lip = makeMesh(`snow_rim_lip_${tag}`, isX ? lipGeoX : lipGeoZ, matSnow);
        lip.position.set(x, lipY, z);
        animGroup.add(lip);
    }
    lipGeoX.dispose();
    lipGeoZ.dispose();

    // Sculpted hanging icicles tucked under the snow lip on front/side ledges
    const icicleGeo = makeLatheProfile([[0, 0], [0.028, 0.015], [0.018, 0.06], [0.006, 0.115], [0, 0.13]], 6);
    const icicleSpots = [
        [-0.58, 0.94], [0.16, 0.94], [0.68, 0.94],
        [0.94, 0.36], [0.94, -0.44], [-0.94, 0.22]
    ];
    for (let i = 0; i < icicleSpots.length; i++) {
        const [ix, iz] = icicleSpots[i];
        const ic = makeMesh(`tile_icicle_${i + 1}`, icicleGeo, matIce);
        ic.position.set(ix, L.baseH + 0.012, iz);
        ic.rotation.x = Math.PI;
        const hScale = 0.75 + (i % 3) * 0.26;
        ic.scale.set(0.95, hScale, 0.95);
        animGroup.add(ic);
    }
    icicleGeo.dispose();

    // Secondary sculpted snowdrifts on top surface (strictly inside +/-0.88m)
    const driftMainGeo = makeSmoothBlob(0.46, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.28, scaleY: 0.28, scaleZ: 0.98, seed: 11 });
    const driftMain = markNamedPart(makeMesh('snow_drift_mound_main', driftMainGeo, matSnow));
    driftMain.position.set(-0.32, L.topY + 0.012, -0.34);
    animGroup.add(driftMain);
    driftMainGeo.dispose();

    const driftSubGeo = makeSmoothBlob(0.32, { wSeg: 10, hSeg: 7, amp: 0.09, scaleX: 1.18, scaleY: 0.26, scaleZ: 0.88, seed: 27 });
    const driftSub = makeMesh('snow_drift_mound_sub', driftSubGeo, matSnow);
    driftSub.position.set(0.46, L.topY + 0.008, -0.44);
    animGroup.add(driftSub);
    driftSubGeo.dispose();

    // Glossy frozen ice pond patch in the front-left clearing
    const pondPts = [
        [-0.36, -0.06], [-0.26, -0.24], [0.02, -0.28], [0.28, -0.14],
        [0.34, 0.08], [0.18, 0.26], [-0.14, 0.24], [-0.34, 0.12]
    ];
    const pondGeo = makeBeveledExtrude(pondPts, 0.036, 0.008, { axis: 'y', cornerRadius: 0.06, bevelSegments: 1 });
    const pondMesh = markNamedPart(makeMesh('frozen_ice_patch', pondGeo, matIce));
    pondMesh.position.set(-0.24, L.topY - 0.004, 0.34);
    animGroup.add(pondMesh);
    pondGeo.dispose();

    // Matte slate stepping stones curving across the front-right path
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.055, 0.19, 0.02, { segments: 1, smoothness: 2.3 }));
    const stepCoords = [
        [0.14, 0.68, 0.18, 1.05],
        [0.34, 0.42, -0.24, 0.88],
        [0.18, 0.14, 0.32, 0.94]
    ];
    for (let i = 0; i < stepCoords.length; i++) {
        const [sx, sz, ry, sc] = stepCoords[i];
        const st = makeMesh(`snow_step_stone_${i + 1}`, stepGeo, matRock);
        st.position.set(sx, L.topY + 0.008, sz);
        st.rotation.set((rand() - 0.5) * 0.04, ry, (rand() - 0.5) * 0.04);
        st.scale.set(sc, 1.0, sc * 0.92);
        animGroup.add(st);
    }
    stepGeo.dispose();

    // Chiseled frost boulders with snow caps & glowing ice crystals
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.18, 0)));
    const capBlobGeo = makeSmoothBlob(0.14, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.05, seed: 7 });
    const boulderData = [
        [1, 0.56, -0.52, 1.12, 0.82, 0.98, 0.35, true],
        [2, 0.36, -0.62, 0.72, 0.62, 0.76, 1.10, true],
        [3, -0.66, 0.56, 0.84, 0.56, 0.78, -0.52, false]
    ];
    for (const [bi, bx, bz, sx, sy, sz, ry, hasCap] of boulderData) {
        const rock = markNamedPart(makeMesh(`frost_boulder_${bi}`, boulderGeo, matRock));
        rock.position.set(bx, L.topY + 0.08 * sy, bz);
        rock.scale.set(sx, sy, sz);
        rock.rotation.set((rand() - 0.5) * 0.14, ry, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
        if (hasCap) {
            const bCap = makeMesh(`boulder_snow_cap_${bi}`, capBlobGeo, matSnow);
            bCap.position.set(bx, L.topY + 0.175 * sy, bz);
            bCap.scale.set(sx * 0.92, sy * 0.85, sz * 0.92);
            bCap.rotation.y = ry;
            animGroup.add(bCap);
        }
    }
    boulderGeo.dispose();
    capBlobGeo.dispose();

    const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068, 0)));
    const crystalData = [
        [1, 0.42, -0.34, 0.68, 1.65, 0.18, -0.14],
        [2, 0.50, -0.28, 0.56, 1.25, -0.22, 0.24],
        [3, 0.34, -0.40, 0.50, 1.08, 0.14, 0.28]
    ];
    for (const [ci, cx, cz, rScale, hScale, rx, rz] of crystalData) {
        const cr = makeMesh(`frost_crystal_${ci}`, crysGeo, matGlow, false);
        cr.position.set(cx, L.topY + 0.052 * hScale, cz);
        cr.scale.set(rScale, hScale, rScale);
        cr.rotation.set(rx, ci * 0.9, rz);
        animGroup.add(cr);
    }
    crysGeo.dispose();

    // Structure knob 1: Chunky vinyl snow-laden pine trees (strictly inside +/-0.76m)
    if (L.pineCount > 0) {
        const trunkGeo = makeLatheProfile([[0, 0], [0.072, 0], [0.056, 0.06], [0.042, 0.26], [0, 0.28]], 8);
        const tierGeo = makeLatheProfile([[0, 0], [0.24, 0.02], [0.22, 0.06], [0.12, 0.19], [0.03, 0.28], [0, 0.30]], 10);
        const snowTierGeo = makeLatheProfile([[0, 0.04], [0.215, 0.06], [0.195, 0.10], [0.105, 0.21], [0.025, 0.295], [0, 0.312]], 10);

        const pineSpots = [
            [-0.44, -0.40, 1.12],
            [-0.64, -0.06, 0.84],
            [-0.08, -0.62, 0.94]
        ];
        for (let i = 0; i < L.pineCount; i++) {
            const [px, pz, ps] = pineSpots[i];
            const basePineY = L.topY + (i === 0 ? 0.055 : 0.02);
            const trunk = markNamedPart(makeMesh(`snow_pine_trunk_${i + 1}`, trunkGeo, matBark));
            trunk.position.set(px, basePineY - 0.03, pz);
            trunk.scale.set(ps, ps, ps);
            animGroup.add(trunk);

            for (let t = 0; t < 3; t++) {
                const tScale = ps * (1.0 - t * 0.21);
                const tY = basePineY + (0.14 + t * 0.165) * ps;
                const bough = makeMesh(`snow_pine_bough_${i + 1}_${t + 1}`, tierGeo, matPine);
                bough.position.set(px, tY, pz);
                bough.scale.set(tScale, tScale * 1.04, tScale);
                bough.rotation.y = (i * 1.1 + t * 0.7);
                animGroup.add(bough);

                const sCap = makeMesh(`snow_pine_cap_${i + 1}_${t + 1}`, snowTierGeo, matSnow);
                sCap.position.set(px, tY + 0.014 * ps, pz);
                sCap.scale.set(tScale * 0.98, tScale * 1.02, tScale * 0.98);
                sCap.rotation.y = bough.rotation.y;
                animGroup.add(sCap);
            }
        }
        trunkGeo.dispose();
        tierGeo.dispose();
        snowTierGeo.dispose();
    }

    // Structure knob 2: Hero asymmetric wooden trail post & glowing frost lantern
    const lanternNodes = [];
    if (L.hasTrailLantern) {
        const lx = 0.58, lz = 0.42;
        const postH = 0.78;
        const collar = makeMesh('lantern_post_collar', makeRoundedBox(0.18, 0.09, 0.18, 0.025, { segments: 1, smoothness: 2.3 }), matRock);
        collar.position.set(lx, L.topY + 0.025, lz);
        animGroup.add(collar);

        const post = markNamedPart(makeMesh('trail_lantern_post', makeRoundedBox(0.085, postH, 0.085, 0.016, { segments: 2, smoothness: 2.4 }), matTimber));
        post.position.set(lx, L.topY + postH * 0.5 - 0.02, lz);
        post.rotation.set(0.02, -0.22, -0.025);
        animGroup.add(post);
        lanternNodes.push(post);

        const postCap = makeMesh('trail_post_snow_cap', makeSmoothBlob(0.068, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.15, scaleY: 0.46, scaleZ: 1.15, seed: 3 }), matSnow);
        postCap.position.set(lx - 0.01, L.topY + postH - 0.01, lz + 0.008);
        animGroup.add(postCap);

        const armEndX = lx - 0.24;
        const armY = L.topY + postH - 0.10;
        makeStrutBetween('lantern_cross_arm', [lx + 0.02, armY, lz], [armEndX - 0.04, armY + 0.015, lz], 0.024, matTimber, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_arm_brace', [lx - 0.02, armY - 0.14, lz], [lx - 0.14, armY, lz], 0.018, matTimber, { parent: animGroup, embed: 0.02 });

        // Directional wooden trail sign with 256px snowflake/arrow decal
        const signBoard = markNamedPart(makeMesh('trail_sign_plank', makeRoundedBox(0.28, 0.12, 0.036, 0.008, { segments: 1, smoothness: 2.5 }), matTimber));
        signBoard.position.set(lx + 0.06, L.topY + 0.42, lz + 0.056);
        signBoard.rotation.set(0, -0.18, 0.05);
        animGroup.add(signBoard);

        const signDecalMat = makeCanvasDecal('mat_trail_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5A3A22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#EEF5FB';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('NORTH', w * 0.5, h * 0.5, w * 0.78);
        }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });
        mountSurfaceDecal('trail_sign_label', signBoard, signDecalMat, [0.24, 0.095], { face: '+z', surfaceOffset: 0.0045, parent: animGroup });

        // Hanging iron chain + lantern cage + glowing core
        const lanTopY = armY - 0.06;
        makeStrutBetween('lantern_hang_chain', [armEndX, armY + 0.01, lz], [armEndX, lanTopY, lz], 0.009, matIron, { parent: animGroup, embed: 0.014 });

        const lanCapGeo = makeLatheProfile([[0, 0], [0.075, 0], [0.064, 0.025], [0.024, 0.06], [0, 0.068]], 8);
        const lanCap = markNamedPart(makeMesh('trail_lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(armEndX, lanTopY - 0.055, lz);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanBaseGeo = makeLatheProfile([[0, 0], [0.058, 0.01], [0.066, 0.032], [0, 0.036]], 8);
        const lanBase = makeMesh('trail_lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(armEndX, lanTopY - 0.21, lz);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanCoreGeo = makeLatheProfile([[0, 0], [0.042, 0.006], [0.046, 0.062], [0.040, 0.118], [0, 0.124]], 8);
        const lanCore = markNamedPart(makeMesh('trail_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(armEndX, lanTopY - 0.178, lz);
        animGroup.add(lanCore);
        lanCoreGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ka = k * (Math.PI * 0.5) + Math.PI * 0.25;
            const sx = armEndX + Math.cos(ka) * 0.054;
            const sz = lz + Math.sin(ka) * 0.054;
            makeStrutBetween(`lantern_rib_${k + 1}`, [sx, lanTopY - 0.18, sz], [sx, lanTopY - 0.05, sz], 0.006, matIron, { parent: animGroup, embed: 0.008 });
        }
    }

    // Strongly-bound modular terrain sockets
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('front_entry', animGroup, [0, L.topY, 1.0], [0, 0, 0], { accepts: ['prop_small'] });

    // Low-poly analytical colliders
    addAutoCollider([bedrockMesh, strataMesh, snowCapMesh], { name: 'col_snow_tile_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lanternNodes.length > 0) {
        addAutoCollider(lanternNodes, { name: 'col_trail_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}