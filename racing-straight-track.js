// Asset: racing_straight_track | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | 8.0m Modular Motorsport Straight
// Features: Flat-Z seamless 8m deck, alternating apex kerbs, skid decal, tire stacks, Armco rails, marshal LED & 100m board

export const meta = {
    id: 'racing_straight_track',
    name: 'Racing Straight Track',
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
        colorway: { type: 'select', group: 'style', default: 'grand_prix', options: ['grand_prix', 'endurance_night', 'rally_circuit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        kerbSegments: { type: 'number', group: 'structure', default: 8, min: 4, max: 8, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Grand Prix Straight', values: { colorway: 'grand_prix', accentColor: '', curbHeight: 0.14, kerbSegments: 8, hasTireBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Club Track', values: { colorway: 'grand_prix', accentColor: '', curbHeight: 0.10, kerbSegments: 4, hasTireBarrier: false, nightMode: false } },
        grand_max: { label: 'Rally Guarded', values: { colorway: 'rally_circuit', accentColor: '', curbHeight: 0.20, kerbSegments: 8, hasTireBarrier: true, nightMode: false } },
        night_or_state: { label: 'Endurance Night', values: { colorway: 'endurance_night', accentColor: '#00E5FF', curbHeight: 0.16, kerbSegments: 6, hasTireBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Open Rally Strip', values: { colorway: 'rally_circuit', accentColor: '#FF9E2C', curbHeight: 0.18, kerbSegments: 6, hasTireBarrier: false, nightMode: false } }
    },
    relatedAssets: ['racing_curve_90_track', 'racing_start_finish_gantry', 'racing_chicane_track', 'racing_pit_lane_garage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grand_prix', 'endurance_night', 'rally_circuit'], 'grand_prix');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.10, 0.20, 0.14);
    const kerbSegments = clampInt(options.kerbSegments, 4, 8, 8);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, kerbSegments, hasTireBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        grand_prix: {
            asphalt: '#2A2F37', subbase: '#5D6470', runoff: '#3F7D47',
            kerbA: '#D63838', kerbB: '#F2F4F7', line: '#F5F7FA',
            tire: '#22262C', steel: '#B8C4D0', post: '#3B424D', glow: '#FF9E2C'
        },
        endurance_night: {
            asphalt: '#1E232B', subbase: '#383F4A', runoff: '#2B3646',
            kerbA: '#1F6FD6', kerbB: '#EAEFF5', line: '#E3EEF8',
            tire: '#1B1F24', steel: '#8B99AA', post: '#2D343E', glow: '#00E5FF'
        },
        rally_circuit: {
            asphalt: '#373A40', subbase: '#6B655D', runoff: '#9C825E',
            kerbA: '#E07A22', kerbB: '#F4EFE4', line: '#F4C948',
            tire: '#26282B', steel: '#A8B2BC', post: '#434952', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.grand_prix;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        totalW: 8.0,
        trackW: 5.4,
        kerbW: 0.42,
        runoffW: 0.89,
        subbaseH: 0.12,
        asphaltH: 0.10,
        deckTopY: 0.22,
        curbH: curbHeight,
        shoulderTopY: 0.22 + curbHeight,
        rTire: 0.24,
        rTube: 0.105,
        rBollard: 0.045,
        smooth: roleProfile.smoothness || 2.4
    });

    const matSubbase = makeMat('mat_track_subbase', 'stone_mineral', {
        color: pal.subbase, roughness: 0.90, metalness: 0.02
    });
    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matRunoff = makeMat('mat_track_runoff', 'stone_mineral', {
        color: pal.runoff, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_track_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.62, metalness: 0.04
    });
    const matKerbB = makeMat('mat_track_kerb_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.64, metalness: 0.04
    });
    const matLine = makeMat('mat_track_line', 'primary_surface', {
        color: pal.line, roughness: 0.56, metalness: 0.02
    });
    const matTire = makeMat('mat_track_tire', 'secondary_trim', {
        color: pal.tire, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_track_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPost = makeMat('mat_track_post', 'metal_hardware', {
        color: pal.post, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLed = makeMat('mat_track_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSkidDecal = makeCanvasDecal('mat_track_skid_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        for (const laneX of [w * 0.28, w * 0.36, w * 0.64, w * 0.72]) {
            const grad = ctx.createLinearGradient(laneX - 18, 0, laneX + 18, 0);
            grad.addColorStop(0, 'rgba(12,14,18,0)');
            grad.addColorStop(0.5, 'rgba(12,14,18,0.42)');
            grad.addColorStop(1, 'rgba(12,14,18,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(laneX - 18, 0, 36, h);
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.35, h * 0.58);
        ctx.lineTo(w * 0.50, h * 0.44);
        ctx.lineTo(w * 0.65, h * 0.58);
        ctx.stroke();
    }, { width: 512, height: 512, roughness: 0.90, metalness: 0.02, polygonOffset: true });

    const matBoardDecal = makeCanvasDecal('mat_track_board_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D63838';
        ctx.fillRect(0, 0, w, h * 0.18);
        ctx.fillRect(0, h * 0.82, w, h * 0.18);
        ctx.fillStyle = '#1B2028';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('100M', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.05, transparent: false, polygonOffset: true });

    const matMarshalDecal = makeCanvasDecal('mat_track_marshal_decal', (ctx, w, h) => {
        ctx.fillStyle = '#11161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#384454';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.18);
        ctx.lineTo(w * 0.78, h * 0.50);
        ctx.lineTo(w * 0.64, h * 0.50);
        ctx.lineTo(w * 0.64, h * 0.82);
        ctx.lineTo(w * 0.36, h * 0.82);
        ctx.lineTo(w * 0.36, h * 0.50);
        ctx.lineTo(w * 0.22, h * 0.50);
        ctx.closePath();
        ctx.fill();
    }, {
        width: 256, height: 256, roughness: 0.18, metalness: 0.08, transparent: false, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grand_prix;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_subbase) matByName.mat_track_subbase.color.set(p.subbase);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_runoff) matByName.mat_track_runoff.color.set(p.runoff);
        if (matByName.mat_track_kerb_a) matByName.mat_track_kerb_a.color.set(p.kerbA);
        if (matByName.mat_track_kerb_b) matByName.mat_track_kerb_b.color.set(p.kerbB);
        if (matByName.mat_track_line) matByName.mat_track_line.color.set(p.line);
        if (matByName.mat_track_tire) matByName.mat_track_tire.color.set(p.tire);
        if (matByName.mat_track_steel) matByName.mat_track_steel.color.set(p.steel);
        if (matByName.mat_track_post) matByName.mat_track_post.color.set(p.post);
        if (matByName.mat_track_led) {
            matByName.mat_track_led.color.set(g);
            setDayEmissive(matByName.mat_track_led, g, 0.25);
            setNightEmissive(matByName.mat_track_led, g, 1.55);
        }
        if (matByName.mat_track_marshal_decal) {
            setDayEmissive(matByName.mat_track_marshal_decal, g, 0.35);
            setNightEmissive(matByName.mat_track_marshal_decal, g, 1.40);
        }
    });

    const subbase = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.totalW, L.subbaseH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matSubbase
    ));
    subbase.position.set(0, L.subbaseH * 0.5, 0);
    animGroup.add(subbase);

    const roadDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.trackW, L.asphaltH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.subbaseH + L.asphaltH * 0.5, 0);
    animGroup.add(roadDeck);

    mountSurfaceDecal('track_skid_decal', roadDeck, matSkidDecal, [4.6, 7.2], {
        face: '+y', surfaceOffset: 0.0045
    });

    const dashCount = 4;
    const dashLen = (L.snap / dashCount) * 0.46;
    const dashGeo = makeRoundedBox(0.14, 0.015, dashLen, 0.003, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / dashCount);
        const dash = makeMesh(`track_center_dash_${i + 1}`, dashGeo, matLine);
        dash.position.set(0, L.deckTopY + 0.0075, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const ledGeo = makeRoundedBox(0.08, 0.026, 0.14, 0.006, 1, 2.5);
    const bollardGeo = new THREE.CylinderGeometry(L.rBollard * 0.85, L.rBollard, 0.34, 8);
    const bollardBandGeo = new THREE.CylinderGeometry(L.rBollard * 0.94, L.rBollard * 0.94, 0.07, 8);
    const kerbH = L.asphaltH + L.curbH * 0.52;
    const segLen = L.snap / kerbSegments;
    const kerbGeo = makeRoundedBox(L.kerbW - 0.008, kerbH, segLen - 0.006, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const kerbEndGeo = makeRoundedBox(L.kerbW - 0.008, kerbH, segLen - 0.003, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });

    const runoffMeshes = [];
    const barrierColliderGroups = { l: [], r: [] };

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.72, 0.09, 0.010, 1, 2.5));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.16, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTube, 7, 10);
    tireGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const edgeLine = makeMesh(
            `track_edge_line_${tag}`,
            makeRoundedBox(0.12, 0.015, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matLine
        );
        edgeLine.position.set(sgn * (L.trackW * 0.5 - 0.18), L.deckTopY + 0.0075, 0);
        animGroup.add(edgeLine);

        const kerbX = sgn * (L.trackW * 0.5 + L.kerbW * 0.5);
        for (let i = 0; i < kerbSegments; i++) {
            const isFirst = i === 0;
            const isLast = i === kerbSegments - 1;
            const kz = -L.snap * 0.5 + (i + 0.5) * segLen + (isFirst ? -0.0015 : isLast ? 0.0015 : 0);
            const kMat = (i + (sgn > 0 ? 0 : 1)) % 2 === 0 ? matKerbA : matKerbB;
            const kMesh = makeMesh(`track_kerb_${tag}_${i + 1}`, (isFirst || isLast) ? kerbEndGeo : kerbGeo, kMat);
            kMesh.position.set(kerbX, L.subbaseH + kerbH * 0.5, kz);
            animGroup.add(kMesh);
        }

        const runoffH = L.asphaltH + L.curbH;
        const runoffX = sgn * (L.trackW * 0.5 + L.kerbW + L.runoffW * 0.5);
        const runoff = markNamedPart(makeMesh(
            `track_runoff_${tag}`,
            makeRoundedBox(L.runoffW, runoffH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matRunoff
        ));
        runoff.position.set(runoffX, L.subbaseH + runoffH * 0.5, 0);
        animGroup.add(runoff);
        runoffMeshes.push(runoff);

        const drain = markNamedPart(makeMesh(`track_drain_${tag}`, drainGeo, matPost));
        drain.position.set(sgn * (L.trackW * 0.5 - 0.24), L.deckTopY - 0.018, sgn * 1.65);
        animGroup.add(drain);

        for (const [idx, lz] of [-3.0, -1.0, 1.0, 3.0].entries()) {
            const led = makeMesh(`track_led_${tag}_${idx + 1}`, ledGeo, matLed, false);
            led.position.set(sgn * (L.trackW * 0.5 + L.kerbW + 0.08), L.shoulderTopY + 0.010, lz);
            animGroup.add(led);
        }

        for (const [idx, bz] of [-2.4, 2.4].entries()) {
            const bollardX = sgn * (L.totalW * 0.5 - 0.14);
            const bollard = makeMesh(`track_bollard_${tag}_${idx + 1}`, bollardGeo, matKerbA);
            bollard.position.set(bollardX, L.shoulderTopY + 0.15, bz);
            animGroup.add(bollard);
            const band = makeMesh(`track_bollard_band_${tag}_${idx + 1}`, bollardBandGeo, matLed, false);
            band.position.set(bollardX, L.shoulderTopY + 0.24, bz);
            animGroup.add(band);
        }

        if (hasTireBarrier) {
            const railX = sgn * (L.totalW * 0.5 - 0.14);
            for (const [idx, pz] of [-3.0, -1.0, 1.0, 3.0].entries()) {
                const post = makeMesh(`armco_post_${tag}_${idx + 1}`, postGeo, matPost);
                post.position.set(railX, L.shoulderTopY + 0.32, pz);
                animGroup.add(post);
                barrierColliderGroups[tag].push(post);
            }

            const railLow = markNamedPart(makeMesh(`armco_rail_low_${tag}`, railGeo, matSteel));
            railLow.position.set(railX - sgn * 0.06, L.shoulderTopY + 0.32, 0);
            animGroup.add(railLow);
            barrierColliderGroups[tag].push(railLow);

            const railHigh = markNamedPart(makeMesh(`armco_rail_high_${tag}`, railGeo, matSteel));
            railHigh.position.set(railX - sgn * 0.06, L.shoulderTopY + 0.54, 0);
            animGroup.add(railHigh);
            barrierColliderGroups[tag].push(railHigh);

            const tireX = sgn * (L.totalW * 0.5 - 0.52);
            for (const [sIdx, tz] of [-2.8, -0.95, 0.95, 2.8].entries()) {
                for (let tier = 0; tier < 3; tier++) {
                    const tire = makeMesh(`tire_stack_${tag}_${sIdx + 1}_${tier + 1}`, tireGeo, matTire);
                    tire.position.set(tireX, L.shoulderTopY + L.rTube - 0.015 + tier * (L.rTube * 1.88), tz);
                    animGroup.add(tire);
                    barrierColliderGroups[tag].push(tire);
                }
            }
        }
    }

    if (hasTireBarrier) {
        const boardX = L.totalW * 0.5 - 0.18;
        const boardZ = 0.0;
        const stanchionGeo = makeRoundedBox(0.07, 1.18, 0.07, 0.008, 1, 2.5);
        for (const [idx, sz] of [boardZ - 0.56, boardZ + 0.56].entries()) {
            const st = makeMesh(`distance_board_post_${idx + 1}`, stanchionGeo, matPost);
            st.position.set(boardX, L.shoulderTopY + 0.54, sz);
            animGroup.add(st);
        }
        const boardPanel = markNamedPart(makeMesh(
            'distance_marker_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.66, 1.38, 0.014, 1, 2.5)),
            matSteel
        ));
        boardPanel.position.set(boardX - 0.04, L.shoulderTopY + 1.18, boardZ);
        animGroup.add(boardPanel);
        mountSurfaceDecal('distance_board_front_decal', boardPanel, matBoardDecal, [1.26, 0.56], {
            face: '-x', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('distance_board_back_decal', boardPanel, matBoardDecal, [1.26, 0.56], {
            face: '+x', surfaceOffset: 0.0045
        });

        const marshalX = -(L.totalW * 0.5 - 0.18);
        const marshalZ = -1.85;
        const mPost = makeMesh('marshal_led_post', stanchionGeo, matPost);
        mPost.position.set(marshalX, L.shoulderTopY + 0.56, marshalZ);
        animGroup.add(mPost);
        const mHousing = markNamedPart(makeMesh(
            'marshal_led_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.62, 0.62, 0.018, 1, 2.5)),
            matPost
        ));
        mHousing.position.set(marshalX + 0.06, L.shoulderTopY + 1.24, marshalZ);
        animGroup.add(mHousing);
        mountSurfaceDecal('marshal_led_screen_decal', mHousing, matMarshalDecal, [0.52, 0.52], {
            face: '+x', surfaceOffset: 0.0045
        });
        stanchionGeo.dispose();
    }

    drainGeo.dispose();
    ledGeo.dispose();
    bollardGeo.dispose();
    bollardBandGeo.dispose();
    kerbGeo.dispose();
    kerbEndGeo.dispose();
    postGeo.dispose();
    railGeo.dispose();
    tireGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([subbase, roadDeck, ...runoffMeshes], {
        name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    if (hasTireBarrier) {
        addAutoCollider(barrierColliderGroups.l, {
            name: 'col_barrier_l', type: 'box', parentNode: animGroup, layer: 'architecture'
        });
        addAutoCollider(barrierColliderGroups.r, {
            name: 'col_barrier_r', type: 'box', parentNode: animGroup, layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}