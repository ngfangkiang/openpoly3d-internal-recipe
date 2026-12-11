// Asset: glowing_crystal_vine | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bioluminescent crystal vine spiraling from a mossy elven rune monolith with faceted quartz spires, glowing buds, and optional hanging crystal pods.

export const meta = {
    id: 'glowing_crystal_vine',
    name: 'Glowing Crystal Vine',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'night_glow', 'equippable_sockets'],
    sceneTags: ['crystal', 'vine', 'glowing', 'fantasy', 'elven', 'nature', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonlit_cyan', options: ['moonlit_cyan', 'amethyst_grove', 'sunstone_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vineHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.2, step: 0.2 },
        crystalTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasHangingPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonlit Crystal Vine',
            values: { colorway: 'moonlit_cyan', accentColor: '', vineHeight: 2.4, crystalTiers: 2, hasHangingPods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Crystal Sprout',
            values: { colorway: 'moonlit_cyan', accentColor: '', vineHeight: 1.8, crystalTiers: 1, hasHangingPods: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Ancient Amethyst Spire',
            values: { colorway: 'amethyst_grove', accentColor: '', vineHeight: 3.2, crystalTiers: 3, hasHangingPods: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Bloom',
            values: { colorway: 'moonlit_cyan', accentColor: '#00E5FF', vineHeight: 2.6, crystalTiers: 3, hasHangingPods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunstone Vine Pillar',
            values: { colorway: 'sunstone_amber', accentColor: '#FF9E2C', vineHeight: 2.2, crystalTiers: 2, hasHangingPods: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_crystal_lantern_post', 'glowing_mushroom_cluster', 'ancient_rune_waystone', 'elven_moonwell_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonlit_cyan', 'amethyst_grove', 'sunstone_amber'], 'moonlit_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vineHeight = clamp(options.vineHeight, 1.8, 3.2, 2.4);
    const crystalTiers = clampInt(options.crystalTiers, 1, 3, 2);
    const hasHangingPods = options.hasHangingPods !== undefined ? Boolean(options.hasHangingPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, vineHeight, crystalTiers, hasHangingPods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonlit_cyan: {
            stone: '#6D7684', moss: '#3E8258', bark: '#523C2E', leaf: '#2E8D66',
            quartz: '#49B8D8', glass: '#9DF4FF', glow: '#00E5FF', bronze: '#D4A24C'
        },
        amethyst_grove: {
            stone: '#6B677B', moss: '#477D5F', bark: '#4A333E', leaf: '#3B7F6E',
            quartz: '#9B5DE5', glass: '#E0AAFF', glow: '#E040FB', bronze: '#DFB160'
        },
        sunstone_amber: {
            stone: '#7C746B', moss: '#588B44', bark: '#5C3D24', leaf: '#4B9648',
            quartz: '#E89038', glass: '#FFE0A3', glow: '#FF9E2C', bronze: '#C98A3A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonlit_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.96 * S,
        plinthH: 0.22 * S,
        mossH: 0.08 * S,
        baseTopY: 0.27 * S,
        vineH: vineHeight * S,
        rStemBase: 0.14 * S,
        rStemTip: 0.036 * S,
        rSpireBase: 0.17 * S,
        spireH: vineHeight * 0.56 * S,
        crownY: (0.27 + vineHeight * 0.92) * S,
        crystalTiers,
        hasHangingPods
    });

    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_moss_pad', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
    });
    const matBark = makeMat('mat_vine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.80, metalness: 0.03, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_vine_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matBronze = makeMat('mat_elven_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matQuartz = makeMat('mat_crystal_quartz', 'stone_mineral', {
        color: pal.quartz, roughness: 0.15, metalness: 0.18, hdrMetalness: 0.35, clearcoat: 0.45, clearcoatRoughness: 0.12
    });
    const matGlass = makeMat('mat_crystal_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_crystal_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.75, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonlit_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_moss_pad) matByName.mat_moss_pad.color.set(p.moss);
        if (matByName.mat_vine_bark) matByName.mat_vine_bark.color.set(p.bark);
        if (matByName.mat_vine_leaf) matByName.mat_vine_leaf.color.set(p.leaf);
        if (matByName.mat_elven_bronze) matByName.mat_elven_bronze.color.set(p.bronze);
        if (matByName.mat_crystal_quartz) matByName.mat_crystal_quartz.color.set(p.quartz);
        if (matByName.mat_crystal_glass) matByName.mat_crystal_glass.color.set(p.glass);
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(g);
            setDayEmissive(matByName.mat_crystal_core, g, 0.36);
            setNightEmissive(matByName.mat_crystal_core, g, 1.55);
        }
    });

    // Helper: watertight hexagonal crystal shard via makeLatheProfile + makeFaceted
    function createCrystalGeo(rBase, height, tipFrac = 0.28) {
        const yTipBase = height * (1 - tipFrac);
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.86, 0],
            [rBase, height * 0.14],
            [rBase * 0.92, yTipBase],
            [0, height]
        ], 6);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.15);
    }

    // 1. Stepped miniature mossy stone plinth (bottom at y = 0)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.35],
        [L.rPlinth * 0.96, L.plinthH * 0.88],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthBase = markNamedPart(makeMesh('plinth_stone_base', bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, 14), 0.08), matStone));
    animGroup.add(plinthBase);

    const mossCapProfile = [
        [0, 0],
        [L.rPlinth * 0.84, 0],
        [L.rPlinth * 0.86, L.mossH * 0.55],
        [L.rPlinth * 0.78, L.mossH],
        [0, L.mossH]
    ];
    const plinthMoss = markNamedPart(makeMesh('plinth_moss_cap', makeLatheProfile(mossCapProfile, 14), matMoss));
    plinthMoss.position.y = L.plinthH - 0.025 * S;
    animGroup.add(plinthMoss);

    // 2. Sculpted organic anchor boulder monolith (base strictly >= 0.06*S above y=0)
    const boulderRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.36 * S, -0.06 * S], r: [0.46 * S, 0.38 * S, 0.42 * S] },
        { op: 'add', pos: [-0.28 * S, 0.24 * S, 0.14 * S], r: [0.28 * S, 0.22 * S, 0.26 * S] },
        { op: 'add', pos: [0.26 * S, 0.26 * S, -0.18 * S], r: [0.30 * S, 0.26 * S, 0.28 * S] },
        { op: 'sub', pos: [0, 0.44 * S, 0.34 * S], r: 0.16 * S }
    ], { resolution: 18, blend: 0.14 * S, noiseAmp: 0.024 * S, noiseFreq: 3.0, seed: 42 });
    const anchorBoulder = markNamedPart(makeMesh('anchor_boulder_cluster', bakeConvexEdgeHighlight(makeFaceted(boulderRaw), 0.12), matStone));
    anchorBoulder.position.set(0, L.baseTopY - 0.14 * S, 0);
    animGroup.add(anchorBoulder);

    // Front recessed elven rune tablet mounted proud of the anchor boulder
    const runeTablet = markNamedPart(makeMesh('rune_tablet_frame', makeRecessedPanel(0.32 * S, 0.38 * S, 0.09 * S, 0.036 * S, 0.032 * S, 0.012 * S), matStone));
    runeTablet.position.set(0, L.baseTopY + 0.24 * S, 0.36 * S);
    runeTablet.rotation.x = -0.14;
    animGroup.add(runeTablet);

    const runeDecalMat = makeCanvasDecal('mat_rune_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stone, primaryColor: pal.bronze, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });
    mountSurfaceDecal('rune_tablet_decal', runeTablet, runeDecalMat, [0.22 * S, 0.26 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Rear stepping stone & plinth detail for back_34 richness (clamped inside plinth)
    const rearStone = makeMesh('plinth_rear_stone', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.10 * S, 0.24 * S, 0.03 * S, 2, 2.4), 0.1), matStone);
    rearStone.position.set(-0.22 * S, L.baseTopY + 0.02 * S, -0.52 * S);
    rearStone.rotation.y = 0.28;
    animGroup.add(rearStone);

    const frontStepStone = makeMesh('plinth_front_step', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.09 * S, 0.26 * S, 0.03 * S, 2, 2.4), 0.1), matStone);
    frontStepStone.position.set(0.14 * S, L.baseTopY + 0.015 * S, 0.56 * S);
    frontStepStone.rotation.y = -0.18;
    animGroup.add(frontStepStone);

    // 3. Central crystalline monolith spire & base flanking shards
    const centralSpire = markNamedPart(makeMesh('central_crystal_spire', createCrystalGeo(L.rSpireBase, L.spireH, 0.26), matQuartz));
    centralSpire.position.set(-0.04 * S, L.baseTopY + 0.18 * S, -0.05 * S);
    centralSpire.rotation.set(0.06, 0.4, -0.07);
    animGroup.add(centralSpire);

    const baseShards = [
        { name: 'base_crystal_shard_1', pos: [0.36 * S, L.baseTopY + 0.04 * S, 0.26 * S], rot: [0.24, 0.5, -0.34], r: 0.095 * S, h: 0.58 * S },
        { name: 'base_crystal_shard_2', pos: [-0.42 * S, L.baseTopY + 0.05 * S, 0.12 * S], rot: [0.18, -0.6, 0.38], r: 0.088 * S, h: 0.52 * S },
        { name: 'base_crystal_shard_3', pos: [0.22 * S, L.baseTopY + 0.08 * S, -0.38 * S], rot: [-0.28, 1.1, -0.22], r: 0.082 * S, h: 0.48 * S }
    ];
    for (const sh of baseShards) {
        const shard = makeMesh(sh.name, createCrystalGeo(sh.r, sh.h, 0.30), matQuartz);
        shard.position.set(...sh.pos);
        shard.rotation.set(...sh.rot);
        animGroup.add(shard);
    }

    // 4. Primary spiraling vine trunk + secondary coiling tendril + rear root buttress
    const mainPts = [];
    const mainRadii = [];
    const mainSteps = 10;
    for (let i = 0; i <= mainSteps; i++) {
        const t = i / mainSteps;
        const ang = -0.5 + t * Math.PI * 2.15;
        const spiralR = (0.34 * (1 - t * 0.62) + 0.05 * Math.sin(t * Math.PI)) * S;
        const x = Math.cos(ang) * spiralR;
        const z = Math.sin(ang) * spiralR;
        const y = L.baseTopY - 0.04 * S + t * L.vineH * 0.94;
        mainPts.push([x, y, z]);
        const r = (L.rStemBase * Math.pow(1 - t * 0.72, 1.15)) + (i === 0 ? 0.045 * S : 0);
        mainRadii.push(Math.max(L.rStemTip, r));
    }
    const mainVine = markNamedPart(makeMesh('main_vine_trunk', makeTaperedTube(mainPts, mainRadii, 28, 8, { capEnds: true }), matBark));
    animGroup.add(mainVine);

    const coilPts = [];
    const coilRadii = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const ang = Math.PI * 0.65 + t * Math.PI * 1.95;
        const spiralR = (0.40 * (1 - t * 0.55)) * S;
        coilPts.push([
            Math.cos(ang) * spiralR,
            L.baseTopY - 0.03 * S + t * L.vineH * 0.76,
            Math.sin(ang) * spiralR
        ]);
        coilRadii.push(Math.max(0.024 * S, 0.088 * S * (1 - t * 0.68)));
    }
    const coilVine = markNamedPart(makeMesh('secondary_vine_coil', makeTaperedTube(coilPts, coilRadii, 22, 7, { capEnds: true }), matBark));
    animGroup.add(coilVine);

    const rearRootPts = [
        [0.02 * S, L.baseTopY + 0.42 * S, -0.22 * S],
        [-0.14 * S, L.baseTopY + 0.24 * S, -0.40 * S],
        [-0.36 * S, L.baseTopY + 0.06 * S, -0.50 * S],
        [-0.52 * S, L.baseTopY - 0.03 * S, -0.44 * S]
    ];
    const rearRoot = makeMesh('rear_root_buttress', makeTaperedTube(rearRootPts, [0.09 * S, 0.078 * S, 0.062 * S, 0.038 * S], 12, 7, { capEnds: true }), matBark);
    animGroup.add(rearRoot);

    // 5. Crown calyx & beacon_core crystal lotus at the vine apex
    const apexPt = mainPts[mainPts.length - 1];
    const calyxProfile = [
        [0, 0],
        [0.075 * S, 0],
        [0.14 * S, 0.06 * S],
        [0.11 * S, 0.11 * S],
        [0.05 * S, 0.09 * S],
        [0, 0.06 * S]
    ];
    const crownCalyx = markNamedPart(makeMesh('crown_calyx_collar', bakeConvexEdgeHighlight(makeLatheProfile(calyxProfile, 8), 0.12), matBronze));
    crownCalyx.position.set(apexPt[0], apexPt[1] - 0.04 * S, apexPt[2]);
    animGroup.add(crownCalyx);

    const beaconPivot = mountPivotAtLocal('beacon_core', animGroup, [apexPt[0], apexPt[1] + 0.04 * S, apexPt[2]], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const crownGem = markNamedPart(makeMesh('crown_crystal_gem', createCrystalGeo(0.085 * S, 0.32 * S, 0.38), matGlow, false));
    crownGem.position.set(0, -0.02 * S, 0);
    beaconPivot.add(crownGem);

    const petalGeo = createCrystalGeo(0.055 * S, 0.24 * S, 0.35);
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2 + 0.4;
        const petal = makeMesh(`crown_petal_${k + 1}`, petalGeo, matGlass, false);
        petal.position.set(Math.cos(a) * 0.065 * S, 0.01 * S, Math.sin(a) * 0.065 * S);
        petal.rotation.set(Math.sin(a) * 0.52, -a, -Math.cos(a) * 0.52);
        beaconPivot.add(petal);
    }
    petalGeo.dispose();

    // 6. Tiered glowing crystal clusters along the spiraling vine (controlled by crystalTiers)
    const budGeo = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 });
    const tierIndices = crystalTiers === 1 ? [3] : (crystalTiers === 2 ? [3, 6] : [2, 5, 8]);
    tierIndices.forEach((ptIdx, ti) => {
        const pt = mainPts[Math.min(ptIdx, mainPts.length - 2)];
        const outAng = Math.atan2(pt[2], pt[0]);
        const clusterRootX = pt[0] + Math.cos(outAng) * 0.04 * S;
        const clusterRootZ = pt[2] + Math.sin(outAng) * 0.04 * S;

        const collar = makeMesh(`tier_collar_${ti + 1}`, bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.082 * S, 0.04 * S], [0.055 * S, 0.07 * S], [0, 0.07 * S]
        ], 8), 0.1), matBronze);
        collar.position.set(clusterRootX, pt[1] - 0.02 * S, clusterRootZ);
        collar.rotation.set(Math.sin(outAng) * 0.65, 0, -Math.cos(outAng) * 0.65);
        animGroup.add(collar);

        const shardMain = makeMesh(`tier_crystal_${ti + 1}_a`, createCrystalGeo(0.068 * S, 0.34 * S, 0.32), matQuartz);
        shardMain.position.set(clusterRootX, pt[1], clusterRootZ);
        shardMain.rotation.set(Math.sin(outAng) * 0.72, outAng, -Math.cos(outAng) * 0.72);
        animGroup.add(shardMain);

        const shardSub = makeMesh(`tier_crystal_${ti + 1}_b`, createCrystalGeo(0.046 * S, 0.22 * S, 0.34), matQuartz);
        shardSub.position.set(clusterRootX, pt[1] + 0.03 * S, clusterRootZ);
        shardSub.rotation.set(Math.sin(outAng + 0.45) * 0.92, outAng + 0.45, -Math.cos(outAng + 0.45) * 0.92);
        animGroup.add(shardSub);

        const glowBud = makeMesh(`tier_glow_bud_${ti + 1}`, budGeo, matGlow, false);
        glowBud.position.set(
            clusterRootX + Math.cos(outAng) * 0.08 * S,
            pt[1] + 0.05 * S,
            clusterRootZ + Math.sin(outAng) * 0.08 * S
        );
        animGroup.add(glowBud);
    });

    // 7. Vinyl-chibi cloud-puff moss/foliage clusters & sculpted elven leaves
    const puffGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15, seed: 11 });
    const puffPlacements = [
        [0.50 * S, L.baseTopY + 0.09 * S, 0.18 * S, 1.0],
        [-0.48 * S, L.baseTopY + 0.10 * S, -0.26 * S, 0.92],
        [0.18 * S, L.baseTopY + 0.08 * S, -0.54 * S, 0.85],
        [-0.24 * S, L.baseTopY + 0.09 * S, 0.48 * S, 0.88]
    ];
    puffPlacements.forEach(([px, py, pz, sc], pi) => {
        const puff = makeMesh(`foliage_puff_${pi + 1}`, puffGeo, matLeaf);
        puff.position.set(px, py, pz);
        puff.scale.set(sc, sc, sc);
        puff.rotation.y = pi * 1.3 + (rand() - 0.5) * 0.3;
        animGroup.add(puff);
    });
    puffGeo.dispose();

    const leafShapePts = [
        [0, 0],
        [0.09 * S, 0.06 * S],
        [0.11 * S, 0.16 * S],
        [0.06 * S, 0.26 * S],
        [0, 0.32 * S],
        [-0.06 * S, 0.26 * S],
        [-0.11 * S, 0.16 * S],
        [-0.09 * S, 0.06 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafShapePts, 0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S }), 0.10);
    const leafSlots = [
        { pt: mainPts[2], ang: 0.4, tilt: 0.85 },
        { pt: mainPts[4], ang: 2.2, tilt: 0.78 },
        { pt: mainPts[6], ang: -1.1, tilt: 0.74 },
        { pt: mainPts[8], ang: 1.2, tilt: 0.68 },
        { pt: coilPts[3], ang: -2.4, tilt: 0.88 },
        { pt: coilPts[6], ang: 0.9, tilt: 0.76 }
    ];
    leafSlots.forEach((lf, li) => {
        const leaf = makeMesh(`vine_leaf_${li + 1}`, leafGeo, matLeaf);
        leaf.position.set(lf.pt[0], lf.pt[1], lf.pt[2]);
        leaf.rotation.set(lf.tilt, lf.ang, (rand() - 0.5) * 0.2);
        animGroup.add(leaf);
    });
    leafGeo.dispose();

    // Base glowing dewdrop buds tucked around the mossy plinth
    for (const [bi, bx, by, bz] of [
        [1, 0.42 * S, L.baseTopY + 0.16 * S, 0.24 * S],
        [2, -0.44 * S, L.baseTopY + 0.15 * S, -0.18 * S],
        [3, 0.14 * S, L.baseTopY + 0.14 * S, -0.46 * S]
    ]) {
        const bud = makeMesh(`base_glow_bud_${bi}`, budGeo, matGlow, false);
        bud.position.set(bx, by, bz);
        animGroup.add(bud);
    }
    budGeo.dispose();

    // 8. Hero asymmetric overarching vine crook + hanging crystal lantern pods (structure toggle)
    if (L.hasHangingPods) {
        const branchStart = mainPts[6];
        const crookPts = [
            [branchStart[0], branchStart[1], branchStart[2]],
            [branchStart[0] + 0.34 * S, branchStart[1] + 0.24 * S, branchStart[2] + 0.18 * S],
            [branchStart[0] + 0.62 * S, branchStart[1] + 0.20 * S, branchStart[2] + 0.26 * S],
            [branchStart[0] + 0.76 * S, branchStart[1] + 0.04 * S, branchStart[2] + 0.22 * S]
        ];
        const crookVine = markNamedPart(makeMesh('overhang_vine_crook', makeTaperedTube(crookPts, [0.068 * S, 0.056 * S, 0.044 * S, 0.028 * S], 16, 7, { capEnds: true }), matBark));
        animGroup.add(crookVine);

        const podMounts = [
            { name: 'crystal_pod_1', top: crookPts[2], drop: 0.22 * S, podScale: 1.0 },
            { name: 'crystal_pod_2', top: crookPts[3], drop: 0.18 * S, podScale: 0.82 }
        ];
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.08 * S, 0.045 * S], [0.036 * S, 0.075 * S], [0, 0.08 * S]
        ], 8), 0.12);
        const podGlassGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0.03 * S], [0.095 * S, 0.11 * S], [0.082 * S, 0.19 * S], [0, 0.22 * S]
        ], 8);
        const podCoreGeo = createCrystalGeo(0.042 * S, 0.15 * S, 0.40);

        for (const pm of podMounts) {
            const podTopY = pm.top[1] - pm.drop;
            makeStrutBetween(`${pm.name}_stem`, pm.top, [pm.top[0], podTopY + 0.06 * S * pm.podScale, pm.top[2]], 0.016 * S, matBark, {
                parent: animGroup, embed: 0.02 * S
            });
            const cap = makeMesh(`${pm.name}_cap`, capGeo, matBronze);
            cap.position.set(pm.top[0], podTopY, pm.top[2]);
            cap.scale.setScalar(pm.podScale);
            const core = makeMesh(`${pm.name}_core`, podCoreGeo, matGlow, false);
            core.position.set(pm.top[0], podTopY - 0.16 * S * pm.podScale, pm.top[2]);
            core.scale.setScalar(pm.podScale);
            const shell = markNamedPart(makeMesh(`${pm.name}_glass`, podGlassGeo, matGlass, false));
            shell.position.set(pm.top[0], podTopY - 0.19 * S * pm.podScale, pm.top[2]);
            shell.scale.setScalar(pm.podScale);
            animGroup.add(cap, core, shell);
        }
        capGeo.dispose(); podGlassGeo.dispose(); podCoreGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.baseTopY, L.rPlinth * 0.68], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', beaconPivot, [0, 0.32 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthBase, plinthMoss], { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([mainVine, centralSpire], { name: 'col_vine_column', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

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