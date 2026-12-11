// Asset: railway_track_straight | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m straight railway track tile with trapezoidal ballast bed, sleepers, I-beam steel rails,
// bolted tie-plates, recessed drainage grates, optional trackside signal post, and cable trough.

export const meta = {
    id: 'railway_track_straight',
    name: 'Straight Railway Track',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'tiling_surface'],
    sceneTags: ['railway', 'track', 'straight', 'train', 'rail', 'metro', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_timber', options: ['heritage_timber', 'modern_concrete', 'metro_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        hasSignalPost: { type: 'boolean', group: 'structure', default: true },
        hasCableTrough: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Heritage Timber Line', values: { colorway: 'heritage_timber', accentColor: '', ballastHeight: 0.24, sleeperCount: 8, hasSignalPost: true, hasCableTrough: true, nightMode: false } },
        compact_min: { label: 'Bare Low-Bed Track', values: { colorway: 'heritage_timber', accentColor: '', ballastHeight: 0.16, sleeperCount: 6, hasSignalPost: false, hasCableTrough: false, nightMode: false } },
        grand_max: { label: 'Heavy High-Ballast Line', values: { colorway: 'modern_concrete', accentColor: '', ballastHeight: 0.34, sleeperCount: 10, hasSignalPost: true, hasCableTrough: true, nightMode: false } },
        night_or_state: { label: 'Metro Night Corridor', values: { colorway: 'metro_steel', accentColor: '#00E5FF', ballastHeight: 0.26, sleeperCount: 8, hasSignalPost: true, hasCableTrough: true, nightMode: true } },
        alt_silhouette: { label: 'Concrete Utility Span', values: { colorway: 'modern_concrete', accentColor: '#FF9E2C', ballastHeight: 0.20, sleeperCount: 7, hasSignalPost: false, hasCableTrough: true, nightMode: false } }
    },
    relatedAssets: ['railway_track_curve_90', 'railway_level_crossing', 'railway_switch_junction', 'metro_station_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_timber', 'modern_concrete', 'metro_steel'], 'heritage_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.34, 0.24);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasSignalPost = options.hasSignalPost !== undefined ? Boolean(options.hasSignalPost) : true;
    const hasCableTrough = options.hasCableTrough !== undefined ? Boolean(options.hasCableTrough) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasSignalPost, hasCableTrough, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_timber: {
            subgrade: '#5B564D', ballast: '#7A7D82', curb: '#8B9098',
            sleeper: '#6E4726', rail: '#BCC8D4', iron: '#3A414A',
            signalBody: '#38404A', signalTop: '#36C96E', signalBot: '#FF9E2C', trough: '#8E939A'
        },
        modern_concrete: {
            subgrade: '#52575E', ballast: '#737982', curb: '#9AA1AA',
            sleeper: '#9CA3AC', rail: '#C6D1DC', iron: '#3E4652',
            signalBody: '#444C58', signalTop: '#36C96E', signalBot: '#FF9E2C', trough: '#8A919B'
        },
        metro_steel: {
            subgrade: '#363C46', ballast: '#4E5561', curb: '#646C78',
            sleeper: '#5A6370', rail: '#CFD9E3', iron: '#2B313A',
            signalBody: '#2D343E', signalTop: '#00E5FF', signalBot: '#FF3B6B', trough: '#555E6A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_timber;
    const primarySignalHex = resolveHex(accentColor, pal.signalTop);
    const secondarySignalHex = pal.signalBot;

    const baseH = 0.08;
    const ballastTopY = baseH - 0.02 + ballastHeight;
    const sleeperH = 0.14;
    const sleeperEmbed = 0.045;
    const sleeperTopY = ballastTopY - sleeperEmbed + sleeperH;
    const tiePlateH = 0.022;
    const tiePlateTopY = sleeperTopY - 0.006 + tiePlateH;
    const railH = 0.165;
    const railTopY = tiePlateTopY - 0.008 + railH;

    const L = strictLayout({
        snap: 6.0,
        baseW: 5.80,
        baseH,
        ballastBotHalfW: 1.96,
        ballastTopHalfW: 1.44,
        ballastH: ballastHeight,
        ballastTopY,
        sleeperW: 2.48,
        sleeperH,
        sleeperD: 0.24,
        sleeperEmbed,
        sleeperTopY,
        railHalfGauge: 0.72,
        tiePlateW: 0.24,
        tiePlateH,
        tiePlateD: 0.28,
        tiePlateTopY,
        railH,
        railTopY,
        troughX: -2.26,
        signalX: 2.24,
        signalZ: 0.72,
        smooth: roleProfile.smoothness || 2.35
    });

    const matSubgrade = makeMat('mat_rail_subgrade', 'stone_mineral', {
        color: pal.subgrade, roughness: 0.92, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBallast = makeMat('mat_rail_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.90, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCurb = makeMat('mat_rail_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.84, metalness: 0.04,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSleeper = makeMat('mat_rail_sleeper', colorway === 'heritage_timber' ? 'wood_natural' : 'stone_mineral', {
        color: pal.sleeper, roughness: colorway === 'heritage_timber' ? 0.76 : 0.82, metalness: 0.03,
        microTexture: true, microKind: colorway === 'heritage_timber' ? 'wood' : 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRailSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_rail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSignalBody = makeMat('mat_signal_housing', 'secondary_trim', {
        color: pal.signalBody, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72
    });
    const matTrough = makeMat('mat_cable_trough', 'stone_mineral', {
        color: pal.trough, roughness: 0.84, metalness: 0.04
    });
    const matSignalPrimary = makeMat('mat_signal_lens_primary', 'emissive_core', {
        color: primarySignalHex, roughness: 0.14, metalness: 0.08,
        emissive: primarySignalHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: primarySignalHex, dayEmissiveIntensity: 0.30,
        nightEmissive: primarySignalHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignalSecondary = makeMat('mat_signal_lens_secondary', 'emissive_core', {
        color: secondarySignalHex, roughness: 0.16, metalness: 0.08,
        emissive: secondarySignalHex, emissiveIntensity: nightMode ? 0.85 : 0.16,
        dayEmissive: secondarySignalHex, dayEmissiveIntensity: 0.16,
        nightEmissive: secondarySignalHex, nightEmissiveIntensity: 0.85
    });

    const matMarkerDecal = makeCanvasDecal('mat_km_marker_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5F2E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = Math.round(w * 0.06);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.28);
        ctx.fillStyle = '#F5F2E8';
        ctx.font = `bold ${Math.round(h * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LINE 01', w * 0.5, h * 0.21, w * 0.78);
        ctx.fillStyle = '#1E232A';
        ctx.font = `bold ${Math.round(h * 0.32)}px sans-serif`;
        ctx.fillText('KM 04', w * 0.5, h * 0.64, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_timber;
        const g1 = rHex(applied.accentColor, p.signalTop);
        if (matByName.mat_rail_subgrade) matByName.mat_rail_subgrade.color.set(p.subgrade);
        if (matByName.mat_rail_ballast) matByName.mat_rail_ballast.color.set(p.ballast);
        if (matByName.mat_rail_curb) matByName.mat_rail_curb.color.set(p.curb);
        if (matByName.mat_rail_sleeper) matByName.mat_rail_sleeper.color.set(p.sleeper);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.rail);
        if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
        if (matByName.mat_signal_housing) matByName.mat_signal_housing.color.set(p.signalBody);
        if (matByName.mat_cable_trough) matByName.mat_cable_trough.color.set(p.trough);
        if (matByName.mat_signal_lens_primary) {
            matByName.mat_signal_lens_primary.color.set(g1);
            setDayEmissive(matByName.mat_signal_lens_primary, g1, 0.30);
            setNightEmissive(matByName.mat_signal_lens_primary, g1, 1.55);
        }
        if (matByName.mat_signal_lens_secondary) {
            matByName.mat_signal_lens_secondary.color.set(p.signalBot);
            setDayEmissive(matByName.mat_signal_lens_secondary, p.signalBot, 0.16);
            setNightEmissive(matByName.mat_signal_lens_secondary, p.signalBot, 0.85);
        }
    });

    // 1. Primary Sub-grade Base & Trapezoidal Gravel Ballast Bed (flush Z seams)
    const subgradeMesh = markNamedPart(makeMesh(
        'rail_subgrade_base',
        makeRoundedBox(L.baseW, L.baseH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matSubgrade
    ));
    subgradeMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(subgradeMesh);

    const ballastProfile = [
        [-L.ballastBotHalfW, 0],
        [L.ballastBotHalfW, 0],
        [L.ballastTopHalfW, L.ballastH],
        [-L.ballastTopHalfW, L.ballastH]
    ];
    const ballastGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ballastProfile, L.snap, 0, {
        axis: 'z', bevelDepth: 0, creaseDeg: 38
    }), 0.05);
    const ballastMesh = markNamedPart(makeMesh('rail_ballast_bed', ballastGeo, matBallast));
    ballastMesh.position.set(0, L.baseH - 0.02, 0);
    animGroup.add(ballastMesh);

    // Retaining curbs & recessed trackside drainage grates
    const curbGeo = makeRoundedBox(0.18, 0.11, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.32, 0.048, 0.48, 0.036, 0.032, 0.006, { upAxis: '+y' });
    const reflectorPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.42, 0.075, 0.010, 1, 2.5));
    const reflectorLensGeo = makeRoundedBox(0.055, 0.085, 0.018, 0.004, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`rail_ballast_curb_${tag}`, curbGeo, matCurb));
        curb.position.set(sgn * (L.ballastBotHalfW + 0.06), L.baseH + 0.035, 0);
        animGroup.add(curb);

        const drain = markNamedPart(makeMesh(`rail_drain_grate_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * 2.56, L.baseH - 0.014, sgn * -1.45);
        animGroup.add(drain);

        const rPost = makeMesh(`rail_clearance_post_${tag}`, reflectorPostGeo, matCurb);
        rPost.position.set(sgn * 2.66, L.baseH + 0.19, sgn * 1.92);
        animGroup.add(rPost);

        for (const faceDir of [-1, 1]) {
            const lens = makeMesh(`rail_clearance_lens_${tag}_${faceDir > 0 ? 'f' : 'b'}`, reflectorLensGeo, matSignalSecondary, false);
            lens.position.set(sgn * 2.66, L.baseH + 0.31, sgn * 1.92 + faceDir * 0.041);
            animGroup.add(lens);
        }
    }
    curbGeo.dispose();
    drainGeo.dispose();
    reflectorPostGeo.dispose();
    reflectorLensGeo.dispose();

    // 2. Sleepers, Bolted Tie-Plates & Rail Clips
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.018, 1, L.smooth));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tiePlateW, L.tiePlateH, L.tiePlateD, 0.004, 1, 2.6));
    const clipGeo = new THREE.BoxGeometry(0.046, 0.036, 0.064);

    const stepZ = L.snap / sleeperCount;
    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * stepZ;
        const sleeper = makeMesh(`rail_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(0, L.sleeperTopY - L.sleeperH * 0.5, sz);
        if (colorway === 'heritage_timber') {
            sleeper.rotation.y = (rand() - 0.5) * 0.022;
        }
        if (i === 0 || i === sleeperCount - 1) markNamedPart(sleeper);
        animGroup.add(sleeper);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.railHalfGauge;
            const plate = makeMesh(`rail_tieplate_${tag}_${i + 1}`, tiePlateGeo, matIron);
            plate.position.set(rx, L.tiePlateTopY - L.tiePlateH * 0.5, sz);
            animGroup.add(plate);

            for (const cSgn of [-1, 1]) {
                const clip = makeMesh(`rail_clip_${tag}_${i + 1}_${cSgn > 0 ? 'o' : 'i'}`, clipGeo, matIron, false);
                clip.position.set(rx + cSgn * 0.072, L.tiePlateTopY + 0.010, sz);
                animGroup.add(clip);
            }
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    clipGeo.dispose();

    // 3. Gleaming Steel I-Beam Rails & Splice Fishplates (flush Z seams)
    const railProfile = [
        [-0.076, 0.0],
        [0.076, 0.0],
        [0.076, 0.022],
        [0.022, 0.040],
        [0.022, 0.112],
        [0.044, 0.126],
        [0.044, 0.156],
        [0.032, L.railH],
        [-0.032, L.railH],
        [-0.044, 0.156],
        [-0.044, 0.126],
        [-0.022, 0.112],
        [-0.022, 0.040],
        [-0.076, 0.022]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, L.snap, 0, {
        axis: 'z', bevelDepth: 0, creaseDeg: 32
    }), 0.08);
    const fishplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.068, 0.44, 0.004, 1, 2.6));
    const rBolt = 0.015;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.076, 6);
    boltGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfGauge;
        const railMesh = markNamedPart(makeMesh(`rail_steel_${tag}`, railGeo, matRailSteel));
        railMesh.position.set(rx, L.tiePlateTopY - 0.008, 0);
        animGroup.add(railMesh);

        for (const fz of [-1.5, 1.5]) {
            for (const sideSgn of [-1, 1]) {
                const fp = makeMesh(`rail_fishplate_${tag}_${fz > 0 ? 'f' : 'b'}_${sideSgn > 0 ? 'o' : 'i'}`, fishplateGeo, matIron);
                fp.position.set(rx + sideSgn * 0.030, L.tiePlateTopY + 0.068, fz);
                animGroup.add(fp);
            }
            for (const bz of [-0.12, 0.12]) {
                const bolt = makeMesh(`rail_splice_bolt_${tag}_${fz > 0 ? 'f' : 'b'}_${bz > 0 ? '1' : '2'}`, boltGeo, matRailSteel, false);
                bolt.position.set(rx, L.tiePlateTopY + 0.068, fz + bz);
                animGroup.add(bolt);
            }
        }
    }
    railGeo.dispose();
    fishplateGeo.dispose();
    boltGeo.dispose();

    // 4. Optional Trackside Concrete Cable Trough (Right Shoulder)
    if (hasCableTrough) {
        const troughBody = markNamedPart(makeMesh(
            'rail_cable_trough_body',
            makeRoundedBox(0.34, 0.16, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matTrough
        ));
        troughBody.position.set(L.troughX, L.baseH + 0.06, 0);
        animGroup.add(troughBody);

        const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.042, 1.16, 0.008, 1, 2.5));
        for (let i = 0; i < 5; i++) {
            const lz = -L.snap * 0.5 + (i + 0.5) * 1.20;
            const lid = makeMesh(`rail_cable_lid_${i + 1}`, lidGeo, matCurb);
            lid.position.set(L.troughX, L.baseH + 0.155, lz);
            animGroup.add(lid);
        }
        lidGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'rail_trough_junction',
            makeRecessedPanel(0.42, 0.24, 0.46, 0.04, 0.03, 0.008, { upAxis: '+y' }),
            matSignalBody
        ));
        jBox.position.set(L.troughX - 0.04, L.baseH + 0.11, -0.55);
        animGroup.add(jBox);
    }

    // 5. Optional Trackside Signal Post, Hooded Aspect Lamps, Back Relay Box & KM Decal
    const signalNodes = [];
    if (hasSignalPost) {
        const sx = L.signalX;
        const sz = L.signalZ;

        const plinth = markNamedPart(makeMesh(
            'signal_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.22, 0.56, 0.018, 1, L.smooth)),
            matCurb
        ));
        plinth.position.set(sx, L.baseH + 0.08, sz);
        animGroup.add(plinth);
        signalNodes.push(plinth);

        const basePlate = makeMesh(
            'signal_mast_flange',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.045, 0.32, 0.008, 1, 2.5)),
            matIron
        );
        basePlate.position.set(sx, L.baseH + 0.20, sz);
        animGroup.add(basePlate);

        const mastH = 2.15;
        const mast = markNamedPart(makeMesh(
            'signal_mast_column',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12, mastH, 0.12, 0.016, 1, 2.5)),
            matIron
        ));
        mast.position.set(sx, L.baseH + 0.20 + mastH * 0.5 - 0.02, sz);
        animGroup.add(mast);
        signalNodes.push(mast);

        // Diagonal structural brace to plinth
        makeStrutBetween('signal_mast_brace', [sx - 0.04, L.baseH + 0.62, sz - 0.02], [sx - 0.18, L.baseH + 0.19, sz - 0.14], [0.024, 0.028], matIron, {
            embed: 0.02, radialSeg: 6, parent: animGroup
        });

        // Rear service ladder rungs & relay cabinet (back_34 detail)
        const relayBox = markNamedPart(makeMesh(
            'signal_relay_cabinet',
            makeRecessedPanel(0.34, 0.44, 0.24, 0.032, 0.024, 0.008, { upAxis: '-z' }),
            matSignalBody
        ));
        relayBox.position.set(sx, L.baseH + 0.72, sz - 0.17);
        animGroup.add(relayBox);
        signalNodes.push(relayBox);

        const rungGeo = new THREE.BoxGeometry(0.24, 0.026, 0.026);
        for (let r = 0; r < 5; r++) {
            const rung = makeMesh(`signal_ladder_rung_${r + 1}`, rungGeo, matRailSteel, false);
            rung.position.set(sx, L.baseH + 1.08 + r * 0.24, sz - 0.09);
            animGroup.add(rung);
        }
        rungGeo.dispose();

        // Hooded 2-aspect signal head facing +Z (and visible from front_34)
        const headY = L.baseH + 1.98;
        const signalHead = markNamedPart(makeMesh(
            'signal_aspect_head',
            makeRecessedPanel(0.38, 0.68, 0.28, 0.042, 0.046, 0.014, { upAxis: '+z' }),
            matSignalBody
        ));
        signalHead.position.set(sx, headY, sz + 0.11);
        animGroup.add(signalHead);
        signalNodes.push(signalHead);

        const rLens = 0.088;
        const lensGeo = new THREE.CylinderGeometry(rLens, rLens, 0.04, 12);
        lensGeo.rotateX(Math.PI * 0.5);
        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.028, 0.16, 0.006, 1, 2.5));

        const topLens = makeMesh('signal_lens_top', lensGeo, matSignalPrimary, false);
        topLens.position.set(sx, headY + 0.15, sz + 0.22);
        animGroup.add(topLens);

        const botLens = makeMesh('signal_lens_bottom', lensGeo, matSignalSecondary, false);
        botLens.position.set(sx, headY - 0.15, sz + 0.22);
        animGroup.add(botLens);

        for (const ly of [headY + 0.245, headY - 0.055]) {
            const hood = makeMesh(`signal_visor_${ly > headY ? 'top' : 'bot'}`, hoodGeo, matIron);
            hood.position.set(sx, ly, sz + 0.30);
            animGroup.add(hood);
        }
        lensGeo.dispose();
        hoodGeo.dispose();

        // KM Marker plate + 256px surface decal
        const plateMesh = markNamedPart(makeMesh(
            'signal_km_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.32, 0.036, 0.006, 1, 2.5)),
            matSignalBody
        ));
        plateMesh.position.set(sx, L.baseH + 1.24, sz + 0.072);
        animGroup.add(plateMesh);
        mountSurfaceDecal('signal_km_plate_decal', plateMesh, matMarkerDecal, [0.28, 0.28], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 6. Modular Snap Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([subgradeMesh, ballastMesh], { name: 'col_rail_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (signalNodes.length > 0) {
        addAutoCollider(signalNodes, { name: 'col_signal_post', type: 'box', parentNode: animGroup, layer: 'architecture' });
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