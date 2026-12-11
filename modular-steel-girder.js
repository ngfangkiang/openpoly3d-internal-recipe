// Asset: modular_steel_girder | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked span, static_diorama)
// Features: Rolled I-beam flanges, selectable truss/stiffener web, catwalk deck, conduit & hazard beacon

export const meta = {
    id: 'modular_steel_girder',
    name: 'Modular Steel Girder',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'load_bearing_span', 'tiling_girder', 'stackable_top'],
    sceneTags: ['industrial', 'steel', 'girder', 'modular', 'warehouse', 'truss', 'beam'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oxide_red', options: ['iron_oxide_red', 'safety_yellow', 'galvanized_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        girderHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.48, max: 0.96, step: 0.12 },
        bracingStyle: { type: 'select', group: 'structure', default: 'warren_truss', options: ['warren_truss', 'web_stiffened', 'x_braced'] },
        hasCatwalkDeck: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oxide Warren Girder', values: { colorway: 'iron_oxide_red', accentColor: '', girderHeight: 0.72, bracingStyle: 'warren_truss', hasCatwalkDeck: true, nightMode: false } },
        compact_min: { label: 'Low Galvanized Beam', values: { colorway: 'galvanized_steel', accentColor: '', girderHeight: 0.48, bracingStyle: 'web_stiffened', hasCatwalkDeck: false, nightMode: false } },
        grand_max: { label: 'Heavy Safety X-Girder', values: { colorway: 'safety_yellow', accentColor: '', girderHeight: 0.96, bracingStyle: 'x_braced', hasCatwalkDeck: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Girder', values: { colorway: 'iron_oxide_red', accentColor: '#FF9E2C', girderHeight: 0.72, bracingStyle: 'x_braced', hasCatwalkDeck: true, nightMode: true } },
        alt_silhouette: { label: 'Open Safety Truss', values: { colorway: 'safety_yellow', accentColor: '#00E5FF', girderHeight: 0.84, bracingStyle: 'warren_truss', hasCatwalkDeck: false, nightMode: false } }
    },
    relatedAssets: ['modular_steel_column', 'warehouse_pallet_rack', 'industrial_catwalk_stairs', 'overhead_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oxide_red', 'safety_yellow', 'galvanized_steel'], 'iron_oxide_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const girderHeight = clamp(options.girderHeight, 0.48, 0.96, 0.72);
    const bracingStyle = pick(options.bracingStyle, ['warren_truss', 'web_stiffened', 'x_braced'], 'warren_truss');
    const hasCatwalkDeck = options.hasCatwalkDeck !== undefined ? Boolean(options.hasCatwalkDeck) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, girderHeight, bracingStyle, hasCatwalkDeck, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iron_oxide_red: { paint: '#9E3E32', dark: '#39404A', steel: '#B4C0CC', pad: '#2C3138', hazard: '#E5A924', glow: '#FF9E2C' },
        safety_yellow: { paint: '#D99B26', dark: '#323842', steel: '#BCC7D2', pad: '#282C33', hazard: '#2C3138', glow: '#FF9E2C' },
        galvanized_steel: { paint: '#7E8A98', dark: '#464F5B', steel: '#C5D0DA', pad: '#2F353D', hazard: '#D99B26', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oxide_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const flangeT = 0.082;
    const deckH = hasCatwalkDeck ? 0.044 : 0.0;
    const totalH = girderHeight + deckH + (hasCatwalkDeck ? 0.14 : 0.0);

    const L = strictLayout({
        spanW: 2.0,
        girderH: girderHeight,
        flangeT,
        flangeD: 0.42,
        webT: 0.088,
        webH: girderHeight - flangeT * 2,
        stiffD: 0.14,
        deckH,
        toeH: 0.11,
        totalH,
        stackTopY: girderHeight + (hasCatwalkDeck ? deckH + 0.024 : 0.0),
        rBolt: 0.017,
        rConduit: 0.018
    });

    const matPaint = makeMat('mat_girder_paint', 'primary_surface', {
        color: pal.paint,
        roughness: 0.56,
        metalness: 0.32,
        hdrMetalness: 0.62,
        microTexture: true,
        microKind: roleProfile.primaryMicroKind || 'panel_lines',
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matDark = makeMat('mat_girder_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.68,
        metalness: 0.24,
        hdrMetalness: 0.48,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matSteel = makeMat('mat_girder_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_girder_pad', 'stone_mineral', {
        color: pal.pad,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: [0, L.totalH]
    });
    const matGlass = makeMat('mat_girder_lens', 'glass_clear', {
        color: '#CFE9F7',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.46,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_girder_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_girder_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#E5A924';
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 6);
            ctx.lineTo(sx + 18, 6);
            ctx.lineTo(sx + 6, 30);
            ctx.lineTo(sx - 12, 30);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#232830';
        ctx.fillRect(6, 30, w - 12, h - 36);
        ctx.strokeStyle = '#E5A924';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('G-200 // 12T', w * 0.5, h * 0.56, w - 34);
        ctx.fillStyle = '#E5A924';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('STRUCTURAL SPAN', w * 0.5, h * 0.80, w - 34);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oxide_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_girder_paint) matByName.mat_girder_paint.color.set(p.paint);
        if (matByName.mat_girder_dark) matByName.mat_girder_dark.color.set(p.dark);
        if (matByName.mat_girder_steel) matByName.mat_girder_steel.color.set(p.steel);
        if (matByName.mat_girder_pad) matByName.mat_girder_pad.color.set(p.pad);
        if (matByName.mat_girder_beacon) {
            matByName.mat_girder_beacon.color.set(g);
            setDayEmissive(matByName.mat_girder_beacon, g, 0.28);
            setNightEmissive(matByName.mat_girder_beacon, g, 1.6);
        }
    });

    // Primary I-beam flanges & central web (exact 2.000m width, flat X mating ends)
    const flangeGeo = makeRoundedBox(L.spanW, L.flangeT, L.flangeD, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const botFlange = markNamedPart(makeMesh('girder_bottom_flange', flangeGeo, matPaint));
    botFlange.position.set(0, L.flangeT * 0.5, 0);
    animGroup.add(botFlange);

    const topFlange = markNamedPart(makeMesh('girder_top_flange', flangeGeo, matPaint));
    topFlange.position.set(0, L.girderH - L.flangeT * 0.5, 0);
    animGroup.add(topFlange);
    flangeGeo.dispose();

    const webGeo = makeRoundedBox(L.spanW, L.webH + 0.018, L.webT, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const centerWeb = markNamedPart(makeMesh('girder_center_web', webGeo, matPaint));
    centerWeb.position.set(0, L.girderH * 0.5, 0);
    animGroup.add(centerWeb);
    webGeo.dispose();

    // Rolled weld fillets along web-to-flange junctions (inset within |x| <= 0.994)
    const filletGeo = makeRoundedBox(1.988, 0.028, 0.032, 0.006, 1, 2.5);
    for (const [fy, yTag] of [[L.flangeT + 0.006, 'bot'], [L.girderH - L.flangeT - 0.006, 'top']]) {
        for (const [fz, zTag] of [[L.webT * 0.5 + 0.008, 'f'], [-L.webT * 0.5 - 0.008, 'b']]) {
            const fillet = makeMesh(`girder_fillet_${yTag}_${zTag}`, filletGeo, matDark);
            fillet.position.set(0, fy, fz);
            animGroup.add(fillet);
        }
    }
    filletGeo.dispose();

    // End vertical stiffener ribs & bolted splice plates (strictly inset inside |x| <= 0.992)
    const endStiffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.webH + 0.014, L.stiffD, 0.008, 1, 2.6));
    const splicePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, Math.min(L.webH - 0.04, 0.34), 0.024, 0.006, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgnX of [-1, 1]) {
        const xTag = sgnX > 0 ? 'l' : 'r';
        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            const stiff = markNamedPart(makeMesh(`girder_end_stiff_${xTag}_${zTag}`, endStiffGeo, matDark));
            stiff.position.set(sgnX * 0.935, L.girderH * 0.5, sgnZ * (L.webT * 0.5 + L.stiffD * 0.5 - 0.008));
            animGroup.add(stiff);

            const splice = markNamedPart(makeMesh(`girder_splice_plate_${xTag}_${zTag}`, splicePlateGeo, matSteel));
            splice.position.set(sgnX * 0.80, L.girderH * 0.5, sgnZ * (L.webT * 0.5 + 0.010));
            animGroup.add(splice);

            const boltSpanY = Math.min(L.webH * 0.28, 0.11);
            for (const [bi, by] of [[1, L.girderH * 0.5 + boltSpanY], [2, L.girderH * 0.5 - boltSpanY]]) {
                const bolt = makeMesh(`girder_splice_bolt_${xTag}_${zTag}_${bi}`, boltGeo, matDark);
                bolt.position.set(sgnX * 0.80, by, sgnZ * (L.webT * 0.5 + 0.022));
                animGroup.add(bolt);
            }
        }
    }
    endStiffGeo.dispose();
    splicePlateGeo.dispose();

    // Center octagonal gusset plates (front & back) hosting stencil decals
    const gussetW = 0.34;
    const gussetH = Math.min(L.webH - 0.02, 0.24);
    const gussetPts = [
        [-gussetW * 0.5, -gussetH * 0.34],
        [-gussetW * 0.38, -gussetH * 0.5],
        [gussetW * 0.38, -gussetH * 0.5],
        [gussetW * 0.5, -gussetH * 0.34],
        [gussetW * 0.5, gussetH * 0.34],
        [gussetW * 0.38, gussetH * 0.5],
        [-gussetW * 0.38, gussetH * 0.5],
        [-gussetW * 0.5, gussetH * 0.34]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.032, 0.006, { axis: 'z', cornerRadius: 0.008 }));
    const gussetF = markNamedPart(makeMesh('girder_center_gusset_f', gussetGeo, matDark));
    gussetF.position.set(0, L.girderH * 0.5, L.webT * 0.5 + 0.012);
    animGroup.add(gussetF);

    const gussetB = markNamedPart(makeMesh('girder_center_gusset_b', gussetGeo, matDark));
    gussetB.position.set(0, L.girderH * 0.5, -(L.webT * 0.5 + 0.012));
    animGroup.add(gussetB);
    gussetGeo.dispose();

    const decalW = gussetW * 0.78;
    const decalH = gussetH * 0.72;
    mountSurfaceDecal('girder_stencil_f', gussetF, matStencil, [decalW, decalH], { face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('girder_stencil_b', gussetB, matStencil, [decalW, decalH], { face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Structural Bracing Variants (structure knob)
    const yBotBrace = L.flangeT + 0.012;
    const yTopBrace = L.girderH - L.flangeT - 0.012;
    const zBraceOuter = L.webT * 0.5 + 0.056;

    if (bracingStyle === 'warren_truss') {
        const nodesX = [-0.88, -0.44, 0.0, 0.44, 0.88];
        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            const zb = sgnZ * zBraceOuter;
            for (let i = 0; i < 4; i++) {
                const pA = [nodesX[i], i % 2 === 0 ? yBotBrace : yTopBrace, zb];
                const pB = [nodesX[i + 1], i % 2 === 0 ? yTopBrace : yBotBrace, zb];
                const strut = makeStrutBetween(`girder_warren_strut_${zTag}_${i + 1}`, pA, pB, [0.024, 0.024], matDark, { embed: 0.018, radialSeg: 8 });
                animGroup.add(strut);
            }
        }
        const nodeCapGeo = makeRoundedBox(0.082, 0.044, L.flangeD - 0.06, 0.008, 1, 2.5);
        for (const [ni, nx] of [[1, -0.44], [2, 0.44]]) {
            const cap = makeMesh(`girder_truss_node_${ni}`, nodeCapGeo, matSteel);
            cap.position.set(nx, yTopBrace - 0.008, 0);
            animGroup.add(cap);
        }
        nodeCapGeo.dispose();
    } else if (bracingStyle === 'x_braced') {
        const bays = [[-0.86, -0.14], [0.14, 0.86]];
        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            const z1 = sgnZ * (L.webT * 0.5 + 0.044);
            const z2 = sgnZ * (L.webT * 0.5 + 0.072);
            for (let bi = 0; bi < bays.length; bi++) {
                const [x0, x1] = bays[bi];
                const s1 = makeStrutBetween(`girder_xbrace_a_${zTag}_${bi + 1}`, [x0, yBotBrace, z1], [x1, yTopBrace, z1], [0.022, 0.022], matDark, { embed: 0.018, radialSeg: 8 });
                const s2 = makeStrutBetween(`girder_xbrace_b_${zTag}_${bi + 1}`, [x0, yTopBrace, z2], [x1, yBotBrace, z2], [0.022, 0.022], matSteel, { embed: 0.018, radialSeg: 8 });
                animGroup.add(s1, s2);
            }
        }
        const xCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.09, 0.056, 0.010, 1, 2.6));
        for (const sgnX of [-1, 1]) {
            for (const sgnZ of [-1, 1]) {
                const xTag = sgnX > 0 ? 'l' : 'r';
                const zTag = sgnZ > 0 ? 'f' : 'b';
                const collar = makeMesh(`girder_xcollar_${xTag}_${zTag}`, xCollarGeo, matDark);
                collar.position.set(sgnX * 0.50, L.girderH * 0.5, sgnZ * (L.webT * 0.5 + 0.058));
                animGroup.add(collar);
            }
        }
        xCollarGeo.dispose();
    } else {
        const midStiffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, L.webH + 0.014, L.stiffD - 0.012, 0.008, 1, 2.6));
        const rRing = Math.min(L.webH * 0.28, 0.092);
        const ringGeo = new THREE.TorusGeometry(rRing, 0.016, 8, 16);
        for (const sgnX of [-1, 1]) {
            const xTag = sgnX > 0 ? 'l' : 'r';
            for (const sgnZ of [-1, 1]) {
                const zTag = sgnZ > 0 ? 'f' : 'b';
                const midStiff = makeMesh(`girder_mid_stiff_${xTag}_${zTag}`, midStiffGeo, matDark);
                midStiff.position.set(sgnX * 0.46, L.girderH * 0.5, sgnZ * (L.webT * 0.5 + (L.stiffD - 0.012) * 0.5 - 0.008));
                animGroup.add(midStiff);

                for (const [ri, rx] of [[1, sgnX * 0.65], [2, sgnX * 0.27]]) {
                    const ring = makeMesh(`girder_web_ring_${xTag}_${zTag}_${ri}`, ringGeo, matSteel);
                    ring.position.set(rx, L.girderH * 0.5, sgnZ * (L.webT * 0.5 + 0.008));
                    animGroup.add(ring);
                }
            }
        }
        midStiffGeo.dispose();
        ringGeo.dispose();
    }

    // Back-side service conduit & clamp brackets (asymmetric back_34 richness)
    const conduitY = L.flangeT + 0.054;
    const conduitZ = -(L.flangeD * 0.5 - 0.048);
    const conduitGeo = makeTaperedTube([[-0.96, conduitY, conduitZ], [0, conduitY, conduitZ], [0.96, conduitY, conduitZ]], L.rConduit, 10, 8, { capEnds: true });
    const conduit = markNamedPart(makeMesh('girder_service_conduit', conduitGeo, matSteel));
    animGroup.add(conduit);
    conduitGeo.dispose();

    const clampBandGeo = makeRoundedBox(0.036, 0.054, 0.056, 0.006, 1, 2.5);
    for (const [ci, cx] of [[1, -0.62], [2, 0.0], [3, 0.62]]) {
        const band = makeMesh(`girder_conduit_clamp_${ci}`, clampBandGeo, matDark);
        band.position.set(cx, conduitY - 0.008, conduitZ);
        animGroup.add(band);
    }
    clampBandGeo.dispose();

    // Vibration-damping neoprene bearing blocks along lower flange shoulder
    const padGeo = makeRoundedBox(0.24, 0.034, 0.072, 0.008, 1, 2.4);
    for (const [pi, px] of [[1, -0.68], [2, 0.68]]) {
        for (const [pz, zTag] of [[L.flangeD * 0.5 - 0.048, 'f'], [-(L.flangeD * 0.5 - 0.048), 'b']]) {
            const pad = makeMesh(`girder_bearing_pad_${pi}_${zTag}`, padGeo, matRubber);
            pad.position.set(px, L.flangeT + 0.012, pz);
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    // Hoist lifting lugs on front top flange edge
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.045, 0], [0.045, 0], [0.028, 0.068], [-0.028, 0.068]], 0.024, 0.005, { axis: 'z', cornerRadius: 0.008 }));
    for (const [li, lx] of [[1, -0.58], [2, 0.58]]) {
        const lug = makeMesh(`girder_hoist_lug_${li}`, lugGeo, matSteel);
        lug.position.set(lx, L.girderH - L.flangeT - 0.048, L.flangeD * 0.5 - 0.038);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Optional top service catwalk deck, grated walkway channel, toe-boards & night beacon
    if (hasCatwalkDeck) {
        const deckBaseGeo = makeRoundedBox(L.spanW, L.deckH, L.flangeD + 0.07, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
        const deckBase = markNamedPart(makeMesh('catwalk_deck_base', deckBaseGeo, matDark));
        deckBase.position.set(0, L.girderH + L.deckH * 0.5 - 0.004, 0);
        animGroup.add(deckBase);
        deckBaseGeo.dispose();

        const grateGeo = makeRecessedPanel(1.86, 0.032, L.flangeD - 0.04, 0.044, 0.014, 0.005, { upAxis: '+y' });
        const grateTray = markNamedPart(makeMesh('catwalk_grate_tray', grateGeo, matSteel));
        grateTray.position.set(0, L.girderH + L.deckH + 0.008, 0);
        animGroup.add(grateTray);
        grateGeo.dispose();

        const toeGeo = makeRoundedBox(1.96, L.toeH, 0.026, 0.006, 1, 2.5);
        for (const [sgnZ, zTag] of [[1, 'f'], [-1, 'b']]) {
            const toe = markNamedPart(makeMesh(`catwalk_toe_board_${zTag}`, toeGeo, matPaint));
            toe.position.set(0, L.girderH + L.deckH + L.toeH * 0.5 - 0.010, sgnZ * (L.flangeD * 0.5 + 0.022));
            animGroup.add(toe);
        }
        toeGeo.dispose();

        const deckClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.096, 0.058, 0.008, 1, 2.5));
        for (const sgnX of [-1, 1]) {
            const xTag = sgnX > 0 ? 'l' : 'r';
            for (const sgnZ of [-1, 1]) {
                const zTag = sgnZ > 0 ? 'f' : 'b';
                const dClamp = makeMesh(`catwalk_flange_clamp_${xTag}_${zTag}`, deckClampGeo, matSteel);
                dClamp.position.set(sgnX * 0.72, L.girderH - 0.016, sgnZ * (L.flangeD * 0.5 + 0.012));
                animGroup.add(dClamp);
            }
        }
        deckClampGeo.dispose();

        // Asymmetric safety beacon mounted on front-left toe-board
        const beaconX = 0.76;
        const beaconY = L.girderH + L.deckH + L.toeH - 0.012;
        const beaconZ = L.flangeD * 0.5 + 0.024;
        const beaconBase = markNamedPart(makeMesh('girder_beacon_housing', makeRoundedBox(0.072, 0.036, 0.072, 0.008, 1, 2.6), matDark));
        beaconBase.position.set(beaconX, beaconY + 0.014, beaconZ);
        animGroup.add(beaconBase);

        const coreGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.044, 10);
        const beaconCore = markNamedPart(makeMesh('girder_beacon_core', coreGeo, matBeacon, false));
        beaconCore.position.set(beaconX, beaconY + 0.052, beaconZ);
        animGroup.add(beaconCore);
        coreGeo.dispose();

        const lensGeo = new THREE.CylinderGeometry(0.028, 0.030, 0.058, 12);
        const beaconLens = makeMesh('girder_beacon_lens', lensGeo, matGlass, false);
        beaconLens.position.set(beaconX, beaconY + 0.058, beaconZ);
        animGroup.add(beaconLens);
        lensGeo.dispose();
    }

    boltGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_girder_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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