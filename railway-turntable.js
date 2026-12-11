// Asset: railway_turntable | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// 6m modular railway turntable with recessed cylindrical pit, ring rail, articulated girder bridge,
// optional operator cab, configurable radial track spurs, dwarf signals, and night yard beacons.

export const meta = {
    id: 'railway_turntable',
    name: 'Railway Turntable',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'railway_turntable'],
    sceneTags: ['railway', 'turntable', 'track', 'train', 'depot', 'roundhouse', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_iron', options: ['heritage_iron', 'industrial_hazard', 'metro_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pitDepth: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.56, step: 0.04 },
        girderHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.64, step: 0.04 },
        spurCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasOperatorCab: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Heritage Depot 4-Way', values: { colorway: 'heritage_iron', accentColor: '', pitDepth: 0.42, girderHeight: 0.48, spurCount: 4, hasOperatorCab: true, nightMode: false } },
        compact_min: { label: 'Compact 2-Way Open Deck', values: { colorway: 'metro_steel', accentColor: '', pitDepth: 0.32, girderHeight: 0.36, spurCount: 2, hasOperatorCab: false, nightMode: false } },
        grand_max: { label: 'Roundhouse 6-Way Heavy', values: { colorway: 'industrial_hazard', accentColor: '', pitDepth: 0.56, girderHeight: 0.64, spurCount: 6, hasOperatorCab: true, nightMode: false } },
        night_or_state: { label: 'Night Yard Signals', values: { colorway: 'heritage_iron', accentColor: '#FF9E2C', pitDepth: 0.44, girderHeight: 0.52, spurCount: 4, hasOperatorCab: true, nightMode: true } },
        alt_silhouette: { label: '6-Way Manual Hand-Crank', values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', pitDepth: 0.40, girderHeight: 0.44, spurCount: 6, hasOperatorCab: false, nightMode: false } }
    },
    relatedAssets: ['railway_straight_track', 'railway_signal_gantry', 'railway_roundhouse_bay', 'railway_buffer_stop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_iron', 'industrial_hazard', 'metro_steel'], 'heritage_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pitDepth = clamp(options.pitDepth, 0.32, 0.56, 0.42);
    const girderHeight = clamp(options.girderHeight, 0.36, 0.64, 0.48);
    const spurCount = clampInt(options.spurCount, 2, 6, 4);
    const hasOperatorCab = options.hasOperatorCab !== undefined ? Boolean(options.hasOperatorCab) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pitDepth, girderHeight, spurCount, hasOperatorCab, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_iron: {
            concrete: '#767D87', ballast: '#5E5852', wood: '#7D5433',
            girder: '#3A4654', cab: '#8F3A3A', trim: '#D4A24C',
            rail: '#C2CDD8', ironDark: '#2E343D', glow: '#FF9E2C'
        },
        industrial_hazard: {
            concrete: '#6D737D', ballast: '#55514B', wood: '#6E4A2C',
            girder: '#464F5A', cab: '#D48A2A', trim: '#E2B43C',
            rail: '#C6D0DA', ironDark: '#262B33', glow: '#FF3B6B'
        },
        metro_steel: {
            concrete: '#828B96', ballast: '#666B72', wood: '#5C5752',
            girder: '#4D5C6E', cab: '#2F6FD6', trim: '#B8C4D0',
            rail: '#D0DBE5', ironDark: '#2C333E', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        pitFloorH: 0.14,
        pitDepth,
        apronY: 0.14 + pitDepth,
        rPit: 2.26,
        rRing: 2.02,
        rHub: 0.42,
        rWheel: 0.10,
        bridgeL: 4.44,
        bridgeW: 2.08,
        halfGauge: 0.68,
        sleeperH: 0.046,
        railH: 0.078,
        railTopY: 0.14 + pitDepth + 0.046 + 0.078,
        girderH: girderHeight,
        girderX: 1.04,
        spurCount,
        hasOperatorCab
    });

    const smooth = roleProfile.smoothness || 2.55;

    const matConcrete = makeMat('mat_tt_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matBallast = makeMat('mat_tt_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.91, metalness: 0.02, microKind: 'stone'
    });
    const matWood = makeMat('mat_tt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_y'
    });
    const matGirder = makeMat('mat_tt_girder', 'primary_surface', {
        color: pal.girder, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matCab = makeMat('mat_tt_cab', 'cloth_accent', {
        color: pal.cab, roughness: 0.46, metalness: 0.22, hdrMetalness: 0.40, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_tt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRail = makeMat('mat_tt_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matIronDark = makeMat('mat_tt_iron_dark', 'metal_hardware', {
        color: pal.ironDark, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_tt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.44,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_tt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tt_concrete) matByName.mat_tt_concrete.color.set(p.concrete);
        if (matByName.mat_tt_ballast) matByName.mat_tt_ballast.color.set(p.ballast);
        if (matByName.mat_tt_wood) matByName.mat_tt_wood.color.set(p.wood);
        if (matByName.mat_tt_girder) matByName.mat_tt_girder.color.set(p.girder);
        if (matByName.mat_tt_cab) matByName.mat_tt_cab.color.set(p.cab);
        if (matByName.mat_tt_trim) matByName.mat_tt_trim.color.set(p.trim);
        if (matByName.mat_tt_rail) matByName.mat_tt_rail.color.set(p.rail);
        if (matByName.mat_tt_iron_dark) matByName.mat_tt_iron_dark.color.set(p.ironDark);
        if (matByName.mat_tt_glow) {
            matByName.mat_tt_glow.color.set(g);
            setDayEmissive(matByName.mat_tt_glow, g, 0.28);
            setNightEmissive(matByName.mat_tt_glow, g, 1.55);
        }
    });

    // ---- 1. 6m x 6m Pit Floor Foundation & Recessed Apron Deck ----
    const pitFloor = markNamedPart(makeMesh(
        'tt_pit_floor_slab',
        makeRoundedBox(L.snap, L.pitFloorH, L.snap, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    pitFloor.position.set(0, L.pitFloorH * 0.5, 0);
    animGroup.add(pitFloor);

    const outerPts = [
        [-L.halfSnap, -L.halfSnap],
        [L.halfSnap, -L.halfSnap],
        [L.halfSnap, L.halfSnap],
        [-L.halfSnap, L.halfSnap]
    ];
    const holeSegs = 28;
    const holePts = [];
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rPit, Math.sin(a) * L.rPit]);
    }
    const apronGeo = makeBeveledExtrude(outerPts, L.pitDepth, 0, {
        axis: 'y', bevelSegments: 1, holes: [holePts]
    });
    const apronMesh = markNamedPart(makeMesh('tt_apron_deck', apronGeo, matConcrete));
    apronMesh.position.set(0, L.pitFloorH + L.pitDepth * 0.5, 0);
    animGroup.add(apronMesh);
    apronGeo.dispose();

    const copingOuter = [];
    const copingInner = [];
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        copingOuter.push([Math.cos(a) * (L.rPit + 0.16), Math.sin(a) * (L.rPit + 0.16)]);
        copingInner.push([Math.cos(a) * (L.rPit - 0.02), Math.sin(a) * (L.rPit - 0.02)]);
    }
    const copingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(copingOuter, 0.036, 0.008, {
        axis: 'y', bevelSegments: 1, holes: [copingInner]
    }));
    const copingMesh = markNamedPart(makeMesh('tt_pit_coping_ring', copingGeo, matBallast));
    copingMesh.position.set(0, L.apronY + 0.012, 0);
    animGroup.add(copingMesh);
    copingGeo.dispose();

    // ---- 2. Pit Interior: Circular Ring Rail, Radial Ties & Center Pivot Plinth ----
    const ringRailGeo = new THREE.TorusGeometry(L.rRing, 0.032, 7, 28);
    ringRailGeo.rotateX(Math.PI * 0.5);
    const ringRail = markNamedPart(makeMesh('tt_pit_ring_rail', ringRailGeo, matRail));
    ringRail.position.set(0, L.pitFloorH + 0.044, 0);
    animGroup.add(ringRail);
    ringRailGeo.dispose();

    const pitTieGeo = makeRoundedBox(0.14, 0.034, 0.34, 0.006, 1, 2.5);
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const tie = makeMesh(`tt_pit_tie_${i + 1}`, pitTieGeo, matWood);
        tie.position.set(Math.sin(a) * L.rRing, L.pitFloorH + 0.014, Math.cos(a) * L.rRing);
        tie.rotation.y = a;
        animGroup.add(tie);
    }
    pitTieGeo.dispose();

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rHub + 0.14, 0],
        [L.rHub + 0.14, 0.06],
        [L.rHub + 0.04, 0.10],
        [L.rHub + 0.04, Math.max(0.14, L.pitDepth - 0.16)],
        [L.rHub - 0.06, Math.max(0.16, L.pitDepth - 0.14)],
        [0, Math.max(0.16, L.pitDepth - 0.14)]
    ], 16);
    const centerPlinth = markNamedPart(makeMesh('tt_center_pivot_plinth', plinthGeo, matConcrete));
    centerPlinth.position.set(0, L.pitFloorH - 0.01, 0);
    animGroup.add(centerPlinth);
    plinthGeo.dispose();

    const drainPitGeo = makeRecessedPanel(0.40, 0.04, 0.40, 0.04, 0.028, 0.005, { upAxis: '+y' });
    const pitDrain = makeMesh('tt_pit_floor_drain', drainPitGeo, matIronDark);
    pitDrain.position.set(-1.18, L.pitFloorH - 0.008, 1.05);
    animGroup.add(pitDrain);
    drainPitGeo.dispose();

    // ---- 3. Articulated Rotating Turntable Bridge (`rotor_pivot`) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.pitFloorH, 0], {
        role: 'turntable_bridge',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const deckTopY = L.pitDepth;
    const deckThick = 0.16;
    const deckMidY = deckTopY - deckThick * 0.5;

    const kingpinGeo = makeLatheProfile([
        [0, 0],
        [0.28, 0],
        [0.28, 0.05],
        [0.22, 0.08],
        [0.22, Math.max(0.16, deckTopY - 0.10)],
        [0, Math.max(0.16, deckTopY - 0.10)]
    ], 14);
    const kingpin = markNamedPart(makeMesh('tt_bridge_kingpin', kingpinGeo, matIronDark));
    kingpin.position.set(0, 0.04, 0);
    rotorPivot.add(kingpin);
    kingpinGeo.dispose();

    const spineMesh = markNamedPart(makeMesh(
        'tt_bridge_main_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, deckThick, L.bridgeL, 0.018, 1, smooth)),
        matGirder
    ));
    spineMesh.position.set(0, deckMidY, 0);
    rotorPivot.add(spineMesh);

    const walkGeo = makeRoundedBox(0.32, 0.032, L.bridgeL - 0.14, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const walk = makeMesh(`tt_bridge_walkway_${sgn > 0 ? 'l' : 'r'}`, walkGeo, matWood);
        walk.position.set(sgn * (L.halfGauge + 0.22), deckTopY + 0.012, 0);
        rotorPivot.add(walk);
    }
    walkGeo.dispose();

    const centerPlank = makeMesh('tt_bridge_center_planks', makeRoundedBox(L.halfGauge * 1.48, 0.028, L.bridgeL - 0.20, 0.006, 1, 2.5), matWood);
    centerPlank.position.set(0, deckTopY + 0.010, 0);
    rotorPivot.add(centerPlank);

    const brSleeperGeo = makeRoundedBox(L.halfGauge * 2 + 0.34, L.sleeperH, 0.16, 0.006, 1, 2.5);
    const brClipGeo = makeRoundedBox(0.11, 0.022, 0.14, 0.004, 1, 2.6);
    const sleeperCount = 10;
    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.bridgeL * 0.44 + (i / (sleeperCount - 1)) * (L.bridgeL * 0.88);
        const sl = makeMesh(`tt_bridge_sleeper_${i + 1}`, brSleeperGeo, matWood);
        sl.position.set(0, deckTopY + L.sleeperH * 0.5 - 0.004, sz);
        rotorPivot.add(sl);
        if (i % 2 === 0) {
            for (const sgn of [-1, 1]) {
                const clip = makeMesh(`tt_bridge_clip_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, brClipGeo, matIronDark);
                clip.position.set(sgn * L.halfGauge, deckTopY + L.sleeperH + 0.006, sz);
                rotorPivot.add(clip);
            }
        }
    }
    brSleeperGeo.dispose();
    brClipGeo.dispose();

    const railWebGeo = makeRoundedBox(0.036, L.railH * 0.72, L.bridgeL - 0.02, 0.004, 1, 2.6);
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.railH * 0.34, L.bridgeL - 0.01, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.halfGauge;
        const rWeb = makeMesh(`tt_bridge_rail_web_${tag}`, railWebGeo, matIronDark);
        rWeb.position.set(rx, deckTopY + L.sleeperH + L.railH * 0.36, 0);
        const rHead = markNamedPart(makeMesh(`tt_bridge_rail_head_${tag}`, railHeadGeo, matRail));
        rHead.position.set(rx, deckTopY + L.sleeperH + L.railH * 0.83, 0);
        rotorPivot.add(rWeb, rHead);
    }
    railWebGeo.dispose();
    railHeadGeo.dispose();

    // Twin Riveted Plate Girders + Flanges + Stiffeners + Handrails
    const girderWebGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, L.girderH, L.bridgeL - 0.10, 0.012, 1, smooth));
    const girderFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.044, L.bridgeL - 0.06, 0.008, 1, smooth));
    const stiffGeo = makeRoundedBox(0.055, L.girderH - 0.06, 0.055, 0.006, 1, 2.6);
    const postGeo = makeRoundedBox(0.036, 0.42, 0.036, 0.006, 1, 2.6);
    const topRailGeo = makeRoundedBox(0.038, 0.038, L.bridgeL - 0.24, 0.008, 1, 2.6);
    const girderBaseY = deckTopY - 0.05;
    const girderTopY = girderBaseY + L.girderH;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * L.girderX;
        const gWeb = markNamedPart(makeMesh(`tt_plate_girder_${tag}`, girderWebGeo, matGirder));
        gWeb.position.set(gx, girderBaseY + L.girderH * 0.5, 0);
        rotorPivot.add(gWeb);

        const gTop = makeMesh(`tt_girder_flange_top_${tag}`, girderFlangeGeo, matIronDark);
        gTop.position.set(gx, girderTopY + 0.012, 0);
        const gBot = makeMesh(`tt_girder_flange_bot_${tag}`, girderFlangeGeo, matIronDark);
        gBot.position.set(gx, girderBaseY + 0.016, 0);
        rotorPivot.add(gTop, gBot);

        for (let s = 0; s < 5; s++) {
            const sz = -L.bridgeL * 0.38 + (s / 4) * (L.bridgeL * 0.76);
            const stiff = makeMesh(`tt_girder_stiff_${tag}_${s + 1}`, stiffGeo, matTrim);
            stiff.position.set(gx + sgn * 0.046, girderBaseY + L.girderH * 0.5, sz);
            rotorPivot.add(stiff);

            const post = makeMesh(`tt_handrail_post_${tag}_${s + 1}`, postGeo, matIronDark);
            post.position.set(gx, girderTopY + 0.20, sz);
            rotorPivot.add(post);
        }

        const topBar = makeMesh(`tt_handrail_top_${tag}`, topRailGeo, matTrim);
        topBar.position.set(gx, girderTopY + 0.40, 0);
        const midBar = makeMesh(`tt_handrail_mid_${tag}`, topRailGeo, matIronDark);
        midBar.position.set(gx, girderTopY + 0.22, 0);
        rotorPivot.add(topBar, midBar);
    }
    girderWebGeo.dispose();
    girderFlangeGeo.dispose();
    stiffGeo.dispose();
    postGeo.dispose();
    topRailGeo.dispose();

    // End Truck Guide Rollers riding on Pit Ring Rail
    const wheelGeo = makeLatheProfile([
        [0, -0.045],
        [L.rWheel, -0.045],
        [L.rWheel, 0.045],
        [L.rWheel + 0.022, 0.045],
        [L.rWheel + 0.022, 0.062],
        [0, 0.062]
    ], 12);
    wheelGeo.rotateZ(Math.PI * 0.5);
    const bogieGeo = makeRoundedBox(0.16, Math.max(0.12, deckMidY - 0.10), 0.24, 0.012, 1, 2.5);
    const lockShoeGeo = makeRoundedBox(0.24, 0.065, 0.14, 0.008, 1, 2.5);
    const wheelZ = Math.sqrt(Math.max(0.2, L.rRing * L.rRing - 0.66 * 0.66));

    for (const sz of [-1, 1]) {
        const endTag = sz > 0 ? 'f' : 'b';
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const wx = sx * 0.66;
            const wz = sz * wheelZ;
            const wheel = makeMesh(`tt_end_wheel_${endTag}_${sideTag}`, wheelGeo, matRail);
            wheel.position.set(wx, 0.055 + L.rWheel, wz);
            rotorPivot.add(wheel);

            const bogie = makeMesh(`tt_end_bogie_${endTag}_${sideTag}`, bogieGeo, matIronDark);
            bogie.position.set(wx, (0.055 + L.rWheel + deckMidY) * 0.5, wz);
            rotorPivot.add(bogie);
        }
        const latch = makeMesh(`tt_end_lock_shoe_${endTag}`, lockShoeGeo, matTrim);
        latch.position.set(0, deckTopY + 0.018, sz * (L.bridgeL * 0.5 - 0.06));
        rotorPivot.add(latch);
    }
    wheelGeo.dispose();
    bogieGeo.dispose();
    lockShoeGeo.dispose();

    // ---- 4. Hero Asymmetric Bridge Equipment (Operator Cab OR Manual Hand-Crank) ----
    const matPlateDecal = makeCanvasDecal('mat_tt_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F6F1E3';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DEPOT 01', w * 0.5, h * 0.36, w - 56);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('MAX 180T', w * 0.5, h * 0.70, w - 56);
    }, { width: 512, height: 256, transparent: false, roughness: 0.45, metalness: 0.15 });

    const matDialDecal = makeCanvasDecal('mat_tt_angle_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A22';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.32); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    if (L.hasOperatorCab) {
        const cabGroup = makeGroup('tt_operator_cab_group');
        cabGroup.position.set(L.girderX + 0.36, deckTopY, 0);
        rotorPivot.add(cabGroup);

        const cabPlat = markNamedPart(makeMesh('tt_cab_platform', makeRoundedBox(0.76, 0.10, 1.06, 0.014, 1, smooth), matIronDark));
        cabPlat.position.set(0, -0.02, 0);
        cabGroup.add(cabPlat);

        for (const sz of [-0.36, 0.36]) {
            makeStrutBetween(`tt_cab_brace_${sz > 0 ? 'f' : 'b'}`, [-0.34, -0.18, sz], [0.28, -0.04, sz], 0.032, matGirder, { embed: 0.02, parent: cabGroup });
        }

        const cabBody = markNamedPart(makeMesh('tt_cab_lower_body', bakeConvexEdgeHighlight(makeRoundedBox(0.64, 0.62, 0.92, 0.024, 1, smooth)), matCab));
        cabBody.position.set(0, 0.32, 0);
        cabGroup.add(cabBody);

        mountSurfaceDecal('tt_cab_nameplate_decal', cabBody, matPlateDecal, [0.56, 0.28], {
            face: '+x', offsetUV: [0, 0.02], surfaceOffset: 0.005, parent: cabGroup
        });

        const cabGlass = makeMesh('tt_cab_window_glass', makeRoundedBox(0.56, 0.42, 0.84, 0.016, 1, 2.4), matGlass, false);
        cabGlass.position.set(0, 0.80, 0);
        cabGroup.add(cabGlass);

        const cabPostGeo = makeRoundedBox(0.055, 0.48, 0.055, 0.008, 1, 2.5);
        for (const sx of [-0.28, 0.28]) {
            for (const sz of [-0.42, 0.42]) {
                const cp = makeMesh(`tt_cab_corner_${sx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`, cabPostGeo, matIronDark);
                cp.position.set(sx, 0.82, sz);
                cabGroup.add(cp);
            }
        }
        cabPostGeo.dispose();

        const cabRoof = markNamedPart(makeMesh('tt_cab_roof', bakeConvexEdgeHighlight(makeRoundedBox(0.80, 0.08, 1.10, 0.020, 1, smooth)), matGirder));
        cabRoof.position.set(0.02, 1.07, 0);
        cabRoof.rotation.z = -0.06;
        cabGroup.add(cabRoof);

        const cabLampBase = makeMesh('tt_cab_beacon_base', makeLatheProfile([[0, 0], [0.065, 0], [0.065, 0.035], [0.048, 0.055], [0, 0.055]], 10), matIronDark);
        cabLampBase.position.set(0, 1.10, 0);
        const cabLamp = makeMesh('tt_cab_beacon_globe', new THREE.SphereGeometry(0.058, 10, 8), matGlow, false);
        cabLamp.position.set(0, 1.17, 0);
        cabGroup.add(cabLampBase, cabLamp);

        const ctrlConsole = makeMesh('tt_cab_console', makeRoundedBox(0.24, 0.34, 0.42, 0.014, 1, 2.5), matIronDark);
        ctrlConsole.position.set(-0.10, 0.66, 0);
        const lever = makeMesh('tt_cab_lever', makeRoundedBox(0.03, 0.20, 0.03, 0.006, 1, 2.6), matTrim);
        lever.position.set(-0.04, 0.88, 0.06);
        lever.rotation.z = 0.22;
        cabGroup.add(ctrlConsole, lever);
    } else {
        const crankPed = markNamedPart(makeMesh('tt_manual_crank_pedestal', makeRoundedBox(0.30, 0.66, 0.34, 0.020, 1, smooth), matGirder));
        crankPed.position.set(L.girderX + 0.20, deckTopY + 0.30, 0);
        rotorPivot.add(crankPed);

        const wheelRimGeo = new THREE.TorusGeometry(0.20, 0.024, 8, 16);
        const handWheel = markNamedPart(makeMesh('tt_manual_handwheel', wheelRimGeo, matTrim));
        handWheel.position.set(L.girderX + 0.38, deckTopY + 0.56, 0);
        handWheel.rotation.y = Math.PI * 0.5;
        rotorPivot.add(handWheel);
        wheelRimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.024, 0.38, 0.024, 0.005, 1, 2.6);
        const sp1 = makeMesh('tt_handwheel_spoke_1', spokeGeo, matIronDark);
        sp1.position.set(L.girderX + 0.38, deckTopY + 0.56, 0);
        const sp2 = makeMesh('tt_handwheel_spoke_2', spokeGeo, matIronDark);
        sp2.position.set(L.girderX + 0.38, deckTopY + 0.56, 0);
        sp2.rotation.x = Math.PI * 0.5;
        rotorPivot.add(sp1, sp2);
        spokeGeo.dispose();

        mountSurfaceDecal('tt_girder_nameplate_decal', spineMesh, matPlateDecal, [0.56, 0.14], {
            face: '+x', offsetUV: [0, 0], surfaceOffset: 0.005, parent: rotorPivot
        });
    }

    // Opposite-side Junction Box with Circular Angle Dial
    const jBox = markNamedPart(makeMesh('tt_junction_box', makeRoundedBox(0.22, 0.34, 0.30, 0.016, 1, 2.5), matIronDark));
    jBox.position.set(-L.girderX - 0.15, girderBaseY + L.girderH * 0.52, -0.35);
    rotorPivot.add(jBox);

    const dialBezelGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.095, 0.028], [0, 0.028]], 14);
    dialBezelGeo.rotateZ(Math.PI * 0.5);
    const dialBezel = makeMesh('tt_angle_dial_bezel', dialBezelGeo, matTrim);
    dialBezel.position.set(-L.girderX - 0.26, girderBaseY + L.girderH * 0.56, -0.35);
    rotorPivot.add(dialBezel);
    dialBezelGeo.dispose();

    mountSurfaceDecal('tt_angle_dial_face', dialBezel, matDialDecal, [0.16, 0.16], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045, parent: rotorPivot
    });

    // ---- 5. Configurable Radial Approach Track Spurs (`spurCount`: 2, 4, or 6) ----
    const spurAngles = L.spurCount === 2
        ? [0, Math.PI]
        : (L.spurCount === 4
            ? [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5]
            : [0, Math.PI, 0.96, -0.96, Math.PI - 0.96, -Math.PI + 0.96]);

    for (let i = 0; i < spurAngles.length; i++) {
        const ang = spurAngles[i];
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const maxExtent = Math.min(
            Math.abs(sinA) > 1e-4 ? (L.halfSnap - 0.01) / Math.abs(sinA) : 99,
            Math.abs(cosA) > 1e-4 ? (L.halfSnap - 0.01) / Math.abs(cosA) : 99
        );
        const rStart = L.rPit + 0.03;
        const rEnd = Math.min(maxExtent, L.halfSnap);
        const segLen = Math.max(0.42, rEnd - rStart);
        const rMid = rStart + segLen * 0.5;

        const spurGroup = makeGroup(`tt_spur_group_${i + 1}`);
        spurGroup.position.set(sinA * rMid, L.apronY, cosA * rMid);
        spurGroup.rotation.y = ang;
        animGroup.add(spurGroup);

        const ballast = makeMesh(`tt_spur_ballast_${i + 1}`, makeRoundedBox(L.halfGauge * 2 + 0.46, 0.036, segLen, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matBallast);
        ballast.position.set(0, 0.010, 0);
        spurGroup.add(ballast);

        const ties = segLen > 0.65 ? 3 : 2;
        const tieGeo = makeRoundedBox(L.halfGauge * 2 + 0.32, L.sleeperH, 0.14, 0.005, 1, 2.5);
        for (let t = 0; t < ties; t++) {
            const tz = -segLen * 0.34 + (ties > 1 ? (t / (ties - 1)) * (segLen * 0.68) : 0);
            const tie = makeMesh(`tt_spur_${i + 1}_tie_${t + 1}`, tieGeo, matWood);
            tie.position.set(0, L.sleeperH * 0.5 - 0.002, tz);
            spurGroup.add(tie);
        }
        tieGeo.dispose();

        const spRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.railH, segLen, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
        for (const sgn of [-1, 1]) {
            const sr = makeMesh(`tt_spur_${i + 1}_rail_${sgn > 0 ? 'l' : 'r'}`, spRailGeo, matRail);
            sr.position.set(sgn * L.halfGauge, L.sleeperH + L.railH * 0.5, 0);
            spurGroup.add(sr);
        }
        spRailGeo.dispose();
    }

    // ---- 6. Corner Yard Fixtures: Dwarf Signals, Inspection Hatch, Bollards & Rim Beacons ----
    const sigBaseGeo = makeRoundedBox(0.24, 0.06, 0.24, 0.010, 1, 2.5);
    const sigHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.32, 0.18, 0.016, 1, 2.5));
    const lensGeo = new THREE.SphereGeometry(0.048, 8, 8);
    for (const [idx, cx, cz, ry] of [[1, 2.48, 2.48, -Math.PI * 0.75], [2, -2.48, -2.48, Math.PI * 0.25]]) {
        const sigGroup = makeGroup(`tt_dwarf_signal_${idx}`);
        sigGroup.position.set(cx, L.apronY, cz);
        sigGroup.rotation.y = ry;
        animGroup.add(sigGroup);

        const sBase = makeMesh(`tt_signal_base_${idx}`, sigBaseGeo, matIronDark);
        sBase.position.set(0, 0.025, 0);
        const sHead = markNamedPart(makeMesh(`tt_signal_head_${idx}`, sigHeadGeo, matGirder));
        sHead.position.set(0, 0.20, 0);
        const sLens = makeMesh(`tt_signal_lens_${idx}`, lensGeo, matGlow, false);
        sLens.position.set(0, 0.24, 0.088);
        sigGroup.add(sBase, sHead, sLens);
    }
    sigBaseGeo.dispose();
    sigHeadGeo.dispose();
    lensGeo.dispose();

    const hatchGeo = makeRecessedPanel(0.46, 0.045, 0.46, 0.045, 0.032, 0.006, { upAxis: '+y' });
    const hatch = markNamedPart(makeMesh('tt_apron_inspection_hatch', hatchGeo, matIronDark));
    hatch.position.set(-2.46, L.apronY - 0.010, 2.46);
    animGroup.add(hatch);
    hatchGeo.dispose();

    const bollardGeo = makeLatheProfile([[0, 0], [0.085, 0], [0.085, 0.04], [0.068, 0.05], [0.064, 0.42], [0.052, 0.46], [0, 0.46]], 10);
    for (const [bIdx, bx, bz] of [[1, 2.56, -2.44], [2, 2.34, -2.62]]) {
        const bol = makeMesh(`tt_corner_bollard_${bIdx}`, bollardGeo, matTrim);
        bol.position.set(bx, L.apronY - 0.01, bz);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const rimLampGeo = makeRoundedBox(0.08, 0.032, 0.08, 0.008, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const ba = (b + 0.5) * (Math.PI * 0.5);
        const rl = makeMesh(`tt_pit_rim_beacon_${b + 1}`, rimLampGeo, matGlow, false);
        rl.position.set(Math.sin(ba) * (L.rPit + 0.08), L.apronY + 0.046, Math.cos(ba) * (L.rPit + 0.08));
        rl.rotation.y = ba;
        animGroup.add(rl);
    }
    rimLampGeo.dispose();

    // ---- 7. Modular Sockets & Analytical Colliders ----
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(apronMesh, { name: 'col_turntable_apron', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rotorPivot, { name: 'col_turntable_bridge', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}