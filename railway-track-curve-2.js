// Asset: railway_track_curve | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m x 6.0m 90-degree curved railway track tile with trapezoidal ballast, sleepers, steel I-rails & optional trackside signal.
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
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['railway', 'track', 'curve', 'train', 'metro', 'rail', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heavy_timber', options: ['heavy_timber', 'modern_concrete', 'alpine_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 10, min: 7, max: 13, step: 1 },
        hasSignalAndBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Timber Mainline Curve',
            values: { colorway: 'heavy_timber', accentColor: '', ballastHeight: 0.24, sleeperCount: 10, hasSignalAndBarrier: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Low-Bed Spur',
            values: { colorway: 'heavy_timber', accentColor: '', ballastHeight: 0.16, sleeperCount: 7, hasSignalAndBarrier: false, nightMode: false }
        },
        grand_max: {
            label: 'High-Ballast Metro Curve',
            values: { colorway: 'modern_concrete', accentColor: '', ballastHeight: 0.34, sleeperCount: 13, hasSignalAndBarrier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Express Signal',
            values: { colorway: 'modern_concrete', accentColor: '#00E5FF', ballastHeight: 0.26, sleeperCount: 11, hasSignalAndBarrier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Alpine Snow Pass',
            values: { colorway: 'alpine_frost', accentColor: '#FF9E2C', ballastHeight: 0.28, sleeperCount: 9, hasSignalAndBarrier: false, nightMode: false }
        }
    },
    relatedAssets: ['railway_track_straight', 'railway_level_crossing', 'metro_station_platform', 'diesel_locomotive_engine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLoftSurface, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heavy_timber', 'modern_concrete', 'alpine_frost'], 'heavy_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.34, 0.24);
    const sleeperCount = clampInt(options.sleeperCount, 7, 13, 10);
    const hasSignalAndBarrier = options.hasSignalAndBarrier !== undefined ? Boolean(options.hasSignalAndBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasSignalAndBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heavy_timber: {
            ground: '#567D46', ballast: '#6E737B', sleeper: '#6E4726',
            rail: '#B8C4D0', iron: '#3A414A', concrete: '#8E949E',
            signalBody: '#2E333B', signalGo: '#2EE67A', signalWarn: '#FF9E2C',
            signBg: '#FFF6E5', signInk: '#252A32'
        },
        modern_concrete: {
            ground: '#4C545E', ballast: '#7A808A', sleeper: '#9BA2AC',
            rail: '#C4D0DC', iron: '#383F48', concrete: '#848B96',
            signalBody: '#252B33', signalGo: '#00E5FF', signalWarn: '#FF9E2C',
            signBg: '#EEF5FB', signInk: '#1D222B'
        },
        alpine_frost: {
            ground: '#DCE7F0', ballast: '#868F9A', sleeper: '#7A5434',
            rail: '#B8C4D0', iron: '#414954', concrete: '#9DA6B2',
            signalBody: '#323A44', signalGo: '#38E89A', signalWarn: '#FF9E2C',
            signBg: '#FFF6E5', signInk: '#262D36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heavy_timber;
    const accentHex = resolveHex(accentColor, pal.signalGo);
    const warnHex = resolveHex(accentColor, pal.signalWarn);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        subBaseH: 0.12,
        ballastH: ballastHeight,
        ballastBotW: 3.16,
        ballastTopW: 2.38,
        rCurve: 3.0,
        gaugeHalf: 0.7175,
        rInner: 3.0 - 0.7175,
        rOuter: 3.0 + 0.7175,
        rCheck: 3.0 - 0.7175 - 0.15,
        sleeperLen: 2.26,
        sleeperH: 0.12,
        sleeperW: 0.22,
        sleeperTopY: 0.12 + ballastHeight + 0.12 - 0.025,
        railH: 0.16,
        railTopY: 0.12 + ballastHeight + 0.12 - 0.025 + 0.16 - 0.008,
        sleeperCount,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matGround = makeMat('mat_track_ground', 'stone_mineral', {
        color: pal.ground, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBallast = makeMat('mat_track_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.92, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matSleeper = makeMat('mat_track_sleeper', colorway === 'modern_concrete' ? 'stone_mineral' : 'wood_natural', {
        color: pal.sleeper, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: colorway === 'modern_concrete' ? 'stone' : 'wood'
    });
    const matRail = makeMat('mat_track_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_track_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matConcrete = makeMat('mat_track_concrete', 'secondary_trim', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matSignalBody = makeMat('mat_signal_housing', 'primary_surface', {
        color: pal.signalBody, roughness: 0.44, metalness: 0.18
    });
    const matSignalGo = makeMat('mat_signal_lens_go', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.10,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.32,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignalWarn = makeMat('mat_signal_lens_warn', 'emissive_core', {
        color: warnHex, roughness: 0.14, metalness: 0.10,
        emissive: warnHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: warnHex, dayEmissiveIntensity: 0.18,
        nightEmissive: warnHex, nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const signDecalMat = makeCanvasDecal('mat_curve_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 18;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = pal.signInk;
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(w * 0.62, h * 0.72, w * 0.28, Math.PI, Math.PI * 1.48, false);
        ctx.stroke();
        ctx.fillStyle = pal.signInk;
        ctx.beginPath();
        ctx.moveTo(w * 0.68, h * 0.34);
        ctx.lineTo(w * 0.50, h * 0.38);
        ctx.lineTo(w * 0.59, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('30', w * 0.5, h * 0.74, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.42, transparent: false });

    const mileDecalMat = makeCanvasDecal('mat_milepost_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.signInk;
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.signInk;
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KM', w * 0.5, h * 0.34, w * 0.78);
        ctx.font = 'bold 82px sans-serif';
        ctx.fillText('42', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.56, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heavy_timber;
        const gHex = rHex(applied.accentColor, p.signalGo);
        const wHex = rHex(applied.accentColor, p.signalWarn);
        if (matByName.mat_track_ground) matByName.mat_track_ground.color.set(p.ground);
        if (matByName.mat_track_ballast) matByName.mat_track_ballast.color.set(p.ballast);
        if (matByName.mat_track_sleeper) matByName.mat_track_sleeper.color.set(p.sleeper);
        if (matByName.mat_track_rail) matByName.mat_track_rail.color.set(p.rail);
        if (matByName.mat_track_iron) matByName.mat_track_iron.color.set(p.iron);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_signal_housing) matByName.mat_signal_housing.color.set(p.signalBody);
        if (matByName.mat_signal_lens_go) {
            matByName.mat_signal_lens_go.color.set(gHex);
            setDayEmissive(matByName.mat_signal_lens_go, gHex, 0.32);
            setNightEmissive(matByName.mat_signal_lens_go, gHex, 1.55);
        }
        if (matByName.mat_signal_lens_warn) {
            matByName.mat_signal_lens_warn.color.set(wHex);
            setDayEmissive(matByName.mat_signal_lens_warn, wHex, 0.18);
            setNightEmissive(matByName.mat_signal_lens_warn, wHex, 1.25);
        }
    });

    const evalArcPoint = (radius, phi, y) => [
        L.halfSnap - radius * Math.cos(phi),
        y,
        -L.halfSnap + radius * Math.sin(phi)
    ];

    const buildArcPath = (radius, y, steps, phiStart = 0, phiEnd = Math.PI * 0.5) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const phi = phiStart + u * (phiEnd - phiStart);
            pts.push(evalArcPoint(radius, phi, y));
        }
        return pts;
    };

    const trackBedGroup = makeGroup('railbed_assembly');
    animGroup.add(trackBedGroup);

    const groundSlab = markNamedPart(makeMesh(
        'track_ground_slab',
        makeRoundedBox(L.snap, L.subBaseH, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matGround
    ));
    groundSlab.position.set(0, L.subBaseH * 0.5, 0);
    trackBedGroup.add(groundSlab);

    const ballastProf = [
        [-0.02, -L.ballastBotW * 0.5],
        [L.ballastH * 0.76, -L.ballastTopW * 0.5 - 0.10],
        [L.ballastH, -L.ballastTopW * 0.5],
        [L.ballastH, L.ballastTopW * 0.5],
        [L.ballastH * 0.76, L.ballastTopW * 0.5 + 0.10],
        [-0.02, L.ballastBotW * 0.5]
    ];
    const ballastGeo = makeLoftSurface(
        buildArcPath(L.rCurve, L.subBaseH, 16),
        [
            { t: 0, profile: ballastProf, scaleX: 1, scaleY: 1 },
            { t: 1, profile: ballastProf, scaleX: 1, scaleY: 1 }
        ],
        { tubularSeg: 16, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const ballastBed = markNamedPart(makeMesh('track_ballast_bed', ballastGeo, matBallast));
    trackBedGroup.add(ballastBed);

    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperLen, L.sleeperH, L.sleeperW, 0.016, 1, L.smooth));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.026, 0.18, 0.005, 1, 2.5));
    const boltGeo = makeRoundedBox(0.032, 0.022, 0.032, 0.005, 1, 2.4);

    for (let i = 0; i < L.sleeperCount; i++) {
        const u = (i + 0.5) / L.sleeperCount;
        const phi = u * Math.PI * 0.5;
        const [sx, sy, sz] = evalArcPoint(L.rCurve, phi, L.sleeperTopY - L.sleeperH * 0.5);
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(sx, sy, sz);
        sleeper.rotation.set(0, phi, (rand() - 0.5) * 0.022);
        trackBedGroup.add(sleeper);

        for (const [rSide, tag] of [[L.rInner, 'in'], [L.rOuter, 'out']]) {
            const [px, py, pz] = evalArcPoint(rSide, phi, L.sleeperTopY + 0.006);
            const plate = makeMesh(`rail_tieplate_${tag}_${i + 1}`, tiePlateGeo, matIron);
            plate.position.set(px, py, pz);
            plate.rotation.set(0, phi, 0);
            trackBedGroup.add(plate);

            if (i % 2 === 0) {
                for (const bOff of [-0.085, 0.085]) {
                    const [bx, by, bz] = evalArcPoint(rSide + bOff, phi, L.sleeperTopY + 0.022);
                    const bolt = makeMesh(`rail_spike_${tag}_${i + 1}_${bOff > 0 ? 'a' : 'b'}`, boltGeo, matIron, false);
                    bolt.position.set(bx, by, bz);
                    bolt.rotation.set(0, phi, 0);
                    trackBedGroup.add(bolt);
                }
            }
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    boltGeo.dispose();

    const railProf = [
        [0.0, -0.075], [0.030, -0.075], [0.044, -0.028], [0.112, -0.028],
        [0.124, -0.048], [L.railH, -0.044], [L.railH, 0.044], [0.124, 0.048],
        [0.112, 0.028], [0.044, 0.028], [0.030, 0.075], [0.0, 0.075]
    ];
    const railBaseY = L.sleeperTopY - 0.008;

    const innerRailGeo = makeLoftSurface(
        buildArcPath(L.rInner, railBaseY, 20),
        [
            { t: 0, profile: railProf, scaleX: 1, scaleY: 1 },
            { t: 1, profile: railProf, scaleX: 1, scaleY: 1 }
        ],
        { tubularSeg: 20, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const innerRail = markNamedPart(makeMesh('track_rail_inner', innerRailGeo, matRail));
    trackBedGroup.add(innerRail);

    const outerRailGeo = makeLoftSurface(
        buildArcPath(L.rOuter, railBaseY, 20),
        [
            { t: 0, profile: railProf, scaleX: 1, scaleY: 1 },
            { t: 1, profile: railProf, scaleX: 1, scaleY: 1 }
        ],
        { tubularSeg: 20, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const outerRail = markNamedPart(makeMesh('track_rail_outer', outerRailGeo, matRail));
    trackBedGroup.add(outerRail);

    const fishplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.076, 0.44, 0.006, 1, 2.5));
    for (const [rSide, tag] of [[L.rInner, 'in'], [L.rOuter, 'out']]) {
        const phiMid = Math.PI * 0.25;
        for (const fOff of [-0.046, 0.046]) {
            const [fx, fy, fz] = evalArcPoint(rSide + fOff, phiMid, railBaseY + 0.078);
            const fp = makeMesh(`rail_fishplate_${tag}_${fOff > 0 ? 'a' : 'b'}`, fishplateGeo, matIron);
            fp.position.set(fx, fy, fz);
            fp.rotation.set(0, phiMid, 0);
            trackBedGroup.add(fp);
        }
    }
    fishplateGeo.dispose();

    const drainGrate = markNamedPart(makeMesh(
        'track_inner_culvert_drain',
        makeRecessedPanel(0.68, 0.08, 0.68, 0.07, 0.055, 0.008, { upAxis: '+y' }),
        matIron
    ));
    drainGrate.position.set(2.34, L.subBaseH + 0.015, -2.34);
    animGroup.add(drainGrate);

    const culvertCurb = makeMesh(
        'track_inner_culvert_curb',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.09, 0.84, 0.014, 1, 2.5)),
        matConcrete
    );
    culvertCurb.position.set(2.34, L.subBaseH + 0.005, -2.34);
    animGroup.add(culvertCurb);

    const cableTrough = markNamedPart(makeMesh(
        'track_cable_trough',
        makeRecessedPanel(0.42, 0.09, 1.80, 0.05, 0.06, 0.008, { upAxis: '+y' }),
        matConcrete
    ));
    cableTrough.position.set(-2.36, L.subBaseH + 0.025, -1.25);
    animGroup.add(cableTrough);

    const rockOffsets = [
        [-2.42, 0.14, 2.34, 0.22],
        [-2.14, 0.12, 2.52, 0.15],
        [2.46, 0.12, -1.68, 0.14],
        [-1.42, 0.13, 2.48, 0.18]
    ];
    for (let i = 0; i < rockOffsets.length; i++) {
        const [rx, ry, rz, rRad] = rockOffsets[i];
        const rock = makeMesh(
            `track_embankment_boulder_${i + 1}`,
            makeSmoothBlob(rRad, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.2, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.1, seed: 41 + i * 17 }),
            matBallast
        );
        rock.position.set(rx, L.subBaseH + rRad * 0.22, rz);
        rock.rotation.set(0, rand() * Math.PI * 2, 0);
        animGroup.add(rock);
    }

    if (hasSignalAndBarrier) {
        const checkProf = [
            [0.0, -0.042], [0.03, -0.042], [0.115, -0.026],
            [0.115, 0.026], [0.03, 0.042], [0.0, 0.042]
        ];
        const checkRailGeo = makeLoftSurface(
            buildArcPath(L.rCheck, railBaseY, 16, 0.06 * Math.PI * 0.5, 0.94 * Math.PI * 0.5),
            [
                { t: 0, profile: checkProf, scaleX: 1, scaleY: 1 },
                { t: 1, profile: checkProf, scaleX: 1, scaleY: 1 }
            ],
            { tubularSeg: 16, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        const checkRail = markNamedPart(makeMesh('track_safety_check_rail', checkRailGeo, matIron));
        trackBedGroup.add(checkRail);

        const spacerGeo = makeRoundedBox(0.14, 0.06, 0.12, 0.008, 1, 2.4);
        for (const uSp of [0.16, 0.5, 0.84]) {
            const phiSp = uSp * Math.PI * 0.5;
            const [bx, by, bz] = evalArcPoint((L.rInner + L.rCheck) * 0.5, phiSp, railBaseY + 0.05);
            const spacer = makeMesh(`check_rail_spacer_${Math.round(uSp * 100)}`, spacerGeo, matIron);
            spacer.position.set(bx, by, bz);
            spacer.rotation.set(0, phiSp, 0);
            trackBedGroup.add(spacer);
        }
        spacerGeo.dispose();

        const signalGroup = makeGroup('railway_signal_assembly');
        signalGroup.position.set(-1.92, L.subBaseH, 1.56);
        signalGroup.rotation.set(0, Math.PI * 0.22, 0);
        animGroup.add(signalGroup);

        const sigPlinth = markNamedPart(makeMesh(
            'signal_concrete_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.24, 0.62, 0.022, 1, 2.5)),
            matConcrete
        ));
        sigPlinth.position.set(0, 0.10, 0);
        signalGroup.add(sigPlinth);

        const mastGeo = makeLatheProfile([
            [0.0, 0.0], [0.11, 0.0], [0.11, 0.08], [0.076, 0.12],
            [0.062, 2.28], [0.082, 2.34], [0.066, 2.42], [0.0, 2.42]
        ], 10);
        const sigMast = markNamedPart(makeMesh('signal_steel_mast', mastGeo, matIron));
        sigMast.position.set(0, 0.20, 0);
        signalGroup.add(sigMast);

        for (let r = 0; r < 5; r++) {
            const ry = 0.46 + r * 0.34;
            makeStrutBetween(
                `signal_ladder_rung_${r + 1}`,
                [-0.14, ry, -0.09], [0.14, ry, -0.09],
                0.014, matIron, { embed: 0.015, radialSeg: 6, parent: signalGroup }
            );
        }
        makeStrutBetween('signal_ladder_rail_l', [-0.14, 0.20, -0.09], [-0.14, 1.92, -0.09], 0.016, matIron, { embed: 0.02, radialSeg: 6, parent: signalGroup });
        makeStrutBetween('signal_ladder_rail_r', [0.14, 0.20, -0.09], [0.14, 1.92, -0.09], 0.016, matIron, { embed: 0.02, radialSeg: 6, parent: signalGroup });

        const headHousing = markNamedPart(makeMesh(
            'signal_aspect_housing',
            makeRecessedPanel(0.38, 0.72, 0.26, 0.048, 0.05, 0.014, { upAxis: '+z' }),
            matSignalBody
        ));
        headHousing.position.set(0, 2.02, 0.13);
        signalGroup.add(headHousing);

        const hoodGeo = makeRoundedBox(0.24, 0.036, 0.20, 0.008, 1, 2.4);
        const lensGeo = makeLatheProfile([[0.0, 0.0], [0.095, 0.0], [0.095, 0.03], [0.072, 0.052], [0.0, 0.058]], 10);

        const lensUpper = markNamedPart(makeMesh('signal_lens_upper', lensGeo, matSignalGo, false));
        lensUpper.rotation.x = Math.PI * 0.5;
        lensUpper.position.set(0, 2.18, 0.22);
        signalGroup.add(lensUpper);

        const hoodUpper = makeMesh('signal_hood_upper', hoodGeo, matSignalBody);
        hoodUpper.position.set(0, 2.29, 0.31);
        signalGroup.add(hoodUpper);

        const lensLower = markNamedPart(makeMesh('signal_lens_lower', lensGeo, matSignalWarn, false));
        lensLower.rotation.x = Math.PI * 0.5;
        lensLower.position.set(0, 1.86, 0.22);
        signalGroup.add(lensLower);

        const hoodLower = makeMesh('signal_hood_lower', hoodGeo, matSignalBody);
        hoodLower.position.set(0, 1.97, 0.31);
        signalGroup.add(hoodLower);
        hoodGeo.dispose();
        lensGeo.dispose();

        const signBoard = markNamedPart(makeMesh(
            'signal_curve_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.46, 0.05, 0.012, 1, 2.5)),
            matConcrete
        ));
        signBoard.position.set(0, 1.24, 0.095);
        signalGroup.add(signBoard);
        mountSurfaceDecal('signal_curve_sign_graphic', signBoard, signDecalMat, [0.40, 0.40], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: signalGroup
        });

        const relayBox = markNamedPart(makeMesh(
            'trackside_relay_cabinet',
            makeRecessedPanel(0.54, 0.78, 0.44, 0.055, 0.045, 0.016, { upAxis: '+z' }),
            matConcrete
        ));
        relayBox.position.set(0.66, 0.38, -0.08);
        signalGroup.add(relayBox);

        const relayRoof = makeMesh(
            'trackside_relay_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.60, 0.07, 0.50, 0.012, 1, 2.5)),
            matIron
        );
        relayRoof.position.set(0.66, 0.79, -0.08);
        signalGroup.add(relayRoof);

        const conduitGeo = makeTaperedTube(
            [[0.66, 0.14, 0.08], [0.66, 0.04, 0.48], [0.22, 0.04, 0.86]],
            0.032, 10, 6
        );
        const conduit = makeMesh('relay_cable_conduit', conduitGeo, matIron);
        signalGroup.add(conduit);

        const bollardGeo = makeRoundedBox(0.11, 0.46, 0.11, 0.014, 1, 2.5);
        const capGeo = makeRoundedBox(0.095, 0.06, 0.095, 0.010, 1, 2.5);
        for (const [idx, uB] of [0.18, 0.50, 0.82].entries()) {
            const phiB = uB * Math.PI * 0.5;
            const [bx, by, bz] = evalArcPoint(L.rCurve + L.ballastBotW * 0.5 + 0.18, phiB, L.subBaseH + 0.21);
            const post = makeMesh(`track_reflector_post_${idx + 1}`, bollardGeo, matSignalBody);
            post.position.set(bx, by, bz);
            post.rotation.set(0, phiB, 0);
            animGroup.add(post);

            const cap = makeMesh(`track_reflector_cap_${idx + 1}`, capGeo, matSignalWarn, false);
            cap.position.set(bx, L.subBaseH + 0.455, bz);
            cap.rotation.set(0, phiB, 0);
            animGroup.add(cap);
        }
        bollardGeo.dispose();
        capGeo.dispose();

        addAutoCollider(signalGroup, { name: 'col_signal_mast', type: 'box', parentNode: animGroup, layer: 'architecture' });
    } else {
        const mileGroup = makeGroup('track_milepost_assembly');
        mileGroup.position.set(-1.88, L.subBaseH, 1.62);
        mileGroup.rotation.set(0, Math.PI * 0.25, 0);
        animGroup.add(mileGroup);

        const milePlinth = makeMesh(
            'milepost_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.14, 0.32, 0.016, 1, 2.5)),
            matConcrete
        );
        milePlinth.position.set(0, 0.05, 0);
        mileGroup.add(milePlinth);

        const mileStone = markNamedPart(makeMesh(
            'milepost_stone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.68, 0.18, 0.022, 1, 2.4)),
            matConcrete
        ));
        mileStone.position.set(0, 0.42, 0);
        mileGroup.add(mileStone);
        mountSurfaceDecal('milepost_label_decal', mileStone, mileDecalMat, [0.24, 0.28], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: mileGroup
        });
    }

    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['rail_port', 'road_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.railTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['rail_port', 'road_port'] });
    addSocket('tile_center', animGroup, [0, L.subBaseH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(trackBedGroup, { name: 'col_railbed_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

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