// Asset: modular_warehouse_ramp | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: static_diorama
// Industrial loading dock ramp with anti-slip tread ribs, safety curbs, under-frame truss, guardrails & dock guide lights.

export const meta = {
    id: 'modular_warehouse_ramp',
    name: 'Modular Warehouse Ramp',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'warehouse_ramp', 'loading_dock'],
    sceneTags: ['warehouse', 'logistics', 'ramp', 'loading_dock', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'galvanized_steel', 'heavy_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.48, max: 0.96, step: 0.12 },
        treadRibCount: { type: 'integer', group: 'structure', default: 8, min: 5, max: 11, step: 1 },
        hasSafetyRails: { type: 'boolean', group: 'structure', default: true },
        hasGuideLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Standard Safety Dock Ramp', values: { colorway: 'safety_yellow', accentColor: '', rampHeight: 0.72, treadRibCount: 8, hasSafetyRails: true, hasGuideLights: true, nightMode: false } },
        compact_min: { label: 'Low Bare Utility Ramp', values: { colorway: 'galvanized_steel', accentColor: '', rampHeight: 0.48, treadRibCount: 5, hasSafetyRails: false, hasGuideLights: false, nightMode: false } },
        grand_max: { label: 'High Heavy-Duty Dock Ramp', values: { colorway: 'heavy_hazard', accentColor: '', rampHeight: 0.96, treadRibCount: 11, hasSafetyRails: true, hasGuideLights: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Lit Ramp', values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', rampHeight: 0.84, treadRibCount: 9, hasSafetyRails: true, hasGuideLights: true, nightMode: true } },
        alt_silhouette: { label: 'Open Galvanized Approach', values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', rampHeight: 0.60, treadRibCount: 7, hasSafetyRails: false, hasGuideLights: true, nightMode: false } }
    },
    relatedAssets: ['modular_pallet_rack', 'warehouse_loading_bay_door', 'industrial_forklift_pallet', 'warehouse_safety_bollard_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'galvanized_steel', 'heavy_hazard'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 0.48, 0.96, 0.72);
    const treadRibCount = clampInt(options.treadRibCount, 5, 11, 8);
    const hasSafetyRails = options.hasSafetyRails !== undefined ? Boolean(options.hasSafetyRails) : true;
    const hasGuideLights = options.hasGuideLights !== undefined ? Boolean(options.hasGuideLights) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, treadRibCount, hasSafetyRails, hasGuideLights, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_yellow: { deck: '#474F59', frame: '#343B44', safety: '#E6A817', hardware: '#B4C0CC', rubber: '#282C32', glow: '#FF9E2C' },
        galvanized_steel: { deck: '#6D7782', frame: '#4C545E', safety: '#D48C2A', hardware: '#C4CFD9', rubber: '#2B3036', glow: '#00E5FF' },
        heavy_hazard: { deck: '#3B414A', frame: '#2B3038', safety: '#D95B26', hardware: '#A5B1BD', rubber: '#22262B', glow: '#FF7A1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const apronD = 0.50;
    const toeD = 0.16;
    const slopeTopZ = -1.0 + apronD;
    const slopeBotZ = 1.0 - toeD;
    const slopeBotY = 0.048;
    const slopeRun = slopeBotZ - slopeTopZ;
    const slopeRise = rampHeight - slopeBotY;
    const slopeLen = Math.hypot(slopeRun, slopeRise);
    const slopeAngle = Math.atan2(slopeRise, slopeRun);
    const cosA = Math.cos(slopeAngle);
    const sinA = Math.sin(slopeAngle);

    const L = strictLayout({
        rampW: 2.0,
        rampD: 2.0,
        rampH: rampHeight,
        apronD,
        toeD,
        deckThick: 0.08,
        baseH: 0.048,
        slopeTopZ,
        slopeBotZ,
        slopeBotY,
        slopeRun,
        slopeRise,
        slopeLen,
        slopeAngle,
        curbW: 0.105,
        curbH: 0.13,
        curbX: 0.935,
        railH: 0.90,
        rRailTube: 0.022,
        rPostTube: 0.026,
        aoTopY: rampHeight + (hasSafetyRails ? 0.92 : 0.18)
    });

    const weatherMode = roleProfile.weatheringPreset || 'subtle';
    const smoothVal = roleProfile.smoothness || 2.5;

    const matDeck = makeMat('mat_ramp_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.78, metalness: 0.28, hdrMetalness: 0.54,
        microTexture: true, microKind: 'panel_lines', weathering: weatherMode, aoYRange: [0, L.aoTopY]
    });
    const matFrame = makeMat('mat_ramp_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'metal', weathering: weatherMode, aoYRange: [0, L.aoTopY]
    });
    const matSafety = makeMat('mat_ramp_safety', 'secondary_trim', {
        color: pal.safety, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.24,
        clearcoat: 0.16, clearcoatRoughness: 0.35, weathering: weatherMode, aoYRange: [0, L.aoTopY]
    });
    const matHardware = makeMat('mat_ramp_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matRubber = makeMat('mat_ramp_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ramp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalApron = makeCanvasDecal('decal_ramp_apron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6A817';
        ctx.fillRect(16, 12, w - 32, 46);
        ctx.fillStyle = '#1E2228';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 12);
            ctx.lineTo(sx + 22, 12);
            ctx.lineTo(sx + 6, 58);
            ctx.lineTo(sx - 16, 58);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(230, 168, 23, 0.92)';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DOCK RAMP · MAX 5T', w * 0.5, h * 0.56, w - 48);
        ctx.strokeStyle = 'rgba(230, 168, 23, 0.85)';
        ctx.lineWidth = 10;
        for (const cx of [w * 0.16, w * 0.84]) {
            ctx.beginPath();
            ctx.moveTo(cx - 26, h * 0.82);
            ctx.lineTo(cx, h * 0.68);
            ctx.lineTo(cx + 26, h * 0.82);
            ctx.stroke();
        }
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.05 });

    const decalCurbStripe = makeCanvasDecal('decal_ramp_curb_stripe', (ctx, w, h) => {
        ctx.fillStyle = '#E6A817';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D2127';
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 28, 0);
            ctx.lineTo(sx + 28 - h * 0.55, h);
            ctx.lineTo(sx - h * 0.55, h);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.56, metalness: 0.08, transparent: false });

    const decalRearBay = makeCanvasDecal('decal_ramp_rear_bay', (ctx, w, h) => {
        ctx.fillStyle = '#252A32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6A817';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY 04 · LOCKED', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#E6A817';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('2.0M MODULAR DECK', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 192, roughness: 0.62, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_deck) matByName.mat_ramp_deck.color.set(p.deck);
        if (matByName.mat_ramp_frame) matByName.mat_ramp_frame.color.set(p.frame);
        if (matByName.mat_ramp_safety) matByName.mat_ramp_safety.color.set(p.safety);
        if (matByName.mat_ramp_hardware) matByName.mat_ramp_hardware.color.set(p.hardware);
        if (matByName.mat_ramp_rubber) matByName.mat_ramp_rubber.color.set(p.rubber);
        if (matByName.mat_ramp_glow) {
            matByName.mat_ramp_glow.color.set(g);
            setDayEmissive(matByName.mat_ramp_glow, g, 0.25);
            setNightEmissive(matByName.mat_ramp_glow, g, 1.55);
        }
    });

    // 1. Primary Massing: 2.000m flat-X base runner, top apron, sloped deck & beveled toe plate
    const baseSlab = markNamedPart(makeMesh(
        'ramp_base_slab',
        makeRoundedBox(L.rampW, L.baseH, L.rampD - 0.14, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matFrame
    ));
    baseSlab.position.set(0, L.baseH * 0.5, -0.07);
    animGroup.add(baseSlab);

    const topApron = markNamedPart(makeMesh(
        'ramp_top_apron',
        makeRoundedBox(L.rampW, L.deckThick, L.apronD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matDeck
    ));
    topApron.position.set(0, L.rampH - L.deckThick * 0.5, -1.0 + L.apronD * 0.5);
    animGroup.add(topApron);

    const slopeMidZ = (L.slopeTopZ + L.slopeBotZ) * 0.5;
    const slopeMidY = (L.rampH + L.slopeBotY) * 0.5;
    const slopeCenterY = slopeMidY - (L.deckThick * 0.5) * cosA;
    const slopeCenterZ = slopeMidZ - (L.deckThick * 0.5) * sinA;

    const slopeDeck = markNamedPart(makeMesh(
        'ramp_slope_deck',
        makeRoundedBox(L.rampW, L.deckThick, L.slopeLen + 0.02, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matDeck
    ));
    slopeDeck.position.set(0, slopeCenterY, slopeCenterZ);
    slopeDeck.rotation.x = L.slopeAngle;
    animGroup.add(slopeDeck);

    const toeProfile = [
        [L.slopeBotZ - 0.02, 0.0],
        [1.0, 0.0],
        [1.0, 0.010],
        [L.slopeBotZ + 0.01, L.slopeBotY + 0.002],
        [L.slopeBotZ - 0.02, L.slopeBotY + 0.002]
    ];
    const toeGeo = makeBeveledExtrude(toeProfile, L.rampW, 0, { axis: 'x', cornerRadius: 0.003 });
    const toePlate = markNamedPart(makeMesh('ramp_toe_plate', toeGeo, matHardware));
    animGroup.add(toePlate);
    toeGeo.dispose();

    // 2. Anti-Slip Tread Ribs along the slope
    const ribW = L.rampW - L.curbW * 2 - 0.14;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.018, 0.036, 0.004, 1, 2.4));
    for (let i = 0; i < treadRibCount; i++) {
        const u = (i + 0.65) / (treadRibCount + 0.3);
        const py = L.rampH - u * L.slopeRise;
        const pz = L.slopeTopZ + u * L.slopeRun;
        const rib = makeMesh(`ramp_tread_rib_${i + 1}`, ribGeo, matHardware);
        rib.position.set(0, py + 0.003 * cosA, pz + 0.003 * sinA);
        rib.rotation.x = L.slopeAngle;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Safety Wheel-Stop Curbs (strictly inset |x| <= 0.988m) & Side Gussets
    const slopeCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.slopeLen - 0.02, 0.012, 2, smoothVal));
    const apronCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW - 0.006, L.curbH, L.apronD - 0.016, 0.012, 2, smoothVal));
    const gussetGeo = makeRoundedBox(0.036, 0.09, 0.08, 0.006, 1, 2.5);

    const slopeCurbs = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sCurb = markNamedPart(makeMesh(`ramp_curb_slope_${tag}`, slopeCurbGeo, matSafety));
        sCurb.position.set(sgn * L.curbX, slopeMidY + 0.044 * cosA, slopeMidZ + 0.044 * sinA);
        sCurb.rotation.x = L.slopeAngle;
        animGroup.add(sCurb);
        slopeCurbs[tag] = sCurb;

        const aCurb = markNamedPart(makeMesh(`ramp_curb_apron_${tag}`, apronCurbGeo, matSafety));
        aCurb.position.set(sgn * L.curbX, L.rampH + L.curbH * 0.5 - 0.02, -1.0 + L.apronD * 0.5 + 0.004);
        animGroup.add(aCurb);

        for (let gi = 0; gi < 3; gi++) {
            const gu = 0.20 + gi * 0.30;
            const gy = L.rampH - gu * L.slopeRise - 0.02;
            const gz = L.slopeTopZ + gu * L.slopeRun;
            const gusset = makeMesh(`ramp_curb_gusset_${tag}_${gi + 1}`, gussetGeo, matHardware);
            gusset.position.set(sgn * (L.curbX - L.curbW * 0.5 - 0.012), gy + 0.04 * cosA, gz + 0.04 * sinA);
            gusset.rotation.x = L.slopeAngle;
            animGroup.add(gusset);
        }
    }
    slopeCurbGeo.dispose();
    apronCurbGeo.dispose();
    gussetGeo.dispose();

    // 4. Structural Under-Frame: Stringers, Columns, Rear Bulkhead, X-Bracing & Dock Bumpers
    const stringerProfile = [
        [-0.96, L.baseH - 0.01],
        [L.slopeBotZ - 0.04, L.baseH - 0.01],
        [L.slopeBotZ - 0.04, L.slopeBotY - 0.02],
        [L.slopeTopZ, L.rampH - L.deckThick + 0.015],
        [-0.96, L.rampH - L.deckThick + 0.015]
    ];
    const stringerGeo = makeBeveledExtrude(stringerProfile, 0.072, 0.006, { axis: 'x', cornerRadius: 0.006 });
    for (const [tag, sx] of [['l', 0.86], ['c', 0.0], ['r', -0.86]]) {
        const strMesh = markNamedPart(makeMesh(`ramp_stringer_${tag}`, stringerGeo, matFrame));
        strMesh.position.set(sx, 0, 0);
        animGroup.add(strMesh);
    }
    stringerGeo.dispose();

    const bulkheadH = Math.max(0.24, L.rampH - L.deckThick - L.baseH + 0.02);
    const rearBulkhead = markNamedPart(makeMesh(
        'ramp_rear_bulkhead',
        makeRecessedPanel(L.rampW - 0.08, bulkheadH, 0.10, 0.055, 0.048, 0.008, { face: '-z' }),
        matFrame
    ));
    rearBulkhead.position.set(0, L.baseH + bulkheadH * 0.5 - 0.01, -0.92);
    animGroup.add(rearBulkhead);

    const rearColH = L.rampH - L.deckThick - L.baseH + 0.03;
    const midZ = -0.18;
    const midDeckY = L.rampH - ((midZ - L.slopeTopZ) / L.slopeRun) * L.slopeRise - L.deckThick;
    const midColH = Math.max(0.14, midDeckY - L.baseH + 0.03);
    const colRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, rearColH, 0.095, 0.010, 1, 2.5));
    const colMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, midColH, 0.085, 0.010, 1, 2.5));
    const bumperGeo = makeRoundedBox(0.16, Math.min(0.26, bulkheadH * 0.72), 0.068, 0.014, 2, 2.4);
    const bumperPlateGeo = makeRoundedBox(0.20, Math.min(0.30, bulkheadH * 0.82), 0.022, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cRear = makeMesh(`ramp_col_rear_${tag}`, colRearGeo, matFrame);
        cRear.position.set(sgn * 0.84, L.baseH + rearColH * 0.5 - 0.015, -0.89);
        animGroup.add(cRear);

        const cMid = makeMesh(`ramp_col_mid_${tag}`, colMidGeo, matFrame);
        cMid.position.set(sgn * 0.84, L.baseH + midColH * 0.5 - 0.015, midZ);
        animGroup.add(cMid);

        const bPlate = makeMesh(`ramp_bumper_plate_${tag}`, bumperPlateGeo, matHardware);
        bPlate.position.set(sgn * 0.72, L.baseH + bulkheadH * 0.52, -0.968);
        animGroup.add(bPlate);

        const bumper = markNamedPart(makeMesh(`ramp_dock_bumper_${tag}`, bumperGeo, matRubber));
        bumper.position.set(sgn * 0.72, L.baseH + bulkheadH * 0.52, -0.964);
        animGroup.add(bumper);
    }
    colRearGeo.dispose();
    colMidGeo.dispose();
    bumperGeo.dispose();
    bumperPlateGeo.dispose();

    // Diagonal cross-bracing struts under the deck
    const braceTopY = L.rampH - L.deckThick - 0.04;
    const braceBotY = L.baseH + 0.04;
    makeStrutBetween('ramp_brace_x_1', [-0.82, braceBotY, -0.86], [0.82, braceTopY, -0.86], 0.022, matHardware, { embed: 0.02, parent: animGroup });
    makeStrutBetween('ramp_brace_x_2', [0.82, braceBotY, -0.86], [-0.82, braceTopY, -0.86], 0.022, matHardware, { embed: 0.02, parent: animGroup });
    makeStrutBetween('ramp_brace_side_l', [0.84, braceBotY, -0.86], [0.84, midDeckY - 0.02, midZ], 0.020, matHardware, { embed: 0.02, parent: animGroup });
    makeStrutBetween('ramp_brace_side_r', [-0.84, braceBotY, -0.86], [-0.84, midDeckY - 0.02, midZ], 0.020, matHardware, { embed: 0.02, parent: animGroup });

    // 5. Optional Side Safety Guardrails
    if (hasSafetyRails) {
        const postBaseGeo = makeRoundedBox(0.088, 0.026, 0.092, 0.006, 1, 2.5);
        const postZList = [-0.88, L.slopeTopZ, 0.68];

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.curbX;
            const topPts = [];
            const midPts = [];

            for (let pi = 0; pi < postZList.length; pi++) {
                const pz = postZList[pi];
                const deckY = pz <= L.slopeTopZ
                    ? L.rampH
                    : L.rampH - ((pz - L.slopeTopZ) / L.slopeRun) * L.slopeRise;
                const baseY = deckY + L.curbH - 0.025;
                const topY = baseY + L.railH;

                const pBase = makeMesh(`rail_post_base_${tag}_${pi + 1}`, postBaseGeo, matHardware);
                pBase.position.set(rx, baseY + 0.008, pz);
                animGroup.add(pBase);

                makeStrutBetween(`rail_post_${tag}_${pi + 1}`, [rx, baseY, pz], [rx, topY, pz], L.rPostTube, matSafety, { embed: 0.015, parent: animGroup });
                topPts.push([rx, topY, pz]);
                midPts.push([rx, baseY + L.railH * 0.52, pz]);
            }

            const topRailGeo = makeTaperedTube(topPts, L.rRailTube, 14, 8, { capEnds: true });
            const topRail = markNamedPart(makeMesh(`rail_top_${tag}`, topRailGeo, matSafety));
            animGroup.add(topRail);
            topRailGeo.dispose();

            const midRailGeo = makeTaperedTube(midPts, L.rRailTube * 0.82, 14, 8, { capEnds: true });
            const midRail = makeMesh(`rail_mid_${tag}`, midRailGeo, matSafety);
            animGroup.add(midRail);
            midRailGeo.dispose();
        }
        postBaseGeo.dispose();
    }

    // 6. Optional Dock Guide Lights & Curb Approach Strips
    if (hasGuideLights) {
        const bollardBodyGeo = makeRoundedBox(0.088, 0.24, 0.096, 0.012, 2, 2.5);
        const bollardCapGeo = makeRoundedBox(0.072, 0.056, 0.078, 0.010, 1, 2.4);
        const stripPodGeo = makeRoundedBox(0.024, 0.032, 0.16, 0.005, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.curbX;
            const bz = 0.78;
            const bDeckY = L.rampH - ((bz - L.slopeTopZ) / L.slopeRun) * L.slopeRise;

            const bHousing = markNamedPart(makeMesh(`guide_bollard_${tag}`, bollardBodyGeo, matFrame));
            bHousing.position.set(bx, bDeckY + 0.14, bz);
            animGroup.add(bHousing);

            const bLens = makeMesh(`guide_lens_${tag}`, bollardCapGeo, matGlow, false);
            bLens.position.set(bx, bDeckY + 0.275, bz);
            animGroup.add(bLens);

            for (const [si, su] of [[1, 0.28], [2, 0.68]]) {
                const sy = L.rampH - su * L.slopeRise;
                const sz = L.slopeTopZ + su * L.slopeRun;
                const strip = makeMesh(`guide_strip_${tag}_${si}`, stripPodGeo, matGlow, false);
                strip.position.set(sgn * (L.curbX - L.curbW * 0.5 - 0.006), sy + 0.048 * cosA, sz + 0.048 * sinA);
                strip.rotation.x = L.slopeAngle;
                animGroup.add(strip);
            }
        }
        bollardBodyGeo.dispose();
        bollardCapGeo.dispose();
        stripPodGeo.dispose();
    }

    // 7. Surface Decals (Apron Hazard Sign, Curb Stripes & Rear Bay Plate)
    mountSurfaceDecal('decal_apron_sign', topApron, decalApron, [1.46, 0.36], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.02], parent: animGroup
    });
    mountSurfaceDecal('decal_curb_l', slopeCurbs.l, decalCurbStripe, [L.slopeLen * 0.86, L.curbH * 0.74], {
        face: '+x', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('decal_curb_r', slopeCurbs.r, decalCurbStripe, [L.slopeLen * 0.86, L.curbH * 0.74], {
        face: '-x', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('decal_rear_plate', rearBulkhead, decalRearBay, [0.92, Math.min(0.24, bulkheadH * 0.58)], {
        face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });

    // 8. Modular Snap Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('exit_port', animGroup, [0, L.rampH, -1.0], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_ramp_apron', type: 'box', parentNode: animGroup,
        center: [0, L.rampH * 0.5, -1.0 + L.apronD * 0.5],
        halfExtents: [L.rampW * 0.5, L.rampH * 0.5, L.apronD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ramp_slope', type: 'box', parentNode: animGroup,
        center: [0, slopeCenterY, slopeCenterZ],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.rampW * 0.5, L.deckThick * 0.5, L.slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ramp_base', type: 'box', parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0],
        halfExtents: [L.rampW * 0.5, L.baseH * 0.5, L.rampD * 0.5],
        layer: 'architecture'
    });
    if (hasSafetyRails) {
        const railMidY = slopeMidY + L.curbH + L.railH * 0.45;
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_rail_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
                center: [sgn * L.curbX, railMidY, -0.08],
                halfExtents: [0.055, L.railH * 0.5, 0.84],
                layer: 'architecture'
            });
        }
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}