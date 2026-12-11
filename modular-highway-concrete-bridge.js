// Asset: modular_highway_concrete_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6m modular elevated concrete highway viaduct span with twin pier bents, precast box girders, optional under-arch ribs, Jersey barriers, and cantilever lamp mast.
// Interfaces: static_diorama | entry_port (-Z) / exit_port (+Z) | 5 architecture colliders (open underpass clearance)

export const meta = {
    id: 'modular_highway_concrete_bridge',
    name: 'Modular Highway Concrete Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'highway', 'concrete', 'overpass', 'viaduct', 'modular', 'road'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_concrete', options: ['civic_concrete', 'weathered_viaduct', 'coastal_expressway'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pierHeight: { type: 'number', group: 'proportion', default: 1.60, min: 1.00, max: 2.40, step: 0.20 },
        dashCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSteelRailings: { type: 'boolean', group: 'structure', default: true },
        hasUnderArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Civic Highway Viaduct',
            values: { colorway: 'civic_concrete', accentColor: '', pierHeight: 1.60, dashCount: 3, hasSteelRailings: true, hasUnderArch: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Overpass Deck',
            values: { colorway: 'civic_concrete', accentColor: '', pierHeight: 1.00, dashCount: 2, hasSteelRailings: false, hasUnderArch: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Viaduct Span',
            values: { colorway: 'coastal_expressway', accentColor: '', pierHeight: 2.40, dashCount: 4, hasSteelRailings: true, hasUnderArch: true, nightMode: false }
        },
        night_or_state: {
            label: 'Nighttime Expressway',
            values: { colorway: 'weathered_viaduct', accentColor: '#FF9E2C', pierHeight: 1.80, dashCount: 3, hasSteelRailings: true, hasUnderArch: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Girder Causeway',
            values: { colorway: 'weathered_viaduct', accentColor: '#00E5FF', pierHeight: 1.40, dashCount: 3, hasSteelRailings: true, hasUnderArch: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_highway_ramp',
        'modular_highway_tunnel_portal',
        'highway_overhead_gantry',
        'cable_stayed_bridge_pylon'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_concrete', 'weathered_viaduct', 'coastal_expressway'], 'civic_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pierHeight = clamp(options.pierHeight, 1.00, 2.40, 1.60);
    const dashCount = clampInt(options.dashCount, 2, 4, 3);
    const hasSteelRailings = options.hasSteelRailings !== undefined ? Boolean(options.hasSteelRailings) : true;
    const hasUnderArch = options.hasUnderArch !== undefined ? Boolean(options.hasUnderArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pierHeight, dashCount, hasSteelRailings, hasUnderArch, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_concrete: {
            asphalt: '#2E333B', concrete: '#9DA5B0', concreteDark: '#6C7480',
            stripe: '#F2C94C', steel: '#B8C4D0', darkIron: '#3A414A', glow: '#FF9E2C'
        },
        weathered_viaduct: {
            asphalt: '#272C33', concrete: '#8B8E88', concreteDark: '#5B6063',
            stripe: '#E8DFCA', steel: '#94A0AD', darkIron: '#343A40', glow: '#FF9E2C'
        },
        coastal_expressway: {
            asphalt: '#323A44', concrete: '#B8C0C8', concreteDark: '#788492',
            stripe: '#F5F7FA', steel: '#C4D0DC', darkIron: '#3C4654', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        roadW: 4.40,
        deckW: 5.56,
        deckThick: 0.24,
        asphaltThick: 0.08,
        pierH: pierHeight,
        pierZ: 1.95,
        pierX: 1.55,
        deckBotY: pierHeight + 0.06,
        slabTopY: pierHeight + 0.30,
        deckTopY: pierHeight + 0.38,
        barrierBaseW: 0.54,
        barrierBaseH: 0.24,
        barrierWallW: 0.34,
        barrierWallH: 0.48,
        barrierCapW: 0.40,
        barrierCapH: 0.08,
        barrierCenterX: 2.46,
        dashCount,
        hasSteelRailings,
        hasUnderArch
    });

    const matAsphalt = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_bridge_concrete', 'primary_surface', {
        color: pal.concrete, roughness: 0.82, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_bridge_concrete_trim', 'secondary_trim', {
        color: pal.concreteDark, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_bridge_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matSteel = makeMat('mat_bridge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_bridge_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBeacon = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matLaneStencil = makeCanvasDecal('mat_bridge_lane_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(242, 245, 248, 0.92)';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.08);
        ctx.lineTo(w * 0.78, h * 0.36);
        ctx.lineTo(w * 0.61, h * 0.36);
        ctx.lineTo(w * 0.61, h * 0.56);
        ctx.lineTo(w * 0.39, h * 0.56);
        ctx.lineTo(w * 0.39, h * 0.36);
        ctx.lineTo(w * 0.22, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('80', w * 0.50, h * 0.78, w * 0.78);
    }, { size: 512, roughness: 0.72, metalness: 0.02, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.asphalt);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.concrete);
        if (matByName.mat_bridge_concrete_trim) matByName.mat_bridge_concrete_trim.color.set(p.concreteDark);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_dark_iron) matByName.mat_bridge_dark_iron.color.set(p.darkIron);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.22);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.45);
        }
    });

    // 1. Twin Concrete Pier Bents (z = ±1.95m, open underpass below deck)
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(4.56, 0.22, 0.96, 0.03, 1, 2.5));
    const colH = Math.max(0.50, L.pierH - 0.14);
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, colH, 0.68, 0.04, 1, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(4.88, 0.26, 0.84, 0.03, { segments: 1, smoothness: 2.5, taper: 1.05 }));
    const padGeo = makeRoundedBox(0.46, 0.08, 0.46, 0.012, 1, 2.6);

    for (const [zi, pz] of [-L.pierZ, L.pierZ].entries()) {
        const zTag = zi === 0 ? 'rear' : 'front';
        const plinth = markNamedPart(makeMesh(`bridge_pier_plinth_${zTag}`, plinthGeo, matConcreteDark));
        plinth.position.set(0, 0.11, pz);
        animGroup.add(plinth);

        const cap = markNamedPart(makeMesh(`bridge_pier_cap_${zTag}`, capGeo, matConcrete));
        cap.position.set(0, L.pierH - 0.10, pz);
        animGroup.add(cap);

        for (const sgn of [-1, 1]) {
            const xTag = sgn > 0 ? 'l' : 'r';
            const col = markNamedPart(makeMesh(`bridge_pier_col_${zTag}_${xTag}`, colGeo, matConcrete));
            col.position.set(sgn * L.pierX, 0.16 + colH * 0.5, pz);
            animGroup.add(col);

            const pad = makeMesh(`bridge_bearing_pad_${zTag}_${xTag}`, padGeo, matDarkIron);
            pad.position.set(sgn * L.pierX, L.pierH + 0.03, pz);
            animGroup.add(pad);
        }

        if (L.hasUnderArch) {
            const bBotY = 0.26;
            const bTopY = L.pierH - 0.20;
            makeStrutBetween(`bridge_pier_xbrace_a_${zTag}`, [-L.pierX, bBotY, pz], [L.pierX, bTopY, pz], 0.045, matSteel, { embed: 0.05, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`bridge_pier_xbrace_b_${zTag}`, [L.pierX, bBotY, pz], [-L.pierX, bTopY, pz], 0.045, matSteel, { embed: 0.05, radialSeg: 8, parent: animGroup });
        }
    }
    plinthGeo.dispose(); colGeo.dispose(); capGeo.dispose(); padGeo.dispose();

    // 2. Precast Longitudinal Box Girders & Optional Under-Arch Ribs
    const girderGeo = makeRoundedBox(0.62, 0.30, L.snap, 0.025, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const spineGeo = makeRoundedBox(0.46, 0.24, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const girder = markNamedPart(makeMesh(`bridge_box_girder_${tag}`, girderGeo, matConcreteDark));
        girder.position.set(sgn * L.pierX, L.pierH + 0.12, 0);
        animGroup.add(girder);
    }
    const spineGirder = makeMesh('bridge_center_girder', spineGeo, matConcreteDark);
    spineGirder.position.set(0, L.pierH + 0.14, 0);
    animGroup.add(spineGirder);
    girderGeo.dispose(); spineGeo.dispose();

    if (L.hasUnderArch) {
        const spanHalf = L.pierZ;
        const archBotY = Math.max(0.28, L.pierH * 0.28);
        const archCrownY = L.pierH + 0.04;
        const archThick = 0.20;
        const pts = [];
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
            const u = -spanHalf + (2 * spanHalf * i) / steps;
            const norm = u / spanHalf;
            const yOuter = archCrownY - (archCrownY - archBotY) * (norm * norm);
            pts.push([u, yOuter]);
        }
        for (let i = steps; i >= 0; i--) {
            const u = -spanHalf + (2 * spanHalf * i) / steps;
            const norm = u / spanHalf;
            const yInner = archCrownY - archThick - (archCrownY - archBotY - archThick * 0.35) * (norm * norm);
            pts.push([u, Math.max(0.18, yInner)]);
        }
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.42, 0.02, { axis: 'x', bevelSegments: 1, cornerRadius: 0.015 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const arch = markNamedPart(makeMesh(`bridge_under_arch_${tag}`, archGeo, matConcrete));
            arch.position.set(sgn * L.pierX, 0, 0);
            animGroup.add(arch);
        }
        archGeo.dispose();

        makeStrutBetween('bridge_arch_crown_tie', [-L.pierX, archCrownY - 0.12, 0], [L.pierX, archCrownY - 0.12, 0], 0.055, matSteel, { embed: 0.06, radialSeg: 8, parent: animGroup });
    }

    // 3. Cantilevered Concrete Bridge Deck Slab & Asphalt Wearing Course
    const deckSlab = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.deckW, L.deckThick, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    deckSlab.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    animGroup.add(deckSlab);

    const asphaltDeck = markNamedPart(makeMesh(
        'bridge_asphalt_deck',
        makeRoundedBox(L.roadW, L.asphaltThick + 0.01, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matAsphalt
    ));
    asphaltDeck.position.set(0, L.slabTopY + L.asphaltThick * 0.5 - 0.005, 0);
    animGroup.add(asphaltDeck);

    // 4. Deck Surface Markings, Expansion Joints, Recessed Drains & Stencil Decal
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.018, 0.14, 0.004, 1, 2.6));
    for (const [zi, ez] of [-2.90, 2.90].entries()) {
        const expJoint = markNamedPart(makeMesh(`bridge_expansion_joint_${zi === 0 ? 'rear' : 'front'}`, expJointGeo, matSteel));
        expJoint.position.set(0, L.deckTopY + 0.004, ez);
        animGroup.add(expJoint);
    }
    expJointGeo.dispose();

    const usableDashSpan = L.snap - 0.56;
    const dashLen = (usableDashSpan / L.dashCount) * 0.54;
    const dashGeo = makeRoundedBox(0.14, 0.016, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < L.dashCount; i++) {
        const dz = -usableDashSpan * 0.5 + (i + 0.5) * (usableDashSpan / L.dashCount);
        const dash = makeMesh(`bridge_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckTopY + 0.006, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    mountSurfaceDecal('bridge_lane_speed_stencil', asphaltDeck, matLaneStencil, [1.28, 1.85], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-1.05, 0.10], parent: animGroup
    });

    const drainGeo = makeRecessedPanel(0.32, 0.06, 0.46, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.022, 0.08, 0.005, 1, 2.6);
    const reflGeo = makeRoundedBox(0.024, 0.09, 0.24, 0.005, 1, 2.6);
    const fasciaBoltGeo = makeRoundedBox(0.05, 0.14, 0.22, 0.008, 1, 2.5);

    const bBaseGeo = makeRoundedBox(L.barrierBaseW, L.barrierBaseH, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const bWallGeo = makeRoundedBox(L.barrierWallW, L.barrierWallH, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const bCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrierCapW, L.barrierCapH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const edgeLineGeo = makeRoundedBox(0.10, 0.015, L.snap - 0.40, 0.003, 1, 2.6);

    const barrierTopY = L.slabTopY + L.barrierBaseH + L.barrierWallH + L.barrierCapH;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.48, 0.07, 0.009, 1, 2.6));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.06, L.snap, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const edgeLine = makeMesh(`bridge_edge_line_${tag}`, edgeLineGeo, matStripe);
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckTopY + 0.0055, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`bridge_scupper_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckTopY - 0.022, sgn * 1.35);
        animGroup.add(drain);

        // 3-Tier Stepped Concrete Jersey Barrier (flush Z seams, distinct widths = zero Z-fighting)
        const bBase = markNamedPart(makeMesh(`bridge_barrier_base_${tag}`, bBaseGeo, matConcreteDark));
        bBase.position.set(sgn * L.barrierCenterX, L.slabTopY + L.barrierBaseH * 0.5, 0);
        animGroup.add(bBase);

        const bWall = markNamedPart(makeMesh(`bridge_barrier_wall_${tag}`, bWallGeo, matConcrete));
        bWall.position.set(sgn * (L.barrierCenterX + sgn * 0.06), L.slabTopY + L.barrierBaseH + L.barrierWallH * 0.5 - 0.01, 0);
        animGroup.add(bWall);

        const bCap = markNamedPart(makeMesh(`bridge_barrier_cap_${tag}`, bCapGeo, matConcreteDark));
        bCap.position.set(sgn * (L.barrierCenterX + sgn * 0.06), barrierTopY - L.barrierCapH * 0.5 - 0.01, 0);
        animGroup.add(bCap);

        for (const [ri, rz] of [-1.85, 0, 1.85].entries()) {
            const ce = makeMesh(`bridge_cateye_${tag}_${ri + 1}`, catEyeGeo, matBeacon, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.06), L.deckTopY + 0.009, rz);
            animGroup.add(ce);

            const refl = makeMesh(`bridge_barrier_reflector_${tag}_${ri + 1}`, reflGeo, matBeacon, false);
            refl.position.set(sgn * (L.barrierCenterX - L.barrierWallW * 0.5 + 0.06 - 0.008), L.slabTopY + L.barrierBaseH + 0.28, rz);
            animGroup.add(refl);

            const bolt = makeMesh(`bridge_fascia_anchor_${tag}_${ri + 1}`, fasciaBoltGeo, matDarkIron);
            bolt.position.set(sgn * (L.deckW * 0.5 + 0.01), L.deckBotY + L.deckThick * 0.5, rz);
            animGroup.add(bolt);
        }

        if (L.hasSteelRailings) {
            const rx = sgn * (L.barrierCenterX + sgn * 0.06);
            for (const [pi, pz] of [-2.10, -0.70, 0.70, 2.10].entries()) {
                const post = makeMesh(`bridge_rail_post_${tag}_${pi + 1}`, postGeo, matSteel);
                post.position.set(rx, barrierTopY + 0.20, pz);
                animGroup.add(post);
            }
            const railLow = makeMesh(`bridge_rail_lower_${tag}`, railGeo, matSteel);
            railLow.position.set(rx - sgn * 0.035, barrierTopY + 0.22, 0);
            animGroup.add(railLow);

            const railHigh = markNamedPart(makeMesh(`bridge_rail_upper_${tag}`, railGeo, matSteel));
            railHigh.position.set(rx - sgn * 0.035, barrierTopY + 0.40, 0);
            animGroup.add(railHigh);
        }
    }
    drainGeo.dispose(); catEyeGeo.dispose(); reflGeo.dispose(); fasciaBoltGeo.dispose();
    bBaseGeo.dispose(); bWallGeo.dispose(); bCapGeo.dispose(); edgeLineGeo.dispose();
    postGeo.dispose(); railGeo.dispose();

    // 5. Asymmetric Highway Cantilever Streetlamp Mast (when steel railings active)
    if (L.hasSteelRailings) {
        const lampX = L.barrierCenterX + 0.08;
        const lampBaseY = barrierTopY - 0.04;
        const mastH = 1.95;

        const mastBase = makeMesh('bridge_lamp_base', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.14, 0.24, 0.015, 1, 2.5)), matDarkIron);
        mastBase.position.set(lampX, lampBaseY + 0.07, 0);
        animGroup.add(mastBase);

        makeStrutBetween('bridge_lamp_mast', [lampX, lampBaseY + 0.06, 0], [lampX, lampBaseY + mastH, 0], [0.065, 0.045], matSteel, { embed: 0.04, radialSeg: 8, parent: animGroup });
        makeStrutBetween('bridge_lamp_arm', [lampX, lampBaseY + mastH - 0.08, 0], [lampX - 1.05, lampBaseY + mastH + 0.18, 0], [0.042, 0.032], matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });

        const lampHead = markNamedPart(makeMesh('bridge_lamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.11, 0.24, 0.02, 1, 2.5)), matDarkIron));
        lampHead.position.set(lampX - 1.12, lampBaseY + mastH + 0.17, 0);
        animGroup.add(lampHead);

        const lampLens = makeMesh('bridge_lamp_lens', makeRoundedBox(0.36, 0.04, 0.16, 0.008, 1, 2.6), matBeacon, false);
        lampLens.position.set(lampX - 1.12, lampBaseY + mastH + 0.11, 0);
        animGroup.add(lampLens);
    }

    // 6. Standard Modular Road Ports & Open-Underpass Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckBotY + 0.16, 0], halfExtents: [L.deckW * 0.5, 0.16, L.snap * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_bridge_barrier_l', type: 'box', parentNode: animGroup,
        center: [L.barrierCenterX, L.slabTopY + 0.42, 0], halfExtents: [0.27, 0.42, L.snap * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_bridge_barrier_r', type: 'box', parentNode: animGroup,
        center: [-L.barrierCenterX, L.slabTopY + 0.42, 0], halfExtents: [0.27, 0.42, L.snap * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_bridge_pier_rear', type: 'box', parentNode: animGroup,
        center: [0, L.pierH * 0.5, -L.pierZ], halfExtents: [2.35, L.pierH * 0.5, 0.48], layer: 'architecture'
    });
    addCollider({
        name: 'col_bridge_pier_front', type: 'box', parentNode: animGroup,
        center: [0, L.pierH * 0.5, L.pierZ], halfExtents: [2.35, L.pierH * 0.5, 0.48], layer: 'architecture'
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