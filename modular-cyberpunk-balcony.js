// Asset: modular_cyberpunk_balcony | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular cyberpunk balcony with recessed sliding-glass bay, cantilevered grated deck, armored balustrade, HVAC unit, and neon rain canopy.
export const meta = {
    id: 'modular_cyberpunk_balcony',
    name: 'Modular Cyberpunk Balcony',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'balcony_ledge', 'neon_signage'],
    sceneTags: ['cyberpunk', 'balcony', 'modular', 'sci-fi', 'neon', 'facade', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_tokyo', options: ['neo_tokyo', 'industrial_rust', 'corporate_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        balconyDepth: { type: 'number', group: 'proportion', default: 0.98, min: 0.78, max: 1.18, step: 0.1 },
        hasAcUnit: { type: 'boolean', group: 'structure', default: true },
        hasNeonCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neo-Tokyo Hero Balcony',
            values: { colorway: 'neo_tokyo', accentColor: '', wallHeight: 3.0, balconyDepth: 0.98, hasAcUnit: true, hasNeonCanopy: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Utility Ledge',
            values: { colorway: 'industrial_rust', accentColor: '', wallHeight: 2.6, balconyDepth: 0.78, hasAcUnit: false, hasNeonCanopy: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Corporate Terrace',
            values: { colorway: 'corporate_chrome', accentColor: '', wallHeight: 3.4, balconyDepth: 1.18, hasAcUnit: true, hasNeonCanopy: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Midnight Alley',
            values: { colorway: 'neo_tokyo', accentColor: '#FF3B6B', wallHeight: 3.0, balconyDepth: 1.08, hasAcUnit: true, hasNeonCanopy: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Industrial HVAC Alcove',
            values: { colorway: 'industrial_rust', accentColor: '#FF9E2C', wallHeight: 3.2, balconyDepth: 0.88, hasAcUnit: true, hasNeonCanopy: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_cyberpunk_corridor_wall', 'cyberpunk_street_vending_kiosk', 'modular_cyberpunk_airlock_door', 'cyberpunk_rooftop_billboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_tokyo', 'industrial_rust', 'corporate_chrome'], 'neo_tokyo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const balconyDepth = clamp(options.balconyDepth, 0.78, 1.18, 0.98);
    const hasAcUnit = options.hasAcUnit !== undefined ? Boolean(options.hasAcUnit) : true;
    const hasNeonCanopy = options.hasNeonCanopy !== undefined ? Boolean(options.hasNeonCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, balconyDepth, hasAcUnit, hasNeonCanopy, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neo_tokyo: {
            concrete: '#4D5563', trim: '#2E3440', steel: '#8E9BAA', copper: '#C47D4E',
            glass: '#66C8E8', neon: '#00E5FF', warmGlow: '#FF9E2C', signBg: '#161B26'
        },
        industrial_rust: {
            concrete: '#5E5852', trim: '#3A3531', steel: '#7D7A74', copper: '#B5633B',
            glass: '#7FB2B8', neon: '#FF9E2C', warmGlow: '#FFB84D', signBg: '#211B17'
        },
        corporate_chrome: {
            concrete: '#7D8794', trim: '#3B4452', steel: '#B8C4D0', copper: '#C9A45C',
            glass: '#8FD3F4', neon: '#38BDF8', warmGlow: '#E0F2FE', signBg: '#182230'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_tokyo;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        corniceH: 0.22,
        deckH: 0.14,
        deckBotY: 0.14,
        deckTopY: 0.28,
        deckDepth: balconyDepth,
        deckFrontZ: 0.15 + balconyDepth,
        bayW: 1.12,
        bayH: Math.min(2.04, wallHeight - 0.74),
        railH: 1.02,
        postXOuter: 0.92,
        postXInner: 0.34,
        smooth: roleProfile.smoothness || 2.4,
        hasAcUnit,
        hasNeonCanopy
    });

    const sidePierW = (L.wallW - L.bayW) * 0.5;
    const bayTopY = L.deckTopY + L.bayH;
    const headerH = L.wallH - L.corniceH - bayTopY;

    const matConcrete = makeMat('mat_cyber_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_cyber_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.12,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_cyber_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matCopper = makeMat('mat_cyber_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_cyber_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matNeon = makeMat('mat_cyber_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.05,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.45,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matInteriorGlow = makeMat('mat_interior_glow', 'emissive_core', {
        color: pal.warmGlow, roughness: 0.18, metalness: 0.04,
        emissive: pal.warmGlow, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: pal.warmGlow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.warmGlow, nightEmissiveIntensity: 1.15
    });

    const decalUnitMat = makeCanvasDecal('decal_unit_plate', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6EDF3';
        ctx.font = 'bold 48px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SEC-09', 28, 86, w - 56);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('UNIT B-12 // LVL 04', 28, 146, w - 56);
        for (let i = 0; i < 12; i++) {
            ctx.fillStyle = i % 3 === 0 ? neonHex : '#94A3B8';
            ctx.fillRect(28 + i * 36, 182, i % 2 === 0 ? 18 : 10, 42);
        }
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.12,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.12,
        nightEmissive: neonHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const decalSignMat = makeCanvasDecal('decal_cyber_sign', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_hex', {
            bgColor: pal.signBg, primaryColor: '#253247', accentColor: neonHex
        });
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NEO', w * 0.5, 130, w - 44);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 54px monospace';
        ctx.fillText('DECK', w * 0.5, 220, w - 44);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 44px monospace';
        ctx.fillText('09-A', w * 0.5, 310, w - 44);
        ctx.fillStyle = neonHex;
        ctx.fillRect(44, 354, w - 88, 18);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('ACCESS OK', w * 0.5, 428, w - 44);
    }, {
        width: 256, height: 512, roughness: 0.24, metalness: 0.10,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.35,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_cyber_concrete) matByName.mat_cyber_concrete.color.set(p.concrete);
        if (matByName.mat_cyber_trim) matByName.mat_cyber_trim.color.set(p.trim);
        if (matByName.mat_cyber_steel) matByName.mat_cyber_steel.color.set(p.steel);
        if (matByName.mat_cyber_copper) matByName.mat_cyber_copper.color.set(p.copper);
        if (matByName.mat_cyber_glass) matByName.mat_cyber_glass.color.set(p.glass);
        if (matByName.mat_cyber_neon) {
            matByName.mat_cyber_neon.color.set(nHex);
            setDayEmissive(matByName.mat_cyber_neon, nHex, 0.45);
            setNightEmissive(matByName.mat_cyber_neon, nHex, 1.75);
        }
        if (matByName.mat_interior_glow) {
            matByName.mat_interior_glow.color.set(p.warmGlow);
            setDayEmissive(matByName.mat_interior_glow, p.warmGlow, 0.18);
            setNightEmissive(matByName.mat_interior_glow, p.warmGlow, 1.15);
        }
    });

    // ---- 1. Rear 2.000m Locked Modular Facade Wall ----
    const wallColliders = [];
    const pierGeo = makeRoundedBox(sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.012, 0.46, L.wallD + 0.04, 0.012, 1, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, L.bayH + 0.10, L.wallD + 0.04, 0.012, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
        wallColliders.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, 0.23, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.bayW * 0.5 + 0.05), L.deckTopY + L.bayH * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const sillWall = makeMesh('wall_bay_sill', makeRoundedBox(L.bayW, L.deckTopY, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim);
    sillWall.position.set(0, L.deckTopY * 0.5, 0);
    animGroup.add(sillWall);

    const headerWall = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.bayW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matConcrete));
    headerWall.position.set(0, bayTopY + headerH * 0.5, 0);
    animGroup.add(headerWall);
    wallColliders.push(headerWall);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    wallColliders.push(cornice);

    // Back-3/4 architectural detail (rear service conduit + junction box)
    const rearConduit = makeMesh('rear_service_conduit', makeRoundedBox(1.76, 0.14, 0.045, 0.010, 1, L.smooth), matTrim);
    rearConduit.position.set(0, L.wallH - L.corniceH - 0.16, -L.wallD * 0.5 - 0.016);
    animGroup.add(rearConduit);

    const rearJunction = makeMesh('rear_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.44, 0.08, 0.012, 1, L.smooth)), matSteel);
    rearJunction.position.set(-0.68, 1.32, -L.wallD * 0.5 - 0.032);
    animGroup.add(rearJunction);

    const rearPipe = makeMesh('rear_conduit_pipe', makeTaperedTube([
        [-0.68, 1.52, -L.wallD * 0.5 - 0.03],
        [-0.68, L.wallH - L.corniceH - 0.16, -L.wallD * 0.5 - 0.03]
    ], [0.022, 0.022], 6, 8), matCopper);
    animGroup.add(rearPipe);

    // ---- 2. Recessed Sliding-Glass Balcony Doorway Bay ----
    const alcove = markNamedPart(makeMesh('balcony_door_alcove', makeRecessedPanel(L.bayW - 0.016, L.bayH, L.wallD - 0.02, 0.055, 0.18, 0.010), matTrim));
    alcove.position.set(0, L.deckTopY + L.bayH * 0.5, 0);
    alcove.userData.aoOccluder = false;
    animGroup.add(alcove);

    const interiorGlowStrip = makeMesh('door_interior_glow', makeRoundedBox(L.bayW - 0.24, 0.08, 0.024, 0.006, 1, 2.4), matInteriorGlow, false);
    interiorGlowStrip.position.set(0, bayTopY - 0.18, -0.015);
    animGroup.add(interiorGlowStrip);

    const sashW = (L.bayW - 0.16) * 0.54;
    const sashH = L.bayH - 0.12;
    const sashConfigs = [
        { tag: 'l', x: -sashW * 0.44, z: 0.030 },
        { tag: 'r', x: sashW * 0.44, z: 0.075 }
    ];
    for (const sc of sashConfigs) {
        const frame = makeMesh(`sliding_sash_${sc.tag}`, makeRecessedPanel(sashW, sashH, 0.032, 0.038, 0.016, 0.006, { omitBack: true }), matSteel);
        frame.position.set(sc.x, L.deckTopY + L.bayH * 0.5, sc.z);
        animGroup.add(frame);

        const pane = makeMesh(`sliding_glass_${sc.tag}`, makeRoundedBox(sashW - 0.06, sashH - 0.06, 0.010, 0.002, 1, 2.2), matGlass, false);
        pane.position.set(sc.x, L.deckTopY + L.bayH * 0.5, sc.z);
        animGroup.add(pane);

        const handle = makeMesh(`sliding_handle_${sc.tag}`, makeRoundedBox(0.024, 0.24, 0.038, 0.006, 1, 2.4), matCopper);
        handle.position.set(sc.x + (sc.tag === 'l' ? sashW * 0.36 : -sashW * 0.36), L.deckTopY + 0.96, sc.z + 0.020);
        animGroup.add(handle);
    }

    // Header unit identification plate decal
    const plateHost = makeMesh('unit_plate_backing', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.24, 0.026, 0.008, 1, 2.4)), matTrim);
    plateHost.position.set(0, bayTopY + headerH * 0.5, L.wallD * 0.5 + 0.008);
    animGroup.add(plateHost);
    mountSurfaceDecal('unit_plate_decal', plateHost, decalUnitMat, [0.50, 0.20], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 3. Cantilevered Cyberpunk Balcony Deck & Structural Brackets ----
    const deckColliders = [];
    const deckSlab = markNamedPart(makeMesh('balcony_deck_slab', makeRoundedBox(L.wallW, L.deckH, L.deckDepth, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    deckSlab.position.set(0, L.deckBotY + L.deckH * 0.5, 0.15 + L.deckDepth * 0.5);
    animGroup.add(deckSlab);
    deckColliders.push(deckSlab);

    const gratingPad = markNamedPart(makeMesh('balcony_grating_pad', bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.024, L.deckDepth - 0.14, 0.006, 1, 2.4)), matSteel));
    gratingPad.position.set(0, L.deckTopY + 0.006, 0.15 + L.deckDepth * 0.5);
    animGroup.add(gratingPad);

    const deckFascia = makeMesh('deck_front_fascia', bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.125, 0.056, 0.012, 1, L.smooth)), matSteel);
    deckFascia.position.set(0, L.deckBotY + L.deckH * 0.5, L.deckFrontZ + 0.014);
    animGroup.add(deckFascia);

    const underDeckNeon = markNamedPart(makeMesh('deck_under_neon', makeRoundedBox(1.68, 0.022, 0.024, 0.006, 1, 2.4), matNeon, false));
    underDeckNeon.position.set(0, L.deckBotY + 0.012, L.deckFrontZ + 0.024);
    animGroup.add(underDeckNeon);

    const bracketPts = [[0, 0], [L.deckDepth * 0.86, 0.155], [L.deckDepth * 0.86, 0.165], [0, 0.165]];
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.085, 0.010, { axis: 'x', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brk = makeMesh(`deck_cantilever_bracket_${tag}`, bracketGeo, matSteel);
        brk.position.set(sgn * 0.72, 0, 0.13);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    // ---- 4. Armored Glass & Steel Balustrade Railing ----
    const railZ = L.deckFrontZ - 0.06;
    const postPositions = [-L.postXOuter, -L.postXInner, L.postXInner, L.postXOuter];
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, L.railH + 0.015, 0.058, 0.010, 1, L.smooth));
    const shoeGeo = makeRoundedBox(0.096, 0.042, 0.096, 0.010, 1, L.smooth);
    for (let i = 0; i < postPositions.length; i++) {
        const px = postPositions[i];
        const post = makeMesh(`rail_post_${i + 1}`, postGeo, matSteel);
        post.position.set(px, L.deckTopY + L.railH * 0.5 - 0.007, railZ);
        animGroup.add(post);

        const shoe = makeMesh(`rail_shoe_${i + 1}`, shoeGeo, matTrim);
        shoe.position.set(px, L.deckTopY + 0.018, railZ);
        animGroup.add(shoe);
    }
    postGeo.dispose();
    shoeGeo.dispose();

    const railTop = markNamedPart(makeMesh('rail_top_handrail', bakeConvexEdgeHighlight(makeRoundedBox(1.994, 0.052, 0.082, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })), matSteel));
    railTop.position.set(0, L.deckTopY + L.railH + 0.018, railZ);
    animGroup.add(railTop);
    deckColliders.push(railTop);

    const railMid = makeMesh('rail_mid_bar', makeRoundedBox(L.postXOuter * 2.0 - 0.04, 0.034, 0.038, 0.008, 1, L.smooth), matTrim);
    railMid.position.set(0, L.deckTopY + 0.24, railZ);
    animGroup.add(railMid);

    const glassSpans = [
        { tag: 'r', x0: -L.postXOuter, x1: -L.postXInner },
        { tag: 'c', x0: -L.postXInner, x1: L.postXInner },
        { tag: 'l', x0: L.postXInner, x1: L.postXOuter }
    ];
    const clampGeo = makeRoundedBox(0.034, 0.046, 0.036, 0.006, 1, 2.4);
    for (const sp of glassSpans) {
        const spanW = sp.x1 - sp.x0 - 0.076;
        const cx = (sp.x0 + sp.x1) * 0.5;
        const pane = makeMesh(`rail_glass_${sp.tag}`, makeRoundedBox(spanW, L.railH - 0.34, 0.016, 0.004, 1, 2.2), matGlass, false);
        pane.position.set(cx, L.deckTopY + 0.62, railZ);
        animGroup.add(pane);

        const kick = makeMesh(`rail_kickplate_${sp.tag}`, makeRoundedBox(spanW, 0.16, 0.026, 0.006, 1, L.smooth), matTrim);
        kick.position.set(cx, L.deckTopY + 0.12, railZ);
        animGroup.add(kick);

        for (const cy of [L.deckTopY + 0.42, L.deckTopY + 0.82]) {
            const cl = makeMesh(`rail_clamp_${sp.tag}_${cy > 0.9 ? 'top' : 'bot'}`, clampGeo, matCopper);
            cl.position.set(cx, cy, railZ);
            animGroup.add(cl);
        }
    }
    clampGeo.dispose();

    // Side return guard rails (inset cleanly inside |x| <= 0.95)
    const sideSpanZ = railZ - 0.15;
    const sideRailGeo = makeRoundedBox(0.042, 0.046, sideSpanZ + 0.04, 0.008, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = makeMesh(`rail_side_return_${tag}`, sideRailGeo, matSteel);
        sideRail.position.set(sgn * L.postXOuter, L.deckTopY + L.railH - 0.018, 0.15 + sideSpanZ * 0.5);
        animGroup.add(sideRail);
    }
    sideRailGeo.dispose();

    // Corner utility crate / cyber planter on deck (asymmetric grounding detail)
    const utilityBox = markNamedPart(makeMesh('deck_utility_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.30, 0.32, 0.014, 2, L.smooth)), matTrim));
    utilityBox.position.set(0.68, L.deckTopY + 0.16, 0.15 + 0.24);
    animGroup.add(utilityBox);

    const utilityLid = makeMesh('deck_utility_lid', makeRoundedBox(0.32, 0.036, 0.28, 0.008, 1, L.smooth), matSteel);
    utilityLid.position.set(0.68, L.deckTopY + 0.32, 0.15 + 0.24);
    animGroup.add(utilityLid);

    // ---- 5. Optional Structure: Asymmetric HVAC Condenser Unit ----
    if (L.hasAcUnit) {
        const acX = 0.74;
        const acY = 1.48;
        const acZ = 0.30;
        const acBody = markNamedPart(makeMesh('hvac_unit_body', makeRecessedPanel(0.42, 0.48, 0.28, 0.048, 0.08, 0.010), matSteel));
        acBody.position.set(acX, acY, acZ);
        animGroup.add(acBody);

        const acHood = makeMesh('hvac_top_hood', makeRoundedBox(0.45, 0.036, 0.31, 0.008, 1, L.smooth), matTrim);
        acHood.position.set(acX, acY + 0.252, acZ);
        animGroup.add(acHood);

        const rFan = 0.135;
        const fanRing = makeMesh('hvac_fan_ring', new THREE.TorusGeometry(rFan, 0.014, 8, 18), matTrim);
        fanRing.position.set(acX, acY, acZ + 0.095);
        animGroup.add(fanRing);

        const bladeGeo = makeRoundedBox(rFan * 1.65, 0.032, 0.014, 0.004, 1, 2.2);
        for (let b = 0; b < 3; b++) {
            const blade = makeMesh(`hvac_fan_blade_${b + 1}`, bladeGeo, matTrim);
            blade.position.set(acX, acY, acZ + 0.082);
            blade.rotation.z = (b * Math.PI) / 3;
            animGroup.add(blade);
        }
        bladeGeo.dispose();

        for (const bx of [-0.14, 0.14]) {
            makeStrutBetween(`hvac_bracket_${bx > 0 ? 'l' : 'r'}`, [acX + bx, acY - 0.36, 0.13], [acX + bx, acY - 0.22, acZ + 0.08], [0.018, 0.018], matTrim, { embed: 0.015, parent: animGroup });
        }

        const rPipe = 0.016;
        const pipe1 = makeMesh('hvac_pipe_upper', makeTaperedTube([
            [acX + 0.18, acY + 0.08, acZ],
            [acX + 0.22, acY + 0.08, 0.22],
            [acX + 0.18, acY + 0.08, 0.13]
        ], [rPipe, rPipe, rPipe], 8, 8), matCopper);
        const pipe2 = makeMesh('hvac_pipe_lower', makeTaperedTube([
            [acX + 0.18, acY - 0.06, acZ],
            [acX + 0.22, acY - 0.06, 0.22],
            [acX + 0.18, acY - 0.06, 0.13]
        ], [rPipe, rPipe, rPipe], 8, 8), matCopper);
        animGroup.add(pipe1, pipe2);
    }

    // ---- 6. Optional Structure: Cantilevered Rain Canopy & Vertical Neon Sign ----
    if (L.hasNeonCanopy) {
        const canopyDepth = L.deckDepth * 0.72;
        const canopyY = L.wallH - L.corniceH - 0.04;
        const canopyRoof = markNamedPart(makeMesh('cyber_rain_canopy', bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.064, canopyDepth, 0.012, 1, L.smooth)), matTrim));
        canopyRoof.position.set(0, canopyY, 0.14 + canopyDepth * 0.5);
        canopyRoof.rotation.x = 0.08;
        animGroup.add(canopyRoof);

        const ribGeo = makeRoundedBox(0.056, 0.044, canopyDepth - 0.06, 0.008, 1, L.smooth);
        for (const rx of [-0.74, 0, 0.74]) {
            const rib = makeMesh(`canopy_rib_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, ribGeo, matSteel);
            rib.position.set(rx, canopyY + 0.038, 0.14 + canopyDepth * 0.5);
            rib.rotation.x = 0.08;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `canopy_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.80, canopyY - 0.42, 0.13],
                [sgn * 0.80, canopyY - 0.04, 0.14 + canopyDepth * 0.82],
                [0.018, 0.018], matSteel, { embed: 0.016, parent: animGroup }
            );
        }

        // Asymmetric Vertical Cyber-Sign Blade on right pier (-X)
        const signX = -0.80;
        const signY = Math.min(L.wallH - 0.82, 1.88);
        const signZ = 0.38;
        const signFrame = markNamedPart(makeMesh('cyber_sign_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.74, 0.36, 0.012, 1, L.smooth)), matTrim));
        signFrame.position.set(signX, signY, signZ);
        animGroup.add(signFrame);

        for (const sy of [signY + 0.24, signY - 0.24]) {
            makeStrutBetween(`sign_mount_${sy > signY ? 'top' : 'bot'}`, [signX, sy, 0.13], [signX, sy, signZ - 0.14], [0.016, 0.016], matSteel, { embed: 0.015, parent: animGroup });
        }

        const neonEdgeTop = makeMesh('cyber_sign_neon_top', makeRoundedBox(0.078, 0.024, 0.37, 0.006, 1, 2.4), matNeon, false);
        neonEdgeTop.position.set(signX, signY + 0.375, signZ);
        const neonEdgeBot = makeMesh('cyber_sign_neon_bot', makeRoundedBox(0.078, 0.024, 0.37, 0.006, 1, 2.4), matNeon, false);
        neonEdgeBot.position.set(signX, signY - 0.375, signZ);
        animGroup.add(neonEdgeTop, neonEdgeBot);

        mountSurfaceDecal('cyber_sign_decal_outer', signFrame, decalSignMat, [0.30, 0.64], {
            face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
        mountSurfaceDecal('cyber_sign_decal_inner', signFrame, decalSignMat, [0.30, 0.64], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.deckTopY + 0.02, 0.15 + L.deckDepth * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(wallColliders, { name: 'col_balcony_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(deckColliders, { name: 'col_balcony_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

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