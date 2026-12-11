// Asset: hot_spring_pool | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Vinyl-chibi outdoor Japanese onsen diorama with boulder rim, bamboo spout, stone lantern & maple tree
// Archetype: #15 nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'hot_spring_pool',
    name: 'Hot Spring Pool',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['relaxation_pool', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['onsen', 'hot_spring', 'pool', 'feudal_japan', 'nature', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_jade', options: ['hinoki_jade', 'basalt_azure', 'autumn_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poolRadius: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.6, step: 0.15 },
        hasLanternAndScreen: { type: 'boolean', group: 'structure', default: true },
        hasSteamAndSpout: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hinoki Jade Onsen', values: { colorway: 'hinoki_jade', accentColor: '', poolRadius: 2.1, hasLanternAndScreen: true, hasSteamAndSpout: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Intimate Garden Basin', values: { colorway: 'hinoki_jade', accentColor: '', poolRadius: 1.7, hasLanternAndScreen: false, hasSteamAndSpout: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ryokan Bath', values: { colorway: 'autumn_cedar', accentColor: '', poolRadius: 2.6, hasLanternAndScreen: true, hasSteamAndSpout: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Lantern Onsen', values: { colorway: 'basalt_azure', accentColor: '#FF9E2C', poolRadius: 2.25, hasLanternAndScreen: true, hasSteamAndSpout: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Volcanic Spring', values: { colorway: 'basalt_azure', accentColor: '#00E5FF', poolRadius: 2.4, hasLanternAndScreen: false, hasSteamAndSpout: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['japanese_stone_lantern', 'bamboo_tea_pavilion', 'koi_garden_bridge', 'bonsai_maple_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFlaredRoof, makeSmoothBlob, makeBranchingTree, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_jade', 'basalt_azure', 'autumn_cedar'], 'hinoki_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poolRadius = clamp(options.poolRadius, 1.7, 2.6, 2.1);
    const hasLanternAndScreen = options.hasLanternAndScreen !== undefined ? Boolean(options.hasLanternAndScreen) : true;
    const hasSteamAndSpout = options.hasSteamAndSpout !== undefined ? Boolean(options.hasSteamAndSpout) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poolRadius, hasLanternAndScreen, hasSteamAndSpout, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_jade: {
            earth: '#6C5947', moss: '#4F8F45', boulder: '#737B84', boulderAlt: '#5E6670',
            wood: '#C89B65', darkWood: '#6E4726', bamboo: '#869B4E', roof: '#45505C',
            water: '#4CC7B8', foliage: '#C9423E', foliageAlt: '#E06B46', towel: '#F7EFE2', glow: '#FF9E2C'
        },
        basalt_azure: {
            earth: '#525056', moss: '#3E7A56', boulder: '#4C535E', boulderAlt: '#3B414B',
            wood: '#9E744B', darkWood: '#523620', bamboo: '#6F8A4D', roof: '#363E4A',
            water: '#45B8E6', foliage: '#2E6F48', foliageAlt: '#4A8C5A', towel: '#EDF2F7', glow: '#FFAD3B'
        },
        autumn_cedar: {
            earth: '#735742', moss: '#6B8B3E', boulder: '#7E7A74', boulderAlt: '#64605B',
            wood: '#B37846', darkWood: '#5D381E', bamboo: '#9A9B4C', roof: '#563D36',
            water: '#5BC4B5', foliage: '#D95B2B', foliageAlt: '#E89B35', towel: '#FFF5E6', glow: '#FF9624'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPool: poolRadius * S,
        rPlinth: (poolRadius + 0.92) * S,
        plinthH: 0.34 * S,
        basinWallH: 0.42 * S,
        rBasinOuter: (poolRadius + 0.14) * S,
        rBasinInner: (poolRadius - 0.18) * S,
        waterY: 0.62 * S,
        benchY: 0.40 * S,
        deckW: Math.min(poolRadius * 0.85, 1.55) * S,
        deckD: 0.72 * S,
        deckH: 0.10 * S,
        screenW: Math.min(poolRadius * 1.48, 3.1) * S,
        screenH: 1.72 * S,
        lanternH: 1.38 * S,
        roofSag: roleProfile.roofSag || 0.12
    });

    const matEarth = makeMat('mat_onsen_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_onsen_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matBoulder = makeMat('mat_onsen_boulder', 'stone_mineral', { color: pal.boulder, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBoulderAlt = makeMat('mat_onsen_boulder_alt', 'stone_mineral', { color: pal.boulderAlt, roughness: 0.89, metalness: 0.02, microKind: 'stone' });
    const matWood = makeMat('mat_onsen_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matDarkWood = makeMat('mat_onsen_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.75, metalness: 0.02, microKind: 'wood' });
    const matBamboo = makeMat('mat_onsen_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.56, metalness: 0.03, microKind: 'wood' });
    const matBark = makeMat('mat_onsen_bark', 'wood_natural', { color: '#5A3E2A', roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matRoof = makeMat('mat_onsen_roof', 'secondary_trim', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matFoliage = makeMat('mat_onsen_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matFoliageAlt = makeMat('mat_onsen_foliage_alt', 'secondary_trim', { color: pal.foliageAlt, roughness: 0.76, metalness: 0.02 });
    const matCloth = makeMat('mat_onsen_towel', 'cloth_accent', { color: pal.towel, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_onsen_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matWater = makeMat('mat_onsen_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.16 : 0.05,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.05,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.16
    });
    const matSteam = makeMat('mat_onsen_steam', 'glass_clear', {
        color: '#FFF9F0', roughness: 0.90, metalness: 0.0,
        transparent: true, opacity: 0.42, depthWrite: false, renderOrder: 6
    });
    const matLanternGlow = makeMat('mat_onsen_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matWater, { scrollUV: [0.02, 0.015], pulseHz: 0.35, pulseAmpRange: [0.04, 0.12] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_onsen_earth) matByName.mat_onsen_earth.color.set(p.earth);
        if (matByName.mat_onsen_moss) matByName.mat_onsen_moss.color.set(p.moss);
        if (matByName.mat_onsen_boulder) matByName.mat_onsen_boulder.color.set(p.boulder);
        if (matByName.mat_onsen_boulder_alt) matByName.mat_onsen_boulder_alt.color.set(p.boulderAlt);
        if (matByName.mat_onsen_wood) matByName.mat_onsen_wood.color.set(p.wood);
        if (matByName.mat_onsen_dark_wood) matByName.mat_onsen_dark_wood.color.set(p.darkWood);
        if (matByName.mat_onsen_bamboo) matByName.mat_onsen_bamboo.color.set(p.bamboo);
        if (matByName.mat_onsen_roof) matByName.mat_onsen_roof.color.set(p.roof);
        if (matByName.mat_onsen_foliage) matByName.mat_onsen_foliage.color.set(p.foliage);
        if (matByName.mat_onsen_foliage_alt) matByName.mat_onsen_foliage_alt.color.set(p.foliageAlt);
        if (matByName.mat_onsen_towel) matByName.mat_onsen_towel.color.set(p.towel);
        if (matByName.mat_onsen_water) {
            matByName.mat_onsen_water.color.set(p.water);
            setDayEmissive(matByName.mat_onsen_water, p.water, 0.05);
            setNightEmissive(matByName.mat_onsen_water, p.water, 0.16);
        }
        if (matByName.mat_onsen_lantern_glow) {
            matByName.mat_onsen_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_onsen_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_onsen_lantern_glow, g, 1.55);
        }
    });

    // 1. Diorama Earth Plinth & Moss Rim
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, 0.08 * S],
        [L.rPlinth * 0.99, L.plinthH - 0.06 * S],
        [L.rPlinth * 0.95, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('onsen_diorama_plinth', plinthGeo, matEarth));
    animGroup.add(plinthMesh);

    const mossCapGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rPlinth * 0.955, L.plinthH - 0.01 * S],
        [L.rPlinth * 0.965, L.plinthH + 0.03 * S],
        [L.rPlinth * 0.91, L.plinthH + 0.06 * S],
        [0, L.plinthH + 0.06 * S]
    ], 24);
    const mossCap = makeMesh('onsen_moss_cap', mossCapGeo, matMoss);
    animGroup.add(mossCap);

    // 2. Sculpted Stone Pool Basin, Submerged Bench & Mineral Water Surface
    const basinGeo = makeLatheProfile([
        [0, L.plinthH + 0.04 * S],
        [L.rBasinOuter, L.plinthH + 0.04 * S],
        [L.rBasinOuter * 0.99, L.plinthH + L.basinWallH - 0.05 * S],
        [L.rBasinOuter * 0.95, L.plinthH + L.basinWallH],
        [L.rBasinInner + 0.06 * S, L.plinthH + L.basinWallH],
        [L.rBasinInner, L.plinthH + L.basinWallH - 0.08 * S],
        [L.rBasinInner, L.benchY + 0.05 * S],
        [L.rBasinInner * 0.72, L.benchY + 0.05 * S],
        [L.rBasinInner * 0.68, L.plinthH + 0.14 * S],
        [0, L.plinthH + 0.14 * S]
    ], 28);
    const basinMesh = markNamedPart(makeMesh('onsen_stone_basin', basinGeo, matBoulderAlt));
    animGroup.add(basinMesh);

    const waterGeo = makeLatheProfile([
        [0, L.waterY - 0.06 * S],
        [L.rBasinInner + 0.03 * S, L.waterY - 0.06 * S],
        [L.rBasinInner + 0.03 * S, L.waterY],
        [0, L.waterY]
    ], 28);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);

    // 3. Natural Ring of Chunky River Boulders (leaving +Z front entry clear)
    const boulderCount = 13;
    const boulderRingR = L.rPool + 0.04 * S;
    for (let i = 0; i < boulderCount; i++) {
        const ang = (i / boulderCount) * Math.PI * 2;
        if (Math.sin(ang) > 0.78 && Math.abs(Math.cos(ang)) < 0.42) continue;
        const isRear = Math.sin(ang) < -0.25;
        const rB = (isRear ? 0.42 : 0.31) * S * (0.88 + rand() * 0.26);
        const bx = Math.cos(ang) * boulderRingR;
        const bz = Math.sin(ang) * boulderRingR;
        const bGeo = makeSmoothBlob(rB, {
            wSeg: 10, hSeg: 8, amp: 0.13,
            scaleX: 1.18 + rand() * 0.22,
            scaleY: (isRear ? 0.88 : 0.68) + rand() * 0.18,
            scaleZ: 1.05 + rand() * 0.22,
            seed: 101 + i * 17
        });
        const bMesh = makeMesh(`onsen_rim_boulder_${i + 1}`, bGeo, i % 3 === 0 ? matBoulderAlt : matBoulder);
        bMesh.position.set(bx, L.plinthH + rB * 0.56, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.12, ang + rand() * 0.8, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
    }

    // 4. Front Entry Hinoki Duckboard Deck, Stepping Stones & Bath Stool (+Z)
    const deckZ = L.rPool + 0.28 * S;
    const deckBaseY = L.plinthH + 0.05 * S;
    const deckFrame = markNamedPart(makeMesh('onsen_entry_deck_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH * 0.55, L.deckD * 0.82, 0.02 * S, 1, 2.5)), matDarkWood));
    deckFrame.position.set(0, deckBaseY + L.deckH * 0.25, deckZ);
    animGroup.add(deckFrame);

    const plankCount = 5;
    const plankD = (L.deckD / plankCount) * 0.84;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.04 * S, L.deckH * 0.55, plankD, 0.015 * S, 1, 2.5));
    for (let p = 0; p < plankCount; p++) {
        const pz = deckZ - L.deckD * 0.42 + (p / (plankCount - 1)) * L.deckD * 0.84;
        const plank = makeMesh(`onsen_deck_plank_${p + 1}`, plankGeo, matWood);
        plank.position.set(0, deckBaseY + L.deckH * 0.72, pz);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const stepGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 7, amp: 0.09, scaleX: 1.35, scaleY: 0.34, scaleZ: 0.95, seed: 33 });
    for (const [si, sx, sz] of [[1, -0.22 * S, deckZ - L.deckD * 0.62], [2, 0.26 * S, deckZ - L.deckD * 0.78]]) {
        const step = makeMesh(`onsen_step_stone_${si}`, stepGeo, matBoulder);
        step.position.set(sx, L.plinthH + 0.16 * S, sz);
        step.rotation.y = (si === 1 ? 0.25 : -0.32);
        animGroup.add(step);
    }
    stepGeo.dispose();

    const stoolX = -L.deckW * 0.32;
    const stoolZ = deckZ + 0.04 * S;
    const stoolY = deckBaseY + L.deckH;
    const stoolTop = markNamedPart(makeMesh('onsen_bath_stool_top', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.055 * S, 0.24 * S, 0.018 * S, 2, 2.5)), matWood));
    stoolTop.position.set(stoolX, stoolY + 0.22 * S, stoolZ);
    animGroup.add(stoolTop);
    const stoolLegGeo = makeRoundedBox(0.055 * S, 0.23 * S, 0.20 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-0.12 * S, 0.12 * S]) {
        const leg = makeMesh(`onsen_stool_leg_${sx > 0 ? 'l' : 'r'}`, stoolLegGeo, matDarkWood);
        leg.position.set(stoolX + sx, stoolY + 0.11 * S, stoolZ);
        animGroup.add(leg);
    }
    stoolLegGeo.dispose();

    // 5. Gnarled Miniature Japanese Maple Tree (Asymmetric Back-Left Bank)
    const treeAng = -Math.PI * 0.74;
    const treeDist = L.rPool + 0.34 * S;
    const treeX = Math.cos(treeAng) * treeDist;
    const treeZ = Math.sin(treeAng) * treeDist;
    const tree = makeBranchingTree('onsen_maple_tree', matBark, {
        trunkHeight: 1.55 * S, baseRadius: 0.17 * S, rootFlare: 1.65,
        branchCount: 4, subBranches: 2, lean: 0.22, seed: 42
    });
    tree.group.position.set(treeX, L.plinthH - 0.02 * S, treeZ);
    tree.group.rotation.y = 0.55;
    animGroup.add(tree.group);

    const canopyTips = tree.branchTips.slice(0, 5);
    for (let c = 0; c < canopyTips.length; c++) {
        const tip = canopyTips[c];
        const rLeaf = (0.44 - c * 0.03) * S;
        const puffGeo = makeSmoothBlob(rLeaf, {
            wSeg: 10, hSeg: 8, amp: 0.14,
            scaleX: 1.32, scaleY: 0.72, scaleZ: 1.18, seed: 200 + c * 19
        });
        const puff = makeMesh(`onsen_maple_canopy_${c + 1}`, puffGeo, c % 2 === 0 ? matFoliage : matFoliageAlt);
        puff.position.set(tip.pos[0], tip.pos[1] + 0.08 * S, tip.pos[2]);
        tree.group.add(puff);
    }

    // 6. Moss Pillows & Floating Maple Blossoms
    const mossPuffGeo = makeSmoothBlob(0.24 * S, { wSeg: 9, hSeg: 7, amp: 0.13, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 77 });
    for (const [mi, ma, mr] of [
        [1, Math.PI * 0.26, L.rPool + 0.38 * S],
        [2, Math.PI * 0.76, L.rPool + 0.36 * S],
        [3, -Math.PI * 0.18, L.rPool + 0.42 * S],
        [4, -Math.PI * 0.88, L.rPool + 0.38 * S]
    ]) {
        const mp = makeMesh(`onsen_moss_cushion_${mi}`, mossPuffGeo, matMoss);
        mp.position.set(Math.cos(ma) * mr, L.plinthH + 0.10 * S, Math.sin(ma) * mr);
        mp.rotation.y = ma;
        animGroup.add(mp);
    }
    mossPuffGeo.dispose();

    const petalGeo = makeSmoothBlob(0.065 * S, { wSeg: 7, hSeg: 5, amp: 0.08, scaleX: 1.3, scaleY: 0.25, scaleZ: 1.0, seed: 91 });
    for (const [pi, px, pz] of [
        [1, -0.45 * S, 0.35 * S],
        [2, 0.58 * S, -0.28 * S],
        [3, -0.18 * S, -0.62 * S]
    ]) {
        const petal = makeMesh(`onsen_floating_leaf_${pi}`, petalGeo, pi === 2 ? matFoliageAlt : matFoliage, false);
        petal.position.set(px, L.waterY + 0.008 * S, pz);
        petal.rotation.y = pi * 1.1;
        animGroup.add(petal);
    }
    petalGeo.dispose();

    // 7. Structure Knob A: Bamboo Privacy Screen + Shingled Eaves + Stone Toro Lantern
    let roofMountY = L.plinthH + 1.85 * S;
    let roofMountX = treeX;
    let roofMountZ = treeZ;

    if (hasLanternAndScreen) {
        const screenGroup = markNamedPart(new THREE.Group());
        screenGroup.name = 'onsen_bamboo_screen';
        const screenZ = -(L.rPool + 0.42 * S);
        screenGroup.position.set(0.28 * S, L.plinthH, screenZ);
        animGroup.add(screenGroup);

        const screenPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.screenH, 0.14 * S, 0.025 * S, 1, 2.5));
        for (const [si, sx] of [[1, -L.screenW * 0.48], [2, 0], [3, L.screenW * 0.48]]) {
            const post = makeMesh(`screen_post_${si}`, screenPostGeo, matDarkWood);
            post.position.set(sx, L.screenH * 0.5 - 0.04 * S, 0);
            screenGroup.add(post);
        }
        screenPostGeo.dispose();

        const railGeo = makeRoundedBox(L.screenW + 0.08 * S, 0.09 * S, 0.10 * S, 0.02 * S, 1, 2.5);
        for (const [ri, ry] of [[1, 0.28 * S], [2, L.screenH * 0.55], [3, L.screenH - 0.14 * S]]) {
            const rail = makeMesh(`screen_rail_${ri}`, railGeo, matDarkWood);
            rail.position.set(0, ry, 0.02 * S);
            screenGroup.add(rail);
        }
        railGeo.dispose();

        const culmCount = 11;
        const culmGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.045 * S, L.screenH * 0.32], [0.052 * S, L.screenH * 0.34],
            [0.043 * S, L.screenH * 0.36], [0.044 * S, L.screenH * 0.66], [0.050 * S, L.screenH * 0.68],
            [0.041 * S, L.screenH * 0.70], [0.040 * S, L.screenH - 0.12 * S], [0, L.screenH - 0.12 * S]
        ], 8);
        for (let c = 0; c < culmCount; c++) {
            const cx = -L.screenW * 0.42 + (c / (culmCount - 1)) * L.screenW * 0.84;
            if (Math.abs(cx) < 0.08 * S) continue;
            const culm = makeMesh(`screen_bamboo_${c + 1}`, culmGeo, matBamboo);
            culm.position.set(cx, -0.02 * S, -0.01 * S);
            screenGroup.add(culm);
        }
        culmGeo.dispose();

        const eavesRoof = markNamedPart(makeMesh('screen_flared_eaves', makeFlaredRoof(L.screenW + 0.38 * S, 0.42 * S, 0.76 * S, 0.09 * S, L.roofSag * S, { ridgeAxis: 'x' }), matRoof));
        eavesRoof.position.set(0, L.screenH - 0.10 * S, 0.04 * S);
        screenGroup.add(eavesRoof);

        const ridgeCap = makeMesh('screen_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.44 * S, 0.12 * S, 0.13 * S, 0.025 * S, 2, 2.5)), matDarkWood);
        ridgeCap.position.set(0, L.screenH + 0.33 * S, 0.04 * S);
        screenGroup.add(ridgeCap);

        const plaqueBoard = markNamedPart(makeMesh('onsen_wooden_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.42 * S, 0.07 * S, 0.018 * S, 2, 2.5)), matWood));
        plaqueBoard.position.set(0.38 * S, L.screenH * 0.64, 0.085 * S);
        screenGroup.add(plaqueBoard);

        const plaqueMat = makeCanvasDecal('mat_onsen_plaque_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.darkWood, primaryColor: '#F5E4C3', accentColor: pal.foliage });
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 124px serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ONSEN', w * 0.5, h * 0.52, w * 0.78);
        }, { width: 512, height: 256, roughness: 0.44, metalness: 0.06 });
        mountSurfaceDecal('onsen_plaque_emblem', plaqueBoard, plaqueMat, [0.62 * S, 0.32 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: screenGroup });

        roofMountX = screenGroup.position.x;
        roofMountY = L.plinthH + L.screenH + 0.42 * S;
        roofMountZ = screenGroup.position.z;

        // Carved Stone Toro Lantern (Front-Left Rim, strictly inside plinth radius)
        const lantAng = Math.PI * 0.24;
        const lantDist = L.rPool + 0.40 * S;
        const lantX = Math.cos(lantAng) * lantDist;
        const lantZ = Math.sin(lantAng) * lantDist;
        const lantGroup = markNamedPart(new THREE.Group());
        lantGroup.name = 'onsen_stone_lantern';
        lantGroup.position.set(lantX, L.plinthH, lantZ);
        animGroup.add(lantGroup);

        const lantPedestalGeo = makeLatheProfile([
            [0, -0.04 * S],
            [0.24 * S, -0.04 * S],
            [0.22 * S, 0.14 * S],
            [0.13 * S, 0.22 * S],
            [0.10 * S, 0.58 * S],
            [0.20 * S, 0.68 * S],
            [0.22 * S, 0.76 * S],
            [0, 0.76 * S]
        ], 10);
        const lantPedestal = makeMesh('lantern_pedestal', lantPedestalGeo, matBoulder);
        lantGroup.add(lantPedestal);

        const lantCore = markNamedPart(makeMesh('beacon_core', makeRoundedBox(0.24 * S, 0.30 * S, 0.24 * S, 0.03 * S, 2, 2.4), matLanternGlow, false));
        lantCore.position.set(0, 0.90 * S, 0);
        lantGroup.add(lantCore);

        const lantPillarGeo = makeRoundedBox(0.045 * S, 0.32 * S, 0.045 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-0.125 * S, 0.125 * S]) {
            for (const sz of [-0.125 * S, 0.125 * S]) {
                const lp = makeMesh(`lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lantPillarGeo, matBoulderAlt);
                lp.position.set(sx, 0.90 * S, sz);
                lantGroup.add(lp);
            }
        }
        lantPillarGeo.dispose();

        const lantRoofGeo = makeLatheProfile([
            [0, 1.04 * S],
            [0.34 * S, 1.04 * S],
            [0.36 * S, 1.10 * S],
            [0.20 * S, 1.24 * S],
            [0.09 * S, 1.30 * S],
            [0.06 * S, 1.36 * S],
            [0, L.lanternH]
        ], 8);
        const lantRoof = makeMesh('lantern_pagoda_cap', lantRoofGeo, matBoulder);
        lantGroup.add(lantRoof);
    }

    // 8. Structure Knob B: Bamboo Kakehi Water Spout, Hinoki Bath Bucket & Rising Steam
    if (hasSteamAndSpout) {
        const spoutAng = -Math.PI * 0.24;
        const spoutDist = L.rPool + 0.18 * S;
        const sx0 = Math.cos(spoutAng) * (spoutDist + 0.34 * S);
        const sz0 = Math.sin(spoutAng) * (spoutDist + 0.34 * S);
        const sx1 = Math.cos(spoutAng) * (L.rBasinInner - 0.10 * S);
        const sz1 = Math.sin(spoutAng) * (L.rBasinInner - 0.10 * S);

        const cairnGeo = makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 1.08, scaleZ: 1.15, seed: 55 });
        const cairn = markNamedPart(makeMesh('onsen_spout_cairn', cairnGeo, matBoulderAlt));
        cairn.position.set(sx0, L.plinthH + 0.34 * S, sz0);
        animGroup.add(cairn);

        const spoutPts = [
            [sx0, L.plinthH + 0.72 * S, sz0],
            [(sx0 + sx1) * 0.5, L.plinthH + 0.66 * S, (sz0 + sz1) * 0.5],
            [sx1, L.plinthH + 0.58 * S, sz1]
        ];
        const spoutPipe = markNamedPart(makeMesh('onsen_bamboo_spout', makeTaperedTube(spoutPts, [0.078 * S, 0.072 * S, 0.066 * S], 12, 10), matBamboo));
        animGroup.add(spoutPipe);

        makeStrutBetween('spout_prop_a', [sx0 + 0.14 * S, L.plinthH, sz0 + 0.12 * S], [(sx0 + sx1) * 0.5, L.plinthH + 0.66 * S, (sz0 + sz1) * 0.5], 0.032 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('spout_prop_b', [sx0 - 0.14 * S, L.plinthH, sz0 - 0.12 * S], [(sx0 + sx1) * 0.5, L.plinthH + 0.66 * S, (sz0 + sz1) * 0.5], 0.032 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });

        const splashX = Math.cos(spoutAng) * (L.rBasinInner - 0.24 * S);
        const splashZ = Math.sin(spoutAng) * (L.rBasinInner - 0.24 * S);
        const streamPts = [
            [sx1, L.plinthH + 0.56 * S, sz1],
            [(sx1 + splashX) * 0.5, L.plinthH + 0.45 * S, (sz1 + splashZ) * 0.5],
            [splashX, L.waterY - 0.03 * S, splashZ]
        ];
        const waterStream = makeMesh('onsen_water_stream', makeTaperedTube(streamPts, [0.042 * S, 0.036 * S, 0.052 * S], 10, 8), matWater, false);
        animGroup.add(waterStream);

        // Hinoki Wooden Bucket + Brass Hoops + Folded Towel on Entry Deck
        const bucketX = L.deckW * 0.30;
        const bucketZ = deckZ - 0.02 * S;
        const bucketY = deckBaseY + L.deckH;
        const bucketGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.155 * S, 0.22 * S],
            [0.135 * S, 0.22 * S], [0.115 * S, 0.04 * S], [0, 0.04 * S]
        ], 14);
        const bucketMesh = markNamedPart(makeMesh('onsen_hinoki_bucket', bucketGeo, matWood));
        bucketMesh.position.set(bucketX, bucketY - 0.005 * S, bucketZ);
        animGroup.add(bucketMesh);

        const hoopGeo = makeLatheProfile([
            [0.138 * S, 0.05 * S], [0.146 * S, 0.05 * S], [0.148 * S, 0.075 * S], [0.140 * S, 0.075 * S]
        ], 14);
        const hoopBot = makeMesh('bucket_brass_hoop', hoopGeo, matBrass);
        hoopBot.position.set(bucketX, bucketY, bucketZ);
        animGroup.add(hoopBot);

        const towelMesh = makeMesh('onsen_folded_towel', makeRoundedBox(0.28 * S, 0.065 * S, 0.20 * S, 0.022 * S, 2, 2.3), matCloth);
        towelMesh.position.set(stoolX, stoolY + 0.275 * S, stoolZ);
        towelMesh.rotation.y = 0.18;
        animGroup.add(towelMesh);

        // Stylized Vinyl Cloud-Puff Steam Wisps (explicit allowFloat)
        for (const [wi, wx, wy, wz, wr] of [
            [1, -0.35 * S, L.waterY + 0.42 * S, -0.15 * S, 0.24 * S],
            [2, 0.28 * S, L.waterY + 0.56 * S, -0.38 * S, 0.28 * S],
            [3, 0.08 * S, L.waterY + 0.36 * S, 0.22 * S, 0.20 * S]
        ]) {
            const steamGeo = makeSmoothBlob(wr, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.15, seed: 300 + wi * 23 });
            const steam = makeMesh(`onsen_steam_puff_${wi}`, steamGeo, matSteam, false);
            steam.position.set(wx, wy, wz);
            steam.userData.allowFloat = true;
            animGroup.add(steam);
        }
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckBaseY + L.deckH, deckZ + L.deckD * 0.48], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [roofMountX, roofMountY, roofMountZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('seat_point_1', animGroup, [-L.rBasinInner * 0.46, L.benchY + 0.05 * S, -0.22 * S], [0, 0.35, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.rBasinInner * 0.46, L.benchY + 0.05 * S, -0.18 * S], [0, -0.35, 0], { accepts: ['character_rider'] });

    addAutoCollider([plinthMesh, basinMesh], { name: 'col_onsen_basin', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasLanternAndScreen) {
        addAutoCollider(animGroup, { name: 'col_onsen_full', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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