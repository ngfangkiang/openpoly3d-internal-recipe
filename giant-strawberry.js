// Asset: giant_strawberry | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Hero vinyl_chibi giant strawberry diorama with leafy calyx, golden achenes, spiral vines, blossoms, and fairy dewdrop lantern.

export const meta = {
    id: 'giant_strawberry',
    name: 'Giant Strawberry',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['botanical_landmark', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['strawberry', 'giant_fruit', 'fairytale', 'candy_fairytale', 'botanical', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ruby_ripe', options: ['ruby_ripe', 'sakura_cream', 'golden_honey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        berryPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasVinesAndBlossoms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ruby Ripe Berry', values: { colorway: 'ruby_ripe', accentColor: '', berryPlumpness: 1.0, hasVinesAndBlossoms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sprout Berry', values: { colorway: 'ruby_ripe', accentColor: '', berryPlumpness: 0.85, hasVinesAndBlossoms: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Honey Berry', values: { colorway: 'golden_honey', accentColor: '', berryPlumpness: 1.18, hasVinesAndBlossoms: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Sakura Berry', values: { colorway: 'sakura_cream', accentColor: '#FF9E2C', berryPlumpness: 1.05, hasVinesAndBlossoms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Plump Bare Sakura', values: { colorway: 'sakura_cream', accentColor: '#FF3B6B', berryPlumpness: 1.15, hasVinesAndBlossoms: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['sugar_mushroom_house', 'caramel_garden_arch', 'giant_blueberry_bush', 'fairy_dewdrop_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ruby_ripe', 'sakura_cream', 'golden_honey'], 'ruby_ripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const berryPlumpness = clamp(options.berryPlumpness, 0.85, 1.18, 1.0);
    const hasVinesAndBlossoms = options.hasVinesAndBlossoms !== undefined ? Boolean(options.hasVinesAndBlossoms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, berryPlumpness, hasVinesAndBlossoms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ruby_ripe: { berry: '#D92B42', seed: '#F2C96B', leaf: '#3B8C4A', leafDark: '#2A6B38', petal: '#FFF8F0', soil: '#6D4B34', stone: '#8A8682', glow: '#FFAE3B' },
        sakura_cream: { berry: '#F28AA8', seed: '#FFE29A', leaf: '#4E9A5E', leafDark: '#357345', petal: '#FFF6FA', soil: '#755442', stone: '#9A9396', glow: '#FF9E2C' },
        golden_honey: { berry: '#EE9E32', seed: '#9C5A24', leaf: '#4C923C', leafDark: '#326A2B', petal: '#FFF9E8', soil: '#6B4E32', stone: '#8E8475', glow: '#FFD15C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ruby_ripe;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.24 * S,
        rPlinth: 1.48 * S,
        rSoil: 1.32 * S,
        soilH: 0.26 * S,
        berryBaseY: 0.30 * S,
        berryH: 2.15 * S,
        rBerryMax: 0.92 * berryPlumpness * S,
        calyxY: 2.38 * S,
        stemH: 0.44 * S,
        rSeed: 0.042 * S,
        signX: 0.72 * S,
        signZ: 0.78 * S,
        lanternX: -0.84 * S,
        lanternZ: 0.44 * S,
        rLantern: 0.13 * S
    });

    const matStone = makeMat('mat_berry_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_berry_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm', aoBottom: 0.56
    });
    const matWood = makeMat('mat_berry_wood', 'wood_natural', {
        color: '#8C5B34', roughness: 0.74, metalness: 0.03
    });
    const matLeaf = makeMat('mat_berry_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.56, metalness: 0.02, aoMode: 'warm', aoBottom: 0.62
    });
    const matLeafDark = makeMat('mat_berry_leaf_dark', 'secondary_trim', {
        color: pal.leafDark, roughness: 0.62, metalness: 0.02, aoMode: 'warm', aoBottom: 0.58
    });
    const matBerry = makeMat('mat_berry_skin', 'organic_skin', {
        color: pal.berry, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.42, clearcoatRoughness: 0.22, aoMode: 'warm', aoBottom: 0.64
    });
    const matSeed = makeMat('mat_berry_seed', 'secondary_trim', {
        color: pal.seed, roughness: 0.28, metalness: 0.22
    });
    const matPetal = makeMat('mat_berry_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.48, metalness: 0.02
    });
    const matBrass = makeMat('mat_berry_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_berry_dew', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false, renderOrder: 6
    });
    const matGlow = makeMat('mat_berry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ruby_ripe;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_berry_skin) matByName.mat_berry_skin.color.set(p.berry);
        if (matByName.mat_berry_seed) matByName.mat_berry_seed.color.set(p.seed);
        if (matByName.mat_berry_leaf) matByName.mat_berry_leaf.color.set(p.leaf);
        if (matByName.mat_berry_leaf_dark) matByName.mat_berry_leaf_dark.color.set(p.leafDark);
        if (matByName.mat_berry_petal) matByName.mat_berry_petal.color.set(p.petal);
        if (matByName.mat_berry_soil) matByName.mat_berry_soil.color.set(p.soil);
        if (matByName.mat_berry_stone) matByName.mat_berry_stone.color.set(p.stone);
        if (matByName.mat_berry_glow) {
            matByName.mat_berry_glow.color.set(g);
            setDayEmissive(matByName.mat_berry_glow, g, 0.18);
            setNightEmissive(matByName.mat_berry_glow, g, 1.55);
        }
    });

    // 1. Stepped Diorama Stone Plinth & Soil Mound
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 1.02, 0],
        [L.rPlinth * 1.04, L.plinthH * 0.25],
        [L.rPlinth, L.plinthH * 0.85],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('strawberry_plinth', makeLatheProfile(plinthPts, lodSeg(24, 14)), matStone));
    animGroup.add(plinthMesh);

    const soilPts = [
        [0, L.plinthH - 0.02 * S],
        [L.rSoil, L.plinthH - 0.02 * S],
        [L.rSoil * 0.96, L.plinthH + L.soilH * 0.45],
        [L.rSoil * 0.72, L.plinthH + L.soilH * 0.88],
        [L.rSoil * 0.36, L.plinthH + L.soilH],
        [0, L.plinthH + L.soilH]
    ];
    const soilMesh = markNamedPart(makeMesh('strawberry_soil_mound', makeLatheProfile(soilPts, lodSeg(22, 12)), matSoil));
    animGroup.add(soilMesh);

    const mossGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.1 });
    const mossSpots = [
        [-0.86 * S, -0.58 * S, 0.95],
        [0.88 * S, -0.48 * S, 1.05],
        [-0.22 * S, -0.96 * S, 0.88]
    ];
    for (const [mi, [mx, mz, ms]] of mossSpots.entries()) {
        const moss = makeMesh(`garden_moss_${mi + 1}`, mossGeo, matLeaf);
        moss.position.set(mx, L.plinthH + L.soilH * 0.42, mz);
        moss.scale.setScalar(ms);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 2. Hero Giant Strawberry Lathe Body (Watertight)
    const evalBerryRadius = (yWorld) => {
        const u = clamp((yWorld - L.berryBaseY) / L.berryH, 0, 1, 0);
        if (u <= 0.001 || u >= 0.999) return 0;
        const lowerBelly = Math.sin(Math.pow(u, 0.72) * Math.PI);
        const shoulderTaper = 1.0 - 0.24 * Math.pow(u, 1.65);
        return Math.max(0.02 * S, L.rBerryMax * lowerBelly * shoulderTaper);
    };

    const berryPairs = [[0, L.berryBaseY]];
    const profileSteps = 16;
    for (let i = 1; i < profileSteps; i++) {
        const u = i / profileSteps;
        const y = L.berryBaseY + u * L.berryH;
        berryPairs.push([evalBerryRadius(y), y]);
    }
    berryPairs.push([0, L.berryBaseY + L.berryH]);
    const berryMesh = markNamedPart(makeMesh('strawberry_body', makeLatheProfile(berryPairs, lodSeg(28, 16)), matBerry));
    animGroup.add(berryMesh);

    // 3. Sculpted Golden Achenes (Seeds) across 4 staggered rings
    const seedGeo = makeLatheProfile([
        [0, -L.rSeed * 1.1],
        [L.rSeed * 0.68, -L.rSeed * 0.55],
        [L.rSeed * 0.86, 0],
        [L.rSeed * 0.52, L.rSeed * 0.75],
        [0, L.rSeed * 1.25]
    ], lodSeg(8, 6));
    const seedRings = [
        { u: 0.24, count: 7, phase: 0.15 },
        { u: 0.44, count: 9, phase: 0.50 },
        { u: 0.64, count: 8, phase: 0.20 },
        { u: 0.81, count: 6, phase: 0.65 }
    ];
    let seedIdx = 0;
    for (const ring of seedRings) {
        const yS = L.berryBaseY + ring.u * L.berryH;
        const rCur = evalBerryRadius(yS);
        const rUp = evalBerryRadius(yS + 0.06 * S);
        const rDn = evalBerryRadius(yS - 0.06 * S);
        const slopePitch = Math.atan2(rDn - rUp, 0.12 * S);
        for (let k = 0; k < ring.count; k++) {
            seedIdx++;
            const ang = (k / ring.count) * Math.PI * 2 + ring.phase;
            const rMount = rCur - L.rSeed * 0.25;
            const seed = makeMesh(`berry_seed_${seedIdx}`, seedGeo, matSeed);
            seed.position.set(Math.sin(ang) * rMount, yS, Math.cos(ang) * rMount);
            seed.rotation.order = 'YXZ';
            seed.rotation.set(slopePitch, ang, 0);
            animGroup.add(seed);
        }
    }
    seedGeo.dispose();

    // 4. Layered Leafy Calyx Crown & Curved Hero Stem
    const calyxCapPts = [
        [0, L.calyxY - 0.05 * S],
        [L.rBerryMax * 0.46, L.calyxY - 0.04 * S],
        [L.rBerryMax * 0.42, L.calyxY + 0.08 * S],
        [L.rBerryMax * 0.20, L.calyxY + 0.15 * S],
        [0, L.calyxY + 0.16 * S]
    ];
    const calyxCap = markNamedPart(makeMesh('strawberry_calyx_collar', makeLatheProfile(calyxCapPts, lodSeg(16, 10)), matLeafDark));
    animGroup.add(calyxCap);

    const sepalPts = [
        [0, 0],
        [0.16 * S, 0.12 * S],
        [0.24 * S, 0.34 * S],
        [0.18 * S, 0.58 * S],
        [0, 0.78 * S],
        [-0.18 * S, 0.58 * S],
        [-0.24 * S, 0.34 * S],
        [-0.16 * S, 0.12 * S]
    ];
    const sepalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sepalPts, 0.055 * S, 0.016 * S, { axis: 'y', cornerRadius: 0.03 * S }));
    const sepalCount = 7;
    for (let i = 0; i < sepalCount; i++) {
        const ang = (i / sepalCount) * Math.PI * 2 + 0.22;
        const sepal = makeMesh(`calyx_sepal_${i + 1}`, sepalGeo, i % 2 === 0 ? matLeaf : matLeafDark);
        const rStart = L.rBerryMax * 0.22;
        sepal.position.set(Math.sin(ang) * rStart, L.calyxY + 0.06 * S, Math.cos(ang) * rStart);
        sepal.rotation.order = 'YXZ';
        sepal.rotation.set(0.56 + (rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.08);
        animGroup.add(sepal);
    }
    sepalGeo.dispose();

    const stemPts = [
        [0, L.calyxY + 0.04 * S, 0],
        [0.03 * S, L.calyxY + L.stemH * 0.45, -0.02 * S],
        [0.11 * S, L.calyxY + L.stemH * 0.85, -0.06 * S],
        [0.20 * S, L.calyxY + L.stemH, -0.08 * S]
    ];
    const stemMesh = markNamedPart(makeMesh('strawberry_stem', makeTaperedTube(stemPts, [0.11 * S, 0.085 * S, 0.072 * S, 0.095 * S], 12, lodSeg(10, 6)), matLeafDark));
    animGroup.add(stemMesh);

    // 5. Ground Basal Foliage Collar & Glossy Dewdrops
    const basalLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [0.24 * S, 0.18 * S],
        [0.32 * S, 0.46 * S],
        [0.20 * S, 0.72 * S],
        [0, 0.84 * S],
        [-0.20 * S, 0.72 * S],
        [-0.32 * S, 0.46 * S],
        [-0.24 * S, 0.18 * S]
    ], 0.05 * S, 0.015 * S, { axis: 'y', cornerRadius: 0.04 * S }));
    const basalAngles = [0.25, 1.48, 2.65, 3.92, 5.15];
    for (const [bi, ang] of basalAngles.entries()) {
        const rBase = L.rBerryMax * 0.52;
        const leaf = makeMesh(`basal_leaf_${bi + 1}`, basalLeafGeo, bi % 2 === 0 ? matLeaf : matLeafDark);
        leaf.position.set(Math.sin(ang) * rBase, L.plinthH + L.soilH * 0.72, Math.cos(ang) * rBase);
        leaf.rotation.order = 'YXZ';
        leaf.rotation.set(0.28 + (rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
        animGroup.add(leaf);
    }
    basalLeafGeo.dispose();

    const dewGeo = makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.92, scaleY: 1.22, scaleZ: 0.82 });
    const dewSpecs = [
        { u: 0.68, ang: -0.52, sc: 1.05 },
        { u: 0.60, ang: -0.34, sc: 0.72 },
        { u: 0.52, ang: 2.35, sc: 0.85 }
    ];
    for (const [di, ds] of dewSpecs.entries()) {
        const yD = L.berryBaseY + ds.u * L.berryH;
        const rD = evalBerryRadius(yD) + 0.01 * S;
        const dew = makeMesh(`berry_dewdrop_${di + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.sin(ds.ang) * rD, yD, Math.cos(ds.ang) * rD);
        dew.scale.setScalar(ds.sc);
        dew.rotation.y = ds.ang;
        animGroup.add(dew);
    }
    dewGeo.dispose();

    // 6. Asymmetric Wooden Garden Harvest Plaque + 512px Botanical Decal
    const signPostH = 0.76 * S;
    const signPost = markNamedPart(makeMesh('harvest_sign_post', makeRoundedBox(0.09 * S, signPostH, 0.09 * S, 0.02 * S, 1, 2.5), matWood));
    signPost.position.set(L.signX, L.plinthH + L.soilH * 0.35 + signPostH * 0.5, L.signZ);
    signPost.rotation.y = -0.38;
    animGroup.add(signPost);

    const signBoard = markNamedPart(makeMesh('harvest_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.075 * S, 0.024 * S, 2, 2.4)), matWood));
    signBoard.position.set(L.signX, L.plinthH + L.soilH * 0.35 + signPostH - 0.06 * S, L.signZ);
    signBoard.rotation.set(-0.08, -0.38, 0.03);
    animGroup.add(signBoard);

    const signDecalMat = makeCanvasDecal('mat_strawberry_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(24, 24, w - 48, h - 48);
        ctx2d.strokeStyle = '#6E4726';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(32, 32, w - 64, h - 64);
        ctx2d.fillStyle = pal.berry;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.28, h * 0.52, 62, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.leaf;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28 - 44, h * 0.34);
        ctx2d.lineTo(w * 0.28, h * 0.24);
        ctx2d.lineTo(w * 0.28 + 44, h * 0.34);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#4E311B';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PRIZE', w * 0.66, h * 0.48, w * 0.48);
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('BERRY', w * 0.66, h * 0.68, w * 0.48);
    }, { width: 512, height: 320, roughness: 0.46, metalness: 0.04 });
    mountSurfaceDecal('harvest_sign_decal', signBoard, signDecalMat, [0.48 * S, 0.29 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Structural Toggle: Climbing Vine, Blossoms, Companion Baby Berries & Fairy Lantern
    if (hasVinesAndBlossoms) {
        const vineGeo = wrapRibbonOnSurface(
            (y) => evalBerryRadius(y),
            L.berryBaseY + L.berryH * 0.16,
            L.berryBaseY + L.berryH * 0.78,
            { turns: 0.82, samples: 28, thickness: 0.048 * S, width: 0.056 * S, embed: 0.012 * S, startDeg: 35, profile: 'round' }
        );
        const vineMesh = markNamedPart(makeMesh('strawberry_climbing_vine', vineGeo, matLeafDark));
        animGroup.add(vineMesh);

        const petalGeo = makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.92, scaleY: 0.42, scaleZ: 1.24 });
        const coreGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0 });
        const blossomSpecs = [
            { u: 0.34, ang: 1.02 },
            { u: 0.56, ang: 2.85 },
            { u: 0.72, ang: -1.15 }
        ];
        for (const [bi, bs] of blossomSpecs.entries()) {
            const yB = L.berryBaseY + bs.u * L.berryH;
            const rB = evalBerryRadius(yB) + 0.032 * S;
            const bGrp = new THREE.Group();
            bGrp.name = `strawberry_blossom_${bi + 1}`;
            bGrp.position.set(Math.sin(bs.ang) * rB, yB, Math.cos(bs.ang) * rB);
            bGrp.rotation.order = 'YXZ';
            bGrp.rotation.set(Math.PI * 0.46, bs.ang, 0);
            const core = makeMesh(`blossom_core_${bi + 1}`, coreGeo, matGlow, false);
            core.position.set(0, 0.02 * S, 0);
            bGrp.add(core);
            for (let p = 0; p < 5; p++) {
                const pAng = (p / 5) * Math.PI * 2;
                const pet = makeMesh(`blossom_${bi + 1}_petal_${p + 1}`, petalGeo, matPetal);
                pet.position.set(Math.sin(pAng) * 0.095 * S, 0, Math.cos(pAng) * 0.095 * S);
                pet.rotation.y = pAng;
                bGrp.add(pet);
            }
            animGroup.add(bGrp);
        }
        petalGeo.dispose();
        coreGeo.dispose();

        const babyGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0.05 * S],
            [0.24 * S, 0.19 * S],
            [0.20 * S, 0.38 * S],
            [0.09 * S, 0.50 * S],
            [0, 0.54 * S]
        ], lodSeg(14, 8));
        const babyCapGeo = makeLatheProfile([
            [0, 0],
            [0.16 * S, 0.01 * S],
            [0.12 * S, 0.07 * S],
            [0, 0.10 * S]
        ], lodSeg(10, 6));
        const babySpots = [
            { name: 'baby_berry_l', x: -0.62 * S, z: 0.82 * S, tiltX: 0.14, tiltZ: 0.16, sc: 1.0 },
            { name: 'baby_berry_r', x: 0.78 * S, z: -0.62 * S, tiltX: -0.15, tiltZ: -0.12, sc: 0.86 }
        ];
        for (const bb of babySpots) {
            const bMesh = markNamedPart(makeMesh(bb.name, babyGeo, matBerry));
            bMesh.position.set(bb.x, L.plinthH + L.soilH * 0.45, bb.z);
            bMesh.rotation.set(bb.tiltX, rand() * Math.PI, bb.tiltZ);
            bMesh.scale.setScalar(bb.sc);
            const bCap = makeMesh(`${bb.name}_calyx`, babyCapGeo, matLeaf);
            bCap.position.set(0, 0.48 * S, 0);
            bMesh.add(bCap);
            animGroup.add(bMesh);
        }
        babyGeo.dispose();
        babyCapGeo.dispose();

        // Shepherd's Hook Fairy Dewdrop Lantern (Clamped inside plinth)
        const postBaseY = L.plinthH + L.soilH * 0.36;
        const hookPts = [
            [L.lanternX, postBaseY, L.lanternZ],
            [L.lanternX - 0.04 * S, postBaseY + 0.65 * S, L.lanternZ + 0.02 * S],
            [L.lanternX - 0.02 * S, postBaseY + 1.24 * S, L.lanternZ + 0.06 * S],
            [L.lanternX + 0.14 * S, postBaseY + 1.38 * S, L.lanternZ + 0.14 * S],
            [L.lanternX + 0.24 * S, postBaseY + 1.24 * S, L.lanternZ + 0.18 * S]
        ];
        const hookMesh = markNamedPart(makeMesh('fairy_lantern_post', makeTaperedTube(hookPts, [0.036 * S, 0.028 * S, 0.024 * S, 0.022 * S, 0.018 * S], 16, lodSeg(8, 6)), matBrass));
        animGroup.add(hookMesh);

        const lx = L.lanternX + 0.24 * S;
        const ly = postBaseY + 1.07 * S;
        const lz = L.lanternZ + 0.18 * S;
        const lCap = makeMesh('fairy_lantern_cap', makeLatheProfile([
            [0, 0],
            [L.rLantern * 0.92, 0.01 * S],
            [L.rLantern * 0.62, 0.09 * S],
            [0, 0.13 * S]
        ], lodSeg(12, 8)), matBrass);
        lCap.position.set(lx, ly + L.rLantern * 0.72, lz);
        animGroup.add(lCap);

        const lCore = makeMesh('fairy_lantern_core', makeSmoothBlob(L.rLantern * 0.56, { wSeg: 10, hSeg: 8, amp: 0.04 }), matGlow, false);
        lCore.position.set(lx, ly, lz);
        animGroup.add(lCore);

        const lGlass = markNamedPart(makeMesh('fairy_lantern_glass', makeLatheProfile([
            [0, -L.rLantern * 1.05],
            [L.rLantern * 0.78, -L.rLantern * 0.52],
            [L.rLantern * 0.96, 0.05 * S],
            [L.rLantern * 0.68, L.rLantern * 0.76],
            [0, L.rLantern * 0.82]
        ], lodSeg(14, 8)), matDew, false));
        lGlass.position.set(lx, ly, lz);
        animGroup.add(lGlass);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + L.soilH * 0.5, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.calyxY + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_strawberry_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(berryMesh, { name: 'col_strawberry_body', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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