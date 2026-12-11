// Asset: steel_truss_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | Grid-Locked 6.0m Modular Span
// Features: Pratt steel truss bays, gusseted struts, under-deck girders, expansion joints, 512px clearance portal & night beacons.

export const meta = {
    id: 'steel_truss_bridge',
    name: 'Steel Truss Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'truss', 'steel', 'road', 'modular', 'civil_engineering', 'infrastructure'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_iron', options: ['heritage_iron', 'golden_gate_red', 'industrial_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trussHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.25 },
        bayCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOverheadPortal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Heritage Iron Through-Truss', values: { colorway: 'heritage_iron', accentColor: '', trussHeight: 2.35, bayCount: 3, hasOverheadPortal: true, nightMode: false } },
        compact_min: { label: 'Low-Profile Pony Truss', values: { colorway: 'heritage_iron', accentColor: '', trussHeight: 1.85, bayCount: 2, hasOverheadPortal: false, nightMode: false } },
        grand_max: { label: 'Crimson 4-Bay Heavy Span', values: { colorway: 'golden_gate_red', accentColor: '', trussHeight: 2.85, bayCount: 4, hasOverheadPortal: true, nightMode: false } },
        night_or_state: { label: 'Night Harbor Crossing', values: { colorway: 'industrial_cyan', accentColor: '#00E5FF', trussHeight: 2.35, bayCount: 4, hasOverheadPortal: true, nightMode: true } },
        alt_silhouette: { label: 'Open-Top Red Pony Span', values: { colorway: 'golden_gate_red', accentColor: '#FF9E2C', trussHeight: 2.10, bayCount: 3, hasOverheadPortal: false, nightMode: false } }
    },
    relatedAssets: ['stone_arch_bridge', 'highway_tunnel_portal', 'bridge_abutment_pier', 'suspension_bridge_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_iron', 'golden_gate_red', 'industrial_cyan'], 'heritage_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trussHeight = clamp(options.trussHeight, 1.85, 2.85, 2.35);
    const bayCount = clampInt(options.bayCount, 2, 4, 3);
    const hasOverheadPortal = options.hasOverheadPortal !== undefined ? Boolean(options.hasOverheadPortal) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trussHeight, bayCount, hasOverheadPortal, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = roleProfile.smoothness || 2.4;

    const PALETTES = {
        heritage_iron: { truss: '#495867', steel: '#9AA7B5', asphalt: '#2E333B', concrete: '#8E949E', stripe: '#F2C94C', brass: '#D4A24C', glow: '#FF9E2C', signBg: '#1F2A36', signAccent: '#F2C94C' },
        golden_gate_red: { truss: '#B83B32', steel: '#A8B2BD', asphalt: '#30353D', concrete: '#9A9389', stripe: '#F4F1E8', brass: '#D8A84E', glow: '#FF9E2C', signBg: '#2B2220', signAccent: '#F2C94C' },
        industrial_cyan: { truss: '#2D4A5E', steel: '#8B9AA8', asphalt: '#242931', concrete: '#6D7682', stripe: '#00E5FF', brass: '#C49A45', glow: '#00E5FF', signBg: '#16222E', signAccent: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 6.0;
    const subH = 0.34;
    const deckH = 0.16;
    const roadTopY = subH + deckH;
    const curbH = 0.18;
    const walkTopY = roadTopY + curbH;
    const lowerChordY = walkTopY + 0.06;
    const trussTopY = lowerChordY + trussHeight;

    const L = strictLayout({
        snap,
        halfSnap: snap * 0.5,
        subH,
        deckH,
        roadTopY,
        curbH,
        walkTopY,
        roadW: 4.10,
        walkW: 0.68,
        trussX: 2.74,
        chordW: 0.24,
        chordH: 0.22,
        postW: 0.18,
        lowerChordY,
        trussTopY,
        trussH: trussHeight,
        endNodeZ: snap * 0.5 - 0.15,
        expJointZ: snap * 0.5 - 0.16,
        rStrut: 0.056,
        rBrace: 0.036,
        rBeacon: 0.075
    });

    const matAsphalt = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTruss = makeMat('mat_bridge_truss', 'primary_surface', {
        color: pal.truss, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_bridge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bridge_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStripe = makeMat('mat_bridge_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matBeacon = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bridge_clearance_sign', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(4, 4, w - 8, h - 8);
        ctx.strokeStyle = pal.signAccent;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.signAccent;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(16 + i * 20, h - 14);
            ctx.lineTo(28 + i * 20, h - 14);
            ctx.lineTo(38 + i * 20, h - 38);
            ctx.lineTo(26 + i * 20, h - 38);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F7F9FC';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLEARANCE 4.8M', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = pal.signAccent;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SPAN 04 · LOAD 40T', w * 0.5 + 42, h * 0.72, w - 160);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.18, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_truss) matByName.mat_bridge_truss.color.set(p.truss);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.asphalt);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.concrete);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.22);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.55);
        }
    });

    // 1. Sub-deck undercarriage girders, abutment pads & cross floor beams (rests on y = 0)
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.subH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    for (const [idx, sx] of [-2.42, -1.10, 1.10, 2.42].entries()) {
        const stringer = makeMesh(`subdeck_stringer_${idx + 1}`, stringerGeo, matTruss);
        stringer.position.set(sx, L.subH * 0.5, 0);
        animGroup.add(stringer);
    }
    stringerGeo.dispose();

    const floorBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trussX * 2 - 0.16, 0.22, 0.20, 0.014, { segments: 1, smoothness: smoothVal }));
    const nodeZs = [];
    for (let i = 0; i <= bayCount; i++) {
        nodeZs.push(-L.endNodeZ + (i / bayCount) * (L.endNodeZ * 2));
    }
    for (const [i, nz] of nodeZs.entries()) {
        const fb = makeMesh(`subdeck_floor_beam_${i + 1}`, floorBeamGeo, matSteel);
        fb.position.set(0, L.subH - 0.13, nz);
        animGroup.add(fb);
    }
    floorBeamGeo.dispose();

    const plinthGeo = makeRoundedBox(0.46, L.subH + 0.02, 0.44, 0.02, { segments: 1, smoothness: smoothVal });
    for (const sgnX of [-1, 1]) {
        for (const sgnZ of [-1, 1]) {
            const pad = makeMesh(`abutment_bearing_${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`, plinthGeo, matConcrete);
            pad.position.set(sgnX * L.trussX, (L.subH + 0.02) * 0.5, sgnZ * (L.halfSnap - 0.24));
            animGroup.add(pad);
        }
    }
    plinthGeo.dispose();

    // 2. Roadway asphalt deck, expansion joints, solid lane markings & recessed storm drains
    const roadDeck = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.subH + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.04, 0.016, 0.14, 0.004, { segments: 1, smoothness: 2.6 }));
    for (const sgnZ of [-1, 1]) {
        const ej = markNamedPart(makeMesh(`expansion_joint_${sgnZ > 0 ? 'exit' : 'entry'}`, expJointGeo, matSteel));
        ej.position.set(0, L.roadTopY + 0.008, sgnZ * L.expJointZ);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const dashCount = 3;
    const usableZ = L.expJointZ * 2 - 0.44;
    const dashLen = (usableZ / dashCount) * 0.54;
    const dashGeo = makeRoundedBox(0.14, 0.015, dashLen, 0.003, { segments: 1, smoothness: 2.6 });
    for (let i = 0; i < dashCount; i++) {
        const dz = -usableZ * 0.5 + (i + 0.5) * (usableZ / dashCount);
        const dash = makeMesh(`lane_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.roadTopY + 0.0075, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const drainGeo = makeRecessedPanel(0.32, 0.048, 0.46, 0.036, 0.034, 0.005, { upAxis: '+y' });
    const gussetPts = [[-0.22, -0.14], [0.22, -0.14], [0.16, 0.16], [-0.16, 0.16]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.024, 0.005, { axis: 'x', bevelSegments: 1, bevelDepth: 0.005 }));
    const rivetGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.018, 6);
    rivetGeo.rotateZ(Math.PI * 0.5);

    const railPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.62, 0.065, 0.008, { segments: 1, smoothness: 2.5 }));
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.09, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.10, 0.18, 0.014, { segments: 1, smoothness: 2.5 }));
    const lampLensGeo = makeRoundedBox(0.10, 0.036, 0.12, 0.008, { segments: 1, smoothness: 2.5 });

    // 3. Sidewalks, guardrails, left & right steel truss walls
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const swX = sgn * (L.roadW * 0.5 + L.walkW * 0.5);
        const swH = L.deckH + L.curbH;
        const sidewalk = markNamedPart(makeMesh(
            `bridge_sidewalk_${tag}`,
            makeRoundedBox(L.walkW, swH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matConcrete
        ));
        sidewalk.position.set(swX, L.subH + swH * 0.5, 0);
        animGroup.add(sidewalk);

        const edgeLine = makeMesh(
            `lane_edge_line_${tag}`,
            makeRoundedBox(0.09, 0.014, usableZ, 0.003, { segments: 1, smoothness: 2.6 }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.18), L.roadTopY + 0.007, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`deck_storm_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.24), L.roadTopY - 0.018, sgn * 1.15);
        animGroup.add(drain);

        // Inner sidewalk guardrail
        const railX = sgn * (L.roadW * 0.5 + 0.09);
        for (const pz of [-2.2, 0, 2.2]) {
            const rp = makeMesh(`handrail_post_${tag}_${pz}`, railPostGeo, matSteel);
            rp.position.set(railX, L.walkTopY + 0.28, pz);
            animGroup.add(rp);
        }
        const topRail = markNamedPart(makeMesh(`handrail_beam_${tag}`, railBeamGeo, matSteel));
        topRail.position.set(railX, L.walkTopY + 0.54, 0);
        animGroup.add(topRail);

        // Lower longitudinal steel truss chord (full 6.0m flush seam)
        const tx = sgn * L.trussX;
        const lowerChord = markNamedPart(makeMesh(
            `truss_lower_chord_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.chordW, L.chordH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] })),
            matTruss
        ));
        lowerChord.position.set(tx, L.lowerChordY, 0);
        animGroup.add(lowerChord);

        // Top longitudinal steel truss chord (full 6.0m when through-truss, shortened pony chord when open-top)
        const topSpanLen = hasOverheadPortal ? L.snap : (L.snap - 1.10);
        const topChordOpts = hasOverheadPortal
            ? { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }
            : { segments: 1, smoothness: smoothVal };
        const topChord = markNamedPart(makeMesh(
            `truss_top_chord_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.chordW, L.chordH, topSpanLen, 0.016, topChordOpts)),
            matTruss
        ));
        topChord.position.set(tx, L.trussTopY, 0);
        animGroup.add(topChord);

        const topNodeZs = nodeZs.map((nz, idx) => {
            if (!hasOverheadPortal && idx === 0) return -topSpanLen * 0.5 + 0.14;
            if (!hasOverheadPortal && idx === nodeZs.length - 1) return topSpanLen * 0.5 - 0.14;
            return nz;
        });

        // Vertical posts, battered end-posts, gusset plates & rivets
        for (let i = 0; i <= bayCount; i++) {
            const zBot = nodeZs[i];
            const zTop = topNodeZs[i];
            if (Math.abs(zBot - zTop) < 0.01) {
                const postH = L.trussH - 0.06;
                const post = makeMesh(
                    `truss_post_${tag}_${i + 1}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.014, { segments: 1, smoothness: smoothVal })),
                    matTruss
                );
                post.position.set(tx, L.lowerChordY + L.trussH * 0.5, zBot);
                animGroup.add(post);
            } else {
                const batter = makeStrutBetween(
                    `truss_batter_post_${tag}_${i + 1}`,
                    [tx, L.lowerChordY, zBot],
                    [tx, L.trussTopY, zTop],
                    0.095, matTruss, { embed: 0.04, radialSeg: 8 }
                );
                animGroup.add(batter);
            }

            // Outer gusset plate + brass rivets at lower & upper joints (stepped proud in X to prevent coplanar Z-fighting)
            const gxOuter = tx + sgn * (L.chordW * 0.5 + 0.014);
            const gBot = makeMesh(`truss_gusset_bot_${tag}_${i + 1}`, gussetGeo, matSteel);
            gBot.position.set(gxOuter, L.lowerChordY + 0.08, zBot);
            animGroup.add(gBot);

            const rBot = makeMesh(`truss_rivet_bot_${tag}_${i + 1}`, rivetGeo, matBrass, false);
            rBot.position.set(gxOuter + sgn * 0.015, L.lowerChordY + 0.08, zBot);
            animGroup.add(rBot);

            if (i > 0 && i < bayCount) {
                const gTop = makeMesh(`truss_gusset_top_${tag}_${i + 1}`, gussetGeo, matSteel);
                gTop.position.set(gxOuter, L.trussTopY - 0.08, zTop);
                gTop.rotation.x = Math.PI;
                animGroup.add(gTop);
            }
        }

        // Pratt diagonal web struts per bay
        for (let i = 0; i < bayCount; i++) {
            const isLeftHalf = i < bayCount * 0.5;
            const pA = isLeftHalf
                ? [tx, L.lowerChordY, nodeZs[i]]
                : [tx, L.trussTopY, topNodeZs[i]];
            const pB = isLeftHalf
                ? [tx, L.trussTopY, topNodeZs[i + 1]]
                : [tx, L.lowerChordY, nodeZs[i + 1]];
            const diag = makeStrutBetween(`truss_diag_${tag}_${i + 1}`, pA, pB, L.rStrut, matSteel, { embed: 0.03, radialSeg: 6 });
            animGroup.add(diag);
        }

        // Inner bridge deck sconce lamp at mid-span (warm accent + night visibility)
        const lampX = tx - sgn * (L.chordW * 0.5 + 0.08);
        const lampY = L.lowerChordY + L.trussH * 0.62;
        const lampBody = makeMesh(`bridge_sconce_${tag}`, lampHousingGeo, matBrass);
        lampBody.position.set(lampX, lampY, 0);
        animGroup.add(lampBody);

        const lampLens = makeMesh(`bridge_sconce_lens_${tag}`, lampLensGeo, matBeacon, false);
        lampLens.position.set(lampX, lampY - 0.055, 0);
        animGroup.add(lampLens);
    }
    drainGeo.dispose(); gussetGeo.dispose(); rivetGeo.dispose();
    railPostGeo.dispose(); railBeamGeo.dispose(); lampHousingGeo.dispose(); lampLensGeo.dispose();

    // 4. Overhead portal girders, top wind X-bracing, 512px clearance signs & aviation beacons
    if (hasOverheadPortal) {
        const spanInnerW = L.trussX * 2 - L.chordW + 0.08;
        const portalBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanInnerW, 0.18, 0.18, 0.014, { segments: 1, smoothness: smoothVal }));
        const beaconBaseGeo = new THREE.CylinderGeometry(0.085, 0.105, 0.08, 8);
        const beaconBulbGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
        const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.58, 0.07, 0.012, { segments: 1, smoothness: 2.5 }));

        for (const [idx, nz] of nodeZs.entries()) {
            const pb = markNamedPart(makeMesh(`overhead_cross_girder_${idx + 1}`, portalBeamGeo, matTruss));
            pb.position.set(0, L.trussTopY - 0.01, nz);
            animGroup.add(pb);

            // Corner knee braces connecting cross-girder to vertical truss posts
            for (const sgn of [-1, 1]) {
                const knee = makeStrutBetween(
                    `overhead_knee_${idx + 1}_${sgn > 0 ? 'l' : 'r'}`,
                    [sgn * L.trussX, L.trussTopY - 0.48, nz],
                    [sgn * (L.trussX - 0.52), L.trussTopY - 0.01, nz],
                    0.042, matSteel, { embed: 0.03, radialSeg: 6 }
                );
                animGroup.add(knee);
            }
        }

        // Top-down diagonal X wind bracing across each bay (offset in Y to prevent crossing overlap)
        for (let i = 0; i < bayCount; i++) {
            const z0 = nodeZs[i];
            const z1 = nodeZs[i + 1];
            const xSpan = L.trussX - 0.08;
            const b1 = makeStrutBetween(`overhead_xbrace_a_${i + 1}`, [-xSpan, L.trussTopY - 0.02, z0], [xSpan, L.trussTopY - 0.02, z1], L.rBrace, matSteel, { embed: 0.03, radialSeg: 6 });
            const b2 = makeStrutBetween(`overhead_xbrace_b_${i + 1}`, [xSpan, L.trussTopY + 0.02, z0], [-xSpan, L.trussTopY + 0.02, z1], L.rBrace, matSteel, { embed: 0.03, radialSeg: 6 });
            animGroup.add(b1, b2);
        }

        // Clearance signboards mounted on both front (+Z) and rear (-Z) portal headers
        for (const sgnZ of [-1, 1]) {
            const signTag = sgnZ > 0 ? 'front' : 'rear';
            const signBoard = markNamedPart(makeMesh(`portal_clearance_sign_${signTag}`, signBoardGeo, matSteel));
            signBoard.position.set(0, L.trussTopY - 0.14, sgnZ * (L.endNodeZ + 0.10));
            animGroup.add(signBoard);

            mountSurfaceDecal(
                `portal_clearance_decal_${signTag}`,
                signBoard,
                matSignDecal,
                [1.76, 0.50],
                { face: sgnZ > 0 ? '+z' : '-z', surfaceOffset: 0.005, conformToSurface: 'auto' }
            );

            // Corner navigation beacons on portal crown
            for (const sgnX of [-1, 1]) {
                const bBase = makeMesh(`portal_beacon_base_${signTag}_${sgnX > 0 ? 'l' : 'r'}`, beaconBaseGeo, matBrass);
                bBase.position.set(sgnX * L.trussX, L.trussTopY + L.chordH * 0.5 + 0.03, sgnZ * L.endNodeZ);
                animGroup.add(bBase);

                const bBulb = makeMesh(`portal_beacon_lamp_${signTag}_${sgnX > 0 ? 'l' : 'r'}`, beaconBulbGeo, matBeacon, false);
                bBulb.position.set(sgnX * L.trussX, L.trussTopY + L.chordH * 0.5 + 0.11, sgnZ * L.endNodeZ);
                animGroup.add(bBulb);
            }
        }
        portalBeamGeo.dispose(); beaconBaseGeo.dispose(); beaconBulbGeo.dispose(); signBoardGeo.dispose();
    }

    // 5. Modular road ports & analytical colliders
    addSocket('entry_port', animGroup, [0, L.roadTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'], provides: 'road_port' });
    addSocket('exit_port', animGroup, [0, L.roadTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'], provides: 'road_port' });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.roadTopY * 0.5, 0],
        halfExtents: [L.roadW * 0.5 + L.walkW, L.roadTopY * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_truss_wall_${sgn > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.trussX, (L.lowerChordY + L.trussTopY) * 0.5, 0],
            halfExtents: [L.chordW * 0.65, L.trussH * 0.5 + L.chordH * 0.5, L.halfSnap],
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