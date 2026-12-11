// Asset: starfish_reef_rock | Pack: underwater | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'starfish_reef_rock',
    name: 'Starfish Reef Rock',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['underwater', 'reef', 'rock', 'starfish', 'coral', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_lagoon', options: ['coral_lagoon', 'abyssal_teal', 'sunlit_atoll'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        starfishCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasCoralAndKelp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Lagoon Reef', values: { colorway: 'coral_lagoon', accentColor: '', rockHeight: 1.0, starfishCount: 3, hasCoralAndKelp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tidepool Cobble', values: { colorway: 'sunlit_atoll', accentColor: '', rockHeight: 0.75, starfishCount: 1, hasCoralAndKelp: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Starfish Spire', values: { colorway: 'coral_lagoon', accentColor: '', rockHeight: 1.35, starfishCount: 5, hasCoralAndKelp: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Abyssal Biolum Reef', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', rockHeight: 1.05, starfishCount: 4, hasCoralAndKelp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Sunlit Crag', values: { colorway: 'sunlit_atoll', accentColor: '#FF9E2C', rockHeight: 1.2, starfishCount: 2, hasCoralAndKelp: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['brain_coral_mound', 'giant_clam_pearl', 'kelp_forest_cluster', 'sunken_anchor_reef'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, cloneGeoSafe,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox, makeSmoothBlob,
        makeImplicitBlob, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_lagoon', 'abyssal_teal', 'sunlit_atoll'], 'coral_lagoon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.75, 1.35, 1.0);
    const starfishCount = clampInt(options.starfishCount, 1, 5, 3);
    const hasCoralAndKelp = options.hasCoralAndKelp !== undefined ? Boolean(options.hasCoralAndKelp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, starfishCount, hasCoralAndKelp, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coral_lagoon: {
            sand: '#E2C285', rock: '#6D7D89', rockDark: '#485A66',
            starA: '#F26B4E', starB: '#F4A641', coral: '#E35D7A',
            kelp: '#2E8B63', shell: '#EFE6D5', glow: '#00E5FF'
        },
        abyssal_teal: {
            sand: '#8FA3A8', rock: '#48596B', rockDark: '#303F4E',
            starA: '#FF5E7E', starB: '#C76CE8', coral: '#42B3A8',
            kelp: '#1E6E64', shell: '#D8E3E8', glow: '#00E5FF'
        },
        sunlit_atoll: {
            sand: '#EED49B', rock: '#8C857B', rockDark: '#635D55',
            starA: '#F0743E', starB: '#E84F6B', coral: '#F28F5E',
            kelp: '#439C59', shell: '#FFF4E0', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_lagoon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rockHeight,
        starfishCount,
        hasCoralAndKelp,
        plinthW: 1.72 * S,
        plinthH: 0.16 * S,
        plinthD: 1.56 * S,
        rockBaseY: 0.12 * S,
        rockH: 0.86 * rockHeight * S,
        rMainRock: 0.44 * S,
        rStar: 0.18 * S,
        rCoin: 0.085 * S
    });

    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: 'none'
    });
    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_reef_rock_dark', 'secondary_trim', {
        color: pal.rockDark, roughness: 0.64, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matStarA = makeMat('mat_starfish_primary', 'organic_skin', {
        color: pal.starA, roughness: 0.44, metalness: 0.04
    });
    const matStarB = makeMat('mat_starfish_alt', 'organic_skin', {
        color: pal.starB, roughness: 0.42, metalness: 0.04
    });
    const matStarDot = makeMat('mat_starfish_dots', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.38, metalness: 0.03
    });
    const matCoral = makeMat('mat_reef_coral', 'primary_surface', {
        color: pal.coral, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone'
    });
    const matKelp = makeMat('mat_reef_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.46, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matShell = makeMat('mat_reef_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.72, metalness: 0.02, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_sunken_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBiolum = makeMat('mat_reef_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matBiolum, { pulseHz: 0.55, pulseAmpRange: [0.78, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_lagoon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_rock_dark) matByName.mat_reef_rock_dark.color.set(p.rockDark);
        if (matByName.mat_starfish_primary) matByName.mat_starfish_primary.color.set(p.starA);
        if (matByName.mat_starfish_alt) matByName.mat_starfish_alt.color.set(p.starB);
        if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
        if (matByName.mat_reef_kelp) matByName.mat_reef_kelp.color.set(p.kelp);
        if (matByName.mat_reef_shell) matByName.mat_reef_shell.color.set(p.shell);
        if (matByName.mat_reef_biolum) {
            matByName.mat_reef_biolum.color.set(g);
            setDayEmissive(matByName.mat_reef_biolum, g, 0.24);
            setNightEmissive(matByName.mat_reef_biolum, g, 1.55);
        }
    });

    // 1. Sandy seabed plinth (keeps y >= 0 for clean bottom-only alignment)
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.075 * S, 2, 2.35, 0.90);
    const plinthMesh = markNamedPart(makeMesh('reef_sand_plinth', plinthGeo, matSand));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const sandRidgeGeo = makeSmoothBlob(0.36 * S, { wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.9, scaleY: 0.24, scaleZ: 1.55, seed: 11 });
    const sandRidge = makeMesh('reef_sand_mound', sandRidgeGeo, matSand);
    sandRidge.position.set(0.04 * S, L.plinthH * 0.88, 0.03 * S);
    animGroup.add(sandRidge);

    // 2. Porous sea-eroded hero reef boulder via makeImplicitBlob (add lobes + sub tide cavities)
    const hScale = L.rockHeight;
    const heroRockGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', a: [-0.08 * S, 0.06 * S, 0.02 * S], b: [0.06 * S, 0.56 * hScale * S, -0.04 * S], r: [0.40 * S, 0.28 * S] },
        { op: 'add', a: [-0.26 * S, 0.08 * S, 0.14 * S], b: [-0.14 * S, 0.38 * hScale * S, 0.08 * S], r: [0.27 * S, 0.21 * S] },
        { op: 'add', a: [0.24 * S, 0.08 * S, -0.10 * S], b: [0.18 * S, 0.44 * hScale * S, -0.12 * S], r: [0.28 * S, 0.20 * S] },
        { op: 'add', pos: [0.04 * S, 0.68 * hScale * S, -0.02 * S], rx: 0.24 * S, ry: 0.18 * hScale * S, rz: 0.22 * S },
        { op: 'add', pos: [0.22 * S, 0.18 * S, 0.22 * S], rx: 0.22 * S, ry: 0.16 * S, rz: 0.20 * S },
        { op: 'sub', pos: [-0.14 * S, 0.24 * hScale * S, 0.30 * S], r: 0.13 * S },
        { op: 'sub', pos: [0.28 * S, 0.36 * hScale * S, 0.08 * S], r: 0.11 * S },
        { op: 'sub', pos: [-0.04 * S, 0.34 * hScale * S, -0.30 * S], r: 0.14 * S }
    ], { resolution: 24, blend: 0.12 * S, noiseAmp: 0.026 * S, noiseFreq: 3.4, creaseAO: 0.32, seed: 23 }), 0.16, 0.28);
    const heroRockMesh = markNamedPart(makeMesh('reef_hero_boulder', heroRockGeo, matRock));
    heroRockMesh.position.set(-0.02 * S, L.rockBaseY, -0.04 * S);
    animGroup.add(heroRockMesh);

    // 3. Flanking secondary boulders for strong 360-degree silhouette (front_34, back_34, top_down)
    const flankLGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.88 * hScale, scaleZ: 1.12, seed: 31 })), 0.14, 0.32);
    const flankL = markNamedPart(makeMesh('reef_flank_boulder_l', flankLGeo, matRockDark));
    flankL.position.set(0.42 * S, L.rockBaseY + 0.15 * S, 0.18 * S);
    flankL.rotation.set(0.06, 0.42, -0.14);
    animGroup.add(flankL);

    const flankRGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.22 * S, { wSeg: 12, hSeg: 9, amp: 0.12, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.18, seed: 47 }), 0.12, 0.30);
    const flankR = markNamedPart(makeMesh('reef_flank_boulder_r', flankRGeo, matRock));
    flankR.position.set(-0.46 * S, L.rockBaseY + 0.12 * S, -0.12 * S);
    flankR.rotation.set(-0.05, -0.58, 0.11);
    animGroup.add(flankR);

    const backButtressGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.26 * S, { wSeg: 12, hSeg: 9, amp: 0.13, scaleX: 1.18, scaleY: 0.94 * hScale, scaleZ: 1.05, seed: 61 }), 0.14, 0.30);
    const backButtress = markNamedPart(makeMesh('reef_back_buttress', backButtressGeo, matRockDark));
    backButtress.position.set(-0.18 * S, L.rockBaseY + 0.18 * S, -0.38 * S);
    backButtress.rotation.set(-0.12, 0.32, 0.08);
    animGroup.add(backButtress);

    // 4. Rounded seabed pebbles nestled inside plinth footprint
    const pebbleBaseGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 73 });
    const pebbleSpecs = [
        [0.54 * S, L.plinthH + 0.02 * S, 0.42 * S, 1.05, 0.4, matRock],
        [-0.50 * S, L.plinthH + 0.018 * S, 0.44 * S, 0.92, -0.8, matRockDark],
        [0.46 * S, L.plinthH + 0.02 * S, -0.44 * S, 1.12, 1.2, matRock],
        [-0.56 * S, L.plinthH + 0.016 * S, 0.16 * S, 0.82, 2.1, matRockDark]
    ];
    for (let pi = 0; pi < pebbleSpecs.length; pi++) {
        const [px, py, pz, pScale, pYaw, pMat] = pebbleSpecs[pi];
        const pGeo = cloneGeoSafe(pebbleBaseGeo);
        pGeo.scale(pScale, pScale, pScale);
        const pebble = makeMesh(`reef_pebble_${pi + 1}`, pGeo, pMat);
        pebble.position.set(px, py, pz);
        pebble.rotation.set((rand() - 0.5) * 0.1, pYaw, (rand() - 0.5) * 0.1);
        animGroup.add(pebble);
    }
    pebbleBaseGeo.dispose();

    // 5. Watertight volcanic-cone barnacles clustered on rock shoulders
    const barnacleGeo = makeLatheProfile([
        [0, 0],
        [0.058 * S, 0],
        [0.052 * S, 0.022 * S],
        [0.036 * S, 0.058 * S],
        [0.024 * S, 0.062 * S],
        [0.016 * S, 0.044 * S],
        [0, 0.042 * S]
    ], 10);
    const barnacleSpecs = [
        [0.24 * S, L.rockBaseY + 0.24 * S, 0.26 * S, 1.05, [0.42, 0.2, -0.35]],
        [0.32 * S, L.rockBaseY + 0.20 * S, 0.21 * S, 0.82, [0.35, 0.5, -0.48]],
        [-0.36 * S, L.rockBaseY + 0.19 * S, -0.02 * S, 0.95, [0.18, -0.4, 0.42]],
        [-0.24 * S, L.rockBaseY + 0.26 * S, -0.34 * S, 0.88, [-0.45, 0.1, 0.22]]
    ];
    for (let bi = 0; bi < barnacleSpecs.length; bi++) {
        const [bx, by, bz, bScale, bRot] = barnacleSpecs[bi];
        const bGeo = cloneGeoSafe(barnacleGeo);
        bGeo.scale(bScale, bScale, bScale);
        const barnacle = makeMesh(`reef_barnacle_${bi + 1}`, bGeo, matShell);
        barnacle.position.set(bx, by, bz);
        barnacle.rotation.set(bRot[0], bRot[1], bRot[2]);
        animGroup.add(barnacle);
    }
    barnacleGeo.dispose();

    // 6. Fluted scallop shell & sunken brass maritime compass medallion in the front sand cove
    const shellGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0.008 * S],
        [0.105 * S, 0.028 * S],
        [0.072 * S, 0.052 * S],
        [0.028 * S, 0.058 * S],
        [0, 0.054 * S]
    ], 12, [1.15, 0.72, 1.0]);
    const shellMesh = markNamedPart(makeMesh('reef_scallop_shell', shellGeo, matShell));
    shellMesh.position.set(-0.32 * S, L.plinthH + 0.008 * S, 0.48 * S);
    shellMesh.rotation.set(0.14, 0.45, -0.18);
    animGroup.add(shellMesh);

    const coinGeo = makeLatheProfile([
        [0, 0],
        [L.rCoin, 0],
        [L.rCoin, 0.022 * S],
        [L.rCoin * 0.90, 0.028 * S],
        [0, 0.028 * S]
    ], 16);
    const coinMesh = markNamedPart(makeMesh('reef_compass_medallion', coinGeo, matBrass));
    coinMesh.position.set(0.28 * S, L.plinthH + 0.004 * S, 0.50 * S);
    coinMesh.rotation.set(0.08, -0.35, -0.10);
    animGroup.add(coinMesh);

    const compassDecalMat = makeCanvasDecal('mat_reef_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#B8893A', primaryColor: '#FFF2C8', accentColor: '#3A4A58'
        });
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.42, clipCircle: true });
    mountSurfaceDecal('reef_compass_face', coinMesh, compassDecalMat, [L.rCoin * 1.56, L.rCoin * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });

    // 7. Bioluminescent sea-pearl crevices (localized <= 10% accent glow)
    const pearlGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 89 });
    const pearlSpots = [
        [-0.14 * S, L.rockBaseY + 0.22 * hScale * S, 0.27 * S, 1.0],
        [0.24 * S, L.rockBaseY + 0.34 * hScale * S, 0.10 * S, 0.82],
        [-0.04 * S, L.rockBaseY + 0.32 * hScale * S, -0.27 * S, 0.90]
    ];
    for (let gi = 0; gi < pearlSpots.length; gi++) {
        const [gx, gy, gz, gScale] = pearlSpots[gi];
        const pGeo = cloneGeoSafe(pearlGeo);
        pGeo.scale(gScale, gScale, gScale);
        const pearl = makeMesh(`reef_biolum_pearl_${gi + 1}`, pGeo, matBiolum, false);
        pearl.position.set(gx, gy, gz);
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    // 8. Plump vinyl-chibi 5-arm starfish built via makeImplicitBlob + dorsal bead crest
    const starPrimitives = [
        { op: 'add', pos: [0, 0.022 * S, 0], rx: 0.072 * S, ry: 0.044 * S, rz: 0.072 * S }
    ];
    for (let armIdx = 0; armIdx < 5; armIdx++) {
        const ang = (armIdx * Math.PI * 2) / 5;
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);
        starPrimitives.push({
            op: 'add',
            a: [dx * 0.03 * S, 0.018 * S, dz * 0.03 * S],
            b: [dx * L.rStar, 0.006 * S, dz * L.rStar],
            r: [0.048 * S, 0.022 * S]
        });
    }
    const baseStarGeo = makeImplicitBlob(starPrimitives, {
        resolution: 16, blend: 0.035 * S, noiseAmp: 0.004 * S, noiseFreq: 6.0, creaseAO: 0.22, seed: 101
    });
    const baseBeadGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 107 });

    // Starfish placements: [posX, posY, posZ, rotX, rotY, rotZ, scaleMul, useAltMat]
    const starPlacements = [
        [0.14 * S, L.rockBaseY + 0.34 * hScale * S, 0.26 * S, 0.96, 0.38, -0.36, 1.12, false],
        [-0.24 * S, L.rockBaseY + 0.30 * hScale * S, 0.17 * S, 0.84, -0.72, 0.44, 0.90, true],
        [0.02 * S, L.rockBaseY + 0.80 * hScale * S, -0.02 * S, 0.14, 0.55, -0.10, 0.86, false],
        [0.39 * S, L.rockBaseY + 0.28 * S, 0.18 * S, 0.32, 0.88, -0.52, 0.78, true],
        [-0.14 * S, L.rockBaseY + 0.38 * hScale * S, -0.35 * S, -0.92, 0.24, 0.28, 0.94, false]
    ];
    for (let si = 0; si < L.starfishCount; si++) {
        const [sx, sy, sz, rx, ry, rz, sMul, useAlt] = starPlacements[si];
        const sGeo = cloneGeoSafe(baseStarGeo);
        sGeo.scale(sMul, sMul, sMul);
        const starMesh = markNamedPart(makeMesh(`reef_starfish_${si + 1}`, sGeo, useAlt ? matStarB : matStarA));
        starMesh.position.set(sx, sy, sz);
        starMesh.rotation.set(rx, ry, rz);
        animGroup.add(starMesh);

        const bGeo = cloneGeoSafe(baseBeadGeo);
        bGeo.scale(sMul, sMul, sMul);
        const bead = makeMesh(`reef_starfish_crest_${si + 1}`, bGeo, matStarDot);
        bead.position.set(0, 0.048 * S * sMul, 0);
        starMesh.add(bead);
    }
    baseStarGeo.dispose();
    baseBeadGeo.dispose();

    // 9. Optional Staghorn Coral, Tube Anemones & Swaying Kelp Ribbons (structure toggle)
    if (L.hasCoralAndKelp) {
        const staghornGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.02 * S, 0.26 * S, 0.01 * S], r: [0.052 * S, 0.036 * S] },
            { op: 'add', a: [0.01 * S, 0.14 * S, 0], b: [0.15 * S, 0.34 * S, 0.06 * S], r: [0.036 * S, 0.024 * S] },
            { op: 'add', a: [0, 0.16 * S, 0], b: [-0.14 * S, 0.36 * S, -0.04 * S], r: [0.036 * S, 0.024 * S] },
            { op: 'add', a: [0.02 * S, 0.22 * S, 0.01 * S], b: [0.04 * S, 0.42 * S, -0.09 * S], r: [0.034 * S, 0.022 * S] },
            { op: 'add', a: [-0.08 * S, 0.26 * S, -0.02 * S], b: [-0.17 * S, 0.44 * S, 0.08 * S], r: [0.028 * S, 0.020 * S] }
        ], { resolution: 18, blend: 0.032 * S, noiseAmp: 0.006 * S, noiseFreq: 7.0, creaseAO: 0.26, seed: 131 });
        const staghorn = markNamedPart(makeMesh('reef_staghorn_coral', staghornGeo, matCoral));
        staghorn.position.set(-0.24 * S, L.rockBaseY + 0.34 * hScale * S, -0.14 * S);
        staghorn.rotation.set(-0.12, 0.35, 0.22);
        animGroup.add(staghorn);

        const tubeCoralGeo = makeLatheProfile([
            [0, 0],
            [0.048 * S, 0],
            [0.042 * S, 0.09 * S],
            [0.056 * S, 0.19 * S],
            [0.046 * S, 0.205 * S],
            [0.030 * S, 0.16 * S],
            [0, 0.155 * S]
        ], 12);
        const tubeSpecs = [
            [0.34 * S, L.rockBaseY + 0.18 * S, -0.16 * S, 1.15, [0.12, 0.2, -0.22]],
            [0.44 * S, L.rockBaseY + 0.15 * S, -0.10 * S, 0.88, [0.18, 0.4, -0.34]],
            [0.38 * S, L.rockBaseY + 0.14 * S, -0.25 * S, 0.78, [-0.16, 0.1, -0.26]]
        ];
        for (let ti = 0; ti < tubeSpecs.length; ti++) {
            const [tx, ty, tz, tScale, tRot] = tubeSpecs[ti];
            const tGeo = cloneGeoSafe(tubeCoralGeo);
            tGeo.scale(tScale, tScale, tScale);
            const tube = makeMesh(`reef_tube_coral_${ti + 1}`, tGeo, matCoral);
            tube.position.set(tx, ty, tz);
            tube.rotation.set(tRot[0], tRot[1], tRot[2]);
            animGroup.add(tube);

            const glowTip = makeMesh(`reef_anemone_tip_${ti + 1}`, makeSmoothBlob(0.022 * S * tScale, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 141 + ti }), matBiolum, false);
            glowTip.position.set(0, 0.17 * S * tScale, 0);
            tube.add(glowTip);
        }
        tubeCoralGeo.dispose();

        const kelp1Geo = makeTaperedTube([
            [0, 0, 0],
            [0.04 * S, 0.22 * S, -0.02 * S],
            [-0.03 * S, 0.46 * S, 0.03 * S],
            [0.05 * S, 0.68 * S, -0.04 * S],
            [0.02 * S, 0.84 * S, -0.02 * S]
        ], [0.038 * S, 0.052 * S, 0.046 * S, 0.032 * S, 0.012 * S], 14, 6, {
            profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1]
        });
        const kelp1 = markNamedPart(makeMesh('reef_kelp_ribbon_1', kelp1Geo, matKelp));
        kelp1.position.set(0.28 * S, L.rockBaseY + 0.06 * S, -0.34 * S);
        kelp1.rotation.y = 0.45;
        animGroup.add(kelp1);

        const kelp2Geo = makeTaperedTube([
            [0, 0, 0],
            [-0.05 * S, 0.18 * S, 0.03 * S],
            [0.03 * S, 0.38 * S, -0.02 * S],
            [-0.04 * S, 0.56 * S, 0.04 * S]
        ], [0.032 * S, 0.044 * S, 0.036 * S, 0.012 * S], 12, 6, {
            profile: 'ribbon', aspect: 2.1, normalHint: [1, 0, 0]
        });
        const kelp2 = makeMesh('reef_kelp_ribbon_2', kelp2Geo, matKelp);
        kelp2.position.set(-0.44 * S, L.rockBaseY + 0.05 * S, -0.28 * S);
        kelp2.rotation.y = -0.38;
        animGroup.add(kelp2);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.rockBaseY + L.rockH * 0.96, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_reef_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroRockMesh, { name: 'col_reef_boulder', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}