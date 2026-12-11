// Asset: giant_citrus_fruit | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Vinyl-chibi giant tropical citrus diorama with dimpled rind, leafy stem, blossoms,
// optional juicy front wedge slice, orchard harvest sign, and miniature wooden ladder.

export const meta = {
    id: 'giant_citrus_fruit',
    name: 'Giant Citrus Fruit',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.7, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_landmark', 'harvestable_prop', 'night_bioluminescence'],
    sceneTags: ['citrus', 'fruit', 'orange', 'tropical', 'nature', 'giant', 'orchard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'valencia_orange', options: ['valencia_orange', 'ruby_grapefruit', 'golden_yuzu', 'key_lime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fruitRadius: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        hasSlicedWedge: { type: 'boolean', group: 'structure', default: true },
        blossomTier: { type: 'select', group: 'structure', default: 'lush', options: ['minimal', 'lush', 'royal_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sun-Ripened Valencia',
            values: { colorway: 'valencia_orange', accentColor: '', fruitRadius: 1.05, hasSlicedWedge: true, blossomTier: 'lush', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Key Lime',
            values: { colorway: 'key_lime', accentColor: '', fruitRadius: 0.85, hasSlicedWedge: false, blossomTier: 'minimal', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Prize Ruby Grapefruit',
            values: { colorway: 'ruby_grapefruit', accentColor: '', fruitRadius: 1.30, hasSlicedWedge: true, blossomTier: 'royal_crown', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Golden Yuzu',
            values: { colorway: 'golden_yuzu', accentColor: '#FFBE3B', fruitRadius: 1.10, hasSlicedWedge: true, blossomTier: 'royal_crown', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Whole Orchard Harvest',
            values: { colorway: 'ruby_grapefruit', accentColor: '#FF6B8A', fruitRadius: 1.20, hasSlicedWedge: false, blossomTier: 'lush', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tropical_harvest_crate', 'stylized_citrus_tree', 'orchard_juice_stand', 'wooden_garden_wheelbarrow'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['valencia_orange', 'ruby_grapefruit', 'golden_yuzu', 'key_lime'], 'valencia_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fruitRadius = clamp(options.fruitRadius, 0.85, 1.30, 1.05);
    const hasSlicedWedge = options.hasSlicedWedge !== undefined ? Boolean(options.hasSlicedWedge) : true;
    const blossomTier = pick(options.blossomTier, ['minimal', 'lush', 'royal_crown'], 'lush');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fruitRadius, hasSlicedWedge, blossomTier, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        valencia_orange: {
            rind: '#F57C1F',
            pulp: '#FF9829',
            pulpDeep: '#E05A0B',
            pith: '#FFF3D9',
            leaf: '#3E8E41',
            leafLight: '#5CB85C',
            glow: '#FFB347',
            labelBg: '#6E4726',
            labelTitle: 'VALENCIA'
        },
        ruby_grapefruit: {
            rind: '#F28B66',
            pulp: '#E84A63',
            pulpDeep: '#B82843',
            pith: '#FFF0E6',
            leaf: '#367E44',
            leafLight: '#52A35E',
            glow: '#FF6B8A',
            labelBg: '#5C3924',
            labelTitle: 'RUBY RED'
        },
        golden_yuzu: {
            rind: '#F2C12E',
            pulp: '#FFE066',
            pulpDeep: '#D99B16',
            pith: '#FFF9E3',
            leaf: '#438F3F',
            leafLight: '#68B858',
            glow: '#FFD54F',
            labelBg: '#634322',
            labelTitle: 'YUZU GOLD'
        },
        key_lime: {
            rind: '#68B838',
            pulp: '#A6E25B',
            pulpDeep: '#5C9E28',
            pith: '#F4FAE8',
            leaf: '#2B6E3C',
            leafLight: '#499955',
            glow: '#9EFF6B',
            labelBg: '#543A22',
            labelTitle: 'KEY LIME'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.valencia_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rFruit = fruitRadius * S;
    const rFruitY = rFruit * 0.90;
    const plinthH = 0.24 * S;
    const rPlinth = rFruit * 1.42;

    const L = strictLayout({
        S,
        rFruit,
        rFruitY,
        plinthH,
        rPlinth,
        fruitCenterY: plinthH + rFruitY - 0.08 * S,
        stemBaseY: plinthH + rFruitY * 2 - 0.14 * S,
        stemHeight: 0.44 * S,
        rSlice: rFruit * 0.56,
        sliceThick: 0.20 * S,
        leafCount: blossomTier === 'minimal' ? 2 : (blossomTier === 'lush' ? 4 : 6),
        blossomCount: blossomTier === 'minimal' ? 0 : (blossomTier === 'lush' ? 2 : 4),
        dewCount: blossomTier === 'minimal' ? 3 : (blossomTier === 'lush' ? 5 : 7)
    });

    const matSoil = makeMat('mat_citrus_soil', 'stone_mineral', { color: '#7A583B', roughness: 0.90, metalness: 0.02 });
    const matStone = makeMat('mat_citrus_stone', 'stone_mineral', { color: '#8A8F99', roughness: 0.88, metalness: 0.02 });
    const matGrass = makeMat('mat_citrus_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matBark = makeMat('mat_citrus_bark', 'wood_natural', { color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matWood = makeMat('mat_citrus_wood', 'wood_natural', { color: '#A36F40', roughness: 0.72, metalness: 0.03 });
    const matPith = makeMat('mat_citrus_pith', 'secondary_trim', { color: pal.pith, roughness: 0.68, metalness: 0.02 });
    const matRind = makeMat('mat_citrus_rind', 'primary_surface', {
        color: pal.rind, roughness: 0.34, metalness: 0.04,
        microKind: 'cork', normalScale: 0.45,
        clearcoat: 0.32, clearcoatRoughness: 0.24
    });
    const matLeaf = makeMat('mat_citrus_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.42, metalness: 0.04 });
    const matLeafTip = makeMat('mat_citrus_leaf_light', 'cloth_accent', { color: pal.leafLight, roughness: 0.46, metalness: 0.03 });
    const matPetal = makeMat('mat_citrus_petal', 'secondary_trim', { color: '#FFF8EC', roughness: 0.48, metalness: 0.02 });
    const matBrass = makeMat('mat_citrus_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86 });
    const matDew = makeMat('mat_citrus_dew', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matNectar = makeMat('mat_citrus_nectar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.valencia_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_citrus_rind) matByName.mat_citrus_rind.color.set(p.rind);
        if (matByName.mat_citrus_pith) matByName.mat_citrus_pith.color.set(p.pith);
        if (matByName.mat_citrus_leaf) matByName.mat_citrus_leaf.color.set(p.leaf);
        if (matByName.mat_citrus_leaf_light) matByName.mat_citrus_leaf_light.color.set(p.leafLight);
        if (matByName.mat_citrus_nectar_glow) {
            matByName.mat_citrus_nectar_glow.color.set(g);
            setDayEmissive(matByName.mat_citrus_nectar_glow, g, 0.18);
            setNightEmissive(matByName.mat_citrus_nectar_glow, g, 1.45);
        }
    });

    // 1. Miniature Orchard Diorama Plinth
    const plinthGroup = makeGroup('citrus_plinth_group');
    animGroup.add(plinthGroup);

    const plinthBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.72],
        [L.rPlinth * 0.90, L.plinthH * 0.86],
        [0, L.plinthH * 0.86]
    ], lodSeg(24, 16));
    const plinthBase = markNamedPart(makeMesh('orchard_plinth_base', plinthBaseGeo, matSoil));
    plinthGroup.add(plinthBase);

    const grassCapGeo = makeLatheProfile([
        [0, L.plinthH * 0.76],
        [L.rPlinth * 0.89, L.plinthH * 0.76],
        [L.rPlinth * 0.93, L.plinthH * 0.92],
        [L.rPlinth * 0.84, L.plinthH * 1.04],
        [L.rPlinth * 0.45, L.plinthH * 1.08],
        [0, L.plinthH * 1.09]
    ], lodSeg(24, 16));
    const grassCap = markNamedPart(makeMesh('orchard_grass_cap', grassCapGeo, matGrass));
    plinthGroup.add(grassCap);

    // Clamped pebbles & moss tufts around plinth perimeter
    const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05 });
    const pebbleAngles = [0.35, 1.25, 2.30, 3.55, 4.75, 5.65];
    for (const [pi, ang] of pebbleAngles.entries()) {
        const dist = L.rPlinth * (0.72 + rand() * 0.08);
        const px = Math.cos(ang) * dist;
        const pz = Math.sin(ang) * dist;
        const pb = makeMesh(`orchard_pebble_${pi + 1}`, pebbleGeo, matStone);
        const sMod = 0.75 + rand() * 0.45;
        pb.scale.set(sMod, sMod, sMod);
        pb.position.set(px, L.plinthH + 0.02 * S, pz);
        pb.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
        plinthGroup.add(pb);
    }
    pebbleGeo.dispose();

    const mossGeo = makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.2 });
    const mossAngles = [0.85, 2.75, 4.15, 5.30];
    for (const [mi, ang] of mossAngles.entries()) {
        const dist = L.rPlinth * 0.68;
        const ms = makeMesh(`orchard_moss_tuft_${mi + 1}`, mossGeo, matLeafTip);
        ms.position.set(Math.cos(ang) * dist, L.plinthH + 0.03 * S, Math.sin(ang) * dist);
        ms.rotation.y = rand() * Math.PI * 2;
        plinthGroup.add(ms);
    }
    mossGeo.dispose();

    // 2. Hero Giant Citrus Fruit Body (Watertight Oblate Lathe with Top Stem Dimple & Navel)
    const bodyPts = [];
    const latSteps = 18;
    for (let i = 0; i <= latSteps; i++) {
        const t = i / latSteps;
        const theta = -Math.PI * 0.5 + t * Math.PI;
        let rx = Math.cos(theta) * L.rFruit;
        let ry = Math.sin(theta) * L.rFruitY;
        // Subtle stylized citrus shoulder fullness & top stem dimple
        if (t > 0.84) {
            const dimple = Math.pow((t - 0.84) / 0.16, 2);
            ry -= dimple * 0.10 * L.rFruitY;
        }
        // Subtle bottom navel dimple
        if (t < 0.12) {
            const navel = Math.pow((0.12 - t) / 0.12, 2);
            ry += navel * 0.04 * L.rFruitY;
        }
        // Subtle organic citrus ribbing bulge at equator
        rx *= 1 + 0.025 * Math.sin(t * Math.PI);
        if (i === 0) rx = 0;
        if (i === latSteps) rx = 0;
        bodyPts.push([Math.max(0, rx), ry]);
    }
    const fruitBodyGeo = makeLatheProfile(bodyPts, lodSeg(28, 20));
    const fruitBody = markNamedPart(makeMesh('giant_citrus_body', fruitBodyGeo, matRind));
    fruitBody.position.set(0, L.fruitCenterY, 0);
    animGroup.add(fruitBody);

    // 3. Crown Calyx Star & Woody Orchard Stem
    const calyxGroup = makeGroup('citrus_calyx_group');
    calyxGroup.position.set(0, L.stemBaseY, 0);
    animGroup.add(calyxGroup);

    const calyxHub = makeMesh('citrus_calyx_hub', makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.45, scaleZ: 1.25 }), matLeaf);
    calyxHub.position.set(0, 0.01 * S, 0);
    calyxGroup.add(calyxHub);

    const sepalGeo = makeBeveledExtrude([
        [-0.055 * S, 0],
        [-0.085 * S, 0.10 * S],
        [0, 0.24 * S],
        [0.085 * S, 0.10 * S],
        [0.055 * S, 0]
    ], 0.036 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.015 * S });
    for (let si = 0; si < 5; si++) {
        const ang = (si / 5) * Math.PI * 2 + 0.2;
        const sepal = makeMesh(`citrus_calyx_sepal_${si + 1}`, sepalGeo, matLeaf);
        sepal.position.set(Math.sin(ang) * 0.06 * S, 0.02 * S, Math.cos(ang) * 0.06 * S);
        sepal.rotation.set(0.32, ang, 0);
        calyxGroup.add(sepal);
    }
    sepalGeo.dispose();

    const stemPts = [
        [0, -0.05 * S, 0],
        [0.02 * S, L.stemHeight * 0.35, -0.01 * S],
        [0.07 * S, L.stemHeight * 0.72, 0.03 * S],
        [0.14 * S, L.stemHeight, 0.06 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.095 * S, 0.072 * S, 0.060 * S, 0.054 * S], lodSeg(12, 8), lodSeg(10, 8), { capEnds: true });
    const stemMesh = markNamedPart(makeMesh('citrus_woody_stem', stemGeo, matBark));
    calyxGroup.add(stemMesh);

    const twigPts = [
        [0.05 * S, L.stemHeight * 0.58, 0.02 * S],
        [-0.12 * S, L.stemHeight * 0.78, 0.10 * S],
        [-0.28 * S, L.stemHeight * 0.86, 0.18 * S]
    ];
    const twigGeo = makeTaperedTube(twigPts, [0.044 * S, 0.032 * S, 0.022 * S], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
    const twigMesh = makeMesh('citrus_side_twig', twigGeo, matBark);
    calyxGroup.add(twigMesh);

    // 4. Plump Stylized Vinyl Citrus Leaves (Scales with blossomTier)
    const leafGeo = makeCurvedPatch(0.38 * S, 0.62 * S, 0.038 * S, 0.55, 0.42, { segX: 6, segY: 8, oval: 0.92 });
    const leafConfigs = [
        { pos: [0.08 * S, L.stemHeight * 0.66, 0.03 * S], rot: [0.68, 0.55, -0.35], sc: 1.08, mat: matLeaf },
        { pos: [-0.02 * S, L.stemHeight * 0.52, -0.04 * S], rot: [0.76, -2.15, 0.25], sc: 0.96, mat: matLeaf },
        { pos: [-0.14 * S, L.stemHeight * 0.78, 0.11 * S], rot: [0.82, -0.75, 0.30], sc: 0.88, mat: matLeafTip },
        { pos: [0.10 * S, L.stemHeight * 0.82, -0.02 * S], rot: [0.58, 2.35, -0.22], sc: 0.84, mat: matLeafTip },
        { pos: [-0.24 * S, L.stemHeight * 0.84, 0.16 * S], rot: [0.92, -1.35, 0.18], sc: 0.74, mat: matLeaf },
        { pos: [0.05 * S, L.stemHeight * 0.44, 0.05 * S], rot: [0.85, 1.45, -0.28], sc: 0.80, mat: matLeaf }
    ];
    for (let li = 0; li < L.leafCount; li++) {
        const cfg = leafConfigs[li];
        const leafHolder = makeGroup(`citrus_leaf_holder_${li + 1}`);
        leafHolder.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        leafHolder.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
        const leafMesh = markNamedPart(makeMesh(`citrus_leaf_${li + 1}`, leafGeo, cfg.mat));
        leafMesh.scale.set(cfg.sc, cfg.sc, cfg.sc);
        leafMesh.position.set(0, 0.28 * S * cfg.sc, 0);
        leafHolder.add(leafMesh);

        makeStrutBetween(
            `citrus_leaf_midrib_${li + 1}`,
            [0, -0.03 * S, 0],
            [0, 0.46 * S * cfg.sc, -0.05 * S * cfg.sc],
            [0.018 * S, 0.008 * S],
            matLeafTip,
            { parent: leafHolder, embed: 0.01 * S }
        );
        calyxGroup.add(leafHolder);
    }
    leafGeo.dispose();

    // 5. Sculpted 5-Petal Citrus Blossoms with Glowing Nectar Stamens
    if (L.blossomCount > 0) {
        const petalGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 0.34, scaleZ: 1.35 });
        const stamenGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 0.75, scaleZ: 1.0 });
        const blossomSlots = [
            { pos: [-0.27 * S, L.stemHeight * 0.88, 0.19 * S], rot: [0.35, -0.4, 0.25], sc: 1.05 },
            { pos: [0.15 * S, L.stemHeight * 0.98, 0.07 * S], rot: [0.22, 0.8, -0.30], sc: 0.95 },
            { pos: [-0.10 * S, L.stemHeight * 0.72, -0.09 * S], rot: [-0.35, 2.4, 0.18], sc: 0.90 },
            { pos: [0.04 * S, L.stemHeight * 0.62, 0.14 * S], rot: [0.48, 0.2, -0.15], sc: 0.85 }
        ];
        for (let bi = 0; bi < L.blossomCount; bi++) {
            const slot = blossomSlots[bi];
            const bGroup = makeGroup(`citrus_blossom_${bi + 1}`);
            bGroup.position.set(slot.pos[0], slot.pos[1], slot.pos[2]);
            bGroup.rotation.set(slot.rot[0], slot.rot[1], slot.rot[2]);
            bGroup.scale.set(slot.sc, slot.sc, slot.sc);
            for (let p = 0; p < 5; p++) {
                const pang = (p / 5) * Math.PI * 2;
                const pet = makeMesh(`blossom_${bi + 1}_petal_${p + 1}`, petalGeo, matPetal);
                pet.position.set(Math.sin(pang) * 0.085 * S, 0.01 * S, Math.cos(pang) * 0.085 * S);
                pet.rotation.set(-0.22, pang, 0);
                bGroup.add(pet);
            }
            const core = makeMesh(`blossom_${bi + 1}_stamen`, stamenGeo, matNectar);
            core.position.set(0, 0.04 * S, 0);
            bGroup.add(core);
            calyxGroup.add(bGroup);
        }
        petalGeo.dispose();
        stamenGeo.dispose();
    }

    // 6. Optional Juicy Foreground Citrus Wedge Slice (Structure Knob)
    if (hasSlicedWedge) {
        const wedgeGroup = makeGroup('citrus_sliced_wedge_group');
        const wedgeX = L.rFruit * 0.66;
        const wedgeZ = L.rFruit * 0.72;
        wedgeGroup.position.set(wedgeX, L.plinthH + 0.04 * S, wedgeZ);
        wedgeGroup.rotation.set(-0.20, -0.52, 0.08);
        animGroup.add(wedgeGroup);

        // Semi-circular outer rind arc
        const rindPts = [];
        const arcSegs = 16;
        const rOuter = L.rSlice;
        const rInner = L.rSlice * 0.88;
        for (let i = 0; i <= arcSegs; i++) {
            const a = Math.PI + (i / arcSegs) * Math.PI;
            rindPts.push([Math.cos(a) * rOuter, Math.sin(a) * rOuter + rOuter]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const a = Math.PI + (i / arcSegs) * Math.PI;
            rindPts.push([Math.cos(a) * rInner, Math.sin(a) * rInner + rOuter]);
        }
        const wedgeRindGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rindPts, L.sliceThick, 0.018 * S, { axis: 'z', cornerRadius: 0.012 * S }));
        const wedgeRind = markNamedPart(makeMesh('citrus_wedge_rind', wedgeRindGeo, matRind));
        wedgeGroup.add(wedgeRind);

        // Stepped pith & juicy pulp core slab (inset 0.012 * S in Z from rind edges for zero Z-fighting)
        const pithPts = [];
        const rPith = L.rSlice * 0.90;
        for (let i = 0; i <= arcSegs; i++) {
            const a = Math.PI + (i / arcSegs) * Math.PI;
            pithPts.push([Math.cos(a) * rPith, Math.sin(a) * rPith + rOuter]);
        }
        const wedgePithGeo = makeBeveledExtrude(pithPts, L.sliceThick - 0.024 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S });
        const wedgePith = markNamedPart(makeMesh('citrus_wedge_pith', wedgePithGeo, matPith));
        wedgeGroup.add(wedgePith);

        // 512px Juicy Segmented Citrus Pulp Canvas Decal
        const pulpDecalMat = makeCanvasDecal('mat_citrus_pulp_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5;
            const cy = h * 0.06;
            const rad = w * 0.45;
            // Outer pith semi-circle
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0, Math.PI);
            ctx2d.closePath();
            ctx2d.fillStyle = pal.pith;
            ctx2d.fill();

            // 5 juicy citrus segments
            const segCount = 5;
            const padAng = 0.09;
            for (let s = 0; s < segCount; s++) {
                const a0 = padAng + (s / segCount) * (Math.PI - padAng * 2) + 0.03;
                const a1 = padAng + ((s + 1) / segCount) * (Math.PI - padAng * 2) - 0.03;
                const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad * 0.88);
                grad.addColorStop(0, pal.pulp);
                grad.addColorStop(0.75, pal.pulpDeep);
                grad.addColorStop(1, pal.pulp);
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos((a0 + a1) * 0.5) * rad * 0.10, cy + Math.sin((a0 + a1) * 0.5) * rad * 0.10);
                ctx2d.arc(cx, cy, rad * 0.86, a0, a1);
                ctx2d.closePath();
                ctx2d.fillStyle = grad;
                ctx2d.fill();

                // Glossy juice vesicle highlights
                ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.36)';
                ctx2d.lineWidth = 4;
                ctx2d.beginPath();
                ctx2d.arc(cx, cy, rad * 0.62, a0 + 0.06, a1 - 0.06);
                ctx2d.stroke();

                // Tiny citrus seed near center
                const midA = (a0 + a1) * 0.5;
                ctx2d.fillStyle = '#FFF9E8';
                ctx2d.beginPath();
                ctx2d.ellipse(
                    cx + Math.cos(midA) * rad * 0.28,
                    cy + Math.sin(midA) * rad * 0.28,
                    9, 5, midA, 0, Math.PI * 2
                );
                ctx2d.fill();
            }
        }, { width: 512, height: 256, roughness: 0.20, metalness: 0.04 });

        mountSurfaceDecal('citrus_wedge_pulp_front', wedgePith, pulpDecalMat, [rPith * 1.88, rPith * 0.94], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: wedgeGroup
        });
        mountSurfaceDecal('citrus_wedge_pulp_back', wedgePith, pulpDecalMat, [rPith * 1.88, rPith * 0.94], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: wedgeGroup
        });
    }

    // 7. Hero Asymmetric Orchard Harvest Sign (Front-Left) + Vintage Citrus Plaque
    const signGroup = makeGroup('orchard_sign_group');
    const signX = -L.rFruit * 0.82;
    const signZ = L.rFruit * 0.62;
    signGroup.position.set(signX, L.plinthH - 0.02 * S, signZ);
    signGroup.rotation.set(0.05, 0.42, -0.04);
    animGroup.add(signGroup);

    const signPost = makeMesh('orchard_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.74 * S, 0.09 * S, 0.02 * S, 2, 2.5)), matBark);
    signPost.position.set(0, 0.37 * S, 0);
    signGroup.add(signPost);

    const signBoard = markNamedPart(makeMesh('orchard_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.07 * S, 0.02 * S, 2, 2.4)), matWood));
    signBoard.position.set(0, 0.56 * S, 0.045 * S);
    signGroup.add(signBoard);

    const rivetGeo = makeSmoothBlob(0.020 * S, { wSeg: 6, hSeg: 6, amp: 0.02 });
    for (const sx of [-0.22 * S, 0.22 * S]) {
        const rv = makeMesh(`sign_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rv.position.set(sx, 0.56 * S, 0.080 * S);
        signGroup.add(rv);
    }
    rivetGeo.dispose();

    const signDecalMat = makeCanvasDecal('mat_orchard_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8C06A';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);

        // Mini citrus icon on left
        ctx2d.beginPath();
        ctx2d.arc(92, h * 0.5, 44, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.rind;
        ctx2d.fill();
        ctx2d.lineWidth = 5;
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.labelTitle, w * 0.62, h * 0.38, w * 0.56);

        ctx2d.fillStyle = '#E8C06A';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PRIZE HARVEST', w * 0.62, h * 0.70, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08, transparent: false });

    mountSurfaceDecal('orchard_sign_plaque', signBoard, signDecalMat, [0.48 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: signGroup
    });

    // 8. Back-3/4 Scale Storyteller: Miniature Wooden Harvest Ladder Leaning on Rear-Left
    const ladderGroup = makeGroup('harvest_ladder_group');
    const ladAng = -2.35;
    const ladBotR = L.rPlinth * 0.76;
    const ladTopR = L.rFruit * 0.86;
    const ladBaseY = L.plinthH - 0.02 * S;
    const ladTopY = L.fruitCenterY + L.rFruitY * 0.36;
    const ladHalfW = 0.16 * S;
    const cosA = Math.cos(ladAng);
    const sinA = Math.sin(ladAng);
    const tanX = -sinA;
    const tanZ = cosA;

    for (const sgn of [-1, 1]) {
        const botPt = [cosA * ladBotR + tanX * sgn * ladHalfW, ladBaseY, sinA * ladBotR + tanZ * sgn * ladHalfW];
        const topPt = [cosA * ladTopR + tanX * sgn * ladHalfW, ladTopY, sinA * ladTopR + tanZ * sgn * ladHalfW];
        makeStrutBetween(
            `harvest_ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            botPt, topPt, [0.028 * S, 0.026 * S], matWood,
            { parent: ladderGroup, embed: 0.03 * S }
        );
    }
    const rungCount = 4;
    for (let ri = 0; ri < rungCount; ri++) {
        const f = 0.18 + (ri / (rungCount - 1)) * 0.66;
        const rCur = ladBotR + (ladTopR - ladBotR) * f;
        const yCur = ladBaseY + (ladTopY - ladBaseY) * f;
        const pL = [cosA * rCur + tanX * ladHalfW, yCur, sinA * rCur + tanZ * ladHalfW];
        const pR = [cosA * rCur - tanX * ladHalfW, yCur, sinA * rCur - tanZ * ladHalfW];
        makeStrutBetween(`harvest_ladder_rung_${ri + 1}`, pL, pR, 0.020 * S, matBark, { parent: ladderGroup, embed: 0.02 * S });
    }
    markNamedPart(ladderGroup);
    animGroup.add(ladderGroup);

    // 9. Glistening Dewdrops / Firefly Nectar Pearls on Upper Fruit Shoulder
    const dewGeo = makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
    const dewPositions = [
        [0.42, 0.62],
        [-0.58, 0.55],
        [1.45, 0.58],
        [2.65, 0.52],
        [-1.65, 0.66],
        [0.08, 0.72],
        [-2.70, 0.48]
    ];
    for (let di = 0; di < L.dewCount; di++) {
        const [az, el] = dewPositions[di];
        const rx = Math.cos(el) * L.rFruit * 0.99;
        const ry = Math.sin(el) * L.rFruitY * 0.99;
        const dewMat = (di % 3 === 0) ? matNectar : matDew;
        const dew = makeMesh(`citrus_dewdrop_${di + 1}`, dewGeo, dewMat, false);
        dew.position.set(Math.sin(az) * rx, L.fruitCenterY + ry, Math.cos(az) * rx);
        const dScale = 0.75 + (di % 3) * 0.25;
        dew.scale.set(dScale, dScale, dScale);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.84], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.stemBaseY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_citrus_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(fruitBody, { name: 'col_citrus_body', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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