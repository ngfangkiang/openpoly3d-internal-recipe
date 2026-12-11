// Asset: gnarled_oak_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Hero gnarled oak diorama with flared buttress roots, branching bark trunk, layered vinyl cloud-puff canopies, and night lantern glow.
// Rig: static_diorama (optional canopy_pivot sway) | Alignment: bottom-only | PBR: vinyl_chibi

export const meta = {
    id: 'gnarled_oak_tree',
    name: 'Gnarled Oak Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'seasonal_colorway', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'oak', 'gnarled', 'forest', 'nature', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_emerald', options: ['summer_emerald', 'autumn_amber', 'spring_blossom', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.2, step: 0.3 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'ancient'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Summer Gnarled Oak', values: { season: 'summer_emerald', accentColor: '', trunkHeight: 3.2, foliageSpread: 1.0, canopyTiers: 'lush', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Spring Sapling', values: { season: 'spring_blossom', accentColor: '', trunkHeight: 2.4, foliageSpread: 0.8, canopyTiers: 'sparse', nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Ancient Autumn Giant', values: { season: 'autumn_amber', accentColor: '', trunkHeight: 4.2, foliageSpread: 1.25, canopyTiers: 'ancient', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lantern Lit Hollow', values: { season: 'summer_emerald', accentColor: '#FF9E2C', trunkHeight: 3.5, foliageSpread: 1.05, canopyTiers: 'ancient', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Frostbound Wind Oak', values: { season: 'winter_frost', accentColor: '#00E5FF', trunkHeight: 2.7, foliageSpread: 1.15, canopyTiers: 'sparse', nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mossy_forest_boulder', 'woodland_mushroom_ring', 'wooden_trail_signpost', 'forest_stone_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_emerald', 'autumn_amber', 'spring_blossom', 'winter_frost'], 'summer_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.4, 4.2, 3.2);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = pick(options.canopyTiers, ['sparse', 'lush', 'ancient'], 'lush');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, canopyTiers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: season, season
    });

    const PALETTES = {
        summer_emerald: {
            bark: '#6A472C', barkDark: '#472E1B', leafMain: '#3D8438', leafHi: '#6BB84D',
            grass: '#56A846', soil: '#6B4F38', stone: '#78808A', moss: '#4C8B40',
            shroom: '#D96B43', glow: '#FF9E2C'
        },
        autumn_amber: {
            bark: '#5E3D26', barkDark: '#3E2718', leafMain: '#C95B2B', leafHi: '#E89B35',
            grass: '#8A8C3F', soil: '#634832', stone: '#7C7A74', moss: '#7E8238',
            shroom: '#D4A24C', glow: '#FF8A2B'
        },
        spring_blossom: {
            bark: '#725038', barkDark: '#4D3422', leafMain: '#E88DA4', leafHi: '#FBD0DC',
            grass: '#62B54E', soil: '#73563E', stone: '#838A92', moss: '#56A04A',
            shroom: '#E67A6B', glow: '#FFB85C'
        },
        winter_frost: {
            bark: '#5B534E', barkDark: '#3B3634', leafMain: '#B9D3E6', leafHi: '#EBF4FA',
            grass: '#DCE8F0', soil: '#5A5552', stone: '#7B8591', moss: '#7A969C',
            shroom: '#6BC4E8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isAncient = canopyTiers === 'ancient';
    const isSparse = canopyTiers === 'sparse';
    const branchCount = isAncient ? 6 : (isSparse ? 4 : 5);

    const L = strictLayout({
        S,
        trunkH: trunkHeight * S,
        rBase: (0.44 + (isAncient ? 0.08 : (isSparse ? -0.04 : 0))) * S,
        rPlinth: (1.72 + (isAncient ? 0.24 : (isSparse ? -0.14 : 0))) * S,
        plinthH: 0.26 * S,
        spread: foliageSpread,
        branchCount,
        canopyPivotY: (0.26 + trunkHeight * 0.72) * S
    });

    const matBark = makeMat('mat_oak_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.90, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matBarkDark = makeMat('mat_oak_hollow', 'wood_natural', {
        color: pal.barkDark, roughness: 0.92, metalness: 0.01, microKind: 'bark'
    });
    const matLeafMain = makeMat('mat_oak_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.72, metalness: 0.02, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.06
    });
    const matLeafHi = makeMat('mat_oak_leaf_hi', 'secondary_trim', {
        color: pal.leafHi, roughness: 0.64, metalness: 0.03, aoMode: 'warm', aoBottom: 0.68, aoTop: 1.08
    });
    const matGrass = makeMat('mat_oak_plinth_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02
    });
    const matSoil = makeMat('mat_oak_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01
    });
    const matStone = makeMat('mat_oak_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02
    });
    const matMoss = makeMat('mat_oak_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.84, metalness: 0.01
    });
    const matIron = makeMat('mat_oak_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matShroom = makeMat('mat_oak_shroom', 'organic_skin', {
        color: pal.shroom, roughness: 0.42, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matGlow = makeMat('mat_oak_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 19, baseColor: pal.moss, tipColor: pal.leafHi
    });
    const matFern = makeMat('mat_oak_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, roughness: 0.76, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oak_bark) matByName.mat_oak_bark.color.set(p.bark);
        if (matByName.mat_oak_hollow) matByName.mat_oak_hollow.color.set(p.barkDark);
        if (matByName.mat_oak_leaf_main) matByName.mat_oak_leaf_main.color.set(p.leafMain);
        if (matByName.mat_oak_leaf_hi) matByName.mat_oak_leaf_hi.color.set(p.leafHi);
        if (matByName.mat_oak_plinth_grass) matByName.mat_oak_plinth_grass.color.set(p.grass);
        if (matByName.mat_oak_soil) matByName.mat_oak_soil.color.set(p.soil);
        if (matByName.mat_oak_stone) matByName.mat_oak_stone.color.set(p.stone);
        if (matByName.mat_oak_moss) matByName.mat_oak_moss.color.set(p.moss);
        if (matByName.mat_oak_shroom) {
            matByName.mat_oak_shroom.color.set(p.shroom);
            setDayEmissive(matByName.mat_oak_shroom, '#000000', 0.0);
            setNightEmissive(matByName.mat_oak_shroom, g, 0.45);
        }
        if (matByName.mat_oak_lantern_glow) {
            matByName.mat_oak_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_oak_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_oak_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Diorama Earth Plinth
    const plinthSoilGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.94, 0], [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.97, L.plinthH * 0.85], [L.rPlinth * 0.88, L.plinthH * 0.94], [0, L.plinthH * 0.94]
    ], 20);
    const plinthSoil = markNamedPart(makeMesh('oak_plinth_soil', plinthSoilGeo, matSoil));
    animGroup.add(plinthSoil);

    const plinthTurfGeo = makeLatheProfile([
        [0, L.plinthH * 0.78], [L.rPlinth * 0.92, L.plinthH * 0.78],
        [L.rPlinth * 0.95, L.plinthH * 0.96], [L.rPlinth * 0.84, L.plinthH * 1.12],
        [L.rPlinth * 0.45, L.plinthH * 1.26], [0, L.plinthH * 1.32]
    ], 20);
    const plinthTurf = markNamedPart(makeMesh('oak_plinth_turf', plinthTurfGeo, matGrass));
    animGroup.add(plinthTurf);

    // 2. Gnarled Branching Trunk
    const tree = makeBranchingTree('oak_trunk_system', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rBase,
        rootFlare: 1.65,
        branchCount: L.branchCount,
        subBranches: 2,
        lean: 0.16,
        seed: 42
    });
    const trunkBaseY = L.plinthH * 0.86;
    tree.group.position.set(0, trunkBaseY, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // 3. Sculpted Gnarled Surface Buttress Roots (5 twisted claws gripping mound)
    const rootAngles = [0.22, 1.48, 2.75, 4.02, 5.26];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i] + (rand() - 0.5) * 0.16;
        const reach = Math.min(L.rPlinth * 0.78, L.rBase * (2.55 + (i % 2) * 0.35));
        const swirl = (i % 2 === 0 ? 1 : -1) * 0.24;
        const c0 = Math.cos(ang), s0 = Math.sin(ang);
        const c1 = Math.cos(ang + swirl * 0.5), s1 = Math.sin(ang + swirl * 0.5);
        const c2 = Math.cos(ang + swirl), s2 = Math.sin(ang + swirl);
        const pts = [
            [c0 * L.rBase * 0.45, trunkBaseY + 0.58 * S, s0 * L.rBase * 0.45],
            [c0 * L.rBase * 1.15, trunkBaseY + 0.32 * S, s0 * L.rBase * 1.15],
            [c1 * reach * 0.68, trunkBaseY + 0.16 * S, s1 * reach * 0.68],
            [c2 * reach, trunkBaseY - 0.05 * S, s2 * reach]
        ];
        const radii = [L.rBase * 0.36, L.rBase * 0.28, L.rBase * 0.18, L.rBase * 0.07];
        const rootMesh = makeMesh(`oak_gnarled_root_${i + 1}`, makeTaperedTube(pts, radii, 10, 7), matBark);
        animGroup.add(rootMesh);
    }

    // 4. Sculpted Tree Hollow / Knothole (Front-Right Hero Accent)
    const hollowY = trunkBaseY + L.trunkH * 0.36;
    const hollowR = L.rBase * 0.36;
    const knotRingPts = [];
    for (let k = 0; k <= 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        knotRingPts.push([Math.cos(a) * hollowR, Math.sin(a) * hollowR * 1.22, 0]);
    }
    const knotRim = markNamedPart(makeMesh('oak_knot_rim', makeTaperedTube(knotRingPts, 0.065 * S, 14, 7, { closed: true }), matBark));
    knotRim.position.set(L.rBase * 0.22, hollowY, L.rBase * 0.86);
    knotRim.rotation.set(-0.08, 0.24, 0.06);
    animGroup.add(knotRim);

    const knotCore = makeMesh('oak_knot_cavity', makeSmoothBlob(hollowR * 0.92, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.92, scaleY: 1.12, scaleZ: 0.45 }), matBarkDark);
    knotCore.position.set(L.rBase * 0.20, hollowY, L.rBase * 0.80);
    knotCore.rotation.copy(knotRim.rotation);
    animGroup.add(knotCore);

    // 5. Layered Vinyl Cloud-Puff Canopy mounted on zeroed canopy_pivot
    const canopyPivot = mountPivotAtLocal('canopy_pivot', animGroup, [0, L.canopyPivotY, 0], {
        role: 'foliage_sway', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] },
        idleMotion: { swayAmpDeg: 2.2, swayHz: 0.35 }
    });

    const tips = tree.branchTips && tree.branchTips.length > 0
        ? tree.branchTips
        : [
            { pos: [0, L.trunkH, 0], dir: [0, 1, 0], radius: L.rBase * 0.4 },
            { pos: [0.9 * S, L.trunkH * 0.86, 0.4 * S], dir: [0.7, 0.6, 0.3], radius: L.rBase * 0.3 },
            { pos: [-0.85 * S, L.trunkH * 0.84, -0.35 * S], dir: [-0.7, 0.6, -0.3], radius: L.rBase * 0.3 }
        ];

    const puffSpecs = [];
    for (let i = 0; i < tips.length; i++) {
        const tip = tips[i];
        const wx = tip.pos[0] * (0.90 + 0.14 * L.spread);
        const wy = trunkBaseY + tip.pos[1] - L.canopyPivotY;
        const wz = tip.pos[2] * (0.90 + 0.14 * L.spread);
        const rPuff = (0.68 + (i % 3) * 0.12) * L.spread * S;
        puffSpecs.push({
            pos: [wx, wy + rPuff * 0.18, wz],
            r: rPuff, sx: 1.24, sy: 0.78, sz: 1.18,
            hi: i % 2 === 1, seed: 100 + i * 17
        });
        if (!isSparse && i % 2 === 0) {
            puffSpecs.push({
                pos: [wx * 1.16, wy + rPuff * 0.46, wz * 1.12],
                r: rPuff * 0.72, sx: 1.18, sy: 0.74, sz: 1.12,
                hi: true, seed: 220 + i * 19
            });
        }
    }

    const crownCenterY = trunkBaseY + (tree.canopyCenter ? tree.canopyCenter[1] : L.trunkH * 0.96) - L.canopyPivotY;
    const crownCenterX = tree.canopyCenter ? tree.canopyCenter[0] : 0;
    const crownCenterZ = tree.canopyCenter ? tree.canopyCenter[2] : 0;
    const rCrown = (isAncient ? 1.12 : (isSparse ? 0.88 : 1.0)) * L.spread * S;
    puffSpecs.push({
        pos: [crownCenterX, crownCenterY + rCrown * 0.36, crownCenterZ],
        r: rCrown, sx: 1.32, sy: 0.76, sz: 1.24, hi: false, seed: 301
    });
    puffSpecs.push({
        pos: [crownCenterX + 0.24 * S, crownCenterY + rCrown * 0.76, crownCenterZ - 0.14 * S],
        r: rCrown * 0.76, sx: 1.22, sy: 0.74, sz: 1.18, hi: true, seed: 317
    });

    if (isAncient) {
        for (let k = 0; k < 3; k++) {
            const a = k * ((Math.PI * 2) / 3) + 0.55;
            const ringR = 1.05 * L.spread * S;
            puffSpecs.push({
                pos: [crownCenterX + Math.cos(a) * ringR, crownCenterY + 0.28 * S, crownCenterZ + Math.sin(a) * ringR],
                r: 0.72 * L.spread * S, sx: 1.26, sy: 0.74, sz: 1.2, hi: k % 2 === 0, seed: 410 + k * 23
            });
        }
    }

    let crownTopLocalY = crownCenterY + rCrown * 1.15;
    for (let i = 0; i < puffSpecs.length; i++) {
        const ps = puffSpecs[i];
        const geo = makeSmoothBlob(ps.r, {
            wSeg: 12, hSeg: 9, amp: 0.14, freq: 2.3,
            scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz, seed: ps.seed
        });
        const puff = makeMesh(`oak_canopy_puff_${i + 1}`, geo, ps.hi ? matLeafHi : matLeafMain);
        puff.position.set(ps.pos[0], ps.pos[1], ps.pos[2]);
        puff.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        if (i === 0) markNamedPart(puff);
        canopyPivot.add(puff);
        const topY = ps.pos[1] + ps.r * ps.sy;
        if (topY > crownTopLocalY) crownTopLocalY = topY;
    }

    // 6. Hanging Moss Vines (Ancient tier)
    if (isAncient) {
        const vineAnchors = [
            [0.88 * L.spread * S, crownCenterY - 0.10 * S, 0.52 * L.spread * S],
            [-0.92 * L.spread * S, crownCenterY - 0.06 * S, 0.36 * L.spread * S],
            [-0.38 * L.spread * S, crownCenterY - 0.08 * S, -0.88 * L.spread * S]
        ];
        for (let v = 0; v < vineAnchors.length; v++) {
            const va = vineAnchors[v];
            const vLen = (0.72 + (v % 2) * 0.24) * S;
            const vPts = [
                [va[0], va[1] + 0.12 * S, va[2]],
                [va[0] + 0.06 * S, va[1] - vLen * 0.45, va[2] + 0.04 * S],
                [va[0] - 0.03 * S, va[1] - vLen, va[2] - 0.03 * S]
            ];
            const vine = makeMesh(`oak_moss_vine_${v + 1}`, makeTaperedTube(vPts, [0.048 * S, 0.034 * S, 0.012 * S], 8, 6), matMoss);
            canopyPivot.add(vine);
        }
    }

    // 7. Hero Asymmetric Accent: Hanging Woodland Lantern on Lower Bough (lush & ancient)
    if (!isSparse) {
        const boughY = trunkBaseY + L.trunkH * 0.56;
        const boughPts = [
            [L.rBase * 0.35, boughY - 0.08 * S, 0.08 * S],
            [L.rBase * 1.45, boughY + 0.06 * S, 0.26 * S],
            [L.rBase * 2.25, boughY + 0.12 * S, 0.44 * S]
        ];
        const bough = markNamedPart(makeMesh('oak_lantern_bough', makeTaperedTube(boughPts, [0.13 * S, 0.095 * S, 0.055 * S], 10, 7), matBark));
        animGroup.add(bough);

        const hookX = L.rBase * 2.12, hookY = boughY + 0.10 * S, hookZ = 0.42 * S;
        const lanternY = hookY - 0.46 * S;
        makeStrutBetween('oak_lantern_chain', [hookX, hookY, hookZ], [hookX, lanternY + 0.14 * S, hookZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const capGeo = makeLatheProfile([
            [0, 0.16 * S], [0.06 * S, 0.14 * S], [0.17 * S, 0.04 * S], [0.19 * S, 0], [0, 0]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('oak_lantern_cap', capGeo, matIron));
        lanternCap.position.set(hookX, lanternY + 0.06 * S, hookZ);
        animGroup.add(lanternCap);

        const lanternCore = makeMesh('oak_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 2, 2.4), matGlow, false);
        lanternCore.position.set(hookX, lanternY - 0.06 * S, hookZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh('oak_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.07 * S, 0.22 * S, 0.02 * S, 1, 2.5)), matIron);
        lanternBase.position.set(hookX, lanternY - 0.20 * S, hookZ);
        animGroup.add(lanternBase);
    }

    // 8. Ground Storytelling: Mossy Boulders, Shelf Mushrooms, Toadstools, Understory Ferns & Trail Crest
    const boulderDefs = [
        { x: -0.78, z: 0.64, r: 0.30, sx: 1.25, sy: 0.82, sz: 1.05, seed: 501 },
        { x: 0.86, z: -0.52, r: 0.34, sx: 1.15, sy: 0.90, sz: 1.20, seed: 509 },
        { x: -0.52, z: -0.84, r: 0.24, sx: 1.20, sy: 0.78, sz: 1.10, seed: 517 }
    ];
    let heroBoulder = null;
    for (let b = 0; b < boulderDefs.length; b++) {
        const bd = boulderDefs[b];
        const maxDist = L.rPlinth * 0.72 - bd.r * S;
        const bx = clamp(bd.x * S, -maxDist, maxDist, bd.x * S);
        const bz = clamp(bd.z * S, -maxDist, maxDist, bd.z * S);
        const rawRock = makeSmoothBlob(bd.r * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: bd.sx, scaleY: bd.sy, scaleZ: bd.sz, seed: bd.seed });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
        const rock = makeMesh(`oak_mossy_boulder_${b + 1}`, rockGeo, matStone);
        rock.position.set(bx, L.plinthH + bd.r * bd.sy * 0.42 * S, bz);
        rock.rotation.set(0, b * 1.1, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
        if (b === 0) heroBoulder = markNamedPart(rock);

        const mossCap = makeMesh(`oak_boulder_moss_${b + 1}`, makeSmoothBlob(bd.r * 0.74 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: bd.sx * 0.95, scaleY: 0.34, scaleZ: bd.sz * 0.92, seed: bd.seed + 3 }), matMoss);
        mossCap.position.set(bx, L.plinthH + bd.r * bd.sy * 0.86 * S, bz);
        animGroup.add(mossCap);
    }

    // Carved Woodland Crest Medallion on Front-Left Boulder
    if (heroBoulder) {
        const crestMat = makeCanvasDecal('mat_oak_woodland_crest', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5A4028';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = w * 0.045;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#8FD668';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.18);
            ctx2d.quadraticCurveTo(w * 0.76, h * 0.38, w * 0.66, h * 0.62);
            ctx2d.quadraticCurveTo(w * 0.56, h * 0.74, w * 0.5, h * 0.78);
            ctx2d.quadraticCurveTo(w * 0.44, h * 0.74, w * 0.34, h * 0.62);
            ctx2d.quadraticCurveTo(w * 0.24, h * 0.38, w * 0.5, h * 0.18);
            ctx2d.fill();
            ctx2d.strokeStyle = '#E6C26B';
            ctx2d.lineWidth = w * 0.03;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.28);
            ctx2d.lineTo(w * 0.5, h * 0.84);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.12 });
        mountSurfaceDecal('oak_boulder_crest_decal', heroBoulder, crestMat, [0.24 * S, 0.24 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // Back-Left Trunk Bracket Shelf Mushrooms (Back-3/4 visual richness)
    for (let m = 0; m < 3; m++) {
        const my = trunkBaseY + (0.68 + m * 0.30) * S;
        const mAng = -2.35 + m * 0.24;
        const shelf = makeMesh(`oak_shelf_mushroom_${m + 1}`, makeSmoothBlob((0.15 - m * 0.02) * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.32, scaleZ: 1.15, seed: 601 + m * 7 }), matShroom);
        shelf.position.set(Math.cos(mAng) * L.rBase * 0.94, my, Math.sin(mAng) * L.rBase * 0.94);
        shelf.rotation.y = -mAng;
        animGroup.add(shelf);
    }

    // Front Woodland Toadstool Cluster (Subtle Night Glow)
    const stemGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.14 * S], [0, 0.14 * S]], 8);
    const shroomSpots = [[0.56 * S, 0.72 * S, 1.0], [0.72 * S, 0.58 * S, 0.76], [0.46 * S, 0.84 * S, 0.65]];
    for (let s = 0; s < shroomSpots.length; s++) {
        const [sx, sz, sc] = shroomSpots[s];
        const stem = makeMesh(`oak_toadstool_stem_${s + 1}`, stemGeo, matSoil);
        stem.position.set(sx, L.plinthH * 1.02, sz);
        stem.scale.setScalar(sc);
        const cap = makeMesh(`oak_toadstool_cap_${s + 1}`, makeSmoothBlob(0.095 * sc * S, { wSeg: 9, hSeg: 6, amp: 0.06, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.15, seed: 701 + s * 11 }), matShroom);
        cap.position.set(sx, L.plinthH * 1.02 + 0.13 * sc * S, sz);
        animGroup.add(stem, cap);
    }
    stemGeo.dispose();

    // Grounded Understory Fern Clumps (Clamped inside Plinth)
    const fernSpots = [
        [-0.98 * S, 0.12 * S, 0.52 * S],
        [0.95 * S, 0.24 * S, 0.46 * S],
        [0.14 * S, -0.96 * S, 0.54 * S]
    ];
    for (let f = 0; f < fernSpots.length; f++) {
        const [fx, fz, fh] = fernSpots[f];
        const clump = makeGroundFoliageClump(`oak_understory_fern_${f + 1}`, matFern, {
            blades: 6, width: 0.42 * S, height: fh, tiltDeg: 34, shadow: true
        });
        clump.position.set(fx, L.plinthH * 0.96, fz);
        clump.rotation.y = f * 1.35;
        animGroup.add(clump);
    }

    // 9. Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 1.12, L.rPlinth * 0.66], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', canopyPivot, [0, crownTopLocalY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [-L.rBase * 1.25, trunkBaseY + L.trunkH * 0.62, L.rBase * 0.45], [0, 0.35, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_oak_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.55, 0],
        halfExtents: [L.rPlinth * 0.92, L.plinthH * 0.55, L.rPlinth * 0.92],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_oak_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, trunkBaseY + L.trunkH * 0.48, 0],
        radius: L.rBase * 1.15, height: L.trunkH * 0.92, axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_oak_canopy', type: 'sphere', parentNode: canopyPivot,
        center: [crownCenterX, crownCenterY + 0.35 * S, crownCenterZ],
        radius: 1.55 * L.spread * S,
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}