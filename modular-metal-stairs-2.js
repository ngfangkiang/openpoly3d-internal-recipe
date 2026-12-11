// Asset: modular_metal_stairs | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_metal_stairs',
    name: 'Modular Metal Stairs',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'industrial_catwalk'],
    sceneTags: ['warehouse', 'industrial', 'stairs', 'metal', 'modular', 'catwalk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'hazard_yellow', 'gunmetal_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.5, max: 2.5, step: 0.25 },
        stepCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 1 },
        railingStyle: { type: 'select', group: 'structure', default: 'both', options: ['both', 'left_only', 'none'] },
        hasUnderSupport: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Industrial 2m Flight',
            values: { colorway: 'galvanized_steel', accentColor: '', stairHeight: 2.0, stepCount: 8, railingStyle: 'both', hasUnderSupport: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Flight',
            values: { colorway: 'galvanized_steel', accentColor: '', stairHeight: 1.5, stepCount: 6, railingStyle: 'none', hasUnderSupport: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Hazard Catwalk',
            values: { colorway: 'hazard_yellow', accentColor: '', stairHeight: 2.5, stepCount: 10, railingStyle: 'both', hasUnderSupport: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Illuminated',
            values: { colorway: 'gunmetal_tactical', accentColor: '#00E5FF', stairHeight: 2.0, stepCount: 8, railingStyle: 'left_only', hasUnderSupport: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cantilever Side-Rail',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', stairHeight: 1.75, stepCount: 7, railingStyle: 'left_only', hasUnderSupport: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_catwalk_platform', 'warehouse_pallet_rack', 'industrial_safety_railing', 'steel_cargo_crate'],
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

    const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_yellow', 'gunmetal_tactical'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.5, 2.5, 2.0);
    const stepCount = clampInt(options.stepCount, 6, 10, 8);
    const railingStyle = pick(options.railingStyle, ['both', 'left_only', 'none'], 'both');
    const hasUnderSupport = options.hasUnderSupport !== undefined ? Boolean(options.hasUnderSupport) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, railingStyle, hasUnderSupport, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: {
            frame: '#7E8A97', tread: '#49525E', rail: '#E0A82E', hardware: '#B8C4D0',
            rubber: '#2B3038', led: '#FF9E2C', stencilBg: '#E0A82E', stencilInk: '#1E2229'
        },
        hazard_yellow: {
            frame: '#434B56', tread: '#363D47', rail: '#F2B705', hardware: '#C4CDD6',
            rubber: '#252A30', led: '#FF9E2C', stencilBg: '#F2B705', stencilInk: '#1A1E24'
        },
        gunmetal_tactical: {
            frame: '#3A424E', tread: '#2C323B', rail: '#5A6778', hardware: '#9DAAB8',
            rubber: '#1F2329', led: '#00E5FF', stencilBg: '#4A5564', stencilInk: '#E6EEF5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const landingD = 0.46;
    const threshD = 0.16;
    const zFlightStart = 1.0 - threshD;
    const zFlightEnd = -1.0 + landingD;
    const flightRun = zFlightStart - zFlightEnd;

    const L = strictLayout({
        stairW: 2.0,
        stairD: 2.0,
        stairH: stairHeight,
        stepCount,
        landingD,
        landingThick: 0.088,
        threshD,
        threshH: 0.044,
        stringerT: 0.068,
        stringerX: 1.0 - 0.068 * 0.5 - 0.005,
        treadW: 1.856,
        treadThick: 0.042,
        zFlightStart,
        zFlightEnd,
        flightRun,
        stepRun: flightRun / stepCount,
        stepRise: stairHeight / (stepCount + 1),
        railH: 0.92,
        rRail: 0.022,
        rPost: 0.024,
        rBrace: 0.015,
        colW: 0.11,
        colX: 0.82,
        colZ: -0.82
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matFrame = makeMat('mat_stair_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.stairH]
    });
    const matTread = makeMat('mat_stair_tread', 'secondary_trim', {
        color: pal.tread, roughness: 0.62, metalness: 0.34, hdrMetalness: 0.58,
        microTexture: true, microKind: 'knurled_grip', aoYRange: [0, L.stairH]
    });
    const matRail = makeMat('mat_stair_rail', 'cloth_accent', {
        color: pal.rail, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28,
        aoYRange: [0, L.stairH + L.railH]
    });
    const matHardware = makeMat('mat_stair_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_stair_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matLed = makeMat('mat_stair_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    const decalHazard = makeCanvasDecal('decal_stair_hazard', (ctx, w, h) => {
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stencilInk;
        const stripeW = 42;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.72, 0);
            ctx.lineTo(sx + h * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(w * 0.28, h * 0.18, w * 0.44, h * 0.64);
        ctx.strokeStyle = pal.stencilInk;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.28 + 3, h * 0.18 + 3, w * 0.44 - 6, h * 0.64 - 6);
        ctx.fillStyle = pal.stencilInk;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION STEP', w * 0.5, h * 0.52, w * 0.40);
    }, { width: 512, height: 128, roughness: 0.56, metalness: 0.08, transparent: false });

    const decalSpec = makeCanvasDecal('decal_stair_spec', (ctx, w, h) => {
        ctx.fillStyle = '#262C35';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(22, 22, w - 44, 54);
        ctx.fillStyle = '#181C22';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MOD-2M STAIR', w * 0.5, 50, w - 56);
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MAX 500 KG', w * 0.5, 130, w - 56);
        ctx.fillStyle = '#9AA6B4';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('CLASS-B STEEL', w * 0.5, 190, w - 56);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.24, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_stair_frame) matByName.mat_stair_frame.color.set(p.frame);
        if (matByName.mat_stair_tread) matByName.mat_stair_tread.color.set(p.tread);
        if (matByName.mat_stair_rail) matByName.mat_stair_rail.color.set(p.rail);
        if (matByName.mat_stair_hardware) matByName.mat_stair_hardware.color.set(p.hardware);
        if (matByName.mat_stair_rubber) matByName.mat_stair_rubber.color.set(p.rubber);
        if (matByName.mat_stair_led) {
            matByName.mat_stair_led.color.set(lHex);
            setDayEmissive(matByName.mat_stair_led, lHex, 0.22);
            setNightEmissive(matByName.mat_stair_led, lHex, 1.48);
        }
    });

    // 1. Seamless 2.000m Mating Threshold & Top Landing Deck
    const frontThreshold = markNamedPart(makeMesh(
        'stair_front_threshold',
        makeRoundedBox(L.stairW, L.threshH, L.threshD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTread
    ));
    frontThreshold.position.set(0, L.threshH * 0.5, 1.0 - L.threshD * 0.5);
    animGroup.add(frontThreshold);

    const topLanding = markNamedPart(makeMesh(
        'stair_top_landing',
        makeRoundedBox(L.stairW, L.landingThick, L.landingD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTread
    ));
    topLanding.position.set(0, L.stairH - L.landingThick * 0.5, -1.0 + L.landingD * 0.5);
    animGroup.add(topLanding);

    const landingFrontNosing = makeMesh(
        'landing_front_nosing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.treadW, 0.016, 0.036, 0.004, 1, smoothVal)),
        matRubber
    );
    landingFrontNosing.position.set(0, L.stairH + 0.004, L.zFlightEnd + 0.022);
    animGroup.add(landingFrontNosing);

    const rearFascia = markNamedPart(makeMesh(
        'landing_rear_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(1.976, 0.14, 0.072, 0.010, 1, smoothVal)),
        matFrame
    ));
    rearFascia.position.set(0, L.stairH - L.landingThick - 0.064, -1.0 + 0.044);
    animGroup.add(rearFascia);
    mountSurfaceDecal('decal_rear_hazard_strip', rearFascia, decalHazard, [1.56, 0.105], {
        face: '-z', surfaceOffset: 0.0045
    });

    // 2. Twin Sculpted Side C-Channel Stringers & Central Under-Spine
    const stringerPts = [
        [0.95, 0.01],
        [0.95, 0.17],
        [L.zFlightEnd + 0.02, L.stairH - 0.01],
        [-0.98, L.stairH - 0.01],
        [-0.98, L.stairH - 0.22],
        [L.zFlightEnd - 0.04, L.stairH - 0.22],
        [0.64, 0.01]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerPts, L.stringerT, 0.010, {
        axis: 'x', cornerRadius: 0.012, bevelSegments: 2
    }));
    const anchorPadGeo = makeRoundedBox(0.14, 0.034, 0.26, 0.008, 1, smoothVal);
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.018, 6);
    boltGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matFrame));
        stringer.position.set(sgn * L.stringerX, 0, 0);
        animGroup.add(stringer);

        const frontPad = makeMesh(`stringer_front_pad_${tag}`, anchorPadGeo, matRubber);
        frontPad.position.set(sgn * 0.88, 0.017, 0.80);
        animGroup.add(frontPad);

        for (let bi = 0; bi < 3; bi++) {
            const bt = (bi + 0.5) / 3;
            const bz = L.zFlightStart - bt * L.flightRun;
            const by = bt * (L.stairH - 0.20) + 0.09;
            const bolt = makeMesh(`stringer_bolt_${tag}_${bi + 1}`, boltGeo, matHardware);
            bolt.position.set(sgn * (L.stringerX + L.stringerT * 0.5 + 0.004), by, bz);
            animGroup.add(bolt);
        }
    }
    stringerGeo.dispose();
    anchorPadGeo.dispose();
    boltGeo.dispose();

    const spineBeam = markNamedPart(makeStrutBetween(
        'stair_center_spine',
        [0, 0.08, 0.84],
        [0, L.stairH - 0.16, L.zFlightEnd - 0.12],
        [0.048, 0.048],
        matFrame,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
    ));
    spineBeam.userData.aoOccluder = true;

    const specPlateHost = markNamedPart(makeMesh(
        'stair_spec_plate_host',
        makeRoundedBox(0.024, 0.18, 0.22, 0.005, 1, smoothVal),
        matHardware
    ));
    specPlateHost.position.set(L.stringerX + L.stringerT * 0.5 + 0.002, L.stairH - 0.13, -0.74);
    animGroup.add(specPlateHost);
    mountSurfaceDecal('decal_load_plaque', specPlateHost, decalSpec, [0.16, 0.16], {
        face: '+x', surfaceOffset: 0.0045
    });

    // 3. Stepped Metal Treads, Anti-Slip Nosings & Localized LED Safety Strips
    const treadDepth = L.stepRun + 0.028;
    const treadGeo = makeRoundedBox(L.treadW, L.treadThick, treadDepth, 0.007, 1, smoothVal);
    const nosingGeo = makeRoundedBox(L.treadW - 0.06, 0.014, 0.028, 0.004, 1, smoothVal);
    const ledStripGeo = makeRoundedBox(L.treadW * 0.62, 0.010, 0.012, 0.003, 1, 2.2);

    for (let i = 0; i < L.stepCount; i++) {
        const sy = (i + 1) * L.stepRise;
        const sz = L.zFlightStart - (i + 0.5) * L.stepRun;
        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matTread);
        tread.position.set(0, sy - L.treadThick * 0.5, sz);
        animGroup.add(tread);

        const nosing = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matRubber);
        nosing.position.set(0, sy + 0.003, sz + treadDepth * 0.5 - 0.016);
        animGroup.add(nosing);

        if (i === 0 || i === L.stepCount - 1 || i === Math.floor(L.stepCount * 0.5)) {
            const led = makeMesh(`stair_led_strip_${i + 1}`, ledStripGeo, matLed, false);
            led.position.set(0, sy - L.treadThick + 0.006, sz + treadDepth * 0.5 + 0.004);
            animGroup.add(led);
        }
    }
    treadGeo.dispose();
    nosingGeo.dispose();
    ledStripGeo.dispose();

    const landingLed = makeMesh('landing_led_bar', makeRoundedBox(1.24, 0.014, 0.016, 0.004, 1, 2.2), matLed, false);
    landingLed.position.set(0, L.stairH - L.landingThick + 0.008, L.zFlightEnd + 0.005);
    animGroup.add(landingLed);

    // 4. Modular Industrial Safety Handrails (railingStyle structure knob)
    const railSides = railingStyle === 'both' ? [-1, 1] : (railingStyle === 'left_only' ? [1] : []);
    if (railSides.length > 0) {
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.056, 0.088, 0.008, 1, smoothVal));
        const toeKickGeo = makeRoundedBox(0.024, 0.10, L.landingD - 0.06, 0.005, 1, smoothVal);
        const postBaseZ = [0.84, 0.14, -0.84];

        for (const sgn of railSides) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * 0.915;
            const postBaseY = [0.12, L.stairH * 0.50, L.stairH - 0.02];

            for (let pi = 0; pi < 3; pi++) {
                const by = postBaseY[pi];
                const bz = postBaseZ[pi];
                const collar = makeMesh(`rail_collar_${tag}_${pi + 1}`, collarGeo, matHardware);
                collar.position.set(rx, by + 0.015, bz);
                animGroup.add(collar);

                makeStrutBetween(
                    `rail_post_${tag}_${pi + 1}`,
                    [rx, by, bz],
                    [rx, by + L.railH, bz],
                    [L.rPost, L.rPost],
                    matRail,
                    { embed: 0.015, radialSeg: 8, parent: animGroup }
                );
            }

            const topPts = [
                [rx, postBaseY[0] + L.railH - 0.06, 0.93],
                [rx, postBaseY[0] + L.railH, 0.84],
                [rx, postBaseY[2] + L.railH, L.zFlightEnd + 0.04],
                [rx, postBaseY[2] + L.railH, -0.94]
            ];
            const topRail = markNamedPart(makeMesh(
                `rail_handrail_top_${tag}`,
                makeTaperedTube(topPts, L.rRail, 18, 8, { capEnds: true }),
                matRail
            ));
            animGroup.add(topRail);

            const midPts = [
                [rx, postBaseY[0] + L.railH * 0.52, 0.84],
                [rx, postBaseY[2] + L.railH * 0.52, L.zFlightEnd + 0.04],
                [rx, postBaseY[2] + L.railH * 0.52, -0.90]
            ];
            const midRail = makeMesh(
                `rail_midbar_${tag}`,
                makeTaperedTube(midPts, L.rRail * 0.78, 14, 8, { capEnds: true }),
                matRail
            );
            animGroup.add(midRail);

            const toeKick = makeMesh(`rail_toekick_${tag}`, toeKickGeo, matRail);
            toeKick.position.set(rx, L.stairH + 0.052, -1.0 + L.landingD * 0.5);
            animGroup.add(toeKick);
        }
        collarGeo.dispose();
        toeKickGeo.dispose();
    }

    // 5. Rear Under-Stair Support Columns, X-Bracing & Junction Box (hasUnderSupport structure knob)
    if (hasUnderSupport) {
        const colH = L.stairH - L.landingThick - 0.02;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colW, 0.012, 1, smoothVal));
        const footGeo = makeRoundedBox(0.20, 0.042, 0.20, 0.008, 1, smoothVal);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const col = markNamedPart(makeMesh(`support_column_${tag}`, colGeo, matFrame));
            col.position.set(sgn * L.colX, colH * 0.5 + 0.02, L.colZ);
            animGroup.add(col);

            const foot = makeMesh(`support_footplate_${tag}`, footGeo, matRubber);
            foot.position.set(sgn * L.colX, 0.021, L.colZ);
            animGroup.add(foot);

            makeStrutBetween(
                `support_knee_brace_${tag}`,
                [sgn * L.colX, colH * 0.52, L.colZ + 0.03],
                [sgn * L.stringerX, L.stairH * 0.56, -0.08],
                [0.026, 0.026],
                matHardware,
                { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
        }
        colGeo.dispose();
        footGeo.dispose();

        const tieY = colH * 0.48;
        const rearTie = markNamedPart(makeMesh(
            'support_rear_tiebeam',
            makeRoundedBox(L.colX * 2 - L.colW * 0.5, 0.085, 0.078, 0.009, 1, smoothVal),
            matFrame
        ));
        rearTie.position.set(0, tieY, L.colZ);
        animGroup.add(rearTie);

        makeStrutBetween(
            'support_xbrace_a',
            [-L.colX + 0.04, 0.14, L.colZ - 0.014],
            [L.colX - 0.04, colH - 0.10, L.colZ - 0.014],
            [L.rBrace, L.rBrace],
            matHardware,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'support_xbrace_b',
            [L.colX - 0.04, 0.14, L.colZ + 0.014],
            [-L.colX + 0.04, colH - 0.10, L.colZ + 0.014],
            [L.rBrace, L.rBrace],
            matHardware,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );

        const junctionBox = markNamedPart(makeMesh(
            'support_junction_box',
            makeRecessedPanel(0.24, 0.20, 0.10, 0.022, 0.026, 0.006, { upAxis: '-z' }),
            matHardware
        ));
        junctionBox.position.set(-0.36, tieY + 0.12, L.colZ - 0.055);
        animGroup.add(junctionBox);

        const conduitPts = [
            [-0.36, tieY + 0.21, L.colZ - 0.04],
            [-0.36, L.stairH - 0.18, L.colZ - 0.04],
            [-0.12, L.stairH - 0.18, L.colZ - 0.04]
        ];
        const conduit = makeMesh('support_conduit_pipe', makeTaperedTube(conduitPts, 0.014, 10, 6, { capEnds: true }), matRail);
        animGroup.add(conduit);
    }

    // 6. Standard Modular 2m Sockets & Analytical Colliders (Walkable Ramp OBB + Landing)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('exit_port', animGroup, [0, L.stairH, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });

    const rampSlopeRad = Math.atan2(L.stairH, L.flightRun);
    const rampLen = Math.hypot(L.flightRun, L.stairH);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH * 0.5 - 0.04, (L.zFlightStart + L.zFlightEnd) * 0.5],
        rot: [rampSlopeRad, 0, 0],
        halfExtents: [L.stairW * 0.5, 0.10, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_top_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH - L.landingThick * 0.5, -1.0 + L.landingD * 0.5],
        halfExtents: [L.stairW * 0.5, L.landingThick * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    if (railSides.length > 0) {
        for (const sgn of railSides) {
            const tag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_railing_${tag}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * 0.92, L.stairH * 0.5 + L.railH * 0.5, 0],
                halfExtents: [0.05, (L.stairH + L.railH) * 0.5, 0.96],
                layer: 'architecture'
            });
        }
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