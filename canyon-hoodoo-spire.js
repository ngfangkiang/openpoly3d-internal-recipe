// Asset: canyon_hoodoo_spire | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Stratified red-rock canyon hoodoo spire with overhanging capstone, wind-carved side arch,
// recessed arid hieroglyph stele, bioluminescent crystal crevice, saguaro cactus, and trail cairn.

export const meta = {
    id: 'canyon_hoodoo_spire',
    name: 'Canyon Hoodoo Spire',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_cover', 'biome_scatter', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['canyon', 'hoodoo', 'spire', 'rock', 'desert', 'arid', 'sandstone', 'mesa', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_rock', options: ['red_rock', 'ochre_mesa', 'twilight_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 5.2, min: 3.8, max: 6.6, step: 0.7 },
        hasCactusAndCairn: { type: 'boolean', group: 'structure', default: true },
        hasSideArchSpire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Red Rock Hoodoo',
            values: { colorway: 'red_rock', accentColor: '', spireHeight: 5.2, hasCactusAndCairn: true, hasSideArchSpire: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desert Pillar',
            values: { colorway: 'ochre_mesa', accentColor: '', spireHeight: 3.8, hasCactusAndCairn: false, hasSideArchSpire: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Canyon Monolith',
            values: { colorway: 'red_rock', accentColor: '#FF9E2C', spireHeight: 6.6, hasCactusAndCairn: true, hasSideArchSpire: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Twilight Crystal Spire',
            values: { colorway: 'twilight_sandstone', accentColor: '#00E5FF', spireHeight: 5.2, hasCactusAndCairn: true, hasSideArchSpire: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ochre Twin Arch',
            values: { colorway: 'ochre_mesa', accentColor: '#FF9E2C', spireHeight: 5.9, hasCactusAndCairn: false, hasSideArchSpire: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['desert_sandstone_arch', 'arid_saguaro_cluster', 'canyon_nomad_outpost', 'mesa_oasis_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeSmoothBlob, makeTaperedTube, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_rock', 'ochre_mesa', 'twilight_sandstone'], 'red_rock');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 3.8, 6.6, 5.2);
    const hasCactusAndCairn = options.hasCactusAndCairn !== undefined ? Boolean(options.hasCactusAndCairn) : true;
    const hasSideArchSpire = options.hasSideArchSpire !== undefined ? Boolean(options.hasSideArchSpire) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, hasCactusAndCairn, hasSideArchSpire, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_rock: {
            sandstone: '#C66642', strataLight: '#E39B6D', strataDark: '#9A432B',
            capstone: '#7C3626', sand: '#E4BF87', cactus: '#4B8E4A',
            blossom: '#F26B7A', wood: '#8D6A4E', brass: '#D4A24C', glow: '#FF9E2C'
        },
        ochre_mesa: {
            sandstone: '#D08B49', strataLight: '#EBC282', strataDark: '#9E5E2E',
            capstone: '#7D4B28', sand: '#EAD09B', cactus: '#559648',
            blossom: '#F58A42', wood: '#967456', brass: '#D9AE54', glow: '#FFB838'
        },
        twilight_sandstone: {
            sandstone: '#9C5C58', strataLight: '#C78E82', strataDark: '#6E3B42',
            capstone: '#532D38', sand: '#C7A994', cactus: '#3D7856',
            blossom: '#E86BA8', wood: '#705850', brass: '#CFA258', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_rock;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = spireHeight * S;
    const L = strictLayout({
        S,
        H,
        hasCactusAndCairn,
        hasSideArchSpire,
        rPlinth: 2.35 * S,
        plinthH: 0.28 * S,
        sandCapH: 0.14 * S,
        mainX: -0.22 * S,
        mainZ: -0.10 * S,
        rTalus: 1.18 * S,
        rLower: 0.78 * S,
        rNeck: 0.44 * S,
        rShoulder: 0.84 * S,
        rCap: 1.24 * S,
        talusTopY: 0.28 * S + H * 0.24,
        lowerTopY: 0.28 * S + H * 0.46,
        neckTopY: 0.28 * S + H * 0.64,
        shoulderTopY: 0.28 * S + H * 0.80,
        capTopY: 0.28 * S + H,
        sideX: 1.26 * S,
        sideZ: -0.18 * S,
        sideH: H * 0.56,
        rSideBase: 0.62 * S,
        rSideCap: 0.58 * S,
        glyphY: 0.28 * S + 0.54 * S,
        glyphZ: -0.10 * S + 1.08 * S
    });

    const matSandstone = makeMat('mat_canyon_sandstone', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStrataLight = makeMat('mat_canyon_strata_light', 'primary_surface', {
        color: pal.strataLight, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStrataDark = makeMat('mat_canyon_strata_dark', 'stone_mineral', {
        color: pal.strataDark, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matCapstone = makeMat('mat_canyon_capstone', 'secondary_trim', {
        color: pal.capstone, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matSand = makeMat('mat_canyon_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.01
    });
    const matCactus = makeMat('mat_canyon_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.54, metalness: 0.02
    });
    const matBlossom = makeMat('mat_canyon_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.42, metalness: 0.02
    });
    const matWood = makeMat('mat_canyon_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matBrass = makeMat('mat_canyon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_canyon_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const scrubTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: '#768640', tipColor: '#D2B96E'
    });
    const matScrub = makeMat('mat_canyon_scrub', 'primary_surface', {
        color: '#FFFFFF', map: scrubTex, alphaTest: 0.35,
        roughness: 0.76, metalness: 0.01, side: THREE.DoubleSide, aoBottom: 0.52
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_rock;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canyon_sandstone) matByName.mat_canyon_sandstone.color.set(p.sandstone);
        if (matByName.mat_canyon_strata_light) matByName.mat_canyon_strata_light.color.set(p.strataLight);
        if (matByName.mat_canyon_strata_dark) matByName.mat_canyon_strata_dark.color.set(p.strataDark);
        if (matByName.mat_canyon_capstone) matByName.mat_canyon_capstone.color.set(p.capstone);
        if (matByName.mat_canyon_sand) matByName.mat_canyon_sand.color.set(p.sand);
        if (matByName.mat_canyon_cactus) matByName.mat_canyon_cactus.color.set(p.cactus);
        if (matByName.mat_canyon_blossom) matByName.mat_canyon_blossom.color.set(p.blossom);
        if (matByName.mat_canyon_crystal) {
            matByName.mat_canyon_crystal.color.set(g);
            setDayEmissive(matByName.mat_canyon_crystal, g, 0.22);
            setNightEmissive(matByName.mat_canyon_crystal, g, 1.45);
        }
    });

    const segLathe = lodSeg(18, 12);

    // 1. Stepped Canyon Diorama Plinth (watertight lathe + inset sand cap)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.38],
        [L.rPlinth * 0.98, L.plinthH * 0.82],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(22, 14), [1.04, 1.0, 0.92]);
    const plinthBase = markNamedPart(makeMesh('hoodoo_plinth_base', plinthGeo, matStrataDark));
    animGroup.add(plinthBase);

    const sandCapGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.88, 0],
        [L.rPlinth * 0.85, L.sandCapH * 0.65],
        [L.rPlinth * 0.72, L.sandCapH],
        [0, L.sandCapH * 1.06]
    ], lodSeg(20, 12), [1.02, 1.0, 0.90]);
    const sandCap = markNamedPart(makeMesh('hoodoo_plinth_sand', sandCapGeo, matSand));
    sandCap.position.set(0, L.plinthH - 0.03 * S, 0);
    animGroup.add(sandCap);

    // 2. Primary Hero Hoodoo Spire (Stratified Sedimentary Column + Overhanging Capstone)
    const talusH = L.talusTopY - (L.plinthH - 0.05 * S);
    const talusGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTalus * 1.12, 0],
        [L.rTalus * 1.06, talusH * 0.24],
        [L.rTalus * 0.90, talusH * 0.56],
        [L.rTalus * 0.95, talusH * 0.72],
        [L.rLower * 1.04, talusH],
        [0, talusH]
    ], segLathe, [1.06, 1.0, 0.94]));
    const talusMesh = markNamedPart(makeMesh('hoodoo_talus_skirt', talusGeo, matStrataDark));
    talusMesh.position.set(L.mainX, L.plinthH - 0.05 * S, L.mainZ);
    animGroup.add(talusMesh);

    const lowerH = L.lowerTopY - (L.talusTopY - 0.08 * S);
    const lowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rLower * 1.02, 0],
        [L.rLower * 0.86, lowerH * 0.28],
        [L.rLower * 0.98, lowerH * 0.52],
        [L.rLower * 0.76, lowerH * 0.78],
        [L.rNeck * 1.18, lowerH],
        [0, lowerH]
    ], segLathe, [0.96, 1.0, 1.05]));
    const lowerDrum = markNamedPart(makeMesh('hoodoo_lower_drum', lowerGeo, matSandstone));
    lowerDrum.position.set(L.mainX + 0.03 * S, L.talusTopY - 0.08 * S, L.mainZ - 0.02 * S);
    lowerDrum.rotation.set(0.02, 0.25, -0.025);
    animGroup.add(lowerDrum);

    const neckH = L.neckTopY - (L.lowerTopY - 0.08 * S);
    const neckGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.24, 0],
        [L.rNeck * 0.92, neckH * 0.34],
        [L.rNeck * 0.82, neckH * 0.58],
        [L.rNeck * 1.04, neckH * 0.84],
        [L.rShoulder * 0.88, neckH],
        [0, neckH]
    ], segLathe, [1.04, 1.0, 0.94]);
    const neckMesh = markNamedPart(makeMesh('hoodoo_waist_neck', neckGeo, matStrataLight));
    neckMesh.position.set(L.mainX - 0.02 * S, L.lowerTopY - 0.08 * S, L.mainZ + 0.02 * S);
    neckMesh.rotation.set(-0.02, -0.3, 0.03);
    animGroup.add(neckMesh);

    const shoulderH = L.shoulderTopY - (L.neckTopY - 0.08 * S);
    const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShoulder * 0.74, 0],
        [L.rShoulder * 0.98, shoulderH * 0.35],
        [L.rShoulder * 1.06, shoulderH * 0.65],
        [L.rShoulder * 0.92, shoulderH * 0.88],
        [L.rShoulder * 0.84, shoulderH],
        [0, shoulderH]
    ], segLathe, [1.08, 1.0, 0.92]));
    const shoulderMesh = markNamedPart(makeMesh('hoodoo_upper_shoulder', shoulderGeo, matSandstone));
    shoulderMesh.position.set(L.mainX + 0.04 * S, L.neckTopY - 0.08 * S, L.mainZ);
    shoulderMesh.rotation.set(0.025, 0.4, -0.02);
    animGroup.add(shoulderMesh);

    const capH = L.capTopY - (L.shoulderTopY - 0.10 * S);
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShoulder * 0.82, 0],
        [L.rCap * 0.96, capH * 0.24],
        [L.rCap * 1.08, capH * 0.50],
        [L.rCap * 0.98, capH * 0.78],
        [L.rCap * 0.72, capH * 0.94],
        [0, capH]
    ], segLathe, [1.08, 1.0, 0.90]));
    const capstoneMain = markNamedPart(makeMesh('hoodoo_capstone_main', capGeo, matCapstone));
    capstoneMain.position.set(L.mainX - 0.03 * S, L.shoulderTopY - 0.10 * S, L.mainZ + 0.04 * S);
    capstoneMain.rotation.set(0.035, 0.18, -0.045);
    animGroup.add(capstoneMain);

    const crownGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rCap * 0.46, {
        wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.2, scaleX: 1.24, scaleY: 0.44, scaleZ: 0.96, seed: 17
    }));
    const capstoneCrown = markNamedPart(makeMesh('hoodoo_capstone_crown', crownGeo, matStrataLight));
    capstoneCrown.position.set(L.mainX + 0.08 * S, L.capTopY - 0.04 * S, L.mainZ - 0.04 * S);
    capstoneCrown.rotation.set(-0.03, 0.45, 0.05);
    animGroup.add(capstoneCrown);

    // Sedimentary strata collar ribs for 360-degree layered silhouette
    const strataConfigs = [
        { name: 'strata_rib_low', y: L.talusTopY + lowerH * 0.42, rx: L.rLower * 1.12, ry: 0.14 * S, rz: L.rLower * 1.02, dx: -0.08 * S, dz: 0.06 * S, mat: matStrataLight },
        { name: 'strata_rib_mid', y: L.lowerTopY + neckH * 0.22, rx: L.rNeck * 1.32, ry: 0.12 * S, rz: L.rNeck * 1.24, dx: 0.06 * S, dz: -0.05 * S, mat: matStrataDark },
        { name: 'strata_rib_high', y: L.neckTopY + shoulderH * 0.56, rx: L.rShoulder * 1.14, ry: 0.15 * S, rz: L.rShoulder * 1.02, dx: -0.06 * S, dz: -0.06 * S, mat: matStrataLight }
    ];
    for (let i = 0; i < strataConfigs.length; i++) {
        const sc = strataConfigs[i];
        const ribGeo = makeSmoothBlob(1.0, {
            wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: sc.rx, scaleY: sc.ry, scaleZ: sc.rz, seed: 31 + i * 7
        });
        const rib = makeMesh(sc.name, ribGeo, sc.mat);
        rib.position.set(L.mainX + sc.dx, sc.y, L.mainZ + sc.dz);
        rib.rotation.set((rand() - 0.5) * 0.07, i * 1.1, (rand() - 0.5) * 0.07);
        animGroup.add(rib);
    }

    // 3. Porous Wind-Eroded Rear Buttress (makeImplicitBlob with negative erosion pockets for back_34 detail)
    const buttressGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.22 * S, 0.08 * S, -0.18 * S], b: [0.16 * S, 1.05 * S, 0.12 * S], r: [0.46 * S, 0.28 * S] },
        { op: 'add', a: [0.24 * S, 0.06 * S, -0.24 * S], b: [0.08 * S, 0.72 * S, 0.06 * S], r: [0.36 * S, 0.22 * S] },
        { op: 'sub', pos: [-0.04 * S, 0.44 * S, -0.34 * S], r: 0.20 * S },
        { op: 'sub', pos: [0.22 * S, 0.62 * S, -0.26 * S], r: 0.16 * S }
    ], { resolution: lodSeg(18, 13), blend: 0.16, noiseAmp: 0.028, noiseFreq: 3.2, seed: 53 })));
    const rearButtress = markNamedPart(makeMesh('hoodoo_eroded_buttress', buttressGeo, matSandstone));
    rearButtress.position.set(L.mainX - 0.56 * S, L.plinthH + 0.04 * S, L.mainZ - 0.64 * S);
    animGroup.add(rearButtress);

    // 4. Recessed Ancient Sun-Glyph Stele & 512px Civilization Motif Decal
    const glyphTablet = markNamedPart(makeMesh(
        'canyon_glyph_tablet',
        makeRecessedPanel(0.64 * S, 0.76 * S, 0.20 * S, 0.08 * S, 0.06 * S, 0.02 * S),
        matCapstone
    ));
    glyphTablet.position.set(L.mainX + 0.06 * S, L.glyphY, L.glyphZ);
    glyphTablet.rotation.set(-0.08, 0.06, 0);
    animGroup.add(glyphTablet);

    const glyphMat = makeCanvasDecal('mat_canyon_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.strataDark, primaryColor: '#F2C97D', accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.56, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('canyon_glyph_decal', glyphTablet, glyphMat, [0.44 * S, 0.56 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Bioluminescent Desert Crystal Clusters (Localized <= 10% accent & night focal)
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.09 * S, 0],
        [0.10 * S, 0.34 * S],
        [0.04 * S, 0.52 * S],
        [0, 0.58 * S]
    ], 6)));
    const crystalPlacements = [
        [L.mainX + 0.44 * S, L.talusTopY - 0.12 * S, L.mainZ + 0.66 * S, 0.28, 0.3, -0.34, 1.0],
        [L.mainX + 0.56 * S, L.talusTopY - 0.16 * S, L.mainZ + 0.54 * S, 0.18, 1.1, -0.52, 0.74],
        [L.mainX + 0.34 * S, L.talusTopY - 0.14 * S, L.mainZ + 0.74 * S, 0.42, -0.4, -0.18, 0.62],
        [L.mainX - 0.48 * S, L.plinthH + 0.26 * S, L.mainZ - 0.88 * S, -0.36, 0.5, 0.26, 0.82],
        [L.mainX - 0.36 * S, L.plinthH + 0.22 * S, L.mainZ - 0.96 * S, -0.22, -0.6, 0.48, 0.58]
    ];
    for (let i = 0; i < crystalPlacements.length; i++) {
        const [cx, cy, cz, rx, ry, rz, sc] = crystalPlacements[i];
        const crys = makeMesh(`canyon_crystal_${i + 1}`, crystalGeo, matCrystal);
        crys.position.set(cx, cy, cz);
        crys.rotation.set(rx, ry, rz);
        crys.scale.setScalar(sc);
        animGroup.add(crys);
    }
    crystalGeo.dispose();

    // 6. Optional Asymmetric Secondary Hoodoo Spire & Wind-Carved Rock Bridge
    if (hasSideArchSpire) {
        const sideShaftH = L.sideH * 0.74;
        const sideShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSideBase * 1.12, 0],
            [L.rSideBase * 0.92, sideShaftH * 0.28],
            [L.rSideBase * 0.58, sideShaftH * 0.62],
            [L.rSideBase * 0.76, sideShaftH],
            [0, sideShaftH]
        ], lodSeg(14, 10), [1.04, 1.0, 0.94]));
        const sideSpire = markNamedPart(makeMesh('side_hoodoo_shaft', sideShaftGeo, matSandstone));
        sideSpire.position.set(L.sideX, L.plinthH - 0.04 * S, L.sideZ);
        sideSpire.rotation.set(-0.02, 0.4, 0.035);
        animGroup.add(sideSpire);

        const sideCapH = L.sideH * 0.28;
        const sideCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSideBase * 0.72, 0],
            [L.rSideCap * 1.08, sideCapH * 0.45],
            [L.rSideCap * 0.88, sideCapH * 0.84],
            [0, sideCapH]
        ], lodSeg(14, 10), [1.08, 1.0, 0.92]));
        const sideCap = markNamedPart(makeMesh('side_hoodoo_capstone', sideCapGeo, matCapstone));
        sideCap.position.set(L.sideX + 0.03 * S, L.plinthH + sideShaftH - 0.09 * S, L.sideZ);
        sideCap.rotation.set(0.03, -0.2, 0.05);
        animGroup.add(sideCap);

        const archY0 = L.talusTopY + lowerH * 0.52;
        const archY1 = L.plinthH + sideShaftH * 0.76;
        const archPeakY = Math.max(archY0, archY1) + 0.36 * S;
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [L.mainX + L.rLower * 0.62, archY0, L.mainZ - 0.04 * S],
            [L.mainX + (L.sideX - L.mainX) * 0.36, archPeakY, (L.mainZ + L.sideZ) * 0.5 + 0.06 * S],
            [L.mainX + (L.sideX - L.mainX) * 0.68, archPeakY - 0.04 * S, (L.mainZ + L.sideZ) * 0.5 + 0.04 * S],
            [L.sideX - L.rSideBase * 0.42, archY1, L.sideZ]
        ], [0.26 * S, 0.17 * S, 0.16 * S, 0.22 * S], lodSeg(14, 10), lodSeg(10, 8), {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0], capEnds: true
        }));
        const rockArch = markNamedPart(makeMesh('canyon_rock_arch', archGeo, matStrataLight));
        animGroup.add(rockArch);
    }

    // 7. Optional Saguaro Cactus, Stacked Stone Trail Cairn & Sun-Bleached Driftwood
    if (hasCactusAndCairn) {
        const cacX = -1.24 * S, cacZ = 0.78 * S;
        const cacH = 1.42 * S;
        const cacTrunkGeo = makeLatheProfile([
            [0, 0],
            [0.16 * S, 0],
            [0.20 * S, cacH * 0.22],
            [0.21 * S, cacH * 0.78],
            [0.16 * S, cacH * 0.94],
            [0, cacH]
        ], lodSeg(12, 8));
        const cactusTrunk = markNamedPart(makeMesh('desert_saguaro_trunk', cacTrunkGeo, matCactus));
        cactusTrunk.position.set(cacX, L.plinthH + 0.02 * S, cacZ);
        animGroup.add(cactusTrunk);

        const armLGeo = makeTaperedTube([
            [cacX - 0.10 * S, L.plinthH + 0.62 * S, cacZ],
            [cacX - 0.42 * S, L.plinthH + 0.66 * S, cacZ + 0.04 * S],
            [cacX - 0.46 * S, L.plinthH + 1.18 * S, cacZ + 0.04 * S]
        ], [0.13 * S, 0.12 * S, 0.11 * S], lodSeg(10, 7), lodSeg(9, 7), { capEnds: true });
        const armRGeo = makeTaperedTube([
            [cacX + 0.10 * S, L.plinthH + 0.48 * S, cacZ],
            [cacX + 0.36 * S, L.plinthH + 0.52 * S, cacZ - 0.04 * S],
            [cacX + 0.38 * S, L.plinthH + 0.96 * S, cacZ - 0.04 * S]
        ], [0.11 * S, 0.105 * S, 0.095 * S], lodSeg(10, 7), lodSeg(9, 7), { capEnds: true });
        animGroup.add(
            makeMesh('desert_saguaro_arm_l', armLGeo, matCactus),
            makeMesh('desert_saguaro_arm_r', armRGeo, matCactus)
        );

        const blossomGeo = makeSmoothBlob(0.10 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 61 });
        const blossom = makeMesh('desert_saguaro_blossom', blossomGeo, matBlossom);
        blossom.position.set(cacX, L.plinthH + cacH + 0.02 * S, cacZ);
        animGroup.add(blossom);

        // Stacked stone trail cairn on +X, +Z quadrant (strictly inside plinth)
        const cairnX = 1.08 * S, cairnZ = 0.92 * S;
        const cairnTiers = [
            { r: 0.25 * S, sy: 0.44, yOff: 0.08 * S, mat: matStrataDark },
            { r: 0.19 * S, sy: 0.46, yOff: 0.23 * S, mat: matSandstone },
            { r: 0.14 * S, sy: 0.48, yOff: 0.35 * S, mat: matStrataLight },
            { r: 0.09 * S, sy: 0.54, yOff: 0.45 * S, mat: matCapstone }
        ];
        for (let i = 0; i < cairnTiers.length; i++) {
            const ct = cairnTiers[i];
            const stoneGeo = makeSmoothBlob(ct.r, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.12, scaleY: ct.sy, scaleZ: 0.96, seed: 71 + i * 5 });
            const stone = makeMesh(`trail_cairn_stone_${i + 1}`, stoneGeo, ct.mat);
            stone.position.set(cairnX + (i % 2 === 0 ? 0.01 : -0.01) * S, L.plinthH + ct.yOff, cairnZ);
            stone.rotation.y = i * 0.9;
            animGroup.add(stone);
        }
        const pinGeo = makeRoundedBox(0.05 * S, 0.14 * S, 0.05 * S, 0.015 * S, 1, 2.4);
        const cairnPin = markNamedPart(makeMesh('trail_cairn_brass_pin', pinGeo, matBrass));
        cairnPin.position.set(cairnX, L.plinthH + 0.52 * S, cairnZ);
        animGroup.add(cairnPin);

        // Sun-bleached desert driftwood on back-left plinth
        const driftGeo = makeTaperedTube([
            [-1.38 * S, L.plinthH + 0.10 * S, -0.44 * S],
            [-1.08 * S, L.plinthH + 0.16 * S, -0.78 * S],
            [-0.76 * S, L.plinthH + 0.12 * S, -1.06 * S]
        ], [0.09 * S, 0.07 * S, 0.04 * S], lodSeg(10, 7), lodSeg(8, 6), { capEnds: true });
        animGroup.add(makeMesh('desert_driftwood_log', driftGeo, matWood));
    }

    // 8. Grounded Canyon Cobbles & Arid Scrub Grass Clumps (360-degree polish)
    const cobbleSpecs = [
        [-0.78 * S, 1.24 * S, 0.24 * S, 0.52, matSandstone],
        [0.48 * S, 1.32 * S, 0.18 * S, 0.56, matStrataLight],
        [0.86 * S, -1.18 * S, 0.28 * S, 0.54, matStrataDark],
        [-1.36 * S, -0.06 * S, 0.22 * S, 0.48, matCapstone]
    ];
    for (let i = 0; i < cobbleSpecs.length; i++) {
        const [bx, bz, br, bsy, bmat] = cobbleSpecs[i];
        const cGeo = makeSmoothBlob(br, { wSeg: 9, hSeg: 7, amp: 0.10, scaleX: 1.18, scaleY: bsy, scaleZ: 0.94, seed: 89 + i * 11 });
        const cobble = makeMesh(`canyon_cobble_${i + 1}`, cGeo, bmat);
        cobble.position.set(bx, L.plinthH + br * bsy * 0.48, bz);
        cobble.rotation.y = i * 1.3;
        animGroup.add(cobble);
    }

    const scrubPositions = [
        [-0.58 * S, 1.42 * S, 0.95],
        [1.36 * S, 0.54 * S, 0.85],
        [0.24 * S, -1.36 * S, 1.05]
    ];
    for (let i = 0; i < scrubPositions.length; i++) {
        const [gx, gz, gScale] = scrubPositions[i];
        const clump = makeGroundFoliageClump(`desert_scrub_${i + 1}`, matScrub, {
            blades: 6, width: 0.34 * S * gScale, height: 0.36 * S * gScale, tiltDeg: 26, shadow: false
        });
        clump.position.set(gx, L.plinthH + 0.04 * S, gz);
        clump.rotation.y = i * 1.9;
        animGroup.add(clump);
    }

    // 9. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.sandCapH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.mainX + 0.06 * S, L.capTopY + 0.14 * S, L.mainZ - 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.mainX + 0.06 * S, L.glyphY, L.glyphZ + 0.11 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthBase, { name: 'col_hoodoo_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_hoodoo_spire_main', type: 'capsule', parentNode: animGroup,
        center: [L.mainX, L.plinthH + L.H * 0.5, L.mainZ],
        radius: L.rCap * 0.88, height: L.H, axis: 'y', layer: 'terrain'
    });
    if (hasSideArchSpire) {
        addCollider({
            name: 'col_hoodoo_spire_side', type: 'capsule', parentNode: animGroup,
            center: [L.sideX, L.plinthH + L.sideH * 0.5, L.sideZ],
            radius: L.rSideBase * 0.95, height: L.sideH, axis: 'y', layer: 'terrain'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}