// Asset: ancient_radiant_tree | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (hero_tree_foliage) | Rig: static_diorama

export const meta = {
    id: 'ancient_radiant_tree',
    name: 'Ancient Radiant Tree',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_hero_tree', 'bioluminescent_canopy', 'equippable_sockets'],
    sceneTags: ['tree', 'ancient', 'radiant', 'fantasy', 'elven', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'celestial_gold', options: ['celestial_gold', 'emerald_dawn', 'twilight_blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.6, step: 0.2 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasShrineLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Celestial Gold Tree',
            values: { season: 'celestial_gold', accentColor: '', trunkHeight: 3.6, canopyTiers: 4, hasShrineLanterns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Sapling Grove',
            values: { season: 'emerald_dawn', accentColor: '', trunkHeight: 2.8, canopyTiers: 3, hasShrineLanterns: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Worldtree',
            values: { season: 'celestial_gold', accentColor: '', trunkHeight: 4.6, canopyTiers: 5, hasShrineLanterns: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Astral Tree',
            values: { season: 'twilight_blossom', accentColor: '#00E5FF', trunkHeight: 3.8, canopyTiers: 4, hasShrineLanterns: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Wildwood Sentinel',
            values: { season: 'emerald_dawn', accentColor: '#FF9E2C', trunkHeight: 4.2, canopyTiers: 3, hasShrineLanterns: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_moon_fountain', 'bioluminescent_crystal_cluster', 'elven_waystone_arch', 'glowing_forest_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['celestial_gold', 'emerald_dawn', 'twilight_blossom'], 'celestial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.8, 4.6, 3.6);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasShrineLanterns = options.hasShrineLanterns !== undefined ? Boolean(options.hasShrineLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasShrineLanterns, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        colorway: season, season
    });

    const PALETTES = {
        celestial_gold: {
            bark: '#D8CFC2', stone: '#868E9B', moss: '#4E9A54',
            canopyMain: '#E8B342', canopyHi: '#FFF0A8', brass: '#D9A84E',
            glow: '#FFBF3C', fernBase: '#3A7D44', fernTip: '#8BD972'
        },
        emerald_dawn: {
            bark: '#9C7B5C', stone: '#7C8591', moss: '#47944A',
            canopyMain: '#3EA35B', canopyHi: '#9EE87E', brass: '#D4A24C',
            glow: '#52FFB8', fernBase: '#2E6F40', fernTip: '#7BE082'
        },
        twilight_blossom: {
            bark: '#B8B0C4', stone: '#6E748A', moss: '#3B7B6B',
            canopyMain: '#B964A8', canopyHi: '#F7B8E8', brass: '#C9B47E',
            glow: '#00E5FF', fernBase: '#2C5E68', fernTip: '#64DFDF'
        }
    };
    const pal = PALETTES[season] || PALETTES.celestial_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.52 * S,
        plinthH: 0.26 * S,
        moundH: 0.22 * S,
        trunkH: trunkHeight * S,
        rTrunk: 0.34 * S,
        rCanopyBase: 1.12 * S,
        canopyTiers,
        hasShrineLanterns: hasShrineLanterns ? 1 : 0,
        heartY: (0.26 + 0.16 + trunkHeight * 0.42) * S,
        crownTopY: (0.26 + 0.16 + trunkHeight + 1.45) * S
    });

    const matBark = makeMat('mat_tree_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark',
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.56, aoTop: 1.04
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.60, aoTop: 1.02
    });
    const matMoss = makeMat('mat_moss_turf', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.62, aoTop: 1.04
    });
    const matCanopyMain = makeMat('mat_canopy_main', 'primary_surface', {
        color: pal.canopyMain, roughness: 0.50, metalness: 0.04,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.58, aoTop: 1.08
    });
    const matCanopyHi = makeMat('mat_canopy_highlight', 'secondary_trim', {
        color: pal.canopyHi, roughness: 0.44, metalness: 0.06,
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0.66, aoTop: 1.10
    });
    const matBrass = makeMat('mat_elven_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_crystal_glass', 'glass_clear', {
        color: '#D4F4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matRadiant = makeMat('mat_radiant_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matRadiant, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.18] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 128, seed: 19, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_understory_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        roughness: 0.78, metalness: 0.02, side: THREE.DoubleSide,
        aoBottom: 0.48, aoTop: 1.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.celestial_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_moss_turf) matByName.mat_moss_turf.color.set(p.moss);
        if (matByName.mat_canopy_main) matByName.mat_canopy_main.color.set(p.canopyMain);
        if (matByName.mat_canopy_highlight) matByName.mat_canopy_highlight.color.set(p.canopyHi);
        if (matByName.mat_elven_brass) matByName.mat_elven_brass.color.set(p.brass);
        if (matByName.mat_radiant_core) {
            matByName.mat_radiant_core.color.set(g);
            setDayEmissive(matByName.mat_radiant_core, g, 0.36);
            setNightEmissive(matByName.mat_radiant_core, g, 1.55);
        }
    });

    // 1. Stepped Elven Diorama Plinth & Domed Moss Mound
    const plinthPts = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.48],
        [L.rPlinth * 0.94, L.plinthH * 0.62],
        [L.rPlinth * 0.94, L.plinthH * 0.92],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('elven_stone_plinth', makeLatheProfile(plinthPts, lodSeg(16, 12)), matStone));
    animGroup.add(plinthMesh);

    const brassTrimPts = [
        [0, L.plinthH * 0.44],
        [L.rPlinth * 1.015, L.plinthH * 0.44],
        [L.rPlinth * 1.015, L.plinthH * 0.56],
        [L.rPlinth * 0.955, L.plinthH * 0.62],
        [0, L.plinthH * 0.62]
    ];
    const plinthBrass = makeMesh('plinth_brass_collar', makeLatheProfile(brassTrimPts, lodSeg(16, 12)), matBrass);
    animGroup.add(plinthBrass);

    const moundPts = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.84, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.82, L.plinthH + L.moundH * 0.35],
        [L.rPlinth * 0.58, L.plinthH + L.moundH * 0.82],
        [L.rPlinth * 0.25, L.plinthH + L.moundH],
        [0, L.plinthH + L.moundH]
    ];
    const mossMound = markNamedPart(makeMesh('moss_earth_mound', makeLatheProfile(moundPts, lodSeg(16, 12)), matMoss));
    animGroup.add(mossMound);

    const moundTopY = L.plinthH + L.moundH * 0.78;

    // 2. Branching Bark Trunk & Sculpted Buttress Roots
    const tree = makeBranchingTree('ancient_tree_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.05,
        seed: 42
    });
    tree.group.position.set(0, moundTopY - 0.08 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.42;
        const cosA = Math.cos(ang), sinA = Math.sin(ang);
        const rootPts = [
            [cosA * L.rTrunk * 0.62, moundTopY + 0.52 * S, sinA * L.rTrunk * 0.62],
            [cosA * L.rTrunk * 1.38, moundTopY + 0.16 * S, sinA * L.rTrunk * 1.38],
            [cosA * (L.rPlinth * 0.64), L.plinthH + 0.02 * S, sinA * (L.rPlinth * 0.64)]
        ];
        const rootGeo = makeTaperedTube(rootPts, [L.rTrunk * 0.42, L.rTrunk * 0.26, L.rTrunk * 0.12], lodSeg(10, 8), lodSeg(8, 6));
        const rootMesh = makeMesh(`root_buttress_${i + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    // Spiral Elven Brass Filigree Band hugging lower-mid trunk
    const bandY0 = moundTopY + L.trunkH * 0.14;
    const bandY1 = moundTopY + L.trunkH * 0.56;
    const bandGeo = wrapRibbonOnSurface(
        (y, t) => L.rTrunk * (1.06 - 0.34 * t) + 0.014 * S,
        bandY0, bandY1,
        { turns: 1.35, samples: 28, thickness: 0.024 * S, width: 0.058 * S, embed: 0.008 * S, startDeg: 35, profile: 'strap' }
    );
    const trunkBand = markNamedPart(makeMesh('elven_trunk_filigree_band', bandGeo, matBrass));
    animGroup.add(trunkBand);

    // 3. Radiant Heart Alcove & Pulsing Beacon Core Pivot (Front +Z)
    const heartZ = L.rTrunk * 0.86;
    const heartBezel = markNamedPart(makeMesh(
        'heart_alcove_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.52 * S, 0.18 * S, 0.05 * S, 2, 2.4)),
        matBrass
    ));
    heartBezel.position.set(0, L.heartY, heartZ);
    animGroup.add(heartBezel);

    const beaconPivot = mountPivotAtLocal('beacon_core', animGroup, [0, L.heartY, heartZ + 0.06 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.65 }
    });
    const heartGemGeo = makeFaceted(makeSmoothBlob(0.13 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.82, scaleY: 1.55, scaleZ: 0.72, seed: 7 }));
    const heartGem = markNamedPart(makeMesh('radiant_heart_crystal', heartGemGeo, matRadiant, false));
    beaconPivot.add(heartGem);

    // 4. Layered Vinyl Chibi Cloud-Puff Canopy (3..5 Tiers under canopy_pivot)
    const canopyWorldY = moundTopY - 0.08 * S + tree.canopyCenter[1];
    const canopyPivot = mountPivotAtLocal('canopy_pivot', animGroup, [tree.canopyCenter[0], canopyWorldY, tree.canopyCenter[2]], {
        role: 'foliage_sway',
        kind: 'rigid_pivot',
        axes: ['x', 'z'],
        limitsDeg: { x: [-6, 6], z: [-6, 6] },
        idleMotion: { swayAmpDeg: 2.2, swayHz: 0.35 }
    });

    const tierConfigs = [
        { pos: [0, 0.12 * S, 0], r: L.rCanopyBase * 0.96, sx: 1.24, sy: 0.68, sz: 1.18, hi: false },
        { pos: [0.68 * S, -0.08 * S, 0.42 * S], r: L.rCanopyBase * 0.74, sx: 1.18, sy: 0.66, sz: 1.12, hi: false },
        { pos: [-0.66 * S, 0.04 * S, -0.36 * S], r: L.rCanopyBase * 0.78, sx: 1.20, sy: 0.68, sz: 1.14, hi: true },
        { pos: [-0.36 * S, 0.48 * S, 0.54 * S], r: L.rCanopyBase * 0.66, sx: 1.16, sy: 0.64, sz: 1.10, hi: true },
        { pos: [0.46 * S, 0.52 * S, -0.48 * S], r: L.rCanopyBase * 0.64, sx: 1.15, sy: 0.65, sz: 1.12, hi: false }
    ];

    const blossomGeo = makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 31 }));
    for (let t = 0; t < L.canopyTiers; t++) {
        const cfg = tierConfigs[t];
        const puffGeo = makeSmoothBlob(cfg.r, {
            wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
            amp: 0.13, freq: 2.2,
            scaleX: cfg.sx, scaleY: cfg.sy, scaleZ: cfg.sz,
            seed: 101 + t * 17
        });
        const puff = markNamedPart(makeMesh(`canopy_cloud_tier_${t + 1}`, puffGeo, cfg.hi ? matCanopyHi : matCanopyMain));
        puff.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        puff.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        canopyPivot.add(puff);

        // Radiant blossom buds nestled into the outer cloud rim
        const budAng = t * 1.45 + 0.3;
        const bud = makeMesh(`radiant_blossom_${t + 1}`, blossomGeo, matRadiant, false);
        bud.position.set(
            cfg.pos[0] + Math.cos(budAng) * cfg.r * 0.88,
            cfg.pos[1] - cfg.r * 0.24,
            cfg.pos[2] + Math.sin(budAng) * cfg.r * 0.88
        );
        canopyPivot.add(bud);
    }

    // Crown apex sunlit puff
    const apexGeo = makeSmoothBlob(L.rCanopyBase * 0.62, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
        amp: 0.11, freq: 2.4, scaleX: 1.18, scaleY: 0.64, scaleZ: 1.15, seed: 211
    });
    const apexPuff = markNamedPart(makeMesh('canopy_crown_apex', apexGeo, matCanopyHi));
    apexPuff.position.set(0.06 * S, 0.78 * S, -0.04 * S);
    canopyPivot.add(apexPuff);
    blossomGeo.dispose();

    // 5. Chiseled Diorama Rocks & Understory Ferns (Strictly inside plinth footprint)
    const rockSpecs = [
        { pos: [-0.88 * S, L.plinthH + 0.08 * S, 0.52 * S], r: 0.22 * S, sx: 1.25, sy: 0.74, sz: 1.05, seed: 11 },
        { pos: [0.58 * S, L.plinthH + 0.07 * S, -0.82 * S], r: 0.24 * S, sx: 1.18, sy: 0.78, sz: 1.12, seed: 23 },
        { pos: [-0.26 * S, L.plinthH + 0.06 * S, -0.96 * S], r: 0.17 * S, sx: 1.12, sy: 0.70, sz: 0.96, seed: 37 }
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const rk = rockSpecs[i];
        const rGeo = makeFaceted(makeSmoothBlob(rk.r, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed }));
        const rock = makeMesh(`plinth_boulder_${i + 1}`, rGeo, matStone);
        rock.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    }

    const fernCoords = [
        [0.44 * S, L.plinthH + 0.05 * S, 0.74 * S],
        [-0.56 * S, L.plinthH + 0.05 * S, 0.68 * S],
        [0.78 * S, L.plinthH + 0.05 * S, -0.34 * S],
        [-0.78 * S, L.plinthH + 0.05 * S, -0.22 * S]
    ];
    for (let i = 0; i < fernCoords.length; i++) {
        const fc = fernCoords[i];
        const fern = makeGroundFoliageClump(`understory_fern_${i + 1}`, matFern, {
            blades: 6, width: 0.34 * S, height: 0.38 * S, tiltDeg: 34, shadow: false
        });
        fern.position.set(fc[0], fc[1], fc[2]);
        fern.rotation.y = i * 1.15;
        animGroup.add(fern);
    }

    // 6. Hero Asymmetric Accents: Elven Rune Stele, Hanging Crystal Lantern & Root Crystals
    if (hasShrineLanterns) {
        // Front-left Elven Rune Stele with 512px Elven Filigree Medallion
        const steleX = 0.78 * S, steleZ = 0.56 * S;
        const steleH = 0.92 * S;
        const steleMesh = markNamedPart(makeMesh(
            'elven_rune_stele',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, steleH, 0.20 * S, 0.04 * S, 2, 2.4, 0.82)),
            matStone
        ));
        steleMesh.position.set(steleX, L.plinthH + steleH * 0.48, steleZ);
        steleMesh.rotation.y = -0.35;
        animGroup.add(steleMesh);

        const steleCap = makeMesh('elven_stele_cap', makeRoundedBox(0.34 * S, 0.08 * S, 0.18 * S, 0.02 * S, 2, 2.4), matBrass);
        steleCap.position.set(steleX, L.plinthH + steleH * 0.96, steleZ);
        steleCap.rotation.y = -0.35;
        animGroup.add(steleCap);

        const elvenDecalMat = makeCanvasDecal('mat_elven_stele_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stone, primaryColor: pal.brass, accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
        mountSurfaceDecal('stele_filigree_medallion', steleMesh, elvenDecalMat, [0.24 * S, 0.24 * S], {
            face: '+z', shape: 'circle', offsetUV: [0, 0.06 * S], surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Asymmetric Hanging Crystal Lantern on Lower-Right Bough
        const boughStart = [-L.rTrunk * 0.65, moundTopY + L.trunkH * 0.58, 0.12 * S];
        const boughTip = [-1.06 * S, moundTopY + L.trunkH * 0.66, 0.34 * S];
        const boughGeo = makeTaperedTube(
            [boughStart, [-0.62 * S, moundTopY + L.trunkH * 0.68, 0.26 * S], boughTip],
            [0.10 * S, 0.068 * S, 0.042 * S],
            10, 8
        );
        const lanternBough = markNamedPart(makeMesh('lantern_support_bough', boughGeo, matBark));
        animGroup.add(lanternBough);

        const lanternTopY = boughTip[1] - 0.34 * S;
        makeStrutBetween('lantern_brass_chain', boughTip, [boughTip[0], lanternTopY, boughTip[2]], 0.014 * S, matBrass, {
            parent: animGroup, embed: 0.02 * S
        });

        const capPts = [[0, 0], [0.16 * S, 0], [0.12 * S, 0.07 * S], [0.04 * S, 0.12 * S], [0, 0.12 * S]];
        const lanternCap = markNamedPart(makeMesh('hanging_lantern_cap', makeLatheProfile(capPts, 8), matBrass));
        lanternCap.position.set(boughTip[0], lanternTopY - 0.08 * S, boughTip[2]);
        animGroup.add(lanternCap);

        const shadePts = [[0, 0], [0.09 * S, 0], [0.13 * S, 0.12 * S], [0.11 * S, 0.26 * S], [0, 0.26 * S]];
        const lanternGlass = makeMesh('hanging_lantern_glass', makeLatheProfile(shadePts, 8), matGlass, false);
        lanternGlass.position.set(boughTip[0], lanternTopY - 0.34 * S, boughTip[2]);
        animGroup.add(lanternGlass);

        const lanternCore = makeMesh('hanging_lantern_wisp', makeFaceted(makeSmoothBlob(0.065 * S, { wSeg: 6, hSeg: 5, scaleY: 1.3 })), matRadiant, false);
        lanternCore.position.set(boughTip[0], lanternTopY - 0.21 * S, boughTip[2]);
        animGroup.add(lanternCore);

        const basePts = [[0, 0], [0.05 * S, 0.03 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]];
        const lanternBase = makeMesh('hanging_lantern_finial', makeLatheProfile(basePts, 8), matBrass);
        lanternBase.position.set(boughTip[0], lanternTopY - 0.41 * S, boughTip[2]);
        animGroup.add(lanternBase);

        // Back-Right Bioluminescent Root Crystal Cluster (360-degree back_34 polish)
        const shardPts = [[0, 0], [0.095 * S, 0.02 * S], [0.082 * S, 0.34 * S], [0, 0.48 * S]];
        const shardGeo = makeFaceted(makeLatheProfile(shardPts, 6));
        const clusterData = [
            { pos: [-0.66 * S, L.plinthH + 0.02 * S, -0.58 * S], rot: [0.14, 0.4, 0.18], sc: 1.0 },
            { pos: [-0.54 * S, L.plinthH + 0.02 * S, -0.68 * S], rot: [-0.18, 1.2, -0.14], sc: 0.72 },
            { pos: [-0.76 * S, L.plinthH + 0.02 * S, -0.48 * S], rot: [0.22, -0.6, 0.26], sc: 0.62 }
        ];
        for (let i = 0; i < clusterData.length; i++) {
            const c = clusterData[i];
            const shard = makeMesh(`root_crystal_shard_${i + 1}`, shardGeo, matRadiant, false);
            shard.position.set(c.pos[0], c.pos[1], c.pos[2]);
            shard.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
            shard.scale.setScalar(c.sc);
            animGroup.add(shard);
        }
        shardGeo.dispose();

        // Floating Radiant Motes (explicitly marked allowFloat VFX)
        const moteGeo = makeFaceted(makeSmoothBlob(0.055 * S, { wSeg: 6, hSeg: 4, scaleY: 1.45 }));
        const motePositions = [
            [1.15 * S, moundTopY + L.trunkH * 0.72, 0.62 * S],
            [-1.18 * S, moundTopY + L.trunkH * 0.84, -0.45 * S],
            [0.35 * S, moundTopY + L.trunkH * 0.56, -1.08 * S]
        ];
        for (let i = 0; i < motePositions.length; i++) {
            const mp = motePositions[i];
            const mote = makeMesh(`radiant_mote_vfx_${i + 1}`, moteGeo, matRadiant, false);
            mote.position.set(mp[0], mp[1], mp[2]);
            mote.userData.allowFloat = true;
            animGroup.add(mote);
        }
        moteGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.86], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', beaconPivot, [0, 0, 0.14 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_plinth_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.rPlinth, L.plinthH * 0.5, L.rPlinth],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_tree_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, moundTopY + L.trunkH * 0.45, 0],
        radius: L.rTrunk * 1.15,
        height: L.trunkH * 0.9,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_tree_canopy',
        type: 'sphere',
        parentNode: canopyPivot,
        center: [0, 0.22 * S, 0],
        radius: L.rCanopyBase * 1.38,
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