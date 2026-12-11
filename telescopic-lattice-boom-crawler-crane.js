// Asset: telescopic_lattice_boom_crawler_crane | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual-Track Slew & Telescopic Lattice Boom

export const meta = {
    id: 'telescopic_lattice_boom_crawler_crane',
    name: 'Telescopic Lattice-Boom Crawler Crane',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'slew_turret', 'telescopic_boom', 'crane_hoist'],
    sceneTags: ['crane', 'crawler', 'construction', 'lattice_boom', 'machinery', 'industrial', 'heavy_equipment'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cat_yellow', options: ['cat_yellow', 'liebherr_crimson', 'harbor_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomExtension: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.2 },
        counterweightTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasFlyJib: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Site Yellow Standard',
            values: { colorway: 'cat_yellow', accentColor: '', boomExtension: 0.4, counterweightTiers: 2, hasFlyJib: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Harbor Rig',
            values: { colorway: 'harbor_cobalt', accentColor: '', boomExtension: 0.0, counterweightTiers: 1, hasFlyJib: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Max-Reach Lift',
            values: { colorway: 'liebherr_crimson', accentColor: '', boomExtension: 1.0, counterweightTiers: 3, hasFlyJib: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Floodlights',
            values: { colorway: 'cat_yellow', accentColor: '#FF9E2C', boomExtension: 0.6, counterweightTiers: 3, hasFlyJib: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Extended Jib',
            values: { colorway: 'liebherr_crimson', accentColor: '#00E5FF', boomExtension: 0.8, counterweightTiers: 1, hasFlyJib: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hydraulic_crawler_excavator', 'articulated_dump_truck', 'modular_steel_gantry_crane', 'site_generator_trailer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildTrackAssembly, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeStrutBetween, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cat_yellow', 'liebherr_crimson', 'harbor_cobalt'], 'cat_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomExtension = clamp(options.boomExtension, 0.0, 1.0, 0.4);
    const counterweightTiers = clampInt(options.counterweightTiers, 1, 3, 2);
    const hasFlyJib = options.hasFlyJib !== undefined ? Boolean(options.hasFlyJib) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomExtension, counterweightTiers, hasFlyJib, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cat_yellow: { body: '#E8A825', boom: '#D8961C', frame: '#323842', counterweight: '#2B303A', accent: '#FF9E2C', stripe: '#1E2229' },
        liebherr_crimson: { body: '#C93B4B', boom: '#B63241', frame: '#363C46', counterweight: '#2A2F38', accent: '#FFB703', stripe: '#F1F5F9' },
        harbor_cobalt: { body: '#2F6FD6', boom: '#285FB8', frame: '#343B46', counterweight: '#282E38', accent: '#00E5FF', stripe: '#F4F7FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.cat_yellow;
    const beaconHex = resolveHex(accentColor, pal.accent);
    const smooth = roleProfile?.smoothness || 2.45;

    const L = strictLayout({
        S,
        rSprocket: 0.36 * S,
        trackCenterY: 0.42 * S,
        trackFrontZ: 1.56 * S,
        trackRearZ: -1.56 * S,
        trackHalfX: 1.16 * S,
        trackBeltW: 0.56 * S,
        trackBeltThick: 0.075 * S,
        carbodyW: 1.62 * S,
        carbodyH: 0.38 * S,
        carbodyD: 2.04 * S,
        carbodyY: 0.52 * S,
        slewY: 0.94 * S,
        rSlew: 0.68 * S,
        deckW: 2.38 * S,
        deckH: 0.22 * S,
        deckD: 3.16 * S,
        deckTopY: 0.22 * S,
        cabX: 0.88 * S,
        cabW: 0.66 * S,
        cabH: 1.32 * S,
        cabD: 1.16 * S,
        cabZ: 0.78 * S,
        boomPivotY: 0.46 * S,
        boomPivotZ: 0.52 * S,
        boomElevRad: 44 * Math.PI / 180,
        boomW: 0.62 * S,
        boomH: 0.56 * S,
        baseBoomLen: 3.10 * S,
        teleW: 0.46 * S,
        teleH: 0.42 * S,
        teleLen: 2.28 * S,
        teleMaxStroke: 1.32 * S,
        pistonX: 0.43 * S,
        rChord: 0.036 * S,
        rLace: 0.018 * S,
        rSheave: 0.14 * S,
        rDrum: 0.20 * S,
        rRoller: 0.11 * S,
        jibLen: 1.48 * S,
        jibPitchRad: 18 * Math.PI / 180,
        hookDropLen: 1.68 * S
    });

    const matBody = makeMat('mat_crane_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.62, microKind: 'panel_lines'
    });
    const matBoom = makeMat('mat_crane_boom', 'primary_surface', {
        color: pal.boom, roughness: 0.34, metalness: 0.24, hdrClearcoat: 0.32
    });
    const matFrame = makeMat('mat_crane_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matCounterweight = makeMat('mat_crane_counterweight', 'secondary_trim', {
        color: pal.counterweight, roughness: 0.54, metalness: 0.36, hdrMetalness: 0.72
    });
    const matTrack = makeMat('mat_crane_track', 'secondary_trim', {
        color: '#22262D', roughness: 0.86, metalness: 0.06, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_crane_track_pad', 'metal_hardware', {
        color: '#3B424D', roughness: 0.52, metalness: 0.44, hdrMetalness: 0.78
    });
    const matWheel = makeMat('mat_crane_wheel', 'metal_hardware', {
        color: '#6E7784', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCable = makeMat('mat_crane_cable', 'metal_hardware', {
        color: '#48505C', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.85
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_crane_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWorkLight = makeMat('mat_crane_worklight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_crane_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cat_yellow;
        const bx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_crane_body) matByName.mat_crane_body.color.set(p.body);
        if (matByName.mat_crane_boom) matByName.mat_crane_boom.color.set(p.boom);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_counterweight) matByName.mat_crane_counterweight.color.set(p.counterweight);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(bx);
            setDayEmissive(matByName.mat_crane_beacon, bx, 0.28);
            setNightEmissive(matByName.mat_crane_beacon, bx, 1.55);
        }
    });

    // ---- 1. Single-Root Undercarriage & Dual Crawler Tracks ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const carbody = markNamedPart(makeMesh(
        'crane_carbody_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(L.carbodyW, L.carbodyH, L.carbodyD, 0.045 * S, 2, smooth)),
        matFrame
    ));
    carbody.position.set(0, L.carbodyY, 0);
    chassisPivot.add(carbody);

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfX * 2.02, 0.24 * S, 0.42 * S, 0.03 * S, 2, smooth));
    for (const [tag, zBeam] of [['f', 0.72 * S], ['r', -0.72 * S]]) {
        const beam = makeMesh(`undercarriage_crossbeam_${tag}`, crossBeamGeo, matFrame);
        beam.position.set(0, L.trackCenterY + 0.06 * S, zBeam);
        chassisPivot.add(beam);
    }
    crossBeamGeo.dispose();

    const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, (L.trackFrontZ - L.trackRearZ) * 0.92, 0.04 * S, 2, smooth));
    const sprocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rSprocket * 0.94, L.rSprocket * 0.78, 0.48), 0.26 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    const rollerGeo = makeLatheProfile([[0, -0.18 * S], [L.rRoller, -0.18 * S], [L.rRoller, 0.18 * S], [0, 0.18 * S]], 10);
    rollerGeo.rotateZ(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideFrame = makeMesh(`track_side_frame_${side}`, sideFrameGeo, matFrame);
        sideFrame.position.set(sgn * L.trackHalfX, L.trackCenterY, 0);
        chassisPivot.add(sideFrame);

        const trackAsm = buildTrackAssembly(
            `crawler_track_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.trackCenterY,
            L.rSprocket, L.trackBeltW, L.trackBeltThick, 12,
            matTrack, matTrackPad
        );
        trackAsm.position.x = sgn * L.trackHalfX;

        for (const [endTag, zEnd] of [['f', L.trackFrontZ], ['r', L.trackRearZ]]) {
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${endTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfX, L.trackCenterY, zEnd], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            wPivot.add(makeMesh(`track_sprocket_${endTag}${side}`, sprocketGeo, matWheel));
        }

        for (let rIdx = -1; rIdx <= 1; rIdx++) {
            const roller = makeMesh(`track_roller_${side}_${rIdx + 2}`, rollerGeo, matWheel);
            roller.position.set(sgn * L.trackHalfX, L.trackCenterY - 0.18 * S, rIdx * 0.78 * S);
            chassisPivot.add(roller);
        }
    }
    sideFrameGeo.dispose();
    sprocketGeo.dispose();
    rollerGeo.dispose();

    // Slew Ring Pedestal & Toothed Turntable Ring (compensated for -0.02*S embed into carbody)
    const slewPedH = (L.slewY - (L.carbodyY + L.carbodyH * 0.5)) + 0.04 * S;
    const slewPedGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.06, 0.06 * S],
        [L.rSlew * 0.92, 0.10 * S], [L.rSlew * 0.92, slewPedH], [0, slewPedH]
    ], 18);
    const slewPed = markNamedPart(makeMesh('slew_ring_pedestal', slewPedGeo, matFrame));
    slewPed.position.set(0, L.carbodyY + L.carbodyH * 0.5 - 0.02 * S, 0);
    chassisPivot.add(slewPed);
    slewPedGeo.dispose();

    const slewGearGeo = makeBeveledExtrude(makeCogPoints(24, L.rSlew * 1.02, L.rSlew * 0.94, 0.50), 0.085 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 });
    const slewGear = makeMesh('slew_ring_gear', slewGearGeo, matWheel);
    slewGear.position.set(0, L.slewY - 0.04 * S, 0);
    chassisPivot.add(slewGear);
    slewGearGeo.dispose();

    // ---- 2. Revolving Upper House (turret_pivot) ----
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const upperDeck = markNamedPart(makeMesh(
        'crane_revolving_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, smooth)),
        matFrame
    ));
    upperDeck.position.set(0, L.deckH * 0.5, -0.14 * S);
    turretPivot.add(upperDeck);

    // Engine Cowling / Machinery House (Rear-Center Lane, z in [-1.52*S, +0.16*S])
    const houseW = 1.88 * S;
    const houseH = 1.06 * S;
    const houseD = 1.66 * S;
    const engineHouse = markNamedPart(makeMesh(
        'crane_engine_house',
        bakeConvexEdgeHighlight(makeRoundedBox(houseW, houseH, houseD, 0.06 * S, 2, smooth)),
        matBody
    ));
    engineHouse.position.set(0, L.deckTopY + houseH * 0.5 - 0.015 * S, -0.68 * S);
    turretPivot.add(engineHouse);

    // Side Radiator Louver Panels (Recessed with upAxis '+x'/'-x')
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const louver = makeMesh(
            `engine_radiator_louver_${side}`,
            makeRecessedPanel(0.08 * S, 0.52 * S, 0.86 * S, 0.03 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        louver.position.set(sgn * (houseW * 0.5 - 0.01 * S), L.deckTopY + 0.58 * S, -0.72 * S);
        turretPivot.add(louver);
    }

    // Twin Exhaust Stacks on Rear-Right Roof of Engine House
    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.42 * S],
        [0.042 * S, 0.46 * S], [0.042 * S, 0.82 * S], [0.030 * S, 0.82 * S]
    ], 10);
    for (let eIdx = 0; eIdx < 2; eIdx++) {
        const stack = makeMesh(`exhaust_stack_${eIdx + 1}`, exhaustGeo, matChrome);
        stack.position.set(-0.58 * S, L.deckTopY + houseH - 0.04 * S, -1.04 * S + eIdx * 0.22 * S);
        turretPivot.add(stack);
    }
    exhaustGeo.dispose();

    // Dual Hoist Winch Drums on Forward Machinery Deck
    const drumGeo = makeLatheProfile([
        [0, -0.30 * S], [L.rDrum * 1.24, -0.30 * S], [L.rDrum * 1.24, -0.25 * S],
        [L.rDrum, -0.25 * S], [L.rDrum, 0.25 * S],
        [L.rDrum * 1.24, 0.25 * S], [L.rDrum * 1.24, 0.30 * S], [0, 0.30 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    for (let dIdx = 0; dIdx < 2; dIdx++) {
        const drum = makeMesh(`hoist_winch_drum_${dIdx + 1}`, drumGeo, matWheel);
        drum.position.set(0, L.deckTopY + houseH + 0.18 * S, -0.24 * S - dIdx * 0.46 * S);
        turretPivot.add(drum);
    }
    drumGeo.dispose();

    // A-Frame Gantry Mast behind Winches
    const gantryTopY = L.deckTopY + houseH + 1.08 * S;
    const gantryTopZ = -1.28 * S;
    const gantryBar = makeMesh('gantry_top_crossbar', makeRoundedBox(1.16 * S, 0.14 * S, 0.16 * S, 0.025 * S, 2, smooth), matBody);
    gantryBar.position.set(0, gantryTopY, gantryTopZ);
    turretPivot.add(gantryBar);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`gantry_front_leg_${tag}`, [sgn * 0.52 * S, L.deckTopY + houseH - 0.04 * S, -0.28 * S], [sgn * 0.48 * S, gantryTopY, gantryTopZ], 0.048 * S, matFrame, { embed: 0.025 * S, parent: turretPivot });
        makeStrutBetween(`gantry_rear_leg_${tag}`, [sgn * 0.52 * S, L.deckTopY + houseH - 0.04 * S, -1.42 * S], [sgn * 0.48 * S, gantryTopY, gantryTopZ], 0.048 * S, matFrame, { embed: 0.025 * S, parent: turretPivot });
    }

    // Modular Stacked Counterweight Slabs (Structure Knob: counterweightTiers 1..3)
    const cwBaseZ = -1.78 * S;
    const cwTray = makeMesh('counterweight_tray', bakeConvexEdgeHighlight(makeRoundedBox(2.24 * S, 0.16 * S, 0.58 * S, 0.03 * S, 2, smooth)), matFrame);
    cwTray.position.set(0, L.deckTopY + 0.06 * S, cwBaseZ);
    turretPivot.add(cwTray);

    let topCwSlab = cwTray;
    const cwSlabH = 0.28 * S;
    for (let t = 0; t < counterweightTiers; t++) {
        const inset = t * 0.024 * S;
        const slab = markNamedPart(makeMesh(
            `counterweight_slab_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(2.14 * S - inset, cwSlabH, 0.52 * S - inset * 0.5, 0.035 * S, 2, smooth)),
            matCounterweight
        ));
        slab.position.set(0, L.deckTopY + 0.14 * S + cwSlabH * 0.5 + t * (cwSlabH + 0.012 * S), cwBaseZ);
        turretPivot.add(slab);
        topCwSlab = slab;
    }

    // 512px Rear Hazard Chevron Decal on Counterweight
    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.body;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - h + 32, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION SWING', w * 0.5, h * 0.5, w * 0.46);
    }, { width: 512, height: 128, transparent: false });
    mountSurfaceDecal('counterweight_hazard_stripe', topCwSlab, matHazardDecal, [1.72 * S, 0.20 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: turretPivot
    });

    // Rear Warning Tail Lights
    for (const sgn of [-1, 1]) {
        const tl = makeMesh(`rear_warning_light_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.20 * S, 0.08 * S, 0.04 * S, 0.012 * S, 1, 2.6), matTailLight, false);
        tl.position.set(sgn * 0.88 * S, L.deckTopY + 0.06 * S, cwBaseZ - 0.30 * S);
        turretPivot.add(tl);
    }

    // ---- 3. Asymmetric Right-Side Hydraulic Tank, Pressure Gauge & Catwalk (-X Lane) ----
    const catwalk = makeMesh('side_service_catwalk', makeRoundedBox(0.46 * S, 0.06 * S, 1.48 * S, 0.014 * S, 1, 2.6), matFrame);
    catwalk.position.set(-1.12 * S, L.deckTopY + 0.03 * S, 0.28 * S);
    turretPivot.add(catwalk);

    const hydTank = markNamedPart(makeMesh('hydraulic_oil_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.58 * S, 0.78 * S, 0.04 * S, 2, smooth)), matFrame));
    hydTank.position.set(-0.86 * S, L.deckTopY + 0.32 * S, 0.58 * S);
    turretPivot.add(hydTank);

    const dialGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0.095 * S, 0.045 * S], [0, 0.045 * S]], 14);
    dialGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = makeMesh('hydraulic_gauge_housing', dialGeo, matChrome);
    gaugeHousing.position.set(-1.07 * S, L.deckTopY + 0.42 * S, 0.62 * S);
    turretPivot.add(gaugeHousing);
    dialGeo.dispose();

    const matPressureGauge = makeCanvasDecal('mat_crane_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: beaconHex, dayEmissiveIntensity: 0.20, nightEmissive: beaconHex, nightEmissiveIntensity: 1.10 });
    mountSurfaceDecal('hydraulic_gauge_dial', gaugeHousing, matPressureGauge, [0.16 * S, 0.16 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretPivot
    });

    // Side Catwalk Handrail Posts & Top Rail
    const railX = -1.30 * S;
    const railTopY = L.deckTopY + 0.66 * S;
    for (const zPost of [-0.36 * S, 0.28 * S, 0.92 * S]) {
        makeStrutBetween(`catwalk_post_${Math.round((zPost / S) * 10)}`, [railX, L.deckTopY + 0.03 * S, zPost], [railX, railTopY, zPost], 0.020 * S, matBoom, { embed: 0.015 * S, parent: turretPivot });
    }
    makeStrutBetween('catwalk_top_rail', [railX, railTopY, -0.36 * S], [railX, railTopY, 0.92 * S], 0.022 * S, matBoom, { embed: 0.015 * S, parent: turretPivot });

    // ---- 4. Left-Front Glazed Operator Cab (+X Lane, Clear of Boom & Pistons) ----
    const cabBaseY = L.deckTopY + 0.04 * S;
    const cabFloor = markNamedPart(makeMesh('operator_cab_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, 0.12 * S, L.cabD, 0.025 * S, 2, smooth)), matFrame));
    cabFloor.position.set(L.cabX, cabBaseY + 0.06 * S, L.cabZ);
    const cabBackWall = makeMesh('operator_cab_backwall', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH * 0.88, 0.12 * S, 0.025 * S, 2, smooth)), matBody);
    cabBackWall.position.set(L.cabX, cabBaseY + L.cabH * 0.48, L.cabZ - L.cabD * 0.5 + 0.06 * S);
    const cabLowerFront = makeMesh('operator_cab_lower_front', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, 0.42 * S, 0.10 * S, 0.02 * S, 2, smooth)), matBody);
    cabLowerFront.position.set(L.cabX, cabBaseY + 0.28 * S, L.cabZ + L.cabD * 0.5 - 0.05 * S);
    const cabRoof = markNamedPart(makeMesh('operator_cab_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, 0.10 * S, L.cabD + 0.08 * S, 0.028 * S, 2, smooth)), matBody));
    cabRoof.position.set(L.cabX, cabBaseY + L.cabH, L.cabZ + 0.02 * S);
    turretPivot.add(cabFloor, cabBackWall, cabLowerFront, cabRoof);

    // 4 Corner Cab Pillars + Glazed Windows
    const pillarY0 = cabBaseY + 0.10 * S;
    const pillarY1 = cabBaseY + L.cabH - 0.02 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `cab_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [L.cabX + sx * (L.cabW * 0.46), pillarY0, L.cabZ + sz * (L.cabD * 0.46)],
                [L.cabX + sx * (L.cabW * 0.46), pillarY1, L.cabZ + sz * (L.cabD * 0.46)],
                0.028 * S, matFrame, { embed: 0.02 * S, parent: turretPivot }
            );
        }
    }

    const cabFrontGlass = makeMesh('cab_windshield_glass', makeRoundedBox(L.cabW * 0.86, 0.74 * S, 0.026 * S, 0.008 * S, 1, 2.8), matGlass, false);
    cabFrontGlass.position.set(L.cabX, cabBaseY + 0.84 * S, L.cabZ + L.cabD * 0.5 - 0.04 * S);
    const cabSideGlassL = makeMesh('cab_side_glass_l', makeRoundedBox(0.024 * S, 0.76 * S, L.cabD * 0.80, 0.008 * S, 1, 2.8), matGlass, false);
    cabSideGlassL.position.set(L.cabX + L.cabW * 0.46, cabBaseY + 0.82 * S, L.cabZ);
    const cabSideGlassR = makeMesh('cab_side_glass_r', makeRoundedBox(0.024 * S, 0.76 * S, L.cabD * 0.80, 0.008 * S, 1, 2.8), matGlass, false);
    cabSideGlassR.position.set(L.cabX - L.cabW * 0.46, cabBaseY + 0.82 * S, L.cabZ);
    turretPivot.add(cabFrontGlass, cabSideGlassL, cabSideGlassR);

    // Operator Seat & Dual Joysticks inside Cab
    const opSeatBase = makeMesh('operator_seat_cushion', makeRoundedBox(0.36 * S, 0.12 * S, 0.36 * S, 0.03 * S, 2, 2.4), matCounterweight);
    opSeatBase.position.set(L.cabX, cabBaseY + 0.30 * S, L.cabZ - 0.10 * S);
    const opSeatBack = makeMesh('operator_seat_backrest', makeRoundedBox(0.34 * S, 0.46 * S, 0.10 * S, 0.028 * S, 2, 2.4), matCounterweight);
    opSeatBack.position.set(L.cabX, cabBaseY + 0.56 * S, L.cabZ - 0.24 * S);
    const opConsole = makeMesh('operator_control_console', makeRoundedBox(0.44 * S, 0.20 * S, 0.24 * S, 0.025 * S, 2, 2.5), matFrame);
    opConsole.position.set(L.cabX, cabBaseY + 0.42 * S, L.cabZ + 0.34 * S);
    turretPivot.add(opSeatBase, opSeatBack, opConsole);

    // Cab Roof Rotating Strobe Beacon & Front Work Floodlights
    const roofBeacon = makeMesh('cab_roof_beacon', new THREE.SphereGeometry(0.075 * S, 10, 8), matBeacon, false);
    roofBeacon.position.set(L.cabX, cabBaseY + L.cabH + 0.095 * S, L.cabZ - 0.18 * S);
    turretPivot.add(roofBeacon);
    for (const sx of [-1, 1]) {
        const lamp = makeMesh(`cab_work_light_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.07 * S, 0.05 * S, 0.012 * S, 1, 2.6), matWorkLight, false);
        lamp.position.set(L.cabX + sx * 0.20 * S, cabBaseY + L.cabH + 0.06 * S, L.cabZ + L.cabD * 0.5 + 0.04 * S);
        turretPivot.add(lamp);
    }

    // 512px Side Livery Badge on Engine House
    const matLiveryDecal = makeCanvasDecal('mat_crane_livery', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.body;
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CR-850 TITAN', w * 0.5, h * 0.5, w * 0.84);
    }, { width: 512, height: 128, transparent: false });
    mountSurfaceDecal('engine_house_badge_l', engineHouse, matLiveryDecal, [1.10 * S, 0.24 * S], {
        face: '+x', offsetUV: [0, 0.28 * S], surfaceOffset: 0.005 * S, parent: turretPivot
    });

    // ---- 5. Articulated Telescopic Lattice Boom & Luffing Hydraulic Pistons ----
    // Twin Boom Foot Trunnion Brackets on Revolving Deck
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.42 * S, 0.46 * S, 0.025 * S, 2, smooth));
    for (const sgn of [-1, 1]) {
        const foot = makeMesh(`boom_foot_trunnion_${sgn > 0 ? 'l' : 'r'}`, footGeo, matFrame);
        foot.position.set(sgn * (L.boomW * 0.5 + 0.04 * S), L.deckTopY + 0.20 * S, L.boomPivotZ);
        turretPivot.add(foot);
    }
    footGeo.dispose();

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_pitch_offset', { rot: [-L.boomElevRad, 0, 0] });

    // Base Lattice Boom Section (4 Main Chords + Cross Frames + 5 Diagonal Lattice Bays)
    const halfBW = L.boomW * 0.5;
    const halfBH = L.boomH * 0.5;
    const baseFootPlate = markNamedPart(makeMesh('boom_base_heel_box', bakeConvexEdgeHighlight(makeRoundedBox(L.boomW + 0.04 * S, L.boomH + 0.04 * S, 0.34 * S, 0.03 * S, 2, smooth)), matBoom));
    baseFootPlate.position.set(0, 0, 0.14 * S);
    boomOffset.add(baseFootPlate);

    const chordCorners = [
        ['tl', halfBW, halfBH], ['tr', -halfBW, halfBH],
        ['bl', halfBW, -halfBH], ['br', -halfBW, -halfBH]
    ];
    for (const [cTag, cx, cy] of chordCorners) {
        makeStrutBetween(`boom_base_chord_${cTag}`, [cx, cy, 0.04 * S], [cx, cy, L.baseBoomLen], L.rChord, matBoom, { embed: 0.02 * S, radialSeg: 8, parent: boomOffset });
    }

    const baseBays = 5;
    const baseBayLen = (L.baseBoomLen - 0.30 * S) / baseBays;
    for (let b = 0; b < baseBays; b++) {
        const z0 = 0.22 * S + b * baseBayLen;
        const z1 = z0 + baseBayLen;
        const flip = b % 2 === 0;
        // Left & Right side diagonals
        makeStrutBetween(`boom_lace_l_${b}`, [halfBW, flip ? -halfBH : halfBH, z0], [halfBW, flip ? halfBH : -halfBH, z1], L.rLace, matBoom, { embed: 0.015 * S, radialSeg: 6, parent: boomOffset });
        makeStrutBetween(`boom_lace_r_${b}`, [-halfBW, flip ? -halfBH : halfBH, z0], [-halfBW, flip ? halfBH : -halfBH, z1], L.rLace, matBoom, { embed: 0.015 * S, radialSeg: 6, parent: boomOffset });
        // Top & Bottom face diagonals
        makeStrutBetween(`boom_lace_t_${b}`, [flip ? -halfBW : halfBW, halfBH, z0], [flip ? halfBW : -halfBW, halfBH, z1], L.rLace, matBoom, { embed: 0.015 * S, radialSeg: 6, parent: boomOffset });
        makeStrutBetween(`boom_lace_b_${b}`, [flip ? halfBW : -halfBW, -halfBH, z0], [flip ? -halfBW : halfBW, -halfBH, z1], L.rLace, matBoom, { embed: 0.015 * S, radialSeg: 6, parent: boomOffset });
        // Transverse cross-battens at bay end
        makeStrutBetween(`boom_batten_t_${b}`, [-halfBW, halfBH, z1], [halfBW, halfBH, z1], L.rLace * 1.1, matBoom, { embed: 0.015 * S, radialSeg: 6, parent: boomOffset });
        makeStrutBetween(`boom_batten_b_${b}`, [-halfBW, -halfBH, z1], [halfBW, -halfBH, z1], L.rLace * 1.1, matBoom, { embed: 0.015 * S, radialSeg: 6, parent: boomOffset });
    }

    // Telescopic Guide Collar at Tip of Base Boom
    const collarGeo = makeRecessedPanel(L.boomW + 0.10 * S, L.boomH + 0.10 * S, 0.24 * S, 0.08 * S, 0.18 * S, 0.015 * S);
    const guideCollar = markNamedPart(makeMesh('boom_tele_guide_collar', collarGeo, matFrame));
    guideCollar.position.set(0, 0, L.baseBoomLen - 0.06 * S);
    boomOffset.add(guideCollar);
    collarGeo.dispose();

    // Twin Coupled Luffing Hydraulic Pistons (buildTelescopingPiston -> look_at_pair)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `boom_luff_piston_${tag}`,
            turretPivot, [sgn * L.pistonX, L.deckTopY + 0.08 * S, L.boomPivotZ + 0.56 * S],
            boomOffset, [sgn * L.pistonX, -halfBH + 0.04 * S, 1.48 * S],
            [0.064 * S, 0.038 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 1.9 }
        );
    }

    // ---- 6. Telescopic Inner Lattice Boom (boom_tele_pivot prismatic_slide) ----
    const teleStartZ = L.baseBoomLen * 0.72;
    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0, teleStartZ], {
        role: 'boom_telescope', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.teleMaxStroke] }, defaultOpenRatio: boomExtension
    }));
    const boomTeleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [0, 0, boomExtension * L.teleMaxStroke] });

    const halfTW = L.teleW * 0.5;
    const halfTH = L.teleH * 0.5;
    const teleCorners = [
        ['tl', halfTW, halfTH], ['tr', -halfTW, halfTH],
        ['bl', halfTW, -halfTH], ['br', -halfTW, -halfTH]
    ];
    for (const [cTag, cx, cy] of teleCorners) {
        makeStrutBetween(`boom_tele_chord_${cTag}`, [cx, cy, 0], [cx, cy, L.teleLen], L.rChord * 0.82, matBoom, { embed: 0.018 * S, radialSeg: 8, parent: boomTeleOffset });
    }

    const teleBays = 4;
    const teleBayLen = (L.teleLen - 0.16 * S) / teleBays;
    for (let b = 0; b < teleBays; b++) {
        const z0 = 0.08 * S + b * teleBayLen;
        const z1 = z0 + teleBayLen;
        const flip = b % 2 === 0;
        makeStrutBetween(`tele_lace_l_${b}`, [halfTW, flip ? -halfTH : halfTH, z0], [halfTW, flip ? halfTH : -halfTH, z1], L.rLace * 0.88, matBoom, { embed: 0.012 * S, radialSeg: 6, parent: boomTeleOffset });
        makeStrutBetween(`tele_lace_r_${b}`, [-halfTW, flip ? -halfTH : halfTH, z0], [-halfTW, flip ? halfTH : -halfTH, z1], L.rLace * 0.88, matBoom, { embed: 0.012 * S, radialSeg: 6, parent: boomTeleOffset });
        makeStrutBetween(`tele_lace_t_${b}`, [flip ? -halfTW : halfTW, halfTH, z0], [flip ? halfTW : -halfTW, halfTH, z1], L.rLace * 0.88, matBoom, { embed: 0.012 * S, radialSeg: 6, parent: boomTeleOffset });
        makeStrutBetween(`tele_lace_b_${b}`, [flip ? halfTW : -halfTW, -halfTH, z0], [flip ? -halfTW : halfTW, -halfTH, z1], L.rLace * 0.88, matBoom, { embed: 0.012 * S, radialSeg: 6, parent: boomTeleOffset });
    }

    // Boom Head Sheave Housing & Twin Pulley Sheaves
    const headBox = markNamedPart(makeMesh('boom_head_sheave_box', bakeConvexEdgeHighlight(makeRoundedBox(L.teleW + 0.08 * S, L.teleH + 0.06 * S, 0.36 * S, 0.03 * S, 2, smooth)), matFrame));
    headBox.position.set(0, 0, L.teleLen + 0.14 * S);
    boomTeleOffset.add(headBox);

    const sheaveGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rSheave, -0.04 * S], [L.rSheave * 0.82, 0],
        [L.rSheave, 0.04 * S], [0, 0.04 * S]
    ], 14);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const sheaveZ = L.teleLen + 0.30 * S;
    for (const sgn of [-1, 1]) {
        const sheave = makeMesh(`boom_head_sheave_${sgn > 0 ? 'l' : 'r'}`, sheaveGeo, matWheel);
        sheave.position.set(sgn * 0.11 * S, 0.02 * S, sheaveZ);
        boomTeleOffset.add(sheave);
    }

    // Optional Auxiliary Fly Jib (Structure Knob: hasFlyJib)
    let hookAnchorParent = boomTeleOffset;
    let hookAnchorPos = [0, -0.08 * S, sheaveZ];
    let hookCounterRotX = L.boomElevRad;

    if (hasFlyJib) {
        const jibOffset = makeOffsetGroup(boomTeleOffset, 'fly_jib_offset', { rot: [L.jibPitchRad, 0, 0], pos: [0, 0.04 * S, L.teleLen + 0.24 * S] });
        const jW = 0.28 * S;
        const jH = 0.24 * S;
        for (const [jTag, jx, jy] of [['tl', jW * 0.5, jH * 0.5], ['tr', -jW * 0.5, jH * 0.5], ['bl', jW * 0.5, -jH * 0.5], ['br', -jW * 0.5, -jH * 0.5]]) {
            makeStrutBetween(`fly_jib_chord_${jTag}`, [jx, jy, 0], [jx * 0.65, jy * 0.65, L.jibLen], L.rLace * 1.15, matBody, { embed: 0.015 * S, radialSeg: 6, parent: jibOffset });
        }
        for (let jb = 0; jb < 2; jb++) {
            const jz0 = 0.10 * S + jb * (L.jibLen * 0.44);
            const jz1 = jz0 + L.jibLen * 0.44;
            makeStrutBetween(`fly_jib_lace_l_${jb}`, [jW * 0.44, -jH * 0.44, jz0], [jW * 0.38, jH * 0.38, jz1], L.rLace * 0.72, matBody, { embed: 0.012 * S, radialSeg: 6, parent: jibOffset });
            makeStrutBetween(`fly_jib_lace_r_${jb}`, [-jW * 0.44, -jH * 0.44, jz0], [-jW * 0.38, jH * 0.38, jz1], L.rLace * 0.72, matBody, { embed: 0.012 * S, radialSeg: 6, parent: jibOffset });
        }
        const jibMast = makeMesh('fly_jib_strut_mast', makeRoundedBox(0.24 * S, 0.46 * S, 0.08 * S, 0.016 * S, 1, 2.6), matFrame);
        jibMast.position.set(0, 0.28 * S, 0.14 * S);
        jibOffset.add(jibMast);
        makeStrutBetween('fly_jib_pendant_stay', [0, 0.48 * S, 0.14 * S], [0, 0.10 * S, L.jibLen - 0.06 * S], 0.012 * S, matCable, { embed: 0.015 * S, radialSeg: 6, parent: jibOffset });

        const jibSheave = makeMesh('fly_jib_tip_sheave', sheaveGeo, matWheel);
        jibSheave.scale.setScalar(0.78);
        jibSheave.position.set(0, 0, L.jibLen + 0.06 * S);
        jibOffset.add(jibSheave);

        hookAnchorParent = jibOffset;
        hookAnchorPos = [0, -0.06 * S, L.jibLen + 0.06 * S];
        hookCounterRotX = L.boomElevRad - L.jibPitchRad;
    }
    sheaveGeo.dispose();

    // ---- 7. Swinging Hoist Cables & Heavy Weighted Hook Block ----
    const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', hookAnchorParent, hookAnchorPos, {
        role: 'crane_hook_pendulum', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-25, 25] }
    }));
    const hookOffset = makeOffsetGroup(hookPivot, 'hook_vertical_offset', { rot: [hookCounterRotX, 0, 0] });

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`hoist_wire_rope_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.055 * S, 0.04 * S, 0], [sgn * 0.055 * S, -L.hookDropLen, 0], 0.011 * S, matCable, { embed: 0.02 * S, radialSeg: 6, parent: hookOffset });
    }

    const hookBlock = markNamedPart(makeMesh('crane_hook_block', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.36 * S, 0.18 * S, 0.035 * S, 2, smooth)), matBody));
    hookBlock.position.set(0, -L.hookDropLen - 0.14 * S, 0);
    hookOffset.add(hookBlock);

    const hookCurvePts = [
        [0, -L.hookDropLen - 0.30 * S, 0],
        [0, -L.hookDropLen - 0.44 * S, 0.01 * S],
        [0, -L.hookDropLen - 0.56 * S, 0.09 * S],
        [0, -L.hookDropLen - 0.62 * S, -0.02 * S],
        [0, -L.hookDropLen - 0.52 * S, -0.11 * S]
    ];
    const forgedHook = markNamedPart(makeMesh('crane_forged_hook', makeTaperedTube(hookCurvePts, [0.042 * S, 0.040 * S, 0.038 * S, 0.034 * S, 0.020 * S], 14, 8), matFrame));
    hookOffset.add(forgedHook);

    // ---- 8. Strongly-Bound Sockets & Analytical OBB Colliders ----
    addSocket('driver_seat', turretPivot, [L.cabX, cabBaseY + 0.36 * S, L.cabZ - 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', hookOffset, [0, -L.hookDropLen - 0.52 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([carbody, slewPed], { name: 'col_crane_undercarriage', type: 'box', parentNode: chassisPivot, pad: 0.45 * S, layer: 'vehicle' });
    addAutoCollider([upperDeck, engineHouse, cabRoof], { name: 'col_crane_upperhouse', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider([baseFootPlate, guideCollar], { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rSprocket.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}