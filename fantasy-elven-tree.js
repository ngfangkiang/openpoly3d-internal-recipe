// Asset: fantasy_elven_tree | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fantasy_elven_tree',
    name: 'Fantasy Elven Tree',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['tree', 'elven', 'fantasy', 'nature', 'magic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'silver_spring', options: ['silver_spring', 'golden_autumn', 'starlight_blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasShrineAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silverleaf Sanctum', values: { season: 'silver_spring', accentColor: '', trunkHeight: 3.4, canopyTiers: 4, hasShrineAndLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Grove Sapling', values: { season: 'silver_spring', accentColor: '', trunkHeight: 2.6, canopyTiers: 3, hasShrineAndLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Golden Sovereign', values: { season: 'golden_autumn', accentColor: '', trunkHeight: 4.4, canopyTiers: 5, hasShrineAndLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Moonbeam Tree', values: { season: 'starlight_blossom', accentColor: '#00E5FF', trunkHeight: 3.7, canopyTiers: 4, hasShrineAndLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Canopy Ancient', values: { season: 'golden_autumn', accentColor: '#FF9E2C', trunkHeight: 3.1, canopyTiers: 5, hasShrineAndLanterns: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_moonstone_shrine', 'elven_lantern_archway', 'elven_leaf_bridge', 'elven_crystal_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeBranchingTree,
        makeGroundFoliageClump, makeFoliageAlphaTexture, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['silver_spring', 'golden_autumn', 'starlight_blossom'], 'silver_spring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.6, 4.4, 3.4);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasShrineAndLanterns = options.hasShrineAndLanterns !== undefined ? Boolean(options.hasShrineAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasShrineAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        silver_spring: { bark: '#CFC6B8', leafMain: '#47A678', leafAccent: '#9BE5B8', moss: '#4E8F48', stone: '#DCE0E6', gold: '#D8A84E', glow: '#00E5FF' },
        golden_autumn: { bark: '#C2AE96', leafMain: '#DE9232', leafAccent: '#F8CE6A', moss: '#73853C', stone: '#E0D9CE', gold: '#D49A3A', glow: '#FF9E2C' },
        starlight_blossom: { bark: '#B9BED4', leafMain: '#6E5EC2', leafAccent: '#CBA2FF', moss: '#3B6F7A', stone: '#D2D8E8', gold: '#E0C070', glow: '#FF3B6B' }
    };
    const pal = PALETTES[season] || PALETTES.silver_spring;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        canopyTiers,
        hasShrineAndLanterns,
        rPlinth: 1.95 * S,
        plinthH: 0.24 * S,
        moundH: 0.30 * S,
        trunkH: trunkHeight * S,
        rTrunk: (0.34 + (trunkHeight - 2.6) * 0.04) * S,
        rCanopyBase: (1.02 + canopyTiers * 0.06) * S,
        rLantern: 0.16 * S,
        rCrystal: 0.13 * S
    });

    const matBark = makeMat('mat_elven_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matLeafMain = makeMat('mat_elven_foliage_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.50, metalness: 0.02, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matLeafAccent = makeMat('mat_elven_foliage_accent', 'secondary_trim', {
        color: pal.leafAccent, roughness: 0.44, metalness: 0.04, aoMode: 'warm', aoBottom: 0.70, aoTop: 1.06
    });
    const matMoss = makeMat('mat_elven_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.88, metalness: 0.02, aoMode: 'warm', aoBottom: 0.56
    });
    const matStone = makeMat('mat_elven_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matGold = makeMat('mat_elven_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCrystal = makeMat('mat_elven_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_elven_glass', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matFern = makeMat('mat_elven_fern', 'primary_surface', {
        color: pal.leafMain, roughness: 0.68, metalness: 0.02,
        map: makeFoliageAlphaTexture('fern_frond', { size: 256, seed, baseColor: pal.moss, tipColor: pal.leafAccent }),
        alphaTest: 0.35, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerMaterialEffect(matCrystal, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.silver_spring;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_bark) matByName.mat_elven_bark.color.set(p.bark);
        if (matByName.mat_elven_foliage_main) matByName.mat_elven_foliage_main.color.set(p.leafMain);
        if (matByName.mat_elven_foliage_accent) matByName.mat_elven_foliage_accent.color.set(p.leafAccent);
        if (matByName.mat_elven_moss) matByName.mat_elven_moss.color.set(p.moss);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_gold) matByName.mat_elven_gold.color.set(p.gold);
        if (matByName.mat_elven_fern) matByName.mat_elven_fern.color.set(p.leafMain);
        if (matByName.mat_elven_crystal) {
            matByName.mat_elven_crystal.color.set(g);
            setDayEmissive(matByName.mat_elven_crystal, g, 0.26);
            setNightEmissive(matByName.mat_elven_crystal, g, 1.55);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.42],
        [L.rPlinth * 0.94, L.plinthH * 0.62],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 18, null, 35);
    const plinthMesh = markNamedPart(makeMesh('elven_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const rimGeo = makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rPlinth * 0.89, L.plinthH - 0.015 * S],
        [L.rPlinth * 0.91, L.plinthH + 0.03 * S],
        [L.rPlinth * 0.86, L.plinthH + 0.045 * S],
        [0, L.plinthH + 0.045 * S]
    ], 18, null, 35);
    const rimMesh = makeMesh('elven_plinth_gold_trim', rimGeo, matGold);
    animGroup.add(rimMesh);

    const moundGeo = makeSmoothBlob(L.rPlinth * 0.84, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2,
        scaleX: 1.0, scaleY: (L.moundH / (L.rPlinth * 0.84)) * 1.15, scaleZ: 1.0, seed: seed + 11
    });
    const moundMesh = markNamedPart(makeMesh('elven_moss_mound', moundGeo, matMoss));
    moundMesh.position.set(0, L.plinthH + L.moundH * 0.34, 0);
    animGroup.add(moundMesh);

    const trunkBaseY = L.plinthH + L.moundH * 0.52;
    const tree = makeBranchingTree('elven_silver_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.12,
        seed: seed + 23
    });
    tree.group.position.set(0, trunkBaseY - 0.06 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.38;
        const reach = L.rTrunk * 2.55;
        const pts = [
            [Math.cos(ang) * L.rTrunk * 0.55, trunkBaseY + 0.62 * S, Math.sin(ang) * L.rTrunk * 0.55],
            [Math.cos(ang + 0.14) * L.rTrunk * 1.45, trunkBaseY + 0.24 * S, Math.sin(ang + 0.14) * L.rTrunk * 1.45],
            [Math.cos(ang + 0.22) * reach, L.plinthH + 0.05 * S, Math.sin(ang + 0.22) * reach]
        ];
        const rootGeo = makeTaperedTube(pts, [L.rTrunk * 0.38, L.rTrunk * 0.26, L.rTrunk * 0.12], 8, 7, { capEnds: true });
        const rootMesh = makeMesh(`elven_root_buttress_${i + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    const vineGeo = wrapRibbonOnSurface(
        (y, t) => L.rTrunk * (1.26 - 0.42 * t),
        trunkBaseY + 0.22 * S,
        trunkBaseY + L.trunkH * 0.64,
        { turns: 1.65, samples: 34, thickness: 0.032 * S, width: 0.065 * S, embed: 0.010 * S, startDeg: 25, profile: 'strap' }
    );
    const vineMesh = markNamedPart(makeMesh('elven_gold_vine_wrap', vineGeo, matGold));
    animGroup.add(vineMesh);

    const canopyOriginY = trunkBaseY - 0.06 * S;
    const canopyCenterWorld = [
        tree.canopyCenter[0],
        canopyOriginY + tree.canopyCenter[1],
        tree.canopyCenter[2]
    ];

    const crownMainGeo = makeSmoothBlob(L.rCanopyBase * 0.86, {
        wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.3,
        scaleX: 1.24, scaleY: 0.72, scaleZ: 1.18, seed: seed + 41
    });
    const crownMain = markNamedPart(makeMesh('elven_canopy_crown_main', crownMainGeo, matLeafMain));
    crownMain.position.set(canopyCenterWorld[0], canopyCenterWorld[1] + 0.22 * S, canopyCenterWorld[2]);
    animGroup.add(crownMain);

    const tipCount = Math.min(tree.branchTips.length, L.canopyTiers + 2);
    for (let i = 0; i < tipCount; i++) {
        const tip = tree.branchTips[i];
        const isAccent = i % 2 === 1;
        const rPuff = L.rCanopyBase * (isAccent ? 0.56 : 0.68) * (0.92 + rand() * 0.16);
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.4,
            scaleX: 1.26, scaleY: 0.70, scaleZ: 1.16, seed: seed + 60 + i * 7
        });
        const puff = makeMesh(`elven_canopy_puff_${i + 1}`, puffGeo, isAccent ? matLeafAccent : matLeafMain);
        puff.position.set(tip.pos[0], canopyOriginY + tip.pos[1] + 0.08 * S, tip.pos[2]);
        puff.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(puff);
    }

    let canopyTopY = canopyCenterWorld[1] + L.rCanopyBase * 0.78;
    for (let t = 0; t < L.canopyTiers; t++) {
        const tierFrac = (t + 1) / (L.canopyTiers + 1);
        const tierR = L.rCanopyBase * (0.76 - tierFrac * 0.28);
        const tierY = canopyCenterWorld[1] + (t - 0.4) * 0.34 * S;
        const ang = t * 2.15 + 0.5;
        const radialOffset = (0.48 - tierFrac * 0.32) * S;
        const tierGeo = makeSmoothBlob(tierR, {
            wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.5,
            scaleX: 1.22, scaleY: 0.68, scaleZ: 1.18, seed: seed + 110 + t * 13
        });
        const tierMat = t % 2 === 0 ? matLeafAccent : matLeafMain;
        const tierMesh = markNamedPart(makeMesh(`elven_canopy_tier_${t + 1}`, tierGeo, tierMat));
        tierMesh.position.set(
            canopyCenterWorld[0] + Math.cos(ang) * radialOffset,
            tierY,
            canopyCenterWorld[2] + Math.sin(ang) * radialOffset
        );
        animGroup.add(tierMesh);
        canopyTopY = Math.max(canopyTopY, tierY + tierR * 0.68);
    }

    const rockConfigs = [
        { x: -1.02 * S, z: 0.72 * S, r: 0.26 * S, sy: 0.64 },
        { x: 1.12 * S, z: -0.68 * S, r: 0.30 * S, sy: 0.70 },
        { x: -0.88 * S, z: -0.96 * S, r: 0.24 * S, sy: 0.60 }
    ];
    rockConfigs.forEach((rc, idx) => {
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rc.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.18, scaleY: rc.sy, scaleZ: 1.05, seed: seed + 150 + idx * 5
        })));
        const rock = makeMesh(`elven_moss_rock_${idx + 1}`, rGeo, matStone);
        rock.position.set(rc.x, L.plinthH + rc.r * rc.sy * 0.62, rc.z);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    });

    const fernSpots = [
        [0.64 * S, 1.06 * S, 0.4],
        [-1.18 * S, 0.18 * S, 2.1],
        [-0.32 * S, -1.16 * S, 4.3]
    ];
    fernSpots.forEach(([fx, fz, fyRot], idx) => {
        const fern = makeGroundFoliageClump(`elven_understory_fern_${idx + 1}`, matFern, {
            blades: 6, width: 0.34 * S, height: 0.42 * S, tiltDeg: 34, shadow: false
        });
        fern.position.set(fx, L.plinthH + L.moundH * 0.38, fz);
        fern.rotation.y = fyRot;
        animGroup.add(fern);
    });

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCrystal * 0.72, 0.05 * S],
        [L.rCrystal, 0.26 * S],
        [L.rCrystal * 0.64, 0.46 * S],
        [0, 0.56 * S]
    ], 6, null, 20)));

    if (L.hasShrineAndLanterns) {
        const shrineX = 0.88 * S;
        const shrineZ = 0.68 * S;
        const shrineBaseY = L.plinthH + L.moundH * 0.32;

        const shrineFoot = makeMesh('elven_shrine_foot', makeRoundedBox(0.56 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.4), matStone);
        shrineFoot.position.set(shrineX, shrineBaseY + 0.06 * S, shrineZ);
        shrineFoot.rotation.y = -0.32;
        animGroup.add(shrineFoot);

        const shrineStele = markNamedPart(makeMesh('elven_moonstone_stele', makeRoundedBox(0.42 * S, 0.82 * S, 0.26 * S, 0.04 * S, 2, 2.45, 0.86), matStone));
        shrineStele.position.set(shrineX, shrineBaseY + 0.52 * S, shrineZ);
        shrineStele.rotation.y = -0.32;
        animGroup.add(shrineStele);

        const shrineCollar = makeMesh('elven_shrine_gold_collar', makeRoundedBox(0.45 * S, 0.07 * S, 0.29 * S, 0.02 * S, 2, 2.5), matGold);
        shrineCollar.position.set(shrineX, shrineBaseY + 0.92 * S, shrineZ);
        shrineCollar.rotation.y = -0.32;
        animGroup.add(shrineCollar);

        const shrineCrystal = markNamedPart(makeMesh('elven_shrine_crystal', crystalGeo, matCrystal));
        shrineCrystal.position.set(shrineX, shrineBaseY + 0.93 * S, shrineZ);
        shrineCrystal.scale.set(0.85, 0.92, 0.85);
        animGroup.add(shrineCrystal);

        const filigreeMat = makeCanvasDecal('mat_elven_filigree_plaque', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stone, primaryColor: pal.gold, accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true });
        mountSurfaceDecal('elven_shrine_medallion', shrineStele, filigreeMat, [0.28 * S, 0.28 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
        });

        const armY = trunkBaseY + L.trunkH * 0.56;
        const lanternX = -0.92 * S;
        const lanternZ = 0.44 * S;
        const armPts = [
            [-L.rTrunk * 0.35, armY - 0.10 * S, 0.08 * S],
            [-0.58 * S, armY + 0.14 * S, 0.28 * S],
            [lanternX, armY + 0.06 * S, lanternZ]
        ];
        const armGeo = makeTaperedTube(armPts, [0.045 * S, 0.036 * S, 0.026 * S], 10, 8, { capEnds: true });
        const armMesh = markNamedPart(makeMesh('elven_lantern_bracket', armGeo, matGold));
        animGroup.add(armMesh);

        const lanternTopY = armY - 0.30 * S;
        makeStrutBetween(
            'elven_lantern_chain',
            [lanternX, armY + 0.05 * S, lanternZ],
            [lanternX, lanternTopY + 0.05 * S, lanternZ],
            0.014 * S, matGold, { parent: animGroup, embed: 0.02 * S }
        );

        const lanCapGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 1.15, 0],
            [L.rLantern * 0.85, 0.09 * S],
            [L.rLantern * 0.28, 0.15 * S],
            [0, 0.17 * S]
        ], 10, null, 30);
        const lanCap = makeMesh('elven_lantern_cap', lanCapGeo, matGold);
        lanCap.position.set(lanternX, lanternTopY - 0.08 * S, lanternZ);
        animGroup.add(lanCap);

        const lanBaseGeo = makeLatheProfile([
            [0, -0.10 * S],
            [L.rLantern * 0.26, -0.08 * S],
            [L.rLantern * 0.92, 0],
            [0, 0]
        ], 10, null, 30);
        const lanBase = makeMesh('elven_lantern_base', lanBaseGeo, matGold);
        lanBase.position.set(lanternX, lanternTopY - 0.36 * S, lanternZ);
        animGroup.add(lanBase);

        const lanGlassGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 0.82, 0.02 * S],
            [L.rLantern * 0.98, 0.14 * S],
            [L.rLantern * 0.80, 0.26 * S],
            [0, 0.28 * S]
        ], 12, null, 40);
        const lanGlass = markNamedPart(makeMesh('elven_lantern_glass', lanGlassGeo, matGlass, false));
        lanGlass.position.set(lanternX, lanternTopY - 0.36 * S, lanternZ);
        animGroup.add(lanGlass);

        const lanCore = makeMesh('elven_lantern_core', crystalGeo, matCrystal, false);
        lanCore.position.set(lanternX, lanternTopY - 0.33 * S, lanternZ);
        lanCore.scale.set(0.54, 0.40, 0.54);
        animGroup.add(lanCore);

        const rootCrystals = [
            { x: -0.78 * S, z: -0.62 * S, s: 0.72, rx: 0.18, rz: 0.22 },
            { x: 0.54 * S, z: -0.92 * S, s: 0.64, rx: -0.20, rz: -0.14 }
        ];
        rootCrystals.forEach((rc, idx) => {
            const cMesh = makeMesh(`elven_root_crystal_${idx + 1}`, crystalGeo, matCrystal);
            cMesh.position.set(rc.x, L.plinthH + L.moundH * 0.32, rc.z);
            cMesh.rotation.set(rc.rx, idx * 1.4, rc.rz);
            cMesh.scale.setScalar(rc.s);
            animGroup.add(cMesh);
        });
    }
    crystalGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [canopyCenterWorld[0], canopyTopY, canopyCenterWorld[2]], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('offering_slot', animGroup, [0.35 * S, L.plinthH + L.moundH * 0.44, 0.96 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_elven_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.trunkMesh, { name: 'col_elven_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(crownMain, { name: 'col_elven_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}