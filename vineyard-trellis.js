// Asset: vineyard_trellis | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (2m Grid-Locked Farm Tile) | Rig: static_diorama
// Vinyl Chibi Diorama: Tapered timber trellis, gnarled grapevines, glossy grape clusters, wicker harvest basket & brass lantern.

export const meta = {
    id: 'vineyard_trellis',
    name: 'Vineyard Trellis',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_farm_tile', 'harvestable_crop', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['farm', 'vineyard', 'trellis', 'grapes', 'agriculture', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'autumn_harvest', options: ['autumn_harvest', 'summer_lush', 'golden_late'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trellisHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 2.05, step: 0.15 },
        trellisRows: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasHarvestProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Autumn Vineyard Rows',
            values: { season: 'autumn_harvest', accentColor: '', trellisHeight: 1.65, trellisRows: 2, hasHarvestProps: true, nightMode: false }
        },
        compact_min: {
            label: 'Young Single Trellis',
            values: { season: 'summer_lush', accentColor: '', trellisHeight: 1.35, trellisRows: 1, hasHarvestProps: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Estate Pergola',
            values: { season: 'autumn_harvest', accentColor: '', trellisHeight: 2.05, trellisRows: 2, hasHarvestProps: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Harvest Dusk',
            values: { season: 'golden_late', accentColor: '#FF9E2C', trellisHeight: 1.80, trellisRows: 2, hasHarvestProps: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Single Row Harvest',
            values: { season: 'summer_lush', accentColor: '#FFD166', trellisHeight: 1.65, trellisRows: 1, hasHarvestProps: true, nightMode: false }
        }
    },
    relatedAssets: ['oak_wine_barrel', 'stone_farm_well', 'rustic_wooden_cart', 'vineyard_press_shed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeImplicitBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['autumn_harvest', 'summer_lush', 'golden_late'], 'autumn_harvest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trellisHeight = clamp(options.trellisHeight, 1.35, 2.05, 1.65);
    const trellisRows = clampInt(options.trellisRows, 1, 2, 2);
    const hasHarvestProps = options.hasHarvestProps !== undefined ? Boolean(options.hasHarvestProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trellisHeight, trellisRows, hasHarvestProps, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        autumn_harvest: {
            soil: '#6C4C35', stone: '#7C828C', timber: '#8E5F38', timberDark: '#5E3C20',
            bark: '#68472D', leafMain: '#4A8E3D', leafTip: '#76B245', grape: '#5B2263',
            wicker: '#C49456', glow: '#FF9E2C'
        },
        summer_lush: {
            soil: '#735339', stone: '#848B94', timber: '#9B6B40', timberDark: '#6A4424',
            bark: '#704E32', leafMain: '#3E8A44', leafTip: '#6BC253', grape: '#7AB844',
            wicker: '#CCA060', glow: '#FFD166'
        },
        golden_late: {
            soil: '#644530', stone: '#767B82', timber: '#805330', timberDark: '#54351C',
            bark: '#5E3F28', leafMain: '#C78A2E', leafTip: '#E5B245', grape: '#7C264C',
            wicker: '#BA8B4E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.autumn_harvest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileH = 0.14;
    const moundH = 0.10;
    const postBotY = tileH + moundH - 0.04;
    const postTopY = tileH + trellisHeight;
    const postH = postTopY - postBotY;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        tileH,
        moundW: 1.66,
        moundD: trellisRows === 2 ? 0.36 : 0.44,
        moundH,
        rowHalfSpanX: 0.74,
        rowOffsetZ: trellisRows === 2 ? 0.44 : 0.0,
        postW: 0.11,
        postBotY,
        postTopY,
        postH,
        railY: postTopY - 0.11,
        rWire: 0.011,
        rVineBase: 0.042,
        rVineCordon: 0.022,
        rBasket: 0.19,
        rLantern: 0.075,
        trellisRows,
        hasHarvestProps
    });

    const matSoil = makeMat('mat_vineyard_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01, weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_vineyard_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_trellis_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matTimberDark = makeMat('mat_trellis_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.70, metalness: 0.03
    });
    const matBark = makeMat('mat_vine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.01, microKind: 'bark'
    });
    const matLeafMain = makeMat('mat_vine_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.58, metalness: 0.02
    });
    const matLeafTip = makeMat('mat_vine_leaf_tip', 'secondary_trim', {
        color: pal.leafTip, roughness: 0.54, metalness: 0.02
    });
    const matGrape = makeMat('mat_grape_cluster', 'organic_skin', {
        color: pal.grape, roughness: 0.16, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matWicker = makeMat('mat_harvest_wicker', 'wood_natural', {
        color: pal.wicker, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_trellis_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.autumn_harvest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vineyard_soil) matByName.mat_vineyard_soil.color.set(p.soil);
        if (matByName.mat_vineyard_stone) matByName.mat_vineyard_stone.color.set(p.stone);
        if (matByName.mat_trellis_timber) matByName.mat_trellis_timber.color.set(p.timber);
        if (matByName.mat_trellis_timber_dark) matByName.mat_trellis_timber_dark.color.set(p.timberDark);
        if (matByName.mat_vine_bark) matByName.mat_vine_bark.color.set(p.bark);
        if (matByName.mat_vine_leaf_main) matByName.mat_vine_leaf_main.color.set(p.leafMain);
        if (matByName.mat_vine_leaf_tip) matByName.mat_vine_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_grape_cluster) matByName.mat_grape_cluster.color.set(p.grape);
        if (matByName.mat_harvest_wicker) matByName.mat_harvest_wicker.color.set(p.wicker);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Locked 2.000m x 2.000m Ground Tile & Cobblestone Path
    const baseTile = markNamedPart(makeMesh(
        'vineyard_tile_base',
        makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.025, { segments: 2, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matSoil
    ));
    baseTile.position.set(0, L.tileH * 0.5, 0);
    animGroup.add(baseTile);

    const rowZs = L.trellisRows === 2 ? [-L.rowOffsetZ, L.rowOffsetZ] : [0.0];

    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.048, 0.18, 0.018, 2, 2.5));
    const paverCoords = L.trellisRows === 2
        ? [[-0.58, 0.0], [-0.18, 0.04], [0.22, -0.03], [0.62, 0.02]]
        : [[-0.56, 0.54], [-0.12, 0.58], [0.28, -0.56], [-0.26, -0.54]];
    for (let i = 0; i < paverCoords.length; i++) {
        const [px, pz] = paverCoords[i];
        const paver = makeMesh(`farm_step_stone_${i + 1}`, paverGeo, matStone);
        paver.position.set(px, L.tileH + 0.01, pz);
        paver.rotation.y = (rand() - 0.5) * 0.24;
        animGroup.add(paver);
    }
    paverGeo.dispose();

    // Shared geometries for posts, collars, finials, foliage puffs & grape clusters
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.022, 2, 2.45, 0.90));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.13, 0.165, 0.024, 2, 2.5, 0.88));
    const capGeo = makeLatheProfile([
        [0, 0.0], [0.068, 0.0], [0.072, 0.022], [0.052, 0.042], [0.036, 0.068], [0, 0.082]
    ], 12);
    const bandGeo = makeRoundedBox(0.128, 0.042, 0.128, 0.01, 1, 2.6);
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rowHalfSpanX * 2 + 0.18, 0.082, 0.088, 0.018, 2, 2.5));
    const moundGeo = makeRoundedBox(L.moundW, L.moundH, L.moundD, 0.038, 2, 2.35, 0.86);

    const leafPuffA = makeSmoothBlob(0.18, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2, scaleX: 1.38, scaleY: 0.88, scaleZ: 0.96, seed: 11 });
    const leafPuffB = makeSmoothBlob(0.15, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.5, scaleX: 1.24, scaleY: 0.92, scaleZ: 0.92, seed: 29 });

    const grapeClusterGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.055, 0], r: 0.042 },
        { op: 'add', pos: [-0.032, 0.036, 0.022], r: 0.038 },
        { op: 'add', pos: [0.032, 0.036, 0.022], r: 0.038 },
        { op: 'add', pos: [0, 0.032, -0.028], r: 0.038 },
        { op: 'add', pos: [-0.024, -0.008, -0.008], r: 0.036 },
        { op: 'add', pos: [0.024, -0.008, 0.014], r: 0.036 },
        { op: 'add', pos: [0, -0.046, 0.004], r: 0.032 }
    ], { resolution: 14, blend: 0.014, creaseAO: 0.25, seed: 7 });

    // 2. Build Trellis Rows (Posts, Wires, Vines, Foliage, Grape Clusters)
    for (let rIdx = 0; rIdx < rowZs.length; rIdx++) {
        const rz = rowZs[rIdx];
        const rTag = `r${rIdx + 1}`;

        const mound = markNamedPart(makeMesh(`vineyard_furrow_${rTag}`, moundGeo, matSoil));
        mound.position.set(0, L.tileH + L.moundH * 0.5 - 0.015, rz);
        animGroup.add(mound);

        const postXs = [-L.rowHalfSpanX, 0, L.rowHalfSpanX];
        for (let pIdx = 0; pIdx < postXs.length; pIdx++) {
            const px = postXs[pIdx];
            const isEnd = pIdx !== 1;
            const post = markNamedPart(makeMesh(`trellis_post_${rTag}_${pIdx + 1}`, postGeo, matTimber));
            post.position.set(px, L.postBotY + L.postH * 0.5, rz);
            if (isEnd) post.rotation.z = (px < 0 ? 1 : -1) * 0.022;
            animGroup.add(post);

            const collar = makeMesh(`post_collar_${rTag}_${pIdx + 1}`, collarGeo, matStone);
            collar.position.set(px, L.tileH + L.moundH + 0.025, rz);
            animGroup.add(collar);

            const cap = makeMesh(`post_cap_${rTag}_${pIdx + 1}`, capGeo, matTimberDark);
            cap.position.set(px, L.postTopY - 0.012, rz);
            animGroup.add(cap);

            if (isEnd) {
                const band = makeMesh(`post_iron_band_${rTag}_${pIdx + 1}`, bandGeo, matIron);
                band.position.set(px, L.railY, rz);
                animGroup.add(band);
            }
        }

        const topRail = markNamedPart(makeMesh(`trellis_top_rail_${rTag}`, railGeo, matTimberDark));
        topRail.position.set(0, L.railY, rz);
        animGroup.add(topRail);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `trellis_brace_${rTag}_${sgn > 0 ? 'r' : 'l'}`,
                [sgn * L.rowHalfSpanX, L.railY - 0.30, rz],
                [sgn * (L.rowHalfSpanX - 0.28), L.railY, rz],
                0.028, matTimber, { parent: animGroup, embed: 0.025 }
            );
        }

        const wireFracs = [0.34, 0.58, 0.80];
        for (let wIdx = 0; wIdx < wireFracs.length; wIdx++) {
            const wy = L.postBotY + L.postH * wireFracs[wIdx];
            makeStrutBetween(
                `trellis_wire_${rTag}_${wIdx + 1}`,
                [-L.rowHalfSpanX, wy, rz],
                [L.rowHalfSpanX, wy, rz],
                L.rWire, matIron, { parent: animGroup, embed: 0.02 }
            );
        }

        // Gnarled Vine Trunks & Horizontal Cordons
        const vineXs = [-0.38, 0.38];
        const midWireY = L.postBotY + L.postH * 0.58;
        const highWireY = L.postBotY + L.postH * 0.80;

        for (let vIdx = 0; vIdx < vineXs.length; vIdx++) {
            const vx = vineXs[vIdx];
            const dir = vIdx === 0 ? -1 : 1;
            const trunkPts = [
                [vx, L.tileH + L.moundH - 0.03, rz],
                [vx + dir * 0.04, L.postBotY + L.postH * 0.26, rz + 0.035],
                [vx - dir * 0.03, L.postBotY + L.postH * 0.48, rz - 0.025],
                [vx + dir * 0.02, midWireY + 0.04, rz + 0.015],
                [vx - dir * 0.05, highWireY, rz]
            ];
            const trunkGeo = makeTaperedTube(trunkPts, [L.rVineBase, 0.034, 0.028, 0.024, 0.018], 12, 8);
            const trunkMesh = markNamedPart(makeMesh(`grapevine_trunk_${rTag}_${vIdx + 1}`, trunkGeo, matBark));
            animGroup.add(trunkMesh);

            const cordonPts = [
                [vx, midWireY, rz],
                [vx + dir * 0.16, midWireY + 0.04, rz + 0.03],
                [vx + dir * 0.30, midWireY - 0.02, rz - 0.025]
            ];
            const cordonGeo = makeTaperedTube(cordonPts, [L.rVineCordon, 0.018, 0.012], 8, 6);
            animGroup.add(makeMesh(`grapevine_cordon_${rTag}_${vIdx + 1}`, cordonGeo, matBark));
        }

        // Lush Layered Cloud-Puff Vine Foliage (Visible Front, Back & Top)
        const foliageSlots = [
            [-0.56, highWireY + 0.06, 0.04, 1.05, true],
            [-0.24, midWireY + 0.14, -0.05, 1.15, false],
            [0.02, highWireY + 0.12, 0.05, 1.18, true],
            [0.28, midWireY + 0.10, 0.06, 1.10, false],
            [0.54, highWireY + 0.04, -0.04, 1.02, true],
            [-0.42, midWireY - 0.04, -0.06, 0.92, false],
            [0.42, midWireY - 0.05, 0.05, 0.94, true]
        ];
        for (let fIdx = 0; fIdx < foliageSlots.length; fIdx++) {
            const [fx, fy, fzOff, fScale, useTip] = foliageSlots[fIdx];
            const leaf = makeMesh(
                `vine_canopy_${rTag}_${fIdx + 1}`,
                fIdx % 2 === 0 ? leafPuffA : leafPuffB,
                useTip ? matLeafTip : matLeafMain
            );
            leaf.position.set(fx, fy, rz + fzOff);
            leaf.scale.setScalar(fScale);
            leaf.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.22);
            animGroup.add(leaf);
        }

        // Hanging Glossy Grape Clusters (Both +Z and -Z sides)
        const grapeSlots = [
            [-0.50, midWireY + 0.02, 0.11],
            [-0.14, highWireY - 0.06, 0.12],
            [0.22, midWireY - 0.02, 0.11],
            [0.52, highWireY - 0.10, -0.11],
            [-0.28, highWireY - 0.08, -0.12],
            [0.08, midWireY - 0.04, -0.11]
        ];
        for (let gIdx = 0; gIdx < grapeSlots.length; gIdx++) {
            const [gx, gy, gzOff] = grapeSlots[gIdx];
            const bunch = makeMesh(`grape_cluster_${rTag}_${gIdx + 1}`, grapeClusterGeo, matGrape);
            bunch.position.set(gx, gy - 0.06, rz + gzOff);
            bunch.rotation.set(0.08 * Math.sign(gzOff), rand() * Math.PI, (rand() - 0.5) * 0.14);
            animGroup.add(bunch);

            makeStrutBetween(
                `grape_stem_${rTag}_${gIdx + 1}`,
                [gx, gy + 0.04, rz + gzOff * 0.4],
                [gx, gy - 0.01, rz + gzOff],
                0.008, matBark, { parent: animGroup, embed: 0.012 }
            );
        }

        addCollider({
            name: `col_trellis_row_${rIdx + 1}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, L.postBotY + L.postH * 0.5, rz],
            halfExtents: [L.rowHalfSpanX + 0.12, L.postH * 0.5, 0.20],
            layer: 'foliage'
        });
    }

    // 3. Hero Asymmetric Harvest Props (Basket, Hanging Brass Lantern & Varietal Plaque)
    if (L.hasHarvestProps) {
        const frontRowZ = rowZs[rowZs.length - 1];

        // A. Woven Wicker Harvest Basket brimming with grapes (strictly inside ±0.88m)
        const basketX = 0.56;
        const basketZ = L.trellisRows === 2 ? 0.72 : 0.52;
        const basketGeo = makeLatheProfile([
            [0, 0.0], [0.135, 0.0], [0.155, 0.05], [0.185, 0.18], [L.rBasket + 0.012, 0.22],
            [L.rBasket + 0.012, 0.245], [L.rBasket - 0.02, 0.245], [0.145, 0.17], [0.11, 0.04], [0, 0.04]
        ], 16);
        const basket = markNamedPart(makeMesh('harvest_wicker_basket', basketGeo, matWicker));
        basket.position.set(basketX, L.tileH - 0.01, basketZ);
        animGroup.add(basket);

        for (const sgn of [-1, 1]) {
            const handlePts = [
                [basketX + sgn * 0.17, L.tileH + 0.22, basketZ - 0.04],
                [basketX + sgn * 0.21, L.tileH + 0.27, basketZ],
                [basketX + sgn * 0.17, L.tileH + 0.22, basketZ + 0.04]
            ];
            animGroup.add(makeMesh(`basket_handle_${sgn > 0 ? 'r' : 'l'}`, makeTaperedTube(handlePts, 0.014, 8, 6), matWicker));
        }

        const basketGrapeOffsets = [[-0.05, 0.22, 0.03], [0.05, 0.23, -0.02], [0.0, 0.26, 0.01]];
        for (let bIdx = 0; bIdx < basketGrapeOffsets.length; bIdx++) {
            const [dx, dy, dz] = basketGrapeOffsets[bIdx];
            const bg = makeMesh(`basket_grapes_${bIdx + 1}`, grapeClusterGeo, matGrape);
            bg.position.set(basketX + dx, L.tileH + dy, basketZ + dz);
            bg.rotation.set(0.45, bIdx * 2.1, 0.35);
            bg.scale.setScalar(0.95);
            animGroup.add(bg);
        }

        // B. Hanging Brass Farm Lantern on Wrought-Iron Crook (Front-Left End Post)
        const lanX = -L.rowHalfSpanX;
        const lanHookY = L.railY - 0.06;
        const lanZ = frontRowZ + 0.21;
        const crookPts = [
            [lanX, lanHookY - 0.16, frontRowZ],
            [lanX, lanHookY + 0.02, frontRowZ + 0.12],
            [lanX, lanHookY + 0.04, lanZ],
            [lanX, lanHookY - 0.02, lanZ]
        ];
        animGroup.add(makeMesh('lantern_iron_crook', makeTaperedTube(crookPts, 0.015, 10, 6), matIron));

        const lanTopY = lanHookY - 0.04;
        const lanCapGeo = makeLatheProfile([
            [0, 0.0], [L.rLantern + 0.015, 0.0], [L.rLantern * 0.8, 0.04], [0.022, 0.07], [0, 0.075]
        ], 12);
        const lanCap = markNamedPart(makeMesh('farm_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanX, lanTopY - 0.065, lanZ);
        animGroup.add(lanCap);

        const lanBaseGeo = makeLatheProfile([
            [0, 0.0], [L.rLantern * 0.72, 0.0], [L.rLantern + 0.008, 0.032], [L.rLantern, 0.048], [0, 0.048]
        ], 12);
        const lanBase = makeMesh('farm_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanX, lanTopY - 0.225, lanZ);
        animGroup.add(lanBase);

        const lanCoreGeo = makeLatheProfile([
            [0, 0.0], [L.rLantern * 0.68, 0.0], [L.rLantern * 0.76, 0.065], [L.rLantern * 0.65, 0.125], [0, 0.125]
        ], 12);
        const lanCore = markNamedPart(makeMesh('farm_lantern_glow', lanCoreGeo, matLanternGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.185, lanZ);
        animGroup.add(lanCore);

        for (let cIdx = 0; cIdx < 3; cIdx++) {
            const ang = (cIdx / 3) * Math.PI * 2 + 0.4;
            const cx = lanX + Math.cos(ang) * (L.rLantern * 0.88);
            const cz = lanZ + Math.sin(ang) * (L.rLantern * 0.88);
            makeStrutBetween(
                `lantern_cage_rib_${cIdx + 1}`,
                [cx, lanTopY - 0.185, cz],
                [cx, lanTopY - 0.058, cz],
                0.007, matIron, { parent: animGroup, embed: 0.008 }
            );
        }

        // C. Wooden Vineyard Varietal Plaque with 512px Canvas Emblem (Front-Right End Post)
        const signX = L.rowHalfSpanX;
        const signY = L.postBotY + L.postH * 0.62;
        const signZ = frontRowZ + 0.088;
        const signBoard = markNamedPart(makeMesh(
            'vineyard_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.20, 0.036, 0.01, 2, 2.5)),
            matTimberDark
        ));
        signBoard.position.set(signX, signY, signZ);
        animGroup.add(signBoard);

        makeStrutBetween('sign_mount_bolt', [signX, signY, frontRowZ], [signX, signY, signZ], 0.018, matIron, { parent: animGroup, embed: 0.01 });

        const plaqueDecalMat = makeCanvasDecal('mat_vineyard_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3E2614';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);

            // Stylized grape emblem
            ctx2d.fillStyle = '#8E3A96';
            const berries = [[256, 155], [220, 175], [292, 175], [238, 212], [274, 212], [256, 250]];
            for (const [bx, by] of berries) {
                ctx2d.beginPath();
                ctx2d.arc(bx, by, 24, 0, Math.PI * 2);
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#62B04B';
            ctx2d.beginPath();
            ctx2d.ellipse(230, 118, 34, 18, -0.4, 0, Math.PI * 2);
            ctx2d.ellipse(282, 118, 34, 18, 0.4, 0, Math.PI * 2);
            ctx2d.fill();

            ctx2d.fillStyle = '#F6E8CC';
            ctx2d.font = 'bold 64px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('VINO', w * 0.5, h * 0.72, w * 0.76);
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('EST. 1894', w * 0.5, h * 0.86, w * 0.72);
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });

        mountSurfaceDecal('vineyard_plaque_emblem', signBoard, plaqueDecalMat, [0.22, 0.16], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    postGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();
    bandGeo.dispose();
    railGeo.dispose();
    moundGeo.dispose();
    leafPuffA.dispose();
    leafPuffB.dispose();
    grapeClusterGeo.dispose();

    // 4. Sockets & Primary Ground Collider
    addSocket('front_entry', animGroup, [0, L.tileH, 0.86], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.postTopY + 0.08, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, L.tileH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_vineyard_tile_ground',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.tileH * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.tileH * 0.5, L.tileD * 0.5],
        layer: 'terrain'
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