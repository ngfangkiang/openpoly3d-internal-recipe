// Asset: swamp_gas_bubble_pool | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Vinyl-chibi bog crater with glossy sludge, concentric gas bubbles, mossy boulders, gnarled log & hazard post.

export const meta = {
    id: 'swamp_gas_bubble_pool',
    name: 'Swamp Gas Bubble Pool',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_hazard', 'night_bioluminescence', 'vfx_emitter', 'equippable_sockets'],
    sceneTags: ['swamp', 'marsh', 'gas', 'bubble', 'pool', 'bog', 'toxic', 'hazard', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_bog', options: ['toxic_bog', 'amber_peat', 'violet_miasma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poolRadius: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        bubbleDensity: { type: 'select', group: 'structure', default: 'active', options: ['calm', 'active', 'erupting'] },
        hasLogAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Toxic Bog Pool', values: { colorway: 'toxic_bog', accentColor: '', poolRadius: 1.35, bubbleDensity: 'active', hasLogAndMushrooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Quiet Puddle', values: { colorway: 'toxic_bog', accentColor: '', poolRadius: 1.05, bubbleDensity: 'calm', hasLogAndMushrooms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Erupting Amber Mire', values: { colorway: 'amber_peat', accentColor: '', poolRadius: 1.65, bubbleDensity: 'erupting', hasLogAndMushrooms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glowing Night Miasma', values: { colorway: 'violet_miasma', accentColor: '#7CFF4D', poolRadius: 1.35, bubbleDensity: 'erupting', hasLogAndMushrooms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Open Peat Pool', values: { colorway: 'amber_peat', accentColor: '#FF9E2C', poolRadius: 1.50, bubbleDensity: 'calm', hasLogAndMushrooms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gnarled_cypress_tree', 'rotting_bog_boardwalk', 'glowing_marsh_lantern_post', 'mossy_swamp_idol_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeShockwaveRingGeo,
        makeErodedVortexGeo, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeVfxAlphaGradient, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toxic_bog', 'amber_peat', 'violet_miasma'], 'toxic_bog');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poolRadius = clamp(options.poolRadius, 1.05, 1.65, 1.35);
    const bubbleDensity = pick(options.bubbleDensity, ['calm', 'active', 'erupting'], 'active');
    const hasLogAndMushrooms = options.hasLogAndMushrooms !== undefined ? Boolean(options.hasLogAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poolRadius, bubbleDensity, hasLogAndMushrooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        toxic_bog: {
            mud: '#4A3F35', moss: '#4C7A3B', stone: '#646D6A', wood: '#5C422C',
            sludge: '#1F3B26', bubble: '#98F56E', glow: '#7CFF4D', lily: '#3F8C46', cap: '#9C5C38'
        },
        amber_peat: {
            mud: '#4E3B2B', moss: '#6B7E34', stone: '#6E695E', wood: '#5A3A22',
            sludge: '#332818', bubble: '#FFC966', glow: '#FF9E2C', lily: '#558A38', cap: '#B85432'
        },
        violet_miasma: {
            mud: '#3F3744', moss: '#3E6B58', stone: '#5E6272', wood: '#4C3940',
            sludge: '#241B36', bubble: '#C98CFF', glow: '#B84DFF', lily: '#347A64', cap: '#7E4288'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.toxic_bog;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rOuter: (poolRadius + 0.36) * S,
        rRim: (poolRadius + 0.06) * S,
        rPool: (poolRadius - 0.14) * S,
        basinFloorY: 0.08 * S,
        poolSurfaceY: 0.20 * S,
        rimTopY: 0.34 * S,
        hasLogAndMushrooms
    });

    const matMud = makeMat('mat_bog_mud', 'stone_mineral', {
        color: pal.mud, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_bog_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matStone = makeMat('mat_bog_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_bog_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bog_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matSludge = makeMat('mat_bog_sludge', 'primary_surface', {
        color: pal.sludge, roughness: 0.14, metalness: 0.12, clearcoat: 0.55, clearcoatRoughness: 0.12,
        emissive: pal.sludge, emissiveIntensity: nightMode ? 0.14 : 0.04,
        dayEmissive: pal.sludge, dayEmissiveIntensity: 0.04, nightEmissive: glowHex, nightEmissiveIntensity: 0.16
    });
    const matBubbleShell = makeMat('mat_gas_bubble_shell', 'glass_clear', {
        color: pal.bubble, roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.76,
        depthWrite: false, transparentLayer: 'outer', renderOrder: 6
    });
    const matGasCore = makeMat('mat_gas_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLily = makeMat('mat_bog_lily', 'cloth_accent', {
        color: pal.lily, roughness: 0.52, metalness: 0.02, microKind: 'cloth'
    });
    const matCap = makeMat('mat_bog_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.66, metalness: 0.02, microKind: 'cork'
    });
    const matCream = makeMat('mat_bog_stem', 'organic_skin', {
        color: '#E8DEC8', roughness: 0.72, metalness: 0.02
    });
    const sedgeTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, seed: 37, baseColor: '#2B4D25', tipColor: pal.moss });
    const matSedge = makeMat('mat_bog_sedge', 'cloth_accent', {
        color: '#FFFFFF', map: sedgeTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });
    const wispTex = makeVfxAlphaGradient('vertical_fade', { size: 128, wrap: 'clamp', steps: 4, colorRamp: [glowHex, pal.bubble, '#FFFFFF'] });
    const matGasWisp = makeMat('mat_gas_wisp', 'emissive_core', {
        color: glowHex, map: wispTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    registerMaterialEffect(matGasWisp, { scrollUV: [0, 0.32], pulseHz: 0.85, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_bog;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bog_mud) matByName.mat_bog_mud.color.set(p.mud);
        if (matByName.mat_bog_moss) matByName.mat_bog_moss.color.set(p.moss);
        if (matByName.mat_bog_stone) matByName.mat_bog_stone.color.set(p.stone);
        if (matByName.mat_bog_wood) matByName.mat_bog_wood.color.set(p.wood);
        if (matByName.mat_bog_lily) matByName.mat_bog_lily.color.set(p.lily);
        if (matByName.mat_bog_cap) matByName.mat_bog_cap.color.set(p.cap);
        if (matByName.mat_bog_sludge) {
            matByName.mat_bog_sludge.color.set(p.sludge);
            setDayEmissive(matByName.mat_bog_sludge, p.sludge, 0.04);
            setNightEmissive(matByName.mat_bog_sludge, g, 0.16);
        }
        if (matByName.mat_gas_bubble_shell) matByName.mat_gas_bubble_shell.color.set(p.bubble);
        if (matByName.mat_gas_core) {
            matByName.mat_gas_core.color.set(g);
            setDayEmissive(matByName.mat_gas_core, g, 0.32);
            setNightEmissive(matByName.mat_gas_core, g, 1.45);
        }
        if (matByName.mat_gas_wisp) {
            matByName.mat_gas_wisp.color.set(g);
            setDayEmissive(matByName.mat_gas_wisp, g, 0.28);
            setNightEmissive(matByName.mat_gas_wisp, g, 1.30);
        }
    });

    // 1. Primary Massing: Sculpted Watertight Mud Crater Basin + Organic Outer Berms + Sludge Surface
    const basinProfile = [
        [0, 0],
        [L.rOuter * 0.94, 0],
        [L.rOuter, 0.06 * S],
        [L.rOuter * 0.96, 0.18 * S],
        [L.rRim + 0.12 * S, L.rimTopY * 0.92],
        [L.rRim, L.rimTopY],
        [L.rPool + 0.08 * S, L.rimTopY * 0.94],
        [L.rPool + 0.02 * S, L.poolSurfaceY - 0.04 * S],
        [L.rPool * 0.88, L.basinFloorY],
        [0, L.basinFloorY]
    ];
    const basinMesh = markNamedPart(makeMesh('bog_mud_basin', makeLatheProfile(basinProfile, 24, [1.04, 1.0, 0.95], 38), matMud));
    animGroup.add(basinMesh);

    const bermGeo = makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.05, seed: 11 });
    for (const [idx, angDeg, distMul] of [[1, 28, 0.92], [2, 152, 0.94], [3, 258, 0.90]]) {
        const rad = angDeg * Math.PI / 180;
        const berm = makeMesh(`bog_mud_berm_${idx}`, bermGeo, matMud);
        berm.position.set(Math.cos(rad) * L.rRim * distMul, 0.16 * S, Math.sin(rad) * L.rRim * distMul * 0.95);
        berm.rotation.y = -rad + 0.35;
        animGroup.add(berm);
    }
    bermGeo.dispose();

    const sludgeProfile = [
        [0, L.basinFloorY + 0.02 * S],
        [L.rPool * 0.98, L.basinFloorY + 0.02 * S],
        [L.rPool * 1.01, L.poolSurfaceY - 0.012 * S],
        [L.rPool * 0.94, L.poolSurfaceY],
        [0, L.poolSurfaceY + 0.008 * S]
    ];
    const sludgeMesh = markNamedPart(makeMesh('water_surface', makeLatheProfile(sludgeProfile, 24, [1.04, 1.0, 0.95], 32), matSludge, false));
    animGroup.add(sludgeMesh);

    // 2. Secondary Massing: Chiseled Mossy Boulders & Plump Vinyl Moss Cushions
    const rockGeoA = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.02 * S, 0], r: 0.24 * S },
        { op: 'add', pos: [0.14 * S, -0.02 * S, 0.08 * S], r: 0.17 * S },
        { op: 'add', pos: [-0.12 * S, 0.06 * S, -0.06 * S], r: 0.16 * S },
        { op: 'sub', pos: [0.05 * S, 0.18 * S, 0.12 * S], r: 0.10 * S }
    ], { resolution: 14, blend: 0.18, noiseAmp: 0.025, seed: 21 })));
    const rockGeoB = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: 0.20 * S },
        { op: 'add', pos: [-0.11 * S, -0.03 * S, 0.07 * S], r: 0.14 * S },
        { op: 'add', pos: [0.10 * S, 0.05 * S, -0.05 * S], r: 0.13 * S }
    ], { resolution: 12, blend: 0.16, noiseAmp: 0.02, seed: 47 })));

    const boulderPlacements = [
        [1, 44, 1.00, 1.15, true],
        [2, 128, 0.98, 0.95, false],
        [3, 212, 1.02, 1.22, true],
        [4, 298, 0.97, 0.88, false],
        [5, 344, 1.01, 0.82, false]
    ];
    for (const [idx, angDeg, distMul, sc, isBig] of boulderPlacements) {
        const rad = angDeg * Math.PI / 180;
        const rk = makeMesh(`bog_boulder_${idx}`, isBig ? rockGeoA : rockGeoB, matStone);
        rk.scale.setScalar(sc);
        rk.position.set(Math.cos(rad) * L.rRim * distMul, 0.23 * S + (isBig ? 0.04 * S : 0), Math.sin(rad) * L.rRim * distMul * 0.95);
        rk.rotation.set((rand() - 0.5) * 0.14, rad * 1.3, (rand() - 0.5) * 0.14);
        if (idx === 1 || idx === 3) markNamedPart(rk);
        animGroup.add(rk);
    }
    rockGeoA.dispose();
    rockGeoB.dispose();

    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.46, scaleZ: 1.12, seed: 33 });
    for (const [idx, angDeg, sc] of [[1, 18, 1.05], [2, 92, 0.92], [3, 184, 1.12], [4, 272, 0.96]]) {
        const rad = angDeg * Math.PI / 180;
        const ms = makeMesh(`bog_moss_cushion_${idx}`, mossGeo, matMoss);
        ms.scale.setScalar(sc);
        ms.position.set(Math.cos(rad) * L.rRim * 0.97, L.rimTopY - 0.03 * S, Math.sin(rad) * L.rRim * 0.92);
        ms.rotation.y = rad + 0.5;
        animGroup.add(ms);
    }
    mossGeo.dispose();

    // 3. Swamp Flora: Notched Vinyl Lily Pads, Cattail Reeds & Sedge Clumps
    const lilyPts = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const ang = 0.26 + t * (Math.PI * 2 - 0.52);
        const rPad = 0.19 * S * (0.94 + 0.06 * Math.sin(ang * 3));
        lilyPts.push([Math.cos(ang) * rPad, Math.sin(ang) * rPad]);
    }
    lilyPts.push([0, 0]);
    const lilyGeo = makeBeveledExtrude(lilyPts, 0.024 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.015 * S });
    for (const [idx, angDeg, distMul, sc, rotY] of [
        [1, 68, 0.62, 1.08, 0.4],
        [2, 165, 0.58, 0.92, 2.1],
        [3, 286, 0.64, 1.0, 4.3]
    ]) {
        const rad = angDeg * Math.PI / 180;
        const pad = makeMesh(`bog_lily_pad_${idx}`, lilyGeo, matLily);
        pad.scale.setScalar(sc);
        pad.position.set(Math.cos(rad) * L.rPool * distMul, L.poolSurfaceY + 0.004 * S, Math.sin(rad) * L.rPool * distMul * 0.95);
        pad.rotation.y = rotY;
        animGroup.add(pad);
    }
    lilyGeo.dispose();

    const cattailHeadGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.018 * S], [0.036 * S, 0.07 * S],
        [0.034 * S, 0.16 * S], [0.022 * S, 0.21 * S], [0, 0.23 * S]
    ], 10);
    const reedGroups = [
        { ang: 112, h: 0.88 * S, leanX: 0.08 * S, leanZ: 0.05 * S },
        { ang: 122, h: 0.72 * S, leanX: -0.06 * S, leanZ: 0.08 * S },
        { ang: 242, h: 0.82 * S, leanX: 0.07 * S, leanZ: -0.06 * S },
        { ang: 252, h: 0.66 * S, leanX: -0.05 * S, leanZ: -0.07 * S }
    ];
    for (let i = 0; i < reedGroups.length; i++) {
        const rg = reedGroups[i];
        const rad = rg.ang * Math.PI / 180;
        const bx = Math.cos(rad) * L.rRim * 0.94;
        const bz = Math.sin(rad) * L.rRim * 0.90;
        const baseY = L.rimTopY - 0.08 * S;
        const tipX = bx + rg.leanX;
        const tipY = baseY + rg.h;
        const tipZ = bz + rg.leanZ;
        const stalkGeo = makeTaperedTube([
            [bx, baseY, bz],
            [bx + rg.leanX * 0.35, baseY + rg.h * 0.45, bz + rg.leanZ * 0.35],
            [tipX, tipY, tipZ]
        ], [0.018 * S, 0.014 * S, 0.009 * S], 8, 6);
        const stalk = makeMesh(`bog_cattail_stalk_${i + 1}`, stalkGeo, matLily);
        const head = makeMesh(`bog_cattail_head_${i + 1}`, cattailHeadGeo, matCap);
        head.position.set(tipX - rg.leanX * 0.18, tipY - 0.22 * S, tipZ - rg.leanZ * 0.18);
        head.rotation.set(rg.leanZ * 0.9, 0, -rg.leanX * 0.9);
        animGroup.add(stalk, head);
    }
    cattailHeadGeo.dispose();

    for (const [idx, angDeg] of [[1, 118], [2, 248]]) {
        const rad = angDeg * Math.PI / 180;
        const clump = makeGroundFoliageClump(`bog_sedge_clump_${idx}`, matSedge, {
            blades: 5, width: 0.38 * S, height: 0.44 * S, tiltDeg: 22
        });
        clump.position.set(Math.cos(rad) * L.rRim * 0.98, L.rimTopY - 0.04 * S, Math.sin(rad) * L.rRim * 0.92);
        clump.rotation.y = rad;
        animGroup.add(clump);
    }

    // 4. Hero Asymmetric Structure: Half-Sunk Gnarled Cypress Log, Glowing Mushrooms & Warning Stake
    let logGroupForCol = null;
    if (L.hasLogAndMushrooms) {
        const logPts = [
            [-L.rOuter * 0.92, 0.14 * S, -L.rOuter * 0.56],
            [-L.rRim * 0.78, 0.42 * S, -L.rRim * 0.42],
            [-L.rPool * 0.44, 0.34 * S, -L.rPool * 0.18],
            [-L.rPool * 0.14, L.poolSurfaceY - 0.04 * S, 0.02 * S]
        ];
        const logMesh = markNamedPart(makeMesh('swamp_gnarled_log', makeTaperedTube(logPts, [0.22 * S, 0.17 * S, 0.14 * S, 0.11 * S], 14, 10), matWood));
        animGroup.add(logMesh);
        logGroupForCol = logMesh;

        const rootSpurA = makeMesh('swamp_log_root_a', makeTaperedTube([
            [-L.rRim * 0.84, 0.38 * S, -L.rRim * 0.46],
            [-L.rOuter * 0.96, 0.24 * S, -L.rOuter * 0.24],
            [-L.rOuter * 0.86, 0.06 * S, -L.rOuter * 0.12]
        ], [0.08 * S, 0.055 * S, 0.03 * S], 8, 7), matWood);
        const rootSpurB = makeMesh('swamp_log_root_b', makeTaperedTube([
            [-L.rRim * 0.72, 0.40 * S, -L.rRim * 0.48],
            [-L.rRim * 0.58, 0.26 * S, -L.rOuter * 0.78],
            [-L.rRim * 0.46, 0.08 * S, -L.rOuter * 0.84]
        ], [0.075 * S, 0.05 * S, 0.028 * S], 8, 7), matWood);
        animGroup.add(rootSpurA, rootSpurB);

        // Glowing Toadstool Mushroom Cluster
        const stemGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.042 * S, 0.04 * S], [0.028 * S, 0.14 * S], [0.036 * S, 0.18 * S], [0, 0.18 * S]
        ], 10);
        const capGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.01 * S], [0.12 * S, 0.045 * S], [0.085 * S, 0.095 * S], [0.035 * S, 0.12 * S], [0, 0.125 * S]
        ], 12);
        const gillGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.016 * S], [0, 0.016 * S]
        ], 10);
        const mushrooms = [
            { x: -L.rRim * 0.62, y: L.rimTopY - 0.04 * S, z: -L.rRim * 0.66, sc: 1.15, tiltZ: -0.14 },
            { x: -L.rRim * 0.48, y: L.rimTopY - 0.05 * S, z: -L.rRim * 0.76, sc: 0.78, tiltZ: 0.18 },
            { x: L.rRim * 0.72, y: L.rimTopY - 0.04 * S, z: L.rRim * 0.52, sc: 0.92, tiltZ: 0.12 }
        ];
        for (let i = 0; i < mushrooms.length; i++) {
            const m = mushrooms[i];
            const stem = makeMesh(`bog_shroom_stem_${i + 1}`, stemGeo, matCream);
            stem.scale.setScalar(m.sc);
            stem.position.set(m.x, m.y, m.z);
            stem.rotation.z = m.tiltZ;
            const cap = makeMesh(`bog_shroom_cap_${i + 1}`, capGeo, matCap);
            cap.scale.setScalar(m.sc);
            cap.position.set(m.x - Math.sin(m.tiltZ) * 0.16 * S * m.sc, m.y + Math.cos(m.tiltZ) * 0.16 * S * m.sc, m.z);
            cap.rotation.z = m.tiltZ;
            const gill = makeMesh(`bog_shroom_gill_${i + 1}`, gillGeo, matGasCore, false);
            gill.scale.setScalar(m.sc);
            gill.position.set(m.x - Math.sin(m.tiltZ) * 0.15 * S * m.sc, m.y + Math.cos(m.tiltZ) * 0.15 * S * m.sc, m.z);
            gill.rotation.z = m.tiltZ;
            animGroup.add(stem, cap, gill);
        }
        stemGeo.dispose(); capGeo.dispose(); gillGeo.dispose();

        // Weathered Swamp Hazard Warning Stake + 512px Signboard Decal
        const postX = L.rRim * 0.76;
        const postZ = L.rRim * 0.64;
        const postH = 0.96 * S;
        const warnPost = markNamedPart(makeMesh('swamp_warning_post', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, postH, 0.095 * S, 0.02 * S, 2, 2.5, 0.92)), matWood));
        warnPost.position.set(postX, L.rimTopY - 0.12 * S + postH * 0.5, postZ);
        warnPost.rotation.set(0.06, -0.35, -0.08);
        animGroup.add(warnPost);

        const postBand = makeMesh('swamp_warning_band', makeRoundedBox(0.115 * S, 0.07 * S, 0.115 * S, 0.015 * S, 1, 2.5), matIron);
        postBand.position.set(postX + 0.03 * S, L.rimTopY + 0.56 * S, postZ + 0.02 * S);
        postBand.rotation.set(0.06, -0.35, -0.08);
        animGroup.add(postBand);

        const signBoard = markNamedPart(makeMesh('swamp_warning_board', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.34 * S, 0.065 * S, 0.018 * S, 2, 2.5)), matWood));
        signBoard.position.set(postX + 0.02 * S, L.rimTopY + 0.72 * S, postZ + 0.065 * S);
        signBoard.rotation.set(0.06, -0.35, -0.05);
        animGroup.add(signBoard);

        const signDecalMat = makeCanvasDecal('mat_swamp_warning_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3E2B1C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.25, h * 0.48, h * 0.22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#241B14';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.21, h * 0.45, h * 0.045, 0, Math.PI * 2);
            ctx2d.arc(w * 0.29, h * 0.45, h * 0.045, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BOG GAS', w * 0.66, h * 0.38, w * 0.52);
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('DANGER', w * 0.66, h * 0.68, w * 0.50);
        }, { width: 512, height: 320, roughness: 0.48, metalness: 0.06 });
        mountSurfaceDecal('swamp_warning_decal', signBoard, signDecalMat, [0.46 * S, 0.28 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 5. Tertiary Massing: Concentric Gas Bubbles, Popping Ripple Rings & Rising Gas Wisps
    const bubbleSpecs = [
        [0.08, 0.06, 0.24],
        [-0.36, 0.28, 0.17],
        [0.42, -0.22, 0.19],
        [-0.18, -0.42, 0.14],
        [0.24, 0.44, 0.15],
        [-0.52, -0.06, 0.13],
        [0.54, 0.16, 0.12],
        [-0.08, 0.52, 0.11],
        [0.14, -0.54, 0.13],
        [-0.44, -0.34, 0.11],
        [0.36, 0.34, 0.10]
    ];
    const surfaceBubbleCount = bubbleDensity === 'calm' ? 4 : (bubbleDensity === 'active' ? 7 : 11);
    const bubbleOuterGeo = makeSmoothBlob(1.0, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.0, scaleY: 0.86, scaleZ: 1.0, seed: 55 });
    const bubbleCoreGeo = makeSmoothBlob(0.58, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 0.84, scaleZ: 1.0, seed: 61 });

    for (let i = 0; i < surfaceBubbleCount; i++) {
        const [nx, nz, rNorm] = bubbleSpecs[i];
        const rBubble = rNorm * S;
        const bx = nx * L.rPool * 0.92;
        const bz = nz * L.rPool * 0.86;
        const by = L.poolSurfaceY + rBubble * 0.28;
        const shell = makeMesh(`gas_bubble_shell_${i + 1}`, bubbleOuterGeo, matBubbleShell, false);
        shell.scale.setScalar(rBubble);
        shell.position.set(bx, by, bz);
        const core = makeMesh(`gas_bubble_core_${i + 1}`, bubbleCoreGeo, matGasCore, false);
        core.scale.setScalar(rBubble);
        core.position.set(bx, by - rBubble * 0.06, bz);
        if (i === 0) markNamedPart(shell);
        animGroup.add(core, shell);
    }

    const risingSpecs = [
        [0.12, 0.04, 0.64, 0.11],
        [-0.24, 0.18, 0.88, 0.085],
        [0.34, -0.18, 0.78, 0.095],
        [-0.06, -0.26, 1.08, 0.075]
    ];
    const risingCount = bubbleDensity === 'calm' ? 0 : (bubbleDensity === 'active' ? 2 : 4);
    for (let i = 0; i < risingCount; i++) {
        const [nx, nz, yOff, rNorm] = risingSpecs[i];
        const rBubble = rNorm * S;
        const bx = nx * L.rPool;
        const bz = nz * L.rPool;
        const by = L.poolSurfaceY + yOff * S;
        const shell = makeMesh(`gas_rising_bubble_${i + 1}`, bubbleOuterGeo, matBubbleShell, false);
        shell.scale.setScalar(rBubble);
        shell.position.set(bx, by, bz);
        shell.userData.allowFloat = true;
        const core = makeMesh(`gas_rising_core_${i + 1}`, bubbleCoreGeo, matGasCore, false);
        core.scale.setScalar(rBubble);
        core.position.set(bx, by, bz);
        core.userData.allowFloat = true;
        animGroup.add(core, shell);
    }
    bubbleOuterGeo.dispose();
    bubbleCoreGeo.dispose();

    const rippleSpecs = [
        [0.08, 0.06, 0.26, 0.38],
        [0.42, -0.22, 0.20, 0.30],
        [-0.36, 0.28, 0.18, 0.28]
    ];
    const rippleCount = bubbleDensity === 'calm' ? 1 : (bubbleDensity === 'active' ? 2 : 3);
    for (let i = 0; i < rippleCount; i++) {
        const [nx, nz, rIn, rOut] = rippleSpecs[i];
        const ringGeo = makeShockwaveRingGeo(rIn * S, rOut * S, 0.028 * S, { radialSeg: 16, ringSeg: 2, waveCount: 5, waveAmp: 0.008 * S });
        const ring = makeMesh(`gas_ripple_ring_${i + 1}`, ringGeo, matGasCore, false);
        ring.position.set(nx * L.rPool * 0.92, L.poolSurfaceY + 0.008 * S, nz * L.rPool * 0.86);
        animGroup.add(ring);
    }

    const wispSpecs = [
        [0.08, 0.06, 0.22, 0.12, 0.72, 0.2],
        [0.42, -0.22, 0.16, 0.09, 0.56, 1.8],
        [-0.34, 0.26, 0.15, 0.08, 0.52, 3.4],
        [-0.14, -0.34, 0.14, 0.07, 0.48, 4.9]
    ];
    const wispCount = bubbleDensity === 'calm' ? 0 : (bubbleDensity === 'active' ? 2 : 4);
    for (let i = 0; i < wispCount; i++) {
        const [nx, nz, rBot, rTop, hWisp, rotY] = wispSpecs[i];
        const wispGeo = makeErodedVortexGeo(rBot * S, rTop * S, hWisp * S, {
            radialSeg: 10, heightSeg: 8, twistTurns: 0.75, waistPinch: 0.36, vfxFadeEnds: true
        });
        const wisp = makeMesh(`gas_miasma_wisp_${i + 1}`, wispGeo, matGasWisp, false);
        wisp.position.set(nx * L.rPool * 0.92, L.poolSurfaceY + 0.04 * S, nz * L.rPool * 0.86);
        wisp.rotation.y = rotY;
        wisp.userData.allowFloat = true;
        if (i === 0) markNamedPart(wisp);
        animGroup.add(wisp);
    }

    // 6. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.rimTopY * 0.35, L.rOuter + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.poolSurfaceY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact', 'prop_small'] });

    addAutoCollider([basinMesh, sludgeMesh], { name: 'col_bog_basin', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (logGroupForCol) {
        addAutoCollider(logGroupForCol, { name: 'col_swamp_log', type: 'box', parentNode: animGroup, layer: 'foliage' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}