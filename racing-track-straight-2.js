// Asset: racing_track_straight | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m x 8.0m Apex Motorsport straight with chamfered kerbs, tire barriers, recessed drains & timing gantry.
// Static diorama grid-locked at 8.0m with flush Z-seam faces, raised solid lane markings & localized night LEDs.

export const meta = {
    id: 'racing_track_straight',
    name: 'Apex Racing Track Straight',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'straight', 'motorsport', 'circuit', 'modular', 'asphalt', 'apex'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grand_prix', options: ['grand_prix', 'night_circuit', 'rally_tarmac'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        kerbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.10, max: 0.24, step: 0.02 },
        kerbSegments: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        hasTimingGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Grand Prix Straight',
            values: { colorway: 'grand_prix', accentColor: '', kerbHeight: 0.16, kerbSegments: 8, hasTireBarrier: true, hasTimingGantry: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Sprint Section',
            values: { colorway: 'grand_prix', accentColor: '', kerbHeight: 0.10, kerbSegments: 6, hasTireBarrier: false, hasTimingGantry: false, nightMode: false }
        },
        grand_max: {
            label: 'Full Chicaned GP Straight',
            values: { colorway: 'rally_tarmac', accentColor: '', kerbHeight: 0.24, kerbSegments: 10, hasTireBarrier: true, hasTimingGantry: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Circuit Straight',
            values: { colorway: 'night_circuit', accentColor: '#00E5FF', kerbHeight: 0.16, kerbSegments: 8, hasTireBarrier: true, hasTimingGantry: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rally Tarmac Gantry',
            values: { colorway: 'rally_tarmac', accentColor: '#FF9E2C', kerbHeight: 0.18, kerbSegments: 6, hasTireBarrier: false, hasTimingGantry: true, nightMode: false }
        }
    },
    relatedAssets: ['racing_track_curve_90', 'racing_track_start_finish', 'racing_pit_lane_garage', 'apex_gt_race_car'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grand_prix', 'night_circuit', 'rally_tarmac'], 'grand_prix');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const kerbHeight = clamp(options.kerbHeight, 0.10, 0.24, 0.16);
    const kerbSegments = clampInt(options.kerbSegments, 6, 10, 8);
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
        grand_prix: {
            asphalt: '#2C313A', verge: '#4A8E42', concrete: '#8E95A0',
            kerbA: '#D63842', kerbB: '#F4F1EA', stripe: '#F7F5F0',
            rubber: '#23262C', metal: '#B8C4D0', darkMetal: '#383F49',
            gantryBg: '#1D2430', glow: '#FF3B4D', flood: '#FFE4B5'
        },
        night_circuit: {
            asphalt: '#222730', verge: '#2E3B46', concrete: '#5E6673',
            kerbA: '#00B8D9', kerbB: '#EAEFF5', stripe: '#E4F3FA',
            rubber: '#1C1F24', metal: '#9AA8B8', darkMetal: '#2A303A',
            gantryBg: '#111722', glow: '#00E5FF', flood: '#AEEBFF'
        },
        rally_tarmac: {
            asphalt: '#3A3D42', verge: '#9B825C', concrete: '#8A8478',
            kerbA: '#E07A22', kerbB: '#EFE6D5', stripe: '#F2C94C',
            rubber: '#262422', metal: '#ADB5BE', darkMetal: '#3D3B38',
            gantryBg: '#27231E', glow: '#FF9E2C', flood: '#FFD28A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.grand_prix;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        totalW: 8.0,
        trackW: 5.40,
        kerbW: 0.42,
        vergeW: 0.88,
        deckH: 0.20,
        kerbH: kerbHeight,
        wallW: 0.26,
        wallH: 0.64,
        gantryH: 3.40,
        gantryZ: -0.45,
        kerbSegments,
        hasTireBarrier,
        hasTimingGantry
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matVerge = makeMat('mat_track_verge', 'stone_mineral', {
        color: pal.verge, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matConcrete = makeMat('mat_track_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.54, metalness: 0.04, weathering: 'none'
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.56, metalness: 0.03, weathering: 'none'
    });
    const matStripe = makeMat('mat_track_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02, weathering: 'none'
    });
    const matRubber = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'rubber', weathering: weather
    });
    const matMetal = makeMat('mat_track_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: weather
    });
    const matDarkMetal = makeMat('mat_gantry_frame', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matGlow = makeMat('mat_track_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matFlood = makeMat('mat_gantry_flood', 'emissive_core', {
        color: pal.flood, roughness: 0.12, metalness: 0.10,
        emissive: pal.flood, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: pal.flood, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.flood, nightEmissiveIntensity: 1.40
    });

    const matTrackSkids = makeCanvasDecal('mat_track_skid_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const lanes = [w * 0.28, w * 0.42, w * 0.58, w * 0.72];
        for (let i = 0; i < lanes.length; i++) {
            const lx = lanes[i];
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0.0, 'rgba(14,16,20,0.08)');
            grad.addColorStop(0.35, 'rgba(12,14,18,0.28)');
            grad.addColorStop(0.65, 'rgba(12,14,18,0.24)');
            grad.addColorStop(1.0, 'rgba(14,16,20,0.08)');
            ctx.fillStyle = grad;
            ctx.fillRect(lx - 14, 0, 28, h);
        }
        ctx.strokeStyle = 'rgba(244,241,234,0.24)';
        ctx.lineWidth = 6;
        for (const cy of [h * 0.24, h * 0.76]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.40, cy + 28);
            ctx.lineTo(w * 0.50, cy - 18);
            ctx.lineTo(w * 0.60, cy + 28);
            ctx.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02, transparent: true, polygonOffset: true });

    const matGantrySign = makeCanvasDecal('mat_gantry_banner_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.gantryBg;
        ctx.fillRect(0, 0, w, h);
        const sq = 22;
        for (let row = 0; row < Math.ceil(h / sq); row++) {
            for (let col = 0; col < 4; col++) {
                ctx.fillStyle = (row + col) % 2 === 0 ? '#F4F1EA' : '#181C24';
                ctx.fillRect(col * sq, row * sq, sq, sq);
                ctx.fillRect(w - (col + 1) * sq, row * sq, sq, sq);
            }
        }
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(92, 12, w - 184, 10);
        ctx.fillRect(92, h - 22, w - 184, 10);
        ctx.fillStyle = '#F7F5F0';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX CIRCUIT', w * 0.5, h * 0.44, w - 210);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('SECTOR 01  •  SPEED TRAP', w * 0.5, h * 0.74, w - 210);
    }, {
        width: 512, height: 144, roughness: 0.38, metalness: 0.08,
        transparent: false, polygonOffset: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.32
    });

    const matDistBoard = makeCanvasDecal('mat_dist_board_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F5F0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C2026';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(18, 18, w - 36, 44);
        ctx.fillStyle = '#181C24';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('100', w * 0.5, h * 0.62, w - 44);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.04, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grand_prix;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_verge) matByName.mat_track_verge.color.set(p.verge);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_track_stripe) matByName.mat_track_stripe.color.set(p.stripe);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
        if (matByName.mat_track_steel) matByName.mat_track_steel.color.set(p.metal);
        if (matByName.mat_gantry_frame) matByName.mat_gantry_frame.color.set(p.darkMetal);
        if (matByName.mat_track_led) {
            matByName.mat_track_led.color.set(g);
            setDayEmissive(matByName.mat_track_led, g, 0.22);
            setNightEmissive(matByName.mat_track_led, g, 1.55);
        }
        if (matByName.mat_gantry_flood) {
            matByName.mat_gantry_flood.color.set(p.flood);
            setDayEmissive(matByName.mat_gantry_flood, p.flood, 0.18);
            setNightEmissive(matByName.mat_gantry_flood, p.flood, 1.40);
        }
    });

    // Primary asphalt track deck (exact 8.0m flush Z seams)
    const roadDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.trackW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    mountSurfaceDecal('track_skid_marks', roadDeck, matTrackSkids, [L.trackW * 0.82, L.snap * 0.94], {
        face: '+y', surfaceOffset: 0.0045
    });

    // Raised solid center racing-line dashes (>= 0.016m, no polygonOffset)
    const dashGeo = makeRoundedBox(0.11, 0.016, 0.94, 0.004, 1, 2.5);
    for (const [idx, dz] of [-3.0, -1.0, 1.0, 3.0].entries()) {
        const dash = makeMesh(`track_center_dash_${idx + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckH + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const segLen = L.snap / L.kerbSegments;
    const kerbGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.kerbW - 0.02, L.kerbH + 0.04, segLen - 0.012, 0.022, { segments: 1, smoothness: 2.3, flatAxes: ['z'] })
    );
    const drainGeo = makeRecessedPanel(0.32, 0.06, 0.64, 0.04, 0.04, 0.006, { upAxis: '+y' });
    const railPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.54, 0.08, 0.010, 1, 2.5));
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.16, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const ledPodGeo = makeRoundedBox(0.09, 0.032, 0.14, 0.008, 1, 2.5);

    const rTire = 0.21;
    const rTube = 0.092;
    const tireGeo = new THREE.TorusGeometry(rTire, rTube, 7, 10);
    tireGeo.rotateX(Math.PI * 0.5);
    const fencePostGeo = makeRoundedBox(0.06, 1.05, 0.06, 0.008, 1, 2.4);
    const fenceBarGeo = makeRoundedBox(0.035, 0.035, L.snap, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });

    const barrierNodesL = [];
    const barrierNodesR = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kerbX = sgn * (L.trackW * 0.5 + L.kerbW * 0.5);
        const vergeX = sgn * (L.trackW * 0.5 + L.kerbW + L.vergeW * 0.5);
        const vergeH = L.deckH + 0.04;

        // Track edge white limit line (solid raised 0.016m)
        const edgeLine = makeMesh(
            `track_edge_line_${tag}`,
            makeRoundedBox(0.12, 0.016, L.snap, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.trackW * 0.5 - 0.16), L.deckH + 0.008, 0);
        animGroup.add(edgeLine);

        // Continuous kerb sub-bed
        const kerbBase = makeMesh(
            `track_kerb_base_${tag}`,
            makeRoundedBox(L.kerbW, L.deckH - 0.015, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matConcrete
        );
        kerbBase.position.set(kerbX, (L.deckH - 0.015) * 0.5, 0);
        animGroup.add(kerbBase);

        // Alternating chamfered red/white apex kerbs
        for (let i = 0; i < L.kerbSegments; i++) {
            const kz = -L.snap * 0.5 + (i + 0.5) * segLen;
            const kMat = (i + (sgn > 0 ? 0 : 1)) % 2 === 0 ? matKerbA : matKerbB;
            const kerb = makeMesh(`track_kerb_${tag}_${i + 1}`, kerbGeo, kMat);
            kerb.position.set(kerbX, L.deckH - 0.04 + (L.kerbH + 0.04) * 0.5, kz);
            animGroup.add(kerb);
        }

        // Verge runoff apron
        const verge = markNamedPart(makeMesh(
            `track_verge_${tag}`,
            makeRoundedBox(L.vergeW, vergeH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matVerge
        ));
        verge.position.set(vergeX, vergeH * 0.5, 0);
        animGroup.add(verge);

        // Recessed cast-iron storm drain (asymmetric Z)
        const drain = markNamedPart(makeMesh(`track_storm_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.trackW * 0.5 - 0.34), L.deckH - 0.024, sgn * 2.15);
        animGroup.add(drain);

        // Outer concrete safety wall + steel Armco beam
        const wallX = sgn * (L.totalW * 0.5 - L.wallW * 0.5 - 0.04);
        const wall = markNamedPart(makeMesh(
            `track_safety_wall_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.snap, 0.022, { segments: 1, smoothness: 2.4, flatAxes: ['z'] })),
            matConcrete
        ));
        wall.position.set(wallX, vergeH - 0.02 + L.wallH * 0.5, 0);
        animGroup.add(wall);

        const railX = wallX - sgn * (L.wallW * 0.5 + 0.05);
        const railBeam = markNamedPart(makeMesh(`track_guardrail_${tag}`, railBeamGeo, matMetal));
        railBeam.position.set(railX, vergeH + 0.38, 0);
        animGroup.add(railBeam);

        for (const [pIdx, pz] of [-2.8, 0.0, 2.8].entries()) {
            const post = makeMesh(`track_rail_post_${tag}_${pIdx + 1}`, railPostGeo, matDarkMetal);
            post.position.set(railX + sgn * 0.03, vergeH + 0.25, pz);
            animGroup.add(post);

            const led = makeMesh(`track_led_marker_${tag}_${pIdx + 1}`, ledPodGeo, matGlow, false);
            led.position.set(wallX, vergeH - 0.02 + L.wallH + 0.012, pz);
            animGroup.add(led);
        }

        if (sgn > 0) barrierNodesL.push(wall, railBeam);
        else barrierNodesR.push(wall, railBeam);

        // Optional Motorsport Tire-Barrier Stacks & Catch Fence
        if (L.hasTireBarrier) {
            const tireX = sgn * (L.trackW * 0.5 + L.kerbW + 0.28);
            for (const [tIdx, tz] of [-2.95, -1.65, 1.65, 2.95].entries()) {
                for (let row = 0; row < 2; row++) {
                    const tire = makeMesh(`tire_stack_${tag}_${tIdx + 1}_${row + 1}`, tireGeo, matRubber);
                    tire.position.set(tireX, vergeH - 0.01 + rTube + row * (rTube * 1.88), tz);
                    animGroup.add(tire);
                }
            }
            const fenceTopY = vergeH - 0.02 + L.wallH;
            for (const [fIdx, fz] of [-3.4, -1.15, 1.15, 3.4].entries()) {
                const fPost = makeMesh(`catch_fence_post_${tag}_${fIdx + 1}`, fencePostGeo, matDarkMetal);
                fPost.position.set(wallX, fenceTopY + 0.48, fz);
                animGroup.add(fPost);
            }
            for (const [bIdx, by] of [0.34, 0.68, 0.96].entries()) {
                const fBar = makeMesh(`catch_fence_bar_${tag}_${bIdx + 1}`, fenceBarGeo, matMetal);
                fBar.position.set(wallX - sgn * 0.03, fenceTopY + by, 0);
                animGroup.add(fBar);
            }
        }
    }

    kerbGeo.dispose();
    drainGeo.dispose();
    railPostGeo.dispose();
    railBeamGeo.dispose();
    ledPodGeo.dispose();
    tireGeo.dispose();
    fencePostGeo.dispose();
    fenceBarGeo.dispose();

    // Asymmetric 100m braking-distance marker board on right verge
    const distX = -(L.trackW * 0.5 + L.kerbW + 0.50);
    const distBaseY = L.deckH + 0.04;
    const distPost = makeMesh('distance_board_post', makeRoundedBox(0.06, 0.92, 0.06, 0.008, 1, 2.4), matDarkMetal);
    distPost.position.set(distX, distBaseY + 0.42, 2.25);
    animGroup.add(distPost);

    const distBoard = markNamedPart(makeMesh(
        'distance_board_100m',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.56, 0.06, 0.012, 1, 2.4)),
        matDarkMetal
    ));
    distBoard.position.set(distX, distBaseY + 0.92, 2.25);
    animGroup.add(distBoard);
    mountSurfaceDecal('distance_board_front', distBoard, matDistBoard, [0.50, 0.50], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('distance_board_back', distBoard, matDistBoard, [0.50, 0.50], { face: '-z', surfaceOffset: 0.0045 });

    // Optional Overhead Timing Gantry
    if (L.hasTimingGantry) {
        const colX = L.trackW * 0.5 + L.kerbW + 0.44;
        const baseDeckY = L.deckH + 0.04;
        const spanW = colX * 2 + 0.34;
        const beamY = L.gantryH;

        const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, 0.54, 0.020, 1, 2.4));
        const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, beamY - baseDeckY, 0.14, 0.016, 1, 2.4));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * colX;

            const footing = markNamedPart(makeMesh(`gantry_footing_${tag}`, footingGeo, matConcrete));
            footing.position.set(cx, baseDeckY + 0.08, L.gantryZ);
            animGroup.add(footing);

            for (const [lIdx, lzOff] of [-0.14, 0.14].entries()) {
                const leg = makeMesh(`gantry_column_${tag}_${lIdx + 1}`, legGeo, matDarkMetal);
                leg.position.set(cx, baseDeckY + (beamY - baseDeckY) * 0.5, L.gantryZ + lzOff);
                animGroup.add(leg);
            }

            // Cross-bracing struts between twin column legs
            for (const [bIdx, by] of [0.85, 1.75, 2.65].entries()) {
                makeStrutBetween(
                    `gantry_brace_${tag}_${bIdx + 1}`,
                    [cx, by, L.gantryZ - 0.14],
                    [cx, by + 0.65, L.gantryZ + 0.14],
                    0.026,
                    matMetal,
                    { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
            }
        }
        footingGeo.dispose();
        legGeo.dispose();

        // Upper & lower gantry truss rails
        const trussRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.14, 0.38, 0.016, 1, 2.4));
        const lowerRail = markNamedPart(makeMesh('gantry_truss_lower', trussRailGeo, matDarkMetal));
        lowerRail.position.set(0, beamY - 0.06, L.gantryZ);
        animGroup.add(lowerRail);

        const upperRail = markNamedPart(makeMesh('gantry_truss_upper', trussRailGeo, matDarkMetal));
        upperRail.position.set(0, beamY + 0.78, L.gantryZ);
        animGroup.add(upperRail);
        trussRailGeo.dispose();

        // Main central signboard housing + front & back 512px banner decals
        const signBox = markNamedPart(makeMesh(
            'gantry_sign_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(4.80, 0.74, 0.30, 0.024, 1, 2.4)),
            matDarkMetal
        ));
        signBox.position.set(0, beamY + 0.36, L.gantryZ);
        animGroup.add(signBox);

        mountSurfaceDecal('gantry_banner_front', signBox, matGantrySign, [4.62, 0.64], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('gantry_banner_back', signBox, matGantrySign, [4.62, 0.64], { face: '-z', surfaceOffset: 0.0045 });

        // Overhead timing light pods + downward floodlights
        const podGeo = makeRoundedBox(0.32, 0.20, 0.22, 0.018, 1, 2.4);
        const lensGeo = makeRoundedBox(0.24, 0.11, 0.04, 0.008, 1, 2.4);
        const floodBoxGeo = makeRoundedBox(0.38, 0.12, 0.22, 0.014, 1, 2.4);
        const floodLensGeo = makeRoundedBox(0.30, 0.03, 0.14, 0.006, 1, 2.4);

        for (const [pIdx, px] of [-1.45, 0.0, 1.45].entries()) {
            const pod = makeMesh(`gantry_light_pod_${pIdx + 1}`, podGeo, matDarkMetal);
            pod.position.set(px, beamY - 0.20, L.gantryZ);
            animGroup.add(pod);

            const lensF = makeMesh(`gantry_light_lens_f_${pIdx + 1}`, lensGeo, matGlow, false);
            lensF.position.set(px, beamY - 0.20, L.gantryZ + 0.105);
            animGroup.add(lensF);

            const lensB = makeMesh(`gantry_light_lens_b_${pIdx + 1}`, lensGeo, matGlow, false);
            lensB.position.set(px, beamY - 0.20, L.gantryZ - 0.105);
            animGroup.add(lensB);
        }

        for (const [fIdx, fx] of [-2.45, 2.45].entries()) {
            const fBox = makeMesh(`gantry_flood_housing_${fIdx + 1}`, floodBoxGeo, matMetal);
            fBox.position.set(fx, beamY + 0.90, L.gantryZ);
            animGroup.add(fBox);

            const fLens = makeMesh(`gantry_flood_lens_${fIdx + 1}`, floodLensGeo, matFlood, false);
            fLens.position.set(fx, beamY + 0.84, L.gantryZ + 0.06);
            animGroup.add(fLens);
        }

        podGeo.dispose();
        lensGeo.dispose();
        floodBoxGeo.dispose();
        floodLensGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([roadDeck], { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(barrierNodesL, { name: 'col_barrier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(barrierNodesR, { name: 'col_barrier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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