// Asset: modular_industrial_catwalk_straight | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Industrial Catwalk Module
export const meta = {
    id: 'modular_industrial_catwalk_straight',
    name: 'Modular Industrial Catwalk Straight',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'elevated_walkway', 'tiling_platform'],
    sceneTags: ['industrial', 'catwalk', 'warehouse', 'modular', 'platform', 'steel', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'galvanized_steel', 'foundry_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        walkwayDepth: { type: 'number', group: 'proportion', default: 1.4, min: 1.1, max: 1.8, step: 0.1 },
        railingHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.9, max: 1.25, step: 0.05 },
        railingLayout: { type: 'select', group: 'structure', default: 'both_sides', options: ['both_sides', 'rear_only', 'open_deck'] },
        hasUnderTruss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Safety Catwalk',
            values: { colorway: 'safety_yellow', accentColor: '', walkwayDepth: 1.4, railingHeight: 1.05, railingLayout: 'both_sides', hasUnderTruss: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Open Deck',
            values: { colorway: 'galvanized_steel', accentColor: '', walkwayDepth: 1.1, railingHeight: 0.9, railingLayout: 'open_deck', hasUnderTruss: false, nightMode: false }
        },
        grand_max: {
            label: 'Wide Heavy Catwalk',
            values: { colorway: 'safety_yellow', accentColor: '', walkwayDepth: 1.8, railingHeight: 1.25, railingLayout: 'both_sides', hasUnderTruss: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Lit Walkway',
            values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', walkwayDepth: 1.5, railingHeight: 1.1, railingLayout: 'both_sides', hasUnderTruss: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Foundry Single-Rail Span',
            values: { colorway: 'foundry_rust', accentColor: '#00E5FF', walkwayDepth: 1.3, railingHeight: 1.0, railingLayout: 'rear_only', hasUnderTruss: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_industrial_catwalk_corner',
        'modular_industrial_catwalk_stairs',
        'warehouse_pallet_rack_2m',
        'industrial_hazard_barrier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'galvanized_steel', 'foundry_rust'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const walkwayDepth = clamp(options.walkwayDepth, 1.1, 1.8, 1.4);
    const railingHeight = clamp(options.railingHeight, 0.9, 1.25, 1.05);
    const railingLayout = pick(options.railingLayout, ['both_sides', 'rear_only', 'open_deck'], 'both_sides');
    const hasUnderTruss = options.hasUnderTruss !== undefined ? Boolean(options.hasUnderTruss) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, walkwayDepth, railingHeight, railingLayout, hasUnderTruss, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_yellow: {
            girder: '#464E59',
            deck: '#3A4049',
            grate: '#525A66',
            safety: '#E5A924',
            hardware: '#9AA6B4',
            rubber: '#282C33',
            pipe: '#3F6E8C',
            led: '#FF9E2C'
        },
        galvanized_steel: {
            girder: '#7D8794',
            deck: '#49515C',
            grate: '#646E7B',
            safety: '#D98A2B',
            hardware: '#B8C4D0',
            rubber: '#2B3038',
            pipe: '#4B6B7C',
            led: '#00E5FF'
        },
        foundry_rust: {
            girder: '#5D4A42',
            deck: '#3D3736',
            grate: '#564E4B',
            safety: '#C96532',
            hardware: '#8E837A',
            rubber: '#262322',
            pipe: '#4E5E54',
            led: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const ledHex = resolveHex(accentColor, pal.led);

    const hasFrontRail = railingLayout === 'both_sides';
    const hasRearRail = railingLayout === 'both_sides' || railingLayout === 'rear_only';

    const L = strictLayout({
        spanX: 2.0,
        depthZ: walkwayDepth,
        halfZ: walkwayDepth * 0.5,
        flangeH: 0.036,
        flangeW: 0.13,
        webH: 0.178,
        webThick: 0.044,
        girderH: 0.25,
        deckPlateH: 0.036,
        grateH: 0.026,
        deckTopY: 0.312,
        toeKickH: 0.118,
        toeKickThick: 0.034,
        railingH: railingHeight,
        totalH: (hasFrontRail || hasRearRail) ? (0.312 + railingHeight + 0.04) : 0.42,
        girderZ: walkwayDepth * 0.5 - 0.065,
        toeKickZ: walkwayDepth * 0.5 - 0.026,
        railZ: walkwayDepth * 0.5 - 0.088,
        rPost: 0.022,
        rBolt: 0.011,
        rPipe: 0.028,
        rCable: 0.014,
        rBeacon: 0.032,
        smooth: roleProfile.smoothness || 2.45
    });

    const aoRange = [0, L.totalH];

    const matGirder = makeMat('mat_catwalk_girder', 'metal_hardware', {
        color: pal.girder,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: aoRange
    });
    const matDeck = makeMat('mat_catwalk_deck', 'primary_surface', {
        color: pal.deck,
        roughness: 0.84,
        metalness: 0.06,
        microTexture: true,
        microKind: 'knurled_grip',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: aoRange
    });
    const matGrate = makeMat('mat_catwalk_grate', 'secondary_trim', {
        color: pal.grate,
        roughness: 0.58,
        metalness: 0.32,
        hdrMetalness: 0.62,
        microTexture: true,
        microKind: 'knurled_grip',
        aoYRange: aoRange
    });
    const matSafety = makeMat('mat_catwalk_safety', 'cloth_accent', {
        color: pal.safety,
        roughness: 0.46,
        metalness: 0.14,
        hdrMetalness: 0.28,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: aoRange
    });
    const matHardware = makeMat('mat_catwalk_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.9,
        aoYRange: aoRange
    });
    const matRubber = makeMat('mat_catwalk_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: aoRange
    });
    const matPipe = makeMat('mat_catwalk_pipe', 'secondary_trim', {
        color: pal.pipe,
        roughness: 0.42,
        metalness: 0.38,
        hdrMetalness: 0.72,
        aoYRange: aoRange
    });
    const matGlass = makeMat('mat_catwalk_beacon_glass', 'glass_clear', {
        color: '#E6F4FF',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
    });
    const matLed = makeMat('mat_catwalk_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_catwalk_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E5A924';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.75, 0);
            ctx.lineTo(x + h * 0.75, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(w * 0.28, h * 0.14, w * 0.44, h * 0.72);
        ctx.strokeStyle = '#F2C14E';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.28 + 3, h * 0.14 + 3, w * 0.44 - 6, h * 0.72 - 6);
        ctx.fillStyle = '#F6F8FA';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX 500 KG/M2 · CW-02', w * 0.5, h * 0.52, w * 0.40);
    }, {
        width: 512,
        height: 96,
        roughness: 0.56,
        metalness: 0.08,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_catwalk_girder) matByName.mat_catwalk_girder.color.set(p.girder);
        if (matByName.mat_catwalk_deck) matByName.mat_catwalk_deck.color.set(p.deck);
        if (matByName.mat_catwalk_grate) matByName.mat_catwalk_grate.color.set(p.grate);
        if (matByName.mat_catwalk_safety) matByName.mat_catwalk_safety.color.set(p.safety);
        if (matByName.mat_catwalk_hardware) matByName.mat_catwalk_hardware.color.set(p.hardware);
        if (matByName.mat_catwalk_rubber) matByName.mat_catwalk_rubber.color.set(p.rubber);
        if (matByName.mat_catwalk_pipe) matByName.mat_catwalk_pipe.color.set(p.pipe);
        if (matByName.mat_catwalk_led) {
            matByName.mat_catwalk_led.color.set(lHex);
            setDayEmissive(matByName.mat_catwalk_led, lHex, 0.22);
            setNightEmissive(matByName.mat_catwalk_led, lHex, 1.55);
        }
    });

    const deckGroup = [];

    // 1. Primary Longitudinal I-Beam Girders (exact 2.000m flush X mating faces)
    const flangeGeo = makeRoundedBox(L.spanX, L.flangeH, L.flangeW, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const webGeo = makeRoundedBox(L.spanX, L.webH, L.webThick, 0.005, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.145, 0.016, 0.004, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'front' : 'rear';
        const gz = sgn * L.girderZ;

        const botFlange = markNamedPart(makeMesh(`girder_flange_bot_${sideTag}`, flangeGeo, matGirder));
        botFlange.position.set(0, L.flangeH * 0.5, gz);
        animGroup.add(botFlange);
        deckGroup.push(botFlange);

        const web = markNamedPart(makeMesh(`girder_web_${sideTag}`, webGeo, matGirder));
        web.position.set(0, L.flangeH + L.webH * 0.5, gz);
        animGroup.add(web);
        deckGroup.push(web);

        const topFlange = markNamedPart(makeMesh(`girder_flange_top_${sideTag}`, flangeGeo, matGirder));
        topFlange.position.set(0, L.girderH - L.flangeH * 0.5, gz);
        animGroup.add(topFlange);
        deckGroup.push(topFlange);

        for (const endSgn of [-1, 1]) {
            const endTag = endSgn < 0 ? 'l' : 'r';
            const sx = endSgn * 0.82;
            const splice = makeMesh(`girder_splice_${sideTag}_${endTag}`, spliceGeo, matHardware);
            splice.position.set(sx, L.flangeH + L.webH * 0.5, gz + sgn * (L.webThick * 0.5 + 0.008));
            animGroup.add(splice);

            for (const [bi, bxOff, byOff] of [[1, -0.06, 0.036], [2, 0.06, 0.036], [3, -0.06, -0.036], [4, 0.06, -0.036]]) {
                const bolt = makeMesh(`splice_bolt_${sideTag}_${endTag}_${bi}`, boltGeo, matHardware);
                bolt.position.set(sx + bxOff, L.flangeH + L.webH * 0.5 + byOff, gz + sgn * (L.webThick * 0.5 + 0.018));
                animGroup.add(bolt);
            }
        }
    }
    flangeGeo.dispose();
    webGeo.dispose();
    spliceGeo.dispose();

    // 2. Main Structural Deck Sub-Plate & 4 Recessed Steel Grate Panels
    const deckPlateD = L.depthZ - 0.14;
    const deckPlateGeo = makeRoundedBox(L.spanX, L.deckPlateH, deckPlateD, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const deckPlate = markNamedPart(makeMesh('catwalk_deck_plate', deckPlateGeo, matDeck));
    deckPlate.position.set(0, L.girderH + L.deckPlateH * 0.5, 0);
    animGroup.add(deckPlate);
    deckGroup.push(deckPlate);
    deckPlateGeo.dispose();

    const gratePanelW = 0.42;
    const gratePanelD = L.depthZ - 0.24;
    const grateGeo = makeRecessedPanel(gratePanelW, L.grateH, gratePanelD, 0.036, 0.013, 0.004, { upAxis: '+y' });
    const grateXs = [-0.71, -0.236, 0.236, 0.71];
    for (let i = 0; i < grateXs.length; i++) {
        const panel = markNamedPart(makeMesh(`deck_grate_panel_${i + 1}`, grateGeo, matGrate));
        panel.position.set(grateXs[i], L.girderH + L.deckPlateH + L.grateH * 0.5, 0);
        animGroup.add(panel);
    }
    grateGeo.dispose();

    // 3. Transverse Deck Cross-Ribs & Under-Deck Crossbars (inboard of |x| <= 0.96)
    const crossRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.032, L.depthZ - 0.20, 0.005, 1, 2.4));
    const underBeamGeo = makeRoundedBox(0.056, 0.068, L.depthZ - L.flangeW * 1.4, 0.006, 1, 2.4);
    const ribXs = [-0.94, -0.473, 0.0, 0.473, 0.94];
    for (let i = 0; i < ribXs.length; i++) {
        const rib = makeMesh(`deck_cross_rib_${i + 1}`, crossRibGeo, matHardware);
        rib.position.set(ribXs[i], L.girderH + L.deckPlateH + 0.016, 0);
        animGroup.add(rib);

        if (i === 0 || i === 2 || i === 4) {
            const beam = makeMesh(`under_crossbeam_${i + 1}`, underBeamGeo, matGirder);
            beam.position.set(ribXs[i], L.girderH - 0.068, 0);
            animGroup.add(beam);
        }
    }
    crossRibGeo.dispose();
    underBeamGeo.dispose();

    // 4. Safety Toe-Kick Curbs, Hazard Stencil Decals & Localized LED Guide Strips
    const toeKickGeo = makeRoundedBox(L.spanX, L.toeKickH, L.toeKickThick, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const ledStripGeo = makeRoundedBox(1.56, 0.016, 0.012, 0.003, 1, 2.4);
    const ledHousingGeo = makeRoundedBox(1.62, 0.028, 0.014, 0.004, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'front' : 'rear';
        const toeKick = markNamedPart(makeMesh(`toe_kick_${sideTag}`, toeKickGeo, matSafety));
        toeKick.position.set(0, L.girderH + L.toeKickH * 0.5, sgn * L.toeKickZ);
        animGroup.add(toeKick);
        deckGroup.push(toeKick);

        mountSurfaceDecal(`hazard_stencil_${sideTag}`, toeKick, matHazardDecal, [1.38, 0.092], {
            face: sgn > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const ledHousing = makeMesh(`led_housing_${sideTag}`, ledHousingGeo, matRubber);
        ledHousing.position.set(0, L.girderH - 0.022, sgn * (L.halfZ + 0.002));
        animGroup.add(ledHousing);

        const ledStrip = makeMesh(`led_strip_${sideTag}`, ledStripGeo, matLed, false);
        ledStrip.position.set(0, L.girderH - 0.022, sgn * (L.halfZ + 0.008));
        animGroup.add(ledStrip);
    }
    toeKickGeo.dispose();
    ledStripGeo.dispose();
    ledHousingGeo.dispose();

    // 5. Under-Deck Cable Tray & Insulated Power Cables (Always present for rich bottom/3-4 detail)
    const trayGeo = makeRoundedBox(L.spanX, 0.024, 0.16, 0.004, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const cableTray = markNamedPart(makeMesh('under_cable_tray', trayGeo, matGrate));
    cableTray.position.set(0, L.girderH - 0.118, 0.14);
    animGroup.add(cableTray);
    trayGeo.dispose();

    for (const [ci, czOff] of [[1, 0.10], [2, 0.18]]) {
        const cableGeo = makeTaperedTube([[-0.996, L.girderH - 0.094, czOff], [0, L.girderH - 0.094, czOff], [0.996, L.girderH - 0.094, czOff]], L.rCable, 8, 8);
        const cable = makeMesh(`power_cable_${ci}`, cableGeo, matRubber);
        animGroup.add(cable);
        cableGeo.dispose();
    }

    // 6. Conditional Under-Deck Diagonal Steel Truss & Utility Conduit Run
    if (hasUnderTruss) {
        const innerSpanZ = L.girderZ - L.webThick * 0.5;
        const yBot = L.flangeH + 0.036;
        const yTop = L.girderH - L.flangeH - 0.02;

        makeStrutBetween('under_truss_diag_1', [-0.88, yBot, -innerSpanZ], [0.0, yTop, innerSpanZ], 0.018, matGirder, { embed: 0.016, parent: animGroup });
        makeStrutBetween('under_truss_diag_2', [-0.88, yBot, innerSpanZ], [0.0, yTop, -innerSpanZ], 0.018, matGirder, { embed: 0.016, parent: animGroup });
        makeStrutBetween('under_truss_diag_3', [0.0, yTop, -innerSpanZ], [0.88, yBot, innerSpanZ], 0.018, matGirder, { embed: 0.016, parent: animGroup });
        makeStrutBetween('under_truss_diag_4', [0.0, yTop, innerSpanZ], [0.88, yBot, -innerSpanZ], 0.018, matGirder, { embed: 0.016, parent: animGroup });

        const pipeGeo = makeTaperedTube([[-0.996, 0.115, -0.22], [0, 0.115, -0.22], [0.996, 0.115, -0.22]], L.rPipe, 8, 10);
        const utilityPipe = markNamedPart(makeMesh('under_utility_pipe', pipeGeo, matPipe));
        animGroup.add(utilityPipe);
        pipeGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.11, 0.076, 0.006, 1, 2.4));
        for (const [hi, hx] of [[1, -0.64], [2, 0.64]]) {
            const hanger = makeMesh(`pipe_hanger_${hi}`, clampGeo, matHardware);
            hanger.position.set(hx, 0.175, -0.22);
            animGroup.add(hanger);
        }
        clampGeo.dispose();
    }

    // 7. Conditional Guardrail Assemblies (Seamless 2.000m Top & Mid Rails + Stanchions + Asymmetric Junction Box)
    const railSides = [];
    if (hasFrontRail) railSides.push(1);
    if (hasRearRail) railSides.push(-1);

    if (railSides.length > 0) {
        const postH = L.railingH + (L.deckTopY - L.girderH);
        const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, postH, 10);
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.024, 0.088, 0.005, 1, 2.5));
        const capGeo = new THREE.SphereGeometry(L.rPost * 1.12, 10, 6);
        const topRailGeo = makeRoundedBox(L.spanX, 0.046, 0.054, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
        const midRailGeo = makeRoundedBox(L.spanX, 0.032, 0.038, 0.010, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
        const picketH = L.railingH * 0.44;
        const picketGeo = new THREE.CylinderGeometry(0.010, 0.010, picketH, 8);

        const postXs = [-0.88, 0.0, 0.88];
        const picketXs = [-0.58, -0.29, 0.29, 0.58];
        const topRailY = L.deckTopY + L.railingH;
        const midRailY = L.deckTopY + L.railingH * 0.52;

        for (const sgn of railSides) {
            const sideTag = sgn > 0 ? 'front' : 'rear';
            const rz = sgn * L.railZ;
            const railNodes = [];

            const topRail = markNamedPart(makeMesh(`handrail_top_${sideTag}`, topRailGeo, matSafety));
            topRail.position.set(0, topRailY, rz);
            animGroup.add(topRail);
            railNodes.push(topRail);

            const midRail = markNamedPart(makeMesh(`handrail_mid_${sideTag}`, midRailGeo, matSafety));
            midRail.position.set(0, midRailY, rz);
            animGroup.add(midRail);
            railNodes.push(midRail);

            for (let i = 0; i < postXs.length; i++) {
                const px = postXs[i];
                const post = makeMesh(`stanchion_post_${sideTag}_${i + 1}`, postGeo, matGirder);
                post.position.set(px, L.girderH + postH * 0.5, rz);
                animGroup.add(post);
                railNodes.push(post);

                const shoe = makeMesh(`stanchion_shoe_${sideTag}_${i + 1}`, shoeGeo, matHardware);
                shoe.position.set(px, L.girderH + 0.012, rz);
                animGroup.add(shoe);

                const cap = makeMesh(`stanchion_cap_${sideTag}_${i + 1}`, capGeo, matHardware);
                cap.position.set(px, topRailY + 0.022, rz);
                animGroup.add(cap);
            }

            for (let i = 0; i < picketXs.length; i++) {
                const picket = makeMesh(`railing_picket_${sideTag}_${i + 1}`, picketGeo, matHardware);
                picket.position.set(picketXs[i], midRailY + picketH * 0.5, rz);
                animGroup.add(picket);
            }

            // Corner gusset braces tying end posts cleanly into top rail
            makeStrutBetween(`rail_brace_${sideTag}_l`, [-0.88, midRailY + 0.08, rz], [-0.66, topRailY - 0.01, rz], 0.013, matGirder, { embed: 0.012, parent: animGroup });
            makeStrutBetween(`rail_brace_${sideTag}_r`, [0.88, midRailY + 0.08, rz], [0.66, topRailY - 0.01, rz], 0.013, matGirder, { embed: 0.012, parent: animGroup });

            addAutoCollider(railNodes, {
                name: `col_railing_${sideTag}`,
                type: 'box',
                parentNode: animGroup,
                pad: 0.01,
                layer: 'architecture'
            });
        }

        // Asymmetric hero focal accent: Rear-left industrial intercom & safety beacon box
        const jBoxSide = hasRearRail ? -1 : 1;
        const jBoxZ = jBoxSide * (L.railZ + 0.056);
        const jBoxX = -0.58;
        const jBoxY = midRailY + 0.02;

        const jBox = markNamedPart(makeMesh('rail_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.22, 0.095, 0.012, 2, 2.5)), matGirder));
        jBox.position.set(jBoxX, jBoxY, jBoxZ);
        animGroup.add(jBox);

        const jPanel = makeMesh('rail_junction_faceplate', makeRecessedPanel(0.14, 0.16, 0.026, 0.016, 0.012, 0.004, { upAxis: jBoxSide > 0 ? '-z' : '+z' }), matHardware);
        jPanel.position.set(jBoxX, jBoxY, jBoxZ - jBoxSide * 0.044);
        animGroup.add(jPanel);

        const beaconBase = makeMesh('rail_beacon_base', new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.28, 0.032, 10), matRubber);
        beaconBase.position.set(jBoxX, jBoxY + 0.122, jBoxZ);
        animGroup.add(beaconBase);

        const beaconCore = makeMesh('rail_beacon_core', new THREE.CylinderGeometry(L.rBeacon * 0.62, L.rBeacon * 0.72, 0.052, 10), matLed, false);
        beaconCore.position.set(jBoxX, jBoxY + 0.156, jBoxZ);
        animGroup.add(beaconCore);

        const beaconDome = makeMesh('rail_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.65), matGlass, false);
        beaconDome.position.set(jBoxX, jBoxY + 0.162, jBoxZ);
        animGroup.add(beaconDome);

        postGeo.dispose();
        shoeGeo.dispose();
        capGeo.dispose();
        topRailGeo.dispose();
        midRailGeo.dispose();
        picketGeo.dispose();
    }

    boltGeo.dispose();

    // 8. Standard Modular Snap Sockets & Deck Stack Anchor
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_catwalk', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_catwalk', 'modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // 9. Primary Analytical Deck Collider
    addAutoCollider(deckGroup, {
        name: 'col_catwalk_deck',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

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