// Asset: arena_sand_rock | Pack: arid_desert | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'arena_sand_rock',
    name: 'Arena Sand Rock',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_obstacle', 'arena_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rock', 'sandstone', 'arena', 'desert', 'boulder', 'cover', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbaked_ochre', options: ['sunbaked_ochre', 'red_canyon', 'bleach_dune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        formationHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.5, max: 3.0, step: 0.25 },
        hasArenaRelics: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunbaked Arena Rock', values: { colorway: 'sunbaked_ochre', accentColor: '', formationHeight: 2.2, hasArenaRelics: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Dune Cover', values: { colorway: 'bleach_dune', accentColor: '', formationHeight: 1.5, hasArenaRelics: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Red Canyon Spire', values: { colorway: 'red_canyon', accentColor: '', formationHeight: 3.0, hasArenaRelics: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Lit Arena Rock', values: { colorway: 'red_canyon', accentColor: '#FF9E2C', formationHeight: 2.5, hasArenaRelics: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Sandstone Butte', values: { colorway: 'sunbaked_ochre', accentColor: '#00E5FF', formationHeight: 2.0, hasArenaRelics: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_arena_pillar', 'sandstone_battle_banner', 'arid_oasis_cactus_cluster', 'sun_carved_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeImplicitBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbaked_ochre', 'red_canyon', 'bleach_dune'], 'sunbaked_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const formationHeight = clamp(options.formationHeight, 1.5, 3.0, 2.2);
    const hasArenaRelics = options.hasArenaRelics !== undefined ? Boolean(options.hasArenaRelics) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, formationHeight, hasArenaRelics, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunbaked_ochre: { sand: '#E2C285', rock: '#C88D55', strata: '#9C6238', trim: '#D4A24C', wood: '#7A5230', flora: '#548C48', glow: '#FF9E2C' },
        red_canyon: { sand: '#D9A773', rock: '#B85A3A', strata: '#7E3524', trim: '#C89242', wood: '#664026', flora: '#4B7D42', glow: '#FF7B24' },
        bleach_dune: { sand: '#EAD8B0', rock: '#D2B58C', strata: '#A68862', trim: '#B89B64', wood: '#876546', flora: '#679958', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbaked_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hRatio = formationHeight / 2.2;
    const L = strictLayout({
        S,
        moundW: 3.35 * S,
        moundH: 0.28 * S,
        moundD: 2.95 * S,
        spireH: formationHeight * S,
        spireX: -0.22 * S,
        spireZ: -0.06 * S,
        spireTopY: (0.24 + formationHeight * 0.92) * S,
        butteH: (0.95 + 0.38 * hRatio) * S,
        butteX: 0.78 * S,
        butteZ: -0.22 * S,
        rCactus: 0.14 * S,
        rStake: 0.062 * S,
        rRing: 0.16 * S,
        rEmber: 0.12 * S
    });

    const matSand = makeMat('mat_arena_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.91, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRock = makeMat('mat_arena_rock_primary', 'primary_surface', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStrata = makeMat('mat_arena_rock_strata', 'secondary_trim', {
        color: pal.strata, roughness: 0.82, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_arena_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matFlora = makeMat('mat_arena_flora', 'organic_skin', {
        color: pal.flora, roughness: 0.46, metalness: 0.03, aoBottom: 0.62
    });
    const matGlow = makeMat('mat_arena_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbaked_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_sand) matByName.mat_arena_sand.color.set(p.sand);
        if (matByName.mat_arena_rock_primary) matByName.mat_arena_rock_primary.color.set(p.rock);
        if (matByName.mat_arena_rock_strata) matByName.mat_arena_rock_strata.color.set(p.strata);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.trim);
        if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
        if (matByName.mat_arena_flora) matByName.mat_arena_flora.color.set(p.flora);
        if (matByName.mat_arena_rune_glow) {
            matByName.mat_arena_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_arena_rune_glow, g, 0.24);
            setNightEmissive(matByName.mat_arena_rune_glow, g, 1.48);
        }
    });

    // Primary sand drift base mound (bottom strictly y = 0)
    const sandMound = markNamedPart(makeMesh(
        'arena_sand_mound',
        makeRoundedBox(L.moundW, L.moundH, L.moundD, 0.13 * S, 3, 2.35, 0.88),
        matSand
    ));
    sandMound.position.set(0, L.moundH * 0.5, 0);
    animGroup.add(sandMound);

    const driftBankGeo = makeRoundedBox(1.55 * S, 0.16 * S, 1.25 * S, 0.07 * S, 2, 2.35, 0.82);
    const driftL = makeMesh('sand_drift_l', driftBankGeo, matSand);
    driftL.position.set(-0.68 * S, L.moundH + 0.04 * S, 0.42 * S);
    driftL.rotation.set(0.03, 0.22, -0.04);
    const driftR = makeMesh('sand_drift_r', driftBankGeo, matSand);
    driftR.position.set(0.62 * S, L.moundH + 0.03 * S, -0.35 * S);
    driftR.rotation.set(-0.02, -0.32, 0.03);
    animGroup.add(driftL, driftR);
    driftBankGeo.dispose();

    // Hero wind-carved sandstone spire (implicit metaball + wind-erosion cutouts -> faceted + edge highlight)
    const spirePrimitives = [
        { op: 'add', a: [-0.14 * S, 0.18 * S, 0.08 * S], b: [-0.06 * S, L.spireH * 0.62, -0.02 * S], r: [0.68 * S, 0.46 * S] },
        { op: 'add', a: [0.16 * S, 0.16 * S, -0.10 * S], b: [0.08 * S, L.spireH * 0.86, -0.04 * S], r: [0.54 * S, 0.28 * S] },
        { op: 'add', pos: [-0.36 * S, 0.42 * S, 0.22 * S], r: 0.44 * S },
        { op: 'add', pos: [0.22 * S, L.spireH * 0.48, 0.18 * S], r: 0.36 * S },
        { op: 'add', pos: [-0.04 * S, L.spireH * 0.90, -0.02 * S], r: 0.24 * S },
        { op: 'sub', pos: [-0.46 * S, L.spireH * 0.64, 0.34 * S], r: 0.24 * S },
        { op: 'sub', pos: [0.38 * S, L.spireH * 0.72, -0.26 * S], r: 0.22 * S }
    ];
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob(spirePrimitives, {
        resolution: 22, blend: 0.18 * S, noiseAmp: 0.032, noiseFreq: 2.8, creaseAO: 0.32, seed: 117
    })), 0.08, 0.14);
    const heroSpire = markNamedPart(makeMesh('arena_hero_spire', spireGeo, matRock));
    heroSpire.position.set(L.spireX, L.moundH - 0.08 * S, L.spireZ);
    animGroup.add(heroSpire);

    // Secondary flank butte (Big-Medium-Small balance + rear 3/4 interest)
    const buttePrimitives = [
        { op: 'add', a: [-0.05 * S, 0.12 * S, 0.06 * S], b: [0.06 * S, L.butteH * 0.78, -0.06 * S], r: [0.52 * S, 0.34 * S] },
        { op: 'add', pos: [0.22 * S, 0.32 * S, 0.16 * S], r: 0.34 * S },
        { op: 'sub', pos: [0.34 * S, L.butteH * 0.66, 0.22 * S], r: 0.18 * S }
    ];
    const butteGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob(buttePrimitives, {
        resolution: 18, blend: 0.14 * S, noiseAmp: 0.028, noiseFreq: 3.1, creaseAO: 0.28, seed: 243
    })), 0.08, 0.14);
    const flankButte = markNamedPart(makeMesh('arena_flank_butte', butteGeo, matRock));
    flankButte.position.set(L.butteX, L.moundH - 0.06 * S, L.butteZ);
    animGroup.add(flankButte);

    // Back-side buttress outcrop for 360-degree silhouette polish
    const backRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.56 * S, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.4, scaleX: 1.35, scaleY: 0.85, scaleZ: 1.05, seed: 89
    })), 0.07, 0.15);
    const backButtress = markNamedPart(makeMesh('arena_back_buttress', backRockGeo, matStrata));
    backButtress.position.set(-0.24 * S, L.moundH + 0.32 * S, -0.68 * S);
    backButtress.rotation.set(-0.08, 0.34, 0.05);
    animGroup.add(backButtress);

    // Stratified sandstone ledges wrapping waist & cap
    const strataSpecs = [
        { name: 'strata_ledge_low', w: 1.56 * S, h: 0.22 * S, d: 1.24 * S, x: L.spireX + 0.04 * S, y: L.moundH + 0.24 * S, z: L.spireZ + 0.04 * S, ry: 0.14, rx: 0.03 },
        { name: 'strata_ledge_mid', w: 1.24 * S, h: 0.19 * S, d: 0.98 * S, x: L.spireX - 0.02 * S, y: L.moundH + L.spireH * 0.44, z: L.spireZ + 0.02 * S, ry: -0.18, rx: -0.025 },
        { name: 'strata_ledge_butte', w: 0.98 * S, h: 0.16 * S, d: 0.84 * S, x: L.butteX + 0.02 * S, y: L.moundH + L.butteH * 0.54, z: L.butteZ, ry: 0.28, rx: 0.02 }
    ];
    for (const st of strataSpecs) {
        const stMesh = makeMesh(st.name, bakeConvexEdgeHighlight(makeRoundedBox(st.w, st.h, st.d, 0.055 * S, 2, 2.35, 0.90), 0.06), matStrata);
        stMesh.position.set(st.x, st.y, st.z);
        stMesh.rotation.set(st.rx, st.ry, (rand() - 0.5) * 0.04);
        animGroup.add(stMesh);
    }

    // Half-buried carved arena kerb blocks
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.24 * S, 0.34 * S, 0.035 * S, 2, 2.45, 0.92), 0.06);
    const kerbL = markNamedPart(makeMesh('arena_kerb_front', kerbGeo, matStrata));
    kerbL.position.set(-0.92 * S, L.moundH + 0.04 * S, 0.86 * S);
    kerbL.rotation.set(0.05, 0.42, -0.06);
    const kerbR = makeMesh('arena_kerb_rear', kerbGeo, matStrata);
    kerbR.position.set(0.84 * S, L.moundH + 0.03 * S, -0.96 * S);
    kerbR.rotation.set(-0.04, -0.56, 0.05);
    animGroup.add(kerbL, kerbR);
    kerbGeo.dispose();

    // Perimeter scatter boulders (non-overlapping, clamped inside sand mound)
    const boulderPlacements = [
        { name: 'arena_boulder_1', r: 0.28 * S, x: -1.16 * S, z: 0.14 * S, sx: 1.25, sy: 0.78, sz: 1.05, seed: 31 },
        { name: 'arena_boulder_2', r: 0.22 * S, x: 1.18 * S, z: 0.48 * S, sx: 1.15, sy: 0.72, sz: 1.12, seed: 47 },
        { name: 'arena_boulder_3', r: 0.24 * S, x: 0.18 * S, z: 0.96 * S, sx: 1.30, sy: 0.68, sz: 0.96, seed: 63 },
        { name: 'arena_boulder_4', r: 0.20 * S, x: -0.96 * S, z: -0.86 * S, sx: 1.10, sy: 0.80, sz: 1.20, seed: 79 }
    ];
    for (const bp of boulderPlacements) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bp.r, {
            wSeg: 8, hSeg: 6, amp: 0.15, freq: 2.6, scaleX: bp.sx, scaleY: bp.sy, scaleZ: bp.sz, seed: bp.seed
        })), 0.06, 0.16);
        const bm = makeMesh(bp.name, bGeo, matStrata);
        bm.position.set(bp.x, L.moundH + bp.r * bp.sy * 0.42, bp.z);
        bm.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(bm);
    }

    // Plump stylized vinyl desert cactus tucked into sheltered eastern crevice
    const cactusStemGeo = makeLatheProfile([
        [0, 0],
        [L.rCactus * 0.78, 0.02 * S],
        [L.rCactus * 1.05, 0.18 * S],
        [L.rCactus * 0.96, 0.44 * S],
        [L.rCactus * 0.74, 0.58 * S],
        [0, 0.64 * S]
    ], 10);
    const cactusBase = markNamedPart(makeMesh('arena_desert_cactus', cactusStemGeo, matFlora));
    cactusBase.position.set(0.46 * S, L.moundH - 0.02 * S, 0.62 * S);
    cactusBase.rotation.set(0.04, -0.35, -0.05);
    animGroup.add(cactusBase);

    const cactusArmGeo = makeTaperedTube([
        [0.46 * S, L.moundH + 0.26 * S, 0.62 * S],
        [0.64 * S, L.moundH + 0.28 * S, 0.66 * S],
        [0.68 * S, L.moundH + 0.46 * S, 0.68 * S]
    ], [L.rCactus * 0.56, L.rCactus * 0.54, L.rCactus * 0.46], 8, 8, { capEnds: true });
    const cactusArm = makeMesh('arena_cactus_arm', cactusArmGeo, matFlora);
    animGroup.add(cactusArm);

    const cactusPupGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 19 });
    const cactusPup = makeMesh('arena_cactus_pup', cactusPupGeo, matFlora);
    cactusPup.position.set(0.32 * S, L.moundH + 0.08 * S, 0.74 * S);
    animGroup.add(cactusPup);

    if (hasArenaRelics) {
        // 1. Carved Arena Sun-Tablet with recessed hieroglyph plaque (front-right proud of rock)
        const tabletW = 0.58 * S, tabletH = 0.76 * S, tabletD = 0.16 * S;
        const tablet = markNamedPart(makeMesh(
            'arena_rune_tablet',
            bakeConvexEdgeHighlight(makeRoundedBox(tabletW, tabletH, tabletD, 0.032 * S, 2, 2.45, 0.90), 0.06),
            matStrata
        ));
        tablet.position.set(0.68 * S, L.moundH + tabletH * 0.46, 0.24 * S);
        tablet.rotation.set(-0.08, 0.24, -0.03);
        animGroup.add(tablet);

        const tabletNiche = makeMesh(
            'arena_tablet_niche',
            makeRecessedPanel(0.42 * S, 0.52 * S, 0.08 * S, 0.045 * S, 0.036 * S, 0.012 * S),
            matRock
        );
        tabletNiche.position.set(0, 0.04 * S, tabletD * 0.5 + 0.01 * S);
        tablet.add(tabletNiche);

        const glyphMat = makeCanvasDecal('mat_arena_hieroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.strata, primaryColor: '#F4C96B', accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
        mountSurfaceDecal('arena_tablet_glyph', tabletNiche, glyphMat, [0.30 * S, 0.38 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: tablet
        });

        // 2. Chunky Brass/Iron Gladiator Tether Plate & Ring on front-left flank
        const plate = markNamedPart(makeMesh(
            'arena_anchor_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.09 * S, 0.028 * S, 2, 2.4), 0.08),
            matBrass
        ));
        plate.position.set(-0.62 * S, L.moundH + 0.62 * S, 0.48 * S);
        plate.rotation.set(-0.10, -0.44, 0.04);
        animGroup.add(plate);

        const rivetGeo = makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, amp: 0.0 });
        for (const [ri, rx, ry] of [[1, -0.12, 0.10], [2, 0.12, 0.10], [3, -0.12, -0.10], [4, 0.12, -0.10]]) {
            const rv = makeMesh(`arena_plate_rivet_${ri}`, rivetGeo, matIron);
            rv.position.set(rx * S, ry * S, 0.045 * S);
            plate.add(rv);
        }
        rivetGeo.dispose();

        const loopPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            loopPts.push([Math.cos(a) * L.rRing, Math.sin(a) * L.rRing - L.rRing * 0.72, 0.075 * S]);
        }
        const tetherRing = markNamedPart(makeMesh(
            'arena_tether_ring',
            makeTaperedTube(loopPts, 0.032 * S, 16, 8, { closed: true }),
            matIron
        ));
        plate.add(tetherRing);

        const clasp = makeMesh('arena_ring_clasp', makeRoundedBox(0.11 * S, 0.12 * S, 0.10 * S, 0.02 * S, 1, 2.4), matBrass);
        clasp.position.set(0, 0.02 * S, 0.045 * S);
        plate.add(clasp);

        // 3. Tilted Timber Arena Marker Stake with Iron Collars & Glowing Sun-Beacon
        const stakeH = 1.18 * S;
        const stakeX = -1.04 * S, stakeZ = 0.64 * S;
        const stakeGeo = makeLatheProfile([
            [0, 0],
            [L.rStake * 1.12, 0.02 * S],
            [L.rStake * 0.96, stakeH * 0.78],
            [L.rStake * 0.84, stakeH],
            [0, stakeH + 0.04 * S]
        ], 10);
        const stake = markNamedPart(makeMesh('arena_marker_stake', stakeGeo, matWood));
        stake.position.set(stakeX, L.moundH - 0.04 * S, stakeZ);
        stake.rotation.set(0.06, 0.18, 0.08);
        animGroup.add(stake);

        const collarGeo = makeLatheProfile([
            [0, 0],
            [L.rStake * 1.18, 0.01 * S],
            [L.rStake * 1.24, 0.06 * S],
            [L.rStake * 1.16, 0.10 * S],
            [0, 0.11 * S]
        ], 10);
        const stakeCollar = makeMesh('arena_stake_collar', collarGeo, matBrass);
        stakeCollar.position.set(0, stakeH - 0.10 * S, 0);
        stake.add(stakeCollar);

        const beaconCrystal = markNamedPart(makeMesh(
            'arena_beacon_core',
            makeFaceted(makeSmoothBlob(L.rEmber, { wSeg: 7, hSeg: 6, amp: 0.08, scaleX: 0.88, scaleY: 1.38, scaleZ: 0.88, seed: 55 })),
            matGlow,
            false
        ));
        beaconCrystal.position.set(0, stakeH + 0.12 * S, 0);
        stake.add(beaconCrystal);

        makeStrutBetween(
            'arena_stake_brace',
            [stakeX + 0.04 * S, L.moundH + 0.36 * S, stakeZ - 0.04 * S],
            [-0.78 * S, L.moundH + 0.24 * S, 0.42 * S],
            0.032 * S,
            matWood,
            { parent: animGroup, embed: 0.03 * S }
        );

        // 4. Secondary Butte Top-Down Sun-Ember Brazier Bowl
        const bowlY = L.moundH + L.butteH * 0.80;
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0.02 * S],
            [0.32 * S, 0.14 * S],
            [0.26 * S, 0.16 * S],
            [0.18 * S, 0.08 * S],
            [0, 0.07 * S]
        ], 12);
        const crestBowl = markNamedPart(makeMesh('arena_crest_bowl', bowlGeo, matBrass));
        crestBowl.position.set(L.butteX + 0.04 * S, bowlY, L.butteZ - 0.02 * S);
        animGroup.add(crestBowl);

        const crestEmber = makeMesh(
            'arena_crest_ember',
            makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 7, hSeg: 5, amp: 0.10, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 91 })),
            matGlow,
            false
        );
        crestEmber.position.set(L.butteX + 0.04 * S, bowlY + 0.11 * S, L.butteZ - 0.02 * S);
        animGroup.add(crestEmber);
    }

    addSocket('front_entry', animGroup, [0, L.moundH * 0.65, L.moundD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });
    addSocket('tile_center', animGroup, [L.spireX, L.spireTopY, L.spireZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_arena_rock_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroSpire, flankButte], { name: 'col_arena_rock_spire', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}