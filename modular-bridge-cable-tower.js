// Asset: modular_bridge_cable_tower | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// 6m grid-locked cable-stayed bridge tower span with tapered H-frame pylons, stay-cable fans & night beacons.

export const meta = {
    id: 'modular_bridge_cable_tower',
    name: 'Modular Bridge Cable Tower',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_tower_span', 'tiling_surface'],
    sceneTags: ['bridge', 'cable', 'tower', 'pylon', 'suspension', 'modular', 'road'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_gate_red', options: ['golden_gate_red', 'civic_steel_blue', 'cyber_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.8, min: 4.4, max: 7.2, step: 0.4 },
        cablePairs: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCrossBracing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Gate Pylon', values: { colorway: 'golden_gate_red', accentColor: '', towerHeight: 5.8, cablePairs: 3, hasCrossBracing: true, nightMode: false } },
        compact_min: { label: 'Compact Harbor Span', values: { colorway: 'civic_steel_blue', accentColor: '', towerHeight: 4.4, cablePairs: 2, hasCrossBracing: false, nightMode: false } },
        grand_max: { label: 'Grand Suspension Tower', values: { colorway: 'golden_gate_red', accentColor: '', towerHeight: 7.2, cablePairs: 4, hasCrossBracing: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Crossing', values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', towerHeight: 6.2, cablePairs: 3, hasCrossBracing: true, nightMode: true } },
        alt_silhouette: { label: 'Open-Portal Steel Span', values: { colorway: 'civic_steel_blue', accentColor: '#FF9E2C', towerHeight: 5.2, cablePairs: 4, hasCrossBracing: false, nightMode: false } }
    },
    relatedAssets: ['modular_bridge_deck_span', 'modular_bridge_stone_arch', 'modular_bridge_approach_ramp', 'modular_tunnel_portal_6m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeLoftSurface, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_gate_red', 'civic_steel_blue', 'cyber_obsidian'], 'golden_gate_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 7.2, 5.8);
    const cablePairs = clampInt(options.cablePairs, 2, 4, 3);
    const hasCrossBracing = options.hasCrossBracing !== undefined ? Boolean(options.hasCrossBracing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, towerHeight, cablePairs, hasCrossBracing, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_gate_red: {
            road: '#2E333B', concrete: '#8D939E', steel: '#C84630',
            trim: '#3B424D', hardware: '#B8C4D0', stripe: '#F2C94C', glow: '#FF9E2C'
        },
        civic_steel_blue: {
            road: '#313740', concrete: '#969DA8', steel: '#3A668E',
            trim: '#2D3642', hardware: '#C2CDD8', stripe: '#F4F1E8', glow: '#FF9E2C'
        },
        cyber_obsidian: {
            road: '#1D222B', concrete: '#454D59', steel: '#2E3746',
            trim: '#1E2530', hardware: '#8A98AA', stripe: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_gate_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const portalClearY = Math.min(3.15, Math.max(2.45, towerHeight * 0.56));
    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.2,
        walkW: 0.72,
        deckH: 0.18,
        curbH: 0.16,
        walkTopY: 0.34,
        pylonBaseX: 3.14,
        pylonTopX: 2.66,
        pylonH: towerHeight,
        portalY: portalClearY,
        upperBeamY: towerHeight * 0.85,
        plinthH: 0.52,
        cablePairs,
        hasCrossBracing
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matRoad = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.89, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_tower_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.68, microTexture: true, microKind: 'metal'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.22, hdrMetalness: 0.52, microTexture: true, microKind: 'metal'
    });
    const matHardware = makeMat('mat_bridge_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStripe = makeMat('mat_road_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.64, metalness: 0.02
    });
    const matBeacon = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSign = makeCanvasDecal('mat_bridge_clearance_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(26, 26, w - 52, 42);
        ctx.fillStyle = '#181C22';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BRIDGE TOWER SPAN-01', w * 0.5, 48, w - 72);
        ctx.fillStyle = '#F4F6F9';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('CLEARANCE 4.5M', w * 0.5, h * 0.62, w - 64);
        ctx.fillStyle = '#A8B4C4';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('MAX LOAD 40T  •  STAY-CABLE PYLON', w * 0.5, h * 0.85, w - 64);
    }, { width: 512, height: 256, transparent: false, roughness: 0.44, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_gate_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.road);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.concrete);
        if (matByName.mat_tower_steel) matByName.mat_tower_steel.color.set(p.steel);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_hardware) matByName.mat_bridge_hardware.color.set(p.hardware);
        if (matByName.mat_road_stripe) matByName.mat_road_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.25);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.55);
        }
    });

    // 1. Modular 6m Roadway Deck, Sidewalks, Expansion Joints & Drains
    const roadDeck = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    const dashCount = 3;
    const dashLen = (L.snap / dashCount) * 0.52;
    const dashGeo = makeRoundedBox(0.14, 0.016, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.halfSnap + (i + 0.5) * (L.snap / dashCount);
        const dash = makeMesh(`bridge_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckH + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.14, 0.016, 0.14, 0.004, 1, 2.5));
    for (const [idx, ez] of [-L.halfSnap + 0.16, L.halfSnap - 0.16].entries()) {
        const ej = markNamedPart(makeMesh(`expansion_joint_${idx === 0 ? 'entry' : 'exit'}`, expJointGeo, matHardware));
        ej.position.set(0, L.deckH + 0.006, ez);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.48, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.72, 0.08, 0.010, 1, 2.5));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.08, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.06, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.roadW * 0.5 + L.walkW * 0.5);
        const sw = markNamedPart(makeMesh(
            `bridge_walkway_${tag}`,
            makeRoundedBox(L.walkW, L.walkTopY, L.snap, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matConcrete
        ));
        sw.position.set(swX, L.walkTopY * 0.5, 0);
        animGroup.add(sw);

        const edgeLine = makeMesh(
            `bridge_edge_line_${tag}`,
            makeRoundedBox(0.10, 0.015, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckH + 0.0075, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`bridge_drain_${tag}`, drainGeo, matHardware));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckH - 0.018, sgn * 1.65);
        animGroup.add(drain);

        for (const [ci, rz] of [-1.9, 0, 1.9].entries()) {
            const ce = makeMesh(`bridge_cateye_${tag}_${ci + 1}`, catEyeGeo, matBeacon, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.07), L.deckH + 0.012, rz);
            animGroup.add(ce);
        }

        const railX = sgn * (L.roadW * 0.5 + L.walkW - 0.09);
        for (const [pi, pz] of [-2.4, -0.8, 0.8, 2.4].entries()) {
            const post = makeMesh(`bridge_stanchion_${tag}_${pi + 1}`, postGeo, matTrim);
            post.position.set(railX, L.walkTopY + 0.34, pz);
            animGroup.add(post);
        }
        const topRail = markNamedPart(makeMesh(`bridge_parapet_top_${tag}`, topRailGeo, matHardware));
        topRail.position.set(railX, L.walkTopY + 0.68, 0);
        animGroup.add(topRail);

        const midRail = makeMesh(`bridge_parapet_mid_${tag}`, midRailGeo, matTrim);
        midRail.position.set(railX, L.walkTopY + 0.38, 0);
        animGroup.add(midRail);
    }
    drainGeo.dispose(); postGeo.dispose(); topRailGeo.dispose(); midRailGeo.dispose(); catEyeGeo.dispose();

    // 2. Twin Battered Steel Cable-Stay Pylons & Pier Plinths
    const chamferOct = [
        [-0.36, -0.50], [0.36, -0.50], [0.50, -0.36], [0.50, 0.36],
        [0.36, 0.50], [-0.36, 0.50], [-0.50, 0.36], [-0.50, -0.36]
    ];
    const evalLegX = (y) => {
        const t = Math.max(0, Math.min(1, (y - 0.36) / (L.pylonH - 0.36)));
        return L.pylonBaseX + (L.pylonTopX - L.pylonBaseX) * t;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92, L.plinthH, 1.18, 0.04, 2, smooth));
    const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.12, 1.10, 0.025, 2, smooth));
    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.24, 0.78, 0.02, 1, smooth));
    const recessLegGeo = makeRecessedPanel(0.32, 1.35, 0.10, 0.045, 0.055, 0.010, { upAxis: '+z' });
    const recessLegBackGeo = makeRecessedPanel(0.32, 1.35, 0.10, 0.045, 0.055, 0.010, { upAxis: '-z' });
    const capBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.18, 0.72, 0.024, 2, smooth));
    const capCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.20, 0.56, 0.022, 2, smooth));
    const beaconGeo = makeLatheProfile([
        [0, 0], [0.11, 0], [0.12, 0.06], [0.13, 0.14], [0.10, 0.24], [0.05, 0.29], [0, 0.30]
    ], lodSeg(12, 8));
    const bootGeo = makeLatheProfile([
        [0, 0], [0.065, 0], [0.062, 0.08], [0.046, 0.18], [0, 0.18]
    ], lodSeg(10, 6));
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.16, 0.22, 0.016, 1, 2.4));

    const rCable = 0.026;
    const cableSegs = lodSeg(7, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const plinth = markNamedPart(makeMesh(`tower_plinth_${tag}`, plinthGeo, matConcrete));
        plinth.position.set(sgn * L.pylonBaseX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthCap = makeMesh(`tower_plinth_cap_${tag}`, plinthCapGeo, matTrim);
        plinthCap.position.set(sgn * L.pylonBaseX, L.plinthH + 0.04, 0);
        animGroup.add(plinthCap);

        const outrigger = makeMesh(`deck_outrigger_${tag}`, outriggerGeo, matTrim);
        outrigger.position.set(sgn * (L.roadW * 0.5 + L.walkW + 0.14), L.walkTopY * 0.52, 0);
        animGroup.add(outrigger);

        const legPath = [
            [sgn * L.pylonBaseX, 0.36, 0],
            [sgn * evalLegX(L.portalY), L.portalY, 0],
            [sgn * L.pylonTopX, L.pylonH, 0]
        ];
        const legGeo = bakeConvexEdgeHighlight(makeLoftSurface(legPath, [
            { t: 0.0, profile: chamferOct, scaleX: 0.62, scaleY: 0.84 },
            { t: 0.55, profile: chamferOct, scaleX: 0.52, scaleY: 0.72 },
            { t: 1.0, profile: chamferOct, scaleX: 0.42, scaleY: 0.58 }
        ], { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }));
        const leg = markNamedPart(makeMesh(`tower_leg_${tag}`, legGeo, matSteel));
        animGroup.add(leg);

        const midLegY = 1.48;
        const midLegX = sgn * evalLegX(midLegY);
        const panelF = makeMesh(`tower_leg_panel_f_${tag}`, recessLegGeo, matTrim);
        panelF.position.set(midLegX, midLegY, 0.37);
        animGroup.add(panelF);

        const panelB = makeMesh(`tower_leg_panel_b_${tag}`, recessLegBackGeo, matTrim);
        panelB.position.set(midLegX, midLegY, -0.37);
        animGroup.add(panelB);

        const capBase = makeMesh(`tower_cap_base_${tag}`, capBaseGeo, matTrim);
        capBase.position.set(sgn * L.pylonTopX, L.pylonH + 0.06, 0);
        animGroup.add(capBase);

        const capCrown = markNamedPart(makeMesh(`tower_cap_crown_${tag}`, capCrownGeo, matSteel));
        capCrown.position.set(sgn * L.pylonTopX, L.pylonH + 0.22, 0);
        animGroup.add(capCrown);

        const beacon = markNamedPart(makeMesh(`beacon_core_${tag}`, beaconGeo, matBeacon, false));
        beacon.position.set(sgn * L.pylonTopX, L.pylonH + 0.30, 0);
        animGroup.add(beacon);

        // Stay-cable fan array (fore +Z and aft -Z)
        const yBotCable = Math.max(L.portalY + 0.42, L.pylonH * 0.60);
        const yTopCable = L.pylonH - 0.30;
        const deckAnchorX = sgn * (L.roadW * 0.5 + L.walkW - 0.12);

        for (const dirZ of [-1, 1]) {
            const zTag = dirZ > 0 ? 'f' : 'b';
            for (let i = 0; i < L.cablePairs; i++) {
                const u = L.cablePairs > 1 ? i / (L.cablePairs - 1) : 0.5;
                const ay = yBotCable + u * (yTopCable - yBotCable);
                const ax = sgn * evalLegX(ay);
                const az = dirZ * 0.28;
                const dz = dirZ * (0.95 + u * 1.82);

                const saddle = makeMesh(`cable_saddle_${tag}_${zTag}_${i + 1}`, saddleGeo, matTrim);
                saddle.position.set(ax, ay, az);
                animGroup.add(saddle);

                const boot = makeMesh(`cable_boot_${tag}_${zTag}_${i + 1}`, bootGeo, matTrim);
                boot.position.set(deckAnchorX, L.walkTopY - 0.02, dz);
                animGroup.add(boot);

                const cable = makeStrutBetween(
                    `stay_cable_${tag}_${zTag}_${i + 1}`,
                    [ax, ay, az],
                    [deckAnchorX, L.walkTopY + 0.08, dz],
                    [rCable, rCable],
                    matHardware,
                    { embed: 0.04, radialSeg: cableSegs }
                );
                animGroup.add(cable);
            }
        }
    }
    plinthGeo.dispose(); plinthCapGeo.dispose(); outriggerGeo.dispose();
    recessLegGeo.dispose(); recessLegBackGeo.dispose();
    capBaseGeo.dispose(); capCrownGeo.dispose();
    beaconGeo.dispose(); bootGeo.dispose(); saddleGeo.dispose();

    // 3. Portal Crossbeam, Upper Crown Beam, Haunch Gussets & Clearance Plaques
    const portalSpan = evalLegX(L.portalY) * 2.0 + 0.16;
    const portalBeam = markNamedPart(makeMesh(
        'tower_portal_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(portalSpan, 0.44, 0.58, 0.03, 2, smooth)),
        matSteel
    ));
    portalBeam.position.set(0, L.portalY, 0);
    animGroup.add(portalBeam);

    const portalTrim = makeMesh(
        'tower_portal_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(portalSpan - 0.36, 0.10, 0.64, 0.015, 1, 2.4)),
        matTrim
    );
    portalTrim.position.set(0, L.portalY - 0.22, 0);
    animGroup.add(portalTrim);

    const upperSpan = evalLegX(L.upperBeamY) * 2.0 + 0.14;
    const upperBeam = markNamedPart(makeMesh(
        'tower_crown_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(upperSpan, 0.36, 0.50, 0.026, 2, smooth)),
        matSteel
    ));
    upperBeam.position.set(0, L.upperBeamY, 0);
    animGroup.add(upperBeam);

    // Structural haunch gussets supporting portal beam
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * (evalLegX(L.portalY - 0.58) - 0.10);
        const bx = sgn * (evalLegX(L.portalY) - 0.72);
        const gusset = makeStrutBetween(
            `portal_haunch_${tag}`,
            [gx, L.portalY - 0.58, 0],
            [bx, L.portalY - 0.14, 0],
            [0.10, 0.10],
            matTrim,
            { embed: 0.06, radialSeg: 8 }
        );
        animGroup.add(gusset);
    }

    // Clearance sign plaques mounted on both +Z and -Z portal faces
    mountSurfaceDecal('bridge_clearance_sign_f', portalBeam, matSign, [1.56, 0.34], {
        face: '+z', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('bridge_clearance_sign_b', portalBeam, matSign, [1.56, 0.34], {
        face: '-z', surfaceOffset: 0.0045
    });

    // 4. Optional X-Bracing Truss & Inspection Catwalk (hasCrossBracing structure knob)
    if (L.hasCrossBracing) {
        const xBot = evalLegX(L.portalY + 0.18) - 0.16;
        const xTop = evalLegX(L.upperBeamY - 0.16) - 0.14;
        const yB0 = L.portalY + 0.16;
        const yB1 = L.upperBeamY - 0.14;

        const braceA = markNamedPart(makeStrutBetween(
            'tower_xbrace_a',
            [-xBot, yB0, 0.04],
            [xTop, yB1, 0.04],
            [0.085, 0.085],
            matTrim,
            { embed: 0.06, radialSeg: 8 }
        ));
        const braceB = markNamedPart(makeStrutBetween(
            'tower_xbrace_b',
            [xBot, yB0, -0.04],
            [-xTop, yB1, -0.04],
            [0.085, 0.085],
            matTrim,
            { embed: 0.06, radialSeg: 8 }
        ));
        animGroup.add(braceA, braceB);

        const hubY = (yB0 + yB1) * 0.5;
        const braceHub = markNamedPart(makeMesh(
            'tower_brace_hub',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.46, 0.30, 0.04, 2, smooth)),
            matSteel
        ));
        braceHub.position.set(0, hubY, 0);
        animGroup.add(braceHub);

        const hubLight = makeMesh(
            'tower_hub_beacon',
            makeRoundedBox(0.18, 0.18, 0.34, 0.02, 1, 2.5),
            matBeacon,
            false
        );
        hubLight.position.set(0, hubY, 0);
        animGroup.add(hubLight);

        const catwalkW = portalSpan - 0.90;
        const catwalk = markNamedPart(makeMesh(
            'portal_catwalk_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(catwalkW, 0.08, 0.44, 0.012, 1, 2.5)),
            matHardware
        ));
        catwalk.position.set(0, L.portalY + 0.25, 0);
        animGroup.add(catwalk);

        const cwRailGeo = makeRoundedBox(catwalkW, 0.04, 0.04, 0.006, 1, 2.4);
        for (const [ri, rz] of [-0.19, 0.19].entries()) {
            const cwRail = makeMesh(`portal_catwalk_rail_${ri + 1}`, cwRailGeo, matTrim);
            cwRail.position.set(0, L.portalY + 0.56, rz);
            animGroup.add(cwRail);
        }
        cwRailGeo.dispose();
    }

    // 5. Asymmetric Engineering Details: Right Maintenance Ladder & Left Control Cabinet
    const ladX = -(L.pylonBaseX + 0.34);
    const ladTopX = -(evalLegX(L.portalY) + 0.30);
    for (const [li, lz] of [-0.15, 0.15].entries()) {
        const rail = makeStrutBetween(
            `tower_ladder_rail_${li + 1}`,
            [ladX, 0.50, lz],
            [ladTopX, L.portalY + 0.10, lz],
            [0.022, 0.022],
            matHardware,
            { embed: 0.04, radialSeg: 6 }
        );
        animGroup.add(rail);
    }
    const rungCount = Math.max(5, Math.floor((L.portalY - 0.6) / 0.34));
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.5) / rungCount;
        const ry = 0.56 + u * (L.portalY - 0.56);
        const rx = ladX + u * (ladTopX - ladX);
        const rung = makeStrutBetween(
            `tower_ladder_rung_${r + 1}`,
            [rx, ry, -0.15],
            [rx, ry, 0.15],
            [0.016, 0.016],
            matHardware,
            { embed: 0.01, radialSeg: 6 }
        );
        animGroup.add(rung);
    }

    const ctrlBox = markNamedPart(makeMesh(
        'bridge_control_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.56, 0.38, 0.02, 1, 2.5)),
        matTrim
    ));
    ctrlBox.position.set(L.pylonBaseX + 0.34, L.plinthH + 0.24, 0.16);
    animGroup.add(ctrlBox);

    const ctrlLed = makeMesh('bridge_control_led', makeRoundedBox(0.05, 0.05, 0.05, 0.01, 1, 2.4), matBeacon, false);
    ctrlLed.position.set(L.pylonBaseX + 0.49, L.plinthH + 0.40, 0.22);
    animGroup.add(ctrlLed);

    // 6. Standard Modular Road Ports & Open-Portal Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.walkTopY * 0.5, 0],
        halfExtents: [L.roadW * 0.5 + L.walkW, L.walkTopY * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_tower_l', type: 'box', parentNode: animGroup,
        center: [L.pylonBaseX - 0.18, L.pylonH * 0.5, 0],
        halfExtents: [0.46, L.pylonH * 0.5, 0.56],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_r', type: 'box', parentNode: animGroup,
        center: [-(L.pylonBaseX - 0.18), L.pylonH * 0.5, 0],
        halfExtents: [0.46, L.pylonH * 0.5, 0.56],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_portal_beam', type: 'box', parentNode: animGroup,
        center: [0, L.portalY, 0],
        halfExtents: [L.pylonBaseX - 0.20, 0.28, 0.34],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}