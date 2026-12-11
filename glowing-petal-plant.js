// Asset: glowing_petal_plant | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Bioluminescent miniature vinyl-chibi flora with layered cupped petals, pulsing nectar core & mossy plinth.
export const meta = {
    id: 'glowing_petal_plant',
    name: 'Glowing Petal Plant',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'night_glow', 'equippable_sockets'],
    sceneTags: ['plant', 'flower', 'glowing', 'bioluminescent', 'fantasy', 'elven', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonlight_cyan', options: ['moonlight_cyan', 'sunburst_amber', 'starlight_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.75, min: 0.55, max: 0.95, step: 0.05 },
        petalCount: { type: 'number', group: 'structure', default: 6, min: 5, max: 8, step: 1 },
        hasSideBuds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonlight Blossom', values: { colorway: 'moonlight_cyan', accentColor: '', stemHeight: 0.75, petalCount: 6, hasSideBuds: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'moonlight_cyan', accentColor: '', stemHeight: 0.55, petalCount: 5, hasSideBuds: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Starbloom', values: { colorway: 'starlight_magenta', accentColor: '', stemHeight: 0.95, petalCount: 8, hasSideBuds: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturne Amber', values: { colorway: 'sunburst_amber', accentColor: '#FF9E2C', stemHeight: 0.80, petalCount: 6, hasSideBuds: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solitary Crown', values: { colorway: 'starlight_magenta', accentColor: '#00E5FF', stemHeight: 0.65, petalCount: 7, hasSideBuds: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_lantern_arch', 'glowing_mushroom_cluster', 'crystal_fountain_shrine', 'mossy_rune_stone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonlight_cyan', 'sunburst_amber', 'starlight_magenta'], 'moonlight_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.55, 0.95, 0.75);
    const petalCount = clampInt(options.petalCount, 5, 8, 6);
    const hasSideBuds = options.hasSideBuds !== undefined ? Boolean(options.hasSideBuds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, petalCount, hasSideBuds, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonlight_cyan: {
            petalOuter: '#3B6FD8', petalInner: '#7CE8FF', glow: '#00E5FF',
            leaf: '#2E7D5B', stem: '#3A6B4C', moss: '#4C9A52', soil: '#56605B', dew: '#B8F4FF'
        },
        sunburst_amber: {
            petalOuter: '#D95338', petalInner: '#FFD166', glow: '#FF9E2C',
            leaf: '#3D8247', stem: '#4B6E3A', moss: '#619C46', soil: '#635B52', dew: '#FFE8B3'
        },
        starlight_magenta: {
            petalOuter: '#8B3A9E', petalInner: '#FF85C0', glow: '#FF3B6B',
            leaf: '#296E68', stem: '#385C5E', moss: '#3F8E6E', soil: '#525563', dew: '#FFD1E8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonlight_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.44 * S,
        plinthH: 0.11 * S,
        moundH: 0.16 * S,
        stemH: stemHeight * S,
        rStemBase: 0.068 * S,
        rStemMid: 0.044 * S,
        rStemTip: 0.036 * S,
        blossomX: 0.035 * S,
        blossomZ: 0.025 * S,
        rCalyx: 0.115 * S,
        calyxH: 0.11 * S,
        petalLen: 0.34 * S,
        petalW: 0.145 * S,
        innerPetalLen: 0.23 * S,
        innerPetalW: 0.095 * S,
        rCore: 0.072 * S,
        rBud: 0.068 * S,
        rDew: 0.044 * S,
        petalCount
    });
    const blossomY = L.plinthH + L.moundH * 0.65 + L.stemH;

    const matSoil = makeMat('mat_plant_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoBottom: 0.56
    });
    const matMoss = makeMat('mat_plant_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.62
    });
    const matStem = makeMat('mat_plant_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.72, metalness: 0.03, microKind: 'bark', aoBottom: 0.64
    });
    const matLeaf = makeMat('mat_plant_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.52, metalness: 0.04, aoMode: 'warm'
    });
    const matPetalOuter = makeMat('mat_petal_outer', 'primary_surface', {
        color: pal.petalOuter, roughness: 0.42, metalness: 0.04,
        emissive: pal.petalOuter, emissiveIntensity: nightMode ? 0.18 : 0.02,
        dayEmissive: pal.petalOuter, dayEmissiveIntensity: 0.02,
        nightEmissive: pal.petalOuter, nightEmissiveIntensity: 0.18
    });
    const matPetalInner = makeMat('mat_petal_inner', 'cloth_accent', {
        color: pal.petalInner, roughness: 0.36, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matBrass = makeMat('mat_plant_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_plant_dew', 'glass_clear', {
        color: pal.dew, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_nectar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.75, pulseAmpRange: [0.78, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonlight_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plant_soil) matByName.mat_plant_soil.color.set(p.soil);
        if (matByName.mat_plant_moss) matByName.mat_plant_moss.color.set(p.moss);
        if (matByName.mat_plant_stem) matByName.mat_plant_stem.color.set(p.stem);
        if (matByName.mat_plant_leaf) matByName.mat_plant_leaf.color.set(p.leaf);
        if (matByName.mat_plant_dew) matByName.mat_plant_dew.color.set(p.dew);
        if (matByName.mat_petal_outer) {
            matByName.mat_petal_outer.color.set(p.petalOuter);
            setDayEmissive(matByName.mat_petal_outer, p.petalOuter, 0.02);
            setNightEmissive(matByName.mat_petal_outer, p.petalOuter, 0.18);
        }
        if (matByName.mat_petal_inner) {
            matByName.mat_petal_inner.color.set(p.petalInner);
            setDayEmissive(matByName.mat_petal_inner, g, 0.06);
            setNightEmissive(matByName.mat_petal_inner, g, 0.35);
        }
        if (matByName.mat_nectar_glow) {
            matByName.mat_nectar_glow.color.set(g);
            setDayEmissive(matByName.mat_nectar_glow, g, 0.48);
            setNightEmissive(matByName.mat_nectar_glow, g, 1.65);
        }
    });

    // 1. Grounded Stone Plinth & Mossy Earth Mound
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.97, L.plinthH * 0.85],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthBase = markNamedPart(makeMesh('plant_stone_plinth', makeLatheProfile(plinthProfile, lodSeg(16, 12)), matSoil));
    animGroup.add(plinthBase);

    const earthMound = markNamedPart(makeMesh(
        'plant_earth_mound',
        makeSmoothBlob(L.rPlinth * 0.82, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.08, scaleX: 1.04, scaleY: 0.42, scaleZ: 0.98, seed: 11 }),
        matMoss
    ));
    earthMound.position.set(0, L.plinthH + L.moundH * 0.28, 0);
    animGroup.add(earthMound);

    const rockSpecs = [
        [-0.25 * S, 0.19 * S, 0.088 * S, 1.15, 0.72, 0.95, 21],
        [0.24 * S, -0.18 * S, 0.095 * S, 1.05, 0.78, 1.12, 22],
        [-0.21 * S, -0.22 * S, 0.072 * S, 1.2, 0.65, 0.9, 23],
        [0.28 * S, 0.12 * S, 0.064 * S, 0.95, 0.7, 1.15, 24]
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const [rx, rz, rRad, sx, sy, sz, rSeed] = rockSpecs[i];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, { wSeg: 7, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: rSeed })));
        const rock = makeMesh(`plinth_pebble_${i + 1}`, rockGeo, matSoil);
        rock.position.set(rx, L.plinthH + rRad * sy * 0.52, rz);
        rock.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
    }

    // Front Elven Rune Marker Stone + 512px Circular Motif Decal
    const runeStone = markNamedPart(makeMesh('plant_rune_marker', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.085 * S, 0.025 * S, 2, 2.4, 0.88)), matSoil));
    runeStone.position.set(-0.04 * S, L.plinthH + 0.075 * S, L.rPlinth * 0.72);
    runeStone.rotation.set(-0.18, 0.08, 0.04);
    animGroup.add(runeStone);

    const runeMat = makeCanvasDecal('mat_elven_flora_seal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.soil, primaryColor: '#E6C26E', accentColor: glowHex });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('plant_rune_decal', runeStone, runeMat, [0.115 * S, 0.115 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Curved Primary Stem, Flared Roots & Basal Leaf Rosette
    const stemBaseY = L.plinthH + L.moundH * 0.45;
    const stemPts = [
        [0, stemBaseY - 0.04 * S, 0],
        [-0.03 * S, stemBaseY + L.stemH * 0.28, -0.02 * S],
        [0.015 * S, stemBaseY + L.stemH * 0.62, 0.015 * S],
        [L.blossomX, blossomY - 0.02 * S, L.blossomZ]
    ];
    const mainStem = markNamedPart(makeMesh(
        'plant_main_stem',
        makeTaperedTube(stemPts, [L.rStemBase, L.rStemMid * 1.05, L.rStemMid * 0.88, L.rStemTip], lodSeg(14, 10), lodSeg(10, 8), { capEnds: true }),
        matStem
    ));
    animGroup.add(mainStem);

    for (let i = 0; i < 3; i++) {
        const ang = i * ((Math.PI * 2) / 3) + 0.45;
        const rootPts = [
            [Math.cos(ang) * 0.025 * S, stemBaseY + 0.09 * S, Math.sin(ang) * 0.025 * S],
            [Math.cos(ang) * 0.13 * S, stemBaseY + 0.03 * S, Math.sin(ang) * 0.13 * S],
            [Math.cos(ang) * 0.22 * S, L.plinthH + 0.015 * S, Math.sin(ang) * 0.22 * S]
        ];
        const rootMesh = makeMesh(`plant_root_${i + 1}`, makeTaperedTube(rootPts, [0.038 * S, 0.024 * S, 0.012 * S], 8, 7, { capEnds: true }), matStem);
        animGroup.add(rootMesh);
    }

    // Basal Broad Vinyl Leaves (5 sculpted cupped leaves + midribs)
    const leafPath = [
        [0, 0, 0],
        [0, 0.065 * S, 0.11 * S],
        [0, 0.095 * S, 0.23 * S],
        [0, 0.045 * S, 0.34 * S]
    ];
    const leafProfile = [
        [-1.0, 0.08], [-0.55, -0.18], [0, -0.26], [0.55, -0.18],
        [1.0, 0.08], [0.55, 0.22], [0, 0.14], [-0.55, 0.22]
    ];
    const leafGeo = makeLoftSurface(leafPath, [
        { t: 0.0, profile: leafProfile, scaleX: 0.024 * S, scaleY: 0.016 * S },
        { t: 0.35, profile: leafProfile, scaleX: 0.082 * S, scaleY: 0.022 * S },
        { t: 0.72, profile: leafProfile, scaleX: 0.068 * S, scaleY: 0.018 * S },
        { t: 1.0, profile: leafProfile, scaleX: 0.010 * S, scaleY: 0.008 * S }
    ], { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const midribGeo = makeTaperedTube(leafPath, [0.014 * S, 0.011 * S, 0.008 * S, 0.004 * S], 8, 6, { capEnds: true });

    for (let i = 0; i < 5; i++) {
        const ang = i * ((Math.PI * 2) / 5) + 0.32;
        const leafWrap = makeGroup(`basal_leaf_grp_${i + 1}`);
        leafWrap.position.set(0, stemBaseY + 0.045 * S, 0);
        leafWrap.rotation.set(0.08 + (rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
        const leafMesh = makeMesh(`basal_leaf_${i + 1}`, leafGeo, matLeaf);
        const ribMesh = makeMesh(`basal_midrib_${i + 1}`, midribGeo, matStem);
        ribMesh.position.set(0, -0.008 * S, 0);
        leafWrap.add(leafMesh, ribMesh);
        animGroup.add(leafWrap);
    }
    leafGeo.dispose();
    midribGeo.dispose();

    // 3. Blossom Head, Fluted Calyx, Staggered Glowing Petals & Nectar Core
    const blossomGroup = markNamedPart(makeGroup('blossom_head_group'));
    blossomGroup.position.set(L.blossomX, blossomY, L.blossomZ);
    blossomGroup.rotation.set(0.14, 0, -0.06);
    animGroup.add(blossomGroup);

    const calyxProfile = [
        [0, -L.calyxH * 0.45],
        [L.rStemTip * 1.15, -L.calyxH * 0.42],
        [L.rCalyx * 0.72, -L.calyxH * 0.1],
        [L.rCalyx, L.calyxH * 0.45],
        [L.rCalyx * 0.84, L.calyxH * 0.62],
        [0, L.calyxH * 0.52]
    ];
    const calyxMesh = markNamedPart(makeMesh('blossom_calyx_cup', makeLatheProfile(calyxProfile, lodSeg(14, 10)), matLeaf));
    blossomGroup.add(calyxMesh);

    const brassBandProfile = [
        [0, -L.calyxH * 0.32],
        [L.rStemTip * 1.48, -L.calyxH * 0.32],
        [L.rStemTip * 1.62, -L.calyxH * 0.20],
        [L.rStemTip * 1.48, -L.calyxH * 0.08],
        [0, -L.calyxH * 0.08]
    ];
    const brassCollar = makeMesh('blossom_brass_collar', makeLatheProfile(brassBandProfile, lodSeg(14, 10)), matBrass);
    blossomGroup.add(brassCollar);

    // Sculpted Outer & Inner Cupped Petals
    const outerPetalPath = [
        [0, 0, 0],
        [0, 0.055 * S, L.petalLen * 0.32],
        [0, 0.092 * S, L.petalLen * 0.68],
        [0, 0.058 * S, L.petalLen]
    ];
    const petalProfile = [
        [-1.0, 0.16], [-0.55, -0.22], [0, -0.32], [0.55, -0.22],
        [1.0, 0.16], [0.55, 0.30], [0, 0.18], [-0.55, 0.30]
    ];
    const outerPetalGeo = makeLoftSurface(outerPetalPath, [
        { t: 0.0, profile: petalProfile, scaleX: L.petalW * 0.24, scaleY: 0.016 * S },
        { t: 0.38, profile: petalProfile, scaleX: L.petalW * 0.58, scaleY: 0.024 * S },
        { t: 0.74, profile: petalProfile, scaleX: L.petalW * 0.46, scaleY: 0.020 * S },
        { t: 1.0, profile: petalProfile, scaleX: L.petalW * 0.08, scaleY: 0.008 * S }
    ], { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });

    const innerPetalPath = [
        [0, 0, 0],
        [0, 0.068 * S, L.innerPetalLen * 0.36],
        [0, 0.118 * S, L.innerPetalLen * 0.74],
        [0, 0.132 * S, L.innerPetalLen]
    ];
    const innerPetalGeo = makeLoftSurface(innerPetalPath, [
        { t: 0.0, profile: petalProfile, scaleX: L.innerPetalW * 0.24, scaleY: 0.014 * S },
        { t: 0.40, profile: petalProfile, scaleX: L.innerPetalW * 0.54, scaleY: 0.020 * S },
        { t: 0.76, profile: petalProfile, scaleX: L.innerPetalW * 0.40, scaleY: 0.016 * S },
        { t: 1.0, profile: petalProfile, scaleX: L.innerPetalW * 0.08, scaleY: 0.007 * S }
    ], { tubularSeg: 9, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });

    const sepalPts = [
        [0, 0, 0],
        [0, -0.015 * S, 0.075 * S],
        [0, -0.055 * S, 0.145 * S]
    ];
    const sepalGeo = makeTaperedTube(sepalPts, [0.022 * S, 0.016 * S, 0.006 * S], 7, 6, { profile: 'ribbon', aspect: 0.5, normalHint: [0, 1, 0], capEnds: true });

    const stamenPts = [
        [0, 0, 0],
        [0, 0.075 * S, 0.032 * S],
        [0, 0.135 * S, 0.065 * S]
    ];
    const stamenGeo = makeTaperedTube(stamenPts, [0.008 * S, 0.006 * S, 0.005 * S], 7, 6, { capEnds: true });
    const antherGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 1.3, scaleZ: 1.0 });

    for (let i = 0; i < L.petalCount; i++) {
        const angOuter = (i / L.petalCount) * Math.PI * 2;
        const angInner = angOuter + Math.PI / L.petalCount;

        const sep = makeMesh(`blossom_sepal_${i + 1}`, sepalGeo, matStem);
        sep.position.set(Math.sin(angInner) * L.rCalyx * 0.72, L.calyxH * 0.25, Math.cos(angInner) * L.rCalyx * 0.72);
        sep.rotation.y = angInner;
        blossomGroup.add(sep);

        const pOut = makeMesh(`blossom_petal_outer_${i + 1}`, outerPetalGeo, matPetalOuter);
        pOut.position.set(Math.sin(angOuter) * L.rCalyx * 0.56, L.calyxH * 0.38, Math.cos(angOuter) * L.rCalyx * 0.56);
        pOut.rotation.set(0, angOuter, 0);
        pOut.rotateX(-0.08 + (rand() - 0.5) * 0.06);
        blossomGroup.add(pOut);

        const pIn = makeMesh(`blossom_petal_inner_${i + 1}`, innerPetalGeo, matPetalInner);
        pIn.position.set(Math.sin(angInner) * L.rCalyx * 0.36, L.calyxH * 0.46, Math.cos(angInner) * L.rCalyx * 0.36);
        pIn.rotation.set(0, angInner, 0);
        pIn.rotateX(-0.18 + (rand() - 0.5) * 0.05);
        blossomGroup.add(pIn);

        const st = makeMesh(`blossom_stamen_${i + 1}`, stamenGeo, matPetalInner);
        st.position.set(Math.sin(angOuter) * L.rCore * 0.55, L.calyxH * 0.48, Math.cos(angOuter) * L.rCore * 0.55);
        st.rotation.y = angOuter;
        blossomGroup.add(st);

        const anth = makeMesh(`blossom_anther_${i + 1}`, antherGeo, matGlow, false);
        anth.position.set(
            Math.sin(angOuter) * (L.rCore * 0.55 + 0.065 * S),
            L.calyxH * 0.48 + 0.138 * S,
            Math.cos(angOuter) * (L.rCore * 0.55 + 0.065 * S)
        );
        blossomGroup.add(anth);
    }
    outerPetalGeo.dispose();
    innerPetalGeo.dispose();
    sepalGeo.dispose();
    stamenGeo.dispose();
    antherGeo.dispose();

    // Standard Energy Core Pivot (`core_pivot`) for Central Nectar Bulb
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', blossomGroup, [0, L.calyxH * 0.55, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.75 }
    }));
    const nectarProfile = [
        [0, -0.02 * S],
        [L.rCore * 0.78, 0.01 * S],
        [L.rCore, L.rCore * 0.72],
        [L.rCore * 0.72, L.rCore * 1.42],
        [L.rCore * 0.25, L.rCore * 1.82],
        [0, L.rCore * 1.92]
    ];
    const nectarCore = markNamedPart(makeMesh('blossom_nectar_core', makeLatheProfile(nectarProfile, lodSeg(12, 8)), matGlow, false));
    corePivot.add(nectarCore);

    // 4. Hero Asymmetric Side Buds, Spiral Dewdrop Tendril & Bioluminescent Toadstools
    if (hasSideBuds) {
        const budOriginY = stemBaseY + L.stemH * 0.34;
        const budTip = [-0.26 * S, budOriginY + 0.24 * S, 0.06 * S];
        const sideStemPts = [
            [-0.01 * S, budOriginY, 0],
            [-0.14 * S, budOriginY + 0.11 * S, 0.04 * S],
            budTip
        ];
        const sideStem = markNamedPart(makeMesh('side_bud_stem', makeTaperedTube(sideStemPts, [0.026 * S, 0.020 * S, 0.016 * S], 9, 7, { capEnds: true }), matStem));
        animGroup.add(sideStem);

        const budGroup = makeGroup('side_bud_group');
        budGroup.position.set(budTip[0], budTip[1], budTip[2]);
        budGroup.rotation.set(0.18, -0.35, 0.42);
        animGroup.add(budGroup);

        const miniCalyx = makeMesh('side_bud_calyx', makeLatheProfile([
            [0, -0.025 * S], [0.024 * S, -0.02 * S], [0.052 * S, 0.022 * S], [0.044 * S, 0.036 * S], [0, 0.03 * S]
        ], 10), matLeaf);
        budGroup.add(miniCalyx);

        const miniCore = makeMesh('side_bud_core', makeSmoothBlob(L.rBud * 0.62, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9 }), matGlow, false);
        miniCore.position.set(0, 0.055 * S, 0);
        budGroup.add(miniCore);

        const miniPetalGeo = makeLoftSurface([
            [0, 0, 0], [0, 0.055 * S, 0.042 * S], [0, 0.105 * S, 0.018 * S]
        ], [
            { t: 0, profile: petalProfile, scaleX: 0.016 * S, scaleY: 0.010 * S },
            { t: 0.5, profile: petalProfile, scaleX: 0.034 * S, scaleY: 0.012 * S },
            { t: 1.0, profile: petalProfile, scaleX: 0.008 * S, scaleY: 0.006 * S }
        ], { tubularSeg: 7, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
        for (let k = 0; k < 4; k++) {
            const ka = k * (Math.PI * 0.5) + 0.25;
            const mp = makeMesh(`side_bud_petal_${k + 1}`, miniPetalGeo, matPetalOuter);
            mp.position.set(Math.sin(ka) * 0.026 * S, 0.02 * S, Math.cos(ka) * 0.026 * S);
            mp.rotation.y = ka;
            budGroup.add(mp);
        }
        miniPetalGeo.dispose();

        // Right-side Arching Tendril + Hanging Glass Dewdrop Lantern
        const tendrilOriginY = stemBaseY + L.stemH * 0.52;
        const dewPos = [0.27 * S, tendrilOriginY + 0.02 * S, -0.05 * S];
        const tendrilPts = [
            [0.01 * S, tendrilOriginY, 0],
            [0.14 * S, tendrilOriginY + 0.14 * S, -0.03 * S],
            [0.25 * S, tendrilOriginY + 0.13 * S, -0.05 * S],
            [dewPos[0], dewPos[1] + L.rDew * 1.15, dewPos[2]]
        ];
        const tendril = markNamedPart(makeMesh('side_dew_tendril', makeTaperedTube(tendrilPts, [0.018 * S, 0.014 * S, 0.010 * S, 0.008 * S], 10, 6, { capEnds: true }), matStem));
        animGroup.add(tendril);

        const dewClasp = makeMesh('side_dew_clasp', makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.022 * S, 0.018 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
        ], 10), matBrass);
        dewClasp.position.set(dewPos[0], dewPos[1] + L.rDew * 0.85, dewPos[2]);
        animGroup.add(dewClasp);

        const dewInner = makeMesh('side_dew_spark', makeSmoothBlob(L.rDew * 0.42, { wSeg: 8, hSeg: 6, amp: 0.04 }), matGlow, false);
        dewInner.position.set(dewPos[0], dewPos[1], dewPos[2]);
        const dewOrb = markNamedPart(makeMesh('side_dew_orb', makeSmoothBlob(L.rDew, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.94, scaleY: 1.14, scaleZ: 0.94 }), matDew, false));
        dewOrb.position.set(dewPos[0], dewPos[1], dewPos[2]);
        animGroup.add(dewInner, dewOrb);

        // Trio of Miniature Ground Toadstools Nestled on Plinth
        const shroomSpecs = [
            [0.16 * S, 0.21 * S, 0.075 * S, 0.042 * S],
            [0.23 * S, 0.17 * S, 0.052 * S, 0.030 * S],
            [-0.19 * S, -0.10 * S, 0.062 * S, 0.036 * S]
        ];
        for (let i = 0; i < shroomSpecs.length; i++) {
            const [sx, sz, shH, capR] = shroomSpecs[i];
            const baseY = L.plinthH + 0.03 * S;
            const shStem = makeMesh(`plinth_shroom_stem_${i + 1}`, makeTaperedTube([
                [sx, baseY - 0.015 * S, sz],
                [sx + 0.008 * S, baseY + shH, sz]
            ], [capR * 0.34, capR * 0.24], 5, 6, { capEnds: true }), matPetalInner);
            const shCap = makeMesh(`plinth_shroom_cap_${i + 1}`, makeLatheProfile([
                [0, 0], [capR * 0.96, 0.004 * S], [capR, capR * 0.28], [capR * 0.55, capR * 0.62], [0, capR * 0.72]
            ], 10), matGlow, false);
            shCap.position.set(sx + 0.008 * S, baseY + shH - 0.006 * S, sz);
            animGroup.add(shStem, shCap);
        }
    }

    // 5. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('blossom_fx', corePivot, [0, L.rCore * 1.45, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinthBase, earthMound], { name: 'col_plant_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(blossomGroup, { name: 'col_plant_blossom', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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