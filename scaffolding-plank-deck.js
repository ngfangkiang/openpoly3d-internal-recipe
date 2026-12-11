// Asset: scaffolding_plank_deck | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular industrial scaffolding plank deck with seamless end-to-end tiling,
// integrated end-frame climbing rungs, optional safety guardrail + toe-board decal, and clip-on work lamp.

export const meta = {
    id: 'scaffolding_plank_deck',
    name: 'Scaffolding Plank Deck',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'climbable_end_frame', 'stackable_platform'],
    sceneTags: ['scaffolding', 'construction', 'platform', 'plank', 'deck', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'site_steel', options: ['site_steel', 'hazard_yellow', 'weathered_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.0, max: 2.2, step: 0.2 },
        plankCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasSafetyRail: { type: 'boolean', group: 'structure', default: true },
        hasWorkLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Site Deck',
            values: { colorway: 'site_steel', accentColor: '', deckHeight: 1.6, plankCount: 4, hasSafetyRail: true, hasWorkLamp: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Stage',
            values: { colorway: 'site_steel', accentColor: '', deckHeight: 1.0, plankCount: 3, hasSafetyRail: false, hasWorkLamp: false, nightMode: false }
        },
        grand_max: {
            label: 'High Hazard Deck',
            values: { colorway: 'hazard_yellow', accentColor: '', deckHeight: 2.2, plankCount: 5, hasSafetyRail: true, hasWorkLamp: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Lit',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', deckHeight: 1.8, plankCount: 4, hasSafetyRail: true, hasWorkLamp: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wide Timber Stage',
            values: { colorway: 'weathered_timber', accentColor: '#00E5FF', deckHeight: 1.4, plankCount: 5, hasSafetyRail: false, hasWorkLamp: true, nightMode: false }
        }
    },
    relatedAssets: ['scaffolding_ladder_bay', 'scaffolding_corner_tower', 'construction_safety_barrier', 'industrial_tool_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['site_steel', 'hazard_yellow', 'weathered_timber'], 'site_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 1.0, 2.2, 1.6);
    const plankCount = clampInt(options.plankCount, 3, 5, 4);
    const hasSafetyRail = options.hasSafetyRail !== undefined ? Boolean(options.hasSafetyRail) : true;
    const hasWorkLamp = options.hasWorkLamp !== undefined ? Boolean(options.hasWorkLamp) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckHeight, plankCount, hasSafetyRail, hasWorkLamp, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        site_steel: {
            frame: '#9AA8B6',
            woodA: '#A47244',
            woodB: '#8E6037',
            iron: '#363D47',
            trim: '#E5A924',
            rubber: '#2E333B',
            lamp: '#FF9E2C'
        },
        hazard_yellow: {
            frame: '#DFA224',
            woodA: '#B07D4C',
            woodB: '#97693E',
            iron: '#323842',
            trim: '#464E59',
            rubber: '#2B3038',
            lamp: '#FF9E2C'
        },
        weathered_timber: {
            frame: '#525C68',
            woodA: '#7C5636',
            woodB: '#66452A',
            iron: '#C49244',
            trim: '#C95B34',
            rubber: '#2D3239',
            lamp: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.site_steel;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const plankW = 0.21;
    const plankGap = 0.014;
    const deckD = plankCount * plankW + (plankCount - 1) * plankGap;
    const railH = hasSafetyRail ? 1.04 : 0.0;
    const totalH = deckHeight + (hasSafetyRail ? railH : 0.14);

    const L = strictLayout({
        spanW: 2.0,
        deckY: deckHeight,
        deckD,
        plankW,
        plankGap,
        plankThick: 0.056,
        deckTopY: deckHeight + 0.028,
        postX: 0.89,
        postZ: deckD * 0.5 + 0.045,
        rPost: 0.030,
        rBrace: 0.017,
        rRung: 0.016,
        rCable: 0.011,
        basePlateW: 0.15,
        basePlateH: 0.026,
        ledgerLowY: 0.24,
        ledgerDeckY: deckHeight - 0.052,
        railH,
        toeBoardH: 0.16,
        totalH
    });

    const matFrame = makeMat('mat_scaff_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_scaff_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.88,
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matWoodA = makeMat('mat_scaff_wood_a', 'wood_natural', {
        color: pal.woodA,
        roughness: 0.74,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matWoodB = makeMat('mat_scaff_wood_b', 'wood_natural', {
        color: pal.woodB,
        roughness: 0.78,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_scaff_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.08,
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_scaff_rubber', 'primary_surface', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matLampCore = makeMat('mat_scaff_lamp_core', 'emissive_core', {
        color: lampHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const hazardDecalMat = makeCanvasDecal('mat_scaff_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E5A924';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#23272E';
        const stripeW = Math.round(w * 0.09);
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.7, 0);
            ctx.lineTo(sx + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
        const padX = Math.round(w * 0.18);
        const padY = Math.round(h * 0.18);
        ctx.fillStyle = '#23272E';
        ctx.fillRect(padX, padY, w - padX * 2, h - padY * 2);
        ctx.strokeStyle = '#F5C642';
        ctx.lineWidth = Math.max(2, Math.round(h * 0.04));
        ctx.strokeRect(padX + 4, padY + 4, w - padX * 2 - 8, h - padY * 2 - 8);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX LOAD 250KG', w * 0.5, h * 0.52, w - padX * 2 - 20);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.04, transparent: false });

    const bayBadgeMat = makeCanvasDecal('mat_scaff_bay_badge', (ctx, w, h) => {
        ctx.fillStyle = '#262B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A924';
        ctx.fillRect(0, 0, w, Math.round(h * 0.22));
        ctx.fillRect(0, Math.round(h * 0.78), w, Math.round(h * 0.22));
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY 02', w * 0.5, h * 0.52, w - 16);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.site_steel;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_scaff_frame) matByName.mat_scaff_frame.color.set(p.frame);
        if (matByName.mat_scaff_iron) matByName.mat_scaff_iron.color.set(p.iron);
        if (matByName.mat_scaff_wood_a) matByName.mat_scaff_wood_a.color.set(p.woodA);
        if (matByName.mat_scaff_wood_b) matByName.mat_scaff_wood_b.color.set(p.woodB);
        if (matByName.mat_scaff_trim) matByName.mat_scaff_trim.color.set(p.trim);
        if (matByName.mat_scaff_rubber) matByName.mat_scaff_rubber.color.set(p.rubber);
        if (matByName.mat_scaff_lamp_core) {
            matByName.mat_scaff_lamp_core.color.set(lHex);
            setDayEmissive(matByName.mat_scaff_lamp_core, lHex, 0.28);
            setNightEmissive(matByName.mat_scaff_lamp_core, lHex, 1.65);
        }
    });

    // 1. Baseplates, Leveling Screw Jacks & Vertical Tubular Standards
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateW, 0.008, 1, 2.5));
    const jackGeo = makeLatheProfile([
        [0, 0], [0.044, 0], [0.044, 0.018], [0.036, 0.024], [0.036, 0.070],
        [0.050, 0.076], [0.050, 0.098], [0.034, 0.104], [0.034, 0.145], [0, 0.145]
    ], 12);
    const wingGeo = makeRoundedBox(0.11, 0.016, 0.022, 0.005, 1, 2.4);

    const frontPostTopY = L.deckY + 0.10;
    const rearPostTopY = hasSafetyRail ? L.deckY + L.railH : L.deckY + 0.12;
    const makePostGeo = (h) => makeLatheProfile([
        [0, 0], [L.rPost, 0], [L.rPost, h - 0.025],
        [L.rPost * 1.18, h - 0.020], [L.rPost * 1.18, h - 0.006],
        [L.rPost * 0.72, h], [0, h]
    ], 12);
    const frontPostGeo = makePostGeo(frontPostTopY - 0.02);
    const rearPostGeo = makePostGeo(rearPostTopY - 0.02);

    const postCorners = [
        { tag: 'fl', sx: 1, sz: 1, geo: frontPostGeo },
        { tag: 'fr', sx: -1, sz: 1, geo: frontPostGeo },
        { tag: 'rl', sx: 1, sz: -1, geo: rearPostGeo },
        { tag: 'rr', sx: -1, sz: -1, geo: rearPostGeo }
    ];
    for (const c of postCorners) {
        const px = c.sx * L.postX;
        const pz = c.sz * L.postZ;
        const bp = makeMesh(`base_plate_${c.tag}`, basePlateGeo, matIron);
        bp.position.set(px, L.basePlateH * 0.5, pz);
        animGroup.add(bp);

        const jack = makeMesh(`screw_jack_${c.tag}`, jackGeo, matIron);
        jack.position.set(px, L.basePlateH - 0.004, pz);
        animGroup.add(jack);

        const wing = makeMesh(`jack_wing_${c.tag}`, wingGeo, matTrim);
        wing.position.set(px, L.basePlateH + 0.086, pz);
        wing.rotation.y = c.sx * 0.35;
        animGroup.add(wing);

        const post = markNamedPart(makeMesh(`upright_post_${c.tag}`, c.geo, matFrame));
        post.position.set(px, 0.02, pz);
        animGroup.add(post);
    }
    basePlateGeo.dispose();
    jackGeo.dispose();
    wingGeo.dispose();
    frontPostGeo.dispose();
    rearPostGeo.dispose();

    // 2. Longitudinal 2.000m Ledgers (flatAxes: ['x'] for seamless 2m tiling) & End Transoms
    const ledgerGeo = makeRoundedBox(L.spanW, 0.048, 0.044, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const deckLedgerGeo = makeRoundedBox(L.spanW, 0.062, 0.048, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    for (const [zTag, sz] of [['front', 1], ['rear', -1]]) {
        const lz = sz * L.postZ;
        const lowLedger = markNamedPart(makeMesh(`ledger_low_${zTag}`, ledgerGeo, matFrame));
        lowLedger.position.set(0, L.ledgerLowY, lz);
        animGroup.add(lowLedger);

        const topLedger = markNamedPart(makeMesh(`ledger_deck_${zTag}`, deckLedgerGeo, matFrame));
        topLedger.position.set(0, L.ledgerDeckY, lz);
        animGroup.add(topLedger);
    }
    ledgerGeo.dispose();
    deckLedgerGeo.dispose();

    // Front bay identification badge on front deck ledger
    const frontDeckLedgerRef = animGroup.getObjectByName('ledger_deck_front');
    if (frontDeckLedgerRef) {
        mountSurfaceDecal('scaff_bay_badge', frontDeckLedgerRef, bayBadgeMat, [0.22, 0.052], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0.46, 0]
        });
    }

    // End transoms (offset vertically by 0.014m from ledgers to prevent any coplanar overlap)
    const transomSpan = L.postZ * 2;
    const transomGeo = makeRoundedBox(0.044, 0.044, transomSpan, 0.011, 2, 2.5);
    const deckTransomGeo = makeRoundedBox(0.052, 0.054, transomSpan, 0.012, 2, 2.5);
    for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
        const tx = sx * L.postX;
        const lowT = makeMesh(`transom_low_${xTag}`, transomGeo, matFrame);
        lowT.position.set(tx, L.ledgerLowY + 0.052, 0);
        animGroup.add(lowT);

        const topT = markNamedPart(makeMesh(`transom_deck_${xTag}`, deckTransomGeo, matIron));
        topT.position.set(tx, L.ledgerDeckY + 0.010, 0);
        animGroup.add(topT);
    }
    transomGeo.dispose();
    deckTransomGeo.dispose();

    // Mid-span under-deck cross bearers so long planks feel structurally supported
    const midBearerGeo = makeRoundedBox(0.046, 0.048, transomSpan - 0.02, 0.010, 1, 2.5);
    for (const [mi, mx] of [[1, -0.32], [2, 0.32]]) {
        const bearer = makeMesh(`deck_mid_bearer_${mi}`, midBearerGeo, matIron);
        bearer.position.set(mx, L.ledgerDeckY + 0.008, 0);
        animGroup.add(bearer);
    }
    midBearerGeo.dispose();

    // 3. Coupler Clamps at Upright-Ledger Nodes
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.086, 0.092, 0.012, 1, 2.6));
    const clampHeights = [L.ledgerLowY, L.ledgerDeckY];
    for (const c of postCorners) {
        for (let ci = 0; ci < clampHeights.length; ci++) {
            const cl = makeMesh(`coupler_${c.tag}_${ci + 1}`, clampGeo, matIron);
            cl.position.set(c.sx * L.postX, clampHeights[ci], c.sz * L.postZ);
            animGroup.add(cl);
        }
    }
    clampGeo.dispose();

    // 4. Rear Diagonal X-Bracing (offset in Z so crossing tubes clear cleanly)
    const braceBotY = L.ledgerLowY + 0.04;
    const braceTopY = L.ledgerDeckY - 0.04;
    animGroup.add(
        makeStrutBetween('rear_xbrace_a', [-L.postX, braceBotY, -L.postZ - 0.022], [L.postX, braceTopY, -L.postZ - 0.022], L.rBrace, matTrim, { embed: 0.024, radialSeg: 8 }),
        makeStrutBetween('rear_xbrace_b', [L.postX, braceBotY, -L.postZ + 0.022], [-L.postX, braceTopY, -L.postZ + 0.022], L.rBrace, matTrim, { embed: 0.024, radialSeg: 8 })
    );

    // 5. Integrated Right-End Climbing Ladder Rungs (Asymmetric Industrial Utility)
    const rungCount = Math.max(3, Math.round((L.ledgerDeckY - L.ledgerLowY) / 0.34));
    for (let ri = 0; ri < rungCount; ri++) {
        const t = (ri + 1) / (rungCount + 1);
        const ry = L.ledgerLowY + 0.05 + t * (L.ledgerDeckY - L.ledgerLowY - 0.08);
        animGroup.add(
            makeStrutBetween(`end_ladder_rung_${ri + 1}`, [-L.postX, ry, -L.postZ], [-L.postX, ry, L.postZ], L.rRung, matTrim, { embed: 0.025, radialSeg: 8 })
        );
    }

    // 6. Walkable Timber Plank Deck (Exact 2.000m Span with flatAxes: ['x'] + Anti-Split End Bands)
    const plankGeo = makeRoundedBox(L.spanW, L.plankThick, L.plankW, 0.010, { segments: 2, smoothness: 2.4, flatAxes: ['x'] });
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, L.plankThick + 0.008, L.plankW + 0.006, 0.006, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.014, 6);

    const firstPlankZ = -L.deckD * 0.5 + L.plankW * 0.5;
    for (let i = 0; i < plankCount; i++) {
        const pz = firstPlankZ + i * (L.plankW + L.plankGap);
        const yJitter = (rand() - 0.5) * 0.005;
        const pMat = i % 2 === 0 ? matWoodA : matWoodB;
        const plank = markNamedPart(makeMesh(`deck_plank_${i + 1}`, plankGeo, pMat));
        plank.position.set(0, L.deckY + yJitter, pz);
        animGroup.add(plank);

        for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
            const band = makeMesh(`plank_band_${i + 1}_${bTag}`, bandGeo, matIron);
            band.position.set(sx * 0.915, L.deckY + yJitter, pz);
            animGroup.add(band);

            const bolt = makeMesh(`plank_bolt_${i + 1}_${bTag}`, boltGeo, matFrame);
            bolt.position.set(sx * 0.915, L.deckY + yJitter + L.plankThick * 0.5 + 0.005, pz);
            animGroup.add(bolt);
        }
    }
    plankGeo.dispose();
    bandGeo.dispose();
    boltGeo.dispose();

    // 7. Optional Rear Safety Guardrail, Mid-Rail & Hazard Toe-Board
    if (hasSafetyRail) {
        const railGeo = makeRoundedBox(L.spanW, 0.044, 0.044, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
        const topRailY = L.deckY + L.railH - 0.045;
        const midRailY = L.deckY + L.railH * 0.52;

        const topRail = markNamedPart(makeMesh('guardrail_top', railGeo, matTrim));
        topRail.position.set(0, topRailY, -L.postZ);
        const midRail = markNamedPart(makeMesh('guardrail_mid', railGeo, matFrame));
        midRail.position.set(0, midRailY, -L.postZ);
        animGroup.add(topRail, midRail);
        railGeo.dispose();

        const railClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.082, 0.086, 0.010, 1, 2.5));
        for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
            const cTop = makeMesh(`rail_clamp_top_${xTag}`, railClampGeo, matIron);
            cTop.position.set(sx * L.postX, topRailY, -L.postZ);
            const cMid = makeMesh(`rail_clamp_mid_${xTag}`, railClampGeo, matIron);
            cMid.position.set(sx * L.postX, midRailY, -L.postZ);
            animGroup.add(cTop, cMid);
        }
        railClampGeo.dispose();

        const toeGeo = makeRoundedBox(L.spanW, L.toeBoardH, 0.036, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
        const toeBoard = markNamedPart(makeMesh('safety_toe_board', toeGeo, matTrim));
        toeBoard.position.set(0, L.deckTopY + L.toeBoardH * 0.5 - 0.006, -L.postZ + 0.034);
        animGroup.add(toeBoard);
        toeGeo.dispose();

        mountSurfaceDecal('hazard_load_sign', toeBoard, hazardDecalMat, [0.92, 0.128], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // 8. Optional Asymmetric Clip-On Industrial Work Lamp + Coiled Power Cable
    if (hasWorkLamp) {
        const lampY = hasSafetyRail ? L.deckY + L.railH - 0.16 : L.deckY + 0.05;
        const lampX = L.postX - 0.08;
        const lampZ = -L.postZ + 0.12;

        const lampClamp = makeMesh('work_lamp_clamp', makeRoundedBox(0.086, 0.088, 0.092, 0.012, 1, 2.5), matIron);
        lampClamp.position.set(L.postX, lampY, -L.postZ);
        animGroup.add(lampClamp);

        animGroup.add(
            makeStrutBetween('work_lamp_arm', [L.postX, lampY, -L.postZ], [lampX, lampY + 0.09, lampZ], 0.016, matIron, { embed: 0.02, radialSeg: 8 })
        );

        const lampBody = markNamedPart(makeMesh('work_lamp_housing', makeRecessedPanel(0.20, 0.14, 0.082, 0.024, 0.026, 0.010, { upAxis: '+z' }), matTrim));
        lampBody.position.set(lampX, lampY + 0.13, lampZ);
        lampBody.rotation.set(0.24, -0.28, 0);
        animGroup.add(lampBody);

        const lampEmitter = markNamedPart(makeMesh('beacon_core', makeRoundedBox(0.142, 0.086, 0.022, 0.006, 1, 2.4), matLampCore, false));
        lampEmitter.position.set(lampX, lampY + 0.13, lampZ);
        lampEmitter.rotation.set(0.24, -0.28, 0);
        lampEmitter.translateZ(0.020);
        animGroup.add(lampEmitter);

        const cablePts = [];
        const cableTopY = lampY - 0.03;
        const cableBotY = L.ledgerLowY + 0.06;
        const segs = 14;
        for (let k = 0; k <= segs; k++) {
            const u = k / segs;
            const ang = u * Math.PI * 5.0;
            const rCoil = L.rPost + 0.014;
            cablePts.push([
                L.postX + Math.cos(ang) * rCoil,
                cableTopY - u * (cableTopY - cableBotY),
                -L.postZ + Math.sin(ang) * rCoil
            ]);
        }
        const cableGeo = makeTaperedTube(cablePts, L.rCable, 28, 6);
        const cableMesh = makeMesh('work_lamp_cable', cableGeo, matRubber);
        animGroup.add(cableMesh);
        cableGeo.dispose();
    }

    // 9. Modular Snap Sockets & Deck Prop Socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'tool', 'pickup'] });

    // 10. Analytical Physics Colliders (Walkable Deck + End Frames + Optional Rear Rail)
    addCollider({
        name: 'col_deck_slab',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY, 0],
        halfExtents: [1.0, L.plankThick * 0.5 + 0.01, L.deckD * 0.5 + 0.02],
        layer: 'architecture'
    });
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        addCollider({
            name: `col_end_frame_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sx * L.postX, L.deckY * 0.5, 0],
            halfExtents: [0.08, L.deckY * 0.5, L.postZ + 0.06],
            layer: 'architecture'
        });
    }
    if (hasSafetyRail) {
        addCollider({
            name: 'col_rear_guardrail',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.deckY + L.railH * 0.5, -L.postZ],
            halfExtents: [1.0, L.railH * 0.5, 0.06],
            layer: 'architecture'
        });
    }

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