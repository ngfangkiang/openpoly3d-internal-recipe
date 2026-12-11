// Asset: modular_bridge_cable_pylon | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// 6.0m grid-locked modular cable-stayed bridge pylon with tapered twin towers, fan stay-cables,
// expansion joints, recessed drains, optional crown gantry arch, and drive-through colliders.

export const meta = {
    id: 'modular_bridge_cable_pylon',
    name: 'Modular Bridge Cable Pylon',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_pylon_span', 'tiling_surface'],
    sceneTags: ['bridge', 'pylon', 'cable_stayed', 'suspension', 'road', 'modular', 'civil_engineering'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_gate_steel', options: ['golden_gate_steel', 'civic_concrete', 'harbor_slate', 'cyber_viaduct'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.0, max: 6.4, step: 0.4 },
        cablePairs: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasGantryArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Steel Pylon', values: { colorway: 'golden_gate_steel', accentColor: '', pylonHeight: 5.2, cablePairs: 3, hasGantryArch: true, nightMode: false } },
        compact_min: { label: 'Low Concrete Span', values: { colorway: 'civic_concrete', accentColor: '', pylonHeight: 4.0, cablePairs: 2, hasGantryArch: false, nightMode: false } },
        grand_max: { label: 'Grand Harbor Tower', values: { colorway: 'harbor_slate', accentColor: '', pylonHeight: 6.4, cablePairs: 4, hasGantryArch: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Viaduct', values: { colorway: 'cyber_viaduct', accentColor: '#00E5FF', pylonHeight: 5.6, cablePairs: 3, hasGantryArch: true, nightMode: true } },
        alt_silhouette: { label: 'Open Twin-Mast Span', values: { colorway: 'golden_gate_steel', accentColor: '#FF9E2C', pylonHeight: 4.8, cablePairs: 4, hasGantryArch: false, nightMode: false } }
    },
    relatedAssets: ['modular_bridge_deck_span', 'modular_bridge_approach_ramp', 'modular_tunnel_portal_arch', 'modular_steel_truss_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_gate_steel', 'civic_concrete', 'harbor_slate', 'cyber_viaduct'], 'golden_gate_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonHeight = clamp(options.pylonHeight, 4.0, 6.4, 5.2);
    const cablePairs = clampInt(options.cablePairs, 2, 4, 3);
    const hasGantryArch = options.hasGantryArch !== undefined ? Boolean(options.hasGantryArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pylonHeight, cablePairs, hasGantryArch, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_gate_steel: { pylon: '#C44536', concrete: '#8E949E', asphalt: '#2E333B', steel: '#B8C4D0', trim: '#3D444E', stripe: '#F2C94C', glow: '#FF9E2C', signBg: '#1F3A52' },
        civic_concrete: { pylon: '#B6BDC6', concrete: '#828A96', asphalt: '#31363E', steel: '#A8B4C2', trim: '#4A525E', stripe: '#F5E8C7', glow: '#FF9E2C', signBg: '#274C3E' },
        harbor_slate: { pylon: '#43586E', concrete: '#78808C', asphalt: '#2B3038', steel: '#C2CDD8', trim: '#343B45', stripe: '#F2C94C', glow: '#FF6B4A', signBg: '#233447' },
        cyber_viaduct: { pylon: '#2B3342', concrete: '#464F5E', asphalt: '#1C2029', steel: '#8B9BB0', trim: '#1E2430', stripe: '#00E5FF', glow: '#00E5FF', signBg: '#121D2E' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_gate_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
    const weatherVal = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.18,
        sidewalkW: 0.90,
        girderH: 0.28,
        deckH: 0.16,
        curbH: 0.18,
        roadTopY: 0.44,
        curbTopY: 0.62,
        pylonX: 2.58,
        pylonH: pylonHeight,
        pylonTopY: 0.62 + pylonHeight,
        plinthH: 0.88,
        plinthW: 0.80,
        plinthD: 1.24,
        shaftW: 0.62,
        shaftD: 0.94,
        portalBeamY: 0.62 + Math.max(2.90, pylonHeight * 0.62),
        portalBeamH: 0.42,
        cablePairsCount: cablePairs,
        hasGantryArch: hasGantryArch ? 1 : 0
    });

    const matAsphalt = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weatherVal
    });
    const matConcrete = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.85, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: weatherVal
    });
    const matPylon = makeMat('mat_pylon_steel', 'primary_surface', {
        color: pal.pylon, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.64,
        microTexture: true, microKind: 'panel_lines', weathering: weatherVal
    });
    const matSteel = makeMat('mat_cable_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal', weathering: 'none'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.72,
        microTexture: true, microKind: 'metal', weathering: weatherVal
    });
    const matStripe = makeMat('mat_road_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matGlow = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_clearance_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F5F8';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(26, 26, w - 52, 34);
        ctx.fillStyle = '#14181F';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPAN 01  •  CABLE PYLON', w * 0.5, 43, w - 72);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('CLEARANCE 4.5M', w * 0.5, h * 0.58, w - 64);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('▲  KEEP IN LANE  ▲', w * 0.5, h * 0.83, w - 72);
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.06, polygonOffset: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
        nightEmissive: '#DCE8F5', nightEmissiveIntensity: 0.42
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_gate_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.asphalt);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.concrete);
        if (matByName.mat_pylon_steel) matByName.mat_pylon_steel.color.set(p.pylon);
        if (matByName.mat_cable_steel) matByName.mat_cable_steel.color.set(p.steel);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_road_stripe) matByName.mat_road_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.28);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.55);
        }
    });

    // ---- 1. Structural Sub-Deck Box Girder & Roadway Slab (Strict 6.000m Z-Lock) ----
    const boxGirder = markNamedPart(makeMesh(
        'bridge_box_girder',
        makeRoundedBox(L.roadW + L.sidewalkW * 2 - 0.16, L.girderH, L.snap, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matConcrete
    ));
    boxGirder.position.set(0, L.girderH * 0.5, 0);
    animGroup.add(boxGirder);

    const girderRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.girderH - 0.04, L.snap, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    for (const rx of [-1.45, 0, 1.45]) {
        const rib = makeMesh(`girder_rib_${rx}`, girderRibGeo, matTrim);
        rib.position.set(rx, L.girderH * 0.5 - 0.01, 0);
        animGroup.add(rib);
    }
    girderRibGeo.dispose();

    const roadDeck = markNamedPart(makeMesh(
        'bridge_asphalt_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.girderH + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // Steel Expansion Joints near modular tile ends (proud of asphalt, clear of dashes)
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.018, 0.16, 0.005, 1, 2.5));
    for (const ez of [-2.80, 2.80]) {
        const ej = markNamedPart(makeMesh(`expansion_joint_${ez > 0 ? 'fwd' : 'aft'}`, expJointGeo, matSteel));
        ej.position.set(0, L.roadTopY + 0.005, ez);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    // Raised Solid Road Markings (>= 0.014m, zero polygonOffset)
    const dashGeo = makeRoundedBox(0.14, 0.016, 0.96, 0.004, 1, 2.6);
    for (const dz of [-1.72, 0, 1.72]) {
        const dash = makeMesh(`road_center_dash_${dz}`, dashGeo, matStripe);
        dash.position.set(0, L.roadTopY + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const drainGeo = makeRecessedPanel(0.34, 0.048, 0.48, 0.038, 0.034, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.022, 0.08, 0.006, 1, 2.6);
    const guardPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.72, 0.08, 0.010, 1, 2.5));
    const guardRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.10, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const edgeFasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.24, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const rBolt = 0.026;
    const boltGeo = makeLatheProfile([[0, 0], [rBolt, 0], [rBolt, 0.032], [rBolt * 0.7, 0.042], [0, 0.042]], lodSeg(8, 6));

    // ---- 2. Sidewalks, Curbs, Drains, Parapet Barriers & Twin Pylon Towers ----
    const shaftBaseY = L.plinthH - 0.04;
    const shaftH = L.pylonTopY - shaftBaseY - 0.46;
    const saddleY = L.pylonTopY - 0.48;
    const rCable = 0.032;
    const rDamper = 0.064;
    const rBeacon = 0.11;
    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [rBeacon * 1.15, 0], [rBeacon * 1.15, 0.06],
        [rBeacon, 0.08], [rBeacon * 0.92, 0.18], [rBeacon * 0.55, 0.25], [0, 0.27]
    ], lodSeg(12, 8));
    const anchorGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.26, 0.28, 0.018, 1, smoothVal));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.roadW * 0.5 + 0.008 + L.sidewalkW * 0.5);
        const swH = L.deckH + L.curbH;

        const sw = markNamedPart(makeMesh(
            `bridge_sidewalk_${tag}`,
            makeRoundedBox(L.sidewalkW, swH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matConcrete
        ));
        sw.position.set(swX, L.girderH + swH * 0.5, 0);
        animGroup.add(sw);

        const fascia = makeMesh(`deck_edge_fascia_${tag}`, edgeFasciaGeo, matPylon);
        fascia.position.set(sgn * (L.roadW * 0.5 + L.sidewalkW + 0.03), L.girderH + 0.04, 0);
        animGroup.add(fascia);

        const edgeLine = makeMesh(
            `road_edge_line_${tag}`,
            makeRoundedBox(0.10, 0.015, L.snap - 0.52, 0.003, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.20), L.roadTopY + 0.0075, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${tag}`, drainGeo, matTrim));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.roadTopY - 0.018, sgn * 1.42);
        animGroup.add(drain);

        for (const rz of [-2.15, -0.75, 0.75, 2.15]) {
            const ce = makeMesh(`bridge_cateye_${tag}_${rz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.08), L.roadTopY + 0.011, rz);
            animGroup.add(ce);
        }

        // Outer steel parapet guardrail (clears pylon plinth cleanly)
        const railX = sgn * (L.roadW * 0.5 + L.sidewalkW - 0.08);
        for (const pz of [-2.55, -1.55, 1.55, 2.55]) {
            const post = makeMesh(`parapet_post_${tag}_${pz}`, guardPostGeo, matTrim);
            post.position.set(railX, L.curbTopY + 0.32, pz);
            animGroup.add(post);
        }
        const railTop = markNamedPart(makeMesh(`parapet_rail_top_${tag}`, guardRailGeo, matSteel));
        railTop.position.set(railX - sgn * 0.02, L.curbTopY + 0.62, 0);
        animGroup.add(railTop);

        const railMid = makeMesh(`parapet_rail_mid_${tag}`, guardRailGeo, matTrim);
        railMid.position.set(railX - sgn * 0.02, L.curbTopY + 0.34, 0);
        animGroup.add(railMid);

        // Heavy Grounded Pylon Pier Plinth (y = 0 .. L.plinthH)
        const plinth = markNamedPart(makeMesh(
            `pylon_plinth_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042, { segments: 2, smoothness: smoothVal, taper: 0.90 })),
            matConcrete
        ));
        plinth.position.set(sgn * L.pylonX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const baseCollar = makeMesh(
            `pylon_base_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.14, 0.18, L.shaftD + 0.14, 0.024, 1, smoothVal)),
            matTrim
        );
        baseCollar.position.set(sgn * L.pylonX, L.plinthH + 0.04, 0);
        animGroup.add(baseCollar);

        // 4 chunky anchor bolts per pylon plinth
        for (const bx of [-0.30, 0.30]) {
            for (const bz of [-0.46, 0.46]) {
                const bolt = makeMesh(`plinth_bolt_${tag}_${bx}_${bz}`, boltGeo, matSteel);
                bolt.position.set(sgn * L.pylonX + bx, L.plinthH + 0.11, bz);
                animGroup.add(bolt);
            }
        }

        // Tapered Main Pylon Tower Shaft
        const shaft = markNamedPart(makeMesh(
            `pylon_tower_shaft_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, shaftH, L.shaftD, 0.048, { segments: 2, smoothness: smoothVal, taper: 0.78 })),
            matPylon
        ));
        shaft.position.set(sgn * L.pylonX, shaftBaseY + shaftH * 0.5, 0);
        animGroup.add(shaft);

        // Architectural Recessed Flutes on outer & inner tower faces (proud of tapered shaft)
        const fluteY = shaftBaseY + shaftH * 0.38;
        const fluteH = Math.min(1.55, shaftH * 0.36);
        const outerFlute = makeMesh(
            `pylon_flute_outer_${tag}`,
            makeRecessedPanel(0.11, fluteH, 0.42, 0.055, 0.045, 0.008, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        outerFlute.position.set(sgn * (L.pylonX + L.shaftW * 0.45), fluteY, 0);
        animGroup.add(outerFlute);

        // Mid-tower structural tie-collar band
        const midCollar = makeMesh(
            `pylon_mid_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.94 + 0.10, 0.22, L.shaftD * 0.94 + 0.10, 0.022, 1, smoothVal)),
            matTrim
        );
        midCollar.position.set(sgn * L.pylonX, L.portalBeamY, 0);
        animGroup.add(midCollar);

        // Upper Cable Saddle Anchor Head + Crown Cap + Aviation Warning Beacon
        const saddleHead = markNamedPart(makeMesh(
            `pylon_cable_saddle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.86, 0.54, L.shaftD * 0.86, 0.036, 2, smoothVal)),
            matPylon
        ));
        saddleHead.position.set(sgn * L.pylonX, saddleY, 0);
        animGroup.add(saddleHead);

        const capCrown = makeMesh(
            `pylon_crown_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.94, 0.14, L.shaftD * 0.94, 0.022, 1, smoothVal)),
            matSteel
        );
        capCrown.position.set(sgn * L.pylonX, L.pylonTopY - 0.16, 0);
        animGroup.add(capCrown);

        const beaconBase = makeMesh(
            `pylon_beacon_base_${tag}`,
            makeRoundedBox(0.28, 0.10, 0.28, 0.016, 1, 2.5),
            matTrim
        );
        beaconBase.position.set(sgn * L.pylonX, L.pylonTopY - 0.05, 0);
        animGroup.add(beaconBase);

        const beaconLens = markNamedPart(makeMesh(`pylon_beacon_lens_${tag}`, beaconDomeGeo, matGlow, false));
        beaconLens.position.set(sgn * L.pylonX, L.pylonTopY - 0.01, 0);
        animGroup.add(beaconLens);

        // ---- 3. High-Tension Fan Stay-Cables + Hydraulic Damper Boots (Both +Z and -Z) ----
        const cableX = sgn * (L.pylonX - 0.06);
        for (const dirZ of [-1, 1]) {
            const dTag = dirZ > 0 ? 'fwd' : 'aft';
            for (let i = 0; i < L.cablePairsCount; i++) {
                const frac = L.cablePairsCount > 1 ? i / (L.cablePairsCount - 1) : 0.5;
                const topY = saddleY - 0.18 + frac * 0.34;
                const topZ = dirZ * (0.18 + frac * 0.14);
                const deckZ = dirZ * (1.02 + frac * 1.66);
                const deckY = L.curbTopY + 0.04;

                const gusset = makeMesh(`cable_gusset_${tag}_${dTag}_${i + 1}`, anchorGussetGeo, matTrim);
                gusset.position.set(cableX, deckY + 0.04, deckZ);
                animGroup.add(gusset);

                const pTop = [cableX, topY, topZ];
                const pBot = [cableX, deckY + 0.06, deckZ];
                const cableMesh = makeStrutBetween(`stay_cable_${tag}_${dTag}_${i + 1}`, pTop, pBot, [rCable * 0.92, rCable], matSteel, {
                    embed: 0.04, radialSeg: lodSeg(8, 6), parent: animGroup
                });
                if (i === L.cablePairsCount - 1 && dirZ === 1) markNamedPart(cableMesh);

                // Chunky hydraulic damper collar near the deck anchor
                const tDamp = 0.18;
                const pDampTop = [
                    pBot[0] + (pTop[0] - pBot[0]) * tDamp,
                    pBot[1] + (pTop[1] - pBot[1]) * tDamp,
                    pBot[2] + (pTop[2] - pBot[2]) * tDamp
                ];
                makeStrutBetween(`cable_damper_${tag}_${dTag}_${i + 1}`, pBot, pDampTop, [rDamper, rDamper * 0.78], matPylon, {
                    embed: 0.03, radialSeg: lodSeg(8, 6), parent: animGroup
                });
            }
        }
    }

    drainGeo.dispose();
    catEyeGeo.dispose();
    guardPostGeo.dispose();
    guardRailGeo.dispose();
    edgeFasciaGeo.dispose();
    boltGeo.dispose();
    beaconDomeGeo.dispose();
    anchorGussetGeo.dispose();

    // ---- 4. Overhead Portal Crossbeam, Clearance Sign & Optional Crown Arch ----
    const spanW = L.pylonX * 2 - L.shaftW * 0.60;
    const portalBeam = markNamedPart(makeMesh(
        'pylon_portal_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(spanW, L.portalBeamH, 0.56, 0.032, 2, smoothVal)),
        matPylon
    ));
    portalBeam.position.set(0, L.portalBeamY, 0);
    animGroup.add(portalBeam);

    // Underside diagonal knee braces connecting portal beam into both towers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `portal_knee_brace_${tag}`,
            [sgn * (L.pylonX - 0.18), L.portalBeamY - 0.84, 0],
            [sgn * (L.pylonX - 1.04), L.portalBeamY - 0.08, 0],
            [0.09, 0.08],
            matTrim,
            { embed: 0.06, radialSeg: lodSeg(8, 6), parent: animGroup }
        );
    }

    // Dual-faced Overhead Clearance Signboard (+Z and -Z readable in front_34 & back_34)
    const signBoard = markNamedPart(makeMesh(
        'portal_clearance_sign',
        bakeConvexEdgeHighlight(makeRoundedBox(2.28, 0.64, 0.12, 0.018, 1, 2.5)),
        matTrim
    ));
    signBoard.position.set(0, L.portalBeamY, 0);
    signBoard.position.z = 0;
    // Offset front and back sign housings cleanly proud of the 0.56m portal beam
    signBoard.position.set(0, L.portalBeamY, 0.34);
    animGroup.add(signBoard);
    mountSurfaceDecal('sign_decal_front', signBoard, matSignDecal, [2.12, 0.54], { face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto' });

    const signBoardBack = makeMesh(
        'portal_clearance_sign_back',
        bakeConvexEdgeHighlight(makeRoundedBox(2.28, 0.64, 0.12, 0.018, 1, 2.5)),
        matTrim
    );
    signBoardBack.position.set(0, L.portalBeamY, -0.34);
    animGroup.add(signBoardBack);
    mountSurfaceDecal('sign_decal_back', signBoardBack, matSignDecal, [2.12, 0.54], { face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto' });

    // Optional Upper Sculpted Crown Gantry Arch + Steel X-Bracing Truss
    if (hasGantryArch) {
        const archHalfW = L.pylonX - L.shaftW * 0.34;
        const archBaseY = saddleY - 0.08;
        const archRise = 0.52;
        const archPts = [
            [-archHalfW, 0],
            [-archHalfW, 0.24],
            [-archHalfW * 0.52, archRise + 0.18],
            [0, archRise + 0.30],
            [archHalfW * 0.52, archRise + 0.18],
            [archHalfW, 0.24],
            [archHalfW, 0],
            [archHalfW * 0.55, archRise - 0.04],
            [0, archRise + 0.06],
            [-archHalfW * 0.55, archRise - 0.04]
        ];
        const crownArch = markNamedPart(makeMesh(
            'pylon_crown_arch',
            bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.44, 0.028, { axis: 'z', cornerRadius: 0.04, bevelSegments: 2 })),
            matPylon
        ));
        crownArch.position.set(0, archBaseY, 0);
        animGroup.add(crownArch);

        // Center keystone emblem + subtle night accent light bar
        const keystone = makeMesh(
            'crown_arch_keystone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.42, 0.52, 0.028, 1, smoothVal)),
            matSteel
        );
        keystone.position.set(0, archBaseY + archRise + 0.18, 0);
        animGroup.add(keystone);

        const keystoneGlow = makeMesh('crown_keystone_beacon', makeRoundedBox(0.24, 0.10, 0.56, 0.012, 1, 2.5), matGlow, false);
        keystoneGlow.position.set(0, archBaseY + archRise + 0.18, 0);
        animGroup.add(keystoneGlow);

        // Steel X-truss diagonal struts between portal beam and upper arch
        const trussTopY = archBaseY + 0.16;
        const trussBotY = L.portalBeamY + L.portalBeamH * 0.42;
        if (trussTopY - trussBotY > 0.38) {
            const xInner = archHalfW * 0.48;
            const xOuter = archHalfW * 0.92;
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                makeStrutBetween(`crown_truss_a_${tag}`, [sgn * xOuter, trussBotY, 0], [sgn * xInner, trussTopY, 0], 0.048, matSteel, { embed: 0.05, radialSeg: lodSeg(8, 6), parent: animGroup });
                makeStrutBetween(`crown_truss_b_${tag}`, [sgn * xInner, trussBotY, 0], [sgn * xOuter, trussTopY, 0], 0.048, matSteel, { embed: 0.05, radialSeg: lodSeg(8, 6), parent: animGroup });
            }
            makeStrutBetween('crown_truss_center_a', [-xInner, trussBotY, 0], [xInner, trussTopY, 0], 0.045, matSteel, { embed: 0.05, radialSeg: lodSeg(8, 6), parent: animGroup });
            makeStrutBetween('crown_truss_center_b', [xInner, trussBotY, 0], [-xInner, trussTopY, 0], 0.045, matSteel, { embed: 0.05, radialSeg: lodSeg(8, 6), parent: animGroup });
        }
    }

    // ---- 5. Modular Road Ports & Drive-Through Analytical Colliders ----
    addSocket('entry_port', animGroup, [0, L.roadTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.roadTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.roadTopY * 0.5, 0],
        halfExtents: [L.roadW * 0.5 + L.sidewalkW, L.roadTopY * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_pylon_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.pylonX, L.pylonTopY * 0.5, 0],
            halfExtents: [L.plinthW * 0.52, L.pylonTopY * 0.5, L.plinthD * 0.52],
            layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_portal_beam',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.portalBeamY, 0],
        halfExtents: [spanW * 0.5, L.portalBeamH * 0.65, 0.36],
        layer: 'architecture'
    });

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