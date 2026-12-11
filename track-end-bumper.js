// Asset: track_end_bumper | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge | Rig: static_diorama | 6.0m Grid-Locked Modular Railway Buffer Stop
// Primary: Trapezoidal Ballast + Steel I-Rails + A-Frame Bumper + Dual Hydraulic Buffers + Signal Mast

export const meta = {
    id: 'track_end_bumper',
    name: 'Track End Bumper',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'buffer_stop', 'tiling_surface'],
    sceneTags: ['railway', 'track', 'bumper', 'buffer_stop', 'metro', 'rail', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_rail', options: ['classic_rail', 'metro_transit', 'industrial_yard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bumperHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.38, step: 0.05 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        hasSignalPost: { type: 'boolean', group: 'structure', default: true },
        hasGravelArrestor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Rail Buffer Stop',
            values: { colorway: 'classic_rail', accentColor: '', bumperHeight: 1.15, sleeperCount: 8, hasSignalPost: true, hasGravelArrestor: true, nightMode: false }
        },
        compact_min: {
            label: 'Minimal Siding Stop',
            values: { colorway: 'classic_rail', accentColor: '', bumperHeight: 0.95, sleeperCount: 6, hasSignalPost: false, hasGravelArrestor: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Yard Arrestor',
            values: { colorway: 'industrial_yard', accentColor: '', bumperHeight: 1.38, sleeperCount: 10, hasSignalPost: true, hasGravelArrestor: true, nightMode: false }
        },
        night_or_state: {
            label: 'Metro Night Terminus',
            values: { colorway: 'metro_transit', accentColor: '#FF3B6B', bumperHeight: 1.20, sleeperCount: 8, hasSignalPost: true, hasGravelArrestor: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Gravel Pit Yard Stop',
            values: { colorway: 'industrial_yard', accentColor: '#FF9E2C', bumperHeight: 1.05, sleeperCount: 7, hasSignalPost: false, hasGravelArrestor: true, nightMode: false }
        }
    },
    relatedAssets: ['railway_straight_track', 'railway_switch_junction', 'metro_station_platform', 'railway_crossing_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_rail', 'metro_transit', 'industrial_yard'], 'classic_rail');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bumperHeight = clamp(options.bumperHeight, 0.95, 1.38, 1.15);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasSignalPost = options.hasSignalPost !== undefined ? Boolean(options.hasSignalPost) : true;
    const hasGravelArrestor = options.hasGravelArrestor !== undefined ? Boolean(options.hasGravelArrestor) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bumperHeight, sleeperCount, hasSignalPost, hasGravelArrestor, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_rail: {
            ballast: '#767B84', concrete: '#5E646E', sleeper: '#7A5230',
            frame: '#C93B4B', steel: '#B8C4D0', iron: '#3A414A',
            rubber: '#2B3038', chevronBg: '#FFF6E5', chevronStripe: '#C93B4B', glow: '#FF3B4E'
        },
        metro_transit: {
            ballast: '#656C76', concrete: '#7D8591', sleeper: '#9098A4',
            frame: '#2F6FD6', steel: '#C2CEDB', iron: '#343B45',
            rubber: '#262B32', chevronBg: '#FFF6E5', chevronStripe: '#D43A4A', glow: '#FF3B6B'
        },
        industrial_yard: {
            ballast: '#6F6A62', concrete: '#55585E', sleeper: '#5E4229',
            frame: '#D99B26', steel: '#A8B4C0', iron: '#343940',
            rubber: '#282C32', chevronBg: '#F2C94C', chevronStripe: '#262A30', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_rail;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        baseW: 4.20,
        baseH: 0.14,
        ballastBotW: 3.44,
        ballastTopW: 2.66,
        ballastH: 0.16,
        ballastTopY: 0.30,
        sleeperW: 2.28,
        sleeperH: 0.11,
        sleeperD: 0.22,
        sleeperTopY: 0.385,
        railHalfGauge: 0.72,
        railH: 0.15,
        railTopY: 0.525,
        railEndZ: 1.88,
        bumperH: bumperHeight,
        beamW: 2.34,
        beamH: 0.34,
        beamD: 0.24,
        beamZ: 0.92,
        signW: 1.48,
        signH: 0.36,
        signD: 0.06,
        bufferLen: 0.42,
        rBufferBase: 0.165,
        rBufferHead: 0.195,
        frontAnchorZ: -0.34,
        rearAnchorZ: 1.74,
        cribZ: 2.38,
        cribW: 2.54,
        cribH: 0.58,
        cribD: 0.78,
        signalX: 1.66,
        signalZ: 1.32,
        mastH: 2.15,
        rMast: 0.062
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matConcrete = makeMat('mat_track_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matBallast = makeMat('mat_track_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.91, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matSleeper = makeMat('mat_track_sleeper', 'wood_natural', {
        color: pal.sleeper, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bumper_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.46, metalness: 0.24,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_bumper_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal'
    });
    const matRubber = makeMat('mat_buffer_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matLamp = makeMat('mat_signal_lamp', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_signal_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });

    const matChevronDecal = makeCanvasDecal('mat_bumper_chevron', (ctx, w, h) => {
        ctx.fillStyle = pal.chevronBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.chevronStripe;
        const stripeW = 46;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.25, h * 0.24, w * 0.50, h * 0.52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STOP', w * 0.5, h * 0.52, w * 0.44);
        ctx.strokeStyle = '#2B3038';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.04, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_rail;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_track_ballast) matByName.mat_track_ballast.color.set(p.ballast);
        if (matByName.mat_track_sleeper) matByName.mat_track_sleeper.color.set(p.sleeper);
        if (matByName.mat_bumper_frame) matByName.mat_bumper_frame.color.set(p.frame);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_bumper_iron) matByName.mat_bumper_iron.color.set(p.iron);
        if (matByName.mat_signal_lamp) {
            matByName.mat_signal_lamp.color.set(g);
            setDayEmissive(matByName.mat_signal_lamp, g, 0.30);
            setNightEmissive(matByName.mat_signal_lamp, g, 1.55);
        }
    });

    const trackBedGroup = makeGroup('track_bed_group');
    animGroup.add(trackBedGroup);

    const subBase = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.baseW, L.baseH, L.snap, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.baseH * 0.5, 0);
    trackBedGroup.add(subBase);

    const ballastLower = markNamedPart(makeMesh(
        'track_ballast_lower',
        makeRoundedBox(L.ballastBotW, L.ballastH * 0.58, L.snap, 0.022, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matBallast
    ));
    ballastLower.position.set(0, L.baseH + L.ballastH * 0.26, 0);
    trackBedGroup.add(ballastLower);

    const ballastUpper = markNamedPart(makeMesh(
        'track_ballast_upper',
        makeRoundedBox(L.ballastTopW, L.ballastH * 0.62, L.snap, 0.024, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matBallast
    ));
    ballastUpper.position.set(0, L.baseH + L.ballastH * 0.69, 0);
    trackBedGroup.add(ballastUpper);

    const cableTrough = markNamedPart(makeMesh(
        'track_cable_trough',
        makeRecessedPanel(0.32, 0.09, L.snap - 0.16, 0.045, 0.045, 0.008, { upAxis: '+y' }),
        matConcrete
    ));
    cableTrough.position.set(-1.72, L.baseH + 0.028, 0);
    trackBedGroup.add(cableTrough);

    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.016, 1, smooth));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.028, 0.20, 0.006, 1, 2.5));
    const zStartSleeper = -2.68;
    const zEndSleeper = 1.72;
    const sleeperStep = (zEndSleeper - zStartSleeper) / Math.max(1, sleeperCount - 1);

    for (let i = 0; i < sleeperCount; i++) {
        const sz = zStartSleeper + i * sleeperStep;
        const sl = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sl.position.set(0, L.ballastTopY + L.sleeperH * 0.5 - 0.025, sz);
        sl.rotation.y = (rand() - 0.5) * 0.022;
        trackBedGroup.add(sl);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tp = makeMesh(`tie_plate_${i + 1}_${tag}`, tiePlateGeo, matIron);
            tp.position.set(sgn * L.railHalfGauge, L.sleeperTopY + 0.008, sz);
            trackBedGroup.add(tp);
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();

    const railLen = L.railEndZ - (-L.snap * 0.5);
    const railCenterZ = (-L.snap * 0.5 + L.railEndZ) * 0.5;
    const railFootGeo = makeRoundedBox(0.15, 0.036, railLen, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.055, 0.088, railLen, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.052, railLen, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.07, 0.010, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfGauge;

        const rFoot = makeMesh(`rail_foot_${tag}`, railFootGeo, matIron);
        rFoot.position.set(rx, L.sleeperTopY + 0.014, railCenterZ);
        trackBedGroup.add(rFoot);

        const rWeb = makeMesh(`rail_web_${tag}`, railWebGeo, matIron);
        rWeb.position.set(rx, L.sleeperTopY + 0.068, railCenterZ);
        trackBedGroup.add(rWeb);

        const rHead = markNamedPart(makeMesh(`rail_head_${tag}`, railHeadGeo, matSteel));
        rHead.position.set(rx, L.railTopY - 0.024, railCenterZ);
        trackBedGroup.add(rHead);

        const endCap = makeMesh(`rail_end_shoe_${tag}`, endCapGeo, matIron);
        endCap.position.set(rx, L.sleeperTopY + 0.075, L.railEndZ - 0.01);
        trackBedGroup.add(endCap);
    }
    railFootGeo.dispose();
    railWebGeo.dispose();
    railHeadGeo.dispose();
    endCapGeo.dispose();

    const bumperGroup = makeGroup('bumper_stop_group');
    animGroup.add(bumperGroup);

    const bumperBeam = markNamedPart(makeMesh(
        'bumper_impact_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.024, 2, smooth)),
        matFrame
    ));
    bumperBeam.position.set(0, L.bumperH, L.beamZ);
    bumperGroup.add(bumperBeam);

    const beamCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.08, 0.052, L.beamD + 0.05, 0.010, 1, smooth));
    const beamTopCap = makeMesh('bumper_beam_cap_top', beamCapGeo, matIron);
    beamTopCap.position.set(0, L.bumperH + L.beamH * 0.5 + 0.016, L.beamZ);
    bumperGroup.add(beamTopCap);
    const beamBotCap = makeMesh('bumper_beam_cap_bot', beamCapGeo, matIron);
    beamBotCap.position.set(0, L.bumperH - L.beamH * 0.5 - 0.016, L.beamZ);
    bumperGroup.add(beamBotCap);
    beamCapGeo.dispose();

    const signBoard = markNamedPart(makeMesh(
        'bumper_sign_board',
        bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.010, 1, smooth)),
        matIron
    ));
    const signCenterY = L.bumperH + L.beamH * 0.5 + 0.042 + L.signH * 0.5 - 0.012;
    signBoard.position.set(0, signCenterY, L.beamZ + 0.01);
    bumperGroup.add(signBoard);

    mountSurfaceDecal('bumper_chevron_decal', signBoard, matChevronDecal, [L.signW * 0.94, L.signH * 0.88], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const signBracketGeo = makeRoundedBox(0.06, 0.14, 0.08, 0.008, 1, 2.5);
    for (const bx of [-0.52, 0.52]) {
        const sb = makeMesh(`bumper_sign_bracket_${bx > 0 ? 'l' : 'r'}`, signBracketGeo, matIron);
        sb.position.set(bx, L.bumperH + L.beamH * 0.5 + 0.05, L.beamZ + 0.02);
        bumperGroup.add(sb);
    }
    signBracketGeo.dispose();

    const stopLampBox = markNamedPart(makeMesh(
        'bumper_center_lamp_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.18, 0.18, 0.022, 1, smooth)),
        matIron
    ));
    stopLampBox.position.set(0, signCenterY + L.signH * 0.5 + 0.075, L.beamZ + 0.01);
    bumperGroup.add(stopLampBox);

    const stopLampCore = markNamedPart(makeMesh(
        'bumper_center_lamp_core',
        makeLatheProfile([
            [0, 0], [0.058, 0], [0.062, 0.024], [0.046, 0.046], [0, 0.052]
        ], 12),
        matLamp,
        false
    ));
    stopLampCore.rotation.x = -Math.PI * 0.5;
    stopLampCore.position.set(0, signCenterY + L.signH * 0.5 + 0.075, L.beamZ - 0.075);
    bumperGroup.add(stopLampCore);

    const bufferDrumGeo = makeLatheProfile([
        [0, 0], [L.rBufferBase, 0], [L.rBufferBase, 0.14],
        [L.rBufferBase * 0.72, 0.16], [L.rBufferBase * 0.66, 0.30],
        [L.rBufferHead, 0.33], [L.rBufferHead, 0.39], [L.rBufferHead * 0.84, L.bufferLen], [0, L.bufferLen]
    ], 14);
    const bufferPadGeo = makeLatheProfile([
        [0, 0], [L.rBufferHead * 0.92, 0], [L.rBufferHead * 0.94, 0.035],
        [L.rBufferHead * 0.78, 0.065], [0, 0.072]
    ], 14);
    const clampShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.16, 0.34, 0.014, 1, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.026, 0.032], [0.018, 0.040], [0, 0.040]], 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * L.railHalfGauge;

        const drum = markNamedPart(makeMesh(`buffer_drum_${tag}`, bufferDrumGeo, matIron));
        drum.rotation.x = -Math.PI * 0.5;
        drum.position.set(gx, L.bumperH, L.beamZ - L.beamD * 0.5 + 0.02);
        bumperGroup.add(drum);

        const pad = markNamedPart(makeMesh(`buffer_rubber_pad_${tag}`, bufferPadGeo, matRubber));
        pad.rotation.x = -Math.PI * 0.5;
        pad.position.set(gx, L.bumperH, L.beamZ - L.beamD * 0.5 - L.bufferLen + 0.035);
        bumperGroup.add(pad);

        const frontShoe = makeMesh(`bumper_front_shoe_${tag}`, clampShoeGeo, matIron);
        frontShoe.position.set(gx, L.sleeperTopY + 0.08, L.frontAnchorZ);
        bumperGroup.add(frontShoe);

        const rearShoe = makeMesh(`bumper_rear_shoe_${tag}`, clampShoeGeo, matIron);
        rearShoe.position.set(gx, L.sleeperTopY + 0.08, L.rearAnchorZ);
        bumperGroup.add(rearShoe);

        makeStrutBetween(
            `bumper_front_strut_${tag}`,
            [gx, L.sleeperTopY + 0.10, L.frontAnchorZ],
            [gx, L.bumperH, L.beamZ],
            [0.062, 0.062], matFrame, { embed: 0.04, radialSeg: 8, parent: bumperGroup }
        );

        makeStrutBetween(
            `bumper_rear_strut_${tag}`,
            [gx, L.sleeperTopY + 0.10, L.rearAnchorZ],
            [gx, L.bumperH, L.beamZ + 0.02],
            [0.068, 0.068], matFrame, { embed: 0.04, radialSeg: 8, parent: bumperGroup }
        );

        makeStrutBetween(
            `bumper_knee_brace_${tag}`,
            [gx, L.sleeperTopY + 0.12, L.beamZ + 0.04],
            [gx, L.bumperH - 0.04, L.beamZ + 0.02],
            [0.044, 0.044], matIron, { embed: 0.03, radialSeg: 8, parent: bumperGroup }
        );

        for (const bz of [L.frontAnchorZ - 0.08, L.rearAnchorZ + 0.08]) {
            const bolt = makeMesh(`shoe_bolt_${tag}_${bz > 0 ? 'r' : 'f'}`, boltGeo, matSteel);
            bolt.position.set(gx + sgn * 0.06, L.sleeperTopY + 0.155, bz);
            bumperGroup.add(bolt);
        }
    }
    bufferDrumGeo.dispose();
    bufferPadGeo.dispose();
    clampShoeGeo.dispose();
    boltGeo.dispose();

    makeStrutBetween(
        'bumper_rear_xbrace_a',
        [-L.railHalfGauge, L.sleeperTopY + 0.14, L.rearAnchorZ - 0.04],
        [L.railHalfGauge, L.bumperH - 0.06, L.beamZ + 0.06],
        [0.036, 0.036], matIron, { embed: 0.03, radialSeg: 8, parent: bumperGroup }
    );
    makeStrutBetween(
        'bumper_rear_xbrace_b',
        [L.railHalfGauge, L.sleeperTopY + 0.14, L.rearAnchorZ - 0.04],
        [-L.railHalfGauge, L.bumperH - 0.06, L.beamZ + 0.06],
        [0.036, 0.036], matIron, { embed: 0.03, radialSeg: 8, parent: bumperGroup }
    );

    const rearTieBar = makeMesh(
        'bumper_rear_tie_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfGauge * 2 + 0.34, 0.11, 0.12, 0.014, 1, 2.5)),
        matIron
    );
    rearTieBar.position.set(0, L.sleeperTopY + 0.10, L.rearAnchorZ);
    bumperGroup.add(rearTieBar);

    if (hasGravelArrestor) {
        const cribWallFront = markNamedPart(makeMesh(
            'arrestor_crib_front',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cribW, L.cribH, 0.12, 0.016, 1, smooth)),
            matSleeper
        ));
        cribWallFront.position.set(0, L.ballastTopY + L.cribH * 0.5 - 0.03, L.cribZ - L.cribD * 0.5 + 0.06);
        bumperGroup.add(cribWallFront);

        const cribWallBack = makeMesh(
            'arrestor_crib_back',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cribW, L.cribH, 0.12, 0.016, 1, smooth)),
            matSleeper
        );
        cribWallBack.position.set(0, L.ballastTopY + L.cribH * 0.5 - 0.03, L.cribZ + L.cribD * 0.5 - 0.06);
        bumperGroup.add(cribWallBack);

        const cribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, L.cribH, L.cribD - 0.22, 0.016, 1, smooth));
        for (const sgn of [-1, 1]) {
            const sideWall = makeMesh(`arrestor_crib_side_${sgn > 0 ? 'l' : 'r'}`, cribSideGeo, matSleeper);
            sideWall.position.set(sgn * (L.cribW * 0.5 - 0.06), L.ballastTopY + L.cribH * 0.5 - 0.03, L.cribZ);
            bumperGroup.add(sideWall);
        }
        cribSideGeo.dispose();

        const gravelMound = markNamedPart(makeMesh(
            'arrestor_gravel_mound',
            makeSmoothBlob(0.68, { wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.4, scaleX: 1.72, scaleY: 0.52, scaleZ: 0.50, seed: 73 }),
            matBallast
        ));
        gravelMound.position.set(0, L.ballastTopY + L.cribH * 0.72, L.cribZ);
        bumperGroup.add(gravelMound);
    }

    let signalGroup = null;
    if (hasSignalPost) {
        signalGroup = makeGroup('track_signal_group');
        animGroup.add(signalGroup);

        const sigPlinth = markNamedPart(makeMesh(
            'signal_concrete_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, 0.46, 0.022, 1, smooth)),
            matConcrete
        ));
        sigPlinth.position.set(L.signalX, L.baseH + 0.10, L.signalZ);
        signalGroup.add(sigPlinth);

        const mastMesh = markNamedPart(makeMesh(
            'signal_steel_mast',
            makeLatheProfile([
                [0, 0], [L.rMast * 1.9, 0], [L.rMast * 1.9, 0.08],
                [L.rMast * 1.15, 0.14], [L.rMast, L.mastH - 0.08],
                [L.rMast * 1.25, L.mastH - 0.04], [L.rMast * 0.6, L.mastH], [0, L.mastH]
            ], 12),
            matSteel
        ));
        mastMesh.position.set(L.signalX, L.baseH + 0.20, L.signalZ);
        signalGroup.add(mastMesh);

        const headY = L.baseH + 0.20 + L.mastH - 0.28;
        const sigHead = markNamedPart(makeMesh(
            'signal_lamp_head',
            makeRecessedPanel(0.32, 0.48, 0.26, 0.042, 0.065, 0.012, { upAxis: '-z' }),
            matIron
        ));
        sigHead.position.set(L.signalX, headY, L.signalZ - 0.09);
        signalGroup.add(sigHead);

        const sigLampBulb = markNamedPart(makeMesh(
            'signal_stop_lamp',
            makeLatheProfile([[0, 0], [0.088, 0], [0.092, 0.03], [0.066, 0.06], [0, 0.068]], 12),
            matLamp,
            false
        ));
        sigLampBulb.rotation.x = -Math.PI * 0.5;
        sigLampBulb.position.set(L.signalX, headY + 0.04, L.signalZ - 0.19);
        signalGroup.add(sigLampBulb);

        const sigLens = makeMesh(
            'signal_glass_lens',
            makeLatheProfile([[0, 0], [0.098, 0], [0.098, 0.022], [0.072, 0.044], [0, 0.048]], 12),
            matGlass,
            false
        );
        sigLens.rotation.x = -Math.PI * 0.5;
        sigLens.position.set(L.signalX, headY + 0.04, L.signalZ - 0.215);
        signalGroup.add(sigLens);

        const relayBox = markNamedPart(makeMesh(
            'signal_relay_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.44, 0.26, 0.018, 1, smooth)),
            matIron
        ));
        relayBox.position.set(L.signalX, L.baseH + 0.72, L.signalZ + 0.16);
        signalGroup.add(relayBox);

        makeStrutBetween(
            'signal_conduit_pipe',
            [L.signalX - 0.12, L.baseH + 0.52, L.signalZ + 0.10],
            [L.railHalfGauge + 0.10, L.sleeperTopY + 0.10, L.rearAnchorZ - 0.18],
            [0.024, 0.024], matSteel, { embed: 0.025, radialSeg: 8, parent: signalGroup }
        );
    }

    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.ballastTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(trackBedGroup, { name: 'col_track_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(bumperGroup, { name: 'col_bumper_stop', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (signalGroup) {
        addAutoCollider(signalGroup, { name: 'col_signal_post', type: 'box', parentNode: animGroup, layer: 'architecture' });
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