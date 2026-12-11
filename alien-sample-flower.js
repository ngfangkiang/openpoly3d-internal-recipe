// Asset: alien_sample_flower | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Glowing Alien Sample Flower — vinyl_chibi bioluminescent exoplanet flora specimen with basalt plinth, layered lofted petals, pulsing pollen core, and xenobiology field tag.
// Rig: static_diorama (core_pivot energy core) | Align: bottom-only | PBR: 5-tier matte-basalt to glossy-dew ladder.

export const meta = {
    id: 'alien_sample_flower',
    name: 'Glowing Alien Sample Flower',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'collectible_specimen', 'night_glow'],
    sceneTags: ['alien', 'exoplanet', 'flower', 'flora', 'bioluminescent', 'sample', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_cyan', options: ['biolum_cyan', 'nebula_magenta', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 1.02, step: 0.04 },
        petalCount: { type: 'integer', group: 'structure', default: 6, min: 5, max: 8, step: 1 },
        hasSampleCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Biolum Cyan Specimen',
            values: { colorway: 'biolum_cyan', accentColor: '', stemHeight: 0.78, petalCount: 6, hasSampleCluster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sprout',
            values: { colorway: 'biolum_cyan', accentColor: '', stemHeight: 0.58, petalCount: 5, hasSampleCluster: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Nebula Bloom',
            values: { colorway: 'nebula_magenta', accentColor: '', stemHeight: 1.02, petalCount: 8, hasSampleCluster: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Bioluminescence',
            values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', stemHeight: 0.82, petalCount: 6, hasSampleCluster: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Solar Amber Crown',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', stemHeight: 0.90, petalCount: 7, hasSampleCluster: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['exoplanet_spore_mushroom', 'alien_crystal_cluster', 'xenobiology_sample_pod', 'bioluminescent_moss_rock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeSubdividedSheet,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_cyan', 'nebula_magenta', 'solar_amber'], 'biolum_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.58, 1.02, 0.78);
    const petalCount = clampInt(options.petalCount, 5, 8, 6);
    const hasSampleCluster = options.hasSampleCluster !== undefined ? Boolean(options.hasSampleCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, petalCount, hasSampleCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        biolum_cyan: {
            rock: '#3A3E4E',
            moss: '#286E68',
            stem: '#3B5C78',
            calyx: '#2B3B5E',
            petalOuter: '#4968B8',
            petalInner: '#70B8E8',
            crystal: '#3EE2F5',
            glow: '#00E5FF'
        },
        nebula_magenta: {
            rock: '#3D384B',
            moss: '#3A5F6B',
            stem: '#524472',
            calyx: '#3A2854',
            petalOuter: '#8B3E9E',
            petalInner: '#D67CE8',
            crystal: '#FF5AA5',
            glow: '#FF3B6B'
        },
        solar_amber: {
            rock: '#443E3B',
            moss: '#466B4A',
            stem: '#4E6650',
            calyx: '#3B4A38',
            petalOuter: '#B85D38',
            petalInner: '#F0B65E',
            crystal: '#FFB84D',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        petalCount,
        hasSampleCluster,
        rPlinth: 0.42 * S,
        plinthH: 0.14 * S,
        moundTopY: 0.17 * S,
        stemH: stemHeight * S,
        rStemBase: 0.068 * S,
        rStemMid: 0.044 * S,
        rStemTop: 0.052 * S,
        headX: 0.025 * S,
        headY: 0.15 * S + stemHeight * S,
        headZ: 0.11 * S,
        headTiltX: 0.34,
        headTiltZ: -0.06,
        calyxH: 0.13 * S,
        rCalyxTop: 0.125 * S,
        petalLen: 0.31 * S,
        petalW: 0.135 * S,
        innerPetalLen: 0.20 * S,
        innerPetalW: 0.088 * S,
        rCore: 0.072 * S,
        rDew: 0.094 * S
    });

    const matRock = makeMat('mat_alien_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.90,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matMoss = makeMat('mat_alien_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matStem = makeMat('mat_alien_stem', 'organic_skin', {
        color: pal.stem,
        roughness: 0.56,
        metalness: 0.03,
        microKind: 'hide_wrinkle',
        aoMode: 'warm'
    });
    const matCalyx = makeMat('mat_alien_calyx', 'secondary_trim', {
        color: pal.calyx,
        roughness: 0.48,
        metalness: 0.05
    });
    const matPetalOuter = makeMat('mat_petal_outer', 'primary_surface', {
        color: pal.petalOuter,
        roughness: 0.40,
        metalness: 0.05,
        aoMode: 'warm'
    });
    const matPetalInner = makeMat('mat_petal_inner', 'secondary_trim', {
        color: pal.petalInner,
        roughness: 0.32,
        metalness: 0.08,
        aoMode: 'warm'
    });
    const matCrystal = makeMat('mat_alien_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.14,
        metalness: 0.20,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.42 : 0.10,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.42,
        nightUseAccent: true
    });
    const matDewGlass = makeMat('mat_dew_halo', 'glass_clear', {
        color: '#D8F8FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.30,
        depthWrite: false,
        side: THREE.FrontSide,
        renderOrder: 6
    });
    const matMetalTag = makeMat('mat_sample_metal', 'metal_hardware', {
        color: '#A8B6C4',
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.86
    });
    const matCoreGlow = makeMat('mat_biolum_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_rock) matByName.mat_alien_rock.color.set(p.rock);
        if (matByName.mat_alien_moss) matByName.mat_alien_moss.color.set(p.moss);
        if (matByName.mat_alien_stem) matByName.mat_alien_stem.color.set(p.stem);
        if (matByName.mat_alien_calyx) matByName.mat_alien_calyx.color.set(p.calyx);
        if (matByName.mat_petal_outer) matByName.mat_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_petal_inner) matByName.mat_petal_inner.color.set(p.petalInner);
        if (matByName.mat_alien_crystal) {
            matByName.mat_alien_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_alien_crystal, g, 0.10);
            setNightEmissive(matByName.mat_alien_crystal, g, 0.42);
        }
        if (matByName.mat_biolum_core) {
            matByName.mat_biolum_core.color.set(g);
            setDayEmissive(matByName.mat_biolum_core, g, 0.38);
            setNightEmissive(matByName.mat_biolum_core, g, 1.55);
        }
    });

    // 1. Stepped Alien Basalt Plinth & Porous Exoplanet Mound
    const plinthRimGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, 0.022 * S],
        [L.rPlinth * 0.98, 0.052 * S],
        [L.rPlinth * 0.86, 0.078 * S],
        [0, 0.078 * S]
    ], 24, null, 38);
    const plinthRim = markNamedPart(makeMesh('plinth_basalt_rim', plinthRimGeo, matRock));
    animGroup.add(plinthRim);

    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.09 * S, 0], r: [0.33 * S, 0.11 * S, 0.32 * S] },
        { op: 'add', pos: [-0.14 * S, 0.11 * S, -0.10 * S], r: [0.16 * S, 0.10 * S, 0.15 * S] },
        { op: 'add', pos: [0.15 * S, 0.095 * S, 0.09 * S], r: [0.15 * S, 0.085 * S, 0.15 * S] },
        { op: 'add', pos: [0.02 * S, 0.14 * S, -0.03 * S], r: [0.14 * S, 0.08 * S, 0.14 * S] },
        { op: 'sub', pos: [0.16 * S, 0.15 * S, -0.14 * S], r: 0.065 * S },
        { op: 'sub', pos: [-0.18 * S, 0.14 * S, 0.12 * S], r: 0.055 * S }
    ], { resolution: 18, blend: 0.05 * S, noiseAmp: 0.014 * S, noiseFreq: 5.5, creaseAO: 0.35, seed: 17 });
    const basaltMound = markNamedPart(makeMesh('exoplanet_basalt_mound', moundGeo, matRock));
    basaltMound.position.set(0, 0.025 * S, 0);
    animGroup.add(basaltMound);

    const mossSpecs = [
        [0.14 * S, 0.12 * S, 0.12 * S, 0.11 * S, 1.25, 0.55, 1.05],
        [-0.15 * S, 0.13 * S, -0.06 * S, 0.10 * S, 1.15, 0.58, 1.20],
        [0.04 * S, 0.14 * S, -0.17 * S, 0.095 * S, 1.20, 0.52, 0.95]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, mr, sx, sy, sz] = mossSpecs[i];
        const mossGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 7 });
        const moss = makeMesh(`alien_moss_cushion_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(moss);
    }

    // 2. Flared Buttress Roots & Curving Hero Alien Stem
    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + 0.38;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rootPts = [
            [ca * 0.03 * S, 0.22 * S, sa * 0.03 * S],
            [ca * 0.11 * S, 0.16 * S, sa * 0.11 * S],
            [ca * 0.20 * S, 0.10 * S, sa * 0.20 * S],
            [ca * 0.26 * S, 0.045 * S, sa * 0.26 * S]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.036 * S, 0.028 * S, 0.020 * S, 0.010 * S], 10, 8);
        const rootMesh = makeMesh(`buttress_root_${r + 1}`, rootGeo, matStem);
        animGroup.add(rootMesh);
    }

    const stemPts = [
        [0, 0.12 * S, 0],
        [-0.035 * S, 0.14 * S + L.stemH * 0.30, -0.025 * S],
        [0.015 * S, 0.14 * S + L.stemH * 0.66, 0.035 * S],
        [L.headX, L.headY - 0.02 * S, L.headZ]
    ];
    const stemRadii = [L.rStemBase, L.rStemMid * 1.08, L.rStemMid * 0.92, L.rStemTop];
    const stemGeo = makeTaperedTube(stemPts, stemRadii, 16, 12);
    const stemMesh = markNamedPart(makeMesh('flower_main_stem', stemGeo, matStem));
    animGroup.add(stemMesh);

    const vinePts = [];
    const vineSamples = 18;
    for (let i = 0; i <= vineSamples; i++) {
        const t = i / vineSamples;
        const mt = 1 - t;
        const bx = mt * mt * mt * stemPts[0][0] + 3 * mt * mt * t * stemPts[1][0] + 3 * mt * t * t * stemPts[2][0] + t * t * t * stemPts[3][0];
        const by = mt * mt * mt * stemPts[0][1] + 3 * mt * mt * t * stemPts[1][1] + 3 * mt * t * t * stemPts[2][1] + t * t * t * stemPts[3][1];
        const bz = mt * mt * mt * stemPts[0][2] + 3 * mt * mt * t * stemPts[1][2] + 3 * mt * t * t * stemPts[2][2] + t * t * t * stemPts[3][2];
        const rLocal = L.rStemBase * (1 - t) + L.rStemTop * t;
        const spiralAng = t * Math.PI * 3.2 + 0.5;
        const rAttach = rLocal + 0.004 * S;
        vinePts.push([bx + Math.cos(spiralAng) * rAttach, by, bz + Math.sin(spiralAng) * rAttach]);
    }
    const vineGeo = makeTaperedTube(vinePts, [0.012 * S, 0.010 * S, 0.008 * S, 0.006 * S], 20, 6);
    const vineMesh = makeMesh('stem_biolum_tendril', vineGeo, matCoreGlow, false);
    animGroup.add(vineMesh);

    // 3. Staggered Basal Alien Leaves with Petiole Bridges
    const leafSpecs = [
        { yFrac: 0.24, ang: 0.55, pitch: 0.92, len: 0.26 * S, wid: 0.14 * S },
        { yFrac: 0.42, ang: 2.65, pitch: 0.84, len: 0.23 * S, wid: 0.125 * S },
        { yFrac: 0.56, ang: 4.55, pitch: 0.78, len: 0.20 * S, wid: 0.11 * S }
    ];
    for (let li = 0; li < leafSpecs.length; li++) {
        const ls = leafSpecs[li];
        const t = ls.yFrac;
        const mt = 1 - t;
        const sx = mt * mt * mt * stemPts[0][0] + 3 * mt * mt * t * stemPts[1][0] + 3 * mt * t * t * stemPts[2][0] + t * t * t * stemPts[3][0];
        const sy = mt * mt * mt * stemPts[0][1] + 3 * mt * mt * t * stemPts[1][1] + 3 * mt * t * t * stemPts[2][1] + t * t * t * stemPts[3][1];
        const sz = mt * mt * mt * stemPts[0][2] + 3 * mt * mt * t * stemPts[1][2] + 3 * mt * t * t * stemPts[2][2] + t * t * t * stemPts[3][2];
        const dirX = Math.sin(ls.ang), dirZ = Math.cos(ls.ang);
        const leafStart = [sx + dirX * 0.025 * S, sy, sz + dirZ * 0.025 * S];
        const leafAnchor = [sx + dirX * 0.075 * S, sy + 0.025 * S, sz + dirZ * 0.075 * S];
        makeStrutBetween(`basal_leaf_petiole_${li + 1}`, leafStart, leafAnchor, [0.015 * S, 0.011 * S], matStem, { parent: animGroup, embed: 0.014 * S });

        const leafGeo = makeSubdividedSheet(ls.wid, ls.len, 0.014 * S, {
            segX: 6,
            segY: 8,
            topWidthRatio: 0.24,
            bottomWidthRatio: 0.38,
            curveZ: 0.055 * S,
            wrapCurvX: 1.4,
            pleatAmp: 0.008 * S,
            pleatCount: 2,
            centered: false
        });
        const leafMesh = makeMesh(`basal_alien_leaf_${li + 1}`, leafGeo, matMoss);
        leafMesh.position.set(leafAnchor[0], leafAnchor[1], leafAnchor[2]);
        leafMesh.rotation.order = 'YXZ';
        leafMesh.rotation.set(ls.pitch, ls.ang, (rand() - 0.5) * 0.14);
        animGroup.add(leafMesh);
    }

    // 4. Blossom Assembly (Calyx, Sepals, Layered Lofted Petals, Glowing Midribs)
    const blossomGroup = new THREE.Group();
    blossomGroup.name = 'blossom_crown_group';
    blossomGroup.position.set(L.headX, L.headY, L.headZ);
    blossomGroup.rotation.order = 'YXZ';
    blossomGroup.rotation.set(L.headTiltX, 0, L.headTiltZ);
    animGroup.add(blossomGroup);

    const calyxGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rStemTop * 0.96, -0.03 * S],
        [L.rCalyxTop * 0.72, 0.025 * S],
        [L.rCalyxTop, 0.075 * S],
        [L.rCalyxTop * 0.86, 0.095 * S],
        [0, 0.055 * S]
    ], 18, null, 36);
    const calyxMesh = markNamedPart(makeMesh('flower_calyx_cup', calyxGeo, matCalyx));
    blossomGroup.add(calyxMesh);

    const sepalCount = 5;
    for (let si = 0; si < sepalCount; si++) {
        const ang = (si / sepalCount) * Math.PI * 2 + 0.22;
        const sa = Math.sin(ang), ca = Math.cos(ang);
        const sepPts = [
            [sa * L.rCalyxTop * 0.70, 0.045 * S, ca * L.rCalyxTop * 0.70],
            [sa * L.rCalyxTop * 1.18, 0.055 * S, ca * L.rCalyxTop * 1.18],
            [sa * L.rCalyxTop * 1.48, 0.015 * S, ca * L.rCalyxTop * 1.48]
        ];
        const sepGeo = makeTaperedTube(sepPts, [0.024 * S, 0.016 * S, 0.005 * S], 8, 6, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 1, 0] });
        blossomGroup.add(makeMesh(`calyx_sepal_${si + 1}`, sepGeo, matCalyx));
    }

    const outerPetalGeo = makeLoftSurface([
        [0, 0, 0],
        [0, 0.065 * S, L.petalLen * 0.34],
        [0, 0.115 * S, L.petalLen * 0.72],
        [0, 0.092 * S, L.petalLen]
    ], [
        { t: 0.0, profile: 'circle', scaleX: L.petalW * 0.34, scaleY: 0.016 * S },
        { t: 0.35, profile: 'circle', scaleX: L.petalW * 0.62, scaleY: 0.015 * S },
        { t: 0.72, profile: 'circle', scaleX: L.petalW * 0.50, scaleY: 0.012 * S },
        { t: 1.0, profile: 'circle', scaleX: L.petalW * 0.10, scaleY: 0.006 * S }
    ], { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });

    const midribGeo = makeTaperedTube([
        [0, 0.012 * S, 0.015 * S],
        [0, 0.075 * S, L.petalLen * 0.34],
        [0, 0.123 * S, L.petalLen * 0.70],
        [0, 0.100 * S, L.petalLen * 0.90]
    ], [0.009 * S, 0.008 * S, 0.006 * S, 0.003 * S], 10, 6);

    const innerPetalGeo = makeLoftSurface([
        [0, 0, 0],
        [0, 0.075 * S, L.innerPetalLen * 0.36],
        [0, 0.135 * S, L.innerPetalLen * 0.74],
        [0, 0.160 * S, L.innerPetalLen]
    ], [
        { t: 0.0, profile: 'circle', scaleX: L.innerPetalW * 0.32, scaleY: 0.013 * S },
        { t: 0.40, profile: 'circle', scaleX: L.innerPetalW * 0.58, scaleY: 0.012 * S },
        { t: 0.78, profile: 'circle', scaleX: L.innerPetalW * 0.44, scaleY: 0.009 * S },
        { t: 1.0, profile: 'circle', scaleX: L.innerPetalW * 0.09, scaleY: 0.005 * S }
    ], { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });

    for (let pi = 0; pi < L.petalCount; pi++) {
        const ang = (pi / L.petalCount) * Math.PI * 2;
        const pHolder = new THREE.Group();
        pHolder.rotation.y = ang;
        pHolder.position.set(0, 0.062 * S, 0);

        const outerPetal = makeMesh(`outer_petal_${pi + 1}`, outerPetalGeo, matPetalOuter);
        outerPetal.position.set(0, 0, L.rCalyxTop * 0.58);
        pHolder.add(outerPetal);

        const midrib = makeMesh(`petal_glow_vein_${pi + 1}`, midribGeo, matCoreGlow, false);
        midrib.position.set(0, 0, L.rCalyxTop * 0.58);
        pHolder.add(midrib);
        blossomGroup.add(pHolder);

        const innerHolder = new THREE.Group();
        innerHolder.rotation.y = ang + Math.PI / L.petalCount;
        innerHolder.position.set(0, 0.078 * S, 0);
        const innerPetal = makeMesh(`inner_petal_${pi + 1}`, innerPetalGeo, matPetalInner);
        innerPetal.position.set(0, 0, L.rCalyxTop * 0.34);
        innerHolder.add(innerPetal);
        blossomGroup.add(innerHolder);
    }
    outerPetalGeo.dispose();
    midribGeo.dispose();
    innerPetalGeo.dispose();

    // 5. Bioluminescent Energy Core Pivot & Glowing Stamens
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', blossomGroup, [0, 0.115 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.65 }
    }));

    const coreOrbGeo = makeSmoothBlob(L.rCore, { wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 9 });
    const coreOrb = markNamedPart(makeMesh('biolum_pollen_core', coreOrbGeo, matCoreGlow, false));
    corePivot.add(coreOrb);

    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 14, hSeg: 10, amp: 0.04, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 11 });
    const dewHalo = makeMesh('core_dew_membrane', dewGeo, matDewGlass, false);
    corePivot.add(dewHalo);

    const antherGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 23 });
    for (let ti = 0; ti < L.petalCount; ti++) {
        const ang = (ti / L.petalCount) * Math.PI * 2 + 0.18;
        const sa = Math.sin(ang), ca = Math.cos(ang);
        const stPts = [
            [sa * 0.028 * S, -0.025 * S, ca * 0.028 * S],
            [sa * 0.072 * S, 0.055 * S, ca * 0.072 * S],
            [sa * 0.115 * S, 0.115 * S, ca * 0.115 * S]
        ];
        const stGeo = makeTaperedTube(stPts, [0.008 * S, 0.006 * S, 0.004 * S], 8, 6);
        corePivot.add(makeMesh(`flower_stamen_${ti + 1}`, stGeo, matPetalInner));

        const anther = makeMesh(`stamen_anther_${ti + 1}`, antherGeo, matCoreGlow, false);
        anther.position.set(stPts[2][0], stPts[2][1], stPts[2][2]);
        corePivot.add(anther);
    }
    antherGeo.dispose();

    // 6. Hero Asymmetric Sample Cluster (Baby Bud, Chiseled Alien Crystals & Xenobiology Tag)
    if (L.hasSampleCluster) {
        const budPts = [
            [0.14 * S, 0.10 * S, 0.11 * S],
            [0.21 * S, 0.24 * S, 0.15 * S],
            [0.24 * S, 0.36 * S, 0.18 * S]
        ];
        const budStem = makeMesh('baby_bud_stem', makeTaperedTube(budPts, [0.022 * S, 0.016 * S, 0.018 * S], 10, 8), matStem);
        animGroup.add(budStem);

        const budGeo = makeLatheProfile([
            [0, 0],
            [0.048 * S, 0.03 * S],
            [0.056 * S, 0.075 * S],
            [0.030 * S, 0.125 * S],
            [0, 0.145 * S]
        ], 12, null, 34);
        const budMesh = markNamedPart(makeMesh('secondary_alien_bud', budGeo, matPetalOuter));
        budMesh.position.set(0.24 * S, 0.35 * S, 0.18 * S);
        budMesh.rotation.set(0.26, 0.4, -0.22);
        animGroup.add(budMesh);

        const budTip = makeMesh('secondary_bud_glow_tip', makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.3 }), matCoreGlow, false);
        budTip.position.set(0.265 * S, 0.47 * S, 0.205 * S);
        animGroup.add(budTip);

        const crystalSpecs = [
            { pos: [-0.21 * S, 0.09 * S, -0.13 * S], r: 0.042 * S, h: 0.24 * S, rot: [-0.22, 0.5, 0.28] },
            { pos: [-0.14 * S, 0.10 * S, -0.21 * S], r: 0.032 * S, h: 0.17 * S, rot: [-0.34, 1.4, 0.12] },
            { pos: [-0.25 * S, 0.08 * S, -0.05 * S], r: 0.028 * S, h: 0.14 * S, rot: [0.14, 2.2, 0.36] }
        ];
        for (let ci = 0; ci < crystalSpecs.length; ci++) {
            const cs = crystalSpecs[ci];
            const rawCrys = makeLatheProfile([
                [0, 0],
                [cs.r, 0.015 * S],
                [cs.r * 0.86, cs.h * 0.72],
                [0, cs.h]
            ], 6, null, 18);
            const crysGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrys));
            const crysMesh = makeMesh(`alien_crystal_shard_${ci + 1}`, crysGeo, matCrystal);
            crysMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
            crysMesh.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
            animGroup.add(crysMesh);
        }

        const tagX = -0.22 * S, tagZ = 0.20 * S;
        makeStrutBetween('sample_tag_stake', [tagX, 0.04 * S, tagZ], [tagX, 0.22 * S, tagZ], 0.012 * S, matMetalTag, { parent: animGroup, embed: 0.015 * S });
        const tagPlate = markNamedPart(makeMesh('xenobiology_sample_tag', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.018 * S, 0.012 * S, 2, 2.5)), matMetalTag));
        tagPlate.position.set(tagX, 0.23 * S, tagZ);
        tagPlate.rotation.set(-0.22, -0.45, 0);
        animGroup.add(tagPlate);

        const tagDecalMat = makeCanvasDecal('mat_sample_tag_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1B2432';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(36, 44, w - 72, 20);
            ctx2d.fillStyle = '#F2FAFF';
            ctx2d.font = 'bold 88px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BIO-07', w * 0.5, h * 0.54, w - 80);
            ctx2d.fillStyle = '#9AD8F0';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('XENO FLORA', w * 0.5, h * 0.80, w - 80);
        }, {
            width: 512,
            height: 340,
            roughness: 0.34,
            metalness: 0.12,
            transparent: false,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 0.55,
            nightUseAccent: true
        });
        mountSurfaceDecal('sample_tag_label', tagPlate, tagDecalMat, [0.115 * S, 0.074 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }

    // 7. Sockets & Colliders
    addSocket('pickup_center', animGroup, [L.headX, L.headY + 0.08 * S, L.headZ], [0, 0, 0], {
        provides: 'pickup',
        accepts: ['vfx_status']
    });
    addSocket('vfx_spore_emit', corePivot, [0, 0.10 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
    });

    addAutoCollider([plinthRim, basaltMound], { name: 'col_flower_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([stemMesh, blossomGroup], { name: 'col_flower_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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