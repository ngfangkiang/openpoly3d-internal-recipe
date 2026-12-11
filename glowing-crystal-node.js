// Asset: glowing_crystal_node | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted basalt outcrop with faceted bioluminescent crystal cluster, glowing energy core, and optional runestone collar.
// Rig: static_diorama + core_pivot energy_core node; 5 presets covering depleted, standard, abundant, and night states.

export const meta = {
    id: 'glowing_crystal_node',
    name: 'Glowing Crystal Node',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'bioluminescent_glow', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['crystal', 'node', 'ore', 'mineral', 'glowing', 'fantasy', 'rock', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_cyan', options: ['aether_cyan', 'amethyst_arcane', 'solar_amber', 'emerald_mana'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.05, max: 1.95, step: 0.15 },
        clusterTier: { type: 'select', group: 'structure', default: 'abundant', options: ['depleted', 'standard', 'abundant'] },
        hasRunestoneCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aether Crystal Vein',
            values: { colorway: 'aether_cyan', accentColor: '', spireHeight: 1.45, clusterTier: 'abundant', hasRunestoneCollar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Depleted Emerald Seam',
            values: { colorway: 'emerald_mana', accentColor: '', spireHeight: 1.05, clusterTier: 'depleted', hasRunestoneCollar: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Grand Amethyst Monolith',
            values: { colorway: 'amethyst_arcane', accentColor: '', spireHeight: 1.95, clusterTier: 'abundant', hasRunestoneCollar: true, nightMode: false, scale: 1.30 }
        },
        night_or_state: {
            label: 'Nocturnal Beacon',
            values: { colorway: 'aether_cyan', accentColor: '#00E5FF', spireHeight: 1.60, clusterTier: 'abundant', hasRunestoneCollar: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Solar Cluster',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', spireHeight: 1.35, clusterTier: 'standard', hasRunestoneCollar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_mana_obelisk', 'bioluminescent_mushroom_cluster', 'ancient_waystone_arch', 'crystalline_ore_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_cyan', 'amethyst_arcane', 'solar_amber', 'emerald_mana'], 'aether_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.05, 1.95, 1.45);
    const clusterTier = pick(options.clusterTier, ['depleted', 'standard', 'abundant'], 'abundant');
    const hasRunestoneCollar = options.hasRunestoneCollar !== undefined ? Boolean(options.hasRunestoneCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterTier, hasRunestoneCollar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aether_cyan: {
            rock: '#4C5563',
            rockTrim: '#758292',
            moss: '#368458',
            brass: '#D4A24C',
            crystal: '#4AD8F5',
            shard: '#1F8CB5',
            glow: '#00E5FF'
        },
        amethyst_arcane: {
            rock: '#4F495C',
            rockTrim: '#7D748E',
            moss: '#3E7A5D',
            brass: '#D8A856',
            crystal: '#C86BFF',
            shard: '#7A35B8',
            glow: '#FF3B6B'
        },
        solar_amber: {
            rock: '#5A5049',
            rockTrim: '#8A7B6D',
            moss: '#5C823E',
            brass: '#D4A24C',
            crystal: '#FFC14D',
            shard: '#C96D1F',
            glow: '#FF9E2C'
        },
        emerald_mana: {
            rock: '#485752',
            rockTrim: '#72857D',
            moss: '#4AA052',
            brass: '#CCA04E',
            crystal: '#52F09B',
            shard: '#1D8F5A',
            glow: '#3BFF9C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        moundRx: 0.88 * S,
        moundRz: 0.82 * S,
        moundH: 0.44 * S,
        skirtR: 0.94 * S,
        skirtH: 0.16 * S,
        heroH: spireHeight * S,
        heroRBase: 0.25 * S,
        heroRShoulder: 0.21 * S,
        heroTiltX: -0.07,
        heroTiltZ: 0.11,
        collarR: 0.48 * S,
        collarH: 0.22 * S,
        tabletW: 0.38 * S,
        tabletH: 0.34 * S,
        tabletD: 0.12 * S,
        corePivotY: (0.44 + spireHeight * 0.44) * S,
        spireCount: clusterTier === 'abundant' ? 7 : (clusterTier === 'standard' ? 5 : 3),
        budCount: clusterTier === 'abundant' ? 4 : 2,
        hasMotes: clusterTier === 'abundant' ? 1 : 0
    });

    const matRock = makeMat('mat_node_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: Math.max(0.86, roleProfile.roughnessLadder?.primary ?? 0.89),
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.56,
        aoTop: 1.02
    });
    const matRockTrim = makeMat('mat_node_rock_trim', 'secondary_trim', {
        color: pal.rockTrim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matMoss = makeMat('mat_node_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.02,
        aoBottom: 0.54,
        aoTop: 1.04
    });
    const matBrass = makeMat('mat_node_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matShard = makeMat('mat_node_shard', 'primary_surface', {
        color: pal.shard,
        roughness: 0.16,
        metalness: 0.22,
        clearcoat: 0.55,
        clearcoatRoughness: 0.12,
        emissive: pal.shard,
        emissiveIntensity: nightMode ? 0.32 : 0.08,
        dayEmissive: pal.shard,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.32
    });
    const matCrystal = makeMat('mat_node_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.11,
        metalness: 0.16,
        clearcoat: 0.70,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        side: THREE.FrontSide,
        emissive: pal.crystal,
        emissiveIntensity: nightMode ? 0.24 : 0.06,
        dayEmissive: pal.crystal,
        dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.24
    });
    const matCore = makeMat('mat_node_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 0.48,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.75, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_node_rock) matByName.mat_node_rock.color.set(p.rock);
        if (matByName.mat_node_rock_trim) matByName.mat_node_rock_trim.color.set(p.rockTrim);
        if (matByName.mat_node_moss) matByName.mat_node_moss.color.set(p.moss);
        if (matByName.mat_node_brass) matByName.mat_node_brass.color.set(p.brass);
        if (matByName.mat_node_shard) {
            matByName.mat_node_shard.color.set(p.shard);
            setDayEmissive(matByName.mat_node_shard, p.shard, 0.08);
            setNightEmissive(matByName.mat_node_shard, g, 0.32);
        }
        if (matByName.mat_node_crystal) {
            matByName.mat_node_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_node_crystal, p.crystal, 0.06);
            setNightEmissive(matByName.mat_node_crystal, g, 0.24);
        }
        if (matByName.mat_node_core) {
            matByName.mat_node_core.color.set(g);
            setDayEmissive(matByName.mat_node_core, g, 0.48);
            setNightEmissive(matByName.mat_node_core, g, 1.85);
        }
    });

    const buildCrystalPrismGeo = (rBase, rShoulder, h, tipRatio = 0.74, sides = 6) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.94, 0],
            [rBase, h * 0.08],
            [rShoulder, h * tipRatio],
            [rShoulder * 0.54, h * (tipRatio + (1 - tipRatio) * 0.56)],
            [0, h]
        ], sides);
        return bakeConvexEdgeHighlight(makeFaceted(raw, true), 0.18, 0.22);
    };

    // 1. Primary Basalt Outcrop Mound & Grounded Skirt (y >= 0)
    const skirtRaw = makeLatheProfile([
        [0, 0],
        [L.skirtR, 0],
        [L.skirtR * 0.96, L.skirtH * 0.58],
        [L.skirtR * 0.80, L.skirtH],
        [0, L.skirtH]
    ], 10);
    const skirtGeo = bakeConvexEdgeHighlight(makeFaceted(skirtRaw, true), 0.10, 0.26);
    const rockSkirt = markNamedPart(makeMesh('node_basalt_skirt', skirtGeo, matRock));
    rockSkirt.position.set(0, 0, 0);
    animGroup.add(rockSkirt);

    const moundRaw = makeImplicitBlob([
        { op: 'add', pos: [0, L.moundH * 0.48, 0], r: [L.moundRx * 0.72, L.moundH * 0.62, L.moundRz * 0.70] },
        { op: 'add', pos: [0.34 * S, L.moundH * 0.38, 0.18 * S], r: [0.42 * S, 0.30 * S, 0.38 * S] },
        { op: 'add', pos: [-0.36 * S, L.moundH * 0.42, -0.14 * S], r: [0.44 * S, 0.34 * S, 0.40 * S] },
        { op: 'add', pos: [0.06 * S, L.moundH * 0.34, -0.34 * S], r: [0.40 * S, 0.30 * S, 0.36 * S] }
    ], { resolution: 18, blend: 0.18 * S, noiseAmp: 0.028 * S, noiseFreq: 3.2, seed: 19 });
    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(moundRaw, true), 0.12, 0.25);
    const rockMound = markNamedPart(makeMesh('node_basalt_mound', moundGeo, matRock));
    rockMound.position.set(0, L.skirtH * 0.55, 0);
    animGroup.add(rockMound);

    const boulderConfigs = [
        { name: 'node_boulder_fl', pos: [-0.58 * S, 0.17 * S, 0.42 * S], r: 0.26 * S, sx: 1.25, sy: 0.78, sz: 1.05, ry: 0.45 },
        { name: 'node_boulder_br', pos: [0.56 * S, 0.20 * S, -0.44 * S], r: 0.29 * S, sx: 1.18, sy: 0.86, sz: 1.12, ry: -0.62 },
        { name: 'node_boulder_bl', pos: [-0.52 * S, 0.18 * S, -0.48 * S], r: 0.25 * S, sx: 1.15, sy: 0.80, sz: 1.20, ry: 1.10 }
    ];
    for (const [bi, bc] of boulderConfigs.entries()) {
        const bRaw = makeSmoothBlob(bc.r, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: bc.sx, scaleY: bc.sy, scaleZ: bc.sz, seed: 31 + bi * 7 });
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(bRaw, true), 0.12, 0.25);
        const bMesh = makeMesh(bc.name, bGeo, bi === 1 ? matRockTrim : matRock);
        bMesh.position.set(bc.pos[0], bc.pos[1], bc.pos[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.08, bc.ry, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    // 2. Hero Crystal Spire + Energy Core Pivot (core_pivot)
    const heroBaseY = L.moundH * 0.78;
    const heroShellGeo = buildCrystalPrismGeo(L.heroRBase, L.heroRShoulder, L.heroH, 0.72, 6);
    const heroShell = markNamedPart(makeMesh('node_hero_crystal_shell', heroShellGeo, matCrystal));
    heroShell.position.set(0, heroBaseY, 0);
    heroShell.rotation.set(L.heroTiltX, 0.28, L.heroTiltZ);
    animGroup.add(heroShell);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.corePivotY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.65 }
    }));
    const coreOffset = makeOffsetGroup(corePivot, 'core_tilt_offset', { rot: [L.heroTiltX, 0.28, L.heroTiltZ] });
    const innerCoreH = L.heroH * 0.68;
    const innerCoreGeo = buildCrystalPrismGeo(L.heroRBase * 0.44, L.heroRShoulder * 0.38, innerCoreH, 0.70, 6);
    innerCoreGeo.translate(0, -innerCoreH * 0.5, 0);
    const heroCore = markNamedPart(makeMesh('node_hero_crystal_core', innerCoreGeo, matCore, false));
    coreOffset.add(heroCore);

    if (L.hasMotes) {
        const moteGeo = buildCrystalPrismGeo(0.036 * S, 0.030 * S, 0.14 * S, 0.62, 6);
        moteGeo.translate(0, -0.07 * S, 0);
        for (let m = 0; m < 3; m++) {
            const ang = (m / 3) * Math.PI * 2 + 0.55;
            const rad = (0.44 + m * 0.05) * S;
            const my = (0.14 + (m - 1) * 0.16) * S;
            const mote = makeMesh(`node_resonance_mote_${m + 1}`, moteGeo, matCore, false);
            mote.position.set(Math.cos(ang) * rad, my, Math.sin(ang) * rad);
            mote.rotation.set(0.25 * (m - 1), ang, 0.18);
            mote.userData.allowFloat = true;
            corePivot.add(mote);
        }
        moteGeo.dispose();
    }

    // 3. Secondary Crystal Spires & Basal Buds (Explicit Non-Overlapping Polar Slots)
    const spireSlots = [
        { angDeg: 28, rad: 0.34, hMul: 0.68, rMul: 0.64, tiltOut: 0.32, translucent: true },
        { angDeg: 142, rad: 0.36, hMul: 0.74, rMul: 0.68, tiltOut: 0.28, translucent: false },
        { angDeg: -112, rad: 0.35, hMul: 0.62, rMul: 0.60, tiltOut: 0.34, translucent: true },
        { angDeg: -38, rad: 0.40, hMul: 0.56, rMul: 0.55, tiltOut: 0.40, translucent: false },
        { angDeg: 86, rad: 0.42, hMul: 0.52, rMul: 0.52, tiltOut: 0.44, translucent: false },
        { angDeg: 196, rad: 0.44, hMul: 0.48, rMul: 0.48, tiltOut: 0.46, translucent: true },
        { angDeg: -158, rad: 0.46, hMul: 0.44, rMul: 0.46, tiltOut: 0.50, translucent: false }
    ];
    for (let i = 0; i < L.spireCount; i++) {
        const sl = spireSlots[i];
        const ang = (sl.angDeg * Math.PI) / 180;
        const rOrbit = sl.rad * S;
        const sx = Math.cos(ang) * rOrbit;
        const sz = Math.sin(ang) * rOrbit;
        const sh = L.heroH * sl.hMul;
        const srBase = L.heroRBase * sl.rMul;
        const sGeo = buildCrystalPrismGeo(srBase, srBase * 0.84, sh, 0.73, 6);
        const sMesh = makeMesh(`node_spire_${i + 1}`, sGeo, sl.translucent ? matCrystal : matShard);
        sMesh.position.set(sx, L.moundH * 0.58, sz);
        sMesh.rotation.order = 'YXZ';
        sMesh.rotation.set(sl.tiltOut, Math.atan2(sx, sz), (rand() - 0.5) * 0.08);
        animGroup.add(sMesh);
    }

    const budSlots = [
        { angDeg: -68, rad: 0.56, h: 0.34, r: 0.095, tiltOut: 0.56 },
        { angDeg: 112, rad: 0.58, h: 0.30, r: 0.088, tiltOut: 0.60 },
        { angDeg: 16, rad: 0.58, h: 0.28, r: 0.082, tiltOut: 0.58 },
        { angDeg: -140, rad: 0.60, h: 0.32, r: 0.090, tiltOut: 0.62 }
    ];
    for (let b = 0; b < L.budCount; b++) {
        const bs = budSlots[b];
        const ang = (bs.angDeg * Math.PI) / 180;
        const bx = Math.cos(ang) * bs.rad * S;
        const bz = Math.sin(ang) * bs.rad * S;
        const budGeo = buildCrystalPrismGeo(bs.r * S, bs.r * 0.80 * S, bs.h * S, 0.68, 6);
        const budMesh = makeMesh(`node_crystal_bud_${b + 1}`, budGeo, matShard);
        budMesh.position.set(bx, L.moundH * 0.36, bz);
        budMesh.rotation.order = 'YXZ';
        budMesh.rotation.set(bs.tiltOut, Math.atan2(bx, bz), 0);
        animGroup.add(budMesh);
    }

    // 4. Tertiary Storytelling: Moss Cushions & Glowing Ore Veins (Front + Back 3/4)
    const mossSlots = [
        { name: 'node_moss_front_r', pos: [0.46 * S, L.moundH * 0.62, 0.44 * S], r: 0.16 * S, sx: 1.35, sy: 0.52, sz: 1.10 },
        { name: 'node_moss_back_l', pos: [-0.42 * S, L.moundH * 0.68, -0.40 * S], r: 0.18 * S, sx: 1.28, sy: 0.56, sz: 1.18 },
        { name: 'node_moss_side_r', pos: [0.60 * S, L.moundH * 0.42, -0.06 * S], r: 0.14 * S, sx: 1.20, sy: 0.50, sz: 1.25 }
    ];
    for (const [mi, ms] of mossSlots.entries()) {
        const mGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 71 + mi * 5 });
        const mMesh = makeMesh(ms.name, mGeo, matMoss);
        mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        animGroup.add(mMesh);
    }

    const veinLGeo = makeTaperedTube([
        [-0.20 * S, L.moundH * 0.72, -0.24 * S],
        [-0.44 * S, L.moundH * 0.54, -0.36 * S],
        [-0.64 * S, L.moundH * 0.30, -0.26 * S]
    ], [0.022 * S, 0.028 * S, 0.014 * S], 12, 6);
    const veinL = makeMesh('node_ore_vein_bl', veinLGeo, matCore, false);
    const veinRGeo = makeTaperedTube([
        [0.24 * S, L.moundH * 0.70, -0.18 * S],
        [0.50 * S, L.moundH * 0.48, -0.24 * S],
        [0.68 * S, L.moundH * 0.26, -0.12 * S]
    ], [0.022 * S, 0.026 * S, 0.014 * S], 12, 6);
    const veinR = makeMesh('node_ore_vein_br', veinRGeo, matCore, false);
    animGroup.add(veinL, veinR);

    // 5. Optional Ancient Runestone Collar, Recessed Rune Tablet & Brass Binding Ring
    if (hasRunestoneCollar) {
        const collarBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.collarH, 0.18 * S, 0.03 * S, 2, 2.45, 0.90), 0.12);
        const collarAngles = [-1.05, 1.05, Math.PI];
        for (const [ci, ca] of collarAngles.entries()) {
            const cb = makeMesh(`node_collar_stone_${ci + 1}`, collarBlockGeo, matRockTrim);
            const rCol = L.collarR + (ci === 2 ? 0.04 * S : 0.02 * S);
            cb.position.set(Math.sin(ca) * rCol, L.moundH * 0.74, Math.cos(ca) * rCol);
            cb.rotation.set(0.08, ca, 0);
            animGroup.add(cb);
        }
        collarBlockGeo.dispose();

        const runeTablet = markNamedPart(makeMesh(
            'node_runestone_tablet',
            makeRecessedPanel(L.tabletW, L.tabletH, L.tabletD, 0.045 * S, 0.032 * S, 0.012 * S),
            matRockTrim
        ));
        runeTablet.position.set(0, L.moundH * 0.72, L.moundRz * 0.68 + 0.08 * S);
        runeTablet.rotation.x = -0.18;
        animGroup.add(runeTablet);

        const runeDecalMat = makeCanvasDecal('mat_node_rune_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: '#2B3340',
                primaryColor: pal.brass,
                accentColor: glowHex
            });
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = Math.max(4, w * 0.022);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.22);
            ctx2d.lineTo(w * 0.68, h * 0.50);
            ctx2d.lineTo(w * 0.5, h * 0.78);
            ctx2d.lineTo(w * 0.32, h * 0.50);
            ctx2d.closePath();
            ctx2d.stroke();
        }, {
            width: 512,
            height: 512,
            roughness: 0.34,
            metalness: 0.22,
            emissive: glowHex,
            emissiveIntensity: nightMode ? 1.15 : 0.25,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('node_rune_sigil_decal', runeTablet, runeDecalMat, [L.tabletW * 0.72, L.tabletH * 0.72], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.032 * S,
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const ringPts = [];
        const rRing = L.heroRBase * 1.18;
        const ringY = heroBaseY + 0.22 * S;
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, ringY, Math.sin(a) * rRing]);
        }
        const brassRing = markNamedPart(makeMesh(
            'node_brass_collar_ring',
            makeTaperedTube(ringPts, 0.032 * S, 24, 8, { closed: true, profile: 'd_trim' }),
            matBrass
        ));
        brassRing.rotation.set(L.heroTiltX, 0, L.heroTiltZ);
        animGroup.add(brassRing);

        const rRivet = 0.038 * S;
        const rivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(rRivet * 1.6, rRivet * 1.6, rRivet * 1.4, rRivet * 0.35, 1, 2.4));
        for (let rv = 0; rv < 4; rv++) {
            const a = (rv / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rivet = makeMesh(`node_brass_rivet_${rv + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(a) * (rRing + 0.02 * S), ringY, Math.sin(a) * (rRing + 0.02 * S));
            rivet.rotation.y = -a;
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `node_brass_anchor_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * rRing * 0.95, ringY, 0.06 * S],
                [sgn * L.collarR * 1.02, L.moundH * 0.70, 0.22 * S],
                0.024 * S,
                matBrass,
                { parent: animGroup, embed: 0.025 * S }
            );
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.02 * S, L.moundRz + 0.35 * S], [0, 0, 0], { accepts: ['character_npc', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, heroBaseY + L.heroH + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact', 'prop_small'] });

    addAutoCollider([rockSkirt, rockMound], { name: 'col_crystal_node_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroShell], { name: 'col_crystal_node_spire', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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