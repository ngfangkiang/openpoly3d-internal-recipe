// Asset: folding_beach_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Style: vinyl_chibi

export const meta = {
    id: 'folding_beach_chair',
    name: 'Folding Beach Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'folding_mechanism', 'lounge_recliner'],
    sceneTags: ['chair', 'beach', 'folding', 'lounge', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_stripe', options: ['coastal_stripe', 'sunset_coral', 'cabana_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.68, min: 0.56, max: 0.82, step: 0.04 },
        hasCanopyAndCaddy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coastal Striped Lounger',
            values: { colorway: 'coastal_stripe', accentColor: '', widthSpan: 0.68, hasCanopyAndCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Deck Chair',
            values: { colorway: 'cabana_mint', accentColor: '', widthSpan: 0.56, hasCanopyAndCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Reclined Resort Cabana',
            values: { colorway: 'sunset_coral', accentColor: '', widthSpan: 0.82, hasCanopyAndCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Bonfire Lounge',
            values: { colorway: 'coastal_stripe', accentColor: '#FF9E2C', widthSpan: 0.72, hasCanopyAndCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Minimalist Sun Chair',
            values: { colorway: 'sunset_coral', accentColor: '#00E5FF', widthSpan: 0.64, hasCanopyAndCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['striped_beach_umbrella', 'insulated_beach_cooler', 'wooden_surfboard_rack', 'woven_picnic_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_stripe', 'sunset_coral', 'cabana_mint'], 'coastal_stripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.56, 0.82, 0.68);
    const hasCanopyAndCaddy = options.hasCanopyAndCaddy !== undefined ? Boolean(options.hasCanopyAndCaddy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCanopyAndCaddy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        coastal_stripe: {
            wood: '#9C6B3F', woodDark: '#6E4726', canvas: '#FFF6E5', stripe: '#2F6FD6',
            pillow: '#C93B4B', hardware: '#D4A24C', rubber: '#2E333B', glow: '#FF9E2C'
        },
        sunset_coral: {
            wood: '#8C5832', woodDark: '#5A3A22', canvas: '#FFF6E5', stripe: '#C93B4B',
            pillow: '#D4A24C', hardware: '#B8C4D0', rubber: '#2E333B', glow: '#FF9E2C'
        },
        cabana_mint: {
            wood: '#B68656', woodDark: '#7A5230', canvas: '#EEF5FB', stripe: '#3B8C5A',
            pillow: '#2F6FD6', hardware: '#D4A24C', rubber: '#3A414A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_stripe;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        widthSpan,
        hasCanopyAndCaddy,
        openAmount,
        smoothness: roleProfile.smoothness || 2.35,
        chairW: widthSpan * S,
        halfW: widthSpan * 0.5 * S,
        seatD: 0.54 * S,
        seatY: 0.45 * S,
        seatThick: 0.056 * S,
        armY: 0.62 * S,
        armW: 0.068 * S,
        armThick: 0.032 * S,
        armD: 0.58 * S,
        frameThick: 0.036 * S,
        frameW: 0.044 * S,
        footR: 0.024 * S,
        footH: 0.032 * S,
        backHingeZ: -0.21 * S,
        backH: 0.62 * S,
        backW: (widthSpan - 0.09) * S,
        backThick: 0.042 * S,
        baseRestTiltRad: -0.28,
        reclineDeltaRad: -0.32,
        caddyW: 0.18 * S,
        caddyH: 0.052 * S,
        caddyD: 0.28 * S,
        caddyStroke: 0.14 * S,
        canopyW: (widthSpan - 0.04) * S,
        canopyD: 0.38 * S,
        canopyThick: 0.026 * S
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matCanvas = makeMat('mat_chair_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_chair_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_chair_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_chair_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const stripeDecalMat = makeCanvasDecal('mat_chair_stripe_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 16;
        ctx.fillStyle = pal.canvas;
        ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);
        const stripeCount = 5;
        const slotW = (w - pad * 2) / stripeCount;
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < stripeCount; i += 2) {
            ctx.fillRect(pad + i * slotW, pad, slotW, h - pad * 2);
        }
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 6;
        ctx.strokeRect(pad + 3, pad + 3, w - pad * 2 - 6, h - pad * 2 - 6);
        ctx.fillStyle = pal.woodDark;
        ctx.fillRect(w * 0.28, h * 0.12, w * 0.44, h * 0.12);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUN CLUB', w * 0.5, h * 0.18, w * 0.40);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_stripe;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chair_canvas) matByName.mat_chair_canvas.color.set(p.canvas);
        if (matByName.mat_chair_stripe) matByName.mat_chair_stripe.color.set(p.stripe);
        if (matByName.mat_chair_pillow) matByName.mat_chair_pillow.color.set(p.pillow);
        if (matByName.mat_chair_hardware) matByName.mat_chair_hardware.color.set(p.hardware);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.22);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    // ---- 1. Grounded X-Frame Legs, Non-Slip Feet & Continuous Stretchers ----
    const footGeo = makeLatheProfile([
        [0, 0],
        [L.footR, 0],
        [L.footR * 1.06, L.footH * 0.55],
        [L.footR * 0.88, L.footH],
        [0, L.footH]
    ], 12);

    const railX = L.halfW - L.frameThick * 0.5;
    const zFrontFoot = L.seatD * 0.48;
    const zRearFoot = -L.seatD * 0.48;
    const zFrontTop = L.seatD * 0.42;
    const zRearTop = -L.seatD * 0.40;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const xLegOuter = sgn * railX;
        const xLegInner = sgn * (railX - L.frameThick * 0.82);

        const footFront = makeMesh(`chair_foot_${tag}_f`, footGeo, matRubber);
        footFront.position.set(xLegOuter, 0, zFrontFoot);
        const footRear = makeMesh(`chair_foot_${tag}_b`, footGeo, matRubber);
        footRear.position.set(xLegInner, 0, zRearFoot);
        animGroup.add(footFront, footRear);

        // Primary X-frame scissor legs
        markNamedPart(makeStrutBetween(
            `chair_leg_${tag}_f`,
            [xLegOuter, L.footH * 0.5, zFrontFoot],
            [xLegOuter, L.seatY, zRearTop],
            [L.frameThick * 0.52, L.frameThick * 0.48],
            matWood,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        ));
        markNamedPart(makeStrutBetween(
            `chair_leg_${tag}_b`,
            [xLegInner, L.footH * 0.5, zRearFoot],
            [xLegInner, L.seatY, zFrontTop],
            [L.frameThick * 0.52, L.frameThick * 0.48],
            matWoodDark,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        ));

        // Vertical front armrest support post connecting front leg / seat rail to armrest
        makeStrutBetween(
            `chair_arm_post_${tag}`,
            [xLegOuter, L.seatY - 0.02 * S, zFrontTop - 0.03 * S],
            [xLegOuter, L.armY, zFrontTop - 0.02 * S],
            [L.frameThick * 0.46, L.frameThick * 0.44],
            matWood,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        );
        makeStrutBetween(
            `chair_arm_rear_post_${tag}`,
            [xLegOuter, L.seatY - 0.01 * S, L.backHingeZ],
            [xLegOuter, L.armY, L.backHingeZ],
            [L.frameThick * 0.46, L.frameThick * 0.44],
            matWoodDark,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        );

        // Seat side apron rail
        const seatRail = markNamedPart(makeMesh(
            `chair_seat_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.frameW, L.seatD, 0.010 * S, 2, L.smoothness)),
            matWood
        ));
        seatRail.position.set(xLegOuter, L.seatY - L.frameW * 0.35, 0);
        animGroup.add(seatRail);

        // Wide sculpted wooden armrest with brass ratchet plate
        const armrest = markNamedPart(makeMesh(
            `chair_armrest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armThick, L.armD, 0.011 * S, 2, L.smoothness)),
            matWood
        ));
        armrest.position.set(xLegOuter, L.armY, 0.02 * S);
        animGroup.add(armrest);

        const hingePin = makeMesh(
            `chair_scissor_rivet_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick * 2.1, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.5)),
            matHardware
        );
        hingePin.position.set(sgn * (railX - L.frameThick * 0.4), L.seatY * 0.52, 0.01 * S);
        animGroup.add(hingePin);
    }
    footGeo.dispose();

    // Cross stretchers for rock-solid structural continuity
    const spanInnerW = (railX - L.frameThick * 0.4) * 2;
    makeStrutBetween(
        'chair_stretcher_front',
        [-spanInnerW * 0.5, L.seatY - 0.022 * S, zFrontTop],
        [spanInnerW * 0.5, L.seatY - 0.022 * S, zFrontTop],
        0.018 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
    );
    makeStrutBetween(
        'chair_stretcher_rear',
        [-spanInnerW * 0.5, L.seatY - 0.022 * S, zRearTop],
        [spanInnerW * 0.5, L.seatY - 0.022 * S, zRearTop],
        0.018 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
    );
    makeStrutBetween(
        'chair_footrest_bar',
        [- railX, L.seatY * 0.32, zFrontFoot * 0.72],
        [railX, L.seatY * 0.32, zFrontFoot * 0.72],
        0.019 * S, matWood, { parent: animGroup, embed: 0.018 * S }
    );

    // ---- 2. Plump Sling Seat Cushion & Front Thigh Bolster ----
    const seatCushionW = L.chairW - L.frameThick * 2.1;
    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(seatCushionW, L.seatThick, L.seatD * 0.84, 0.022 * S, 3, L.smoothness)),
        matCanvas
    ));
    seatCushion.position.set(0, L.seatY, 0.01 * S);
    animGroup.add(seatCushion);

    const seatStripeBand = makeMesh(
        'chair_seat_center_band',
        makeRoundedBox(seatCushionW * 0.36, L.seatThick + 0.012 * S, L.seatD * 0.85, 0.016 * S, 2, L.smoothness),
        matStripe
    );
    seatStripeBand.position.set(0, L.seatY + 0.002 * S, 0.01 * S);
    animGroup.add(seatStripeBand);

    const bolsterR = 0.036 * S;
    const bolsterGeo = makeLatheProfile([
        [0, 0],
        [bolsterR, 0],
        [bolsterR * 1.06, seatCushionW * 0.5],
        [bolsterR, seatCushionW],
        [0, seatCushionW]
    ], 14);
    const frontBolster = makeMesh('chair_seat_bolster', bolsterGeo, matStripe);
    frontBolster.rotation.z = -Math.PI * 0.5;
    frontBolster.position.set(-seatCushionW * 0.5, L.seatY + 0.006 * S, zFrontTop + 0.01 * S);
    animGroup.add(frontBolster);
    bolsterGeo.dispose();

    // ---- 3. Articulated Reclining Backrest (`lever_pivot`) ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.seatY, L.backHingeZ], {
        role: 'backrest_recline',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-42, 18] },
        defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'lever_recline_offset', {
        rot: [L.baseRestTiltRad + openAmount * L.reclineDeltaRad, 0, 0]
    });

    const stileX = L.backW * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(
            `chair_back_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.backH, L.backThick, 0.011 * S, 2, L.smoothness)),
            matWood
        ));
        stile.position.set(sgn * stileX, L.backH * 0.5, 0);
        backrestOff.add(stile);

        const bracket = makeMesh(
            `chair_hinge_bracket_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.056 * S, 0.007 * S, 2, 2.5)),
            matHardware
        );
        bracket.position.set(sgn * stileX, 0.02 * S, 0);
        backrestOff.add(bracket);
    }

    const crossTop = makeMesh(
        'chair_back_cross_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backW + L.frameThick * 0.6, 0.048 * S, L.backThick * 1.06, 0.012 * S, 2, L.smoothness)),
        matWood
    );
    crossTop.position.set(0, L.backH - 0.02 * S, 0);
    const crossBot = makeMesh(
        'chair_back_cross_bot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backW, 0.038 * S, L.backThick * 0.92, 0.010 * S, 2, L.smoothness)),
        matWoodDark
    );
    crossBot.position.set(0, 0.07 * S, 0);
    backrestOff.add(crossTop, crossBot);

    // Sculpted curved backrest canvas sling (+Z front)
    const canvasW = L.backW - L.frameThick * 0.75;
    const canvasH = L.backH - 0.12 * S;
    const backCanvas = markNamedPart(makeMesh(
        'chair_back_canvas',
        makeCurvedPatch(canvasW, canvasH, 0.024 * S, 0.018 * S, 0.012 * S, { segX: 8, segY: 8 }),
        matCanvas
    ));
    backCanvas.position.set(0, L.backH * 0.51, 0.008 * S);
    backrestOff.add(backCanvas);

    mountSurfaceDecal(
        'chair_back_stripe_decal',
        backCanvas,
        stripeDecalMat,
        [canvasW * 0.86, canvasH * 0.84],
        { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' }
    );

    // Recessed rear storage caddy & ventilation louver panel (-Z back view detail)
    const rearPanel = markNamedPart(makeMesh(
        'chair_back_rear_panel',
        makeRecessedPanel(canvasW * 0.92, canvasH * 0.78, 0.022 * S, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearPanel.position.set(0, L.backH * 0.49, -0.014 * S);
    backrestOff.add(rearPanel);

    const rearBadge = makeMesh(
        'chair_back_brass_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.034 * S, 0.010 * S, 0.004 * S, 2, 2.5)),
        matHardware
    );
    rearBadge.position.set(0, L.backH - 0.02 * S, -L.backThick * 0.5 - 0.004 * S);
    backrestOff.add(rearBadge);

    // Plush neck bolster pillow & wrap straps
    const pillowW = canvasW * 0.76;
    const pillowH = 0.135 * S;
    const pillowD = 0.068 * S;
    const pillowY = L.backH * 0.78;
    const headrestPillow = markNamedPart(makeMesh(
        'chair_headrest_pillow',
        bakeConvexEdgeHighlight(makeRoundedBox(pillowW, pillowH, pillowD, 0.028 * S, 3, L.smoothness)),
        matPillow
    ));
    headrestPillow.position.set(0, pillowY, 0.038 * S);
    backrestOff.add(headrestPillow);

    for (const sgn of [-1, 1]) {
        const strap = makeMesh(
            `chair_pillow_strap_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.026 * S, pillowH + 0.012 * S, pillowD + 0.056 * S, 0.006 * S, 2, 2.4),
            matStripe
        );
        strap.position.set(sgn * (pillowW * 0.34), pillowY, 0.014 * S);
        backrestOff.add(strap);
    }

    // ---- 4. Pull-Out Under-Armrest Drink Caddy Tray (`drawer_caddy_pivot` · `prismatic_slide`) ----
    const caddyRestX = -railX + 0.01 * S;
    const caddyPivot = markNamedPart(mountPivotAtLocal('drawer_caddy_pivot', animGroup, [caddyRestX, L.armY - 0.036 * S, 0.02 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        slideAxis: [-1, 0, 0],
        limitsMeters: { x: [-L.caddyStroke, 0] },
        defaultOpenRatio: openAmount
    }));
    const caddyOff = makeOffsetGroup(caddyPivot, 'drawer_caddy_offset', [0, 0, 0], [-openAmount * L.caddyStroke, 0, 0]);

    const caddyTray = markNamedPart(makeMesh(
        'drawer_caddy_tray',
        makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.018 * S, L.caddyH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    caddyTray.position.set(-L.caddyW * 0.42, 0, 0);
    const caddyPull = makeMesh(
        'drawer_caddy_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.09 * S, 0.006 * S, 2, 2.5)),
        matHardware
    );
    caddyPull.position.set(-L.caddyW * 0.92 - 0.006 * S, 0.004 * S, 0);
    caddyOff.add(caddyTray, caddyPull);

    // ---- 5. Optional Sun Canopy (`lid_pivot`) & Clip-On Beach Lantern (`hasCanopyAndCaddy`) ----
    if (L.hasCanopyAndCaddy) {
        const canopyPivot = markNamedPart(mountPivotAtLocal('lid_pivot', backrestOff, [0, L.backH + 0.006 * S, -0.012 * S], {
            role: 'canopy_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-65, 20] },
            defaultOpenRatio: openAmount
        }));
        const canopyOff = makeOffsetGroup(canopyPivot, 'lid_open_offset', {
            rot: [0.22 - openAmount * 0.42, 0, 0]
        });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `canopy_arm_${tag}`,
                [sgn * (L.canopyW * 0.48), 0, 0],
                [sgn * (L.canopyW * 0.48), 0.04 * S, L.canopyD * 0.92],
                0.012 * S, matHardware, { parent: canopyOff, embed: 0.014 * S }
            );
        }

        const canopyTop = markNamedPart(makeMesh(
            'canopy_awning_top',
            bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyThick, L.canopyD, 0.010 * S, 2, L.smoothness)),
            matStripe
        ));
        canopyTop.position.set(0, 0.044 * S, L.canopyD * 0.48);

        const canopyValance = makeMesh(
            'canopy_valance_front',
            bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.012 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, L.smoothness)),
            matCanvas
        );
        canopyValance.position.set(0, 0.026 * S, L.canopyD * 0.96);
        canopyOff.add(canopyTop, canopyValance);

        // Warm clip-on beach lantern + insulated drink cup on caddy
        const cupR = 0.034 * S;
        const cupH = 0.11 * S;
        const cupGeo = makeLatheProfile([
            [0, 0],
            [cupR * 0.82, 0],
            [cupR, cupH * 0.88],
            [cupR * 1.06, cupH],
            [0, cupH]
        ], 12);
        const tumbler = makeMesh('caddy_drink_tumbler', cupGeo, matPillow);
        tumbler.position.set(-L.caddyW * 0.46, -0.012 * S, 0.055 * S);
        caddyOff.add(tumbler);
        cupGeo.dispose();

        const lanternX = railX;
        const lanternZ = zFrontTop - 0.04 * S;
        const lanternBase = makeMesh(
            'beach_lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.058 * S, 0.008 * S, 2, 2.5)),
            matHardware
        );
        lanternBase.position.set(lanternX, L.armY + L.armThick * 0.5 + 0.006 * S, lanternZ);

        const lanternGlobe = markNamedPart(makeMesh(
            'beach_lantern_globe',
            makeRoundedBox(0.044 * S, 0.058 * S, 0.044 * S, 0.014 * S, 2, 2.4),
            matGlow,
            false
        ));
        lanternGlobe.position.set(lanternX, L.armY + L.armThick * 0.5 + 0.042 * S, lanternZ);

        const lanternCap = makeMesh(
            'beach_lantern_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.064 * S, 0.007 * S, 2, 2.5)),
            matHardware
        );
        lanternCap.position.set(lanternX, L.armY + L.armThick * 0.5 + 0.076 * S, lanternZ);
        animGroup.add(lanternBase, lanternGlobe, lanternCap);
    }

    // ---- 6. Strongly-Bound Sockets & Physics Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatY + L.seatThick * 0.5, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'pickup', 'prop_small', 'vfx_status']
    });
    addSocket('cup_slot', caddyOff, [-L.caddyW * 0.46, 0.012 * S, -0.055 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', backrestOff, [0, L.backH + 0.02 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}