// Asset: modular_bridge_truss_section | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// 6.0m grid-locked steel Warren truss bridge span with under-deck girders, expansion joints, and optional overhead portal bracing.
// Rig: static_diorama | Sockets: entry_port, exit_port | Colliders: drive-through deck + twin truss walls + overhead portal.

export const meta = {
    id: 'modular_bridge_truss_section',
    name: 'Modular Bridge Truss Section',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'truss_span', 'tiling_surface'],
    sceneTags: ['bridge', 'truss', 'steel', 'modular', 'infrastructure', 'road', 'span'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_steel', options: ['vermilion_steel', 'weathered_iron', 'civic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trussHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.0, step: 0.2 },
        bayCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOverheadBracing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Vermilion Steel Truss',
            values: { colorway: 'vermilion_steel', accentColor: '', trussHeight: 3.2, bayCount: 3, hasOverheadBracing: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Pony Truss',
            values: { colorway: 'civic_slate', accentColor: '', trussHeight: 2.4, bayCount: 2, hasOverheadBracing: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy 4-Bay Portal Span',
            values: { colorway: 'vermilion_steel', accentColor: '', trussHeight: 4.0, bayCount: 4, hasOverheadBracing: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Beacon Iron Span',
            values: { colorway: 'weathered_iron', accentColor: '#FF9E2C', trussHeight: 3.4, bayCount: 3, hasOverheadBracing: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mid-Rise Open Iron Span',
            values: { colorway: 'weathered_iron', accentColor: '#00E5FF', trussHeight: 2.8, bayCount: 3, hasOverheadBracing: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_bridge_approach_ramp',
        'modular_bridge_support_pier',
        'stone_arch_tunnel_portal',
        'suspension_bridge_tower_span'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_steel', 'weathered_iron', 'civic_slate'], 'vermilion_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trussHeight = clamp(options.trussHeight, 2.4, 4.0, 3.2);
    const bayCount = clampInt(options.bayCount, 2, 4, 3);
    const hasOverheadBracing = options.hasOverheadBracing !== undefined ? Boolean(options.hasOverheadBracing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trussHeight, bayCount, hasOverheadBracing, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vermilion_steel: {
            truss: '#C44536',
            trussDark: '#8F2D22',
            road: '#2E333B',
            curb: '#88909B',
            stripe: '#F2C94C',
            hardware: '#B4C0CC',
            glow: '#FF9E2C'
        },
        weathered_iron: {
            truss: '#4E5866',
            trussDark: '#353C47',
            road: '#2B3038',
            curb: '#7A808A',
            stripe: '#E6B84C',
            hardware: '#9AA6B4',
            glow: '#FF9E2C'
        },
        civic_slate: {
            truss: '#3D6E82',
            trussDark: '#294D5C',
            road: '#31363F',
            curb: '#959CA6',
            stripe: '#F4F1E8',
            hardware: '#BCC6D1',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        snap: 6.0,
        roadW: 4.2,
        curbW: 0.62,
        girderH: 0.28,
        deckH: 0.22,
        deckTopY: 0.50,
        curbH: 0.20,
        trussX: 2.74,
        chordW: 0.26,
        chordH: 0.24,
        trussH: trussHeight,
        botChordY: 0.62,
        topChordY: 0.62 + trussHeight,
        postW: 0.20,
        postD: 0.20,
        endPostZ: 2.88,
        rDiag: 0.072,
        rWind: 0.052,
        rKnee: 0.062,
        bayCount,
        hasOverheadBracing: hasOverheadBracing ? 1 : 0
    });

    const matRoad = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.road,
        roughness: 0.89,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matCurb = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.curb,
        roughness: 0.84,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone'
    });
    const matStripe = makeMat('mat_bridge_stripe', 'primary_surface', {
        color: pal.stripe,
        roughness: 0.62,
        metalness: 0.02
    });
    const matTruss = makeMat('mat_truss_steel', 'primary_surface', {
        color: pal.truss,
        roughness: 0.42,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microTexture: true,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matTrussDark = makeMat('mat_truss_dark', 'secondary_trim', {
        color: pal.trussDark,
        roughness: 0.48,
        metalness: 0.44,
        hdrMetalness: 0.74
    });
    const matHardware = makeMat('mat_hardware_steel', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matClearanceDecal = makeCanvasDecal('mat_clearance_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D222B';
        const stripeW = 28;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - 26, h);
            ctx.lineTo(x - 26, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D222B';
        ctx.fillRect(68, 12, w - 136, h - 24);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 4;
        ctx.strokeRect(72, 16, w - 144, h - 32);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLEARANCE 4.2M · MAX 40T', w * 0.5, h * 0.52, w - 168);
    }, {
        width: 512,
        height: 128,
        roughness: 0.45,
        metalness: 0.08,
        transparent: false,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFE4A8',
        nightEmissiveIntensity: 0.32
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.road);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.curb);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_truss_steel) matByName.mat_truss_steel.color.set(p.truss);
        if (matByName.mat_truss_dark) matByName.mat_truss_dark.color.set(p.trussDark);
        if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.hardware);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.25);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.55);
        }
    });

    // ---- 1. Under-Deck Structural Girders & Transverse Floor Beams ----
    const longGirderGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.24, L.girderH + 0.04, L.snap, 0.016, { segments: 1, smoothness: sm, flatAxes: ['z'] })
    );
    for (const gx of [-1.65, 0, 1.65]) {
        const gMesh = makeMesh(`under_girder_${gx === 0 ? 'c' : gx > 0 ? 'l' : 'r'}`, longGirderGeo, matTrussDark);
        gMesh.position.set(gx, L.girderH * 0.5, 0);
        animGroup.add(gMesh);
    }
    longGirderGeo.dispose();

    const stationZs = [];
    for (let i = 0; i <= bayCount; i++) {
        const t = i / bayCount;
        stationZs.push(-L.endPostZ + t * (L.endPostZ * 2));
    }

    const crossBeamGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.trussX * 2 + L.chordW - 0.04, L.girderH - 0.04, 0.18, 0.014, 1, sm)
    );
    for (let i = 0; i < stationZs.length; i++) {
        const cb = makeMesh(`floor_cross_beam_${i + 1}`, crossBeamGeo, matTrussDark);
        cb.position.set(0, L.girderH * 0.5 + 0.01, stationZs[i]);
        animGroup.add(cb);
    }
    crossBeamGeo.dispose();

    // ---- 2. Roadway Deck, Curbs, Expansion Joints, Markings & Recessed Drains ----
    const roadDeck = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.girderH + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    const expJointGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.roadW - 0.06, 0.018, 0.14, 0.004, 1, sm)
    );
    for (const [idx, ez] of [-2.91, 2.91].entries()) {
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${idx === 0 ? 'entry' : 'exit'}`, expJointGeo, matHardware));
        ej.position.set(0, L.deckTopY + 0.009, ez);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const dashCount = 3;
    const dashLen = (L.snap / dashCount) * 0.48;
    const dashGeo = makeRoundedBox(0.14, 0.015, dashLen, 0.004, 1, sm);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / dashCount);
        const dash = makeMesh(`bridge_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckTopY + 0.0075, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.48, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const railPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.52, 0.08, 0.010, 1, sm));
    const guardrailGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.06, 0.14, L.snap, 0.010, { segments: 1, smoothness: sm, flatAxes: ['z'] })
    );
    const catEyeGeo = makeRoundedBox(0.09, 0.026, 0.09, 0.006, 1, sm);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const curbTotalH = L.deckH + L.curbH;
        const curbMesh = markNamedPart(makeMesh(
            `bridge_curb_${tag}`,
            makeRoundedBox(L.curbW, curbTotalH, L.snap, 0.016, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
            matCurb
        ));
        curbMesh.position.set(curbX, L.girderH + curbTotalH * 0.5, 0);
        animGroup.add(curbMesh);

        const edgeLine = makeMesh(
            `bridge_edge_line_${tag}`,
            makeRoundedBox(0.09, 0.014, L.snap - 0.34, 0.003, 1, sm),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckTopY + 0.007, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`bridge_scupper_drain_${tag}`, drainGeo, matHardware));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckTopY - 0.018, sgn * 1.45);
        animGroup.add(drain);

        const curbTopY = L.girderH + curbTotalH;
        const gx = sgn * (L.roadW * 0.5 + 0.14);
        for (const [pIdx, pz] of [-2.0, 0, 2.0].entries()) {
            const post = makeMesh(`bridge_guard_post_${tag}_${pIdx + 1}`, railPostGeo, matHardware);
            post.position.set(gx, curbTopY + 0.24, pz);
            animGroup.add(post);

            const ce = makeMesh(`bridge_curb_marker_${tag}_${pIdx + 1}`, catEyeGeo, matBeacon, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.07), L.deckTopY + 0.013, pz);
            animGroup.add(ce);
        }
        const gRail = markNamedPart(makeMesh(`bridge_guardrail_${tag}`, guardrailGeo, matHardware));
        gRail.position.set(gx - sgn * 0.035, curbTopY + 0.42, 0);
        animGroup.add(gRail);
    }
    drainGeo.dispose();
    railPostGeo.dispose();
    guardrailGeo.dispose();
    catEyeGeo.dispose();

    // ---- 3. Side Steel Truss Walls (Chords, Vertical Posts, Warren Diagonals, Bolted Gussets) ----
    const botChordGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.chordW, L.chordH, L.snap, 0.018, { segments: 1, smoothness: sm, flatAxes: ['z'] })
    );
    const topChordGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.chordW - 0.02, L.chordH - 0.02, L.snap, 0.018, { segments: 1, smoothness: sm, flatAxes: ['z'] })
    );
    const vertPostGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.postW, L.trussH - 0.04, L.postD, 0.016, 1, sm)
    );
    const gussetPts = [[-0.22, -0.14], [0.22, -0.14], [0.16, 0.16], [-0.16, 0.16]];
    const gussetGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(gussetPts, 0.042, 0.006, { axis: 'x', cornerRadius: 0.02, bevelSegments: 1 })
    );
    const rBolt = 0.026;
    const rivetGeo = makeRoundedBox(0.032, rBolt * 2, rBolt * 2, 0.008, 1, sm);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.trussX;

        const botChord = markNamedPart(makeMesh(`truss_bottom_chord_${tag}`, botChordGeo, matTruss));
        botChord.position.set(tx, L.botChordY, 0);
        animGroup.add(botChord);

        const topChord = markNamedPart(makeMesh(`truss_top_chord_${tag}`, topChordGeo, matTruss));
        topChord.position.set(tx, L.topChordY, 0);
        animGroup.add(topChord);

        for (let i = 0; i < stationZs.length; i++) {
            const sz = stationZs[i];
            const vPost = makeMesh(`truss_vert_post_${tag}_${i + 1}`, vertPostGeo, matTruss);
            vPost.position.set(tx, (L.botChordY + L.topChordY) * 0.5, sz);
            animGroup.add(vPost);

            const outerGussetX = tx + sgn * (L.chordW * 0.5 + 0.014);
            const gBot = makeMesh(`truss_gusset_bot_${tag}_${i + 1}`, gussetGeo, matTrussDark);
            gBot.position.set(outerGussetX, L.botChordY + 0.08, sz);
            animGroup.add(gBot);

            const gTop = makeMesh(`truss_gusset_top_${tag}_${i + 1}`, gussetGeo, matTrussDark);
            gTop.position.set(outerGussetX, L.topChordY - 0.08, sz);
            gTop.rotation.x = Math.PI;
            animGroup.add(gTop);

            const rivet = makeMesh(`truss_node_bolt_${tag}_${i + 1}`, rivetGeo, matHardware);
            rivet.position.set(outerGussetX + sgn * 0.022, L.botChordY + 0.06, sz);
            animGroup.add(rivet);
        }

        for (let b = 0; b < bayCount; b++) {
            const z0 = stationZs[b];
            const z1 = stationZs[b + 1];
            const goUp = (b % 2) === 0;
            const pA = [tx, goUp ? L.botChordY : L.topChordY, z0];
            const pB = [tx, goUp ? L.topChordY : L.botChordY, z1];
            makeStrutBetween(`truss_diag_${tag}_${b + 1}`, pA, pB, L.rDiag, matTruss, {
                embed: 0.05,
                radialSeg: 6,
                parent: animGroup
            });
        }
    }
    botChordGeo.dispose();
    topChordGeo.dispose();
    vertPostGeo.dispose();
    gussetGeo.dispose();
    rivetGeo.dispose();

    // ---- 4. Overhead Portal Gantry, Wind X-Bracing, Clearance Sign & Navigation Beacons ----
    if (hasOverheadBracing) {
        const portalSpanW = L.trussX * 2 - L.chordW + 0.06;
        const portalBeamGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(portalSpanW, 0.20, 0.20, 0.016, 1, sm)
        );
        const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.16, 0.16, 0.018, 1, sm));
        const beaconLensGeo = makeRoundedBox(0.12, 0.10, 0.12, 0.016, 1, sm);

        let frontPortalBeam = null;
        let rearPortalBeam = null;

        for (let i = 0; i < stationZs.length; i++) {
            const sz = stationZs[i];
            const isEnd = i === 0 || i === stationZs.length - 1;
            const pBeam = markNamedPart(makeMesh(`overhead_portal_beam_${i + 1}`, portalBeamGeo, matTruss));
            pBeam.position.set(0, L.topChordY, sz);
            animGroup.add(pBeam);

            if (i === stationZs.length - 1) frontPortalBeam = pBeam;
            if (i === 0) rearPortalBeam = pBeam;

            if (isEnd) {
                for (const sgn of [-1, 1]) {
                    const tag = sgn > 0 ? 'l' : 'r';
                    makeStrutBetween(
                        `portal_knee_brace_${i === 0 ? 'entry' : 'exit'}_${tag}`,
                        [sgn * (L.trussX - 0.08), L.topChordY - 0.62, sz],
                        [sgn * (L.trussX - 0.72), L.topChordY - 0.04, sz],
                        L.rKnee,
                        matTrussDark,
                        { embed: 0.04, radialSeg: 6, parent: animGroup }
                    );
                }

                const bHousing = makeMesh(`portal_beacon_housing_${i === 0 ? 'entry' : 'exit'}`, beaconHousingGeo, matTrussDark);
                bHousing.position.set(0, L.topChordY + 0.16, sz);
                animGroup.add(bHousing);

                const bLens = makeMesh(`portal_beacon_lens_${i === 0 ? 'entry' : 'exit'}`, beaconLensGeo, matBeacon, false);
                bLens.position.set(0, L.topChordY + 0.23, sz);
                animGroup.add(bLens);
            }
        }

        for (let b = 0; b < bayCount; b++) {
            const z0 = stationZs[b];
            const z1 = stationZs[b + 1];
            const wx = L.trussX - 0.12;
            makeStrutBetween(
                `overhead_wind_brace_a_${b + 1}`,
                [-wx, L.topChordY + 0.014, z0],
                [wx, L.topChordY + 0.014, z1],
                L.rWind,
                matTrussDark,
                { embed: 0.05, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `overhead_wind_brace_b_${b + 1}`,
                [wx, L.topChordY - 0.014, z0],
                [-wx, L.topChordY - 0.014, z1],
                L.rWind,
                matTrussDark,
                { embed: 0.05, radialSeg: 6, parent: animGroup }
            );
        }

        if (frontPortalBeam) {
            mountSurfaceDecal('clearance_sign_front', frontPortalBeam, matClearanceDecal, [1.85, 0.17], {
                face: '+z',
                surfaceOffset: 0.0045
            });
        }
        if (rearPortalBeam) {
            mountSurfaceDecal('clearance_sign_rear', rearPortalBeam, matClearanceDecal, [1.85, 0.17], {
                face: '-z',
                surfaceOffset: 0.0045
            });
        }

        portalBeamGeo.dispose();
        beaconHousingGeo.dispose();
        beaconLensGeo.dispose();
    } else {
        const capBeaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.12, 0.16, 0.018, 1, sm));
        const capLensGeo = makeRoundedBox(0.10, 0.09, 0.10, 0.014, 1, sm);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [eIdx, ez] of [-L.endPostZ, L.endPostZ].entries()) {
                const cap = makeMesh(`pony_beacon_cap_${tag}_${eIdx + 1}`, capBeaconGeo, matTrussDark);
                cap.position.set(sgn * L.trussX, L.topChordY + 0.16, ez);
                animGroup.add(cap);

                const lens = makeMesh(`pony_beacon_lens_${tag}_${eIdx + 1}`, capLensGeo, matBeacon, false);
                lens.position.set(sgn * L.trussX, L.topChordY + 0.22, ez);
                animGroup.add(lens);
            }
        }
        capBeaconGeo.dispose();
        capLensGeo.dispose();
    }

    // ---- 5. Modular Port Sockets & Drive-Through Analytical Colliders ----
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], {
        accepts: ['road_port'],
        provides: 'road_port'
    });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], {
        accepts: ['road_port'],
        provides: 'road_port'
    });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.roadW * 0.5 + L.curbW, L.deckTopY * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });

    const wallCenterY = (L.botChordY + L.topChordY) * 0.5;
    const wallHalfH = (L.trussH + L.chordH) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_truss_wall_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.trussX, wallCenterY, 0],
            halfExtents: [L.chordW * 0.5 + 0.04, wallHalfH, L.snap * 0.5],
            layer: 'architecture'
        });
    }

    if (hasOverheadBracing) {
        addCollider({
            name: 'col_portal_overhead',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.topChordY, 0],
            halfExtents: [L.trussX, 0.14, L.snap * 0.5],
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