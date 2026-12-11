// Asset: desert_yucca_plant | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'desert_yucca_plant',
    name: 'Desert Yucca Plant',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_flora', 'desert_scatter', 'night_bloom'],
    sceneTags: ['nature', 'plant', 'yucca', 'desert', 'arid', 'succulent', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mojave_sage', options: ['mojave_sage', 'blue_agave', 'sunbaked_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 0.75, min: 0.45, max: 1.25, step: 0.2 },
        leafTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBloomStalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mojave Bloom Yucca', values: { colorway: 'mojave_sage', accentColor: '', trunkHeight: 0.75, leafTiers: 3, hasBloomStalk: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sunbaked Yucca', values: { colorway: 'sunbaked_ochre', accentColor: '', trunkHeight: 0.45, leafTiers: 2, hasBloomStalk: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Towering Agave Yucca', values: { colorway: 'blue_agave', accentColor: '', trunkHeight: 1.25, leafTiers: 4, hasBloomStalk: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Nectar Yucca', values: { colorway: 'blue_agave', accentColor: '#FFBE42', trunkHeight: 0.95, leafTiers: 3, hasBloomStalk: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crown Only Mojave', values: { colorway: 'mojave_sage', accentColor: '#FF9E2C', trunkHeight: 1.05, leafTiers: 4, hasBloomStalk: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_saguaro_cactus', 'desert_sandstone_arch', 'arid_oasis_palm', 'desert_red_rock_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, makeRoundedBox, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mojave_sage', 'blue_agave', 'sunbaked_ochre'], 'mojave_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 0.45, 1.25, 0.75);
    const leafTiers = clampInt(options.leafTiers, 2, 4, 3);
    const hasBloomStalk = options.hasBloomStalk !== undefined ? Boolean(options.hasBloomStalk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, leafTiers, hasBloomStalk, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mojave_sage: {
            sand: '#DFBC82', rock: '#B86E4A', bark: '#6E4C32', skirt: '#B9925A',
            leaf: '#4E8F52', leafTip: '#76B362', stalk: '#7E643E', petal: '#FFF6E5',
            agate: '#C97B4B', glow: '#FFAE38'
        },
        blue_agave: {
            sand: '#D8BA8E', rock: '#9E6852', bark: '#634A3A', skirt: '#AA8B62',
            leaf: '#3E817D', leafTip: '#68ABA2', stalk: '#6C5D4A', petal: '#F5F4EA',
            agate: '#4CA29B', glow: '#FFBE42'
        },
        sunbaked_ochre: {
            sand: '#E4B875', rock: '#C4683E', bark: '#73482B', skirt: '#C89B54',
            leaf: '#6B8E3E', leafTip: '#9BB44E', stalk: '#866336', petal: '#FFF1D6',
            agate: '#D48A42', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mojave_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.78 * S,
        plinthH: 0.14 * S,
        moundH: 0.16 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.17 * S,
        rTrunkMid: 0.125 * S,
        rTrunkTop: 0.105 * S,
        trunkLeanX: -0.05 * S,
        trunkLeanZ: 0.03 * S,
        bladeLenOuter: 0.56 * S,
        bladeLenInner: 0.34 * S,
        stalkH: 0.72 * S,
        rBell: 0.058 * S,
        bellH: 0.095 * S,
        pupTrunkH: 0.28 * S,
        pupOffsetX: 0.28 * S,
        pupOffsetZ: -0.14 * S,
        rockOffsetX: -0.34 * S,
        rockOffsetZ: 0.24 * S
    });

    const matSand = makeMat('mat_yucca_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.0,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRock = makeMat('mat_yucca_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matBark = makeMat('mat_yucca_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matSkirt = makeMat('mat_yucca_skirt', 'wood_natural', {
        color: pal.skirt, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_yucca_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.46, metalness: 0.04, aoMode: 'warm', aoBottom: 0.68, aoTop: 1.04
    });
    const matLeafTip = makeMat('mat_yucca_leaf_tip', 'secondary_trim', {
        color: pal.leafTip, roughness: 0.38, metalness: 0.05, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.05
    });
    const matStalk = makeMat('mat_yucca_stalk', 'wood_natural', {
        color: pal.stalk, roughness: 0.68, metalness: 0.02, aoMode: 'warm'
    });
    const matPetal = makeMat('mat_yucca_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matAgate = makeMat('mat_yucca_agate', 'stone_mineral', {
        color: pal.agate, roughness: 0.24, metalness: 0.14, aoMode: 'warm'
    });
    const matNectar = makeMat('mat_yucca_nectar', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mojave_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_yucca_sand) matByName.mat_yucca_sand.color.set(p.sand);
        if (matByName.mat_yucca_rock) matByName.mat_yucca_rock.color.set(p.rock);
        if (matByName.mat_yucca_bark) matByName.mat_yucca_bark.color.set(p.bark);
        if (matByName.mat_yucca_skirt) matByName.mat_yucca_skirt.color.set(p.skirt);
        if (matByName.mat_yucca_leaf) matByName.mat_yucca_leaf.color.set(p.leaf);
        if (matByName.mat_yucca_leaf_tip) matByName.mat_yucca_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_yucca_stalk) matByName.mat_yucca_stalk.color.set(p.stalk);
        if (matByName.mat_yucca_petal) matByName.mat_yucca_petal.color.set(p.petal);
        if (matByName.mat_yucca_agate) matByName.mat_yucca_agate.color.set(p.agate);
        if (matByName.mat_yucca_nectar) {
            matByName.mat_yucca_nectar.color.set(g);
            setDayEmissive(matByName.mat_yucca_nectar, g, 0.18);
            setNightEmissive(matByName.mat_yucca_nectar, g, 1.45);
        }
    });

    const groundNodes = [];
    const foliageNodes = [];

    // 1. Miniature Desert Diorama Plinth & Sand Drift Mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], 22);
    const plinthMesh = markNamedPart(makeMesh('yucca_sand_plinth', plinthGeo, matRock));
    animGroup.add(plinthMesh);
    groundNodes.push(plinthMesh);

    const sandCapGeo = makeLatheProfile([
        [0, L.plinthH * 0.55],
        [L.rPlinth * 0.86, L.plinthH * 0.55],
        [L.rPlinth * 0.89, L.plinthH * 0.92],
        [L.rPlinth * 0.80, L.plinthH + L.moundH * 0.35],
        [L.rPlinth * 0.45, L.plinthH + L.moundH * 0.82],
        [0, L.plinthH + L.moundH]
    ], 20);
    const sandCap = markNamedPart(makeMesh('yucca_sand_mound', sandCapGeo, matSand));
    animGroup.add(sandCap);
    groundNodes.push(sandCap);

    const moundTopY = L.plinthH + L.moundH * 0.76;

    // 2. Main Flared Ringed Yucca Trunk
    const rootFlareGeo = makeLatheProfile([
        [0, moundTopY - 0.06 * S],
        [L.rTrunkBase * 1.62, moundTopY - 0.06 * S],
        [L.rTrunkBase * 1.48, moundTopY + 0.04 * S],
        [L.rTrunkBase * 1.12, moundTopY + 0.14 * S],
        [L.rTrunkBase * 0.96, moundTopY + 0.22 * S],
        [0, moundTopY + 0.22 * S]
    ], 14);
    const rootFlare = markNamedPart(makeMesh('yucca_root_flare', rootFlareGeo, matBark));
    animGroup.add(rootFlare);
    foliageNodes.push(rootFlare);

    const trunkBaseY = moundTopY - 0.02 * S;
    const trunkTopY = trunkBaseY + L.trunkH;
    const trunkPts = [
        [0, trunkBaseY, 0],
        [L.trunkLeanX * 0.35, trunkBaseY + L.trunkH * 0.35, L.trunkLeanZ * 0.3],
        [L.trunkLeanX * 0.82, trunkBaseY + L.trunkH * 0.72, L.trunkLeanZ * 0.75],
        [L.trunkLeanX, trunkTopY + 0.03 * S, L.trunkLeanZ]
    ];
    const trunkRadii = [L.rTrunkBase, L.rTrunkMid * 1.06, L.rTrunkMid * 0.96, L.rTrunkTop];
    const trunkMesh = markNamedPart(makeMesh('yucca_trunk_main', makeTaperedTube(trunkPts, trunkRadii, 10, 10), matBark));
    animGroup.add(trunkMesh);
    foliageNodes.push(trunkMesh);

    const collarCount = Math.max(3, Math.min(6, Math.round(trunkHeight * 4.5)));
    for (let i = 0; i < collarCount; i++) {
        const t = 0.18 + (i / collarCount) * 0.56;
        const cx = L.trunkLeanX * Math.pow(t, 1.15);
        const cy = trunkBaseY + L.trunkH * t;
        const cz = L.trunkLeanZ * Math.pow(t, 1.15);
        const rInner = L.rTrunkBase * (1 - t) + L.rTrunkTop * t;
        const rOuter = rInner + (0.026 + (i % 2) * 0.008) * S;
        const cGeo = makeLatheProfile([
            [0, -0.028 * S],
            [rInner * 0.92, -0.028 * S],
            [rOuter, -0.008 * S],
            [rOuter * 0.94, 0.018 * S],
            [rInner * 0.90, 0.030 * S],
            [0, 0.030 * S]
        ], 10);
        const collar = makeMesh(`yucca_bark_collar_${i + 1}`, cGeo, i % 2 === 0 ? matBark : matSkirt);
        collar.position.set(cx, cy, cz);
        collar.rotation.set((rand() - 0.5) * 0.10, i * 0.85, (rand() - 0.5) * 0.10);
        animGroup.add(collar);
    }

    // 3. Reflexed Dry Leaf Skirt Under Green Crown
    const crownX = L.trunkLeanX;
    const crownY = trunkTopY;
    const crownZ = L.trunkLeanZ;
    const skirtCount = 8;
    for (let i = 0; i < skirtCount; i++) {
        const ang = (i / skirtCount) * Math.PI * 2 + 0.22;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const sLen = (0.28 + (i % 2) * 0.05) * S;
        const sy = crownY - 0.06 * S;
        const skirtPts = [
            [crownX + cosA * L.rTrunkTop * 0.55, sy + 0.02 * S, crownZ + sinA * L.rTrunkTop * 0.55],
            [crownX + cosA * (L.rTrunkTop + sLen * 0.38), sy - sLen * 0.22, crownZ + sinA * (L.rTrunkTop + sLen * 0.38)],
            [crownX + cosA * (L.rTrunkTop + sLen * 0.64), sy - sLen * 0.62, crownZ + sinA * (L.rTrunkTop + sLen * 0.64)],
            [crownX + cosA * (L.rTrunkTop + sLen * 0.70), sy - sLen * 0.92, crownZ + sinA * (L.rTrunkTop + sLen * 0.70)]
        ];
        const sGeo = makeTaperedTube(skirtPts, [0.028 * S, 0.025 * S, 0.017 * S, 0.005 * S], 5, 6, {
            profile: 'blade_lock', aspect: 2.1, edgePinch: 0.65, ridge: 0.32, normalHint: [0, 1, 0]
        });
        const sBlade = makeMesh(`yucca_skirt_blade_${i + 1}`, sGeo, matSkirt);
        animGroup.add(sBlade);
    }

    // 4. Layered Vinyl-Chibi Succulent Sword-Leaf Rosette Crown
    const crownCore = makeMesh('yucca_crown_core', makeSmoothBlob(L.rTrunkTop * 1.15, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.92 }), matLeaf);
    crownCore.position.set(crownX, crownY + 0.02 * S, crownZ);
    animGroup.add(crownCore);
    foliageNodes.push(crownCore);

    for (let tier = 0; tier < leafTiers; tier++) {
        const tierFrac = leafTiers > 1 ? tier / (leafTiers - 1) : 0.5;
        const bladesInTier = Math.max(5, 9 - tier);
        const bladeLen = L.bladeLenOuter * (1 - tierFrac * 0.36) + (tier === 0 ? 0.03 * S : 0);
        const elevRad = (0.20 + tierFrac * 0.96);
        const archDrop = (0.14 - tierFrac * 0.09) * S;
        const tierY = crownY + (0.01 + tierFrac * 0.09) * S;
        const tierMat = tier === leafTiers - 1 ? matLeafTip : matLeaf;

        for (let b = 0; b < bladesInTier; b++) {
            const jitterAng = (rand() - 0.5) * 0.14;
            const ang = (b / bladesInTier) * Math.PI * 2 + tier * 0.52 + jitterAng;
            const cosA = Math.cos(ang);
            const sinA = Math.sin(ang);
            const lenVar = bladeLen * (0.92 + rand() * 0.16);
            const cEl = Math.cos(elevRad);
            const sEl = Math.sin(elevRad);

            const p0 = [crownX + cosA * 0.03 * S, tierY, crownZ + sinA * 0.03 * S];
            const p1 = [
                crownX + cosA * (0.04 * S + lenVar * 0.34 * cEl),
                tierY + lenVar * 0.36 * sEl + 0.02 * S,
                crownZ + sinA * (0.04 * S + lenVar * 0.34 * cEl)
            ];
            const p2 = [
                crownX + cosA * (0.04 * S + lenVar * 0.72 * cEl),
                tierY + lenVar * 0.70 * sEl - archDrop * 0.35,
                crownZ + sinA * (0.04 * S + lenVar * 0.72 * cEl)
            ];
            const p3 = [
                crownX + cosA * (0.04 * S + lenVar * cEl),
                tierY + lenVar * 0.95 * sEl - archDrop,
                crownZ + sinA * (0.04 * S + lenVar * cEl)
            ];

            const rBase = (0.036 - tierFrac * 0.008) * S;
            const bGeo = makeTaperedTube([p0, p1, p2, p3], [rBase, rBase * 0.92, rBase * 0.58, 0.006 * S], 6, 6, {
                profile: 'blade_lock', aspect: 2.35, edgePinch: 0.70, ridge: 0.36, normalHint: [0, 1, 0]
            });
            const blade = makeMesh(`yucca_leaf_t${tier + 1}_${b + 1}`, bGeo, tierMat);
            if (tier === 0 && b === 0) markNamedPart(blade);
            animGroup.add(blade);
            foliageNodes.push(blade);
        }
    }

    // 5. Hero Asymmetry: Secondary Offshoot ("Pup") Yucca Rosette on +X/-Z
    const pupBaseY = moundTopY - 0.04 * S;
    const pupTopX = L.pupOffsetX + 0.07 * S;
    const pupTopY = pupBaseY + L.pupTrunkH;
    const pupTopZ = L.pupOffsetZ - 0.04 * S;
    const pupTrunk = markNamedPart(makeMesh('yucca_pup_trunk', makeTaperedTube([
        [L.pupOffsetX * 0.65, pupBaseY, L.pupOffsetZ * 0.65],
        [L.pupOffsetX * 0.92, pupBaseY + L.pupTrunkH * 0.55, L.pupOffsetZ * 0.90],
        [pupTopX, pupTopY, pupTopZ]
    ], [0.078 * S, 0.062 * S, 0.052 * S], 7, 8), matBark));
    animGroup.add(pupTrunk);
    foliageNodes.push(pupTrunk);

    const pupBlades = 7;
    for (let i = 0; i < pupBlades; i++) {
        const ang = (i / pupBlades) * Math.PI * 2 + 0.4;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const pLen = (0.24 + (i % 2) * 0.04) * S;
        const pEl = i % 2 === 0 ? 0.45 : 0.92;
        const pbGeo = makeTaperedTube([
            [pupTopX + cosA * 0.015 * S, pupTopY - 0.01 * S, pupTopZ + sinA * 0.015 * S],
            [pupTopX + cosA * (pLen * 0.52 * Math.cos(pEl)), pupTopY + pLen * 0.56 * Math.sin(pEl), pupTopZ + sinA * (pLen * 0.52 * Math.cos(pEl))],
            [pupTopX + cosA * (pLen * Math.cos(pEl)), pupTopY + pLen * Math.sin(pEl) - 0.03 * S, pupTopZ + sinA * (pLen * Math.cos(pEl))]
        ], [0.022 * S, 0.018 * S, 0.005 * S], 5, 6, {
            profile: 'blade_lock', aspect: 2.2, edgePinch: 0.65, ridge: 0.30, normalHint: [0, 1, 0]
        });
        const pb = makeMesh(`yucca_pup_leaf_${i + 1}`, pbGeo, i % 2 === 0 ? matLeaf : matLeafTip);
        animGroup.add(pb);
        foliageNodes.push(pb);
    }

    // 6. Optional Tall Flowering Yucca Panicle Stalk & Bell Blossoms
    let topTipY = crownY + L.bladeLenInner;
    if (hasBloomStalk) {
        const stalkTopY = crownY + L.stalkH;
        topTipY = stalkTopY + 0.08 * S;
        const stalkPts = [
            [crownX, crownY - 0.02 * S, crownZ],
            [crownX + 0.025 * S, crownY + L.stalkH * 0.36, crownZ - 0.018 * S],
            [crownX - 0.015 * S, crownY + L.stalkH * 0.72, crownZ + 0.022 * S],
            [crownX + 0.008 * S, stalkTopY, crownZ]
        ];
        const stalkMesh = markNamedPart(makeMesh('yucca_bloom_stalk', makeTaperedTube(stalkPts, [0.034 * S, 0.026 * S, 0.020 * S, 0.012 * S], 10, 8), matStalk));
        animGroup.add(stalkMesh);
        foliageNodes.push(stalkMesh);

        const bellGeo = makeLatheProfile([
            [0, L.bellH],
            [L.rBell * 0.42, L.bellH * 0.92],
            [L.rBell * 0.88, L.bellH * 0.56],
            [L.rBell, L.bellH * 0.16],
            [L.rBell * 0.82, 0],
            [0, L.bellH * 0.18]
        ], 10);
        const coreGeo = makeSmoothBlob(L.rBell * 0.42, { wSeg: 6, hSeg: 5, amp: 0.05, scaleY: 1.25 });

        const blossomCount = 8;
        for (let i = 0; i < blossomCount; i++) {
            const frac = 0.44 + (i / (blossomCount - 1)) * 0.48;
            const ang = i * 2.39996; // golden angle phyllotaxis
            const sx = crownX + Math.sin(frac * Math.PI) * 0.015 * S;
            const sy = crownY + L.stalkH * frac;
            const sz = crownZ + Math.cos(frac * Math.PI) * 0.012 * S;
            const rArm = (0.115 - frac * 0.045) * S;
            const bx = sx + Math.cos(ang) * rArm;
            const by = sy + 0.015 * S;
            const bz = sz + Math.sin(ang) * rArm;

            makeStrutBetween(`yucca_pedicel_${i + 1}`, [sx, sy, sz], [bx, by, bz], [0.010 * S, 0.008 * S], matStalk, { parent: animGroup, embed: 0.012 * S });

            const bellScale = 1.08 - frac * 0.34;
            const bell = makeMesh(`yucca_blossom_${i + 1}`, bellGeo, matPetal);
            bell.position.set(bx, by - L.bellH * bellScale * 0.85, bz);
            bell.scale.setScalar(bellScale);
            bell.rotation.set(Math.sin(ang) * 0.28, ang, -Math.cos(ang) * 0.28);
            if (i === 0) markNamedPart(bell);
            animGroup.add(bell);

            const core = makeMesh(`yucca_nectar_core_${i + 1}`, coreGeo, matNectar, false);
            core.position.set(bx, by - L.bellH * bellScale * 0.72, bz);
            core.scale.setScalar(bellScale);
            animGroup.add(core);
        }
        bellGeo.dispose();
        coreGeo.dispose();

        const budGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0.018 * S], [0.032 * S, 0.048 * S], [0.018 * S, 0.082 * S], [0, 0.095 * S]
        ], 8);
        const topBud = makeMesh('yucca_apical_bud', budGeo, matPetal);
        topBud.position.set(crownX + 0.008 * S, stalkTopY - 0.015 * S, crownZ);
        animGroup.add(topBud);
        budGeo.dispose();
    }

    // 7. Chiseled Desert Sandstone Outcrop, Pebbles & Sunburst Stone Marker (Clamped Inside Plinth)
    const rawRockGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.11 * S, 0], rx: 0.20 * S, ry: 0.14 * S, rz: 0.16 * S },
        { op: 'add', pos: [0.11 * S, 0.07 * S, -0.06 * S], rx: 0.12 * S, ry: 0.09 * S, rz: 0.11 * S },
        { op: 'sub', pos: [-0.05 * S, 0.15 * S, 0.11 * S], r: 0.075 * S }
    ], { resolution: 16, blend: 0.05 * S, noiseAmp: 0.018 * S, seed: 42 });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRockGeo, true), 0.12);
    const rockMesh = markNamedPart(makeMesh('yucca_sandstone_rock', rockGeo, matRock));
    rockMesh.position.set(L.rockOffsetX, L.plinthH + 0.02 * S, L.rockOffsetZ);
    rockMesh.rotation.y = 0.45;
    animGroup.add(rockMesh);
    groundNodes.push(rockMesh);

    const pebbleSpecs = [
        { name: 'yucca_agate_pebble', pos: [0.34 * S, L.plinthH + 0.05 * S, 0.28 * S], r: 0.075 * S, sx: 1.25, sy: 0.68, sz: 1.05, mat: matAgate },
        { name: 'yucca_pebble_back', pos: [-0.26 * S, L.plinthH + 0.04 * S, -0.34 * S], r: 0.085 * S, sx: 1.35, sy: 0.62, sz: 0.95, mat: matRock },
        { name: 'yucca_pebble_small', pos: [0.18 * S, L.plinthH + 0.04 * S, 0.42 * S], r: 0.052 * S, sx: 1.15, sy: 0.70, sz: 1.10, mat: matRock }
    ];
    for (const p of pebbleSpecs) {
        const pGeo = makeSmoothBlob(p.r, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: p.sx, scaleY: p.sy, scaleZ: p.sz });
        const pm = makeMesh(p.name, pGeo, p.mat);
        pm.position.set(p.pos[0], p.pos[1], p.pos[2]);
        pm.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pm);
        groundNodes.push(pm);
    }

    // Desert Sunburst Trail Marker Stone with 512px Civilization Motif Decal
    const markerStone = markNamedPart(makeMesh(
        'yucca_trail_marker',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.10 * S, 0.028 * S, 2, 2.4, 0.88)),
        matRock
    ));
    markerStone.position.set(0.32 * S, L.plinthH + 0.13 * S, 0.36 * S);
    markerStone.rotation.set(-0.08, 0.42, 0.04);
    animGroup.add(markerStone);
    groundNodes.push(markerStone);

    const motifMat = makeCanvasDecal('mat_yucca_sunburst_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.rock, primaryColor: '#F3D28B', accentColor: pal.leaf
        });
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.12, clipCircle: true });
    mountSurfaceDecal('yucca_marker_emblem', markerStone, motifMat, [0.135 * S, 0.135 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 8. Standard Sockets & Colliders
    addSocket('tile_center', animGroup, [0, moundTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [crownX, topTipY, crownZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(groundNodes, { name: 'col_yucca_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(foliageNodes, { name: 'col_yucca_foliage', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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