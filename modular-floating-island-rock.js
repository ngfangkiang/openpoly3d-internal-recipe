// Asset: modular_floating_island_rock | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2.000m x 2.000m locked modular sky-island terrain tile with chiseled spire, turf cap & optional crystals/ruin arch.
// Rig: static_diorama + spinning underside core_pivot | Pivot: bottom-center | Align: locked

export const meta = {
    id: 'modular_floating_island_rock',
    name: 'Modular Floating Island Rock',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_terrain', 'floating_platform', 'walkable_surface', 'night_crystals'],
    sceneTags: ['floating_island', 'rock', 'modular', 'terrain', 'sky_island', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_meadow', options: ['emerald_meadow', 'autumn_highland', 'frost_aether', 'volcanic_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireDepth: { type: 'number', group: 'proportion', default: 1.60, min: 1.15, max: 2.05, step: 0.15 },
        turfThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.36, step: 0.06 },
        surfaceDecor: { type: 'select', group: 'structure', default: 'crystals_and_roots', options: ['bare_rock', 'crystals_and_roots', 'ruin_arch_and_crystals'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Sky Isle', values: { colorway: 'emerald_meadow', accentColor: '', spireDepth: 1.60, turfThickness: 0.24, surfaceDecor: 'crystals_and_roots', nightMode: false } },
        compact_min: { label: 'Shallow Bare Crag', values: { colorway: 'emerald_meadow', accentColor: '', spireDepth: 1.15, turfThickness: 0.18, surfaceDecor: 'bare_rock', nightMode: false } },
        grand_max: { label: 'Autumn Ruin Spire', values: { colorway: 'autumn_highland', accentColor: '', spireDepth: 2.05, turfThickness: 0.36, surfaceDecor: 'ruin_arch_and_crystals', nightMode: false } },
        night_or_state: { label: 'Aether Night Isle', values: { colorway: 'frost_aether', accentColor: '#00E5FF', spireDepth: 1.75, turfThickness: 0.24, surfaceDecor: 'crystals_and_roots', nightMode: true } },
        alt_silhouette: { label: 'Basalt Shrine Rock', values: { colorway: 'volcanic_basalt', accentColor: '#FF9E2C', spireDepth: 1.45, turfThickness: 0.30, surfaceDecor: 'ruin_arch_and_crystals', nightMode: false } }
    },
    relatedAssets: ['modular_sky_bridge_span', 'floating_island_waterfall_rock', 'sky_shrine_waystone_arch', 'aether_crystal_cluster_scatter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_meadow', 'autumn_highland', 'frost_aether', 'volcanic_basalt'], 'emerald_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireDepth = clamp(options.spireDepth, 1.15, 2.05, 1.60);
    const turfThickness = clamp(options.turfThickness, 0.18, 0.36, 0.24);
    const surfaceDecor = pick(options.surfaceDecor, ['bare_rock', 'crystals_and_roots', 'ruin_arch_and_crystals'], 'crystals_and_roots');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, spireDepth, turfThickness, surfaceDecor, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        emerald_meadow: { turf: '#56A846', foliage: '#3B8C5A', soil: '#7B5436', rock: '#7A828E', rockDark: '#525964', root: '#6E4726', brass: '#D4A24C', glow: '#00E5FF' },
        autumn_highland: { turf: '#C87B36', foliage: '#A84832', soil: '#6B442A', rock: '#857C76', rockDark: '#59524E', root: '#5A3A22', brass: '#D9A54A', glow: '#FF9E2C' },
        frost_aether: { turf: '#DCE9F2', foliage: '#7BA8C4', soil: '#5E6B78', rock: '#6D7A8C', rockDark: '#475262', root: '#565058', brass: '#B8C4D0', glow: '#00E5FF' },
        volcanic_basalt: { turf: '#4E5258', foliage: '#6B4236', soil: '#3C3638', rock: '#474B52', rockDark: '#2E3138', root: '#463832', brass: '#C48A3E', glow: '#FF6B2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        spireDepth,
        turfH: turfThickness,
        subDeckY: spireDepth,
        deckY: spireDepth + turfThickness,
        soilH: 0.14,
        hasCrystalsAndRoots: surfaceDecor !== 'bare_rock',
        hasRuinArch: surfaceDecor === 'ruin_arch_and_crystals'
    });

    const matRock = makeMat('mat_island_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.03,
        aoBottom: 0.56, aoTop: 1.0, aoYRange: [0, L.subDeckY], weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_island_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.91, metalness: 0.04,
        aoBottom: 0.50, aoTop: 0.96, weathering: roleProfile.weatheringPreset
    });
    const matTurf = makeMat('mat_island_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02, aoBottom: 0.72, aoTop: 1.02
    });
    const matFoliage = makeMat('mat_island_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.80, metalness: 0.02, aoBottom: 0.66, aoTop: 1.04
    });
    const matSoil = makeMat('mat_island_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoBottom: 0.60, aoTop: 0.98
    });
    const matRoot = makeMat('mat_island_root', 'wood_natural', {
        color: pal.root, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matBrass = makeMat('mat_island_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_island_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_island_turf) matByName.mat_island_turf.color.set(p.turf);
        if (matByName.mat_island_foliage) matByName.mat_island_foliage.color.set(p.foliage);
        if (matByName.mat_island_soil) matByName.mat_island_soil.color.set(p.soil);
        if (matByName.mat_island_rock) matByName.mat_island_rock.color.set(p.rock);
        if (matByName.mat_island_rock_dark) matByName.mat_island_rock_dark.color.set(p.rockDark);
        if (matByName.mat_island_root) matByName.mat_island_root.color.set(p.root);
        if (matByName.mat_island_brass) matByName.mat_island_brass.color.set(p.brass);
        if (matByName.mat_island_crystal) {
            matByName.mat_island_crystal.color.set(g);
            setDayEmissive(matByName.mat_island_crystal, g, 0.28);
            setNightEmissive(matByName.mat_island_crystal, g, 1.55);
        }
    });

    // 1. Primary 2.000m x 2.000m Modular Turf Plateau (flat X/Z mating faces)
    const turfDeck = markNamedPart(makeMesh(
        'island_turf_deck',
        makeRoundedBox(L.tileW, L.turfH, L.tileD, 0.036, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matTurf
    ));
    turfDeck.position.set(0, L.subDeckY + L.turfH * 0.5, 0);
    animGroup.add(turfDeck);

    // 2. Stepped Earthen Sub-Rim beneath turf overhang (inset 30mm per side, zero Z-fighting)
    const soilRim = markNamedPart(makeMesh(
        'island_soil_rim',
        makeRoundedBox(1.92, L.soilH, 1.92, 0.045, { segments: 2, smoothness: 2.35, taper: 1.04 }),
        matSoil
    ));
    soilRim.position.set(0, L.subDeckY - L.soilH * 0.44, 0);
    animGroup.add(soilRim);

    // 3. Porous Chiseled Floating Rock Spire Core (Implicit SDF + Faceted Bevel)
    const spireBlobGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, L.subDeckY - 0.22, 0], rx: 0.78, ry: 0.30, rz: 0.78 },
        { op: 'add', pos: [0.06, L.subDeckY * 0.64, -0.05], rx: 0.58, ry: 0.36, rz: 0.56 },
        { op: 'add', pos: [-0.34, L.subDeckY * 0.74, 0.26], rx: 0.36, ry: 0.26, rz: 0.34 },
        { op: 'add', pos: [0.35, L.subDeckY * 0.70, -0.24], rx: 0.34, ry: 0.28, rz: 0.34 },
        { op: 'add', pos: [-0.04, L.subDeckY * 0.34, 0.04], rx: 0.30, ry: 0.28, rz: 0.29 },
        { op: 'sub', pos: [-0.54, L.subDeckY * 0.46, -0.34], r: 0.22 },
        { op: 'sub', pos: [0.52, L.subDeckY * 0.42, 0.36], r: 0.21 }
    ], { resolution: 22, blend: 0.16, noiseAmp: 0.032, noiseFreq: 2.2, seed: 41 })));
    const spireCore = markNamedPart(makeMesh('island_rock_spire', spireBlobGeo, matRock));
    animGroup.add(spireCore);

    // Deterministic y = 0.000 chiseled spire apex
    const apexH = clamp(L.spireDepth * 0.34, 0.38, 0.62, 0.48);
    const rApex = 0.23;
    const apexGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [rApex * 0.36, apexH * 0.24],
        [rApex * 0.78, apexH * 0.58],
        [rApex, apexH * 0.88],
        [0, apexH]
    ], 7)));
    const spireApex = markNamedPart(makeMesh('island_spire_apex', apexGeo, matRockDark));
    spireApex.position.set(0, 0, 0);
    animGroup.add(spireApex);

    // 4. Stratified Side Rock Buttresses (4-quadrant silhouette polish for front_34 & back_34)
    const strataDefs = [
        { name: 'rock_strata_fl', x: 0.56, y: L.subDeckY - 0.24, z: 0.52, w: 0.52, h: 0.44, d: 0.48, ry: 0.22, dark: false },
        { name: 'rock_strata_fr', x: -0.58, y: L.subDeckY - 0.28, z: 0.50, w: 0.48, h: 0.52, d: 0.46, ry: -0.18, dark: true },
        { name: 'rock_strata_bl', x: 0.54, y: L.subDeckY - 0.30, z: -0.54, w: 0.50, h: 0.54, d: 0.48, ry: -0.26, dark: true },
        { name: 'rock_strata_br', x: -0.54, y: L.subDeckY - 0.24, z: -0.52, w: 0.52, h: 0.46, d: 0.46, ry: 0.16, dark: false },
        { name: 'rock_crag_mid_f', x: 0.12, y: L.subDeckY * 0.52, z: 0.40, w: 0.42, h: 0.46, d: 0.36, ry: 0.08, dark: true },
        { name: 'rock_crag_mid_b', x: -0.16, y: L.subDeckY * 0.48, z: -0.38, w: 0.40, h: 0.44, d: 0.34, ry: -0.12, dark: false }
    ];
    for (const st of strataDefs) {
        const g = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(st.w, st.h, st.d, 0.04, { segments: 1, smoothness: 2.2, taper: 1.24 })));
        const m = makeMesh(st.name, g, st.dark ? matRockDark : matRock);
        m.position.set(st.x, st.y, st.z);
        m.rotation.set((rand() - 0.5) * 0.08, st.ry, (rand() - 0.5) * 0.08);
        animGroup.add(m);
    }

    // 5. Underside Spinning Levitation Core (Standard core_pivot contract)
    const coreY = Math.max(0.32, L.spireDepth * 0.26);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.16], [0.11, -0.04], [0.13, 0.04], [0, 0.17]
    ], 6)));
    const coreGem = markNamedPart(makeMesh('levitation_core_gem', coreGemGeo, matCrystal, false));
    corePivot.add(coreGem);

    const collarGeo = makeLatheProfile([
        [0.14, 0], [0.22, 0.01], [0.24, 0.05], [0.21, 0.09], [0.15, 0.09]
    ], 12);
    const coreCollar = makeMesh('core_brass_collar', collarGeo, matBrass);
    coreCollar.position.set(0, coreY + 0.09, 0);
    animGroup.add(coreCollar);

    // 6. Top-Deck Ancient Waystone Medallion (Asymmetric Hero Focal + 512px Civilization Decal)
    const rDisc = 0.34;
    const discX = -0.18, discZ = 0.12;
    const discGeo = makeLatheProfile([
        [0, 0], [rDisc, 0], [rDisc, 0.036], [rDisc * 0.94, 0.054], [0, 0.054]
    ], 16);
    const waystoneDisc = markNamedPart(makeMesh('deck_waystone_disc', discGeo, matRock));
    waystoneDisc.position.set(discX, L.deckY - 0.012, discZ);
    animGroup.add(waystoneDisc);

    const trimRingGeo = new THREE.TorusGeometry(rDisc * 0.92, 0.022, 8, 24);
    trimRingGeo.rotateX(Math.PI * 0.5);
    const waystoneRing = makeMesh('deck_waystone_ring', trimRingGeo, matBrass);
    waystoneRing.position.set(discX, L.deckY + 0.036, discZ);
    animGroup.add(waystoneRing);

    const runeDecalMat = makeCanvasDecal('mat_island_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.rockDark, primaryColor: pal.brass, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('deck_waystone_rune', waystoneDisc, runeDecalMat, [rDisc * 1.62, rDisc * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, parent: animGroup
    });

    // 7. Stepping Stones, Surface Boulders & Plump Cloud-Puff Shrubs (All clamped inside ±0.88m)
    const stepGeo = makeRoundedBox(0.28, 0.056, 0.22, 0.022, 2, 2.4);
    for (const [si, sx, sz, sry] of [
        [1, -0.06, 0.64, 0.14],
        [2, 0.34, 0.24, -0.22],
        [3, -0.44, -0.32, 0.30]
    ]) {
        const st = makeMesh(`deck_step_stone_${si}`, stepGeo, matRockDark);
        st.position.set(sx, L.deckY + 0.012, sz);
        st.rotation.y = sry;
        animGroup.add(st);
    }
    stepGeo.dispose();

    const boulderDefs = [
        { name: 'top_boulder_1', x: 0.56, z: -0.52, r: 0.24, sx: 1.15, sy: 0.78, sz: 0.96 },
        { name: 'top_boulder_2', x: -0.62, z: -0.50, r: 0.19, sx: 1.05, sy: 0.72, sz: 1.12 },
        { name: 'top_boulder_3', x: 0.54, z: 0.56, r: 0.17, sx: 1.10, sy: 0.68, sz: 0.92 }
    ];
    for (const b of boulderDefs) {
        const bg = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz })));
        const bm = makeMesh(b.name, bg, matRock);
        bm.position.set(b.x, L.deckY + b.r * b.sy * 0.42, b.z);
        bm.rotation.y = rand() * Math.PI;
        animGroup.add(bm);
    }

    const shrubDefs = [
        { name: 'turf_shrub_1', x: 0.68, z: -0.24, r: 0.18 },
        { name: 'turf_shrub_2', x: -0.68, z: 0.38, r: 0.20 },
        { name: 'turf_shrub_3', x: -0.48, z: -0.68, r: 0.16 }
    ];
    for (const sh of shrubDefs) {
        const sg = makeSmoothBlob(sh.r, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.72, scaleZ: 1.12 });
        const sm = makeMesh(sh.name, sg, matFoliage);
        sm.position.set(sh.x, L.deckY + sh.r * 0.38, sh.z);
        animGroup.add(sm);
    }

    // 8. Structure Decor: Aether Crystals, Hanging Roots & Floating Pebbles
    if (L.hasCrystalsAndRoots) {
        const crystalDefs = [
            { name: 'aether_crystal_1', x: 0.44, y: L.deckY - 0.02, z: -0.36, r: 0.072, h: 0.42, rx: 0.14, rz: -0.16 },
            { name: 'aether_crystal_2', x: 0.36, y: L.deckY - 0.02, z: -0.46, r: 0.052, h: 0.28, rx: -0.18, rz: -0.24 },
            { name: 'aether_crystal_3', x: -0.58, y: L.deckY - 0.02, z: -0.36, r: 0.062, h: 0.34, rx: 0.16, rz: 0.22 },
            { name: 'aether_crystal_4', x: 0.48, y: L.deckY - 0.02, z: 0.44, r: 0.050, h: 0.26, rx: -0.14, rz: -0.18 },
            { name: 'aether_crystal_under', x: -0.36, y: L.subDeckY * 0.56, z: 0.34, r: 0.064, h: 0.32, rx: 2.35, rz: 0.42 }
        ];
        for (const cr of crystalDefs) {
            const cg = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [cr.r * 0.85, 0.02], [cr.r, cr.h * 0.68], [0, cr.h]
            ], 6)));
            const cm = markNamedPart(makeMesh(cr.name, cg, matCrystal, false));
            cm.position.set(cr.x, cr.y, cr.z);
            cm.rotation.set(cr.rx, rand() * Math.PI, cr.rz);
            animGroup.add(cm);
        }

        const rootPaths = [
            { name: 'hanging_root_fl', pts: [[0.72, L.subDeckY - 0.02, 0.66], [0.76, L.subDeckY - 0.28, 0.70], [0.68, L.subDeckY - 0.58, 0.62], [0.60, Math.max(0.26, L.subDeckY - 0.86), 0.54]] },
            { name: 'hanging_root_fr', pts: [[-0.68, L.subDeckY - 0.02, 0.70], [-0.74, L.subDeckY - 0.24, 0.72], [-0.64, L.subDeckY - 0.52, 0.64], [-0.54, Math.max(0.28, L.subDeckY - 0.78), 0.56]] },
            { name: 'hanging_root_bl', pts: [[0.66, L.subDeckY - 0.02, -0.68], [0.72, L.subDeckY - 0.30, -0.72], [0.62, L.subDeckY - 0.62, -0.60], [0.52, Math.max(0.28, L.subDeckY - 0.90), -0.50]] },
            { name: 'hanging_root_br', pts: [[-0.70, L.subDeckY - 0.02, -0.62], [-0.74, L.subDeckY - 0.26, -0.66], [-0.62, L.subDeckY - 0.50, -0.58], [-0.50, Math.max(0.30, L.subDeckY - 0.74), -0.48]] }
        ];
        for (const rt of rootPaths) {
            const rg = makeTaperedTube(rt.pts, [0.048, 0.036, 0.024, 0.010], 10, 6);
            const rm = makeMesh(rt.name, rg, matRoot);
            animGroup.add(rm);
        }

        const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.1, scaleY: 0.85, scaleZ: 0.95 })));
        for (const [pi, px, py, pz] of [
            [1, 0.74, L.subDeckY * 0.38, 0.28],
            [2, -0.72, L.subDeckY * 0.44, -0.26]
        ]) {
            const pb = makeMesh(`float_pebble_${pi}`, pebbleGeo, matRockDark);
            pb.position.set(px, py, pz);
            pb.rotation.set(0.3 * pi, 0.7 * pi, 0.2 * pi);
            pb.userData.allowFloat = true;
            animGroup.add(pb);
        }
        pebbleGeo.dispose();
    }

    // 9. Structure Decor: Miniature Weathered Sky-Ruin Arch (Back-Right Asymmetric Landmark)
    if (L.hasRuinArch) {
        const archZ = -0.56;
        const pLeftX = 0.04, pRightX = 0.64;
        const pillarH = 0.78;
        const baseGeo = makeRoundedBox(0.22, 0.10, 0.22, 0.02, 1, 2.5);
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, pillarH, 0.15, 0.022, { segments: 1, smoothness: 2.4, taper: 0.88 }));
        for (const [tag, px] of [['l', pLeftX], ['r', pRightX]]) {
            const pb = makeMesh(`ruin_base_${tag}`, baseGeo, matRockDark);
            pb.position.set(px, L.deckY + 0.03, archZ);
            const pc = markNamedPart(makeMesh(`ruin_pillar_${tag}`, colGeo, matRock));
            pc.position.set(px, L.deckY + 0.06 + pillarH * 0.5, archZ);
            animGroup.add(pb, pc);
        }
        baseGeo.dispose();
        colGeo.dispose();

        const lintelPts = [
            [-0.42, 0.0], [0.42, 0.0], [0.38, 0.18], [0.16, 0.24], [-0.16, 0.24], [-0.38, 0.18]
        ];
        const lintelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lintelPts, 0.20, 0.018, { axis: 'z', cornerRadius: 0.02 }));
        const ruinLintel = markNamedPart(makeMesh('ruin_arch_lintel', lintelGeo, matRockDark));
        ruinLintel.position.set((pLeftX + pRightX) * 0.5, L.deckY + 0.04 + pillarH, archZ);
        animGroup.add(ruinLintel);

        const lanternX = (pLeftX + pRightX) * 0.5;
        makeStrutBetween('ruin_lantern_chain', [lanternX, L.deckY + 0.06 + pillarH, archZ], [lanternX, L.deckY + pillarH - 0.14, archZ], 0.012, matBrass, { parent: animGroup, embed: 0.02 });
        const lanternCap = makeMesh('ruin_lantern_cap', makeLatheProfile([[0, 0], [0.075, 0], [0.05, 0.05], [0, 0.06]], 8), matBrass);
        lanternCap.position.set(lanternX, L.deckY + pillarH - 0.16, archZ);
        const lanternGem = makeMesh('ruin_lantern_crystal', makeFaceted(makeLatheProfile([[0, -0.07], [0.048, 0], [0, 0.07]], 6)), matCrystal, false);
        lanternGem.position.set(lanternX, L.deckY + pillarH - 0.21, archZ);
        animGroup.add(lanternCap, lanternGem);
    }

    // 10. Sockets & Analytical Physics Colliders
    addSocket('tile_center', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, L.deckY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, L.deckY, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_island_deck', type: 'box', parentNode: animGroup,
        center: [0, L.subDeckY + L.turfH * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.turfH * 0.5, L.tileD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_island_spire', type: 'box', parentNode: animGroup,
        center: [0, L.subDeckY * 0.5, 0],
        halfExtents: [0.76, L.subDeckY * 0.5, 0.76],
        layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}