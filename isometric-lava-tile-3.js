// Asset: isometric_lava_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z Hex Strategy Volcanic Lava Tile (1.732m Grid-Locked, -0.40m Dual-Strata Skirt)
// Recessed Molten Caldera & Fissures, Obsidian Spires, Basalt Columns & Toggleable Iron-Basalt Bridge

export const meta = {
    id: 'isometric_lava_tile',
    name: 'Isometric Lava Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'volcanic_hazard', 'magma_fissure'],
    sceneTags: ['hex', 'tile', 'isometric', 'lava', 'volcanic', 'magma', 'obsidian', 'basalt', 'strategy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'molten_basalt', options: ['molten_basalt', 'obsidian_crimson', 'sulfur_caldera'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        spireCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasObsidianBridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Molten Basalt Frontier',
            values: { colorway: 'molten_basalt', accentColor: '', elevationLevel: 2, spireCount: 4, hasObsidianBridge: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Magma Flats',
            values: { colorway: 'molten_basalt', accentColor: '', elevationLevel: 1, spireCount: 2, hasObsidianBridge: false, nightMode: false }
        },
        grand_max: {
            label: 'Crimson Caldera Peak',
            values: { colorway: 'obsidian_crimson', accentColor: '', elevationLevel: 4, spireCount: 6, hasObsidianBridge: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Eruption Glow',
            values: { colorway: 'obsidian_crimson', accentColor: '#FF4500', elevationLevel: 3, spireCount: 5, hasObsidianBridge: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sulfur Crag Chasm',
            values: { colorway: 'sulfur_caldera', accentColor: '#FFB800', elevationLevel: 3, spireCount: 4, hasObsidianBridge: false, nightMode: false }
        }
    },
    relatedAssets: [
        'isometric_obsidian_citadel_hex',
        'isometric_magma_river_hex',
        'volcanic_basalt_spire_hex',
        'isometric_ash_wastes_hex'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['molten_basalt', 'obsidian_crimson', 'sulfur_caldera'], 'molten_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const spireCount = clampInt(options.spireCount, 2, 6, 4);
    const hasObsidianBridge = options.hasObsidianBridge !== undefined ? Boolean(options.hasObsidianBridge) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, spireCount, hasObsidianBridge, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        molten_basalt: {
            bedrock: '#29272E',
            crust: '#3E3A44',
            scoria: '#564748',
            obsidian: '#1D1E26',
            metal: '#484E58',
            magma: '#FF6A1A',
            magmaCore: '#FFB347'
        },
        obsidian_crimson: {
            bedrock: '#1E1A24',
            crust: '#322836',
            scoria: '#4C333B',
            obsidian: '#14121C',
            metal: '#463F4D',
            magma: '#FF3B2F',
            magmaCore: '#FF8A3D'
        },
        sulfur_caldera: {
            bedrock: '#2E2C28',
            crust: '#4A463B',
            scoria: '#6B5E42',
            obsidian: '#24231F',
            metal: '#565044',
            magma: '#FF9E1B',
            magmaCore: '#FFE066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.molten_basalt;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const tierH = 0.12;
    const capTopY = 0.006;
    const topY = capTopY + (elevationLevel - 1) * tierH;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        capDepth: 0.071,
        capTopY,
        tierH,
        topY,
        elevationLevel,
        spireCount,
        hasObsidianBridge,
        rPool: Math.max(0.16, 0.24 - (elevationLevel - 1) * 0.022),
        maxPropApothem: 0.72
    });

    const microStone = roleProfile.primaryMicroKind || 'stone';
    const matBedrock = makeMat('mat_lava_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.91, metalness: 0.03,
        microTexture: true, microKind: microStone, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCrust = makeMat('mat_lava_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: microStone, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matScoria = makeMat('mat_lava_scoria', 'stone_mineral', {
        color: pal.scoria, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_lava_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.24, hdrMetalness: 0.48
    });
    const matMetal = makeMat('mat_lava_iron', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.82
    });
    const matMagma = makeMat('mat_lava_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.20, metalness: 0.06,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.18] });

    const matRuneDecal = makeCanvasDecal('decal_volcanic_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242128';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.72, h * 0.68);
        ctx.lineTo(w * 0.28, h * 0.68);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.magmaCore;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.53, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.72,
        metalness: 0.08,
        dayEmissive: magmaHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: magmaHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.molten_basalt;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_lava_bedrock) matByName.mat_lava_bedrock.color.set(p.bedrock);
        if (matByName.mat_lava_crust) matByName.mat_lava_crust.color.set(p.crust);
        if (matByName.mat_lava_scoria) matByName.mat_lava_scoria.color.set(p.scoria);
        if (matByName.mat_lava_obsidian) matByName.mat_lava_obsidian.color.set(p.obsidian);
        if (matByName.mat_lava_iron) matByName.mat_lava_iron.color.set(p.metal);
        if (matByName.mat_lava_magma) {
            matByName.mat_lava_magma.color.set(mHex);
            setDayEmissive(matByName.mat_lava_magma, mHex, 0.45);
            setNightEmissive(matByName.mat_lava_magma, mHex, 1.55);
        }
        if (matByName.decal_volcanic_rune) {
            setDayEmissive(matByName.decal_volcanic_rune, mHex, 0.32);
            setNightEmissive(matByName.decal_volcanic_rune, mHex, 1.25);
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

    const clampToHex = (x, z, maxApothem) => {
        const ax = Math.abs(x);
        const az = Math.abs(z);
        const d = Math.max(ax, ax * 0.5 + az * 0.8660254);
        if (d <= maxApothem || d < 1e-6) return [x, z];
        const s = maxApothem / d;
        return [x * s, z * s];
    };

    // 1. Primary Dual-Strata Hex Base (Exact 1.732m Pointy-Top +Z, -0.40m Skirt)
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.985), L.capDepth, 0.014, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_basalt_cap', capGeo, matCrust));
    capMesh.position.set(0, L.capTopY - L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 2. Stepped Volcanic Basalt Terraces (elevationLevel 2..4)
    const tierRadii = [L.R * 0.985];
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = L.R * (0.76 - (lv - 1) * 0.13);
        tierRadii.push(rTier);
        const tDepth = L.tierH + 0.018;
        const tGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeHexPts(rTier), tDepth, 0.015, { axis: 'y', bevelSegments: 2 })
        );
        const tMesh = markNamedPart(makeMesh(`hex_basalt_terrace_${lv}`, tGeo, lv === L.elevationLevel - 1 ? matCrust : matBedrock));
        tMesh.position.set(0, L.capTopY + lv * L.tierH - tDepth * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // 3. Recessed Caldera Magma Pool & Winding Lava Fissures
    const poolPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const wobble = 0.88 + ((i % 3) * 0.08);
        poolPts.push([Math.cos(ang) * L.rPool * wobble, Math.sin(ang) * L.rPool * wobble]);
    }
    const poolGeo = makeBeveledExtrude(poolPts, 0.022, 0.005, { axis: 'y', bevelSegments: 1 });
    const poolMesh = markNamedPart(makeMesh('hex_magma_caldera_pool', poolGeo, matMagma, false));
    poolMesh.position.set(0, L.topY - 0.004, 0);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    const fissureAGeo = makeTaperedTube([
        [0.06, L.capTopY + 0.002, 0.12],
        [0.24, L.capTopY + 0.003, 0.24],
        [0.42, L.capTopY + 0.003, 0.34],
        [0.58, L.capTopY + 0.002, 0.40]
    ], [0.055, 0.062, 0.048, 0.024], 12, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] });
    const fissureAMesh = markNamedPart(makeMesh('hex_magma_fissure_fwd', fissureAGeo, matMagma, false));
    animGroup.add(fissureAMesh);
    fissureAGeo.dispose();

    const fissureBGeo = makeTaperedTube([
        [-0.08, L.capTopY + 0.002, -0.10],
        [-0.28, L.capTopY + 0.003, -0.22],
        [-0.46, L.capTopY + 0.003, -0.28],
        [-0.58, L.capTopY + 0.002, -0.34]
    ], [0.050, 0.056, 0.042, 0.022], 12, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] });
    const fissureBMesh = markNamedPart(makeMesh('hex_magma_fissure_aft', fissureBGeo, matMagma, false));
    animGroup.add(fissureBMesh);
    fissureBGeo.dispose();

    // Cascading lava veins down elevated terraces
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const yHi = L.capTopY + lv * L.tierH + 0.004;
        const yLo = L.capTopY + (lv - 1) * L.tierH - 0.004;
        const rEdge = tierRadii[lv] * 0.85;
        const ang = lv % 2 === 1 ? 0.62 : Math.PI + 0.58;
        const [xIn, zIn] = clampToHex(Math.cos(ang) * (rEdge - 0.06), Math.sin(ang) * (rEdge - 0.06), L.maxPropApothem - 0.05);
        const [xOut, zOut] = clampToHex(Math.cos(ang) * (rEdge + 0.05), Math.sin(ang) * (rEdge + 0.05), L.maxPropApothem - 0.05);
        const veinGeo = makeTaperedTube([
            [xIn, yHi, zIn],
            [(xIn + xOut) * 0.52, (yHi + yLo) * 0.54, (zIn + zOut) * 0.52],
            [xOut, yLo, zOut]
        ], [0.028, 0.032, 0.022], 8, 6, { profile: 'round' });
        const veinMesh = makeMesh(`hex_lava_cascade_${lv}`, veinGeo, matMagma, false);
        animGroup.add(veinMesh);
        veinGeo.dispose();
    }

    // 4. Caldera Basalt Rim Rocks, Magma Bubbles & Cooling Crust Rafts
    const rimRockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.082, 0)));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const rRim = L.rPool + 0.055;
        const [rx, rz] = clampToHex(Math.cos(ang) * rRim, Math.sin(ang) * rRim, L.maxPropApothem - 0.08);
        const rimRock = makeMesh(`hex_caldera_rim_${i + 1}`, rimRockGeo, i % 2 === 0 ? matCrust : matScoria);
        rimRock.position.set(rx, L.topY + 0.022, rz);
        rimRock.scale.set(1.22, 0.62 + (i % 2) * 0.18, 0.92);
        rimRock.rotation.set((rand() - 0.5) * 0.20, ang + 0.4, (rand() - 0.5) * 0.20);
        animGroup.add(rimRock);
    }
    rimRockGeo.dispose();

    const bubbleGeo = makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05 });
    const bubbleCoords = [
        [0.05, 0.04, 1.05],
        [-0.07, -0.05, 0.85],
        [0.06, -0.08, 0.72],
        [-0.04, 0.09, 0.92]
    ];
    for (let b = 0; b < bubbleCoords.length; b++) {
        const [bx, bz, bs] = bubbleCoords[b];
        const bub = makeMesh(`hex_magma_bubble_${b + 1}`, bubbleGeo, matMagma, false);
        bub.position.set(bx, L.topY + 0.008, bz);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const raftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.045, -0.028], [0.032, -0.036], [0.052, 0.012], [0.014, 0.038], [-0.038, 0.024]
    ], 0.024, 0.005, { axis: 'y', bevelSegments: 1 }));
    for (const [ri, rx, rz, ry] of [[1, -0.04, 0.02, 0.35], [2, 0.07, -0.03, -0.82]]) {
        const raft = makeMesh(`hex_cooling_crust_${ri}`, raftGeo, matObsidian);
        raft.position.set(rx, L.topY + 0.004, rz);
        raft.rotation.y = ry;
        animGroup.add(raft);
    }
    raftGeo.dispose();

    // 5. Hero Sculpted Obsidian Spires & Companion Shards (structure knob: spireCount)
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.078, 0.01], [0.068, 0.09], [0.046, 0.22], [0.020, 0.34], [0, 0.39]
    ], 6)));
    const spireCollarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085, 0)));
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.038, 0.01], [0.026, 0.11], [0, 0.18]
    ], 5)));

    const spireBaseY = L.elevationLevel > 1 ? L.topY - L.tierH : L.capTopY;
    const spireRingR = L.elevationLevel > 1 ? Math.min(0.54, tierRadii[L.elevationLevel - 1] * 0.88) : 0.46;

    for (let s = 0; s < L.spireCount; s++) {
        const ang = (s / L.spireCount) * Math.PI * 2 + 0.88;
        const onTop = s < 2 || L.elevationLevel === 1;
        const yHost = onTop ? L.topY : spireBaseY;
        const rDist = onTop ? (L.rPool + 0.12 + (s % 2) * 0.05) : (spireRingR + 0.04);
        const [sx, sz] = clampToHex(Math.cos(ang) * rDist, Math.sin(ang) * rDist, L.maxPropApothem - 0.10);

        const hScale = onTop ? (0.85 + (s % 3) * 0.22) : (0.72 + (s % 2) * 0.24);
        const spire = markNamedPart(makeMesh(`hex_obsidian_spire_${s + 1}`, spireGeo, matObsidian));
        spire.position.set(sx, yHost - 0.024, sz);
        spire.scale.set(0.95, hScale, 0.90);
        spire.rotation.set((rand() - 0.5) * 0.22, ang, (rand() - 0.5) * 0.22);
        animGroup.add(spire);

        const collar = makeMesh(`hex_spire_collar_${s + 1}`, spireCollarGeo, s % 2 === 0 ? matScoria : matBedrock);
        collar.position.set(sx, yHost + 0.018, sz);
        collar.scale.set(1.18, 0.58, 1.08);
        collar.rotation.y = ang * 1.3;
        animGroup.add(collar);

        const [kx, kz] = clampToHex(sx + Math.cos(ang + 0.55) * 0.075, sz + Math.sin(ang + 0.55) * 0.075, L.maxPropApothem - 0.06);
        const shard = makeMesh(`hex_obsidian_shard_${s + 1}`, shardGeo, matObsidian);
        shard.position.set(kx, yHost - 0.018, kz);
        shard.scale.set(0.85, 0.78 + (s % 2) * 0.25, 0.85);
        shard.rotation.set(0.28, ang + 0.8, -0.22);
        animGroup.add(shard);
    }
    spireGeo.dispose();
    spireCollarGeo.dispose();
    shardGeo.dispose();

    // 6. Toggleable Forged-Iron & Basalt Magma Bridge (structure knob: hasObsidianBridge)
    if (L.hasObsidianBridge) {
        const bridgeY = L.capTopY;
        const [bx, bz] = clampToHex(0.32, 0.28, L.maxPropApothem - 0.18);
        const bridgeYaw = Math.atan2(0.40 - 0.12, 0.58 - 0.06) + Math.PI * 0.5;
        const cosY = Math.cos(bridgeYaw);
        const sinY = Math.sin(bridgeYaw);

        const pierGeo = makeRoundedBox(0.11, 0.085, 0.12, 0.014, 2);
        for (const [pi, side] of [[1, -1], [2, 1]]) {
            const off = side * 0.135;
            const [px, pz] = clampToHex(bx + cosY * off, bz - sinY * off, L.maxPropApothem - 0.08);
            const pier = makeMesh(`hex_bridge_pier_${pi}`, pierGeo, matBedrock);
            pier.position.set(px, bridgeY + 0.022, pz);
            pier.rotation.y = bridgeYaw;
            animGroup.add(pier);
        }
        pierGeo.dispose();

        const deckGeo = makeRoundedBox(0.34, 0.036, 0.145, 0.010, 2);
        const deck = markNamedPart(makeMesh('hex_obsidian_bridge_deck', deckGeo, matCrust));
        deck.position.set(bx, bridgeY + 0.064, bz);
        deck.rotation.y = bridgeYaw;
        animGroup.add(deck);
        deckGeo.dispose();

        const railGeo = makeRoundedBox(0.32, 0.016, 0.018, 0.004, 2);
        const postGeo = makeRoundedBox(0.028, 0.072, 0.028, 0.006, 2);
        const emberGeo = makeSmoothBlob(0.016, { wSeg: 6, hSeg: 5, amp: 0.06 });
        for (const [ri, zSide] of [[1, -1], [2, 1]]) {
            const zOff = zSide * 0.064;
            const rail = makeMesh(`hex_bridge_rail_${ri}`, railGeo, matMetal);
            rail.position.set(bx + sinY * zOff, bridgeY + 0.098, bz + cosY * zOff);
            rail.rotation.y = bridgeYaw;
            animGroup.add(rail);

            const postOff = 0.125 * (ri === 1 ? -1 : 1);
            const px = bx + cosY * postOff + sinY * zOff;
            const pz = bz - sinY * postOff + cosY * zOff;
            const post = makeMesh(`hex_bridge_bollard_${ri}`, postGeo, matMetal);
            post.position.set(px, bridgeY + 0.092, pz);
            post.rotation.y = bridgeYaw;
            animGroup.add(post);

            const ember = makeMesh(`hex_bridge_lantern_${ri}`, emberGeo, matMagma, false);
            ember.position.set(px, bridgeY + 0.132, pz);
            animGroup.add(ember);
        }
        railGeo.dispose();
        postGeo.dispose();
        emberGeo.dispose();
    }

    // 7. Perimeter Hexagonal Basalt Columns, Scoria Rubble & Volcanic Rune Cairn (4-View Detail)
    const colHexPts = makeHexPts(0.052);
    const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(colHexPts, 0.14, 0.008, { axis: 'y', bevelSegments: 1 }));
    const colSpecs = [
        [-0.56, 0.18, 0.92],
        [-0.48, 0.28, 1.18],
        [-0.54, 0.08, 0.68],
        [0.48, -0.34, 1.05],
        [0.56, -0.24, 0.78],
        [-0.14, -0.58, 0.88]
    ];
    for (let c = 0; c < colSpecs.length; c++) {
        const [cxRaw, czRaw, ch] = colSpecs[c];
        const [cx, cz] = clampToHex(cxRaw, czRaw, L.maxPropApothem - 0.06);
        const colMesh = makeMesh(`hex_basalt_column_${c + 1}`, colGeo, c % 2 === 0 ? matBedrock : matCrust);
        colMesh.position.set(cx, L.capTopY + ch * 0.052 - 0.018, cz);
        colMesh.scale.set(1.0, ch, 1.0);
        colMesh.rotation.y = c * 0.52;
        animGroup.add(colMesh);
    }
    colGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.052, 0));
    const pebbleCoords = [
        [-0.24, 0.56],
        [0.18, -0.54],
        [0.58, 0.08],
        [-0.36, -0.46]
    ];
    for (let p = 0; p < pebbleCoords.length; p++) {
        const [px, pz] = clampToHex(pebbleCoords[p][0], pebbleCoords[p][1], L.maxPropApothem - 0.06);
        const peb = makeMesh(`hex_scoria_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matScoria : matBedrock);
        peb.position.set(px, L.capTopY + 0.012, pz);
        peb.scale.set(1.22, 0.52, 0.92);
        peb.rotation.y = p * 1.1;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const [cairnX, cairnZ] = clampToHex(-0.08, 0.54, L.maxPropApothem - 0.10);
    const cairnGeo = makeRoundedBox(0.16, 0.068, 0.16, 0.014, 2);
    const cairnMesh = markNamedPart(makeMesh('hex_survey_cairn', cairnGeo, matBedrock));
    cairnMesh.position.set(cairnX, L.capTopY + 0.020, cairnZ);
    cairnMesh.rotation.y = 0.24;
    animGroup.add(cairnMesh);
    cairnGeo.dispose();

    mountSurfaceDecal('hex_cairn_rune_decal', cairnMesh, matRuneDecal, [0.11, 0.11], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_lava_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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