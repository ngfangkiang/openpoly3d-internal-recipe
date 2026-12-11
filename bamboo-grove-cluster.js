// Asset: bamboo_grove_cluster | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi bamboo grove diorama with segmented culms, cloud-puff foliage, mossy plinth, and optional stone lantern.

export const meta = {
    id: 'bamboo_grove_cluster',
    name: 'Bamboo Grove Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_foliage', 'garden_diorama', 'night_glow', 'equippable_sockets'],
    sceneTags: ['bamboo', 'grove', 'nature', 'foliage', 'zen', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_jade', options: ['spring_jade', 'golden_autumn', 'misty_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        stalkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.2, step: 0.2 },
        hasStoneLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Jade Grove', values: { season: 'spring_jade', accentColor: '', stalkCount: 7, stalkHeight: 4.8, hasStoneLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout Patch', values: { season: 'spring_jade', accentColor: '', stalkCount: 5, stalkHeight: 3.6, hasStoneLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Emerald Thicket', values: { season: 'misty_emerald', accentColor: '', stalkCount: 9, stalkHeight: 6.2, hasStoneLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Night Grove', values: { season: 'misty_emerald', accentColor: '#FF9E2C', stalkCount: 8, stalkHeight: 5.2, hasStoneLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Autumn Stand', values: { season: 'golden_autumn', accentColor: '#FFBE42', stalkCount: 6, stalkHeight: 4.4, hasStoneLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['zen_koi_stone_pond', 'arched_timber_garden_bridge', 'mossy_torii_shrine_gate', 'carved_stone_pagoda_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_jade', 'golden_autumn', 'misty_emerald'], 'spring_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkCount = clampInt(options.stalkCount, 5, 9, 7);
    const stalkHeight = clamp(options.stalkHeight, 3.6, 6.2, 4.8);
    const hasStoneLantern = options.hasStoneLantern !== undefined ? Boolean(options.hasStoneLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, stalkCount, stalkHeight, hasStoneLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_jade: {
            culm: '#68A847', node: '#C7DC8A', leaf: '#45913D', leafHi: '#7BC452',
            moss: '#569E42', stone: '#7C858E', earth: '#6B4F37', shoot: '#7E5A38',
            glow: '#FF9E2C', spore: '#7FFFD4'
        },
        golden_autumn: {
            culm: '#A89B42', node: '#E5D387', leaf: '#C89238', leafHi: '#E6B94C',
            moss: '#7E8F3E', stone: '#86837C', earth: '#6D4C30', shoot: '#7B4E2D',
            glow: '#FFAE38', spore: '#FFD26A'
        },
        misty_emerald: {
            culm: '#3D8458', node: '#95C49E', leaf: '#2A6D4A', leafHi: '#4EA876',
            moss: '#3F8254', stone: '#6E7A85', earth: '#574234', shoot: '#654935',
            glow: '#FF9E2C', spore: '#66F0FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stalkCount,
        hasStoneLantern,
        rPlinth: 1.78 * S,
        plinthH: 0.22 * S,
        rMound: 1.56 * S,
        moundH: 0.20 * S,
        moundTopY: 0.36 * S,
        maxCulmH: stalkHeight * S,
        rCulmBase: 0.088 * S,
        lanternX: 0.94 * S,
        lanternZ: 0.72 * S,
        markerX: -0.96 * S,
        markerZ: 0.82 * S
    });

    const matCulm = makeMat('mat_bamboo_culm', 'wood_natural', {
        color: pal.culm, roughness: 0.36, metalness: 0.04, microKind: 'bark',
        weathering: roleProfile.weatheringPreset
    });
    const matNode = makeMat('mat_bamboo_node', 'secondary_trim', {
        color: pal.node, roughness: 0.54, metalness: 0.02
    });
    const matLeaf = makeMat('mat_bamboo_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.58, metalness: 0.02, aoBottom: 0.58
    });
    const matLeafHi = makeMat('mat_bamboo_leaf_hi', 'cloth_accent', {
        color: pal.leafHi, roughness: 0.52, metalness: 0.02, aoBottom: 0.64
    });
    const matMoss = makeMat('mat_moss_turf', 'primary_surface', {
        color: pal.moss, roughness: 0.88, metalness: 0.02, aoBottom: 0.52
    });
    const matStone = makeMat('mat_garden_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone'
    });
    const matEarth = makeMat('mat_earth_rim', 'stone_mineral', {
        color: pal.earth, roughness: 0.91, metalness: 0.02
    });
    const matShoot = makeMat('mat_bamboo_shoot', 'wood_natural', {
        color: pal.shoot, roughness: 0.72, metalness: 0.02, microKind: 'bark'
    });
    const matHemp = makeMat('mat_hemp_lashing', 'secondary_trim', {
        color: '#46372B', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: '#C89B46', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSporeGlow = makeMat('mat_moss_spore_glow', 'emissive_core', {
        color: pal.spore, roughness: 0.18, metalness: 0.04,
        emissive: pal.spore, emissiveIntensity: nightMode ? 1.35 : 0.10,
        dayEmissive: pal.spore, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.spore, nightEmissiveIntensity: 1.35
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 41, baseColor: pal.leaf, tipColor: pal.leafHi
    });
    const matUnderstory = makeMat('mat_understory_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, roughness: 0.72, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bamboo_culm) matByName.mat_bamboo_culm.color.set(p.culm);
        if (matByName.mat_bamboo_node) matByName.mat_bamboo_node.color.set(p.node);
        if (matByName.mat_bamboo_leaf) matByName.mat_bamboo_leaf.color.set(p.leaf);
        if (matByName.mat_bamboo_leaf_hi) matByName.mat_bamboo_leaf_hi.color.set(p.leafHi);
        if (matByName.mat_moss_turf) matByName.mat_moss_turf.color.set(p.moss);
        if (matByName.mat_garden_stone) matByName.mat_garden_stone.color.set(p.stone);
        if (matByName.mat_earth_rim) matByName.mat_earth_rim.color.set(p.earth);
        if (matByName.mat_bamboo_shoot) matByName.mat_bamboo_shoot.color.set(p.shoot);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
        if (matByName.mat_moss_spore_glow) {
            matByName.mat_moss_spore_glow.color.set(p.spore);
            setDayEmissive(matByName.mat_moss_spore_glow, p.spore, 0.10);
            setNightEmissive(matByName.mat_moss_spore_glow, p.spore, 1.35);
        }
    });

    // 1. Stepped Diorama Stone Plinth & Moss Mound (y >= 0, zero Z-fighting)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.04 * S],
        [L.rPlinth * 0.98, L.plinthH - 0.04 * S],
        [L.rPlinth * 0.91, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('grove_stone_plinth', bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, 24)), matStone));
    animGroup.add(plinthMesh);

    const earthProfile = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.87, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.85, L.plinthH + 0.06 * S],
        [L.rMound * 0.88, L.plinthH + 0.09 * S],
        [0, L.plinthH + 0.09 * S]
    ];
    const earthRing = makeMesh('grove_earth_bed', makeLatheProfile(earthProfile, 22), matEarth);
    animGroup.add(earthRing);

    const mossMound = markNamedPart(makeMesh('grove_moss_mound', makeSmoothBlob(L.rMound, {
        wSeg: 16, hSeg: 10, amp: 0.045, freq: 2.1, scaleX: 1.0, scaleY: 0.14, scaleZ: 0.94, seed: 11
    }), matMoss));
    mossMound.position.set(0, L.plinthH + 0.06 * S, 0);
    animGroup.add(mossMound);

    // 2. Sculpted Mossy Garden Boulders & Clamped Stepping Stones
    const boulderSpecs = [
        { name: 'grove_boulder_rear_l', pos: [-0.84 * S, L.moundTopY + 0.10 * S, -0.78 * S], r: 0.44 * S, sx: 1.25, sy: 0.78, sz: 0.96, rotY: 0.45 },
        { name: 'grove_boulder_rear_r', pos: [0.92 * S, L.moundTopY + 0.06 * S, -0.66 * S], r: 0.34 * S, sx: 1.15, sy: 0.72, sz: 1.05, rotY: -0.62 },
        { name: 'grove_boulder_mid_l', pos: [-1.10 * S, L.moundTopY + 0.02 * S, 0.08 * S], r: 0.28 * S, sx: 1.10, sy: 0.68, sz: 0.92, rotY: 0.92 }
    ];
    for (let bi = 0; bi < boulderSpecs.length; bi++) {
        const b = boulderSpecs[bi];
        const bGeo = bakeConvexEdgeHighlight(makeSmoothBlob(b.r, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.4, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 30 + bi * 7
        }));
        const bMesh = makeMesh(b.name, bGeo, matStone);
        bMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bMesh.rotation.y = b.rotY;
        animGroup.add(bMesh);
    }

    const stepSpecs = [
        { name: 'grove_step_stone_1', x: -0.18 * S, z: 1.14 * S, w: 0.56 * S, d: 0.36 * S, rotY: 0.18 },
        { name: 'grove_step_stone_2', x: 0.36 * S, z: 0.92 * S, w: 0.46 * S, d: 0.32 * S, rotY: -0.24 }
    ];
    for (const st of stepSpecs) {
        const sMesh = makeMesh(st.name, makeRoundedBox(st.w, 0.10 * S, st.d, 0.035 * S, 2, 2.4), matStone);
        sMesh.position.set(st.x, L.moundTopY + 0.01 * S, st.z);
        sMesh.rotation.y = st.rotY;
        animGroup.add(sMesh);
    }

    // Carved Stone Garden Marker with 512px Civilization Motif Decal
    const markerStone = markNamedPart(makeMesh('grove_stone_marker', bakeConvexEdgeHighlight(
        makeRoundedBox(0.42 * S, 0.64 * S, 0.18 * S, 0.04 * S, 2, 2.45, 0.88)
    ), matStone));
    markerStone.position.set(L.markerX, L.moundTopY + 0.28 * S, L.markerZ);
    markerStone.rotation.y = 0.36;
    animGroup.add(markerStone);

    const motifMat = makeCanvasDecal('mat_grove_seal_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.stone, primaryColor: '#E0B85C', accentColor: pal.culm
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12, clipCircle: true });
    mountSurfaceDecal('grove_marker_seal', markerStone, motifMat, [0.27 * S, 0.27 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 3. Segmented Bamboo Culms + Side Twigs + Layered Cloud-Puff Canopies
    const culmGroup = makeGroup('bamboo_culms_group');
    animGroup.add(culmGroup);

    const culmLayouts = [
        { x: -0.04, z: -0.08, hMul: 1.00, rMul: 1.08, tiltX: 0.03, tiltZ: -0.04, nodes: 8, yaw: 0.3 },
        { x: -0.44, z: -0.34, hMul: 0.93, rMul: 0.98, tiltX: -0.05, tiltZ: 0.07, nodes: 7, yaw: 1.8 },
        { x: 0.42, z: -0.26, hMul: 0.89, rMul: 0.95, tiltX: 0.04, tiltZ: -0.07, nodes: 7, yaw: 3.1 },
        { x: -0.36, z: 0.34, hMul: 0.80, rMul: 0.88, tiltX: 0.07, tiltZ: 0.06, nodes: 6, yaw: 4.4 },
        { x: 0.34, z: 0.26, hMul: 0.74, rMul: 0.84, tiltX: 0.06, tiltZ: -0.08, nodes: 6, yaw: 0.9 },
        { x: 0.02, z: -0.68, hMul: 0.86, rMul: 0.90, tiltX: -0.08, tiltZ: 0.02, nodes: 7, yaw: 2.5 },
        { x: -0.78, z: -0.10, hMul: 0.78, rMul: 0.86, tiltX: 0.02, tiltZ: 0.09, nodes: 6, yaw: 5.1 },
        { x: 0.74, z: -0.04, hMul: 0.71, rMul: 0.82, tiltX: -0.04, tiltZ: -0.09, nodes: 6, yaw: 3.9 },
        { x: -0.18, z: 0.62, hMul: 0.64, rMul: 0.76, tiltX: 0.09, tiltZ: 0.04, nodes: 5, yaw: 1.2 }
    ];

    const puffGeoMain = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.3, scaleX: 1.38, scaleY: 0.56, scaleZ: 1.05, seed: 71 });
    const puffGeoSub = makeSmoothBlob(0.30 * S, { wSeg: 9, hSeg: 7, amp: 0.15, freq: 2.6, scaleX: 1.32, scaleY: 0.52, scaleZ: 0.96, seed: 89 });

    for (let i = 0; i < L.stalkCount; i++) {
        const cfg = culmLayouts[i];
        const culmH = L.maxCulmH * cfg.hMul;
        const rBase = L.rCulmBase * cfg.rMul;
        const segCount = cfg.nodes;
        const pts = [[0, 0], [rBase * 1.32, 0], [rBase * 1.10, 0.14 * S]];

        for (let n = 0; n < segCount; n++) {
            const u0 = n / segCount;
            const u1 = (n + 1) / segCount;
            const y0 = 0.14 * S + u0 * (culmH - 0.14 * S);
            const y1 = 0.14 * S + u1 * (culmH - 0.14 * S);
            const yMid = (y0 + y1) * 0.5;
            const r0 = rBase * (1.0 - 0.42 * u0);
            const r1 = rBase * (1.0 - 0.42 * u1);
            pts.push([r0 * 0.96, y0 + 0.03 * S]);
            pts.push([((r0 + r1) * 0.5) * 0.92, yMid]);
            pts.push([r1 * 0.98, y1 - 0.025 * S]);
            if (n < segCount - 1) {
                pts.push([r1 * 1.18, y1]);
            }
        }
        pts.push([rBase * 0.52, culmH]);
        pts.push([0, culmH]);

        const culmNode = makeGroup(`bamboo_culm_unit_${i + 1}`);
        culmNode.position.set(cfg.x * S, L.moundTopY - 0.06 * S, cfg.z * S);
        culmNode.rotation.set(cfg.tiltX + (rand() - 0.5) * 0.02, cfg.yaw, cfg.tiltZ + (rand() - 0.5) * 0.02);
        culmGroup.add(culmNode);

        const culmMesh = makeMesh(`bamboo_culm_${i + 1}`, makeLatheProfile(pts, 10), matCulm);
        if (i === 0) markNamedPart(culmMesh);
        culmNode.add(culmMesh);

        // Crisp pale nodal collar accents on lower-to-mid visible nodes
        for (let n = 1; n <= Math.min(3, segCount - 1); n++) {
            const u = n / segCount;
            const yNode = 0.14 * S + u * (culmH - 0.14 * S);
            const rNode = rBase * (1.0 - 0.42 * u) * 1.16;
            const ringGeo = makeLatheProfile([
                [0, -0.016 * S], [rNode, -0.016 * S], [rNode * 1.05, 0], [rNode, 0.016 * S], [0, 0.016 * S]
            ], 10);
            const ringMesh = makeMesh(`bamboo_node_ring_${i + 1}_${n}`, ringGeo, matNode, false);
            ringMesh.position.y = yNode;
            culmNode.add(ringMesh);
        }

        // Curved side twigs + layered vinyl cloud-puff foliage clusters
        const canopyTiers = [
            { u: 0.97, dirAng: 0.2, reach: 0.26 * S, lift: 0.14 * S, useSub: false, isHi: true },
            { u: 0.80, dirAng: 2.35, reach: 0.44 * S, lift: 0.16 * S, useSub: false, isHi: false },
            { u: 0.64, dirAng: 4.35, reach: 0.40 * S, lift: 0.12 * S, useSub: true, isHi: i % 2 === 0 }
        ];
        for (let ti = 0; ti < canopyTiers.length; ti++) {
            const tier = canopyTiers[ti];
            const yStart = 0.14 * S + tier.u * (culmH - 0.14 * S);
            const rAtU = rBase * (1.0 - 0.42 * tier.u);
            const dx = Math.cos(tier.dirAng);
            const dz = Math.sin(tier.dirAng);
            const twigPts = [
                [dx * (rAtU * 0.55), yStart, dz * (rAtU * 0.55)],
                [dx * (tier.reach * 0.55), yStart + tier.lift * 0.65, dz * (tier.reach * 0.55)],
                [dx * tier.reach, yStart + tier.lift, dz * tier.reach]
            ];
            const twigMesh = makeMesh(`bamboo_twig_${i + 1}_${ti + 1}`, makeTaperedTube(twigPts, [0.022 * S, 0.016 * S, 0.010 * S], 6, 6), matCulm);
            culmNode.add(twigMesh);

            const puffMat = tier.isHi ? matLeafHi : matLeaf;
            const puff = makeMesh(`bamboo_canopy_puff_${i + 1}_${ti + 1}`, tier.useSub ? puffGeoSub : puffGeoMain, puffMat);
            puff.position.set(dx * (tier.reach + 0.08 * S), yStart + tier.lift + 0.06 * S, dz * (tier.reach + 0.08 * S));
            puff.rotation.set((rand() - 0.5) * 0.18, tier.dirAng + 0.35, (rand() - 0.5) * 0.18);
            const sMul = 0.84 + 0.24 * cfg.hMul;
            puff.scale.set(sMul, sMul, sMul);
            if (i === 0 && ti === 0) markNamedPart(puff);
            culmNode.add(puff);
        }
    }
    puffGeoMain.dispose();
    puffGeoSub.dispose();

    // 4. Emerging Young Bamboo Shoots
    const shootSpecs = [
        { x: -0.58 * S, z: 0.78 * S, h: 0.42 * S, r: 0.095 * S, tilt: 0.10 },
        { x: 0.54 * S, z: 0.54 * S, h: 0.32 * S, r: 0.078 * S, tilt: -0.08 },
        { x: 0.68 * S, z: -0.48 * S, h: 0.36 * S, r: 0.082 * S, tilt: 0.06 }
    ];
    for (let si = 0; si < shootSpecs.length; si++) {
        const sh = shootSpecs[si];
        const shootProfile = [
            [0, 0], [sh.r * 1.12, 0], [sh.r * 1.02, sh.h * 0.28], [sh.r * 0.84, sh.h * 0.52],
            [sh.r * 0.56, sh.h * 0.78], [sh.r * 0.16, sh.h * 0.96], [0, sh.h]
        ];
        const shootMesh = makeMesh(`bamboo_shoot_${si + 1}`, makeLatheProfile(shootProfile, 10), matShoot);
        shootMesh.position.set(sh.x, L.moundTopY - 0.05 * S, sh.z);
        shootMesh.rotation.z = sh.tilt;
        if (si === 0) markNamedPart(shootMesh);
        animGroup.add(shootMesh);
    }

    // 5. Grounded Understory Fern Clumps & Bioluminescent Moss Spores
    const fernSpecs = [
        { x: -0.78 * S, z: 0.54 * S, w: 0.34 * S, h: 0.36 * S },
        { x: 0.74 * S, z: 0.22 * S, w: 0.30 * S, h: 0.32 * S },
        { x: -0.46 * S, z: -0.82 * S, w: 0.36 * S, h: 0.38 * S },
        { x: 0.48 * S, z: -0.78 * S, w: 0.32 * S, h: 0.34 * S }
    ];
    for (let fi = 0; fi < fernSpecs.length; fi++) {
        const f = fernSpecs[fi];
        const fern = makeGroundFoliageClump(`grove_fern_clump_${fi + 1}`, matUnderstory, {
            blades: 6, width: f.w, height: f.h, tiltDeg: 34
        });
        fern.position.set(f.x, L.moundTopY - 0.04 * S, f.z);
        fern.rotation.y = fi * 1.15;
        animGroup.add(fern);
    }

    const capGeo = makeLatheProfile([[0, 0], [0.052 * S, 0.008 * S], [0.046 * S, 0.036 * S], [0.022 * S, 0.052 * S], [0, 0.056 * S]], 10);
    const stemGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.012 * S, 0.09 * S], [0, 0.09 * S]], 8);
    const sporeCoords = [[-0.64 * S, -0.52 * S, 1.0], [-0.54 * S, -0.46 * S, 0.76], [0.64 * S, 0.44 * S, 0.85]];
    for (let mi = 0; mi < sporeCoords.length; mi++) {
        const [mx, mz, ms] = sporeCoords[mi];
        const stem = makeMesh(`moss_spore_stem_${mi + 1}`, stemGeo, matNode, false);
        stem.position.set(mx, L.moundTopY - 0.02 * S, mz);
        stem.scale.set(ms, ms, ms);
        const cap = makeMesh(`moss_spore_cap_${mi + 1}`, capGeo, matSporeGlow, false);
        cap.position.set(mx, L.moundTopY + 0.06 * S * ms, mz);
        cap.scale.set(ms, ms, ms);
        animGroup.add(stem, cap);
    }
    capGeo.dispose();
    stemGeo.dispose();

    // 6. Optional Hero Asymmetric Focal Accents: Stone Toro Lantern & Bamboo Garden Rail
    if (L.hasStoneLantern) {
        const lanternGrp = makeGroup('garden_stone_lantern');
        lanternGrp.position.set(L.lanternX, L.moundTopY - 0.03 * S, L.lanternZ);
        lanternGrp.rotation.y = -0.45;
        animGroup.add(lanternGrp);

        const lBase = markNamedPart(makeMesh('lantern_pedestal_base', makeRoundedBox(0.46 * S, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.45), matStone));
        lBase.position.y = 0.07 * S;
        const lShaft = makeMesh('lantern_pedestal_shaft', makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.11 * S, 0.16 * S], [0.10 * S, 0.42 * S], [0.15 * S, 0.50 * S], [0, 0.50 * S]
        ], 10), matStone);
        lShaft.position.y = 0.12 * S;
        const lDeck = makeMesh('lantern_firebox_deck', makeRoundedBox(0.42 * S, 0.09 * S, 0.42 * S, 0.025 * S, 2, 2.45), matStone);
        lDeck.position.y = 0.64 * S;

        const lCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.03 * S, 2, 2.5), matLanternGlow, false));
        lCore.position.y = 0.82 * S;

        const pGeo = makeRoundedBox(0.055 * S, 0.30 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pGeo, matStone);
                post.position.set(sx * 0.14 * S, 0.82 * S, sz * 0.14 * S);
                lanternGrp.add(post);
            }
        }
        pGeo.dispose();

        const roofProfile = [
            [0, 0], [0.38 * S, 0], [0.36 * S, 0.06 * S], [0.24 * S, 0.16 * S], [0.12 * S, 0.24 * S], [0, 0.26 * S]
        ];
        const lRoof = markNamedPart(makeMesh('lantern_stone_roof', bakeConvexEdgeHighlight(makeLatheProfile(roofProfile, 6)), matStone));
        lRoof.position.y = 0.96 * S;
        lRoof.rotation.y = Math.PI / 6;

        const lCollar = makeMesh('lantern_brass_collar', makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.062 * S, 0.035 * S], [0, 0.035 * S]
        ], 10), matBrass);
        lCollar.position.y = 1.21 * S;

        const lFinial = makeMesh('lantern_lotus_finial', makeLatheProfile([
            [0, 0], [0.058 * S, 0.02 * S], [0.066 * S, 0.06 * S], [0.028 * S, 0.11 * S], [0, 0.14 * S]
        ], 10), matStone);
        lFinial.position.y = 1.24 * S;
        lanternGrp.add(lBase, lShaft, lDeck, lCore, lRoof, lCollar, lFinial);

        // Low Bamboo Kaki Fence Rail on Opposite Rear-Left Arc
        const fA = [-1.24 * S, L.moundTopY - 0.04 * S, -0.34 * S];
        const fB = [-0.62 * S, L.moundTopY - 0.04 * S, -1.14 * S];
        const fencePostGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.86 * S], [0, 0.86 * S]], 10);
        const fPostA = markNamedPart(makeMesh('bamboo_fence_post_l', fencePostGeo, matCulm));
        fPostA.position.set(fA[0], fA[1], fA[2]);
        const fPostB = makeMesh('bamboo_fence_post_r', fencePostGeo, matCulm);
        fPostB.position.set(fB[0], fB[1], fB[2]);
        fencePostGeo.dispose();
        animGroup.add(fPostA, fPostB);

        for (const [ri, railH] of [[1, 0.34 * S], [2, 0.68 * S]]) {
            makeStrutBetween(
                `bamboo_fence_rail_${ri}`,
                [fA[0], fA[1] + railH, fA[2]],
                [fB[0], fB[1] + railH, fB[2]],
                0.036 * S, matNode, { parent: animGroup, embed: 0.03 * S }
            );
            for (const [ti, fp] of [[1, fA], [2, fB]]) {
                const tie = makeMesh(`fence_hemp_tie_${ri}_${ti}`, makeRoundedBox(0.13 * S, 0.075 * S, 0.13 * S, 0.02 * S, 1, 2.4), matHemp);
                tie.position.set(fp[0], fp[1] + railH, fp[2]);
                animGroup.add(tie);
            }
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.moundTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(plinthMesh, { name: 'col_grove_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(culmGroup, { name: 'col_grove_culms', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}