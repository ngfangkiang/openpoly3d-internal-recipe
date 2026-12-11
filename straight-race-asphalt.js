// Asset: straight_race_asphalt | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 8.0m grid-locked motorsport asphalt straight with alternating apex kerbs, recessed drains, Armco + tire barriers, and optional timing gantry.
// Rig: static_diorama (locked 8.0m Z-seam flush alignment, entry_port/exit_port tangent sockets).

export const meta = {
    id: 'straight_race_asphalt',
    name: 'Straight Race Asphalt',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface'],
    sceneTags: ['race', 'racing', 'track', 'asphalt', 'straight', 'motorsport', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_circuit', options: ['gp_circuit', 'endurance_night', 'street_drift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        kerbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.22, step: 0.02 },
        kerbSegments: { type: 'number', group: 'structure', default: 8, min: 4, max: 10, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        hasTimingGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'GP Circuit Straight', values: { colorway: 'gp_circuit', accentColor: '', kerbHeight: 0.14, kerbSegments: 8, hasTireBarrier: true, hasTimingGantry: true, nightMode: false } },
        compact_min: { label: 'Open Track Slab', values: { colorway: 'gp_circuit', accentColor: '', kerbHeight: 0.10, kerbSegments: 4, hasTireBarrier: false, hasTimingGantry: false, nightMode: false } },
        grand_max: { label: 'Pro Drift Gantry', values: { colorway: 'street_drift', accentColor: '', kerbHeight: 0.22, kerbSegments: 10, hasTireBarrier: true, hasTimingGantry: true, nightMode: false } },
        night_or_state: { label: 'Endurance Night Sector', values: { colorway: 'endurance_night', accentColor: '#00E5FF', kerbHeight: 0.16, kerbSegments: 8, hasTireBarrier: true, hasTimingGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Street Drift Barrier', values: { colorway: 'street_drift', accentColor: '#FF9E2C', kerbHeight: 0.18, kerbSegments: 6, hasTireBarrier: true, hasTimingGantry: false, nightMode: false } }
    },
    relatedAssets: ['curved_race_asphalt_90', 'race_pit_lane_garage', 'race_start_finish_arch', 'formula_gt_racer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_circuit', 'endurance_night', 'street_drift'], 'gp_circuit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const kerbHeight = clamp(options.kerbHeight, 0.10, 0.22, 0.14);
    const kerbSegments = clampInt(options.kerbSegments, 4, 10, 8);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const hasTimingGantry = options.hasTimingGantry !== undefined ? Boolean(options.hasTimingGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, kerbHeight, kerbSegments, hasTireBarrier, hasTimingGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        gp_circuit: {
            asphalt: '#2B3038', base: '#6E7580', verge: '#4E8C44',
            kerbA: '#D63842', kerbB: '#F4F2EC', line: '#F2F4F8',
            steel: '#B8C4D0', iron: '#3A414A', tire: '#24282E',
            bannerBg: '#1C2330', bannerAccent: '#E03E48', glow: '#FF4040'
        },
        endurance_night: {
            asphalt: '#22262E', base: '#4C5360', verge: '#365846',
            kerbA: '#2474D6', kerbB: '#EAF0F6', line: '#DCE6F2',
            steel: '#94A2B2', iron: '#2C323B', tire: '#1E2228',
            bannerBg: '#141B29', bannerAccent: '#00E5FF', glow: '#00E5FF'
        },
        street_drift: {
            asphalt: '#32363E', base: '#7B7D82', verge: '#8A8478',
            kerbA: '#E88B28', kerbB: '#F4EFE4', line: '#F2C94C',
            steel: '#AEB6BF', iron: '#383E46', tire: '#26292E',
            bannerBg: '#23262E', bannerAccent: '#FF9E2C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_circuit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        totalW: 8.0,
        baseH: 0.12,
        asphaltW: 5.20,
        asphaltH: 0.10,
        deckTopY: 0.22,
        vergeW: 1.38,
        vergeH: 0.09,
        vergeTopY: 0.21,
        kerbW: 0.44,
        kerbH: kerbHeight,
        kerbX: 2.78,
        barrierX: 3.68,
        tireX: 3.30,
        rTireMajor: 0.23,
        rTireTube: 0.095,
        gantryPostX: 3.56,
        gantryBeamY: 3.62,
        gantryClearY: 3.16,
        smooth: roleProfile.smoothness || 2.55
    });

    const matBase = makeMat('mat_track_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVerge = makeMat('mat_track_verge', 'primary_surface', {
        color: pal.verge, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_kerb_primary', 'secondary_trim', {
        color: pal.kerbA, roughness: 0.72, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.74, metalness: 0.03
    });
    const matLine = makeMat('mat_track_line', 'primary_surface', {
        color: pal.line, roughness: 0.64, metalness: 0.02
    });
    const matSteel = makeMat('mat_track_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_track_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_track_signal_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSkidDecal = makeCanvasDecal('mat_asphalt_skid_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const tracksX = [w * 0.24, w * 0.36, w * 0.64, w * 0.76];
        for (const tx of tracksX) {
            const grad = ctx.createLinearGradient(tx - 18, 0, tx + 18, 0);
            grad.addColorStop(0, 'rgba(12,14,18,0)');
            grad.addColorStop(0.5, 'rgba(12,14,18,0.42)');
            grad.addColorStop(1, 'rgba(12,14,18,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(tx - 18, 0, 36, h);
        }
        ctx.strokeStyle = 'rgba(240,244,248,0.34)';
        ctx.lineWidth = 6;
        for (const ty of [h * 0.20, h * 0.50, h * 0.80]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.10, ty);
            ctx.lineTo(w * 0.15, ty);
            ctx.moveTo(w * 0.85, ty);
            ctx.lineTo(w * 0.90, ty);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(242,244,248,0.22)';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SECTOR 01', w * 0.5, h * 0.52, w * 0.56);
    }, {
        size: 512, roughness: 0.86, metalness: 0.01,
        transparent: true, polygonOffset: true
    });

    const matGantrySign = makeCanvasDecal('mat_gantry_banner_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.bannerAccent;
        ctx.fillRect(0, 0, w, h * 0.14);
        ctx.fillRect(0, h * 0.86, w, h * 0.14);
        const sq = Math.round(h * 0.18);
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#F4F6FA' : '#181C24';
                ctx.fillRect(14 + c * sq, h * 0.14 + r * sq, sq, sq);
                ctx.fillRect(w - 14 - (c + 1) * sq, h * 0.14 + r * sq, sq, sq);
            }
        }
        ctx.fillStyle = '#F6F8FC';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX CIRCUIT', w * 0.5, h * 0.44, w * 0.56);
        ctx.fillStyle = pal.bannerAccent;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SECTOR 01 // STRAIGHT', w * 0.5, h * 0.72, w * 0.54);
    }, {
        width: 512, height: 256, roughness: 0.44, metalness: 0.08,
        transparent: false, polygonOffset: true,
        dayEmissive: pal.bannerAccent, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.bannerAccent, nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_circuit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_base) matByName.mat_track_base.color.set(p.base);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_verge) matByName.mat_track_verge.color.set(p.verge);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_track_line) matByName.mat_track_line.color.set(p.line);
        if (matByName.mat_track_steel) matByName.mat_track_steel.color.set(p.steel);
        if (matByName.mat_track_iron) matByName.mat_track_iron.color.set(p.iron);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tire);
        if (matByName.mat_track_signal_led) {
            matByName.mat_track_signal_led.color.set(g);
            setDayEmissive(matByName.mat_track_signal_led, g, 0.28);
            setNightEmissive(matByName.mat_track_signal_led, g, 1.55);
        }
        if (matByName.mat_gantry_banner_decal) {
            setDayEmissive(matByName.mat_gantry_banner_decal, g, 0.06);
            setNightEmissive(matByName.mat_gantry_banner_decal, g, 0.45);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.totalW, L.baseH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const asphaltDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.asphaltW, L.asphaltH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    asphaltDeck.position.set(0, L.baseH + L.asphaltH * 0.5, 0);
    animGroup.add(asphaltDeck);

    mountSurfaceDecal('track_skid_overlay', asphaltDeck, matSkidDecal, [L.asphaltW * 0.88, L.snap * 0.94], {
        face: '+y',
        surfaceOffset: 0.0045
    });

    const centerDashGeo = makeRoundedBox(0.14, 0.015, 1.04, 0.003, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const dz = -L.halfSnap + (i + 0.5) * (L.snap / 4);
        const dash = makeMesh(`track_center_dash_${i + 1}`, centerDashGeo, matLine);
        dash.position.set(0, L.deckTopY + 0.0075, dz);
        animGroup.add(dash);
    }
    centerDashGeo.dispose();

    const kerbSegLen = L.snap / kerbSegments;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, L.kerbH, kerbSegLen, 0.016, {
        segments: 1, smoothness: 2.5, flatAxes: ['z']
    }));
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.48, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const studBaseGeo = makeRoundedBox(0.12, 0.022, 0.14, 0.005, 1, 2.5);
    const studLensGeo = makeRoundedBox(0.08, 0.018, 0.08, 0.004, 1, 2.5);
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.34, 0.10, 0.014, 1, 2.4));

    const armcoPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.72, 0.09, 0.010, 1, 2.5));
    const armcoRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.16, L.snap, 0.012, {
        segments: 1, smoothness: 2.5, flatAxes: ['z']
    }));
    const tireGeo = new THREE.TorusGeometry(L.rTireMajor, L.rTireTube, 7, 10);
    tireGeo.rotateX(Math.PI * 0.5);
    const tireHubGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.42, 7);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const verge = markNamedPart(makeMesh(
            `track_verge_${tag}`,
            makeRoundedBox(L.vergeW, L.vergeH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matVerge
        ));
        verge.position.set(sgn * (L.asphaltW * 0.5 + 0.01 + L.vergeW * 0.5), L.baseH + L.vergeH * 0.5, 0);
        animGroup.add(verge);

        const edgeLine = makeMesh(
            `track_limit_line_${tag}`,
            makeRoundedBox(0.12, 0.015, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matLine
        );
        edgeLine.position.set(sgn * (L.asphaltW * 0.5 - 0.18), L.deckTopY + 0.0075, 0);
        animGroup.add(edgeLine);

        for (let k = 0; k < kerbSegments; k++) {
            const kz = -L.halfSnap + (k + 0.5) * kerbSegLen;
            const kMat = k % 2 === 0 ? matKerbA : matKerbB;
            const kerb = makeMesh(`track_kerb_${tag}_${k + 1}`, kerbGeo, kMat);
            kerb.position.set(sgn * L.kerbX, L.vergeTopY - 0.02 + L.kerbH * 0.5, kz);
            animGroup.add(kerb);
        }

        const drain = markNamedPart(makeMesh(`track_drain_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * (L.asphaltW * 0.5 - 0.34), L.deckTopY - 0.018, sgn * 1.85);
        animGroup.add(drain);

        const bollard = makeMesh(`track_distance_bollard_${tag}`, bollardGeo, matKerbA);
        bollard.position.set(sgn * 3.12, L.vergeTopY + 0.14, -sgn * 2.85);
        animGroup.add(bollard);

        for (const sz of [-2.8, 0, 2.8]) {
            const stud = makeMesh(`track_stud_housing_${tag}_${sz}`, studBaseGeo, matIron);
            stud.position.set(sgn * (L.asphaltW * 0.5 - 0.06), L.deckTopY + 0.009, sz);
            animGroup.add(stud);

            const lens = makeMesh(`track_stud_led_${tag}_${sz}`, studLensGeo, matGlow, false);
            lens.position.set(sgn * (L.asphaltW * 0.5 - 0.06), L.deckTopY + 0.020, sz);
            animGroup.add(lens);
        }

        if (hasTireBarrier) {
            for (const pz of [-3.0, -1.0, 1.0, 3.0]) {
                const post = makeMesh(`armco_post_${tag}_${pz}`, armcoPostGeo, matIron);
                post.position.set(sgn * L.barrierX, L.vergeTopY + 0.30, pz);
                animGroup.add(post);
            }
            const railLow = makeMesh(`armco_beam_low_${tag}`, armcoRailGeo, matSteel);
            railLow.position.set(sgn * (L.barrierX - 0.05), L.vergeTopY + 0.30, 0);
            animGroup.add(railLow);

            const railHigh = markNamedPart(makeMesh(`armco_beam_high_${tag}`, armcoRailGeo, matSteel));
            railHigh.position.set(sgn * (L.barrierX - 0.05), L.vergeTopY + 0.54, 0);
            animGroup.add(railHigh);

            for (const [idx, tz] of [-2.4, 0.0, 2.4].entries()) {
                const hub = makeMesh(`tire_stack_pin_${tag}_${idx + 1}`, tireHubGeo, matIron);
                hub.position.set(sgn * L.tireX, L.vergeTopY + 0.18, tz);
                animGroup.add(hub);

                const tMatBot = idx % 2 === 0 ? matTire : matKerbA;
                const tMatTop = idx % 2 === 0 ? matKerbB : matTire;

                const tireBot = makeMesh(`tire_barrier_bot_${tag}_${idx + 1}`, tireGeo, tMatBot);
                tireBot.position.set(sgn * L.tireX, L.vergeTopY + L.rTireTube - 0.01, tz);
                animGroup.add(tireBot);

                const tireTop = makeMesh(`tire_barrier_top_${tag}_${idx + 1}`, tireGeo, tMatTop);
                tireTop.position.set(sgn * L.tireX, L.vergeTopY + L.rTireTube * 2.85, tz);
                animGroup.add(tireTop);
            }
        }
    }

    kerbGeo.dispose();
    drainGeo.dispose();
    studBaseGeo.dispose();
    studLensGeo.dispose();
    bollardGeo.dispose();
    armcoPostGeo.dispose();
    armcoRailGeo.dispose();
    tireGeo.dispose();
    tireHubGeo.dispose();

    if (hasTimingGantry) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.34, 0.76, 0.020, 1, 2.4));
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 3.46, 0.20, 0.016, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matBase));
            plinth.position.set(sgn * L.gantryPostX, L.vergeTopY + 0.12, 0);
            animGroup.add(plinth);

            const colFront = makeMesh(`gantry_column_f_${tag}`, colGeo, matSteel);
            colFront.position.set(sgn * L.gantryPostX, L.vergeTopY + 1.94, 0.22);
            animGroup.add(colFront);

            const colRear = makeMesh(`gantry_column_r_${tag}`, colGeo, matSteel);
            colRear.position.set(sgn * L.gantryPostX, L.vergeTopY + 1.94, -0.22);
            animGroup.add(colRear);

            makeStrutBetween(`gantry_brace_low_${tag}`,
                [sgn * L.gantryPostX, L.vergeTopY + 0.45, -0.20],
                [sgn * L.gantryPostX, L.vergeTopY + 1.75, 0.20],
                0.032, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(`gantry_brace_high_${tag}`,
                [sgn * L.gantryPostX, L.vergeTopY + 1.75, 0.20],
                [sgn * L.gantryPostX, L.vergeTopY + 3.10, -0.20],
                0.032, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(`gantry_knee_brace_${tag}`,
                [sgn * L.gantryPostX, L.gantryBeamY - 0.78, 0],
                [sgn * (L.gantryPostX - 0.78), L.gantryBeamY - 0.08, 0],
                0.042, matSteel, { embed: 0.025, radialSeg: 6, parent: animGroup }
            );
        }
        plinthGeo.dispose();
        colGeo.dispose();

        const beamSpan = L.gantryPostX * 2 + 0.34;
        const beamMain = markNamedPart(makeMesh(
            'gantry_truss_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamSpan, 0.36, 0.62, 0.022, 1, 2.5)),
            matSteel
        ));
        beamMain.position.set(0, L.gantryBeamY, 0);
        animGroup.add(beamMain);

        const signBoard = markNamedPart(makeMesh(
            'gantry_sponsor_board',
            bakeConvexEdgeHighlight(makeRoundedBox(3.70, 0.78, 0.16, 0.018, 1, 2.5)),
            matIron
        ));
        signBoard.position.set(0, L.gantryBeamY + 0.12, 0);
        animGroup.add(signBoard);

        mountSurfaceDecal('gantry_banner_front', signBoard, matGantrySign, [3.48, 0.66], {
            face: '+z',
            surfaceOffset: 0.0045
        });
        mountSurfaceDecal('gantry_banner_back', signBoard, matGantrySign, [3.48, 0.66], {
            face: '-z',
            surfaceOffset: 0.0045
        });

        const lightBar = markNamedPart(makeMesh(
            'gantry_signal_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(2.24, 0.22, 0.24, 0.016, 1, 2.5)),
            matIron
        ));
        lightBar.position.set(0, L.gantryClearY + 0.12, 0);
        animGroup.add(lightBar);

        const podHoodGeo = makeRoundedBox(0.24, 0.16, 0.28, 0.012, 1, 2.4);
        const podLensGeo = makeRoundedBox(0.16, 0.10, 0.30, 0.008, 1, 2.5);
        for (let p = 0; p < 5; p++) {
            const px = -0.84 + p * 0.42;
            const hood = makeMesh(`gantry_light_hood_${p + 1}`, podHoodGeo, matIron);
            hood.position.set(px, L.gantryClearY + 0.12, 0);
            animGroup.add(hood);

            const lens = makeMesh(`gantry_light_led_${p + 1}`, podLensGeo, matGlow, false);
            lens.position.set(px, L.gantryClearY + 0.12, 0);
            animGroup.add(lens);
        }
        podHoodGeo.dispose();
        podLensGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_track_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.totalW * 0.5, L.deckTopY * 0.5, L.halfSnap],
        layer: 'terrain'
    });

    if (hasTireBarrier) {
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_barrier_${sgn > 0 ? 'l' : 'r'}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * 3.48, L.vergeTopY + 0.34, 0],
                halfExtents: [0.36, 0.36, L.halfSnap],
                layer: 'architecture'
            });
        }
    }

    if (hasTimingGantry) {
        addCollider({
            name: 'col_gantry_beam',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.gantryBeamY, 0],
            halfExtents: [L.gantryPostX + 0.22, 0.46, 0.34],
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