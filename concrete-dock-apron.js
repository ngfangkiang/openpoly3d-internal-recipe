// Asset: concrete_dock_apron | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: #13 road_track_bridge | Rig: static_diorama | Grid: 6.0m locked

export const meta = {
    id: 'concrete_dock_apron',
    name: 'Concrete Dock Apron',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'harbor_quay'],
    sceneTags: ['dock', 'apron', 'concrete', 'pier', 'harbor', 'quay', 'port', 'maritime', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_concrete', options: ['industrial_concrete', 'weathered_harbor', 'coastal_marina'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.14, max: 0.32, step: 0.02 },
        bollardCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCraneRail: { type: 'boolean', group: 'structure', default: true },
        hasSafetyPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Commercial Port Apron', values: { colorway: 'industrial_concrete', accentColor: '', curbHeight: 0.22, bollardCount: 2, hasCraneRail: true, hasSafetyPedestal: true, nightMode: false } },
        compact_min: { label: 'Open Pier Deck', values: { colorway: 'coastal_marina', accentColor: '', curbHeight: 0.14, bollardCount: 1, hasCraneRail: false, hasSafetyPedestal: false, nightMode: false } },
        grand_max: { label: 'Heavy Freight Quay', values: { colorway: 'weathered_harbor', accentColor: '', curbHeight: 0.32, bollardCount: 3, hasCraneRail: true, hasSafetyPedestal: true, nightMode: false } },
        night_or_state: { label: 'Night Harbor Beacon', values: { colorway: 'industrial_concrete', accentColor: '#FF9E2C', curbHeight: 0.24, bollardCount: 2, hasCraneRail: true, hasSafetyPedestal: true, nightMode: true } },
        alt_silhouette: { label: 'Marina Mooring Edge', values: { colorway: 'coastal_marina', accentColor: '#00E5FF', curbHeight: 0.18, bollardCount: 3, hasCraneRail: false, hasSafetyPedestal: true, nightMode: false } }
    },
    relatedAssets: ['harbor_gantry_crane', 'dockside_cargo_container', 'harbor_mooring_dolphin', 'port_security_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_concrete', 'weathered_harbor', 'coastal_marina'], 'industrial_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.14, 0.32, 0.22);
    const bollardCount = clampInt(options.bollardCount, 1, 3, 2);
    const hasCraneRail = options.hasCraneRail !== undefined ? Boolean(options.hasCraneRail) : true;
    const hasSafetyPedestal = options.hasSafetyPedestal !== undefined ? Boolean(options.hasSafetyPedestal) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, bollardCount, hasCraneRail, hasSafetyPedestal, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_concrete: {
            deck: '#7D848D', subBase: '#5D646E', curb: '#969DA6',
            hazard: '#E5B432', rubber: '#2B3038', iron: '#3A414A',
            steel: '#B4C0CC', pedestal: '#D67B28', glow: '#FF9E2C'
        },
        weathered_harbor: {
            deck: '#6B7178', subBase: '#4B525A', curb: '#828890',
            hazard: '#D49B2A', rubber: '#252930', iron: '#343B42',
            steel: '#9EAAB6', pedestal: '#B84A39', glow: '#FF9E2C'
        },
        coastal_marina: {
            deck: '#9AA1A8', subBase: '#727A84', curb: '#B4BCC4',
            hazard: '#F0C43E', rubber: '#2E343C', iron: '#3F4854',
            steel: '#C4D0DC', pedestal: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        subBaseW: 5.80,
        subBaseH: 0.36,
        subBaseX: 0.08,
        deckW: 5.84,
        deckH: 0.20,
        deckX: 0.08,
        deckTopY: 0.56,
        curbW: 0.56,
        curbH: curbHeight,
        curbX: -2.54,
        curbTopY: 0.56 + curbHeight,
        landCurbW: 0.42,
        landCurbH: 0.07,
        landCurbX: 2.77,
        fenderX: -2.91,
        fenderW: 0.16,
        hazardX: -2.12,
        drainX: 1.12,
        railX: 2.12,
        pedestalX: -2.54,
        pedestalZ: 0.92,
        bollardCount,
        hasCraneRail,
        hasSafetyPedestal
    });

    const matDeck = makeMat('mat_dock_concrete', 'stone_mineral', {
        color: pal.deck, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSubBase = makeMat('mat_dock_subbase', 'stone_mineral', {
        color: pal.subBase, roughness: 0.91, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCurb = makeMat('mat_dock_curb', 'secondary_trim', {
        color: pal.curb, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matHazard = makeMat('mat_dock_hazard', 'primary_surface', {
        color: pal.hazard, roughness: 0.56, metalness: 0.04
    });
    const matRubber = makeMat('mat_dock_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matIron = makeMat('mat_dock_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_dock_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPedestal = makeMat('mat_dock_pedestal', 'cloth_accent', {
        color: pal.pedestal, roughness: 0.44, metalness: 0.12
    });
    const matGlow = makeMat('mat_dock_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_dock_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(232, 185, 49, 0.88)';
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = 'rgba(232, 185, 49, 0.86)';
        for (let i = 0; i < 6; i++) {
            const x0 = 42 + i * 74;
            ctx.beginPath();
            ctx.moveTo(x0, 46);
            ctx.lineTo(x0 + 38, 46);
            ctx.lineTo(x0 + 18, 92);
            ctx.lineTo(x0 - 20, 92);
            ctx.closePath();
            ctx.fill();
        }
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BERTH 04', w * 0.5, h * 0.44, w - 84);
        ctx.fillStyle = 'rgba(240, 244, 248, 0.82)';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('APRON CLEARANCE', w * 0.5, h * 0.67, w - 84);
        ctx.fillStyle = 'rgba(232, 185, 49, 0.85)';
        ctx.fillRect(68, h * 0.79, w - 136, 16);
    }, { size: 512, roughness: 0.76, metalness: 0.02, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_concrete) matByName.mat_dock_concrete.color.set(p.deck);
        if (matByName.mat_dock_subbase) matByName.mat_dock_subbase.color.set(p.subBase);
        if (matByName.mat_dock_curb) matByName.mat_dock_curb.color.set(p.curb);
        if (matByName.mat_dock_hazard) matByName.mat_dock_hazard.color.set(p.hazard);
        if (matByName.mat_dock_rubber) matByName.mat_dock_rubber.color.set(p.rubber);
        if (matByName.mat_dock_iron) matByName.mat_dock_iron.color.set(p.iron);
        if (matByName.mat_dock_steel) matByName.mat_dock_steel.color.set(p.steel);
        if (matByName.mat_dock_pedestal) matByName.mat_dock_pedestal.color.set(p.pedestal);
        if (matByName.mat_dock_beacon) {
            matByName.mat_dock_beacon.color.set(g);
            setDayEmissive(matByName.mat_dock_beacon, g, 0.25);
            setNightEmissive(matByName.mat_dock_beacon, g, 1.55);
        }
    });

    // Primary Massing: Concrete Substructure & Apron Deck Slab (flush Z seams)
    const subBase = markNamedPart(makeMesh(
        'dock_substructure_beam',
        makeRoundedBox(L.subBaseW, L.subBaseH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matSubBase
    ));
    subBase.position.set(L.subBaseX, L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const apronDeck = markNamedPart(makeMesh(
        'dock_apron_slab',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.018, { segments: 2, smoothness: 2.5, flatAxes: ['z'] }),
        matDeck
    ));
    apronDeck.position.set(L.deckX, L.subBaseH + L.deckH * 0.5, 0);
    animGroup.add(apronDeck);

    // Waterside Concrete Coping Curb & Landside Shoulder Lip
    const copingCurb = markNamedPart(makeMesh(
        'dock_coping_curb',
        makeRoundedBox(L.curbW, L.curbH + 0.02, L.snap, 0.022, { segments: 2, smoothness: 2.4, flatAxes: ['z'] }),
        matCurb
    ));
    copingCurb.position.set(L.curbX, L.deckTopY + L.curbH * 0.5 - 0.01, 0);
    animGroup.add(copingCurb);

    const landCurb = markNamedPart(makeMesh(
        'dock_landside_curb',
        makeRoundedBox(L.landCurbW, L.landCurbH + 0.02, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matCurb
    ));
    landCurb.position.set(L.landCurbX, L.deckTopY + L.landCurbH * 0.5 - 0.01, 0);
    animGroup.add(landCurb);

    // Substructure Pier Corbel Buttresses (Waterside -X & Landside +X relief)
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.subBaseH - 0.02, 0.34, 0.016, 1, 2.4));
    for (const [idx, bz] of [-2.35, -0.78, 0.78, 2.35].entries()) {
        const bWater = makeMesh(`dock_buttress_water_${idx + 1}`, buttressGeo, matSubBase);
        bWater.position.set(-2.81, L.subBaseH * 0.5, bz);
        animGroup.add(bWater);
    }
    for (const [idx, bz] of [-1.90, 0, 1.90].entries()) {
        const bLand = makeMesh(`dock_buttress_land_${idx + 1}`, buttressGeo, matSubBase);
        bLand.position.set(2.96, L.subBaseH * 0.5, bz);
        animGroup.add(bLand);
    }
    buttressGeo.dispose();

    // Transverse Steel Expansion Joint Strips (raised >= 0.014m, zero polygonOffset)
    const jointGeo = bakeConvexEdgeHighlight(makeRoundedBox(4.65, 0.018, 0.075, 0.005, 1, 2.6));
    for (const [idx, jz] of [-1.95, 0, 1.95].entries()) {
        const jStrip = makeMesh(`dock_expansion_joint_${idx + 1}`, jointGeo, matIron);
        jStrip.position.set(0.16, L.deckTopY + 0.005, jz);
        animGroup.add(jStrip);
    }
    jointGeo.dispose();

    // Raised Waterside Hazard Stripes (solid >= 0.016m height, zero polygonOffset)
    const stripeGeo = makeRoundedBox(0.15, 0.016, 0.88, 0.004, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const sz = -2.25 + i * 1.50;
        const stripe = makeMesh(`dock_hazard_stripe_${i + 1}`, stripeGeo, matHazard);
        stripe.position.set(L.hazardX, L.deckTopY + 0.008, sz);
        animGroup.add(stripe);
    }
    stripeGeo.dispose();

    // Recessed Cast-Iron Storm Drains & Landside Inspection Hatch
    const drainGeo = makeRecessedPanel(0.42, 0.05, 0.76, 0.045, 0.036, 0.006, { upAxis: '+y' });
    const grateBarGeo = makeRoundedBox(0.32, 0.014, 0.035, 0.003, 1, 2.6);
    for (const [idx, dz] of [-1.45, 1.45].entries()) {
        const drain = markNamedPart(makeMesh(`dock_storm_drain_${idx + 1}`, drainGeo, matIron));
        drain.position.set(L.drainX, L.deckTopY - 0.016, dz);
        animGroup.add(drain);
        for (const barOff of [-0.20, -0.07, 0.07, 0.20]) {
            const bar = makeMesh(`dock_drain_bar_${idx + 1}_${barOff}`, grateBarGeo, matSteel);
            bar.position.set(L.drainX, L.deckTopY - 0.004, dz + barOff);
            animGroup.add(bar);
        }
    }
    drainGeo.dispose();
    grateBarGeo.dispose();

    const hatchGeo = makeRecessedPanel(0.34, 0.045, 0.56, 0.04, 0.028, 0.006, { upAxis: '+y' });
    const utilityHatch = markNamedPart(makeMesh('dock_utility_hatch', hatchGeo, matIron));
    utilityHatch.position.set(L.landCurbX - 0.02, L.deckTopY + L.landCurbH - 0.012, -1.25);
    animGroup.add(utilityHatch);
    hatchGeo.dispose();

    // Recessed Waterside Marine Navigation Edge Markers (localized emissive <= 10%)
    const markerHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.042, 0.14, 0.008, 1, 2.5));
    const markerLensGeo = makeRoundedBox(0.05, 0.026, 0.085, 0.006, 1, 2.6);
    for (const [idx, mz] of [-2.40, 0, 2.40].entries()) {
        const mHouse = makeMesh(`dock_marker_housing_${idx + 1}`, markerHousingGeo, matIron);
        mHouse.position.set(-2.25, L.deckTopY + 0.021, mz);
        animGroup.add(mHouse);
        const mLens = makeMesh(`dock_edge_marker_${idx + 1}`, markerLensGeo, matGlow, false);
        mLens.position.set(-2.22, L.deckTopY + 0.026, mz);
        animGroup.add(mLens);
    }
    markerHousingGeo.dispose();
    markerLensGeo.dispose();

    // Waterside Mooring Bollards (1..3 stations)
    const bollardZs = bollardCount === 1 ? [0] : bollardCount === 2 ? [-1.65, 1.65] : [-2.05, 0, 2.05];
    const bolPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.045, 0.42, 0.012, 1, 2.4));
    const bolBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.135, 0], [0.135, 0.035], [0.102, 0.09],
        [0.088, 0.22], [0.118, 0.30], [0.112, 0.355], [0.06, 0.38], [0, 0.385]
    ], 12));
    const bolHornGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.075, 0.34, 0.016, 1, 2.4));
    const boltGeo = makeRoundedBox(0.036, 0.028, 0.036, 0.006, 1, 2.5);

    for (const [idx, bz] of bollardZs.entries()) {
        const basePlate = markNamedPart(makeMesh(`dock_bollard_plate_${idx + 1}`, bolPlateGeo, matIron));
        basePlate.position.set(L.curbX, L.curbTopY + 0.012, bz);
        animGroup.add(basePlate);

        const body = markNamedPart(makeMesh(`dock_bollard_body_${idx + 1}`, bolBodyGeo, matIron));
        body.position.set(L.curbX, L.curbTopY + 0.028, bz);
        animGroup.add(body);

        const horn = makeMesh(`dock_bollard_horn_${idx + 1}`, bolHornGeo, matIron);
        horn.position.set(L.curbX, L.curbTopY + 0.315, bz);
        animGroup.add(horn);

        for (const [bx, boz] of [[-0.13, -0.15], [0.13, -0.15], [-0.13, 0.15], [0.13, 0.15]]) {
            const bolt = makeMesh(`dock_bollard_bolt_${idx + 1}_${bx}_${boz}`, boltGeo, matSteel);
            bolt.position.set(L.curbX + bx, L.curbTopY + 0.042, bz + boz);
            animGroup.add(bolt);
        }
    }
    bolPlateGeo.dispose();
    bolBodyGeo.dispose();
    bolHornGeo.dispose();
    boltGeo.dispose();

    // Waterside Vulcanized Rubber Dock Fenders & Steel Brackets
    const fenderZs = bollardCount === 1 ? [-1.50, 1.50] : bollardCount === 2 ? [-1.65, 1.65] : [-1.85, 0, 1.85];
    const fenderGeo = makeRoundedBox(L.fenderW, 0.32, 0.96, 0.045, 2, 2.3);
    const fBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.36, 0.12, 0.008, 1, 2.5));

    for (const [idx, fz] of fenderZs.entries()) {
        const fender = markNamedPart(makeMesh(`dock_rubber_fender_${idx + 1}`, fenderGeo, matRubber));
        fender.position.set(L.fenderX, 0.34, fz);
        animGroup.add(fender);

        for (const bzOff of [-0.34, 0.34]) {
            const br = makeMesh(`dock_fender_bracket_${idx + 1}_${bzOff}`, fBracketGeo, matSteel);
            br.position.set(-2.84, 0.34, fz + bzOff);
            animGroup.add(br);
        }
    }
    fenderGeo.dispose();
    fBracketGeo.dispose();

    // Structure Toggle 1: Landside Steel Gantry Crane Rail Channel & Bolted I-Rail
    if (L.hasCraneRail) {
        const railBed = markNamedPart(makeMesh(
            'dock_crane_rail_bed',
            makeRoundedBox(0.38, 0.026, L.snap, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matIron
        ));
        railBed.position.set(L.railX, L.deckTopY + 0.008, 0);
        animGroup.add(railBed);

        const railWeb = makeMesh(
            'dock_crane_rail_web',
            bakeConvexEdgeHighlight(makeRoundedBox(0.045, 0.095, L.snap, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
            matIron
        );
        railWeb.position.set(L.railX, L.deckTopY + 0.062, 0);
        animGroup.add(railWeb);

        const railHead = markNamedPart(makeMesh(
            'dock_crane_rail_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, L.snap, 0.009, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
            matSteel
        ));
        railHead.position.set(L.railX, L.deckTopY + 0.118, 0);
        animGroup.add(railHead);

        const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.018, 0.16, 0.004, 1, 2.6));
        for (const [idx, tz] of [-2.50, -1.50, -0.50, 0.50, 1.50, 2.50].entries()) {
            const tie = makeMesh(`dock_rail_tieplate_${idx + 1}`, tiePlateGeo, matSteel);
            tie.position.set(L.railX, L.deckTopY + 0.026, tz);
            animGroup.add(tie);
        }
        tiePlateGeo.dispose();
    }

    // Structure Toggle 2: Waterside Shore-Power & Harbor Beacon Utility Pedestal
    if (L.hasSafetyPedestal) {
        const pedBase = makeMesh(
            'dock_pedestal_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.06, 0.34, 0.010, 1, 2.5)),
            matIron
        );
        pedBase.position.set(L.pedestalX, L.curbTopY + 0.02, L.pedestalZ);
        animGroup.add(pedBase);

        const pedBody = markNamedPart(makeMesh(
            'dock_safety_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.68, 0.28, 0.022, 2, 2.4)),
            matPedestal
        ));
        pedBody.position.set(L.pedestalX, L.curbTopY + 0.38, L.pedestalZ);
        animGroup.add(pedBody);

        const pedPanel = makeMesh(
            'dock_pedestal_panel',
            makeRecessedPanel(0.05, 0.34, 0.20, 0.025, 0.03, 0.005, { upAxis: '+x' }),
            matIron
        );
        pedPanel.position.set(L.pedestalX + 0.135, L.curbTopY + 0.42, L.pedestalZ);
        animGroup.add(pedPanel);

        const pedCap = makeMesh(
            'dock_pedestal_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.06, 0.32, 0.014, 1, 2.4)),
            matSteel
        );
        pedCap.position.set(L.pedestalX, L.curbTopY + 0.74, L.pedestalZ);
        animGroup.add(pedCap);

        const beaconLens = markNamedPart(makeMesh(
            'dock_pedestal_beacon',
            makeLatheProfile([
                [0, 0], [0.065, 0], [0.065, 0.08], [0.052, 0.125], [0.025, 0.145], [0, 0.15]
            ], 12),
            matGlow,
            false
        ));
        beaconLens.position.set(L.pedestalX, L.curbTopY + 0.765, L.pedestalZ);
        animGroup.add(beaconLens);

        const beaconGuard = makeMesh(
            'dock_beacon_guard',
            makeLatheProfile([
                [0.072, 0], [0.084, 0], [0.084, 0.024], [0.072, 0.024], [0.072, 0]
            ], 12),
            matSteel
        );
        beaconGuard.position.set(L.pedestalX, L.curbTopY + 0.82, L.pedestalZ);
        animGroup.add(beaconGuard);
    }

    // Surface Stencil Decal on Unobstructed Apron Lane
    mountSurfaceDecal('dock_apron_stencil', apronDeck, matStencil, [1.55, 1.55], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [-0.62, 0.0]
    });

    // Modular Port Sockets & Cargo Anchors
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('cargo_slot_1', animGroup, [-0.55, L.deckTopY, -1.25], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', animGroup, [-0.55, L.deckTopY, 1.25], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical Physics Colliders
    addAutoCollider(apronDeck, { name: 'col_dock_apron', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(copingCurb, { name: 'col_dock_curb', type: 'box', parentNode: animGroup, layer: 'architecture' });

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