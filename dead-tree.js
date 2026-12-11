// Asset: dead_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi gnarled dead tree diorama on a stepped mossy plinth with flared roots, twisted boughs, optional hollow & hanging iron lantern.

export const meta = {
    id: 'dead_tree',
    name: 'Gnarled Dead Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_landmark', 'night_glow_spores', 'equippable_sockets'],
    sceneTags: ['tree', 'dead_tree', 'nature', 'gnarled', 'forest', 'swamp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_ash', options: ['weathered_ash', 'charred_ember', 'mossy_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.4, step: 0.25 },
        branchCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasLanternAndHollow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Weathered Ash Tree',
            values: { colorway: 'weathered_ash', accentColor: '', trunkHeight: 4.4, branchCount: 5, hasLanternAndHollow: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stunted Snag',
            values: { colorway: 'weathered_ash', accentColor: '', trunkHeight: 3.4, branchCount: 3, hasLanternAndHollow: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Bog Giant',
            values: { colorway: 'mossy_bog', accentColor: '', trunkHeight: 5.4, branchCount: 7, hasLanternAndHollow: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern & Spore Glow',
            values: { colorway: 'charred_ember', accentColor: '#FF9E2C', trunkHeight: 4.4, branchCount: 6, hasLanternAndHollow: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Charred Lightning Oak',
            values: { colorway: 'charred_ember', accentColor: '#00E5FF', trunkHeight: 4.9, branchCount: 4, hasLanternAndHollow: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mossy_boulder_cluster', 'wooden_grave_fence', 'glowing_mushroom_patch', 'old_stone_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeBranchingTree, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_ash', 'charred_ember', 'mossy_bog'], 'weathered_ash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.4, 5.4, 4.4);
    const branchCount = clampInt(options.branchCount, 3, 7, 5);
    const hasLanternAndHollow = options.hasLanternAndHollow !== undefined ? Boolean(options.hasLanternAndHollow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, branchCount, hasLanternAndHollow, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_ash: {
            bark: '#6E5B4B', heartwood: '#B7997B', soil: '#5C4B3B', stone: '#767E8A',
            moss: '#5F7A47', fungus: '#D4A574', iron: '#3A414A', grassBase: '#6B5D43', grassTip: '#A39268', glow: '#FF9E2C'
        },
        charred_ember: {
            bark: '#3F3A38', heartwood: '#6B5648', soil: '#463F3B', stone: '#5B6068',
            moss: '#635345', fungus: '#C96B4B', iron: '#2F343C', grassBase: '#4E443A', grassTip: '#8A7058', glow: '#FF7A2F'
        },
        mossy_bog: {
            bark: '#564D42', heartwood: '#9A8B70', soil: '#4B523F', stone: '#687478',
            moss: '#467D4B', fungus: '#94B86E', iron: '#384245', grassBase: '#3E5E3B', grassTip: '#7CA35A', glow: '#4CE8B0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_ash;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        trunkH: trunkHeight * S,
        rTrunk: (0.36 + (trunkHeight - 3.4) * 0.03) * S,
        rPlinth: 1.72 * S,
        plinthH: 0.28 * S,
        topMoundH: 0.16 * S,
        branchCount,
        hasLanternAndHollow: hasLanternAndHollow ? 1 : 0,
        hollowY: (0.28 + 0.12 + trunkHeight * 0.30) * S,
        boughY: (0.28 + 0.12 + trunkHeight * 0.44) * S,
        rLantern: 0.18 * S,
        lanternH: 0.38 * S
    });

    const matBark = makeMat('mat_dead_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm', aoBottom: 0.54, aoTop: 1.0
    });
    const matHeartwood = makeMat('mat_dead_heartwood', 'wood_natural', {
        color: pal.heartwood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matSoil = makeMat('mat_dead_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.02, aoMode: 'warm', aoBottom: 0.50
    });
    const matStone = makeMat('mat_dead_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
    });
    const matMoss = makeMat('mat_dead_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02
    });
    const matFungus = makeMat('mat_dead_fungus', 'organic_skin', {
        color: pal.fungus, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matIron = makeMat('mat_dead_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHollow = makeMat('mat_dead_hollow_inner', 'secondary_trim', {
        color: '#1D1816', roughness: 0.92, metalness: 0.0
    });
    const matGlass = makeMat('mat_dead_lantern_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_dead_glow_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: seed + 17, baseColor: pal.grassBase, tipColor: pal.grassTip
    });
    const matDryGrass = makeMat('mat_dead_dry_grass', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.84, metalness: 0.0,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    const runeDecalMat = makeCanvasDecal('mat_dead_runestone_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stone, primaryColor: '#D8C7A4', accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_ash;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dead_bark) matByName.mat_dead_bark.color.set(p.bark);
        if (matByName.mat_dead_heartwood) matByName.mat_dead_heartwood.color.set(p.heartwood);
        if (matByName.mat_dead_soil) matByName.mat_dead_soil.color.set(p.soil);
        if (matByName.mat_dead_stone) matByName.mat_dead_stone.color.set(p.stone);
        if (matByName.mat_dead_moss) matByName.mat_dead_moss.color.set(p.moss);
        if (matByName.mat_dead_fungus) matByName.mat_dead_fungus.color.set(p.fungus);
        if (matByName.mat_dead_iron) matByName.mat_dead_iron.color.set(p.iron);
        if (matByName.mat_dead_glow_core) {
            matByName.mat_dead_glow_core.color.set(g);
            setDayEmissive(matByName.mat_dead_glow_core, g, 0.24);
            setNightEmissive(matByName.mat_dead_glow_core, g, 1.55);
        }
    });

    // 1. Stepped Diorama Plinth (Base Stone Rim + Earthen Mound)
    const plinthBaseGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.97, L.plinthH * 0.85], [L.rPlinth * 0.90, L.plinthH], [0, L.plinthH]
    ], 18);
    const plinthBase = markNamedPart(makeMesh('dead_tree_plinth_base', plinthBaseGeo, matStone));
    animGroup.add(plinthBase);

    const moundGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rPlinth * 0.86, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.82, L.plinthH + L.topMoundH * 0.55],
        [L.rPlinth * 0.48, L.plinthH + L.topMoundH], [0, L.plinthH + L.topMoundH * 1.06]
    ], 18);
    const moundMesh = markNamedPart(makeMesh('dead_tree_soil_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const groundY = L.plinthH + L.topMoundH * 0.72;

    // 2. Primary Branching Dead Trunk (Flared Roots + Upper Forking Limbs)
    const tree = makeBranchingTree('dead_tree_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.68,
        branchCount: L.branchCount,
        subBranches: 2,
        lean: 0.14,
        seed: seed + 5
    });
    tree.group.position.set(0, groundY - 0.10 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // 3. Sculpted Crawling Surface Roots (5 Asymmetric Flared Roots Clamped Inside Plinth)
    const rRootMaxReach = L.rPlinth * 0.76;
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.32 + (rand() - 0.5) * 0.28;
        const reach = rRootMaxReach * (0.78 + rand() * 0.20);
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const perpX = -cz, perpZ = cx;
        const bend = (rand() - 0.5) * 0.24 * S;
        const rootPts = [
            [cx * L.rTrunk * 0.55, groundY + 0.44 * S, cz * L.rTrunk * 0.55],
            [cx * (L.rTrunk * 1.25) + perpX * bend * 0.5, groundY + 0.20 * S, cz * (L.rTrunk * 1.25) + perpZ * bend * 0.5],
            [cx * (reach * 0.72) + perpX * bend, groundY + 0.05 * S, cz * (reach * 0.72) + perpZ * bend],
            [cx * reach, L.plinthH + 0.01 * S, cz * reach]
        ];
        const rootGeo = makeTaperedTube(rootPts, [L.rTrunk * 0.42, L.rTrunk * 0.28, L.rTrunk * 0.16, L.rTrunk * 0.06], 12, 8);
        const rootMesh = makeMesh(`dead_tree_root_${i + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    // 4. Crooked Dead Snags, Twisted Crown Twigs & Broken Heartwood Stubs
    const extraLimbCount = Math.max(3, Math.min(6, L.branchCount));
    for (let b = 0; b < extraLimbCount; b++) {
        const az = (b / extraLimbCount) * Math.PI * 2 + 0.65;
        const hFrac = 0.56 + (b % 3) * 0.14;
        const startY = groundY + L.trunkH * hFrac;
        const dirX = Math.cos(az), dirZ = Math.sin(az);
        const span = (0.95 + (b % 2) * 0.38) * S;
        const rise = (0.65 + (b % 3) * 0.22) * S;
        const pts = [
            [dirX * L.rTrunk * 0.42, startY, dirZ * L.rTrunk * 0.42],
            [dirX * span * 0.48 - dirZ * 0.14 * S, startY + rise * 0.42, dirZ * span * 0.48 + dirX * 0.14 * S],
            [dirX * span * 0.85 + dirZ * 0.10 * S, startY + rise * 0.92, dirZ * span * 0.85 - dirX * 0.10 * S],
            [dirX * span, startY + rise * 1.18, dirZ * span]
        ];
        const limbGeo = makeTaperedTube(pts, [L.rTrunk * 0.24, L.rTrunk * 0.15, L.rTrunk * 0.08, L.rTrunk * 0.025], 12, 7);
        const limbMesh = makeMesh(`dead_tree_gnarled_bough_${b + 1}`, limbGeo, matBark);
        animGroup.add(limbMesh);
    }

    // Two snapped lower stubs with exposed lighter heartwood tips (front-right & back-left)
    const stubSpecs = [
        { tag: 'front', az: -0.78, yFrac: 0.28, len: 0.48 * S, rBase: L.rTrunk * 0.28 },
        { tag: 'back', az: 2.35, yFrac: 0.48, len: 0.54 * S, rBase: L.rTrunk * 0.24 }
    ];
    for (const st of stubSpecs) {
        const dx = Math.cos(st.az), dz = Math.sin(st.az);
        const sy = groundY + L.trunkH * st.yFrac;
        const p0 = [dx * L.rTrunk * 0.52, sy, dz * L.rTrunk * 0.52];
        const p1 = [dx * (L.rTrunk * 0.52 + st.len), sy + st.len * 0.36, dz * (L.rTrunk * 0.52 + st.len)];
        const stubMesh = makeMesh(
            `dead_tree_broken_stub_${st.tag}`,
            makeTaperedTube([p0, p1], [st.rBase, st.rBase * 0.62], 6, 8),
            matBark
        );
        animGroup.add(stubMesh);

        const capGeo = makeLatheProfile([
            [0, 0], [st.rBase * 0.56, 0.01 * S], [st.rBase * 0.34, 0.07 * S], [0, 0.11 * S]
        ], 8);
        const capMesh = makeMesh(`dead_tree_stub_heartwood_${st.tag}`, capGeo, matHeartwood);
        capMesh.position.set(p1[0], p1[1], p1[2]);
        capMesh.rotation.set(dz * 1.15, 0, -dx * 1.15);
        animGroup.add(capMesh);
    }

    // 5. Perimeter Rocks, Moss Cushions, Runestone & Dry Grass Clumps (Strictly Clamped Inside Plinth)
    const rockSpecs = [
        { pos: [-0.95 * S, L.plinthH + 0.10 * S, 0.68 * S], r: 0.26 * S, sx: 1.25, sy: 0.78, sz: 1.05 },
        { pos: [0.88 * S, L.plinthH + 0.09 * S, -0.78 * S], r: 0.28 * S, sx: 1.30, sy: 0.72, sz: 1.10 },
        { pos: [-0.72 * S, L.plinthH + 0.08 * S, -0.92 * S], r: 0.22 * S, sx: 1.15, sy: 0.80, sz: 1.15 },
        { pos: [1.02 * S, L.plinthH + 0.07 * S, 0.42 * S], r: 0.20 * S, sx: 1.10, sy: 0.74, sz: 0.95 }
    ];
    rockSpecs.forEach((rk, idx) => {
        const rGeo = makeSmoothBlob(rk.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: seed + 30 + idx });
        const rMesh = makeMesh(`dead_tree_boulder_${idx + 1}`, rGeo, matStone);
        rMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        rMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
        animGroup.add(rMesh);
    });

    const mossSpecs = [
        { pos: [-0.52 * S, groundY + 0.02 * S, 0.62 * S], r: 0.22 * S },
        { pos: [0.58 * S, groundY + 0.02 * S, -0.46 * S], r: 0.25 * S },
        { pos: [-0.46 * S, groundY + 0.02 * S, -0.58 * S], r: 0.20 * S }
    ];
    mossSpecs.forEach((ms, idx) => {
        const mGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.20, seed: seed + 50 + idx });
        const mMesh = makeMesh(`dead_tree_moss_pad_${idx + 1}`, mGeo, matMoss);
        mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        animGroup.add(mMesh);
    });

    // Weathered Runestone Slab with 512px Filigree Decal (Front-Right Plinth)
    const runestone = markNamedPart(makeMesh(
        'dead_tree_runestone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.62 * S, 0.16 * S, 0.04 * S, 2, 2.45, 0.86)),
        matStone
    ));
    runestone.position.set(-0.62 * S, L.plinthH + 0.28 * S, 0.94 * S);
    runestone.rotation.set(-0.08, -0.26, 0.06);
    animGroup.add(runestone);
    mountSurfaceDecal('dead_tree_runestone_motif', runestone, runeDecalMat, [0.30 * S, 0.42 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Grounded Dry Grass Clumps around Root Crevices
    for (const [gi, gx, gz, gyRot] of [
        [1, 0.56 * S, 0.88 * S, 0.4],
        [2, -0.92 * S, 0.12 * S, 1.8],
        [3, 0.18 * S, -0.96 * S, 3.1]
    ]) {
        const clump = makeGroundFoliageClump(`dead_tree_grass_${gi}`, matDryGrass, {
            blades: 5, width: 0.34 * S, height: 0.36 * S, tiltDeg: 18
        });
        clump.position.set(gx, groundY - 0.04 * S, gz);
        clump.rotation.y = gyRot;
        animGroup.add(clump);
    }

    // 6. Hero Asymmetric Accents: Tree Hollow, Shelf Fungi & Hanging Iron Lantern
    if (hasLanternAndHollow) {
        // Tree Hollow on Front-Left Trunk (+Z / +X)
        const hollowAng = 0.28;
        const rHollowHost = L.rTrunk * 0.88;
        const hx = Math.sin(hollowAng) * rHollowHost;
        const hz = Math.cos(hollowAng) * rHollowHost;

        const hollowRingPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            hollowRingPts.push([Math.cos(a) * 0.16 * S, Math.sin(a) * 0.22 * S, 0]);
        }
        const hollowLip = markNamedPart(makeMesh(
            'dead_tree_hollow_lip',
            makeTaperedTube(hollowRingPts, 0.055 * S, 18, 8, { closed: true }),
            matBark
        ));
        hollowLip.position.set(hx, L.hollowY, hz);
        hollowLip.rotation.y = hollowAng;
        animGroup.add(hollowLip);

        const hollowVoid = makeMesh(
            'dead_tree_hollow_void',
            makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.35, scaleZ: 0.55 }),
            matHollow
        );
        hollowVoid.position.set(hx * 0.90, L.hollowY, hz * 0.90);
        hollowVoid.rotation.y = hollowAng;
        animGroup.add(hollowVoid);

        // Pair of tiny glowing forest-sprite eyes inside the hollow
        const eyeGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.8 });
        for (const sgn of [-1, 1]) {
            const eye = makeMesh(`dead_tree_hollow_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
            eye.position.set(
                hx + Math.cos(hollowAng) * sgn * 0.048 * S - Math.sin(hollowAng) * 0.015 * S,
                L.hollowY + 0.02 * S,
                hz - Math.sin(hollowAng) * sgn * 0.048 * S - Math.cos(hollowAng) * 0.015 * S
            );
            animGroup.add(eye);
        }
        eyeGeo.dispose();

        // Tiered Vinyl Shelf Mushrooms along Back-Right Trunk Flank (4-view detail!)
        const fungiSpecs = [
            { y: groundY + L.trunkH * 0.18, az: -1.95, r: 0.18 * S },
            { y: groundY + L.trunkH * 0.24, az: -2.25, r: 0.14 * S },
            { y: groundY + L.trunkH * 0.31, az: -1.80, r: 0.12 * S },
            { y: groundY + L.trunkH * 0.37, az: -2.15, r: 0.10 * S }
        ];
        fungiSpecs.forEach((fn, idx) => {
            const fx = Math.cos(fn.az) * (L.rTrunk * 0.82);
            const fz = Math.sin(fn.az) * (L.rTrunk * 0.82);
            const fGeo = makeSmoothBlob(fn.r, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.35, scaleY: 0.38, scaleZ: 1.15, seed: seed + 70 + idx });
            const fMesh = makeMesh(`dead_tree_shelf_fungus_${idx + 1}`, fGeo, matFungus);
            fMesh.position.set(fx, fn.y, fz);
            fMesh.rotation.y = -fn.az;
            animGroup.add(fMesh);
        });

        // Glowing Spore Toadstools nestled by the Front-Left Root
        for (const [ti, tx, tz, th, rCap] of [
            [1, 0.72 * S, 0.58 * S, 0.24 * S, 0.10 * S],
            [2, 0.86 * S, 0.46 * S, 0.16 * S, 0.075 * S]
        ]) {
            const stem = makeMesh(
                `dead_tree_toadstool_stem_${ti}`,
                makeLatheProfile([[0, 0], [rCap * 0.28, 0], [rCap * 0.20, th], [0, th]], 8),
                matHeartwood
            );
            stem.position.set(tx, groundY - 0.02 * S, tz);
            const cap = makeMesh(
                `dead_tree_toadstool_cap_${ti}`,
                makeSmoothBlob(rCap, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15, seed: seed + 90 + ti }),
                matGlow, false
            );
            cap.position.set(tx, groundY + th - 0.01 * S, tz);
            animGroup.add(stem, cap);
        }

        // Crooked Hero Bough + Physically Bridged Hanging Iron Lantern (+X / +Z)
        const boughStart = [L.rTrunk * 0.45, L.boughY - 0.06 * S, 0.06 * S];
        const boughMid = [L.rTrunk + 0.46 * S, L.boughY + 0.14 * S, 0.22 * S];
        const boughTip = [L.rTrunk + 0.94 * S, L.boughY + 0.04 * S, 0.34 * S];
        const lanternBough = markNamedPart(makeMesh(
            'dead_tree_lantern_bough',
            makeTaperedTube([boughStart, boughMid, boughTip], [L.rTrunk * 0.28, L.rTrunk * 0.17, L.rTrunk * 0.07], 12, 8),
            matBark
        ));
        animGroup.add(lanternBough);

        const lx = L.rTrunk + 0.74 * S;
        const lz = 0.29 * S;
        const hookY = L.boughY + 0.08 * S;
        const lanternTopY = hookY - 0.32 * S;
        const lanternBotY = lanternTopY - L.lanternH;

        // Iron Collar + Hanging Chain bridging bough to lantern cap
        const collar = makeMesh('dead_tree_lantern_collar', makeRoundedBox(0.09 * S, 0.13 * S, 0.13 * S, 0.02 * S, 1, 2.4), matIron);
        collar.position.set(lx, hookY, lz);
        animGroup.add(collar);
        makeStrutBetween('dead_tree_lantern_chain', [lx, hookY - 0.03 * S, lz], [lx, lanternTopY + 0.04 * S, lz], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.12, 0], [L.rLantern * 0.92, 0.08 * S],
            [L.rLantern * 0.34, 0.15 * S], [0, 0.18 * S]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('dead_tree_lantern_cap', capGeo, matIron));
        lanternCap.position.set(lx, lanternTopY - 0.04 * S, lz);
        animGroup.add(lanternCap);

        const baseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0.02 * S], [L.rLantern * 0.98, 0.08 * S], [0, 0.09 * S]
        ], 10);
        const lanternBase = makeMesh('dead_tree_lantern_base', baseGeo, matIron);
        lanternBase.position.set(lx, lanternBotY - 0.04 * S, lz);
        animGroup.add(lanternBase);

        for (let k = 0; k < 4; k++) {
            const ka = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const px = lx + Math.cos(ka) * L.rLantern * 0.80;
            const pz = lz + Math.sin(ka) * L.rLantern * 0.80;
            makeStrutBetween(`dead_tree_lantern_bar_${k + 1}`, [px, lanternBotY + 0.02 * S, pz], [px, lanternTopY - 0.02 * S, pz], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const flameCore = makeMesh(
            'dead_tree_lantern_flame',
            makeSmoothBlob(L.rLantern * 0.44, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 }),
            matGlow, false
        );
        flameCore.position.set(lx, lanternBotY + L.lanternH * 0.48, lz);
        animGroup.add(flameCore);

        const glassMesh = makeMesh(
            'dead_tree_lantern_glass',
            makeRoundedBox(L.rLantern * 1.32, L.lanternH * 0.80, L.rLantern * 1.32, 0.03 * S, 1, 2.4),
            matGlass, false
        );
        glassMesh.position.set(lx, lanternBotY + L.lanternH * 0.48, lz);
        animGroup.add(glassMesh);
    }

    // 7. Standard Sockets & Analytical Colliders
    const firstTip = tree.branchTips && tree.branchTips.length > 0 ? tree.branchTips[0].pos : [0.5 * S, L.trunkH * 0.85, 0.2 * S];
    addSocket('front_entry', animGroup, [0, groundY, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [tree.canopyCenter[0], groundY + L.trunkH * 0.92, tree.canopyCenter[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [firstTip[0], groundY - 0.10 * S + firstTip[1], firstTip[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_dead_tree_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.topMoundH) * 0.5, 0],
        halfExtents: [L.rPlinth * 0.95, (L.plinthH + L.topMoundH) * 0.5, L.rPlinth * 0.95],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_dead_tree_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, groundY + L.trunkH * 0.46, 0],
        radius: L.rTrunk * 1.15,
        height: L.trunkH * 0.92,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_dead_tree_crown',
        type: 'sphere',
        parentNode: animGroup,
        center: [tree.canopyCenter[0], groundY - 0.10 * S + tree.canopyCenter[1], tree.canopyCenter[2]],
        radius: Math.max(0.85 * S, tree.canopyRadius * 0.78),
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}