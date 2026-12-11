// Asset: cherry_blossom_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi miniature diorama
export const meta = {
    id: 'cherry_blossom_tree',
    name: 'Cherry Blossom Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_canopy', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'sakura', 'cherry_blossom', 'nature', 'spring', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_sakura', options: ['spring_sakura', 'twilight_blush', 'golden_autumn', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.2, max: 3.8, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 5, min: 3, max: 6, step: 1 },
        hasLanternAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Spring Sakura',
            values: { season: 'spring_sakura', accentColor: '', trunkHeight: 3.0, foliageSpread: 1.0, canopyTiers: 5, hasLanternAndRocks: true, nightMode: false }
        },
        compact_min: {
            label: 'Young Sapling',
            values: { season: 'spring_sakura', accentColor: '', trunkHeight: 2.2, foliageSpread: 0.8, canopyTiers: 3, hasLanternAndRocks: false, nightMode: false }
        },
        grand_max: {
            label: 'Ancient Sakura',
            values: { season: 'twilight_blush', accentColor: '', trunkHeight: 3.8, foliageSpread: 1.25, canopyTiers: 6, hasLanternAndRocks: true, nightMode: false }
        },
        night_or_state: {
            label: 'Yozakura Night',
            values: { season: 'twilight_blush', accentColor: '#FF9E2C', trunkHeight: 3.2, foliageSpread: 1.05, canopyTiers: 5, hasLanternAndRocks: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Autumn Grove',
            values: { season: 'golden_autumn', accentColor: '#FF9E2C', trunkHeight: 2.6, foliageSpread: 1.15, canopyTiers: 4, hasLanternAndRocks: false, nightMode: false }
        }
    },
    relatedAssets: ['stone_garden_lantern', 'wooden_garden_bridge', 'koi_pond_diorama', 'mossy_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeBranchingTree, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_sakura', 'twilight_blush', 'golden_autumn', 'winter_frost'], 'spring_sakura');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.2, 3.8, 3.0);
    const foliageSpread = clamp(options.foliageSpread, 0.75, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 3, 6, 5);
    const hasLanternAndRocks = options.hasLanternAndRocks !== undefined ? Boolean(options.hasLanternAndRocks) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, canopyTiers, hasLanternAndRocks, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        spring_sakura: {
            bark: '#5B3E31', blossomMain: '#F6A6C1', blossomLight: '#FFD9E8', blossomDeep: '#DF7298',
            moss: '#5CA64A', soil: '#6D513B', stone: '#7C848E', glow: '#FF9E2C', grassTip: '#7BC85C'
        },
        twilight_blush: {
            bark: '#4A3430', blossomMain: '#E889B5', blossomLight: '#FBC7DE', blossomDeep: '#BD5288',
            moss: '#467D4E', soil: '#594238', stone: '#6A717D', glow: '#FFB142', grassTip: '#64A26B'
        },
        golden_autumn: {
            bark: '#5A3B28', blossomMain: '#E88B42', blossomLight: '#F7C26B', blossomDeep: '#C4532E',
            moss: '#7B8A3C', soil: '#6B4C35', stone: '#807C76', glow: '#FF9E2C', grassTip: '#A5A84A'
        },
        winter_frost: {
            bark: '#4D4544', blossomMain: '#EBF2FA', blossomLight: '#FFFFFF', blossomDeep: '#BDD3EA',
            moss: '#7B988C', soil: '#5A585A', stone: '#8B949E', glow: '#66D9FF', grassTip: '#A4BEB4'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_sakura;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hRatio = trunkHeight / 3.0;
    const L = strictLayout({
        hRatio,
        trunkH: trunkHeight,
        spread: foliageSpread,
        canopyTiers,
        hasLanternAndRocks,
        rPlinthBase: (1.55 + 0.25 * hRatio) * (0.92 + 0.08 * foliageSpread),
        plinthSoilH: 0.17,
        plinthMossH: 0.14,
        plinthTopY: 0.29,
        rTrunkBase: 0.28 + 0.06 * hRatio,
        rCanopyPuff: 0.86 * foliageSpread * (0.88 + 0.12 * hRatio),
        rCanopyCol: 1.85 * foliageSpread * (0.88 + 0.12 * hRatio),
        lanternScale: 0.92 + 0.08 * hRatio
    });

    const matBark = makeMat('mat_sakura_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm', aoBottom: 0.58, aoTop: 1.02
    });
    const matBlossomMain = makeMat('mat_sakura_blossom_main', 'primary_surface', {
        color: pal.blossomMain, roughness: 0.54, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.06
    });
    const matBlossomLight = makeMat('mat_sakura_blossom_light', 'secondary_trim', {
        color: pal.blossomLight, roughness: 0.48, metalness: 0.02, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.08
    });
    const matBlossomDeep = makeMat('mat_sakura_blossom_deep', 'cloth_accent', {
        color: pal.blossomDeep, roughness: 0.60, metalness: 0.02, aoMode: 'warm', aoBottom: 0.68, aoTop: 1.02
    });
    const matMoss = makeMat('mat_sakura_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.85, metalness: 0.02, aoMode: 'warm', aoBottom: 0.66, aoTop: 1.04
    });
    const matSoil = makeMat('mat_sakura_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.01, microKind: 'stone', aoBottom: 0.62
    });
    const matStone = makeMat('mat_sakura_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRope = makeMat('mat_sakura_rope', 'cloth_accent', {
        color: '#D8B774', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPaper = makeMat('mat_sakura_paper', 'secondary_trim', {
        color: '#FFF8EC', roughness: 0.62, metalness: 0.01
    });
    const matWood = makeMat('mat_sakura_wood', 'wood_natural', {
        color: '#7A5132', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_sakura_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCeramic = makeMat('mat_sakura_ceramic', 'secondary_trim', {
        color: '#F2F6FA', roughness: 0.14, metalness: 0.16, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_sakura_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: seed + 17, baseColor: pal.moss, tipColor: pal.grassTip
    });
    const matGrassCard = makeMat('mat_sakura_grass_card', 'primary_surface', {
        map: grassTex, alphaTest: 0.35, roughness: 0.78, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48, aoTop: 1.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_sakura;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sakura_bark) matByName.mat_sakura_bark.color.set(p.bark);
        if (matByName.mat_sakura_blossom_main) matByName.mat_sakura_blossom_main.color.set(p.blossomMain);
        if (matByName.mat_sakura_blossom_light) matByName.mat_sakura_blossom_light.color.set(p.blossomLight);
        if (matByName.mat_sakura_blossom_deep) matByName.mat_sakura_blossom_deep.color.set(p.blossomDeep);
        if (matByName.mat_sakura_moss) matByName.mat_sakura_moss.color.set(p.moss);
        if (matByName.mat_sakura_soil) matByName.mat_sakura_soil.color.set(p.soil);
        if (matByName.mat_sakura_stone) matByName.mat_sakura_stone.color.set(p.stone);
        if (matByName.mat_sakura_glow) {
            matByName.mat_sakura_glow.color.set(g);
            setDayEmissive(matByName.mat_sakura_glow, g, 0.24);
            setNightEmissive(matByName.mat_sakura_glow, g, 1.50);
        }
    });

    // 1. Two-tier rounded vinyl diorama plinth (soil base + stepped mossy turf cap)
    const rSoil = L.rPlinthBase;
    const soilGeo = makeLatheProfile([
        [0, 0], [rSoil * 0.96, 0], [rSoil, L.plinthSoilH * 0.42],
        [rSoil * 0.97, L.plinthSoilH], [0, L.plinthSoilH]
    ], lodSeg(24, 16), null, 45);
    const plinthSoil = markNamedPart(makeMesh('sakura_plinth_soil', soilGeo, matSoil));
    animGroup.add(plinthSoil);

    const rMoss = rSoil - 0.045;
    const mossGeo = makeLatheProfile([
        [0, L.plinthSoilH - 0.02], [rMoss * 0.97, L.plinthSoilH - 0.02],
        [rMoss * 1.01, L.plinthSoilH + L.plinthMossH * 0.48],
        [rMoss * 0.92, L.plinthTopY], [rMoss * 0.45, L.plinthTopY + 0.055],
        [0, L.plinthTopY + 0.075]
    ], lodSeg(24, 16), null, 55);
    const plinthMoss = markNamedPart(makeMesh('sakura_plinth_moss', mossGeo, matMoss));
    animGroup.add(plinthMoss);

    // 2. Branching flared-root sakura trunk + sculpted surface roots
    const tree = makeBranchingTree('sakura_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: Math.min(6, Math.max(4, L.canopyTiers)),
        subBranches: 2,
        lean: 0.14,
        seed: seed + 11
    });
    tree.group.position.set(0, L.plinthTopY + 0.02, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const rootAngles = [0.35, 1.85, 3.35, 4.95];
    for (const [ri, ang] of rootAngles.entries()) {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rLen = L.rTrunkBase * (2.25 + 0.35 * (ri % 2));
        const rPts = [
            [ca * L.rTrunkBase * 0.48, L.plinthTopY + 0.34, sa * L.rTrunkBase * 0.48],
            [ca * (L.rTrunkBase + rLen * 0.45), L.plinthTopY + 0.15, sa * (L.rTrunkBase + rLen * 0.45)],
            [ca * (L.rTrunkBase + rLen), L.plinthTopY - 0.02, sa * (L.rTrunkBase + rLen)]
        ];
        const rootGeo = makeTaperedTube(rPts, [L.rTrunkBase * 0.36, L.rTrunkBase * 0.24, L.rTrunkBase * 0.09], lodSeg(8, 6), lodSeg(7, 6));
        const rootMesh = makeMesh(`sakura_root_${ri + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    // 3. Shimenawa braided shrine rope & zigzag paper shide charms around trunk waist
    const ropeY = L.plinthTopY + L.trunkH * 0.34;
    const rRopeRing = L.rTrunkBase * 0.94;
    const ropePts = [];
    const ropeSegs = 16;
    for (let i = 0; i <= ropeSegs; i++) {
        const a = (i / ropeSegs) * Math.PI * 2;
        const bulge = 1 + 0.10 * Math.cos(a);
        ropePts.push([Math.sin(a) * rRopeRing * bulge, ropeY + Math.sin(a * 2) * 0.015, Math.cos(a) * rRopeRing * bulge]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.048, lodSeg(18, 12), lodSeg(7, 6), { closed: true });
    const shimenawa = markNamedPart(makeMesh('sakura_shimenawa_rope', ropeGeo, matRope));
    animGroup.add(shimenawa);

    const shideShape = [
        [-0.032, 0], [0.032, 0], [0.024, -0.065], [0.044, -0.082],
        [0.018, -0.155], [0.036, -0.172], [0.0, -0.245],
        [-0.032, -0.172], [-0.014, -0.155], [-0.040, -0.082], [-0.022, -0.065]
    ];
    const shideGeo = makeBeveledExtrude(shideShape, 0.014, 0.003, { cornerRadius: 0.004 });
    for (const [si, aDeg] of [-38, 0, 38].entries()) {
        const rad = aDeg * Math.PI / 180;
        const shide = makeMesh(`sakura_shide_${si + 1}`, shideGeo, matPaper);
        shide.position.set(Math.sin(rad) * (rRopeRing * 1.12), ropeY - 0.025, Math.cos(rad) * (rRopeRing * 1.12));
        shide.rotation.set(0.14, rad, (rand() - 0.5) * 0.12);
        animGroup.add(shide);
    }
    shideGeo.dispose();

    // 4. Layered vinyl_chibi cloud-puff sakura canopy clusters
    const blossomMats = [matBlossomMain, matBlossomLight, matBlossomDeep];
    const tips = tree.branchTips || [];
    const canopyCenterWorld = [
        tree.canopyCenter[0],
        tree.canopyCenter[1] + L.plinthTopY + 0.02,
        tree.canopyCenter[2]
    ];

    const crownGeo = makeSmoothBlob(L.rCanopyPuff * 1.16, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.11, freq: 2.2,
        scaleX: 1.28, scaleY: 0.72, scaleZ: 1.22, seed: seed + 31
    });
    const crownMesh = markNamedPart(makeMesh('sakura_canopy_crown', crownGeo, matBlossomMain));
    crownMesh.position.set(canopyCenterWorld[0], canopyCenterWorld[1] + 0.42 * L.hRatio, canopyCenterWorld[2]);
    animGroup.add(crownMesh);

    const tierCount = L.canopyTiers;
    for (let i = 0; i < tierCount; i++) {
        const tip = tips.length > 0 ? tips[i % tips.length] : null;
        const ang = (i / tierCount) * Math.PI * 2 + 0.35;
        const dist = L.rCanopyPuff * (1.05 + 0.18 * (i % 2));
        const px = tip ? tip.pos[0] * (0.92 + 0.18 * L.spread) : Math.cos(ang) * dist;
        const py = tip ? (tip.pos[1] + L.plinthTopY + 0.08) : (canopyCenterWorld[1] - 0.15 + (i % 3) * 0.24);
        const pz = tip ? tip.pos[2] * (0.92 + 0.18 * L.spread) : Math.sin(ang) * dist;
        const rPuff = L.rCanopyPuff * (0.86 + 0.14 * ((i + 1) % 2));
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: lodSeg(13, 9), hSeg: lodSeg(9, 7), amp: 0.13, freq: 2.4,
            scaleX: 1.22, scaleY: 0.68, scaleZ: 1.16, seed: seed + 50 + i * 7
        });
        const puff = markNamedPart(makeMesh(`sakura_canopy_puff_${i + 1}`, puffGeo, blossomMats[i % 3]));
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        animGroup.add(puff);

        // Secondary tucked highlight puff for rich cloud-billow depth
        const subGeo = makeSmoothBlob(rPuff * 0.62, {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.11, freq: 2.6,
            scaleX: 1.18, scaleY: 0.74, scaleZ: 1.12, seed: seed + 90 + i * 11
        });
        const subMat = blossomMats[(i + 1) % 3];
        const sub = makeMesh(`sakura_canopy_accent_${i + 1}`, subGeo, subMat);
        sub.position.set(px * 0.72 + Math.cos(ang + 0.7) * 0.34, py + 0.30, pz * 0.72 + Math.sin(ang + 0.7) * 0.34);
        animGroup.add(sub);
    }

    // 5. Fallen sakura blossom petal mounds & grounded grass tufts on plinth
    const petalGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.4, scaleY: 0.32, scaleZ: 1.2, seed: seed + 131 });
    const petalSpots = [
        [0.52, 0.86], [-0.62, 0.74], [0.84, -0.36], [-0.88, -0.28],
        [0.14, 1.05], [-0.25, -0.92], [0.68, 0.42], [-0.46, 0.35]
    ];
    for (const [pi, [ux, uz]] of petalSpots.entries()) {
        const px = ux * (rMoss * 0.76);
        const pz = uz * (rMoss * 0.76);
        const pScale = 0.75 + 0.5 * ((pi * 3) % 4) / 3;
        const pMesh = makeMesh(`sakura_fallen_petals_${pi + 1}`, petalGeo, blossomMats[pi % 2]);
        pMesh.position.set(px, L.plinthTopY + 0.025, pz);
        pMesh.scale.set(pScale, pScale, pScale);
        pMesh.rotation.y = pi * 0.85;
        animGroup.add(pMesh);
    }
    petalGeo.dispose();

    const grassSpots = [
        [-0.78, 0.48], [0.76, -0.58], [-0.42, -0.78], [0.36, 0.72]
    ];
    for (const [gi, [gx, gz]] of grassSpots.entries()) {
        const tuft = makeGroundFoliageClump(`sakura_grass_tuft_${gi + 1}`, matGrassCard, {
            blades: 5, width: 0.28, height: 0.26 + 0.05 * (gi % 2), tiltDeg: 18
        });
        tuft.position.set(gx * rMoss * 0.74, L.plinthTopY + 0.01, gz * rMoss * 0.74);
        tuft.rotation.y = gi * 1.4;
        animGroup.add(tuft);
    }

    // 6. Hanging ceramic wind chime (furin) from a forward-left branch
    const chimeX = -0.62 * L.spread;
    const chimeTopY = L.plinthTopY + L.trunkH * 0.78;
    const chimeZ = 0.58 * L.spread;
    makeStrutBetween('sakura_chime_cord', [chimeX, chimeTopY + 0.26, chimeZ], [chimeX, chimeTopY - 0.06, chimeZ], 0.008, matBrass, { parent: animGroup, embed: 0.015 });
    const bellGeo = makeLatheProfile([
        [0, 0.0], [0.065, 0.0], [0.072, 0.05], [0.058, 0.11], [0.024, 0.14], [0, 0.145]
    ], lodSeg(14, 10), null, 40);
    const chimeBell = markNamedPart(makeMesh('sakura_chime_bell', bellGeo, matCeramic));
    chimeBell.position.set(chimeX, chimeTopY - 0.18, chimeZ);
    animGroup.add(chimeBell);

    const chimeCoreGeo = makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.04 });
    const chimeCore = makeMesh('sakura_chime_core', chimeCoreGeo, matGlow, false);
    chimeCore.position.set(chimeX, chimeTopY - 0.16, chimeZ);
    animGroup.add(chimeCore);

    const stripGeo = makeRoundedBox(0.055, 0.24, 0.008, 0.003, 1, 2.5);
    const chimeStrip = makeMesh('sakura_chime_tanzaku', stripGeo, matBlossomDeep);
    chimeStrip.position.set(chimeX, chimeTopY - 0.34, chimeZ);
    chimeStrip.rotation.set(0.08, 0.35, -0.05);
    animGroup.add(chimeStrip);
    makeStrutBetween('sakura_chime_tail_cord', [chimeX, chimeTopY - 0.16, chimeZ], [chimeX, chimeTopY - 0.24, chimeZ], 0.005, matBrass, { parent: animGroup, embed: 0.01 });

    // 7. Hero Asymmetric Diorama Accents: Stone Garden Lantern (Toro), Mossy Boulders & Garden Plaque
    if (L.hasLanternAndRocks) {
        const ls = L.lanternScale;
        const lanternX = Math.min(rMoss - 0.38 * ls, 0.88 * ls);
        const lanternZ = Math.min(rMoss - 0.38 * ls, 0.62 * ls);
        const lBaseY = L.plinthTopY - 0.02;

        const lFootGeo = makeLatheProfile([
            [0, 0], [0.24 * ls, 0], [0.22 * ls, 0.09 * ls], [0.15 * ls, 0.16 * ls], [0, 0.16 * ls]
        ], 8, null, 35);
        const lFoot = markNamedPart(makeMesh('sakura_lantern_base', lFootGeo, matStone));
        lFoot.position.set(lanternX, lBaseY, lanternZ);
        animGroup.add(lFoot);

        const shaftH = 0.52 * ls;
        const lShaft = makeMesh('sakura_lantern_shaft', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * ls, shaftH, 0.16 * ls, 0.03 * ls, 2, 2.5, 0.86)), matStone);
        lShaft.position.set(lanternX, lBaseY + 0.14 * ls + shaftH * 0.5, lanternZ);
        animGroup.add(lShaft);

        const platY = lBaseY + 0.14 * ls + shaftH - 0.02 * ls;
        const lPlatGeo = makeLatheProfile([
            [0, 0], [0.13 * ls, 0], [0.26 * ls, 0.09 * ls], [0.24 * ls, 0.14 * ls], [0, 0.14 * ls]
        ], 6, null, 30);
        const lPlat = makeMesh('sakura_lantern_platform', lPlatGeo, matStone);
        lPlat.position.set(lanternX, platY, lanternZ);
        animGroup.add(lPlat);

        const boxY = platY + 0.13 * ls;
        const boxH = 0.28 * ls;
        const lCore = markNamedPart(makeMesh('sakura_lantern_glow_core', makeRoundedBox(0.17 * ls, boxH * 0.82, 0.17 * ls, 0.03 * ls, 2, 2.5), matGlow, false));
        lCore.position.set(lanternX, boxY + boxH * 0.5, lanternZ);
        animGroup.add(lCore);

        const mullionGeo = makeRoundedBox(0.048 * ls, boxH + 0.03 * ls, 0.048 * ls, 0.01 * ls, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const mul = makeMesh(`sakura_lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matStone);
                mul.position.set(lanternX + sx * 0.115 * ls, boxY + boxH * 0.5, lanternZ + sz * 0.115 * ls);
                animGroup.add(mul);
            }
        }
        mullionGeo.dispose();

        const roofY = boxY + boxH - 0.015 * ls;
        const lRoofGeo = makeLatheProfile([
            [0, 0], [0.35 * ls, 0.02 * ls], [0.38 * ls, 0.06 * ls],
            [0.24 * ls, 0.16 * ls], [0.10 * ls, 0.24 * ls], [0, 0.25 * ls]
        ], 6, null, 35);
        const lRoof = markNamedPart(makeMesh('sakura_lantern_roof', lRoofGeo, matStone));
        lRoof.position.set(lanternX, roofY, lanternZ);
        animGroup.add(lRoof);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.065 * ls, 0.01 * ls], [0.075 * ls, 0.055 * ls], [0.042 * ls, 0.11 * ls], [0, 0.15 * ls]
        ], 10, null, 45);
        const lFinial = makeMesh('sakura_lantern_finial', finialGeo, matBrass);
        lFinial.position.set(lanternX, roofY + 0.23 * ls, lanternZ);
        animGroup.add(lFinial);

        // Chiseled mossy diorama boulders on opposite (-X, -Z) side
        const boulderSpecs = [
            { x: -0.82, z: -0.52, r: 0.34, sx: 1.35, sy: 0.78, sz: 1.05, ry: 0.45 },
            { x: -0.46, z: -0.78, r: 0.24, sx: 1.15, sy: 0.72, sz: 1.25, ry: 1.65 },
            { x: 0.74, z: -0.68, r: 0.22, sx: 1.20, sy: 0.68, sz: 0.95, ry: 2.35 }
        ];
        for (const [bi, bs] of boulderSpecs.entries()) {
            const bx = clamp(bs.x, -(rMoss - bs.r * 1.15), rMoss - bs.r * 1.15, bs.x);
            const bz = clamp(bs.z, -(rMoss - bs.r * 1.15), rMoss - bs.r * 1.15, bs.z);
            const rawRock = makeSmoothBlob(bs.r, {
                wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.1,
                scaleX: bs.sx, scaleY: bs.sy, scaleZ: bs.sz, seed: seed + 210 + bi * 13
            });
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
            const rock = makeMesh(`sakura_boulder_${bi + 1}`, rockGeo, matStone);
            rock.position.set(bx, L.plinthTopY + bs.r * bs.sy * 0.46, bz);
            rock.rotation.y = bs.ry;
            animGroup.add(rock);
        }

        // Wooden garden marker plaque with 512px East Asian motif decal on front-left
        const signX = Math.max(-(rMoss - 0.34), -0.86);
        const signZ = Math.min(rMoss - 0.34, 0.76);
        const signPost = makeMesh('sakura_plaque_post', makeRoundedBox(0.08, 0.62, 0.08, 0.015, 1, 2.5), matWood);
        signPost.position.set(signX, L.plinthTopY + 0.27, signZ);
        signPost.rotation.y = 0.28;
        animGroup.add(signPost);

        const signBoard = markNamedPart(makeMesh('sakura_plaque_board', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.30, 0.06, 0.014, 2, 2.5)), matWood));
        signBoard.position.set(signX, L.plinthTopY + 0.56, signZ);
        signBoard.rotation.y = 0.28;
        animGroup.add(signBoard);

        const signCap = makeMesh('sakura_plaque_cap', makeRoundedBox(0.50, 0.06, 0.14, 0.015, 1, 2.5), matWood);
        signCap.position.set(signX, L.plinthTopY + 0.73, signZ);
        signCap.rotation.y = 0.28;
        animGroup.add(signCap);

        const plaqueDecalMat = makeCanvasDecal('mat_sakura_plaque_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: '#5B3922', primaryColor: '#F6A6C1', accentColor: '#E6B84C'
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
        mountSurfaceDecal('sakura_plaque_crest', signBoard, plaqueDecalMat, [0.24, 0.24], {
            face: '+z', surfaceOffset: 0.005, parent: animGroup
        });
    }

    // 8. Standard sockets & low-poly analytical colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY + 0.04, rMoss * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [canopyCenterWorld[0], canopyCenterWorld[1] + L.rCanopyPuff * 0.92, canopyCenterWorld[2]], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthSoil, { name: 'col_sakura_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_sakura_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, L.plinthTopY + L.trunkH * 0.48, 0],
        radius: L.rTrunkBase * 1.15, height: L.trunkH * 0.92, axis: 'y', layer: 'foliage'
    });
    addCollider({
        name: 'col_sakura_canopy', type: 'sphere', parentNode: animGroup,
        center: [canopyCenterWorld[0], canopyCenterWorld[1] + 0.22, canopyCenterWorld[2]],
        radius: L.rCanopyCol, layer: 'foliage'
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