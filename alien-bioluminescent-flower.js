// Asset: alien_bioluminescent_flower | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi bioluminescent exoplanet flora with layered cupped petals, curved stalk, and glowing spore tendrils.
// Sockets: front_entry, vfx_emitter | Joint: core_pivot (energy_core) | Colliders: foliage capsule + terrain plinth box.

export const meta = {
    id: 'alien_bioluminescent_flower',
    name: 'Alien Bioluminescent Flower',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['organic_flora', 'bioluminescent_night', 'ambient_glow'],
    sceneTags: ['alien', 'flower', 'exoplanet', 'bioluminescent', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nebula_magenta', options: ['nebula_magenta', 'abyssal_cyan', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 1.02, step: 0.04 },
        petalCount: { type: 'number', group: 'structure', default: 6, min: 5, max: 8, step: 1 },
        hasSporeTendrils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nebula Blossom',
            values: { colorway: 'nebula_magenta', accentColor: '', stemHeight: 0.78, petalCount: 6, hasSporeTendrils: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sprout',
            values: { colorway: 'abyssal_cyan', accentColor: '', stemHeight: 0.58, petalCount: 5, hasSporeTendrils: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Exo-Bloom',
            values: { colorway: 'solar_amber', accentColor: '', stemHeight: 1.02, petalCount: 8, hasSporeTendrils: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Night',
            values: { colorway: 'nebula_magenta', accentColor: '#00E5FF', stemHeight: 0.82, petalCount: 6, hasSporeTendrils: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Seven-Petal Spire',
            values: { colorway: 'abyssal_cyan', accentColor: '#FF3B6B', stemHeight: 0.90, petalCount: 7, hasSporeTendrils: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['alien_spore_mushroom', 'alien_crystal_cluster', 'alien_pitcher_pod', 'alien_moss_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeImplicitBlob, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeLoftSurface, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nebula_magenta', 'abyssal_cyan', 'solar_amber'], 'nebula_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.58, 1.02, 0.78);
    const petalCount = clampInt(options.petalCount, 5, 8, 6);
    const hasSporeTendrils = options.hasSporeTendrils !== undefined ? Boolean(options.hasSporeTendrils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, petalCount, hasSporeTendrils, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nebula_magenta: {
            soil: '#3D374A',
            stem: '#2D6B5E',
            leaf: '#2E8A74',
            petalOuter: '#D9448C',
            petalInner: '#F57CB4',
            rim: '#6B3FA0',
            glow: '#00E5FF',
            dew: '#A8F0FF'
        },
        abyssal_cyan: {
            soil: '#333C4B',
            stem: '#2C5C78',
            leaf: '#287D8F',
            petalOuter: '#279AF1',
            petalInner: '#78D5FF',
            rim: '#36498F',
            glow: '#FF3B6B',
            dew: '#B5EEFF'
        },
        solar_amber: {
            soil: '#46383E',
            stem: '#5B4B3A',
            leaf: '#3E8458',
            petalOuter: '#E86A33',
            petalInner: '#FFB14A',
            rim: '#8F395B',
            glow: '#FFCE3A',
            dew: '#FFE8A3'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nebula_magenta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stemH: stemHeight * S,
        rPlinth: 0.34 * S,
        plinthH: 0.12 * S,
        rStemBase: 0.068 * S,
        rStemMid: 0.044 * S,
        rStemTop: 0.056 * S,
        bloomX: 0.025 * S,
        bloomY: (0.10 + stemHeight) * S,
        bloomZ: 0.075 * S,
        calyxH: 0.13 * S,
        rCalyx: 0.115 * S,
        petalLen: 0.31 * S,
        petalW: 0.118 * S,
        innerPetalLen: 0.21 * S,
        innerPetalW: 0.082 * S,
        rCore: 0.058 * S,
        petalCount,
        hasSporeTendrils: hasSporeTendrils ? 1 : 0
    });

    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.89, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', aoMode: 'cool'
    });
    const matStem = makeMat('mat_alien_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.64, metalness: 0.04,
        microKind: 'bark', aoMode: 'cool'
    });
    const matLeaf = makeMat('mat_alien_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.44, metalness: 0.05,
        aoMode: 'warm'
    });
    const matPetalOuter = makeMat('mat_alien_petal_outer', 'organic_skin', {
        color: pal.petalOuter, roughness: 0.36, metalness: 0.06,
        aoMode: 'warm'
    });
    const matPetalInner = makeMat('mat_alien_petal_inner', 'organic_skin', {
        color: pal.petalInner, roughness: 0.32, metalness: 0.08,
        aoMode: 'warm'
    });
    const matRim = makeMat('mat_alien_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.72
    });
    const matGlow = makeMat('mat_alien_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matDew = makeMat('mat_alien_dew_dome', 'glass_clear', {
        color: pal.dew, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nebula_magenta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_stem) matByName.mat_alien_stem.color.set(p.stem);
        if (matByName.mat_alien_leaf) matByName.mat_alien_leaf.color.set(p.leaf);
        if (matByName.mat_alien_petal_outer) matByName.mat_alien_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_alien_petal_inner) matByName.mat_alien_petal_inner.color.set(p.petalInner);
        if (matByName.mat_alien_rim) matByName.mat_alien_rim.color.set(p.rim);
        if (matByName.mat_alien_dew_dome) matByName.mat_alien_dew_dome.color.set(p.dew);
        if (matByName.mat_alien_glow) {
            matByName.mat_alien_glow.color.set(g);
            setDayEmissive(matByName.mat_alien_glow, g, 0.28);
            setNightEmissive(matByName.mat_alien_glow, g, 1.55);
        }
    });

    // 1. Sculpted Exoplanet Soil Plinth & Embedded Basalt Pebbles
    const plinthGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.plinthH * 0.42, 0], rx: L.rPlinth, ry: L.plinthH * 0.62, rz: L.rPlinth * 0.96 },
        { op: 'add', pos: [L.rPlinth * 0.42, L.plinthH * 0.28, L.rPlinth * 0.28], rx: L.rPlinth * 0.46, ry: L.plinthH * 0.42, rz: L.rPlinth * 0.44 },
        { op: 'add', pos: [-L.rPlinth * 0.44, L.plinthH * 0.30, -L.rPlinth * 0.22], rx: L.rPlinth * 0.48, ry: L.plinthH * 0.46, rz: L.rPlinth * 0.42 },
        { op: 'add', pos: [-L.rPlinth * 0.16, L.plinthH * 0.26, L.rPlinth * 0.46], rx: L.rPlinth * 0.38, ry: L.plinthH * 0.36, rz: L.rPlinth * 0.36 },
        { op: 'sub', pos: [0, -L.plinthH * 0.55, 0], rx: L.rPlinth * 1.45, ry: L.plinthH * 0.58, rz: L.rPlinth * 1.45 }
    ], { resolution: lodSeg(22, 16), blend: 0.06 * S, noiseAmp: 0.012 * S, noiseFreq: 5.5, creaseAO: 0.35, seed: 17 });
    const plinthMesh = markNamedPart(makeMesh('alien_soil_plinth', plinthGeo, matSoil));
    plinthMesh.position.set(0, L.plinthH * 0.06, 0);
    animGroup.add(plinthMesh);

    const pebbleGeo = makeSmoothBlob(0.055 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 31 });
    const pebbleSpots = [
        [-0.21 * S, L.plinthH * 0.62, 0.15 * S, 0.92, 0.4],
        [0.19 * S, L.plinthH * 0.58, -0.18 * S, 0.78, 1.9],
        [-0.14 * S, L.plinthH * 0.55, -0.22 * S, 0.68, 3.1]
    ];
    for (const [pi, spot] of pebbleSpots.entries()) {
        const peb = makeMesh(`exoplanet_pebble_${pi + 1}`, pebbleGeo, matSoil);
        peb.position.set(spot[0], spot[1], spot[2]);
        peb.scale.setScalar(spot[3]);
        peb.rotation.set((rand() - 0.5) * 0.12, spot[4], (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Small basalt glyph stone embedded at front-right with 512px spore-ring decal
    const tabletMesh = markNamedPart(makeMesh('exoplanet_glyph_stone', makeRoundedBox(0.14 * S, 0.052 * S, 0.14 * S, 0.018 * S, 2, 2.5), matRim));
    tabletMesh.position.set(0.17 * S, L.plinthH * 0.68, 0.17 * S);
    tabletMesh.rotation.set(0.06, -0.35, -0.05);
    animGroup.add(tabletMesh);

    const glyphDecalMat = makeCanvasDecal('mat_alien_spore_glyph', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = pal.soil;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.petalInner;
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * w * 0.22, w * 0.045, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });
    mountSurfaceDecal('alien_spore_glyph_decal', tabletMesh, glyphDecalMat, [0.105 * S, 0.105 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: tabletMesh
    });

    // 2. Flared Alien Buttress Roots & Curved Main Stem
    const stemPts = [
        [0, L.plinthH * 0.35, 0],
        [-0.015 * S, L.plinthH + L.stemH * 0.24, -0.02 * S],
        [0.018 * S, L.plinthH + L.stemH * 0.54, 0.015 * S],
        [0.032 * S, L.plinthH + L.stemH * 0.80, 0.052 * S],
        [L.bloomX, L.bloomY + 0.01 * S, L.bloomZ]
    ];
    const stemRadii = [L.rStemBase, L.rStemMid * 1.08, L.rStemMid * 0.94, L.rStemMid * 1.02, L.rStemTop];
    const stemMesh = markNamedPart(makeMesh('flower_main_stem', makeTaperedTube(stemPts, stemRadii, lodSeg(20, 14), lodSeg(12, 8)), matStem));
    animGroup.add(stemMesh);

    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + 0.38;
        const cs = Math.cos(ang), sn = Math.sin(ang);
        const rootPts = [
            [cs * 0.03 * S, L.plinthH + 0.11 * S, sn * 0.03 * S],
            [cs * 0.12 * S, L.plinthH + 0.055 * S, sn * 0.12 * S],
            [cs * 0.21 * S, L.plinthH * 0.52, sn * 0.21 * S],
            [cs * 0.26 * S, L.plinthH * 0.20, sn * 0.26 * S]
        ];
        const rootMesh = makeMesh(`alien_root_${ri + 1}`, makeTaperedTube(rootPts, [0.036 * S, 0.028 * S, 0.020 * S, 0.012 * S], lodSeg(10, 8), lodSeg(8, 6)), matStem);
        animGroup.add(rootMesh);
    }

    const nodeRingGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rStemMid * 1.18, -0.022 * S],
        [L.rStemMid * 1.52, 0],
        [L.rStemMid * 1.18, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(14, 10));
    const nodeSpots = [
        [0.005 * S, L.plinthH + L.stemH * 0.36, 0.002 * S, 0.08],
        [0.026 * S, L.plinthH + L.stemH * 0.68, 0.034 * S, 0.14]
    ];
    for (const [ni, ns] of nodeSpots.entries()) {
        const ring = makeMesh(`stem_node_collar_${ni + 1}`, nodeRingGeo, matRim);
        ring.position.set(ns[0], ns[1], ns[2]);
        ring.rotation.x = ns[3];
        animGroup.add(ring);
    }
    nodeRingGeo.dispose();

    // 3. Broad Scalloped Basal Leaves (3 asymmetric leaves)
    const leafProfile = [
        [-1.0, 0.08], [-0.55, 0.32], [0.0, 0.16], [0.55, 0.32], [1.0, 0.08],
        [0.65, -0.18], [0.0, -0.24], [-0.65, -0.18]
    ];
    const leafPath = [
        [0, 0, -0.02 * S],
        [0, 0.055 * S, 0.10 * S],
        [0, 0.072 * S, 0.22 * S],
        [0, 0.018 * S, 0.32 * S]
    ];
    const leafGeo = makeLoftSurface(leafPath, [
        { t: 0.0, profile: leafProfile, scaleX: 0.032 * S, scaleY: 0.022 * S },
        { t: 0.35, profile: leafProfile, scaleX: 0.088 * S, scaleY: 0.032 * S },
        { t: 0.72, profile: leafProfile, scaleX: 0.072 * S, scaleY: 0.024 * S },
        { t: 1.0, profile: leafProfile, scaleX: 0.012 * S, scaleY: 0.010 * S }
    ], { tubularSeg: lodSeg(12, 8), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });

    const leafVeinGeo = makeTaperedTube([
        [0, 0.012 * S, 0.01 * S],
        [0, 0.068 * S, 0.11 * S],
        [0, 0.084 * S, 0.21 * S],
        [0, 0.032 * S, 0.29 * S]
    ], [0.012 * S, 0.010 * S, 0.007 * S, 0.004 * S], lodSeg(10, 6), 6);

    const leafConfigs = [
        { ang: 0.45, y: L.plinthH + 0.07 * S, sc: 1.05, tilt: 0.05 },
        { ang: 2.52, y: L.plinthH + 0.085 * S, sc: 0.96, tilt: -0.04 },
        { ang: 4.58, y: L.plinthH + 0.065 * S, sc: 0.90, tilt: 0.06 }
    ];
    for (const [li, lc] of leafConfigs.entries()) {
        const lg = makeGroup(`basal_leaf_group_${li + 1}`);
        lg.position.set(0, lc.y, 0);
        lg.rotation.set(lc.tilt, lc.ang, (rand() - 0.5) * 0.08);
        lg.scale.setScalar(lc.sc);
        const lm = makeMesh(`basal_leaf_${li + 1}`, leafGeo, matLeaf);
        const lv = makeMesh(`basal_leaf_vein_${li + 1}`, leafVeinGeo, matRim);
        lg.add(lm, lv);
        animGroup.add(lg);
    }
    leafGeo.dispose();
    leafVeinGeo.dispose();

    // 4. Bloom Head Assembly (Calyx Cup, Sepals, Layered Petals, Bioluminescent Core & Stamens)
    const bloomGroup = makeGroup('flower_bloom_head');
    bloomGroup.position.set(L.bloomX, L.bloomY, L.bloomZ);
    bloomGroup.rotation.set(0.28, 0.08, -0.04);
    animGroup.add(bloomGroup);

    const calyxGeo = makeLatheProfile([
        [0, -0.035 * S],
        [L.rStemTop * 0.98, -0.025 * S],
        [L.rCalyx * 0.86, 0.025 * S],
        [L.rCalyx * 1.04, L.calyxH * 0.62],
        [L.rCalyx * 0.92, L.calyxH],
        [0, L.calyxH * 0.96]
    ], lodSeg(16, 12));
    const calyxMesh = markNamedPart(makeMesh('flower_calyx_cup', calyxGeo, matLeaf));
    bloomGroup.add(calyxMesh);

    const calyxCollarGeo = makeLatheProfile([
        [0, L.calyxH * 0.52],
        [L.rCalyx * 1.02, L.calyxH * 0.55],
        [L.rCalyx * 1.14, L.calyxH * 0.72],
        [L.rCalyx * 1.02, L.calyxH * 0.88],
        [0, L.calyxH * 0.86]
    ], lodSeg(16, 12));
    const calyxCollar = makeMesh('flower_calyx_rim', calyxCollarGeo, matRim);
    bloomGroup.add(calyxCollar);

    // Sculpted cupped outer petal loft geometry (along +Z outward, +Y upward)
    const petalCross = [
        [-1.0, 0.24], [-0.55, 0.04], [0.0, -0.14], [0.55, 0.04], [1.0, 0.24],
        [0.65, -0.32], [0.0, -0.44], [-0.65, -0.32]
    ];
    const outerPetalGeo = makeLoftSurface([
        [0, 0, -0.015 * S],
        [0, 0.055 * S, L.petalLen * 0.34],
        [0, 0.088 * S, L.petalLen * 0.72],
        [0, 0.038 * S, L.petalLen]
    ], [
        { t: 0.0, profile: petalCross, scaleX: L.petalW * 0.38, scaleY: 0.024 * S },
        { t: 0.38, profile: petalCross, scaleX: L.petalW * 0.88, scaleY: 0.036 * S },
        { t: 0.74, profile: petalCross, scaleX: L.petalW * 0.74, scaleY: 0.028 * S },
        { t: 1.0, profile: petalCross, scaleX: L.petalW * 0.16, scaleY: 0.014 * S }
    ], { tubularSeg: lodSeg(12, 8), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });

    const outerVeinGeo = makeTaperedTube([
        [0, 0.014 * S, 0.01 * S],
        [0, 0.068 * S, L.petalLen * 0.34],
        [0, 0.102 * S, L.petalLen * 0.70],
        [0, 0.058 * S, L.petalLen * 0.90]
    ], [0.011 * S, 0.009 * S, 0.007 * S, 0.004 * S], lodSeg(10, 6), 6);

    const innerPetalGeo = makeLoftSurface([
        [0, 0, -0.012 * S],
        [0, 0.085 * S, L.innerPetalLen * 0.38],
        [0, 0.135 * S, L.innerPetalLen * 0.76],
        [0, 0.125 * S, L.innerPetalLen]
    ], [
        { t: 0.0, profile: petalCross, scaleX: L.innerPetalW * 0.36, scaleY: 0.020 * S },
        { t: 0.42, profile: petalCross, scaleX: L.innerPetalW * 0.82, scaleY: 0.028 * S },
        { t: 0.78, profile: petalCross, scaleX: L.innerPetalW * 0.64, scaleY: 0.022 * S },
        { t: 1.0, profile: petalCross, scaleX: L.innerPetalW * 0.14, scaleY: 0.012 * S }
    ], { tubularSeg: lodSeg(10, 8), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });

    const sepalGeo = makeTaperedTube([
        [0, -0.01 * S, 0],
        [0, -0.015 * S, 0.08 * S],
        [0, -0.045 * S, 0.15 * S],
        [0, -0.092 * S, 0.19 * S]
    ], [0.028 * S, 0.022 * S, 0.014 * S, 0.006 * S], lodSeg(8, 6), 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });

    const stamenGeo = makeTaperedTube([
        [0, 0, 0],
        [0, 0.075 * S, 0.045 * S],
        [0, 0.145 * S, 0.095 * S],
        [0, 0.175 * S, 0.125 * S]
    ], [0.010 * S, 0.008 * S, 0.006 * S, 0.005 * S], lodSeg(8, 6), 6);
    const antherGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.25 });

    for (let i = 0; i < L.petalCount; i++) {
        const angOuter = (i / L.petalCount) * Math.PI * 2;
        const angInner = angOuter + Math.PI / L.petalCount;

        // Outer petal + bioluminescent vein
        const opGroup = makeGroup(`petal_outer_group_${i + 1}`);
        opGroup.position.set(Math.sin(angOuter) * L.rCalyx * 0.72, L.calyxH * 0.74, Math.cos(angOuter) * L.rCalyx * 0.72);
        opGroup.rotation.set((rand() - 0.5) * 0.05, angOuter, (rand() - 0.5) * 0.04);
        const opMesh = makeMesh(`petal_outer_${i + 1}`, outerPetalGeo, matPetalOuter);
        const ovMesh = makeMesh(`petal_vein_${i + 1}`, outerVeinGeo, matGlow, false);
        opGroup.add(opMesh, ovMesh);
        bloomGroup.add(opGroup);

        // Staggered inner petal
        const ipGroup = makeGroup(`petal_inner_group_${i + 1}`);
        ipGroup.position.set(Math.sin(angInner) * L.rCalyx * 0.54, L.calyxH * 0.90, Math.cos(angInner) * L.rCalyx * 0.54);
        ipGroup.rotation.set((rand() - 0.5) * 0.05, angInner, (rand() - 0.5) * 0.04);
        const ipMesh = makeMesh(`petal_inner_${i + 1}`, innerPetalGeo, matPetalInner);
        ipGroup.add(ipMesh);
        bloomGroup.add(ipGroup);

        // Underside calyx sepal bract (back-3/4 silhouette detail)
        const sep = makeMesh(`calyx_sepal_${i + 1}`, sepalGeo, matLeaf);
        sep.position.set(Math.sin(angInner) * L.rCalyx * 0.68, L.calyxH * 0.42, Math.cos(angInner) * L.rCalyx * 0.68);
        sep.rotation.y = angInner;
        bloomGroup.add(sep);

        // Arching stamen + glowing anther tip
        const stGroup = makeGroup(`stamen_group_${i + 1}`);
        stGroup.position.set(Math.sin(angOuter) * L.rCore * 0.76, L.calyxH * 0.86, Math.cos(angOuter) * L.rCore * 0.76);
        stGroup.rotation.y = angOuter;
        const stMesh = makeMesh(`stamen_filament_${i + 1}`, stamenGeo, matRim);
        const anMesh = makeMesh(`stamen_anther_${i + 1}`, antherGeo, matGlow, false);
        anMesh.position.set(0, 0.175 * S, 0.125 * S);
        stGroup.add(stMesh, anMesh);
        bloomGroup.add(stGroup);
    }
    outerPetalGeo.dispose();
    outerVeinGeo.dispose();
    innerPetalGeo.dispose();
    sepalGeo.dispose();
    stamenGeo.dispose();
    antherGeo.dispose();

    // 5. Energy Core Pivot (Zeroed Rest Pose) with Faceted Pistil Crystal & Glossy Nectar Dome
    const corePivot = mountPivotAtLocal('core_pivot', bloomGroup, [0, L.calyxH * 0.88, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    });

    const coreLathe = makeLatheProfile([
        [0, -0.015 * S],
        [L.rCore * 0.75, 0.01 * S],
        [L.rCore * 0.98, 0.062 * S],
        [L.rCore * 0.68, 0.125 * S],
        [0, 0.158 * S]
    ], 8);
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(coreLathe));
    const coreCrystal = markNamedPart(makeMesh('nectar_pistil_core', coreCrystalGeo, matGlow, false));
    corePivot.add(coreCrystal);

    const dewDomeGeo = makeLatheProfile([
        [0, 0.002 * S],
        [L.rCore * 1.18, 0.018 * S],
        [L.rCore * 1.24, 0.072 * S],
        [L.rCore * 0.92, 0.145 * S],
        [0, 0.178 * S]
    ], lodSeg(14, 10));
    const dewDome = makeMesh('nectar_dew_dome', dewDomeGeo, matDew, false);
    corePivot.add(dewDome);

    // 6. Hero Asymmetric Accent: Secondary Side Bud & Bioluminescent Spore Tendrils (Structure Toggle)
    if (L.hasSporeTendrils) {
        const budStemPts = [
            [0.012 * S, L.plinthH + L.stemH * 0.42, 0.010 * S],
            [-0.105 * S, L.plinthH + L.stemH * 0.56, 0.062 * S],
            [-0.175 * S, L.plinthH + L.stemH * 0.70, 0.105 * S]
        ];
        const budStem = markNamedPart(makeMesh('side_bud_stem', makeTaperedTube(budStemPts, [0.028 * S, 0.022 * S, 0.024 * S], lodSeg(10, 8), 8), matStem));
        animGroup.add(budStem);

        const budGroup = makeGroup('side_bud_head');
        budGroup.position.set(-0.175 * S, L.plinthH + L.stemH * 0.70, 0.105 * S);
        budGroup.rotation.set(0.35, -0.45, 0.42);
        animGroup.add(budGroup);

        const budGeo = makeLatheProfile([
            [0, -0.02 * S],
            [0.042 * S, 0.01 * S],
            [0.068 * S, 0.062 * S],
            [0.048 * S, 0.125 * S],
            [0, 0.165 * S]
        ], lodSeg(12, 8));
        const budMesh = markNamedPart(makeMesh('side_bud_bulb', budGeo, matPetalOuter));
        budGroup.add(budMesh);

        const budTip = makeMesh('side_bud_glow_tip', makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.08 }), matGlow, false);
        budTip.position.set(0, 0.152 * S, 0);
        budGroup.add(budTip);

        const tendrilSpecs = [
            {
                pts: [
                    [L.rCalyx * 0.65, L.calyxH * 0.55, -L.rCalyx * 0.35],
                    [0.19 * S, 0.24 * S, -0.08 * S],
                    [0.24 * S, 0.36 * S, 0.04 * S],
                    [0.18 * S, 0.42 * S, 0.11 * S]
                ],
                rOrb: 0.032 * S
            },
            {
                pts: [
                    [-L.rCalyx * 0.62, L.calyxH * 0.52, -L.rCalyx * 0.42],
                    [-0.18 * S, 0.21 * S, -0.14 * S],
                    [-0.22 * S, 0.31 * S, -0.06 * S],
                    [-0.16 * S, 0.35 * S, 0.02 * S]
                ],
                rOrb: 0.026 * S
            }
        ];
        for (const [ti, ts] of tendrilSpecs.entries()) {
            const tendrilMesh = makeMesh(`spore_tendril_${ti + 1}`, makeTaperedTube(ts.pts, [0.014 * S, 0.010 * S, 0.008 * S, 0.006 * S], lodSeg(12, 8), 6), matRim);
            bloomGroup.add(tendrilMesh);
            const tipPt = ts.pts[ts.pts.length - 1];
            const orbMesh = makeMesh(`spore_lantern_${ti + 1}`, makeSmoothBlob(ts.rOrb, { wSeg: 10, hSeg: 8, amp: 0.10 }), matGlow, false);
            orbMesh.position.set(tipPt[0], tipPt[1], tipPt[2]);
            bloomGroup.add(orbMesh);
        }
    }

    // 7. Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.rPlinth * 0.95], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_emitter', corePivot, [0, L.rCore * 2.4, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_alien_flower_main', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(plinthMesh, { name: 'col_alien_flower_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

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