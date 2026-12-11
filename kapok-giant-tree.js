// Asset: kapok_giant_tree | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Iconic emergent rainforest kapok with flared plank buttress roots, spiny bark trunk,
// multi-tier umbrella cloud-puff canopy, hanging lianas, firefly lanterns & mossy shrine plinth.

export const meta = {
    id: 'kapok_giant_tree',
    name: 'Kapok Giant Tree',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hero_foliage', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['tree', 'kapok', 'rainforest', 'tropical', 'nature', 'giant_tree', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_monsoon', options: ['emerald_monsoon', 'crimson_bloom', 'golden_dry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasVinesAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Monsoon Giant', values: { season: 'emerald_monsoon', accentColor: '', trunkHeight: 3.4, canopyTiers: 3, hasVinesAndLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Kapok Sapling', values: { season: 'emerald_monsoon', accentColor: '', trunkHeight: 2.6, canopyTiers: 2, hasVinesAndLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Blossom Titan', values: { season: 'crimson_bloom', accentColor: '', trunkHeight: 4.4, canopyTiers: 4, hasVinesAndLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Firefly Shrine Canopy', values: { season: 'emerald_monsoon', accentColor: '#FFB84D', trunkHeight: 3.7, canopyTiers: 3, hasVinesAndLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Dry Umbrella', values: { season: 'golden_dry', accentColor: '#FF7B54', trunkHeight: 3.1, canopyTiers: 4, hasVinesAndLanterns: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_banyan_shrine', 'rainforest_fern_cluster', 'wooden_jungle_bridge', 'tiki_firefly_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, makeBranchingTree,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_monsoon', 'crimson_bloom', 'golden_dry'], 'emerald_monsoon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.6, 4.4, 3.4);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasVinesAndLanterns = options.hasVinesAndLanterns !== undefined ? Boolean(options.hasVinesAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasVinesAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway: season,
        season
    });

    const PALETTES = {
        emerald_monsoon: {
            bark: '#6E5E4F',
            moss: '#4D9B45',
            soil: '#5E4632',
            stone: '#767E82',
            foliageDeep: '#246B3B',
            foliageLight: '#49A34E',
            blossom: '#FFF3D6',
            vine: '#387A3C',
            glow: '#FFB84D'
        },
        crimson_bloom: {
            bark: '#66564A',
            moss: '#529446',
            soil: '#5A412E',
            stone: '#787C84',
            foliageDeep: '#2A6B3E',
            foliageLight: '#56A450',
            blossom: '#E04842',
            vine: '#3B783D',
            glow: '#FF9E2C'
        },
        golden_dry: {
            bark: '#7B6956',
            moss: '#7E9440',
            soil: '#73573A',
            stone: '#878379',
            foliageDeep: '#4B7B32',
            foliageLight: '#97AD3D',
            blossom: '#FFE9B8',
            vine: '#5B7C34',
            glow: '#FFBE42'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_monsoon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const trunkH = trunkHeight * S;
    const rTrunkBase = 0.44 * S;
    const plinthH = 0.24 * S;
    const mossCapH = 0.12 * S;
    const rPlinth = 2.05 * S;
    const plinthTopY = plinthH + mossCapH - 0.02 * S;
    const branchCount = canopyTiers + 2;

    const L = strictLayout({
        S,
        trunkH,
        rTrunkBase,
        plinthH,
        mossCapH,
        rPlinth,
        plinthTopY,
        branchCount,
        canopyTiers,
        buttressCount: 5,
        buttressHeight: trunkH * 0.40,
        buttressReach: rPlinth * 0.78,
        rCanopyBase: (1.55 + canopyTiers * 0.16) * S,
        crownTopY: plinthTopY + trunkH + (0.92 + canopyTiers * 0.14) * S,
        rLantern: 0.14 * S
    });

    const matSoil = makeMat('mat_kapok_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_kapok_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.62, aoTop: 1.04
    });
    const matStone = makeMat('mat_kapok_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.87, metalness: 0.02, microKind: 'stone'
    });
    const matBark = makeMat('mat_kapok_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.89, metalness: 0.02, microKind: 'bark', aoBottom: 0.56, aoTop: 1.02
    });
    const matFoliageDeep = makeMat('mat_kapok_foliage_deep', 'primary_surface', {
        color: pal.foliageDeep, roughness: 0.66, metalness: 0.02, aoBottom: 0.54, aoTop: 1.06
    });
    const matFoliageLight = makeMat('mat_kapok_foliage_light', 'primary_surface', {
        color: pal.foliageLight, roughness: 0.60, metalness: 0.03, aoBottom: 0.62, aoTop: 1.08
    });
    const matVine = makeMat('mat_kapok_vine', 'secondary_trim', {
        color: pal.vine, roughness: 0.72, metalness: 0.02
    });
    const matBlossom = makeMat('mat_kapok_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.44, metalness: 0.04
    });
    const matBrass = makeMat('mat_kapok_brass', 'metal_hardware', {
        color: '#C89B46', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_kapok_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 17, baseColor: '#256A36', tipColor: '#66B852' });
    const matFern = makeMat('mat_kapok_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, transparent: false, depthWrite: true,
        side: THREE.DoubleSide, roughness: 0.68, metalness: 0.02, aoBottom: 0.48, aoTop: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_monsoon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kapok_bark) matByName.mat_kapok_bark.color.set(p.bark);
        if (matByName.mat_kapok_moss) matByName.mat_kapok_moss.color.set(p.moss);
        if (matByName.mat_kapok_soil) matByName.mat_kapok_soil.color.set(p.soil);
        if (matByName.mat_kapok_foliage_deep) matByName.mat_kapok_foliage_deep.color.set(p.foliageDeep);
        if (matByName.mat_kapok_foliage_light) matByName.mat_kapok_foliage_light.color.set(p.foliageLight);
        if (matByName.mat_kapok_blossom) matByName.mat_kapok_blossom.color.set(p.blossom);
        if (matByName.mat_kapok_vine) matByName.mat_kapok_vine.color.set(p.vine);
        if (matByName.mat_kapok_glow) {
            matByName.mat_kapok_glow.color.set(g);
            setDayEmissive(matByName.mat_kapok_glow, g, 0.22);
            setNightEmissive(matByName.mat_kapok_glow, g, 1.55);
        }
    });

    // 1. Stepped Rounded Diorama Plinth (zero coplanar Z-fighting)
    const plinthBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.98, L.plinthH * 0.85],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthBase = markNamedPart(makeMesh('kapok_plinth_base', plinthBaseGeo, matSoil));
    animGroup.add(plinthBase);

    const mossCapGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.93, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.95, L.plinthH + L.mossCapH * 0.35],
        [L.rPlinth * 0.88, L.plinthH + L.mossCapH * 0.88],
        [L.rPlinth * 0.45, L.plinthH + L.mossCapH * 1.15],
        [0, L.plinthH + L.mossCapH * 1.25]
    ], 24);
    const mossCap = markNamedPart(makeMesh('kapok_plinth_moss', mossCapGeo, matMoss));
    animGroup.add(mossCap);

    // 2. Hero Branching Trunk & Flared Kapok Buttress Roots
    const tree = makeBranchingTree('kapok_trunk_system', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.72,
        branchCount: L.branchCount,
        subBranches: 2,
        lean: 0.06,
        seed: 42
    });
    tree.group.position.set(0, L.plinthTopY - 0.05 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // 5 Sweeping Plank Buttress Roots (signature Ceiba pentandra silhouette)
    const buttressAngles = [0.22, 1.48, 2.74, 4.02, 5.26];
    for (let i = 0; i < L.buttressCount; i++) {
        const ang = buttressAngles[i] + (rand() - 0.5) * 0.16;
        const reach = L.buttressReach * (0.86 + (i % 2) * 0.12);
        const topH = L.buttressHeight * (0.88 + (i % 3) * 0.10);
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const pts = [
            [ca * (L.rTrunkBase * 0.38), L.plinthTopY + topH, sa * (L.rTrunkBase * 0.38)],
            [ca * (L.rTrunkBase * 1.12), L.plinthTopY + topH * 0.56, sa * (L.rTrunkBase * 1.12)],
            [ca * (reach * 0.66), L.plinthTopY + topH * 0.24, sa * (reach * 0.66)],
            [ca * reach, L.plinthTopY - 0.04 * S, sa * reach]
        ];
        const buttressGeo = makeTaperedTube(
            pts,
            [0.14 * S, 0.20 * S, 0.15 * S, 0.08 * S],
            12,
            8,
            { profile: 'ribbon', aspect: 2.35, normalHint: [0, 1, 0], capEnds: true }
        );
        const buttress = markNamedPart(makeMesh(`kapok_buttress_${i + 1}`, buttressGeo, matBark));
        animGroup.add(buttress);
    }

    // Conical Kapok Bark Spines along mid-trunk
    const spineGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0.01 * S],
        [0.038 * S, 0.045 * S],
        [0.012 * S, 0.085 * S],
        [0, 0.10 * S]
    ], 7);
    for (let k = 0; k < 10; k++) {
        const u = 0.28 + (k / 10) * 0.44;
        const sy = L.plinthTopY + u * L.trunkH;
        const rAtY = L.rTrunkBase * (1.0 - u * 0.38);
        const ang = k * 2.15 + 0.35;
        const sp = makeMesh(`kapok_bark_spine_${k + 1}`, spineGeo, matBark);
        sp.position.set(Math.cos(ang) * (rAtY - 0.02 * S), sy, Math.sin(ang) * (rAtY - 0.02 * S));
        sp.rotation.set(0, -ang, -Math.PI * 0.5);
        animGroup.add(sp);
    }
    spineGeo.dispose();

    // 3. Multi-Tier Umbrella Cloud-Puff Vinyl Canopy
    const canopyGroup = makeGroup('kapok_canopy_group');
    animGroup.add(canopyGroup);

    const baseCenter = [
        tree.canopyCenter[0],
        L.plinthTopY - 0.05 * S + tree.canopyCenter[1],
        tree.canopyCenter[2]
    ];

    // Primary puffs anchored to branch tips
    const tips = tree.branchTips || [];
    for (let ti = 0; ti < tips.length; ti++) {
        const tip = tips[ti];
        const wx = tip.pos[0];
        const wy = L.plinthTopY - 0.05 * S + tip.pos[1];
        const wz = tip.pos[2];
        const rPuff = (0.68 + (ti % 3) * 0.11) * S;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 12, hSeg: 9, amp: 0.10, freq: 2.2,
            scaleX: 1.42, scaleY: 0.62, scaleZ: 1.36, seed: 100 + ti * 13
        });
        const puffMat = ti % 2 === 0 ? matFoliageDeep : matFoliageLight;
        const puff = markNamedPart(makeMesh(`kapok_canopy_tip_${ti + 1}`, puffGeo, puffMat));
        puff.position.set(wx, wy + 0.12 * S, wz);
        puff.rotation.y = ti * 1.1;
        canopyGroup.add(puff);
    }

    // Layered emergent umbrella tiers (controlled by canopyTiers knob: 2..4)
    let highestCanopyY = baseCenter[1] + 0.55 * S;
    for (let tier = 0; tier < L.canopyTiers; tier++) {
        const tFrac = tier / Math.max(1, L.canopyTiers - 1);
        const tierY = baseCenter[1] + (tier * 0.42 - 0.12) * S;
        const ringCount = tier === L.canopyTiers - 1 ? 1 : (4 - Math.min(tier, 2));
        const ringR = tier === L.canopyTiers - 1 ? 0.14 * S : L.rCanopyBase * (0.72 - tFrac * 0.34);
        const rTierPuff = (0.86 - tFrac * 0.14) * S;

        for (let ci = 0; ci < ringCount; ci++) {
            const ang = (ci / ringCount) * Math.PI * 2 + tier * 0.78;
            const px = baseCenter[0] + Math.cos(ang) * ringR;
            const pz = baseCenter[2] + Math.sin(ang) * ringR;
            const py = tierY + (ci % 2 === 0 ? 0.08 : -0.04) * S;
            const tierGeo = makeSmoothBlob(rTierPuff, {
                wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.1,
                scaleX: 1.48, scaleY: 0.58, scaleZ: 1.42, seed: 300 + tier * 31 + ci * 7
            });
            const isSunlit = tier >= L.canopyTiers - 2 || ci % 2 === 1;
            const cloud = markNamedPart(makeMesh(`kapok_tier_${tier + 1}_puff_${ci + 1}`, tierGeo, isSunlit ? matFoliageLight : matFoliageDeep));
            cloud.position.set(px, py, pz);
            cloud.rotation.y = ang + 0.4;
            canopyGroup.add(cloud);
            highestCanopyY = Math.max(highestCanopyY, py + rTierPuff * 0.62);
        }
    }

    // Kapok Silk-Cotton Seed Pods & Tropical Blossoms nestled along canopy rims
    const podGeo = makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 77 });
    const podCount = 5 + L.canopyTiers * 2;
    for (let pi = 0; pi < podCount; pi++) {
        const ang = pi * 2.399 + 0.4;
        const rad = L.rCanopyBase * (0.48 + (pi % 3) * 0.22);
        const py = baseCenter[1] + ((pi % L.canopyTiers) * 0.34 + 0.14) * S;
        const pod = makeMesh(`kapok_blossom_pod_${pi + 1}`, podGeo, matBlossom);
        pod.position.set(baseCenter[0] + Math.cos(ang) * rad, py, baseCenter[2] + Math.sin(ang) * rad);
        pod.rotation.set((rand() - 0.5) * 0.4, ang, (rand() - 0.5) * 0.4);
        canopyGroup.add(pod);
    }
    podGeo.dispose();

    // 4. Grounded Mossy Boulders & Rainforest Understory Ferns (clamped inside plinth)
    const rockSpecs = [
        [0.95 * S, 0.72 * S, 0.30 * S, 11],
        [-1.08 * S, 0.48 * S, 0.26 * S, 23],
        [0.32 * S, -1.12 * S, 0.32 * S, 37],
        [-0.78 * S, -0.92 * S, 0.24 * S, 51]
    ];
    for (let ri = 0; ri < rockSpecs.length; ri++) {
        const [rx, rz, rRock, rSeed] = rockSpecs[ri];
        const rockGeo = makeSmoothBlob(rRock, {
            wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.6,
            scaleX: 1.25, scaleY: 0.72, scaleZ: 1.10, seed: rSeed
        });
        const rock = makeMesh(`kapok_moss_rock_${ri + 1}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthTopY + rRock * 0.38, rz);
        rock.rotation.y = rSeed * 0.5;
        animGroup.add(rock);
    }

    const fernCoords = [
        [1.18 * S, 0.22 * S, 0.44 * S],
        [-0.42 * S, 1.22 * S, 0.48 * S],
        [-1.16 * S, -0.35 * S, 0.42 * S],
        [0.82 * S, -0.94 * S, 0.46 * S]
    ];
    for (let fi = 0; fi < fernCoords.length; fi++) {
        const [fx, fz, fh] = fernCoords[fi];
        const fern = makeGroundFoliageClump(`kapok_fern_clump_${fi + 1}`, matFern, {
            blades: 5, width: 0.46 * S, height: fh, tiltDeg: 34, shadow: true
        });
        fern.position.set(fx, L.plinthTopY - 0.02 * S, fz);
        fern.rotation.y = fi * 1.4 + 0.2;
        animGroup.add(fern);
    }

    // 5. Optional Structure Toggle: Hanging Liana Vines, Firefly Lanterns & Rainforest Cairn Shrine
    if (hasVinesAndLanterns) {
        // 4 Draped Liana Vines from canopy boughs
        const vineAngles = [0.65, 2.25, 3.85, 5.45];
        for (let vi = 0; vi < vineAngles.length; vi++) {
            const ang = vineAngles[vi];
            const topR = L.rCanopyBase * 0.68;
            const topY = baseCenter[1] + 0.06 * S;
            const botY = L.plinthTopY + L.trunkH * (0.34 + (vi % 2) * 0.14);
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const vPts = [
                [baseCenter[0] + ca * topR, topY, baseCenter[2] + sa * topR],
                [baseCenter[0] + ca * (topR * 0.94), (topY + botY) * 0.56, baseCenter[2] + sa * (topR * 0.94)],
                [baseCenter[0] + ca * (topR * 0.80), (topY + botY) * 0.36, baseCenter[2] + sa * (topR * 0.80)],
                [baseCenter[0] + ca * (topR * 0.86), botY, baseCenter[2] + sa * (topR * 0.86)]
            ];
            const vineGeo = makeTaperedTube(vPts, [0.036 * S, 0.028 * S, 0.022 * S, 0.014 * S], 10, 6, { capEnds: true });
            const vine = markNamedPart(makeMesh(`kapok_liana_vine_${vi + 1}`, vineGeo, matVine));
            animGroup.add(vine);
        }

        // 2 Hanging Brass Firefly Lanterns bridged physically to canopy boughs
        const lanternSpecs = [
            { tag: 'front_r', ang: 0.48, rad: L.rCanopyBase * 0.62, drop: 0.88 * S },
            { tag: 'back_l', ang: 3.55, rad: L.rCanopyBase * 0.58, drop: 0.78 * S }
        ];
        const capGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 1.15, 0],
            [L.rLantern * 0.92, 0.05 * S],
            [L.rLantern * 0.32, 0.11 * S],
            [0, 0.12 * S]
        ], 10);
        const coreGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 0.72, 0.02 * S],
            [L.rLantern * 0.84, 0.11 * S],
            [L.rLantern * 0.72, 0.20 * S],
            [0, 0.22 * S]
        ], 10);
        const baseGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 0.42, 0.01 * S],
            [L.rLantern * 0.88, 0.05 * S],
            [0, 0.06 * S]
        ], 10);

        for (const spec of lanternSpecs) {
            const lx = baseCenter[0] + Math.cos(spec.ang) * spec.rad;
            const lz = baseCenter[2] + Math.sin(spec.ang) * spec.rad;
            const anchorY = baseCenter[1] + 0.12 * S;
            const lanTopY = anchorY - spec.drop;

            makeStrutBetween(
                `kapok_lantern_cord_${spec.tag}`,
                [lx, anchorY, lz],
                [lx, lanTopY + 0.09 * S, lz],
                0.014 * S,
                matVine,
                { parent: animGroup, embed: 0.02 * S }
            );
            const cap = makeMesh(`kapok_lantern_cap_${spec.tag}`, capGeo, matBrass);
            cap.position.set(lx, lanTopY, lz);
            const core = markNamedPart(makeMesh(`kapok_lantern_core_${spec.tag}`, coreGeo, matGlow, false));
            core.position.set(lx, lanTopY - 0.21 * S, lz);
            const lBase = makeMesh(`kapok_lantern_base_${spec.tag}`, baseGeo, matBrass);
            lBase.position.set(lx, lanTopY - 0.26 * S, lz);
            animGroup.add(cap, core, lBase);
        }
        capGeo.dispose();
        coreGeo.dispose();
        baseGeo.dispose();

        // Hero Asymmetric Tropical Waystone Cairn + 512px Carved Motif Plaque (clamped inside plinth)
        const cairnX = -0.62 * S;
        const cairnZ = 1.06 * S;
        const cairnBase = markNamedPart(makeMesh(
            'kapok_shrine_cairn',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.64 * S, 0.34 * S, 0.06 * S, 2, 2.45, 0.86)),
            matStone
        ));
        cairnBase.position.set(cairnX, L.plinthTopY + 0.30 * S, cairnZ);
        cairnBase.rotation.y = -0.28;
        animGroup.add(cairnBase);

        const cairnCap = makeMesh(
            'kapok_shrine_cap',
            makeRoundedBox(0.64 * S, 0.12 * S, 0.42 * S, 0.04 * S, 2, 2.5),
            matStone
        );
        cairnCap.position.set(cairnX, L.plinthTopY + 0.64 * S, cairnZ);
        cairnCap.rotation.y = -0.28;
        animGroup.add(cairnCap);

        const motifMat = makeCanvasDecal('mat_kapok_cairn_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: '#5B6468',
                primaryColor: '#E8C468',
                accentColor: pal.foliageLight
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
        mountSurfaceDecal('kapok_cairn_plaque', cairnBase, motifMat, [0.34 * S, 0.38 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [baseCenter[0], highestCanopyY, baseCenter[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [L.rCanopyBase * 0.56, baseCenter[1] - 0.14 * S, L.rCanopyBase * 0.32], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthBase, { name: 'col_kapok_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_kapok_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.plinthTopY + L.trunkH * 0.5, 0],
        radius: L.rTrunkBase * 1.15,
        height: L.trunkH,
        axis: 'y',
        layer: 'foliage'
    });
    addAutoCollider(canopyGroup, { name: 'col_kapok_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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