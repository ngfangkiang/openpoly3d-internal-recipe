// Asset: card_conveyor_track | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Modular 8m arcade card conveyor track with scrolling chevron belt, cushioned bumper rollers & overhead scanner gantry.

export const meta = {
    id: 'card_conveyor_track',
    name: 'Card Conveyor Track',
    pack: 'casual_minigame_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'conveyor_belt'],
    sceneTags: ['track', 'conveyor', 'card', 'arcade', 'minigame', 'modular', 'coaster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcade_candy', options: ['arcade_candy', 'casino_royal', 'cyber_sort'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        slatCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasScannerGantry: { type: 'boolean', group: 'structure', default: true },
        hasSideBumpers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Arcade Card Conveyor',
            values: { colorway: 'arcade_candy', accentColor: '', railHeight: 0.30, slatCount: 6, hasScannerGantry: true, hasSideBumpers: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Low-Rail Belt',
            values: { colorway: 'arcade_candy', accentColor: '', railHeight: 0.22, slatCount: 4, hasScannerGantry: false, hasSideBumpers: false, nightMode: false }
        },
        grand_max: {
            label: 'Royal High-Rail Gantry',
            values: { colorway: 'casino_royal', accentColor: '', railHeight: 0.38, slatCount: 8, hasScannerGantry: true, hasSideBumpers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Sorter',
            values: { colorway: 'cyber_sort', accentColor: '#00E5FF', railHeight: 0.30, slatCount: 6, hasScannerGantry: true, hasSideBumpers: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bumper-Only Track',
            values: { colorway: 'casino_royal', accentColor: '#FF9E2C', railHeight: 0.26, slatCount: 5, hasScannerGantry: false, hasSideBumpers: true, nightMode: false }
        }
    },
    relatedAssets: ['card_sorter_gate', 'arcade_boost_ramp', 'card_stack_dispenser', 'minigame_bumper_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcade_candy', 'casino_royal', 'cyber_sort'], 'arcade_candy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.22, 0.38, 0.30);
    const slatCount = clampInt(options.slatCount, 4, 8, 6);
    const hasScannerGantry = options.hasScannerGantry !== undefined ? Boolean(options.hasScannerGantry) : true;
    const hasSideBumpers = options.hasSideBumpers !== undefined ? Boolean(options.hasSideBumpers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, slatCount, hasScannerGantry, hasSideBumpers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arcade_candy: {
            belt: '#2E3440', chassis: '#434C5E', rail: '#2F6FD6', cap: '#FFF6E5',
            bumper: '#E84A5F', slat: '#525B6C', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF',
            signBg: '#1D2944', signAccent: '#FF9E2C'
        },
        casino_royal: {
            belt: '#1F4D3A', chassis: '#3A2C22', rail: '#8C2738', cap: '#F4E6C8',
            bumper: '#D4A24C', slat: '#2F3A36', metal: '#C4CED8', brass: '#E2B456', glow: '#FF9E2C',
            signBg: '#2A181D', signAccent: '#E2B456'
        },
        cyber_sort: {
            belt: '#1C2029', chassis: '#2B313E', rail: '#384152', cap: '#5A667A',
            bumper: '#FF3B6B', slat: '#3A4254', metal: '#8A98AA', brass: '#00E5FF', glow: '#00E5FF',
            signBg: '#101522', signAccent: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcade_candy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        beltW: 5.0,
        railW: 0.88,
        deckH: 0.24,
        railH: railHeight,
        slatCount,
        hasScannerGantry,
        hasSideBumpers,
        rRoller: 0.095,
        rBumper: 0.145,
        gantryH: 2.38,
        gantryZ: 0.20,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBelt = makeMat('mat_conveyor_belt', 'primary_surface', {
        color: pal.belt, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matChassis = makeMat('mat_conveyor_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.72, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
    });
    const matRail = makeMat('mat_conveyor_rail', 'primary_surface', {
        color: pal.rail, roughness: 0.44, metalness: 0.04
    });
    const matCap = makeMat('mat_conveyor_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.48, metalness: 0.03
    });
    const matBumper = makeMat('mat_conveyor_bumper', 'cloth_accent', {
        color: pal.bumper, roughness: 0.56, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matSlat = makeMat('mat_conveyor_slat', 'secondary_trim', {
        color: pal.slat, roughness: 0.66, metalness: 0.12
    });
    const matMetal = makeMat('mat_conveyor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_conveyor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_scanner_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_track_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBeltDecal = makeCanvasDecal('decal_belt_chevrons', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Subtle card-lane guide tracks
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.28)';
        ctx.lineWidth = 8;
        for (const lx of [w * 0.16, w * 0.84]) {
            ctx.beginPath();
            ctx.moveTo(lx, 0);
            ctx.lineTo(lx, h);
            ctx.stroke();
        }
        // Center directional chevrons pointing toward +Z
        const chevrons = 4;
        for (let i = 0; i < chevrons; i++) {
            const cy = (i + 0.5) * (h / chevrons);
            ctx.strokeStyle = i % 2 === 0 ? glowHex : 'rgba(255, 246, 229, 0.55)';
            ctx.lineWidth = 18;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(w * 0.30, cy - 28);
            ctx.lineTo(w * 0.50, cy + 20);
            ctx.lineTo(w * 0.70, cy - 28);
            ctx.stroke();
        }
        // Card silhouette outline frames in twin lanes
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.22)';
        ctx.lineWidth = 4;
        for (const cy of [h * 0.25, h * 0.75]) {
            ctx.strokeRect(w * 0.20, cy - 36, w * 0.60, 72);
        }
    }, {
        width: 512, height: 512, roughness: 0.62, metalness: 0.04, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.68, nightUseAccent: true
    });
    registerMaterialEffect(matBeltDecal, { scrollUV: [0, -0.42] });

    const matSignDecal = makeCanvasDecal('decal_gantry_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.signAccent;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        // Decorative diamond & club geometric suit emblems
        ctx.fillStyle = pal.signAccent;
        for (const sx of [56, w - 56]) {
            ctx.beginPath();
            ctx.moveTo(sx, h * 0.5 - 26);
            ctx.lineTo(sx + 20, h * 0.5);
            ctx.lineTo(sx, h * 0.5 + 26);
            ctx.lineTo(sx - 20, h * 0.5);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CARD LANE', w * 0.5, h * 0.44, w - 160);

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('SORT  >>>  FEED', w * 0.5, h * 0.74, w - 180);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.34, metalness: 0.08, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcade_candy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conveyor_belt) matByName.mat_conveyor_belt.color.set(p.belt);
        if (matByName.mat_conveyor_chassis) matByName.mat_conveyor_chassis.color.set(p.chassis);
        if (matByName.mat_conveyor_rail) matByName.mat_conveyor_rail.color.set(p.rail);
        if (matByName.mat_conveyor_cap) matByName.mat_conveyor_cap.color.set(p.cap);
        if (matByName.mat_conveyor_bumper) matByName.mat_conveyor_bumper.color.set(p.bumper);
        if (matByName.mat_conveyor_slat) matByName.mat_conveyor_slat.color.set(p.slat);
        if (matByName.mat_conveyor_metal) matByName.mat_conveyor_metal.color.set(p.metal);
        if (matByName.mat_conveyor_brass) matByName.mat_conveyor_brass.color.set(p.brass);
        if (matByName.mat_track_beacon) {
            matByName.mat_track_beacon.color.set(g);
            setDayEmissive(matByName.mat_track_beacon, g, 0.25);
            setNightEmissive(matByName.mat_track_beacon, g, 1.45);
        }
        if (matByName.decal_belt_chevrons) {
            setDayEmissive(matByName.decal_belt_chevrons, g, 0.16);
            setNightEmissive(matByName.decal_belt_chevrons, g, 0.68);
        }
        if (matByName.decal_gantry_sign) {
            setDayEmissive(matByName.decal_gantry_sign, g, 0.18);
            setNightEmissive(matByName.decal_gantry_sign, g, 0.85);
        }
    });

    // Primary Layer: Recessed Chassis Sub-Base + Belt Deck (flatAxes: ['z'] for flush 8.0m seams)
    const subBaseH = L.deckH * 0.56;
    const subBase = markNamedPart(makeMesh(
        'conveyor_subbase',
        makeRoundedBox(L.beltW, subBaseH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matChassis
    ));
    subBase.position.set(0, subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const beltSlabH = L.deckH * 0.52;
    const beltDeck = markNamedPart(makeMesh(
        'conveyor_belt_deck',
        makeRoundedBox(L.beltW - 0.10, beltSlabH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matBelt
    ));
    beltDeck.position.set(0, L.deckH - beltSlabH * 0.5, 0);
    animGroup.add(beltDeck);

    // Scrolling chevron + card lane belt decal on top of beltDeck
    mountSurfaceDecal('belt_chevron_decal', beltDeck, matBeltDecal, [L.beltW - 0.48, L.snap - 0.28], {
        face: '+y', surfaceOffset: 0.0045
    });

    // Raised Solid Conveyor Cleat Slats (>= 0.016m above belt, zero polygonOffset) + Brass Rivets
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beltW - 0.34, 0.024, 0.13, 0.006, 1, L.smooth));
    const rivetGeo = makeRoundedBox(0.055, 0.018, 0.055, 0.012, 1, 2.4);
    for (let i = 0; i < L.slatCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * (L.snap / L.slatCount);
        const slat = makeMesh(`conveyor_slat_${i + 1}`, slatGeo, matSlat);
        slat.position.set(0, L.deckH + 0.006, sz);
        animGroup.add(slat);

        for (const sgn of [-1, 1]) {
            const riv = makeMesh(`slat_rivet_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass, false);
            riv.position.set(sgn * (L.beltW * 0.5 - 0.26), L.deckH + 0.018, sz);
            animGroup.add(riv);
        }
    }
    slatGeo.dispose();
    rivetGeo.dispose();

    // End Drive Roller Drums tucked inside the 8.0m envelope (z = ±3.84m)
    const rollerHalfW = L.beltW * 0.5 + 0.06;
    const rollerGeo = makeLatheProfile([
        [0, -rollerHalfW],
        [L.rRoller * 0.85, -rollerHalfW],
        [L.rRoller, -rollerHalfW + 0.04],
        [L.rRoller, rollerHalfW - 0.04],
        [L.rRoller * 0.85, rollerHalfW],
        [0, rollerHalfW]
    ], 10);
    const bearingCapGeo = makeRoundedBox(0.09, 0.18, 0.18, 0.025, 1, 2.5);
    for (const [idx, zSgn] of [-1, 1].entries()) {
        const rZ = zSgn * (L.snap * 0.5 - L.rRoller - 0.04);
        const roller = markNamedPart(makeMesh(`end_drive_roller_${idx === 0 ? 'entry' : 'exit'}`, rollerGeo, matMetal));
        roller.rotation.z = Math.PI * 0.5;
        roller.position.set(0, L.deckH * 0.52, rZ);
        animGroup.add(roller);

        for (const xSgn of [-1, 1]) {
            const cap = makeMesh(`roller_bearing_${idx}_${xSgn > 0 ? 'l' : 'r'}`, bearingCapGeo, matBrass, false);
            cap.position.set(xSgn * (L.beltW * 0.5 + L.railW + 0.015), L.deckH * 0.56, rZ);
            animGroup.add(cap);
        }
    }
    rollerGeo.dispose();
    bearingCapGeo.dispose();

    // Secondary Layer: Side Rail Housings, Stepped Caps, Guide Lips, Recessed Grates & LED Beacons
    const railTotalH = L.deckH + L.railH;
    const topGrateGeo = makeRecessedPanel(0.42, 0.042, 0.64, 0.045, 0.028, 0.006, { upAxis: '+y' });
    const beaconHousingGeo = makeRoundedBox(0.11, 0.045, 0.22, 0.010, 1, 2.5);
    const beaconCoreGeo = makeRoundedBox(0.065, 0.024, 0.15, 0.006, 1, 2.5);
    const bumperBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.09, 0.22, 0.014, 1, 2.5));
    const bumperRollerGeo = makeLatheProfile([
        [0, 0],
        [L.rBumper * 0.78, 0],
        [L.rBumper, 0.04],
        [L.rBumper, 0.18],
        [L.rBumper * 0.78, 0.22],
        [0, 0.22]
    ], 10);
    const bumperNutGeo = makeLatheProfile([
        [0, 0], [0.055, 0], [0.055, 0.03], [0.038, 0.045], [0, 0.045]
    ], 8);

    const sideRails = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * (L.beltW * 0.5 + L.railW * 0.5);

        const rail = markNamedPart(makeMesh(
            `conveyor_side_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW, railTotalH, L.snap, 0.036, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] })),
            matRail
        ));
        rail.position.set(railX, railTotalH * 0.5, 0);
        animGroup.add(rail);
        sideRails.push(rail);

        // Stepped top trim cap (narrower on X so zero coplanar faces)
        const railCap = markNamedPart(makeMesh(
            `conveyor_rail_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW - 0.14, 0.055, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })),
            matCap
        ));
        railCap.position.set(railX, railTotalH + 0.016, 0);
        animGroup.add(railCap);

        // Inner steel card-guide lip
        const guideLip = markNamedPart(makeMesh(
            `card_guide_lip_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.068, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })),
            matMetal
        ));
        guideLip.position.set(sgn * (L.beltW * 0.5 - 0.02), L.deckH + 0.052, 0);
        animGroup.add(guideLip);

        // Recessed top inspection grates
        for (const [gi, gz] of [-2.4, 2.4].entries()) {
            const grate = makeMesh(`rail_service_grate_${tag}_${gi + 1}`, topGrateGeo, matMetal);
            grate.position.set(railX, railTotalH + 0.042, gz);
            animGroup.add(grate);
        }

        // Recessed outer flank motor vent panels (proud of outer rail wall)
        const flankVentGeo = makeRecessedPanel(0.055, Math.min(0.24, railTotalH * 0.44), 1.05, 0.038, 0.034, 0.006, {
            upAxis: sgn > 0 ? '+x' : '-x'
        });
        for (const [vi, vz] of [-1.95, 1.95].entries()) {
            const vent = makeMesh(`rail_flank_vent_${tag}_${vi + 1}`, flankVentGeo, matChassis);
            vent.position.set(sgn * (L.beltW * 0.5 + L.railW + 0.018), railTotalH * 0.48, vz);
            animGroup.add(vent);
        }
        flankVentGeo.dispose();

        // Localized LED lane beacons along the rail inner edge
        for (const [bi, bz] of [-3.1, -1.05, 1.05, 3.1].entries()) {
            const bh = makeMesh(`lane_beacon_housing_${tag}_${bi + 1}`, beaconHousingGeo, matChassis);
            bh.position.set(sgn * (L.beltW * 0.5 + 0.14), railTotalH + 0.046, bz);
            animGroup.add(bh);

            const bc = makeMesh(`lane_beacon_led_${tag}_${bi + 1}`, beaconCoreGeo, matGlow, false);
            bc.position.set(sgn * (L.beltW * 0.5 + 0.14), railTotalH + 0.068, bz);
            animGroup.add(bc);
        }

        // Optional Cushioned Side Bumper Rollers
        if (L.hasSideBumpers) {
            for (const [ri, rz] of [-2.2, 0.0, 2.2].entries()) {
                const brk = makeMesh(`bumper_bracket_${tag}_${ri + 1}`, bumperBracketGeo, matMetal);
                brk.position.set(sgn * (L.beltW * 0.5 + 0.04), L.deckH + 0.13, rz);
                animGroup.add(brk);

                const bRoll = markNamedPart(makeMesh(`bumper_roller_${tag}_${ri + 1}`, bumperRollerGeo, matBumper));
                bRoll.position.set(sgn * (L.beltW * 0.5 - 0.09), L.deckH + 0.035, rz);
                animGroup.add(bRoll);

                const bNut = makeMesh(`bumper_cap_${tag}_${ri + 1}`, bumperNutGeo, matBrass, false);
                bNut.position.set(sgn * (L.beltW * 0.5 - 0.09), L.deckH + 0.252, rz);
                animGroup.add(bNut);
            }
        }
    }
    topGrateGeo.dispose();
    beaconHousingGeo.dispose();
    beaconCoreGeo.dispose();
    bumperBracketGeo.dispose();
    bumperRollerGeo.dispose();
    bumperNutGeo.dispose();

    // Optional Overhead Card Scanner Gantry with Front + Back 512px Signage & Asymmetric Status Pod
    let gantryBeam = null;
    if (L.hasScannerGantry) {
        const postX = L.beltW * 0.5 + L.railW * 0.52;
        const postBaseY = railTotalH - 0.04;
        const postH = L.gantryH - postBaseY;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, postH, 0.36, 0.032, 2, L.smooth));
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.14, 0.50, 0.024, 1, L.smooth));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plinth = makeMesh(`gantry_plinth_${tag}`, plinthGeo, matChassis);
            plinth.position.set(sgn * postX, railTotalH + 0.055, L.gantryZ);
            animGroup.add(plinth);

            const post = markNamedPart(makeMesh(`gantry_post_${tag}`, postGeo, matMetal));
            post.position.set(sgn * postX, postBaseY + postH * 0.5, L.gantryZ);
            animGroup.add(post);

            // Diagonal structural knee brace
            makeStrutBetween(
                `gantry_brace_${tag}`,
                [sgn * postX, L.gantryH - 0.58, L.gantryZ],
                [sgn * (postX - 0.56), L.gantryH - 0.08, L.gantryZ],
                0.048, matMetal, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }
        postGeo.dispose();
        plinthGeo.dispose();

        const beamW = postX * 2 + 0.44;
        gantryBeam = markNamedPart(makeMesh(
            'gantry_scanner_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.56, 0.46, 0.045, 2, L.smooth)),
            matRail
        ));
        gantryBeam.position.set(0, L.gantryH + 0.12, L.gantryZ);
        animGroup.add(gantryBeam);

        const beamCrown = makeMesh(
            'gantry_beam_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW - 0.24, 0.08, 0.34, 0.022, 1, L.smooth)),
            matCap
        );
        beamCrown.position.set(0, L.gantryH + 0.42, L.gantryZ);
        animGroup.add(beamCrown);

        // Front (+Z) and Back (-Z) 512px Arcade Signage Decals
        mountSurfaceDecal('gantry_sign_front', gantryBeam, matSignDecal, [2.35, 0.44], {
            face: '+z', surfaceOffset: 0.005
        });
        mountSurfaceDecal('gantry_sign_back', gantryBeam, matSignDecal, [2.35, 0.44], {
            face: '-z', surfaceOffset: 0.005
        });

        // Underside Card Scanner Lens + Localized Laser Light Bar
        const scannerHousing = makeMesh(
            'scanner_optics_housing',
            makeRoundedBox(L.beltW - 0.80, 0.09, 0.22, 0.018, 1, 2.5),
            matChassis
        );
        scannerHousing.position.set(0, L.gantryH - 0.18, L.gantryZ);
        animGroup.add(scannerHousing);

        const scannerGlow = makeMesh(
            'scanner_laser_strip',
            makeRoundedBox(L.beltW - 1.05, 0.024, 0.055, 0.006, 1, 2.5),
            matGlow, false
        );
        scannerGlow.position.set(0, L.gantryH - 0.228, L.gantryZ);
        animGroup.add(scannerGlow);

        const scannerLens = makeMesh(
            'scanner_glass_lens',
            makeRoundedBox(L.beltW - 0.96, 0.022, 0.11, 0.006, 1, 2.5),
            matGlass, false
        );
        scannerLens.position.set(0, L.gantryH - 0.236, L.gantryZ);
        animGroup.add(scannerLens);

        // Asymmetric Hero Accent: Card-Counter Telemetry Pod + Antenna on +X Shoulder
        const podX = postX + 0.12;
        const counterPod = markNamedPart(makeMesh(
            'gantry_counter_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.34, 0.34, 0.036, 2, L.smooth)),
            matBumper
        ));
        counterPod.position.set(podX, L.gantryH + 0.52, L.gantryZ - 0.04);
        animGroup.add(counterPod);

        makeStrutBetween(
            'gantry_antenna_mast',
            [podX + 0.04, L.gantryH + 0.66, L.gantryZ - 0.04],
            [podX + 0.08, L.gantryH + 1.12, L.gantryZ - 0.08],
            [0.024, 0.014], matMetal, { embed: 0.02, radialSeg: 8, parent: animGroup }
        );

        const antennaTip = makeMesh(
            'gantry_antenna_beacon',
            makeLatheProfile([[0, 0], [0.055, 0.02], [0.062, 0.06], [0.038, 0.10], [0, 0.11]], 10),
            matGlow, false
        );
        antennaTip.position.set(podX + 0.08, L.gantryH + 1.09, L.gantryZ - 0.08);
        animGroup.add(antennaTip);
    }

    // Standard Track Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(beltDeck, { name: 'col_conveyor_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(sideRails[0], { name: 'col_side_rail_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(sideRails[1], { name: 'col_side_rail_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (gantryBeam) {
        addAutoCollider(gantryBeam, { name: 'col_scanner_gantry', type: 'box', parentNode: animGroup, layer: 'architecture' });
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