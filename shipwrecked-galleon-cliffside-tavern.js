// Asset: shipwrecked_galleon_cliffside_tavern | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center (+Z front)
// Blueprint: Sea-cliff plinth -> lofted tumblehome galleon hull -> elevated stern castle -> rigged mast & tavern porch

export const meta = {
    id: 'shipwrecked_galleon_cliffside_tavern',
    name: 'Shipwrecked Galleon Cliffside Tavern',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['pirate', 'galleon', 'shipwreck', 'tavern', 'cliff', 'building', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'crimson_corsair', 'emerald_lagoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasMastAndRigging: { type: 'boolean', group: 'structure', default: true },
        hasDockAndBarrels: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Weathered Oak Galleon',
            values: { colorway: 'weathered_oak', accentColor: '', hullLength: 5.6, hasMastAndRigging: true, hasDockAndBarrels: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cliff Hulk',
            values: { colorway: 'weathered_oak', accentColor: '', hullLength: 4.8, hasMastAndRigging: false, hasDockAndBarrels: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Corsair Tavern',
            values: { colorway: 'crimson_corsair', accentColor: '', hullLength: 6.4, hasMastAndRigging: true, hasDockAndBarrels: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Cove Inn',
            values: { colorway: 'emerald_lagoon', accentColor: '#FF9E2C', hullLength: 5.2, hasMastAndRigging: true, hasDockAndBarrels: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dismasted Dock Tavern',
            values: { colorway: 'crimson_corsair', accentColor: '#00E5FF', hullLength: 6.0, hasMastAndRigging: false, hasDockAndBarrels: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'pirate_harbor_watchtower',
        'driftwood_dock_pier',
        'barnacle_rum_barrel_stack',
        'brass_harbor_beacon_lantern'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeImplicitBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, makeBonePivot,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'crimson_corsair', 'emerald_lagoon'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.4, 5.6);
    const hasMastAndRigging = options.hasMastAndRigging !== undefined ? Boolean(options.hasMastAndRigging) : true;
    const hasDockAndBarrels = options.hasDockAndBarrels !== undefined ? Boolean(options.hasDockAndBarrels) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasMastAndRigging, hasDockAndBarrels, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_oak: {
            hull: '#8B5E3C', darkWood: '#5A3820', plaster: '#EDE0C8',
            cliff: '#66707D', roof: '#36566E', sail: '#F4E8D1',
            flag: '#C93B4B', brass: '#D4A24C', water: '#39A9B8', glow: '#FF9E2C'
        },
        crimson_corsair: {
            hull: '#7A4832', darkWood: '#4B2A1A', plaster: '#F0E4D4',
            cliff: '#5D636E', roof: '#8B2E38', sail: '#EFE2CC',
            flag: '#D4A24C', brass: '#DFB054', water: '#2E8FA6', glow: '#FF9E2C'
        },
        emerald_lagoon: {
            hull: '#7D6044', darkWood: '#4E3926', plaster: '#E6E4D5',
            cliff: '#5B6E6C', roof: '#2B6854', sail: '#F2EAD9',
            flag: '#E0683C', brass: '#CFA048', water: '#2EC4B6', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        hullBeam: 1.52 * S,
        hullH: 2.05 * S,
        hullZ: -0.22 * S,
        cliffW: (hullLength + 1.55) * S,
        cliffH: 1.55 * S,
        cliffD: 5.15 * S,
        shelfH: 0.40 * S,
        cliffTopY: 1.91 * S,
        keelY: 1.73 * S,
        hullMidY: 2.74 * S,
        deckY: 3.68 * S,
        sternW: hullLength * 0.46 * S,
        sternD: 2.28 * S,
        sternH: 1.92 * S,
        sternX: hullLength * 0.22 * S,
        sternPitchH: 1.25 * S,
        roofThick: 0.14 * S,
        roofSag: clamp(roleProfile.roofSag, 0.08, 0.14, 0.10) * S,
        porchDeckY: 2.34 * S,
        porchW: 2.55 * S,
        porchD: 1.38 * S,
        doorX: -0.45 * S,
        mastX: -0.58 * S,
        mastH: 4.55 * S,
        rMastBase: 0.18 * S,
        rMastTop: 0.10 * S,
        rBarrel: 0.24 * S,
        hasMastAndRigging,
        hasDockAndBarrels
    });

    const matCliff = makeMat('mat_tavern_cliff', 'stone_mineral', {
        color: pal.cliff, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matHull = makeMat('mat_tavern_hull', 'wood_natural', {
        color: pal.hull, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_tavern_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03
    });
    const matPlaster = makeMat('mat_tavern_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.84, metalness: 0.02
    });
    const matRoof = makeMat('mat_tavern_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matSail = makeMat('mat_tavern_sail', 'cloth_accent', {
        color: pal.sail, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matFlag = makeMat('mat_tavern_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBrass = makeMat('mat_tavern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_tavern_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_tavern_moss', 'primary_surface', {
        color: '#4E9448', roughness: 0.86, metalness: 0.02
    });
    const matWater = makeMat('mat_tavern_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_tavern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tavern_cliff) matByName.mat_tavern_cliff.color.set(p.cliff);
        if (matByName.mat_tavern_hull) matByName.mat_tavern_hull.color.set(p.hull);
        if (matByName.mat_tavern_dark_wood) matByName.mat_tavern_dark_wood.color.set(p.darkWood);
        if (matByName.mat_tavern_plaster) matByName.mat_tavern_plaster.color.set(p.plaster);
        if (matByName.mat_tavern_roof) matByName.mat_tavern_roof.color.set(p.roof);
        if (matByName.mat_tavern_sail) matByName.mat_tavern_sail.color.set(p.sail);
        if (matByName.mat_tavern_flag) matByName.mat_tavern_flag.color.set(p.flag);
        if (matByName.mat_tavern_brass) matByName.mat_tavern_brass.color.set(p.brass);
        if (matByName.mat_tavern_water) matByName.mat_tavern_water.color.set(p.water);
        if (matByName.mat_tavern_glow) {
            matByName.mat_tavern_glow.color.set(g);
            setDayEmissive(matByName.mat_tavern_glow, g, 0.25);
            setNightEmissive(matByName.mat_tavern_glow, g, 1.55);
        }
    });

    // 1. Tiered Sea-Cliff Plinth & Sculpted Coastal Outcrop
    const cliffPlinth = markNamedPart(makeMesh(
        'cliff_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cliffW, L.cliffH, L.cliffD, 0.24 * S, 2, 2.4, 0.92)),
        matCliff
    ));
    cliffPlinth.position.set(0, L.cliffH * 0.5, 0);
    animGroup.add(cliffPlinth);

    const cliffShelf = markNamedPart(makeMesh(
        'cliff_upper_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cliffW * 0.88, L.shelfH, L.cliffD * 0.82, 0.16 * S, 2, 2.4, 0.94)),
        matCliff
    ));
    cliffShelf.position.set(0.12 * S, L.cliffH + L.shelfH * 0.5 - 0.04 * S, -0.18 * S);
    animGroup.add(cliffShelf);

    const cliffArchGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.65 * S, 0], r: 0.72 * S },
        { op: 'add', pos: [0.58 * S, 0.55 * S, -0.22 * S], r: 0.64 * S },
        { op: 'add', pos: [-0.52 * S, 0.45 * S, 0.18 * S], r: 0.58 * S },
        { op: 'sub', pos: [0.08 * S, 0.36 * S, 0.52 * S], r: 0.34 * S }
    ], { resolution: 14, blend: 0.24 * S, noiseAmp: 0.03 * S, seed: 42 }));
    const cliffCragR = markNamedPart(makeMesh('cliff_sea_crag_r', cliffArchGeo, matCliff));
    cliffCragR.position.set(L.hullHalfL * 0.74, L.cliffH - 0.22 * S, -0.92 * S);
    animGroup.add(cliffCragR);
    cliffArchGeo.dispose();

    const boulderGeo = makeFaceted(makeSmoothBlob(0.56 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.88, scaleZ: 1.08, seed: 17 }));
    for (const [bi, bx, by, bz, sc, ry] of [
        [1, -L.hullHalfL * 0.76, L.cliffH - 0.12 * S, 0.72 * S, 1.05, 0.4],
        [2, L.hullHalfL * 0.80, L.cliffH - 0.06 * S, 0.88 * S, 0.96, 1.2],
        [3, -L.hullHalfL * 0.56, L.cliffH - 0.04 * S, -1.42 * S, 1.12, 2.1],
        [4, 0.42 * S, L.cliffH - 0.08 * S, -1.58 * S, 1.02, 0.9]
    ]) {
        const rock = makeMesh(`cliff_boulder_${bi}`, boulderGeo, matCliff);
        rock.position.set(bx, by, bz);
        rock.scale.setScalar(sc);
        rock.rotation.set(0.06 * (bi % 2 ? 1 : -1), ry, 0.04);
        animGroup.add(rock);
    }
    boulderGeo.dispose();

    const tidePool = makeMesh('cliff_tide_pool', makeRoundedBox(1.55 * S, 0.10 * S, 0.92 * S, 0.04 * S, 2, 2.5), matWater, false);
    tidePool.position.set(L.hullHalfL * 0.56, L.cliffH + 0.02 * S, L.cliffD * 0.34);
    animGroup.add(tidePool);

    const scrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.3, scaleY: 0.76, scaleZ: 1.15, seed: 9 });
    for (const [si, sx, sy, sz] of [
        [1, -L.hullHalfL * 0.82, L.cliffH + 0.36 * S, 0.95 * S],
        [2, L.hullHalfL * 0.86, L.cliffH + 0.38 * S, 0.65 * S],
        [3, -L.hullHalfL * 0.68, L.cliffTopY + 0.14 * S, -1.32 * S]
    ]) {
        const scrub = makeMesh(`cliff_coastal_scrub_${si}`, scrubGeo, matMoss);
        scrub.position.set(sx, sy, sz);
        animGroup.add(scrub);
    }
    scrubGeo.dispose();

    // 2. Lofted Shipwrecked Galleon Hull (Broadside +Z, Prow -X, Elevated Stern +X)
    const hullProfile = [
        [0.0, -0.50], [0.58, -0.44], [0.96, -0.14], [1.00, 0.16], [0.88, 0.48],
        [0.74, 0.50], [-0.74, 0.50], [-0.88, 0.48], [-1.00, 0.16], [-0.96, -0.14], [-0.58, -0.44]
    ];
    const hullPath = [
        [-L.hullHalfL, L.hullMidY + 0.34 * S, L.hullZ],
        [-L.hullHalfL * 0.70, L.hullMidY + 0.10 * S, L.hullZ],
        [-L.hullHalfL * 0.25, L.hullMidY - 0.02 * S, L.hullZ],
        [L.hullHalfL * 0.25, L.hullMidY + 0.04 * S, L.hullZ],
        [L.hullHalfL * 0.72, L.hullMidY + 0.22 * S, L.hullZ],
        [L.hullHalfL, L.hullMidY + 0.36 * S, L.hullZ]
    ];
    const hullStations = [
        { t: 0.00, profile: hullProfile, scaleX: L.hullBeam * 0.14, scaleY: L.hullH * 0.58 },
        { t: 0.16, profile: hullProfile, scaleX: L.hullBeam * 0.72, scaleY: L.hullH * 0.88 },
        { t: 0.38, profile: hullProfile, scaleX: L.hullBeam * 0.98, scaleY: L.hullH * 0.98 },
        { t: 0.64, profile: hullProfile, scaleX: L.hullBeam * 1.00, scaleY: L.hullH * 1.02 },
        { t: 0.86, profile: hullProfile, scaleX: L.hullBeam * 0.88, scaleY: L.hullH * 1.12 },
        { t: 1.00, profile: hullProfile, scaleX: L.hullBeam * 0.74, scaleY: L.hullH * 1.16 }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 22, radialSeg: 14, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('galleon_hull_body', hullGeo, matHull));
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const deckMesh = markNamedPart(makeMesh(
        'galleon_main_deck',
        makeRoundedBox(L.hullL * 0.80, 0.16 * S, L.hullBeam * 1.56, 0.04 * S, 2, 2.5),
        matDarkWood
    ));
    deckMesh.position.set(0.08 * S, L.deckY, L.hullZ);
    animGroup.add(deckMesh);

    const gunwaleGeo = makeRoundedBox(L.hullL * 0.76, 0.24 * S, 0.18 * S, 0.04 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`galleon_gunwale_${sz > 0 ? 'f' : 'b'}`, gunwaleGeo, matDarkWood);
        rail.position.set(0.06 * S, L.deckY + 0.14 * S, L.hullZ + sz * (L.hullBeam * 0.80));
        animGroup.add(rail);
    }
    gunwaleGeo.dispose();

    const rubRailGeo = makeRoundedBox(L.hullL * 0.68, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rub = makeMesh(`galleon_rub_rail_${sz > 0 ? 'f' : 'b'}`, rubRailGeo, matBrass);
        rub.position.set(0.10 * S, L.hullMidY + 0.28 * S, L.hullZ + sz * (L.hullBeam * 0.99));
        animGroup.add(rub);
    }
    rubRailGeo.dispose();

    const gunportGeo = makeRoundedBox(0.32 * S, 0.32 * S, 0.14 * S, 0.04 * S, 1, 2.5);
    const portCoreGeo = makeRoundedBox(0.18 * S, 0.18 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    for (const [gi, gx, sz] of [
        [1, -1.25 * S, 1], [2, 0.65 * S, 1], [3, -0.85 * S, -1], [4, 0.55 * S, -1]
    ]) {
        const gp = makeMesh(`galleon_gunport_frame_${gi}`, gunportGeo, matDarkWood);
        gp.position.set(gx, L.hullMidY + 0.04 * S, L.hullZ + sz * (L.hullBeam * 0.96));
        const gc = makeMesh(`galleon_gunport_glow_${gi}`, portCoreGeo, matGlow, false);
        gc.position.set(gx, L.hullMidY + 0.04 * S, L.hullZ + sz * (L.hullBeam * 0.99));
        animGroup.add(gp, gc);
    }
    gunportGeo.dispose(); portCoreGeo.dispose();

    for (const [ci, cx, cz1, cz2] of [
        [1, -L.hullHalfL * 0.55, L.hullZ + L.hullBeam * 0.72, L.hullZ + L.hullBeam * 1.10],
        [2, L.hullHalfL * 0.42, L.hullZ + L.hullBeam * 0.74, L.hullZ + L.hullBeam * 1.12],
        [3, -L.hullHalfL * 0.20, L.hullZ - L.hullBeam * 0.74, L.hullZ - L.hullBeam * 1.14]
    ]) {
        makeStrutBetween(
            `hull_cradle_brace_${ci}`,
            [cx, L.cliffTopY - 0.06 * S, cz2],
            [cx, L.hullMidY + 0.25 * S, cz1],
            0.09 * S, matDarkWood, { parent: animGroup, embed: 0.05 * S }
        );
    }

    // Broken Prow Beakhead & Bowsprit (-X)
    const bowspritGeo = makeTaperedTube([
        [-L.hullHalfL * 0.72, L.deckY + 0.06 * S, L.hullZ],
        [-L.hullHalfL - 0.58 * S, L.deckY + 0.62 * S, L.hullZ],
        [-L.hullHalfL - 1.25 * S, L.deckY + 1.06 * S, L.hullZ]
    ], [0.14 * S, 0.10 * S, 0.06 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('galleon_bowsprit', bowspritGeo, matDarkWood)));
    bowspritGeo.dispose();

    const figurehead = makeMesh('galleon_prow_crest', makeRoundedBox(0.36 * S, 0.48 * S, 0.30 * S, 0.07 * S, 2, 2.4), matBrass);
    figurehead.position.set(-L.hullHalfL - 0.02 * S, L.hullMidY + 0.58 * S, L.hullZ);
    figurehead.rotation.z = 0.28;
    animGroup.add(figurehead);

    // 3. Asymmetric Elevated Stern Castle Tavern Hall (+X)
    const sternBaseY = L.deckY - 0.14 * S;
    const sternCabin = markNamedPart(makeMesh(
        'stern_castle_cabin',
        makeRoundedBox(L.sternW, L.sternH, L.sternD, 0.08 * S, 2, 2.45, 0.92),
        matPlaster
    ));
    sternCabin.position.set(L.sternX, sternBaseY + L.sternH * 0.5, L.hullZ);
    animGroup.add(sternCabin);

    const sternTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.sternH + 0.06 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const beam = makeMesh(`stern_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sternTrimGeo, matDarkWood);
            beam.position.set(L.sternX + sx * (L.sternW * 0.47), sternBaseY + L.sternH * 0.5, L.hullZ + sz * (L.sternD * 0.47));
            animGroup.add(beam);
        }
    }
    sternTrimGeo.dispose();

    const sternRoofY = sternBaseY + L.sternH - 0.06 * S;
    const sternRoofW = L.sternW + 0.68 * S;
    const sternRoofD = L.sternD + 0.72 * S;
    const sternRoof = markNamedPart(makeMesh(
        'stern_flared_roof',
        makeFlaredRoof(sternRoofW, L.sternPitchH, sternRoofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    sternRoof.position.set(L.sternX, sternRoofY, L.hullZ);
    animGroup.add(sternRoof);

    const sternRidge = makeMesh('stern_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(sternRoofW + 0.16 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.5)), matBrass);
    sternRidge.position.set(L.sternX, sternRoofY + L.sternPitchH + 0.05 * S, L.hullZ);
    animGroup.add(sternRidge);

    const gHalfD = L.sternD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.sternW * 0.46, gz, sternRoofW, L.sternPitchH, sternRoofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`stern_gable_${sgn > 0 ? 'r' : 'l'}`, gableGeo, matPlaster);
        gable.position.set(L.sternX + sgn * (L.sternW * 0.44), sternRoofY, L.hullZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Stern Gallery Windows (+X Transom, +Z Front, -Z Back for 4-view richness)
    const sternWinFrameGeo = makeRecessedPanel(1.24 * S, 0.86 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.02 * S);
    const sternWinGlowGeo = makeRoundedBox(1.02 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winMidY = sternBaseY + L.sternH * 0.56;
    for (const [wi, wx, wz, ry] of [
        [1, L.sternX + L.sternW * 0.48 + 0.03 * S, L.hullZ, Math.PI * 0.5],
        [2, L.sternX, L.hullZ + L.sternD * 0.48 + 0.03 * S, 0],
        [3, L.sternX, L.hullZ - L.sternD * 0.48 - 0.03 * S, Math.PI]
    ]) {
        const wf = makeMesh(`stern_window_frame_${wi}`, sternWinFrameGeo, matBrass);
        wf.position.set(wx, winMidY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`stern_window_glow_${wi}`, sternWinGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winMidY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.y = ry;
        animGroup.add(wf, wg);
    }
    sternWinFrameGeo.dispose(); sternWinGlowGeo.dispose();

    // Asymmetric Stone Galley Chimney (Back-Right of Stern Castle)
    const chimX = L.sternX + L.sternW * 0.24;
    const chimZ = L.hullZ - L.sternD * 0.34;
    const chimH = L.sternH + L.sternPitchH + 0.65 * S;
    const chimney = markNamedPart(makeMesh('tavern_galley_chimney', makeRoundedBox(0.62 * S, chimH, 0.62 * S, 0.06 * S, 2, 2.5, 0.88), matCliff));
    chimney.position.set(chimX, sternBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('tavern_chimney_cap', makeRoundedBox(0.78 * S, 0.16 * S, 0.78 * S, 0.04 * S, 2, 2.5), matIron);
    chimCap.position.set(chimX, sternBaseY + chimH + 0.06 * S, chimZ);
    animGroup.add(chimney, chimCap);

    // Rear Rudder Wedged into Sea-Cliff (Back-3/4 Focal Accent)
    const rudder = makeMesh('galleon_stern_rudder', makeRoundedBox(0.62 * S, 1.48 * S, 0.16 * S, 0.03 * S, 2, 2.5), matDarkWood);
    rudder.position.set(L.hullHalfL + 0.16 * S, L.cliffTopY + 0.48 * S, L.hullZ);
    rudder.rotation.y = 0.28;
    animGroup.add(rudder);

    // 4. Hero Front Tavern Entrance, Recessed Door, Hanging Sign & Decals
    const doorZ = L.hullZ + L.hullBeam * 0.96;
    const doorFrame = markNamedPart(makeMesh(
        'tavern_front_door',
        makeRecessedPanel(1.12 * S, 1.56 * S, 0.34 * S, 0.12 * S, 0.20 * S, 0.025 * S),
        matDarkWood
    ));
    doorFrame.position.set(L.doorX, L.porchDeckY + 0.78 * S, doorZ);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('tavern_door_ring', new THREE.TorusGeometry(0.065 * S, 0.018 * S, 6, 12), matBrass);
    doorKnob.position.set(L.doorX + 0.26 * S, L.porchDeckY + 0.76 * S, doorZ + 0.12 * S);
    animGroup.add(doorKnob);

    const compassMat = makeCanvasDecal('mat_tavern_compass_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20, clipCircle: true });
    mountSurfaceDecal('tavern_lintel_compass', doorFrame, compassMat, [0.44 * S, 0.44 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.56 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // Twin-Chain Hanging Tavern Signboard
    const signX = L.doorX + 1.08 * S;
    const signArmY = L.porchDeckY + 1.72 * S;
    const signZ = doorZ + 0.46 * S;
    makeStrutBetween('sign_bracket_arm', [signX, signArmY, doorZ - 0.10 * S], [signX, signArmY, signZ + 0.42 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    const signBoard = markNamedPart(makeMesh('tavern_sign_board', makeRoundedBox(0.10 * S, 0.52 * S, 0.72 * S, 0.02 * S, 2, 2.5), matDarkWood));
    signBoard.position.set(signX, signArmY - 0.48 * S, signZ + 0.08 * S);
    animGroup.add(signBoard);
    for (const dz of [-0.20 * S, 0.20 * S]) {
        makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, signArmY, signZ + 0.08 * S + dz], [signX, signArmY - 0.24 * S, signZ + 0.08 * S + dz], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    }
    const signDecalMat = makeCanvasDecal('mat_tavern_sign_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B1B10';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        drawCivilizationMotif(ctx2d, w * 0.42, h * 0.72, 'maritime_anchor', { primaryColor: pal.brass, accentColor: glowHex, transparentBg: true });
        ctx2d.fillStyle = '#F6E7C8';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SALTY', w * 0.68, h * 0.46, w * 0.50);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('GULL', w * 0.68, h * 0.74, w * 0.50);
    }, { width: 512, height: 320, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('tavern_sign_decal_r', signBoard, signDecalMat, [0.62 * S, 0.42 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
    mountSurfaceDecal('tavern_sign_decal_l', signBoard, signDecalMat, [0.62 * S, 0.42 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });

    // Flanking Porch Harbor Lanterns
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.12 * S, 0.02 * S], [0.09 * S, 0.09 * S], [0, 0.14 * S]], 8);
    const lanternCoreGeo = makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lx = L.doorX + sgn * 0.74 * S;
        const ly = L.porchDeckY + 1.38 * S;
        makeStrutBetween(`lantern_hook_${sgn > 0 ? 'l' : 'r'}`, [lx, ly + 0.18 * S, doorZ - 0.06 * S], [lx, ly + 0.18 * S, doorZ + 0.30 * S], 0.020 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const core = makeMesh(`harbor_lantern_core_${sgn > 0 ? 'l' : 'r'}`, lanternCoreGeo, matGlow, false);
        core.position.set(lx, ly, doorZ + 0.26 * S);
        const cap = makeMesh(`harbor_lantern_cap_${sgn > 0 ? 'l' : 'r'}`, lanternCapGeo, matIron);
        cap.position.set(lx, ly + 0.10 * S, doorZ + 0.26 * S);
        animGroup.add(core, cap);
    }
    lanternCapGeo.dispose(); lanternCoreGeo.dispose();

    // 5. Optional Cantilevered Dock Porch, Boarding Steps, Awning, Rum Barrels & Anchor (Structure Knob 1)
    if (L.hasDockAndBarrels) {
        const porchZ = doorZ + L.porchD * 0.5 - 0.08 * S;
        const porchDeck = markNamedPart(makeMesh('tavern_porch_deck', makeRoundedBox(L.porchW, 0.16 * S, L.porchD, 0.03 * S, 2, 2.5), matHull));
        porchDeck.position.set(L.doorX + 0.12 * S, L.porchDeckY - 0.08 * S, porchZ);
        animGroup.add(porchDeck);

        for (const [pi, px] of [[1, L.doorX - 1.02 * S], [2, L.doorX + 0.12 * S], [3, L.doorX + 1.24 * S]]) {
            makeStrutBetween(
                `porch_piling_${pi}`,
                [px, L.cliffH - 0.28 * S, porchZ + L.porchD * 0.38],
                [px, L.porchDeckY - 0.06 * S, porchZ + L.porchD * 0.38],
                0.085 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S }
            );
        }

        // Boarding Steps (Non-overlapping slabs from cliffTopY to porchDeckY)
        const stepGeo = makeRoundedBox(1.10 * S, 0.13 * S, 0.30 * S, 0.02 * S, 1, 2.5);
        for (let si = 0; si < 3; si++) {
            const step = makeMesh(`porch_step_${si + 1}`, stepGeo, matDarkWood);
            step.position.set(L.doorX, L.cliffTopY + (0.08 + si * 0.14) * S, porchZ + L.porchD * 0.5 + (0.72 - si * 0.28) * S);
            animGroup.add(step);
        }
        stepGeo.dispose();
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `step_stringer_${sgn > 0 ? 'l' : 'r'}`,
                [L.doorX + sgn * 0.48 * S, L.cliffTopY - 0.02 * S, porchZ + L.porchD * 0.5 + 0.84 * S],
                [L.doorX + sgn * 0.48 * S, L.porchDeckY - 0.08 * S, porchZ + L.porchD * 0.42],
                0.045 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S }
            );
        }

        // Porch Patched Awning
        const awning = makeMesh('tavern_porch_awning', makeRoundedBox(1.56 * S, 0.10 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof);
        awning.position.set(L.doorX, L.porchDeckY + 1.66 * S, doorZ + 0.36 * S);
        awning.rotation.x = 0.26;
        animGroup.add(awning);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`awning_brace_${sgn > 0 ? 'l' : 'r'}`, [L.doorX + sgn * 0.62 * S, L.porchDeckY + 1.24 * S, doorZ - 0.02 * S], [L.doorX + sgn * 0.62 * S, L.porchDeckY + 1.58 * S, doorZ + 0.64 * S], 0.038 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        }

        // Watertight Lathe Rum Barrels + Brass Anchor
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 0.82, 0], [L.rBarrel, 0.26 * S], [L.rBarrel, 0.42 * S], [L.rBarrel * 0.82, 0.68 * S], [0, 0.68 * S]
        ], 10);
        const hoopGeo = new THREE.TorusGeometry(L.rBarrel * 0.98, 0.018 * S, 6, 12);
        hoopGeo.rotateX(Math.PI * 0.5);
        for (const [bi, bx, by, bz] of [
            [1, L.doorX + 0.94 * S, L.porchDeckY - 0.02 * S, porchZ + 0.10 * S],
            [2, L.doorX - 0.96 * S, L.porchDeckY - 0.02 * S, porchZ + 0.04 * S],
            [3, L.sternX - L.sternW * 0.68, L.deckY + 0.06 * S, L.hullZ + 0.44 * S]
        ]) {
            const barrel = makeMesh(`tavern_rum_barrel_${bi}`, barrelGeo, matHull);
            barrel.position.set(bx, by, bz);
            barrel.rotation.y = rand() * 0.6;
            const hoop = makeMesh(`tavern_barrel_hoop_${bi}`, hoopGeo, matIron);
            hoop.position.set(bx, by + 0.34 * S, bz);
            animGroup.add(barrel, hoop);
        }
        barrelGeo.dispose(); hoopGeo.dispose();

        const anchorShank = makeMesh('ship_anchor_shank', makeRoundedBox(0.10 * S, 0.96 * S, 0.10 * S, 0.02 * S, 1, 2.5), matIron);
        anchorShank.position.set(-L.hullHalfL * 0.64, L.cliffTopY + 0.42 * S, L.cliffD * 0.34);
        anchorShank.rotation.set(-0.24, 0.25, -0.32);
        const anchorFluke = makeMesh('ship_anchor_fluke', makeRoundedBox(0.68 * S, 0.14 * S, 0.12 * S, 0.03 * S, 1, 2.5), matIron);
        anchorFluke.position.set(-L.hullHalfL * 0.56, L.cliffTopY + 0.12 * S, L.cliffD * 0.36);
        anchorFluke.rotation.set(-0.18, 0.25, -0.32);
        animGroup.add(anchorShank, anchorFluke);
    }

    // 6. Optional Broken Mainmast, Crow's Nest, Tattered Sail, Shrouds & Skinned Flag (Structure Knob 2)
    if (L.hasMastAndRigging) {
        const mastBaseY = L.deckY - 0.24 * S;
        const mastTopY = mastBaseY + L.mastH;
        const mastGeo = makeTaperedTube([
            [L.mastX, mastBaseY, L.hullZ],
            [L.mastX + 0.04 * S, mastBaseY + L.mastH * 0.52, L.hullZ],
            [L.mastX + 0.08 * S, mastTopY, L.hullZ]
        ], [L.rMastBase, L.rMastBase * 0.78, L.rMastTop], 14, 10);
        animGroup.add(markNamedPart(makeMesh('galleon_mainmast', mastGeo, matDarkWood)));
        mastGeo.dispose();

        // Crow's Nest Tub & Lookout Lantern
        const nestY = mastBaseY + L.mastH * 0.66;
        const nestGeo = makeLatheProfile([
            [0, 0], [0.36 * S, 0], [0.54 * S, 0.14 * S], [0.60 * S, 0.54 * S], [0.52 * S, 0.54 * S], [0.46 * S, 0.16 * S], [0, 0.16 * S]
        ], 12);
        const crowsNest = markNamedPart(makeMesh('galleon_crows_nest', nestGeo, matHull));
        crowsNest.position.set(L.mastX + 0.05 * S, nestY, L.hullZ);
        animGroup.add(crowsNest);
        nestGeo.dispose();

        const nestLantern = makeMesh('crows_nest_lantern', makeRoundedBox(0.18 * S, 0.26 * S, 0.18 * S, 0.04 * S, 1, 2.5), matGlow, false);
        nestLantern.position.set(L.mastX + 0.05 * S, nestY + 0.64 * S, L.hullZ + 0.50 * S);
        animGroup.add(nestLantern);

        // Diagonal Yardarm & Billowing Tattered Sail
        const yardY = mastBaseY + L.mastH * 0.50;
        makeStrutBetween(
            'galleon_yardarm',
            [L.mastX - 1.48 * S, yardY - 0.18 * S, L.hullZ + 0.20 * S],
            [L.mastX + 1.38 * S, yardY + 0.22 * S, L.hullZ + 0.20 * S],
            0.068 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S }
        );

        const sailGeo = makeSubdividedSheet(2.45 * S, 1.55 * S, 0.03 * S, {
            segX: 10, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.34 * S, pleatAmp: 0.06 * S, pleatCount: 4, centered: false
        });
        const sailMesh = markNamedPart(makeMesh('galleon_tattered_sail', sailGeo, matSail));
        sailMesh.position.set(L.mastX - 0.04 * S, yardY + 0.02 * S, L.hullZ + 0.22 * S);
        sailMesh.rotation.z = 0.13;
        sailMesh.receiveShadow = false;
        animGroup.add(sailMesh);
        sailGeo.dispose();

        // Rope Shrouds (Bridging Crow's Nest to Hull Gunwales)
        for (const [ri, gx, gz] of [
            [1, L.mastX - 0.72 * S, L.hullZ + L.hullBeam * 0.80],
            [2, L.mastX + 0.64 * S, L.hullZ + L.hullBeam * 0.80],
            [3, L.mastX - 0.68 * S, L.hullZ - L.hullBeam * 0.80],
            [4, L.mastX + 0.64 * S, L.hullZ - L.hullBeam * 0.80]
        ]) {
            makeStrutBetween(`rigging_shroud_${ri}`, [gx, L.deckY + 0.12 * S, gz], [L.mastX + 0.05 * S, nestY + 0.08 * S, L.hullZ], 0.022 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        }

        // Skinned Waving Pirate Pennant Flag (static_diorama flag_* convention)
        const flagPivot = makeBonePivot('flag_pivot', animGroup, [L.mastX + 0.08 * S, mastTopY - 0.12 * S, L.hullZ], {
            role: 'cloth_chain', kind: 'skinned_bone', axes: ['y', 'z'], limitsDeg: { y: [-25, 25], z: [-12, 12] }
        });
        const flagGeo = makeSubdividedSheet(0.92 * S, 0.38 * S, 0.02 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.24, curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateZ(Math.PI * 0.5);
        const flagRig = bindAutoSkinByAxis('pirate_pennant_flag', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', parent: flagPivot, pinRoot: true, ignoreGroundAlign: true
        });
        flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();
    }

    // 7. Sockets & Analytical Colliders
    const entryZ = L.hasDockAndBarrels ? (doorZ + L.porchD + 0.85 * S) : (doorZ + 0.45 * S);
    const roofSocketY = L.hasMastAndRigging ? (L.deckY - 0.24 * S + L.mastH + 0.18 * S) : (sternRoofY + L.sternPitchH + 0.20 * S);
    const roofSocketX = L.hasMastAndRigging ? (L.mastX + 0.08 * S) : L.sternX;

    addSocket('front_entry', animGroup, [L.doorX, L.cliffTopY, entryZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [roofSocketX, roofSocketY, L.hullZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [chimX, sternBaseY + chimH + 0.22 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(cliffPlinth, { name: 'col_cliff_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(hullMesh, { name: 'col_galleon_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([sternCabin, sternRoof], { name: 'col_stern_castle', type: 'box', parentNode: animGroup, layer: 'architecture' });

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