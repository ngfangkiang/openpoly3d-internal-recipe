// Asset: sea_urchin_cluster | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center
// Sculpted porous reef outcrop with pentamerous vinyl-chibi sea urchins, kelp & barnacles.

export const meta = {
    id: 'sea_urchin_cluster',
    name: 'Sea Urchin Cluster',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seabed_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['underwater', 'reef', 'sea_urchin', 'marine', 'coral', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_reef', options: ['amethyst_reef', 'crimson_tide', 'obsidian_abyss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        urchinCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        spineLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        hasKelpAndBarnacles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Reef Cluster',
            values: { colorway: 'amethyst_reef', accentColor: '', urchinCount: 5, spineLength: 1.0, hasKelpAndBarnacles: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tidepool Trio',
            values: { colorway: 'amethyst_reef', accentColor: '', urchinCount: 3, spineLength: 0.75, hasKelpAndBarnacles: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Giant Crimson Colony',
            values: { colorway: 'crimson_tide', accentColor: '', urchinCount: 7, spineLength: 1.3, hasKelpAndBarnacles: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Abyssal Bioluminescence',
            values: { colorway: 'obsidian_abyss', accentColor: '#00E5FF', urchinCount: 5, spineLength: 1.15, hasKelpAndBarnacles: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Red Shoal',
            values: { colorway: 'crimson_tide', accentColor: '#FF9E2C', urchinCount: 6, spineLength: 0.85, hasKelpAndBarnacles: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['coral_fan_reef', 'giant_clam_pearl', 'anemone_tidepool_rock', 'kelp_forest_clump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_reef', 'crimson_tide', 'obsidian_abyss'], 'amethyst_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const urchinCount = clampInt(options.urchinCount, 3, 7, 5);
    const spineLength = clamp(options.spineLength, 0.7, 1.35, 1.0);
    const hasKelpAndBarnacles = options.hasKelpAndBarnacles !== undefined ? Boolean(options.hasKelpAndBarnacles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, urchinCount, spineLength, hasKelpAndBarnacles, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_reef: {
            rock: '#5D6674', sand: '#D4BC8B', test: '#5A2B7E',
            spine: '#8E49C6', band: '#E892D4', barnacle: '#E6DEC8',
            kelp: '#2E8B63', glow: '#40F0FF'
        },
        crimson_tide: {
            rock: '#635B5E', sand: '#DCC495', test: '#8F2436',
            spine: '#D14552', band: '#F5B062', barnacle: '#ECE3CE',
            kelp: '#3D8C52', glow: '#FF9E2C'
        },
        obsidian_abyss: {
            rock: '#3C4454', sand: '#7D8794', test: '#252B3B',
            spine: '#3F4B68', band: '#63D6E8', barnacle: '#C4CCD4',
            kelp: '#1F6F6D', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        urchinCount,
        spineLength,
        hasKelpAndBarnacles,
        rPlinth: 0.46 * S,
        plinthH: 0.085 * S,
        rockPeakY: 0.25 * S,
        rHeroTest: 0.132 * S,
        rMedTest: 0.098 * S,
        rSmallTest: 0.072 * S,
        baseSpineLen: 0.145 * S * spineLength
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_sand_bed', 'primary_surface', {
        color: pal.sand, roughness: 0.88, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm'
    });
    const matTest = makeMat('mat_urchin_test', 'organic_skin', {
        color: pal.test, roughness: 0.44, metalness: 0.06,
        microKind: 'scales', aoMode: 'warm'
    });
    const matSpine = makeMat('mat_urchin_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.34, metalness: 0.08,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBand = makeMat('mat_urchin_band', 'cloth_accent', {
        color: pal.band, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.78, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm'
    });
    const matKelp = makeMat('mat_kelp_frond', 'organic_skin', {
        color: pal.kelp, roughness: 0.38, metalness: 0.04,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_sand_bed) matByName.mat_sand_bed.color.set(p.sand);
        if (matByName.mat_urchin_test) matByName.mat_urchin_test.color.set(p.test);
        if (matByName.mat_urchin_spine) matByName.mat_urchin_spine.color.set(p.spine);
        if (matByName.mat_urchin_band) matByName.mat_urchin_band.color.set(p.band);
        if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.kelp);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.18);
            setNightEmissive(matByName.mat_bio_glow, g, 1.45);
        }
    });

    // 1. Primary Seabed Sand Plinth & Porous Reef Outcrop (strictly y >= 0)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.92, L.plinthH * 0.82],
        [L.rPlinth * 0.72, L.plinthH],
        [0, L.plinthH * 1.04]
    ], lodSeg(18, 12), [1.06, 1.0, 0.92]);
    const plinthMesh = markNamedPart(makeMesh('seabed_sand_plinth', plinthGeo, matSand));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);

    const reefGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [-0.05 * S, 0.13 * S, 0.02 * S], rx: 0.25 * S, ry: 0.14 * S, rz: 0.22 * S },
        { op: 'add', pos: [0.16 * S, 0.10 * S, -0.05 * S], rx: 0.18 * S, ry: 0.11 * S, rz: 0.17 * S },
        { op: 'add', pos: [-0.18 * S, 0.09 * S, -0.10 * S], rx: 0.16 * S, ry: 0.10 * S, rz: 0.15 * S },
        { op: 'add', pos: [0.06 * S, 0.08 * S, 0.16 * S], rx: 0.15 * S, ry: 0.08 * S, rz: 0.14 * S },
        { op: 'sub', pos: [0.08 * S, 0.15 * S, 0.18 * S], r: 0.075 * S },
        { op: 'sub', pos: [-0.18 * S, 0.16 * S, 0.12 * S], r: 0.065 * S },
        { op: 'sub', pos: [0.14 * S, 0.15 * S, -0.18 * S], r: 0.07 * S }
    ], { resolution: 18, blend: 0.06 * S, noiseAmp: 0.018 * S, noiseFreq: 4.5, creaseAO: 0.35 }));
    const reefMesh = markNamedPart(makeMesh('porous_reef_outcrop', reefGeo, matRock));
    reefMesh.position.set(0, 0.025 * S, 0);
    animGroup.add(reefMesh);

    const boulderSpecs = [
        { name: 'reef_shelf_left', pos: [-0.26 * S, 0.095 * S, 0.10 * S], r: 0.11 * S, sx: 1.25, sy: 0.72, sz: 1.05, rot: [0.08, 0.45, -0.12] },
        { name: 'reef_shelf_rear', pos: [0.02 * S, 0.115 * S, -0.22 * S], r: 0.12 * S, sx: 1.32, sy: 0.85, sz: 0.92, rot: [-0.10, -0.35, 0.06] },
        { name: 'reef_shelf_right', pos: [0.27 * S, 0.082 * S, 0.12 * S], r: 0.095 * S, sx: 1.15, sy: 0.68, sz: 1.12, rot: [0.05, 0.92, 0.09] }
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const b = boulderSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8,
            scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 31 + i * 17
        })));
        const bMesh = makeMesh(b.name, bGeo, matRock);
        bMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bMesh.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
        animGroup.add(bMesh);
    }

    // 2. Sculpted Pentamerous Sea Urchins (Hero + Flanking Satellites)
    const urchinSpecs = [
        { id: 'hero', pos: [-0.05 * S, 0.225 * S, 0.03 * S], rot: [0.10, 0.25, -0.08], rTest: L.rHeroTest, tier: 'hero' },
        { id: 'mid_r', pos: [0.175 * S, 0.165 * S, -0.02 * S], rot: [-0.08, -0.55, -0.28], rTest: L.rMedTest, tier: 'med' },
        { id: 'mid_l', pos: [-0.215 * S, 0.145 * S, -0.10 * S], rot: [-0.16, 0.72, 0.26], rTest: L.rMedTest * 0.94, tier: 'med' },
        { id: 'juv_f', pos: [0.065 * S, 0.132 * S, 0.185 * S], rot: [0.28, -0.18, -0.06], rTest: L.rSmallTest, tier: 'small' },
        { id: 'juv_b', pos: [0.02 * S, 0.168 * S, -0.205 * S], rot: [-0.30, 0.42, 0.08], rTest: L.rSmallTest * 1.05, tier: 'small' },
        { id: 'juv_fl', pos: [-0.255 * S, 0.118 * S, 0.105 * S], rot: [0.22, 1.15, 0.24], rTest: L.rSmallTest * 0.92, tier: 'small' },
        { id: 'juv_fr', pos: [0.265 * S, 0.105 * S, 0.125 * S], rot: [0.18, -1.05, -0.26], rTest: L.rSmallTest * 0.88, tier: 'small' }
    ];

    const pearlGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 5, amp: 0.06 });
    let heroUrchinGroup = null;

    for (let ui = 0; ui < L.urchinCount; ui++) {
        const spec = urchinSpecs[ui];
        const rT = spec.rTest;
        const hT = rT * 1.14;
        const uGroup = makeGroup(`sea_urchin_${spec.id}`);
        uGroup.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        uGroup.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
        animGroup.add(uGroup);
        if (ui === 0) heroUrchinGroup = markNamedPart(uGroup);

        // Oblate echinoid test dome (watertight closed lathe)
        const testGeo = makeLatheProfile([
            [0, -hT * 0.16],
            [rT * 0.62, -hT * 0.14],
            [rT * 0.96, hT * 0.18],
            [rT * 1.00, hT * 0.46],
            [rT * 0.86, hT * 0.76],
            [rT * 0.48, hT * 0.96],
            [rT * 0.18, hT * 0.98],
            [0, hT * 0.92]
        ], lodSeg(14, 10));
        const testMesh = markNamedPart(makeMesh(`urchin_test_${spec.id}`, testGeo, matTest));
        uGroup.add(testMesh);

        // Apical periproct crown ring
        const crownGeo = makeLatheProfile([
            [0, hT * 0.90],
            [rT * 0.24, hT * 0.93],
            [rT * 0.26, hT * 1.01],
            [rT * 0.14, hT * 1.04],
            [0, hT * 0.96]
        ], lodSeg(10, 8));
        uGroup.add(makeMesh(`urchin_apex_${spec.id}`, crownGeo, matBand));

        // 5-fold pentamerous ambulacral ridge bands on hero & medium urchins
        if (spec.tier !== 'small') {
            for (let b = 0; b < 5; b++) {
                const az = (b / 5) * Math.PI * 2 + 0.15;
                const ca = Math.cos(az), sa = Math.sin(az);
                const bandPts = [
                    [ca * rT * 0.22, hT * 0.95, sa * rT * 0.22],
                    [ca * rT * 0.64, hT * 0.84, sa * rT * 0.64],
                    [ca * rT * 0.94, hT * 0.56, sa * rT * 0.94],
                    [ca * rT * 0.98, hT * 0.22, sa * rT * 0.98],
                    [ca * rT * 0.76, -hT * 0.02, sa * rT * 0.76]
                ];
                const bandGeo = makeTaperedTube(bandPts, [0.008 * S, 0.011 * S, 0.013 * S, 0.011 * S, 0.007 * S], 6, 5);
                uGroup.add(makeMesh(`urchin_band_${spec.id}_${b}`, bandGeo, matBand));
            }
        }

        // Radiating tapered spines in latitudinal rings
        const ringDefs = spec.tier === 'hero'
            ? [
                { count: 5, elevDeg: 68, lenScale: 1.05, rScale: 1.05, glowEvery: 1 },
                { count: 9, elevDeg: 40, lenScale: 0.98, rScale: 0.95, glowEvery: 3 },
                { count: 12, elevDeg: 14, lenScale: 0.82, rScale: 0.85, glowEvery: 0 }
            ]
            : spec.tier === 'med'
                ? [
                    { count: 6, elevDeg: 58, lenScale: 0.80, rScale: 0.82, glowEvery: 2 },
                    { count: 10, elevDeg: 22, lenScale: 0.68, rScale: 0.74, glowEvery: 0 }
                ]
                : [
                    { count: 4, elevDeg: 60, lenScale: 0.60, rScale: 0.66, glowEvery: 2 },
                    { count: 8, elevDeg: 20, lenScale: 0.52, rScale: 0.60, glowEvery: 0 }
                ];

        const upVec = new THREE.Vector3(0, 1, 0);
        const dirVec = new THREE.Vector3();
        let spineIdx = 0;

        for (let ri = 0; ri < ringDefs.length; ri++) {
            const rd = ringDefs[ri];
            const azPhase = ri * 0.52 + ui * 0.37;
            const sLen = L.baseSpineLen * rd.lenScale;
            const rSpineBase = 0.0135 * S * rd.rScale;
            const spineGeo = makeLatheProfile([
                [0, 0],
                [rSpineBase * 1.18, sLen * 0.06],
                [rSpineBase * 0.92, sLen * 0.16],
                [rSpineBase * 0.64, sLen * 0.52],
                [rSpineBase * 0.24, sLen * 0.86],
                [0, sLen]
            ], lodSeg(6, 5));

            for (let si = 0; si < rd.count; si++) {
                const az = azPhase + (si / rd.count) * Math.PI * 2 + (rand() - 0.5) * 0.16;
                const elev = (rd.elevDeg + (rand() - 0.5) * 7.5) * Math.PI / 180;
                const cosE = Math.cos(elev), sinE = Math.sin(elev);
                dirVec.set(Math.cos(az) * cosE, sinE, Math.sin(az) * cosE).normalize();

                // Anchor inside test shell by 0.016 * S so spines never float
                const anchorX = dirVec.x * (rT * 0.82);
                const anchorY = hT * 0.42 + dirVec.y * (hT * 0.44);
                const anchorZ = dirVec.z * (rT * 0.82);

                const spineMesh = makeMesh(`urchin_spine_${spec.id}_${spineIdx}`, spineGeo, matSpine);
                spineMesh.position.set(anchorX, anchorY, anchorZ);
                spineMesh.quaternion.setFromUnitVectors(upVec, dirVec);
                uGroup.add(spineMesh);

                if (rd.glowEvery > 0 && si % rd.glowEvery === 0) {
                    const tipPearl = makeMesh(`urchin_tip_${spec.id}_${spineIdx}`, pearlGeo, matGlow, false);
                    tipPearl.position.set(
                        anchorX + dirVec.x * (sLen * 0.94),
                        anchorY + dirVec.y * (sLen * 0.94),
                        anchorZ + dirVec.z * (sLen * 0.94)
                    );
                    uGroup.add(tipPearl);
                }
                spineIdx++;
            }
            spineGeo.dispose();
        }
    }

    // 3. Tertiary Bioluminescent Reef Polyps nestled in rock crevices
    const polypCoords = [
        [0.09 * S, 0.185 * S, 0.10 * S],
        [-0.14 * S, 0.175 * S, 0.11 * S],
        [0.12 * S, 0.165 * S, -0.14 * S],
        [-0.08 * S, 0.155 * S, -0.16 * S]
    ];
    for (let pi = 0; pi < polypCoords.length; pi++) {
        const p = polypCoords[pi];
        const polyp = makeMesh(`reef_bio_polyp_${pi}`, pearlGeo, matGlow, false);
        polyp.position.set(p[0], p[1], p[2]);
        polyp.scale.set(1.25, 0.95, 1.25);
        animGroup.add(polyp);
    }
    pearlGeo.dispose();

    // 4. Optional Hero Asymmetric Sea-Kelp Fronds & Calcareous Barnacles
    if (L.hasKelpAndBarnacles) {
        const kelpSpecs = [
            {
                name: 'kelp_frond_tall',
                pts: [
                    [-0.24 * S, 0.08 * S, -0.16 * S],
                    [-0.28 * S, 0.21 * S, -0.20 * S],
                    [-0.25 * S, 0.34 * S, -0.17 * S],
                    [-0.31 * S, 0.45 * S, -0.21 * S]
                ],
                radii: [0.014 * S, 0.022 * S, 0.018 * S, 0.005 * S]
            },
            {
                name: 'kelp_frond_mid',
                pts: [
                    [-0.20 * S, 0.09 * S, -0.19 * S],
                    [-0.18 * S, 0.19 * S, -0.25 * S],
                    [-0.22 * S, 0.30 * S, -0.27 * S],
                    [-0.19 * S, 0.38 * S, -0.23 * S]
                ],
                radii: [0.012 * S, 0.019 * S, 0.015 * S, 0.004 * S]
            },
            {
                name: 'kelp_frond_side',
                pts: [
                    [0.24 * S, 0.08 * S, -0.14 * S],
                    [0.29 * S, 0.18 * S, -0.18 * S],
                    [0.27 * S, 0.28 * S, -0.15 * S],
                    [0.32 * S, 0.34 * S, -0.19 * S]
                ],
                radii: [0.011 * S, 0.017 * S, 0.013 * S, 0.004 * S]
            }
        ];
        const holdfastGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.2 });
        for (let ki = 0; ki < kelpSpecs.length; ki++) {
            const ks = kelpSpecs[ki];
            const kGeo = makeTaperedTube(ks.pts, ks.radii, 10, 6, {
                profile: 'ribbon', aspect: 3.2, normalHint: [0.2, 0, 1]
            });
            animGroup.add(markNamedPart(makeMesh(ks.name, kGeo, matKelp)));
            const hf = makeMesh(`kelp_holdfast_${ki}`, holdfastGeo, matKelp);
            hf.position.set(ks.pts[0][0], ks.pts[0][1], ks.pts[0][2]);
            animGroup.add(hf);
        }
        holdfastGeo.dispose();

        // Volcano-shaped calcareous barnacle clusters
        const rBarn = 0.028 * S;
        const barnGeo = makeLatheProfile([
            [0, 0],
            [rBarn, 0],
            [rBarn * 0.92, rBarn * 0.45],
            [rBarn * 0.62, rBarn * 1.05],
            [rBarn * 0.44, rBarn * 1.12],
            [rBarn * 0.32, rBarn * 0.72],
            [0, rBarn * 0.68]
        ], lodSeg(8, 6));
        const barnSpots = [
            [0.21 * S, 0.088 * S, 0.18 * S, 1.15, [0.16, 0.2, -0.18]],
            [0.25 * S, 0.075 * S, 0.21 * S, 0.85, [0.22, -0.4, -0.24]],
            [-0.14 * S, 0.095 * S, 0.23 * S, 1.05, [0.24, 0.5, 0.12]],
            [-0.18 * S, 0.082 * S, 0.20 * S, 0.80, [0.18, 0.9, 0.20]],
            [0.14 * S, 0.096 * S, -0.21 * S, 1.00, [-0.22, -0.3, -0.14]],
            [-0.08 * S, 0.088 * S, 0.25 * S, 0.78, [0.26, 0.1, 0.08]]
        ];
        for (let bi = 0; bi < barnSpots.length; bi++) {
            const bs = barnSpots[bi];
            const bMesh = makeMesh(`reef_barnacle_${bi}`, barnGeo, matBarnacle);
            bMesh.position.set(bs[0], bs[1], bs[2]);
            bMesh.rotation.set(bs[4][0], bs[4][1], bs[4][2]);
            bMesh.scale.setScalar(bs[3]);
            animGroup.add(bMesh);
        }
        barnGeo.dispose();
    }

    // 5. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.02 * S, L.rPlinth + 0.05 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('tile_center', animGroup, [-0.05 * S, L.rockPeakY + 0.18 * S, 0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_urchin_cluster_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (heroUrchinGroup) {
        addAutoCollider(heroUrchinGroup, { name: 'col_urchin_hero_crown', type: 'sphere', parentNode: heroUrchinGroup, layer: 'foliage' });
    }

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