// Asset: gothic_rose_bush | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Primary: stone curb plinth + layered cloud-puff briar canopy | Secondary: gnarled thorny canes & gothic trellis | Tertiary: multi-whorl roses, brass lantern & heraldic plaque

export const meta = {
    id: 'gothic_rose_bush',
    name: 'Gothic Rose Bush',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'night_lantern', 'garden_border'],
    sceneTags: ['bush', 'rose', 'gothic', 'victorian', 'thorns', 'trellis', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blood_velvet', options: ['blood_velvet', 'obsidian_night', 'moonlit_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bushSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        bloomDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasIronTrellis: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blood Velvet Briar', values: { colorway: 'blood_velvet', accentColor: '', bushSpread: 1.0, bloomDensity: 'lush', hasIronTrellis: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trimmed Hedge Shrub', values: { colorway: 'blood_velvet', accentColor: '', bushSpread: 0.8, bloomDensity: 'sparse', hasIronTrellis: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Overgrown Estate Arch', values: { colorway: 'blood_velvet', accentColor: '', bushSpread: 1.25, bloomDensity: 'overgrown', hasIronTrellis: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Lantern Briar', values: { colorway: 'obsidian_night', accentColor: '#FF3B6B', bushSpread: 1.05, bloomDensity: 'lush', hasIronTrellis: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Ivory Briar', values: { colorway: 'moonlit_ivory', accentColor: '#7FE8FF', bushSpread: 1.2, bloomDensity: 'overgrown', hasIronTrellis: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['gothic_wrought_iron_gate', 'victorian_stone_gargoyle', 'gothic_street_lantern', 'weeping_cemetery_willow'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blood_velvet', 'obsidian_night', 'moonlit_ivory'], 'blood_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bushSpread = clamp(options.bushSpread, 0.8, 1.25, 1.0);
    const bloomDensity = pick(options.bloomDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasIronTrellis = options.hasIronTrellis !== undefined ? Boolean(options.hasIronTrellis) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bushSpread, bloomDensity, hasIronTrellis, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        blood_velvet: {
            foliage: '#244A37', foliageDark: '#193528',
            petal: '#B21C34', petalInner: '#6E0D1E',
            stone: '#666C76', cane: '#4A3328',
            iron: '#2E333C', glow: '#FF9E2C'
        },
        obsidian_night: {
            foliage: '#1E3C38', foliageDark: '#14292A',
            petal: '#4B1D4E', petalInner: '#240B29',
            stone: '#585E6A', cane: '#3D2B27',
            iron: '#262B34', glow: '#FF3B6B'
        },
        moonlit_ivory: {
            foliage: '#2B5342', foliageDark: '#1E3B30',
            petal: '#EDE4D8', petalInner: '#C6B6A5',
            stone: '#767C86', cane: '#543D2F',
            iron: '#343B45', glow: '#7FE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.blood_velvet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bloomCount = bloomDensity === 'sparse' ? 6 : (bloomDensity === 'overgrown' ? 16 : 11);

    const L = strictLayout({
        S,
        bushSpread,
        bloomCount,
        plinthBaseW: (1.36 * bushSpread) * S,
        plinthBaseD: (1.06 * bushSpread) * S,
        plinthBaseH: 0.08 * S,
        plinthW: (1.26 * bushSpread) * S,
        plinthD: (0.96 * bushSpread) * S,
        plinthH: 0.19 * S,
        soilTopY: 0.22 * S,
        bushW: (1.18 * bushSpread) * S,
        bushH: 0.88 * S,
        bushD: (0.92 * bushSpread) * S,
        trellisW: (0.94 * bushSpread) * S,
        trellisH: 1.56 * S,
        trellisZ: -(0.27 * bushSpread) * S,
        rIron: 0.022 * S,
        rCane: 0.032 * S,
        rRose: 0.092 * S
    });

    const matStone = makeMat('mat_rose_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matSoil = makeMat('mat_rose_soil', 'stone_mineral', { color: '#2B2623', roughness: 0.92, metalness: 0.0 });
    const matCane = makeMat('mat_rose_cane', 'wood_natural', { color: pal.cane, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matFoliage = makeMat('mat_rose_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.68, metalness: 0.02 });
    const matFoliageDark = makeMat('mat_rose_foliage_dark', 'primary_surface', { color: pal.foliageDark, roughness: 0.74, metalness: 0.02 });
    const matPetal = makeMat('mat_rose_petal', 'cloth_accent', { color: pal.petal, roughness: 0.44, metalness: 0.04 });
    const matPetalInner = makeMat('mat_rose_petal_inner', 'secondary_trim', { color: pal.petalInner, roughness: 0.48, metalness: 0.04 });
    const matIron = makeMat('mat_rose_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_rose_brass', 'metal_hardware', { color: '#B88B44', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_rose_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blood_velvet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rose_foliage) matByName.mat_rose_foliage.color.set(p.foliage);
        if (matByName.mat_rose_foliage_dark) matByName.mat_rose_foliage_dark.color.set(p.foliageDark);
        if (matByName.mat_rose_petal) matByName.mat_rose_petal.color.set(p.petal);
        if (matByName.mat_rose_petal_inner) matByName.mat_rose_petal_inner.color.set(p.petalInner);
        if (matByName.mat_rose_stone) matByName.mat_rose_stone.color.set(p.stone);
        if (matByName.mat_rose_cane) matByName.mat_rose_cane.color.set(p.cane);
        if (matByName.mat_rose_iron) matByName.mat_rose_iron.color.set(p.iron);
        if (matByName.mat_rose_glow) {
            matByName.mat_rose_glow.color.set(g);
            setDayEmissive(matByName.mat_rose_glow, g, 0.18);
            setNightEmissive(matByName.mat_rose_glow, g, 1.55);
        }
    });

    // 1. Stepped Gothic Stone Garden Curb & Soil Mound
    const plinthBase = makeMesh('rose_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.03 * S, 2, 2.45)), matStone);
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCurb = markNamedPart(makeMesh('rose_stone_curb', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, 2.45, 0.94)), matStone));
    plinthCurb.position.set(0, L.plinthBaseH - 0.01 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinthCurb);

    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.064 * S, 0.16 * S], [0.076 * S, 0.19 * S],
        [0.052 * S, 0.23 * S], [0.022 * S, 0.28 * S], [0, 0.30 * S]
    ], 8));
    const bolX = L.plinthW * 0.5 - 0.095 * S;
    const bolZ = L.plinthD * 0.5 - 0.095 * S;
    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const bol = makeMesh(`curb_bollard_${tag}`, bollardGeo, matStone);
        bol.position.set(sx * bolX, L.plinthBaseH - 0.01 * S, sz * bolZ);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const soilMound = markNamedPart(makeMesh('rose_soil_mound', makeSmoothBlob(0.42 * S, {
        wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.24 * bushSpread, scaleY: 0.34, scaleZ: 0.94 * bushSpread, seed: 17
    }), matSoil));
    soilMound.position.set(0, L.soilTopY - 0.02 * S, 0);
    animGroup.add(soilMound);

    const plaqueFrame = makeMesh('curb_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.15 * S, 0.045 * S, 0.012 * S, 2, 2.5)), matStone);
    plaqueFrame.position.set(0, L.plinthBaseH + L.plinthH * 0.45, L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(plaqueFrame);

    const crestMat = makeCanvasDecal('mat_gothic_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#3A3E48', primaryColor: '#D4A24C', accentColor: pal.petal });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });
    mountSurfaceDecal('curb_crest_decal', plaqueFrame, crestMat, [0.22 * S, 0.12 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 2. Layered Cloud-Puff Dark Foliage Canopy (Vinyl Chibi)
    const canopyClusters = [
        { name: 'canopy_core_center', pos: [0.02 * S, 0.54 * S, 0.02 * S], r: 0.34 * S, sx: 1.22 * bushSpread, sy: 0.88, sz: 1.05 * bushSpread, dark: false, seed: 11 },
        { name: 'canopy_crown_left', pos: [0.24 * bushSpread * S, 0.66 * S, -0.05 * S], r: 0.29 * S, sx: 1.15, sy: 0.92, sz: 1.02, dark: false, seed: 23 },
        { name: 'canopy_flank_right', pos: [-0.28 * bushSpread * S, 0.48 * S, 0.06 * S], r: 0.28 * S, sx: 1.18, sy: 0.82, sz: 1.05, dark: true, seed: 37 },
        { name: 'canopy_front_low', pos: [0.06 * S, 0.37 * S, 0.22 * bushSpread * S], r: 0.24 * S, sx: 1.28, sy: 0.72, sz: 0.92, dark: true, seed: 53 },
        { name: 'canopy_back_high', pos: [-0.08 * S, 0.68 * S, -0.18 * bushSpread * S], r: 0.27 * S, sx: 1.16, sy: 0.95, sz: 0.96, dark: false, seed: 71 },
        { name: 'canopy_back_right', pos: [-0.22 * bushSpread * S, 0.42 * S, -0.20 * bushSpread * S], r: 0.23 * S, sx: 1.12, sy: 0.84, sz: 0.98, dark: true, seed: 89 },
        { name: 'canopy_left_low', pos: [0.32 * bushSpread * S, 0.38 * S, 0.14 * bushSpread * S], r: 0.21 * S, sx: 1.14, sy: 0.74, sz: 0.94, dark: true, seed: 101 }
    ];
    if (bloomDensity === 'overgrown') {
        canopyClusters.push(
            { name: 'canopy_apex_spill', pos: [0.14 * bushSpread * S, 0.86 * S, -0.10 * S], r: 0.22 * S, sx: 1.12, sy: 0.86, sz: 0.96, dark: false, seed: 131 },
            { name: 'canopy_front_right_low', pos: [-0.28 * bushSpread * S, 0.32 * S, 0.24 * bushSpread * S], r: 0.19 * S, sx: 1.15, sy: 0.70, sz: 0.92, dark: true, seed: 149 }
        );
    }

    const canopyGroup = animGroup;
    for (const c of canopyClusters) {
        const blobGeo = makeSmoothBlob(c.r, {
            wSeg: 12, hSeg: 9, amp: 0.14, freq: 2.6,
            scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed
        });
        const m = makeMesh(c.name, blobGeo, c.dark ? matFoliageDark : matFoliage);
        m.position.set(c.pos[0], c.pos[1], c.pos[2]);
        m.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.08);
        if (c.name === 'canopy_core_center' || c.name === 'canopy_crown_left') markNamedPart(m);
        canopyGroup.add(m);
    }

    // 3. Gnarled Thorny Briar Canes & Sculpted Thorns
    const canePaths = [
        [
            [0.04 * S, L.soilTopY - 0.05 * S, 0.02 * S],
            [0.18 * bushSpread * S, 0.44 * S, 0.16 * bushSpread * S],
            [0.36 * bushSpread * S, 0.72 * S, 0.08 * S],
            [0.44 * bushSpread * S, 0.96 * S, -0.06 * S]
        ],
        [
            [-0.06 * S, L.soilTopY - 0.05 * S, -0.02 * S],
            [-0.22 * bushSpread * S, 0.42 * S, 0.14 * bushSpread * S],
            [-0.38 * bushSpread * S, 0.64 * S, 0.10 * S],
            [-0.44 * bushSpread * S, 0.78 * S, -0.04 * S]
        ],
        [
            [0.02 * S, L.soilTopY - 0.05 * S, -0.08 * S],
            [0.14 * bushSpread * S, 0.52 * S, -0.22 * bushSpread * S],
            [0.04 * S, 0.88 * S, -0.26 * bushSpread * S],
            [-0.14 * bushSpread * S, 1.10 * S, -0.22 * bushSpread * S]
        ],
        [
            [-0.08 * S, L.soilTopY - 0.05 * S, 0.08 * S],
            [-0.02 * S, 0.36 * S, 0.28 * bushSpread * S],
            [0.18 * bushSpread * S, 0.52 * S, 0.32 * bushSpread * S],
            [0.28 * bushSpread * S, 0.58 * S, 0.26 * bushSpread * S]
        ]
    ];
    if (bloomDensity !== 'sparse') {
        canePaths.push([
            [0.08 * S, L.soilTopY - 0.05 * S, -0.06 * S],
            [0.26 * bushSpread * S, 0.56 * S, -0.24 * bushSpread * S],
            [0.32 * bushSpread * S, 1.02 * S, -0.24 * bushSpread * S],
            [0.18 * bushSpread * S, 1.24 * S, -0.18 * bushSpread * S]
        ]);
    }

    const thornGeo = makeLatheProfile([
        [0, -0.012 * S], [0.015 * S, 0], [0.008 * S, 0.028 * S], [0, 0.056 * S]
    ], 6);

    for (const [ci, pts] of canePaths.entries()) {
        const caneGeo = makeTaperedTube(pts, [L.rCane * 1.15, L.rCane * 0.85, L.rCane * 0.56, L.rCane * 0.32], 14, 7, { capEnds: true });
        const cane = makeMesh(`briar_cane_${ci + 1}`, caneGeo, matCane);
        if (ci === 0) markNamedPart(cane);
        animGroup.add(cane);

        for (let ti = 1; ti <= 2; ti++) {
            const p = pts[ti];
            const th = makeMesh(`briar_thorn_${ci + 1}_${ti}`, thornGeo, matCane);
            th.position.set(p[0], p[1], p[2]);
            th.rotation.set(0.75 * (ti % 2 === 0 ? 1 : -1), ci * 1.3 + ti, 0.9 * (ci % 2 === 0 ? 1 : -1));
            animGroup.add(th);
        }
    }
    thornGeo.dispose();

    // 4. Sculpted Multi-Whorl Gothic Roses (Calyx + Outer Cup + Inner Spiral)
    const calyxGeo = makeLatheProfile([
        [0, -0.024 * S], [0.022 * S, -0.014 * S], [0.064 * S, 0.012 * S], [0.048 * S, 0.022 * S], [0, 0.014 * S]
    ], 8);
    const outerCupGeo = makeLatheProfile([
        [0, 0.006 * S], [0.052 * S, 0.014 * S], [0.088 * S, 0.054 * S], [0.094 * S, 0.088 * S],
        [0.072 * S, 0.096 * S], [0.044 * S, 0.064 * S], [0, 0.044 * S]
    ], 10);
    const innerWhorlGeo = makeLatheProfile([
        [0, 0.026 * S], [0.036 * S, 0.038 * S], [0.054 * S, 0.082 * S],
        [0.038 * S, 0.106 * S], [0.014 * S, 0.098 * S], [0, 0.086 * S]
    ], 8);

    const roseSlots = [
        { pos: [0.42 * bushSpread * S, 0.94 * S, -0.05 * S], rot: [0.32, 0.45, -0.35], sc: 1.15 },
        { pos: [0.16 * bushSpread * S, 0.72 * S, 0.24 * bushSpread * S], rot: [0.72, 0.22, -0.15], sc: 1.05 },
        { pos: [-0.22 * bushSpread * S, 0.62 * S, 0.26 * bushSpread * S], rot: [0.85, -0.38, 0.22], sc: 1.0 },
        { pos: [-0.42 * bushSpread * S, 0.76 * S, -0.03 * S], rot: [0.35, -1.15, 0.28], sc: 0.96 },
        { pos: [0.02 * S, 0.56 * S, 0.34 * bushSpread * S], rot: [1.05, 0.08, -0.08], sc: 0.92 },
        { pos: [-0.14 * bushSpread * S, 0.84 * S, -0.24 * bushSpread * S], rot: [-0.62, -0.35, 0.18], sc: 1.02 },
        { pos: [0.28 * bushSpread * S, 0.54 * S, 0.26 * bushSpread * S], rot: [0.88, 0.68, -0.22], sc: 0.90 },
        { pos: [0.24 * bushSpread * S, 0.78 * S, -0.26 * bushSpread * S], rot: [-0.72, 0.55, -0.18], sc: 0.94 },
        { pos: [-0.36 * bushSpread * S, 0.48 * S, -0.18 * bushSpread * S], rot: [-0.58, -1.05, 0.32], sc: 0.88 },
        { pos: [0.36 * bushSpread * S, 0.46 * S, -0.14 * bushSpread * S], rot: [-0.42, 1.18, -0.25], sc: 0.86 },
        { pos: [-0.04 * S, 0.82 * S, 0.12 * S], rot: [0.42, -0.18, 0.12], sc: 1.04 },
        { pos: [0.18 * bushSpread * S, 1.21 * S, -0.17 * bushSpread * S], rot: [0.35, 0.30, -0.20], sc: 1.08 },
        { pos: [-0.14 * bushSpread * S, 1.08 * S, -0.21 * bushSpread * S], rot: [0.45, -0.45, 0.22], sc: 0.98 },
        { pos: [0.08 * S, 0.38 * S, 0.36 * bushSpread * S], rot: [1.18, 0.18, -0.12], sc: 0.84 },
        { pos: [-0.30 * bushSpread * S, 0.38 * S, 0.28 * bushSpread * S], rot: [1.02, -0.64, 0.24], sc: 0.82 },
        { pos: [0.02 * S, 0.74 * S, -0.34 * bushSpread * S], rot: [-0.92, 0.12, -0.10], sc: 0.92 }
    ];

    for (let i = 0; i < L.bloomCount; i++) {
        const sl = roseSlots[i];
        const rCalyx = makeMesh(`gothic_rose_calyx_${i + 1}`, calyxGeo, matFoliageDark);
        const rOuter = makeMesh(`gothic_rose_bloom_${i + 1}`, outerCupGeo, matPetal);
        const rInner = makeMesh(`gothic_rose_core_${i + 1}`, innerWhorlGeo, matPetalInner);
        for (const part of [rCalyx, rOuter, rInner]) {
            part.position.set(sl.pos[0], sl.pos[1], sl.pos[2]);
            part.rotation.set(sl.rot[0], sl.rot[1], sl.rot[2]);
            part.scale.setScalar(sl.sc);
            animGroup.add(part);
        }
        if (i === 0) markNamedPart(rOuter);
    }
    calyxGeo.dispose(); outerCupGeo.dispose(); innerWhorlGeo.dispose();

    // 5. Optional Wrought-Iron Gothic Arch Trellis & Asymmetric Hanging Lantern (or Wild Briar Boulder Accent)
    let emitterPos = [0.42 * bushSpread * S, 1.04 * S, -0.05 * S];
    if (hasIronTrellis) {
        const halfTW = L.trellisW * 0.5;
        const tz = L.trellisZ;
        const postTopY = L.trellisH * 0.68;

        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            makeStrutBetween(`trellis_post_${side}`, [sx * halfTW, 0.05 * S, tz], [sx * halfTW, postTopY, tz], L.rIron, matIron, { parent: animGroup, embed: 0.02 * S });
            const archPts = [
                [sx * halfTW, postTopY - 0.02 * S, tz],
                [sx * halfTW * 0.88, L.trellisH * 0.84, tz],
                [sx * halfTW * 0.48, L.trellisH * 0.95, tz],
                [0, L.trellisH, tz]
            ];
            const archMesh = makeMesh(`trellis_ogive_${side}`, makeTaperedTube(archPts, L.rIron * 0.95, 12, 7, { capEnds: true }), matIron);
            if (side === 'l') markNamedPart(archMesh);
            animGroup.add(archMesh);
        }

        for (const [pi, px, topFrac] of [[1, 0, 0.98], [2, halfTW * 0.5, 0.88], [3, -halfTW * 0.5, 0.88]]) {
            makeStrutBetween(`trellis_picket_${pi}`, [px, 0.08 * S, tz], [px, L.trellisH * topFrac, tz], L.rIron * 0.68, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        for (const [bi, by] of [[1, 0.48 * S], [2, postTopY - 0.04 * S]]) {
            makeStrutBetween(`trellis_crossbar_${bi}`, [-halfTW, by, tz], [halfTW, by, tz], L.rIron * 0.72, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.02 * S], [0.024 * S, 0], [0.042 * S, 0.045 * S],
            [0.018 * S, 0.075 * S], [0.030 * S, 0.115 * S], [0, 0.185 * S]
        ], 8));
        for (const [fi, fx, fy] of [[1, 0, L.trellisH - 0.01 * S], [2, halfTW, postTopY], [3, -halfTW, postTopY]]) {
            const fin = makeMesh(`trellis_finial_${fi}`, finialGeo, matIron);
            fin.position.set(fx, fy, tz);
            if (fi === 1) markNamedPart(fin);
            animGroup.add(fin);
        }
        finialGeo.dispose();

        // Asymmetric wrought-iron lantern crook on +X side
        const crookPts = [
            [halfTW, postTopY - 0.06 * S, tz],
            [halfTW + 0.14 * S, postTopY + 0.18 * S, tz + 0.08 * S],
            [halfTW + 0.24 * S, postTopY + 0.22 * S, tz + 0.18 * S],
            [halfTW + 0.26 * S, postTopY + 0.12 * S, tz + 0.22 * S]
        ];
        const crook = makeMesh('lantern_crook_arm', makeTaperedTube(crookPts, [L.rIron * 0.82, L.rIron * 0.72, L.rIron * 0.62, L.rIron * 0.54], 12, 7, { capEnds: true }), matIron);
        animGroup.add(crook);

        const lx = halfTW + 0.26 * S;
        const lz = tz + 0.22 * S;
        const lanTopY = postTopY + 0.02 * S;
        makeStrutBetween('lantern_chain_link', [lx, postTopY + 0.13 * S, lz], [lx, lanTopY, lz], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });

        const lanCap = makeMesh('gothic_lantern_cap', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.064 * S, 0.055 * S], [0.024 * S, 0.092 * S], [0, 0.105 * S]
        ], 6)), matBrass);
        lanCap.position.set(lx, lanTopY - 0.09 * S, lz);
        animGroup.add(lanCap);

        const lanCore = markNamedPart(makeMesh('gothic_lantern_core', makeLatheProfile([
            [0, -0.075 * S], [0.048 * S, -0.072 * S], [0.062 * S, 0], [0.054 * S, 0.075 * S], [0, 0.078 * S]
        ], 6), matGlow, false));
        lanCore.position.set(lx, lanTopY - 0.165 * S, lz);
        animGroup.add(lanCore);

        const lanBase = makeMesh('gothic_lantern_base', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.048 * S], [0.022 * S, -0.032 * S], [0.072 * S, 0], [0, 0.008 * S]
        ], 6)), matIron);
        lanBase.position.set(lx, lanTopY - 0.24 * S, lz);
        animGroup.add(lanBase);

        emitterPos = [lx, lanTopY - 0.165 * S, lz];
    } else {
        const gardenRock = markNamedPart(makeMesh('mossy_gothic_boulder', makeSmoothBlob(0.16 * S, {
            wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.05, seed: 211
        }), matStone));
        gardenRock.position.set(-0.34 * bushSpread * S, L.soilTopY + 0.05 * S, 0.22 * bushSpread * S);
        animGroup.add(gardenRock);

        const dewBud = makeMesh('hero_rose_dew_wisp', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 223 }), matGlow, false);
        dewBud.position.set(0.42 * bushSpread * S, 0.97 * S, -0.04 * S);
        animGroup.add(dewBud);
    }

    if (bloomDensity === 'overgrown') {
        const fallenPetalGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.35, scaleY: 0.22, scaleZ: 0.95, seed: 307 });
        for (const [fi, fx, fz, fyRot] of [
            [1, 0.28 * bushSpread * S, L.plinthD * 0.5 - 0.06 * S, 0.4],
            [2, -0.22 * bushSpread * S, L.plinthD * 0.5 - 0.05 * S, 1.9],
            [3, 0.36 * bushSpread * S, 0.28 * bushSpread * S, 2.7]
        ]) {
            const fp = makeMesh(`fallen_rose_petal_${fi}`, fallenPetalGeo, matPetal);
            fp.position.set(fx, L.plinthBaseH + L.plinthH - 0.01 * S, fz);
            fp.rotation.y = fyRot;
            animGroup.add(fp);
        }
        fallenPetalGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.soilTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, emitterPos, [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthBase, plinthCurb], { name: 'col_rose_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_rose_bush_bounds', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}