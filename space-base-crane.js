// Asset: space_base_crane | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Slewing orbital cargo crane with pressurized cab, dual hydraulic luffing pistons & grapple hoist.

export const meta = {
    id: 'space_base_crane',
    name: 'Space Base Crane',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'cargo_crane', 'pipe_ports'],
    sceneTags: ['crane', 'space', 'base', 'machinery', 'cargo', 'sci-fi', 'gantry', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'orbital_amber', 'mars_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.6, step: 0.15 },
        hasRadarAndFloodlights: { type: 'boolean', group: 'structure', default: true },
        hasCargoClaw: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lunar White Cargo Rig',
            values: { colorway: 'lunar_white', accentColor: '', boomLength: 2.1, hasRadarAndFloodlights: true, hasCargoClaw: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mag-Hoist',
            values: { colorway: 'orbital_amber', accentColor: '', boomLength: 1.7, hasRadarAndFloodlights: false, hasCargoClaw: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Mars Long-Boom',
            values: { colorway: 'mars_cobalt', accentColor: '', boomLength: 2.6, hasRadarAndFloodlights: true, hasCargoClaw: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Orbital Ops',
            values: { colorway: 'lunar_white', accentColor: '#00E5FF', boomLength: 2.25, hasRadarAndFloodlights: true, hasCargoClaw: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Amber Utility',
            values: { colorway: 'orbital_amber', accentColor: '#FF9E2C', boomLength: 2.0, hasRadarAndFloodlights: false, hasCargoClaw: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['space_cargo_container', 'lunar_rover_hauler', 'orbital_landing_pad', 'space_solar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'orbital_amber', 'mars_cobalt'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 1.7, 2.6, 2.1);
    const hasRadarAndFloodlights = options.hasRadarAndFloodlights !== undefined ? Boolean(options.hasRadarAndFloodlights) : true;
    const hasCargoClaw = options.hasCargoClaw !== undefined ? Boolean(options.hasCargoClaw) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasRadarAndFloodlights, hasCargoClaw, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: { hull: '#E4EAF0', trim: '#38404B', brass: '#D4A24C', plinth: '#2A2F38', glow: '#00E5FF', stripe: '#F0A228' },
        orbital_amber: { hull: '#D98A2B', trim: '#2E343E', brass: '#B8C4D0', plinth: '#252932', glow: '#FF9E2C', stripe: '#22262E' },
        mars_cobalt: { hull: '#3567B5', trim: '#323A46', brass: '#D4A24C', plinth: '#2B2D35', glow: '#3FB950', stripe: '#E8A838' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.38 * S,
        plinthH: 0.20 * S,
        plinthD: 1.38 * S,
        outriggerReach: 1.18 * S,
        pedestalH: 0.86 * S,
        rPedestalBot: 0.44 * S,
        rPedestalTop: 0.36 * S,
        slewY: 1.08 * S,
        rSlew: 0.43 * S,
        deckW: 0.94 * S,
        deckH: 0.22 * S,
        deckD: 1.26 * S,
        boomPivotY: 0.58 * S,
        boomPivotZ: -0.16 * S,
        boomL: boomLength * S,
        boomW: 0.36 * S,
        boomH: 0.30 * S,
        boomPitchRad: 0.46,
        cableDrop: 0.88 * S,
        rDrum: 0.14 * S,
        rGauge: 0.105 * S,
        rRadar: 0.22 * S,
        rCable: 0.022 * S,
        rPuck: 0.20 * S,
        hasRadarAndFloodlights,
        hasCargoClaw
    });

    const matHull = makeMat('mat_crane_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.12, hdrMetalness: 0.35,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_crane_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#C8D4E0', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDrum = makeMat('mat_crane_drum', 'metal_hardware', {
        color: '#AEB9C6', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRadar = makeMat('mat_crane_radar', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.28, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_crane_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_crane_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_crane_rubber', 'secondary_trim', {
        color: '#20242C', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#7ECAEF', roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_hull) matByName.mat_crane_hull.color.set(p.hull);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.trim);
        if (matByName.mat_crane_brass) matByName.mat_crane_brass.color.set(p.brass);
        if (matByName.mat_crane_plinth) matByName.mat_crane_plinth.color.set(p.plinth);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.35);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.65);
        }
    });

    // ---- 1. STATIC BASE PLINTH, OUTRIGGERS & PEDESTAL (strictly below slewY for 360-deg clearance) ----
    const plinth = markNamedPart(makeMesh(
        'crane_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04 * S, 2, 2.5)),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.10 * S, 0.36 * S, 0.025 * S, 2, 2.5));
    const padGeo = makeRoundedBox(0.32 * S, 0.03 * S, 0.32 * S, 0.008 * S, 1, 2.5);
    const jackGeo = makeLatheProfile([
        [0, 0], [0.08 * S, 0], [0.08 * S, 0.04 * S], [0.055 * S, 0.05 * S], [0.055 * S, 0.24 * S], [0, 0.24 * S]
    ], 12);
    const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < 4; i++) {
        const ang = diagAngles[i];
        const fx = Math.cos(ang) * L.outriggerReach;
        const fz = Math.sin(ang) * L.outriggerReach;
        const foot = makeMesh(`crane_outrigger_foot_${i + 1}`, footGeo, matFrame);
        foot.position.set(fx, 0.075 * S, fz);
        foot.rotation.y = -ang + Math.PI * 0.25;
        const rubberPad = makeMesh(`crane_outrigger_pad_${i + 1}`, padGeo, matRubber);
        rubberPad.position.set(fx, 0.015 * S, fz);
        rubberPad.rotation.y = -ang + Math.PI * 0.25;
        const jack = makeMesh(`crane_outrigger_jack_${i + 1}`, jackGeo, matBrass);
        jack.position.set(fx, 0.11 * S, fz);
        animGroup.add(foot, rubberPad, jack);

        makeStrutBetween(
            `crane_outrigger_arm_${i + 1}`,
            [Math.cos(ang) * 0.42 * S, 0.46 * S, Math.sin(ang) * 0.42 * S],
            [fx, 0.28 * S, fz],
            [0.085 * S, 0.068 * S],
            matHull,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `crane_outrigger_brace_${i + 1}`,
            [Math.cos(ang) * 0.56 * S, 0.13 * S, Math.sin(ang) * 0.56 * S],
            [fx * 0.88, 0.12 * S, fz * 0.88],
            [0.05 * S, 0.045 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footGeo.dispose();
    padGeo.dispose();
    jackGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPedestalBot * 1.12, 0], [L.rPedestalBot * 1.12, 0.10 * S],
        [L.rPedestalBot, 0.14 * S], [L.rPedestalTop, L.pedestalH - 0.10 * S],
        [L.rPedestalTop * 1.14, L.pedestalH - 0.06 * S], [L.rPedestalTop * 1.14, L.pedestalH], [0, L.pedestalH]
    ], 20);
    const pedestal = markNamedPart(makeMesh('crane_pedestal_column', pedGeo, matFrame));
    pedestal.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const ribGeo = makeRoundedBox(0.10 * S, 0.62 * S, 0.16 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rib = makeMesh(`crane_pedestal_rib_${i + 1}`, ribGeo, matHull);
        rib.position.set(Math.sin(ang) * 0.39 * S, L.plinthH + 0.34 * S, Math.cos(ang) * 0.39 * S);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Pipe / umbilical flanges on pedestal left & right (well below slewY)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0.105 * S, 0.04 * S], [0.105 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`crane_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * 0.42 * S, L.plinthH + 0.32 * S, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.86, 0.46), 0.10 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewRing = markNamedPart(makeMesh('crane_slew_ring_gear', slewGearGeo, matChrome));
    slewRing.position.set(0, L.slewY - 0.04 * S, 0);
    animGroup.add(slewRing);
    slewGearGeo.dispose();

    // ---- 2. ROTATING SLEWING TURRET (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deck = markNamedPart(makeMesh(
        'crane_turret_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5)),
        matHull
    ));
    deck.position.set(0, L.deckH * 0.5, -0.08 * S);
    turretYaw.add(deck);

    // Rear heavy counterweight + back_34 hazard decal & cooling fins
    const cwMain = markNamedPart(makeMesh(
        'crane_counterweight_main',
        bakeConvexEdgeHighlight(makeRoundedBox(0.98 * S, 0.44 * S, 0.44 * S, 0.04 * S, 2, 2.5)),
        matFrame
    ));
    cwMain.position.set(0, L.deckH + 0.20 * S, -0.58 * S);
    turretYaw.add(cwMain);

    const cwCap = makeMesh(
        'crane_counterweight_cap',
        makeRoundedBox(0.90 * S, 0.08 * S, 0.38 * S, 0.02 * S, 1, 2.5),
        matHull
    );
    cwCap.position.set(0, L.deckH + 0.44 * S, -0.58 * S);
    turretYaw.add(cwCap);

    const finGeo = makeRoundedBox(0.68 * S, 0.032 * S, 0.06 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`crane_rear_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, L.deckH + 0.09 * S + f * 0.095 * S, -0.815 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F0A228';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 18, h); ctx2d.lineTo(i - 40, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx2d.strokeStyle = '#E4EAF0';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx2d.fillStyle = '#E4EAF0';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORBITAL CR-07', w * 0.5, h * 0.5, w * 0.62);
    }, { width: 512, height: 160, roughness: 0.45 });
    mountSurfaceDecal('crane_cw_hazard_stencil', cwMain, matHazardDecal, [0.76 * S, 0.22 * S], {
        face: '-z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, parent: turretYaw
    });

    // Asymmetric Left-Side Pressurized Operator Cab (+X)
    const cabBody = markNamedPart(makeMesh(
        'crane_operator_cab',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.62 * S, 0.68 * S, 0.05 * S, 2, 2.5)),
        matHull
    ));
    cabBody.position.set(0.46 * S, L.deckH + 0.29 * S, 0.22 * S);
    turretYaw.add(cabBody);

    const cabFrame = makeMesh(
        'crane_cab_front_recess',
        makeRecessedPanel(0.42 * S, 0.34 * S, 0.06 * S, 0.04 * S, 0.04 * S, 0.01 * S, { upAxis: '+z' }),
        matFrame
    );
    cabFrame.position.set(0.46 * S, L.deckH + 0.34 * S, 0.565 * S);
    turretYaw.add(cabFrame);

    const cabGlass = makeMesh(
        'crane_cab_viewport_glass',
        makeRoundedBox(0.35 * S, 0.27 * S, 0.02 * S, 0.006 * S, 1, 2.5),
        matGlass, false
    );
    cabGlass.position.set(0.46 * S, L.deckH + 0.34 * S, 0.578 * S);
    turretYaw.add(cabGlass);

    const matConsoleDecal = makeCanvasDecal('mat_crane_console', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(30, h * 0.55, 60, h * 0.25);
        ctx2d.fillRect(108, h * 0.38, 60, h * 0.42);
        ctx2d.fillRect(186, h * 0.26, 60, h * 0.54);
        ctx2d.fillStyle = '#E6F7FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('LIFT OK 98%', 30, 52, w - 60);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const cabConsole = makeMesh('crane_cab_console_panel', makeRoundedBox(0.28 * S, 0.16 * S, 0.02 * S, 0.004 * S, 1, 2.5), matFrame);
    cabConsole.position.set(0.46 * S, L.deckH + 0.29 * S, 0.542 * S);
    turretYaw.add(cabConsole);
    mountSurfaceDecal('crane_cab_hud_screen', cabConsole, matConsoleDecal, [0.24 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: turretYaw
    });

    const cabSideWin = makeMesh(
        'crane_cab_side_glass',
        makeRoundedBox(0.02 * S, 0.24 * S, 0.34 * S, 0.006 * S, 1, 2.5),
        matGlass, false
    );
    cabSideWin.position.set(0.742 * S, L.deckH + 0.35 * S, 0.22 * S);
    turretYaw.add(cabSideWin);

    const cabRoofRack = makeMesh(
        'crane_cab_roof_cap',
        makeRoundedBox(0.46 * S, 0.05 * S, 0.54 * S, 0.015 * S, 1, 2.5),
        matFrame
    );
    cabRoofRack.position.set(0.46 * S, L.deckH + 0.61 * S, 0.20 * S);
    turretYaw.add(cabRoofRack);

    const beaconBase = makeMesh(
        'crane_cab_beacon_base',
        makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.03 * S], [0.048 * S, 0.05 * S], [0, 0.05 * S]], 10),
        matFrame
    );
    beaconBase.position.set(0.56 * S, L.deckH + 0.63 * S, 0.04 * S);
    const cabBeacon = makeMesh('crane_cab_beacon_dome', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    cabBeacon.position.set(0.56 * S, L.deckH + 0.70 * S, 0.04 * S);
    turretYaw.add(beaconBase, cabBeacon);

    // Right-Side Hydraulic Manifold & Circular Pressure Gauge (-X)
    const manifold = makeMesh(
        'crane_hydraulic_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.38 * S, 0.52 * S, 0.03 * S, 2, 2.5)),
        matFrame
    );
    manifold.position.set(-0.46 * S, L.deckH + 0.18 * S, 0.04 * S);
    turretYaw.add(manifold);

    const gaugeCapGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.04 * S], [L.rGauge, 0.05 * S], [0, 0.05 * S]
    ], 16);
    gaugeCapGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = makeMesh('crane_pressure_gauge_bezel', gaugeCapGeo, matBrass);
    gaugeHousing.position.set(-0.61 * S, L.deckH + 0.22 * S, 0.08 * S);
    turretYaw.add(gaugeHousing);
    gaugeCapGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_crane_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const gaugeDiam = L.rGauge * 2 * 0.88;
    mountSurfaceDecal('crane_pressure_gauge_face', gaugeHousing, matGaugeDecal, [gaugeDiam, gaugeDiam], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // Twin Heavy Boom Trunnion Cheeks
    const trunnionPts = [[-0.24 * S, 0], [0.24 * S, 0], [0.16 * S, 0.48 * S], [-0.14 * S, 0.48 * S]];
    const trunnionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trunnionPts, 0.08 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`crane_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, trunnionGeo, matFrame);
        cheek.position.set(sgn * 0.22 * S, L.deckH - 0.02 * S, L.boomPivotZ);
        turretYaw.add(cheek);
    }
    trunnionGeo.dispose();

    const pinGeo = makeLatheProfile([[0, -0.32 * S], [0.068 * S, -0.32 * S], [0.068 * S, 0.32 * S], [0, 0.32 * S]], 12);
    pinGeo.rotateZ(Math.PI * 0.5);
    const trunnionPin = makeMesh('crane_trunnion_axle', pinGeo, matChrome);
    trunnionPin.position.set(0, L.boomPivotY, L.boomPivotZ);
    turretYaw.add(trunnionPin);
    pinGeo.dispose();

    // Spinning Auxiliary Winch Drum (rotor_pivot, X-axis spin, radial_x AO)
    const winchPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, L.deckH + 0.20 * S, -0.38 * S], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.20 * S], [L.rDrum * 1.28, -0.20 * S], [L.rDrum * 1.28, -0.16 * S],
        [L.rDrum, -0.16 * S], [L.rDrum, 0.16 * S],
        [L.rDrum * 1.28, 0.16 * S], [L.rDrum * 1.28, 0.20 * S], [0, 0.20 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('crane_winch_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    // Optional Rotating Comms Radar Dish on Rear-Right Deck (clear of boom sweep)
    if (hasRadarAndFloodlights) {
        const mast = makeMesh(
            'crane_radar_mast',
            makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.42 * S], [0, 0.42 * S]], 10),
            matFrame
        );
        mast.position.set(-0.34 * S, L.deckH + 0.42 * S, -0.62 * S);
        turretYaw.add(mast);

        const radarPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [-0.34 * S, L.deckH + 0.86 * S, -0.62 * S], {
            role: 'radar_scanner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.01 * S], [L.rRadar * 0.72, 0.04 * S],
            [L.rRadar, 0.10 * S], [L.rRadar * 0.96, 0.115 * S], [0.05 * S, 0.03 * S], [0, 0.025 * S]
        ], 16);
        dishGeo.rotateX(Math.PI * 0.36);
        radarPivot.add(markNamedPart(makeMesh('crane_radar_dish', dishGeo, matRadar)));
        dishGeo.dispose();

        const feedHorn = makeMesh('crane_radar_feed', new THREE.SphereGeometry(0.038 * S, 8, 8), matGlow, false);
        feedHorn.position.set(0, 0.06 * S, 0.13 * S);
        radarPivot.add(feedHorn);
    }

    // ---- 3. ARTICULATED PRIMARY CRANE BOOM (boom_pivot -> boom_offset) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYaw, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'crane_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 12] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-L.boomPitchRad, 0, 0] });

    const boomCore = markNamedPart(makeMesh(
        'crane_boom_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boomW, L.boomH, L.boomL, 0.03 * S, 2, 2.5)),
        matHull
    ));
    boomCore.position.set(0, 0, L.boomL * 0.48);
    boomOffset.add(boomCore);

    // Recessed mechanical inspection bays on both sides of the boom
    const bayW = 0.04 * S;
    const bayH = L.boomH * 0.62;
    const bayL = L.boomL * 0.46;
    for (const sgn of [-1, 1]) {
        const bay = makeMesh(
            `crane_boom_side_bay_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(bayW, bayH, bayL, 0.03 * S, 0.025 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        bay.position.set(sgn * (L.boomW * 0.5 + 0.006 * S), 0, L.boomL * 0.46);
        boomOffset.add(bay);
    }

    // Stencil decal on boom upper side
    const matBoomDecal = makeCanvasDecal('mat_crane_boom_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F0A228';
        ctx2d.fillRect(0, 0, w, 16);
        ctx2d.fillRect(0, h - 16, w, 16);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SPACE LIFT · 07', w * 0.5, h * 0.5, w * 0.86);
    }, { width: 512, height: 128, roughness: 0.42 });
    mountSurfaceDecal('crane_boom_top_stencil', boomCore, matBoomDecal, [0.24 * S, 0.72 * S], {
        face: '+y', rollDeg: 90, offsetUV: [0, -0.04 * S], surfaceOffset: 0.005 * S, parent: boomOffset
    });

    // Chunky collar ribs along the boom length
    const collarGeo = makeRoundedBox(L.boomW + 0.05 * S, L.boomH + 0.05 * S, 0.09 * S, 0.014 * S, 1, 2.5);
    for (let r = 0; r < 4; r++) {
        const collar = makeMesh(`crane_boom_collar_${r + 1}`, collarGeo, matFrame);
        collar.position.set(0, 0, L.boomL * (0.14 + r * 0.24));
        boomOffset.add(collar);
    }
    collarGeo.dispose();

    // Boom Tip Sheave Head & Grooved Pulley
    const headBlock = makeMesh(
        'crane_boom_tip_head',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boomW + 0.06 * S, L.boomH + 0.08 * S, 0.28 * S, 0.03 * S, 2, 2.5)),
        matFrame
    );
    headBlock.position.set(0, -0.02 * S, L.boomL + 0.04 * S);
    boomOffset.add(headBlock);

    const sheaveGeo = makeLatheProfile([
        [0, -0.05 * S], [0.14 * S, -0.05 * S], [0.11 * S, 0], [0.14 * S, 0.05 * S], [0, 0.05 * S]
    ], 16);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const sheave = makeMesh('crane_boom_sheave', sheaveGeo, matBrass);
    sheave.position.set(0, -0.06 * S, L.boomL + 0.12 * S);
    boomOffset.add(sheave);
    sheaveGeo.dispose();

    // Optional Twin Boom Floodlights
    if (hasRadarAndFloodlights) {
        const podGeo = makeRoundedBox(0.11 * S, 0.09 * S, 0.14 * S, 0.015 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.02 * S, 0.004 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const pod = makeMesh(`crane_floodlight_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matFrame);
            pod.position.set(sgn * (L.boomW * 0.5 + 0.06 * S), -0.06 * S, L.boomL * 0.84);
            pod.rotation.x = 0.35;
            const lens = makeMesh(`crane_floodlight_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlow, false);
            lens.position.set(sgn * (L.boomW * 0.5 + 0.06 * S), -0.085 * S, L.boomL * 0.84 + 0.065 * S);
            lens.rotation.x = 0.35;
            boomOffset.add(pod, lens);
        }
        podGeo.dispose();
        lensGeo.dispose();
    }

    // Twin Coupled Hydraulic Luffing Pistons (turretYaw -> boomOffset via buildTelescopingPiston)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `boom_luff_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw,
            [sgn * 0.24 * S, L.deckH + 0.06 * S, 0.34 * S],
            boomOffset,
            [sgn * 0.24 * S, -0.10 * S, L.boomL * 0.44],
            [0.055 * S, 0.032 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.55 }
        );
    }

    // ---- 4. VERTICAL HOIST CABLE & CARGO GRAPPLE / MAG-PUCK (hoist_pivot -> hoist_offset) ----
    const hoistPivot = markNamedPart(mountPivotAtLocal('hoist_pivot', boomOffset, [0, -0.08 * S, L.boomL + 0.12 * S], {
        role: 'hoist_pendulum', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
    }));
    const hoistOffset = makeOffsetGroup(hoistPivot, 'hoist_offset', { rot: [L.boomPitchRad, 0, 0] });

    const cableGeo = makeLatheProfile([
        [0, -L.cableDrop], [L.rCable, -L.cableDrop], [L.rCable, 0.04 * S], [0, 0.04 * S]
    ], 10);
    hoistOffset.add(makeMesh('crane_hoist_cable', cableGeo, matChrome));
    cableGeo.dispose();

    const hookBlock = markNamedPart(makeMesh(
        'crane_hoist_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.03 * S, 2, 2.5)),
        matHull
    ));
    hookBlock.position.set(0, -L.cableDrop - 0.08 * S, 0);
    hoistOffset.add(hookBlock);

    const statusCollar = makeMesh(
        'crane_hoist_glow_ring',
        makeLatheProfile([
            [0, 0], [0.135 * S, 0], [0.135 * S, 0.035 * S], [0, 0.035 * S]
        ], 14),
        matGlow, false
    );
    statusCollar.position.set(0, -L.cableDrop - 0.21 * S, 0);
    hoistOffset.add(statusCollar);

    let clawTipY = -L.cableDrop - 0.34 * S;
    if (hasCargoClaw) {
        const clawHub = makeMesh(
            'crane_claw_hub',
            makeLatheProfile([[0, -0.08 * S], [0.13 * S, -0.08 * S], [0.15 * S, 0], [0, 0]], 14),
            matFrame
        );
        clawHub.position.set(0, -L.cableDrop - 0.21 * S, 0);
        hoistOffset.add(clawHub);

        const prongPts = [
            [0.06 * S, 0], [0.14 * S, 0], [0.24 * S, -0.14 * S],
            [0.18 * S, -0.32 * S], [0.11 * S, -0.30 * S], [0.16 * S, -0.15 * S], [0.06 * S, -0.06 * S]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.055 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
        const gripGeo = makeRoundedBox(0.055 * S, 0.09 * S, 0.065 * S, 0.01 * S, 1, 2.5);
        for (let p = 0; p < 3; p++) {
            const ang = (p * Math.PI * 2) / 3;
            const prong = makeMesh(`crane_claw_prong_${p + 1}`, prongGeo, matBrass);
            prong.position.set(0, -L.cableDrop - 0.24 * S, 0);
            prong.rotation.y = ang;
            const grip = makeMesh(`crane_claw_grip_${p + 1}`, gripGeo, matRubber);
            grip.position.set(Math.cos(ang) * 0.145 * S, -L.cableDrop - 0.51 * S, -Math.sin(ang) * 0.145 * S);
            grip.rotation.y = ang;
            hoistOffset.add(prong, grip);
        }
        prongGeo.dispose();
        gripGeo.dispose();
        clawTipY = -L.cableDrop - 0.52 * S;
    } else {
        const puckGeo = makeLatheProfile([
            [0, -0.12 * S], [L.rPuck * 0.85, -0.12 * S], [L.rPuck, -0.09 * S],
            [L.rPuck, -0.02 * S], [L.rPuck * 0.72, 0.02 * S], [0, 0.02 * S]
        ], 18);
        const magPuck = markNamedPart(makeMesh('crane_mag_hoist_puck', puckGeo, matFrame));
        magPuck.position.set(0, -L.cableDrop - 0.22 * S, 0);
        hoistOffset.add(magPuck);
        puckGeo.dispose();

        const coilGeo = new THREE.TorusGeometry(L.rPuck * 0.62, 0.020 * S, 8, 18);
        coilGeo.rotateX(Math.PI * 0.5);
        const magCoil = makeMesh('crane_mag_induction_coil', coilGeo, matGlow, false);
        magCoil.position.set(0, -L.cableDrop - 0.345 * S, 0);
        hoistOffset.add(magCoil);
        coilGeo.dispose();
        clawTipY = -L.cableDrop - 0.36 * S;
    }

    // ---- 5. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('port_a', animGroup, [-0.58 * S, L.plinthH + 0.32 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.58 * S, L.plinthH + 0.32 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', hoistOffset, [0, clawTipY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, pedestal], { name: 'col_crane_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deck, cwMain, cabBody], { name: 'col_crane_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([boomCore, headBlock], { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });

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