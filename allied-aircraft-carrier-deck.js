// Asset: allied_aircraft_carrier_deck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Monumental WWII Allied aircraft carrier flight deck diorama with starboard island, catapult, and AA sponsons.
// 16D_world_landmark | rigClass: static_diorama | Pivot: bottom-center (+Z Bow, +X Port, -X Starboard)

export const meta = {
    id: 'allied_aircraft_carrier_deck',
    name: 'Allied Aircraft Carrier Deck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 16.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'aircraft_runway', 'naval_command'],
    sceneTags: ['aircraft_carrier', 'carrier', 'naval', 'allied', 'ww2', 'flight_deck', 'military', 'landmark', 'ship'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pacific_blue', options: ['pacific_blue', 'atlantic_slate', 'dazzle_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        islandHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasDeckEquipment: { type: 'boolean', group: 'structure', default: true },
        hasRadarArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pacific Measure 21',
            values: { colorway: 'pacific_blue', accentColor: '', islandHeightRatio: 1.0, hasDeckEquipment: true, hasRadarArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Escort Carrier Deck',
            values: { colorway: 'atlantic_slate', accentColor: '', islandHeightRatio: 0.9, hasDeckEquipment: false, hasRadarArray: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Fleet Flagship Deck',
            values: { colorway: 'pacific_blue', accentColor: '', islandHeightRatio: 1.15, hasDeckEquipment: true, hasRadarArray: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Flight Ops',
            values: { colorway: 'atlantic_slate', accentColor: '#FF9E2C', islandHeightRatio: 1.05, hasDeckEquipment: true, hasRadarArray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dazzle Assault Deck',
            values: { colorway: 'dazzle_olive', accentColor: '#00E5FF', islandHeightRatio: 1.0, hasDeckEquipment: true, hasRadarArray: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['allied_carrier_fighter', 'naval_deck_tractor_tug', 'quad_bofors_aa_turret', 'naval_radar_command_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pacific_blue', 'atlantic_slate', 'dazzle_olive'], 'pacific_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const islandHeightRatio = clamp(options.islandHeightRatio, 0.9, 1.15, 1.0);
    const hasDeckEquipment = options.hasDeckEquipment !== undefined ? Boolean(options.hasDeckEquipment) : true;
    const hasRadarArray = options.hasRadarArray !== undefined ? Boolean(options.hasRadarArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, islandHeightRatio, hasDeckEquipment, hasRadarArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        pacific_blue: {
            hull: '#4B5D73',
            lightSteel: '#6A7B8E',
            darkSteel: '#2E3640',
            deck: '#3D4B5C',
            brass: '#D4A24C',
            hazard: '#E09F3E',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        atlantic_slate: {
            hull: '#5A636E',
            lightSteel: '#85909C',
            darkSteel: '#31373F',
            deck: '#495059',
            brass: '#C99B49',
            hazard: '#D9534F',
            glass: '#7CC4E8',
            glow: '#FFB347'
        },
        dazzle_olive: {
            hull: '#535E52',
            lightSteel: '#7B8778',
            darkSteel: '#323833',
            deck: '#474F49',
            brass: '#CFA355',
            hazard: '#E2A83B',
            glass: '#84C9D9',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pacific_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hullW: 15.8 * S,
        hullL: 28.4 * S,
        waterlineH: 3.1 * S,
        hangarW: 17.2 * S,
        hangarL: 27.6 * S,
        hangarH: 5.2 * S,
        deckW: 21.2 * S,
        deckL: 31.8 * S,
        deckThick: 0.9 * S,
        deckBotY: 8.2 * S,
        deckTopY: 9.1 * S,
        islandX: -7.5 * S,
        islandZ: 1.0 * S,
        islandW: 4.1 * S,
        islandL: 12.4 * S,
        islandBaseH: 4.5 * S * islandHeightRatio,
        bridgeH: 3.4 * S * islandHeightRatio,
        funnelH: 7.4 * S * islandHeightRatio,
        towerH: 3.8 * S * islandHeightRatio,
        mastH: 6.6 * S * islandHeightRatio,
        rBeacon: 0.34 * S,
        rLightLens: 0.14 * S,
        rBarrel: 0.08 * S,
        hasDeckEquipment,
        hasRadarArray
    });

    const matHull = makeMat('mat_cv_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.62,
        metalness: 0.22,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matLightSteel = makeMat('mat_cv_light_steel', 'secondary_trim', {
        color: pal.lightSteel,
        roughness: 0.48,
        metalness: 0.28,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matDarkSteel = makeMat('mat_cv_dark_steel', 'metal_hardware', {
        color: pal.darkSteel,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matDeck = makeMat('mat_cv_deck', 'wood_natural', {
        color: pal.deck,
        roughness: 0.76,
        metalness: 0.04,
        microTexture: true,
        microKind: 'wood'
    });
    const matBrass = makeMat('mat_cv_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.55,
        hdrMetalness: 0.86
    });
    const matHazard = makeMat('mat_cv_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.56,
        metalness: 0.06
    });
    const matGlass = makeMat('mat_cv_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.18,
        transparent: true,
        opacity: 0.74,
        depthWrite: false
    });
    const matGlow = makeMat('mat_cv_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pacific_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cv_hull) matByName.mat_cv_hull.color.set(p.hull);
        if (matByName.mat_cv_light_steel) matByName.mat_cv_light_steel.color.set(p.lightSteel);
        if (matByName.mat_cv_dark_steel) matByName.mat_cv_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_cv_deck) matByName.mat_cv_deck.color.set(p.deck);
        if (matByName.mat_cv_brass) matByName.mat_cv_brass.color.set(p.brass);
        if (matByName.mat_cv_hazard) matByName.mat_cv_hazard.color.set(p.hazard);
        if (matByName.mat_cv_glass) matByName.mat_cv_glass.color.set(p.glass);
        if (matByName.mat_cv_glow) {
            matByName.mat_cv_glow.color.set(g);
            setDayEmissive(matByName.mat_cv_glow, g, 0.32);
            setNightEmissive(matByName.mat_cv_glow, g, 1.75);
        }
    });

    const hullGroup = animGroup;

    // --- 1. Hull Plinth, Hangar Deckhouse, Bow Prow & Stern Fantail ---
    const waterlineHull = markNamedPart(makeMesh(
        'carrier_waterline_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.waterlineH, L.hullL, 0.24 * S, 2, 2.45, 1.06)),
        matDarkSteel
    ));
    waterlineHull.position.set(0, L.waterlineH * 0.5, 0);
    hullGroup.add(waterlineHull);

    const hangarBody = markNamedPart(makeMesh(
        'carrier_hangar_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hangarW, L.hangarH, L.hangarL, 0.22 * S, 2, 2.45, 1.03)),
        matHull
    ));
    hangarBody.position.set(0, L.waterlineH + L.hangarH * 0.5 - 0.06 * S, 0);
    hullGroup.add(hangarBody);

    const bowPts = [
        [-L.hullW * 0.42, 0],
        [L.hullW * 0.42, 0],
        [L.hullW * 0.26, 2.6 * S],
        [0, 4.4 * S],
        [-L.hullW * 0.26, 2.6 * S]
    ];
    const bowProwGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowPts, L.waterlineH + L.hangarH - 0.35 * S, 0.14 * S, { axis: 'y', bevelSegments: 2 }));
    const bowProw = markNamedPart(makeMesh('carrier_bow_prow', bowProwGeo, matHull));
    bowProw.position.set(0, (L.waterlineH + L.hangarH - 0.35 * S) * 0.5 + 0.08 * S, L.hullL * 0.5 - 0.45 * S);
    hullGroup.add(bowProw);
    bowProwGeo.dispose();

    const sternFantail = markNamedPart(makeMesh(
        'carrier_stern_fantail',
        makeRoundedBox(L.hangarW - 1.4 * S, 2.8 * S, 3.0 * S, 0.18 * S, 2, 2.4),
        matHull
    ));
    sternFantail.position.set(0, L.waterlineH + 1.8 * S, -L.hangarL * 0.5 - 1.1 * S);
    hullGroup.add(sternFantail);

    const sternDeckCap = makeMesh(
        'carrier_stern_gallery_deck',
        makeRoundedBox(L.hangarW - 1.0 * S, 0.36 * S, 3.3 * S, 0.08 * S, 1, 2.4),
        matDarkSteel
    );
    sternDeckCap.position.set(0, L.waterlineH + 3.25 * S, -L.hangarL * 0.5 - 1.15 * S);
    hullGroup.add(sternDeckCap);

    // Recessed Hangar Bays on Port (+X) and Starboard (-X)
    const hangarBayPort = markNamedPart(makeMesh(
        'carrier_hangar_bay_port',
        makeRecessedPanel(1.1 * S, 3.4 * S, 8.8 * S, 0.34 * S, 0.72 * S, 0.06 * S, { upAxis: '+x' }),
        matDarkSteel
    ));
    hangarBayPort.position.set(L.hangarW * 0.5 + 0.12 * S, L.waterlineH + 2.2 * S, -1.6 * S);
    hullGroup.add(hangarBayPort);

    const hangarBayStbd = markNamedPart(makeMesh(
        'carrier_hangar_bay_stbd',
        makeRecessedPanel(1.1 * S, 3.4 * S, 7.6 * S, 0.34 * S, 0.72 * S, 0.06 * S, { upAxis: '-x' }),
        matDarkSteel
    ));
    hangarBayStbd.position.set(-L.hangarW * 0.5 - 0.12 * S, L.waterlineH + 2.2 * S, -3.2 * S);
    hullGroup.add(hangarBayStbd);

    // Bow anchor hawsepipes
    const hawseGeo = makeRoundedBox(0.55 * S, 0.75 * S, 0.75 * S, 0.12 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const hawse = makeMesh(`carrier_anchor_hawse_${sx > 0 ? 'l' : 'r'}`, hawseGeo, matDarkSteel);
        hawse.position.set(sx * (L.hullW * 0.30), L.waterlineH + 3.2 * S, L.hullL * 0.5 + 1.1 * S);
        hullGroup.add(hawse);
    }
    hawseGeo.dispose();

    // --- 2. Armored Cantilevered Flight Deck, Catwalks, Elevator & Struts ---
    const flightDeck = markNamedPart(makeMesh(
        'carrier_flight_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckL, 0.18 * S, 2, 2.45)),
        matDeck
    ));
    flightDeck.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    hullGroup.add(flightDeck);

    const deckArmorSkirt = makeMesh(
        'carrier_deck_armor_skirt',
        makeRoundedBox(L.deckW - 0.5 * S, 0.42 * S, L.deckL - 0.5 * S, 0.10 * S, 1, 2.4),
        matDarkSteel
    );
    deckArmorSkirt.position.set(0, L.deckBotY - 0.16 * S, 0);
    hullGroup.add(deckArmorSkirt);

    // Structural under-deck cantilever brackets bridging hangar hull to overhanging flight deck
    for (const sx of [-1, 1]) {
        for (let bi = 0; bi < 5; bi++) {
            const bz = (-10.8 + bi * 5.4) * S;
            makeStrutBetween(
                `carrier_deck_bracket_${sx > 0 ? 'l' : 'r'}_${bi + 1}`,
                [sx * (L.hangarW * 0.48), L.deckBotY - 2.3 * S, bz],
                [sx * (L.deckW * 0.46), L.deckBotY + 0.08 * S, bz],
                0.22 * S,
                matDarkSteel,
                { embed: 0.15 * S, radialSeg: 6, parent: hullGroup }
            );
        }
    }

    // Port & Starboard Catwalk Galleries (dropped 0.55m below flight deck for clean step)
    const catwalkGeo = makeRoundedBox(1.15 * S, 0.44 * S, L.deckL - 3.6 * S, 0.08 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const cw = markNamedPart(makeMesh(`carrier_catwalk_${sx > 0 ? 'port' : 'stbd'}`, catwalkGeo, matLightSteel));
        cw.position.set(sx * (L.deckW * 0.5 + 0.45 * S), L.deckTopY - 0.62 * S, -0.4 * S);
        hullGroup.add(cw);
    }
    catwalkGeo.dispose();

    // Port Deck-Edge Aircraft Elevator (+X)
    const elevatorDeck = markNamedPart(makeMesh(
        'carrier_port_elevator',
        bakeConvexEdgeHighlight(makeRoundedBox(4.2 * S, 0.52 * S, 7.2 * S, 0.10 * S, 2, 2.4)),
        matLightSteel
    ));
    elevatorDeck.position.set(L.deckW * 0.5 + 1.95 * S, L.deckTopY - 0.30 * S, 1.8 * S);
    hullGroup.add(elevatorDeck);

    const elevTrim = makeMesh(
        'carrier_elevator_hazard_coaming',
        makeRoundedBox(0.32 * S, 0.14 * S, 7.0 * S, 0.04 * S, 1, 2.4),
        matHazard
    );
    elevTrim.position.set(L.deckW * 0.5 + 3.85 * S, L.deckTopY - 0.02 * S, 1.8 * S);
    hullGroup.add(elevTrim);

    for (const ez of [-1.8 * S, 5.4 * S]) {
        makeStrutBetween(
            `carrier_elevator_strut_${ez > 0 ? 'f' : 'b'}`,
            [L.hangarW * 0.46, L.waterlineH + 1.4 * S, ez],
            [L.deckW * 0.5 + 3.1 * S, L.deckTopY - 0.48 * S, ez],
            0.24 * S,
            matDarkSteel,
            { embed: 0.15 * S, radialSeg: 6, parent: hullGroup }
        );
    }

    // 512px Flight Deck Runway Markings Decal (+Y face)
    const matDeckDecal = makeCanvasDecal('mat_cv_deck_markings', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        // Subtle stained plank seams
        ctx2d.strokeStyle = 'rgba(20, 28, 38, 0.28)';
        ctx2d.lineWidth = 2;
        for (let px = 24; px < w; px += 24) {
            ctx2d.beginPath();
            ctx2d.moveTo(px, 16);
            ctx2d.lineTo(px, h - 16);
            ctx2d.stroke();
        }
        // Centerline dashed white runway stripe
        ctx2d.fillStyle = '#F2F5F8';
        for (let py = 128; py < h - 84; py += 58) {
            ctx2d.fillRect(w * 0.5 - 8, py, 16, 34);
        }
        // Starboard foul line (yellow-amber)
        ctx2d.fillStyle = '#F0B43C';
        ctx2d.fillRect(w * 0.24, 32, 10, h - 64);
        // Port foul line
        ctx2d.fillRect(w * 0.88, 32, 8, h - 64);
        // Stern landing threshold bars
        ctx2d.fillStyle = '#F2F5F8';
        for (let bi = 0; bi < 4; bi++) {
            ctx2d.fillRect(w * 0.34 + bi * 52, h - 56, 26, 38);
        }
        // Bow Hull Numeral "10"
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('10', w * 0.56, 78, w * 0.42);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.04 });

    mountSurfaceDecal('carrier_deck_markings_decal', flightDeck, matDeckDecal, [L.deckW * 0.90, L.deckL * 0.92], {
        face: '+y',
        surfaceOffset: 0.018 * S,
        parent: hullGroup
    });

    // Forward Bow Catapult Track Rails (+Z) & Aft Arresting Wires (-Z)
    const catRailGeo = makeRoundedBox(0.32 * S, 0.14 * S, 11.4 * S, 0.04 * S, 1, 2.4);
    for (const cx of [1.8 * S, 2.6 * S]) {
        const rail = makeMesh(`carrier_catapult_rail_${cx > 2.2 * S ? 'l' : 'r'}`, catRailGeo, matDarkSteel);
        rail.position.set(cx, L.deckTopY + 0.05 * S, 8.6 * S);
        hullGroup.add(rail);
    }
    catRailGeo.dispose();

    const catShuttle = makeMesh('carrier_catapult_shuttle', makeRoundedBox(0.76 * S, 0.24 * S, 0.95 * S, 0.06 * S, 1, 2.4), matBrass);
    catShuttle.position.set(2.2 * S, L.deckTopY + 0.12 * S, 3.8 * S);
    hullGroup.add(catShuttle);

    const wireGeo = makeRoundedBox(14.8 * S, 0.09 * S, 0.12 * S, 0.03 * S, 1, 2.4);
    const sheaveGeo = makeRoundedBox(0.55 * S, 0.28 * S, 0.55 * S, 0.06 * S, 1, 2.4);
    for (let wi = 0; wi < 4; wi++) {
        const wz = (-13.2 + wi * 2.1) * S;
        const wire = makeMesh(`carrier_arresting_wire_${wi + 1}`, wireGeo, matDarkSteel);
        wire.position.set(1.2 * S, L.deckTopY + 0.045 * S, wz);
        hullGroup.add(wire);
        for (const sx of [-6.3 * S, 8.7 * S]) {
            const sheave = makeMesh(`carrier_wire_sheave_${wi + 1}_${sx > 0 ? 'l' : 'r'}`, sheaveGeo, matBrass);
            sheave.position.set(sx, L.deckTopY + 0.12 * S, wz);
            hullGroup.add(sheave);
        }
    }
    wireGeo.dispose();
    sheaveGeo.dispose();

    // --- 3. Starboard Island Superstructure (-X Hero Asymmetric Focal Mass) ---
    const islandBaseY = L.deckTopY - 0.12 * S;
    const islandBase = markNamedPart(makeMesh(
        'carrier_island_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.islandW, L.islandBaseH, L.islandL, 0.18 * S, 2, 2.45)),
        matLightSteel
    ));
    islandBase.position.set(L.islandX, islandBaseY + L.islandBaseH * 0.5, L.islandZ);
    hullGroup.add(islandBase);

    // Island Recessed Ready-Room Vestibule Portal (+X facing flight deck) & Bow Access Door (+Z)
    const islandDeckPortal = markNamedPart(makeMesh(
        'carrier_island_deck_portal',
        makeRecessedPanel(0.68 * S, 2.3 * S, 1.9 * S, 0.24 * S, 0.44 * S, 0.05 * S, { upAxis: '+x' }),
        matDarkSteel
    ));
    islandDeckPortal.position.set(L.islandX + L.islandW * 0.5 + 0.08 * S, L.deckTopY + 1.15 * S, L.islandZ + 2.6 * S);
    hullGroup.add(islandDeckPortal);

    const islandBowPortal = makeMesh(
        'carrier_island_bow_portal',
        makeRecessedPanel(1.7 * S, 2.2 * S, 0.62 * S, 0.22 * S, 0.38 * S, 0.05 * S, { upAxis: '+z' }),
        matDarkSteel
    );
    islandBowPortal.position.set(L.islandX, L.deckTopY + 1.12 * S, L.islandZ + L.islandL * 0.5 + 0.06 * S);
    hullGroup.add(islandBowPortal);

    // 512px Island Hull Number "10" Signboard (+X port side facing deck)
    const matIslandSign = makeCanvasDecal('mat_cv_island_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252C36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 140px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('10', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.72 });

    mountSurfaceDecal('carrier_island_numeral_sign', islandBase, matIslandSign, [3.0 * S, 1.5 * S], {
        face: '+x',
        offsetUV: [2.2 * S, 0.85 * S],
        surfaceOffset: 0.020 * S,
        parent: hullGroup
    });

    // Tier 2: Navigation Bridge & Pri-Fly Overhang
    const bridgeBaseY = islandBaseY + L.islandBaseH - 0.08 * S;
    const bridgeW = L.islandW - 0.32 * S;
    const bridgeL = 6.2 * S;
    const bridgeZ = L.islandZ + 2.4 * S;

    const bridgeBlock = markNamedPart(makeMesh(
        'carrier_island_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, L.bridgeH, bridgeL, 0.16 * S, 2, 2.45)),
        matHull
    ));
    bridgeBlock.position.set(L.islandX, bridgeBaseY + L.bridgeH * 0.5, bridgeZ);
    hullGroup.add(bridgeBlock);

    const bridgeCornice = makeMesh(
        'carrier_bridge_cornice',
        makeRoundedBox(bridgeW + 0.42 * S, 0.32 * S, bridgeL + 0.42 * S, 0.08 * S, 1, 2.4),
        matDarkSteel
    );
    bridgeCornice.position.set(L.islandX, bridgeBaseY + L.bridgeH - 0.08 * S, bridgeZ);
    hullGroup.add(bridgeCornice);

    // Bridge Armored Glass Windows (Front +Z and Port +X Pri-Fly)
    const bridgeGlassFront = makeMesh(
        'carrier_bridge_glass_front',
        makeRoundedBox(bridgeW - 0.7 * S, 1.15 * S, 0.16 * S, 0.04 * S, 1, 2.4),
        matGlass,
        false
    );
    bridgeGlassFront.position.set(L.islandX, bridgeBaseY + L.bridgeH * 0.58, bridgeZ + bridgeL * 0.5 + 0.04 * S);
    hullGroup.add(bridgeGlassFront);

    const bridgeGlassPort = makeMesh(
        'carrier_bridge_glass_port',
        makeRoundedBox(0.16 * S, 1.15 * S, bridgeL - 1.2 * S, 0.04 * S, 1, 2.4),
        matGlass,
        false
    );
    bridgeGlassPort.position.set(L.islandX + bridgeW * 0.5 + 0.04 * S, bridgeBaseY + L.bridgeH * 0.58, bridgeZ);
    hullGroup.add(bridgeGlassPort);

    const bridgeGlowStrip = makeMesh(
        'carrier_bridge_interior_glow',
        makeRoundedBox(bridgeW - 1.1 * S, 0.36 * S, 0.14 * S, 0.04 * S, 1, 2.4),
        matGlow,
        false
    );
    bridgeGlowStrip.position.set(L.islandX, bridgeBaseY + L.bridgeH * 0.56, bridgeZ + bridgeL * 0.5 - 0.08 * S);
    hullGroup.add(bridgeGlowStrip);

    // Overhanging Port & Starboard Bridge Wings
    const wingGeo = makeRoundedBox(1.35 * S, 0.95 * S, 2.2 * S, 0.10 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const bWing = makeMesh(`carrier_bridge_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matLightSteel);
        bWing.position.set(L.islandX + sx * (bridgeW * 0.5 + 0.52 * S), bridgeBaseY + 1.15 * S, bridgeZ + 1.4 * S);
        hullGroup.add(bWing);
    }
    wingGeo.dispose();

    // Tier 3: Armored Funnel / Smokestack (Aft of Bridge on Island)
    const funnelZ = L.islandZ - 3.3 * S;
    const funnel = markNamedPart(makeMesh(
        'carrier_island_funnel',
        bakeConvexEdgeHighlight(makeRoundedBox(2.9 * S, L.funnelH, 4.4 * S, 0.48 * S, 2, 2.5, 0.88)),
        matLightSteel
    ));
    funnel.position.set(L.islandX, bridgeBaseY + L.funnelH * 0.5 - 0.15 * S, funnelZ);
    hullGroup.add(funnel);

    const funnelTopCap = makeMesh(
        'carrier_funnel_cap',
        makeRoundedBox(2.75 * S, 1.05 * S, 4.15 * S, 0.38 * S, 2, 2.45),
        matDarkSteel
    );
    funnelTopCap.position.set(L.islandX, bridgeBaseY + L.funnelH - 0.35 * S, funnelZ);
    hullGroup.add(funnelTopCap);

    // Steam Exhaust Pipes flanking the funnel
    for (const sx of [-1, 1]) {
        const pipePts = [
            [L.islandX + sx * 1.42 * S, bridgeBaseY + 0.6 * S, funnelZ + 0.6 * S],
            [L.islandX + sx * 1.48 * S, bridgeBaseY + L.funnelH * 0.55, funnelZ + 0.5 * S],
            [L.islandX + sx * 1.32 * S, bridgeBaseY + L.funnelH - 0.25 * S, funnelZ + 0.2 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, [0.18 * S, 0.16 * S, 0.15 * S], 10, 6);
        hullGroup.add(makeMesh(`carrier_funnel_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matDarkSteel));
        pipeGeo.dispose();
    }

    // Tier 4: Upper Director Tower & Mk 37 Fire-Control Director
    const towerBaseY = bridgeBaseY + L.bridgeH - 0.08 * S;
    const directorTower = markNamedPart(makeMesh(
        'carrier_director_tower',
        bakeConvexEdgeHighlight(makeRoundedBox(2.6 * S, L.towerH, 3.6 * S, 0.14 * S, 2, 2.45, 0.88)),
        matLightSteel
    ));
    directorTower.position.set(L.islandX, towerBaseY + L.towerH * 0.5, bridgeZ + 0.4 * S);
    hullGroup.add(directorTower);

    const directorDome = markNamedPart(makeMesh(
        'carrier_mk37_director',
        makeRoundedBox(1.85 * S, 1.35 * S, 2.1 * S, 0.32 * S, 2, 2.5),
        matHull
    ));
    directorDome.position.set(L.islandX, towerBaseY + L.towerH + 0.55 * S, bridgeZ + 0.6 * S);
    hullGroup.add(directorDome);

    const rangefinderBar = makeMesh(
        'carrier_director_rangefinder',
        makeRoundedBox(2.9 * S, 0.34 * S, 0.36 * S, 0.08 * S, 1, 2.4),
        matDarkSteel
    );
    rangefinderBar.position.set(L.islandX, towerBaseY + L.towerH + 0.65 * S, bridgeZ + 0.7 * S);
    hullGroup.add(rangefinderBar);

    // Island Deck Floodlights (Port side illuminating flight deck)
    const floodBoxGeo = makeRoundedBox(0.44 * S, 0.52 * S, 0.52 * S, 0.06 * S, 1, 2.4);
    const floodLensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
    for (let fi = 0; fi < 3; fi++) {
        const fz = L.islandZ - 3.6 * S + fi * 3.6 * S;
        const fPod = makeMesh(`carrier_island_flood_${fi + 1}`, floodBoxGeo, matDarkSteel);
        fPod.position.set(L.islandX + L.islandW * 0.5 + 0.18 * S, bridgeBaseY + 0.45 * S, fz);
        hullGroup.add(fPod);
        const fLens = makeMesh(`carrier_island_flood_lens_${fi + 1}`, floodLensGeo, matGlow, false);
        fLens.position.set(L.islandX + L.islandW * 0.5 + 0.40 * S, bridgeBaseY + 0.45 * S, fz);
        hullGroup.add(fLens);
    }
    floodBoxGeo.dispose();
    floodLensGeo.dispose();

    // --- 4. Deck Edge Guidance Lights (Port & Starboard) ---
    const edgeHouseGeo = makeRoundedBox(0.36 * S, 0.24 * S, 0.42 * S, 0.05 * S, 1, 2.4);
    const edgeLensGeo = new THREE.SphereGeometry(L.rLightLens, 8, 6);
    for (let li = 0; li < 4; li++) {
        const lz = (-11.5 + li * 7.6) * S;
        for (const sx of [-1, 1]) {
            const lx = sx * (L.deckW * 0.5 - 0.35 * S);
            const house = makeMesh(`carrier_edge_light_${sx > 0 ? 'l' : 'r'}_${li + 1}`, edgeHouseGeo, matDarkSteel);
            house.position.set(lx, L.deckTopY + 0.10 * S, lz);
            hullGroup.add(house);
            const lens = makeMesh(`carrier_edge_lens_${sx > 0 ? 'l' : 'r'}_${li + 1}`, edgeLensGeo, matGlow, false);
            lens.position.set(lx, L.deckTopY + 0.24 * S, lz);
            hullGroup.add(lens);
        }
    }
    edgeHouseGeo.dispose();
    edgeLensGeo.dispose();

    // --- 5. Optional Radar Mast, SK Bedspring Array & Aviation Beacon (hasRadarArray) ---
    let highestPointY = towerBaseY + L.towerH + 1.25 * S;
    if (L.hasRadarArray) {
        const mastBaseY = towerBaseY + L.towerH - 0.10 * S;
        const mastZ = bridgeZ - 0.85 * S;
        const mastTopY = mastBaseY + L.mastH;
        highestPointY = mastTopY + 1.35 * S;

        // Tripod Mast Legs
        for (const [tag, dx, dz] of [
            ['main', 0, 0.55 * S],
            ['port', 0.72 * S, -0.65 * S],
            ['stbd', -0.72 * S, -0.65 * S]
        ]) {
            makeStrutBetween(
                `carrier_mast_leg_${tag}`,
                [L.islandX + dx, mastBaseY, mastZ + dz],
                [L.islandX + dx * 0.22, mastTopY - 1.1 * S, mastZ + dz * 0.22],
                [0.18 * S, 0.12 * S],
                matLightSteel,
                { embed: 0.18 * S, radialSeg: 6, parent: hullGroup }
            );
        }

        const mastPlatform = markNamedPart(makeMesh(
            'carrier_mast_crows_nest',
            makeRoundedBox(1.85 * S, 0.34 * S, 1.85 * S, 0.08 * S, 1, 2.4),
            matDarkSteel
        ));
        mastPlatform.position.set(L.islandX, mastTopY - 1.45 * S, mastZ);
        hullGroup.add(mastPlatform);

        const topPole = makeMesh(
            'carrier_mast_topmast',
            makeRoundedBox(0.24 * S, 2.5 * S, 0.24 * S, 0.06 * S, 1, 2.4),
            matLightSteel
        );
        topPole.position.set(L.islandX, mastTopY - 0.15 * S, mastZ);
        hullGroup.add(topPole);

        // Signal Yardarms
        const yardMain = makeMesh('carrier_mast_yardarm_main', makeRoundedBox(5.2 * S, 0.18 * S, 0.18 * S, 0.04 * S, 1, 2.4), matDarkSteel);
        yardMain.position.set(L.islandX, mastTopY - 2.35 * S, mastZ);
        const yardUpper = makeMesh('carrier_mast_yardarm_upper', makeRoundedBox(3.4 * S, 0.15 * S, 0.15 * S, 0.04 * S, 1, 2.4), matDarkSteel);
        yardUpper.position.set(L.islandX, mastTopY - 0.75 * S, mastZ);
        hullGroup.add(yardMain, yardUpper);

        // SK "Bedspring" Air-Search Radar Dish
        const radarGroup = markNamedPart(makeMesh(
            'carrier_radar_bedspring_frame',
            makeRecessedPanel(3.1 * S, 2.6 * S, 0.34 * S, 0.22 * S, 0.18 * S, 0.04 * S, { upAxis: '+z' }),
            matBrass
        ));
        radarGroup.position.set(L.islandX, mastTopY - 0.35 * S, mastZ + 0.55 * S);
        radarGroup.rotation.y = 0.28;
        hullGroup.add(radarGroup);

        const radarRibGeo = makeRoundedBox(2.75 * S, 0.09 * S, 0.10 * S, 0.02 * S, 1, 2.4);
        for (let ri = 0; ri < 4; ri++) {
            const rib = makeMesh(`carrier_radar_rib_${ri + 1}`, radarRibGeo, matDarkSteel);
            rib.position.set(L.islandX, mastTopY - 1.15 * S + ri * 0.54 * S, mastZ + 0.55 * S);
            rib.rotation.y = 0.28;
            hullGroup.add(rib);
        }
        radarRibGeo.dispose();

        const mastBeacon = markNamedPart(makeMesh(
            'carrier_mast_aviation_beacon',
            new THREE.SphereGeometry(L.rBeacon, 10, 8),
            matGlow,
            false
        ));
        mastBeacon.position.set(L.islandX, mastTopY + 1.18 * S, mastZ);
        hullGroup.add(mastBeacon);
    } else {
        const domeBeacon = makeMesh(
            'carrier_director_beacon',
            new THREE.SphereGeometry(L.rBeacon * 0.85, 10, 8),
            matGlow,
            false
        );
        domeBeacon.position.set(L.islandX, highestPointY + 0.18 * S, bridgeZ + 0.6 * S);
        hullGroup.add(domeBeacon);
        highestPointY += 0.45 * S;
    }

    // --- 6. Optional Deck Equipment: Blast Deflector, Crane, AA Turrets & Tug (hasDeckEquipment) ---
    if (L.hasDeckEquipment) {
        // Angled Blast Deflector Shield aft of catapult
        const deflector = markNamedPart(makeMesh(
            'carrier_blast_deflector',
            bakeConvexEdgeHighlight(makeRoundedBox(3.8 * S, 1.35 * S, 0.28 * S, 0.06 * S, 1, 2.4)),
            matLightSteel
        ));
        deflector.position.set(2.2 * S, L.deckTopY + 0.52 * S, 1.9 * S);
        deflector.rotation.x = -0.52;
        hullGroup.add(deflector);

        for (const dx of [-1.2 * S, 0, 1.2 * S]) {
            makeStrutBetween(
                `carrier_deflector_strut_${dx === 0 ? 'c' : (dx > 0 ? 'l' : 'r')}`,
                [2.2 * S + dx, L.deckTopY - 0.04 * S, 1.1 * S],
                [2.2 * S + dx, L.deckTopY + 0.72 * S, 1.65 * S],
                0.09 * S,
                matDarkSteel,
                { embed: 0.06 * S, radialSeg: 6, parent: hullGroup }
            );
        }

        // Deck Salvage Crane ("Tilly") aft of island
        const craneX = L.islandX + 0.8 * S;
        const craneZ = L.islandZ - 7.8 * S;
        const craneBase = markNamedPart(makeMesh(
            'carrier_deck_crane_base',
            makeRoundedBox(1.8 * S, 1.55 * S, 2.1 * S, 0.14 * S, 1, 2.4),
            matHazard
        ));
        craneBase.position.set(craneX, L.deckTopY + 0.72 * S, craneZ);
        hullGroup.add(craneBase);

        makeStrutBetween(
            'carrier_deck_crane_boom_l',
            [craneX + 0.42 * S, L.deckTopY + 1.25 * S, craneZ + 0.2 * S],
            [craneX + 2.8 * S, L.deckTopY + 5.1 * S, craneZ - 1.4 * S],
            0.14 * S,
            matDarkSteel,
            { embed: 0.10 * S, radialSeg: 6, parent: hullGroup }
        );
        makeStrutBetween(
            'carrier_deck_crane_boom_r',
            [craneX - 0.42 * S, L.deckTopY + 1.25 * S, craneZ + 0.2 * S],
            [craneX + 2.8 * S, L.deckTopY + 5.1 * S, craneZ - 1.4 * S],
            0.14 * S,
            matDarkSteel,
            { embed: 0.10 * S, radialSeg: 6, parent: hullGroup }
        );
        const craneHook = makeMesh('carrier_crane_hook_block', makeRoundedBox(0.45 * S, 0.65 * S, 0.45 * S, 0.08 * S, 1, 2.4), matBrass);
        craneHook.position.set(craneX + 2.8 * S, L.deckTopY + 4.45 * S, craneZ - 1.4 * S);
        hullGroup.add(craneHook);

        // Twin 40mm Bofors AA Gun Tubs (3 Port Sponsons + 1 Stern Fantail)
        const aaPositions = [
            ['port_bow', L.deckW * 0.5 + 0.55 * S, L.deckTopY - 0.20 * S, 10.2 * S, 0.35],
            ['port_mid', L.deckW * 0.5 + 0.55 * S, L.deckTopY - 0.20 * S, -4.8 * S, 0.0],
            ['port_aft', L.deckW * 0.5 + 0.55 * S, L.deckTopY - 0.20 * S, -11.4 * S, -0.35],
            ['stern_center', 0, L.waterlineH + 3.45 * S, -L.hangarL * 0.5 - 1.35 * S, Math.PI]
        ];
        const tubGeo = makeRoundedBox(2.1 * S, 1.05 * S, 2.1 * S, 0.36 * S, 2, 2.5);
        const shieldGeo = makeRoundedBox(1.15 * S, 0.92 * S, 0.95 * S, 0.14 * S, 1, 2.4);
        for (const [tag, ax, ay, az, yaw] of aaPositions) {
            const tub = markNamedPart(makeMesh(`carrier_aa_tub_${tag}`, tubGeo, matLightSteel));
            tub.position.set(ax, ay, az);
            hullGroup.add(tub);

            const shield = makeMesh(`carrier_aa_shield_${tag}`, shieldGeo, matDarkSteel);
            shield.position.set(ax, ay + 0.68 * S, az);
            shield.rotation.y = yaw;
            hullGroup.add(shield);

            const dirX = Math.sin(yaw);
            const dirZ = Math.cos(yaw);
            const sideX = Math.cos(yaw);
            const sideZ = -Math.sin(yaw);
            for (const bOff of [-0.22 * S, 0.22 * S]) {
                makeStrutBetween(
                    `carrier_aa_barrel_${tag}_${bOff > 0 ? 'l' : 'r'}`,
                    [ax + sideX * bOff, ay + 0.85 * S, az + sideZ * bOff],
                    [ax + sideX * bOff + dirX * 1.85 * S, ay + 1.55 * S, az + sideZ * bOff + dirZ * 1.85 * S],
                    L.rBarrel,
                    matDarkSteel,
                    { embed: 0.12 * S, radialSeg: 6, parent: hullGroup }
                );
            }
        }
        tubGeo.dispose();
        shieldGeo.dispose();

        // Parked Deck Tug Tractor & Ordnance Crates along Starboard Foul Line
        const tugBody = markNamedPart(makeMesh(
            'carrier_deck_tug_tractor',
            bakeConvexEdgeHighlight(makeRoundedBox(1.45 * S, 0.95 * S, 2.4 * S, 0.16 * S, 1, 2.45)),
            matHazard
        ));
        tugBody.position.set(L.islandX + 3.4 * S, L.deckTopY + 0.45 * S, L.islandZ + 7.4 * S);
        tugBody.rotation.y = -0.18;
        hullGroup.add(tugBody);

        const tugHood = makeMesh('carrier_tug_seat_hood', makeRoundedBox(1.1 * S, 0.55 * S, 1.15 * S, 0.12 * S, 1, 2.4), matDarkSteel);
        tugHood.position.set(L.islandX + 3.4 * S, L.deckTopY + 1.05 * S, L.islandZ + 7.6 * S);
        tugHood.rotation.y = -0.18;
        hullGroup.add(tugHood);

        const crateGeo = makeRoundedBox(1.05 * S, 0.72 * S, 1.55 * S, 0.08 * S, 1, 2.4);
        for (const [ci, cz] of [[1, -1.6 * S], [2, -3.5 * S]]) {
            const crate = makeMesh(`carrier_ordnance_crate_${ci}`, crateGeo, matBrass);
            crate.position.set(L.islandX + 3.05 * S, L.deckTopY + 0.34 * S, L.islandZ + cz);
            hullGroup.add(crate);
        }
        crateGeo.dispose();
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('front_entry', hullGroup, [0, L.deckTopY, L.deckL * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', hullGroup, [L.islandX, highestPointY + 0.35 * S, bridgeZ - 0.85 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('catapult_launch', hullGroup, [2.2 * S, L.deckTopY + 0.08 * S, 8.6 * S], [0, 0, 0], { accepts: ['vfx_thruster', 'prop_small'] });
    addSocket('elevator_bay', hullGroup, [L.deckW * 0.5 + 1.95 * S, L.deckTopY, 1.8 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([waterlineHull, hangarBody, bowProw, sternFantail], { name: 'col_carrier_hull', type: 'box', parentNode: hullGroup, layer: 'architecture' });
    addAutoCollider(flightDeck, { name: 'col_carrier_deck', type: 'box', parentNode: hullGroup, layer: 'architecture' });
    addAutoCollider([islandBase, bridgeBlock, funnel, directorTower], { name: 'col_carrier_island', type: 'box', parentNode: hullGroup, layer: 'architecture' });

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