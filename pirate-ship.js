// Asset: pirate_ship | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Vinyl Chibi Pirate Galleon
// Front: +Z | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'pirate_ship',
    name: 'Pirate Galleon Ship',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['maritime_vessel', 'night_lanterns', 'equippable_sockets', 'skinned_flag'],
    sceneTags: ['pirate', 'ship', 'galleon', 'maritime', 'pirate_cove', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'black_pearl', options: ['black_pearl', 'crimson_corsair', 'emerald_buccaneer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 7.4, min: 6.2, max: 8.6, step: 0.6 },
        mastCount: { type: 'select', group: 'structure', default: '2', options: ['1', '2'] },
        hasCannonsAndAnchor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Black Pearl Galleon',
            values: { colorway: 'black_pearl', accentColor: '', hullLength: 7.4, mastCount: '2', hasCannonsAndAnchor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Emerald Scout Sloop',
            values: { colorway: 'emerald_buccaneer', accentColor: '', hullLength: 6.2, mastCount: '1', hasCannonsAndAnchor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson War Galleon',
            values: { colorway: 'crimson_corsair', accentColor: '', hullLength: 8.6, mastCount: '2', hasCannonsAndAnchor: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ghost Lantern Galleon',
            values: { colorway: 'black_pearl', accentColor: '#00E5FF', hullLength: 7.4, mastCount: '2', hasCannonsAndAnchor: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Corsair Raider Sloop',
            values: { colorway: 'crimson_corsair', accentColor: '#FF9E2C', hullLength: 6.8, mastCount: '1', hasCannonsAndAnchor: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pirate_treasure_chest', 'pirate_cove_dock', 'pirate_captain_vinyl', 'harbor_cannon_battery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        inferWorldTerrainRoleProfile, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['black_pearl', 'crimson_corsair', 'emerald_buccaneer'], 'black_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 6.2, 8.6, 7.4);
    const mastCount = pick(String(options.mastCount ?? '2'), ['1', '2'], '2');
    const hasCannonsAndAnchor = options.hasCannonsAndAnchor !== undefined ? Boolean(options.hasCannonsAndAnchor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, mastCount, hasCannonsAndAnchor, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        black_pearl: {
            hull: '#5A3A24', deck: '#9C6E42', trim: '#342318', sail: '#F3E9D2',
            stripe: '#2C313A', flag: '#23262E', brass: '#D4A24C', water: '#247BA0', glow: '#FF9E2C'
        },
        crimson_corsair: {
            hull: '#7A4628', deck: '#B07D4B', trim: '#4A2618', sail: '#F7EFE0',
            stripe: '#B8323D', flag: '#7D1E28', brass: '#E2B354', water: '#206F94', glow: '#FF9E2C'
        },
        emerald_buccaneer: {
            hull: '#664A2E', deck: '#A68052', trim: '#2E3B30', sail: '#EFEAD8',
            stripe: '#2D7254', flag: '#1F4B38', brass: '#CFA049', water: '#1F838E', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.black_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 3.7 * S,
        plinthH: 0.28 * S,
        plinthD: (hullLength + 1.15) * S,
        hullLen: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        beamHalfW: 1.38 * S,
        keelY: 0.24 * S,
        deckY: 1.56 * S,
        bulwarkH: 0.44 * S,
        sternLen: hullLength * 0.29 * S,
        sternH: 1.18 * S,
        foreLen: hullLength * 0.21 * S,
        foreH: 0.48 * S,
        mainMastZ: 0.08 * S,
        mainMastH: 4.95 * S,
        foreMastZ: hullLength * 0.26 * S,
        foreMastH: 3.95 * S,
        rMainMast: 0.145 * S,
        rForeMast: 0.12 * S,
        bowspritLen: 2.05 * S
    });

    const matHull = makeMat('mat_ship_hull', 'wood_natural', { color: pal.hull, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matDeck = makeMat('mat_ship_deck', 'wood_natural', { color: pal.deck, roughness: 0.78, metalness: 0.02 });
    const matTrim = makeMat('mat_ship_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'wood' });
    const matSail = makeMat('mat_ship_sail', 'cloth_accent', { color: pal.sail, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matFlag = makeMat('mat_ship_flag', 'cloth_accent', { color: pal.flag, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_ship_iron', 'metal_hardware', { color: '#383F48', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matRope = makeMat('mat_ship_rope', 'secondary_trim', { color: '#C5A26B', roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matWater = makeMat('mat_ship_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.12, transparent: false });
    const matFoam = makeMat('mat_ship_foam', 'primary_surface', { color: '#EAF6FA', roughness: 0.44, metalness: 0.02 });
    const matGlow = makeMat('mat_ship_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.black_pearl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_trim) matByName.mat_ship_trim.color.set(p.trim);
        if (matByName.mat_ship_sail) matByName.mat_ship_sail.color.set(p.sail);
        if (matByName.mat_ship_flag) matByName.mat_ship_flag.color.set(p.flag);
        if (matByName.mat_ship_brass) matByName.mat_ship_brass.color.set(p.brass);
        if (matByName.mat_ship_water) matByName.mat_ship_water.color.set(p.water);
        if (matByName.mat_ship_lantern_glow) {
            matByName.mat_ship_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_ship_lantern_glow, g, 0.26);
            setNightEmissive(matByName.mat_ship_lantern_glow, g, 1.55);
        }
    });

    // 1. Ocean Diorama Plinth & Wake Foam
    const waterPlinth = markNamedPart(makeMesh(
        'ship_water_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35),
        matWater
    ));
    waterPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(waterPlinth);

    const waveFoamPts = [
        [0, L.plinthH + 0.02 * S, L.hullHalfL + 0.12 * S],
        [L.beamHalfW * 0.84, L.plinthH + 0.03 * S, L.hullHalfL * 0.42],
        [L.beamHalfW * 0.98, L.plinthH + 0.02 * S, -L.hullHalfL * 0.15],
        [L.beamHalfW * 0.78, L.plinthH + 0.03 * S, -L.hullHalfL * 0.88],
        [0, L.plinthH + 0.02 * S, -L.hullHalfL - 0.10 * S],
        [-L.beamHalfW * 0.78, L.plinthH + 0.03 * S, -L.hullHalfL * 0.88],
        [-L.beamHalfW * 0.98, L.plinthH + 0.02 * S, -L.hullHalfL * 0.15],
        [-L.beamHalfW * 0.84, L.plinthH + 0.03 * S, L.hullHalfL * 0.42]
    ];
    const foamRing = makeMesh('ship_wake_foam', makeTaperedTube(waveFoamPts, 0.11 * S, 28, 8, { closed: true, profile: 'round' }), matFoam);
    animGroup.add(foamRing);

    // 2. Sculpted Lofted Galleon Hull (10-vertex tumblehome cross-section along +Z)
    const hullSection = (halfW, yBot, yMid, yTop, topRatio) => [
        [0, yBot],
        [halfW * 0.58, yBot + (yMid - yBot) * 0.28],
        [halfW, yMid],
        [halfW * topRatio, yTop],
        [halfW * topRatio * 0.55, yTop + 0.015 * S],
        [0, yTop + 0.02 * S],
        [-halfW * topRatio * 0.55, yTop + 0.015 * S],
        [-halfW * topRatio, yTop],
        [-halfW, yMid],
        [-halfW * 0.58, yBot + (yMid - yBot) * 0.28]
    ];

    const hullPath = [
        [0, 0, -L.hullHalfL],
        [0, 0, -L.hullHalfL * 0.72],
        [0, 0, -L.hullHalfL * 0.25],
        [0, 0, L.hullHalfL * 0.22],
        [0, 0, L.hullHalfL * 0.66],
        [0, 0, L.hullHalfL * 0.90],
        [0, 0, L.hullHalfL]
    ];
    const hullStations = [
        { t: 0.00, profile: hullSection(L.beamHalfW * 0.68, L.keelY + 0.24 * S, L.keelY + 0.92 * S, L.deckY + 0.18 * S, 0.86) },
        { t: 0.14, profile: hullSection(L.beamHalfW * 0.88, L.keelY + 0.06 * S, L.keelY + 0.78 * S, L.deckY + 0.08 * S, 0.88) },
        { t: 0.38, profile: hullSection(L.beamHalfW * 1.00, L.keelY, L.keelY + 0.74 * S, L.deckY, 0.90) },
        { t: 0.61, profile: hullSection(L.beamHalfW * 0.98, L.keelY, L.keelY + 0.74 * S, L.deckY + 0.02 * S, 0.90) },
        { t: 0.83, profile: hullSection(L.beamHalfW * 0.74, L.keelY + 0.08 * S, L.keelY + 0.80 * S, L.deckY + 0.10 * S, 0.92) },
        { t: 0.95, profile: hullSection(L.beamHalfW * 0.34, L.keelY + 0.28 * S, L.keelY + 0.96 * S, L.deckY + 0.24 * S, 0.94) },
        { t: 1.00, profile: hullSection(0.11 * S, L.keelY + 0.52 * S, L.keelY + 1.12 * S, L.deckY + 0.36 * S, 0.96) }
    ];
    const hullMesh = markNamedPart(makeMesh(
        'ship_hull_main',
        makeLoftSurface(hullPath, hullStations, { tubularSeg: 26, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }),
        matHull
    ));
    animGroup.add(hullMesh);

    // Keel & curved prow stempost
    const keelPts = [
        [0, L.keelY + 0.22 * S, -L.hullHalfL - 0.02 * S],
        [0, L.keelY - 0.03 * S, -L.hullHalfL * 0.6],
        [0, L.keelY - 0.03 * S, L.hullHalfL * 0.55],
        [0, L.keelY + 0.42 * S, L.hullHalfL * 0.92],
        [0, L.deckY + 0.42 * S, L.hullHalfL + 0.14 * S]
    ];
    const keelMesh = makeMesh('ship_keel_stem', makeTaperedTube(keelPts, 0.11 * S, 18, 8, { profile: 'rect', normalHint: [1, 0, 0] }), matTrim);
    animGroup.add(keelMesh);

    // Hull brass-accented wales (rub-rails) & port/starboard bulwarks
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const walePts = [
            [sgn * L.beamHalfW * 0.67, L.keelY + 0.92 * S, -L.hullHalfL + 0.06 * S],
            [sgn * L.beamHalfW * 0.98, L.keelY + 0.76 * S, -L.hullHalfL * 0.22],
            [sgn * L.beamHalfW * 0.96, L.keelY + 0.76 * S, L.hullHalfL * 0.24],
            [sgn * L.beamHalfW * 0.72, L.keelY + 0.84 * S, L.hullHalfL * 0.66],
            [sgn * 0.15 * S, L.keelY + 1.16 * S, L.hullHalfL + 0.02 * S]
        ];
        animGroup.add(makeMesh(`ship_wale_${side}`, makeTaperedTube(walePts, 0.065 * S, 18, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matTrim));

        const goldPts = walePts.map(([x, y, z]) => [x * 0.95, y + 0.48 * S, z]);
        animGroup.add(makeMesh(`ship_gold_stripe_${side}`, makeTaperedTube(goldPts, 0.042 * S, 18, 6, { profile: 'round' }), matBrass));

        const bulwark = makeMesh(
            `ship_bulwark_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.bulwarkH, L.hullLen * 0.48, 0.03 * S, 2, 2.5)),
            matHull
        );
        bulwark.position.set(sgn * (L.beamHalfW * 0.85), L.deckY + L.bulwarkH * 0.46, 0.06 * S);
        animGroup.add(bulwark);

        const capRail = makeMesh(
            `ship_caprail_${side}`,
            makeRoundedBox(0.20 * S, 0.08 * S, L.hullLen * 0.49, 0.025 * S, 1, 2.5),
            matTrim
        );
        capRail.position.set(sgn * (L.beamHalfW * 0.85), L.deckY + L.bulwarkH + 0.01 * S, 0.06 * S);
        animGroup.add(capRail);
    }

    // Main Planked Deck & Central Cargo Grating Hatch
    const mainDeck = markNamedPart(makeMesh(
        'ship_main_deck',
        makeRoundedBox(L.beamHalfW * 1.66, 0.10 * S, L.hullLen * 0.56, 0.03 * S, 1, 2.5),
        matDeck
    ));
    mainDeck.position.set(0, L.deckY + 0.03 * S, 0.04 * S);
    animGroup.add(mainDeck);

    const deckHatch = makeMesh(
        'ship_deck_hatch',
        makeRecessedPanel(1.06 * S, 0.14 * S, 1.18 * S, 0.10 * S, 0.08 * S, 0.02 * S, { upAxis: '+y' }),
        matTrim
    );
    deckHatch.position.set(0, L.deckY + 0.11 * S, L.hullHalfL * 0.16);
    animGroup.add(deckHatch);
    for (let gi = -2; gi <= 2; gi++) {
        const slat = makeMesh(`hatch_slat_${gi + 3}`, makeRoundedBox(0.84 * S, 0.03 * S, 0.05 * S, 0.008 * S, 1, 2.5), matDeck);
        slat.position.set(0, L.deckY + 0.12 * S, L.hullHalfL * 0.16 + gi * 0.18 * S);
        animGroup.add(slat);
    }

    // 3. Stern Castle, Captain's Cabin, Gallery Windows & Quarterdeck
    const sternZ = -L.hullHalfL + L.sternLen * 0.52;
    const sternW = L.beamHalfW * 1.64;
    const sternCastle = markNamedPart(makeMesh(
        'ship_stern_castle',
        makeRoundedBox(sternW, L.sternH, L.sternLen, 0.07 * S, 2, 2.4, 0.90),
        matHull
    ));
    sternCastle.position.set(0, L.deckY + L.sternH * 0.48, sternZ);
    animGroup.add(sternCastle);

    const qDeckY = L.deckY + L.sternH;
    const quarterDeck = makeMesh(
        'ship_quarterdeck',
        makeRoundedBox(sternW * 0.94, 0.12 * S, L.sternLen + 0.14 * S, 0.04 * S, 2, 2.5),
        matDeck
    );
    quarterDeck.position.set(0, qDeckY + 0.02 * S, sternZ);
    animGroup.add(quarterDeck);

    // Quarterdeck perimeter balustrades (bridged cleanly with vertical balusters)
    const railH = 0.38 * S;
    const railTopY = qDeckY + railH;
    const aftRailZ = sternZ - L.sternLen * 0.44;
    const fwdRailZ = sternZ + L.sternLen * 0.44;
    const railHalfX = sternW * 0.43;
    animGroup.add(makeMesh('qdeck_rail_aft', makeRoundedBox(railHalfX * 2 + 0.10 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.5), matTrim));
    animGroup.children[animGroup.children.length - 1].position.set(0, railTopY, aftRailZ);
    for (const sgn of [-1, 1]) {
        const sideRail = makeMesh(`qdeck_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.08 * S, L.sternLen * 0.88, 0.02 * S, 1, 2.5), matTrim);
        sideRail.position.set(sgn * railHalfX, railTopY, sternZ);
        animGroup.add(sideRail);
        for (let bi = 0; bi < 4; bi++) {
            const bz = aftRailZ + (bi / 3) * (fwdRailZ - aftRailZ);
            makeStrutBetween(`qdeck_post_${sgn > 0 ? 'l' : 'r'}_${bi}`, [sgn * railHalfX, qDeckY + 0.04 * S, bz], [sgn * railHalfX, railTopY, bz], 0.036 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
        }
    }
    for (const bx of [-railHalfX * 0.5, 0, railHalfX * 0.5]) {
        makeStrutBetween(`qdeck_aft_post_${bx > 0 ? 'l' : bx < 0 ? 'r' : 'c'}`, [bx, qDeckY + 0.04 * S, aftRailZ], [bx, railTopY, aftRailZ], 0.036 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    }

    // Recessed Captain's Cabin Door (+Z face) & Twin Deck Stairs
    const cabinDoor = markNamedPart(makeMesh(
        'ship_cabin_door',
        makeRecessedPanel(0.76 * S, 0.96 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.02 * S),
        matTrim
    ));
    cabinDoor.position.set(0, L.deckY + 0.54 * S, sternZ + L.sternLen * 0.48 + 0.02 * S);
    animGroup.add(cabinDoor);

    const doorKnob = makeMesh('cabin_door_knob', makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0 }), matBrass);
    doorKnob.position.set(0.22 * S, L.deckY + 0.52 * S, sternZ + L.sternLen * 0.48 + 0.10 * S);
    animGroup.add(doorKnob);

    // Stern Gallery Glowing Windows (-Z transom face) + Twin Brass Stern Lanterns
    const winFrameGeo = makeRecessedPanel(0.46 * S, 0.56 * S, 0.16 * S, 0.06 * S, 0.09 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.32 * S, 0.42 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const transomZ = sternZ - L.sternLen * 0.48;
    for (const [wi, wx] of [[1, -0.56 * S], [2, 0], [3, 0.56 * S]]) {
        const wf = makeMesh(`stern_win_frame_${wi}`, winFrameGeo, matBrass);
        wf.position.set(wx, L.deckY + 0.64 * S, transomZ - 0.02 * S);
        wf.rotation.y = Math.PI;
        const wg = makeMesh(`stern_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx, L.deckY + 0.64 * S, transomZ - 0.04 * S);
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();

    const lanternBodyGeo = makeLatheProfile([[0, -0.14 * S], [0.09 * S, -0.12 * S], [0.12 * S, 0.06 * S], [0.08 * S, 0.14 * S], [0, 0.14 * S]], 8);
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.09 * S, 0.12 * S], [0, 0.17 * S]], 8);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const lx = sgn * (railHalfX * 0.72);
        const ly = railTopY + 0.34 * S;
        const lz = aftRailZ - 0.18 * S;
        makeStrutBetween(`stern_lantern_arm_${side}`, [lx, railTopY, aftRailZ], [lx, ly - 0.14 * S, lz], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lb = makeMesh(`stern_lantern_glow_${side}`, lanternBodyGeo, matGlow, false);
        lb.position.set(lx, ly, lz);
        const lc = makeMesh(`stern_lantern_cap_${side}`, lanternCapGeo, matBrass);
        lc.position.set(lx, ly + 0.13 * S, lz);
        animGroup.add(lb, lc);
    }
    lanternBodyGeo.dispose();
    lanternCapGeo.dispose();

    // Maritime Compass Nameplate Decal on Stern Transom
    const transomDecalMat = makeCanvasDecal('mat_ship_transom_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.trim, primaryColor: pal.brass, accentColor: pal.sail });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('ship_transom_medallion', sternCastle, transomDecalMat, [0.44 * S, 0.44 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, -0.34 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // Articulated Rudder (rudder_pivot)
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [0, L.keelY + 0.56 * S, -L.hullHalfL - 0.02 * S], {
        role: 'rudder_steer', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderPts = [[0, -0.34 * S], [-0.46 * S, -0.38 * S], [-0.52 * S, 0.04 * S], [-0.30 * S, 0.38 * S], [0, 0.42 * S]];
    const rudderBlade = makeMesh('ship_rudder_blade', makeBeveledExtrude(rudderPts, 0.10 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.02 * S }), matTrim);
    rudderBlade.rotation.y = Math.PI;
    rudderPivot.add(rudderBlade);

    // Articulated Ship's Helm Wheel (helm_wheel_pivot)
    const helmZ = sternZ + L.sternLen * 0.20;
    const helmStand = makeMesh('helm_pedestal', makeRoundedBox(0.24 * S, 0.62 * S, 0.26 * S, 0.04 * S, 2, 2.5, 0.88), matTrim);
    helmStand.position.set(0, qDeckY + 0.32 * S, helmZ + 0.08 * S);
    animGroup.add(helmStand);

    const helmPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', animGroup, [0, qDeckY + 0.58 * S, helmZ - 0.08 * S], {
        role: 'helm_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const rHelm = 0.32 * S;
    const wheelRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        wheelRingPts.push([Math.cos(a) * rHelm, Math.sin(a) * rHelm, 0]);
    }
    helmPivot.add(makeMesh('helm_wheel_rim', makeTaperedTube(wheelRingPts, 0.032 * S, 24, 8, { closed: true }), matTrim));
    const helmHub = makeMesh('helm_wheel_hub', makeLatheProfile([[0, -0.06 * S], [0.08 * S, -0.05 * S], [0.08 * S, 0.05 * S], [0, 0.06 * S]], 10), matBrass);
    helmHub.rotation.x = Math.PI * 0.5;
    helmPivot.add(helmHub);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        makeStrutBetween(`helm_spoke_${i}`, [0, 0, 0], [Math.cos(a) * (rHelm + 0.11 * S), Math.sin(a) * (rHelm + 0.11 * S), 0], 0.018 * S, matDeck, { parent: helmPivot, embed: 0.01 * S });
    }

    // 4. Forecastle, Bowsprit & Figurehead
    const foreZ = L.hullHalfL - L.foreLen * 0.62;
    const forecastle = markNamedPart(makeMesh(
        'ship_forecastle',
        makeRoundedBox(L.beamHalfW * 1.42, L.foreH, L.foreLen, 0.06 * S, 2, 2.4, 0.88),
        matHull
    ));
    forecastle.position.set(0, L.deckY + L.foreH * 0.44, foreZ);
    animGroup.add(forecastle);

    const foreDeck = makeMesh('ship_fore_deck', makeRoundedBox(L.beamHalfW * 1.32, 0.10 * S, L.foreLen * 0.96, 0.03 * S, 1, 2.5), matDeck);
    foreDeck.position.set(0, L.deckY + L.foreH + 0.02 * S, foreZ);
    animGroup.add(foreDeck);

    const bowspritStart = [0, L.deckY + L.foreH - 0.04 * S, L.hullHalfL * 0.72];
    const bowspritEnd = [0, L.deckY + L.foreH + 0.86 * S, L.hullHalfL + L.bowspritLen];
    const bowsprit = markNamedPart(makeMesh(
        'ship_bowsprit',
        makeTaperedTube([bowspritStart, bowspritEnd], [0.11 * S, 0.048 * S], 12, 10),
        matDeck
    ));
    animGroup.add(bowsprit);
    makeStrutBetween('bowsprit_bobstay', [0, L.keelY + 0.82 * S, L.hullHalfL * 0.96], [0, L.deckY + L.foreH + 0.46 * S, L.hullHalfL + L.bowspritLen * 0.56], 0.024 * S, matRope, { parent: animGroup, embed: 0.02 * S });

    // Golden Stylized Figurehead under Bowsprit
    const figHead = markNamedPart(makeMesh('ship_figurehead', makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.25 }), matBrass));
    figHead.position.set(0, L.deckY + 0.28 * S, L.hullHalfL + 0.14 * S);
    animGroup.add(figHead);

    // 5. Main Mast, Crow's Nest, Billowing Sails, 512px Jolly Roger Decal & Skinned Flag
    const buildMastAssembly = (prefix, mastZ, mastH, rBase, hasCrowsNest, hasEmblem) => {
        const mastBaseY = L.deckY + 0.02 * S;
        const mastGeo = makeLatheProfile([
            [0, 0], [rBase * 1.12, 0.02 * S], [rBase, 0.18 * S],
            [rBase * 0.78, mastH * 0.58], [rBase * 0.52, mastH], [0, mastH + 0.04 * S]
        ], 12);
        const mastMesh = markNamedPart(makeMesh(`${prefix}_mast`, mastGeo, matDeck));
        mastMesh.position.set(0, mastBaseY, mastZ);
        animGroup.add(mastMesh);

        const collar = makeMesh(`${prefix}_collar`, makeLatheProfile([[0, 0], [rBase * 1.55, 0], [rBase * 1.45, 0.18 * S], [0, 0.18 * S]], 10), matTrim);
        collar.position.set(0, mastBaseY, mastZ);
        animGroup.add(collar);

        // Lower Yard & Main Billowing Sail
        const yardY = mastBaseY + mastH * 0.52;
        const yardHalfW = (hasCrowsNest ? 1.85 : 1.42) * S;
        const yardZ = mastZ + rBase + 0.04 * S;
        const yardMesh = makeMesh(`${prefix}_yard_low`, makeTaperedTube([[-yardHalfW, yardY, yardZ], [0, yardY, yardZ], [yardHalfW, yardY, yardZ]], [0.045 * S, 0.085 * S, 0.045 * S], 12, 8), matTrim);
        animGroup.add(yardMesh);

        const sailH = (hasCrowsNest ? 1.78 : 1.38) * S;
        const sailGeo = makeSubdividedSheet(yardHalfW * 1.82, sailH, 0.03 * S, {
            segX: 12, segY: 8, topWidthRatio: 0.96, bottomWidthRatio: 1.04,
            curveZ: 0.34 * S, pleatAmp: 0.035 * S, pleatCount: 5, centered: false
        });
        const sailMesh = markNamedPart(makeMesh(`${prefix}_sail_low`, sailGeo, matSail));
        sailMesh.receiveShadow = false;
        sailMesh.position.set(0, yardY - 0.02 * S, yardZ + 0.02 * S);
        animGroup.add(sailMesh);

        if (hasEmblem) {
            const jollyMat = makeCanvasDecal('mat_jolly_roger_emblem', (ctx2d, w, h) => {
                ctx2d.clearRect(0, 0, w, h);
                // Bold horizontal corsair bands + stylized skull & cutlasses
                ctx2d.fillStyle = pal.stripe;
                ctx2d.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.10);
                ctx2d.fillRect(w * 0.06, h * 0.84, w * 0.88, h * 0.10);
                ctx2d.strokeStyle = pal.flag;
                ctx2d.lineWidth = w * 0.055;
                ctx2d.lineCap = 'round';
                ctx2d.beginPath(); ctx2d.moveTo(w * 0.24, h * 0.28); ctx2d.lineTo(w * 0.76, h * 0.76); ctx2d.stroke();
                ctx2d.beginPath(); ctx2d.moveTo(w * 0.76, h * 0.28); ctx2d.lineTo(w * 0.24, h * 0.76); ctx2d.stroke();
                ctx2d.fillStyle = pal.flag;
                ctx2d.beginPath(); ctx2d.arc(w * 0.50, h * 0.46, w * 0.19, 0, Math.PI * 2); ctx2d.fill();
                ctx2d.fillRect(w * 0.40, h * 0.58, w * 0.20, h * 0.13);
                ctx2d.fillStyle = pal.sail;
                ctx2d.beginPath(); ctx2d.arc(w * 0.43, h * 0.46, w * 0.048, 0, Math.PI * 2); ctx2d.fill();
                ctx2d.beginPath(); ctx2d.arc(w * 0.57, h * 0.46, w * 0.048, 0, Math.PI * 2); ctx2d.fill();
                ctx2d.fillStyle = pal.brass;
                ctx2d.font = `bold ${Math.round(w * 0.075)}px sans-serif`;
                ctx2d.textAlign = 'center';
                ctx2d.fillText('CORSAIR', w * 0.5, h * 0.135, w * 0.76);
            }, { width: 512, height: 512, roughness: 0.76, metalness: 0.04 });
            mountSurfaceDecal('main_sail_emblem', sailMesh, jollyMat, [yardHalfW * 1.18, sailH * 0.72], {
                face: '+z', surfaceOffset: 0.014 * S, conformToSurface: 'auto', parent: animGroup
            });
        }

        // Upper Yard & Topsail
        const topYardY = mastBaseY + mastH * 0.84;
        const topYardHalfW = yardHalfW * 0.68;
        const topYardZ = mastZ + rBase * 0.7 + 0.03 * S;
        animGroup.add(makeMesh(`${prefix}_yard_top`, makeTaperedTube([[-topYardHalfW, topYardY, topYardZ], [0, topYardY, topYardZ], [topYardHalfW, topYardY, topYardZ]], [0.036 * S, 0.065 * S, 0.036 * S], 10, 8), matTrim));
        const topSailH = sailH * 0.58;
        const topSailMesh = makeMesh(`${prefix}_sail_top`, makeSubdividedSheet(topYardHalfW * 1.76, topSailH, 0.026 * S, {
            segX: 10, segY: 6, topWidthRatio: 0.94, bottomWidthRatio: 1.06,
            curveZ: 0.24 * S, pleatAmp: 0.025 * S, pleatCount: 4, centered: false
        }), matSail);
        topSailMesh.receiveShadow = false;
        topSailMesh.position.set(0, topYardY - 0.02 * S, topYardZ + 0.02 * S);
        animGroup.add(topSailMesh);

        // Crow's Nest on Main Mast
        if (hasCrowsNest) {
            const nestY = mastBaseY + mastH * 0.62;
            const nestMesh = markNamedPart(makeMesh(`${prefix}_crows_nest`, makeLatheProfile([
                [0, 0], [0.24 * S, 0], [0.40 * S, 0.12 * S], [0.48 * S, 0.44 * S],
                [0.42 * S, 0.44 * S], [0.34 * S, 0.14 * S], [0, 0.12 * S]
            ], 12), matTrim));
            nestMesh.position.set(0, nestY, mastZ);
            animGroup.add(nestMesh);
        }

        // Port & Starboard Rope Shrouds
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `${prefix}_shroud_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.beamHalfW * 0.84, L.deckY + L.bulwarkH, mastZ - 0.22 * S],
                [sgn * rBase * 0.8, mastBaseY + mastH * 0.66, mastZ],
                0.018 * S, matRope, { parent: animGroup, embed: 0.02 * S }
            );
        }

        return mastBaseY + mastH;
    };

    const mainMastTopY = buildMastAssembly('main', L.mainMastZ, L.mainMastH, L.rMainMast, true, true);

    if (mastCount === '2') {
        const foreMastTopY = buildMastAssembly('fore', L.foreMastZ, L.foreMastH, L.rForeMast, false, false);
        makeStrutBetween('mast_forestay', [0, L.deckY + L.foreH + 0.66 * S, L.hullHalfL + L.bowspritLen * 0.78], [0, foreMastTopY - 0.28 * S, L.foreMastZ], 0.020 * S, matRope, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('mast_interstay', [0, foreMastTopY - 0.22 * S, L.foreMastZ], [0, mainMastTopY - 0.32 * S, L.mainMastZ], 0.020 * S, matRope, { parent: animGroup, embed: 0.02 * S });
    } else {
        makeStrutBetween('sloop_forestay', [0, L.deckY + L.foreH + 0.66 * S, L.hullHalfL + L.bowspritLen * 0.78], [0, mainMastTopY - 0.34 * S, L.mainMastZ], 0.020 * S, matRope, { parent: animGroup, embed: 0.02 * S });
    }

    // Skinned Flowing Jolly Roger Pennant on Main Masthead (flag_pivot -> flag_1..3_bone)
    const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, mainMastTopY - 0.08 * S, L.mainMastZ], {
        role: 'flag_wave', kind: 'rigid_pivot', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-25, 25], z: [-15, 15] }
    }));
    const flagGeo = makeSubdividedSheet(0.03 * S, 0.56 * S, 1.38 * S, {
        segX: 2, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.0, pleatAmp: 0.04 * S, pleatCount: 3, centered: true
    });
    flagGeo.translate(0, 0, -0.68 * S);
    const flagRig = bindAutoSkinByAxis('jolly_roger_flag', flagGeo, matFlag, {
        boneCount: 3, bonePrefix: 'flag', axis: 'z', invert: true, pinRoot: true, parent: flagPivot
    });
    flagRig.mesh.receiveShadow = false;

    // 6. Always-On Asymmetric Deck Storytelling Props (Barrel, Crate, Rope Coil)
    const barrelGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.23 * S, 0.24 * S], [0.18 * S, 0.48 * S], [0, 0.48 * S]], 10);
    const barrel = makeMesh('deck_rum_barrel', barrelGeo, matHull);
    barrel.position.set(-L.beamHalfW * 0.54, L.deckY + 0.07 * S, -0.32 * S);
    barrel.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(barrel);

    const crate = makeMesh('deck_supply_crate', makeRoundedBox(0.46 * S, 0.38 * S, 0.46 * S, 0.03 * S, 1, 2.5), matDeck);
    crate.position.set(-L.beamHalfW * 0.52, L.deckY + 0.26 * S, 0.24 * S);
    crate.rotation.y = 0.26;
    animGroup.add(crate);

    const coilPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        coilPts.push([Math.cos(a) * 0.22 * S, 0, Math.sin(a) * 0.22 * S]);
    }
    const ropeCoil = makeMesh('deck_rope_coil', makeTaperedTube(coilPts, 0.048 * S, 18, 6, { closed: true }), matRope);
    ropeCoil.position.set(L.beamHalfW * 0.50, L.deckY + 0.11 * S, 0.55 * S);
    animGroup.add(ropeCoil);

    // 7. Structure Knob: Broadside Cannons, Starboard Iron Anchor & Port Boarding Gangplank
    if (hasCannonsAndAnchor) {
        const cannonGeo = makeLatheProfile([
            [0, -0.26 * S], [0.11 * S, -0.24 * S], [0.13 * S, -0.14 * S],
            [0.095 * S, 0.22 * S], [0.115 * S, 0.26 * S], [0.08 * S, 0.28 * S], [0, 0.28 * S]
        ], 10);
        const portFrameGeo = makeRoundedBox(0.10 * S, 0.28 * S, 0.30 * S, 0.02 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            for (const [ci, cz] of [[1, -0.78 * S], [2, 0.04 * S], [3, 0.86 * S]]) {
                const px = sgn * (L.beamHalfW * 0.90);
                const py = L.deckY - 0.12 * S;
                const pf = makeMesh(`gunport_${side}_${ci}`, portFrameGeo, matTrim);
                pf.position.set(px, py, cz);
                const cb = makeMesh(`cannon_${side}_${ci}`, cannonGeo, matIron);
                cb.position.set(px + sgn * 0.18 * S, py, cz);
                cb.rotation.z = -sgn * Math.PI * 0.5;
                animGroup.add(pf, cb);
            }
        }
        cannonGeo.dispose();
        portFrameGeo.dispose();

        // Asymmetric Starboard Iron Anchor + Chain
        const anchorX = -L.beamHalfW * 0.86;
        const anchorY = L.deckY - 0.18 * S;
        const anchorZ = L.hullHalfL * 0.56;
        makeStrutBetween('anchor_chain', [anchorX + 0.14 * S, L.deckY + 0.36 * S, anchorZ], [anchorX - 0.06 * S, anchorY + 0.36 * S, anchorZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const anchorPts = [
            [-0.04 * S, 0.36 * S], [0.04 * S, 0.36 * S], [0.04 * S, -0.18 * S],
            [0.24 * S, -0.06 * S], [0.30 * S, -0.14 * S], [0.06 * S, -0.34 * S],
            [-0.06 * S, -0.34 * S], [-0.30 * S, -0.14 * S], [-0.24 * S, -0.06 * S],
            [-0.04 * S, -0.18 * S]
        ];
        const anchorMesh = markNamedPart(makeMesh('ship_iron_anchor', makeBeveledExtrude(anchorPts, 0.07 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.015 * S }), matIron));
        anchorMesh.position.set(anchorX - 0.08 * S, anchorY, anchorZ);
        animGroup.add(anchorMesh);

        // Asymmetric Port Boarding Gangplank
        const plank = markNamedPart(makeMesh('ship_boarding_plank', makeRoundedBox(1.18 * S, 0.08 * S, 0.44 * S, 0.02 * S, 1, 2.5), matDeck));
        plank.position.set(L.beamHalfW * 1.12, L.deckY + 0.32 * S, -0.22 * S);
        plank.rotation.z = -0.22;
        animGroup.add(plank);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.beamHalfW * 0.92, L.deckY + 0.12 * S, -0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.deckY + L.mainMastH * 0.62 + 0.14 * S, L.mainMastZ], [0, 0, 0], { accepts: ['character_rider', 'vfx_status', 'prop_small'] });
    addSocket('helm_station', animGroup, [0, qDeckY + 0.08 * S, helmZ - 0.42 * S], [0, 0, 0], { accepts: ['character_driver'] });

    addAutoCollider([waterPlinth, hullMesh], { name: 'col_ship_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(sternCastle, { name: 'col_ship_stern', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_ship_masts', type: 'box', parentNode: animGroup,
        center: [0, L.deckY + L.mainMastH * 0.52, L.mainMastZ + 0.35 * S],
        halfExtents: [1.65 * S, L.mainMastH * 0.48, (mastCount === '2' ? 1.55 : 0.72) * S],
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