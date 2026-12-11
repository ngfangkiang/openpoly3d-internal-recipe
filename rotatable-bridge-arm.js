// Asset: rotatable_bridge_arm | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Balanced industrial swing-bridge arm with slew-ring pier, cable-stayed portal pylon, rotary crown drive, optional railings & operator cabin.

export const meta = {
    id: 'rotatable_bridge_arm',
    name: 'Rotatable Bridge Arm',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'bridge_span'],
    sceneTags: ['bridge', 'rotatable', 'swing_bridge', 'arm', 'factory', 'machinery', 'industrial', 'turntable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_steel', options: ['hazard_steel', 'factory_brass', 'maritime_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armLength: { type: 'number', group: 'proportion', default: 4.2, min: 3.0, max: 5.4, step: 0.4 },
        hasSideRailings: { type: 'boolean', group: 'structure', default: true },
        hasControlCabin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Steel Swing Arm',
            values: { colorway: 'hazard_steel', accentColor: '', armLength: 4.2, hasSideRailings: true, hasControlCabin: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Span',
            values: { colorway: 'factory_brass', accentColor: '', armLength: 3.0, hasSideRailings: false, hasControlCabin: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Harbor Long Span',
            values: { colorway: 'maritime_blue', accentColor: '', armLength: 5.4, hasSideRailings: true, hasControlCabin: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Crossing',
            values: { colorway: 'hazard_steel', accentColor: '#00E5FF', armLength: 4.6, hasSideRailings: true, hasControlCabin: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Flatbed Swing Deck',
            values: { colorway: 'maritime_blue', accentColor: '#FF9E2C', armLength: 3.8, hasSideRailings: false, hasControlCabin: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'hydraulic_bridge_counterweight',
        'industrial_slew_turntable',
        'harbor_control_booth',
        'steel_truss_approach_ramp'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_steel', 'factory_brass', 'maritime_blue'], 'hazard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armLength = clamp(options.armLength, 3.0, 5.4, 4.2);
    const hasSideRailings = options.hasSideRailings !== undefined ? Boolean(options.hasSideRailings) : true;
    const hasControlCabin = options.hasControlCabin !== undefined ? Boolean(options.hasControlCabin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armLength, hasSideRailings, hasControlCabin, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_steel: {
            paint: '#D88B28',
            frame: '#3A414A',
            gear: '#D4A24C',
            concrete: '#6E7682',
            deck: '#2E333B',
            glow: '#FF9E2C'
        },
        factory_brass: {
            paint: '#9E4B38',
            frame: '#323842',
            gear: '#D8AE58',
            concrete: '#656C76',
            deck: '#2B3038',
            glow: '#FF9E2C'
        },
        maritime_blue: {
            paint: '#2F6FD6',
            frame: '#3A4452',
            gear: '#C6D2DE',
            concrete: '#767E8A',
            deck: '#2C323B',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanZ = armLength * S;
    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        pierW: 1.48 * S,
        pierH: 0.24 * S,
        pierPedestalH: 0.62 * S,
        rPierCol: 0.56 * S,
        rSlewRing: 0.64 * S,
        slewRingH: 0.14 * S,
        turntableY: 0.94 * S,
        rDrum: 0.58 * S,
        drumH: 0.24 * S,
        armLen: spanZ,
        armFwdLen: spanZ * 0.52,
        armRearLen: spanZ * 0.48,
        deckW: 1.38 * S,
        deckH: 0.10 * S,
        girderH: 0.22 * S,
        girderW: 0.16 * S,
        girderOffsetX: 0.52 * S,
        deckTopY: 0.34 * S,
        pylonH: 1.42 * S,
        pylonColW: 0.16 * S,
        pylonColD: 0.22 * S,
        pylonOffsetX: 0.64 * S,
        rCrownGear: 0.30 * S,
        rCable: 0.022 * S,
        railH: 0.44 * S,
        portY: 0.52 * S,
        hasSideRailings,
        hasControlCabin
    });

    const matConcrete = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_bridge_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.76, metalness: 0.08, microKind: 'rubber', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bridge_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matPaint = makeMat('mat_bridge_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.64, microKind: 'panel_lines'
    });
    const matGear = makeMat('mat_bridge_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_paint) matByName.mat_bridge_paint.color.set(p.paint);
        if (matByName.mat_bridge_frame) matByName.mat_bridge_frame.color.set(p.frame);
        if (matByName.mat_bridge_gear) matByName.mat_bridge_gear.color.set(p.gear);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.concrete);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.28);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.55);
        }
    });

    // --- 1. Stationary Pier Foundation & Slew Ring (Strictly below L.turntableY) ---
    const pierPlinth = markNamedPart(makeMesh(
        'bridge_pier_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.04 * S, 2, L.smooth)),
        matConcrete
    ));
    pierPlinth.position.set(0, L.pierH * 0.5, 0);
    animGroup.add(pierPlinth);

    const pierColGeo = makeLatheProfile([
        [0, 0],
        [L.rPierCol * 1.12, 0],
        [L.rPierCol * 1.12, 0.08 * S],
        [L.rPierCol, 0.14 * S],
        [L.rPierCol * 0.96, L.pierPedestalH - 0.08 * S],
        [L.rPierCol * 1.08, L.pierPedestalH],
        [0, L.pierPedestalH]
    ], lodSeg(20, 12));
    const pierCol = markNamedPart(makeMesh('bridge_pier_column', pierColGeo, matConcrete));
    pierCol.position.set(0, L.pierH - 0.02 * S, 0);
    animGroup.add(pierCol);
    pierColGeo.dispose();

    const slewRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rSlewRing, L.rSlewRing * 0.88, 0.48),
        L.slewRingH, 0.014 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewRing = markNamedPart(makeMesh('bridge_slew_ring_gear', slewRingGeo, matGear));
    slewRing.position.set(0, L.pierH + L.pierPedestalH - 0.03 * S + L.slewRingH * 0.5, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    const footGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.02 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`bridge_anchor_foot_${tag}`, footGeo, matFrame);
            foot.position.set(sx * 0.54 * S, L.pierH + 0.06 * S, sz * 0.54 * S);
            const bolt = makeMesh(`bridge_anchor_bolt_${tag}`, boltGeo, matGear);
            bolt.position.set(sx * 0.58 * S, L.pierH + 0.15 * S, sz * 0.58 * S);
            animGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const pipeFlangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S],
        [0.11 * S, 0.04 * S], [0.11 * S, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`bridge_hyd_port_${sgn > 0 ? 'l' : 'r'}`, pipeFlangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPierCol - 0.04 * S), L.portY, 0);
        animGroup.add(port);
    }
    pipeFlangeGeo.dispose();

    const junctionBox = makeMesh(
        'bridge_pier_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.30 * S, 0.18 * S, 0.02 * S, 2, 2.5)),
        matFrame
    );
    junctionBox.position.set(0, L.portY, L.rPierCol + 0.02 * S);
    animGroup.add(junctionBox);

    const gaugeDial = makeMesh(
        'bridge_pier_gauge_dial',
        makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.082 * S, 0.04 * S], [0, 0.04 * S]], 14),
        matGear
    );
    gaugeDial.rotation.x = Math.PI * 0.5;
    gaugeDial.position.set(-0.08 * S, L.portY + 0.02 * S, L.rPierCol + 0.105 * S);
    animGroup.add(gaugeDial);

    const matGaugeDecal = makeCanvasDecal('mat_bridge_gauge_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2
    });
    mountSurfaceDecal('bridge_pier_gauge_face', gaugeDial, matGaugeDecal, [0.145 * S, 0.145 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: gaugeDial
    });

    const pierStatusLamp = makeMesh('bridge_pier_status_lamp', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    pierStatusLamp.position.set(0.11 * S, L.portY + 0.05 * S, L.rPierCol + 0.11 * S);
    animGroup.add(pierStatusLamp);

    // --- 2. Rotating Swing-Bridge Superstructure (turret_yaw_pivot) ---
    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turntableY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rDrum * 1.04, -0.02 * S],
        [L.rDrum * 1.04, 0.06 * S],
        [L.rDrum, 0.10 * S],
        [L.rDrum, L.drumH],
        [0, L.drumH]
    ], lodSeg(22, 12));
    const drumMesh = markNamedPart(makeMesh('bridge_turntable_drum', drumGeo, matFrame));
    yawPivot.add(drumMesh);
    drumGeo.dispose();

    const deckMidZ = (L.armFwdLen - L.armRearLen) * 0.5;
    const girderY = L.deckTopY - L.deckH - L.girderH * 0.5 + 0.02 * S;
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.girderW, L.girderH, L.armLen - 0.12 * S, 0.02 * S, 2, 2.5));
    const girderL = markNamedPart(makeMesh('bridge_girder_l', girderGeo, matPaint));
    girderL.position.set(L.girderOffsetX, girderY, deckMidZ);
    const girderR = markNamedPart(makeMesh('bridge_girder_r', girderGeo, matPaint));
    girderR.position.set(-L.girderOffsetX, girderY, deckMidZ);
    yawPivot.add(girderL, girderR);
    girderGeo.dispose();

    const crossRibCount = Math.max(4, Math.round(armLength / 0.85));
    const ribGeo = makeRoundedBox(L.girderOffsetX * 2 - L.girderW + 0.04 * S, L.girderH * 0.72, 0.12 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < crossRibCount; i++) {
        const u = i / (crossRibCount - 1);
        const zPos = -L.armRearLen + 0.28 * S + u * (L.armLen - 0.56 * S);
        const rib = makeMesh(`bridge_cross_rib_${i + 1}`, ribGeo, matFrame);
        rib.position.set(0, girderY - 0.01 * S, zPos);
        yawPivot.add(rib);
    }
    ribGeo.dispose();

    const deckSlab = markNamedPart(makeMesh(
        'bridge_roadway_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.armLen, 0.022 * S, 2, L.smooth)),
        matDeck
    ));
    deckSlab.position.set(0, L.deckTopY - L.deckH * 0.5, deckMidZ);
    yawPivot.add(deckSlab);

    const matDeckDecal = makeCanvasDecal('mat_bridge_deck_markings', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2C12E';
        for (const endY of [0, h - 56]) {
            ctx2d.fillRect(16, endY + 8, w - 32, 40);
            ctx2d.fillStyle = '#1E222A';
            for (let x = 24; x < w - 36; x += 48) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, endY + 8);
                ctx2d.lineTo(x + 24, endY + 8);
                ctx2d.lineTo(x + 8, endY + 48);
                ctx2d.lineTo(x - 16, endY + 48);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#F2C12E';
        }
        ctx2d.fillStyle = '#E6ECF2';
        for (let y = 78; y < h - 90; y += 64) {
            ctx2d.fillRect(w * 0.5 - 8, y, 16, 36);
        }
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.fillRect(28, 60, 10, h - 120);
        ctx2d.fillRect(w - 38, 60, 10, h - 120);
    }, { width: 256, height: 512, roughness: 0.72, metalness: 0.05 });

    mountSurfaceDecal('bridge_deck_stripes', deckSlab, matDeckDecal, [L.deckW * 0.88, L.armLen * 0.92], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: yawPivot
    });

    const apronGeo = makeRoundedBox(L.deckW * 0.90, 0.065 * S, 0.20 * S, 0.016 * S, 2, 2.4);
    const pinGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.14 * S], [0, 0.14 * S]], 10);
    for (const [tag, zEdge, dir] of [['fwd', L.armFwdLen, 1], ['rear', -L.armRearLen, -1]]) {
        const apron = makeMesh(`bridge_lock_apron_${tag}`, apronGeo, matFrame);
        apron.position.set(0, L.deckTopY - 0.055 * S, zEdge + dir * 0.04 * S);
        yawPivot.add(apron);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`bridge_lock_pin_${tag}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matGear);
            pin.rotation.x = dir * Math.PI * 0.5;
            pin.position.set(sx * 0.42 * S, L.deckTopY - 0.06 * S, zEdge + dir * 0.05 * S);
            yawPivot.add(pin);
        }
        const edgeLight = makeMesh(`bridge_end_marker_${tag}`, makeRoundedBox(0.32 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5), matGlow, false);
        edgeLight.position.set(0, L.deckTopY - 0.095 * S, zEdge + dir * 0.13 * S);
        yawPivot.add(edgeLight);
    }
    apronGeo.dispose();
    pinGeo.dispose();

    // Rear Counterweight Ballast (Balances the forward span cleanly around [0, 0, 0])
    const cwMesh = markNamedPart(makeMesh(
        'bridge_counterweight_block',
        bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.34 * S, 0.54 * S, 0.03 * S, 2, L.smooth)),
        matConcrete
    ));
    cwMesh.position.set(0, girderY - 0.14 * S, -L.armRearLen + 0.46 * S);
    yawPivot.add(cwMesh);

    const matHazardDecal = makeCanvasDecal('mat_bridge_cw_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2C12E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 32, 0);
            ctx2d.lineTo(x - 24, h);
            ctx2d.lineTo(x - 56, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(w * 0.24, h * 0.26, w * 0.52, h * 0.48);
        ctx2d.fillStyle = '#F2C12E';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SWING SPAN', w * 0.5, h * 0.60, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.60, metalness: 0.08 });
    mountSurfaceDecal('bridge_cw_hazard_plate', cwMesh, matHazardDecal, [0.96 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: yawPivot
    });

    // --- 3. Central Cable-Stayed Portal Pylon & Rotary Crown Drive ---
    const pylonBaseY = L.deckTopY - 0.04 * S;
    const pylonTopY = pylonBaseY + L.pylonH;
    const pylonColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonColW, L.pylonH, L.pylonColD, 0.024 * S, 2, L.smooth, 0.84));
    for (const sgn of [-1, 1]) {
        const col = markNamedPart(makeMesh(`bridge_pylon_tower_${sgn > 0 ? 'l' : 'r'}`, pylonColGeo, matPaint));
        col.position.set(sgn * L.pylonOffsetX, pylonBaseY + L.pylonH * 0.5, 0);
        yawPivot.add(col);
        const gusset = makeMesh(
            `bridge_pylon_gusset_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.22 * S, 0.22 * S, 0.44 * S, 0.02 * S, 2, 2.5),
            matFrame
        );
        gusset.position.set(sgn * L.pylonOffsetX, pylonBaseY + 0.09 * S, 0);
        yawPivot.add(gusset);
    }
    pylonColGeo.dispose();

    const portalBeam = markNamedPart(makeMesh(
        'bridge_portal_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pylonOffsetX * 2 + L.pylonColW + 0.08 * S, 0.20 * S, 0.26 * S, 0.024 * S, 2, L.smooth)),
        matFrame
    ));
    portalBeam.position.set(0, pylonTopY - 0.06 * S, 0);
    yawPivot.add(portalBeam);

    // Stay Cables bridging Pylon Crown to Forward & Rear Girders
    const anchorFractions = [0.48, 0.84];
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (let k = 0; k < anchorFractions.length; k++) {
            const frac = anchorFractions[k];
            const topAnchor = [sgn * L.pylonOffsetX, pylonTopY - 0.14 * S - k * 0.16 * S, 0];
            const fwdAnchor = [sgn * L.girderOffsetX, L.deckTopY - 0.02 * S, L.armFwdLen * frac];
            const rearAnchor = [sgn * L.girderOffsetX, L.deckTopY - 0.02 * S, -L.armRearLen * frac];
            makeStrutBetween(`bridge_stay_fwd_${sideTag}_${k + 1}`, topAnchor, fwdAnchor, L.rCable, matGear, { embed: 0.03 * S, radialSeg: 8, parent: yawPivot });
            makeStrutBetween(`bridge_stay_rear_${sideTag}_${k + 1}`, topAnchor, rearAnchor, L.rCable, matGear, { embed: 0.03 * S, radialSeg: 8, parent: yawPivot });
        }
    }

    // Centered Top Rotary Crown Gear (gear_pivot with radial_y AO)
    const driveHub = makeMesh(
        'bridge_crown_drive_housing',
        makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.12 * S], [0.16 * S, 0.16 * S], [0, 0.16 * S]], 14),
        matFrame
    );
    driveHub.position.set(0, pylonTopY + 0.02 * S, 0);
    yawPivot.add(driveHub);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', yawPivot, [0, pylonTopY + 0.20 * S, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crownCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rCrownGear, L.rCrownGear * 0.78, 0.46),
        0.08 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('bridge_crown_drive_gear', crownCogGeo, matGear)));
    crownCogGeo.dispose();

    const crownCapGeo = makeLatheProfile([[0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.08 * S], [0.06 * S, 0.11 * S], [0, 0.11 * S]], 12);
    gearPivot.add(makeMesh('bridge_crown_cap', crownCapGeo, matFrame));
    crownCapGeo.dispose();

    // Twin Warning Beacons atop Pylon Shoulders
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.05 * S], [0.05 * S, 0.07 * S], [0, 0.07 * S]], 10);
    for (const sgn of [-1, 1]) {
        const bBase = makeMesh(`bridge_pylon_beacon_base_${sgn > 0 ? 'l' : 'r'}`, beaconBaseGeo, matFrame);
        bBase.position.set(sgn * L.pylonOffsetX, pylonTopY + 0.03 * S, 0);
        const bDome = makeMesh(`bridge_pylon_beacon_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
        bDome.position.set(sgn * L.pylonOffsetX, pylonTopY + 0.11 * S, 0);
        yawPivot.add(bBase, bDome);
    }
    beaconBaseGeo.dispose();

    // --- 4. Optional Structure: Modular Side Safety Railings ---
    if (L.hasSideRailings) {
        const postCountPerHalf = Math.max(2, Math.round((L.armLen * 0.44) / (0.72 * S)));
        const postGeo = makeRoundedBox(0.055 * S, L.railH, 0.055 * S, 0.01 * S, 1, 2.5);
        const railEdgeX = L.deckW * 0.5 - 0.05 * S;
        const fwdSpanLen = L.armFwdLen - 0.24 * S;
        const rearSpanLen = L.armRearLen - 0.24 * S;

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            for (const [halfTag, zStart, zEnd, spanLen] of [
                ['fwd', 0.22 * S, L.armFwdLen - 0.08 * S, fwdSpanLen],
                ['rear', -L.armRearLen + 0.08 * S, -0.22 * S, rearSpanLen]
            ]) {
                for (let p = 0; p < postCountPerHalf; p++) {
                    const u = postCountPerHalf > 1 ? p / (postCountPerHalf - 1) : 0.5;
                    const zP = zStart + u * (zEnd - zStart);
                    const post = makeMesh(`bridge_rail_post_${sideTag}_${halfTag}_${p + 1}`, postGeo, matFrame);
                    post.position.set(sgn * railEdgeX, L.deckTopY + L.railH * 0.5 - 0.02 * S, zP);
                    yawPivot.add(post);
                }
                const railMidZ = (zStart + zEnd) * 0.5;
                const topRail = makeMesh(
                    `bridge_handrail_top_${sideTag}_${halfTag}`,
                    makeRoundedBox(0.072 * S, 0.048 * S, spanLen + 0.04 * S, 0.012 * S, 1, 2.5),
                    matPaint
                );
                topRail.position.set(sgn * railEdgeX, L.deckTopY + L.railH - 0.01 * S, railMidZ);
                const midRail = makeMesh(
                    `bridge_handrail_mid_${sideTag}_${halfTag}`,
                    makeRoundedBox(0.038 * S, 0.036 * S, spanLen + 0.02 * S, 0.008 * S, 1, 2.5),
                    matGear
                );
                midRail.position.set(sgn * railEdgeX, L.deckTopY + L.railH * 0.50, railMidZ);
                yawPivot.add(topRail, midRail);
            }
        }
        postGeo.dispose();
    }

    // --- 5. Optional Structure: Asymmetric Side Operator Control Cabin ---
    const cabinNodes = [];
    if (L.hasControlCabin) {
        const cabX = L.pylonOffsetX + 0.42 * S;
        const cabY = L.deckTopY + 0.36 * S;
        const cabZ = -0.34 * S;

        const cabBracket = makeMesh(
            'bridge_cabin_platform',
            bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.12 * S, 0.78 * S, 0.02 * S, 2, 2.5)),
            matFrame
        );
        cabBracket.position.set(cabX - 0.08 * S, cabY - 0.36 * S, cabZ);
        yawPivot.add(cabBracket);
        cabinNodes.push(cabBracket);

        makeStrutBetween(
            'bridge_cabin_brace',
            [L.girderOffsetX, girderY, cabZ],
            [cabX + 0.14 * S, cabY - 0.36 * S, cabZ],
            0.042 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: yawPivot }
        );

        const cabBody = markNamedPart(makeMesh(
            'bridge_control_cabin',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.58 * S, 0.62 * S, 0.66 * S, 0.065 * S, 0.10 * S, 0.022 * S, { upAxis: '+z' })),
            matPaint
        ));
        cabBody.position.set(cabX, cabY, cabZ);
        yawPivot.add(cabBody);
        cabinNodes.push(cabBody);

        const cabGlass = makeMesh(
            'bridge_cabin_window',
            makeRoundedBox(0.44 * S, 0.36 * S, 0.024 * S, 0.006 * S, 1, 2.4),
            matGlass, false
        );
        cabGlass.position.set(cabX, cabY + 0.04 * S, cabZ + 0.28 * S);
        yawPivot.add(cabGlass);

        const matConsoleUi = makeCanvasDecal('mat_bridge_console_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1722';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(34, 42, w * 0.45, 22);
            ctx2d.fillStyle = '#3FB950';
            ctx2d.fillRect(34, 86, w * 0.62, 18);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('LOCK OK', 34, 152, w - 68);
        }, {
            width: 256, height: 192, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.4
        });
        const consoleScreen = makeMesh('bridge_cabin_console', makeRoundedBox(0.32 * S, 0.20 * S, 0.04 * S, 0.008 * S, 1, 2.4), matFrame);
        consoleScreen.position.set(cabX, cabY - 0.04 * S, cabZ + 0.22 * S);
        yawPivot.add(consoleScreen);
        mountSurfaceDecal('bridge_cabin_console_screen', consoleScreen, matConsoleUi, [0.28 * S, 0.16 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: yawPivot
        });

        const cabRoof = makeMesh(
            'bridge_cabin_roof',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.08 * S, 0.78 * S, 0.02 * S, 2, L.smooth)),
            matFrame
        );
        cabRoof.position.set(cabX, cabY + 0.34 * S, cabZ + 0.02 * S);
        yawPivot.add(cabRoof);
        cabinNodes.push(cabRoof);

        const antenna = makeMesh(
            'bridge_cabin_antenna',
            makeLatheProfile([[0, 0], [0.022 * S, 0], [0.012 * S, 0.42 * S], [0, 0.42 * S]], 8),
            matGear
        );
        antenna.position.set(cabX + 0.20 * S, cabY + 0.37 * S, cabZ - 0.20 * S);
        const antennaTip = makeMesh('bridge_cabin_antenna_tip', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
        antennaTip.position.set(cabX + 0.20 * S, cabY + 0.80 * S, cabZ - 0.20 * S);
        yawPivot.add(antenna, antennaTip);
    }

    // --- 6. Standard Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [-(L.rPierCol + 0.20 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPierCol + 0.20 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_beacon_fx', yawPivot, [0, pylonTopY + 0.32 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([pierPlinth, pierCol, slewRing], { name: 'col_bridge_pier', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckSlab, girderL, girderR, cwMesh], { name: 'col_bridge_arm_deck', type: 'box', parentNode: yawPivot, layer: 'mechanism' });
    addAutoCollider([portalBeam, ...cabinNodes], { name: 'col_bridge_pylon', type: 'box', parentNode: yawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}