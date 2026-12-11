// Asset: racing_steel_guardrail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m motorsport Armco W-beam steel guardrail with concrete apex kerb, H-posts, catch-fence & LED marshal beacon.

export const meta = {
    id: 'racing_steel_guardrail',
    name: 'Racing Steel Guardrail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'track_barrier', 'tiling_fence'],
    sceneTags: ['racing', 'guardrail', 'barrier', 'steel', 'armco', 'fence', 'track', 'motorsport', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_circuit', options: ['galvanized_circuit', 'fia_red_white', 'night_cyber_gp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.76, max: 1.12, step: 0.06 },
        beamTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCatchFence: { type: 'boolean', group: 'structure', default: true },
        hasMarshalBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Circuit Double-Tier Guardrail',
            values: { colorway: 'galvanized_circuit', accentColor: '', railHeight: 0.92, beamTiers: 2, hasCatchFence: true, hasMarshalBeacon: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Single-Beam Barrier',
            values: { colorway: 'galvanized_circuit', accentColor: '', railHeight: 0.76, beamTiers: 1, hasCatchFence: false, hasMarshalBeacon: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Prix Triple-Tier Catch',
            values: { colorway: 'fia_red_white', accentColor: '', railHeight: 1.12, beamTiers: 3, hasCatchFence: true, hasMarshalBeacon: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Circuit LED Barrier',
            values: { colorway: 'night_cyber_gp', accentColor: '#FF9E2C', railHeight: 0.98, beamTiers: 2, hasCatchFence: true, hasMarshalBeacon: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Pit-Wall Marshal Rail',
            values: { colorway: 'fia_red_white', accentColor: '#00E5FF', railHeight: 0.86, beamTiers: 2, hasCatchFence: false, hasMarshalBeacon: true, nightMode: false }
        }
    },
    relatedAssets: ['racing_tire_barrier_stack', 'racing_start_gantry_arch', 'racing_pit_lane_kiosk', 'racing_apex_curb_segment'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_circuit', 'fia_red_white', 'night_cyber_gp'], 'galvanized_circuit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.76, 1.12, 0.92);
    const beamTiers = clampInt(options.beamTiers, 1, 3, 2);
    const hasCatchFence = options.hasCatchFence !== undefined ? Boolean(options.hasCatchFence) : true;
    const hasMarshalBeacon = options.hasMarshalBeacon !== undefined ? Boolean(options.hasMarshalBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, beamTiers, hasCatchFence, hasMarshalBeacon, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        galvanized_circuit: {
            concrete: '#7A828E',
            kerbA: '#C93B4B',
            kerbB: '#EEF5FB',
            steel: '#B8C4D0',
            iron: '#3A414A',
            rubber: '#2E333B',
            glow: '#FF9E2C',
            decalBg: '#232830',
            decalAccent: '#F2C94C'
        },
        fia_red_white: {
            concrete: '#828994',
            kerbA: '#D63848',
            kerbB: '#F4F7FA',
            steel: '#C4CFD9',
            iron: '#2F3640',
            rubber: '#292D34',
            glow: '#FF3B30',
            decalBg: '#C93B4B',
            decalAccent: '#FFF6E5'
        },
        night_cyber_gp: {
            concrete: '#454C58',
            kerbA: '#2F6FD6',
            kerbB: '#D8E4F2',
            steel: '#9AA8B8',
            iron: '#262C35',
            rubber: '#1E222A',
            glow: '#00E5FF',
            decalBg: '#1B222E',
            decalAccent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_circuit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.16;
    const availRailH = railHeight - plinthH - 0.06;
    const beamH = Math.min(0.25, (availRailH - (beamTiers - 1) * 0.026) / beamTiers);
    const beamPitch = beamH + 0.026;
    const postH = railHeight + 0.05;
    const fenceH = hasCatchFence ? 0.86 : 0;
    const beaconExtraH = hasMarshalBeacon ? 0.44 : 0;
    const totalH = postH + fenceH + beaconExtraH;

    const L = strictLayout({
        spanW: 2.0,
        plinthH,
        plinthD: 0.52,
        kerbH: 0.054,
        kerbD: 0.18,
        kerbZ: 0.155,
        postZ: -0.05,
        postW: 0.092,
        postD: 0.11,
        postH,
        railH: railHeight,
        beamH,
        beamPitch,
        beamZ: 0.115,
        fenceH,
        fenceLeanZ: 0.16,
        totalH
    });

    const matConcrete = makeMat('mat_guardrail_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matKerbA = makeMat('mat_guardrail_kerb_a', 'primary_surface', {
        color: pal.kerbA,
        roughness: 0.62,
        metalness: 0.04,
        aoYRange: [0, L.totalH]
    });
    const matKerbB = makeMat('mat_guardrail_kerb_b', 'secondary_trim', {
        color: pal.kerbB,
        roughness: 0.66,
        metalness: 0.03,
        aoYRange: [0, L.totalH]
    });
    const matSteel = makeMat('mat_guardrail_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_guardrail_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.84,
        aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_guardrail_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.78,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_guardrail_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matSafetyDecal = makeCanvasDecal('mat_guardrail_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = pal.decalAccent;
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + 24, h);
            ctx.lineTo(sx + 60, h - 42);
            ctx.lineTo(sx + 36, h - 42);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = pal.decalAccent;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX CIRCUIT', w * 0.5, h * 0.36, w - 56);

        ctx.fillStyle = pal.decalAccent;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('SECTOR 04  //  SAFETY ZONE', w * 0.5, h * 0.64, w - 56);
    }, {
        width: 512,
        height: 256,
        roughness: 0.44,
        metalness: 0.06,
        transparent: false,
        polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_circuit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_guardrail_concrete) matByName.mat_guardrail_concrete.color.set(p.concrete);
        if (matByName.mat_guardrail_kerb_a) matByName.mat_guardrail_kerb_a.color.set(p.kerbA);
        if (matByName.mat_guardrail_kerb_b) matByName.mat_guardrail_kerb_b.color.set(p.kerbB);
        if (matByName.mat_guardrail_steel) matByName.mat_guardrail_steel.color.set(p.steel);
        if (matByName.mat_guardrail_iron) matByName.mat_guardrail_iron.color.set(p.iron);
        if (matByName.mat_guardrail_rubber) matByName.mat_guardrail_rubber.color.set(p.rubber);
        if (matByName.mat_guardrail_glow) {
            matByName.mat_guardrail_glow.color.set(g);
            setDayEmissive(matByName.mat_guardrail_glow, g, 0.25);
            setNightEmissive(matByName.mat_guardrail_glow, g, 1.50);
        }
    });

    // 1. Continuous 2.000m Concrete Curb Plinth (flat mating ends at x = ±1.000m)
    const plinthGeo = makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const plinthMesh = markNamedPart(makeMesh('guardrail_curb_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    // 2. Alternating Painted Apex Kerb Stones (inboard of z edges, 4mm expansion joints)
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.492, L.kerbH, L.kerbD, 0.012, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const kx = -0.75 + i * 0.5;
        const kerbMat = i % 2 === 0 ? matKerbA : matKerbB;
        const kerb = makeMesh(`guardrail_kerb_${i + 1}`, kerbGeo, kerbMat);
        kerb.position.set(kx, L.plinthH + L.kerbH * 0.5 - 0.008, L.kerbZ);
        animGroup.add(kerb);
    }
    kerbGeo.dispose();

    // 3. Three Heavy Steel H-Beam Posts + Base Flanges + Anchor Bolts + Rear Braces
    const postXs = [-0.72, 0.0, 0.72];
    const hw = L.postW * 0.5;
    const hd = L.postD * 0.5;
    const tf = 0.018;
    const tw = 0.016;
    const hBeamProfile = [
        [-hw, -hd], [hw, -hd], [hw, -hd + tf], [tw, -hd + tf],
        [tw, hd - tf], [hw, hd - tf], [hw, hd], [-hw, hd],
        [-hw, hd - tf], [-tw, hd - tf], [-tw, -hd + tf], [-hw, -hd + tf]
    ];
    const postColH = L.postH - L.plinthH + 0.018;
    const postGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hBeamProfile, postColH, 0.003, { axis: 'y', cornerRadius: 0.003, bevelSegments: 1 }));
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.026, 0.21, 0.006, 1, 2.6));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.026, L.postD + 0.018, 0.006, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.024, 6);

    for (let i = 0; i < postXs.length; i++) {
        const px = postXs[i];
        const basePlate = makeMesh(`guardrail_post_plate_${i + 1}`, basePlateGeo, matIron);
        basePlate.position.set(px, L.plinthH + 0.005, L.postZ);
        animGroup.add(basePlate);

        const post = markNamedPart(makeMesh(`guardrail_post_${i + 1}`, postGeo, matIron));
        post.position.set(px, L.plinthH + postColH * 0.5 - 0.008, L.postZ);
        animGroup.add(post);

        const cap = makeMesh(`guardrail_post_cap_${i + 1}`, postCapGeo, matSteel);
        cap.position.set(px, L.postH + 0.006, L.postZ);
        animGroup.add(cap);

        for (const [bi, bxOff, bzOff] of [[1, -0.056, 0.068], [2, 0.056, -0.068]]) {
            const bolt = makeMesh(`guardrail_anchor_bolt_${i + 1}_${bi}`, boltGeo, matSteel);
            bolt.position.set(px + bxOff, L.plinthH + 0.022, L.postZ + bzOff);
            animGroup.add(bolt);
        }

        const brace = makeStrutBetween(
            `guardrail_rear_brace_${i + 1}`,
            [px, L.plinthH - 0.005, -L.plinthD * 0.42],
            [px, L.plinthH + (L.postH - L.plinthH) * 0.62, L.postZ - L.postD * 0.35],
            [0.018, 0.016],
            matIron,
            { embed: 0.018, radialSeg: 8, parent: animGroup }
        );
        if (i === 1) markNamedPart(brace);
    }
    postGeo.dispose();
    basePlateGeo.dispose();
    postCapGeo.dispose();
    boltGeo.dispose();

    // 4. Corrugated Armco W-Beam Steel Rails (exact 2.000m flush X extrusion, zero end bevel)
    const hh = L.beamH * 0.5;
    const wBeamProfile = [
        [0.012, -hh],
        [0.044, -hh * 0.62],
        [0.044, -hh * 0.30],
        [-0.014, -hh * 0.08],
        [-0.014, hh * 0.08],
        [0.044, hh * 0.30],
        [0.044, hh * 0.62],
        [0.012, hh],
        [-0.012, hh],
        [0.020, hh * 0.62],
        [0.020, hh * 0.30],
        [-0.036, hh * 0.08],
        [-0.036, -hh * 0.08],
        [0.020, -hh * 0.30],
        [0.020, -hh * 0.62],
        [-0.012, -hh]
    ];
    const wBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wBeamProfile, L.spanW, 0, {
        axis: 'x',
        cornerRadius: 0.005,
        bevelDepth: 0,
        bevelSegments: 0
    }));
    const spacerD = (L.beamZ - 0.016) - (L.postZ + L.postD * 0.5) + 0.028;
    const spacerZ = ((L.postZ + L.postD * 0.5) + (L.beamZ - 0.016)) * 0.5;
    const spacerGeo = makeRoundedBox(0.086, L.beamH * 0.72, spacerD, 0.010, 1, 2.5);
    const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.beamH * 0.88, 0.018, 0.004, 1, 2.6));
    const spliceBoltGeo = new THREE.SphereGeometry(0.012, 8, 6);

    const topBeamCenterY = L.railH - L.beamH * 0.5 - 0.01;
    const beamYs = [];
    for (let t = 0; t < beamTiers; t++) {
        const by = topBeamCenterY - t * L.beamPitch;
        beamYs.push(by);

        const beamMesh = markNamedPart(makeMesh(`guardrail_wbeam_tier_${t + 1}`, wBeamGeo, matSteel));
        beamMesh.position.set(0, by, L.beamZ);
        animGroup.add(beamMesh);

        for (let i = 0; i < postXs.length; i++) {
            const spacer = makeMesh(`guardrail_spacer_${t + 1}_${i + 1}`, spacerGeo, matRubber);
            spacer.position.set(postXs[i], by, spacerZ);
            animGroup.add(spacer);
        }

        const splice = makeMesh(`guardrail_splice_plate_${t + 1}`, spliceGeo, matIron);
        splice.position.set(0, by, L.beamZ + 0.048);
        animGroup.add(splice);

        for (const [bi, yOff] of [[1, -L.beamH * 0.24], [2, L.beamH * 0.24]]) {
            const sBolt = makeMesh(`guardrail_splice_bolt_${t + 1}_${bi}`, spliceBoltGeo, matSteel);
            sBolt.position.set(0, by + yOff, L.beamZ + 0.056);
            animGroup.add(sBolt);
        }
    }
    wBeamGeo.dispose();
    spacerGeo.dispose();
    spliceGeo.dispose();
    spliceBoltGeo.dispose();

    // 5. Trackside Reflective Delineator Paddles (3 units mounted along top beam lip)
    const delinHostY = topBeamCenterY + L.beamH * 0.5 + 0.032;
    const delinBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.082, 0.032, 0.006, 1, 2.5));
    const delinLensGeo = makeRoundedBox(0.048, 0.044, 0.014, 0.004, 1, 2.5);
    for (let i = 0; i < postXs.length; i++) {
        const dx = postXs[i] + (i === 1 ? 0.14 : 0);
        const delinBody = makeMesh(`guardrail_delineator_${i + 1}`, delinBodyGeo, matIron);
        delinBody.position.set(dx, delinHostY, L.beamZ + 0.008);
        animGroup.add(delinBody);

        const delinLens = makeMesh(`guardrail_reflector_${i + 1}`, delinLensGeo, matGlow, false);
        delinLens.position.set(dx, delinHostY + 0.006, L.beamZ + 0.022);
        animGroup.add(delinLens);
    }
    delinBodyGeo.dispose();
    delinLensGeo.dispose();

    // 6. Trackside Safety Signboard + 512px Canvas Decal (mounted cleanly on front-right bay)
    const signY = beamYs[0];
    const signPlate = markNamedPart(makeMesh(
        'guardrail_sign_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46, Math.min(0.22, L.beamH * 0.92), 0.022, 0.005, 1, 2.6)),
        matIron
    ));
    signPlate.position.set(0.36, signY, L.beamZ + 0.054);
    animGroup.add(signPlate);

    mountSurfaceDecal('guardrail_sign_decal', signPlate, matSafetyDecal, [0.42, Math.min(0.185, L.beamH * 0.78)], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 7. Rear Timing Conduit & Clamps (Back-3/4 & Top-Down Infrastructure Detail, flush at x = ±1.000m)
    const conduitY = L.plinthH + 0.16;
    const conduitZ = L.postZ - L.postD * 0.5 - 0.022;
    const conduitMesh = markNamedPart(makeMesh(
        'guardrail_rear_conduit',
        makeRoundedBox(L.spanW, 0.044, 0.044, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matRubber
    ));
    conduitMesh.position.set(0, conduitY, conduitZ);
    animGroup.add(conduitMesh);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.062, 0.064, 0.006, 1, 2.5));
    for (let i = 0; i < postXs.length; i++) {
        const cMesh = makeMesh(`guardrail_conduit_clamp_${i + 1}`, clampGeo, matSteel);
        cMesh.position.set(postXs[i], conduitY, conduitZ + 0.006);
        animGroup.add(cMesh);
    }
    clampGeo.dispose();

    // 8. Optional FIA Debris Catch-Fence (Angled Stanchions, Top Pipe, Tension Cables & Infill Wires)
    if (hasCatchFence) {
        const fenceBaseY = L.postH - 0.01;
        const fenceTopY = L.postH + L.fenceH;
        const fenceTopZ = L.postZ + L.fenceLeanZ;

        for (let i = 0; i < postXs.length; i++) {
            const stanchion = makeStrutBetween(
                `catch_fence_stanchion_${i + 1}`,
                [postXs[i], fenceBaseY, L.postZ],
                [postXs[i], fenceTopY, fenceTopZ],
                [0.024, 0.020],
                matIron,
                { embed: 0.022, radialSeg: 8, parent: animGroup }
            );
            if (i === 1) markNamedPart(stanchion);
        }

        const topPipe = markNamedPart(makeMesh(
            'catch_fence_top_rail',
            makeRoundedBox(L.spanW, 0.036, 0.036, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
            matSteel
        ));
        topPipe.position.set(0, fenceTopY, fenceTopZ);
        animGroup.add(topPipe);

        const cableGeo = makeRoundedBox(L.spanW, 0.014, 0.014, 0.004, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
        const cableFracs = [0.24, 0.50, 0.76];
        for (let c = 0; c < cableFracs.length; c++) {
            const f = cableFracs[c];
            const cable = makeMesh(`catch_fence_cable_${c + 1}`, cableGeo, matSteel);
            cable.position.set(0, fenceBaseY + L.fenceH * f, L.postZ + L.fenceLeanZ * f + 0.014);
            animGroup.add(cable);
        }
        cableGeo.dispose();

        const wireXs = [-0.90, -0.45, -0.22, 0.22, 0.45, 0.90];
        for (let w = 0; w < wireXs.length; w++) {
            makeStrutBetween(
                `catch_fence_wire_${w + 1}`,
                [wireXs[w], fenceBaseY + L.fenceH * 0.14, L.postZ + L.fenceLeanZ * 0.14 - 0.004],
                [wireXs[w], fenceTopY - 0.01, fenceTopZ - 0.004],
                [0.006, 0.006],
                matIron,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 9. Optional Asymmetric FIA LED Marshal Warning Beacon (Left Post Top)
    if (hasMarshalBeacon) {
        const mastBaseY = L.postH + (hasCatchFence ? L.fenceH : 0) - 0.01;
        const mastBaseZ = L.postZ + (hasCatchFence ? L.fenceLeanZ : 0);
        const mastX = -0.72;
        const beaconY = mastBaseY + 0.30;

        const mast = makeStrutBetween(
            'marshal_beacon_mast',
            [mastX, mastBaseY, mastBaseZ],
            [mastX, beaconY - 0.06, mastBaseZ],
            [0.022, 0.018],
            matIron,
            { embed: 0.024, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(mast);

        const beaconHousing = markNamedPart(makeMesh(
            'marshal_beacon_housing',
            makeRecessedPanel(0.22, 0.18, 0.092, 0.024, 0.036, 0.008, { upAxis: '+z' }),
            matIron
        ));
        beaconHousing.position.set(mastX, beaconY, mastBaseZ + 0.012);
        animGroup.add(beaconHousing);

        const beaconVisor = makeMesh(
            'marshal_beacon_visor',
            bakeConvexEdgeHighlight(makeRoundedBox(0.23, 0.018, 0.075, 0.005, 1, 2.5)),
            matRubber
        );
        beaconVisor.position.set(mastX, beaconY + 0.094, mastBaseZ + 0.044);
        animGroup.add(beaconVisor);

        const beaconLens = markNamedPart(makeMesh(
            'marshal_beacon_led_panel',
            makeRoundedBox(0.156, 0.118, 0.020, 0.006, 1, 2.5),
            matGlow,
            false
        ));
        beaconLens.position.set(mastX, beaconY, mastBaseZ + 0.036);
        animGroup.add(beaconLens);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_fence'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_fence'] });
    addAutoCollider(animGroup, { name: 'col_guardrail_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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