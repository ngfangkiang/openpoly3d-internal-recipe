// Asset: savanna_termite_mound | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Sculpted savanna cathedral termite mound diorama with fluted clay buttresses,
// multi-spire chimney vents, basal burrows, optional gnarled acacia, and night spore glow.

export const meta = {
    id: 'savanna_termite_mound',
    name: 'Savanna Termite Mound',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'organic_cover', 'equippable_sockets', 'night_bioluminescence'],
    sceneTags: ['savanna', 'termite_mound', 'outback', 'rock_formation', 'nature', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_ochre', options: ['red_ochre', 'sunbaked_clay', 'ironstone_sienna'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moundHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.2, max: 4.2, step: 0.2 },
        spireCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasAcaciaAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Ochre Cathedral', values: { colorway: 'red_ochre', accentColor: '', moundHeight: 3.2, spireCount: 3, hasAcaciaAndRocks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sunbaked Hillock', values: { colorway: 'sunbaked_clay', accentColor: '', moundHeight: 2.2, spireCount: 1, hasAcaciaAndRocks: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Ironstone Citadel', values: { colorway: 'ironstone_sienna', accentColor: '', moundHeight: 4.2, spireCount: 5, hasAcaciaAndRocks: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Amber Spore Dusk', values: { colorway: 'red_ochre', accentColor: '#FF9E2C', moundHeight: 3.4, spireCount: 4, hasAcaciaAndRocks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin Chimney Spire', values: { colorway: 'sunbaked_clay', accentColor: '#FF9E2C', moundHeight: 3.8, spireCount: 2, hasAcaciaAndRocks: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_watering_hole', 'savanna_baobab_tree', 'outback_sandstone_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeImplicitBlob, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeBranchingTree, makeGroundFoliageClump,
        makeFoliageAlphaTexture, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_ochre', 'sunbaked_clay', 'ironstone_sienna'], 'red_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moundHeight = clamp(options.moundHeight, 2.2, 4.2, 3.2);
    const spireCount = clampInt(options.spireCount, 1, 5, 3);
    const hasAcaciaAndRocks = options.hasAcaciaAndRocks !== undefined ? Boolean(options.hasAcaciaAndRocks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, moundHeight, spireCount, hasAcaciaAndRocks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_ochre: {
            clay: '#B85A34', crust: '#D17A4A', ventDark: '#3A1E14', earth: '#9E623C',
            rock: '#8D7B68', bark: '#68462C', grassBase: '#7E6E36', grassTip: '#D8B85C',
            canopy: '#5B7C38', mineral: '#C89852', glow: '#FF9E2C'
        },
        sunbaked_clay: {
            clay: '#C8844E', crust: '#DFAB72', ventDark: '#442A1B', earth: '#B27C4C',
            rock: '#9B8D78', bark: '#725036', grassBase: '#8A7A3E', grassTip: '#E2C66E',
            canopy: '#6C8A40', mineral: '#D4A85C', glow: '#FFBE42'
        },
        ironstone_sienna: {
            clay: '#8F3F28', crust: '#B05B3C', ventDark: '#2E1610', earth: '#7A452C',
            rock: '#6E645D', bark: '#523622', grassBase: '#6C5E2E', grassTip: '#C9A852',
            canopy: '#4B6A32', mineral: '#B88446', glow: '#FF8424'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        moundH: moundHeight * S,
        plinthH: 0.20 * S,
        rPlinth: 1.72 * S,
        rCoreBase: 0.92 * S,
        rCoreMid: 0.56 * S,
        rCoreTop: 0.22 * S,
        rMainVent: 0.19 * S,
        spireCount,
        hasAcaciaAndRocks
    });

    const matClay = makeMat('mat_mound_clay', 'stone_mineral', {
        color: pal.clay, roughness: 0.90, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle', aoMode: 'warm'
    });
    const matCrust = makeMat('mat_mound_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.84, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoMode: 'warm'
    });
    const matVentDark = makeMat('mat_mound_vent_dark', 'primary_surface', {
        color: pal.ventDark, roughness: 0.92, metalness: 0.0, aoMode: 'warm'
    });
    const matEarth = makeMat('mat_plinth_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm'
    });
    const matRock = makeMat('mat_savanna_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.78, metalness: 0.04,
        microKind: 'stone', aoMode: 'warm'
    });
    const matBark = makeMat('mat_acacia_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02,
        microKind: 'bark', aoMode: 'warm'
    });
    const matCanopy = makeMat('mat_acacia_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.68, metalness: 0.02, aoMode: 'warm'
    });
    const matMineral = makeMat('mat_mineral_quartz', 'metal_hardware', {
        color: pal.mineral, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSporeGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: pal.grassBase, tipColor: pal.grassTip
    });
    const matGrass = makeMat('mat_savanna_grass', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, depthWrite: true,
        side: THREE.DoubleSide, roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mound_clay) matByName.mat_mound_clay.color.set(p.clay);
        if (matByName.mat_mound_crust) matByName.mat_mound_crust.color.set(p.crust);
        if (matByName.mat_mound_vent_dark) matByName.mat_mound_vent_dark.color.set(p.ventDark);
        if (matByName.mat_plinth_earth) matByName.mat_plinth_earth.color.set(p.earth);
        if (matByName.mat_savanna_rock) matByName.mat_savanna_rock.color.set(p.rock);
        if (matByName.mat_acacia_bark) matByName.mat_acacia_bark.color.set(p.bark);
        if (matByName.mat_acacia_canopy) matByName.mat_acacia_canopy.color.set(p.canopy);
        if (matByName.mat_mineral_quartz) matByName.mat_mineral_quartz.color.set(p.mineral);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.14);
            setNightEmissive(matByName.mat_spore_glow, g, 1.45);
        }
    });

    // 1. Grounded Savanna Diorama Plinth (watertight lathe, bottom at y = 0)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.96, L.plinthH * 0.82],
        [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH + 0.03 * S]
    ], lodSeg(24, 16), [1.04, 1.0, 0.96], 38);
    const plinthMesh = markNamedPart(makeMesh('mound_plinth_base', plinthGeo, matEarth));
    animGroup.add(plinthMesh);

    const apronY = L.plinthH - 0.03 * S;
    const apronRimGeo = makeLatheProfile([
        [0, 0],
        [L.rCoreBase * 1.26, 0],
        [L.rCoreBase * 1.22, 0.14 * S],
        [L.rCoreBase * 1.04, 0.28 * S],
        [0, 0.30 * S]
    ], lodSeg(20, 14), [1.06, 1.0, 0.95], 42);
    const apronRim = makeMesh('mound_apron_skirt', apronRimGeo, matCrust);
    apronRim.position.set(0, apronY, 0);
    animGroup.add(apronRim);

    // 2. Hero Cathedral Mound Core (organic fluted implicit blob with wind-eroded alcoves)
    const hCore = L.moundH - apronY - 0.18 * S;
    const corePrimitives = [
        { op: 'add', a: [0, 0.16 * S, 0], b: [0.05 * S, hCore * 0.44, -0.04 * S], r: [L.rCoreBase, L.rCoreMid * 1.08] },
        { op: 'add', a: [0.05 * S, hCore * 0.40, -0.04 * S], b: [-0.03 * S, hCore * 0.86, 0.02 * S], r: [L.rCoreMid, L.rCoreTop * 1.15] },
        { op: 'add', a: [-0.03 * S, hCore * 0.80, 0.02 * S], b: [-0.02 * S, hCore, 0.01 * S], r: [L.rCoreTop * 1.12, L.rCoreTop * 0.88] },
        { op: 'add', a: [0.46 * S, 0.12 * S, 0.34 * S], b: [0.22 * S, hCore * 0.56, 0.14 * S], r: [0.36 * S, 0.18 * S] },
        { op: 'add', a: [-0.48 * S, 0.12 * S, 0.28 * S], b: [-0.20 * S, hCore * 0.52, 0.12 * S], r: [0.34 * S, 0.17 * S] },
        { op: 'add', a: [0.34 * S, 0.12 * S, -0.44 * S], b: [0.16 * S, hCore * 0.62, -0.18 * S], r: [0.36 * S, 0.18 * S] },
        { op: 'add', a: [-0.36 * S, 0.12 * S, -0.40 * S], b: [-0.15 * S, hCore * 0.48, -0.18 * S], r: [0.32 * S, 0.16 * S] },
        { op: 'sub', pos: [0.42 * S, hCore * 0.34, 0.46 * S], r: 0.20 * S },
        { op: 'sub', pos: [-0.46 * S, hCore * 0.46, -0.34 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.04 * S, hCore * 0.58, -0.44 * S], r: 0.18 * S }
    ];
    const coreGeo = makeImplicitBlob(corePrimitives, {
        resolution: 22, blend: 0.18 * S, noiseAmp: 0.032 * S, noiseFreq: 2.8, creaseAO: 0.34, seed: 17
    });
    const coreMesh = markNamedPart(makeMesh('mound_cathedral_core', coreGeo, matClay));
    coreMesh.position.set(0, apronY + 0.02 * S, 0);
    animGroup.add(coreMesh);

    // 3. Main Chimney Vent Rim, Dark Throat & Bioluminescent Spore Core
    const mainTopY = apronY + hCore + 0.02 * S;
    const ventRimGeo = makeLatheProfile([
        [0, 0],
        [L.rMainVent * 1.18, 0],
        [L.rMainVent * 1.24, 0.12 * S],
        [L.rMainVent * 1.05, 0.22 * S],
        [L.rMainVent * 0.72, 0.20 * S],
        [L.rMainVent * 0.64, 0.08 * S],
        [0, 0.07 * S]
    ], lodSeg(18, 12), [1.05, 1.0, 0.94], 32);
    const mainVentRim = markNamedPart(makeMesh('mound_main_vent_rim', ventRimGeo, matCrust));
    mainVentRim.position.set(-0.02 * S, mainTopY - 0.04 * S, 0.01 * S);
    animGroup.add(mainVentRim);

    const ventThroatGeo = makeLatheProfile([
        [0, 0],
        [L.rMainVent * 0.70, 0],
        [L.rMainVent * 0.68, 0.11 * S],
        [0, 0.11 * S]
    ], lodSeg(14, 10));
    const mainVentThroat = makeMesh('mound_main_vent_throat', ventThroatGeo, matVentDark, false);
    mainVentThroat.position.set(-0.02 * S, mainTopY + 0.04 * S, 0.01 * S);
    animGroup.add(mainVentThroat);

    const sporeGeo = makeSmoothBlob(L.rMainVent * 0.42, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 31 });
    const mainSpore = markNamedPart(makeMesh('mound_main_spore_core', sporeGeo, matSporeGlow, false));
    mainSpore.position.set(-0.02 * S, mainTopY + 0.12 * S, 0.01 * S);
    animGroup.add(mainSpore);

    // 4. Sculpted Vertical Clay Buttress Ribs (360-degree silhouette detail)
    const ribAngles = [0.22, 1.48, 2.55, 3.82, 5.15];
    for (let i = 0; i < ribAngles.length; i++) {
        const ang = ribAngles[i];
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const hRib = hCore * (0.64 + (i % 3) * 0.11);
        const pts = [
            [ca * L.rCoreBase * 1.08, apronY + 0.04 * S, sa * L.rCoreBase * 1.08],
            [ca * L.rCoreBase * 0.88, apronY + hRib * 0.34, sa * L.rCoreBase * 0.88],
            [ca * L.rCoreMid * 0.92, apronY + hRib * 0.70, sa * L.rCoreMid * 0.92],
            [ca * L.rCoreTop * 1.15, apronY + hRib, sa * L.rCoreTop * 1.15]
        ];
        const radii = [0.20 * S, 0.16 * S, 0.11 * S, 0.055 * S];
        const ribGeo = makeTaperedTube(pts, radii, lodSeg(10, 8), lodSeg(8, 6), {
            profile: 'round', capEnds: true
        });
        const ribMesh = makeMesh(`mound_buttress_${i + 1}`, ribGeo, i % 2 === 0 ? matCrust : matClay);
        animGroup.add(ribMesh);
    }

    // 5. Secondary Chimney Spires (parametric spireCount 1..5, strictly inside plinth)
    const spireSpecs = [
        { ang: 0.78, dist: 0.78 * S, hFrac: 0.62, rBase: 0.34 * S, rTop: 0.11 * S, tilt: 0.07, hasGlow: true },
        { ang: -2.28, dist: 0.80 * S, hFrac: 0.54, rBase: 0.31 * S, rTop: 0.10 * S, tilt: 0.06, hasGlow: false },
        { ang: -0.92, dist: 0.74 * S, hFrac: 0.46, rBase: 0.28 * S, rTop: 0.095 * S, tilt: 0.08, hasGlow: true },
        { ang: 2.38, dist: 0.82 * S, hFrac: 0.50, rBase: 0.29 * S, rTop: 0.095 * S, tilt: 0.06, hasGlow: false },
        { ang: 3.10, dist: 0.72 * S, hFrac: 0.38, rBase: 0.25 * S, rTop: 0.085 * S, tilt: 0.05, hasGlow: false }
    ];
    let perchPos = [0.56 * S, apronY + hCore * 0.62 + 0.06 * S, 0.54 * S];
    const spireMeshes = [coreMesh];

    for (let i = 0; i < L.spireCount; i++) {
        const sp = spireSpecs[i];
        const sx = Math.cos(sp.ang) * sp.dist;
        const sz = Math.sin(sp.ang) * sp.dist;
        const spH = hCore * sp.hFrac;
        const spGeo = makeLatheProfile([
            [0, 0],
            [sp.rBase, 0],
            [sp.rBase * 0.92, spH * 0.24],
            [sp.rBase * 0.66, spH * 0.56],
            [sp.rTop * 1.24, spH * 0.86],
            [sp.rTop, spH],
            [sp.rTop * 0.58, spH * 0.96],
            [0, spH * 0.90]
        ], lodSeg(14, 10), [1.04, 1.0, 0.96], 36);
        const spireMesh = markNamedPart(makeMesh(`mound_spire_${i + 1}`, spGeo, i % 2 === 0 ? matClay : matCrust));
        spireMesh.position.set(sx, apronY + 0.01 * S, sz);
        spireMesh.rotation.set(Math.sin(sp.ang) * sp.tilt, sp.ang, -Math.cos(sp.ang) * sp.tilt);
        animGroup.add(spireMesh);
        spireMeshes.push(spireMesh);

        const collarGeo = makeSmoothBlob(sp.rBase * 0.96, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.12, scaleY: 0.42, scaleZ: 1.08, seed: 50 + i
        });
        const collarMesh = makeMesh(`mound_spire_collar_${i + 1}`, collarGeo, matCrust);
        collarMesh.position.set(sx, apronY + 0.10 * S, sz);
        animGroup.add(collarMesh);

        const topOffX = sx + Math.cos(sp.ang) * Math.sin(sp.tilt) * spH;
        const topOffZ = sz + Math.sin(sp.ang) * Math.sin(sp.tilt) * spH;
        const topOffY = apronY + Math.cos(sp.tilt) * spH;
        if (i === 0) perchPos = [topOffX, topOffY + 0.04 * S, topOffZ];

        const capGeo = makeLatheProfile([
            [0, 0],
            [sp.rTop * 0.72, 0],
            [sp.rTop * 0.68, 0.05 * S],
            [0, 0.05 * S]
        ], lodSeg(10, 8));
        const capMesh = makeMesh(`mound_spire_vent_${i + 1}`, capGeo, matVentDark, false);
        capMesh.position.set(topOffX, topOffY - 0.04 * S, topOffZ);
        animGroup.add(capMesh);

        if (sp.hasGlow) {
            const spGlow = makeMesh(`mound_spire_spore_${i + 1}`, sporeGeo, matSporeGlow, false);
            spGlow.scale.setScalar(0.55);
            spGlow.position.set(topOffX, topOffY - 0.01 * S, topOffZ);
            animGroup.add(spGlow);
        }
    }
    sporeGeo.dispose();

    // 6. Front Primary Burrow Arch, Rear Ventilation Arch & Side Mud Tunnel
    const fArchPts = [
        [-0.24 * S, apronY + 0.02 * S, L.rCoreBase * 0.98],
        [-0.21 * S, apronY + 0.34 * S, L.rCoreBase * 0.94],
        [0, apronY + 0.48 * S, L.rCoreBase * 0.90],
        [0.21 * S, apronY + 0.34 * S, L.rCoreBase * 0.94],
        [0.24 * S, apronY + 0.02 * S, L.rCoreBase * 0.98]
    ];
    const fArchMesh = markNamedPart(makeMesh('mound_front_burrow_arch', makeTaperedTube(fArchPts, [0.11 * S, 0.10 * S, 0.12 * S, 0.10 * S, 0.11 * S], 10, 8, { capEnds: true }), matCrust));
    animGroup.add(fArchMesh);

    const fCavGeo = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.55, seed: 61 });
    const fCavMesh = makeMesh('mound_front_burrow_cavity', fCavGeo, matVentDark, false);
    fCavMesh.position.set(0, apronY + 0.22 * S, L.rCoreBase * 0.92);
    animGroup.add(fCavMesh);

    const fGlowGeo = makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.1, scaleY: 0.7, scaleZ: 0.7, seed: 62 });
    const fGlowMesh = makeMesh('mound_front_burrow_glow', fGlowGeo, matSporeGlow, false);
    fGlowMesh.position.set(0, apronY + 0.14 * S, L.rCoreBase * 0.95);
    animGroup.add(fGlowMesh);

    const rArchPts = [
        [-0.18 * S, apronY + 0.04 * S, -L.rCoreBase * 0.92],
        [-0.14 * S, apronY + 0.28 * S, -L.rCoreBase * 0.88],
        [0, apronY + 0.38 * S, -L.rCoreBase * 0.85],
        [0.14 * S, apronY + 0.28 * S, -L.rCoreBase * 0.88],
        [0.18 * S, apronY + 0.04 * S, -L.rCoreBase * 0.92]
    ];
    const rArchMesh = makeMesh('mound_rear_vent_arch', makeTaperedTube(rArchPts, [0.09 * S, 0.08 * S, 0.095 * S, 0.08 * S, 0.09 * S], 8, 7, { capEnds: true }), matCrust);
    animGroup.add(rArchMesh);

    const rCavMesh = makeMesh('mound_rear_vent_cavity', fCavGeo, matVentDark, false);
    rCavMesh.scale.setScalar(0.75);
    rCavMesh.position.set(0, apronY + 0.19 * S, -L.rCoreBase * 0.86);
    animGroup.add(rCavMesh);
    fCavGeo.dispose();

    const tunnelPts = [
        [-L.rCoreBase * 0.98, apronY + 0.10 * S, 0.12 * S],
        [-L.rCoreBase * 0.84, apronY + 0.56 * S, 0.04 * S],
        [-L.rCoreMid * 0.98, apronY + 1.04 * S, -0.10 * S],
        [-L.rCoreMid * 0.82, apronY + 1.46 * S, -0.16 * S]
    ];
    const tunnelMesh = makeMesh('mound_side_mud_tunnel', makeTaperedTube(tunnelPts, [0.075 * S, 0.068 * S, 0.058 * S, 0.042 * S], 10, 7, { capEnds: true }), matCrust);
    animGroup.add(tunnelMesh);

    // 7. Embedded Ironstone / Mica Mineral Nodules (ensures >= 0.22 PBR roughness spread on all presets)
    const noduleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.0, seed: 73 })));
    for (const [ni, nx, ny, nz] of [
        [1, 0.58 * S, apronY + 0.14 * S, 0.86 * S],
        [2, -0.66 * S, apronY + 0.12 * S, -0.74 * S]
    ]) {
        const nod = makeMesh(`mound_mineral_nodule_${ni}`, noduleGeo, matMineral);
        nod.position.set(nx, ny, nz);
        nod.rotation.set(rand() * 0.6, rand() * 3.1, rand() * 0.5);
        animGroup.add(nod);
    }
    noduleGeo.dispose();

    // 8. Optional Asymmetric Gnarled Savanna Acacia Sapling, Chiseled Boulders & Dry Grass Clumps
    if (L.hasAcaciaAndRocks) {
        const treeX = 0.98 * S;
        const treeZ = -0.68 * S;
        const acaciaTree = makeBranchingTree('mound_acacia_tree', matBark, {
            trunkHeight: 1.38 * S, baseRadius: 0.095 * S, rootFlare: 1.55,
            branchCount: 4, subBranches: 1, lean: 0.16, seed: 89
        });
        acaciaTree.group.position.set(treeX, apronY + 0.01 * S, treeZ);
        acaciaTree.group.rotation.y = 0.65;
        markNamedPart(acaciaTree.group);
        animGroup.add(acaciaTree.group);

        const tips = acaciaTree.branchTips.length ? acaciaTree.branchTips : [
            { pos: [0.16 * S, 1.48 * S, 0.04 * S], radius: 0.34 * S },
            { pos: [-0.22 * S, 1.42 * S, -0.08 * S], radius: 0.30 * S },
            { pos: [0.02 * S, 1.56 * S, 0.18 * S], radius: 0.28 * S }
        ];
        const capCount = Math.min(4, tips.length);
        for (let ci = 0; ci < capCount; ci++) {
            const tip = tips[ci];
            const puffGeo = makeSmoothBlob(0.32 * S, {
                wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.48, scaleY: 0.44, scaleZ: 1.32, seed: 101 + ci
            });
            const puff = makeMesh(`acacia_canopy_${ci + 1}`, puffGeo, matCanopy);
            puff.position.set(tip.pos[0], tip.pos[1] + 0.05 * S, tip.pos[2]);
            acaciaTree.group.add(puff);
        }

        const boulderSpecs = [
            { x: -1.06 * S, z: 0.64 * S, r: 0.26 * S, sx: 1.28, sy: 0.72, sz: 1.04, seed: 111 },
            { x: 0.94 * S, z: 0.76 * S, r: 0.21 * S, sx: 1.15, sy: 0.68, sz: 0.96, seed: 112 },
            { x: -0.96 * S, z: -0.78 * S, r: 0.24 * S, sx: 1.22, sy: 0.76, sz: 1.10, seed: 113 }
        ];
        for (let bi = 0; bi < boulderSpecs.length; bi++) {
            const b = boulderSpecs[bi];
            const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
                wSeg: 7, hSeg: 6, amp: 0.15, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed
            })));
            const bMesh = makeMesh(`savanna_boulder_${bi + 1}`, bGeo, matRock);
            bMesh.position.set(b.x, apronY + b.r * b.sy * 0.56, b.z);
            bMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
            animGroup.add(bMesh);
        }

        for (const [gi, gx, gz, gw, gh] of [
            [1, -0.58 * S, 1.16 * S, 0.34 * S, 0.36 * S],
            [2, 0.64 * S, 1.10 * S, 0.30 * S, 0.32 * S],
            [3, 1.18 * S, 0.06 * S, 0.36 * S, 0.38 * S],
            [4, -0.44 * S, -1.16 * S, 0.32 * S, 0.34 * S]
        ]) {
            const clump = makeGroundFoliageClump(`savanna_grass_${gi}`, matGrass, {
                blades: 5, width: gw, height: gh, tiltDeg: 20, shadow: false
            });
            clump.position.set(gx, apronY + 0.01 * S, gz);
            clump.rotation.y = gi * 1.15;
            animGroup.add(clump);
        }

        addAutoCollider(acaciaTree.group, { name: 'col_acacia_tree', type: 'box', parentNode: animGroup, layer: 'foliage' });
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, apronY + 0.02 * S, L.rCoreBase * 1.14], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [-0.02 * S, mainTopY + 0.18 * S, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, perchPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_mound_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spireMeshes, { name: 'col_mound_body', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}