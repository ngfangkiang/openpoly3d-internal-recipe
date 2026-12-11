// Asset: sunken_galleon_hull | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl-chibi sunken Spanish galleon hull diorama with skeletal hull breach, ornate stern castle, and reef corals.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'sunken_galleon_hull',
    name: 'Sunken Galleon Hull',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_landmark', 'shipwreck_cover', 'night_glow', 'equippable_sockets'],
    sceneTags: ['shipwreck', 'galleon', 'sunken', 'hull', 'underwater', 'pirate', 'coral', 'ruin', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_oak', options: ['abyssal_oak', 'coral_reef', 'ghost_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.2, max: 7.6, step: 0.4 },
        listAngleDeg: { type: 'number', group: 'proportion', default: 14, min: 6, max: 22, step: 2 },
        hasBrokenMastAndCoral: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Oak Wreck',
            values: { colorway: 'abyssal_oak', accentColor: '', hullLength: 6.4, listAngleDeg: 14, hasBrokenMastAndCoral: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Shallow Shoal Hull',
            values: { colorway: 'coral_reef', accentColor: '', hullLength: 5.2, listAngleDeg: 8, hasBrokenMastAndCoral: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Flagship Wreck',
            values: { colorway: 'abyssal_oak', accentColor: '', hullLength: 7.6, listAngleDeg: 18, hasBrokenMastAndCoral: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Phantom Reef Glow',
            values: { colorway: 'ghost_teal', accentColor: '#00E5FF', hullLength: 6.4, listAngleDeg: 12, hasBrokenMastAndCoral: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heeling Bare Hulk',
            values: { colorway: 'coral_reef', accentColor: '#FF9E2C', hullLength: 6.8, listAngleDeg: 20, hasBrokenMastAndCoral: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['sunken_treasure_chest', 'giant_reef_coral_arch', 'abyssal_angler_leviathan', 'pirate_harbor_dock_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_oak', 'coral_reef', 'ghost_teal'], 'abyssal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.2, 7.6, 6.4);
    const listAngleDeg = clamp(options.listAngleDeg, 6, 22, 14);
    const hasBrokenMastAndCoral = options.hasBrokenMastAndCoral !== undefined ? Boolean(options.hasBrokenMastAndCoral) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, listAngleDeg, hasBrokenMastAndCoral, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_oak: {
            hull: '#5E4432', deck: '#856548', sand: '#D8BE8C', rock: '#5C6873',
            iron: '#373F49', brass: '#C99B49', coral: '#E06458', kelp: '#2F6E54', glow: '#FF9E2C'
        },
        coral_reef: {
            hull: '#6E4E37', deck: '#9A7856', sand: '#E3CA96', rock: '#6A7580',
            iron: '#3D444E', brass: '#D6A852', coral: '#F06A82', kelp: '#3B8A62', glow: '#FFAE42'
        },
        ghost_teal: {
            hull: '#385258', deck: '#517074', sand: '#9DB4B2', rock: '#41525C',
            iron: '#2C3742', brass: '#8FA89B', coral: '#5AD4C8', kelp: '#225954', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const listRad = THREE.MathUtils.degToRad(listAngleDeg);
    const lenScaled = hullLength * S;
    const beamScaled = 2.55 * S;
    const hullDepthScaled = 1.68 * S;

    const L = strictLayout({
        S,
        hullLen: lenScaled,
        halfLen: lenScaled * 0.5,
        beam: beamScaled,
        halfBeam: beamScaled * 0.5,
        hullDepth: hullDepthScaled,
        plinthW: (beamScaled + 2.4 * S),
        plinthH: 0.42 * S,
        plinthD: (lenScaled + 1.9 * S),
        hullBaseY: 0.34 * S,
        deckY: 1.24 * S,
        quarterDeckY: 1.72 * S,
        foreDeckY: 1.48 * S,
        sternH: 1.32 * S,
        sternW: beamScaled * 0.78,
        sternD: 1.42 * S,
        listRad,
        pitchRad: THREE.MathUtils.degToRad(3.5),
        rMast: 0.14 * S,
        mastH: 2.85 * S,
        rCannon: 0.095 * S,
        rWheel: 0.34 * S,
        rLantern: 0.16 * S,
        hasBrokenMastAndCoral
    });

    const matHull = makeMat('mat_galleon_hull', 'wood_natural', {
        color: pal.hull, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDeck = makeMat('mat_galleon_deck', 'wood_natural', {
        color: pal.deck, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matSand = makeMat('mat_seabed_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, aoMode: 'warm', aoBottom: 0.56
    });
    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_galleon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_galleon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCoral = makeMat('mat_reef_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.46, metalness: 0.02
    });
    const matKelp = makeMat('mat_seabed_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.54, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_galleon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_galleon_hull) matByName.mat_galleon_hull.color.set(p.hull);
        if (matByName.mat_galleon_deck) matByName.mat_galleon_deck.color.set(p.deck);
        if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_galleon_iron) matByName.mat_galleon_iron.color.set(p.iron);
        if (matByName.mat_galleon_brass) matByName.mat_galleon_brass.color.set(p.brass);
        if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
        if (matByName.mat_seabed_kelp) matByName.mat_seabed_kelp.color.set(p.kelp);
        if (matByName.mat_galleon_glow) {
            matByName.mat_galleon_glow.color.set(g);
            setDayEmissive(matByName.mat_galleon_glow, g, 0.25);
            setNightEmissive(matByName.mat_galleon_glow, g, 1.55);
        }
    });

    // ---- 1. Seabed Diorama Plinth, Sand Drifts & Reef Boulders ----
    const plinth = markNamedPart(makeMesh(
        'seabed_sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.20 * S, 2, 2.35, 0.94),
        matSand
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const driftDefs = [
        ['sand_drift_stbd', -L.halfBeam * 0.82, L.plinthH * 0.84, L.halfLen * 0.14, 1.15 * S, 0.34 * S, 1.85 * S],
        ['sand_drift_bow', 0.32 * S, L.plinthH * 0.80, L.halfLen * 0.72, 1.35 * S, 0.30 * S, 1.15 * S],
        ['sand_drift_stern', 0.65 * S, L.plinthH * 0.76, -L.halfLen * 0.62, 1.20 * S, 0.28 * S, 1.25 * S]
    ];
    for (const [dName, dx, dy, dz, sx, sy, sz] of driftDefs) {
        const dGeo = makeSmoothBlob(1.0, { wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: Math.floor(rand() * 100) });
        const drift = makeMesh(dName, dGeo, matSand);
        drift.position.set(
            clamp(dx, -L.plinthW * 0.34, L.plinthW * 0.34, dx),
            dy,
            clamp(dz, -L.plinthD * 0.34, L.plinthD * 0.34, dz)
        );
        animGroup.add(drift);
        dGeo.dispose();
    }

    const boulderA = markNamedPart(makeMesh(
        'seabed_reef_boulder_l',
        bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.30 * S, 0], r: 0.56 * S },
            { op: 'add', pos: [0.36 * S, 0.20 * S, 0.24 * S], r: 0.38 * S },
            { op: 'add', pos: [-0.28 * S, 0.16 * S, -0.22 * S], r: 0.36 * S },
            { op: 'sub', pos: [0.16 * S, 0.52 * S, 0.14 * S], r: 0.22 * S }
        ], { resolution: 16, noiseAmp: 0.025, seed: 19 }))),
        matRock
    ));
    boulderA.position.set(L.plinthW * 0.34, L.plinthH * 0.72, L.halfLen * 0.36);
    animGroup.add(boulderA);

    const boulderB = makeMesh(
        'seabed_reef_boulder_r',
        bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.24 * S, 0], r: 0.44 * S },
            { op: 'add', pos: [-0.28 * S, 0.16 * S, 0.18 * S], r: 0.32 * S }
        ], { resolution: 14, noiseAmp: 0.02, seed: 47 }))),
        matRock
    );
    boulderB.position.set(-L.plinthW * 0.34, L.plinthH * 0.72, -L.halfLen * 0.44);
    animGroup.add(boulderB);

    // ---- 2. Heeling Galleon Hull Offset Container ----
    const hullOffset = makeOffsetGroup(animGroup, 'galleon_hull_offset', {
        rot: [L.pitchRad, 0, -L.listRad],
        pos: [0, L.hullBaseY, 0]
    });

    // Primary Galleon Hull Loft (10-pt U-section with tumblehome bulwarks & deep keel)
    const hullProfile = [
        [0.0, 0.0],
        [0.52, 0.08],
        [0.88, 0.34],
        [1.0, 0.68],
        [0.90, 1.0],
        [0.0, 0.96],
        [-0.90, 1.0],
        [-1.0, 0.68],
        [-0.88, 0.34],
        [-0.52, 0.08]
    ];
    const hullPath = [
        [0, 0.16 * S, -L.halfLen],
        [0, 0.04 * S, -L.halfLen * 0.58],
        [0, 0.0, 0],
        [0, 0.04 * S, L.halfLen * 0.48],
        [0, 0.14 * S, L.halfLen * 0.80],
        [0, 0.34 * S, L.halfLen]
    ];
    const hullStations = [
        { t: 0.00, profile: hullProfile, scaleX: L.halfBeam * 0.76, scaleY: L.hullDepth * 1.02 },
        { t: 0.22, profile: hullProfile, scaleX: L.halfBeam * 0.96, scaleY: L.hullDepth * 0.96 },
        { t: 0.50, profile: hullProfile, scaleX: L.halfBeam * 1.02, scaleY: L.hullDepth * 0.92 },
        { t: 0.74, profile: hullProfile, scaleX: L.halfBeam * 0.82, scaleY: L.hullDepth * 0.95 },
        { t: 0.90, profile: hullProfile, scaleX: L.halfBeam * 0.44, scaleY: L.hullDepth * 0.92 },
        { t: 1.00, profile: hullProfile, scaleX: L.halfBeam * 0.12, scaleY: L.hullDepth * 0.82 }
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 24, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: true
    }));
    const hullMesh = markNamedPart(makeMesh('galleon_hull_body', hullGeo, matHull));
    hullOffset.add(hullMesh);
    hullGeo.dispose();

    // Keel spine & sweeping bow stempost
    const keelPts = [
        [0, 0.14 * S, -L.halfLen * 0.96],
        [0, 0.02 * S, -L.halfLen * 0.45],
        [0, -0.02 * S, L.halfLen * 0.40],
        [0, 0.24 * S, L.halfLen * 0.86],
        [0, 0.92 * S, L.halfLen * 1.04],
        [0, 1.52 * S, L.halfLen * 1.08]
    ];
    const keelMesh = markNamedPart(makeMesh(
        'galleon_keel_stempost',
        bakeConvexEdgeHighlight(makeTaperedTube(keelPts, [0.14 * S, 0.15 * S, 0.15 * S, 0.13 * S, 0.11 * S, 0.09 * S], 18, 8, { profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0] })),
        matHull
    ));
    hullOffset.add(keelMesh);

    // Sweeping exterior rub-rails / wales (port & starboard)
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (const [wi, yFrac, wOff] of [[1, 0.56, 0.96], [2, 0.82, 0.90]]) {
            const walePts = [
                [sgn * L.halfBeam * 0.74 * wOff, L.hullDepth * (yFrac + 0.08), -L.halfLen * 0.95],
                [sgn * L.halfBeam * 0.97 * wOff, L.hullDepth * yFrac, -L.halfLen * 0.40],
                [sgn * L.halfBeam * 1.02 * wOff, L.hullDepth * (yFrac - 0.03), 0.08 * S],
                [sgn * L.halfBeam * 0.80 * wOff, L.hullDepth * (yFrac + 0.02), L.halfLen * 0.56],
                [sgn * L.halfBeam * 0.36 * wOff, L.hullDepth * (yFrac + 0.12), L.halfLen * 0.88]
            ];
            const wale = makeMesh(
                `hull_wale_${sideTag}_${wi}`,
                makeTaperedTube(walePts, 0.062 * S, 16, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }),
                wi === 2 ? matBrass : matDeck
            );
            hullOffset.add(wale);
        }
    }

    // ---- 3. Main Deck, Forecastle, Bulwarks & Cargo Hatch ----
    const mainDeck = markNamedPart(makeMesh(
        'galleon_main_deck',
        makeRoundedBox(L.beam * 0.82, 0.16 * S, L.hullLen * 0.64, 0.04 * S, 2, 2.5),
        matDeck
    ));
    mainDeck.position.set(0, L.deckY, 0.06 * S);
    hullOffset.add(mainDeck);

    const foreDeck = makeMesh(
        'galleon_forecastle_deck',
        makeRoundedBox(L.beam * 0.58, 0.24 * S, L.hullLen * 0.20, 0.04 * S, 2, 2.5, 0.86),
        matDeck
    );
    foreDeck.position.set(0, L.foreDeckY, L.halfLen * 0.64);
    hullOffset.add(foreDeck);

    // Port & Starboard gunwale railings (port rail broken midships for heroic asymmetry!)
    const stbdRail = makeMesh(
        'gunwale_rail_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.32 * S, L.hullLen * 0.54, 0.03 * S, 2, 2.5)),
        matHull
    );
    stbdRail.position.set(-L.halfBeam * 0.84, L.deckY + 0.22 * S, 0.06 * S);
    hullOffset.add(stbdRail);

    const portRailFwd = makeMesh(
        'gunwale_rail_l_fwd',
        makeRoundedBox(0.16 * S, 0.30 * S, L.hullLen * 0.16, 0.03 * S, 2, 2.5),
        matHull
    );
    portRailFwd.position.set(L.halfBeam * 0.82, L.deckY + 0.20 * S, L.halfLen * 0.38);
    hullOffset.add(portRailFwd);

    // Hero Asymmetric Breach: Exposed Skeletal Timber Ribs on Port Midships (+X)
    const ribHeights = [0.68, 0.86, 0.58, 0.92, 0.74];
    for (let ri = 0; ri < ribHeights.length; ri++) {
        const rz = -L.halfLen * 0.24 + ri * (L.hullLen * 0.105);
        const rh = ribHeights[ri] * S;
        const ribPts = [
            [L.halfBeam * 0.62, L.deckY - 0.34 * S, rz],
            [L.halfBeam * 0.88, L.deckY + 0.06 * S, rz + (rand() - 0.5) * 0.04 * S],
            [L.halfBeam * 0.78, L.deckY + rh * 0.72, rz + (rand() - 0.5) * 0.06 * S]
        ];
        const rib = markNamedPart(makeMesh(
            `hull_breach_rib_${ri + 1}`,
            bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.065 * S, 0.058 * S, 0.038 * S], 10, 6, { profile: 'rect', normalHint: [1, 0, 0] })),
            matDeck
        ));
        hullOffset.add(rib);
    }

    // Recessed Cargo Hatch with Timber Grate Bars on Main Deck
    const cargoHatch = markNamedPart(makeMesh(
        'deck_cargo_hatch',
        makeRecessedPanel(0.96 * S, 0.20 * S, 1.18 * S, 0.11 * S, 0.12 * S, 0.02 * S, { upAxis: '+y' }),
        matHull
    ));
    cargoHatch.position.set(0, L.deckY + 0.14 * S, L.halfLen * 0.18);
    hullOffset.add(cargoHatch);

    const grateBarGeo = makeRoundedBox(0.70 * S, 0.04 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    for (let gi = -2; gi <= 2; gi++) {
        const bar = makeMesh(`hatch_grate_bar_${gi + 3}`, grateBarGeo, matDeck);
        bar.position.set(0, L.deckY + 0.18 * S, L.halfLen * 0.18 + gi * 0.18 * S);
        hullOffset.add(bar);
    }
    grateBarGeo.dispose();

    // ---- 4. Ornate Galleon Stern Castle, Captain's Cabin & Hanging Lantern (Back-3/4 Hero!) ----
    const sternZ = -L.halfLen * 0.72;
    const sternCastle = markNamedPart(makeMesh(
        'galleon_stern_castle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sternW, L.sternH, L.sternD, 0.08 * S, 2, 2.45, 0.90)),
        matHull
    ));
    sternCastle.position.set(0, L.deckY + L.sternH * 0.44, sternZ);
    hullOffset.add(sternCastle);

    const quarterDeck = makeMesh(
        'galleon_quarter_deck',
        makeRoundedBox(L.sternW * 0.96, 0.14 * S, L.sternD + 0.16 * S, 0.03 * S, 2, 2.5),
        matDeck
    );
    quarterDeck.position.set(0, L.deckY + L.sternH * 0.90, sternZ);
    hullOffset.add(quarterDeck);

    // Stern brass cornice & corner pilasters
    const sternCornice = makeMesh(
        'stern_brass_cornice',
        makeRoundedBox(L.sternW * 0.96 + 0.12 * S, 0.12 * S, L.sternD + 0.22 * S, 0.03 * S, 2, 2.5),
        matBrass
    );
    sternCornice.position.set(0, L.deckY + L.sternH * 0.80, sternZ);
    hullOffset.add(sternCornice);

    // 3 Glowing Stern Cabin Windows (visible in back_34 & night)
    const sternBackZ = sternZ - L.sternD * 0.5 - 0.02 * S;
    const winFrameGeo = makeRecessedPanel(0.36 * S, 0.44 * S, 0.14 * S, 0.045 * S, 0.08 * S, 0.014 * S);
    const winPaneGeo = makeRoundedBox(0.24 * S, 0.32 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    for (const [wi, wx] of [[1, -0.48 * S], [2, 0], [3, 0.48 * S]]) {
        const wf = makeMesh(`stern_window_frame_${wi}`, winFrameGeo, matBrass);
        wf.position.set(wx, L.deckY + L.sternH * 0.48, sternBackZ);
        wf.rotation.y = Math.PI;
        const wp = makeMesh(`stern_window_pane_${wi}`, winPaneGeo, matGlow, false);
        wp.position.set(wx, L.deckY + L.sternH * 0.48, sternBackZ - 0.015 * S);
        hullOffset.add(wf, wp);
    }
    winFrameGeo.dispose();
    winPaneGeo.dispose();

    // 512px Maritime Compass Heraldry Plaque on Stern Transom
    const compassMat = makeCanvasDecal('mat_galleon_compass_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.hull, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('stern_compass_plaque', sternCastle, compassMat, [0.46 * S, 0.46 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, -0.34 * S], surfaceOffset: 0.016 * S, parent: hullOffset
    });

    // Stern Captain's Lantern + Wrought-Iron Davit Bracket
    const lanternTopY = L.deckY + L.sternH + 0.44 * S;
    const lanternZ = sternZ - L.sternD * 0.5 - 0.24 * S;
    makeStrutBetween(
        'stern_lantern_davit',
        [0, L.deckY + L.sternH * 0.92, sternZ - L.sternD * 0.44],
        [0, lanternTopY, lanternZ],
        [0.036 * S, 0.026 * S],
        matIron,
        { parent: hullOffset, embed: 0.04 * S }
    );
    const lanternGeo = makeLatheProfile([
        [0.0, -0.22 * S],
        [L.rLantern * 0.72, -0.20 * S],
        [L.rLantern, -0.06 * S],
        [L.rLantern * 1.12, 0.14 * S],
        [L.rLantern * 1.24, 0.18 * S],
        [L.rLantern * 0.42, 0.30 * S],
        [0.0, 0.34 * S]
    ], 10);
    const sternLantern = markNamedPart(makeMesh('stern_captain_lantern', lanternGeo, matBrass));
    sternLantern.position.set(0, lanternTopY - 0.32 * S, lanternZ);
    hullOffset.add(sternLantern);
    lanternGeo.dispose();

    const lanternCore = makeMesh('stern_lantern_core', new THREE.OctahedronGeometry(L.rLantern * 0.68, 1), matGlow, false);
    lanternCore.position.set(0, lanternTopY - 0.30 * S, lanternZ);
    hullOffset.add(lanternCore);

    // Quarterdeck Captain's Helm Pedestal & Ship Wheel
    const helmZ = sternZ + L.sternD * 0.28;
    const helmY = L.deckY + L.sternH * 0.96;
    const helmPed = makeMesh('quarterdeck_helm_pedestal', makeRoundedBox(0.24 * S, 0.56 * S, 0.26 * S, 0.03 * S, 2, 2.5), matHull);
    helmPed.position.set(0, helmY + 0.26 * S, helmZ);
    hullOffset.add(helmPed);

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.032 * S, 8, 18);
    const shipWheel = markNamedPart(makeMesh('quarterdeck_ship_wheel', wheelRimGeo, matBrass));
    shipWheel.position.set(0, helmY + 0.48 * S, helmZ - 0.16 * S);
    hullOffset.add(shipWheel);
    wheelRimGeo.dispose();

    for (let si = 0; si < 6; si++) {
        const ang = (si / 6) * Math.PI * 2;
        makeStrutBetween(
            `helm_spoke_${si + 1}`,
            [0, helmY + 0.48 * S, helmZ - 0.16 * S],
            [Math.cos(ang) * (L.rWheel + 0.09 * S), helmY + 0.48 * S + Math.sin(ang) * (L.rWheel + 0.09 * S), helmZ - 0.16 * S],
            0.018 * S,
            matDeck,
            { parent: hullOffset, embed: 0.01 * S }
        );
    }

    // ---- 5. Broadside Gunports & Stubby Naval Cannons ----
    const cannonGeo = makeLatheProfile([
        [0.0, 0.0],
        [L.rCannon * 1.15, 0.04 * S],
        [L.rCannon * 1.05, 0.24 * S],
        [L.rCannon * 0.84, 0.56 * S],
        [L.rCannon * 0.96, 0.62 * S],
        [L.rCannon * 0.72, 0.64 * S],
        [0.0, 0.60 * S]
    ], 10);
    const portFrameGeo = makeRecessedPanel(0.14 * S, 0.30 * S, 0.32 * S, 0.04 * S, 0.08 * S, 0.012 * S, { upAxis: '+x' });
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (const [gi, gz] of [[1, -0.78 * S], [2, 0.24 * S], [3, 1.18 * S]]) {
            const gx = sgn * L.halfBeam * 0.92;
            const gy = L.hullDepth * 0.64;
            const gp = makeMesh(`gunport_${sideTag}_${gi}`, portFrameGeo, matIron);
            gp.position.set(gx, gy, gz);
            if (sgn < 0) gp.rotation.y = Math.PI;
            hullOffset.add(gp);

            if ((sgn < 0 && gi !== 3) || (sgn > 0 && gi === 3)) {
                const cannon = markNamedPart(makeMesh(`broadside_cannon_${sideTag}_${gi}`, cannonGeo, matIron));
                cannon.position.set(gx - sgn * 0.14 * S, gy, gz);
                cannon.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                hullOffset.add(cannon);
            }
        }
    }
    cannonGeo.dispose();
    portFrameGeo.dispose();

    // ---- 6. Snapped Bowsprit & Wrought-Iron Ship's Anchor (Front-3/4 Hero!) ----
    const bowspritPts = [
        [0, L.foreDeckY + 0.14 * S, L.halfLen * 0.56],
        [0, L.foreDeckY + 0.44 * S, L.halfLen * 0.98],
        [0, L.foreDeckY + 0.78 * S, L.halfLen * 1.36]
    ];
    const bowsprit = markNamedPart(makeMesh(
        'galleon_snapped_bowsprit',
        makeTaperedTube(bowspritPts, [0.11 * S, 0.095 * S, 0.068 * S], 12, 8),
        matDeck
    ));
    hullOffset.add(bowsprit);

    const bowCollarGeo = new THREE.TorusGeometry(0.112 * S, 0.024 * S, 6, 12);
    const bowCollar = makeMesh('bowsprit_iron_collar', bowCollarGeo, matIron);
    bowCollar.position.set(0, L.foreDeckY + 0.44 * S, L.halfLen * 0.98);
    bowCollar.rotation.x = -0.34;
    hullOffset.add(bowCollar);
    bowCollarGeo.dispose();

    // Heavy Wrought-Iron Ship Anchor resting against Starboard Bow & Seabed Plinth
    const anchorX = -L.halfBeam * 0.92;
    const anchorZ = L.halfLen * 0.74;
    const anchorY = L.plinthH + 0.08 * S;
    const anchorFlukePts = [
        [-0.36 * S, 0.14 * S],
        [-0.22 * S, 0.0],
        [0.0, -0.08 * S],
        [0.22 * S, 0.0],
        [0.36 * S, 0.14 * S],
        [0.24 * S, 0.22 * S],
        [0.14 * S, 0.08 * S],
        [0.0, 0.04 * S],
        [-0.14 * S, 0.08 * S],
        [-0.24 * S, 0.22 * S]
    ];
    const anchorFluke = markNamedPart(makeMesh(
        'seabed_iron_anchor_fluke',
        bakeConvexEdgeHighlight(makeBeveledExtrude(anchorFlukePts, 0.08 * S, 0.016 * S, { cornerRadius: 0.015 * S })),
        matIron
    ));
    anchorFluke.position.set(anchorX, anchorY + 0.12 * S, anchorZ);
    anchorFluke.rotation.set(0.28, 0.48, -0.22);
    animGroup.add(anchorFluke);

    makeStrutBetween(
        'seabed_iron_anchor_shank',
        [anchorX, anchorY + 0.10 * S, anchorZ],
        [anchorX + 0.16 * S, anchorY + 0.92 * S, anchorZ - 0.12 * S],
        0.045 * S,
        matIron,
        { parent: animGroup, embed: 0.03 * S }
    );
    makeStrutBetween(
        'seabed_iron_anchor_stock',
        [anchorX - 0.14 * S, anchorY + 0.76 * S, anchorZ - 0.22 * S],
        [anchorX + 0.42 * S, anchorY + 0.84 * S, anchorZ + 0.04 * S],
        0.042 * S,
        matHull,
        { parent: animGroup, embed: 0.02 * S }
    );
    makeStrutBetween(
        'anchor_hawse_chain',
        [anchorX + 0.16 * S, anchorY + 0.92 * S, anchorZ - 0.12 * S],
        [-L.halfBeam * 0.54, L.hullBaseY + L.foreDeckY * 0.88, L.halfLen * 0.68],
        0.026 * S,
        matIron,
        { parent: animGroup, embed: 0.03 * S }
    );

    // ---- 7. Toggleable Structure: Snapped Mainmast, Crow's Nest, Coral Reef & Kelp ----
    if (L.hasBrokenMastAndCoral) {
        const mastZ = -0.18 * S;
        const mastPts = [
            [0, L.deckY - 0.18 * S, mastZ],
            [0.03 * S, L.deckY + L.mastH * 0.52, mastZ - 0.02 * S],
            [0.08 * S, L.deckY + L.mastH, mastZ - 0.06 * S]
        ];
        const mainMast = markNamedPart(makeMesh(
            'galleon_snapped_mainmast',
            makeTaperedTube(mastPts, [L.rMast * 1.12, L.rMast * 0.96, L.rMast * 0.72], 14, 10),
            matDeck
        ));
        hullOffset.add(mainMast);

        // Iron reinforcement bands around mast
        const bandGeo = new THREE.TorusGeometry(L.rMast * 1.02, 0.024 * S, 6, 12);
        for (const [bi, by] of [[1, 0.62 * S], [2, 1.48 * S]]) {
            const band = makeMesh(`mainmast_iron_band_${bi}`, bandGeo, matIron);
            band.position.set(0.02 * S * bi, L.deckY + by, mastZ);
            band.rotation.x = Math.PI * 0.5;
            hullOffset.add(band);
        }
        bandGeo.dispose();

        // Crow's Nest Tub near top of snapped mast
        const nestY = L.deckY + L.mastH * 0.78;
        const nestGeo = makeLatheProfile([
            [0.0, -0.06 * S],
            [0.34 * S, -0.04 * S],
            [0.44 * S, 0.34 * S],
            [0.38 * S, 0.36 * S],
            [0.28 * S, 0.06 * S],
            [0.0, 0.04 * S]
        ], 12);
        const crowsNest = markNamedPart(makeMesh('mainmast_crows_nest', nestGeo, matHull));
        crowsNest.position.set(0.06 * S, nestY, mastZ - 0.04 * S);
        crowsNest.rotation.z = 0.09;
        hullOffset.add(crowsNest);
        nestGeo.dispose();

        // Fallen Diagonal Yardarm bridged by Rigging Cables
        const yardPts = [
            [-L.halfBeam * 0.92, L.deckY + 0.34 * S, mastZ + 0.16 * S],
            [0.04 * S, L.deckY + 1.38 * S, mastZ + 0.24 * S],
            [L.halfBeam * 0.96, L.deckY + 2.16 * S, mastZ + 0.32 * S]
        ];
        const yardArm = markNamedPart(makeMesh(
            'galleon_fallen_yardarm',
            makeTaperedTube(yardPts, [0.062 * S, 0.088 * S, 0.056 * S], 12, 8),
            matDeck
        ));
        hullOffset.add(yardArm);

        makeStrutBetween('rigging_stay_l', [0.06 * S, nestY + 0.14 * S, mastZ], [L.halfBeam * 0.78, L.deckY + 0.20 * S, L.halfLen * 0.36], 0.016 * S, matIron, { parent: hullOffset, embed: 0.02 * S });
        makeStrutBetween('rigging_stay_r', [0.06 * S, nestY + 0.14 * S, mastZ], [-L.halfBeam * 0.84, L.deckY + 0.24 * S, mastZ - 0.65 * S], 0.016 * S, matIron, { parent: hullOffset, embed: 0.02 * S });

        // Branching Reef Coral Clusters (makeImplicitBlob) on Boulder & Hull Breach
        const coralGeoA = makeImplicitBlob([
            { op: 'add', pos: [0, 0.08 * S, 0], r: 0.24 * S },
            { op: 'add', a: [0, 0.10 * S, 0], b: [0.24 * S, 0.56 * S, 0.12 * S], r: [0.14 * S, 0.09 * S] },
            { op: 'add', a: [0, 0.12 * S, 0], b: [-0.22 * S, 0.48 * S, 0.16 * S], r: [0.13 * S, 0.08 * S] },
            { op: 'add', a: [0.04 * S, 0.16 * S, -0.04 * S], b: [0.08 * S, 0.64 * S, -0.20 * S], r: [0.12 * S, 0.08 * S] }
        ], { resolution: 16, noiseAmp: 0.016, seed: 31 });
        const coralA = markNamedPart(makeMesh('reef_coral_cluster_l', coralGeoA, matCoral));
        coralA.position.set(L.plinthW * 0.32, L.plinthH + 0.36 * S, L.halfLen * 0.34);
        animGroup.add(coralA);
        coralGeoA.dispose();

        const coralGeoB = makeImplicitBlob([
            { op: 'add', pos: [0, 0.06 * S, 0], r: 0.18 * S },
            { op: 'add', a: [0, 0.08 * S, 0], b: [0.18 * S, 0.42 * S, -0.10 * S], r: [0.11 * S, 0.07 * S] },
            { op: 'add', a: [0, 0.08 * S, 0], b: [-0.16 * S, 0.36 * S, 0.14 * S], r: [0.10 * S, 0.06 * S] }
        ], { resolution: 14, noiseAmp: 0.015, seed: 73 });
        const coralB = makeMesh('reef_coral_cluster_hull', coralGeoB, matCoral);
        coralB.position.set(L.halfBeam * 0.80, L.deckY + 0.10 * S, -L.halfLen * 0.28);
        coralB.rotation.z = -0.35;
        hullOffset.add(coralB);
        coralGeoB.dispose();

        // Bioluminescent Reef Polyps (<= 10% accent rule, bright in nightMode)
        const polypGeo = new THREE.SphereGeometry(0.065 * S, 8, 6);
        for (const [pi, px, py, pz] of [
            [1, L.plinthW * 0.32 + 0.22 * S, L.plinthH + 0.88 * S, L.halfLen * 0.34 + 0.12 * S],
            [2, L.plinthW * 0.32 - 0.20 * S, L.plinthH + 0.80 * S, L.halfLen * 0.34 + 0.16 * S],
            [3, L.plinthW * 0.32 + 0.08 * S, L.plinthH + 0.96 * S, L.halfLen * 0.34 - 0.18 * S]
        ]) {
            const polyp = makeMesh(`coral_biolum_polyp_${pi}`, polypGeo, matGlow, false);
            polyp.position.set(px, py, pz);
            animGroup.add(polyp);
        }
        polypGeo.dispose();

        // Grounded Underwater Kelp Fronds rooted firmly in Seabed Plinth
        const kelpSpots = [
            [L.plinthW * 0.36, -L.halfLen * 0.32, 1.35 * S],
            [-L.plinthW * 0.36, -L.halfLen * 0.24, 1.18 * S],
            [-L.plinthW * 0.30, L.halfLen * 0.42, 1.05 * S]
        ];
        for (const [ki, [kx, kz, kh]] of kelpSpots.entries()) {
            const kPts = [
                [kx, L.plinthH * 0.65, kz],
                [kx + 0.12 * S, L.plinthH + kh * 0.36, kz + 0.08 * S],
                [kx - 0.10 * S, L.plinthH + kh * 0.72, kz - 0.06 * S],
                [kx + 0.06 * S, L.plinthH + kh, kz + 0.04 * S]
            ];
            const kelp = makeMesh(
                `seabed_kelp_frond_${ki + 1}`,
                makeTaperedTube(kPts, [0.06 * S, 0.08 * S, 0.06 * S, 0.02 * S], 12, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1] }),
                matKelp
            );
            animGroup.add(kelp);
        }
    }

    // ---- 8. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.halfLen + 0.55 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', hullOffset, [0, L.deckY + L.sternH * 0.98, sternZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', hullOffset, [0, L.deckY + 0.26 * S, L.halfLen * 0.18], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(plinth, { name: 'col_seabed_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_galleon_hull',
        type: 'box',
        parentNode: hullOffset,
        center: [0, L.hullDepth * 0.62, -0.10 * S],
        halfExtents: [L.halfBeam * 0.96, L.hullDepth * 0.68, L.halfLen * 0.96],
        rot: [0, 0, 0],
        layer: 'architecture'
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