// Asset: roller_coaster_track | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Modular 8m elevated amusement park tubular-steel roller coaster track with box-spine,
// U-cradle cross-ties, scrolling boost pad, maintenance catwalk, and carnival marquee gantry.

export const meta = {
    id: 'roller_coaster_track',
    name: 'Amusement Park Roller Coaster Track',
    pack: 'casual_minigame_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'coaster_rail_spine', 'boost_pad_strip'],
    sceneTags: ['roller_coaster', 'amusement_park', 'coaster', 'track', 'theme_park', 'modular', 'arcade'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_crimson', options: ['carnival_crimson', 'galactic_cyan', 'wooden_classic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trackElevation: { type: 'number', group: 'proportion', default: 1.6, min: 1.0, max: 2.4, step: 0.2 },
        tieCount: { type: 'number', group: 'structure', default: 9, min: 6, max: 12, step: 1 },
        hasCatwalk: { type: 'boolean', group: 'structure', default: true },
        hasBoostArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Carnival Launch Track',
            values: { colorway: 'carnival_crimson', accentColor: '', trackElevation: 1.6, tieCount: 9, hasCatwalk: true, hasBoostArch: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Rail Span',
            values: { colorway: 'carnival_crimson', accentColor: '', trackElevation: 1.0, tieCount: 6, hasCatwalk: false, hasBoostArch: false, nightMode: false }
        },
        grand_max: {
            label: 'High Launch Gantry',
            values: { colorway: 'galactic_cyan', accentColor: '', trackElevation: 2.4, tieCount: 12, hasCatwalk: true, hasBoostArch: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Carnival Night',
            values: { colorway: 'galactic_cyan', accentColor: '#00E5FF', trackElevation: 1.8, tieCount: 10, hasCatwalk: true, hasBoostArch: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Classic Timber Spine',
            values: { colorway: 'wooden_classic', accentColor: '#FF9E2C', trackElevation: 1.4, tieCount: 8, hasCatwalk: true, hasBoostArch: false, nightMode: false }
        }
    },
    relatedAssets: ['roller_coaster_car', 'roller_coaster_banked_turn', 'carnival_ferris_wheel', 'theme_park_ticket_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_crimson', 'galactic_cyan', 'wooden_classic'], 'carnival_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trackElevation = clamp(options.trackElevation, 1.0, 2.4, 1.6);
    const tieCount = clampInt(options.tieCount, 6, 12, 9);
    const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
    const hasBoostArch = options.hasBoostArch !== undefined ? Boolean(options.hasBoostArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trackElevation, tieCount, hasCatwalk, hasBoostArch, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carnival_crimson: {
            concrete: '#6F7782', curb: '#E8DFD1', rail: '#C93B4B', spine: '#B8C4D0',
            pillar: '#2F6FD6', safety: '#F2B830', hardware: '#3A414A',
            archBg: '#1C2538', glow: '#FF9E2C'
        },
        galactic_cyan: {
            concrete: '#2C333F', curb: '#4A5568', rail: '#2F6FD6', spine: '#A7B6C8',
            pillar: '#39465C', safety: '#00C2D1', hardware: '#242A33',
            archBg: '#131A2A', glow: '#00E5FF'
        },
        wooden_classic: {
            concrete: '#7A7D7A', curb: '#D9C7A3', rail: '#9C6B3F', spine: '#6E4726',
            pillar: '#855834', safety: '#D4A24C', hardware: '#3E4248',
            archBg: '#3D2716', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseW: 5.0,
        baseH: 0.16,
        curbW: 0.34,
        curbH: 0.24,
        trackY: trackElevation,
        gaugeHalf: 0.68,
        rRail: 0.068,
        spineW: 0.44,
        spineH: 0.34,
        spineY: trackElevation - 0.30,
        boostDeckW: 0.84,
        boostDeckH: 0.06,
        boostDeckY: trackElevation - 0.09,
        catwalkW: 0.88,
        catwalkH: 0.09,
        catwalkX: 1.42,
        catwalkY: trackElevation - 0.16,
        railPostH: 0.96,
        archSpanHalfX: 2.08,
        archClearY: trackElevation + 2.38,
        archSignW: 3.50,
        archSignH: 0.70,
        archSignD: 0.34,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_coaster_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCurb = makeMat('mat_coaster_curb', 'secondary_trim', {
        color: pal.curb, roughness: 0.72, metalness: 0.04
    });
    const matRail = makeMat('mat_coaster_rail', 'primary_surface', {
        color: pal.rail, roughness: colorway === 'wooden_classic' ? 0.66 : 0.30,
        metalness: colorway === 'wooden_classic' ? 0.06 : 0.44,
        hdrMetalness: colorway === 'wooden_classic' ? 0.10 : 0.80,
        microTexture: colorway === 'wooden_classic', microKind: colorway === 'wooden_classic' ? 'wood' : 'metal'
    });
    const matSpine = makeMat('mat_coaster_spine', 'metal_hardware', {
        color: pal.spine, roughness: colorway === 'wooden_classic' ? 0.72 : 0.26,
        metalness: colorway === 'wooden_classic' ? 0.05 : 0.56,
        hdrMetalness: colorway === 'wooden_classic' ? 0.08 : 0.88,
        microTexture: true, microKind: colorway === 'wooden_classic' ? 'wood' : 'metal'
    });
    const matPillar = makeMat('mat_coaster_pillar', 'secondary_trim', {
        color: pal.pillar, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.54
    });
    const matSafety = makeMat('mat_coaster_safety', 'cloth_accent', {
        color: pal.safety, roughness: 0.44, metalness: 0.14
    });
    const matHardware = makeMat('mat_coaster_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_coaster_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBoostDecal = makeCanvasDecal('mat_coaster_boost_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B2230';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38465C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 6, w - 20, h - 12);
        const chevCount = 6;
        const stepY = h / chevCount;
        for (let i = 0; i < chevCount; i++) {
            const cy = i * stepY + stepY * 0.55;
            ctx.beginPath();
            ctx.moveTo(w * 0.16, cy + stepY * 0.26);
            ctx.lineTo(w * 0.50, cy - stepY * 0.24);
            ctx.lineTo(w * 0.84, cy + stepY * 0.26);
            ctx.lineTo(w * 0.84, cy + stepY * 0.06);
            ctx.lineTo(w * 0.50, cy - stepY * 0.44);
            ctx.lineTo(w * 0.16, cy + stepY * 0.06);
            ctx.closePath();
            ctx.fillStyle = i % 2 === 0 ? glowHex : '#FFF6E5';
            ctx.fill();
        }
    }, {
        width: 256, height: 512, roughness: 0.32, metalness: 0.12,
        transparent: false, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    registerMaterialEffect(matBoostDecal, { scrollUV: [0, -1.15] });

    const matMarqueeDecal = makeCanvasDecal('mat_coaster_marquee_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.archBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.safety;
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.rail;
        ctx.fillRect(28, 28, w - 56, 26);
        ctx.fillRect(28, h - 54, w - 56, 26);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TURBO COASTER', w * 0.5, h * 0.44, w - 84);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('>> LAUNCH ZONE >>', w * 0.5, h * 0.72, w - 100);
    }, {
        width: 512, height: 256, roughness: 0.28, metalness: 0.10,
        transparent: false, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.75 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coaster_concrete) matByName.mat_coaster_concrete.color.set(p.concrete);
        if (matByName.mat_coaster_curb) matByName.mat_coaster_curb.color.set(p.curb);
        if (matByName.mat_coaster_rail) matByName.mat_coaster_rail.color.set(p.rail);
        if (matByName.mat_coaster_spine) matByName.mat_coaster_spine.color.set(p.spine);
        if (matByName.mat_coaster_pillar) matByName.mat_coaster_pillar.color.set(p.pillar);
        if (matByName.mat_coaster_safety) matByName.mat_coaster_safety.color.set(p.safety);
        if (matByName.mat_coaster_hardware) matByName.mat_coaster_hardware.color.set(p.hardware);
        if (matByName.mat_coaster_glow) {
            matByName.mat_coaster_glow.color.set(g);
            setDayEmissive(matByName.mat_coaster_glow, g, 0.25);
            setNightEmissive(matByName.mat_coaster_glow, g, 1.55);
        }
        if (matByName.mat_coaster_boost_decal) {
            setDayEmissive(matByName.mat_coaster_boost_decal, g, 0.18);
            setNightEmissive(matByName.mat_coaster_boost_decal, g, 0.95);
        }
        if (matByName.mat_coaster_marquee_decal) {
            setDayEmissive(matByName.mat_coaster_marquee_decal, g, 0.12);
            setNightEmissive(matByName.mat_coaster_marquee_decal, g, 0.75);
        }
    });

    // 1. Ground Park Promenade Slab & Safety Border Curbs (exact 8.000m flush Z seams)
    const baseSlab = markNamedPart(makeMesh(
        'coaster_base_slab',
        makeRoundedBox(L.baseW, L.baseH, L.snap, 0.02, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matConcrete
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const curbGeo = makeRoundedBox(L.curbW, L.curbH, L.snap, 0.024, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] });
    const stripeGeo = makeRoundedBox(0.10, 0.02, L.snap - 0.04, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`coaster_border_curb_${tag}`, curbGeo, matCurb));
        curb.position.set(sgn * (L.baseW * 0.5 - L.curbW * 0.5 + 0.02), L.curbH * 0.5, 0);
        animGroup.add(curb);

        const safetyLine = makeMesh(`coaster_promenade_stripe_${tag}`, stripeGeo, matSafety);
        safetyLine.position.set(sgn * (L.baseW * 0.5 - L.curbW - 0.16), L.baseH + 0.01, 0);
        animGroup.add(safetyLine);
    }
    curbGeo.dispose();
    stripeGeo.dispose();

    // 2. Primary Track Superstructure: Box-Girder Spine, Twin Tubular Rails & Boost Deck
    const spineMesh = markNamedPart(makeMesh(
        'coaster_box_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, L.snap, 0.036, { segments: 2, smoothness: L.smoothness, flatAxes: ['z'] })),
        matSpine
    ));
    spineMesh.position.set(0, L.spineY, 0);
    animGroup.add(spineMesh);

    const railGeo = makeTaperedTube([[0, 0, -L.halfSnap], [0, 0, L.halfSnap]], L.rRail, 2, 10, { capEnds: true });
    const guideGeo = makeTaperedTube([[0, 0, -L.halfSnap], [0, 0, L.halfSnap]], 0.032, 2, 8, { capEnds: true });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`coaster_running_rail_${tag}`, railGeo, matRail));
        rail.position.set(sgn * L.gaugeHalf, L.trackY, 0);
        animGroup.add(rail);

        const guide = makeMesh(`coaster_guide_rail_${tag}`, guideGeo, matHardware);
        guide.position.set(sgn * (L.gaugeHalf - 0.15), L.trackY - 0.08, 0);
        animGroup.add(guide);
    }
    railGeo.dispose();
    guideGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineW + 0.12, L.spineH + 0.10, 0.07, 0.014, 1, 2.6));
    for (const [idx, fz] of [-(L.halfSnap - 0.045), L.halfSnap - 0.045].entries()) {
        const flange = makeMesh(`coaster_spine_flange_${idx + 1}`, flangeGeo, matHardware);
        flange.position.set(0, L.spineY, fz);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const boostDeck = markNamedPart(makeMesh(
        'coaster_boost_deck',
        makeRoundedBox(L.boostDeckW, L.boostDeckH, L.snap - 0.12, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matHardware
    ));
    boostDeck.position.set(0, L.boostDeckY, 0);
    animGroup.add(boostDeck);

    mountSurfaceDecal('coaster_boost_pad_decal', boostDeck, matBoostDecal, [0.68, 7.2], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, parent: animGroup
    });

    // Raised LIM propulsion fins flanking the boost strip (solid >= 0.024m, zero polygonOffset)
    const finGeo = makeRoundedBox(0.045, 0.034, 0.42, 0.006, 1, 2.6);
    for (const [fi, fz] of [-2.8, -1.4, 0, 1.4, 2.8].entries()) {
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`coaster_lim_fin_${sgn > 0 ? 'l' : 'r'}_${fi + 1}`, finGeo, matSafety);
            fin.position.set(sgn * 0.41, L.boostDeckY + L.boostDeckH * 0.5 + 0.014, fz);
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    // 3. Sculpted U-Cradle Steel Cross-Ties (tieCount = 6..12)
    const tiePts = [
        [-L.gaugeHalf - 0.04, 0.02],
        [-L.gaugeHalf + 0.05, 0.02],
        [-0.36, -0.22],
        [0.36, -0.22],
        [L.gaugeHalf - 0.05, 0.02],
        [L.gaugeHalf + 0.04, 0.02],
        [L.gaugeHalf + 0.04, -0.10],
        [0.42, -0.34],
        [-0.42, -0.34],
        [-L.gaugeHalf - 0.04, -0.10]
    ];
    const tieGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tiePts, 0.11, 0.012, {
        cornerRadius: 0.018, cornerSegments: 2, bevelSegments: 1
    }));
    const tieStep = L.snap / tieCount;
    for (let i = 0; i < tieCount; i++) {
        const tz = -L.halfSnap + (i + 0.5) * tieStep;
        const tie = makeMesh(`coaster_cross_tie_${i + 1}`, tieGeo, matRail);
        tie.position.set(0, L.trackY - 0.05, tz);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // 4. Support Columns, Concrete Pedestals & A-Frame Bracing
    const pedGeo = makeRoundedBox(0.68, 0.24, 0.68, 0.025, 1, 2.5);
    const plateGeo = makeRoundedBox(0.46, 0.05, 0.46, 0.008, 1, 2.6);
    const collarGeo = makeRoundedBox(0.56, 0.12, 0.54, 0.016, 1, 2.6);
    const supportZs = [-2.05, 2.05];
    for (const [si, sz] of supportZs.entries()) {
        for (const sgn of [-1, 1]) {
            const tag = `${si + 1}_${sgn > 0 ? 'l' : 'r'}`;
            const footX = sgn * 1.18;
            const ped = makeMesh(`coaster_pedestal_${tag}`, pedGeo, matCurb);
            ped.position.set(footX, L.baseH + 0.10, sz);
            animGroup.add(ped);

            const basePlate = makeMesh(`coaster_baseplate_${tag}`, plateGeo, matHardware);
            basePlate.position.set(footX, L.baseH + 0.24, sz);
            animGroup.add(basePlate);

            makeStrutBetween(
                `coaster_support_leg_${tag}`,
                [footX, L.baseH + 0.24, sz],
                [sgn * 0.16, L.spineY - L.spineH * 0.38, sz],
                [0.105, 0.092],
                matPillar,
                { embed: 0.04, radialSeg: 8, parent: animGroup }
            );
        }
        const collar = makeMesh(`coaster_spine_collar_${si + 1}`, collarGeo, matHardware);
        collar.position.set(0, L.spineY - L.spineH * 0.48, sz);
        animGroup.add(collar);

        makeStrutBetween(
            `coaster_support_crossbar_${si + 1}`,
            [-0.78, L.baseH + (L.spineY - L.baseH) * 0.46, sz],
            [0.78, L.baseH + (L.spineY - L.baseH) * 0.46, sz],
            0.055,
            matSpine,
            { embed: 0.04, radialSeg: 8, parent: animGroup }
        );
    }
    pedGeo.dispose();
    plateGeo.dispose();
    collarGeo.dispose();

    // Asymmetric trackside control box on support 1 (-X side)
    const ctrlBox = markNamedPart(makeMesh('coaster_control_box', makeRoundedBox(0.32, 0.46, 0.26, 0.018, 1, 2.6), matHardware));
    ctrlBox.position.set(-1.34, L.baseH + 0.56, -2.05);
    animGroup.add(ctrlBox);
    const ctrlLed = makeMesh('coaster_control_led', makeRoundedBox(0.06, 0.06, 0.04, 0.008, 1, 2.5), matGlow, false);
    ctrlLed.position.set(-1.34, L.baseH + 0.70, -1.91);
    animGroup.add(ctrlLed);

    // 5. Maintenance Side Catwalk (+X asymmetric side, optional structure knob)
    if (hasCatwalk) {
        const catDeck = markNamedPart(makeMesh(
            'coaster_catwalk_deck',
            makeRoundedBox(L.catwalkW, L.catwalkH, L.snap, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
            matHardware
        ));
        catDeck.position.set(L.catwalkX, L.catwalkY, 0);
        animGroup.add(catDeck);

        const grateGeo = makeRecessedPanel(L.catwalkW - 0.16, 0.04, 1.72, 0.045, 0.026, 0.006, { upAxis: '+y' });
        for (const [gi, gz] of [-2.9, -0.98, 0.98, 2.9].entries()) {
            const grate = makeMesh(`coaster_catwalk_grate_${gi + 1}`, grateGeo, matSpine);
            grate.position.set(L.catwalkX, L.catwalkY + L.catwalkH * 0.5 - 0.012, gz);
            animGroup.add(grate);
        }
        grateGeo.dispose();

        const postX = L.catwalkX + L.catwalkW * 0.5 - 0.06;
        const postGeo = makeRoundedBox(0.055, L.railPostH, 0.055, 0.008, 1, 2.6);
        for (const [pi, pz] of [-3.4, -1.7, 0, 1.7, 3.4].entries()) {
            const post = makeMesh(`coaster_handrail_post_${pi + 1}`, postGeo, matSafety);
            post.position.set(postX, L.catwalkY + L.railPostH * 0.5, pz);
            animGroup.add(post);
        }
        postGeo.dispose();

        const topRailGeo = makeRoundedBox(0.048, 0.048, L.snap, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
        const topRail = markNamedPart(makeMesh('coaster_handrail_top', topRailGeo, matSafety));
        topRail.position.set(postX, L.catwalkY + L.railPostH - 0.03, 0);
        animGroup.add(topRail);

        const midRail = makeMesh('coaster_handrail_mid', topRailGeo, matSafety);
        midRail.position.set(postX, L.catwalkY + L.railPostH * 0.52, 0);
        animGroup.add(midRail);
        topRailGeo.dispose();

        for (const [bi, bz] of [-3.0, -1.0, 1.0, 3.0].entries()) {
            makeStrutBetween(
                `coaster_catwalk_bracket_${bi + 1}`,
                [L.spineW * 0.42, L.spineY - 0.08, bz],
                [L.catwalkX + 0.24, L.catwalkY - 0.02, bz],
                0.045,
                matPillar,
                { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // 6. Hero Carnival Launch Marquee Gantry Arch (optional structure knob)
    if (hasBoostArch) {
        const archSignBox = markNamedPart(makeMesh(
            'coaster_marquee_header',
            bakeConvexEdgeHighlight(makeRoundedBox(L.archSignW, L.archSignH, L.archSignD, 0.045, 2, L.smoothness)),
            matPillar
        ));
        archSignBox.position.set(0, L.archClearY, 0);
        animGroup.add(archSignBox);

        const archCap = makeMesh(
            'coaster_marquee_crown',
            makeRoundedBox(L.archSignW + 0.16, 0.12, L.archSignD + 0.10, 0.028, 1, L.smoothness),
            matRail
        );
        archCap.position.set(0, L.archClearY + L.archSignH * 0.5 + 0.05, 0);
        animGroup.add(archCap);

        mountSurfaceDecal('coaster_marquee_sign_front', archSignBox, matMarqueeDecal, [L.archSignW - 0.24, L.archSignH - 0.14], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, parent: animGroup
        });
        mountSurfaceDecal('coaster_marquee_sign_back', archSignBox, matMarqueeDecal, [L.archSignW - 0.24, L.archSignH - 0.14], {
            face: '-z', shape: 'rect', surfaceOffset: 0.0045, parent: animGroup
        });

        const footGeo = makeRoundedBox(0.46, 0.22, 0.46, 0.024, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const legBaseX = sgn * L.archSpanHalfX;
            const foot = makeMesh(`coaster_arch_foot_${tag}`, footGeo, matHardware);
            foot.position.set(legBaseX, L.baseH + 0.10, 0);
            animGroup.add(foot);

            makeStrutBetween(
                `coaster_arch_column_${tag}`,
                [legBaseX, L.baseH + 0.16, 0],
                [sgn * (L.archSignW * 0.44), L.archClearY - L.archSignH * 0.42, 0],
                [0.11, 0.095],
                matRail,
                { embed: 0.05, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `coaster_arch_brace_${tag}`,
                [legBaseX, L.baseH + 0.16, -0.44],
                [sgn * (L.archSignW * 0.44 + 0.12), L.archClearY * 0.56, 0],
                0.052,
                matSpine,
                { embed: 0.04, radialSeg: 8, parent: animGroup }
            );
        }
        footGeo.dispose();

        // Localized carnival chase bulbs along top crown (watertight lathe domes)
        const bulbGeo = makeLatheProfile([[0, 0], [0.055, 0.01], [0.062, 0.045], [0.042, 0.08], [0, 0.092]], 8);
        for (let bi = 0; bi < 7; bi++) {
            const bx = -1.38 + bi * 0.46;
            const bulb = makeMesh(`coaster_marquee_bulb_${bi + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, L.archClearY + L.archSignH * 0.5 + 0.10, 0);
            animGroup.add(bulb);
        }
        bulbGeo.dispose();
    }

    // 7. Trackside Illuminated Promenade Bollards (-X side balances +X catwalk)
    const bollardGeo = makeRoundedBox(0.16, 0.58, 0.16, 0.028, 1, 2.5);
    const bollardCapGeo = makeLatheProfile([[0, 0], [0.075, 0.01], [0.072, 0.07], [0.045, 0.105], [0, 0.115]], 8);
    for (const [bi, bz] of [-3.0, -1.0, 1.0, 3.0].entries()) {
        const bx = -L.baseW * 0.5 + 0.52;
        const bollard = makeMesh(`coaster_bollard_${bi + 1}`, bollardGeo, matPillar);
        bollard.position.set(bx, L.baseH + 0.27, bz);
        animGroup.add(bollard);

        const cap = makeMesh(`coaster_bollard_lamp_${bi + 1}`, bollardCapGeo, matGlow, false);
        cap.position.set(bx, L.baseH + 0.55, bz);
        animGroup.add(cap);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // 8. Modular Track Port Sockets & Analytical Physics Colliders
    addSocket('entry_port', animGroup, [0, L.trackY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.trackY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(baseSlab, { name: 'col_coaster_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_coaster_track_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.trackY - 0.14, 0],
        halfExtents: [L.gaugeHalf + 0.16, 0.26, L.halfSnap],
        layer: 'architecture'
    });
    if (hasCatwalk) {
        addCollider({
            name: 'col_coaster_catwalk',
            type: 'box',
            parentNode: animGroup,
            center: [L.catwalkX, L.catwalkY + 0.44, 0],
            halfExtents: [L.catwalkW * 0.5, 0.50, L.halfSnap],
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