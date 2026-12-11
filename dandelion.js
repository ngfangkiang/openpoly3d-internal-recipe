// Asset: dandelion | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'dandelion',
    name: 'Meadow Dandelion',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'botanical_flora', 'night_glow'],
    sceneTags: ['dandelion', 'flower', 'nature', 'meadow', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_gold', options: ['meadow_gold', 'pastel_dew', 'autumn_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        growthStage: { type: 'select', group: 'structure', default: 'mixed_cluster', options: ['mixed_cluster', 'seed_puff', 'golden_bloom'] },
        hasBudsAndPebbles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Wish Cluster', values: { colorway: 'meadow_gold', accentColor: '', stemHeight: 0.62, growthStage: 'mixed_cluster', hasBudsAndPebbles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Golden Bloom', values: { colorway: 'meadow_gold', accentColor: '', stemHeight: 0.48, growthStage: 'golden_bloom', hasBudsAndPebbles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Dewy Cluster', values: { colorway: 'pastel_dew', accentColor: '', stemHeight: 0.78, growthStage: 'mixed_cluster', hasBudsAndPebbles: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glowing Wish Puff', values: { colorway: 'pastel_dew', accentColor: '#FFE066', stemHeight: 0.66, growthStage: 'seed_puff', hasBudsAndPebbles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Sun Bloom', values: { colorway: 'autumn_amber', accentColor: '#FF9E2C', stemHeight: 0.56, growthStage: 'golden_bloom', hasBudsAndPebbles: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['clover_patch', 'meadow_mushroom_cluster', 'wildflower_daisy_tuft', 'wooden_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeLoftSurface, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_gold', 'pastel_dew', 'autumn_amber'], 'meadow_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.48, 0.78, 0.62);
    const growthStage = pick(options.growthStage, ['mixed_cluster', 'seed_puff', 'golden_bloom'], 'mixed_cluster');
    const hasBudsAndPebbles = options.hasBudsAndPebbles !== undefined ? Boolean(options.hasBudsAndPebbles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, growthStage, hasBudsAndPebbles, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_gold: {
            soil: '#7C583B', moss: '#56A846', leaf: '#44963C', stem: '#68B64E',
            petal: '#F6C62E', puff: '#FFF8EC', seedCore: '#8E6138', pebble: '#8A939E', glow: '#FFE066'
        },
        pastel_dew: {
            soil: '#755B4B', moss: '#65B86E', leaf: '#4EA66A', stem: '#78C480',
            petal: '#FFD95A', puff: '#F4F9FF', seedCore: '#856046', pebble: '#95A2AE', glow: '#A8F0FF'
        },
        autumn_amber: {
            soil: '#6E4C34', moss: '#7B983E', leaf: '#628434', stem: '#7FA048',
            petal: '#F09A2E', puff: '#FFF2DC', seedCore: '#7A4C2A', pebble: '#8B837A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.30 * S,
        plinthH: 0.085 * S,
        crownY: 0.095 * S,
        mainH: stemHeight * S,
        mainTopX: 0.045 * S,
        mainTopZ: -0.02 * S,
        rStemMain: 0.019 * S,
        rPuff: 0.135 * S,
        rBloom: 0.115 * S,
        compH: stemHeight * 0.72 * S,
        compTopX: -0.145 * S,
        compTopZ: 0.075 * S,
        rStemComp: 0.015 * S,
        budH: stemHeight * 0.46 * S,
        budTopX: 0.135 * S,
        budTopZ: -0.095 * S,
        leafLen: 0.25 * S
    });

    const matSoil = makeMat('mat_dand_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_dand_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matLeaf = makeMat('mat_dand_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.48, metalness: 0.03 });
    const matStem = makeMat('mat_dand_stem', 'organic_skin', { color: pal.stem, roughness: 0.44, metalness: 0.03 });
    const matPetal = makeMat('mat_dand_petal', 'cloth_accent', { color: pal.petal, roughness: 0.42, metalness: 0.04 });
    const matPuff = makeMat('mat_dand_puff', 'secondary_trim', { color: pal.puff, roughness: 0.62, metalness: 0.02 });
    const matSeedCore = makeMat('mat_dand_seed_core', 'wood_natural', { color: pal.seedCore, roughness: 0.76, metalness: 0.03 });
    const matPebble = makeMat('mat_dand_pebble', 'stone_mineral', { color: pal.pebble, roughness: 0.72, metalness: 0.03 });
    const matWoodTag = makeMat('mat_dand_wood_tag', 'wood_natural', { color: '#9C6B3F', roughness: 0.74, metalness: 0.02 });
    const matDew = makeMat('mat_dand_dew', 'glass_clear', { color: '#DDF6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false });
    const matGlow = makeMat('mat_dand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dand_soil) matByName.mat_dand_soil.color.set(p.soil);
        if (matByName.mat_dand_moss) matByName.mat_dand_moss.color.set(p.moss);
        if (matByName.mat_dand_leaf) matByName.mat_dand_leaf.color.set(p.leaf);
        if (matByName.mat_dand_stem) matByName.mat_dand_stem.color.set(p.stem);
        if (matByName.mat_dand_petal) matByName.mat_dand_petal.color.set(p.petal);
        if (matByName.mat_dand_puff) matByName.mat_dand_puff.color.set(p.puff);
        if (matByName.mat_dand_seed_core) matByName.mat_dand_seed_core.color.set(p.seedCore);
        if (matByName.mat_dand_pebble) matByName.mat_dand_pebble.color.set(p.pebble);
        if (matByName.mat_dand_glow) {
            matByName.mat_dand_glow.color.set(g);
            setDayEmissive(matByName.mat_dand_glow, g, 0.18);
            setNightEmissive(matByName.mat_dand_glow, g, 1.55);
        }
    });

    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.92, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.96, L.plinthH * 0.80],
        [L.rPlinth * 0.80, L.plinthH],
        [0, L.plinthH]
    ], 18);
    const soilMound = markNamedPart(makeMesh('dandelion_soil_mound', soilGeo, matSoil));
    animGroup.add(soilMound);

    const mossCap = markNamedPart(makeMesh('dandelion_moss_cap', makeSmoothBlob(L.rPlinth * 0.88, {
        wSeg: 14, hSeg: 10, amp: 0.06, scaleX: 1.02, scaleY: 0.24, scaleZ: 0.98
    }), matMoss));
    mossCap.position.set(0, L.plinthH * 0.84, 0);
    animGroup.add(mossCap);

    const leafCount = 8;
    for (let i = 0; i < leafCount; i++) {
        const isInner = i % 2 === 1;
        const ang = (i / leafCount) * Math.PI * 2 + (rand() - 0.5) * 0.22;
        const len = L.leafLen * (isInner ? 0.82 : 1.04) * (0.94 + rand() * 0.12);
        const archH = (isInner ? 0.085 : 0.052) * S;
        const tipDrop = (isInner ? 0.042 : 0.016) * S;
        const leafPath = [
            [0, -0.010 * S, 0],
            [0, archH * 0.65, len * 0.28],
            [0, archH, len * 0.58],
            [0, archH * 0.62, len * 0.84],
            [0, tipDrop, len]
        ];
        const leafStations = [
            { t: 0.0, profile: 'd_trim', scaleX: 0.012 * S, scaleY: 0.020 * S },
            { t: 0.25, profile: 'd_trim', scaleX: 0.014 * S, scaleY: 0.042 * S },
            { t: 0.55, profile: 'd_trim', scaleX: 0.013 * S, scaleY: 0.056 * S },
            { t: 0.82, profile: 'd_trim', scaleX: 0.010 * S, scaleY: 0.040 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.005 * S, scaleY: 0.010 * S }
        ];
        const leafGeo = makeLoftSurface(leafPath, leafStations, {
            tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
        });
        const leafMesh = makeMesh(`dandelion_leaf_${i + 1}`, leafGeo, matLeaf);
        leafMesh.position.set(Math.sin(ang) * 0.025 * S, L.crownY, Math.cos(ang) * 0.025 * S);
        leafMesh.rotation.y = ang;
        leafMesh.rotation.z = (rand() - 0.5) * 0.08;
        animGroup.add(leafMesh);
    }

    const buildCalyx = (prefix, topPos, rCup, sepalCount) => {
        const cupGeo = makeLatheProfile([
            [0, -rCup * 0.7],
            [rCup * 0.55, -rCup * 0.55],
            [rCup * 1.05, 0],
            [rCup * 0.88, rCup * 0.45],
            [0, rCup * 0.35]
        ], 12);
        const cupMesh = makeMesh(`${prefix}_calyx_cup`, cupGeo, matStem);
        cupMesh.position.set(topPos[0], topPos[1], topPos[2]);
        animGroup.add(cupMesh);

        for (let k = 0; k < sepalCount; k++) {
            const a = (k / sepalCount) * Math.PI * 2 + 0.15;
            const sepGeo = makeTaperedTube([
                [0, 0.004 * S, 0],
                [0, -rCup * 0.25, rCup * 1.15],
                [0, -rCup * 0.95, rCup * 1.65]
            ], [rCup * 0.36, rCup * 0.26, rCup * 0.08], 5, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
            const sepMesh = makeMesh(`${prefix}_sepal_${k + 1}`, sepGeo, matLeaf);
            sepMesh.position.set(topPos[0], topPos[1] - rCup * 0.12, topPos[2]);
            sepMesh.rotation.y = a;
            animGroup.add(sepMesh);
        }
    };

    const buildPuffHead = (prefix, centerPos, rHead, tuftCount) => {
        const coreMesh = markNamedPart(makeMesh(`${prefix}_seed_core`, makeSmoothBlob(rHead * 0.36, {
            wSeg: 10, hSeg: 8, amp: 0.08
        }), matSeedCore));
        coreMesh.position.set(centerPos[0], centerPos[1], centerPos[2]);
        animGroup.add(coreMesh);

        const tuftGeo = makeSmoothBlob(rHead * 0.46, { wSeg: 8, hSeg: 6, amp: 0.14 });
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < tuftCount; i++) {
            const fy = 1 - (i / Math.max(1, tuftCount - 1)) * 1.72;
            const radAtY = Math.sqrt(Math.max(0, 1 - fy * fy));
            const theta = goldenAngle * i;
            const dx = Math.cos(theta) * radAtY;
            const dz = Math.sin(theta) * radAtY;
            const dist = rHead * (0.64 + (i % 3) * 0.04);
            const tx = centerPos[0] + dx * dist;
            const ty = centerPos[1] + fy * dist;
            const tz = centerPos[2] + dz * dist;

            const tuft = makeMesh(`${prefix}_puff_tuft_${i + 1}`, tuftGeo, matPuff);
            tuft.position.set(tx, ty, tz);
            tuft.rotation.set(rand() * 1.2, rand() * 1.2, rand() * 1.2);
            animGroup.add(tuft);

            if (i % 2 === 0) {
                makeStrutBetween(`${prefix}_seed_stalk_${i + 1}`, centerPos, [tx, ty, tz], 0.004 * S, matSeedCore, {
                    parent: animGroup, embed: 0.008 * S, radialSeg: 5
                });
            }
        }
        tuftGeo.dispose();

        const sporeGeo = makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 5, amp: 0.08 });
        for (let g = 0; g < 3; g++) {
            const ga = g * (Math.PI * 2 / 3) + 0.4;
            const spore = makeMesh(`${prefix}_wish_glow_${g + 1}`, sporeGeo, matGlow, false);
            spore.position.set(
                centerPos[0] + Math.cos(ga) * rHead * 0.44,
                centerPos[1] + rHead * 0.46,
                centerPos[2] + Math.sin(ga) * rHead * 0.44
            );
            animGroup.add(spore);
        }
        sporeGeo.dispose();
    };

    const buildBloomHead = (prefix, centerPos, rHead, tiltX, tiltZ) => {
        const bloomGroup = new THREE.Group();
        bloomGroup.name = `${prefix}_bloom_holder`;
        bloomGroup.position.set(centerPos[0], centerPos[1], centerPos[2]);
        bloomGroup.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(bloomGroup);

        const disc = markNamedPart(makeMesh(`${prefix}_flower_disc`, makeSmoothBlob(rHead * 0.46, {
            wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0
        }), matSeedCore));
        disc.position.set(0, 0.012 * S, 0);
        bloomGroup.add(disc);

        const outerPetalGeo = makeTaperedTube([
            [0, 0, 0],
            [0, 0.018 * S, rHead * 0.56],
            [0, 0.006 * S, rHead * 1.02]
        ], [rHead * 0.17, rHead * 0.22, rHead * 0.11], 5, 6, { profile: 'ribbon', aspect: 0.36, normalHint: [0, 1, 0] });
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const p = makeMesh(`${prefix}_petal_out_${i + 1}`, outerPetalGeo, matPetal);
            p.position.set(0, 0.006 * S, 0);
            p.rotation.y = a;
            bloomGroup.add(p);
        }
        outerPetalGeo.dispose();

        const innerPetalGeo = makeTaperedTube([
            [0, 0, 0],
            [0, 0.036 * S, rHead * 0.36],
            [0, 0.048 * S, rHead * 0.66]
        ], [rHead * 0.15, rHead * 0.18, rHead * 0.09], 5, 6, { profile: 'ribbon', aspect: 0.40, normalHint: [0, 1, 0] });
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + 0.24;
            const p = makeMesh(`${prefix}_petal_in_${i + 1}`, innerPetalGeo, matPetal);
            p.position.set(0, 0.018 * S, 0);
            p.rotation.y = a;
            bloomGroup.add(p);
        }
        innerPetalGeo.dispose();

        const nectarGeo = makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 5, amp: 0.06 });
        for (let g = 0; g < 3; g++) {
            const ga = g * (Math.PI * 2 / 3);
            const pearl = makeMesh(`${prefix}_nectar_glow_${g + 1}`, nectarGeo, matGlow, false);
            pearl.position.set(Math.cos(ga) * rHead * 0.20, 0.034 * S, Math.sin(ga) * rHead * 0.20);
            bloomGroup.add(pearl);
        }
        nectarGeo.dispose();
    };

    const mainTopY = L.crownY + L.mainH;
    const mainStemGeo = makeTaperedTube([
        [0, L.crownY - 0.020 * S, 0],
        [L.mainTopX * 0.35, L.crownY + L.mainH * 0.36, L.mainTopZ * 0.3],
        [L.mainTopX * 0.78, L.crownY + L.mainH * 0.74, L.mainTopZ * 0.75],
        [L.mainTopX, mainTopY, L.mainTopZ]
    ], [L.rStemMain * 1.18, L.rStemMain, L.rStemMain * 0.88, L.rStemMain * 0.82], 10, 8);
    const mainStem = markNamedPart(makeMesh('dandelion_stem_main', mainStemGeo, matStem));
    animGroup.add(mainStem);

    buildCalyx('main', [L.mainTopX, mainTopY, L.mainTopZ], 0.036 * S, 6);
    if (growthStage === 'golden_bloom') {
        buildBloomHead('main', [L.mainTopX, mainTopY + 0.014 * S, L.mainTopZ], L.rBloom * 1.12, 0.16, -0.08);
    } else {
        buildPuffHead('main', [L.mainTopX, mainTopY + L.rPuff * 0.78, L.mainTopZ], L.rPuff, growthStage === 'seed_puff' ? 18 : 14);
    }

    const compTopY = L.crownY + L.compH;
    const compStemGeo = makeTaperedTube([
        [-0.018 * S, L.crownY - 0.018 * S, 0.015 * S],
        [L.compTopX * 0.42, L.crownY + L.compH * 0.42, L.compTopZ * 0.45],
        [L.compTopX * 0.82, L.crownY + L.compH * 0.78, L.compTopZ * 0.82],
        [L.compTopX, compTopY, L.compTopZ]
    ], [L.rStemComp * 1.15, L.rStemComp, L.rStemComp * 0.88, L.rStemComp * 0.82], 8, 8);
    const compStem = markNamedPart(makeMesh('dandelion_stem_companion', compStemGeo, matStem));
    animGroup.add(compStem);

    buildCalyx('comp', [L.compTopX, compTopY, L.compTopZ], 0.028 * S, 5);
    if (growthStage === 'seed_puff') {
        buildPuffHead('comp', [L.compTopX, compTopY + L.rPuff * 0.56, L.compTopZ], L.rPuff * 0.72, 10);
    } else {
        buildBloomHead('comp', [L.compTopX, compTopY + 0.010 * S, L.compTopZ], L.rBloom * 0.86, 0.24, 0.18);
    }

    if (hasBudsAndPebbles) {
        const budTopY = L.crownY + L.budH;
        const budStemGeo = makeTaperedTube([
            [0.016 * S, L.crownY - 0.016 * S, -0.014 * S],
            [L.budTopX * 0.52, L.crownY + L.budH * 0.54, L.budTopZ * 0.50],
            [L.budTopX, budTopY, L.budTopZ]
        ], [0.013 * S, 0.011 * S, 0.009 * S], 7, 7);
        animGroup.add(makeMesh('dandelion_stem_bud', budStemGeo, matStem));

        const budGeo = makeLatheProfile([
            [0, -0.010 * S],
            [0.026 * S, 0.006 * S],
            [0.032 * S, 0.032 * S],
            [0.020 * S, 0.064 * S],
            [0, 0.078 * S]
        ], 12);
        const budMesh = markNamedPart(makeMesh('dandelion_closed_bud', budGeo, matLeaf));
        budMesh.position.set(L.budTopX, budTopY - 0.005 * S, L.budTopZ);
        budMesh.rotation.set(-0.22, 0, -0.26);
        animGroup.add(budMesh);

        const budTip = makeMesh('dandelion_bud_tip', makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.08 }), matPetal);
        budTip.position.set(L.budTopX + 0.015 * S, budTopY + 0.062 * S, L.budTopZ - 0.014 * S);
        animGroup.add(budTip);

        const pebbleCoords = [
            [-0.16 * S, L.plinthH * 0.96, -0.10 * S, 0.044 * S],
            [0.14 * S, L.plinthH * 0.96, 0.13 * S, 0.036 * S],
            [-0.08 * S, L.plinthH * 0.96, -0.17 * S, 0.030 * S]
        ];
        for (const [idx, [px, py, pz, rPeb]] of pebbleCoords.entries()) {
            const peb = makeMesh(`meadow_pebble_${idx + 1}`, makeSmoothBlob(rPeb, {
                wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05
            }), matPebble);
            peb.position.set(px, py, pz);
            peb.rotation.y = rand() * Math.PI;
            animGroup.add(peb);
        }

        const dewGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.0 });
        for (const [idx, [dx, dy, dz]] of [
            [0.09 * S, L.crownY + 0.048 * S, 0.12 * S],
            [-0.11 * S, L.crownY + 0.044 * S, 0.10 * S],
            [0.05 * S, L.crownY + 0.046 * S, -0.13 * S]
        ].entries()) {
            const dew = makeMesh(`morning_dewdrop_${idx + 1}`, dewGeo, matDew, false);
            dew.position.set(dx, dy, dz);
            animGroup.add(dew);
        }
        dewGeo.dispose();

        const stakeX = 0.16 * S, stakeZ = 0.05 * S;
        const stakePost = makeMesh('meadow_tag_post', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.16 * S, 0.018 * S, 0.004 * S, 1, 2.5)), matWoodTag);
        stakePost.position.set(stakeX, L.plinthH + 0.055 * S, stakeZ);
        stakePost.rotation.set(0.06, -0.35, -0.08);
        animGroup.add(stakePost);

        const stakeBoard = markNamedPart(makeMesh('meadow_tag_board', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.016 * S, 0.005 * S, 2, 2.4)), matWoodTag));
        stakeBoard.position.set(stakeX + 0.006 * S, L.plinthH + 0.125 * S, stakeZ + 0.008 * S);
        stakeBoard.rotation.set(-0.22, -0.35, -0.06);
        animGroup.add(stakeBoard);

        const tagDecalMat = makeCanvasDecal('mat_dand_tag_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#44963C';
            ctx2d.beginPath();
            ctx2d.arc(62, h * 0.5, 26, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#F6C62E';
            ctx2d.beginPath();
            ctx2d.arc(62, h * 0.5, 16, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4A321F';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MEADOW', 102, h * 0.5, w - 120);
        }, { width: 256, height: 128, roughness: 0.45, metalness: 0.04, transparent: false });
        mountSurfaceDecal('meadow_tag_label', stakeBoard, tagDecalMat, [0.092 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.mainTopX, mainTopY + L.rPuff * 1.55, L.mainTopZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_dandelion_main', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}