// Asset: wrecking_ball_crane | Pack: construction | OpenPoly3D V1.0 Recipe
// Tracked demolition crawler crane with 360-deg rotating house, glazed FOPS cab,
// hydraulic-luffed Warren-truss lattice boom, and vertically hanging cast-iron wrecking ball.

export const meta = {
    id: 'wrecking_ball_crane',
    name: 'Wrecking Ball Crane',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotary_turret', 'demolition_boom', 'swinging_wrecking_ball'],
    sceneTags: ['crane', 'wrecking_ball', 'construction', 'demolition', 'tracked_vehicle', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caterpillar_yellow', options: ['caterpillar_yellow', 'demolition_orange', 'steel_municipal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        boomAngleDeg: { type: 'number', group: 'state', default: 48, min: 30, max: 66, step: 6 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heavy Demolition Yellow',
            values: { colorway: 'caterpillar_yellow', accentColor: '', boomLength: 4.8, hasProtectiveCage: true, boomAngleDeg: 48, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Urban Wrecker',
            values: { colorway: 'steel_municipal', accentColor: '', boomLength: 3.8, hasProtectiveCage: false, boomAngleDeg: 54, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand High-Reach Boom',
            values: { colorway: 'demolition_orange', accentColor: '', boomLength: 5.8, hasProtectiveCage: true, boomAngleDeg: 42, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Worklights',
            values: { colorway: 'caterpillar_yellow', accentColor: '#FF9E2C', boomLength: 4.8, hasProtectiveCage: true, boomAngleDeg: 48, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open-Cab High Elevation',
            values: { colorway: 'demolition_orange', accentColor: '#00E5FF', boomLength: 5.3, hasProtectiveCage: false, boomAngleDeg: 60, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_excavator', 'dump_truck', 'demolition_concrete_debris', 'construction_site_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTrackAssembly, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caterpillar_yellow', 'demolition_orange', 'steel_municipal'], 'caterpillar_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 3.8, 5.8, 4.8);
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const boomAngleDeg = clamp(options.boomAngleDeg, 30, 66, 48);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasProtectiveCage, boomAngleDeg, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        caterpillar_yellow: { body: '#E8A81E', trim: '#2B3038', boom: '#D89614', iron: '#343A42', beacon: '#FF9E2C', worklight: '#FFF2CC' },
        demolition_orange: { body: '#DC5B24', trim: '#252930', boom: '#C84E1B', iron: '#32373F', beacon: '#FF9E2C', worklight: '#FFF6E5' },
        steel_municipal: { body: '#4D7EA8', trim: '#262B33', boom: '#D4A24C', iron: '#3A404A', beacon: '#00E5FF', worklight: '#E6F7FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.caterpillar_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const worklightHex = pal.worklight;

    const boomRad = (boomAngleDeg * Math.PI) / 180;
    const rTrackWheel = 0.36 * S;
    const trackThick = 0.065 * S;
    const slewTopY = 0.96 * S;
    const boomPivotY = 0.42 * S;
    const boomLen = boomLength * S;
    const rBall = 0.56 * S;
    const boomTipWorldY = slewTopY + boomPivotY + boomLen * Math.sin(boomRad);
    const cableLen = Math.max(0.85 * S, Math.min(2.25 * S, boomTipWorldY - rBall * 2.15 - 0.52 * S));

    const L = strictLayout({
        S,
        rTrackWheel,
        trackThick,
        trackYCenter: rTrackWheel + trackThick,
        trackCenterX: 1.18 * S,
        trackZFront: 1.48 * S,
        trackZRear: -1.48 * S,
        trackBeltW: 0.56 * S,
        carbodyY: 0.48 * S,
        carbodyH: 0.46 * S,
        slewTopY,
        rSlew: 0.76 * S,
        deckW: 2.36 * S,
        deckH: 0.20 * S,
        deckD: 3.08 * S,
        deckCenterZ: -0.20 * S,
        cabMinX: 0.42 * S,
        cabMaxX: 1.14 * S,
        cabCenterX: 0.78 * S,
        cabW: 0.72 * S,
        cabH: 1.38 * S,
        cabD: 1.32 * S,
        cabCenterZ: 0.58 * S,
        boomX: -0.14 * S,
        boomPivotY,
        boomPivotZ: 1.06 * S,
        boomLen,
        boomRad,
        boomHalfW: 0.32 * S,
        boomHalfH: 0.26 * S,
        rBall,
        cableLen,
        hasProtectiveCage: hasProtectiveCage ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matBody = makeMat('mat_crane_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matBoom = makeMat('mat_crane_boom', 'primary_surface', {
        color: pal.boom, roughness: 0.32, metalness: 0.22, hdrClearcoat: 0.40
    });
    const matTrim = makeMat('mat_crane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'metal'
    });
    const matCastIron = makeMat('mat_crane_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.46, metalness: 0.52, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTrackBelt = makeMat('mat_crane_track_belt', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackPad = makeMat('mat_crane_track_pad', 'metal_hardware', {
        color: '#3A404A', roughness: 0.58, metalness: 0.44, hdrMetalness: 0.72, aoAxis: 'radial_x'
    });
    const matSprocket = makeMat('mat_crane_sprocket', 'metal_hardware', {
        color: '#48505C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matSlewGear = makeMat('mat_crane_slew_gear', 'metal_hardware', {
        color: '#4E5662', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matCable = makeMat('mat_crane_cable', 'metal_hardware', {
        color: '#6E7784', roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_crane_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWorklight = makeMat('mat_crane_worklight', 'emissive_core', {
        color: worklightHex, roughness: 0.12, metalness: 0.06,
        emissive: worklightHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: worklightHex, dayEmissiveIntensity: 0.22,
        nightEmissive: worklightHex, nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHazardRear = makeCanvasDecal('mat_crane_hazard_rear', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        const stripeW = 42;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h * 0.65, 0);
            ctx2d.lineTo(x + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.16, h * 0.28, w * 0.68, h * 0.44);
        ctx2d.strokeStyle = '#F2B705';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.16, h * 0.28, w * 0.68, h * 0.44);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DANGER • KEEP CLEAR', w * 0.5, h * 0.5, w * 0.62);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.08 });

    const matSideBadge = makeCanvasDecal('mat_crane_side_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HD-900', w * 0.5, h * 0.40, w * 0.86);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('DEMOLITION SERIES', w * 0.5, h * 0.72, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.10 });

    const matCabHud = makeCanvasDecal('mat_crane_cab_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.52, 46, Math.PI * 0.8, Math.PI * 2.1);
        ctx2d.stroke();
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('LMI OK', w * 0.56, h * 0.38, w * 0.38);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillText('48 DEG', w * 0.56, h * 0.66, w * 0.38);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caterpillar_yellow;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_crane_body) matByName.mat_crane_body.color.set(p.body);
        if (matByName.mat_crane_boom) matByName.mat_crane_boom.color.set(p.boom);
        if (matByName.mat_crane_trim) matByName.mat_crane_trim.color.set(p.trim);
        if (matByName.mat_crane_iron) matByName.mat_crane_iron.color.set(p.iron);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_crane_beacon, bHex, 0.28);
            setNightEmissive(matByName.mat_crane_beacon, bHex, 1.55);
        }
        if (matByName.mat_crane_worklight) {
            matByName.mat_crane_worklight.color.set(p.worklight);
            setDayEmissive(matByName.mat_crane_worklight, p.worklight, 0.22);
            setNightEmissive(matByName.mat_crane_worklight, p.worklight, 1.45);
        }
    });

    // ---- 1. Tracked Crawler Undercarriage (Single-Root: chassis_pivot) ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const carbodyCore = markNamedPart(makeMesh(
        'crane_carbody_core',
        bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, L.carbodyH, 1.62 * S, 0.045 * S, 2, L.smoothness)),
        matTrim
    ));
    carbodyCore.position.set(0, L.carbodyY, 0);
    chassisPivot.add(carbodyCore);

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackCenterX * 2.02, 0.30 * S, 0.38 * S, 0.03 * S, 2, 2.5));
    for (const [tag, zPos] of [['f', 0.62 * S], ['r', -0.62 * S]]) {
        const beam = makeMesh(`crane_axle_beam_${tag}`, crossBeamGeo, matTrim);
        beam.position.set(0, L.carbodyY - 0.04 * S, zPos);
        chassisPivot.add(beam);
    }
    crossBeamGeo.dispose();

    const trackFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.42 * S, 2.74 * S, 0.035 * S, 2, 2.4));
    const sprocketGeo = makeBeveledExtrude(makeCogPoints(12, L.rTrackWheel * 0.94, L.rTrackWheel * 0.78, 0.44), 0.34 * S, 0.015 * S, { axis: 'x', bevelSegments: 1 });
    const idlerGeo = makeLatheProfile([
        [0, -0.17 * S], [L.rTrackWheel * 0.88, -0.17 * S], [L.rTrackWheel * 0.88, 0.17 * S], [0, 0.17 * S]
    ], lodSeg(14, 10));
    idlerGeo.rotateZ(Math.PI * 0.5);
    const rollerGeo = makeLatheProfile([
        [0, -0.20 * S], [0.11 * S, -0.20 * S], [0.11 * S, 0.20 * S], [0, 0.20 * S]
    ], lodSeg(10, 8));
    rollerGeo.rotateZ(Math.PI * 0.5);
    const driveMotorGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.18 * S], [0.16 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(12, 8));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * L.trackCenterX;

        const frame = markNamedPart(makeMesh(`track_frame_${side}`, trackFrameGeo, matTrim));
        frame.position.set(tx, L.trackYCenter, 0);
        chassisPivot.add(frame);

        const trackGrp = buildTrackAssembly(
            `crawler_track_${side}`, chassisPivot,
            L.trackZFront, L.trackZRear, L.trackYCenter,
            L.rTrackWheel, L.trackBeltW, L.trackThick, 12,
            matTrackBelt, matTrackPad
        );
        trackGrp.position.x = tx;

        const wFront = mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [tx, L.trackYCenter, L.trackZFront], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        wFront.add(makeMesh(`track_idler_${side}`, idlerGeo, matSprocket));

        const wRear = mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [tx, L.trackYCenter, L.trackZRear], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        wRear.add(makeMesh(`track_sprocket_${side}`, sprocketGeo, matSprocket));

        const motor = makeMesh(`track_drive_motor_${side}`, driveMotorGeo, matCastIron);
        motor.rotation.z = sgn * Math.PI * 0.5;
        motor.position.set(tx - sgn * 0.20 * S, L.trackYCenter, L.trackZRear);
        chassisPivot.add(motor);

        for (let i = 0; i < 4; i++) {
            const rz = -0.90 * S + i * 0.60 * S;
            const roller = makeMesh(`track_roller_${side}_${i + 1}`, rollerGeo, matSprocket);
            roller.position.set(tx, L.trackYCenter - 0.24 * S, rz);
            chassisPivot.add(roller);
        }
    }
    trackFrameGeo.dispose();
    sprocketGeo.dispose();
    idlerGeo.dispose();
    rollerGeo.dispose();
    driveMotorGeo.dispose();

    const slewPedestalGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.06 * S, 0], [L.rSlew + 0.06 * S, 0.08 * S],
        [L.rSlew, 0.12 * S], [L.rSlew, 0.28 * S], [0, 0.28 * S]
    ], lodSeg(18, 12));
    const slewPedestal = markNamedPart(makeMesh('slew_ring_pedestal', slewPedestalGeo, matTrim));
    slewPedestal.position.set(0, L.slewTopY - 0.28 * S, 0);
    chassisPivot.add(slewPedestal);
    slewPedestalGeo.dispose();

    const slewGearGeo = makeBeveledExtrude(makeCogPoints(22, L.rSlew + 0.04 * S, L.rSlew - 0.04 * S, 0.45), 0.11 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 });
    const slewGear = makeMesh('slew_ring_gear', slewGearGeo, matSlewGear);
    slewGear.position.set(0, L.slewTopY - 0.09 * S, 0);
    chassisPivot.add(slewGear);
    slewGearGeo.dispose();

    // ---- 2. 360-Deg Rotating Upper House (turret_pivot) ----
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.slewTopY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretDeck = markNamedPart(makeMesh(
        'turret_revolving_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.036 * S, 2, L.smoothness)),
        matTrim
    ));
    turretDeck.position.set(0, L.deckH * 0.5 - 0.02 * S, L.deckCenterZ);
    turretPivot.add(turretDeck);

    // Rear Machinery House (Z in [-1.42*S, -0.18*S], strictly clear of front cab & boom foot)
    const engineHouse = markNamedPart(makeMesh(
        'machinery_engine_house',
        bakeConvexEdgeHighlight(makeRoundedBox(2.22 * S, 1.12 * S, 1.24 * S, 0.055 * S, 2, L.smoothness)),
        matBody
    ));
    engineHouse.position.set(0, L.deckH + 0.52 * S, -0.80 * S);
    turretPivot.add(engineHouse);

    mountSurfaceDecal('crane_side_badge_l', engineHouse, matSideBadge, [0.92 * S, 0.46 * S], {
        face: '+x', offsetUV: [0, 0.06 * S], surfaceOffset: 0.005 * S, parent: turretPivot
    });
    mountSurfaceDecal('crane_side_badge_r', engineHouse, matSideBadge, [0.92 * S, 0.46 * S], {
        face: '-x', offsetUV: [0, 0.06 * S], surfaceOffset: 0.005 * S, parent: turretPivot
    });

    const sideLouverL = makeMesh('engine_louver_l', makeRecessedPanel(0.06 * S, 0.42 * S, 0.58 * S, 0.03 * S, 0.035 * S, 0.008 * S, { upAxis: '+x' }), matTrim);
    sideLouverL.position.set(1.12 * S, L.deckH + 0.34 * S, -0.80 * S);
    const sideLouverR = makeMesh('engine_louver_r', makeRecessedPanel(0.06 * S, 0.42 * S, 0.58 * S, 0.03 * S, 0.035 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    sideLouverR.position.set(-1.12 * S, L.deckH + 0.34 * S, -0.80 * S);
    const roofGrille = makeMesh('engine_roof_radiator', makeRecessedPanel(1.36 * S, 0.06 * S, 0.66 * S, 0.04 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    roofGrille.position.set(0.10 * S, L.deckH + 1.09 * S, -0.82 * S);
    turretPivot.add(sideLouverL, sideLouverR, roofGrille);

    // Heavy Rear Counterweight Slab
    const counterweight = markNamedPart(makeMesh(
        'crane_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(2.30 * S, 0.88 * S, 0.58 * S, 0.065 * S, 2, 2.3)),
        matCastIron
    ));
    counterweight.position.set(0, L.deckH + 0.42 * S, -1.66 * S);
    turretPivot.add(counterweight);

    mountSurfaceDecal('counterweight_hazard_decal', counterweight, matHazardRear, [1.86 * S, 0.64 * S], {
        face: '-z', surfaceOffset: 0.006 * S, parent: turretPivot
    });

    // Asymmetric Exhaust Stack on Rear Right (-X)
    const exhaustPipe = makeMesh('diesel_exhaust_stack', makeTaperedTube([
        [-0.86 * S, L.deckH + 1.02 * S, -1.10 * S],
        [-0.86 * S, L.deckH + 1.62 * S, -1.10 * S],
        [-0.94 * S, L.deckH + 1.76 * S, -1.16 * S]
    ], [0.068 * S, 0.062 * S, 0.056 * S], 10, 10), matCastIron);
    const muffler = makeMesh('diesel_muffler_can', makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.12 * S, 0.44 * S], [0.08 * S, 0.48 * S], [0, 0.48 * S]
    ], 10), matTrim);
    muffler.position.set(-0.86 * S, L.deckH + 1.06 * S, -1.10 * S);
    turretPivot.add(exhaustPipe, muffler);

    // ---- 3. Left-Front Glazed Operator Cab (X in [+0.42*S, +1.14*S]) ----
    const cabBase = markNamedPart(makeMesh(
        'operator_cab_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, 0.50 * S, L.cabD, 0.04 * S, 2, L.smoothness)),
        matBody
    ));
    cabBase.position.set(L.cabCenterX, L.deckH + 0.23 * S, L.cabCenterZ);
    const cabRoof = markNamedPart(makeMesh(
        'operator_cab_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, 0.12 * S, L.cabD + 0.06 * S, 0.03 * S, 2, 2.4)),
        matBody
    ));
    cabRoof.position.set(L.cabCenterX, L.deckH + L.cabH, L.cabCenterZ);
    turretPivot.add(cabBase, cabRoof);

    const pillarGeo = makeRoundedBox(0.065 * S, 0.90 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`cab_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matTrim);
            p.position.set(L.cabCenterX + sx * (L.cabW * 0.45), L.deckH + 0.92 * S, L.cabCenterZ + sz * (L.cabD * 0.45));
            turretPivot.add(p);
        }
    }
    pillarGeo.dispose();

    const glassFront = makeMesh('cab_windshield', makeRoundedBox(L.cabW * 0.84, 0.82 * S, 0.024 * S, 0.006 * S, 1, 2.6), matGlass, false);
    glassFront.position.set(L.cabCenterX, L.deckH + 0.91 * S, L.cabCenterZ + L.cabD * 0.46);
    const glassSideOut = makeMesh('cab_window_outer', makeRoundedBox(0.024 * S, 0.82 * S, L.cabD * 0.84, 0.006 * S, 1, 2.6), matGlass, false);
    glassSideOut.position.set(L.cabMaxX - 0.024 * S, L.deckH + 0.91 * S, L.cabCenterZ);
    const glassSideIn = makeMesh('cab_window_inner', makeRoundedBox(0.024 * S, 0.82 * S, L.cabD * 0.84, 0.006 * S, 1, 2.6), matGlass, false);
    glassSideIn.position.set(L.cabMinX + 0.024 * S, L.deckH + 0.91 * S, L.cabCenterZ);
    turretPivot.add(glassFront, glassSideOut, glassSideIn);

    // Operator Interior Seat, Twin Levers & HUD Console
    const seatCushion = makeMesh('cab_seat_cushion', makeRoundedBox(0.42 * S, 0.12 * S, 0.40 * S, 0.03 * S, 1, 2.4), matTrim);
    seatCushion.position.set(L.cabCenterX, L.deckH + 0.54 * S, L.cabCenterZ - 0.14 * S);
    const seatBack = makeMesh('cab_seat_back', makeRoundedBox(0.40 * S, 0.52 * S, 0.11 * S, 0.03 * S, 1, 2.4), matTrim);
    seatBack.position.set(L.cabCenterX, L.deckH + 0.82 * S, L.cabCenterZ - 0.30 * S);
    seatBack.rotation.x = -0.14;
    const hudConsole = makeMesh('cab_hud_console', makeRoundedBox(0.42 * S, 0.22 * S, 0.24 * S, 0.02 * S, 1, 2.5), matTrim);
    hudConsole.position.set(L.cabCenterX, L.deckH + 0.62 * S, L.cabCenterZ + 0.36 * S);
    hudConsole.rotation.x = -0.35;
    turretPivot.add(seatCushion, seatBack, hudConsole);

    mountSurfaceDecal('cab_lmi_display', hudConsole, matCabHud, [0.32 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: turretPivot
    });

    for (const sx of [-1, 1]) {
        const lever = makeStrutBetween(
            `cab_joystick_${sx > 0 ? 'l' : 'r'}`,
            [L.cabCenterX + sx * 0.18 * S, L.deckH + 0.52 * S, L.cabCenterZ + 0.12 * S],
            [L.cabCenterX + sx * 0.18 * S, L.deckH + 0.78 * S, L.cabCenterZ + 0.22 * S],
            0.018 * S, matChrome, { parent: turretPivot }
        );
        lever.castShadow = false;
    }

    // Cab Roof Amber Beacon & Front Worklights
    const beaconBase = makeMesh('cab_beacon_base', makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.05 * S], [0.065 * S, 0.07 * S], [0, 0.07 * S]
    ], 10), matTrim);
    beaconBase.position.set(L.cabCenterX, L.deckH + L.cabH + 0.05 * S, L.cabCenterZ - 0.34 * S);
    const beaconDome = makeMesh('cab_warning_beacon', new THREE.SphereGeometry(0.072 * S, 10, 8), matBeacon, false);
    beaconDome.position.set(L.cabCenterX, L.deckH + L.cabH + 0.14 * S, L.cabCenterZ - 0.34 * S);
    turretPivot.add(beaconBase, beaconDome);

    for (const sx of [-1, 1]) {
        const lampHousing = makeMesh(`cab_worklight_housing_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.09 * S, 0.015 * S, 1, 2.5), matTrim);
        lampHousing.position.set(L.cabCenterX + sx * 0.22 * S, L.deckH + L.cabH + 0.08 * S, L.cabCenterZ + L.cabD * 0.44);
        const lampLens = makeMesh(`cab_worklight_lens_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.065 * S, 0.02 * S, 0.008 * S, 1, 2.6), matWorklight, false);
        lampLens.position.set(L.cabCenterX + sx * 0.22 * S, L.deckH + L.cabH + 0.08 * S, L.cabCenterZ + L.cabD * 0.49);
        turretPivot.add(lampHousing, lampLens);
    }

    // Side Boarding Step & Handrail on +X Cab Flank
    const stepBar = makeMesh('cab_side_step', makeRoundedBox(0.16 * S, 0.04 * S, 0.78 * S, 0.008 * S, 1, 2.5), matTrim);
    stepBar.position.set(L.cabMaxX + 0.07 * S, L.deckH - 0.02 * S, L.cabCenterZ);
    turretPivot.add(stepBar);
    makeStrutBetween('cab_grab_rail_outer', [L.cabMaxX + 0.05 * S, L.deckH + 0.56 * S, L.cabCenterZ - 0.52 * S], [L.cabMaxX + 0.05 * S, L.deckH + 1.24 * S, L.cabCenterZ - 0.52 * S], 0.016 * S, matChrome, { parent: turretPivot });

    // Optional FOPS/ROPS Demolition Guard Cage + Extra Counterweight Ballast (Structure Knob)
    if (hasProtectiveCage) {
        const cageTopZ = L.cabCenterZ + L.cabD * 0.55;
        const cageBotY = L.deckH + 0.50 * S;
        const cageTopY = L.deckH + L.cabH + 0.14 * S;
        for (const sx of [-1, 1]) {
            const cx = L.cabCenterX + sx * (L.cabW * 0.52);
            makeStrutBetween(`fops_front_post_${sx > 0 ? 'l' : 'r'}`, [cx, cageBotY, cageTopZ], [cx, cageTopY, cageTopZ], 0.022 * S, matCastIron, { parent: turretPivot });
            makeStrutBetween(`fops_roof_rail_${sx > 0 ? 'l' : 'r'}`, [cx, cageTopY, cageTopZ], [cx, cageTopY, L.cabCenterZ - L.cabD * 0.44], 0.022 * S, matCastIron, { parent: turretPivot });
        }
        for (let b = 0; b < 4; b++) {
            const by = cageBotY + 0.16 * S + b * 0.22 * S;
            makeStrutBetween(`fops_front_bar_${b + 1}`, [L.cabMinX - 0.02 * S, by, cageTopZ], [L.cabMaxX + 0.02 * S, by, cageTopZ], 0.016 * S, matCastIron, { parent: turretPivot });
        }
        for (let r = 0; r < 3; r++) {
            const rz = L.cabCenterZ - 0.34 * S + r * 0.38 * S;
            makeStrutBetween(`fops_roof_bar_${r + 1}`, [L.cabMinX - 0.02 * S, cageTopY, rz], [L.cabMaxX + 0.02 * S, cageTopY, rz], 0.016 * S, matCastIron, { parent: turretPivot });
        }
        const ballastSlab = makeMesh('extra_counterweight_ballast', bakeConvexEdgeHighlight(makeRoundedBox(2.04 * S, 0.26 * S, 0.48 * S, 0.04 * S, 2, 2.4)), matBody);
        ballastSlab.position.set(0, L.deckH + 0.96 * S, -1.66 * S);
        turretPivot.add(ballastSlab);
    }

    // ---- 4. Center-Right Winch Drum, Boom Foot Brackets & Rear Gantry ----
    const winchPivot = markNamedPart(mountPivotAtLocal('winch_drum_pivot', turretPivot, [L.boomX, L.deckH + 0.32 * S, 0.26 * S], {
        role: 'cable_winch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.30 * S], [0.24 * S, -0.30 * S], [0.24 * S, -0.24 * S],
        [0.17 * S, -0.24 * S], [0.17 * S, 0.24 * S],
        [0.24 * S, 0.24 * S], [0.24 * S, 0.30 * S], [0, 0.30 * S]
    ], lodSeg(14, 10));
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(makeMesh('main_hoist_winch_drum', drumGeo, matSprocket));
    drumGeo.dispose();

    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.42 * S, 0.44 * S, 0.02 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`boom_foot_lug_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matCastIron);
        lug.position.set(L.boomX + sx * (L.boomHalfW + 0.06 * S), L.deckH + 0.18 * S, L.boomPivotZ);
        turretPivot.add(lug);
    }
    clevisGeo.dispose();

    // A-Frame Gantry Mast behind the Winch
    const gantryTopY = L.deckH + 1.98 * S;
    const gantryTopZ = -0.34 * S;
    for (const sx of [-1, 1]) {
        const gx = L.boomX + sx * 0.34 * S;
        makeStrutBetween(`gantry_front_leg_${sx > 0 ? 'l' : 'r'}`, [gx, L.deckH + 1.02 * S, -0.26 * S], [gx * 0.85 + L.boomX * 0.15, gantryTopY, gantryTopZ], 0.044 * S, matCastIron, { parent: turretPivot });
        makeStrutBetween(`gantry_back_stay_${sx > 0 ? 'l' : 'r'}`, [gx, L.deckH + 0.84 * S, -1.48 * S], [gx * 0.85 + L.boomX * 0.15, gantryTopY, gantryTopZ], 0.036 * S, matCastIron, { parent: turretPivot });
    }
    const gantryHead = makeMesh('gantry_sheave_beam', makeRoundedBox(0.74 * S, 0.14 * S, 0.18 * S, 0.025 * S, 1, 2.5), matCastIron);
    gantryHead.position.set(L.boomX, gantryTopY, gantryTopZ);
    turretPivot.add(gantryHead);

    // ---- 5. Articulated Warren-Truss Lattice Boom (boom_pivot -> boom_offset) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [L.boomX, L.boomPivotY, L.boomPivotZ], {
        role: 'crane_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 25] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-L.boomRad, 0, 0] });

    const boomFootCollar = makeMesh('boom_foot_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.boomHalfW * 2.08, L.boomHalfH * 1.95, 0.38 * S, 0.03 * S, 2, 2.5)), matCastIron);
    boomFootCollar.position.set(0, 0, 0.16 * S);
    boomOffset.add(boomFootCollar);

    const tipHalfW = L.boomHalfW * 0.72;
    const tipHalfH = L.boomHalfH * 0.76;
    const corners = [
        ['tl', 1, 1], ['tr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [cTag, sx, sy] of corners) {
        makeStrutBetween(
            `boom_chord_${cTag}`,
            [sx * L.boomHalfW, sy * L.boomHalfH, 0.10 * S],
            [sx * tipHalfW, sy * tipHalfH, L.boomLen - 0.14 * S],
            [0.038 * S, 0.032 * S], matBoom, { parent: boomOffset }
        );
    }

    const bayCount = 5;
    const bayStartZ = 0.28 * S;
    const bayEndZ = L.boomLen - 0.28 * S;
    const evalHW = (t) => L.boomHalfW + (tipHalfW - L.boomHalfW) * t;
    const evalHH = (t) => L.boomHalfH + (tipHalfH - L.boomHalfH) * t;

    for (let i = 0; i < bayCount; i++) {
        const t0 = i / bayCount;
        const t1 = (i + 1) / bayCount;
        const z0 = bayStartZ + (bayEndZ - bayStartZ) * t0;
        const z1 = bayStartZ + (bayEndZ - bayStartZ) * t1;
        const hw0 = evalHW(t0); const hh0 = evalHH(t0);
        const hw1 = evalHW(t1); const hh1 = evalHH(t1);
        const flip = i % 2 === 0 ? 1 : -1;

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`boom_diag_${sideTag}_${i + 1}`, [sx * hw0, -flip * hh0, z0], [sx * hw1, flip * hh1, z1], 0.020 * S, matBoom, { parent: boomOffset });
            makeStrutBetween(`boom_post_${sideTag}_${i + 1}`, [sx * hw1, -hh1, z1], [sx * hw1, hh1, z1], 0.019 * S, matBoom, { parent: boomOffset });
        }
        makeStrutBetween(`boom_top_brace_${i + 1}`, [-hw0, hh0, z0], [hw1, hh1, z1], 0.018 * S, matBoom, { parent: boomOffset });
        makeStrutBetween(`boom_bot_brace_${i + 1}`, [hw0, -hh0, z0], [-hw1, -hh1, z1], 0.018 * S, matBoom, { parent: boomOffset });
    }

    // Boom Head Sheave Block & Hoist Cable along Boom Spine
    const boomHead = markNamedPart(makeMesh(
        'boom_head_block',
        bakeConvexEdgeHighlight(makeRoundedBox(tipHalfW * 2.15, tipHalfH * 2.15, 0.42 * S, 0.03 * S, 2, 2.5)),
        matCastIron
    ));
    boomHead.position.set(0, 0, L.boomLen - 0.14 * S);
    boomOffset.add(boomHead);

    const sheavePivot = mountPivotAtLocal('boom_sheave_pivot', boomOffset, [0, 0.04 * S, L.boomLen + 0.04 * S], {
        role: 'cable_sheave', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    const sheaveGeo = makeLatheProfile([
        [0, -0.055 * S], [0.22 * S, -0.055 * S], [0.18 * S, 0], [0.22 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(14, 10));
    sheaveGeo.rotateZ(Math.PI * 0.5);
    sheavePivot.add(makeMesh('boom_tip_sheave', sheaveGeo, matSprocket));
    sheaveGeo.dispose();

    makeStrutBetween('boom_hoist_line', [0, L.boomHalfH + 0.04 * S, 0.14 * S], [0, tipHalfH + 0.06 * S, L.boomLen], 0.016 * S, matCable, { parent: boomOffset });

    // Coupled Twin Hydraulic Luffing Pistons (look_at_pair across boom_pivot)
    for (const sx of [-1, 1]) {
        const pTag = sx > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `luff_piston_${pTag}`,
            turretPivot, [L.boomX + sx * (L.boomHalfW + 0.06 * S), L.deckH + 0.22 * S, 0.36 * S],
            boomOffset, [sx * (L.boomHalfW * 0.94), -L.boomHalfH * 0.72, L.boomLen * 0.32],
            [0.072 * S, 0.044 * S],
            { cylinder: matCastIron, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    // ---- 6. Vertically Hanging Cable & Cast-Iron Wrecking Ball (ball_pivot -> ball_offset) ----
    const ballPivot = markNamedPart(mountPivotAtLocal('ball_pivot', boomOffset, [0, -0.02 * S, L.boomLen + 0.16 * S], {
        role: 'wrecking_ball_pendulum', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const ballOffset = makeOffsetGroup(ballPivot, 'ball_offset', { rot: [L.boomRad, 0, 0] });

    const swivelGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, -0.14 * S], [0.055 * S, -0.22 * S], [0, -0.22 * S]
    ], 10);
    ballOffset.add(makeMesh('cable_top_swivel', swivelGeo, matCastIron));
    swivelGeo.dispose();

    const dropCable = makeMesh('wrecking_ball_cable', makeTaperedTube([
        [0, -0.16 * S, 0],
        [0, -L.cableLen, 0]
    ], 0.024 * S, 8, 8), matCable);
    ballOffset.add(dropCable);

    const shackleRingGeo = new THREE.TorusGeometry(0.11 * S, 0.032 * S, 8, 14);
    const shackleRing = makeMesh('wrecking_ball_shackle', shackleRingGeo, matChrome);
    shackleRing.position.set(0, -L.cableLen - 0.08 * S, 0);
    ballOffset.add(shackleRing);
    shackleRingGeo.dispose();

    const ballTopY = -L.cableLen - 0.14 * S;
    const rB = L.rBall;
    const ballProfile = [
        [0, ballTopY],
        [rB * 0.26, ballTopY],
        [rB * 0.34, ballTopY - rB * 0.20],
        [rB * 0.68, ballTopY - rB * 0.42],
        [rB * 0.94, ballTopY - rB * 0.78],
        [rB * 1.00, ballTopY - rB * 1.15],
        [rB * 0.92, ballTopY - rB * 1.52],
        [rB * 0.68, ballTopY - rB * 1.82],
        [rB * 0.34, ballTopY - rB * 1.98],
        [0, ballTopY - rB * 2.04]
    ];
    const wreckingBallGeo = bakeConvexEdgeHighlight(makeLatheProfile(ballProfile, lodSeg(20, 14)));
    const wreckingBall = markNamedPart(makeMesh('cast_iron_wrecking_ball', wreckingBallGeo, matCastIron));
    ballOffset.add(wreckingBall);
    wreckingBallGeo.dispose();

    const impactBandGeo = new THREE.TorusGeometry(rB * 0.985, 0.042 * S, 8, lodSeg(20, 14));
    impactBandGeo.rotateX(Math.PI * 0.5);
    const impactBand = makeMesh('wrecking_ball_impact_band', impactBandGeo, matBody);
    impactBand.position.set(0, ballTopY - rB * 1.15, 0);
    ballOffset.add(impactBand);
    impactBandGeo.dispose();

    // ---- 7. Sockets & Analytical Physics Colliders ----
    addSocket('driver_seat', turretPivot, [L.cabCenterX, L.deckH + 0.56 * S, L.cabCenterZ - 0.10 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('claw_tip', ballOffset, [0, ballTopY - rB * 2.04, 0], [0, 0, 0], {
        accepts: ['vfx_impact']
    });

    addCollider({
        name: 'col_crane_undercarriage', type: 'box', parentNode: chassisPivot,
        center: [0, L.trackYCenter + 0.04 * S, 0],
        halfExtents: [L.trackCenterX + L.trackBeltW * 0.52, L.trackYCenter + 0.04 * S, L.trackZFront + L.rTrackWheel + L.trackThick],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_crane_house', type: 'box', parentNode: turretPivot,
        center: [0, L.deckH + 0.68 * S, -0.34 * S],
        halfExtents: [L.deckW * 0.52, 0.78 * S, 1.66 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_crane_boom', type: 'box', parentNode: boomOffset,
        center: [0, 0, L.boomLen * 0.5],
        halfExtents: [L.boomHalfW + 0.04 * S, L.boomHalfH + 0.04 * S, L.boomLen * 0.5],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_wrecking_ball', type: 'sphere', parentNode: ballOffset,
        center: [0, ballTopY - rB * 1.10, 0],
        radius: rB * 1.04,
        layer: 'vehicle'
    });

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
            wheelRadius: Number(L.rTrackWheel.toFixed(4)),
            wheelbase: Number((L.trackZFront - L.trackZRear).toFixed(4))
        }
    });
}