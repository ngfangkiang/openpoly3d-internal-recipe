// Asset: racing_track_straight | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m x 8.0m motorsport straightway with chamfered apex kerbs, recessed drains, tire stacks & marshal gantry.
// Grid-locked static_diorama with flush Z-mating seams, raised solid markings, 512px skid/sector decals & night LEDs.

export const meta = {
    id: 'racing_track_straight',
    name: 'Racing Track Straight',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'straight', 'motorsport', 'circuit', 'modular', 'asphalt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_gp', options: ['apex_gp', 'night_circuit', 'rally_tarmac'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.22, step: 0.02 },
        kerbBlocks: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        hasBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Apex GP Straight', values: { colorway: 'apex_gp', accentColor: '', curbHeight: 0.14, kerbBlocks: 8, hasBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Test Track', values: { colorway: 'apex_gp', accentColor: '', curbHeight: 0.10, kerbBlocks: 4, hasBarrier: false, nightMode: false } },
        grand_max: { label: 'High-Kerb Chicane Guard', values: { colorway: 'rally_tarmac', accentColor: '', curbHeight: 0.22, kerbBlocks: 12, hasBarrier: true, nightMode: false } },
        night_or_state: { label: 'Night Circuit LED', values: { colorway: 'night_circuit', accentColor: '#00E5FF', curbHeight: 0.16, kerbBlocks: 8, hasBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Rally Tarmac', values: { colorway: 'rally_tarmac', accentColor: '#FF9E2C', curbHeight: 0.18, kerbBlocks: 6, hasBarrier: false, nightMode: false } }
    },
    relatedAssets: ['racing_track_curve_90', 'racing_start_finish_gantry', 'racing_pit_lane_garage', 'racing_gt_supercar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_gp', 'night_circuit', 'rally_tarmac'], 'apex_gp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.10, 0.22, 0.14);
    const kerbBlocks = clampInt(options.kerbBlocks, 4, 12, 8);
    const hasBarrier = options.hasBarrier !== undefined ? Boolean(options.hasBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, kerbBlocks, hasBarrier, nightMode });

    const profile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_gp: {
            asphalt: '#2C313A', runoff: '#4B7D44', subbase: '#4C525C',
            kerbA: '#D63638', kerbB: '#F4F6F8', stripe: '#F4F6F8',
            steel: '#B8C4D0', darkSteel: '#3A414A', tire: '#23272E',
            signBg: '#1D2430', glow: '#FF9E2C'
        },
        night_circuit: {
            asphalt: '#1E232C', runoff: '#2B323D', subbase: '#252A33',
            kerbA: '#2F6FD6', kerbB: '#E6EEF8', stripe: '#E6EEF8',
            steel: '#8A98A8', darkSteel: '#2E3540', tire: '#1B1E24',
            signBg: '#141923', glow: '#00E5FF'
        },
        rally_tarmac: {
            asphalt: '#3A3E45', runoff: '#8F7B5E', subbase: '#5A5248',
            kerbA: '#E09F24', kerbB: '#F2ECE1', stripe: '#F2C94C',
            steel: '#A6B0BA', darkSteel: '#444A52', tire: '#26282C',
            signBg: '#2B2622', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_gp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        totalW: 8.0,
        roadW: 5.4,
        runoffW: 1.3,
        subbaseH: 0.14,
        asphaltH: 0.10,
        trackTopY: 0.22,
        runoffTopY: 0.20,
        kerbW: 0.44,
        curbH: curbHeight,
        kerbCount: kerbBlocks,
        dashCount: 4,
        barrierX: 3.74,
        tireX: 3.46,
        rTireMajor: 0.19,
        rTireTube: 0.085,
        rPole: 0.045,
        smooth: clamp(profile.smoothness, 2.2, 2.65, 2.5)
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: profile.weatheringPreset
    });
    const matRunoff = makeMat('mat_track_runoff', 'stone_mineral', {
        color: pal.runoff, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matSubbase = makeMat('mat_track_subbase', 'stone_mineral', {
        color: pal.subbase, roughness: 0.88, metalness: 0.03
    });
    const matKerbA = makeMat('mat_kerb_accent', 'primary_surface', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_white', 'primary_surface', {
        color: pal.kerbB, roughness: 0.58, metalness: 0.03
    });
    const matStripe = makeMat('mat_track_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.54, metalness: 0.02
    });
    const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matDarkSteel = makeMat('mat_track_hardware', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_track_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSkidDecal = makeCanvasDecal('mat_track_skid_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const lanes = [0.28, 0.37, 0.63, 0.72];
        for (const lx of lanes) {
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, 'rgba(12, 14, 18, 0.04)');
            grad.addColorStop(0.25, 'rgba(12, 14, 18, 0.34)');
            grad.addColorStop(0.55, 'rgba(12, 14, 18, 0.42)');
            grad.addColorStop(0.85, 'rgba(12, 14, 18, 0.22)');
            grad.addColorStop(1, 'rgba(12, 14, 18, 0.04)');
            ctx.fillStyle = grad;
            ctx.fillRect(w * lx - 14, 0, 28, h);
        }
        ctx.fillStyle = 'rgba(244, 246, 248, 0.22)';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.59, h * 0.28);
        ctx.lineTo(w * 0.54, h * 0.28);
        ctx.lineTo(w * 0.54, h * 0.36);
        ctx.lineTo(w * 0.46, h * 0.36);
        ctx.lineTo(w * 0.46, h * 0.28);
        ctx.lineTo(w * 0.41, h * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(244, 246, 248, 0.26)';
        ctx.fillText('SECTOR 1', w * 0.5, h * 0.74, w * 0.65);
    }, { size: 512, roughness: 0.86, metalness: 0.02, polygonOffset: true });

    const matSignDecal = makeCanvasDecal('mat_sector_board_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(0, 0, w, h * 0.16);
        ctx.fillRect(0, h * 0.84, w, h * 0.16);
        ctx.strokeStyle = '#F4F6F8';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F4F6F8';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('100m', w * 0.5, h * 0.44, w * 0.82);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('APEX CIRCUIT · S1', w * 0.5, h * 0.72, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_gp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_runoff) matByName.mat_track_runoff.color.set(p.runoff);
        if (matByName.mat_track_subbase) matByName.mat_track_subbase.color.set(p.subbase);
        if (matByName.mat_kerb_accent) matByName.mat_kerb_accent.color.set(p.kerbA);
        if (matByName.mat_kerb_white) matByName.mat_kerb_white.color.set(p.kerbB);
        if (matByName.mat_track_stripe) matByName.mat_track_stripe.color.set(p.stripe);
        if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
        if (matByName.mat_track_hardware) matByName.mat_track_hardware.color.set(p.darkSteel);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tire);
        if (matByName.mat_track_led) {
            matByName.mat_track_led.color.set(g);
            setDayEmissive(matByName.mat_track_led, g, 0.28);
            setNightEmissive(matByName.mat_track_led, g, 1.55);
        }
    });

    // 1. Primary 3-Layer Cross-Section: Sub-base + Asphalt Deck + Runoff Aprons (flush Z-seams)
    const subbase = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.totalW, L.subbaseH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matSubbase
    ));
    subbase.position.set(0, L.subbaseH * 0.5, 0);
    animGroup.add(subbase);

    const trackDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.roadW, L.asphaltH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    trackDeck.position.set(0, L.trackTopY - L.asphaltH * 0.5, 0);
    animGroup.add(trackDeck);

    mountSurfaceDecal('track_skid_overlay', trackDeck, matSkidDecal, [L.roadW * 0.82, L.snap * 0.88], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Solid Raised Center Dashes (>= 0.012m height, no polygonOffset)
    const dashLen = (L.snap / L.dashCount) * 0.50;
    const dashGeo = makeRoundedBox(0.14, 0.016, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < L.dashCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / L.dashCount);
        const dash = makeMesh(`track_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.trackTopY + 0.006, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // 3. Shared Secondary/Tertiary Geometries
    const kerbLen = L.snap / L.kerbCount;
    const kerbTotalH = L.curbH + 0.04;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, kerbTotalH, kerbLen, 0.022, {
        segments: 1, smoothness: L.smooth, flatAxes: ['z']
    }));
    const drainGeo = makeRecessedPanel(0.32, 0.06, 0.64, 0.04, 0.038, 0.006, { upAxis: '+y' });
    const ledStudGeo = makeRoundedBox(0.09, 0.026, 0.14, 0.006, 1, 2.5);
    const edgeLineGeo = makeRoundedBox(0.12, 0.015, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.78, 0.09, 0.010, 1, 2.5));
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.16, L.snap, 0.012, {
        segments: 1, smoothness: 2.5, flatAxes: ['z']
    }));
    const tireGeo = new THREE.TorusGeometry(L.rTireMajor, L.rTireTube, 6, 10);
    tireGeo.rotateX(Math.PI * 0.5);
    const tireCapGeo = new THREE.CylinderGeometry(L.rTireMajor * 0.72, L.rTireMajor * 0.72, 0.04, 8);
    const tireStrapGeo = makeRoundedBox(0.03, 0.08, 0.56, 0.005, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Runoff apron
        const apronH = L.runoffTopY - L.subbaseH + 0.02;
        const apron = markNamedPart(makeMesh(
            `track_runoff_${tag}`,
            makeRoundedBox(L.runoffW, apronH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matRunoff
        ));
        apron.position.set(sgn * (L.roadW * 0.5 + L.runoffW * 0.5), L.runoffTopY - apronH * 0.5, 0);
        animGroup.add(apron);

        // Solid raised white track-limit line
        const edgeLine = makeMesh(`track_edge_line_${tag}`, edgeLineGeo, matStripe);
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.18), L.trackTopY + 0.0055, 0);
        animGroup.add(edgeLine);

        // Alternating chamfered apex kerbs (flush Z-tiling)
        const kerbX = sgn * (L.roadW * 0.5 + L.kerbW * 0.5 - 0.02);
        const kerbY = L.trackTopY + L.curbH * 0.5 - 0.02;
        for (let k = 0; k < L.kerbCount; k++) {
            const kz = -L.snap * 0.5 + (k + 0.5) * kerbLen;
            const kMat = (k % 2 === 0) ? matKerbA : matKerbB;
            const kerb = makeMesh(`track_kerb_${tag}_${k + 1}`, kerbGeo, kMat);
            kerb.position.set(kerbX, kerbY, kz);
            animGroup.add(kerb);
        }

        // Recessed storm drain grate
        const drain = markNamedPart(makeMesh(`track_drain_${tag}`, drainGeo, matDarkSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.26), L.trackTopY - 0.022, sgn * 1.95);
        animGroup.add(drain);

        // Trackside cat's-eye / kerb LED studs
        for (const [idx, lz] of [-2.6, 0, 2.6].entries()) {
            const led = makeMesh(`track_led_${tag}_${idx + 1}`, ledStudGeo, matGlow, false);
            led.position.set(sgn * (L.roadW * 0.5 + L.kerbW + 0.06), L.runoffTopY + 0.011, lz);
            animGroup.add(led);
        }

        // Guardrail + Tire-Barrier Stacks
        if (hasBarrier) {
            const gx = sgn * L.barrierX;
            for (const [pIdx, pz] of [-3.0, -1.0, 1.0, 3.0].entries()) {
                const post = makeMesh(`barrier_post_${tag}_${pIdx + 1}`, postGeo, matDarkSteel);
                post.position.set(gx, L.runoffTopY + 0.34, pz);
                animGroup.add(post);
            }
            const railLow = markNamedPart(makeMesh(`barrier_rail_low_${tag}`, railBeamGeo, matSteel));
            railLow.position.set(gx - sgn * 0.06, L.runoffTopY + 0.30, 0);
            animGroup.add(railLow);

            const railHigh = markNamedPart(makeMesh(`barrier_rail_high_${tag}`, railBeamGeo, matSteel));
            railHigh.position.set(gx - sgn * 0.06, L.runoffTopY + 0.58, 0);
            animGroup.add(railHigh);

            // Lean low-poly tire-barrier stacks (2 stacks x 2 tires per side)
            for (const [sIdx, sz] of [-2.1, 2.1].entries()) {
                for (let t = 0; t < 2; t++) {
                    const ty = L.runoffTopY + L.rTireTube - 0.012 + t * (L.rTireTube * 1.88);
                    const tire = makeMesh(`tire_barrier_${tag}_${sIdx + 1}_${t + 1}`, tireGeo, matTire);
                    tire.position.set(sgn * L.tireX, ty, sz);
                    animGroup.add(tire);
                }
                const cap = makeMesh(`tire_stack_cap_${tag}_${sIdx + 1}`, tireCapGeo, matDarkSteel);
                cap.position.set(sgn * L.tireX, L.runoffTopY + L.rTireTube * 3.6, sz);
                animGroup.add(cap);

                const strap = makeMesh(`tire_stack_strap_${tag}_${sIdx + 1}`, tireStrapGeo, matKerbA);
                strap.position.set(sgn * (L.tireX - 0.24), L.runoffTopY + L.rTireTube * 2.0, sz);
                animGroup.add(strap);
            }
        }
    }

    // 4. Asymmetric Trackside Hero Details (when hasBarrier is active)
    if (hasBarrier) {
        // Left (-X) Sector / Braking Distance Board with 512x256 Decal
        const boardX = -(L.barrierX - 0.02);
        const boardZ = -0.15;
        const boardStanchionGeo = makeRoundedBox(0.07, 1.05, 0.07, 0.008, 1, 2.4);
        for (const [i, dz] of [-0.52, 0.52].entries()) {
            const leg = makeMesh(`sector_board_leg_${i + 1}`, boardStanchionGeo, matDarkSteel);
            leg.position.set(boardX, L.runoffTopY + 0.48, boardZ + dz);
            animGroup.add(leg);
        }
        boardStanchionGeo.dispose();

        const boardPanel = markNamedPart(makeMesh(
            'sector_board_panel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.72, 1.48, 0.018, 1, 2.5)),
            matDarkSteel
        ));
        boardPanel.position.set(boardX, L.runoffTopY + 1.12, boardZ);
        animGroup.add(boardPanel);

        mountSurfaceDecal('sector_board_front_decal', boardPanel, matSignDecal, [1.36, 0.62], {
            face: '+x', surfaceOffset: 0.0045, parent: animGroup
        });
        mountSurfaceDecal('sector_board_back_decal', boardPanel, matSignDecal, [1.36, 0.62], {
            face: '-x', surfaceOffset: 0.0045, parent: animGroup
        });

        // Right (+X) Marshal LED Signal Tower
        const poleX = L.barrierX - 0.02;
        const poleZ = 0.55;
        const poleGeo = new THREE.CylinderGeometry(L.rPole, L.rPole * 1.2, 1.75, 8);
        const pole = markNamedPart(makeMesh('marshal_signal_pole', poleGeo, matSteel));
        pole.position.set(poleX, L.runoffTopY + 0.84, poleZ);
        animGroup.add(pole);
        poleGeo.dispose();

        const signalBox = markNamedPart(makeMesh(
            'marshal_signal_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.54, 0.34, 0.024, 1, 2.5)),
            matDarkSteel
        ));
        signalBox.position.set(poleX - 0.08, L.runoffTopY + 1.68, poleZ);
        animGroup.add(signalBox);

        const signalLens = makeMesh(
            'marshal_signal_led_lens',
            makeRoundedBox(0.05, 0.38, 0.24, 0.010, 1, 2.4),
            matGlow,
            false
        );
        signalLens.position.set(poleX - 0.18, L.runoffTopY + 1.68, poleZ);
        animGroup.add(signalLens);
    }

    kerbGeo.dispose();
    drainGeo.dispose();
    ledStudGeo.dispose();
    edgeLineGeo.dispose();
    postGeo.dispose();
    railBeamGeo.dispose();
    tireGeo.dispose();
    tireCapGeo.dispose();
    tireStrapGeo.dispose();

    // 5. Modular Track Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.trackTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.trackTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.trackTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([subbase, trackDeck], { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasBarrier) {
        addCollider({
            name: 'col_barrier_l', type: 'box', parentNode: animGroup,
            center: [L.barrierX - 0.16, L.runoffTopY + 0.42, 0],
            halfExtents: [0.34, 0.42, L.snap * 0.5],
            layer: 'architecture'
        });
        addCollider({
            name: 'col_barrier_r', type: 'box', parentNode: animGroup,
            center: [-(L.barrierX - 0.16), L.runoffTopY + 0.42, 0],
            halfExtents: [0.34, 0.42, L.snap * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}