// Asset: railway_track_curve | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// 6.0m x 6.0m 90-degree modular railway curve with trapezoidal ballast, Vignoles I-rails,
// radial sleepers, tie-plates, optional check/third rail, culvert drain, and trackside signal.

export const meta = {
    id: 'railway_track_curve',
    name: 'Railway Track Curve',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'rail_curve_90', 'tiling_surface'],
    sceneTags: ['railway', 'track', 'curve', 'metro', 'rail', 'train', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heavy_mainline', options: ['heavy_mainline', 'metro_concrete', 'heritage_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 10, min: 7, max: 13, step: 1 },
        hasTracksideSignal: { type: 'boolean', group: 'structure', default: true },
        hasCheckRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heavy Mainline Curve',
            values: { colorway: 'heavy_mainline', accentColor: '', ballastHeight: 0.22, sleeperCount: 10, hasTracksideSignal: true, hasCheckRail: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Branch Line',
            values: { colorway: 'heritage_timber', accentColor: '', ballastHeight: 0.16, sleeperCount: 7, hasTracksideSignal: false, hasCheckRail: false, nightMode: false }
        },
        grand_max: {
            label: 'High-Ballast Metro',
            values: { colorway: 'metro_concrete', accentColor: '', ballastHeight: 0.30, sleeperCount: 13, hasTracksideSignal: true, hasCheckRail: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Signal Mainline',
            values: { colorway: 'heavy_mainline', accentColor: '#00E5FF', ballastHeight: 0.24, sleeperCount: 11, hasTracksideSignal: true, hasCheckRail: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Heritage Curve',
            values: { colorway: 'heritage_timber', accentColor: '#FF9E2C', ballastHeight: 0.20, sleeperCount: 9, hasTracksideSignal: true, hasCheckRail: false, nightMode: false }
        }
    },
    relatedAssets: ['railway_track_straight', 'railway_level_crossing', 'railway_switch_junction', 'metro_station_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeLatheProfile,
        makeStrutBetween, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heavy_mainline', 'metro_concrete', 'heritage_timber'], 'heavy_mainline');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.30, 0.22);
    const sleeperCount = clampInt(options.sleeperCount, 7, 13, 10);
    const hasTracksideSignal = options.hasTracksideSignal !== undefined ? Boolean(options.hasTracksideSignal) : true;
    const hasCheckRail = options.hasCheckRail !== undefined ? Boolean(options.hasCheckRail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasTracksideSignal, hasCheckRail, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heavy_mainline: {
            subbase: '#5A5E63', ballast: '#747A82', sleeper: '#6B4A2E', concrete: '#969DA6',
            steel: '#BFCAD4', iron: '#3A414A', safety: '#E8A828', signalGlow: '#00E676', amber: '#FF9E2C', boulder: '#6E737A'
        },
        metro_concrete: {
            subbase: '#4C525C', ballast: '#6A717B', sleeper: '#A4ABB3', concrete: '#8B939E',
            steel: '#C8D3DE', iron: '#343B44', safety: '#F2C94C', signalGlow: '#00E5FF', amber: '#FF9E2C', boulder: '#636A74'
        },
        heritage_timber: {
            subbase: '#6C5E4E', ballast: '#887B6B', sleeper: '#7D512C', concrete: '#9D9384',
            steel: '#B4BEC8', iron: '#433C38', safety: '#C94B3B', signalGlow: '#52E87A', amber: '#FFB03B', boulder: '#7F7364'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heavy_mainline;
    const signalHex = resolveHex(accentColor, pal.signalGlow);
    const amberHex = pal.amber;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        subBaseH: 0.08,
        ballastH: ballastHeight,
        ballastBotHW: 1.54,
        ballastTopHW: 1.18,
        rCenter: 3.0,
        gauge: 1.435,
        rOuter: 3.0 + 1.435 * 0.5,
        rInner: 3.0 - 1.435 * 0.5,
        rCheck: 3.0 - 1.435 * 0.5 + 0.145,
        rThird: 3.0 + 1.435 * 0.5 + 0.36,
        rTrough: 1.24,
        sleeperW: 2.24,
        sleeperH: 0.11,
        sleeperD: 0.24,
        tiePlateH: 0.028,
        railH: 0.165,
        sleeperCenterY: 0.08 + ballastHeight + 0.012 + 0.11 * 0.5 - 0.026,
        railBaseY: 0.08 + ballastHeight + 0.012 + 0.11 - 0.026 + 0.020,
        railTopY: 0.08 + ballastHeight + 0.012 + 0.11 - 0.026 + 0.020 + 0.165
    });

    const matSubbase = makeMat('mat_track_subbase', 'stone_mineral', {
        color: pal.subbase, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBallast = makeMat('mat_track_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSleeper = makeMat('mat_track_sleeper', 'wood_natural', {
        color: pal.sleeper, roughness: colorway === 'metro_concrete' ? 0.82 : 0.74, metalness: 0.03,
        microTexture: true, microKind: colorway === 'metro_concrete' ? 'stone' : 'wood', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_track_concrete', 'secondary_trim', {
        color: pal.concrete, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matRailSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_rail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
    });
    const matSafety = makeMat('mat_rail_safety', 'primary_surface', {
        color: pal.safety, roughness: 0.44, metalness: 0.06
    });
    const matBoulder = makeMat('mat_track_boulder', 'stone_mineral', {
        color: pal.boulder, roughness: 0.89, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matSignalGlow = makeMat('mat_signal_lamp', 'emissive_core', {
        color: signalHex, roughness: 0.12, metalness: 0.08,
        emissive: signalHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: signalHex, dayEmissiveIntensity: 0.35,
        nightEmissive: signalHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmberGlow = makeMat('mat_signal_amber', 'emissive_core', {
        color: amberHex, roughness: 0.14, metalness: 0.08,
        emissive: amberHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: amberHex, dayEmissiveIntensity: 0.20,
        nightEmissive: amberHex, nightEmissiveIntensity: 1.35
    });

    const matSignDecal = makeCanvasDecal('mat_curve_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);
        ctx.fillStyle = '#1E232A';
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.22);
        ctx.lineTo(w * 0.54, h * 0.22);
        ctx.lineTo(w * 0.78, h * 0.42);
        ctx.lineTo(w * 0.54, h * 0.62);
        ctx.lineTo(w * 0.22, h * 0.62);
        ctx.lineTo(w * 0.46, h * 0.42);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('40 KM/H', w * 0.50, h * 0.80, w * 0.78);
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.06, transparent: false, polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heavy_mainline;
        const g = rHex(applied.accentColor, p.signalGlow);
        if (matByName.mat_track_subbase) matByName.mat_track_subbase.color.set(p.subbase);
        if (matByName.mat_track_ballast) matByName.mat_track_ballast.color.set(p.ballast);
        if (matByName.mat_track_sleeper) matByName.mat_track_sleeper.color.set(p.sleeper);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
        if (matByName.mat_rail_safety) matByName.mat_rail_safety.color.set(p.safety);
        if (matByName.mat_track_boulder) matByName.mat_track_boulder.color.set(p.boulder);
        if (matByName.mat_signal_lamp) {
            matByName.mat_signal_lamp.color.set(g);
            setDayEmissive(matByName.mat_signal_lamp, g, 0.35);
            setNightEmissive(matByName.mat_signal_lamp, g, 1.55);
        }
        if (matByName.mat_signal_amber) {
            matByName.mat_signal_amber.color.set(p.amber);
            setDayEmissive(matByName.mat_signal_amber, p.amber, 0.20);
            setNightEmissive(matByName.mat_signal_amber, p.amber, 1.35);
        }
    });

    const evalArcPoint = (radius, theta, yVal) => [
        L.halfSnap - radius * Math.cos(theta),
        yVal,
        -L.halfSnap + radius * Math.sin(theta)
    ];

    const makeArcPath = (radius, yVal, steps, tStart = 0, tEnd = Math.PI * 0.5) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const theta = tStart + (tEnd - tStart) * (i / steps);
            pts.push(evalArcPoint(radius, theta, yVal));
        }
        return pts;
    };

    // 1. Primary: 6.0m x 6.0m Grid-Locked Ground Sub-Base Slab (flat X & Z seams)
    const subbaseSlab = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.snap, L.subBaseH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matSubbase
    ));
    subbaseSlab.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subbaseSlab);

    // 2. Primary: Curved Trapezoidal Crushed-Stone Ballast Bed
    const ballastProf = [
        [0, -L.ballastBotHW],
        [L.ballastH * 0.52, -L.ballastBotHW * 0.88],
        [L.ballastH, -L.ballastTopHW],
        [L.ballastH + 0.014, -L.ballastTopHW * 0.72],
        [L.ballastH + 0.014, L.ballastTopHW * 0.72],
        [L.ballastH, L.ballastTopHW],
        [L.ballastH * 0.52, L.ballastBotHW * 0.88],
        [0, L.ballastBotHW]
    ];
    const ballastGeo = makeLoftSurface(
        makeArcPath(L.rCenter, L.subBaseH - 0.012, 14),
        [
            { t: 0, profile: ballastProf, scale: 1 },
            { t: 1, profile: ballastProf, scale: 1 }
        ],
        { tubularSeg: 18, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const ballastBed = markNamedPart(makeMesh('track_ballast_bed', ballastGeo, matBallast));
    animGroup.add(ballastBed);

    // 3. Primary: Curved Vignoles Steel I-Beam Rails (Outer & Inner)
    const railProf = [
        [0, -0.072],
        [0.024, -0.068],
        [0.042, -0.022],
        [0.114, -0.022],
        [0.128, -0.046],
        [L.railH, -0.042],
        [L.railH, 0.042],
        [0.128, 0.046],
        [0.114, 0.022],
        [0.042, 0.022],
        [0.024, 0.068],
        [0, 0.072]
    ];
    const outerRailGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        makeArcPath(L.rOuter, L.railBaseY - 0.008, 16),
        [{ t: 0, profile: railProf, scale: 1 }, { t: 1, profile: railProf, scale: 1 }],
        { tubularSeg: 20, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ));
    const innerRailGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        makeArcPath(L.rInner, L.railBaseY - 0.008, 16),
        [{ t: 0, profile: railProf, scale: 1 }, { t: 1, profile: railProf, scale: 1 }],
        { tubularSeg: 20, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ));
    const outerRail = markNamedPart(makeMesh('rail_beam_outer', outerRailGeo, matRailSteel));
    const innerRail = markNamedPart(makeMesh('rail_beam_inner', innerRailGeo, matRailSteel));
    animGroup.add(outerRail, innerRail);

    // 4. Secondary: Radial Sleepers & Bolted Cast-Iron Tie-Plates
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.014, 1, 2.4);
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.tiePlateH, 0.22, 0.006, 1, 2.5));
    const clipGeo = makeRoundedBox(0.06, 0.036, 0.14, 0.005, 1, 2.4);
    const tiePlateY = L.sleeperCenterY + L.sleeperH * 0.5 + L.tiePlateH * 0.5 - 0.008;

    for (let i = 0; i < sleeperCount; i++) {
        const theta = ((i + 0.5) / sleeperCount) * (Math.PI * 0.5);
        const [sx, sy, sz] = evalArcPoint(L.rCenter, theta, L.sleeperCenterY);
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(sx, sy, sz);
        sleeper.rotation.y = theta + (rand() - 0.5) * 0.018;
        sleeper.rotation.z = (rand() - 0.5) * 0.010;
        if (i === 0 || i === Math.floor(sleeperCount * 0.5)) markNamedPart(sleeper);
        animGroup.add(sleeper);

        for (const side of ['outer', 'inner']) {
            const rPos = side === 'outer' ? L.rOuter : L.rInner;
            const [px, py, pz] = evalArcPoint(rPos, theta, tiePlateY);
            const plate = makeMesh(`tie_plate_${side}_${i + 1}`, tiePlateGeo, matIron);
            plate.position.set(px, py, pz);
            plate.rotation.y = theta;
            animGroup.add(plate);

            if (i % 2 === 0) {
                const clipR = side === 'outer' ? rPos + 0.075 : rPos - 0.075;
                const [cx, cy, cz] = evalArcPoint(clipR, theta, tiePlateY + 0.016);
                const clip = makeMesh(`rail_clip_${side}_${i + 1}`, clipGeo, matIron);
                clip.position.set(cx, cy, cz);
                clip.rotation.y = theta;
                animGroup.add(clip);
            }
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    clipGeo.dispose();

    // 5. Secondary (Conditional): Inner Curve Check Rail & Outer Electrified Third-Rail Shroud
    if (hasCheckRail) {
        const checkProf = [
            [0, -0.042],
            [0.025, -0.040],
            [0.042, -0.018],
            [0.145, -0.018],
            [0.145, 0.028],
            [0.105, 0.028],
            [0.095, 0.018],
            [0.025, 0.040],
            [0, 0.042]
        ];
        const checkGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            makeArcPath(L.rCheck, L.railBaseY - 0.008, 14, 0.04, Math.PI * 0.5 - 0.04),
            [{ t: 0, profile: checkProf, scale: 1 }, { t: 1, profile: checkProf, scale: 1 }],
            { tubularSeg: 16, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
        ));
        const checkRail = markNamedPart(makeMesh('rail_check_guard', checkGeo, matRailSteel));
        animGroup.add(checkRail);

        const shroudProf = [
            [0, -0.095],
            [0.125, -0.095],
            [0.165, -0.068],
            [0.165, 0.068],
            [0.125, 0.095],
            [0, 0.095]
        ];
        const shroudGeo = makeLoftSurface(
            makeArcPath(L.rThird, L.railBaseY + 0.055, 14),
            [{ t: 0, profile: shroudProf, scale: 1 }, { t: 1, profile: shroudProf, scale: 1 }],
            { tubularSeg: 16, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
        );
        const thirdShroud = markNamedPart(makeMesh('third_rail_shroud', shroudGeo, matSafety));
        animGroup.add(thirdShroud);

        const insGeo = makeRoundedBox(0.24, 0.12, 0.14, 0.012, 1, 2.4);
        for (let i = 0; i < 5; i++) {
            const theta = ((i + 0.5) / 5) * (Math.PI * 0.5);
            const [ix, iy, iz] = evalArcPoint(L.rThird - 0.04, theta, L.railBaseY + 0.015);
            const ins = makeMesh(`third_rail_insulator_${i + 1}`, insGeo, matIron);
            ins.position.set(ix, iy, iz);
            ins.rotation.y = theta;
            animGroup.add(ins);
        }
        insGeo.dispose();
    }

    // 6. Secondary: Inner-Curve Concrete Cable Trough, Drainage Culvert & Kilometer Post
    const troughProf = [
        [0, -0.16],
        [0.13, -0.14],
        [0.145, -0.11],
        [0.145, 0.11],
        [0.13, 0.14],
        [0, 0.16]
    ];
    const troughGeo = makeLoftSurface(
        makeArcPath(L.rTrough, L.subBaseH - 0.012, 12),
        [{ t: 0, profile: troughProf, scale: 1 }, { t: 1, profile: troughProf, scale: 1 }],
        { tubularSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const cableTrough = markNamedPart(makeMesh('inner_cable_trough', troughGeo, matConcrete));
    animGroup.add(cableTrough);

    const culvertDrain = markNamedPart(makeMesh(
        'track_culvert_drain',
        makeRecessedPanel(0.48, 0.06, 0.48, 0.055, 0.042, 0.008, { upAxis: '+y' }),
        matIron
    ));
    culvertDrain.position.set(2.32, L.subBaseH - 0.016, -2.32);
    animGroup.add(culvertDrain);

    const grateBarGeo = makeRoundedBox(0.36, 0.022, 0.036, 0.004, 1, 2.4);
    for (let g = -1; g <= 1; g++) {
        const bar = makeMesh(`culvert_grate_bar_${g + 2}`, grateBarGeo, matIron);
        bar.position.set(2.32, L.subBaseH + 0.002, -2.32 + g * 0.11);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const kmBase = markNamedPart(makeMesh('kilometer_post_body', makeRoundedBox(0.18, 0.58, 0.12, 0.018, 1, 2.4), matConcrete));
    kmBase.position.set(2.24, L.subBaseH + 0.27, -1.62);
    kmBase.rotation.y = Math.PI * 0.25;
    animGroup.add(kmBase);

    const kmCap = makeMesh('kilometer_post_cap', makeRoundedBox(0.20, 0.07, 0.14, 0.012, 1, 2.4), matSafety);
    kmCap.position.set(2.24, L.subBaseH + 0.56, -1.62);
    kmCap.rotation.y = Math.PI * 0.25;
    animGroup.add(kmCap);

    // 7. Tertiary: Outer Ballast Shoulder Reflector Bollards & Crushed Stone Boulders
    const bollardGeo = makeRoundedBox(0.09, 0.34, 0.09, 0.014, 1, 2.4);
    const reflectorGeo = makeRoundedBox(0.075, 0.06, 0.075, 0.008, 1, 2.4);
    for (let b = 0; b < 4; b++) {
        const theta = ((b + 0.5) / 4) * (Math.PI * 0.5);
        const [bx, by, bz] = evalArcPoint(4.56, theta, L.subBaseH + 0.15);
        const bollard = makeMesh(`track_bollard_${b + 1}`, bollardGeo, matIron);
        bollard.position.set(bx, by, bz);
        bollard.rotation.y = theta;
        animGroup.add(bollard);

        const cap = makeMesh(`track_reflector_${b + 1}`, reflectorGeo, matAmberGlow, false);
        cap.position.set(bx, by + 0.16, bz);
        cap.rotation.y = theta;
        animGroup.add(cap);
    }
    bollardGeo.dispose();
    reflectorGeo.dispose();

    const boulderPositions = [
        [-2.25, L.subBaseH + 0.05, 1.92, 0.22],
        [-1.92, L.subBaseH + 0.04, 2.24, 0.17],
        [-2.48, L.subBaseH + 0.03, 1.56, 0.14]
    ];
    for (let r = 0; r < boulderPositions.length; r++) {
        const [rx, ry, rz, rad] = boulderPositions[r];
        const rockGeo = makeFaceted(makeSmoothBlob(rad, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 41 + r * 17 }));
        const rock = makeMesh(`trackside_boulder_${r + 1}`, rockGeo, matBoulder);
        rock.position.set(rx, ry, rz);
        rock.rotation.y = rand() * Math.PI;
        animGroup.add(rock);
    }

    // 8. Secondary (Conditional): Outer-Curve Wayside Signal Mast, Relay Cabinet & Speed Sign
    let signalGroup = null;
    if (hasTracksideSignal) {
        signalGroup = makeGroup('wayside_signal_assembly');
        animGroup.add(signalGroup);

        const sigTheta = Math.PI * 0.27;
        const [sigX, , sigZ] = evalArcPoint(5.28, sigTheta, 0);
        const sigYaw = sigTheta - Math.PI * 0.5;

        const sigPlinth = markNamedPart(makeMesh('signal_plinth', makeRoundedBox(0.46, 0.22, 0.46, 0.022, 1, 2.5), matConcrete));
        sigPlinth.position.set(sigX, L.subBaseH + 0.09, sigZ);
        sigPlinth.rotation.y = sigYaw;
        signalGroup.add(sigPlinth);

        const mastGeo = makeLatheProfile([
            [0, 0], [0.11, 0], [0.11, 0.18], [0.068, 0.22],
            [0.056, 2.18], [0.078, 2.22], [0.078, 2.28], [0, 2.28]
        ], 10);
        const sigMast = markNamedPart(makeMesh('signal_mast_pole', mastGeo, matIron));
        sigMast.position.set(sigX, L.subBaseH + 0.18, sigZ);
        signalGroup.add(sigMast);

        const headPivot = makeGroup('signal_head_cluster');
        headPivot.position.set(sigX, L.subBaseH + 1.94, sigZ);
        headPivot.rotation.y = sigYaw;
        signalGroup.add(headPivot);

        const sigBox = markNamedPart(makeMesh('signal_lamp_housing', makeRoundedBox(0.32, 0.72, 0.24, 0.032, 1, 2.5), matIron));
        sigBox.position.set(0, 0, 0.14);
        headPivot.add(sigBox);

        const hoodGeo = makeRoundedBox(0.24, 0.16, 0.20, 0.022, 1, 2.4);
        const lensGeo = makeLatheProfile([[0, 0], [0.088, 0], [0.088, 0.024], [0.064, 0.044], [0, 0.046]], 12);

        const topHood = makeMesh('signal_hood_top', hoodGeo, matIron);
        topHood.position.set(0, 0.17, 0.28);
        headPivot.add(topHood);

        const botHood = makeMesh('signal_hood_bot', hoodGeo, matIron);
        botHood.position.set(0, -0.15, 0.28);
        headPivot.add(botHood);

        const topLens = markNamedPart(makeMesh('signal_lens_go', lensGeo, matSignalGlow, false));
        topLens.position.set(0, 0.15, 0.245);
        topLens.rotation.x = Math.PI * 0.5;
        headPivot.add(topLens);

        const botLens = makeMesh('signal_lens_caution', lensGeo, matAmberGlow, false);
        botLens.position.set(0, -0.17, 0.245);
        botLens.rotation.x = Math.PI * 0.5;
        headPivot.add(botLens);

        hoodGeo.dispose();
        lensGeo.dispose();

        // Rear maintenance ladder rails + rungs
        const ladderOffZ = -0.11;
        makeStrutBetween('signal_ladder_rail_l', [-0.11, -1.72, ladderOffZ], [-0.11, -0.12, ladderOffZ], 0.016, matIron, { parent: headPivot, embed: 0.02 });
        makeStrutBetween('signal_ladder_rail_r', [0.11, -1.72, ladderOffZ], [0.11, -0.12, ladderOffZ], 0.016, matIron, { parent: headPivot, embed: 0.02 });
        for (let r = 0; r < 5; r++) {
            const ry = -1.52 + r * 0.34;
            makeStrutBetween(`signal_ladder_rung_${r + 1}`, [-0.11, ry, ladderOffZ], [0.11, ry, ladderOffZ], 0.012, matIron, { parent: headPivot, embed: 0.015 });
        }

        // Relay Junction Cabinet beside signal mast
        const cabTheta = Math.PI * 0.20;
        const [cabX, , cabZ] = evalArcPoint(5.36, cabTheta, 0);
        const cabYaw = cabTheta - Math.PI * 0.5;
        const cabGroup = makeGroup('relay_cabinet_cluster');
        cabGroup.position.set(cabX, L.subBaseH - 0.01, cabZ);
        cabGroup.rotation.y = cabYaw;
        signalGroup.add(cabGroup);

        const cabBase = makeMesh('relay_cabinet_plinth', makeRoundedBox(0.68, 0.14, 0.46, 0.016, 1, 2.5), matConcrete);
        cabBase.position.set(0, 0.07, 0);
        cabGroup.add(cabBase);

        const cabBody = markNamedPart(makeMesh('relay_cabinet_body', makeRecessedPanel(0.60, 0.86, 0.40, 0.045, 0.032, 0.012, { upAxis: '+z' }), matConcrete));
        cabBody.position.set(0, 0.56, 0);
        cabGroup.add(cabBody);

        const cabRoof = makeMesh('relay_cabinet_roof', makeRoundedBox(0.66, 0.08, 0.46, 0.014, 1, 2.5), matIron);
        cabRoof.position.set(0, 1.01, 0.01);
        cabRoof.rotation.x = 0.06;
        cabGroup.add(cabRoof);

        const cabLed = makeMesh('relay_cabinet_led', makeRoundedBox(0.06, 0.06, 0.04, 0.008, 1, 2.4), matSignalGlow, false);
        cabLed.position.set(0.18, 0.84, 0.20);
        cabGroup.add(cabLed);

        // Curve Speed-Limit Chevron Sign with 512px Canvas Decal
        const signTheta = Math.PI * 0.36;
        const [snX, , snZ] = evalArcPoint(5.32, signTheta, 0);
        const snYaw = signTheta - Math.PI * 0.5;
        const signGroup = makeGroup('curve_speed_sign_cluster');
        signGroup.position.set(snX, L.subBaseH - 0.01, snZ);
        signGroup.rotation.y = snYaw;
        signalGroup.add(signGroup);

        const signPost = makeMesh('curve_sign_post', makeRoundedBox(0.07, 1.32, 0.07, 0.012, 1, 2.5), matIron);
        signPost.position.set(0, 0.66, 0);
        signGroup.add(signPost);

        const signPlate = markNamedPart(makeMesh('curve_sign_plate', makeRoundedBox(0.56, 0.56, 0.05, 0.014, 1, 2.5), matIron));
        signPlate.position.set(0, 1.18, 0.035);
        signGroup.add(signPlate);

        mountSurfaceDecal('curve_sign_graphic', signPlate, matSignDecal, [0.50, 0.50], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: signGroup
        });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['rail_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.railTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['rail_port'] });
    addAutoCollider(subbaseSlab, { name: 'col_track_subbase', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (signalGroup) {
        addAutoCollider(signalGroup, { name: 'col_wayside_signal', type: 'box', parentNode: animGroup, layer: 'architecture' });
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