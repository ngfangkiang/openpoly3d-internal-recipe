// Asset: tokyo_tower_landmark | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Iconic 32m Tokyo Tower lattice monument with FootTown pavilion, twin observation decks, and aviation spire.
// Rig: static_diorama | Sub-Archetype: 16D_world_landmark | Sockets: front_entry, roof_mount

export const meta = {
    id: 'tokyo_tower_landmark',
    name: 'Tokyo Tower Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'observation_deck'],
    sceneTags: ['landmark', 'tower', 'tokyo', 'japan', 'lattice', 'monument', 'city', 'architecture'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'international_orange', options: ['international_orange', 'sakura_gold', 'midnight_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic International Orange',
            values: { colorway: 'international_orange', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Civic Tower',
            values: { colorway: 'international_orange', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Sakura Commemorative',
            values: { colorway: 'sakura_gold', accentColor: '', spireRatio: 1.15, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Landmark Night Illumination',
            values: { colorway: 'international_orange', accentColor: '#FF9E2C', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Midnight Cyber Spire',
            values: { colorway: 'midnight_cyber', accentColor: '#00E5FF', spireRatio: 1.1, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shibuya_crossing_road', 'tokyo_metro_train_car', 'japanese_convenience_store', 'city_street_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['international_orange', 'sakura_gold', 'midnight_cyber'], 'international_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        international_orange: {
            primary: '#E8432E',
            white: '#F2F4F7',
            steel: '#4B5360',
            stone: '#7C8490',
            plaza: '#48505C',
            glass: '#7CC6E8',
            glow: '#FF9E2C',
            beacon: '#FF3B30'
        },
        sakura_gold: {
            primary: '#E47B96',
            white: '#FFF6EE',
            steel: '#5A525C',
            stone: '#C9B8A8',
            plaza: '#544B52',
            glass: '#A4D8F0',
            glow: '#FFD17A',
            beacon: '#FF6B9A'
        },
        midnight_cyber: {
            primary: '#2F6FD6',
            white: '#DCE4EE',
            steel: '#2C3340',
            stone: '#3B4352',
            plaza: '#222832',
            glass: '#64B8E6',
            glow: '#00E5FF',
            beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.international_orange;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const plinthH = 0.55 * S;
    const plinth2H = 0.72 * S;
    const plazaTopY = plinthH + plinth2H;
    const footH = 2.85 * S;
    const mainDeckBotY = 13.8 * S;
    const mainDeckH = 2.15 * S;
    const mainDeckTopY = mainDeckBotY + mainDeckH;
    const topDeckBotY = 22.8 * S;
    const topDeckH = 1.48 * S;
    const topDeckTopY = topDeckBotY + topDeckH;
    const mastH = 3.8 * S * spireRatio;
    const needleH = 3.7 * S * spireRatio;
    const spireTopY = topDeckTopY + mastH + needleH;

    const L = strictLayout({
        S,
        plinthW: 11.4 * S,
        plinthH,
        plinth2W: 10.2 * S,
        plinth2H,
        plazaTopY,
        footW: 6.8 * S,
        footH,
        footTopY: plazaTopY + footH,
        legBaseHalf: 4.15 * S,
        legMidHalf: 1.92 * S,
        mainDeckBotY,
        mainDeckW: 4.75 * S,
        mainDeckH,
        mainDeckTopY,
        upperBaseHalf: 1.54 * S,
        upperTopHalf: 0.90 * S,
        topDeckBotY,
        topDeckW: 2.55 * S,
        topDeckH,
        topDeckTopY,
        mastH,
        needleH,
        spireTopY,
        tierSegments
    });

    const matOrange = makeMat('mat_tt_orange', 'primary_surface', {
        color: pal.primary,
        roughness: 0.42,
        metalness: 0.26,
        hdrMetalness: 0.44,
        weathering: 'subtle'
    });
    const matWhite = makeMat('mat_tt_white', 'secondary_trim', {
        color: pal.white,
        roughness: 0.44,
        metalness: 0.22,
        hdrMetalness: 0.38,
        weathering: 'subtle'
    });
    const matSteel = makeMat('mat_tt_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matStone = makeMat('mat_tt_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone'
    });
    const matPlaza = makeMat('mat_tt_plaza', 'stone_mineral', {
        color: pal.plaza,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone'
    });
    const matGlass = makeMat('mat_tt_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.24,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
    });
    const matDeckGlow = makeMat('mat_tt_deck_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_tt_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.international_orange;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tt_orange) matByName.mat_tt_orange.color.set(p.primary);
        if (matByName.mat_tt_white) matByName.mat_tt_white.color.set(p.white);
        if (matByName.mat_tt_steel) matByName.mat_tt_steel.color.set(p.steel);
        if (matByName.mat_tt_stone) matByName.mat_tt_stone.color.set(p.stone);
        if (matByName.mat_tt_plaza) matByName.mat_tt_plaza.color.set(p.plaza);
        if (matByName.mat_tt_glass) matByName.mat_tt_glass.color.set(p.glass);
        if (matByName.mat_tt_deck_glow) {
            matByName.mat_tt_deck_glow.color.set(g);
            setDayEmissive(matByName.mat_tt_deck_glow, g, 0.25);
            setNightEmissive(matByName.mat_tt_deck_glow, g, 1.55);
        }
        if (matByName.mat_tt_beacon) {
            matByName.mat_tt_beacon.color.set(b);
            setDayEmissive(matByName.mat_tt_beacon, b, 0.45);
            setNightEmissive(matByName.mat_tt_beacon, b, 1.85);
        }
    });

    // ---- 1. Stepped Plaza Plinth & FootTown Base Pavilion ----
    const plinth1 = markNamedPart(makeMesh(
        'tower_plaza_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.14 * S, 2, 2.5),
        matStone
    ));
    plinth1.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth1);

    const plinth2 = markNamedPart(makeMesh(
        'tower_plaza_deck',
        makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2W, 0.12 * S, 2, 2.5),
        matPlaza
    ));
    plinth2.position.set(0, L.plinthH + L.plinth2H * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth2);

    const footTown = markNamedPart(makeMesh(
        'foottown_pavilion',
        bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footW, 0.16 * S, 2, 2.45)),
        matWhite
    ));
    footTown.position.set(0, L.plazaTopY + L.footH * 0.5 - 0.04 * S, 0);
    animGroup.add(footTown);

    const footCornice = makeMesh(
        'foottown_roof_parapet',
        makeRoundedBox(L.footW + 0.24 * S, 0.34 * S, L.footW + 0.24 * S, 0.08 * S, 1, 2.5),
        matOrange
    );
    footCornice.position.set(0, L.footTopY - 0.14 * S, 0);
    animGroup.add(footCornice);

    const footBand = makeMesh(
        'foottown_mid_fascia',
        makeRoundedBox(L.footW + 0.10 * S, 0.26 * S, L.footW + 0.10 * S, 0.06 * S, 1, 2.5),
        matSteel
    );
    footBand.position.set(0, L.plazaTopY + L.footH * 0.52, 0);
    animGroup.add(footBand);

    // Front recessed entrance vestibule (+Z) & rear service alcove (-Z)
    const entryPortal = markNamedPart(makeMesh(
        'foottown_front_entry',
        makeRecessedPanel(2.6 * S, 1.85 * S, 0.62 * S, 0.28 * S, 0.38 * S, 0.05 * S, { upAxis: '+z' }),
        matSteel
    ));
    entryPortal.position.set(0, L.plazaTopY + 0.92 * S, L.footW * 0.5 + 0.04 * S);
    animGroup.add(entryPortal);

    const entryAwning = makeMesh(
        'foottown_entry_awning',
        makeRoundedBox(3.15 * S, 0.22 * S, 0.95 * S, 0.05 * S, 1, 2.4),
        matOrange
    );
    entryAwning.position.set(0, L.plazaTopY + 1.96 * S, L.footW * 0.5 + 0.36 * S);
    animGroup.add(entryAwning);

    const rearPortal = makeMesh(
        'foottown_rear_service_bay',
        makeRecessedPanel(2.2 * S, 1.55 * S, 0.56 * S, 0.24 * S, 0.32 * S, 0.04 * S, { upAxis: '-z' }),
        matSteel
    );
    rearPortal.position.set(0, L.plazaTopY + 0.78 * S, -L.footW * 0.5 - 0.04 * S);
    animGroup.add(rearPortal);

    // 512px Landmark Signage Plaque on FootTown front fascia
    const matPlaque = makeCanvasDecal('mat_tt_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.primary;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TOKYO TOWER', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('333M OBSERVATORY', w * 0.5, h * 0.76, w - 96);
    }, {
        width: 512,
        height: 160,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('foottown_sign_plaque', footTown, matPlaque, [2.85 * S, 0.68 * S], {
        face: '+z',
        offsetUV: [0, 0.92 * S],
        surfaceOffset: 0.024 * S,
        parent: animGroup
    });

    // Asymmetric rooftop HVAC & side telemetry kiosk on FootTown (+X side) for Hero Asymmetry
    const hvacUnit = makeMesh(
        'foottown_roof_hvac',
        makeRoundedBox(1.55 * S, 0.62 * S, 1.15 * S, 0.08 * S, 1, 2.4),
        matSteel
    );
    hvacUnit.position.set(1.65 * S, L.footTopY + 0.28 * S, -1.45 * S);
    animGroup.add(hvacUnit);

    const sideKiosk = makeMesh(
        'foottown_ticket_kiosk',
        makeRoundedBox(1.25 * S, 1.45 * S, 1.65 * S, 0.10 * S, 1, 2.4),
        matWhite
    );
    sideKiosk.position.set(L.footW * 0.5 + 0.48 * S, L.plazaTopY + 0.72 * S, 1.15 * S);
    animGroup.add(sideKiosk);

    const kioskRoof = makeMesh(
        'foottown_ticket_kiosk_roof',
        makeRoundedBox(1.42 * S, 0.18 * S, 1.82 * S, 0.05 * S, 1, 2.4),
        matOrange
    );
    kioskRoof.position.set(L.footW * 0.5 + 0.48 * S, L.plazaTopY + 1.50 * S, 1.15 * S);
    animGroup.add(kioskRoof);

    // ---- 2. Four Concrete Pier Footings & Sweeping Lower Lattice Legs ----
    const pierGeo = makeRoundedBox(1.65 * S, 1.35 * S, 1.65 * S, 0.14 * S, 2, 2.5, 0.86);
    const cornerSigns = [
        [1, 1, 'fl'],
        [-1, 1, 'fr'],
        [1, -1, 'bl'],
        [-1, -1, 'br']
    ];
    for (const [sx, sz, tag] of cornerSigns) {
        const pier = markNamedPart(makeMesh(`tower_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sx * L.legBaseHalf, L.plazaTopY + 0.58 * S, sz * L.legBaseHalf);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    // Helper: exponential curve for iconic Tokyo Tower sweep from plaza piers to Main Deck
    const evalLowerHalf = (u) => L.legMidHalf + (L.legBaseHalf - L.legMidHalf) * Math.pow(1 - u, 1.48);
    const evalLowerY = (u) => (L.plazaTopY + 1.05 * S) + u * (L.mainDeckBotY - (L.plazaTopY + 1.05 * S) + 0.18 * S);

    const lowerSubSteps = L.tierSegments + 1;
    const rLegBot = 0.42 * S;
    const rLegTop = 0.26 * S;
    const rBraceLower = 0.11 * S;

    for (let seg = 0; seg < lowerSubSteps; seg++) {
        const u0 = seg / lowerSubSteps;
        const u1 = (seg + 1) / lowerSubSteps;
        const h0 = evalLowerHalf(u0);
        const h1 = evalLowerHalf(u1);
        const y0 = evalLowerY(u0);
        const y1 = evalLowerY(u1);
        const r0 = rLegBot + (rLegTop - rLegBot) * u0;
        const r1 = rLegBot + (rLegTop - rLegBot) * u1;
        // Iconic alternating International Orange & White aviation warning bands
        const segMat = seg % 2 === 0 ? matOrange : matWhite;

        for (const [sx, sz, tag] of cornerSigns) {
            makeStrutBetween(
                `lower_leg_${tag}_s${seg + 1}`,
                [sx * h0, y0, sz * h0],
                [sx * h1, y1, sz * h1],
                [r0, r1],
                segMat,
                { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
            );
        }

        // Horizontal girdle tie-ring at top of each segment (skip final segment merged into deck)
        if (seg < lowerSubSteps - 1) {
            const ringPairs = [
                [[h1, y1, h1], [-h1, y1, h1], 'f'],
                [[h1, y1, -h1], [-h1, y1, -h1], 'b'],
                [[h1, y1, h1], [h1, y1, -h1], 'l'],
                [[-h1, y1, h1], [-h1, y1, -h1], 'r']
            ];
            for (const [pA, pB, fTag] of ringPairs) {
                makeStrutBetween(
                    `lower_ring_s${seg + 1}_${fTag}`,
                    pA,
                    pB,
                    rBraceLower * 1.25,
                    segMat,
                    { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
                );
            }
        }

        // Diagonal X-bracing on all 4 faces above FootTown roofline (offset +/- 0.025*S so zero Z-fighting)
        if (seg >= 1) {
            const dOff = 0.028 * S;
            // Front (+Z) & Back (-Z)
            for (const [sz, fTag] of [[1, 'f'], [-1, 'b']]) {
                makeStrutBetween(
                    `lower_xbrace_a_s${seg + 1}_${fTag}`,
                    [-h0, y0, sz * (h0 + dOff)],
                    [h1, y1, sz * (h1 + dOff)],
                    rBraceLower,
                    segMat,
                    { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
                );
                makeStrutBetween(
                    `lower_xbrace_b_s${seg + 1}_${fTag}`,
                    [h0, y0, sz * (h0 - dOff)],
                    [-h1, y1, sz * (h1 - dOff)],
                    rBraceLower,
                    segMat,
                    { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
                );
            }
            // Left (+X) & Right (-X)
            for (const [sx, fTag] of [[1, 'l'], [-1, 'r']]) {
                makeStrutBetween(
                    `lower_xbrace_a_s${seg + 1}_${fTag}`,
                    [sx * (h0 + dOff), y0, -h0],
                    [sx * (h1 + dOff), y1, h1],
                    rBraceLower,
                    segMat,
                    { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
                );
                makeStrutBetween(
                    `lower_xbrace_b_s${seg + 1}_${fTag}`,
                    [sx * (h0 - dOff), y0, h0],
                    [sx * (h1 - dOff), y1, -h1],
                    rBraceLower,
                    segMat,
                    { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }

    // Central elevator core shaft bridging FootTown up to Main Deck
    const lowerCoreH = L.mainDeckBotY - L.footTopY + 0.45 * S;
    const lowerCore = markNamedPart(makeMesh(
        'tower_elevator_core_lower',
        makeRoundedBox(1.55 * S, lowerCoreH, 1.55 * S, 0.12 * S, 1, 2.5, 0.88),
        matSteel
    ));
    lowerCore.position.set(0, L.footTopY + lowerCoreH * 0.5 - 0.18 * S, 0);
    animGroup.add(lowerCore);

    // ---- 3. Main Observation Deck (150m Deck) ----
    const mainDeckBase = markNamedPart(makeMesh(
        'main_deck_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mainDeckW, L.mainDeckH, L.mainDeckW, 0.18 * S, 2, 2.45)),
        matWhite
    ));
    mainDeckBase.position.set(0, L.mainDeckBotY + L.mainDeckH * 0.5, 0);
    animGroup.add(mainDeckBase);

    const mainDeckTrimBot = makeMesh(
        'main_deck_trim_lower',
        makeRoundedBox(L.mainDeckW + 0.24 * S, 0.36 * S, L.mainDeckW + 0.24 * S, 0.08 * S, 1, 2.5),
        matOrange
    );
    mainDeckTrimBot.position.set(0, L.mainDeckBotY + 0.18 * S, 0);
    animGroup.add(mainDeckTrimBot);

    const mainDeckTrimTop = makeMesh(
        'main_deck_trim_upper',
        makeRoundedBox(L.mainDeckW + 0.28 * S, 0.36 * S, L.mainDeckW + 0.28 * S, 0.08 * S, 1, 2.5),
        matOrange
    );
    mainDeckTrimTop.position.set(0, L.mainDeckTopY - 0.16 * S, 0);
    animGroup.add(mainDeckTrimTop);

    // Panoramic observation glass band & warm interior glow strip (stepped >= 0.03*S)
    const mainGlassBand = markNamedPart(makeMesh(
        'main_deck_window_band',
        makeRoundedBox(L.mainDeckW + 0.10 * S, 0.92 * S, L.mainDeckW + 0.10 * S, 0.10 * S, 1, 2.5),
        matGlass,
        false
    ));
    mainGlassBand.position.set(0, L.mainDeckBotY + L.mainDeckH * 0.5, 0);
    animGroup.add(mainGlassBand);

    const mainGlowBand = makeMesh(
        'main_deck_interior_glow',
        makeRoundedBox(L.mainDeckW + 0.04 * S, 0.52 * S, L.mainDeckW + 0.04 * S, 0.08 * S, 1, 2.5),
        matDeckGlow,
        false
    );
    mainGlowBand.position.set(0, L.mainDeckBotY + L.mainDeckH * 0.5, 0);
    animGroup.add(mainGlowBand);

    // Underside corbel struts supporting overhanging Main Deck corners
    const corbelY0 = L.mainDeckBotY - 1.35 * S;
    const corbelH0 = evalLowerHalf((corbelY0 - (L.plazaTopY + 1.05 * S)) / (L.mainDeckBotY - (L.plazaTopY + 1.05 * S)));
    for (const [sx, sz, tag] of cornerSigns) {
        makeStrutBetween(
            `main_deck_corbel_${tag}`,
            [sx * corbelH0, corbelY0, sz * corbelH0],
            [sx * (L.mainDeckW * 0.44), L.mainDeckBotY + 0.08 * S, sz * (L.mainDeckW * 0.44)],
            0.16 * S,
            matOrange,
            { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // Asymmetric broadcast microwave dish on Main Deck rooftop (-X/+Z corner)
    const dishBase = makeMesh(
        'main_deck_relay_mast',
        makeRoundedBox(0.32 * S, 0.95 * S, 0.32 * S, 0.05 * S, 1, 2.4),
        matSteel
    );
    dishBase.position.set(-L.mainDeckW * 0.36, L.mainDeckTopY + 0.42 * S, L.mainDeckW * 0.32);
    animGroup.add(dishBase);

    const dishPts = [[0, 0], [0.46 * S, 0.14 * S], [0.42 * S, 0.20 * S], [0, 0.08 * S]];
    const dishGeo = makeLatheProfile(dishPts, 12);
    dishGeo.rotateX(Math.PI * 0.42);
    const dishMesh = makeMesh('main_deck_microwave_dish', dishGeo, matWhite);
    dishMesh.position.set(-L.mainDeckW * 0.36, L.mainDeckTopY + 0.86 * S, L.mainDeckW * 0.36);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    // ---- 4. Upper Tapered Lattice Shaft (Main Deck -> Top Deck) ----
    const upperSubSteps = Math.max(2, L.tierSegments);
    const evalUpperHalf = (u) => L.upperBaseHalf + (L.upperTopHalf - L.upperBaseHalf) * u;
    const evalUpperY = (u) => (L.mainDeckTopY - 0.10 * S) + u * (L.topDeckBotY - (L.mainDeckTopY - 0.10 * S) + 0.12 * S);
    const rUpperLeg = 0.22 * S;
    const rUpperBrace = 0.085 * S;

    for (let seg = 0; seg < upperSubSteps; seg++) {
        const u0 = seg / upperSubSteps;
        const u1 = (seg + 1) / upperSubSteps;
        const h0 = evalUpperHalf(u0);
        const h1 = evalUpperHalf(u1);
        const y0 = evalUpperY(u0);
        const y1 = evalUpperY(u1);
        const segMat = seg % 2 === 0 ? matWhite : matOrange;

        for (const [sx, sz, tag] of cornerSigns) {
            makeStrutBetween(
                `upper_leg_${tag}_s${seg + 1}`,
                [sx * h0, y0, sz * h0],
                [sx * h1, y1, sz * h1],
                [rUpperLeg * (1 - 0.22 * u0), rUpperLeg * (1 - 0.22 * u1)],
                segMat,
                { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
            );
        }

        if (seg < upperSubSteps - 1) {
            for (const [pA, pB, fTag] of [
                [[h1, y1, h1], [-h1, y1, h1], 'f'],
                [[h1, y1, -h1], [-h1, y1, -h1], 'b'],
                [[h1, y1, h1], [h1, y1, -h1], 'l'],
                [[-h1, y1, h1], [-h1, y1, -h1], 'r']
            ]) {
                makeStrutBetween(
                    `upper_ring_s${seg + 1}_${fTag}`,
                    pA,
                    pB,
                    rUpperBrace * 1.2,
                    segMat,
                    { embed: 0.05 * S, radialSeg: 6, parent: animGroup }
                );
            }
        }

        const dOff = 0.022 * S;
        for (const [sz, fTag] of [[1, 'f'], [-1, 'b']]) {
            makeStrutBetween(
                `upper_xbrace_a_s${seg + 1}_${fTag}`,
                [-h0, y0, sz * (h0 + dOff)],
                [h1, y1, sz * (h1 + dOff)],
                rUpperBrace,
                segMat,
                { embed: 0.05 * S, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `upper_xbrace_b_s${seg + 1}_${fTag}`,
                [h0, y0, sz * (h0 - dOff)],
                [-h1, y1, sz * (h1 - dOff)],
                rUpperBrace,
                segMat,
                { embed: 0.05 * S, radialSeg: 6, parent: animGroup }
            );
        }
        for (const [sx, fTag] of [[1, 'l'], [-1, 'r']]) {
            makeStrutBetween(
                `upper_xbrace_a_s${seg + 1}_${fTag}`,
                [sx * (h0 + dOff), y0, -h0],
                [sx * (h1 + dOff), y1, h1],
                rUpperBrace,
                segMat,
                { embed: 0.05 * S, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `upper_xbrace_b_s${seg + 1}_${fTag}`,
                [sx * (h0 - dOff), y0, h0],
                [sx * (h1 - dOff), y1, -h1],
                rUpperBrace,
                segMat,
                { embed: 0.05 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    const upperCoreH = L.topDeckBotY - L.mainDeckTopY + 0.35 * S;
    const upperCore = makeMesh(
        'tower_elevator_core_upper',
        makeRoundedBox(0.88 * S, upperCoreH, 0.88 * S, 0.08 * S, 1, 2.5, 0.82),
        matSteel
    );
    upperCore.position.set(0, L.mainDeckTopY + upperCoreH * 0.5 - 0.14 * S, 0);
    animGroup.add(upperCore);

    // ---- 5. Top Observation Deck (250m Deck) ----
    const topDeck = markNamedPart(makeMesh(
        'top_deck_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.topDeckW, L.topDeckH, L.topDeckW, 0.14 * S, 2, 2.45)),
        matWhite
    ));
    topDeck.position.set(0, L.topDeckBotY + L.topDeckH * 0.5, 0);
    animGroup.add(topDeck);

    const topDeckRim = makeMesh(
        'top_deck_orange_collar',
        makeRoundedBox(L.topDeckW + 0.22 * S, 0.28 * S, L.topDeckW + 0.22 * S, 0.06 * S, 1, 2.5),
        matOrange
    );
    topDeckRim.position.set(0, L.topDeckTopY - 0.14 * S, 0);
    animGroup.add(topDeckRim);

    const topDeckGlass = makeMesh(
        'top_deck_window_band',
        makeRoundedBox(L.topDeckW + 0.08 * S, 0.68 * S, L.topDeckW + 0.08 * S, 0.08 * S, 1, 2.5),
        matGlass,
        false
    );
    topDeckGlass.position.set(0, L.topDeckBotY + L.topDeckH * 0.5, 0);
    animGroup.add(topDeckGlass);

    const topDeckGlow = makeMesh(
        'top_deck_interior_glow',
        makeRoundedBox(L.topDeckW + 0.03 * S, 0.36 * S, L.topDeckW + 0.03 * S, 0.06 * S, 1, 2.5),
        matDeckGlow,
        false
    );
    topDeckGlow.position.set(0, L.topDeckBotY + L.topDeckH * 0.5, 0);
    animGroup.add(topDeckGlow);

    // ---- 6. Broadcast Antenna Mast & Aviation Beacon Spire ----
    const mastBaseY = L.topDeckTopY - 0.08 * S;
    const mastLower = markNamedPart(makeMesh(
        'spire_broadcast_mast',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, L.mastH, 1.18 * S, 0.12 * S, 2, 2.5, 0.56)),
        matOrange
    ));
    mastLower.position.set(0, mastBaseY + L.mastH * 0.5, 0);
    animGroup.add(mastLower);

    const mastCollarGeo = makeRoundedBox(1, 0.24 * S, 1, 0.05 * S, 1, 2.5);
    for (let mi = 1; mi <= 3; mi++) {
        const u = mi / 4;
        const cw = 1.18 * S * (1 - 0.44 * u) + 0.18 * S;
        const collar = makeMesh(`spire_mast_collar_${mi}`, mastCollarGeo, mi % 2 === 1 ? matWhite : matSteel);
        collar.scale.set(cw, 1, cw);
        collar.position.set(0, mastBaseY + L.mastH * u, 0);
        animGroup.add(collar);
    }
    mastCollarGeo.dispose();

    // Helical cable conduit wrapping the broadcast mast
    const mastRibbonGeo = wrapRibbonOnSurface(
        (y, t) => (0.64 * S) * (1 - 0.42 * t) + 0.04 * S,
        mastBaseY + 0.35 * S,
        mastBaseY + L.mastH - 0.35 * S,
        { turns: 1.5, samples: 24, thickness: 0.08 * S, width: 0.18 * S, embed: 0.02 * S }
    );
    animGroup.add(makeMesh('spire_helical_conduit', mastRibbonGeo, matWhite));
    mastRibbonGeo.dispose();

    // Watertight stepped broadcast needle via makeLatheProfile
    const needleBaseY = mastBaseY + L.mastH - 0.06 * S;
    const needlePts = [
        [0, 0],
        [0.34 * S, 0],
        [0.30 * S, L.needleH * 0.28],
        [0.24 * S, L.needleH * 0.30],
        [0.20 * S, L.needleH * 0.62],
        [0.14 * S, L.needleH * 0.64],
        [0.09 * S, L.needleH * 0.96],
        [0, L.needleH]
    ];
    const needleGeo = makeLatheProfile(needlePts, 12);
    const needleMesh = markNamedPart(makeMesh('spire_antenna_needle', needleGeo, matWhite));
    needleMesh.position.set(0, needleBaseY, 0);
    animGroup.add(needleMesh);
    needleGeo.dispose();

    // Orange aviation band ring midway up the needle
    const needleRing = makeMesh(
        'spire_needle_band',
        makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.06 * S, 1, 2.4),
        matOrange
    );
    needleRing.position.set(0, needleBaseY + L.needleH * 0.46, 0);
    animGroup.add(needleRing);

    // Top aviation warning beacon
    const rBeacon = 0.26 * S;
    const beaconGeo = new THREE.SphereGeometry(rBeacon, 10, 8);
    const beaconMesh = markNamedPart(makeMesh('spire_aviation_beacon', beaconGeo, matBeacon, false));
    beaconMesh.position.set(0, needleBaseY + L.needleH + rBeacon * 0.65, 0);
    animGroup.add(beaconMesh);
    beaconGeo.dispose();

    // ---- 7. Optional Architectural Floodlights & Plaza Bollards ----
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.56 * S, 0.82 * S, 0.56 * S, 0.08 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        const floodCoords = [
            [-0.84, 0.84, 'fl'],
            [0.84, 0.84, 'fr'],
            [-0.84, -0.84, 'bl'],
            [0.84, -0.84, 'br']
        ];
        for (const [fx, fz, tag] of floodCoords) {
            const post = makeMesh(`plaza_floodlight_${tag}`, lampGeo, matSteel);
            placeOnPlinth(post, plinth2, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`plaza_flood_lens_${tag}`, lensGeo, matDeckGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.48 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();

        const bollardGeo = makeRoundedBox(0.28 * S, 0.72 * S, 0.28 * S, 0.06 * S, 1, 2.5);
        for (const [bx, tag] of [[-1.65 * S, 'l'], [1.65 * S, 'r']]) {
            const bol = makeMesh(`plaza_entry_bollard_${tag}`, bollardGeo, matOrange);
            bol.position.set(bx, L.plazaTopY + 0.34 * S, L.plinth2W * 0.44);
            animGroup.add(bol);
        }
        bollardGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Architecture Colliders ----
    addSocket('front_entry', animGroup, [0, L.plazaTopY, L.footW * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, needleBaseY + L.needleH + rBeacon * 1.8, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_tower_plaza_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.footTopY) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.footTopY * 0.5, L.plinthW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_main_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.footTopY + L.mainDeckTopY) * 0.5, 0],
        halfExtents: [L.legBaseHalf * 0.82, (L.mainDeckTopY - L.footTopY) * 0.5, L.legBaseHalf * 0.82],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_upper_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.mainDeckTopY + L.spireTopY) * 0.5, 0],
        halfExtents: [L.topDeckW * 0.55, (L.spireTopY - L.mainDeckTopY) * 0.5, L.topDeckW * 0.55],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}