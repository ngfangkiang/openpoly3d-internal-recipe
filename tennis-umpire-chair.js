// Asset: tennis_umpire_chair | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Blueprint: Elevated tournament tennis umpire chair with splayed A-frame ladder, hinged swing-away writing tablet, pull-out rear gear drawer, gooseneck mic, side shot-clock pod & optional sunshade canopy.
export const meta = {
    id: 'tennis_umpire_chair',
    name: 'Tennis Court Umpire Chair',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['elevated_seat', 'openable_tablet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['tennis', 'umpire', 'chair', 'sports', 'court', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wimbledon_green', options: ['wimbledon_green', 'us_open_blue', 'roland_clay'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 1.75, min: 1.50, max: 2.00, step: 0.10 },
        hasSunCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Green', values: { colorway: 'wimbledon_green', accentColor: '', seatHeight: 1.75, hasSunCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Club Court Compact', values: { colorway: 'us_open_blue', accentColor: '', seatHeight: 1.50, hasSunCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Slam Tower', values: { colorway: 'us_open_blue', accentColor: '', seatHeight: 2.00, hasSunCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Session Match', values: { colorway: 'roland_clay', accentColor: '#FF9E2C', seatHeight: 1.80, hasSunCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Air Clay Chair', values: { colorway: 'roland_clay', accentColor: '#00E5FF', seatHeight: 1.65, hasSunCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tennis_net_post_set', 'court_ball_hopper_cart', 'courtside_player_bench', 'digital_tennis_scoreboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wimbledon_green', 'us_open_blue', 'roland_clay'], 'wimbledon_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 1.50, 2.00, 1.75);
    const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasSunCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        wimbledon_green: {
            frame: '#1F5A3D', seat: '#F3EFE4', canopy: '#F7F4EC', trim: '#D4A24C',
            rubber: '#2B3038', tablet: '#8C6239', accent: '#68D391', glow: '#7CFF6B'
        },
        us_open_blue: {
            frame: '#2359A8', seat: '#F2F6FA', canopy: '#E9F1FA', trim: '#C2CDD8',
            rubber: '#262C36', tablet: '#4A5568', accent: '#38BDF8', glow: '#00E5FF'
        },
        roland_clay: {
            frame: '#363C45', seat: '#C65B3A', canopy: '#F4EDE1', trim: '#D4A24C',
            rubber: '#22262C', tablet: '#7A4F2B', accent: '#F59E0B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.wimbledon_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepCount = seatHeight >= 1.85 ? 5 : 4;
    const L = strictLayout({
        S,
        seatY: seatHeight * S,
        deckThick: 0.062 * S,
        cushionH: 0.082 * S,
        seatW: 0.62 * S,
        seatD: 0.56 * S,
        seatHalfW: 0.31 * S,
        seatFrontZ: 0.25 * S,
        seatRearZ: 0.28 * S,
        baseHalfW: (0.40 + (seatHeight - 1.50) * 0.10) * S,
        frontBaseZ: (0.64 + (seatHeight - 1.50) * 0.22) * S,
        rearBaseZ: (0.46 + (seatHeight - 1.50) * 0.14) * S,
        rLeg: 0.024 * S,
        rBrace: 0.015 * S,
        rHandrail: 0.014 * S,
        rFoot: 0.044 * S,
        footH: 0.036 * S,
        stepCount,
        backH: 0.50 * S,
        armH: 0.24 * S,
        armPadW: 0.072 * S,
        armPadD: 0.42 * S,
        tabletW: 0.44 * S,
        tabletD: 0.27 * S,
        tabletThick: 0.026 * S,
        drawerW: 0.36 * S,
        drawerH: 0.115 * S,
        drawerD: 0.38 * S,
        drawerStroke: 0.26 * S,
        canopyY: (seatHeight + 1.04) * S,
        canopyW: 0.94 * S,
        canopyD: 0.92 * S,
        rCanopyPost: 0.017 * S,
        rBall: 0.034 * S
    });

    const smoothG2 = roleProfile.smoothness || 2.45;
    const matFrame = makeMat('mat_umpire_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.78, weathering: 'subtle'
    });
    const matSeat = makeMat('mat_umpire_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matCanopy = makeMat('mat_umpire_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_umpire_metal', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_umpire_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTablet = makeMat('mat_umpire_tablet', 'wood_natural', {
        color: pal.tablet, roughness: 0.54, metalness: 0.04
    });
    const matBall = makeMat('mat_tennis_ball', 'secondary_trim', {
        color: '#D7F238', roughness: 0.90, metalness: 0.01, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_umpire_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalScorecard = makeCanvasDecal('decal_umpire_scorecard', (ctx, w, h) => {
        ctx.fillStyle = '#18222C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B5268';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#27AE60';
        ctx.fillRect(28, 28, w - 56, 56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MATCH OFFICIAL · COURT 01', w * 0.5, 66, w - 80);
        ctx.fillStyle = '#0F1720';
        ctx.fillRect(32, 102, w - 64, 150);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('P1  6  5  40*', 52, 156, w - 104);
        ctx.fillText('P2  4  5  30 ', 52, 218, w - 104);
        ctx.strokeStyle = '#48BB78';
        ctx.lineWidth = 4;
        ctx.strokeRect(48, 280, w - 96, 175);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 280); ctx.lineTo(w * 0.5, 455);
        ctx.moveTo(48, 367); ctx.lineTo(w - 48, 367);
        ctx.stroke();
    }, {
        width: 512, height: 512, roughness: 0.26, metalness: 0.08,
        transparent: false, dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.14,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.85
    });

    const decalPlaque = makeCanvasDecal('decal_court_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('COURT 01', w * 0.5, h * 0.46, w - 80);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CHAIR UMPIRE', w * 0.5, h * 0.74, w - 80);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.24, transparent: false });

    const decalShotClock = makeCanvasDecal('decal_shot_clock', (ctx, w, h) => {
        ctx.fillStyle = '#0B1016';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 124px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('25', w * 0.5, h * 0.56, w - 60);
        ctx.fillStyle = '#4ADE80';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SERVE CLOCK', w * 0.5, h * 0.84, w - 60);
    }, {
        width: 256, height: 256, roughness: 0.18, metalness: 0.08,
        transparent: false, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wimbledon_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_umpire_frame) matByName.mat_umpire_frame.color.set(p.frame);
        if (matByName.mat_umpire_seat) matByName.mat_umpire_seat.color.set(p.seat);
        if (matByName.mat_umpire_canopy) matByName.mat_umpire_canopy.color.set(p.canopy);
        if (matByName.mat_umpire_metal) matByName.mat_umpire_metal.color.set(p.trim);
        if (matByName.mat_umpire_rubber) matByName.mat_umpire_rubber.color.set(p.rubber);
        if (matByName.mat_umpire_tablet) matByName.mat_umpire_tablet.color.set(p.tablet);
        if (matByName.mat_umpire_glow) {
            matByName.mat_umpire_glow.color.set(g);
            setDayEmissive(matByName.mat_umpire_glow, g, 0.28);
            setNightEmissive(matByName.mat_umpire_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Splayed A-Frame Tower, Court Foot Pads & Cross-Bracing ----
    const deckCenterY = L.seatY - L.cushionH - L.deckThick * 0.5;
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.45],
        [L.rFoot * 0.68, L.footH], [0, L.footH]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.48, 0], [L.rLeg * 1.42, 0.042 * S], [0, 0.042 * S]
    ], 10);

    const frameGroup = markNamedPart(K.makeGroup('tower_frame_group'));
    animGroup.add(frameGroup);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fxBot = sgn * L.baseHalfW;
        const fxTop = sgn * L.seatHalfW;

        const footF = makeMesh(`court_foot_f_${tag}`, footGeo, matRubber);
        footF.position.set(fxBot, 0, L.frontBaseZ);
        const footB = makeMesh(`court_foot_b_${tag}`, footGeo, matRubber);
        footB.position.set(fxBot, 0, -L.rearBaseZ);
        frameGroup.add(footF, footB);

        const colF = makeMesh(`foot_collar_f_${tag}`, collarGeo, matMetal);
        colF.position.set(fxBot, L.footH * 0.72, L.frontBaseZ);
        const colB = makeMesh(`foot_collar_b_${tag}`, collarGeo, matMetal);
        colB.position.set(fxBot, L.footH * 0.72, -L.rearBaseZ);
        frameGroup.add(colF, colB);

        // Front ladder rail & rear splayed leg
        markNamedPart(makeStrutBetween(`ladder_rail_${tag}`,
            [fxBot, L.footH * 0.75, L.frontBaseZ],
            [fxTop, deckCenterY, L.seatFrontZ],
            L.rLeg, matFrame, { parent: frameGroup, embed: 0.018 * S }
        ));
        markNamedPart(makeStrutBetween(`rear_leg_${tag}`,
            [fxBot, L.footH * 0.75, -L.rearBaseZ],
            [fxTop, deckCenterY, -L.seatRearZ],
            L.rLeg, matFrame, { parent: frameGroup, embed: 0.018 * S }
        ));

        // Ground-level side stabilizer skid
        makeStrutBetween(`base_skid_${tag}`,
            [fxBot, L.footH * 1.15, L.frontBaseZ],
            [fxBot, L.footH * 1.15, -L.rearBaseZ],
            L.rBrace * 1.15, matFrame, { parent: frameGroup, embed: 0.016 * S }
        );

        // Mid-height side horizontal tie & diagonal gusset
        const tMid = 0.52;
        const midX = fxBot + (fxTop - fxBot) * tMid;
        const midY = L.footH * 0.75 + (deckCenterY - L.footH * 0.75) * tMid;
        const midFz = L.frontBaseZ + (L.seatFrontZ - L.frontBaseZ) * tMid;
        const midBz = -L.rearBaseZ + (-L.seatRearZ + L.rearBaseZ) * tMid;
        makeStrutBetween(`side_tie_${tag}`, [midX, midY, midFz], [midX, midY, midBz], L.rBrace, matFrame, { parent: frameGroup, embed: 0.015 * S });

        const tLow = 0.22;
        const lowX = fxBot + (fxTop - fxBot) * tLow;
        const lowY = L.footH * 0.75 + (deckCenterY - L.footH * 0.75) * tLow;
        const lowBz = -L.rearBaseZ + (-L.seatRearZ + L.rearBaseZ) * tLow;
        makeStrutBetween(`side_diag_${tag}`, [lowX, lowY, lowBz], [midX, midY, midFz], L.rBrace * 0.86, matMetal, { parent: frameGroup, embed: 0.014 * S });
    }
    footGeo.dispose();
    collarGeo.dispose();

    // Rear lower tie-bar + offset X-bracing (stepped in Z to eliminate crossing Z-fighting)
    makeStrutBetween('rear_base_tie',
        [-L.baseHalfW, L.footH * 1.15, -L.rearBaseZ],
        [L.baseHalfW, L.footH * 1.15, -L.rearBaseZ],
        L.rBrace * 1.1, matFrame, { parent: frameGroup, embed: 0.016 * S }
    );
    const tRearTop = 0.78;
    const tRearBot = 0.14;
    const rxTop = L.baseHalfW + (L.seatHalfW - L.baseHalfW) * tRearTop;
    const ryTop = L.footH * 0.75 + (deckCenterY - L.footH * 0.75) * tRearTop;
    const rzTop = -L.rearBaseZ + (-L.seatRearZ + L.rearBaseZ) * tRearTop;
    const rxBot = L.baseHalfW + (L.seatHalfW - L.baseHalfW) * tRearBot;
    const ryBot = L.footH * 0.75 + (deckCenterY - L.footH * 0.75) * tRearBot;
    const rzBot = -L.rearBaseZ + (-L.seatRearZ + L.rearBaseZ) * tRearBot;
    makeStrutBetween('rear_xbrace_a', [-rxBot, ryBot, rzBot + 0.008 * S], [rxTop, ryTop, rzTop + 0.008 * S], L.rBrace * 0.85, matMetal, { parent: frameGroup, embed: 0.014 * S });
    makeStrutBetween('rear_xbrace_b', [rxBot, ryBot, rzBot - 0.008 * S], [-rxTop, ryTop, rzTop - 0.008 * S], L.rBrace * 0.85, matMetal, { parent: frameGroup, embed: 0.014 * S });

    // ---- 2. Front Angled Ladder Steps, Footrest Platform & Climbing Handrails ----
    for (let i = 0; i < L.stepCount; i++) {
        const frac = (i + 1) / (L.stepCount + 1.15);
        const sy = L.footH * 0.75 + (deckCenterY - L.footH * 0.75) * frac;
        const sz = L.frontBaseZ + (L.seatFrontZ - L.frontBaseZ) * frac;
        const sHalfW = L.baseHalfW + (L.seatHalfW - L.baseHalfW) * frac;
        const stepW = sHalfW * 2.0 - L.rLeg * 0.4;
        const stepD = 0.115 * S;
        const stepH = 0.032 * S;
        const tread = makeMesh(`ladder_step_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, stepD, 0.008 * S, 2, smoothG2)), matRubber);
        tread.position.set(0, sy, sz);
        const lip = makeMesh(`ladder_step_lip_${i + 1}`, makeRoundedBox(stepW - 0.024 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5), matMetal);
        lip.position.set(0, sy + stepH * 0.32, sz + stepD * 0.5 + 0.004 * S);
        frameGroup.add(tread, lip);
    }

    // Elevated Footrest Platform in front of top step
    const footRestY = deckCenterY - 0.34 * S;
    const footRestZ = L.seatFrontZ + 0.22 * S;
    const footrest = markNamedPart(makeMesh('umpire_footrest', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.94, 0.036 * S, 0.18 * S, 0.010 * S, 2, smoothG2)), matRubber));
    footrest.position.set(0, footRestY, footRestZ);
    frameGroup.add(footrest);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fFrac = (footRestY - L.footH * 0.75) / (deckCenterY - L.footH * 0.75);
        const rx = sgn * (L.baseHalfW + (L.seatHalfW - L.baseHalfW) * fFrac);
        const rz = L.frontBaseZ + (L.seatFrontZ - L.frontBaseZ) * fFrac;
        makeStrutBetween(`footrest_bar_${tag}`, [rx, footRestY, rz], [sgn * (L.seatHalfW - 0.04 * S), footRestY, footRestZ + 0.04 * S], L.rBrace, matFrame, { parent: frameGroup, embed: 0.015 * S });
        makeStrutBetween(`footrest_gusset_${tag}`, [rx, footRestY - 0.16 * S, rz + 0.04 * S], [sgn * (L.seatHalfW - 0.04 * S), footRestY - 0.01 * S, footRestZ + 0.04 * S], L.rBrace * 0.82, matMetal, { parent: frameGroup, embed: 0.014 * S });
    }

    // Climbing Handrails on both sides of the ladder
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const t0 = 0.26;
        const t1 = 0.88;
        const x0 = sgn * (L.baseHalfW + (L.seatHalfW - L.baseHalfW) * t0);
        const y0 = L.footH * 0.75 + (deckCenterY - L.footH * 0.75) * t0;
        const z0 = L.frontBaseZ + (L.seatFrontZ - L.frontBaseZ) * t0;
        const x1 = sgn * (L.baseHalfW + (L.seatHalfW - L.baseHalfW) * t1);
        const y1 = L.footH * 0.75 + (deckCenterY - L.footH * 0.75) * t1;
        const z1 = L.frontBaseZ + (L.seatFrontZ - L.frontBaseZ) * t1;
        const railPts = [
            [x0, y0, z0],
            [x0 + sgn * 0.055 * S, y0 + 0.06 * S, z0 + 0.09 * S],
            [x1 + sgn * 0.045 * S, y1 + 0.14 * S, z1 + 0.10 * S],
            [sgn * L.seatHalfW, deckCenterY + L.armH * 0.92, L.seatFrontZ - 0.04 * S]
        ];
        const rail = makeMesh(`climbing_handrail_${tag}`, makeTaperedTube(railPts, L.rHandrail, 18, 8), matMetal);
        frameGroup.add(rail);
    }

    // ---- 3. Seat Deck Chassis, Under-Seat Recessed Gear Bay & Prismatic Slide Drawer ----
    const seatDeck = markNamedPart(makeMesh('seat_platform_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.06 * S, L.deckThick, L.seatD + 0.06 * S, 0.016 * S, 2, smoothG2)), matFrame));
    seatDeck.position.set(0, deckCenterY, -0.015 * S);
    animGroup.add(seatDeck);

    const bayH = L.drawerH + 0.036 * S;
    const bayY = deckCenterY - L.deckThick * 0.5 - bayH * 0.5 + 0.008 * S;
    const bayHousing = markNamedPart(makeMesh('underseat_drawer_bay',
        makeRecessedPanel(L.drawerW + 0.048 * S, bayH, L.drawerD + 0.03 * S, 0.022 * S, L.drawerD * 0.82, 0.006 * S, { upAxis: '-z' }),
        matFrame
    ));
    bayHousing.position.set(0, bayY, -0.03 * S);
    animGroup.add(bayHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, bayY, -0.03 * S - (L.drawerD + 0.03 * S) * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, slideAxis: [0, 0, -1], defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_gear_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('gear_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matRubber
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('gear_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matFrame);
    drawerFace.position.set(0, 0, -0.006 * S);
    const drawerPull = makeMesh('gear_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matMetal);
    drawerPull.position.set(0, 0, -0.024 * S);
    const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
    const ball1 = makeMesh('drawer_tennis_ball_1', ballGeo, matBall);
    ball1.position.set(-0.075 * S, -L.drawerH * 0.14, L.drawerD * 0.32);
    const ball2 = makeMesh('drawer_tennis_ball_2', ballGeo, matBall);
    ball2.position.set(0.068 * S, -L.drawerH * 0.14, L.drawerD * 0.42);
    ballGeo.dispose();
    drawerOff.add(drawerBox, drawerFace, drawerPull, ball1, ball2);

    // ---- 4. Ergonomic Bucket Seat, Backrest, Rear Court Plaque & Armrests ----
    const seatBaseY = deckCenterY + L.deckThick * 0.5;
    const seatCushion = markNamedPart(makeMesh('umpire_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.90, L.cushionH, L.seatD * 0.88, 0.032 * S, 3, 2.2)), matSeat));
    seatCushion.position.set(0, seatBaseY + L.cushionH * 0.5 - 0.008 * S, 0.01 * S);
    animGroup.add(seatCushion);

    const seatTopY = seatBaseY + L.cushionH - 0.008 * S;
    const backCenterY = seatTopY + L.backH * 0.54;
    const backZ = -L.seatRearZ + 0.045 * S;
    const backrest = markNamedPart(makeMesh('umpire_backrest', makeCurvedPatch(L.seatW * 0.88, L.backH, 0.068 * S, 0.22 / S, 0.06 / S, { segX: 12, segY: 8, oval: 0.12 }), matSeat));
    backrest.position.set(0, backCenterY, backZ);
    backrest.rotation.x = -0.10;
    animGroup.add(backrest);

    const headrest = makeMesh('umpire_headrest_bolster', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.62, 0.11 * S, 0.074 * S, 0.032 * S, 2, 2.2)), matSeat);
    headrest.position.set(0, backCenterY + L.backH * 0.48, backZ - 0.025 * S);
    animGroup.add(headrest);

    // Twin rear steel spine brackets uniting seat deck and backrest
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`back_spine_${tag}`,
            [sgn * 0.15 * S, deckCenterY, -L.seatRearZ + 0.02 * S],
            [sgn * 0.15 * S, backCenterY + L.backH * 0.28, backZ - 0.038 * S],
            0.017 * S, matFrame, { parent: animGroup, embed: 0.016 * S }
        );
    }

    // Rear Court Number Plaque & Towel Bar (Back-3/4 Hero Polish)
    const plaqueFrame = markNamedPart(makeMesh('rear_court_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.19 * S, 0.022 * S, 0.008 * S, 2, 2.5)), matFrame));
    mountOnBounds(plaqueFrame, backrest, '-z', -0.006 * S, [0, 0.01 * S, 0], animGroup);
    mountSurfaceDecal('rear_court_plaque_decal', plaqueFrame, decalPlaque, [0.33 * S, 0.16 * S], { face: '-z', surfaceOffset: 0.0045 });

    const towelBarZ = backZ - 0.105 * S;
    const towelBarY = seatTopY + 0.09 * S;
    makeStrutBetween('rear_towel_bar', [-0.18 * S, towelBarY, towelBarZ], [0.18 * S, towelBarY, towelBarZ], 0.010 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`towel_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.15 * S, towelBarY, backZ - 0.035 * S], [sgn * 0.15 * S, towelBarY, towelBarZ], 0.009 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    }

    // Left & Right Armrests + Stanchions + Left Cup Holder
    const armY = seatTopY + L.armH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.seatHalfW + 0.015 * S);
        const armPad = markNamedPart(makeMesh(`armrest_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armPadW, 0.042 * S, L.armPadD, 0.016 * S, 2, 2.3)), matRubber));
        armPad.position.set(ax, armY, 0.01 * S);
        animGroup.add(armPad);
        makeStrutBetween(`arm_post_f_${tag}`, [sgn * L.seatHalfW, deckCenterY, L.seatFrontZ - 0.07 * S], [ax, armY - 0.015 * S, L.seatFrontZ - 0.07 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`arm_post_b_${tag}`, [sgn * L.seatHalfW, deckCenterY, -L.seatRearZ + 0.10 * S], [ax, armY - 0.015 * S, -L.seatRearZ + 0.10 * S], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    }

    const cupX = L.seatHalfW + 0.055 * S;
    const cupZ = L.seatFrontZ + 0.02 * S;
    const cupGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.050 * S, 0.088 * S], [0.042 * S, 0.088 * S],
        [0.038 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const cupHolder = makeMesh('armrest_cup_holder', cupGeo, matMetal);
    cupHolder.position.set(cupX, armY - 0.068 * S, cupZ);
    animGroup.add(cupHolder);
    cupGeo.dispose();
    makeStrutBetween('cup_holder_brace', [L.seatHalfW + 0.015 * S, armY - 0.025 * S, cupZ - 0.03 * S], [cupX - 0.02 * S, armY - 0.025 * S, cupZ], 0.011 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

    // ---- 5. Hinged Swing-Away Writing Tablet (`lid_pivot` on Right Armrest `-X`) ----
    const hingeX = -(L.seatHalfW + 0.022 * S);
    const hingeY = armY + 0.024 * S;
    const hingeZ = L.seatFrontZ - 0.02 * S;
    const hingeBarrelGeo = makeLatheProfile([[0, -0.055 * S], [0.016 * S, -0.055 * S], [0.016 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const hingeBarrel = makeMesh('tablet_hinge_knuckle', hingeBarrelGeo, matMetal);
    hingeBarrel.rotation.x = Math.PI * 0.5;
    hingeBarrel.position.set(hingeX, hingeY, hingeZ);
    animGroup.add(hingeBarrel);
    hingeBarrelGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [hingeX, hingeY, hingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [0, 96] }, defaultOpenRatio: openAmount
    }));
    const tabletOff = makeOffsetGroup(lidPivot, 'tablet_open_offset', { rot: [0, 0, openAmount * (88 * Math.PI / 180)] });

    const tabletBoard = markNamedPart(makeMesh('writing_tablet_board', bakeConvexEdgeHighlight(makeRoundedBox(L.tabletW, L.tabletThick, L.tabletD, 0.009 * S, 2, smoothG2)), matTablet));
    tabletBoard.position.set(L.tabletW * 0.5 + 0.012 * S, 0.008 * S, 0.03 * S);
    const tabletClip = makeMesh('writing_tablet_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.6)), matMetal);
    tabletClip.position.set(L.tabletW * 0.5 + 0.012 * S, L.tabletThick * 0.5 + 0.012 * S, 0.03 * S - L.tabletD * 0.40);
    const tabletRim = makeMesh('writing_tablet_pen_ledge', makeRoundedBox(L.tabletW * 0.84, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetal);
    tabletRim.position.set(L.tabletW * 0.5 + 0.012 * S, L.tabletThick * 0.5 + 0.011 * S, 0.03 * S + L.tabletD * 0.44);
    tabletOff.add(tabletBoard, tabletClip, tabletRim);
    mountSurfaceDecal('scorecard_screen_decal', tabletBoard, decalScorecard, [L.tabletW * 0.82, L.tabletD * 0.72], {
        face: '+y', surfaceOffset: 0.0045
    });

    // ---- 6. Asymmetric Hero Accents: Gooseneck Umpire Mic & Side Shot-Clock Pod ----
    const micBaseX = L.seatHalfW + 0.018 * S;
    const micBaseY = armY + 0.018 * S;
    const micBaseZ = L.seatFrontZ - 0.12 * S;
    const micPts = [
        [micBaseX, micBaseY, micBaseZ],
        [micBaseX + 0.04 * S, micBaseY + 0.16 * S, micBaseZ + 0.04 * S],
        [micBaseX - 0.05 * S, micBaseY + 0.30 * S, micBaseZ + 0.12 * S],
        [micBaseX - 0.16 * S, micBaseY + 0.34 * S, micBaseZ + 0.11 * S]
    ];
    const micGooseneck = markNamedPart(makeMesh('umpire_mic_gooseneck', makeTaperedTube(micPts, 0.007 * S, 16, 8), matMetal));
    const micHeadGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.022 * S, 0.028 * S], [0.018 * S, 0.062 * S], [0, 0.070 * S]
    ], 10);
    const micHead = makeMesh('umpire_mic_foam', micHeadGeo, matRubber);
    micHead.position.set(micPts[3][0], micPts[3][1], micPts[3][2]);
    micHead.rotation.z = Math.PI * 0.42;
    const micLed = makeMesh('umpire_mic_led_ring', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.010 * S], [0, 0.010 * S]], 10), matGlow, false);
    micLed.position.set(micPts[3][0] + 0.006 * S, micPts[3][1] - 0.002 * S, micPts[3][2]);
    micLed.rotation.z = Math.PI * 0.42;
    micHeadGeo.dispose();
    animGroup.add(micGooseneck, micHead, micLed);

    // Side Shot-Clock / Match Status Pod on Left Frame (+X)
    const podX = L.seatHalfW + 0.088 * S;
    const podY = deckCenterY - 0.14 * S;
    const podZ = -0.02 * S;
    const podHousing = markNamedPart(makeMesh('shot_clock_pod',
        makeRecessedPanel(0.085 * S, 0.24 * S, 0.24 * S, 0.022 * S, 0.028 * S, 0.008 * S, { upAxis: '+x' }),
        matRubber
    ));
    podHousing.position.set(podX, podY, podZ);
    const podLedStrip = makeMesh('shot_clock_led_bar', makeRoundedBox(0.018 * S, 0.018 * S, 0.17 * S, 0.005 * S, 1, 2.5), matGlow, false);
    podLedStrip.position.set(podX + 0.042 * S, podY + 0.102 * S, podZ);
    animGroup.add(podHousing, podLedStrip);
    makeStrutBetween('shot_clock_mount', [L.seatHalfW - 0.02 * S, deckCenterY - 0.02 * S, podZ], [podX - 0.02 * S, podY + 0.04 * S, podZ], 0.014 * S, matMetal, { parent: animGroup, embed: 0.014 * S });
    mountSurfaceDecal('shot_clock_screen_decal', podHousing, decalShotClock, [0.18 * S, 0.18 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.0045
    });

    // ---- 7. Optional Tournament Sunshade Canopy (`hasSunCanopy`) ----
    let canopyTopY = backCenterY + L.backH * 0.56;
    if (hasSunCanopy) {
        const canopyGroup = markNamedPart(K.makeGroup('sun_canopy_group'));
        animGroup.add(canopyGroup);
        const postZ = -L.seatRearZ - 0.036 * S;
        const postXOff = L.seatHalfW + 0.028 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`canopy_post_${tag}`,
                [sgn * postXOff, deckCenterY - 0.04 * S, postZ],
                [sgn * postXOff, L.canopyY - 0.02 * S, postZ],
                L.rCanopyPost, matFrame, { parent: canopyGroup, embed: 0.016 * S }
            );
            makeStrutBetween(`canopy_clamp_${tag}`,
                [sgn * L.seatHalfW, deckCenterY, -L.seatRearZ],
                [sgn * postXOff, deckCenterY, postZ],
                0.016 * S, matMetal, { parent: canopyGroup, embed: 0.014 * S }
            );
            makeStrutBetween(`canopy_spreader_${tag}`,
                [sgn * postXOff, L.canopyY - 0.24 * S, postZ],
                [sgn * postXOff, L.canopyY - 0.02 * S, L.seatFrontZ + 0.12 * S],
                0.013 * S, matMetal, { parent: canopyGroup, embed: 0.014 * S }
            );
        }

        const canopyRoof = markNamedPart(makeMesh('canopy_roof_shell',
            makeCurvedPatch(L.canopyW, L.canopyD, 0.032 * S, 0.28 / S, 0.10 / S, { segX: 14, segY: 10, oval: 0.06 }),
            matCanopy
        ));
        canopyRoof.rotation.x = Math.PI * 0.5 + 0.08;
        canopyRoof.position.set(0, L.canopyY + 0.02 * S, 0.06 * S);
        canopyGroup.add(canopyRoof);

        // Top-down structural ribs & front trim valance
        for (const rx of [-0.26, 0, 0.26]) {
            const rib = makeMesh(`canopy_top_rib_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, makeRoundedBox(0.024 * S, 0.016 * S, L.canopyD * 0.88, 0.005 * S, 1, 2.5), matFrame);
            rib.position.set(rx * S, L.canopyY + 0.046 * S - Math.abs(rx) * 0.055 * S, 0.06 * S);
            rib.rotation.x = 0.08;
            canopyGroup.add(rib);
        }

        const valanceF = makeMesh('canopy_front_valance', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW * 0.94, 0.095 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matFrame);
        valanceF.position.set(0, L.canopyY - 0.055 * S, 0.06 * S + L.canopyD * 0.46);
        const readingBar = makeMesh('canopy_reading_led', makeRoundedBox(0.28 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.5), matGlow, false);
        readingBar.position.set(0, L.canopyY - 0.028 * S, 0.08 * S);
        canopyGroup.add(valanceF, readingBar);

        canopyTopY = L.canopyY + 0.065 * S;
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', tabletOff, [L.tabletW * 0.5 + 0.012 * S, L.tabletThick * 0.5 + 0.008 * S, 0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('cup_slot', animGroup, [cupX, armY - 0.05 * S, cupZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, canopyTopY, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(frameGroup, { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([seatDeck, seatCushion, backrest, headrest], { name: 'col_seat_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}