// Asset: canyon_sandstone_arch | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi stratified canyon sandstone arch with porous wind-eroded buttress,
// desert trail cairn, hanging brass lantern, 512px petroglyph stele, and desert flora.

export const meta = {
    id: 'canyon_sandstone_arch',
    name: 'Canyon Sandstone Arch',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_landmark', 'pass_through_arch', 'equippable_sockets', 'night_beacon'],
    sceneTags: ['canyon', 'sandstone', 'arch', 'desert', 'rock', 'mesa', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_mesa', options: ['red_mesa', 'ochre_canyon', 'sunbleached_dune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.8, step: 0.3 },
        archHeight: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.6, step: 0.35 },
        hasTrailCairnAndFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Red Mesa Arch',
            values: { colorway: 'red_mesa', accentColor: '', archSpan: 4.8, archHeight: 3.8, hasTrailCairnAndFlora: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Gorge Span',
            values: { colorway: 'ochre_canyon', accentColor: '', archSpan: 4.0, archHeight: 3.2, hasTrailCairnAndFlora: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Monument Arch',
            values: { colorway: 'red_mesa', accentColor: '', archSpan: 5.8, archHeight: 4.6, hasTrailCairnAndFlora: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Canyon',
            values: { colorway: 'ochre_canyon', accentColor: '#FF9E2C', archSpan: 5.1, archHeight: 4.15, hasTrailCairnAndFlora: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Weathered Natural Bridge',
            values: { colorway: 'sunbleached_dune', accentColor: '#00E5FF', archSpan: 5.5, archHeight: 3.55, hasTrailCairnAndFlora: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['desert_oasis_palm_cluster', 'canyon_sandstone_mesa', 'arid_trail_waystone', 'desert_saguaro_cactus_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_mesa', 'ochre_canyon', 'sunbleached_dune'], 'red_mesa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 4.0, 5.8, 4.8);
    const archHeight = clamp(options.archHeight, 3.2, 4.6, 3.8);
    const hasTrailCairnAndFlora = options.hasTrailCairnAndFlora !== undefined ? Boolean(options.hasTrailCairnAndFlora) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasTrailCairnAndFlora, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_mesa: {
            main: '#C6623F', strata: '#E09A6A', dark: '#8C3F2B',
            sand: '#E2C285', cactus: '#4A8E4D', timber: '#866244', glow: '#FF9E2C'
        },
        ochre_canyon: {
            main: '#CC8446', strata: '#E8BC7C', dark: '#92542D',
            sand: '#DFC58E', cactus: '#538E48', timber: '#7E5E42', glow: '#FFB732'
        },
        sunbleached_dune: {
            main: '#C9A882', strata: '#E8D5B8', dark: '#8E7358',
            sand: '#EDE0C2', cactus: '#5E8C5B', timber: '#9B846B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_mesa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanW = archSpan * S;
    const archH = archHeight * S;
    const halfSpan = spanW * 0.5;
    const plinthW = (archSpan + 2.35) * S;
    const plinthD = 3.85 * S;
    const plinthH = 0.28 * S;
    const pierLBaseX = -halfSpan * 0.92;
    const pierRBaseX = halfSpan * 0.92;
    const crownX = -0.14 * halfSpan;
    const archTopY = plinthH + archH + 0.34 * S;

    const L = strictLayout({
        S,
        spanW,
        archH,
        halfSpan,
        plinthW,
        plinthD,
        plinthH,
        bedrockRimW: plinthW + 0.24 * S,
        bedrockRimH: 0.14 * S,
        bedrockRimD: plinthD + 0.24 * S,
        pierLBaseX,
        pierRBaseX,
        pierW: 1.52 * S,
        pierD: 1.72 * S,
        crownX,
        archTopY,
        hasTrailCairnAndFlora
    });

    const matStoneMain = makeMat('mat_canyon_sandstone', 'stone_mineral', {
        color: pal.main, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matStoneStrata = makeMat('mat_canyon_strata', 'secondary_trim', {
        color: pal.strata, roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matStoneDark = makeMat('mat_canyon_bedrock', 'stone_mineral', {
        color: pal.dark, roughness: 0.92, metalness: 0.03, microKind: 'stone'
    });
    const matSand = makeMat('mat_canyon_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matCactus = makeMat('mat_canyon_cactus', 'primary_surface', {
        color: pal.cactus, roughness: 0.62, metalness: 0.02, microKind: 'bark'
    });
    const matTimber = makeMat('mat_canyon_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_canyon_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_canyon_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_mesa;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canyon_sandstone) matByName.mat_canyon_sandstone.color.set(p.main);
        if (matByName.mat_canyon_strata) matByName.mat_canyon_strata.color.set(p.strata);
        if (matByName.mat_canyon_bedrock) matByName.mat_canyon_bedrock.color.set(p.dark);
        if (matByName.mat_canyon_sand) matByName.mat_canyon_sand.color.set(p.sand);
        if (matByName.mat_canyon_cactus) matByName.mat_canyon_cactus.color.set(p.cactus);
        if (matByName.mat_canyon_timber) matByName.mat_canyon_timber.color.set(p.timber);
        if (matByName.mat_canyon_lantern_glow) {
            matByName.mat_canyon_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_canyon_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_canyon_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Desert Diorama Plinth (Bedrock Rim + Warm Sand Deck)
    const bedrockRim = markNamedPart(makeMesh(
        'canyon_bedrock_rim',
        makeRoundedBox(L.bedrockRimW, L.bedrockRimH, L.bedrockRimD, 0.06 * S, 2, 2.35),
        matStoneDark
    ));
    bedrockRim.position.set(0, L.bedrockRimH * 0.5, 0);
    animGroup.add(bedrockRim);

    const sandPlinth = markNamedPart(makeMesh(
        'canyon_sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH - 0.06 * S, L.plinthD, 0.09 * S, 2, 2.4, 0.96),
        matSand
    ));
    sandPlinth.position.set(0, L.bedrockRimH + (L.plinthH - 0.06 * S) * 0.5 - 0.03 * S, 0);
    animGroup.add(sandPlinth);

    const deckY = L.plinthH;

    // 2. Sweeping Natural Sandstone Arch Span (Asymmetric Loft with Sedimentary Facets)
    const archPts = [];
    const archSteps = 12;
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const x = L.pierLBaseX + (L.pierRBaseX - L.pierLBaseX) * t;
        const asymBias = Math.sin(t * Math.PI) * (1 - 0.16 * (t - 0.5));
        const y = deckY + 0.25 * S + Math.pow(Math.max(0, asymBias), 0.72) * (L.archH - 0.35 * S);
        const z = Math.sin(t * Math.PI * 1.15) * 0.14 * S;
        archPts.push([x, y, z]);
    }
    const rockProfile = [
        [-0.86, -0.58], [0.0, -0.72], [0.84, -0.54], [1.02, -0.05],
        [0.86, 0.56], [0.12, 0.74], [-0.76, 0.62], [-1.02, 0.08]
    ];
    const archStations = [
        { t: 0.00, profile: rockProfile, scaleX: 0.78 * S, scaleY: 0.72 * S, twistDeg: -6 },
        { t: 0.20, profile: rockProfile, scaleX: 0.64 * S, scaleY: 0.62 * S, twistDeg: 4 },
        { t: 0.38, profile: rockProfile, scaleX: 0.44 * S, scaleY: 0.52 * S, twistDeg: 8 },
        { t: 0.52, profile: rockProfile, scaleX: 0.54 * S, scaleY: 0.58 * S, twistDeg: 2 },
        { t: 0.72, profile: rockProfile, scaleX: 0.60 * S, scaleY: 0.64 * S, twistDeg: -5 },
        { t: 1.00, profile: rockProfile, scaleX: 0.84 * S, scaleY: 0.78 * S, twistDeg: 5 }
    ];
    const archSpanGeo = bakeConvexEdgeHighlight(makeLoftSurface(archPts, archStations, {
        tubularSeg: 28, radialSeg: 10, closed: false, normalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: true
    }));
    const archSpanMesh = markNamedPart(makeMesh('canyon_arch_span', archSpanGeo, matStoneMain));
    animGroup.add(archSpanMesh);

    // 3. Stratified Sedimentary Butte Piers (Left & Right Stacked Rock Tiers)
    const pierConfigs = [
        {
            side: 'left', cx: L.pierLBaseX - 0.08 * S, cz: -0.04 * S,
            tiers: [
                { w: 1.78, h: 0.56, d: 1.98, dx: -0.04, dz: 0.02, mat: matStoneDark, taper: 0.90, ry: 0.06 },
                { w: 1.56, h: 0.52, d: 1.76, dx: 0.05, dz: -0.04, mat: matStoneMain, taper: 0.88, ry: -0.04 },
                { w: 1.38, h: 0.44, d: 1.54, dx: -0.02, dz: 0.03, mat: matStoneStrata, taper: 0.92, ry: 0.05 },
                { w: 1.24, h: 0.48, d: 1.38, dx: 0.06, dz: -0.02, mat: matStoneMain, taper: 0.89, ry: -0.03 }
            ]
        },
        {
            side: 'right', cx: L.pierRBaseX + 0.06 * S, cz: 0.06 * S,
            tiers: [
                { w: 1.88, h: 0.60, d: 2.06, dx: 0.04, dz: -0.03, mat: matStoneDark, taper: 0.89, ry: -0.05 },
                { w: 1.66, h: 0.54, d: 1.82, dx: -0.05, dz: 0.04, mat: matStoneMain, taper: 0.88, ry: 0.04 },
                { w: 1.50, h: 0.46, d: 1.62, dx: 0.03, dz: -0.02, mat: matStoneStrata, taper: 0.91, ry: -0.06 },
                { w: 1.32, h: 0.54, d: 1.44, dx: -0.06, dz: 0.02, mat: matStoneMain, taper: 0.86, ry: 0.03 },
                { w: 1.18, h: 0.40, d: 1.26, dx: -0.08, dz: 0.00, mat: matStoneStrata, taper: 0.92, ry: -0.04 }
            ]
        }
    ];
    for (const pc of pierConfigs) {
        let curY = deckY - 0.05 * S;
        pc.tiers.forEach((tier, idx) => {
            const h = tier.h * S;
            const geo = bakeConvexEdgeHighlight(makeRoundedBox(
                tier.w * S, h, tier.d * S, 0.11 * S, 2, 2.32, tier.taper
            ));
            const mesh = makeMesh(`pier_${pc.side}_strata_${idx + 1}`, geo, tier.mat);
            mesh.position.set(pc.cx + tier.dx * S, curY + h * 0.5, pc.cz + tier.dz * S);
            mesh.rotation.set((rand() - 0.5) * 0.04, tier.ry, (rand() - 0.5) * 0.04);
            if (idx === 0) markNamedPart(mesh);
            animGroup.add(mesh);
            curY += h - 0.06 * S;
        });
    }

    // 4. Wind-Eroded Porous Sandstone Buttress Fin on Left Pier (makeImplicitBlob)
    const finGeo = makeImplicitBlob([
        { op: 'add', a: [-0.28 * S, 0.18 * S, -0.18 * S], b: [-0.14 * S, 1.55 * S, -0.06 * S], r: 0.44 * S },
        { op: 'add', a: [-0.14 * S, 1.45 * S, -0.06 * S], b: [0.36 * S, 1.88 * S, 0.04 * S], r: 0.34 * S },
        { op: 'add', pos: [-0.46 * S, 0.52 * S, 0.16 * S], r: 0.38 * S },
        { op: 'sub', pos: [-0.12 * S, 0.96 * S, 0.22 * S], r: 0.26 * S },
        { op: 'sub', pos: [-0.18 * S, 1.12 * S, -0.24 * S], r: 0.22 * S }
    ], { resolution: 24, blend: 0.24 * S, noiseAmp: 0.035 * S, noiseFreq: 2.2, seed: 41 });
    const windFin = markNamedPart(makeMesh('canyon_wind_eroded_fin', finGeo, matStoneMain));
    windFin.position.set(L.pierLBaseX - 0.52 * S, deckY - 0.04 * S, -0.28 * S);
    animGroup.add(windFin);

    // 5. Crown Sedimentary Capstones & Overhanging Cornice Shelves (Hero Top-Down & Back-3/4 Polish)
    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.38 * S, 1.38 * S, 0.10 * S, 2, 2.35, 0.92));
    const crownCap = markNamedPart(makeMesh('canyon_crown_capstone', crownCapGeo, matStoneStrata));
    crownCap.position.set(L.crownX + 0.18 * S, deckY + L.archH + 0.12 * S, 0.02 * S);
    crownCap.rotation.set(0.03, 0.08, -0.07);
    animGroup.add(crownCap);

    const crownRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.24 * S, 0.92 * S, 0.07 * S, 2, 2.4, 0.90));
    const crownRidge = makeMesh('canyon_crown_mesa_shelf', crownRidgeGeo, matStoneMain);
    crownRidge.position.set(L.crownX - 0.22 * S, deckY + L.archH + 0.32 * S, -0.06 * S);
    crownRidge.rotation.set(-0.02, -0.10, 0.05);
    animGroup.add(crownRidge);

    const shoulderLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.32 * S, 1.18 * S, 0.08 * S, 2, 2.35, 0.94));
    const shoulderLedge = markNamedPart(makeMesh('canyon_right_overhang_ledge', shoulderLedgeGeo, matStoneStrata));
    shoulderLedge.position.set(L.pierRBaseX - 0.28 * S, deckY + L.archH * 0.66, -0.18 * S);
    shoulderLedge.rotation.set(0.04, -0.14, 0.12);
    animGroup.add(shoulderLedge);

    // 6. Winding Desert Flagstone Trail through the Arch Opening (Clamped Inside Plinth)
    const flagSpecs = [
        [0.08, 1.32, 0.92, 0.54, 0.08, 0.08, matStoneStrata],
        [-0.14, 0.44, 1.04, 0.62, 0.09, -0.11, matStoneMain],
        [0.12, -0.46, 0.98, 0.58, 0.09, 0.14, matStoneStrata],
        [-0.08, -1.28, 0.86, 0.50, 0.08, -0.06, matStoneMain]
    ];
    flagSpecs.forEach(([fx, fz, fw, fd, fh, fry, fmat], idx) => {
        const slab = makeMesh(
            `trail_flagstone_${idx + 1}`,
            makeRoundedBox(fw * S, fh * S, fd * S, 0.03 * S, 1, 2.5),
            fmat
        );
        slab.position.set(fx * S, deckY + fh * 0.32 * S, fz * S);
        slab.rotation.y = fry;
        animGroup.add(slab);
    });

    // 7. Grounded Canyon Talus & Rear/Front Boulder Clusters (360-Degree Polish)
    const boulderSpecs = [
        [L.pierLBaseX + 0.78 * S, 0.82 * S, 0.36 * S, 1.25, 0.78, 1.05, matStoneDark],
        [L.pierLBaseX - 0.68 * S, 0.74 * S, 0.32 * S, 1.15, 0.85, 0.95, matStoneStrata],
        [L.pierLBaseX + 0.24 * S, -1.04 * S, 0.42 * S, 1.30, 0.82, 1.10, matStoneMain],
        [L.pierRBaseX - 0.74 * S, -0.96 * S, 0.38 * S, 1.20, 0.80, 1.08, matStoneDark],
        [L.pierRBaseX + 0.62 * S, -0.78 * S, 0.40 * S, 1.15, 0.90, 1.00, matStoneStrata],
        [L.pierRBaseX - 0.58 * S, 0.94 * S, 0.28 * S, 1.18, 0.72, 0.96, matStoneMain],
        [L.crownX + 0.48 * S, -0.18 * S, 0.18 * S, 1.15, 0.65, 1.00, matStoneDark]
    ];
    boulderSpecs.forEach(([bx, bz, rB, sx, sy, sz, bmat], idx) => {
        const isCrownPebble = idx === boulderSpecs.length - 1;
        const clampedX = isCrownPebble ? bx : clamp(bx, -(L.plinthW * 0.5 - rB * sx - 0.08 * S), L.plinthW * 0.5 - rB * sx - 0.08 * S, bx);
        const clampedZ = isCrownPebble ? bz : clamp(bz, -(L.plinthD * 0.5 - rB * sz - 0.08 * S), L.plinthD * 0.5 - rB * sz - 0.08 * S, bz);
        const bGeo = makeSmoothBlob(rB, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.3, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + idx * 17 });
        const bMesh = makeMesh(`canyon_talus_boulder_${idx + 1}`, bGeo, bmat);
        const by = isCrownPebble ? (deckY + L.archH + 0.28 * S) : (deckY + rB * sy * 0.52);
        bMesh.position.set(clampedX, by, clampedZ);
        bMesh.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    });

    // 8. Structure Toggle: Desert Trail Cairn, Lantern Post, Petroglyph Stele & Vinyl Desert Flora
    if (L.hasTrailCairnAndFlora) {
        // 8A. Carved Sandstone Wayfinder Stele + 512px Arid Hieroglyph Plaque (Front-Right Trail Entrance)
        const steleX = clamp(L.pierRBaseX - 0.92 * S, -(L.plinthW * 0.5 - 0.45 * S), L.plinthW * 0.5 - 0.45 * S, 1.25 * S);
        const steleZ = clamp(1.18 * S, -(L.plinthD * 0.5 - 0.35 * S), L.plinthD * 0.5 - 0.35 * S, 1.18 * S);
        const steleBase = makeMesh('wayfinder_stele_plinth', makeRoundedBox(0.66 * S, 0.16 * S, 0.42 * S, 0.03 * S, 2, 2.4), matStoneDark);
        steleBase.position.set(steleX, deckY + 0.05 * S, steleZ);
        steleBase.rotation.y = -0.22;
        animGroup.add(steleBase);

        const steleSlab = markNamedPart(makeMesh(
            'wayfinder_petroglyph_stele',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.98 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.88)),
            matStoneStrata
        ));
        steleSlab.position.set(steleX, deckY + 0.56 * S, steleZ);
        steleSlab.rotation.y = -0.22;
        animGroup.add(steleSlab);

        const glyphMat = makeCanvasDecal('mat_canyon_petroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.dark, primaryColor: '#F2C166', accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
        mountSurfaceDecal('stele_petroglyph_plaque', steleSlab, glyphMat, [0.36 * S, 0.54 * S], {
            face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });

        // 8B. Balanced Trail Cairn + Desert Juniper Post with Hanging Brass Lantern (Front-Left Trail)
        const cairnX = clamp(L.pierLBaseX + 1.05 * S, -(L.plinthW * 0.5 - 0.5 * S), L.plinthW * 0.5 - 0.5 * S, -1.25 * S);
        const cairnZ = clamp(1.16 * S, -(L.plinthD * 0.5 - 0.45 * S), L.plinthD * 0.5 - 0.45 * S, 1.16 * S);
        const cairnStones = [
            [0.24 * S, 0.12 * S, 0.00, 0.00, matStoneDark],
            [0.18 * S, 0.27 * S, 0.02 * S, -0.01 * S, matStoneMain],
            [0.13 * S, 0.39 * S, -0.01 * S, 0.01 * S, matStoneStrata]
        ];
        cairnStones.forEach(([rStone, cy, ox, oz, smat], idx) => {
            const st = makeMesh(
                `trail_cairn_stone_${idx + 1}`,
                makeSmoothBlob(rStone, { wSeg: 10, hSeg: 7, amp: 0.09, scaleX: 1.25, scaleY: 0.56, scaleZ: 1.12, seed: 210 + idx * 13 }),
                smat
            );
            st.position.set(cairnX + ox, deckY + cy, cairnZ + oz);
            if (idx === 0) markNamedPart(st);
            animGroup.add(st);
        });

        // Juniper Lantern Post & Hanging Brass Lantern
        const postX = cairnX - 0.26 * S;
        const postZ = cairnZ - 0.12 * S;
        const postTopY = deckY + 1.56 * S;
        const postGeo = makeTaperedTube(
            [
                [postX, deckY - 0.06 * S, postZ],
                [postX - 0.03 * S, deckY + 0.78 * S, postZ + 0.02 * S],
                [postX + 0.02 * S, postTopY, postZ]
            ],
            [0.095 * S, 0.078 * S, 0.065 * S],
            10, 8
        );
        const lanternPost = markNamedPart(makeMesh('trail_lantern_post', postGeo, matTimber));
        animGroup.add(lanternPost);

        const armTipX = postX + 0.42 * S;
        const armY = postTopY - 0.10 * S;
        makeStrutBetween('lantern_bracket_arm', [postX + 0.01 * S, armY, postZ], [armTipX, armY + 0.04 * S, postZ], 0.028 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_bracket_brace', [postX + 0.01 * S, armY - 0.26 * S, postZ], [postX + 0.24 * S, armY + 0.01 * S, postZ], 0.020 * S, matBrass, { parent: animGroup, embed: 0.025 * S });

        const lanX = armTipX - 0.04 * S;
        const lanTopY = armY - 0.16 * S;
        makeStrutBetween('lantern_hang_chain', [lanX, armY + 0.03 * S, postZ], [lanX, lanTopY + 0.02 * S, postZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.018 * S });

        const lanternCapGeo = makeLatheProfile([
            [0, -0.02 * S], [0.13 * S, -0.02 * S], [0.14 * S, 0.02 * S],
            [0.07 * S, 0.09 * S], [0.03 * S, 0.12 * S], [0, 0.12 * S]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('trail_lantern_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lanX, lanTopY - 0.10 * S, postZ);
        animGroup.add(lanternCap);

        const lanternGlassGeo = makeLatheProfile([
            [0, -0.14 * S], [0.085 * S, -0.14 * S], [0.105 * S, -0.04 * S],
            [0.095 * S, 0.06 * S], [0, 0.06 * S]
        ], 10);
        const lanternGlass = markNamedPart(makeMesh('trail_lantern_core', lanternGlassGeo, matGlow, false));
        lanternGlass.position.set(lanX, lanTopY - 0.16 * S, postZ);
        animGroup.add(lanternGlass);

        const lanternBaseGeo = makeLatheProfile([
            [0, -0.04 * S], [0.06 * S, -0.04 * S], [0.12 * S, 0.01 * S],
            [0.12 * S, 0.04 * S], [0, 0.04 * S]
        ], 10);
        const lanternBase = makeMesh('trail_lantern_base', lanternBaseGeo, matBrass);
        lanternBase.position.set(lanX, lanTopY - 0.31 * S, postZ);
        animGroup.add(lanternBase);

        // 8C. Chunky Vinyl Saguaro Cactus (Left Plinth Flank, Clamped Safely Inside Bounds)
        const cacX = clamp(L.pierLBaseX - 0.62 * S, -(L.plinthW * 0.5 - 0.42 * S), L.plinthW * 0.5 - 0.42 * S, -2.5 * S);
        const cacZ = clamp(1.12 * S, -(L.plinthD * 0.5 - 0.42 * S), L.plinthD * 0.5 - 0.42 * S, 1.12 * S);
        const cacTrunkGeo = makeTaperedTube(
            [
                [cacX, deckY - 0.05 * S, cacZ],
                [cacX, deckY + 0.72 * S, cacZ],
                [cacX + 0.02 * S, deckY + 1.48 * S, cacZ]
            ],
            [0.17 * S, 0.18 * S, 0.15 * S],
            12, 10
        );
        const cacTrunk = markNamedPart(makeMesh('desert_saguaro_trunk', cacTrunkGeo, matCactus));
        animGroup.add(cacTrunk);

        const cacCap = makeMesh('desert_saguaro_tip', makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 0.92 }), matCactus);
        cacCap.position.set(cacX + 0.02 * S, deckY + 1.48 * S, cacZ);
        animGroup.add(cacCap);

        const armLGeo = makeTaperedTube(
            [
                [cacX + 0.08 * S, deckY + 0.62 * S, cacZ],
                [cacX + 0.34 * S, deckY + 0.68 * S, cacZ + 0.03 * S],
                [cacX + 0.38 * S, deckY + 1.16 * S, cacZ + 0.04 * S]
            ],
            [0.11 * S, 0.105 * S, 0.095 * S],
            10, 8
        );
        animGroup.add(makeMesh('desert_saguaro_arm_l', armLGeo, matCactus));

        const armRGeo = makeTaperedTube(
            [
                [cacX - 0.08 * S, deckY + 0.84 * S, cacZ],
                [cacX - 0.32 * S, deckY + 0.90 * S, cacZ - 0.03 * S],
                [cacX - 0.34 * S, deckY + 1.28 * S, cacZ - 0.04 * S]
            ],
            [0.10 * S, 0.095 * S, 0.085 * S],
            10, 8
        );
        animGroup.add(makeMesh('desert_saguaro_arm_r', armRGeo, matCactus));

        // 8D. Sculpted Agave Rosettes (Right Pier Flank & Back-Left Talus)
        const agaveAnchors = [
            [clamp(L.pierRBaseX + 0.56 * S, -(L.plinthW * 0.5 - 0.45 * S), L.plinthW * 0.5 - 0.45 * S, 2.4 * S), 1.06 * S, 1.0],
            [clamp(L.pierLBaseX + 0.72 * S, -(L.plinthW * 0.5 - 0.45 * S), L.plinthW * 0.5 - 0.45 * S, -1.6 * S), -1.12 * S, 0.85]
        ];
        const agaveBladeGeo = makeTaperedTube(
            [[0, 0, 0], [0, 0.18 * S, 0.20 * S], [0, 0.24 * S, 0.42 * S]],
            [0.065 * S, 0.055 * S, 0.015 * S],
            6, 6, { profile: 'ribbon', aspect: 0.42 }
        );
        agaveAnchors.forEach(([ax, az, aScale], aIdx) => {
            const bladeCount = 7;
            for (let b = 0; b < bladeCount; b++) {
                const ang = (b / bladeCount) * Math.PI * 2 + aIdx * 0.4;
                const blade = makeMesh(`desert_agave_${aIdx + 1}_leaf_${b + 1}`, agaveBladeGeo, matCactus);
                blade.position.set(ax, deckY - 0.01 * S, az);
                blade.rotation.set(0.18, ang, 0);
                blade.scale.setScalar(aScale);
                animGroup.add(blade);
            }
        });
        agaveBladeGeo.dispose();
    }

    // 9. Sockets & Analytical Pass-Through Colliders
    addSocket('front_entry', animGroup, [0, deckY, L.plinthD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.crownX, L.archTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'character_rider'] });
    addSocket('trail_center', animGroup, [0, deckY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_plinth_base', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_pier_left', type: 'box', parentNode: animGroup,
        center: [L.pierLBaseX - 0.12 * S, deckY + L.archH * 0.48, -0.04 * S],
        halfExtents: [0.92 * S, L.archH * 0.48, 0.98 * S],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_pier_right', type: 'box', parentNode: animGroup,
        center: [L.pierRBaseX + 0.06 * S, deckY + L.archH * 0.50, 0.04 * S],
        halfExtents: [0.95 * S, L.archH * 0.50, 1.02 * S],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_arch_bridge', type: 'box', parentNode: animGroup,
        center: [0, deckY + L.archH - 0.14 * S, 0],
        halfExtents: [L.halfSpan * 0.92, 0.48 * S, 0.72 * S],
        layer: 'terrain'
    });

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