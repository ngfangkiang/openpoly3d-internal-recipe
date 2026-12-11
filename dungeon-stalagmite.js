// Asset: dungeon_stalagmite | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sculpted cave stalagmite cluster with flowstone ledges, moss, cave mushrooms, crystal veins, and rune marker.

export const meta = {
    id: 'dungeon_stalagmite',
    name: 'Dungeon Stalagmite',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_obstacle', 'environmental_scatter', 'bioluminescent_accent', 'equippable_sockets'],
    sceneTags: ['dungeon', 'stalagmite', 'cave', 'rock', 'crystal', 'scatter', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'deep_slate', options: ['deep_slate', 'obsidian_amber', 'moss_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.5, max: 3.2, step: 0.25 },
        clusterTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCrystalVein: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Deep Slate Cluster',
            values: { colorway: 'deep_slate', accentColor: '', spireHeight: 2.35, clusterTier: 2, hasCrystalVein: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Cave Outcrop',
            values: { colorway: 'moss_limestone', accentColor: '', spireHeight: 1.5, clusterTier: 1, hasCrystalVein: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Obsidian Spire',
            values: { colorway: 'obsidian_amber', accentColor: '', spireHeight: 3.2, clusterTier: 3, hasCrystalVein: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Vein',
            values: { colorway: 'deep_slate', accentColor: '#00E5FF', spireHeight: 2.6, clusterTier: 2, hasCrystalVein: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Mossy Twin Pillars',
            values: { colorway: 'moss_limestone', accentColor: '#52FF9A', spireHeight: 2.85, clusterTier: 3, hasCrystalVein: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['dungeon_stalactite_cluster', 'glowing_crystal_outcrop', 'dungeon_moss_boulder', 'ancient_cave_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['deep_slate', 'obsidian_amber', 'moss_limestone'], 'deep_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.5, 3.2, 2.35);
    const clusterTier = clampInt(options.clusterTier, 1, 3, 2);
    const hasCrystalVein = options.hasCrystalVein !== undefined ? Boolean(options.hasCrystalVein) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterTier, hasCrystalVein, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        deep_slate: {
            stoneBase: '#5D6572',
            stoneCap: '#7F8A9B',
            stoneDark: '#3E444F',
            moss: '#3B7A4A',
            shroomCap: '#C86D52',
            shroomStem: '#E8DFC8',
            crystal: '#18C8E8',
            glow: '#00E5FF',
            puddle: '#2B5B78'
        },
        obsidian_amber: {
            stoneBase: '#454954',
            stoneCap: '#656C7B',
            stoneDark: '#2C303A',
            moss: '#63753E',
            shroomCap: '#D67B3A',
            shroomStem: '#E6DAC4',
            crystal: '#F59A2A',
            glow: '#FFAE38',
            puddle: '#3C4E5E'
        },
        moss_limestone: {
            stoneBase: '#7D847B',
            stoneCap: '#A2A99D',
            stoneDark: '#575E56',
            moss: '#4D9B46',
            shroomCap: '#D48B44',
            shroomStem: '#EFE6D2',
            crystal: '#4EE09A',
            glow: '#52FF9A',
            puddle: '#366E64'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.deep_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const heroH = spireHeight * S;
    const baseRadX = (0.86 + clusterTier * 0.11) * S;
    const baseRadZ = (0.78 + clusterTier * 0.10) * S;
    const baseTopY = 0.24 * S;
    const heroTipX = 0.08 * S;
    const heroTipZ = -0.05 * S;
    const heroTipY = baseTopY + heroH;

    const L = strictLayout({
        S,
        heroH,
        baseRadX,
        baseRadZ,
        baseTopY,
        rHeroBase: 0.44 * S,
        rHeroMid: 0.27 * S,
        rHeroTip: 0.055 * S,
        heroTipX,
        heroTipY,
        heroTipZ,
        crystalFocusX: 0.34 * S,
        crystalFocusY: baseTopY + heroH * 0.34,
        crystalFocusZ: 0.24 * S,
        clusterTier,
        hasCrystalVein
    });

    const matStoneBase = makeMat('mat_stal_stone_base', 'stone_mineral', {
        color: pal.stoneBase, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneCap = makeMat('mat_stal_stone_cap', 'stone_mineral', {
        color: pal.stoneCap, roughness: 0.74, metalness: 0.04, microKind: 'stone'
    });
    const matStoneDark = makeMat('mat_stal_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.91, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_stal_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matShroomCap = makeMat('mat_stal_shroom_cap', 'organic_skin', {
        color: pal.shroomCap, roughness: 0.44, metalness: 0.03
    });
    const matShroomStem = makeMat('mat_stal_shroom_stem', 'organic_skin', {
        color: pal.shroomStem, roughness: 0.68, metalness: 0.02
    });
    const matIron = makeMat('mat_stal_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matPuddle = makeMat('mat_stal_puddle', 'glass_clear', {
        color: pal.puddle, roughness: 0.10, metalness: 0.12
    });
    const matCrystal = makeMat('mat_stal_crystal', 'emissive_core', {
        color: pal.crystal, roughness: 0.14, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.deep_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stal_stone_base) matByName.mat_stal_stone_base.color.set(p.stoneBase);
        if (matByName.mat_stal_stone_cap) matByName.mat_stal_stone_cap.color.set(p.stoneCap);
        if (matByName.mat_stal_stone_dark) matByName.mat_stal_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_stal_moss) matByName.mat_stal_moss.color.set(p.moss);
        if (matByName.mat_stal_shroom_cap) matByName.mat_stal_shroom_cap.color.set(p.shroomCap);
        if (matByName.mat_stal_shroom_stem) matByName.mat_stal_shroom_stem.color.set(p.shroomStem);
        if (matByName.mat_stal_puddle) matByName.mat_stal_puddle.color.set(p.puddle);
        if (matByName.mat_stal_crystal) {
            matByName.mat_stal_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_stal_crystal, g, 0.28);
            setNightEmissive(matByName.mat_stal_crystal, g, 1.35);
        }
    });

    function makeRockPolyProfile(sides, wobbleAmp, seedOffset) {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const ang = (i / sides) * Math.PI * 2;
            const lobe = 1 + wobbleAmp * Math.sin(ang * 3 + seedOffset) + wobbleAmp * 0.55 * Math.cos(ang * 5 - seedOffset * 1.3);
            pts.push([Math.cos(ang) * lobe, Math.sin(ang) * lobe]);
        }
        return pts;
    }

    function buildStalagmiteSpireGeo(height, rBase, rMid, rTip, leanX, leanZ, seedOffset, segY, segR) {
        const profBot = makeRockPolyProfile(segR, 0.14, seedOffset);
        const profMid = makeRockPolyProfile(segR, 0.11, seedOffset + 0.7);
        const profTop = makeRockPolyProfile(segR, 0.07, seedOffset + 1.4);
        const path = [
            [0, -0.05 * S, 0],
            [leanX * 0.18, height * 0.24, leanZ * 0.18],
            [leanX * 0.45, height * 0.52, leanZ * 0.45],
            [leanX * 0.78, height * 0.78, leanZ * 0.78],
            [leanX, height, leanZ]
        ];
        const stations = [
            { t: 0.0, profile: profBot, scaleX: rBase * 1.08, scaleY: rBase * 0.96 },
            { t: 0.22, profile: profBot, scaleX: rBase * 0.84, scaleY: rBase * 0.78 },
            { t: 0.48, profile: profMid, scaleX: rMid * 1.06, scaleY: rMid * 0.96 },
            { t: 0.74, profile: profMid, scaleX: rMid * 0.66, scaleY: rMid * 0.62 },
            { t: 0.93, profile: profTop, scaleX: rTip * 1.55, scaleY: rTip * 1.45 },
            { t: 1.0, profile: profTop, scaleX: rTip * 0.52, scaleY: rTip * 0.48 }
        ];
        const raw = makeLoftSurface(path, stations, {
            tubularSeg: segY,
            radialSeg: segR,
            normalHint: [1, 0, 0],
            binormalHint: [0, 0, 1],
            smoothCapNormals: false
        });
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.14, 0.36);
    }

    function buildCrystalShardGeo(len, rBase) {
        const pairs = [
            [0, -0.02 * S],
            [rBase * 0.88, 0],
            [rBase, len * 0.22],
            [rBase * 0.84, len * 0.74],
            [rBase * 0.22, len * 0.96],
            [0, len]
        ];
        return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pairs, 6)), 0.18, 0.32);
    }

    // 1. Grounded Cavern Base Mound & Stepped Flowstone Terraces
    const baseMoundGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.12 * S, 0], rx: L.baseRadX * 0.86, ry: 0.20 * S, rz: L.baseRadZ * 0.84 },
        { op: 'add', pos: [0.34 * S, 0.10 * S, 0.22 * S], rx: L.baseRadX * 0.52, ry: 0.17 * S, rz: L.baseRadZ * 0.48 },
        { op: 'add', pos: [-0.36 * S, 0.11 * S, -0.18 * S], rx: L.baseRadX * 0.54, ry: 0.18 * S, rz: L.baseRadZ * 0.50 },
        { op: 'add', pos: [-0.12 * S, 0.09 * S, 0.34 * S], rx: L.baseRadX * 0.46, ry: 0.14 * S, rz: L.baseRadZ * 0.44 },
        { op: 'sub', pos: [-0.42 * S, 0.24 * S, 0.30 * S], r: 0.16 * S },
        { op: 'sub', pos: [0.46 * S, 0.25 * S, -0.26 * S], r: 0.15 * S }
    ], { resolution: 22, blend: 0.16 * S, noiseAmp: 0.024 * S, noiseFreq: 2.8, seed: 19 })), 0.12, 0.38);
    const baseMound = markNamedPart(makeMesh('stalagmite_base_mound', baseMoundGeo, matStoneDark));
    baseMound.position.set(0, 0.04 * S, 0);
    animGroup.add(baseMound);

    const terraceLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.baseRadX * 0.78, 0.01 * S],
        [L.baseRadX * 0.72, 0.10 * S],
        [L.baseRadX * 0.58, 0.14 * S],
        [0, 0.14 * S]
    ], 11, [1.0, 1.0, 0.90])), 0.10, 0.36);
    const terraceLower = markNamedPart(makeMesh('flowstone_terrace_lower', terraceLowerGeo, matStoneBase));
    terraceLower.position.set(0.02 * S, 0.08 * S, -0.02 * S);
    animGroup.add(terraceLower);

    const terraceUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.baseRadX * 0.54, 0.01 * S],
        [L.baseRadX * 0.48, 0.11 * S],
        [L.baseRadX * 0.36, 0.15 * S],
        [0, 0.15 * S]
    ], 10, [1.02, 1.0, 0.94])), 0.12, 0.36);
    const terraceUpper = markNamedPart(makeMesh('flowstone_terrace_upper', terraceUpperGeo, matStoneCap));
    terraceUpper.position.set(-0.02 * S, 0.19 * S, -0.03 * S);
    animGroup.add(terraceUpper);

    const puddleGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0.004 * S],
        [0.22 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 12, [1.15, 1.0, 0.82]);
    const puddleMesh = makeMesh('cave_mineral_puddle', puddleGeo, matPuddle, false);
    puddleMesh.position.set(-0.34 * S, 0.195 * S, 0.32 * S);
    animGroup.add(puddleMesh);

    // 2. Hero Main Stalagmite Spire + Calcified Drip Ribs & Collars
    const heroSpireGeo = buildStalagmiteSpireGeo(L.heroH, L.rHeroBase, L.rHeroMid, L.rHeroTip, L.heroTipX, L.heroTipZ, 0.4, 14, 10);
    const heroSpire = markNamedPart(makeMesh('stalagmite_hero_spire', heroSpireGeo, matStoneBase));
    heroSpire.position.set(0, L.baseTopY, 0);
    animGroup.add(heroSpire);

    const ribSpecs = [
        [0.25, 0.82, 0.095, 0.028],
        [1.92, 0.72, 0.085, 0.026],
        [3.55, 0.88, 0.092, 0.025],
        [5.08, 0.66, 0.082, 0.024]
    ];
    for (let i = 0; i < ribSpecs.length; i++) {
        const [ang, hFrac, rBot, rTop] = ribSpecs[i];
        const rA = L.rHeroBase * 0.76;
        const rB = L.rHeroMid * 0.84;
        const rC = L.rHeroTip * 1.45;
        const hRib = L.heroH * hFrac;
        const ribPts = [
            [Math.cos(ang) * rA, L.baseTopY - 0.02 * S, Math.sin(ang) * rA],
            [Math.cos(ang) * rB + L.heroTipX * 0.32, L.baseTopY + hRib * 0.42, Math.sin(ang) * rB + L.heroTipZ * 0.32],
            [Math.cos(ang) * rC + L.heroTipX * hFrac, L.baseTopY + hRib, Math.sin(ang) * rC + L.heroTipZ * hFrac]
        ];
        const ribGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(ribPts, [rBot * S, rBot * 0.65 * S, rTop * S], 9, 6, { capEnds: true })), 0.12, 0.38);
        const ribMesh = makeMesh(`drip_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matStoneCap : matStoneBase);
        animGroup.add(ribMesh);
    }

    const collarSpecs = [
        { yFrac: 0.34, rCol: 0.36 * S, hScale: 0.26, tiltX: 0.08, tiltZ: -0.06 },
        { yFrac: 0.62, rCol: 0.23 * S, hScale: 0.24, tiltX: -0.07, tiltZ: 0.09 }
    ];
    for (let i = 0; i < collarSpecs.length; i++) {
        const c = collarSpecs[i];
        const colGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(c.rCol, {
            wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.06, scaleY: c.hScale, scaleZ: 0.96, seed: 30 + i * 7
        })), 0.12, 0.36);
        const colMesh = makeMesh(`calcite_collar_${i + 1}`, colGeo, matStoneCap);
        colMesh.position.set(L.heroTipX * c.yFrac, L.baseTopY + L.heroH * c.yFrac, L.heroTipZ * c.yFrac);
        colMesh.rotation.set(c.tiltX, i * 1.1, c.tiltZ);
        animGroup.add(colMesh);
    }

    // 3. Flanking Secondary & Tertiary Stalagmite Spires (Driven by clusterTier)
    const flankList = [
        { name: 'stalagmite_flank_l', x: -0.46 * S, z: 0.14 * S, h: L.heroH * 0.56, rB: 0.24 * S, rM: 0.15 * S, rT: 0.036 * S, lx: -0.10 * S, lz: 0.05 * S, tier: 1, seed: 2.1, capMat: false },
        { name: 'stalagmite_flank_r', x: 0.44 * S, z: -0.20 * S, h: L.heroH * 0.46, rB: 0.22 * S, rM: 0.13 * S, rT: 0.034 * S, lx: 0.09 * S, lz: -0.06 * S, tier: 1, seed: 3.4, capMat: true },
        { name: 'stalagmite_mid_rear', x: -0.18 * S, z: -0.46 * S, h: L.heroH * 0.68, rB: 0.26 * S, rM: 0.16 * S, rT: 0.038 * S, lx: -0.06 * S, lz: -0.11 * S, tier: 2, seed: 4.7, capMat: false },
        { name: 'stalagmite_mid_front_r', x: 0.48 * S, z: 0.26 * S, h: L.heroH * 0.36, rB: 0.19 * S, rM: 0.12 * S, rT: 0.030 * S, lx: 0.08 * S, lz: 0.06 * S, tier: 2, seed: 5.9, capMat: true },
        { name: 'stalagmite_grand_back_l', x: -0.58 * S, z: -0.34 * S, h: L.heroH * 0.78, rB: 0.28 * S, rM: 0.17 * S, rT: 0.042 * S, lx: -0.12 * S, lz: -0.08 * S, tier: 3, seed: 7.2, capMat: false },
        { name: 'stalagmite_grand_side_r', x: 0.68 * S, z: -0.02 * S, h: L.heroH * 0.52, rB: 0.23 * S, rM: 0.14 * S, rT: 0.035 * S, lx: 0.11 * S, lz: 0.02 * S, tier: 3, seed: 8.6, capMat: true }
    ];
    for (const fl of flankList) {
        if (fl.tier > L.clusterTier) continue;
        const fGeo = buildStalagmiteSpireGeo(fl.h, fl.rB, fl.rM, fl.rT, fl.lx, fl.lz, fl.seed, 10, 8);
        const fMesh = markNamedPart(makeMesh(fl.name, fGeo, fl.capMat ? matStoneCap : matStoneBase));
        fMesh.position.set(fl.x, L.baseTopY - 0.05 * S, fl.z);
        animGroup.add(fMesh);
    }

    // 4. Rubble Stones & Moss Cushions (360-Degree Detail)
    const rubbleSpecs = [
        { x: 0.26 * S, z: 0.54 * S, r: 0.16 * S, sy: 0.68, tier: 1 },
        { x: -0.56 * S, z: 0.38 * S, r: 0.14 * S, sy: 0.74, tier: 1 },
        { x: 0.56 * S, z: -0.44 * S, r: 0.17 * S, sy: 0.66, tier: 1 },
        { x: -0.32 * S, z: -0.60 * S, r: 0.15 * S, sy: 0.72, tier: 1 },
        { x: 0.04 * S, z: 0.64 * S, r: 0.12 * S, sy: 0.64, tier: 2 },
        { x: -0.68 * S, z: -0.08 * S, r: 0.14 * S, sy: 0.70, tier: 2 },
        { x: 0.78 * S, z: 0.22 * S, r: 0.15 * S, sy: 0.65, tier: 3 },
        { x: -0.52 * S, z: -0.66 * S, r: 0.13 * S, sy: 0.72, tier: 3 }
    ];
    for (let i = 0; i < rubbleSpecs.length; i++) {
        const rb = rubbleSpecs[i];
        if (rb.tier > L.clusterTier) continue;
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rb.r, {
            wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.18, scaleY: rb.sy, scaleZ: 0.94, seed: 50 + i * 5
        })), 0.10, 0.38);
        const rMesh = makeMesh(`rubble_stone_${i + 1}`, rGeo, i % 3 === 0 ? matStoneCap : matStoneDark);
        rMesh.position.set(rb.x, rb.r * rb.sy * 0.72, rb.z);
        rMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(rMesh);
    }

    const mossSpecs = [
        { x: -0.34 * S, y: 0.26 * S, z: 0.24 * S, r: 0.18 * S, sx: 1.25, sy: 0.36, sz: 0.95 },
        { x: 0.28 * S, y: 0.24 * S, z: -0.34 * S, r: 0.16 * S, sx: 1.15, sy: 0.38, sz: 1.10 },
        { x: -0.14 * S, y: L.baseTopY + L.heroH * 0.35, z: 0.24 * S, r: 0.13 * S, sx: 1.20, sy: 0.34, sz: 0.88 }
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const m = mossSpecs[i];
        const mGeo = makeSmoothBlob(m.r, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: 80 + i * 9 });
        const mMesh = makeMesh(`moss_patch_${i + 1}`, mGeo, matMoss);
        mMesh.position.set(m.x, m.y, m.z);
        mMesh.rotation.y = i * 1.4;
        animGroup.add(mMesh);
    }

    // 5. Shaded Cave Mushroom Cluster (Back-Left Storytelling)
    const shroomSpecs = [
        { x: -0.44 * S, y: 0.20 * S, z: -0.26 * S, h: 0.26 * S, rCap: 0.11 * S, leanX: -0.05 * S, leanZ: -0.04 * S, tier: 1 },
        { x: -0.54 * S, y: 0.17 * S, z: -0.14 * S, h: 0.19 * S, rCap: 0.08 * S, leanX: -0.06 * S, leanZ: 0.03 * S, tier: 1 },
        { x: -0.36 * S, y: 0.18 * S, z: -0.36 * S, h: 0.16 * S, rCap: 0.07 * S, leanX: 0.02 * S, leanZ: -0.05 * S, tier: 2 }
    ];
    for (let i = 0; i < shroomSpecs.length; i++) {
        const sh = shroomSpecs[i];
        if (sh.tier > L.clusterTier) continue;
        const stemPts = [
            [sh.x, sh.y - 0.02 * S, sh.z],
            [sh.x + sh.leanX * 0.5, sh.y + sh.h * 0.55, sh.z + sh.leanZ * 0.5],
            [sh.x + sh.leanX, sh.y + sh.h, sh.z + sh.leanZ]
        ];
        const stemMesh = makeMesh(`cave_shroom_stem_${i + 1}`, makeTaperedTube(stemPts, [sh.rCap * 0.34, sh.rCap * 0.24, sh.rCap * 0.22], 7, 7, { capEnds: true }), matShroomStem);
        const capGeo = makeLatheProfile([
            [0, -0.01 * S],
            [sh.rCap * 0.96, 0],
            [sh.rCap, sh.rCap * 0.30],
            [sh.rCap * 0.68, sh.rCap * 0.62],
            [0, sh.rCap * 0.72]
        ], 10);
        const capMesh = makeMesh(`cave_shroom_cap_${i + 1}`, capGeo, matShroomCap);
        capMesh.position.set(sh.x + sh.leanX, sh.y + sh.h - 0.01 * S, sh.z + sh.leanZ);
        capMesh.rotation.set(sh.leanZ * 2.2, i * 0.9, -sh.leanX * 2.2);
        animGroup.add(stemMesh, capMesh);
    }

    // 6. Optional Mana Crystal Veins, Carved Rune Tablet & Explorer Iron Piton
    if (L.hasCrystalVein) {
        const crystalSpecs = [
            { x: 0.28 * S, y: L.baseTopY + L.heroH * 0.30, z: 0.20 * S, len: 0.44 * S, rB: 0.072 * S, rx: 0.42, ry: 0.4, rz: -0.48, tier: 1 },
            { x: 0.35 * S, y: L.baseTopY + L.heroH * 0.25, z: 0.14 * S, len: 0.30 * S, rB: 0.056 * S, rx: 0.26, ry: 0.9, rz: -0.68, tier: 1 },
            { x: 0.22 * S, y: L.baseTopY + L.heroH * 0.37, z: 0.18 * S, len: 0.26 * S, rB: 0.050 * S, rx: 0.54, ry: -0.2, rz: -0.24, tier: 1 },
            { x: -0.24 * S, y: L.baseTopY + L.heroH * 0.50, z: -0.18 * S, len: 0.38 * S, rB: 0.064 * S, rx: -0.44, ry: 0.6, rz: 0.46, tier: 1 },
            { x: -0.30 * S, y: L.baseTopY + L.heroH * 0.45, z: -0.12 * S, len: 0.25 * S, rB: 0.048 * S, rx: -0.22, ry: 1.2, rz: 0.66, tier: 1 },
            { x: 0.10 * S, y: L.baseTopY + L.heroH * 0.68, z: -0.16 * S, len: 0.28 * S, rB: 0.052 * S, rx: -0.52, ry: -0.4, rz: -0.28, tier: 1 },
            { x: -0.54 * S, y: L.baseTopY + L.heroH * 0.38, z: -0.26 * S, len: 0.34 * S, rB: 0.058 * S, rx: -0.36, ry: 0.8, rz: 0.52, tier: 3 },
            { x: 0.60 * S, y: L.baseTopY + L.heroH * 0.26, z: 0.04 * S, len: 0.30 * S, rB: 0.054 * S, rx: 0.22, ry: -0.5, rz: -0.58, tier: 3 }
        ];
        for (let i = 0; i < crystalSpecs.length; i++) {
            const cr = crystalSpecs[i];
            if (cr.tier > L.clusterTier) continue;
            const cMesh = markNamedPart(makeMesh(`crystal_shard_${i + 1}`, buildCrystalShardGeo(cr.len, cr.rB), matCrystal));
            cMesh.position.set(cr.x, cr.y, cr.z);
            cMesh.rotation.set(cr.rx, cr.ry, cr.rz);
            animGroup.add(cMesh);
        }

        // Carved Wayfinder Rune Tablet mounted proud on front-left lower rock face
        const runeSlab = markNamedPart(makeMesh('rune_stone_slab', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.42 * S, 0.12 * S, 0.025 * S, 2, 2.45)), matStoneCap));
        runeSlab.position.set(-0.24 * S, L.baseTopY + 0.26 * S, 0.36 * S);
        runeSlab.rotation.set(-0.14, -0.32, 0.04);
        animGroup.add(runeSlab);

        const runeDecalMat = makeCanvasDecal('mat_stal_rune_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stoneDark,
                primaryColor: glowHex,
                accentColor: pal.stoneCap
            });
        }, {
            width: 512, height: 512, roughness: 0.32, metalness: 0.12,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('rune_tablet_decal', runeSlab, runeDecalMat, [0.24 * S, 0.30 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });

        // Forged Iron Explorer Piton & Ring driven into right flank
        const pitonX = 0.28 * S;
        const pitonY = L.baseTopY + L.heroH * 0.56;
        const pitonZ = 0.04 * S;
        const pitonSpike = markNamedPart(makeMesh('explorer_piton_spike', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.045 * S, 0.055 * S, 0.012 * S, 2, 2.4)), matIron));
        pitonSpike.position.set(pitonX, pitonY, pitonZ);
        pitonSpike.rotation.set(0, -0.15, -0.18);
        animGroup.add(pitonSpike);

        const ringPts = [];
        const rRing = 0.058 * S;
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ringPts.push([pitonX + 0.08 * S + Math.cos(a) * rRing * 0.35, pitonY - 0.05 * S + Math.sin(a) * rRing, pitonZ + Math.cos(a) * rRing]);
        }
        const pitonRing = makeMesh('explorer_piton_ring', makeTaperedTube(ringPts, 0.012 * S, 14, 6, { closed: true }), matIron);
        animGroup.add(pitonRing);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.baseTopY, L.baseRadZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.heroTipX, L.heroTipY, L.heroTipZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    if (L.hasCrystalVein) {
        addSocket('crystal_vfx', animGroup, [L.crystalFocusX, L.crystalFocusY, L.crystalFocusZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    }

    addAutoCollider([baseMound, terraceLower], { name: 'col_stalagmite_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroSpire], { name: 'col_stalagmite_spire', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'terrain' });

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