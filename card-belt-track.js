// Asset: card_belt_track | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// 8m Modular Arcade Playing-Card Conveyor Belt Track with Scrolling Boost Strip & Card Arch Gantry
export const meta = {
    id: 'card_belt_track',
    name: 'Card Belt Track',
    pack: 'casual_minigame_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'conveyor_belt_track', 'tiling_surface'],
    sceneTags: ['track', 'card', 'conveyor', 'belt', 'arcade', 'minigame', 'modular', 'coaster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_casino', options: ['royal_casino', 'neon_arcade', 'pastel_party'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        slatCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasCardGantry: { type: 'boolean', group: 'structure', default: true },
        hasSideBumpers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Royal Casino Belt', values: { colorway: 'royal_casino', accentColor: '', curbHeight: 0.24, slatCount: 6, hasCardGantry: true, hasSideBumpers: true, nightMode: false } },
        compact_min: { label: 'Open Low-Curb Belt', values: { colorway: 'royal_casino', accentColor: '', curbHeight: 0.16, slatCount: 4, hasCardGantry: false, hasSideBumpers: false, nightMode: false } },
        grand_max: { label: 'Grand Party Gantry', values: { colorway: 'pastel_party', accentColor: '#FF9E2C', curbHeight: 0.34, slatCount: 8, hasCardGantry: true, hasSideBumpers: true, nightMode: false } },
        night_or_state: { label: 'Neon Night Run', values: { colorway: 'neon_arcade', accentColor: '#00E5FF', curbHeight: 0.26, slatCount: 6, hasCardGantry: true, hasSideBumpers: true, nightMode: true } },
        alt_silhouette: { label: 'Pastel Bumper Lane', values: { colorway: 'pastel_party', accentColor: '#FF3B6B', curbHeight: 0.22, slatCount: 5, hasCardGantry: false, hasSideBumpers: true, nightMode: false } }
    },
    relatedAssets: ['card_boost_gate_prop', 'playing_card_spinner_obstacle', 'arcade_dice_launcher_prop', 'casino_chip_bridge_track'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_casino', 'neon_arcade', 'pastel_party'], 'royal_casino');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.16, 0.34, 0.24);
    const slatCount = clampInt(options.slatCount, 4, 8, 6);
    const hasCardGantry = options.hasCardGantry !== undefined ? Boolean(options.hasCardGantry) : true;
    const hasSideBumpers = options.hasSideBumpers !== undefined ? Boolean(options.hasSideBumpers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, slatCount, hasCardGantry, hasSideBumpers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_casino: {
            belt: '#1F5C42', slat: '#2A3038', curb: '#2E3440', bumperA: '#C93B4B', bumperB: '#FFF6E5',
            metal: '#D4A24C', steel: '#B8C4D0', card: '#FFF6E5', suitRed: '#D6384B', suitDark: '#232832', glow: '#FF9E2C'
        },
        neon_arcade: {
            belt: '#1E2433', slat: '#30384A', curb: '#262B38', bumperA: '#2F6FD6', bumperB: '#FF3B6B',
            metal: '#B8C4D0', steel: '#7A889B', card: '#EEF5FB', suitRed: '#FF3B6B', suitDark: '#1A202C', glow: '#00E5FF'
        },
        pastel_party: {
            belt: '#3B7EA8', slat: '#2D4F6C', curb: '#EFE5D4', bumperA: '#FF6B7A', bumperB: '#FFD166',
            metal: '#E2B45A', steel: '#C2CDD8', card: '#FFF9EE', suitRed: '#E6495C', suitDark: '#364152', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_casino;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        beltW: 4.8,
        curbW: 1.6,
        deckH: 0.22,
        curbH: curbHeight,
        curbTopY: 0.22 + curbHeight,
        boostW: 1.48,
        boostTopY: 0.24,
        slatLaneX: 1.48,
        slatW: 1.24,
        slatH: 0.026,
        slatD: 0.24,
        rRoller: 0.14,
        bumperX: 3.74,
        bumperPostH: 0.56,
        bumperBeamY: 0.22 + curbHeight + 0.42,
        gantryX: 3.16,
        gantryPillarH: 2.86,
        gantryBeamW: 6.96,
        gantryBeamH: 0.54,
        gantryBeamD: 0.58,
        gantryBeamY: 0.22 + curbHeight + 2.86,
        cardW: 0.72,
        cardH: 1.02,
        cardD: 0.08,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBelt = makeMat('mat_belt_surface', 'primary_surface', {
        color: pal.belt, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matSlat = makeMat('mat_belt_slat', 'secondary_trim', {
        color: pal.slat, roughness: 0.72, metalness: 0.06, microTexture: true, microKind: 'rubber'
    });
    const matCurb = makeMat('mat_track_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.80, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
    });
    const matBumperA = makeMat('mat_bumper_primary', 'cloth_accent', {
        color: pal.bumperA, roughness: 0.44, metalness: 0.04
    });
    const matBumperB = makeMat('mat_bumper_secondary', 'secondary_trim', {
        color: pal.bumperB, roughness: 0.46, metalness: 0.04
    });
    const matMetal = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCard = makeMat('mat_card_body', 'primary_surface', {
        color: pal.card, roughness: 0.34, metalness: 0.04
    });
    const matGlow = makeMat('mat_track_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    const matBoostDecal = makeCanvasDecal('mat_boost_strip_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(18, 24, 34, 0.72)';
        ctx.fillRect(16, 0, w - 32, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 6, w - 44, h - 12);
        const rows = 5;
        const stepH = h / rows;
        const suits = ['\u2660', '\u2665', '\u2666', '\u2663'];
        for (let i = 0; i < rows; i++) {
            const cy = (i + 0.5) * stepH;
            ctx.strokeStyle = i % 2 === 0 ? glowHex : pal.bumperB;
            ctx.lineWidth = 18;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(w * 0.22, cy + 28);
            ctx.lineTo(w * 0.50, cy - 28);
            ctx.lineTo(w * 0.78, cy + 28);
            ctx.stroke();

            ctx.fillStyle = (i % 2 === 1) ? pal.suitRed : pal.bumperB;
            ctx.font = 'bold 42px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(suits[i % 4], w * 0.50, cy + 22, w * 0.45);
        }
    }, {
        width: 256, height: 512, roughness: 0.28, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    registerMaterialEffect(matBoostDecal, { scrollUV: [0, -0.42] });

    const matGantryDecal = makeCanvasDecal('mat_gantry_banner_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181E29';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 12;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.suitRed;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('\u2665  \u2666', w * 0.14, h * 0.52, w * 0.22);
        ctx.fillStyle = '#EEF5FB';
        ctx.fillText('\u2660  \u2663', w * 0.86, h * 0.52, w * 0.22);
        ctx.fillStyle = glowHex;
        ctx.font = '900 58px sans-serif';
        ctx.fillText('CARD BELT', w * 0.50, h * 0.52, w * 0.52);
    }, {
        width: 512, height: 128, roughness: 0.24, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const cardSpecs = [
        { name: 'ace_spade', rank: 'A', suit: '\u2660', isRed: false, x: -0.82, rotZ: 0.16, yOff: -0.04 },
        { name: 'king_heart', rank: 'K', suit: '\u2665', isRed: true, x: 0.0, rotZ: 0.0, yOff: 0.06 },
        { name: 'queen_diamond', rank: 'Q', suit: '\u2666', isRed: true, x: 0.82, rotZ: -0.16, yOff: -0.04 }
    ];

    const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.bumperA;
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.55)';
        ctx.lineWidth = 4;
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 3; c++) {
                const cx = 64 + c * 64;
                const cy = 72 + r * 72;
                ctx.beginPath();
                ctx.moveTo(cx, cy - 22);
                ctx.lineTo(cx + 18, cy);
                ctx.lineTo(cx, cy + 22);
                ctx.lineTo(cx - 18, cy);
                ctx.closePath();
                ctx.stroke();
            }
        }
    }, { width: 256, height: 356, roughness: 0.36, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_casino;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_belt_surface) matByName.mat_belt_surface.color.set(p.belt);
        if (matByName.mat_belt_slat) matByName.mat_belt_slat.color.set(p.slat);
        if (matByName.mat_track_curb) matByName.mat_track_curb.color.set(p.curb);
        if (matByName.mat_bumper_primary) matByName.mat_bumper_primary.color.set(p.bumperA);
        if (matByName.mat_bumper_secondary) matByName.mat_bumper_secondary.color.set(p.bumperB);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.metal);
        if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
        if (matByName.mat_card_body) matByName.mat_card_body.color.set(p.card);
        if (matByName.mat_track_glow) {
            matByName.mat_track_glow.color.set(g);
            setDayEmissive(matByName.mat_track_glow, g, 0.28);
            setNightEmissive(matByName.mat_track_glow, g, 1.48);
        }
        if (matByName.mat_boost_strip_decal) {
            setDayEmissive(matByName.mat_boost_strip_decal, g, 0.22);
            setNightEmissive(matByName.mat_boost_strip_decal, g, 1.15);
        }
        if (matByName.mat_gantry_banner_decal) {
            setDayEmissive(matByName.mat_gantry_banner_decal, g, 0.20);
            setNightEmissive(matByName.mat_gantry_banner_decal, g, 1.05);
        }
    });

    // Primary conveyor belt deck slab (flush Z seams)
    const beltDeck = markNamedPart(makeMesh(
        'belt_deck_slab',
        makeRoundedBox(L.beltW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matBelt
    ));
    beltDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(beltDeck);

    // Center raised boost-strip carrier with scrolling 512px decal
    const boostStrip = markNamedPart(makeMesh(
        'belt_boost_strip',
        makeRoundedBox(L.boostW, 0.028, L.snap, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matSlat
    ));
    boostStrip.position.set(0, L.deckH + 0.006, 0);
    animGroup.add(boostStrip);

    mountSurfaceDecal('belt_boost_decal', boostStrip, matBoostDecal, [L.boostW * 0.90, L.snap * 0.96], {
        face: '+y', surfaceOffset: 0.0045
    });

    // Raised solid conveyor slats along left & right belt lanes (no polygonOffset)
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slatW, L.slatH, L.slatD, 0.006, 1, L.smooth));
    const slatStep = L.snap / slatCount;
    for (let i = 0; i < slatCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * slatStep;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const slat = makeMesh(`belt_slat_${tag}_${i + 1}`, slatGeo, matSlat);
            slat.position.set(sgn * L.slatLaneX, L.deckH + 0.004, sz);
            animGroup.add(slat);
        }
    }
    slatGeo.dispose();

    // Shared geometries for side curbs, roller pods, grates, beacons & bumpers
    const edgeRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.036, L.snap, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const curbBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.056, 0.72, 0.012, 1, L.smooth));
    const grateGeo = makeRecessedPanel(0.62, 0.06, 0.96, 0.05, 0.042, 0.008, { upAxis: '+y' });
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, 0.56, 0.018, 1, L.smooth));
    const rollerGeo = makeLatheProfile([
        [0, -0.22], [L.rRoller * 0.86, -0.22], [L.rRoller, -0.18],
        [L.rRoller, 0.18], [L.rRoller * 0.86, 0.22], [0, 0.22]
    ], lodSeg(10, 8));
    const rollerCapGeo = makeLatheProfile([
        [0, 0], [0.075, 0], [0.075, 0.045], [0.055, 0.065], [0, 0.065]
    ], lodSeg(8, 6));
    const beaconGeo = makeRoundedBox(0.08, 0.026, 0.14, 0.006, 1, 2.4);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.bumperPostH, 0.14, 0.020, 1, L.smooth));
    const postCapGeo = makeBeveledExtrude([[0, 0.08], [0.08, 0], [0, -0.08], [-0.08, 0]], 0.05, 0.008, { axis: 'y', bevelSegments: 2 });
    const bumperRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.18, L.snap, 0.024, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const bumperGlowGeo = makeRoundedBox(0.024, 0.056, L.snap, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbCenterX = sgn * (L.beltW * 0.5 + L.curbW * 0.5);

        const curbMesh = markNamedPart(makeMesh(
            `track_curb_${tag}`,
            makeRoundedBox(L.curbW, L.curbTopY, L.snap, 0.022, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matCurb
        ));
        curbMesh.position.set(curbCenterX, L.curbTopY * 0.5, 0);
        animGroup.add(curbMesh);

        const edgeRail = makeMesh(`belt_edge_rail_${tag}`, edgeRailGeo, matSteel);
        edgeRail.position.set(sgn * (L.beltW * 0.5 - 0.08), L.deckH + 0.006, 0);
        animGroup.add(edgeRail);

        // Alternating arcade curb apex blocks along the inner curb edge
        for (let b = 0; b < 8; b++) {
            const bz = -L.snap * 0.5 + (b + 0.5) * 1.0;
            const blockMat = (b + (sgn > 0 ? 0 : 1)) % 2 === 0 ? matBumperA : matBumperB;
            const blk = makeMesh(`curb_apex_block_${tag}_${b + 1}`, curbBlockGeo, blockMat);
            blk.position.set(sgn * (L.beltW * 0.5 + 0.16), L.curbTopY + 0.016, bz);
            animGroup.add(blk);
        }

        // Recessed service grate (offset asymmetrically front/back on opposite sides)
        const grate = markNamedPart(makeMesh(`curb_service_grate_${tag}`, grateGeo, matSteel));
        grate.position.set(sgn * (L.beltW * 0.5 + L.curbW * 0.56), L.curbTopY - 0.012, sgn * 1.65);
        animGroup.add(grate);

        // Conveyor drive roller housings & tension drums
        for (const [ri, rz] of [-2.65, 2.65].entries()) {
            const hX = sgn * (L.beltW * 0.5 + 0.62);
            const housing = markNamedPart(makeMesh(`roller_housing_${tag}_${ri + 1}`, housingGeo, matSlat));
            housing.position.set(hX, L.curbTopY + 0.09, rz);
            animGroup.add(housing);

            const roller = makeMesh(`drive_roller_${tag}_${ri + 1}`, rollerGeo, matSteel);
            roller.rotation.z = Math.PI * 0.5;
            roller.position.set(hX - sgn * 0.06, L.curbTopY + 0.14, rz);
            animGroup.add(roller);

            const cap = makeMesh(`roller_cap_${tag}_${ri + 1}`, rollerCapGeo, matMetal);
            cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            cap.position.set(hX + sgn * 0.21, L.curbTopY + 0.14, rz);
            animGroup.add(cap);
        }

        // Edge guide glow beacons synced with slat count
        for (let i = 0; i < slatCount; i++) {
            const bz = -L.snap * 0.5 + (i + 0.5) * slatStep;
            const beacon = makeMesh(`guide_beacon_${tag}_${i + 1}`, beaconGeo, matGlow, false);
            beacon.position.set(sgn * (L.beltW * 0.5 - 0.08), L.deckH + 0.028, bz);
            animGroup.add(beacon);
        }

        // Optional side arcade bumper barriers
        if (hasSideBumpers) {
            for (const [pi, pz] of [-3.0, -1.0, 1.0, 3.0].entries()) {
                const post = makeMesh(`bumper_post_${tag}_${pi + 1}`, postGeo, matSteel);
                post.position.set(sgn * L.bumperX, L.curbTopY + L.bumperPostH * 0.5 - 0.04, pz);
                animGroup.add(post);

                const cap = makeMesh(`bumper_post_cap_${tag}_${pi + 1}`, postCapGeo, matMetal);
                cap.position.set(sgn * L.bumperX, L.curbTopY + L.bumperPostH - 0.02, pz);
                animGroup.add(cap);
            }

            const rail = markNamedPart(makeMesh(`bumper_rail_${tag}`, bumperRailGeo, matBumperA));
            rail.position.set(sgn * (L.bumperX - 0.08), L.bumperBeamY, 0);
            animGroup.add(rail);

            const glowStrip = makeMesh(`bumper_neon_strip_${tag}`, bumperGlowGeo, matGlow, false);
            glowStrip.position.set(sgn * (L.bumperX - 0.146), L.bumperBeamY, 0);
            animGroup.add(glowStrip);
        }
    }

    edgeRailGeo.dispose(); curbBlockGeo.dispose(); grateGeo.dispose();
    housingGeo.dispose(); rollerGeo.dispose(); rollerCapGeo.dispose(); beaconGeo.dispose();
    postGeo.dispose(); postCapGeo.dispose(); bumperRailGeo.dispose(); bumperGlowGeo.dispose();

    // Optional Hero Playing-Card Arch Gantry
    if (hasCardGantry) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.24, 0.68, 0.024, 1, L.smooth));
        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, L.gantryPillarH, 0.50, 0.032, 1, L.smooth));
        const pillarLightGeo = makeRoundedBox(0.032, L.gantryPillarH * 0.72, 0.08, 0.008, 1, 2.4);
        const finialGeo = makeLatheProfile([
            [0, 0], [0.16, 0], [0.18, 0.08], [0.12, 0.22], [0.04, 0.30], [0, 0.32]
        ], lodSeg(10, 8));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matSlat));
            plinth.position.set(sgn * L.gantryX, L.curbTopY + 0.09, 0);
            animGroup.add(plinth);

            const pillar = markNamedPart(makeMesh(`gantry_pillar_${tag}`, pillarGeo, matBumperA));
            pillar.position.set(sgn * L.gantryX, L.curbTopY + L.gantryPillarH * 0.5 - 0.02, 0);
            animGroup.add(pillar);

            const pLight = makeMesh(`gantry_pillar_light_${tag}`, pillarLightGeo, matGlow, false);
            pLight.position.set(sgn * (L.gantryX - 0.215), L.curbTopY + L.gantryPillarH * 0.5, 0);
            animGroup.add(pLight);

            const finial = makeMesh(`gantry_finial_${tag}`, finialGeo, matMetal);
            finial.position.set(sgn * (L.gantryX + 0.14), L.gantryBeamY + L.gantryBeamH * 0.5 - 0.02, 0);
            animGroup.add(finial);
        }

        const headerBeam = markNamedPart(makeMesh(
            'gantry_header_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.gantryBeamW, L.gantryBeamH, L.gantryBeamD, 0.036, 1, L.smooth)),
            matCurb
        ));
        headerBeam.position.set(0, L.gantryBeamY, 0);
        animGroup.add(headerBeam);

        const headerCrown = markNamedPart(makeMesh(
            'gantry_header_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(L.gantryBeamW - 0.36, 0.12, L.gantryBeamD - 0.10, 0.020, 1, L.smooth)),
            matMetal
        ));
        headerCrown.position.set(0, L.gantryBeamY + L.gantryBeamH * 0.5 + 0.04, 0);
        animGroup.add(headerCrown);

        // Front & back 512px arcade marquee banners
        mountSurfaceDecal('gantry_banner_front', headerBeam, matGantryDecal, [L.gantryBeamW * 0.72, L.gantryBeamH * 0.78], {
            face: '+z', surfaceOffset: 0.005
        });
        mountSurfaceDecal('gantry_banner_back', headerBeam, matGantryDecal, [L.gantryBeamW * 0.72, L.gantryBeamH * 0.78], {
            face: '-z', surfaceOffset: 0.005
        });

        // 3 Sculpted Oversized Playing Cards fanned atop the gantry crown
        const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.022, 1, L.smooth));
        for (const spec of cardSpecs) {
            const cardFaceMat = makeCanvasDecal(`mat_card_face_${spec.name}`, (ctx, w, h) => {
                ctx.clearRect(0, 0, w, h);
                ctx.fillStyle = pal.card;
                ctx.fillRect(10, 10, w - 20, h - 20);
                ctx.strokeStyle = pal.metal;
                ctx.lineWidth = 8;
                ctx.strokeRect(16, 16, w - 32, h - 32);
                const ink = spec.isRed ? pal.suitRed : pal.suitDark;
                ctx.fillStyle = ink;
                ctx.font = '900 46px sans-serif';
                ctx.textAlign = 'left';
                ctx.textBaseline = 'top';
                ctx.fillText(spec.rank, 28, 26, 64);
                ctx.font = 'bold 38px sans-serif';
                ctx.fillText(spec.suit, 28, 72, 64);
                ctx.font = 'bold 124px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(spec.suit, w * 0.50, h * 0.54, w * 0.72);
            }, { width: 256, height: 356, roughness: 0.30, metalness: 0.04 });

            const cardMesh = markNamedPart(makeMesh(`gantry_card_${spec.name}`, cardGeo, matCard));
            cardMesh.position.set(spec.x, L.gantryBeamY + L.gantryBeamH * 0.5 + L.cardH * 0.44 + spec.yOff, 0);
            cardMesh.rotation.z = spec.rotZ;
            animGroup.add(cardMesh);

            mountSurfaceDecal(`gantry_card_front_${spec.name}`, cardMesh, cardFaceMat, [L.cardW * 0.88, L.cardH * 0.88], {
                face: '+z', surfaceOffset: 0.0045
            });
            mountSurfaceDecal(`gantry_card_back_${spec.name}`, cardMesh, matCardBackDecal, [L.cardW * 0.88, L.cardH * 0.88], {
                face: '-z', surfaceOffset: 0.0045
            });
        }
        cardGeo.dispose();

        // Localized marquee glow bulbs under the gantry header
        const bulbGeo = makeRoundedBox(0.10, 0.06, 0.10, 0.018, 1, 2.2);
        for (let i = 0; i < 7; i++) {
            const bx = -2.4 + i * 0.8;
            const bulb = makeMesh(`gantry_marquee_bulb_${i + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, L.gantryBeamY - L.gantryBeamH * 0.5 - 0.015, 0);
            animGroup.add(bulb);
        }
        bulbGeo.dispose();
        plinthGeo.dispose(); pillarGeo.dispose(); pillarLightGeo.dispose(); finialGeo.dispose();
    }

    // Standard modular road/track sockets
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.boostTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    // Analytical colliders (1-4 total)
    addCollider({
        name: 'col_track_deck', type: 'box', parentNode: animGroup,
        center: [0, L.curbTopY * 0.5, 0], halfExtents: [L.snap * 0.5, L.curbTopY * 0.5, L.snap * 0.5], layer: 'terrain'
    });
    if (hasSideBumpers) {
        addCollider({
            name: 'col_bumper_l', type: 'box', parentNode: animGroup,
            center: [L.bumperX - 0.05, L.curbTopY + 0.30, 0], halfExtents: [0.16, 0.32, L.snap * 0.5], layer: 'architecture'
        });
        addCollider({
            name: 'col_bumper_r', type: 'box', parentNode: animGroup,
            center: [-(L.bumperX - 0.05), L.curbTopY + 0.30, 0], halfExtents: [0.16, 0.32, L.snap * 0.5], layer: 'architecture'
        });
    }
    if (hasCardGantry) {
        addCollider({
            name: 'col_gantry_header', type: 'box', parentNode: animGroup,
            center: [0, L.gantryBeamY + 0.25, 0], halfExtents: [L.gantryBeamW * 0.5, 0.52, L.gantryBeamD * 0.5], layer: 'architecture'
        });
    } else if (!hasSideBumpers) {
        addAutoCollider(beltDeck, { name: 'col_belt_surface', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}