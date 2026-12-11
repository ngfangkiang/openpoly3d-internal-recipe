// Asset: flowering_rose_bush | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Miniature Diorama Flowering Rose Bush with Layered Petals, Woody Canes & Garden Border

export const meta = {
    id: 'flowering_rose_bush',
    name: 'Flowering Rose Bush',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_foliage', 'garden_decor', 'night_fireflies', 'equippable_sockets'],
    sceneTags: ['nature', 'bush', 'rose', 'flower', 'garden', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_garden', options: ['crimson_garden', 'blush_peony', 'golden_sunburst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bushSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        bloomDensity: { type: 'select', group: 'structure', default: 'full', options: ['budding', 'full', 'lush'] },
        hasStoneBorder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Garden Rose', values: { colorway: 'crimson_garden', accentColor: '', bushSpread: 1.0, bloomDensity: 'full', hasStoneBorder: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Peony Shrub', values: { colorway: 'blush_peony', accentColor: '', bushSpread: 0.82, bloomDensity: 'budding', hasStoneBorder: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Lush Briar', values: { colorway: 'crimson_garden', accentColor: '', bushSpread: 1.22, bloomDensity: 'lush', hasStoneBorder: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Dew Roses', values: { colorway: 'blush_peony', accentColor: '#FFCE54', bushSpread: 1.05, bloomDensity: 'lush', hasStoneBorder: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Sunburst Bush', values: { colorway: 'golden_sunburst', accentColor: '#FF9E2C', bushSpread: 1.12, bloomDensity: 'full', hasStoneBorder: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['stone_garden_bench', 'wooden_garden_trellis', 'terracotta_flower_planter', 'ornate_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_garden', 'blush_peony', 'golden_sunburst'], 'crimson_garden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bushSpread = clamp(options.bushSpread, 0.82, 1.22, 1.0);
    const bloomDensity = pick(options.bloomDensity, ['budding', 'full', 'lush'], 'full');
    const hasStoneBorder = options.hasStoneBorder !== undefined ? Boolean(options.hasStoneBorder) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bushSpread, bloomDensity, hasStoneBorder, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_garden: {
            roseMain: '#D62E48', roseCore: '#9C1830',
            leafMain: '#388546', leafTip: '#5CB554',
            soil: '#5A3E2B', stone: '#8B9098', bark: '#68452C',
            woodSign: '#9E6E42', dew: '#FFF0B8'
        },
        blush_peony: {
            roseMain: '#F286A4', roseCore: '#C94E74',
            leafMain: '#3D8C56', leafTip: '#68BE6A',
            soil: '#5E4332', stone: '#9498A0', bark: '#6B4930',
            woodSign: '#A6784B', dew: '#FFE6A8'
        },
        golden_sunburst: {
            roseMain: '#F4A636', roseCore: '#D96B24',
            leafMain: '#428A3C', leafTip: '#72BA48',
            soil: '#61442D', stone: '#8E887E', bark: '#6B4828',
            woodSign: '#96663B', dew: '#FFF5C2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_garden;
    const dewHex = resolveHex(accentColor, pal.dew);

    const L = strictLayout({
        S,
        bushSpread,
        rPlinth: 0.62 * bushSpread * S,
        plinthH: 0.14 * S,
        rBush: 0.56 * bushSpread * S,
        bushBaseY: 0.11 * S,
        bushH: 0.92 * S,
        rCane: 0.032 * S,
        rStone: 0.095 * S,
        rPetal: 0.052 * S,
        rBud: 0.036 * S,
        rDew: 0.017 * S
    });

    const matSoil = makeMat('mat_rose_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.52, aoTop: 1.0
    });
    const matStone = makeMat('mat_rose_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBark = makeMat('mat_rose_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matWoodSign = makeMat('mat_rose_sign_wood', 'wood_natural', {
        color: pal.woodSign, roughness: 0.72, metalness: 0.03
    });
    const matLeafMain = makeMat('mat_rose_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.56, metalness: 0.02, aoMode: 'warm', aoBottom: 0.64, aoTop: 1.06
    });
    const matLeafTip = makeMat('mat_rose_leaf_tip', 'secondary_trim', {
        color: pal.leafTip, roughness: 0.48, metalness: 0.03, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.08
    });
    const matRoseMain = makeMat('mat_rose_petal_main', 'cloth_accent', {
        color: pal.roseMain, roughness: 0.42, metalness: 0.04, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.08
    });
    const matRoseCore = makeMat('mat_rose_petal_core', 'cloth_accent', {
        color: pal.roseCore, roughness: 0.36, metalness: 0.05, aoMode: 'warm', aoBottom: 0.70, aoTop: 1.08
    });
    const matDewGlow = makeMat('mat_rose_dew_glow', 'emissive_core', {
        color: dewHex, roughness: 0.12, metalness: 0.10,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.55 : 0.08,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.08,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_garden;
        const g = rHex(applied.accentColor, p.dew);
        if (matByName.mat_rose_petal_main) matByName.mat_rose_petal_main.color.set(p.roseMain);
        if (matByName.mat_rose_petal_core) matByName.mat_rose_petal_core.color.set(p.roseCore);
        if (matByName.mat_rose_leaf_main) matByName.mat_rose_leaf_main.color.set(p.leafMain);
        if (matByName.mat_rose_leaf_tip) matByName.mat_rose_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_rose_soil) matByName.mat_rose_soil.color.set(p.soil);
        if (matByName.mat_rose_stone) matByName.mat_rose_stone.color.set(p.stone);
        if (matByName.mat_rose_dew_glow) {
            matByName.mat_rose_dew_glow.color.set(g);
            setDayEmissive(matByName.mat_rose_dew_glow, g, 0.08);
            setNightEmissive(matByName.mat_rose_dew_glow, g, 1.55);
        }
    });

    // 1. Grounded Miniature Soil Plinth
    const soilGroup = makeGroup('rose_soil_base_group');
    animGroup.add(soilGroup);

    const soilPadGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.35],
        [L.rPlinth * 0.88, L.plinthH * 0.88],
        [L.rPlinth * 0.45, L.plinthH * 1.15],
        [0, L.plinthH * 1.22]
    ], 18);
    const soilPad = markNamedPart(makeMesh('rose_soil_mound', soilPadGeo, matSoil));
    soilGroup.add(soilPad);

    const soilCrown = makeMesh(
        'rose_soil_crown',
        makeSmoothBlob(L.rPlinth * 0.62, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.06, scaleY: 0.34, scaleZ: 0.98, seed: 11 }),
        matSoil
    );
    soilCrown.position.set(0, L.plinthH * 0.72, 0);
    soilGroup.add(soilCrown);

    // 2. Optional Chunky Cobblestone Garden Border + Asymmetric Botanical Marker
    if (hasStoneBorder) {
        const stoneCount = 10;
        const stoneBaseGeo = makeSmoothBlob(L.rStone, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.32, scaleY: 0.76, scaleZ: 0.95, seed: 23 });
        for (let i = 0; i < stoneCount; i++) {
            const ang = (i / stoneCount) * Math.PI * 2 + 0.14;
            const rad = L.rPlinth * 0.86;
            const sScale = 0.86 + rand() * 0.28;
            const stone = makeMesh(`garden_cobble_${i + 1}`, stoneBaseGeo, matStone);
            stone.position.set(Math.cos(ang) * rad, L.rStone * 0.56 * sScale, Math.sin(ang) * rad);
            stone.rotation.set((rand() - 0.5) * 0.10, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.08);
            stone.scale.set(sScale, 0.90 + rand() * 0.22, sScale);
            soilGroup.add(stone);
        }
        stoneBaseGeo.dispose();

        const accentRock = markNamedPart(makeMesh(
            'rose_accent_boulder',
            makeSmoothBlob(L.rStone * 1.35, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.05, seed: 37 }),
            matStone
        ));
        accentRock.position.set(-L.rPlinth * 0.58, L.plinthH * 0.85, -L.rPlinth * 0.44);
        accentRock.rotation.set(0.08, 0.55, -0.06);
        soilGroup.add(accentRock);

        const signGroup = makeGroup('garden_marker_group');
        signGroup.position.set(L.rPlinth * 0.46, L.plinthH * 0.62, L.rPlinth * 0.50);
        signGroup.rotation.set(-0.08, 0.42, -0.06);
        soilGroup.add(signGroup);

        const stakePost = markNamedPart(makeMesh(
            'garden_marker_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.34 * S, 0.036 * S, 0.01 * S, 2, 2.4)),
            matWoodSign
        ));
        stakePost.position.set(0, 0.14 * S, 0);
        signGroup.add(stakePost);

        const stakePlaque = markNamedPart(makeMesh(
            'garden_marker_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.13 * S, 0.028 * S, 0.012 * S, 2, 2.4)),
            matWoodSign
        ));
        stakePlaque.position.set(0, 0.27 * S, 0.016 * S);
        stakePlaque.rotation.x = -0.18;
        signGroup.add(stakePlaque);

        const plaqueDecalMat = makeCanvasDecal('mat_rose_marker_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F6ECDA';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = pal.roseMain;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.24, h * 0.50, h * 0.23, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.roseCore;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.24, h * 0.50, h * 0.11, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4A311D';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ROSA', w * 0.44, h * 0.52, w * 0.48);
        }, { width: 256, height: 128, roughness: 0.46, metalness: 0.02 });
        mountSurfaceDecal('garden_marker_label', stakePlaque, plaqueDecalMat, [0.18 * S, 0.095 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: signGroup
        });
    }

    // 3. Woody Branching Rose Canes & Stylized Thorns
    const foliageGroup = makeGroup('rose_foliage_group');
    animGroup.add(foliageGroup);

    const caneSpecs = [
        { pts: [[0, L.bushBaseY - 0.04 * S, 0], [-0.05 * S, 0.28 * S, -0.04 * S], [-0.14 * bushSpread * S, 0.58 * S, -0.10 * bushSpread * S]], r: [L.rCane * 1.25, L.rCane * 0.85, L.rCane * 0.42] },
        { pts: [[0.03 * S, L.bushBaseY - 0.03 * S, 0.02 * S], [0.14 * bushSpread * S, 0.26 * S, 0.10 * bushSpread * S], [0.28 * bushSpread * S, 0.48 * S, 0.18 * bushSpread * S]], r: [L.rCane, L.rCane * 0.72, L.rCane * 0.36] },
        { pts: [[-0.03 * S, L.bushBaseY - 0.03 * S, 0.03 * S], [-0.16 * bushSpread * S, 0.24 * S, 0.12 * bushSpread * S], [-0.30 * bushSpread * S, 0.44 * S, 0.22 * bushSpread * S]], r: [L.rCane, L.rCane * 0.72, L.rCane * 0.36] },
        { pts: [[0.02 * S, L.bushBaseY - 0.03 * S, -0.03 * S], [0.16 * bushSpread * S, 0.27 * S, -0.14 * bushSpread * S], [0.26 * bushSpread * S, 0.52 * S, -0.24 * bushSpread * S]], r: [L.rCane * 0.95, L.rCane * 0.70, L.rCane * 0.35] },
        { pts: [[-0.02 * S, L.bushBaseY - 0.03 * S, -0.02 * S], [-0.14 * bushSpread * S, 0.25 * S, -0.16 * bushSpread * S], [-0.24 * bushSpread * S, 0.48 * S, -0.26 * bushSpread * S]], r: [L.rCane * 0.95, L.rCane * 0.68, L.rCane * 0.35] }
    ];
    for (let i = 0; i < caneSpecs.length; i++) {
        const cs = caneSpecs[i];
        const cane = makeMesh(
            `rose_woody_cane_${i + 1}`,
            makeTaperedTube(cs.pts, cs.r, 10, 7, { capEnds: true }),
            matBark
        );
        if (i === 0) markNamedPart(cane);
        foliageGroup.add(cane);
    }

    // 4. Layered Cloud-Puff Vinyl Foliage Canopy (Asymmetric Organic Silhouette)
    const puffSpecs = [
        { name: 'canopy_core', pos: [-0.03 * bushSpread * S, 0.48 * S, -0.03 * bushSpread * S], rad: 0.34 * bushSpread * S, sc: [1.12, 0.96, 1.08], mat: matLeafMain, seed: 41 },
        { name: 'canopy_front_l', pos: [0.24 * bushSpread * S, 0.37 * S, 0.20 * bushSpread * S], rad: 0.25 * bushSpread * S, sc: [1.14, 0.88, 1.05], mat: matLeafMain, seed: 42 },
        { name: 'canopy_front_r', pos: [-0.24 * bushSpread * S, 0.39 * S, 0.19 * bushSpread * S], rad: 0.26 * bushSpread * S, sc: [1.08, 0.90, 1.12], mat: matLeafMain, seed: 43 },
        { name: 'canopy_back_l', pos: [0.22 * bushSpread * S, 0.44 * S, -0.20 * bushSpread * S], rad: 0.27 * bushSpread * S, sc: [1.10, 0.94, 1.06], mat: matLeafMain, seed: 44 },
        { name: 'canopy_back_r', pos: [-0.21 * bushSpread * S, 0.50 * S, -0.19 * bushSpread * S], rad: 0.29 * bushSpread * S, sc: [1.06, 1.00, 1.08], mat: matLeafMain, seed: 45 },
        { name: 'canopy_low_front', pos: [0.02 * bushSpread * S, 0.30 * S, 0.28 * bushSpread * S], rad: 0.22 * bushSpread * S, sc: [1.22, 0.78, 0.96], mat: matLeafMain, seed: 46 },
        { name: 'canopy_crown_top', pos: [-0.06 * bushSpread * S, 0.68 * S, -0.06 * bushSpread * S], rad: 0.24 * bushSpread * S, sc: [1.14, 0.86, 1.06], mat: matLeafTip, seed: 51 },
        { name: 'canopy_crown_r', pos: [0.16 * bushSpread * S, 0.58 * S, 0.06 * bushSpread * S], rad: 0.20 * bushSpread * S, sc: [1.10, 0.84, 1.04], mat: matLeafTip, seed: 52 },
        { name: 'canopy_crown_back', pos: [0.08 * bushSpread * S, 0.62 * S, -0.18 * bushSpread * S], rad: 0.21 * bushSpread * S, sc: [1.08, 0.86, 1.06], mat: matLeafTip, seed: 53 },
        { name: 'canopy_crown_l', pos: [-0.22 * bushSpread * S, 0.56 * S, 0.05 * bushSpread * S], rad: 0.19 * bushSpread * S, sc: [1.08, 0.82, 1.06], mat: matLeafTip, seed: 54 }
    ];
    for (const pf of puffSpecs) {
        const mesh = makeMesh(
            pf.name,
            makeSmoothBlob(pf.rad, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: pf.sc[0], scaleY: pf.sc[1], scaleZ: pf.sc[2], seed: pf.seed }),
            pf.mat
        );
        mesh.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
        if (pf.name === 'canopy_core' || pf.name === 'canopy_crown_top') markNamedPart(mesh);
        foliageGroup.add(mesh);
    }

    // 5. Sculpted Teardrop Vinyl Rose Leaves Around Silhouette Rim
    const leafPts = [
        [0, 0], [0.036 * S, 0.025 * S], [0.052 * S, 0.072 * S],
        [0.034 * S, 0.125 * S], [0, 0.155 * S],
        [-0.034 * S, 0.125 * S], [-0.052 * S, 0.072 * S], [-0.036 * S, 0.025 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 });
    const leafCount = 12;
    for (let i = 0; i < leafCount; i++) {
        const ang = (i / leafCount) * Math.PI * 2 + 0.25;
        const elev = (i % 2 === 0) ? 0.34 * S : 0.56 * S;
        const rad = ((i % 2 === 0) ? 0.42 : 0.33) * bushSpread * S;
        const leaf = makeMesh(`rose_accent_leaf_${i + 1}`, leafGeo, i % 3 === 0 ? matLeafTip : matLeafMain);
        leaf.position.set(Math.cos(ang) * rad, elev, Math.sin(ang) * rad);
        leaf.rotation.set(0.85 + (rand() - 0.5) * 0.28, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.22);
        foliageGroup.add(leaf);
    }
    leafGeo.dispose();

    // 6. Sculpted Multi-Petal Vinyl Rose Blossoms, Buds & Dewdrops
    const calyxGeo = makeLatheProfile([
        [0, -0.025 * S],
        [0.024 * S, -0.012 * S],
        [0.048 * S, 0.018 * S],
        [0.038 * S, 0.026 * S],
        [0, 0.015 * S]
    ], 8);
    const petalGeo = makeSmoothBlob(L.rPetal, { wSeg: 7, hSeg: 5, amp: 0.08, scaleX: 1.18, scaleY: 0.92, scaleZ: 0.42, seed: 71 });
    const roseCoreGeo = makeLatheProfile([
        [0, 0],
        [0.028 * S, 0.006 * S],
        [0.042 * S, 0.032 * S],
        [0.034 * S, 0.062 * S],
        [0.018 * S, 0.072 * S],
        [0, 0.056 * S]
    ], 10);
    const budGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0.012 * S],
        [L.rBud, 0.036 * S],
        [0.024 * S, 0.068 * S],
        [0.008 * S, 0.088 * S],
        [0, 0.092 * S]
    ], 9);
    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 7, hSeg: 5, amp: 0.04, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 83 });

    const allBlooms = [
        // Tier 1: Core Hero Blooms (included in budding, full, lush)
        { pos: [0.06, 0.48, 0.38], dir: [0.18, 0.35, 0.92], sc: 1.18, dew: true },
        { pos: [-0.26, 0.56, 0.28], dir: [-0.55, 0.48, 0.68], sc: 1.12, dew: true },
        { pos: [0.30, 0.54, 0.16], dir: [0.72, 0.48, 0.50], sc: 1.08, dew: false },
        { pos: [-0.08, 0.84, -0.05], dir: [-0.12, 0.98, 0.10], sc: 1.22, dew: true },
        { pos: [0.18, 0.68, -0.26], dir: [0.46, 0.55, -0.69], sc: 1.06, dew: false },
        { pos: [-0.28, 0.64, -0.22], dir: [-0.62, 0.50, -0.60], sc: 1.10, dew: true },
        // Tier 2: Full Bloom Additions
        { pos: [-0.14, 0.38, 0.38], dir: [-0.34, 0.22, 0.91], sc: 0.96, dew: false },
        { pos: [0.36, 0.40, -0.06], dir: [0.90, 0.32, -0.26], sc: 0.98, dew: false },
        { pos: [-0.38, 0.44, 0.04], dir: [-0.92, 0.34, 0.18], sc: 1.00, dew: false },
        { pos: [0.16, 0.74, 0.08], dir: [0.38, 0.86, 0.34], sc: 1.04, dew: true },
        { pos: [-0.04, 0.56, -0.38], dir: [-0.10, 0.42, -0.90], sc: 1.02, dew: false },
        // Tier 3: Lush Overgrowth Additions
        { pos: [0.26, 0.34, 0.30], dir: [0.60, 0.25, 0.76], sc: 0.92, dew: false },
        { pos: [-0.24, 0.72, 0.06], dir: [-0.52, 0.82, 0.24], sc: 0.96, dew: false },
        { pos: [0.06, 0.76, -0.22], dir: [0.16, 0.82, -0.55], sc: 0.95, dew: true },
        { pos: [-0.30, 0.40, -0.28], dir: [-0.68, 0.28, -0.68], sc: 0.92, dew: false },
        { pos: [0.24, 0.46, -0.32], dir: [0.58, 0.32, -0.75], sc: 0.94, dew: false }
    ];

    const bloomCount = bloomDensity === 'budding' ? 6 : (bloomDensity === 'full' ? 11 : allBlooms.length);
    const upVec = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < bloomCount; i++) {
        const b = allBlooms[i];
        const roseGrp = makeGroup(`rose_blossom_${i + 1}`);
        roseGrp.position.set(b.pos[0] * bushSpread * S, b.pos[1] * S, b.pos[2] * bushSpread * S);
        const dirVec = new THREE.Vector3(b.dir[0], b.dir[1], b.dir[2]).normalize();
        roseGrp.quaternion.setFromUnitVectors(upVec, dirVec);
        roseGrp.scale.setScalar(b.sc);

        const calyx = makeMesh(`rose_calyx_${i + 1}`, calyxGeo, matLeafMain);
        roseGrp.add(calyx);

        for (let p = 0; p < 4; p++) {
            const pAng = (p / 4) * Math.PI * 2 + i * 0.4;
            const petal = makeMesh(`rose_petal_${i + 1}_${p + 1}`, petalGeo, matRoseMain);
            petal.position.set(Math.cos(pAng) * 0.036 * S, 0.040 * S, Math.sin(pAng) * 0.036 * S);
            petal.rotation.set(0, -pAng + Math.PI * 0.5, 0);
            petal.rotateX(0.55);
            roseGrp.add(petal);
        }

        const core = makeMesh(`rose_core_${i + 1}`, roseCoreGeo, matRoseCore);
        core.position.set(0, 0.016 * S, 0);
        if (i === 0 || i === 3) markNamedPart(core);
        roseGrp.add(core);

        if (b.dew) {
            const dew = makeMesh(`rose_dew_${i + 1}`, dewGeo, matDewGlow, false);
            dew.position.set(0.022 * S, 0.072 * S, 0.018 * S);
            roseGrp.add(dew);
        }

        foliageGroup.add(roseGrp);
    }

    // 7. Rising Rosebud Sprigs (Upper Silhouette Rhythm)
    const budSpecs = [
        { base: [-0.14, 0.72, -0.08], tip: [-0.20, 0.92, -0.12] },
        { base: [0.16, 0.66, 0.06], tip: [0.24, 0.86, 0.12] },
        { base: [0.08, 0.68, -0.18], tip: [0.14, 0.88, -0.26] },
        { base: [-0.24, 0.58, 0.14], tip: [-0.34, 0.76, 0.22] },
        { base: [0.26, 0.54, -0.12], tip: [0.38, 0.72, -0.18] }
    ];
    const budCount = bloomDensity === 'budding' ? 5 : (bloomDensity === 'full' ? 4 : 5);
    for (let i = 0; i < budCount; i++) {
        const bs = budSpecs[i];
        const p0 = [bs.base[0] * bushSpread * S, bs.base[1] * S, bs.base[2] * bushSpread * S];
        const p1 = [bs.tip[0] * bushSpread * S, bs.tip[1] * S, bs.tip[2] * bushSpread * S];
        const mid = [(p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5 + 0.02 * S, (p0[2] + p1[2]) * 0.5];
        const stem = makeMesh(`rose_bud_stem_${i + 1}`, makeTaperedTube([p0, mid, p1], [0.011 * S, 0.008 * S, 0.006 * S], 6, 6, { capEnds: true }), matLeafMain);
        foliageGroup.add(stem);

        const budMesh = makeMesh(`rose_bud_${i + 1}`, budGeo, i % 2 === 0 ? matRoseCore : matRoseMain);
        budMesh.position.set(p1[0], p1[1] - 0.008 * S, p1[2]);
        const bDir = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        budMesh.quaternion.setFromUnitVectors(upVec, bDir);
        foliageGroup.add(budMesh);
    }

    // 8. Fallen Petals on Soil Mound (Full & Lush)
    if (bloomDensity !== 'budding') {
        const fallenCount = bloomDensity === 'lush' ? 6 : 4;
        for (let i = 0; i < fallenCount; i++) {
            const ang = (i / fallenCount) * Math.PI * 2 + 0.55;
            const rad = L.rPlinth * (0.54 + (i % 2) * 0.14);
            const fp = makeMesh(`fallen_rose_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matRoseMain : matRoseCore, false);
            fp.position.set(Math.cos(ang) * rad, L.plinthH * 0.82, Math.sin(ang) * rad);
            fp.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.15, ang, (rand() - 0.5) * 0.25);
            fp.scale.set(0.75, 0.72, 0.55);
            soilGroup.add(fp);
        }
    }

    calyxGeo.dispose();
    petalGeo.dispose();
    roseCoreGeo.dispose();
    budGeo.dispose();
    dewGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.bushH, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(soilGroup, { name: 'col_rose_soil_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(foliageGroup, { name: 'col_rose_bush_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}