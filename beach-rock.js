// Asset: beach_rock | Pack: tropical_island | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'beach_rock',
    name: 'Coastal Beach Rock',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'coastal_diorama', 'night_bioluminescence'],
    sceneTags: ['rock', 'beach', 'coastal', 'boulder', 'tidepool', 'tropical', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_granite', options: ['coastal_granite', 'volcanic_basalt', 'coral_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasTidepoolAndDriftwood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coastal Granite', values: { colorway: 'coastal_granite', accentColor: '', rockHeight: 1.0, hasTidepoolAndDriftwood: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Tide Boulder', values: { colorway: 'coastal_granite', accentColor: '', rockHeight: 0.75, hasTidepoolAndDriftwood: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Volcanic Sea Crag', values: { colorway: 'volcanic_basalt', accentColor: '', rockHeight: 1.3, hasTidepoolAndDriftwood: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Cove', values: { colorway: 'volcanic_basalt', accentColor: '#00E5FF', rockHeight: 1.05, hasTidepoolAndDriftwood: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Limestone Outcrop', values: { colorway: 'coral_limestone', accentColor: '#FF7058', rockHeight: 1.15, hasTidepoolAndDriftwood: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_palm_tree', 'wooden_beach_pier', 'pirate_treasure_chest', 'coastal_coral_reef'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeLatheProfile,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_granite', 'volcanic_basalt', 'coral_limestone'], 'coastal_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.75, 1.3, 1.0);
    const hasTidepoolAndDriftwood = options.hasTidepoolAndDriftwood !== undefined ? Boolean(options.hasTidepoolAndDriftwood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, hasTidepoolAndDriftwood, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coastal_granite: {
            rockDry: '#858E98', rockWet: '#4C5662', sand: '#E4C88E',
            barnacle: '#D9D2C5', moss: '#4E9A48', shell: '#F4DFC8',
            driftwood: '#9A7858', water: '#4ECAE8', starfish: '#F26B4E', glow: '#00E5FF'
        },
        volcanic_basalt: {
            rockDry: '#4E535E', rockWet: '#2B3038', sand: '#C7B08A',
            barnacle: '#C4BFB6', moss: '#3B8449', shell: '#E8D5C4',
            driftwood: '#78604A', water: '#34B8D9', starfish: '#FF7D45', glow: '#00E5FF'
        },
        coral_limestone: {
            rockDry: '#C5B8A3', rockWet: '#7E7464', sand: '#ECD8A8',
            barnacle: '#EFE8DA', moss: '#58A852', shell: '#FADBD2',
            driftwood: '#A68868', water: '#5AD6E0', starfish: '#FF6B78', glow: '#5BFFB5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_granite;
    const accentHex = resolveHex(accentColor, pal.starfish);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        H: rockHeight * S,
        rSand: 1.38 * S,
        sandH: 0.16 * S,
        heroX: -0.06 * S,
        heroZ: -0.08 * S,
        heroPeakY: (0.16 + 1.18 * rockHeight) * S,
        flankLX: -0.68 * S,
        flankLZ: 0.24 * S,
        flankRX: 0.66 * S,
        flankRZ: -0.18 * S,
        poolX: -0.44 * S,
        poolZ: 0.62 * S,
        rPool: 0.36 * S
    });

    const matSand = makeMat('mat_beach_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.0,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.0, weathering: 'subtle'
    });
    const matRockDry = makeMat('mat_rock_dry', 'stone_mineral', {
        color: pal.rockDry, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04, weathering: roleProfile.weatheringPreset
    });
    const matRockWet = makeMat('mat_rock_wet', 'stone_mineral', {
        color: pal.rockWet, roughness: 0.34, metalness: 0.06,
        microKind: 'stone', aoMode: 'cool', aoBottom: 0.56, aoTop: 0.98
    });
    const matBarnacle = makeMat('mat_beach_barnacle', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_beach_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.0, aoMode: 'warm', aoBottom: 0.64
    });
    const matShell = makeMat('mat_beach_shell', 'organic_skin', {
        color: pal.shell, roughness: 0.42, metalness: 0.05, aoMode: 'warm'
    });
    const matDriftwood = makeMat('mat_beach_driftwood', 'wood_natural', {
        color: pal.driftwood, roughness: 0.76, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matStarfish = makeMat('mat_beach_starfish', 'cloth_accent', {
        color: accentHex, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matGrass = makeMat('mat_beach_grass', 'primary_surface', {
        color: '#52A447', roughness: 0.72, metalness: 0.0,
        map: makeFoliageAlphaTexture('grass_tuft', { baseColor: '#3B7F3A', tipColor: '#76C456' }),
        alphaTest: 0.35, side: THREE.DoubleSide, aoBottom: 0.48
    });
    const matWater = makeMat('mat_tidepool_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tidepool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_granite;
        const aHex = rHex(applied.accentColor, p.starfish);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beach_sand) matByName.mat_beach_sand.color.set(p.sand);
        if (matByName.mat_rock_dry) matByName.mat_rock_dry.color.set(p.rockDry);
        if (matByName.mat_rock_wet) matByName.mat_rock_wet.color.set(p.rockWet);
        if (matByName.mat_beach_barnacle) matByName.mat_beach_barnacle.color.set(p.barnacle);
        if (matByName.mat_beach_moss) matByName.mat_beach_moss.color.set(p.moss);
        if (matByName.mat_beach_shell) matByName.mat_beach_shell.color.set(p.shell);
        if (matByName.mat_beach_driftwood) matByName.mat_beach_driftwood.color.set(p.driftwood);
        if (matByName.mat_beach_starfish) matByName.mat_beach_starfish.color.set(aHex);
        if (matByName.mat_tidepool_water) matByName.mat_tidepool_water.color.set(p.water);
        if (matByName.mat_tidepool_glow) {
            matByName.mat_tidepool_glow.color.set(gHex);
            setDayEmissive(matByName.mat_tidepool_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_tidepool_glow, gHex, 1.55);
        }
    });

    // 1. Grounded Sand Cushion Base (flat bottom at y = 0)
    const sandGeo = makeLatheProfile([
        [0, 0],
        [L.rSand * 0.96, 0],
        [L.rSand, L.sandH * 0.36],
        [L.rSand * 0.90, L.sandH * 0.78],
        [L.rSand * 0.56, L.sandH * 0.96],
        [0, L.sandH]
    ], 24, [1.08, 1.0, 0.94]);
    const sandBase = markNamedPart(makeMesh('beach_sand_mound', sandGeo, matSand));
    sandBase.position.set(0, 0, 0);
    animGroup.add(sandBase);

    // 2. Wet Tidal Apron Collar (glossy lower waterline stone)
    const wetCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.34 * S, 0.16 * S, -0.18 * S], b: [0.36 * S, 0.18 * S, 0.08 * S], r: 0.42 * S },
        { op: 'add', pos: [0.05 * S, 0.22 * S, -0.26 * S], r: 0.40 * S },
        { op: 'add', pos: [-0.28 * S, 0.15 * S, 0.14 * S], r: 0.34 * S }
    ], { resolution: 16, blend: 0.14 * S, noiseAmp: 0.025 * S, noiseFreq: 2.8, seed: 11 })), 0.12, 0.35);
    const wetCollar = markNamedPart(makeMesh('beach_rock_wet_base', wetCollarGeo, matRockWet));
    wetCollar.position.set(L.heroX, 0.04 * S, L.heroZ);
    animGroup.add(wetCollar);

    // 3. Primary Hero Sea-Eroded Boulder (porous chiseled coastal monolith)
    const heroRawGeo = makeImplicitBlob([
        { op: 'add', a: [-0.14 * S, 0.28 * S, -0.12 * S], b: [-0.04 * S, 0.28 * S + 0.78 * L.H, -0.06 * S], r: 0.46 * S },
        { op: 'add', a: [0.18 * S, 0.26 * S, -0.06 * S], b: [0.28 * S, 0.26 * S + 0.50 * L.H, 0.06 * S], r: 0.36 * S },
        { op: 'add', pos: [-0.22 * S, 0.24 * S + 0.44 * L.H, 0.12 * S], r: 0.34 * S },
        { op: 'add', pos: [0.06 * S, 0.24 * S + 0.32 * L.H, -0.34 * S], r: 0.36 * S },
        { op: 'sub', pos: [0.24 * S, 0.22 * S + 0.26 * L.H, 0.30 * S], r: 0.22 * S },
        { op: 'sub', pos: [-0.30 * S, 0.24 * S + 0.56 * L.H, -0.22 * S], r: 0.20 * S }
    ], { resolution: 20, blend: 0.15 * S, noiseAmp: 0.03 * S, noiseFreq: 2.4, creaseAO: 0.34, seed: 42 });
    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(heroRawGeo), 0.15, 0.34);
    const heroRock = markNamedPart(makeMesh('beach_rock_hero', heroGeo, matRockDry));
    heroRock.position.set(L.heroX, 0.02 * S, L.heroZ);
    animGroup.add(heroRock);

    // 4. Secondary Flanking Boulders & Back-3/4 Crag Massing
    const flankLGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.10 * S, 0.18 * S, -0.04 * S], b: [0.12 * S, 0.18 * S + 0.34 * L.H, 0.06 * S], r: 0.28 * S },
        { op: 'add', pos: [-0.14 * S, 0.16 * S, 0.12 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.10 * S, 0.18 * S + 0.22 * L.H, 0.22 * S], r: 0.14 * S }
    ], { resolution: 15, blend: 0.10 * S, noiseAmp: 0.024 * S, noiseFreq: 3.1, seed: 19 })), 0.14, 0.35);
    const flankL = markNamedPart(makeMesh('beach_rock_flank_l', flankLGeo, matRockDry));
    flankL.position.set(L.flankLX, 0.03 * S, L.flankLZ);
    flankL.rotation.set(0.05, 0.42, -0.06);
    animGroup.add(flankL);

    const flankRGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.36 * S, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.3, scaleX: 1.18, scaleY: 0.88 * rockHeight, scaleZ: 1.05, seed: 27
    })), 0.14, 0.35);
    const flankR = markNamedPart(makeMesh('beach_rock_flank_r', flankRGeo, matRockDry));
    flankR.position.set(L.flankRX, L.sandH + 0.18 * L.H, L.flankRZ);
    flankR.rotation.set(-0.04, -0.35, 0.08);
    animGroup.add(flankR);

    const rearLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.42 * L.H, 0.52 * S, 0.10 * S, 2, 2.35, 0.84), 0.12, 0.36);
    const rearLedge = markNamedPart(makeMesh('beach_rock_rear_ledge', rearLedgeGeo, matRockWet));
    rearLedge.position.set(-0.22 * S, L.sandH + 0.16 * L.H, -0.64 * S);
    rearLedge.rotation.set(-0.06, 0.28, 0.05);
    animGroup.add(rearLedge);

    const frontShelfGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.28 * S, {
        wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.6, scaleX: 1.32, scaleY: 0.56, scaleZ: 1.12, seed: 53
    })), 0.13, 0.36);
    const frontShelf = markNamedPart(makeMesh('beach_rock_front_shelf', frontShelfGeo, matRockWet));
    frontShelf.position.set(0.46 * S, L.sandH + 0.08 * S, 0.44 * S);
    frontShelf.rotation.set(0.06, -0.22, -0.04);
    animGroup.add(frontShelf);

    // 5. Vinyl Moss Cushions (Top-Down & Back-3/4 Focal Accents)
    const mossGeo1 = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.10, seed: 61 });
    const moss1 = markNamedPart(makeMesh('beach_moss_cap_1', mossGeo1, matMoss));
    moss1.position.set(-0.14 * S, 0.24 * S + 0.88 * L.H, -0.14 * S);
    moss1.rotation.set(-0.08, 0.32, 0.10);
    animGroup.add(moss1);

    const mossGeo2 = makeSmoothBlob(0.16 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.25, scaleY: 0.48, scaleZ: 1.05, seed: 67 });
    const moss2 = makeMesh('beach_moss_cap_2', mossGeo2, matMoss);
    moss2.position.set(0.18 * S, 0.24 * S + 0.62 * L.H, -0.28 * S);
    moss2.rotation.set(0.12, -0.45, -0.08);
    animGroup.add(moss2);

    // 6. Watertight Barnacle Clusters on Wet Flanks
    const rBarnacle = 0.052 * S;
    const barnacleGeo = makeLatheProfile([
        [0, 0],
        [rBarnacle, 0],
        [rBarnacle * 0.84, 0.022 * S],
        [rBarnacle * 0.58, 0.046 * S],
        [rBarnacle * 0.34, 0.044 * S],
        [0, 0.026 * S]
    ], 10);
    const barnacleSpots = [
        [0.34 * S, L.sandH + 0.14 * S, 0.32 * S, 0.45, 0.2, -0.55, 1.0],
        [0.41 * S, L.sandH + 0.11 * S, 0.26 * S, 0.35, 0.5, -0.48, 0.78],
        [-0.44 * S, L.sandH + 0.16 * S, 0.36 * S, 0.52, -0.3, 0.42, 0.92],
        [-0.50 * S, L.sandH + 0.12 * S, 0.31 * S, 0.42, -0.5, 0.36, 0.72],
        [0.08 * S, L.sandH + 0.18 * S, -0.52 * S, -0.58, 0.1, 0.18, 0.86]
    ];
    for (let i = 0; i < barnacleSpots.length; i++) {
        const [bx, by, bz, rx, ry, rz, bScale] = barnacleSpots[i];
        const b = makeMesh(`beach_barnacle_${i + 1}`, barnacleGeo, matBarnacle);
        b.position.set(bx, by, bz);
        b.rotation.set(rx, ry, rz);
        b.scale.setScalar(bScale);
        animGroup.add(b);
    }
    barnacleGeo.dispose();

    // 7. Grounded Beach Pebbles & Spiral Seashell
    const pebbleGeo = makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.28, scaleY: 0.62, scaleZ: 1.04, seed: 73 });
    const pebbleSpots = [
        [0.88 * S, L.sandH * 0.78, 0.32 * S, 1.15, 0.4],
        [0.74 * S, L.sandH * 0.82, 0.58 * S, 0.85, 1.2],
        [-0.86 * S, L.sandH * 0.76, -0.36 * S, 1.05, 2.1],
        [-0.58 * S, L.sandH * 0.80, -0.78 * S, 0.92, 0.9],
        [0.42 * S, L.sandH * 0.78, -0.82 * S, 1.10, 2.7]
    ];
    for (let i = 0; i < pebbleSpots.length; i++) {
        const [px, py, pz, pScale, pYaw] = pebbleSpots[i];
        const peb = makeMesh(`beach_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matRockDry : matRockWet);
        peb.position.set(px, py, pz);
        peb.rotation.set((rand() - 0.5) * 0.12, pYaw, (rand() - 0.5) * 0.12);
        peb.scale.setScalar(pScale);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const shellGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0.008 * S],
        [0.068 * S, 0.048 * S],
        [0.056 * S, 0.095 * S],
        [0.036 * S, 0.135 * S],
        [0.018 * S, 0.168 * S],
        [0, 0.190 * S]
    ], 12);
    const shell = markNamedPart(makeMesh('beach_conch_shell', shellGeo, matShell));
    shell.position.set(0.22 * S, L.sandH * 0.96, 0.78 * S);
    shell.rotation.set(Math.PI * 0.44, 0.55, -0.18);
    animGroup.add(shell);

    // 8. Structure Toggle: Tidepool, Bioluminescent Sea-Glass, Driftwood, Starfish & Sea-Grass
    if (hasTidepoolAndDriftwood) {
        const poolRimGeo = makeLatheProfile([
            [0, 0],
            [L.rPool * 1.12, 0],
            [L.rPool * 1.16, 0.045 * S],
            [L.rPool * 1.02, 0.092 * S],
            [L.rPool * 0.82, 0.088 * S],
            [L.rPool * 0.74, 0.032 * S],
            [0, 0.028 * S]
        ], 18, [1.14, 1.0, 0.92]);
        const poolRim = markNamedPart(makeMesh('tidepool_rim', poolRimGeo, matRockWet));
        poolRim.position.set(L.poolX, L.sandH * 0.56, L.poolZ);
        animGroup.add(poolRim);

        const waterGeo = makeLatheProfile([
            [0, 0],
            [L.rPool * 0.88, 0],
            [L.rPool * 0.86, 0.018 * S],
            [0, 0.020 * S]
        ], 18, [1.14, 1.0, 0.92]);
        const waterDisc = markNamedPart(makeMesh('tidepool_water', waterGeo, matWater, false));
        waterDisc.position.set(L.poolX, L.sandH * 0.56 + 0.056 * S, L.poolZ);
        animGroup.add(waterDisc);

        const seaGlassGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.0, seed: 89 });
        for (const [gi, gx, gz, gs] of [
            [1, L.poolX - 0.09 * S, L.poolZ + 0.04 * S, 1.0],
            [2, L.poolX + 0.08 * S, L.poolZ - 0.05 * S, 0.82],
            [3, L.poolX + 0.01 * S, L.poolZ + 0.09 * S, 0.70]
        ]) {
            const sg = makeMesh(`tidepool_glow_pebble_${gi}`, seaGlassGeo, matGlow, false);
            sg.position.set(gx, L.sandH * 0.56 + 0.044 * S, gz);
            sg.scale.setScalar(gs);
            animGroup.add(sg);
        }
        seaGlassGeo.dispose();

        const driftMainGeo = makeTaperedTube([
            [0.34 * S, L.sandH + 0.34 * L.H, 0.18 * S],
            [0.64 * S, L.sandH + 0.24 * S, 0.44 * S],
            [0.92 * S, L.sandH + 0.07 * S, 0.64 * S],
            [1.06 * S, L.sandH * 0.72, 0.74 * S]
        ], [0.068 * S, 0.062 * S, 0.054 * S, 0.040 * S], 14, 10, { capEnds: true });
        const driftMain = markNamedPart(makeMesh('beach_driftwood_main', driftMainGeo, matDriftwood));
        animGroup.add(driftMain);

        const driftBranchGeo = makeTaperedTube([
            [0.68 * S, L.sandH + 0.21 * S, 0.47 * S],
            [0.84 * S, L.sandH + 0.31 * S, 0.34 * S],
            [0.96 * S, L.sandH + 0.36 * S, 0.24 * S]
        ], [0.036 * S, 0.026 * S, 0.015 * S], 8, 8, { capEnds: true });
        const driftBranch = makeMesh('beach_driftwood_branch', driftBranchGeo, matDriftwood);
        animGroup.add(driftBranch);

        const starPts = [];
        const rStarOuter = 0.135 * S;
        const rStarInner = 0.058 * S;
        for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2;
            const rad = k % 2 === 0 ? rStarOuter : rStarInner;
            starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.032 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 });
        const starfish = markNamedPart(makeMesh('beach_starfish', starGeo, matStarfish));
        starfish.position.set(0.46 * S, L.sandH + 0.23 * S, 0.48 * S);
        starfish.rotation.set(0.14, 0.42, -0.08);
        animGroup.add(starfish);

        for (const [ti, tx, tz, tScale, tYaw] of [
            [1, -0.82 * S, -0.14 * S, 1.0, 0.3],
            [2, 0.86 * S, -0.46 * S, 0.88, 1.4],
            [3, 0.14 * S, -0.86 * S, 0.94, 2.5]
        ]) {
            const clump = makeGroundFoliageClump(`beach_grass_clump_${ti}`, matGrass, {
                blades: 7, width: 0.30 * S * tScale, height: 0.34 * S * tScale, tiltDeg: 28
            });
            clump.position.set(tx, L.sandH * 0.72, tz);
            clump.rotation.y = tYaw;
            animGroup.add(clump);
        }
    }

    addSocket('front_entry', animGroup, [0.18 * S, L.sandH, L.rSand * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.heroX, L.heroPeakY - 0.16 * S, L.heroZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_beach_rock_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroRock, { name: 'col_beach_rock_crag', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}