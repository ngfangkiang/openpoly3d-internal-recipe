// Asset: factory_catwalk | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m Industrial Factory Catwalk with I-Beam Stringers, Anti-Slip Grate Deck, Safety Railings & Hazard Beacon

export const meta = {
    id: 'factory_catwalk',
    name: 'Factory Catwalk',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'tiling_catwalk', 'industrial_hazard'],
    sceneTags: ['factory', 'catwalk', 'walkway', 'industrial', 'warehouse', 'modular', 'metal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_steel', options: ['hazard_steel', 'rust_foundry', 'cleanroom_alloy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        walkwayDepth: { type: 'number', group: 'proportion', default: 1.2, min: 1.0, max: 1.5, step: 0.1 },
        railStyle: { type: 'select', group: 'structure', default: 'both_sides', options: ['both_sides', 'back_only', 'caged_guard'] },
        hasUtilityPipes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hazard Steel Catwalk', values: { colorway: 'hazard_steel', accentColor: '', walkwayDepth: 1.2, railStyle: 'both_sides', hasUtilityPipes: true, nightMode: false } },
        compact_min: { label: 'Narrow Wall Catwalk', values: { colorway: 'hazard_steel', accentColor: '', walkwayDepth: 1.0, railStyle: 'back_only', hasUtilityPipes: false, nightMode: false } },
        grand_max: { label: 'Heavy Foundry Caged', values: { colorway: 'rust_foundry', accentColor: '', walkwayDepth: 1.5, railStyle: 'caged_guard', hasUtilityPipes: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Lit', values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', walkwayDepth: 1.3, railStyle: 'both_sides', hasUtilityPipes: true, nightMode: true } },
        alt_silhouette: { label: 'Cleanroom Gantry', values: { colorway: 'cleanroom_alloy', accentColor: '#00E5FF', walkwayDepth: 1.1, railStyle: 'caged_guard', hasUtilityPipes: false, nightMode: false } }
    },
    relatedAssets: ['warehouse_pallet_rack', 'factory_safety_stairs', 'industrial_control_console', 'overhead_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_steel', 'rust_foundry', 'cleanroom_alloy'], 'hazard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const walkwayDepth = clamp(options.walkwayDepth, 1.0, 1.5, 1.2);
    const railStyle = pick(options.railStyle, ['both_sides', 'back_only', 'caged_guard'], 'both_sides');
    const hasUtilityPipes = options.hasUtilityPipes !== undefined ? Boolean(options.hasUtilityPipes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, walkwayDepth, railStyle, hasUtilityPipes, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_steel: {
            steel: '#5A6470',
            grate: '#343A42',
            hazard: '#E5A823',
            hardware: '#9AA6B4',
            pipe: '#4B6378',
            glass: '#FFD580',
            glow: '#FF9E2C'
        },
        rust_foundry: {
            steel: '#685046',
            grate: '#3B322E',
            hazard: '#D46A28',
            hardware: '#8C7A6E',
            pipe: '#5A453B',
            glass: '#FFB870',
            glow: '#FF6B2B'
        },
        cleanroom_alloy: {
            steel: '#B6C2CE',
            grate: '#4B5563',
            hazard: '#2F80ED',
            hardware: '#CBD5E1',
            pipe: '#64748B',
            glass: '#A5F3FC',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasFrontRail = railStyle === 'both_sides' || railStyle === 'caged_guard';
    const isCaged = railStyle === 'caged_guard';

    const L = strictLayout({
        spanX: 2.0,
        depthZ: walkwayDepth,
        halfD: walkwayDepth * 0.5,
        beamH: 0.20,
        beamW: 0.09,
        flangeH: 0.028,
        webThick: 0.032,
        deckThick: 0.044,
        deckCenterY: 0.160,
        railH: 1.06,
        cagedTopY: 2.26,
        totalH: isCaged ? 2.32 : 1.38,
        kickH: 0.13,
        postW: 0.048,
        rPipeMain: 0.032,
        rPipeAux: 0.020,
        rBeacon: 0.042
    });

    const matSteel = makeMat('mat_catwalk_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.36,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matGrate = makeMat('mat_catwalk_grate', 'secondary_trim', {
        color: pal.grate,
        roughness: 0.86,
        metalness: 0.08,
        microTexture: true,
        microKind: 'knurled_grip',
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matHazard = makeMat('mat_catwalk_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.46,
        metalness: 0.14,
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matHardware = makeMat('mat_catwalk_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal'
    });
    const matPipe = makeMat('mat_catwalk_pipe', 'metal_hardware', {
        color: pal.pipe,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_catwalk_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_catwalk_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_catwalk_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8B224';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.72, 0);
            ctx.lineTo(x + h * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
        ctx.strokeStyle = '#E8B224';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.24 + 4, h * 0.16 + 4, w * 0.52 - 8, h * 0.68 - 8);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX LOAD 500KG', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.08, transparent: false });

    const matBoxDecal = makeCanvasDecal('mat_catwalk_box_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5A823';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E5A823';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.78, h * 0.66);
        ctx.lineTo(w * 0.22, h * 0.66);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, h * 0.50, w * 0.25);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('480V AUX', w * 0.5, h * 0.82, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_catwalk_steel) matByName.mat_catwalk_steel.color.set(p.steel);
        if (matByName.mat_catwalk_grate) matByName.mat_catwalk_grate.color.set(p.grate);
        if (matByName.mat_catwalk_hazard) matByName.mat_catwalk_hazard.color.set(p.hazard);
        if (matByName.mat_catwalk_hardware) matByName.mat_catwalk_hardware.color.set(p.hardware);
        if (matByName.mat_catwalk_pipe) matByName.mat_catwalk_pipe.color.set(p.pipe);
        if (matByName.mat_catwalk_glass) matByName.mat_catwalk_glass.color.set(p.glass);
        if (matByName.mat_catwalk_emissive) {
            matByName.mat_catwalk_emissive.color.set(g);
            setDayEmissive(matByName.mat_catwalk_emissive, g, 0.32);
            setNightEmissive(matByName.mat_catwalk_emissive, g, 1.65);
        }
    });

    // ---- 1. Primary Structural Deck & Side I-Beam Stringers (Locked 2.000m X) ----
    const deckGroup = [];
    const flangeGeo = makeRoundedBox(L.spanX, L.flangeH, L.beamW, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const webH = L.beamH - L.flangeH * 2 + 0.012;
    const webGeo = makeRoundedBox(L.spanX, webH, L.webThick, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });

    let frontBeamWeb = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const zBeam = sgn * (L.halfD - L.beamW * 0.5);

        const botFlange = markNamedPart(makeMesh(`catwalk_beam_${tag}_bot`, flangeGeo, matSteel));
        botFlange.position.set(0, L.flangeH * 0.5, zBeam);
        const topFlange = markNamedPart(makeMesh(`catwalk_beam_${tag}_top`, flangeGeo, matSteel));
        topFlange.position.set(0, L.beamH - L.flangeH * 0.5, zBeam);
        const web = markNamedPart(makeMesh(`catwalk_beam_${tag}_web`, webGeo, matSteel));
        web.position.set(0, L.beamH * 0.5, zBeam);

        animGroup.add(botFlange, topFlange, web);
        deckGroup.push(botFlange, topFlange, web);
        if (sgn > 0) frontBeamWeb = web;
    }
    flangeGeo.dispose();
    webGeo.dispose();

    const innerDeckZ = L.depthZ - L.beamW * 2 + 0.024;
    const deckBase = markNamedPart(makeMesh(
        'catwalk_deck_base',
        makeRoundedBox(L.spanX, L.deckThick, innerDeckZ, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matGrate
    ));
    deckBase.position.set(0, L.deckCenterY, 0);
    animGroup.add(deckBase);
    deckGroup.push(deckBase);

    const treadCount = 5;
    const treadSpanZ = L.depthZ - L.beamW * 2 - 0.10;
    const treadGeo = makeRoundedBox(L.spanX, 0.020, 0.042, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (let i = 0; i < treadCount; i++) {
        const tz = -treadSpanZ * 0.5 + (treadSpanZ * i) / (treadCount - 1);
        const rib = makeMesh(`catwalk_grate_rib_${i + 1}`, treadGeo, matSteel);
        rib.position.set(0, L.deckCenterY + L.deckThick * 0.5 + 0.004, tz);
        animGroup.add(rib);
    }
    treadGeo.dispose();

    const joistXs = [-0.78, -0.26, 0.26, 0.78];
    const joistGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.096, innerDeckZ + 0.012, 0.007, 1, 2.5));
    for (let i = 0; i < joistXs.length; i++) {
        const joist = makeMesh(`catwalk_cross_joist_${i + 1}`, joistGeo, matSteel);
        joist.position.set(joistXs[i], 0.094, 0);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    const zBraceSpan = L.halfD - L.beamW * 0.7;
    makeStrutBetween('catwalk_diag_brace_1', [-0.78, 0.080, -zBraceSpan], [0.78, 0.080, zBraceSpan], 0.014, matHardware, { embed: 0.018, radialSeg: 8, parent: animGroup });
    makeStrutBetween('catwalk_diag_brace_2', [-0.78, 0.106, zBraceSpan], [0.78, 0.106, -zBraceSpan], 0.014, matHardware, { embed: 0.018, radialSeg: 8, parent: animGroup });

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.014, -0.068], [0.014, -0.068], [0.014, 0.068], [-0.014, 0.068]],
        0.056, 0.004, { axis: 'z', cornerRadius: 0.004 }
    ));
    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'f' : 'b';
        const zGus = sgnZ * (L.halfD - L.beamW * 0.5);
        for (const sgnX of [-1, 1]) {
            const xTag = sgnX > 0 ? 'l' : 'r';
            const gus = makeMesh(`catwalk_gusset_${zTag}${xTag}`, gussetGeo, matHardware);
            gus.position.set(sgnX * 0.78, L.beamH * 0.5, zGus);
            animGroup.add(gus);
        }
    }
    gussetGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.044, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetXs = [-0.89, -0.66, 0.66, 0.89];
    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'f' : 'b';
        const zRiv = sgnZ * (L.halfD - L.beamW * 0.5);
        for (let i = 0; i < rivetXs.length; i++) {
            const riv = makeMesh(`catwalk_web_rivet_${zTag}_${i + 1}`, rivetGeo, matHardware);
            riv.position.set(rivetXs[i], L.beamH * 0.5, zRiv);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- 2. Safety Handrails, Kickplates & Guard Panels ----
    const railSides = hasFrontRail ? [-1, 1] : [-1];
    const postXs = [-0.88, 0.0, 0.88];
    const kickGeo = makeRoundedBox(L.spanX, L.kickH, 0.024, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const topRailGeo = makeRoundedBox(L.spanX, 0.042, 0.056, 0.012, { segments: 2, smoothness: 2.3, flatAxes: ['x'] });
    const midRailGeo = makeRoundedBox(L.spanX, 0.032, 0.036, 0.009, { segments: 2, smoothness: 2.3, flatAxes: ['x'] });
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.railH, L.postW, 0.008, 1, 2.5));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074, 0.034, 0.074, 0.008, 1, 2.5));
    const guardPanelGeo = makeRecessedPanel(0.84, 0.36, 0.022, 0.042, 0.010, 0.004);

    let backKickplate = null;
    for (const sgn of railSides) {
        const tag = sgn > 0 ? 'front' : 'back';
        const zRail = sgn * (L.halfD - L.beamW * 0.5);

        const kick = markNamedPart(makeMesh(`rail_${tag}_kickplate`, kickGeo, matHazard));
        kick.position.set(0, L.beamH + L.kickH * 0.5 - 0.008, zRail);
        animGroup.add(kick);
        if (sgn < 0) backKickplate = kick;

        const topBar = markNamedPart(makeMesh(`rail_${tag}_top_bar`, topRailGeo, matHazard));
        topBar.position.set(0, L.beamH + L.railH, zRail);
        const midBar = makeMesh(`rail_${tag}_mid_bar`, midRailGeo, matHazard);
        midBar.position.set(0, L.beamH + L.railH * 0.52, zRail);
        animGroup.add(topBar, midBar);

        for (let i = 0; i < postXs.length; i++) {
            const post = makeMesh(`rail_${tag}_post_${i + 1}`, postGeo, matSteel);
            post.position.set(postXs[i], L.beamH + L.railH * 0.5 - 0.008, zRail);
            const collar = makeMesh(`rail_${tag}_collar_${i + 1}`, collarGeo, matHardware);
            collar.position.set(postXs[i], L.beamH + 0.013, zRail);
            animGroup.add(post, collar);
        }

        for (const [bi, bx] of [[1, -0.44], [2, 0.44]]) {
            const panel = makeMesh(`rail_${tag}_panel_${bi}`, guardPanelGeo, matGrate);
            panel.position.set(bx, L.beamH + 0.34, zRail);
            animGroup.add(panel);
        }
    }
    kickGeo.dispose();
    topRailGeo.dispose();
    midRailGeo.dispose();
    postGeo.dispose();
    collarGeo.dispose();
    guardPanelGeo.dispose();

    // ---- 3. Optional Caged Overhead Gantry Ribs & Work Lamp ----
    if (isCaged) {
        const extH = L.cagedTopY - (L.beamH + L.railH) + 0.024;
        const extPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, extH, 0.038, 0.006, 1, 2.5));
        const archTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.052, L.depthZ - 0.052, 0.008, 1, 2.5));
        const zExt = L.halfD - L.beamW * 0.5;

        for (let i = 0; i < postXs.length; i++) {
            for (const sgn of [-1, 1]) {
                const sTag = sgn > 0 ? 'f' : 'b';
                const ext = makeMesh(`caged_upright_${sTag}_${i + 1}`, extPostGeo, matSteel);
                ext.position.set(postXs[i], L.beamH + L.railH + extH * 0.5 - 0.018, sgn * zExt);
                animGroup.add(ext);
            }
            const topArch = markNamedPart(makeMesh(`caged_arch_beam_${i + 1}`, archTopGeo, matSteel));
            topArch.position.set(postXs[i], L.cagedTopY, 0);
            animGroup.add(topArch);
        }
        extPostGeo.dispose();
        archTopGeo.dispose();

        const purlinGeo = makeRoundedBox(L.spanX, 0.034, 0.034, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
        for (const sgn of [-1, 1]) {
            const purlin = makeMesh(`caged_purlin_${sgn > 0 ? 'front' : 'back'}`, purlinGeo, matHazard);
            purlin.position.set(0, L.cagedTopY + 0.016, sgn * (L.halfD - 0.16));
            animGroup.add(purlin);
        }
        purlinGeo.dispose();

        const lampHousing = markNamedPart(makeMesh('caged_lamp_housing', makeRoundedBox(0.46, 0.044, 0.11, 0.010, 2, 2.4), matHardware));
        lampHousing.position.set(0, L.cagedTopY - 0.036, 0);
        const lampLed = makeMesh('caged_lamp_led', makeRoundedBox(0.38, 0.018, 0.064, 0.004, 1, 2.4), matEmissive, false);
        lampLed.position.set(0, L.cagedTopY - 0.056, 0);
        const lampLens = makeMesh('caged_lamp_lens', makeRoundedBox(0.41, 0.022, 0.082, 0.006, 1, 2.4), matGlass, false);
        lampLens.position.set(0, L.cagedTopY - 0.060, 0);
        animGroup.add(lampHousing, lampLed, lampLens);
    }

    // ---- 4. Optional Under-Deck Utility Pipes, Junction Box & Safety Beacon ----
    let junctionBox = null;
    if (hasUtilityPipes) {
        const pipeMainGeo = new THREE.CylinderGeometry(L.rPipeMain, L.rPipeMain, L.spanX, 12);
        pipeMainGeo.rotateZ(Math.PI * 0.5);
        const pipeMain = markNamedPart(makeMesh('utility_pipe_main', pipeMainGeo, matPipe));
        pipeMain.position.set(0, 0.054, -(L.halfD - 0.22));
        pipeMainGeo.dispose();

        const pipeAuxGeo = new THREE.CylinderGeometry(L.rPipeAux, L.rPipeAux, L.spanX, 10);
        pipeAuxGeo.rotateZ(Math.PI * 0.5);
        const pipeAux = makeMesh('utility_pipe_aux', pipeAuxGeo, matHardware);
        pipeAux.position.set(0, 0.054, -(L.halfD - 0.31));
        pipeAuxGeo.dispose();
        animGroup.add(pipeMain, pipeAux);

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.096, 0.18, 0.006, 1, 2.5));
        for (let i = 0; i < postXs.length; i++) {
            const hanger = makeMesh(`utility_pipe_clamp_${i + 1}`, clampGeo, matSteel);
            hanger.position.set(postXs[i], 0.092, -(L.halfD - 0.265));
            animGroup.add(hanger);
        }
        clampGeo.dispose();

        const zBackRail = -(L.halfD - L.beamW * 0.5);
        junctionBox = markNamedPart(makeMesh('utility_junction_box', makeRecessedPanel(0.24, 0.30, 0.11, 0.024, 0.016, 0.008, { face: '-z' }), matSteel));
        junctionBox.position.set(0.0, L.beamH + 0.74, zBackRail - 0.068);
        animGroup.add(junctionBox);

        makeStrutBetween('utility_box_conduit', [0.0, L.beamH + 0.60, zBackRail - 0.062], [0.0, L.beamH - 0.02, zBackRail - 0.018], 0.014, matPipe, { embed: 0.018, radialSeg: 8, parent: animGroup });

        const beaconX = -0.88;
        const beaconBaseY = L.beamH + L.railH + 0.021;
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.044, 0], [0.044, 0.022], [0.036, 0.032], [0, 0.032]], 14);
        const beaconBase = markNamedPart(makeMesh('safety_beacon_base', beaconBaseGeo, matHardware));
        beaconBase.position.set(beaconX, beaconBaseY - 0.006, zBackRail);
        beaconBaseGeo.dispose();

        const beaconCoreGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.026, 0.044], [0.016, 0.068], [0, 0.072]], 12);
        const beaconCore = markNamedPart(makeMesh('safety_beacon_core', beaconCoreGeo, matEmissive, false));
        beaconCore.position.set(beaconX, beaconBaseY + 0.020, zBackRail);
        beaconCoreGeo.dispose();

        const beaconDomeGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.056], [0.032, 0.088], [0.014, 0.098], [0, 0.100]], 16);
        const beaconDome = makeMesh('safety_beacon_dome', beaconDomeGeo, matGlass, false);
        beaconDome.position.set(beaconX, beaconBaseY + 0.022, zBackRail);
        beaconDomeGeo.dispose();

        const cageRingGeo = new THREE.TorusGeometry(L.rBeacon + 0.008, 0.006, 6, 14);
        cageRingGeo.rotateX(Math.PI * 0.5);
        const cageRing = makeMesh('safety_beacon_cage', cageRingGeo, matSteel);
        cageRing.position.set(beaconX, beaconBaseY + 0.068, zBackRail);
        cageRingGeo.dispose();

        animGroup.add(beaconBase, beaconCore, beaconDome, cageRing);
    }

    // ---- 5. Industrial Stencil Decals ----
    if (frontBeamWeb) {
        mountSurfaceDecal('decal_hazard_front', frontBeamWeb, matHazardDecal, [1.06, 0.102], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }
    if (backKickplate) {
        mountSurfaceDecal('decal_hazard_back', backKickplate, matHazardDecal, [1.06, 0.092], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }
    if (junctionBox) {
        mountSurfaceDecal('decal_junction_warning', junctionBox, matBoxDecal, [0.16, 0.16], {
            face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.016, parent: animGroup
        });
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.beamH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(deckGroup, { name: 'col_catwalk_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_catwalk_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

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