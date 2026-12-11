// Asset: crystal_tree | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Hero elven crystal tree with flared branching bark, faceted prism canopies, and optional runestone shrine.

export const meta = {
    id: 'crystal_tree',
    name: 'Crystal Tree',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'bioluminescent_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'crystal', 'fantasy', 'elven', 'nature', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_silver', options: ['amethyst_silver', 'azure_frost', 'emerald_aether'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.6, step: 0.2 },
        canopyTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasRunestoneShrine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Silver Grove',
            values: { colorway: 'amethyst_silver', accentColor: '', trunkHeight: 2.8, canopyTiers: 3, hasRunestoneShrine: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Frost Sapling',
            values: { colorway: 'azure_frost', accentColor: '', trunkHeight: 2.2, canopyTiers: 2, hasRunestoneShrine: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Aether Spire',
            values: { colorway: 'emerald_aether', accentColor: '', trunkHeight: 3.6, canopyTiers: 4, hasRunestoneShrine: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Astral Tree',
            values: { colorway: 'amethyst_silver', accentColor: '#00E5FF', trunkHeight: 3.0, canopyTiers: 3, hasRunestoneShrine: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Bare Frost Spire',
            values: { colorway: 'azure_frost', accentColor: '#FF3B6B', trunkHeight: 3.2, canopyTiers: 4, hasRunestoneShrine: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['elven_crystal_lantern', 'ancient_runestone_arch', 'mana_crystal_cluster', 'glowing_fairy_mushroom_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeImplicitBlob, makeBranchingTree, wrapRibbonOnSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_silver', 'azure_frost', 'emerald_aether'], 'amethyst_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.2, 3.6, 2.8);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasRunestoneShrine = options.hasRunestoneShrine !== undefined ? Boolean(options.hasRunestoneShrine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, canopyTiers, hasRunestoneShrine, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_silver: {
            bark: '#D8DDE6', stone: '#6E7785', moss: '#4A8C6F',
            foliage: '#8F5CE6', prism: '#C49BFF', core: '#E066FF', brass: '#D4A24C'
        },
        azure_frost: {
            bark: '#C9D6E3', stone: '#657282', moss: '#4C8B96',
            foliage: '#3D9AE8', prism: '#8FD8FF', core: '#00E5FF', brass: '#C7D3DE'
        },
        emerald_aether: {
            bark: '#C9C4B8', stone: '#6A7570', moss: '#4E9A54',
            foliage: '#36B57D', prism: '#7CE8B4', core: '#4DFFB8', brass: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_silver;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rPlinth: 1.72 * S,
        plinthH: 0.24 * S,
        rMound: 1.54 * S,
        moundH: 0.18 * S,
        plinthTopY: 0.40 * S,
        trunkH: trunkHeight * S,
        rTrunk: 0.34 * S,
        canopyTiers,
        hasRunestoneShrine: hasRunestoneShrine ? 1 : 0,
        canopySpread: (1.28 + (canopyTiers - 2) * 0.14) * S,
        canopyTopY: (0.40 + trunkHeight + 1.35 + (canopyTiers - 2) * 0.22) * S
    });

    const matStone = makeMat('mat_ctree_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_ctree_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.56
    });
    const matBark = makeMat('mat_ctree_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.04, microKind: 'bark', aoBottom: 0.52
    });
    const matBrass = makeMat('mat_ctree_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystalFoliage = makeMat('mat_ctree_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.24, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.18,
        aoMode: 'cool', aoBottom: 0.62
    });
    const matCrystalPrism = makeMat('mat_ctree_prism', 'secondary_trim', {
        color: pal.prism, roughness: 0.12, metalness: 0.24, clearcoat: 0.85, clearcoatRoughness: 0.10,
        aoMode: 'cool', aoBottom: 0.70
    });
    const matCrystalCore = makeMat('mat_ctree_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.38 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });
    registerMaterialEffect(matCrystalCore, { pulseHz: 0.55, pulseAmpRange: [0.72, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_silver;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_ctree_stone) matByName.mat_ctree_stone.color.set(p.stone);
        if (matByName.mat_ctree_moss) matByName.mat_ctree_moss.color.set(p.moss);
        if (matByName.mat_ctree_bark) matByName.mat_ctree_bark.color.set(p.bark);
        if (matByName.mat_ctree_brass) matByName.mat_ctree_brass.color.set(p.brass);
        if (matByName.mat_ctree_foliage) matByName.mat_ctree_foliage.color.set(p.foliage);
        if (matByName.mat_ctree_prism) matByName.mat_ctree_prism.color.set(p.prism);
        if (matByName.mat_ctree_core) {
            matByName.mat_ctree_core.color.set(c);
            setDayEmissive(matByName.mat_ctree_core, c, 0.28);
            setNightEmissive(matByName.mat_ctree_core, c, 1.38);
        }
    });

    const makeCrystalSpikeGeo = (radius, height, sides = 6) => {
        const lathe = makeLatheProfile([
            [0, 0],
            [radius * 0.72, 0],
            [radius, height * 0.26],
            [radius * 0.86, height * 0.72],
            [0, height]
        ], sides);
        return bakeConvexEdgeHighlight(makeFaceted(lathe), 0.14);
    };

    // 1. Stepped Miniature Stone Plinth & Moss Mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.98, L.plinthH * 0.68],
        [L.rPlinth * 0.91, L.plinthH],
        [0, L.plinthH]
    ], 18);
    const plinthMesh = markNamedPart(makeMesh('crystal_tree_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound, 0],
        [L.rMound * 0.92, L.moundH * 0.58],
        [L.rMound * 0.56, L.moundH * 0.94],
        [0, L.moundH]
    ], 18);
    const moundMesh = markNamedPart(makeMesh('crystal_tree_mound', moundGeo, matMoss));
    moundMesh.position.y = L.plinthH - 0.02 * S;
    animGroup.add(moundMesh);

    // 2. Hero Branching Elven Trunk + Helical Filigree Vine
    const tree = makeBranchingTree('crystal_tree_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.07,
        seed: K.seed
    });
    tree.group.position.set(0, L.plinthTopY - 0.06 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const vineY0 = L.plinthTopY + 0.04 * S;
    const vineY1 = L.plinthTopY + L.trunkH * 0.62;
    const vineGeo = wrapRibbonOnSurface((y, t) => {
        const flare = Math.pow(Math.max(0, 1 - t * 2.2), 2) * 0.55;
        return L.rTrunk * (1.02 - 0.42 * t + flare);
    }, vineY0, vineY1, {
        turns: 1.75, samples: 34, thickness: 0.042 * S, width: 0.068 * S, embed: 0.012 * S, startDeg: 25, profile: 'strap'
    });
    const trunkVine = markNamedPart(makeMesh('crystal_trunk_filigree', vineGeo, matBrass));
    animGroup.add(trunkVine);

    // 3. Flared Root Crystal Clusters (Clamped inside mound)
    const rootCrystalGeo = makeCrystalSpikeGeo(0.14 * S, 0.56 * S, 6);
    const rootSideGeo = makeCrystalSpikeGeo(0.085 * S, 0.34 * S, 5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.42;
        const dist = 0.56 * S;
        const cx = Math.cos(ang) * dist;
        const cz = Math.sin(ang) * dist;
        const spike = makeMesh(`root_crystal_${i + 1}`, rootCrystalGeo, i % 2 === 0 ? matCrystalPrism : matCrystalFoliage);
        spike.position.set(cx, L.plinthTopY - 0.06 * S, cz);
        spike.rotation.set(Math.sin(ang) * 0.28, -ang, -Math.cos(ang) * 0.28);
        animGroup.add(spike);

        const mini = makeMesh(`root_crystal_sub_${i + 1}`, rootSideGeo, matCrystalCore);
        mini.position.set(cx + Math.cos(ang + 0.4) * 0.14 * S, L.plinthTopY - 0.05 * S, cz + Math.sin(ang + 0.4) * 0.14 * S);
        mini.rotation.set(Math.sin(ang + 0.3) * 0.42, -ang, -Math.cos(ang + 0.3) * 0.42);
        animGroup.add(mini);
    }
    rootCrystalGeo.dispose();
    rootSideGeo.dispose();

    // 4. Layered Cloud-Puff + Faceted Crystal Canopy
    const canopyGroup = makeGroup('crystal_canopy_group');
    animGroup.add(canopyGroup);

    const puffBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.62 * S, {
        wSeg: 9, hSeg: 7, amp: 0.14, freq: 1.7, scaleX: 1.24, scaleY: 0.72, scaleZ: 1.18, seed: K.seed + 11
    })), 0.12);
    const crownPuffGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.54 * S, {
        wSeg: 9, hSeg: 7, amp: 0.12, freq: 1.9, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.14, seed: K.seed + 29
    })), 0.12);
    const canopySpikeGeo = makeCrystalSpikeGeo(0.16 * S, 0.78 * S, 6);
    const crownHeartGeo = makeCrystalSpikeGeo(0.12 * S, 0.54 * S, 6);

    const canopyOriginY = L.plinthTopY - 0.06 * S;
    const tips = tree.branchTips || [];
    const usableTips = tips.slice(0, Math.min(tips.length, 5 + L.canopyTiers));
    for (let i = 0; i < usableTips.length; i++) {
        const tip = usableTips[i];
        const wx = tip.pos[0];
        const wy = canopyOriginY + tip.pos[1];
        const wz = tip.pos[2];

        const puff = makeMesh(`canopy_cluster_${i + 1}`, i % 2 === 0 ? puffBaseGeo : crownPuffGeo, i % 3 === 0 ? matCrystalPrism : matCrystalFoliage);
        const pScale = 0.86 + (i % 3) * 0.12;
        puff.scale.set(pScale, pScale * 0.92, pScale);
        puff.position.set(wx, wy + 0.08 * S, wz);
        puff.rotation.set((rand() - 0.5) * 0.16, (i * 1.15) + rand() * 0.4, (rand() - 0.5) * 0.16);
        canopyGroup.add(puff);

        const spire = makeMesh(`canopy_spire_${i + 1}`, canopySpikeGeo, matCrystalPrism);
        spire.position.set(wx * 1.04, wy + 0.12 * S, wz * 1.04);
        const dirLen = Math.hypot(wx, wz) || 1;
        spire.rotation.set((wz / dirLen) * 0.32, i * 0.8, -(wx / dirLen) * 0.32);
        canopyGroup.add(spire);
    }

    // Upper stacked canopy tiers for unmistakable silhouette scaling with canopyTiers (2..4)
    const centerX = tree.canopyCenter[0];
    const centerY = canopyOriginY + tree.canopyCenter[1];
    const centerZ = tree.canopyCenter[2];

    for (let t = 0; t < L.canopyTiers; t++) {
        const tierFrac = t / Math.max(1, L.canopyTiers - 1);
        const tierY = centerY + (t * 0.46 - 0.10) * S;
        const ringR = L.canopySpread * (0.58 - tierFrac * 0.34);
        const count = t === L.canopyTiers - 1 ? 1 : 3;

        for (let k = 0; k < count; k++) {
            const a = (k / count) * Math.PI * 2 + t * 0.95;
            const px = centerX + (count === 1 ? 0 : Math.cos(a) * ringR);
            const pz = centerZ + (count === 1 ? 0 : Math.sin(a) * ringR);
            const tierPuff = markNamedPart(makeMesh(`canopy_tier_${t + 1}_${k + 1}`, crownPuffGeo, t === L.canopyTiers - 1 ? matCrystalPrism : matCrystalFoliage));
            const sTier = 1.08 - tierFrac * 0.30;
            tierPuff.scale.set(sTier, sTier * 0.88, sTier);
            tierPuff.position.set(px, tierY, pz);
            tierPuff.rotation.y = a + 0.3;
            canopyGroup.add(tierPuff);
        }
    }

    // Apex Crown Crystal Spire & Glowing Heart
    const apexY = centerY + (L.canopyTiers * 0.44 + 0.05) * S;
    const apexSpire = markNamedPart(makeMesh('canopy_apex_spire', canopySpikeGeo, matCrystalPrism));
    apexSpire.scale.set(1.25, 1.32, 1.25);
    apexSpire.position.set(centerX, apexY - 0.16 * S, centerZ);
    canopyGroup.add(apexSpire);

    for (let h = 0; h < 3; h++) {
        const a = (h / 3) * Math.PI * 2 + 0.5;
        const heart = makeMesh(`canopy_glow_heart_${h + 1}`, crownHeartGeo, matCrystalCore);
        heart.position.set(centerX + Math.cos(a) * 0.32 * S, centerY + 0.26 * S, centerZ + Math.sin(a) * 0.32 * S);
        heart.rotation.set(Math.sin(a) * 0.35, a, -Math.cos(a) * 0.35);
        canopyGroup.add(heart);
    }

    puffBaseGeo.dispose();
    crownPuffGeo.dispose();
    canopySpikeGeo.dispose();
    crownHeartGeo.dispose();

    // 5. Rear-Left Asymmetric Boulder & Crystal Outcrop (Back-3/4 + Top-Down Polish)
    const boulderGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.36 * S },
        { op: 'add', pos: [0.24 * S, 0.16 * S, -0.10 * S], r: 0.24 * S },
        { op: 'add', pos: [-0.20 * S, 0.14 * S, 0.14 * S], r: 0.22 * S }
    ], { resolution: 16, blend: 0.10 * S, noiseAmp: 0.025 * S, seed: K.seed + 7 }));
    const rearBoulder = markNamedPart(makeMesh('rear_moss_outcrop', boulderGeo, matStone));
    rearBoulder.position.set(-0.76 * S, L.plinthTopY - 0.10 * S, -0.64 * S);
    animGroup.add(rearBoulder);

    const outcropShardGeo = makeCrystalSpikeGeo(0.11 * S, 0.48 * S, 5);
    const rearShard = makeMesh('rear_outcrop_crystal', outcropShardGeo, matCrystalPrism);
    rearShard.position.set(-0.72 * S, L.plinthTopY + 0.14 * S, -0.60 * S);
    rearShard.rotation.set(-0.22, 0.4, 0.26);
    animGroup.add(rearShard);
    outcropShardGeo.dispose();

    // Front Stepping Stones (Clamped inside plinth)
    const stepGeo = makeRoundedBox(0.42 * S, 0.08 * S, 0.32 * S, 0.03 * S, 2, 2.4);
    for (const [si, sx, sz, ry] of [
        [1, -0.14 * S, 1.12 * S, 0.12],
        [2, 0.18 * S, 0.84 * S, -0.18]
    ]) {
        const step = makeMesh(`garden_stepping_stone_${si}`, stepGeo, matStone);
        step.position.set(sx, L.plinthTopY - 0.02 * S, sz);
        step.rotation.y = ry;
        animGroup.add(step);
    }
    stepGeo.dispose();

    // 6. Optional Hero Asymmetric Elven Runestone Shrine + Floating Mana Core
    if (hasRunestoneShrine) {
        const shrineX = 0.82 * S;
        const shrineZ = 0.56 * S;
        const shrineBase = makeMesh('shrine_plinth_pad', makeRoundedBox(0.62 * S, 0.14 * S, 0.50 * S, 0.04 * S, 2, 2.4), matStone);
        shrineBase.position.set(shrineX, L.plinthTopY + 0.01 * S, shrineZ);
        shrineBase.rotation.y = -0.35;
        animGroup.add(shrineBase);

        const runeH = 0.96 * S;
        const runestone = markNamedPart(makeMesh('elven_runestone', makeRoundedBox(0.44 * S, runeH, 0.24 * S, 0.045 * S, 2, 2.45, 0.84), matStone));
        runestone.position.set(shrineX, L.plinthTopY + 0.04 * S + runeH * 0.5, shrineZ);
        runestone.rotation.y = -0.35;
        animGroup.add(runestone);

        const shrineCap = makeMesh('elven_runestone_cap', makeRoundedBox(0.48 * S, 0.10 * S, 0.28 * S, 0.03 * S, 2, 2.5), matBrass);
        shrineCap.position.set(shrineX, L.plinthTopY + 0.04 * S + runeH, shrineZ);
        shrineCap.rotation.y = -0.35;
        animGroup.add(shrineCap);

        const runeDecalMat = makeCanvasDecal('mat_elven_rune_plaque', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stone, primaryColor: coreHex, accentColor: pal.brass
            });
        }, {
            width: 512, height: 512, roughness: 0.28, metalness: 0.20,
            dayEmissive: coreHex, dayEmissiveIntensity: 0.20,
            nightEmissive: coreHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('elven_rune_glyph', runestone, runeDecalMat, [0.28 * S, 0.52 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Hovering Mana Core Pivot above the runestone
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [shrineX, L.plinthTopY + runeH + 0.36 * S, shrineZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.65 }
        });

        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.19 * S],
            [0.11 * S, 0],
            [0, 0.19 * S]
        ], 6)), 0.15);
        const floatingPrism = markNamedPart(makeMesh('mana_core_prism', prismGeo, matCrystalCore));
        floatingPrism.userData.allowFloat = true;
        corePivot.add(floatingPrism);

        const rRing = 0.20 * S;
        const ringPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, Math.sin(a) * rRing * 0.28, Math.sin(a) * rRing]);
        }
        const haloRingGeo = makeTaperedTube(ringPts, 0.016 * S, 24, 6, { closed: true });
        const haloRing = makeMesh('mana_core_ring', haloRingGeo, matBrass);
        haloRing.userData.allowFloat = true;
        corePivot.add(haloRing);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [centerX, apexY + 0.56 * S, centerZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('tile_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_crystal_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.trunkMesh, { name: 'col_crystal_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_crystal_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}