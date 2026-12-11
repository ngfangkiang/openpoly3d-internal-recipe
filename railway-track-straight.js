// Asset: railway_track_straight | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | 6.0m Grid-Locked Heavy Rail Segment

export const meta = {
    id: 'railway_track_straight',
    name: 'Railway Track Straight',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'rail_guideway'],
    sceneTags: ['railway', 'track', 'train', 'metro', 'rail', 'straight', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mainline_timber', options: ['mainline_timber', 'metro_concrete', 'industrial_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        hasSignalPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Mainline Timber Track', values: { colorway: 'mainline_timber', accentColor: '', ballastHeight: 0.22, sleeperCount: 8, hasSignalPost: true, nightMode: false } },
        compact_min: { label: 'Bare Low-Ballast Track', values: { colorway: 'mainline_timber', accentColor: '', ballastHeight: 0.16, sleeperCount: 6, hasSignalPost: false, nightMode: false } },
        grand_max: { label: 'Heavy Metro Concrete', values: { colorway: 'metro_concrete', accentColor: '', ballastHeight: 0.30, sleeperCount: 10, hasSignalPost: true, nightMode: false } },
        night_or_state: { label: 'Night Signal Mainline', values: { colorway: 'metro_concrete', accentColor: '#00E5FF', ballastHeight: 0.24, sleeperCount: 8, hasSignalPost: true, nightMode: true } },
        alt_silhouette: { label: 'Industrial Freight Line', values: { colorway: 'industrial_iron', accentColor: '#FF9E2C', ballastHeight: 0.20, sleeperCount: 9, hasSignalPost: false, nightMode: false } }
    },
    relatedAssets: ['railway_track_curve_90', 'railway_switch_junction', 'railway_level_crossing', 'railway_buffer_stop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeSmoothBlob, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mainline_timber', 'metro_concrete', 'industrial_iron'], 'mainline_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.30, 0.22);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasSignalPost = options.hasSignalPost !== undefined ? Boolean(options.hasSignalPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasSignalPost, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mainline_timber: {
            subBase: '#5A5854',
            ballast: '#7A7E85',
            sleeper: '#6E4726',
            rail: '#B8C4D0',
            iron: '#3A414A',
            concrete: '#8B929E',
            cabinet: '#525964',
            signalGo: '#32E875',
            signalWarn: '#FF9E2C'
        },
        metro_concrete: {
            subBase: '#4B515C',
            ballast: '#69707B',
            sleeper: '#9CA3AE',
            rail: '#C4D0DC',
            iron: '#323842',
            concrete: '#A6ADB8',
            cabinet: '#455162',
            signalGo: '#00E5FF',
            signalWarn: '#FF9E2C'
        },
        industrial_iron: {
            subBase: '#4E463F',
            ballast: '#635C56',
            sleeper: '#4D3725',
            rail: '#A8B2BC',
            iron: '#343235',
            concrete: '#777A80',
            cabinet: '#6B5238',
            signalGo: '#FF9E2C',
            signalWarn: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mainline_timber;
    const goHex = resolveHex(accentColor, pal.signalGo);
    const warnHex = pal.signalWarn;

    const L = strictLayout({
        snap: 6.0,
        subBaseW: 5.40,
        subBaseH: 0.08,
        ballastBotW: 4.10,
        ballastTopW: 3.04,
        ballastH: ballastHeight,
        ballastBaseY: 0.06,
        ballastTopY: 0.06 + ballastHeight,
        sleeperW: 2.54,
        sleeperH: 0.15,
        sleeperD: 0.24,
        sleeperTopY: 0.06 + ballastHeight + 0.10,
        railHalfGauge: 0.7175,
        tiePlateH: 0.024,
        railH: 0.185,
        railBaseY: 0.06 + ballastHeight + 0.10 + 0.016,
        railTopY: 0.06 + ballastHeight + 0.10 + 0.016 + 0.185,
        troughX: 2.42,
        troughW: 0.34,
        troughH: 0.12,
        signalX: 2.02,
        signalZ: 1.15,
        mastH: 2.28,
        cabinetX: -2.02,
        cabinetZ: -1.18
    });

    const isConcreteSleeper = colorway === 'metro_concrete';
    const matSubBase = makeMat('mat_track_subbase', 'stone_mineral', {
        color: pal.subBase, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matBallast = makeMat('mat_track_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matSleeper = makeMat('mat_track_sleeper', isConcreteSleeper ? 'stone_mineral' : 'wood_natural', {
        color: pal.sleeper, roughness: isConcreteSleeper ? 0.82 : 0.74, metalness: 0.03,
        microTexture: true, microKind: isConcreteSleeper ? 'stone' : 'wood'
    });
    const matRail = makeMat('mat_track_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_track_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal'
    });
    const matConcrete = makeMat('mat_track_concrete', 'secondary_trim', {
        color: pal.concrete, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matCabinet = makeMat('mat_track_cabinet', 'primary_surface', {
        color: pal.cabinet, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.52,
        microTexture: true, microKind: 'panel_lines'
    });
    const matSignalGo = makeMat('mat_track_signal_go', 'emissive_core', {
        color: goHex, roughness: 0.12, metalness: 0.08,
        emissive: goHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: goHex, dayEmissiveIntensity: 0.35,
        nightEmissive: goHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matSignalWarn = makeMat('mat_track_signal_warn', 'emissive_core', {
        color: warnHex, roughness: 0.14, metalness: 0.08,
        emissive: warnHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: warnHex, dayEmissiveIntensity: 0.18,
        nightEmissive: warnHex, nightEmissiveIntensity: 1.25
    });

    const signDecalMat = makeCanvasDecal('mat_track_milepost_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2E333B';
        ctx.lineWidth = Math.round(w * 0.06);
        ctx.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);
        ctx.fillStyle = '#2E333B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.fillText('KM 14', w * 0.5, h * 0.34, w * 0.80);
        ctx.fillStyle = '#C93B4B';
        ctx.font = `bold ${Math.round(h * 0.32)}px sans-serif`;
        ctx.fillText('60', w * 0.5, h * 0.68, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.52, transparent: false });

    const hazardDecalMat = makeCanvasDecal('mat_track_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2E333B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2C94C';
        const stripeW = w * 0.18;
        for (let i = -2; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW * 2, h);
            ctx.lineTo(i * stripeW * 2 + stripeW, h);
            ctx.lineTo(i * stripeW * 2 + stripeW + h * 0.65, 0);
            ctx.lineTo(i * stripeW * 2 + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D222B';
        ctx.fillRect(w * 0.18, h * 0.22, w * 0.64, h * 0.56);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.fillText('SIG-04', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 256, height: 128, roughness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mainline_timber;
        const g = rHex(applied.accentColor, p.signalGo);
        if (matByName.mat_track_subbase) matByName.mat_track_subbase.color.set(p.subBase);
        if (matByName.mat_track_ballast) matByName.mat_track_ballast.color.set(p.ballast);
        if (matByName.mat_track_sleeper) matByName.mat_track_sleeper.color.set(p.sleeper);
        if (matByName.mat_track_rail) matByName.mat_track_rail.color.set(p.rail);
        if (matByName.mat_track_iron) matByName.mat_track_iron.color.set(p.iron);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_track_cabinet) matByName.mat_track_cabinet.color.set(p.cabinet);
        if (matByName.mat_track_signal_go) {
            matByName.mat_track_signal_go.color.set(g);
            setDayEmissive(matByName.mat_track_signal_go, g, 0.35);
            setNightEmissive(matByName.mat_track_signal_go, g, 1.65);
        }
        if (matByName.mat_track_signal_warn) {
            matByName.mat_track_signal_warn.color.set(p.signalWarn);
            setDayEmissive(matByName.mat_track_signal_warn, p.signalWarn, 0.18);
            setNightEmissive(matByName.mat_track_signal_warn, p.signalWarn, 1.25);
        }
    });

    const trackBedNodes = [];

    // 1. Primary Sub-base Foundation & Trapezoidal Gravel Ballast Bed (flush Z = ±3.0m seams)
    const subBase = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.subBaseW, L.subBaseH, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matSubBase
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subBase);
    trackBedNodes.push(subBase);

    const ballastPts = [
        [-L.ballastBotW * 0.5, 0],
        [L.ballastBotW * 0.5, 0],
        [L.ballastTopW * 0.5, L.ballastH],
        [-L.ballastTopW * 0.5, L.ballastH]
    ];
    const ballastGeo = makeBeveledExtrude(ballastPts, L.snap, 0, {
        axis: 'z', cornerRadius: 0.035, cornerSegments: 2, bevelDepth: 0
    });
    const ballastBed = markNamedPart(makeMesh('track_ballast_bed', ballastGeo, matBallast));
    ballastBed.position.set(0, L.ballastBaseY, 0);
    animGroup.add(ballastBed);
    trackBedNodes.push(ballastBed);

    // Sculpted gravel shoulder stones embedded along both ballast slopes for silhouette relief
    const stoneBaseGeo = makeFaceted(makeSmoothBlob(0.085, { wSeg: 5, hSeg: 4, amp: 0.22, freq: 2.6, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.05, seed: 13 }));
    for (let i = 0; i < 12; i++) {
        const sgn = i % 2 === 0 ? 1 : -1;
        const sz = -2.65 + (i / 11) * 5.30 + (rand() - 0.5) * 0.22;
        const slopeFrac = 0.25 + rand() * 0.55;
        const sx = sgn * (L.ballastTopW * 0.5 + (L.ballastBotW - L.ballastTopW) * 0.5 * slopeFrac);
        const sy = L.ballastBaseY + L.ballastH * (1 - slopeFrac) + 0.01;
        const stone = makeMesh(`track_ballast_stone_${i + 1}`, stoneBaseGeo, matBallast, false);
        const rStone = 0.72 + rand() * 0.48;
        stone.scale.set(rStone, rStone * 0.85, rStone);
        stone.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3);
        stone.position.set(sx, sy, sz);
        animGroup.add(stone);
    }
    stoneBaseGeo.dispose();

    // 2. Outer Shoulder Drainage Troughs & Recessed Storm Grates (flush Z = ±3.0m seams)
    const troughGeo = makeRoundedBox(L.troughW, L.troughH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const grateGeo = makeRecessedPanel(0.24, 0.045, 0.44, 0.032, 0.032, 0.005, { upAxis: '+y' });
    const markerPostGeo = makeRoundedBox(0.08, 0.26, 0.08, 0.012, 1, 2.5);
    const reflectorGeo = makeRoundedBox(0.045, 0.06, 0.09, 0.008, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trough = markNamedPart(makeMesh(`track_cable_trough_${tag}`, troughGeo, matConcrete));
        trough.position.set(sgn * L.troughX, L.subBaseH + L.troughH * 0.5 - 0.015, 0);
        animGroup.add(trough);

        const grate = markNamedPart(makeMesh(`track_shoulder_drain_${tag}`, grateGeo, matIron));
        grate.position.set(sgn * L.troughX, L.subBaseH + L.troughH - 0.025, -sgn * 1.45);
        animGroup.add(grate);

        for (const mz of [-2.25, 2.25]) {
            const mPost = makeMesh(`track_marker_post_${tag}_${mz > 0 ? 'f' : 'b'}`, markerPostGeo, matConcrete);
            mPost.position.set(sgn * 2.08, L.subBaseH + 0.11, mz);
            animGroup.add(mPost);

            const mGlow = makeMesh(`track_marker_lens_${tag}_${mz > 0 ? 'f' : 'b'}`, reflectorGeo, matSignalWarn, false);
            mGlow.position.set(sgn * 2.08, L.subBaseH + 0.19, mz);
            animGroup.add(mGlow);
        }
    }
    troughGeo.dispose();
    grateGeo.dispose();
    markerPostGeo.dispose();
    reflectorGeo.dispose();

    // 3. Sleepers (Ties), Bolted Tie-Plates & Rail Clips
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.018, 1, 2.4));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, L.tiePlateH, 0.25, 0.006, 1, 2.6));
    const rBolt = 0.020;
    const clipBoltGeo = new THREE.CylinderGeometry(rBolt * 0.88, rBolt, 0.038, 6);

    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * (L.snap / sleeperCount);
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        if (i === 0) markNamedPart(sleeper);
        sleeper.position.set(0, L.sleeperTopY - L.sleeperH * 0.5, sz);
        if (!isConcreteSleeper) {
            sleeper.rotation.y = (rand() - 0.5) * 0.018;
        }
        animGroup.add(sleeper);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.railHalfGauge;
            const plate = makeMesh(`track_tieplate_${i + 1}_${tag}`, tiePlateGeo, matIron);
            plate.position.set(rx, L.sleeperTopY + L.tiePlateH * 0.5 - 0.006, sz);
            animGroup.add(plate);

            for (const bSide of [-1, 1]) {
                const bolt = makeMesh(`track_clip_${i + 1}_${tag}_${bSide > 0 ? 'o' : 'i'}`, clipBoltGeo, matIron, false);
                bolt.position.set(rx + bSide * 0.095, L.sleeperTopY + L.tiePlateH + 0.008, sz);
                animGroup.add(bolt);
            }
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    clipBoltGeo.dispose();

    // 4. Twin Sculpted Steel I-Beam Rails & Bolted Splice Fishplates (flush Z = ±3.0m seams)
    const railPts = [
        [-0.088, 0.0],
        [0.088, 0.0],
        [0.088, 0.030],
        [0.026, 0.044],
        [0.026, 0.128],
        [0.056, 0.142],
        [0.056, L.railH],
        [-0.056, L.railH],
        [-0.056, 0.142],
        [-0.026, 0.128],
        [-0.026, 0.044],
        [-0.088, 0.030]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railPts, L.snap, 0, {
        axis: 'z', cornerRadius: 0.006, cornerSegments: 1, bevelDepth: 0
    }));
    const fishplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.078, 0.44, 0.005, 1, 2.6));
    const spliceBoltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.085, 6);
    spliceBoltGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfGauge;
        const rail = markNamedPart(makeMesh(`track_steel_rail_${tag}`, railGeo, matRail));
        rail.position.set(rx, L.railBaseY, 0);
        animGroup.add(rail);
        trackBedNodes.push(rail);

        for (const fz of [-1.50, 1.50]) {
            const fpOuter = makeMesh(`track_fishplate_${tag}_${fz > 0 ? 'f' : 'b'}`, fishplateGeo, matIron);
            fpOuter.position.set(rx + sgn * 0.036, L.railBaseY + 0.086, fz);
            animGroup.add(fpOuter);

            const fpInner = makeMesh(`track_fishplate_in_${tag}_${fz > 0 ? 'f' : 'b'}`, fishplateGeo, matIron);
            fpInner.position.set(rx - sgn * 0.036, L.railBaseY + 0.086, fz);
            animGroup.add(fpInner);

            for (const bz of [-0.12, 0.12]) {
                const sBolt = makeMesh(`track_splice_bolt_${tag}_${fz > 0 ? 'f' : 'b'}_${bz > 0 ? '1' : '2'}`, spliceBoltGeo, matRail, false);
                sBolt.position.set(rx, L.railBaseY + 0.086, fz + bz);
                animGroup.add(sBolt);
            }
        }
    }
    railGeo.dispose();
    fishplateGeo.dispose();
    spliceBoltGeo.dispose();

    // 5. Optional Trackside Signal Post, Milepost Sign & Relay Cabinet (Structure Toggle)
    if (hasSignalPost) {
        const signalNodes = [];
        const sigPlinth = markNamedPart(makeMesh('signal_plinth', makeRoundedBox(0.56, 0.24, 0.56, 0.022, 1, 2.5), matConcrete));
        sigPlinth.position.set(L.signalX, L.subBaseH + 0.09, L.signalZ);
        animGroup.add(sigPlinth);
        signalNodes.push(sigPlinth);

        const baseFlange = makeMesh('signal_mast_flange', makeRoundedBox(0.34, 0.05, 0.34, 0.008, 1, 2.6), matIron);
        baseFlange.position.set(L.signalX, L.subBaseH + 0.22, L.signalZ);
        animGroup.add(baseFlange);

        const rMast = 0.068;
        const mastGeo = new THREE.CylinderGeometry(rMast * 0.88, rMast, L.mastH, 8);
        const mast = markNamedPart(makeMesh('signal_mast_pole', mastGeo, matIron));
        mast.position.set(L.signalX, L.subBaseH + 0.21 + L.mastH * 0.5, L.signalZ);
        animGroup.add(mast);
        signalNodes.push(mast);

        // Maintenance ladder rails & rungs on rear (+Z) side of mast for 360-degree silhouette detail
        const ladderRailGeo = makeRoundedBox(0.024, L.mastH * 0.82, 0.024, 0.004, 1, 2.6);
        const rungGeo = makeRoundedBox(0.24, 0.022, 0.022, 0.004, 1, 2.6);
        for (const lSgn of [-1, 1]) {
            const lRail = makeMesh(`signal_ladder_rail_${lSgn > 0 ? 'l' : 'r'}`, ladderRailGeo, matIron);
            lRail.position.set(L.signalX + lSgn * 0.11, L.subBaseH + 0.24 + L.mastH * 0.41, L.signalZ + 0.11);
            animGroup.add(lRail);
        }
        for (let r = 0; r < 6; r++) {
            const rung = makeMesh(`signal_ladder_rung_${r + 1}`, rungGeo, matIron, false);
            rung.position.set(L.signalX, L.subBaseH + 0.44 + r * 0.30, L.signalZ + 0.11);
            animGroup.add(rung);
        }
        ladderRailGeo.dispose();
        rungGeo.dispose();

        // Signal head housing + twin aspect lenses + hoods + rear inspection box
        const headY = L.subBaseH + 0.21 + L.mastH - 0.18;
        const sigHead = markNamedPart(makeMesh('signal_head_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.68, 0.26, 0.032, 2, 2.4)), matIron));
        sigHead.position.set(L.signalX, headY, L.signalZ - 0.08);
        animGroup.add(sigHead);
        signalNodes.push(sigHead);

        const rearHatch = makeMesh('signal_rear_hatch', makeRecessedPanel(0.24, 0.46, 0.06, 0.028, 0.022, 0.006, { upAxis: '+z' }), matCabinet);
        rearHatch.position.set(L.signalX, headY, L.signalZ + 0.06);
        animGroup.add(rearHatch);

        const rLens = 0.085;
        const lensGeo = new THREE.CylinderGeometry(rLens, rLens, 0.05, 10);
        lensGeo.rotateX(Math.PI * 0.5);
        const hoodGeo = makeRoundedBox(0.22, 0.032, 0.16, 0.008, 1, 2.5);

        const lensGo = markNamedPart(makeMesh('signal_lens_go', lensGeo, matSignalGo, false));
        lensGo.position.set(L.signalX, headY + 0.15, L.signalZ - 0.20);
        animGroup.add(lensGo);

        const hoodGo = makeMesh('signal_hood_go', hoodGeo, matIron);
        hoodGo.position.set(L.signalX, headY + 0.25, L.signalZ - 0.26);
        animGroup.add(hoodGo);

        const lensWarn = markNamedPart(makeMesh('signal_lens_warn', lensGeo, matSignalWarn, false));
        lensWarn.position.set(L.signalX, headY - 0.15, L.signalZ - 0.20);
        animGroup.add(lensWarn);

        const hoodWarn = makeMesh('signal_hood_warn', hoodGeo, matIron);
        hoodWarn.position.set(L.signalX, headY - 0.05, L.signalZ - 0.26);
        animGroup.add(hoodWarn);

        lensGeo.dispose();
        hoodGeo.dispose();

        // Milepost / speed sign mounted mid-mast facing -Z (oncoming) & +Z
        const signPlate = markNamedPart(makeMesh('signal_milepost_sign', makeRoundedBox(0.34, 0.34, 0.04, 0.008, 1, 2.5), matConcrete));
        signPlate.position.set(L.signalX, L.subBaseH + 1.28, L.signalZ - 0.09);
        animGroup.add(signPlate);
        mountSurfaceDecal('signal_milepost_face', signPlate, signDecalMat, [0.30, 0.30], { face: '-z', surfaceOffset: 0.0045 });

        // Asymmetric opposite-shoulder Trackside Relay Cabinet (-X, -Z)
        const cabNodes = [];
        const cabPlinth = makeMesh('relay_cabinet_plinth', makeRoundedBox(0.64, 0.18, 0.86, 0.018, 1, 2.5), matConcrete);
        cabPlinth.position.set(L.cabinetX, L.subBaseH + 0.06, L.cabinetZ);
        animGroup.add(cabPlinth);
        cabNodes.push(cabPlinth);

        const cabBody = markNamedPart(makeMesh('relay_cabinet_body', bakeConvexEdgeHighlight(makeRoundedBox(0.52, 0.86, 0.72, 0.024, 2, 2.5)), matCabinet));
        cabBody.position.set(L.cabinetX, L.subBaseH + 0.14 + 0.43, L.cabinetZ);
        animGroup.add(cabBody);
        cabNodes.push(cabBody);

        const cabRoof = makeMesh('relay_cabinet_roof', makeRoundedBox(0.58, 0.07, 0.78, 0.016, 1, 2.4), matIron);
        cabRoof.position.set(L.cabinetX, L.subBaseH + 1.02, L.cabinetZ);
        animGroup.add(cabRoof);

        const cabDoor = makeMesh('relay_cabinet_door', makeRecessedPanel(0.06, 0.66, 0.56, 0.035, 0.025, 0.006, { upAxis: '+x' }), matIron);
        cabDoor.position.set(L.cabinetX + 0.25, L.subBaseH + 0.57, L.cabinetZ);
        animGroup.add(cabDoor);

        const cabBeacon = makeMesh('relay_cabinet_status_led', makeRoundedBox(0.07, 0.07, 0.07, 0.012, 1, 2.5), matSignalGo, false);
        cabBeacon.position.set(L.cabinetX, L.subBaseH + 1.08, L.cabinetZ + 0.22);
        animGroup.add(cabBeacon);

        mountSurfaceDecal('relay_cabinet_hazard_label', cabBody, hazardDecalMat, [0.42, 0.18], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.12]
        });

        addAutoCollider(signalNodes, { name: 'col_signal_post', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(cabNodes, { name: 'col_relay_cabinet', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    // Standard #13 Track Sockets (exact centerline at rail top height, flush at z = ±3.0m)
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(trackBedNodes, { name: 'col_track_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });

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