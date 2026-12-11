// Asset: suspension_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m Art-Deco suspension bridge span with twin stepped pylons, parabolic main cables, and open-portal physics.
// Supports tower height, suspender count, pedestrian railings, 3 civil palettes, and localized night beacons.

export const meta = {
    id: 'suspension_bridge',
    name: 'Suspension Bridge Span',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'suspension', 'cable', 'pylon', 'road', 'modular', 'civil_engineering'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'international_orange', options: ['international_orange', 'civic_steel', 'heritage_stone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.6, step: 0.2 },
        hangerPairs: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasPedestrianRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Harbor Orange Span', values: { colorway: 'international_orange', accentColor: '', towerHeight: 4.6, hangerPairs: 5, hasPedestrianRail: true, nightMode: false } },
        compact_min: { label: 'Low-Pylon Utility', values: { colorway: 'civic_steel', accentColor: '', towerHeight: 3.8, hangerPairs: 3, hasPedestrianRail: false, nightMode: false } },
        grand_max: { label: 'Grand Harbor Pylon', values: { colorway: 'international_orange', accentColor: '', towerHeight: 5.6, hangerPairs: 7, hasPedestrianRail: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Crossing', values: { colorway: 'civic_steel', accentColor: '#00E5FF', towerHeight: 4.8, hangerPairs: 5, hasPedestrianRail: true, nightMode: true } },
        alt_silhouette: { label: 'Heritage Stone Span', values: { colorway: 'heritage_stone', accentColor: '#FF9E2C', towerHeight: 4.2, hangerPairs: 4, hasPedestrianRail: false, nightMode: false } }
    },
    relatedAssets: ['stone_arch_viaduct', 'steel_truss_bridge', 'highway_tunnel_portal', 'bridge_toll_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['international_orange', 'civic_steel', 'heritage_stone'], 'international_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.6, 4.6);
    const hangerPairs = clampInt(options.hangerPairs, 3, 7, 5);
    const hasPedestrianRail = options.hasPedestrianRail !== undefined ? Boolean(options.hasPedestrianRail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, towerHeight, hangerPairs, hasPedestrianRail, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        international_orange: {
            tower: '#C84B31', girder: '#9E3824', asphalt: '#2E333B', concrete: '#8E939B',
            steel: '#B8C4D0', brass: '#D4A24C', stripe: '#F2C94C', glow: '#FF6B35'
        },
        civic_steel: {
            tower: '#4F6D8A', girder: '#384D63', asphalt: '#282D35', concrete: '#7E8691',
            steel: '#C4D0DC', brass: '#D0A85C', stripe: '#EFE5D4', glow: '#00E5FF'
        },
        heritage_stone: {
            tower: '#9B8972', girder: '#5C544B', asphalt: '#3A3D42', concrete: '#B5A68E',
            steel: '#8C96A0', brass: '#C89B45', stripe: '#F0DEC0', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.international_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 6.0;
    const halfSnap = snap * 0.5;
    const roadW = 3.8;
    const sidewalkW = 0.68;
    const deckW = roadW + sidewalkW * 2;
    const girderH = 0.34;
    const asphaltH = 0.16;
    const deckTopY = girderH + asphaltH;
    const curbH = 0.14;
    const sidewalkTopY = deckTopY + curbH;
    const towerX = roadW * 0.5 + sidewalkW + 0.18;
    const cableEndY = deckTopY + 1.05 + (towerHeight - 3.8) * 0.22;
    const cablePeakY = towerHeight + 0.08;
    const portalLowY = Math.max(deckTopY + 2.32, towerHeight * 0.62);
    const portalTopY = towerHeight - 0.34;

    const L = strictLayout({
        snap, halfSnap, roadW, sidewalkW, deckW,
        girderH, asphaltH, deckTopY, curbH, sidewalkTopY,
        towerX, towerH: towerHeight, cableEndY, cablePeakY,
        portalLowY, portalTopY,
        rCable: 0.068, rHanger: 0.022, rStrut: 0.036, rBeacon: 0.062, rMast: 0.024,
        smooth: roleProfile.smoothness || 2.45
    });

    const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matAsphalt = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: weatherMode
    });
    const matConcrete = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: weatherMode
    });
    const matTower = makeMat('mat_bridge_tower', 'primary_surface', {
        color: pal.tower, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48, microKind: 'panel_lines', weathering: weatherMode
    });
    const matGirder = makeMat('mat_bridge_girder', 'secondary_trim', {
        color: pal.girder, roughness: 0.48, metalness: 0.28, hdrMetalness: 0.54, microKind: 'panel_lines', weathering: weatherMode
    });
    const matSteel = makeMat('mat_bridge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matStripe = makeMat('mat_bridge_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.64, metalness: 0.02
    });
    const matGlow = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bridge_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SPAN 01 · HARBOR', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('MAX LOAD 40T · CLEAR 4.5M', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.international_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.asphalt);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.concrete);
        if (matByName.mat_bridge_tower) matByName.mat_bridge_tower.color.set(p.tower);
        if (matByName.mat_bridge_girder) matByName.mat_bridge_girder.color.set(p.girder);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.25);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.55);
        }
    });

    const evalCableY = (z) => {
        const u = Math.min(1, Math.abs(z) / L.halfSnap);
        return L.cablePeakY - (L.cablePeakY - L.cableEndY) * (0.35 * u + 0.65 * u * u);
    };

    // 1. Primary Roadway Deck, Side Girder Beams & Underslung Cross-Truss
    const roadSlab = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.roadW, L.asphaltH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadSlab.position.set(0, L.girderH + L.asphaltH * 0.5, 0);
    animGroup.add(roadSlab);

    const underDeckPlate = makeMesh(
        'bridge_subdeck_plate',
        makeRoundedBox(L.roadW + 0.16, 0.10, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matGirder
    );
    underDeckPlate.position.set(0, L.girderH - 0.05, 0);
    animGroup.add(underDeckPlate);

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.12, 0.16, 0.16, 0.014, 1, L.smooth));
    for (const cz of [-2.4, -1.2, 0, 1.2, 2.4]) {
        const cb = makeMesh(`deck_crossbeam_${cz}`, crossBeamGeo, matGirder);
        cb.position.set(0, 0.16, cz);
        animGroup.add(cb);
    }
    crossBeamGeo.dispose();

    // Raised solid road markings (>= 0.014m, zero polygonOffset) & expansion joints
    const dashGeo = makeRoundedBox(0.14, 0.016, 0.92, 0.004, 1, 2.6);
    for (const dz of [-1.95, 0, 1.95]) {
        const dash = makeMesh(`bridge_center_dash_${dz}`, dashGeo, matStripe);
        dash.position.set(0, L.deckTopY + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.016, 0.14, 0.004, 1, 2.6));
    for (const ez of [-2.91, 2.91]) {
        const ej = markNamedPart(makeMesh(`expansion_joint_${ez > 0 ? 'fwd' : 'aft'}`, expJointGeo, matSteel));
        ej.position.set(0, L.deckTopY + 0.008, ez);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    // Shared geometries for symmetric bridge sides
    const drainGeo = makeRecessedPanel(0.32, 0.048, 0.44, 0.036, 0.032, 0.005, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.075, 0.022, 0.075, 0.005, 1, 2.6);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.18, 0.16, 0.022, 1, L.smooth));
    const railPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.64, 0.065, 0.010, 1, L.smooth));
    const railTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.065, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const railMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045, 0.045, L.snap, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.88, 0.11, 0.016, 1, L.smooth));
    const lampCapGeo = makeRoundedBox(0.14, 0.08, 0.14, 0.016, 1, L.smooth);
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10);
    const pierProfile = [
        [-0.44, -0.58], [0.44, -0.58], [0.52, 0.0], [0.44, 0.58], [-0.44, 0.58], [-0.52, 0.0]
    ];
    const pierBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pierProfile, L.sidewalkTopY + 0.18, 0.03, { axis: 'y', cornerRadius: 0.06 }));

    // 2. Symmetric Sidewalks, Box Girders, Stepped Art-Deco Pylons, Cables & Hangers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.roadW * 0.5 + L.sidewalkW * 0.5);
        const outerX = sgn * (L.deckW * 0.5);

        const sw = markNamedPart(makeMesh(
            `bridge_sidewalk_${tag}`,
            makeRoundedBox(L.sidewalkW, L.asphaltH + L.curbH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matConcrete
        ));
        sw.position.set(swX, L.girderH + (L.asphaltH + L.curbH) * 0.5, 0);
        animGroup.add(sw);

        const sideGirder = markNamedPart(makeMesh(
            `side_box_girder_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.girderH + 0.08, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })),
            matGirder
        ));
        sideGirder.position.set(outerX - sgn * 0.12, (L.girderH + 0.08) * 0.5, 0);
        animGroup.add(sideGirder);

        // Under-deck longitudinal Warren truss bracing
        const trussX = sgn * (L.roadW * 0.5 + 0.12);
        for (const tz of [-2.4, -1.2, 0, 1.2]) {
            makeStrutBetween(
                `deck_truss_${tag}_${tz}`,
                [trussX, 0.08, tz],
                [trussX, L.girderH - 0.04, tz + 1.2],
                L.rStrut * 0.85, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
        }

        const edgeLine = makeMesh(
            `bridge_edge_line_${tag}`,
            makeRoundedBox(0.09, 0.015, L.snap - 0.04, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckTopY + 0.0075, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`bridge_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckTopY - 0.016, sgn * 1.45);
        animGroup.add(drain);

        for (const rz of [-2.1, -0.7, 0.7, 2.1]) {
            const ce = makeMesh(`bridge_cateye_${tag}_${rz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.07), L.deckTopY + 0.011, rz);
            animGroup.add(ce);
        }

        // Stepped Masonry Cutwater Pier + 3-Tier Art-Deco Steel Pylon
        const pier = markNamedPart(makeMesh(`pylon_pier_${tag}`, pierBaseGeo, matConcrete));
        pier.position.set(sgn * L.towerX, (L.sidewalkTopY + 0.18) * 0.5, 0);
        animGroup.add(pier);

        const t1Bot = L.sidewalkTopY + 0.12;
        const t1H = (L.towerH - t1Bot) * 0.44;
        const t1 = markNamedPart(makeMesh(
            `pylon_tier1_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, t1H, 0.64, 0.032, { segments: 2, smoothness: L.smooth, taper: 0.92 })),
            matTower
        ));
        t1.position.set(sgn * L.towerX, t1Bot + t1H * 0.5, 0);
        animGroup.add(t1);

        const t2Bot = t1Bot + t1H - 0.04;
        const t2H = (L.towerH - t1Bot) * 0.34;
        const t2 = markNamedPart(makeMesh(
            `pylon_tier2_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, t2H, 0.54, 0.028, { segments: 2, smoothness: L.smooth, taper: 0.92 })),
            matTower
        ));
        t2.position.set(sgn * L.towerX, t2Bot + t2H * 0.5, 0);
        animGroup.add(t2);

        const t3Bot = t2Bot + t2H - 0.04;
        const t3H = Math.max(0.42, L.towerH - t3Bot);
        const t3 = markNamedPart(makeMesh(
            `pylon_tier3_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, t3H, 0.44, 0.024, { segments: 2, smoothness: L.smooth, taper: 0.94 })),
            matTower
        ));
        t3.position.set(sgn * L.towerX, t3Bot + t3H * 0.5, 0);
        animGroup.add(t3);

        // Decorative Art-Deco vertical rib fin on outer pylon face
        const ribH = L.towerH - t1Bot - 0.28;
        const outerRib = makeMesh(
            `pylon_flange_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10, ribH, 0.18, 0.016, 1, L.smooth)),
            matGirder
        );
        outerRib.position.set(sgn * (L.towerX + 0.24), t1Bot + ribH * 0.5 + 0.08, 0);
        animGroup.add(outerRib);

        // Crown Cable Saddle + Aviation Warning Beacon
        const saddle = markNamedPart(makeMesh(
            `cable_saddle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.22, 0.52, 0.036, 2, L.smooth)),
            matBrass
        ));
        saddle.position.set(sgn * L.towerX, L.towerH + 0.04, 0);
        animGroup.add(saddle);

        const beaconBase = makeMesh(
            `beacon_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.09, 0.14, 0.016, 1, L.smooth)),
            matSteel
        );
        beaconBase.position.set(sgn * L.towerX, L.towerH + 0.18, 0);
        animGroup.add(beaconBase);

        const beaconDome = markNamedPart(makeMesh(`aviation_beacon_${tag}`, beaconDomeGeo, matGlow, false));
        beaconDome.position.set(sgn * L.towerX, L.towerH + 0.24, 0);
        animGroup.add(beaconDome);

        // Parabolic Main Suspension Cable (z = -3.0 -> 0 -> +3.0)
        const cablePts = [];
        const cableSegs = 18;
        for (let i = 0; i <= cableSegs; i++) {
            const z = -L.halfSnap + (i / cableSegs) * L.snap;
            cablePts.push([sgn * L.towerX, evalCableY(z), z]);
        }
        const mainCable = markNamedPart(makeMesh(
            `main_cable_${tag}`,
            makeTaperedTube(cablePts, L.rCable, { tubularSeg: 24, radialSeg: 8, capEnds: true }),
            matSteel
        ));
        animGroup.add(mainCable);

        // End Anchor Saddle Collars at z = ±2.90m (seated inside ±3.0m grid lock)
        for (const az of [-2.90, 2.90]) {
            const anchorY = evalCableY(az);
            const collar = makeMesh(`cable_end_collar_${tag}_${az > 0 ? 'fwd' : 'aft'}`, clampGeo, matBrass);
            collar.position.set(sgn * L.towerX, anchorY, az);
            animGroup.add(collar);
        }

        // Vertical Suspender Cables & Cast-Iron Cable Clamps (driven by hangerPairs knob)
        for (let i = 0; i < hangerPairs; i++) {
            const frac = (i + 0.5) / hangerPairs;
            const hz = -2.55 + frac * 5.10;
            if (Math.abs(hz) < 0.42) continue;
            const cy = evalCableY(hz);
            makeStrutBetween(
                `suspender_${tag}_${i + 1}`,
                [sgn * L.towerX, L.girderH * 0.6, hz],
                [sgn * L.towerX, cy, hz],
                L.rHanger, matSteel, { embed: 0.025, radialSeg: 6, parent: animGroup }
            );
            const band = makeMesh(`cable_clamp_${tag}_${i + 1}`, clampGeo, matBrass);
            band.position.set(sgn * L.towerX, cy, hz);
            animGroup.add(band);

            // Side-girder outrigger bracket tying suspender into deck edge
            makeStrutBetween(
                `outrigger_${tag}_${i + 1}`,
                [outerX - sgn * 0.10, L.girderH * 0.65, hz],
                [sgn * L.towerX, L.girderH * 0.65, hz],
                0.042, matGirder, { embed: 0.025, radialSeg: 6, parent: animGroup }
            );
        }

        // Optional Pedestrian Railings & Deck Lamp Bollards
        if (hasPedestrianRail) {
            const railX = outerX - sgn * 0.06;
            const topRail = markNamedPart(makeMesh(`ped_rail_top_${tag}`, railTopGeo, matTower));
            topRail.position.set(railX, L.sidewalkTopY + 0.62, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`ped_rail_mid_${tag}`, railMidGeo, matSteel);
            midRail.position.set(railX, L.sidewalkTopY + 0.34, 0);
            animGroup.add(midRail);

            for (const pz of [-2.5, -1.5, 1.5, 2.5]) {
                const post = makeMesh(`ped_post_${tag}_${pz}`, railPostGeo, matGirder);
                post.position.set(railX, L.sidewalkTopY + 0.30, pz);
                animGroup.add(post);
            }

            for (const bz of [-2.0, 2.0]) {
                const bollard = makeMesh(`lamp_bollard_${tag}_${bz}`, bollardGeo, matTower);
                bollard.position.set(railX, L.sidewalkTopY + 0.42, bz);
                animGroup.add(bollard);

                const lens = makeMesh(`lamp_lens_${tag}_${bz}`, lampCapGeo, matGlow, false);
                lens.position.set(railX, L.sidewalkTopY + 0.90, bz);
                animGroup.add(lens);
            }
        }
    }

    // 3. Overhead Pylon Cross-Portals & Art-Deco X-Bracing (Clear Vehicle Headroom >= 2.3m)
    const portalSpanW = L.towerX * 2 - 0.24;
    const lowerPortal = markNamedPart(makeMesh(
        'pylon_portal_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(portalSpanW, 0.38, 0.38, 0.028, 2, L.smooth)),
        matTower
    ));
    lowerPortal.position.set(0, L.portalLowY, 0);
    animGroup.add(lowerPortal);

    const upperPortal = markNamedPart(makeMesh(
        'pylon_portal_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(portalSpanW - 0.14, 0.34, 0.34, 0.026, 2, L.smooth)),
        matTower
    ));
    upperPortal.position.set(0, L.portalTopY, 0);
    animGroup.add(upperPortal);

    // Recessed architectural coffer on lower portal front & back (+Z / -Z)
    const cofferGeo = makeRecessedPanel(1.85, 0.22, 0.08, 0.04, 0.035, 0.008, { upAxis: '+z' });
    const cofferFwd = makeMesh('portal_coffer_fwd', cofferGeo, matGirder);
    cofferFwd.position.set(0, L.portalLowY, 0.17);
    animGroup.add(cofferFwd);
    const cofferAft = makeMesh('portal_coffer_aft', cofferGeo, matGirder);
    cofferAft.rotation.y = Math.PI;
    cofferAft.position.set(0, L.portalLowY, -0.17);
    animGroup.add(cofferAft);
    cofferGeo.dispose();

    // Diagonal X-braces between lower and upper portals (offset in Z by 0.04m to prevent coplanar intersection)
    const braceHalfX = L.towerX - 0.26;
    makeStrutBetween(
        'portal_xbrace_a',
        [-braceHalfX, L.portalLowY + 0.12, 0.03],
        [braceHalfX, L.portalTopY - 0.10, 0.03],
        0.048, matGirder, { embed: 0.03, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'portal_xbrace_b',
        [braceHalfX, L.portalLowY + 0.12, -0.03],
        [-braceHalfX, L.portalTopY - 0.10, -0.03],
        0.048, matGirder, { embed: 0.03, radialSeg: 8, parent: animGroup }
    );

    // 4. Hero Asymmetry: Left Pier Control Cabinet & Bridge Plaque + Right Crown Telemetry Mast
    const cab = markNamedPart(makeMesh(
        'pylon_control_cabinet_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.56, 0.36, 0.020, 1, L.smooth)),
        matSteel
    ));
    cab.position.set(L.towerX - 0.34, L.sidewalkTopY + 0.42, 0.18);
    animGroup.add(cab);

    const plaqueBoard = markNamedPart(makeMesh(
        'bridge_sign_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96, 0.46, 0.06, 0.012, 1, L.smooth)),
        matBrass
    ));
    plaqueBoard.position.set(0, L.portalLowY, 0.22);
    animGroup.add(plaqueBoard);
    mountSurfaceDecal('bridge_sign_decal', plaqueBoard, matSignDecal, [0.88, 0.40], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    // Right pylon crown wind-sensor mast (asymmetric focal accent)
    const mastBaseY = L.towerH + 0.12;
    const mastTopY = L.towerH + 0.72;
    makeStrutBetween(
        'telemetry_mast_r',
        [-L.towerX - 0.10, mastBaseY, -0.10],
        [-L.towerX - 0.10, mastTopY, -0.10],
        L.rMast, matSteel, { embed: 0.03, radialSeg: 6, parent: animGroup }
    );
    const windCross = makeMesh(
        'anemometer_arm_r',
        makeRoundedBox(0.28, 0.03, 0.03, 0.006, 1, 2.6),
        matBrass
    );
    windCross.position.set(-L.towerX - 0.10, mastTopY - 0.08, -0.10);
    animGroup.add(windCross);

    drainGeo.dispose(); catEyeGeo.dispose(); clampGeo.dispose();
    railPostGeo.dispose(); railTopGeo.dispose(); railMidGeo.dispose();
    bollardGeo.dispose(); lampCapGeo.dispose(); beaconDomeGeo.dispose(); pierBaseGeo.dispose();

    // 5. Modular Road Ports & Open-Portal Physics Colliders (Vehicles Drive Cleanly Through!)
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain',
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.deckW * 0.5, L.deckTopY * 0.5, L.halfSnap]
    });
    addCollider({
        name: 'col_pylon_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.towerX, L.towerH * 0.5, 0],
        halfExtents: [0.38, L.towerH * 0.5, 0.44]
    });
    addCollider({
        name: 'col_pylon_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-L.towerX, L.towerH * 0.5, 0],
        halfExtents: [0.38, L.towerH * 0.5, 0.44]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}